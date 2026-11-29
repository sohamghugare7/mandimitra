"use client";

import { useId } from "react";

import { COPY } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";
import { decimal, inr, num } from "@/lib/format";
import type {
  ChannelResult,
  MoistureAudit,
  TrafficLevel,
} from "@/lib/market";

const TRAFFIC_COLOR: Record<TrafficLevel, string> = {
  safe: "#059669",
  moderate: "#D97706",
  alert: "#DC2626",
};

const TRAFFIC_LABEL: Record<TrafficLevel, string> = {
  safe: "Steady arrivals",
  moderate: "Building arrivals",
  alert: "Heavy arrivals",
};

type ChartPoint = { x: number; y: number };

function smoothPath(points: ChartPoint[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let path = `M ${points[0].x} ${points[0].y}`;
  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1];
    const current = points[index];
    const controlX = (previous.x + current.x) / 2;
    path += ` C ${controlX} ${previous.y}, ${controlX} ${current.y}, ${current.x} ${current.y}`;
  }
  return path;
}

export function ArrivalSparkline({
  points,
  traffic,
}: {
  points: number[];
  traffic: TrafficLevel;
}) {
  const rawId = useId();
  const chartId = rawId.replace(/:/g, "");
  const titleId = `${chartId}-title`;
  const descriptionId = `${chartId}-description`;
  const gradientId = `${chartId}-fill`;
  const color = TRAFFIC_COLOR[traffic];
  const values = points.slice(0, 7).filter(Number.isFinite);

  if (values.length === 0) {
    return (
      <section className="rounded-2xl bg-[#092819] p-5 text-white">
        <p className="text-sm font-semibold">7-day arrival trend</p>
        <p className="mt-2 text-sm text-white/70">No arrival data is available.</p>
      </section>
    );
  }

  const width = 720;
  const height = 230;
  const paddingX = 28;
  const paddingTop = 22;
  const paddingBottom = 34;
  const baseline = height - paddingBottom;
  const chartHeight = baseline - paddingTop;
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const spread = maximum - minimum || 1;
  const step = values.length > 1 ? (width - paddingX * 2) / (values.length - 1) : 0;
  const chartPoints = values.map((value, index) => ({
    x: paddingX + step * index,
    y: paddingTop + ((maximum - value) / spread) * chartHeight,
  }));
  const linePath = smoothPath(chartPoints);
  const areaPath = `${linePath} L ${chartPoints[chartPoints.length - 1]?.x ?? paddingX} ${baseline} L ${chartPoints[0].x} ${baseline} Z`;
  const minimumIndex = values.indexOf(minimum);
  const maximumIndex = values.indexOf(maximum);
  const minimumPoint = chartPoints[minimumIndex];
  const maximumPoint = chartPoints[maximumIndex];

  return (
    <section className="overflow-hidden rounded-2xl bg-[#092819] p-5 text-white shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/60">
            7-day arrival trend
          </p>
          <p className="mt-1 text-sm text-white/80">Expected mandi arrivals, in bags</p>
        </div>
        <span
          className="rounded-full border px-3 py-1 text-xs font-bold"
          style={{ color, borderColor: color, backgroundColor: `${color}18` }}
        >
          {TRAFFIC_LABEL[traffic]}
        </span>
      </div>

      <svg
        className="mt-4 block h-auto w-full overflow-visible"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-labelledby={`${titleId} ${descriptionId}`}
      >
        <title id={titleId}>Seven-day mandi arrival trend</title>
        <desc id={descriptionId}>
          The lowest arrival count is {num(minimum)} bags and the highest is {num(maximum)} bags.
        </desc>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.38" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {[0, 0.5, 1].map((position) => {
          const y = paddingTop + chartHeight * position;
          return (
            <line
              key={position}
              x1={paddingX}
              x2={width - paddingX}
              y1={y}
              y2={y}
              stroke="#FFFFFF"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
          );
        })}

        <path d={areaPath} fill={`url(#${gradientId})`} />
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {chartPoints.map((point, index) => (
          <circle
            key={`${point.x}-${point.y}`}
            cx={point.x}
            cy={point.y}
            r="3.5"
            fill="#092819"
            stroke={color}
            strokeWidth="2.5"
            aria-hidden="true"
          />
        ))}

        <circle
          cx={minimumPoint.x}
          cy={minimumPoint.y}
          r="6"
          fill="#FFFFFF"
          stroke={color}
          strokeWidth="3"
          aria-hidden="true"
        />
        <circle
          cx={maximumPoint.x}
          cy={maximumPoint.y}
          r="9"
          fill="none"
          stroke={color}
          strokeWidth="3"
          aria-hidden="true"
        />
      </svg>

      <div className="mt-2 flex items-center justify-between gap-4 text-xs">
        <p className="text-white/60">
          Low <span className="numeric ml-1 font-bold text-white">{num(minimum)}</span>
        </p>
        <p className="text-white/60">
          High <span className="numeric ml-1 font-bold text-white">{num(maximum)}</span>
        </p>
      </div>
    </section>
  );
}

function activeSnapStage(moisture: number): number {
  if (moisture <= 10) return 0;
  if (moisture <= 12) return 1;
  return 2;
}

export function SnapTestGuide({
  lang,
  moisture,
}: {
  lang: Lang;
  moisture: number;
}) {
  const copy = COPY[lang].snapTest;
  const activeIndex = activeSnapStage(moisture);

  return (
    <section className="rounded-2xl border border-hairline bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-turmeric-hover">
            {copy.eyebrow}
          </p>
          <h2 className="mt-2 text-xl font-extrabold tracking-[-0.02em] text-forest">
            {copy.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">{copy.subtitle}</p>
        </div>
        <div className="rounded-xl bg-turmeric-soft px-4 py-3 text-center">
          <p className="text-xs font-semibold text-muted">{copy.currentReading}</p>
          <p className="numeric mt-1 text-2xl font-extrabold text-turmeric-hover">
            {decimal(moisture)}%
          </p>
        </div>
      </div>

      <ol className="mt-5 grid gap-3 md:grid-cols-3">
        {copy.stages.map((stage, index) => {
          const active = index === activeIndex;
          return (
            <li
              key={stage.range}
              aria-current={active ? "step" : undefined}
              className={`rounded-xl border p-4 transition-colors duration-150 ${
                active
                  ? "border-turmeric bg-turmeric-soft ring-1 ring-turmeric"
                  : "border-hairline bg-canvas"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="numeric text-lg font-extrabold text-forest">
                  {stage.range}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                    active
                      ? "bg-turmeric text-white"
                      : "bg-stone text-muted"
                  }`}
                >
                  {active
                    ? copy.currentStage
                    : copy.stageLabel.replace("{number}", String(index + 1))}
                </span>
              </div>
              <h3 className="mt-3 font-extrabold text-forest">{stage.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{stage.description}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export type PrintableSlipProps = {
  lang: Lang;
  cropName: string;
  lotBags: number;
  moisture: number;
  audit: MoistureAudit;
  winner: ChannelResult;
  bagsArrival: number;
};

function SlipBody({
  lang,
  cropName,
  lotBags,
  moisture,
  audit,
  winner,
  bagsArrival,
}: PrintableSlipProps) {
  const copy = COPY[lang].moisture;
  const fields = [
    { label: copy.crop, value: cropName },
    { label: copy.lotBags, value: num(lotBags) },
    { label: copy.moistureReading, value: `${decimal(moisture)}%` },
    {
      label: COPY[lang].scenarios.arrivalLabel,
      value: `${num(bagsArrival)} ${COPY[lang].moisture.bagsUnit}`,
    },
  ];

  return (
    <div className="rounded-xl border border-hairline bg-white p-5 text-ink">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-turmeric-hover">
            MandiMitra
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-forest">{copy.slipTitle}</h2>
        </div>
        <span className="rounded-full bg-turmeric-soft px-3 py-1 text-xs font-bold text-turmeric-hover">
          Nizamabad
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {fields.map((field) => (
          <div key={field.label} className="rounded-lg bg-canvas p-3">
            <dt className="text-xs font-semibold text-muted">{field.label}</dt>
            <dd className="numeric mt-1 font-extrabold text-forest">{field.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-profit/30 bg-profit/5 p-3">
          <p className="text-xs font-semibold text-muted">{copy.statutoryFairCut}</p>
          <p className="numeric mt-1 font-extrabold text-profit">
            {decimal(audit.fairKgPerBag)} kg {copy.perBag}
          </p>
        </div>
        <div className="rounded-lg border border-danger/30 bg-danger/5 p-3">
          <p className="text-xs font-semibold text-muted">{copy.subjectiveTraderCut}</p>
          <p className="numeric mt-1 font-extrabold text-danger">
            {decimal(audit.traderKgPerBag)} kg {copy.perBag}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-4 rounded-lg bg-forest px-4 py-4 text-white">
        <div>
          <p className="text-xs font-semibold text-white/70">{copy.winningChannel}</p>
          <p className="mt-1 font-extrabold">{winner.destination.name}</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-semibold text-white/70">
            {COPY[lang].compare.netCashLabel}
          </p>
          <p className="numeric mt-1 text-2xl font-extrabold">{inr(winner.net)}</p>
        </div>
      </div>
    </div>
  );
}

export function PrintableSlip(props: PrintableSlipProps) {
  return (
    <section>
      <div className="print:hidden">
        <SlipBody {...props} />
        <button
          type="button"
          onClick={() => window.print()}
          className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-forest px-5 text-sm font-bold text-white transition-colors duration-150 hover:bg-forest-deep"
        >
          {COPY[props.lang].moisture.printMandiSlip}
        </button>
      </div>

      <div className="print-only hidden print:block">
        <SlipBody {...props} />
      </div>
    </section>
  );
}
