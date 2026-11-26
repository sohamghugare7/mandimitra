"use client";

import { useEffect, useMemo, useState } from "react";

import { ArrivalSparkline, PrintableSlip } from "@/components/BrandCharts";
import MandiMitraLogo from "@/components/MandiMitraLogo";
import {
  CentersSection,
  MoistureAuditPanel,
  NetComparatorPanel,
  ScenarioAndCropPanel,
} from "@/components/MandiSections";
import { decimal, inr, num } from "@/lib/format";
import { buildSpeechSummary, COPY } from "@/lib/i18n";
import { LANGUAGES, LANGUAGE_LABELS, SPEECH_LOCALE, type Lang } from "@/lib/lang";
import {
  ARRIVAL_TREND,
  auditMoisture,
  compareChannels,
  getCrop,
  getPolish,
  getScenario,
  getVehicle,
  type CropId,
  type PolishId,
  type ScenarioId,
  type VehicleId,
} from "@/lib/market";

type MobileTab = "advisory" | "moisture" | "compare" | "centers";

export default function MandiEngine({ mode }: { mode: "desktop" | "mobile" }) {
  const [lang, setLang] = useState<Lang>("en");
  const [scenarioId, setScenarioId] = useState<ScenarioId>("normal");
  const [cropId, setCropId] = useState<CropId>("turmeric-finger");
  const [polishId, setPolishId] = useState<PolishId>("double");
  const [moisture, setMoisture] = useState<number>(13.5);
  const [lotBags, setLotBags] = useState<number>(15);
  const [vehicleId, setVehicleId] = useState<VehicleId>("tractor");
  const [activeTab, setActiveTab] = useState<MobileTab>("advisory");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const pack = COPY[lang];
  const scenario = getScenario(scenarioId);
  const crop = getCrop(cropId);
  const polish = getPolish(polishId);
  const vehicle = getVehicle(vehicleId);

  const audit = useMemo(
    () => auditMoisture(moisture, crop, lotBags),
    [moisture, crop, lotBags],
  );
  const comparison = useMemo(
    () =>
      compareChannels({
        bags: lotBags,
        crop,
        polish,
        vehicle,
        scenario,
        moisture,
      }),
    [lotBags, crop, polish, vehicle, scenario, moisture],
  );

  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleSpeech = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const winnerDest = pack.compare.destinations[comparison.winner.destination.id].name;
    const text = buildSpeechSummary({
      lang,
      traffic: scenario.traffic,
      bagsArrival: scenario.bags,
      cropName: pack.crops.labels[crop.id],
      moisture,
      lotBags,
      protectedRupees: audit.protectedPerLot,
      winnerName: winnerDest,
      winnerNet: comparison.winner.net,
    });

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = SPEECH_LOCALE[lang];
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const advisorPanel = (
    <aside
      aria-label={pack.advisor.title}
      className="flex flex-col justify-between rounded-2xl bg-forest-deep p-5 text-white shadow-sm"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-amber-300">
              ● {pack.advisor.title}
            </span>
            <p className="mt-2 text-xs leading-5 text-emerald-100/85">
              {pack.advisor.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={toggleSpeech}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-turmeric px-3.5 text-xs font-extrabold text-forest-deep transition-transform active:scale-95"
          >
            {isSpeaking ? pack.advisor.stopBtn : pack.advisor.listenBtn}
          </button>
        </div>

        <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-emerald-200/80">
            {pack.advisor.recommendedChannel}
          </p>
          <p className="mt-1 text-base font-extrabold text-white">
            {pack.compare.destinations[comparison.winner.destination.id].name}
          </p>
          <p className="numeric mt-1 text-2xl font-extrabold text-amber-300">
            {inr(comparison.winner.net)}
          </p>
          <p className="mt-2 text-xs leading-5 text-emerald-100">
            {pack.scenarios.advice[scenario.traffic]}
          </p>
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-bold text-emerald-100">
              {pack.advisor.trendTitle}
            </span>
            <span className="numeric text-xs font-bold text-amber-300">
              {num(scenario.bags)} bags
            </span>
          </div>
          <div className="mt-2">
            <ArrivalSparkline points={ARRIVAL_TREND[scenarioId]} traffic={scenario.traffic} />
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setScenarioId("glut")}
          className="min-h-[44px] rounded-xl border border-white/15 bg-white/10 px-3 text-xs font-bold text-white hover:bg-white/15"
        >
          {pack.advisor.quickChips.glut}
        </button>
        <button
          type="button"
          onClick={() => setMoisture(15.5)}
          className="min-h-[44px] rounded-xl border border-white/15 bg-white/10 px-3 text-xs font-bold text-white hover:bg-white/15"
        >
          {pack.advisor.quickChips.moisture15}
        </button>
        <button
          type="button"
          onClick={() => {
            setScenarioId("normal");
            setMoisture(12);
          }}
          className="min-h-[44px] rounded-xl border border-white/15 bg-white/10 px-3 text-xs font-bold text-white hover:bg-white/15"
        >
          {pack.advisor.quickChips.reset}
        </button>
      </div>
    </aside>
  );

  if (mode === "mobile") {
    return (
      <div className="min-h-dvh bg-canvas text-ink">
        <div className="screen-only mx-auto flex min-h-dvh w-full max-w-md flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-hairline bg-white/95 px-3 backdrop-blur">
            <MandiMitraLogo size={30} showWordmark />
            <div className="flex items-center gap-1.5">
              <div className="inline-flex rounded-xl border border-hairline bg-canvas p-0.5">
                {LANGUAGES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`min-h-[36px] min-w-[36px] rounded-lg px-2 text-[11px] font-extrabold ${
                      lang === code ? "bg-forest text-white" : "text-body"
                    }`}
                  >
                    {code === "en" ? "EN" : code === "te" ? "తె" : "हि"}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={toggleSpeech}
                aria-label={pack.advisor.listenBtn}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-turmeric px-3 text-xs font-extrabold text-forest-deep"
              >
                {isSpeaking ? pack.advisor.stopBtn : pack.advisor.listenBtn}
              </button>
            </div>
          </header>

          <main className="flex-1 space-y-4 px-3 pb-24 pt-4">
            <div className="rounded-2xl bg-forest-deep p-4 text-white">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  {pack.advisor.recommendedChannel}
                </span>
                <span className="numeric text-xs text-emerald-200">
                  {num(lotBags)} {pack.moisture.bagsUnit} · {decimal(moisture)}%
                </span>
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <p className="text-base font-extrabold">
                  {pack.compare.destinations[comparison.winner.destination.id].name}
                </p>
                <p className="numeric text-xl font-extrabold text-amber-300">
                  {inr(comparison.winner.net)}
                </p>
              </div>
            </div>

            {activeTab === "advisory" ? (
              <ScenarioAndCropPanel
                lang={lang}
                scenarioId={scenarioId}
                onScenarioChange={setScenarioId}
                cropId={cropId}
                onCropChange={setCropId}
                polishId={polishId}
                onPolishChange={setPolishId}
                scenario={scenario}
              />
            ) : null}

            {activeTab === "moisture" ? (
              <MoistureAuditPanel
                lang={lang}
                crop={crop}
                moisture={moisture}
                onMoistureChange={setMoisture}
                lotBags={lotBags}
                onLotChange={setLotBags}
                audit={audit}
              />
            ) : null}

            {activeTab === "compare" ? (
              <NetComparatorPanel
                lang={lang}
                vehicleId={vehicleId}
                onVehicleChange={setVehicleId}
                comparison={comparison}
                onPrint={() => window.print()}
              />
            ) : null}

            {activeTab === "centers" ? <CentersSection lang={lang} compact /> : null}
          </main>

          <nav
            aria-label="Mobile sections"
            className="safe-bottom fixed inset-x-0 bottom-0 z-40 mx-auto flex h-[68px] w-full max-w-md items-center border-t border-hairline bg-white/95 backdrop-blur"
          >
            {(
              [
                ["advisory", pack.mobileTabs.advisory],
                ["moisture", pack.mobileTabs.moisture],
                ["compare", pack.mobileTabs.compare],
                ["centers", pack.mobileTabs.centers],
              ] as [MobileTab, string][]
            ).map(([tabId, label]) => (
              <button
                key={tabId}
                type="button"
                aria-selected={activeTab === tabId}
                onClick={() => setActiveTab(tabId)}
                className="mobile-tab"
              >
                <span
                  className={`h-1.5 w-6 rounded-full ${
                    activeTab === tabId ? "bg-turmeric" : "bg-transparent"
                  }`}
                />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <PrintableSlip
          lang={lang}
          cropName={pack.crops.labels[crop.id]}
          lotBags={lotBags}
          moisture={moisture}
          audit={audit}
          winner={comparison.winner}
          bagsArrival={scenario.bags}
        />
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <div className="screen-only">
        <header className="site-nav sticky top-0 z-30 border-b border-hairline bg-white/92 backdrop-blur">
          <div className="shell flex h-16 items-center justify-between gap-4">
            <MandiMitraLogo size={34} showWordmark />

            <nav className="hidden items-center gap-6 text-sm font-bold text-body lg:flex">
              <a href="#advisory" className="hover:text-forest">
                {pack.nav.advisory}
              </a>
              <a href="#moisture" className="hover:text-forest">
                {pack.nav.moisture}
              </a>
              <a href="#compare" className="hover:text-forest">
                {pack.nav.compare}
              </a>
              <a href="#agmarknet" className="hover:text-forest">
                {pack.nav.agmarknet}
              </a>
              <a href="#fpo-desk" className="hover:text-forest">
                {pack.nav.fpo}
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-xl border border-hairline bg-canvas p-1">
                {LANGUAGES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`min-h-[36px] rounded-lg px-2.5 text-xs font-extrabold transition-colors ${
                      lang === code ? "bg-forest text-white" : "text-body hover:text-forest"
                    }`}
                  >
                    {LANGUAGE_LABELS[code]}
                  </button>
                ))}
              </div>
              <a href="/mobile" className="button-primary hidden text-xs sm:inline-flex">
                {pack.nav.openMobile}
              </a>
            </div>
          </div>
        </header>

        <section className="hero-field relative bg-gradient-to-br from-forest to-forest-deep pb-24 pt-14 text-white sm:pb-28 sm:pt-20">
          <div className="shell">
            <span className="eyebrow border-white/25 bg-white/10 text-amber-200">
              {pack.hero.eyebrow}
            </span>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">
              {pack.hero.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-emerald-100/90 sm:text-lg">
              {pack.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#engine"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-white px-6 text-sm font-extrabold text-forest transition-transform hover:-translate-y-0.5"
              >
                {pack.hero.ctaPrimary}
              </a>
              <a
                href="/mobile"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/35 bg-white/10 px-6 text-sm font-extrabold text-white transition-transform hover:-translate-y-0.5"
              >
                {pack.hero.ctaSecondary}
              </a>
            </div>
          </div>
        </section>

        <section className="shell -mt-12 relative z-10">
          <div className="grid gap-4 rounded-2xl border border-hairline bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
            {pack.kpis.map((item) => (
              <div key={item.label} className="rounded-xl bg-canvas p-4">
                <p className="numeric text-2xl font-extrabold text-forest">{item.value}</p>
                <p className="mt-1 text-xs font-semibold leading-5 text-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="shell mt-12">
          <h2 className="max-w-2xl text-2xl font-extrabold tracking-tight text-forest sm:text-3xl">
            {pack.bentoSectionTitle}
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {pack.bento.map((card, idx) => (
              <div key={card.title} className="workspace-card p-5">
                <span className="numeric text-xs font-extrabold text-turmeric-hover">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-lg font-extrabold text-forest">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{card.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="engine" className="shell mt-12 pb-16">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <ScenarioAndCropPanel
                lang={lang}
                scenarioId={scenarioId}
                onScenarioChange={setScenarioId}
                cropId={cropId}
                onCropChange={setCropId}
                polishId={polishId}
                onPolishChange={setPolishId}
                scenario={scenario}
              />
              <MoistureAuditPanel
                lang={lang}
                crop={crop}
                moisture={moisture}
                onMoistureChange={setMoisture}
                lotBags={lotBags}
                onLotChange={setLotBags}
                audit={audit}
              />
              <NetComparatorPanel
                lang={lang}
                vehicleId={vehicleId}
                onVehicleChange={setVehicleId}
                comparison={comparison}
                onPrint={() => window.print()}
              />
              <CentersSection lang={lang} />
            </div>

            <div className="lg:sticky lg:top-20 lg:col-span-4">{advisorPanel}</div>
          </div>
        </section>

        <footer className="site-footer border-t border-hairline bg-white py-8">
          <div className="shell flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
            <MandiMitraLogo size={26} showWordmark />
            <p>{pack.footerNote}</p>
          </div>
        </footer>
      </div>

      <PrintableSlip
        lang={lang}
        cropName={pack.crops.labels[crop.id]}
        lotBags={lotBags}
        moisture={moisture}
        audit={audit}
        winner={comparison.winner}
        bagsArrival={scenario.bags}
      />
    </div>
  );
}
