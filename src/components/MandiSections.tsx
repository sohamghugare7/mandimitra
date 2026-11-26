"use client";

import AgmarknetPanel from "@/components/AgmarknetPanel";
import { SnapTestGuide } from "@/components/BrandCharts";
import { decimal, inr, num, percent } from "@/lib/format";
import { COPY } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";
import {
  CROPS,
  LOT_SIZES,
  MOISTURE_MAX,
  MOISTURE_MIN,
  POLISH_OPTIONS,
  SCENARIOS,
  VEHICLES,
  type Comparison,
  type Crop,
  type CropId,
  type MoistureAudit,
  type PolishId,
  type Scenario,
  type ScenarioId,
  type VehicleId,
} from "@/lib/market";

export function ScenarioAndCropPanel({
  lang,
  scenarioId,
  onScenarioChange,
  cropId,
  onCropChange,
  polishId,
  onPolishChange,
  scenario,
}: {
  lang: Lang;
  scenarioId: ScenarioId;
  onScenarioChange: (id: ScenarioId) => void;
  cropId: CropId;
  onCropChange: (id: CropId) => void;
  polishId: PolishId;
  onPolishChange: (id: PolishId) => void;
  scenario: Scenario;
}) {
  const pack = COPY[lang];
  const scenarioInfo = pack.scenarios.items[scenario.id];
  const arrivalRatio = Math.min(1, scenario.bags / 14000);
  const badgeStyle =
    scenario.traffic === "alert"
      ? "bg-red-50 text-danger border-danger/30"
      : scenario.traffic === "moderate"
        ? "bg-turmeric-soft text-turmeric-hover border-turmeric/40"
        : "bg-emerald-50 text-profit border-profit/30";

  return (
    <div className="space-y-6">
      <section id="advisory" className="workspace-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="card-heading text-forest">{pack.scenarios.title}</h3>
          <span className={`rounded-full border px-3 py-1 text-xs font-extrabold ${badgeStyle}`}>
            {scenarioInfo.badge}
          </span>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {SCENARIOS.map((item) => (
            <button
              key={item.id}
              type="button"
              data-active={item.id === scenarioId}
              onClick={() => onScenarioChange(item.id)}
              className="choice-button w-full text-left"
            >
              {pack.scenarios.items[item.id].label}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-hairline bg-canvas p-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-muted">{pack.scenarios.arrivalLabel}</span>
            <span className="numeric text-lg font-extrabold text-ink">
              {num(scenario.bags)} {pack.moisture.bagsUnit}
            </span>
          </div>
          <div className="progress-track mt-2.5">
            <div
              className="progress-fill"
              style={{
                transform: `scaleX(${arrivalRatio})`,
                backgroundColor:
                  scenario.traffic === "alert"
                    ? "#DC2626"
                    : scenario.traffic === "moderate"
                      ? "#D97706"
                      : "#059669",
              }}
            />
          </div>
          <p className="mt-2.5 text-xs leading-5 text-body">{scenarioInfo.note}</p>
        </div>
      </section>

      <section className="workspace-card p-5 sm:p-6">
        <h3 className="card-heading text-forest">{pack.crops.title}</h3>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {CROPS.map((item, idx) => {
            const active = item.id === cropId;
            const gradient =
              idx === 0
                ? "from-[#0E3B25] to-[#175536]"
                : idx === 1
                  ? "from-[#174A2E] to-[#8C4D07]"
                  : "from-[#1A4331] to-[#276145]";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onCropChange(item.id)}
                aria-pressed={active}
                className={`group relative flex min-h-[144px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} p-4 text-left text-white transition-transform duration-150 active:scale-[0.99] ${
                  active ? "ring-4 ring-turmeric ring-offset-2 ring-offset-white" : "opacity-92 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-sm">
                    {item.benchmark === "msp" ? pack.crops.mspTag : pack.crops.commercialTag}
                  </span>
                  <span className="numeric text-xs font-bold text-amber-200">
                    {pack.crops.stdMoistureLabel} {item.standardMoisture}%
                  </span>
                </div>

                <div>
                  <p className="text-base font-extrabold tracking-tight">
                    {pack.crops.labels[item.id]}
                  </p>
                  <p className="numeric mt-1 text-xl font-extrabold text-white">
                    {inr(item.pricePerQtl)}
                    <span className="text-xs font-medium text-emerald-100">/qtl</span>
                  </p>
                  {item.spotReference ? (
                    <p className="numeric mt-1 text-[11px] text-amber-200">
                      {pack.crops.spotRefLabel}: {inr(item.spotReference.min)}–{inr(item.spotReference.max)}
                    </p>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-[0.06em] text-muted">
            {pack.polish.title}
          </p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {POLISH_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                data-active={opt.id === polishId}
                onClick={() => onPolishChange(opt.id)}
                className="choice-button flex-col items-start text-left"
              >
                <span>{pack.polish.options[opt.id].label}</span>
                <span className="text-[11px] font-medium opacity-80">
                  {pack.polish.options[opt.id].detail}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function MoistureAuditPanel({
  lang,
  crop,
  moisture,
  onMoistureChange,
  lotBags,
  onLotChange,
  audit,
}: {
  lang: Lang;
  crop: Crop;
  moisture: number;
  onMoistureChange: (value: number) => void;
  lotBags: number;
  onLotChange: (bags: number) => void;
  audit: MoistureAudit;
}) {
  const pack = COPY[lang];

  return (
    <section id="moisture" className="workspace-card p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="card-heading text-forest">{pack.moisture.title}</h3>
        <span className="numeric rounded-full bg-stone px-3 py-1 text-xs font-bold text-forest">
          {pack.moisture.stdLabel}: {percent(crop.standardMoisture, 0)}
        </span>
      </div>

      <div className="mt-5 rounded-xl border border-hairline bg-canvas p-4">
        <div className="flex items-baseline justify-between gap-2">
          <label htmlFor="moisture-slider" className="text-sm font-bold text-ink">
            {pack.moisture.readingLabel}
          </label>
          <span className="numeric text-2xl font-extrabold text-forest">
            {percent(moisture)}
          </span>
        </div>

        <input
          id="moisture-slider"
          type="range"
          min={MOISTURE_MIN}
          max={MOISTURE_MAX}
          step={0.5}
          value={moisture}
          onChange={(e) => onMoistureChange(Number(e.target.value))}
          className="range-input mt-2"
        />

        <div className="numeric flex justify-between text-[11px] font-semibold text-muted">
          <span>{MOISTURE_MIN}% (Export Dry)</span>
          <span>{crop.standardMoisture}% (Statutory)</span>
          <span>{MOISTURE_MAX}% (Wet)</span>
        </div>

        <p
          className={`mt-3 text-xs font-semibold ${
            audit.withinLimit ? "text-profit" : "text-turmeric-hover"
          }`}
        >
          {audit.withinLimit ? pack.moisture.withinLimitMsg : pack.moisture.excessMsg}
        </p>
      </div>

      <div className="mt-4">
        <p className="text-xs font-bold uppercase tracking-[0.06em] text-muted">
          {pack.moisture.lotsLabel}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {LOT_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              data-active={size === lotBags}
              onClick={() => onLotChange(size)}
              className="choice-button numeric min-w-[74px]"
            >
              {size} {pack.moisture.bagsUnit}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-profit/30 bg-emerald-50/70 p-4">
          <p className="text-xs font-bold text-profit">{pack.moisture.fairCutLabel}</p>
          <p className="numeric mt-1 text-2xl font-extrabold text-ink">
            {decimal(audit.fairKgPerBag)} kg / bag
          </p>
        </div>
        <div className="rounded-xl border border-danger/30 bg-red-50/70 p-4">
          <p className="text-xs font-bold text-danger">{pack.moisture.traderCutLabel}</p>
          <p className="numeric mt-1 text-2xl font-extrabold text-ink">
            {decimal(audit.traderKgPerBag)} kg / bag
          </p>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-turmeric/40 bg-turmeric-soft p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-[0.06em] text-turmeric-hover">
            {pack.moisture.protectedLabel}
          </span>
          <span className="numeric text-xs font-bold text-body">
            {inr(audit.protectedPerTrolley)} {pack.moisture.perTrolleyLabel}
          </span>
        </div>
        <p className="numeric mt-1 text-2xl font-extrabold text-forest">
          {inr(audit.protectedPerLot)}{" "}
          <span className="font-sans text-xs font-semibold text-body">
            ({pack.moisture.perLotLabel})
          </span>
        </p>
      </div>

      <SnapTestGuide lang={lang} moisture={moisture} />
    </section>
  );
}

export function NetComparatorPanel({
  lang,
  vehicleId,
  onVehicleChange,
  comparison,
  onPrint,
}: {
  lang: Lang;
  vehicleId: VehicleId;
  onVehicleChange: (id: VehicleId) => void;
  comparison: Comparison;
  onPrint: () => void;
}) {
  const pack = COPY[lang];

  return (
    <section id="compare" className="workspace-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="card-heading text-forest">{pack.compare.title}</h3>
        <button type="button" onClick={onPrint} className="button-quiet no-print text-xs">
          {pack.compare.printBtn}
        </button>
      </div>

      <div className="mt-4">
        <p className="text-xs font-bold uppercase tracking-[0.06em] text-muted">
          {pack.compare.vehicleLabel}
        </p>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {VEHICLES.map((v) => (
            <button
              key={v.id}
              type="button"
              data-active={v.id === vehicleId}
              onClick={() => onVehicleChange(v.id)}
              className="choice-button w-full"
            >
              {pack.compare.vehicles[v.id]} · {inr(v.costPerTrip)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-3">
        {comparison.rows.map((row) => {
          const isBest = row.destination.id === comparison.winner.destination.id;
          const destCopy = pack.compare.destinations[row.destination.id];

          return (
            <div
              key={row.destination.id}
              className={`flex flex-col justify-between rounded-2xl border p-4 ${
                isBest
                  ? "border-2 border-forest bg-emerald-50/40"
                  : "border-hairline bg-canvas"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-extrabold text-forest">{destCopy.name}</p>
                    <p className="text-xs text-muted">
                      {row.destination.km} {pack.compare.kmUnit} · {destCopy.tag}
                    </p>
                  </div>
                  {isBest ? (
                    <span className="shrink-0 rounded-full bg-forest px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                      {pack.compare.bestBadge}
                    </span>
                  ) : null}
                </div>

                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.06em] text-muted">
                  {pack.compare.netCashLabel}
                </p>
                <p className="numeric text-2xl font-extrabold text-ink">{inr(row.net)}</p>
              </div>

              <dl className="mt-4 space-y-1.5 border-t border-hairline pt-3 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">{pack.compare.grossLabel}</dt>
                  <dd className="numeric font-bold text-ink">{inr(row.gross)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">{pack.compare.moistureCutLabel}</dt>
                  <dd className="numeric font-bold text-danger">-{inr(row.moistureCutValue)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">{pack.compare.freightLabel}</dt>
                  <dd className="numeric font-semibold text-body">-{inr(row.freight)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">{pack.compare.hamaliLabel}</dt>
                  <dd className="numeric font-semibold text-body">-{inr(row.hamali)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">{pack.compare.feeLabel}</dt>
                  <dd className="numeric font-semibold text-body">-{inr(row.fee)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">{pack.compare.queueLabel}</dt>
                  <dd className="numeric font-semibold text-body">-{inr(row.queue)}</dd>
                </div>
              </dl>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function CentersSection({ lang, compact }: { lang: Lang; compact?: boolean }) {
  return <AgmarknetPanel lang={lang} compact={compact} />;
}
