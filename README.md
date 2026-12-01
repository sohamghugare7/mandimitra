# MandiMitra (మండి మిత్ర) — TFIC 1.0 (TL8326)

Offline-first mandi intelligence for Telangana's turmeric and paddy farmers, built by **Soham Ghugare** (PMSHRI ZPHS Pallikonda, Nizamabad).

## Live Links
- **Landing & Web App:** https://mandimitra-opal.vercel.app (`/app` for the 4-tab farmer tool)
- **Live AGMARKNET Endpoint:** `GET /api/rates` (`api/rates.js`, powered by `api.data.gov.in` with checked offline snapshot fallback)
- **Source Repository:** https://github.com/sohamghugare7/mandimitra

## Architecture (`v1`)
1. **Landing + Shared Splash (`src/App.tsx`):** Clean hashtag-free navigation, Lenis smooth scroll inertia, light-mode default with dark toggle, and trilingual support (`EN` / `తెలుగు` / `हिन्दी`).
2. **4-Tab Farmer Web App (`src/components/MandiWebApp.tsx`, `src/lib/mandiData.ts`):**
   - **Market Rates:** Live AGMARKNET (`data.gov.in`) + checked offline snapshot fallback by State, District, Mandi, and Crop.
   - **Moisture Check:** Statutory `12%–17%` baselines + zero-hardware Snap Test against typical `3–5 kg/bag` trader cuts.
   - **Compare Earnings:** Deterministic net cash comparison across Nizamabad APMC, Armoor Market Yard, and Pallikonda FPO after freight, `₹25/bag` hamali, and fees.
   - **Mandis & History:** Searchable Telangana APMC directory + local-only IndexedDB calculation history.
   - **Settings & About:** Theme, language, 2-question setup reset, local data reset, and plain-language guide to all 4 tabs.
3. **Mobile Apps (`v1` via Capacitor):**
   - **Android (`android/`):** Native Capacitor Android project (`in.mandimitra.app`, version `1.0`).
   - **iOS (`ios/`):** Native Capacitor Xcode project (`in.mandimitra.app`, version `1.0`).

## Local Development
```bash
npm install
npm run build
npx cap sync
```
