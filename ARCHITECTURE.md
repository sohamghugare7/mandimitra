# MandiMitra Architecture & Mobile Build Guide

## 1. Architecture Overview

MandiMitra is built as a single-codebase Next.js 15 static-exported application (`output: "export"` -> `out/`) that powers:
1. **Web / Offline PWA** (`https://mandimitra-opal.vercel.app`) via `public/sw.js` + `public/manifest.json`.
2. **Android Native App** (`com.mandimitra.app`) via Capacitor (`android/`), bundling `out/` inside APK assets for offline-first launch.
3. **iOS Native Project** (`com.mandimitra.app`) via Capacitor (`ios/`), bundling `out/` for Xcode / TestFlight builds.

### Directory Layout
- `src/app/` — App Router entrypoints (`/`, `/mobile`, `/privacy`, `/terms`), global styles, metadata.
- `src/components/` — `MandiApp`, `MandiEngine`, `MandiSections`, `AgmarknetPanel`, `BrandCharts`, `SettingsPanel`, `ShaderArt`, `SplashScreen`, `ScrollEffects`, `MandiMitraLogo`.
- `src/lib/` — `market.ts` (deterministic math), `db.ts` (IndexedDB `mandimitra-db` v1 + JSON validation), `i18n.ts` (EN/TE/HI), `format.ts`, `lang.ts`.
- `src/data/` — Bundled Telangana APMC snapshot (`206` markets, `33` districts).
- `public/` — Local hero image, SVG logos/icons, `manifest.json`, and `sw.js`.
- `posters/` — Final print-ready exhibition posters (`poster-image-1.png`, `poster-image-2.png`, kept offline for teacher printing, not embedded in the web app).
- `android/` & `ios/` — Capacitor native projects.
- `.github/workflows/` — `android-release.yml` (signed APK/AAB + GitHub Release) & `ios-release.yml`.

## 2. Repeatable Build Commands

### Web & Static Bundle
```bash
npm ci
npm run typecheck
npm run build
npx cap sync
```

### Android Release APK (CI or Local SDK)
Requires Android SDK + Java 17 and environment variables `MANDIMITRA_KEYSTORE_PATH`, `MANDIMITRA_STORE_PASSWORD`, `MANDIMITRA_KEY_ALIAS`, `MANDIMITRA_KEY_PASSWORD`:
```bash
cd android
./gradlew assembleRelease bundleRelease
```

### iOS Build (macOS + Xcode Required)
Requires macOS, Xcode, and Apple Developer signing certificates/provisioning profiles (for TestFlight/App Store).
```bash
npx cap sync ios
xcodebuild -project ios/App/App.xcodeproj -scheme App -sdk iphonesimulator -configuration Release CODE_SIGNING_ALLOWED=NO build
```
