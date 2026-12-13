# AI Usage Log (`AI_USAGE.md`)

This document describes how AI coding tools were used while building **AstroLink** and highlights specific instances where AI-generated output was reviewed, corrected, or adapted during real device/emulator testing.

---

## What AI Was Used For

- **Project Scaffolding & Native Configuration:** Assisted with React Native CLI (`0.89.0`) initialization, `AndroidManifest.xml` deep-link intent filters (`astrolink://`), `Info.plist` URL schemes (`CFBundleURLTypes`), and `react-native-vector-icons` Feather font configuration.
- **Boilerplate & Feature Implementation:** Helped draft Redux Toolkit slices (`authSlice`, `favouritesSlice`, `themeSlice`), RTK Query API definitions (`authApi`, `spaceflightApi`), Zod validation schemas, reusable themed UI components, and the Profile modal.
- **Visual Assets & UI Polish:** Generated the custom AstroLink emblem logo (`src/assets/images/astrolink-logo.jpg`) and full-bleed obsidian astronaut auth backdrop (`src/assets/images/auth-astronaut-bg.jpg`) to match my target visual direction.
- **Unit Testing:** Assisted in writing 5 Jest unit test suites (16 tests) covering Zod schemas, Keychain session storage, Redux reducers, and deep-link URI parsing utilities.

---

## Cases Where AI Output Was Corrected or Changed

### 1. Android Gradle Build Failure — `async-storage` v3 KSP vs. Kotlin `2.3.21`
- **What happened:** Installing `@react-native-async-storage/async-storage` pulled in `v3.1.1`, which uses Room + KSP (`ksp-2.1.0-1.0.28`). Running Gradle sync and `:app:assembleDebug` failed with `NoSuchMethodError: KotlinCompile$ClasspathSnapshotProperties.getUseClasspathSnapshot()` because React Native `0.89.0` uses Kotlin `2.3.21`.
- **Why it was changed:** After inspecting the Gradle `--stacktrace` output, I downgraded `@react-native-async-storage/async-storage` to `v2` (which uses standard SQLite with no KSP dependency and keeps the exact same JS API). The full Android debug build then succeeded cleanly.

### 2. Metro Transform Error with `zod` v4 (`export * as ...`)
- **What happened:** Launching the app on the Android emulator returned a Metro 500 `TransformError` inside `node_modules/zod/v4/classic/external.js` stating that namespace re-exports require `@babel/plugin-transform-export-namespace-from`. Installing the latest version initially failed with a peer dependency conflict against `@babel/core@^7.25.2`.
- **Why it was changed:** I installed the Babel v7-compatible `@babel/plugin-transform-export-namespace-from@^7.25.0`, registered it in `babel.config.js`, and verified the Android bundle compiled cleanly with `npx react-native bundle --reset-cache`.

### 3. React Native 0.89 `StatusBar` & `TextInput` Ref Type Changes
- **What happened:** The initial `RootNavigator.tsx` passed `backgroundColor` to `<StatusBar />` (removed in RN 0.89 edge-to-edge types), and `AppInput.tsx` typed its forwarded ref as `TextInput` instead of `React.ComponentRef<typeof TextInput>`, causing `tsc --noEmit` errors.
- **Why it was changed:** Removed the deprecated `StatusBar` `backgroundColor` prop, exported `AppInputRef = React.ComponentRef<typeof TextInput>`, and wrapped `onSubmitEditing` callbacks cleanly so TypeScript compiles with zero errors.

### 4. RTK Query `refetch` Return Type vs. `RefreshControl` `onRefresh`
- **What happened:** Passing RTK Query's `refetch` directly to `<RefreshControl onRefresh={refetch} />` in `HomeScreen.tsx` caused a strict TypeScript mismatch because `refetch` returns `QueryActionCreatorResult` rather than `void | Promise<void>`.
- **Why it was changed:** Wrapped the call in `onRefresh={() => { refetch(); }}` so the prop strictly satisfies `RefreshControlProps`.

### 5. Deferred Deep Linking Across the Auth Boundary & Auth UI Redesign
- **What happened:** A basic React Navigation `linking` config only routes deep links when the target screen exists in the active navigator, and the initial generic card-based Login screen didn't match the visual polish I wanted.
- **Why it was changed:** Scoped React Navigation's `linking` prop to the authenticated state and added a `Linking` listener in `RootNavigator.tsx` that queues `pendingDeepLinkItemId` in Redux while logged out, navigating automatically after login. I also redesigned the auth screens around a full-bleed astronaut backdrop, custom logo wordmark (`BrandLogo`), and a `glassDark` input variant so form fields stay readable regardless of Light/Dark mode.

### 6. ESLint & Jest ESM Configuration
- **What happened:** ESLint flagged `no-undef` errors for `jest` globals in `jest.setup.js` and `react-native/no-inline-styles` warnings in `ArticleCard.tsx` and `AppInput.tsx`; Jest also failed to parse `react-redux` ESM imports when testing `authSlice`.
- **Why it was changed:** Added `/* eslint-env jest */` to `jest.setup.js`, moved dynamic styles into `StyleSheet.create`, and added `react-redux` to `transformIgnorePatterns` in `jest.config.js` — achieving 0 ESLint errors/warnings and 16/16 passing tests.
