import { useEffect, useMemo, useState } from "react";
import {
  CROP_STANDARDS,
  STATE_DISTRICTS,
  TELANGANA_APMCS,
  calculateMoistureAudit,
  clearAllCalculations,
  compareMandiEarnings,
  deleteCalculation,
  fetchMandiRates,
  getCalculations,
  saveCalculation,
  type MandiRateRow,
  type SavedCalculation,
} from "../lib/mandiData";

export type AppTab = "rates" | "moisture" | "compare" | "history" | "settings";

interface SetupState {
  state: string;
  district: string;
  crop: string;
  offlineStorage: boolean;
  voiceAloud: boolean;
  completed: boolean;
}

const SETUP_KEY = "mm-app-setup-v1";

function loadSetup(): SetupState {
  try {
    const raw = localStorage.getItem(SETUP_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.completed) return parsed;
    }
  } catch {}
  return {
    state: "Telangana",
    district: "Nizamabad",
    crop: "All crops",
    offlineStorage: true,
    voiceAloud: true,
    completed: false,
  };
}

function formatINR(n: number): string {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

function formatToday(): string {
  return new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/* Crisp SVG Icons */
const RupeeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3a4 4 0 0 0 0-8" />
  </svg>
);
const DropletIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
  </svg>
);
const CalcIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
  </svg>
);
const PinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const GearIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const BrandMark = () => (
  <svg width="30" height="30" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <rect width="64" height="64" rx="14" fill="#173F2F" />
    <path d="M14 46V20l18 13 18-13v26" stroke="#8CCBA8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M23 46V32l9 6.5L41 32v14" stroke="#E8A817" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function MandiWebApp({
  theme,
  onToggleTheme,
  lang,
  setLang,
  onBackToLanding,
}: {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  lang: "en" | "te" | "hi";
  setLang: (l: "en" | "te" | "hi") => void;
  onBackToLanding: () => void;
}) {
  const [setup, setSetup] = useState<SetupState>(loadSetup);
  const [onboardStep, setOnboardStep] = useState<1 | 2>(1);
  const [tab, setTab] = useState<AppTab>("rates");

  // Market Rates filters
  const [stateFilter, setStateFilter] = useState(setup.state);
  const [districtFilter, setDistrictFilter] = useState(setup.district);
  const [marketFilter, setMarketFilter] = useState("All mandis");
  const [cropFilter, setCropFilter] = useState(setup.crop || "All crops");
  const [rates, setRates] = useState<MandiRateRow[]>([]);
  const [rateSource, setRateSource] = useState("Checking AGMARKNET · data.gov.in…");
  const [isLive, setIsLive] = useState(false);
  const [loadingRates, setLoadingRates] = useState(false);

  // Moisture Check state
  const [mCropId, setMCropId] = useState("turmeric-finger");
  const [mPct, setMPct] = useState(12.0);
  const [mBags, setMBags] = useState(15);
  const [mPrice, setMPrice] = useState(15850);

  // Compare Earnings state
  const [cCropId, setCCropId] = useState("turmeric-finger");
  const [cBags, setCBags] = useState(15);
  const [cKm, setCKm] = useState(32);
  const [cPrice, setCPrice] = useState(15850);

  // History & Directory state
  const [history, setHistory] = useState<SavedCalculation[]>([]);
  const [mandiQuery, setMandiQuery] = useState("");
  const [savedNotice, setSavedNotice] = useState("");
  const [settingsSub, setSettingsSub] = useState<"prefs" | "about">("prefs");

  const districtsForState = useMemo(() => {
    return STATE_DISTRICTS[stateFilter] || ["Nizamabad"];
  }, [stateFilter]);

  const marketsForDistrict = useMemo(() => {
    const list = TELANGANA_APMCS.filter(
      (m) => m.district.toLowerCase() === districtFilter.toLowerCase()
    ).map((m) => m.name);
    return ["All mandis", ...list];
  }, [districtFilter]);

  const loadRates = async () => {
    setLoadingRates(true);
    const res = await fetchMandiRates({
      state: stateFilter,
      district: districtFilter,
      market: marketFilter,
      crop: cropFilter,
    });
    setRates(res.rows);
    setRateSource(res.source);
    setIsLive(res.live);
    setLoadingRates(false);
  };

  useEffect(() => {
    if (setup.completed) {
      loadRates();
      getCalculations().then(setHistory);
    }
  }, [setup.completed, stateFilter, districtFilter, marketFilter, cropFilter]);

  const finishOnboarding = () => {
    const next: SetupState = { ...setup, completed: true };
    setSetup(next);
    setStateFilter(next.state);
    setDistrictFilter(next.district);
    setCropFilter(next.crop);
    try {
      localStorage.setItem(SETUP_KEY, JSON.stringify(next));
    } catch {}
    setTab("rates");
    window.history.replaceState(null, "", "/app/rates");
  };

  const switchTab = (next: AppTab) => {
    setTab(next);
    const path = next === "rates" ? "/app" : `/app/${next}`;
    window.history.replaceState(null, "", path);
  };

  const moistureRes = useMemo(
    () =>
      calculateMoistureAudit({
        cropId: mCropId,
        measuredPct: mPct,
        bags: mBags,
        bagKg: 50,
        pricePerQtl: mPrice,
      }),
    [mCropId, mPct, mBags, mPrice]
  );

  const compareRows = useMemo(
    () =>
      compareMandiEarnings({
        cropId: cCropId,
        bags: cBags,
        bagKg: 50,
        basePricePerQtl: cPrice,
        distanceKm: cKm,
      }),
    [cCropId, cBags, cKm, cPrice]
  );

  const handleSaveCalc = async (item: SavedCalculation) => {
    await saveCalculation(item);
    const updated = await getCalculations();
    setHistory(updated);
    setSavedNotice("Saved to device");
    setTimeout(() => setSavedNotice(""), 2200);
  };

  const speakSummary = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "te" ? "te-IN" : lang === "hi" ? "hi-IN" : "en-IN";
    window.speechSynthesis.speak(u);
  };

  const filteredApmcs = useMemo(() => {
    const q = mandiQuery.trim().toLowerCase();
    if (!q) return TELANGANA_APMCS;
    return TELANGANA_APMCS.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.district.toLowerCase().includes(q) ||
        a.specialty.toLowerCase().includes(q)
    );
  }, [mandiQuery]);

  /* ==========================================================================
     ONBOARDING (2-Question Setup + Local Permissions)
     ========================================================================== */
  if (!setup.completed) {
    const dList = STATE_DISTRICTS[setup.state] || ["Nizamabad"];
    return (
      <div className="mm-app-shell">
        <header className="mm-app-top">
          <button type="button" className="mm-brand-btn" onClick={onBackToLanding}>
            <BrandMark />
            <span>MandiMitra</span>
          </button>
          <button type="button" className="mm-icon-btn" onClick={onToggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </header>

        <main className="mm-onboard-wrap">
          <div className="mm-onboard-card">
            <p className="mm-kicker">Quick Setup · Step {onboardStep} of 2</p>
            {onboardStep === 1 ? (
              <>
                <h1 className="mm-h1">Set your mandi & crop</h1>
                <p className="mm-sub">Two quick answers so today&apos;s rates open ready for you.</p>

                <div className="mm-q-group">
                  <label className="mm-field">
                    <span>1. Where do you sell? (State & District)</span>
                    <div className="mm-row-2">
                      <select
                        value={setup.state}
                        onChange={(e) => {
                          const st = e.target.value;
                          const firstDist = (STATE_DISTRICTS[st] || ["Nizamabad"])[0];
                          setSetup((s) => ({ ...s, state: st, district: firstDist }));
                        }}
                      >
                        {Object.keys(STATE_DISTRICTS).map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                      <select
                        value={setup.district}
                        onChange={(e) => setSetup((s) => ({ ...s, district: e.target.value }))}
                      >
                        {dList.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                  </label>

                  <label className="mm-field">
                    <span>2. What is your main crop?</span>
                    <select
                      value={setup.crop}
                      onChange={(e) => setSetup((s) => ({ ...s, crop: e.target.value }))}
                    >
                      <option value="All crops">All crops</option>
                      {CROP_STANDARDS.map((c) => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <button type="button" className="mm-primary-btn" onClick={() => setOnboardStep(2)}>
                  Proceed
                </button>
              </>
            ) : (
              <>
                <h1 className="mm-h1">Local-only permissions</h1>
                <p className="mm-sub">No login or cloud tracking. Everything stays on this device.</p>

                <div className="mm-q-group">
                  <label className="mm-check-row">
                    <input
                      type="checkbox"
                      checked={setup.offlineStorage}
                      onChange={(e) => setSetup((s) => ({ ...s, offlineStorage: e.target.checked }))}
                    />
                    <div>
                      <strong>Offline Device Storage (IndexedDB)</strong>
                      <small>Saves your mandi checks and rates on this phone with zero internet.</small>
                    </div>
                  </label>

                  <label className="mm-check-row">
                    <input
                      type="checkbox"
                      checked={setup.voiceAloud}
                      onChange={(e) => setSetup((s) => ({ ...s, voiceAloud: e.target.checked }))}
                    />
                    <div>
                      <strong>Voice Read-Aloud (Optional)</strong>
                      <small>Reads earnings and moisture advice aloud in EN / తెలుగు / हिन्दी.</small>
                    </div>
                  </label>
                </div>

                <div className="mm-btn-pair">
                  <button type="button" className="mm-ghost-btn" onClick={() => setOnboardStep(1)}>
                    Back
                  </button>
                  <button type="button" className="mm-primary-btn" onClick={finishOnboarding}>
                    Open Market Rates
                  </button>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    );
  }

  /* ==========================================================================
     MAIN WEB APP (Matches MandiMitra App UI Design.png)
     ========================================================================== */
  return (
    <div className="mm-app-shell">
      {/* Desktop & Mobile Top Navigation */}
      <header className="mm-app-top">
        <button type="button" className="mm-brand-btn" onClick={onBackToLanding} title="Back to overview">
          <BrandMark />
          <span>MandiMitra</span>
        </button>

        <nav className="mm-top-tabs" aria-label="App sections">
          <button type="button" className={tab === "rates" ? "active" : ""} onClick={() => switchTab("rates")}>
            <RupeeIcon /><span>Market Rates</span>
          </button>
          <button type="button" className={tab === "moisture" ? "active" : ""} onClick={() => switchTab("moisture")}>
            <DropletIcon /><span>Moisture Check</span>
          </button>
          <button type="button" className={tab === "compare" ? "active" : ""} onClick={() => switchTab("compare")}>
            <CalcIcon /><span>Compare Earnings</span>
          </button>
          <button type="button" className={tab === "history" ? "active" : ""} onClick={() => switchTab("history")}>
            <PinIcon /><span>Mandis & History</span>
          </button>
        </nav>

        <div className="mm-top-right">
          <button
            type="button"
            className={`mm-settings-btn ${tab === "settings" ? "active" : ""}`}
            onClick={() => switchTab("settings")}
            aria-label="Settings"
          >
            <GearIcon />
            <span className="mm-hide-sm">Settings</span>
          </button>
          <button type="button" className="mm-icon-btn" onClick={onToggleTheme} aria-label="Toggle dark or light mode">
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </header>

      <main className="mm-app-main">
        {/* TAB 1: MARKET RATES */}
        {tab === "rates" && (
          <section className="mm-pane" aria-label="Today's Mandi Rates">
            <div className="mm-head-row">
              <div>
                <h1 className="mm-h1">Today&apos;s Mandi Rates</h1>
                <p className="mm-date-line">{formatToday()}</p>
              </div>
              <button type="button" className="mm-ghost-btn" onClick={loadRates} disabled={loadingRates}>
                {loadingRates ? "Refreshing…" : "Refresh"}
              </button>
            </div>

            <div className="mm-filter-card">
              <label className="mm-filter-col">
                <span>STATE</span>
                <select
                  value={stateFilter}
                  onChange={(e) => {
                    const st = e.target.value;
                    setStateFilter(st);
                    setDistrictFilter((STATE_DISTRICTS[st] || ["Nizamabad"])[0]);
                    setMarketFilter("All mandis");
                  }}
                >
                  {Object.keys(STATE_DISTRICTS).map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </label>

              <label className="mm-filter-col">
                <span>DISTRICT</span>
                <select
                  value={districtFilter}
                  onChange={(e) => {
                    setDistrictFilter(e.target.value);
                    setMarketFilter("All mandis");
                  }}
                >
                  {districtsForState.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </label>

              <label className="mm-filter-col">
                <span>MANDI (OPTIONAL)</span>
                <select value={marketFilter} onChange={(e) => setMarketFilter(e.target.value)}>
                  {marketsForDistrict.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </label>

              <label className="mm-filter-col">
                <span>CROP</span>
                <select value={cropFilter} onChange={(e) => setCropFilter(e.target.value)}>
                  <option value="All crops">All crops</option>
                  {CROP_STANDARDS.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mm-table-card">
              <div className="mm-table-banner">
                <span>{districtFilter} district · {stateFilter}</span>
                <span className="mm-unit">Prices in ₹ / quintal</span>
              </div>

              <div className="mm-table-wrap">
                <table className="mm-table">
                  <thead>
                    <tr>
                      <th>CROP</th>
                      <th className="mm-col-hide-sm">LOWEST PRICE</th>
                      <th className="mm-col-hide-sm">HIGHEST PRICE</th>
                      <th>TYPICAL PRICE</th>
                      <th className="mm-col-hide-sm">CHANGE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rates.map((r, i) => (
                      <tr key={`${r.crop}-${r.market}-${i}`}>
                        <td>
                          <strong>{r.crop}</strong>
                          <small className="mm-sub-cell">{r.market}</small>
                        </td>
                        <td className="mm-col-hide-sm mm-num">{formatINR(r.lowest)}</td>
                        <td className="mm-col-hide-sm mm-num">{formatINR(r.highest)}</td>
                        <td className="mm-num">
                          <span className="mm-price-pill">{formatINR(r.typical)}</span>
                        </td>
                        <td className="mm-col-hide-sm mm-num">
                          {r.change === null ? (
                            <span className="mm-muted">—</span>
                          ) : r.change >= 0 ? (
                            <span className="mm-pos">+{formatINR(r.change)}</span>
                          ) : (
                            <span className="mm-neg">-{formatINR(Math.abs(r.change))}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mm-table-foot">
                <span className={`mm-dot ${isLive ? "live" : "snap"}`} />
                <span>Source: {rateSource} · verify at mandi auction before selling</span>
              </div>
            </div>
          </section>
        )}

        {/* TAB 2: MOISTURE CHECK */}
        {tab === "moisture" && (
          <section className="mm-pane" aria-label="Moisture Check">
            <div className="mm-head-row">
              <div>
                <h1 className="mm-h1">Moisture Check</h1>
                <p className="mm-date-line">Compare statutory 12%–17% norms &amp; Snap Test against 3–5 kg/bag cuts</p>
              </div>
              {savedNotice && <span className="mm-toast">{savedNotice}</span>}
            </div>

            <div className="mm-grid-2">
              <div className="mm-card">
                <label className="mm-field">
                  <span>Crop</span>
                  <select
                    value={mCropId}
                    onChange={(e) => {
                      const next = CROP_STANDARDS.find((c) => c.id === e.target.value) || CROP_STANDARDS[0];
                      setMCropId(next.id);
                      setMPct(next.statutoryMoisturePct);
                      setMPrice(next.defaultPricePerQtl);
                    }}
                  >
                    {CROP_STANDARDS.map((c) => (
                      <option key={c.id} value={c.id}>{c.name} (Baseline {c.statutoryMoisturePct}%)</option>
                    ))}
                  </select>
                </label>

                <div className="mm-field">
                  <span>Quick Snap Test (no meter needed)</span>
                  <div className="mm-pill-row">
                    {(CROP_STANDARDS.find((c) => c.id === mCropId) || CROP_STANDARDS[0]).snapRules.map((rule) => (
                      <button
                        key={rule.id}
                        type="button"
                        className={`mm-snap-btn ${Math.abs(mPct - rule.moistureEstimate) < 0.6 ? "active" : ""}`}
                        onClick={() => setMPct(rule.moistureEstimate)}
                      >
                        {rule.label}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="mm-field">
                  <span>Measured / Estimated Moisture: <strong>{mPct.toFixed(1)}%</strong></span>
                  <input
                    type="range"
                    min="8"
                    max="22"
                    step="0.5"
                    value={mPct}
                    onChange={(e) => setMPct(Number(e.target.value))}
                  />
                </label>

                <div className="mm-row-2">
                  <label className="mm-field">
                    <span>Bags (50 kg each)</span>
                    <input type="number" min="1" max="500" value={mBags} onChange={(e) => setMBags(Number(e.target.value) || 1)} />
                  </label>
                  <label className="mm-field">
                    <span>Rate (₹ / quintal)</span>
                    <input type="number" min="500" step="50" value={mPrice} onChange={(e) => setMPrice(Number(e.target.value) || 1000)} />
                  </label>
                </div>
              </div>

              <div className="mm-card mm-result-card">
                <div className="mm-res-row">
                  <span>Statutory Baseline ({moistureRes.statutoryPct}%)</span>
                  <strong className="mm-num">{moistureRes.statutoryCutKg} kg cut · {formatINR(moistureRes.statutoryNetCash)}</strong>
                </div>
                <div className="mm-res-row">
                  <span>Typical Unverified Trader Cut (4 kg/bag)</span>
                  <strong className="mm-num mm-neg">{moistureRes.traderCutKg} kg cut · {formatINR(moistureRes.traderNetCash)}</strong>
                </div>
                <div className="mm-res-hero">
                  <span>Protected Value</span>
                  <strong className="mm-num">{formatINR(moistureRes.savedCash)}</strong>
                </div>
                <p className="mm-advice">{moistureRes.advice}</p>

                <div className="mm-btn-pair">
                  <button
                    type="button"
                    className="mm-primary-btn"
                    onClick={() =>
                      handleSaveCalc({
                        id: `m-${Date.now()}`,
                        createdAt: new Date().toISOString(),
                        kind: "moisture",
                        title: `${moistureRes.cropName} · ${mBags} bags (${mPct}%)`,
                        summary: moistureRes.advice,
                        netCash: moistureRes.statutoryNetCash,
                      })
                    }
                  >
                    Save to History
                  </button>
                  {setup.voiceAloud && (
                    <button type="button" className="mm-ghost-btn" onClick={() => speakSummary(moistureRes.advice)}>
                      Read Aloud
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 3: COMPARE EARNINGS */}
        {tab === "compare" && (
          <section className="mm-pane" aria-label="Compare Earnings">
            <div className="mm-head-row">
              <div>
                <h1 className="mm-h1">Compare Earnings</h1>
                <p className="mm-date-line">Net take-home cash after freight, ₹25/bag hamali &amp; APMC fees</p>
              </div>
              {savedNotice && <span className="mm-toast">{savedNotice}</span>}
            </div>

            <div className="mm-filter-card">
              <label className="mm-filter-col">
                <span>CROP</span>
                <select
                  value={cCropId}
                  onChange={(e) => {
                    const next = CROP_STANDARDS.find((c) => c.id === e.target.value) || CROP_STANDARDS[0];
                    setCCropId(next.id);
                    setCPrice(next.defaultPricePerQtl);
                  }}
                >
                  {CROP_STANDARDS.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </label>
              <label className="mm-filter-col">
                <span>BAGS (50 KG)</span>
                <input type="number" min="1" max="500" value={cBags} onChange={(e) => setCBags(Number(e.target.value) || 1)} />
              </label>
              <label className="mm-filter-col">
                <span>DISTANCE (KM)</span>
                <input type="number" min="1" max="300" value={cKm} onChange={(e) => setCKm(Number(e.target.value) || 5)} />
              </label>
              <label className="mm-filter-col">
                <span>BASE RATE (₹/QTL)</span>
                <input type="number" min="500" step="50" value={cPrice} onChange={(e) => setCPrice(Number(e.target.value) || 1000)} />
              </label>
            </div>

            <div className="mm-grid-3">
              {compareRows.map((v) => (
                <article key={v.venue} className={`mm-card ${v.recommended ? "mm-best" : ""}`}>
                  <div className="mm-cmp-head">
                    <strong>{v.venue}</strong>
                    {v.recommended && <span className="mm-price-pill">Best Net</span>}
                  </div>
                  <div className="mm-res-row"><span>Gross ({formatINR(v.ratePerQtl)}/qtl)</span><strong className="mm-num">{formatINR(v.grossCash)}</strong></div>
                  <div className="mm-res-row"><span>Tractor Freight ({v.distanceKm} km)</span><strong className="mm-num">-{formatINR(v.freight)}</strong></div>
                  <div className="mm-res-row"><span>Hamali &amp; Weighing</span><strong className="mm-num">-{formatINR(v.hamaliAndWeighing)}</strong></div>
                  <div className="mm-res-row"><span>Market / Commission Fee</span><strong className="mm-num">-{formatINR(v.marketAndCommission)}</strong></div>
                  <div className="mm-res-hero">
                    <span>Net Take-Home</span>
                    <strong className="mm-num">{formatINR(v.netCash)}</strong>
                  </div>
                </article>
              ))}
            </div>

            <div className="mm-btn-pair" style={{ marginTop: "1rem" }}>
              <button
                type="button"
                className="mm-primary-btn"
                onClick={() => {
                  const best = compareRows.find((r) => r.recommended) || compareRows[0];
                  handleSaveCalc({
                    id: `c-${Date.now()}`,
                    createdAt: new Date().toISOString(),
                    kind: "compare",
                    title: `${best.venue} · ${cBags} bags`,
                    summary: `Net ${formatINR(best.netCash)} after ₹${best.freight} freight & fees`,
                    netCash: best.netCash,
                  });
                }}
              >
                Save Best Option
              </button>
              <button type="button" className="mm-ghost-btn" onClick={() => window.print()}>
                Print Slip
              </button>
            </div>
          </section>
        )}

        {/* TAB 4: MANDIS & HISTORY */}
        {tab === "history" && (
          <section className="mm-pane" aria-label="Mandis and History">
            <div className="mm-head-row">
              <div>
                <h1 className="mm-h1">Mandis &amp; History</h1>
                <p className="mm-date-line">Offline Telangana APMC directory &amp; your local IndexedDB checks</p>
              </div>
            </div>

            <div className="mm-grid-2">
              <div className="mm-card">
                <div className="mm-card-head">
                  <h2>Saved Calculations ({history.length})</h2>
                </div>
                {history.length === 0 ? (
                  <p className="mm-muted">No saved checks yet. Save a Moisture Check or Compare Earnings result.</p>
                ) : (
                  <div className="mm-list">
                    {history.map((item) => (
                      <div key={item.id} className="mm-list-item">
                        <div>
                          <strong>{item.title}</strong>
                          <small>{item.summary}</small>
                        </div>
                        <div className="mm-list-right">
                          <span className="mm-price-pill mm-num">{formatINR(item.netCash)}</span>
                          <button
                            type="button"
                            className="mm-del-btn"
                            onClick={async () => {
                              await deleteCalculation(item.id);
                              setHistory(await getCalculations());
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mm-card">
                <div className="mm-card-head">
                  <h2>Telangana APMC Directory</h2>
                </div>
                <input
                  type="search"
                  className="mm-search"
                  placeholder="Search district or mandi (e.g. Nizamabad, Armoor)…"
                  value={mandiQuery}
                  onChange={(e) => setMandiQuery(e.target.value)}
                />
                <div className="mm-list">
                  {filteredApmcs.map((a) => (
                    <div key={a.name} className="mm-list-item">
                      <div>
                        <strong>{a.name}</strong>
                        <small>{a.district} · {a.specialty}</small>
                      </div>
                      <span className="mm-muted mm-num">{a.distanceKmFromNzb} km</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SETTINGS & ABOUT */}
        {tab === "settings" && (
          <section className="mm-pane" aria-label="Settings and About">
            <div className="mm-head-row">
              <div>
                <h1 className="mm-h1">Settings &amp; About</h1>
                <p className="mm-date-line">Simple preferences and plain-language guide</p>
              </div>
              <div className="mm-pill-row">
                <button
                  type="button"
                  className={`mm-snap-btn ${settingsSub === "prefs" ? "active" : ""}`}
                  onClick={() => setSettingsSub("prefs")}
                >
                  Preferences
                </button>
                <button
                  type="button"
                  className={`mm-snap-btn ${settingsSub === "about" ? "active" : ""}`}
                  onClick={() => setSettingsSub("about")}
                >
                  About the 4 Tabs
                </button>
              </div>
            </div>

            {settingsSub === "prefs" ? (
              <div className="mm-card mm-settings-card">
                <div className="mm-res-row">
                  <span>Appearance</span>
                  <button type="button" className="mm-ghost-btn" onClick={onToggleTheme}>
                    Switch to {theme === "dark" ? "Light" : "Dark"} Mode
                  </button>
                </div>
                <div className="mm-res-row">
                  <span>Language</span>
                  <div className="mm-pill-row">
                    {(["en", "te", "hi"] as const).map((l) => (
                      <button
                        key={l}
                        type="button"
                        className={`mm-snap-btn ${lang === l ? "active" : ""}`}
                        onClick={() => setLang(l)}
                      >
                        {l === "en" ? "English" : l === "te" ? "తెలుగు" : "हिन्दी"}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mm-res-row">
                  <span>Default Location &amp; Crop</span>
                  <button
                    type="button"
                    className="mm-ghost-btn"
                    onClick={() => {
                      localStorage.removeItem(SETUP_KEY);
                      setSetup((s) => ({ ...s, completed: false }));
                      setOnboardStep(1);
                    }}
                  >
                    Re-run 2-Question Setup
                  </button>
                </div>
                <div className="mm-res-row">
                  <span>Local IndexedDB History</span>
                  <button
                    type="button"
                    className="mm-ghost-btn"
                    onClick={async () => {
                      await clearAllCalculations();
                      setHistory([]);
                    }}
                  >
                    Clear Saved History
                  </button>
                </div>
              </div>
            ) : (
              <div className="mm-grid-2">
                <div className="mm-card">
                  <h3>1. Market Rates</h3>
                  <p className="mm-muted">Shows today&apos;s lowest, highest, and typical mandi prices from AGMARKNET (data.gov.in) or our checked offline snapshot when you have no signal.</p>
                </div>
                <div className="mm-card">
                  <h3>2. Moisture Check</h3>
                  <p className="mm-muted">Helps you check if your turmeric or paddy is dry enough (12% for turmeric, 17% for paddy) using the simple Snap Test, so traders cannot take unfair extra kg cuts.</p>
                </div>
                <div className="mm-card">
                  <h3>3. Compare Earnings</h3>
                  <p className="mm-muted">Subtracts tractor rent, ₹25/bag hamali, and market fees so you see your real cash in hand before loading the tractor.</p>
                </div>
                <div className="mm-card">
                  <h3>4. Mandis &amp; History</h3>
                  <p className="mm-muted">Lets you search Telangana market yards offline and keeps a private record of your past checks right inside your phone.</p>
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Mobile Bottom Tab Bar — ICONS ONLY (per Soham's explicit rule) */}
      <nav className="mm-bottom-tabs" aria-label="Mobile navigation">
        <button
          type="button"
          className={tab === "rates" ? "active" : ""}
          onClick={() => switchTab("rates")}
          aria-label="Market Rates"
          title="Market Rates"
        >
          <RupeeIcon />
        </button>
        <button
          type="button"
          className={tab === "moisture" ? "active" : ""}
          onClick={() => switchTab("moisture")}
          aria-label="Moisture Check"
          title="Moisture Check"
        >
          <DropletIcon />
        </button>
        <button
          type="button"
          className={tab === "compare" ? "active" : ""}
          onClick={() => switchTab("compare")}
          aria-label="Compare Earnings"
          title="Compare Earnings"
        >
          <CalcIcon />
        </button>
        <button
          type="button"
          className={tab === "history" ? "active" : ""}
          onClick={() => switchTab("history")}
          aria-label="Mandis and History"
          title="Mandis & History"
        >
          <PinIcon />
        </button>
      </nav>
    </div>
  );
}
