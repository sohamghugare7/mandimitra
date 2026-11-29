# MandiMitra (మండి మిత్ర)

Free, open-source, **offline-first** pre-departure market advisory, 12% statutory moisture audit, and net take-home cash comparator for smallholder turmeric and paddy farmers in Telangana and India.

- **Live Web / PWA:** [https://mandimitra-opal.vercel.app](https://mandimitra-opal.vercel.app)
- **Repository:** [https://github.com/sohamghugare7/mandimitra](https://github.com/sohamghugare7/mandimitra)
- **Contact:** `auralexstudio.ai@gmail.com`

---

## Key Principles

- **Offline-First & Local-Only:** Works without internet after the first load via Service Worker caching. Zero remote APIs, zero cloud databases, zero login/pricing, and zero AI.
- **IndexedDB Persistence:** Saved pre-departure calculations and user preferences (`theme`, `lang`) are stored locally in `mandimitra-db` with JSON backup export, validated import, and reset controls.
- **Deterministic Math:** Transparent weight, moisture (`12%` turmeric / `14%` paddy statutory baseline), hamali (`₹25/bag`), and freight calculations.
- **Trilingual UI & Voice Summary:** English, Telugu (`తెలుగు`), and Hindi (`हिन्दी`) with Web Speech API read-aloud support.

## 4-Step Workflow

1. **Market Advisory:** Evaluate arrival inflow risk (`4,600` normal / `7,450` moderate / `12,800` glut bags) across Turmeric Finger, Turmeric Bulb, and Paddy Grade-A.
2. **Moisture Audit:** Compare statutory moisture limits and physical Snap Test cues against arbitrary trader deductions.
3. **Net Profit Compare:** Subtract vehicle freight and handling costs across Nizamabad APMC, Armoor Sub-Market, and Pallikonda FPO.
4. **Offline Telangana Market Directory & History:** Browse 206 bundled Telangana APMCs across 33 districts and manage saved checks in IndexedDB.

## Run Locally

```bash
npm install
npm run typecheck
npm run build
npm run dev
```
