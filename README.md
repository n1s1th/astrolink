# AstroLink — Space & Science Discovery App

**IN3210 Mobile Applications Development — Assignment 2**  
- **Domain:** Space & Science (Spaceflight News API v4)  
- **Twist:** Share & Deep Link (`astrolink://item/<id>`)  
- **Bonus Feature:** Persisted Dark / Light Mode toggle (`@react-native-async-storage/async-storage`)

---

## Features

1. **Authentication & Secure Token Storage**
   - Login and simulated registration against [DummyJSON](https://dummyjson.com/docs/auth) (`POST /auth/login`, `POST /users/add`).
   - Form validation with `react-hook-form` + `zod` and clear inline error messages.
   - Auth tokens are stored securely in the OS Keychain (iOS) / Keystore (Android) via `react-native-keychain` — never in AsyncStorage or MMKV.
   - Displays the signed-in user's name in the Home header and clears the Keychain session on logout.
2. **Typed Navigation**
   - Separate Auth stack (`Login` → `Register`) and authenticated Main app (`Home` & `Favourites` bottom tabs with `HomeFeed → Details` and `FavouritesList → Details` stacks).
   - Strictly typed route params in `src/navigation/types.ts`.
3. **Spaceflight News Feed & Details**
   - Fetches live spaceflight articles from the [Spaceflight News API v4](https://api.spaceflightnewsapi.net/v4/docs/) (no API key required).
   - Home screen handles loading, error (with Retry), empty states, and pull-to-refresh.
   - Details screen receives only `itemId: number` in route params and fetches the article independently via `GET /v4/articles/{id}/`.
4. **Persistent Favourites**
   - Add or remove favourites from both list cards and the Details screen.
   - Dedicated Favourites tab with live badge count; persisted across app restarts using AsyncStorage.
5. **Twist: Share & Deep Link (`astrolink://item/<id>`)**
   - Native share sheet (`Share.share`) on every card and Details screen sharing the article title, web URL, and deep link `astrolink://item/<id>`.
   - Opening `astrolink://item/<id>` launches AstroLink directly on that article's Details screen (and if the user is signed out, captures the deep link and opens the article automatically right after login).
6. **Bonus: Dark Mode Toggle**
   - Centralized light and dark theme tokens in `src/theme/tokens.ts`.
   - Toggle button in the Home header persists the selected mode across restarts.

---

## Tech Stack

- **Framework:** React Native CLI (`0.89.0`) + TypeScript
- **Navigation:** `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`
- **State & Networking:** Redux Toolkit + RTK Query (`@reduxjs/toolkit`, `react-redux`)
- **Validation:** `react-hook-form`, `@hookform/resolvers`, `zod`
- **Storage:** `react-native-keychain` (auth token), `@react-native-async-storage/async-storage` (favourites & theme)
- **Icons:** Feather icons (`react-native-vector-icons/Feather`)
- **Testing & Quality:** Jest, TypeScript (`tsc --noEmit`), ESLint

---

## Architecture Overview

AstroLink uses a **feature-based folder structure** that separates API calls, state management, persistence, and UI:

```text
src/
├── features/
│   ├── auth/          # DummyJSON RTK Query API, Zod schemas, Keychain storage, authSlice, Login/Register screens
│   ├── articles/      # Spaceflight News API v4, ArticleCard, HomeScreen, DetailsScreen, share & deep-link helpers
│   ├── favourites/    # AsyncStorage persistence, favouritesSlice, FavouritesScreen
│   └── settings/      # Dark mode AsyncStorage persistence, themeSlice
├── navigation/        # Typed Auth, Home, Favourites, MainTabs, RootNavigator, and deep linking config
├── shared/components/ # Reusable accessible UI (AppButton, AppInput, LoadingState, ErrorState, EmptyState)
├── store/             # Redux store configuration & typed hooks
└── theme/             # Centralized color palettes (light/dark), spacing, typography, radii, touch targets
```

---

## State Management Choice

AstroLink uses **Redux Toolkit with RTK Query** for server state (`authApi`, `spaceflightApi`) alongside Redux slices (`authSlice`, `favouritesSlice`, `themeSlice`) for client/persisted state:

- **RTK Query** eliminates manual loading/error/caching boilerplate for `GET /v4/articles/` and `GET /v4/articles/{id}/`, provides automatic cache deduplication when opening Details from a list or deep link, and exposes clean `isLoading`, `isFetching`, `isError`, and `refetch` hooks.
- **Redux Toolkit `createAsyncThunk` + slices** cleanly manage side effects that interact with device storage (`react-native-keychain` for auth tokens and `AsyncStorage` for favourites and theme preference).

---

## Key Decisions

1. **RTK Query + Spaceflight News API v4 for Fetch-by-ID Deep Links**  
   I chose Spaceflight News API v4 over NASA APOD because it requires no API key, has no strict demo rate limits, and provides a dedicated `/v4/articles/{id}/` endpoint. Combined with RTK Query's `useGetArticleByIdQuery(itemId)`, the Details screen only ever needs a numeric `itemId` parameter — making both in-app navigation and cold-start deep links (`astrolink://item/<id>`) work identically.

2. **Deferred Deep Linking Across the Auth Boundary**  
   Because authenticated screens are separated from the Auth stack, opening `astrolink://item/<id>` while logged out would otherwise drop the link. In `RootNavigator.tsx`, I only pass React Navigation's `linking` config when authenticated, and capture incoming URLs via `Linking.getInitialURL()` / `Linking.addEventListener('url', ...)` into Redux (`pendingDeepLinkItemId`) when logged out. Once login succeeds, the app automatically navigates to the requested article and clears the pending ID.

3. **Strict Separation of Sensitive vs. Non-Sensitive Persistence**  
   Auth tokens are stored exclusively via `react-native-keychain` (`ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY`) and wiped with `resetGenericPassword` on logout, whereas non-sensitive user preferences (favourites list and dark/light theme mode) are persisted in AsyncStorage and hydrated in parallel on app startup.

4. **Feature-Based Folder Structure & Centralized Theme Tokens**  
   Grouping code by domain (`auth`, `articles`, `favourites`, `settings`) keeps API logic, Redux state, validation, and screens cohesive and independently testable. All colours, spacing, typography, and minimum 48 dp touch targets live in `src/theme/tokens.ts`, allowing dark mode to update every screen consistently.

---

## Setup & Running Locally

### Prerequisites
- Node.js `>= 22.11.0`
- Android Studio / Android SDK + JDK 17–21 (for Android)
- Xcode + CocoaPods (for iOS on macOS)

### 1. Install Dependencies
```bash
npm install
```

### 2. Run on Android
Start an Android emulator (or connect a USB device), then run:
```bash
npm run android
```

### 3. Run on iOS (macOS only)
```bash
cd ios && pod install && cd ..
npm run ios
```

### Demo Login Credentials (DummyJSON)
You can register a simulated account via the Register screen, or tap **"Use Demo Credentials (emilys)"** on the Login screen:
- **Username:** `emilys`
- **Password:** `emilyspass`

---

## Testing Deep Links (`astrolink://item/<id>`)

Replace `28000` with any valid Spaceflight News article ID (visible on the Details screen under **Deep Link URI**).

**Android (ADB):**
```bash
adb shell am start -W -a android.intent.action.VIEW -d "astrolink://item/28000" com.astrolink
```

**iOS Simulator:**
```bash
xcrun simctl openurl booted "astrolink://item/28000"
```

---

## Running Tests & Quality Checks

```bash
# TypeScript type-check
npx tsc --noEmit

# ESLint
npm run lint

# Jest unit tests
npm test
```

---

## Screenshots

> Add your emulator/device screenshots under `docs/screenshots/` before final submission.

| Login | Home (Dark Mode) | Article Details & Deep Link | Favourites | Share Sheet |
| :---: | :---: | :---: | :---: | :---: |
| ![Login](docs/screenshots/login.png) | ![Home](docs/screenshots/home.png) | ![Details](docs/screenshots/details.png) | ![Favourites](docs/screenshots/favourites.png) | ![Share](docs/screenshots/share.png) |
