"use client";

import { useEffect, useMemo, useState } from "react";

import { ArrivalSparkline, PrintableSlip } from "@/components/BrandCharts";
import {
  CentersSection,
  MoistureAuditPanel,
  NetComparatorPanel,
  ScenarioAndCropPanel,
} from "@/components/MandiSections";
import {
  deleteCalculation,
  listCalculations,
  saveCalculation,
  type SavedCalculation,
} from "@/lib/db";
import { decimal, inr, num } from "@/lib/format";
import { buildSpeechSummary, COPY } from "@/lib/i18n";
import { SPEECH_LOCALE, type Lang } from "@/lib/lang";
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

export type WorkspaceTab = "advisory" | "moisture" | "compare" | "centers";

export default function MandiEngine({
  lang,
  onHistoryCountChange,
  historyRefreshKey,
  onPreviewUpdate,
}: {
  lang: Lang;
  onHistoryCountChange?: (count: number) => void;
  historyRefreshKey?: number;
  onPreviewUpdate?: (preview: {
    cropName: string;
    bags: number;
    moisture: number;
    winnerName: string;
    winnerNet: number;
    protectedRupees: number;
    traffic: string;
  }) => void;
}) {
  const [scenarioId, setScenarioId] = useState<ScenarioId>("normal");
  const [cropId, setCropId] = useState<CropId>("turmeric-finger");
  const [polishId, setPolishId] = useState<PolishId>("double");
  const [moisture, setMoisture] = useState<number>(13.5);
  const [lotBags, setLotBags] = useState<number>(15);
  const [vehicleId, setVehicleId] = useState<VehicleId>("tractor");
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("advisory");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [history, setHistory] = useState<SavedCalculation[]>([]);
  const [historyLoading, setHistoryLoading] = useState<boolean>(true);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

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

  const winnerName = pack.compare.destinations[comparison.winner.destination.id].name;

  useEffect(() => {
    onPreviewUpdate?.({
      cropName: pack.crops.labels[crop.id],
      bags: lotBags,
      moisture,
      winnerName,
      winnerNet: comparison.winner.net,
      protectedRupees: audit.protectedPerLot,
      traffic: scenario.traffic,
    });
  }, [
    pack.crops.labels,
    crop.id,
    lotBags,
    moisture,
    winnerName,
    comparison.winner.net,
    audit.protectedPerLot,
    scenario.traffic,
    onPreviewUpdate,
  ]);

  const reloadHistory = async () => {
    setHistoryLoading(true);
    try {
      const rows = await listCalculations();
      setHistory(rows);
      onHistoryCountChange?.(rows.length);
    } catch {
      setHistory([]);
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    void reloadHistory();
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [historyRefreshKey]);

  const toggleSpeech = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const text = buildSpeechSummary({
      lang,
      traffic: scenario.traffic,
      bagsArrival: scenario.bags,
      cropName: pack.crops.labels[crop.id],
      moisture,
      lotBags,
      protectedRupees: audit.protectedPerLot,
      winnerName,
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

  const handleSaveCalculation = async () => {
    try {
      await saveCalculation({
        cropId: crop.id,
        cropName: pack.crops.labels[crop.id],
        scenarioId,
        bags: lotBags,
        moisture,
        vehicleId,
        winnerId: comparison.winner.destination.id,
        winnerName,
        winnerNet: comparison.winner.net,
        protectedRupees: audit.protectedPerLot,
      });
      await reloadHistory();
      setSaveNotice("Saved to local device history (IndexedDB).");
      window.setTimeout(() => setSaveNotice(null), 3000);
    } catch {
      setSaveNotice("Could not save to IndexedDB in this browser.");
    }
  };

  const handleLoadHistory = (row: SavedCalculation) => {
    if (row.cropId === "turmeric-finger" || row.cropId === "turmeric-bulb" || row.cropId === "paddy-grade-a") {
      setCropId(row.cropId);
    }
    if (row.scenarioId === "normal" || row.scenarioId === "moderate" || row.scenarioId === "glut") {
      setScenarioId(row.scenarioId);
    }
    if (row.vehicleId === "auto" || row.vehicleId === "tractor" || row.vehicleId === "mini") {
      setVehicleId(row.vehicleId);
    }
    setLotBags(row.bags);
    setMoisture(row.moisture);
    setSaveNotice(`Loaded record from ${row.createdAt.slice(0, 10)}.`);
    window.setTimeout(() => setSaveNotice(null), 2500);
  };

  const handleDeleteHistory = async (id: string) => {
    await deleteCalculation(id);
    await reloadHistory();
  };

  return (
    <div id="workspace" className="screen-only space-y-8">
      {/* Mobile-first compact tab switcher + Desktop unified view */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-hairline bg-white p-3 dark:border-emerald-900 dark:bg-forest-deep">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="4-step mandi workflow">
          {(
            [
              ["advisory", `1. ${pack.mobileTabs.advisory}`],
              ["moisture", `2. ${pack.mobileTabs.moisture}`],
              ["compare", `3. ${pack.mobileTabs.compare}`],
              ["centers", `4. ${pack.mobileTabs.centers}`],
            ] as [WorkspaceTab, string][]
          ).map(([tabId, label]) => (
            <button
              key={tabId}
              type="button"
              role="tab"
              aria-selected={activeTab === tabId}
              onClick={() => setActiveTab(tabId)}
              className={`min-h-[44px] rounded-xl px-4 text-xs font-extrabold transition ${
                activeTab === tabId
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-canvas text-body hover:text-forest dark:bg-forest/50 dark:text-emerald-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSaveCalculation}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-amber-500 px-4 text-xs font-extrabold text-forest-deep transition hover:bg-amber-400"
          >
            Save to Local History
          </button>
          <button
            type="button"
            onClick={toggleSpeech}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-hairline bg-canvas px-4 text-xs font-extrabold text-forest transition hover:border-emerald-500 dark:border-emerald-700 dark:bg-forest dark:text-emerald-100"
          >
            {isSpeaking ? pack.advisor.stopBtn : pack.advisor.listenBtn}
          </button>
        </div>
      </div>

      {saveNotice ? (
        <p role="status" className="rounded-xl border border-emerald-500/40 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-profit dark:bg-emerald-950 dark:text-emerald-300">
          {saveNotice}
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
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

          {activeTab === "centers" ? <CentersSection lang={lang} /> : null}
        </div>

        {/* Sticky Advisory Summary Sidebar */}
        <aside
          aria-label="Decision Summary"
          className="flex flex-col justify-between rounded-2xl bg-forest-deep p-5 text-white shadow-sm lg:sticky lg:top-20 lg:self-start"
        >
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                  ● Offline Advisory Summary
                </span>
                <p className="mt-2 text-xs leading-5 text-emerald-100/85">
                  Deterministic pre-departure estimate from bundled reference benchmarks.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-emerald-200/80">
                {pack.advisor.recommendedChannel}
              </p>
              <p className="mt-1 text-base font-extrabold text-white">{winnerName}</p>
              <p className="numeric mt-1 text-2xl font-extrabold text-amber-300">
                {inr(comparison.winner.net)}
              </p>
              <p className="mt-1 text-xs text-emerald-200">
                {num(lotBags)} bags · {decimal(moisture)}% moisture · Protected:{" "}
                <strong className="numeric text-amber-300">{inr(audit.protectedPerLot)}</strong>
              </p>
              <p className="mt-2 text-xs leading-5 text-emerald-100">
                {pack.scenarios.advice[scenario.traffic]}
              </p>
            </div>

            <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-bold text-emerald-100">
                  7-Day Reference Inflow Pattern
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
              className="min-h-[44px] flex-1 rounded-xl border border-white/15 bg-white/10 px-3 text-xs font-bold text-white hover:bg-white/15"
            >
              {pack.advisor.quickChips.glut}
            </button>
            <button
              type="button"
              onClick={() => setMoisture(15.5)}
              className="min-h-[44px] flex-1 rounded-xl border border-white/15 bg-white/10 px-3 text-xs font-bold text-white hover:bg-white/15"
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
      </div>

      {/* IndexedDB Saved History Section */}
      <section
        id="history"
        className="workspace-card p-5 sm:p-6 dark:border-emerald-900 dark:bg-forest-deep"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">
              IndexedDB Local History
            </p>
            <h3 className="mt-1 card-heading text-forest dark:text-white">
              Saved Pre-Departure Checks ({history.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={handleSaveCalculation}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-emerald-600 px-4 text-xs font-extrabold text-white hover:bg-emerald-700"
          >
            + Save Current Check
          </button>
        </div>

        {historyLoading ? (
          <p className="mt-4 text-sm text-muted dark:text-emerald-200/70">
            Loading local IndexedDB records...
          </p>
        ) : history.length === 0 ? (
          <p className="mt-4 rounded-xl border border-dashed border-hairline p-4 text-sm text-muted dark:border-emerald-800 dark:text-emerald-200/70">
            No saved calculations yet. Adjust your crop, moisture, or bags above and click{" "}
            <strong>Save to Local History</strong> to store a record on this device.
          </p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {history.map((row) => (
              <div
                key={row.id}
                className="flex flex-col justify-between rounded-xl border border-hairline bg-canvas p-4 dark:border-emerald-800 dark:bg-forest/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                      {row.cropName}
                    </span>
                    <span className="numeric text-[11px] text-muted dark:text-emerald-200/70">
                      {row.createdAt.slice(0, 10)}
                    </span>
                  </div>
                  <p className="numeric mt-1 text-lg font-extrabold text-ink dark:text-white">
                    {inr(row.winnerNet)}
                  </p>
                  <p className="text-xs text-body dark:text-emerald-200/85">
                    {row.winnerName} · {num(row.bags)} bags · {decimal(row.moisture)}%
                  </p>
                  <p className="mt-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
                    Protected vs trader cut: {inr(row.protectedRupees)}
                  </p>
                </div>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleLoadHistory(row)}
                    className="min-h-[44px] flex-1 rounded-lg border border-hairline bg-white px-3 text-xs font-bold text-forest hover:border-emerald-500 dark:border-emerald-700 dark:bg-forest dark:text-emerald-100"
                  >
                    Load
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteHistory(row.id)}
                    aria-label="Delete saved record"
                    className="min-h-[44px] rounded-lg border border-danger/30 px-3 text-xs font-bold text-danger hover:bg-red-50 dark:hover:bg-red-950/40"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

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
