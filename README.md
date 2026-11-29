# MandiMitra (మండి మిత్ర) — v2.0.0

Free, open-source, **offline-first** pre-departure market advisory, 12% statutory moisture audit, and net take-home cash comparator for smallholder turmeric and paddy farmers in Telangana and India.

- **Live Web / PWA:** [https://mandimitra-opal.vercel.app](https://mandimitra-opal.vercel.app)
- **Android APK Release:** [Download MandiMitra-Android.apk (v2.0.0)](https://github.com/sohamghugare7/mandimitra/releases/download/v2.0.0/MandiMitra-Android.apk)
- **Repository:** [https://github.com/sohamghugare7/mandimitra](https://github.com/sohamghugare7/mandimitra)
- **Architecture & Mobile Builds:** [ARCHITECTURE.md](ARCHITECTURE.md)
- **Contact:** `auralexstudio.ai@gmail.com`

---

## Core Principles

- **Offline-First & Local-Only:** Works without internet. Native Android bundles all assets inside the APK for offline first launch; the web PWA caches all routes and assets on the first online visit via `public/sw.js`.
- **Zero AI & Zero Cloud:** No Firebase, no remote APIs, no login, no pricing/subscriptions, no analytics tracking, and no AI guesswork.
- **IndexedDB Persistence:** Calculation history and settings (`theme`, `lang`) are stored locally in `mandimitra-db` with JSON backup export, validated import, and confirmed reset.
- **Trilingual UI & Voice Summary:** English, Telugu (`తెలుగు`), and Hindi (`हिन्दी`) with Web Speech read-aloud support.

## 4-Step Workflow

1. **Market Advisory:** Check Normal (`4,600`), Moderate (`7,450`), or Glut (`12,800` bags) arrival scenarios for Turmeric Finger, Turmeric Bulb, or Paddy Grade-A.
2. **Moisture Audit:** Compare statutory `12%`–`14%` limits and physical Snap Test cues against arbitrary trader cuts.
3. **Net Profit Compare:** Subtract vehicle freight and hamali (`₹25/bag`) across Nizamabad APMC, Armoor Sub-Market, and Pallikonda FPO.
4. **Offline Directory & History:** Browse 206 bundled Telangana APMCs across 33 districts and manage saved checks in IndexedDB.

## Mobile Installation

- **Android:** Download `MandiMitra-Android.apk` from [GitHub Releases](https://github.com/sohamghugare7/mandimitra/releases/tag/v2.0.0) (Android 8.0+) or install via Chrome (`Menu -> Install app`).
- **iOS (iPhone / iPad):** Native `.ipa` distribution requires Apple Developer signing & macOS/Xcode. Install the offline PWA directly from Safari (`Share -> Add to Home Screen`).

## Build & Verify

```bash
npm ci
npm run typecheck
npm run build
npx cap sync
```

See [ARCHITECTURE.md](ARCHITECTURE.md), [CONTRIBUTING.md](CONTRIBUTING.md), and [SECURITY.md](SECURITY.md) for full details.
