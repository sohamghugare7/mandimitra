"use client";

import { decimal, inr, num } from "@/lib/format";
import { COPY } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";
import type { ChannelResult, MoistureAudit, TrafficLevel } from "@/lib/market";

export function ArrivalSparkline({
  points,
  traffic,
}: {
  points: number[];
  traffic: TrafficLevel;
}) {
  const width = 280;
  const height = 74;
  const padX = 8;
  const padY = 10;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = Math.max(1, max - min);

  const coords = points.map((value, idx) => {
    const x = padX + (idx / Math.max(1, points.length - 1)) * (width - padX * 2);
    const y = padY + (1 - (value - min) / span) * (height - padY * 2);
    return { x, y, value };
  });

  const linePath = coords
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${height} L ${coords[0].x.toFixed(1)} ${height} Z`;

  const strokeColor =
    traffic === "alert" ? "#DC2626" : traffic === "moderate" ? "#D97706" : "#059669";

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-20 w-full"
      role="img"
      aria-label="Seven day market yard bag arrivals curve"
    >
      <defs>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.34" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#sparkFill)" />
      <path
        d={linePath}
        fill="none"
        stroke={strokeColor}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {coords.map((pt, idx) => (
        <circle
          key={idx}
          cx={pt.x}
          cy={pt.y}
          r={idx === coords.length - 1 ? 4 : 2.2}
          fill={idx === coords.length - 1 ? "#FFFFFF" : strokeColor}
          stroke={strokeColor}
          strokeWidth={idx === coords.length - 1 ? 2 : 0}
        />
      ))}
    </svg>
  );
}

export function SnapTestGuide({ lang, moisture }: { lang: Lang; moisture: number }) {
  const pack = COPY[lang];
  const activeIdx = moisture <= 10 ? 0 : moisture <= 12 ? 1 : 2;

  return (
    <div className="mt-5 rounded-xl border border-hairline bg-stone p-4">
      <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-forest">
        {pack.moisture.snapTitle}
      </p>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
        {pack.moisture.snapStages.map((stage, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <div
              key={stage.range}
              className={`rounded-lg border p-3 transition-colors ${
                isCurrent
                  ? idx === 2
                    ? "border-danger bg-white shadow-sm"
                    : "border-forest bg-white shadow-sm"
                  : "border-hairline bg-canvas/70 opacity-85"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="numeric text-xs font-bold text-turmeric-hover">
                  {stage.range}
                </span>
                {isCurrent ? (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold text-white ${
                      idx === 2 ? "bg-danger" : "bg-forest"
                    }`}
                  >
                    Active
                  </span>
                ) : null}
              </div>
              <p className="mt-1.5 text-sm font-bold text-ink">{stage.title}</p>
              <p className="mt-1 text-xs leading-5 text-muted">{stage.action}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function PrintableSlip({
  lang,
  cropName,
  lotBags,
  moisture,
  audit,
  winner,
  bagsArrival,
}: {
  lang: Lang;
  cropName: string;
  lotBags: number;
  moisture: number;
  audit: MoistureAudit;
  winner: ChannelResult;
  bagsArrival: number;
}) {
  const pack = COPY[lang];
  const destLabel = pack.compare.destinations[winner.destination.id].name;

  return (
    <section className="print-only rounded-xl border-2 border-forest bg-white p-6 text-ink">
      <div className="flex items-baseline justify-between border-b border-hairline pb-3">
        <div>
          <h2 className="text-xl font-extrabold text-forest">{pack.compare.slipTitle}</h2>
          <p className="text-xs text-muted">{pack.compare.slipSubtitle}</p>
        </div>
        <span className="numeric text-xs font-bold text-forest">{pack.brandTag}</span>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-xs text-muted">{pack.crops.title}</dt>
          <dd className="font-bold text-ink">{cropName}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted">{pack.moisture.lotsLabel}</dt>
          <dd className="numeric font-bold text-ink">
            {num(lotBags)} {pack.moisture.bagsUnit} ({decimal(moisture)}%)
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">{pack.scenarios.arrivalLabel}</dt>
          <dd className="numeric font-bold text-ink">{num(bagsArrival)}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted">{pack.moisture.protectedLabel}</dt>
          <dd className="numeric font-bold text-profit">{inr(audit.protectedPerLot)}</dd>
        </div>
      </dl>

      <div className="mt-4 rounded-lg border border-forest bg-canvas p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-forest">
          {pack.advisor.recommendedChannel}
        </p>
        <p className="mt-1 text-lg font-extrabold text-forest">{destLabel}</p>
        <p className="numeric mt-1 text-2xl font-extrabold text-ink">{inr(winner.net)}</p>
      </div>
    </section>
  );
}
