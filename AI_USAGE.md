# AI Usage Log (`AI_USAGE.md`)

This document describes how AI coding tools were used while building **AstroLink** and highlights specific instances where AI-generated output was reviewed, corrected, or adapted.

---

## What AI Was Used For

- **Project Scaffolding & Native Configuration:** Assisted with React Native CLI (`0.89.0`) initialization, `AndroidManifest.xml` deep-link intent filters (`astrolink://`), `Info.plist` URL schemes (`CFBundleURLTypes`), and `react-native-vector-icons` Feather font configuration.
- **Boilerplate & Feature Implementation:** Helped draft Redux Toolkit slices (`authSlice`, `favouritesSlice`, `themeSlice`), RTK Query API definitions (`authApi`, `spaceflightApi`), Zod validation schemas, and reusable themed UI components.
- **Unit Testing:** Assisted in writing Jest unit tests for Zod schemas, Redux reducers, and deep-link URI parsing utilities.

---

## Cases Where AI Output Was Corrected or Changed

### 1. React Native 0.89 `StatusBar` Edge-to-Edge Prop Typing
- **What happened:** The initial `RootNavigator.tsx` implementation passed `backgroundColor={colors.background}` to React Native's `<StatusBar />` component, which is standard in older React Native versions.
- **Why it was changed:** Running `npx tsc --noEmit` on React Native `0.89.0` failed with `TS2769` because edge-to-edge enforcement removed `backgroundColor` from `StatusBarProps`. I removed the deprecated `backgroundColor` prop and kept only `barStyle={colors.statusBarStyle}` while handling top safe-area backgrounds via `SafeAreaView`.

### 2. RTK Query `refetch` Return Type vs. `RefreshControl` `onRefresh`
- **What happened:** Passing RTK Query's `refetch` directly to `<RefreshControl onRefresh={refetch} />` in `HomeScreen.tsx` caused a strict TypeScript mismatch because `refetch` returns a `QueryActionCreatorResult` rather than `void | Promise<void>`.
- **Why it was changed:** I wrapped the call in `onRefresh={() => { refetch(); }}` so the prop strictly satisfies `RefreshControlProps` without suppressing TypeScript checks.

### 3. Deferred Deep Linking When Unauthenticated
- **What happened:** A basic React Navigation `linking` config alone only routes deep links when the target screen exists in the active navigator, meaning opening `astrolink://item/<id>` while logged out would be ignored or trigger an unmatched route.
- **Why it was changed:** I scoped React Navigation's `linking` prop to the authenticated state (`linking={isAuthenticated ? mainAppLinking : undefined}`) and added a `Linking` listener in `RootNavigator.tsx` that parses and queues `pendingDeepLinkItemId` in Redux while logged out, then navigates to `HomeTab → Details` immediately once authentication succeeds.

### 4. ESLint Cleanliness (`jest.setup.js` & `ArticleCard.tsx`)
- **What happened:** ESLint flagged `no-undef` errors for `jest` globals in `jest.setup.js` and `react-native/no-inline-styles` warnings for dynamic `fontWeight` styles in `ArticleCard.tsx`.
- **Why it was changed:** Added `/* eslint-env jest */` to `jest.setup.js` and extracted static font-weight styles into `StyleSheet.create`, achieving zero ESLint errors and zero warnings.
