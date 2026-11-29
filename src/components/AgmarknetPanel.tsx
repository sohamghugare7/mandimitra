"use client";

import { useMemo, useState } from "react";

import {
  agmarknetDbSnapshot,
  type MarketRate,
} from "@/data/agmarknetDb";
import { inr, num } from "@/lib/format";
import { COPY } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";

const RATE_NAME: Record<string, string> = {
  "turmeric-finger-commercial-reference": "Turmeric Finger",
  "turmeric-finger-nov-2026-peak-range": "Turmeric Finger",
  "turmeric-bulb-spot": "Turmeric Bulb",
  "paddy-grade-a-msp": "Paddy Grade-A",
  "dry-chillies-spot": "Dry Chillies",
  "cotton-msp": "Cotton",
};

function rateLabel(rate: MarketRate): string {
  if (rate.priceType === "msp") return "MSP";
  if (rate.id === "turmeric-finger-nov-2026-peak-range") return "Nov 2026 spot range";
  if (rate.priceType === "commercial-reference") return "Commercial reference";
  return "Spot reference";
}

function rateValue(rate: MarketRate): string {
  if (rate.minPrice !== undefined && rate.maxPrice !== undefined) {
    return `${inr(rate.minPrice)}–${inr(rate.maxPrice)}`;
  }
  return inr(rate.price);
}

export default function AgmarknetPanel({
  lang = "en",
  compact = false,
}: {
  lang?: Lang;
  compact?: boolean;
}) {
  const copy = COPY[lang].agmarknet;
  const [districtId, setDistrictId] = useState(agmarknetDbSnapshot.nizamabadDistrictId);

  const districts = useMemo(() => {
    const byId = new Map<number, string>();
    for (const district of agmarknetDbSnapshot.filters.districts) {
      if (district.state_id === 32) byId.set(district.id, district.district_name);
    }
    return [...byId.entries()]
      .map(([id, name]) => ({ id, name }))
      .sort((first, second) => first.name.localeCompare(second.name));
  }, []);

  const markets = useMemo(() => {
    if (districtId === agmarknetDbSnapshot.nizamabadDistrictId) {
      return agmarknetDbSnapshot.nizamabadMarkets
        .map((market) => ({ id: market.id, name: market.name }))
        .sort((first, second) => first.name.localeCompare(second.name));
    }

    const byId = new Map<number, string>();
    for (const market of agmarknetDbSnapshot.filters.markets) {
      if (market.district_id === districtId && market.mkt_name) {
        byId.set(Number(market.id), market.mkt_name);
      }
    }
    for (const market of agmarknetDbSnapshot.topTelanganaMarkets) {
      if (market.districtId === districtId) byId.set(market.id, market.name);
    }
    return [...byId.entries()]
      .map(([id, name]) => ({ id, name }))
      .sort((first, second) => first.name.localeCompare(second.name));
  }, [districtId]);

  const selectedDistrict = districts.find((district) => district.id === districtId);

  return (
    <section
      className={`rounded-2xl border border-hairline bg-canvas shadow-sm dark:border-emerald-900 dark:bg-forest-deep/60 ${
        compact ? "p-4 sm:p-5" : "p-5 sm:p-6"
      }`}
    >
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-turmeric-hover dark:text-amber-400">
              Bundled Telangana Market Dataset
            </p>
            <span className="rounded-full border border-hairline bg-white px-2.5 py-1 text-[11px] font-bold text-forest dark:border-emerald-800 dark:bg-forest dark:text-emerald-200">
              State 32 · Telangana
            </span>
          </div>
          <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.02em] text-forest dark:text-emerald-100">
            {copy.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted dark:text-emerald-200/75">
            Offline reference dataset bundled in app. Rates are curated snapshots, not live feeds.
          </p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-xs font-semibold text-muted dark:text-emerald-200/70">Dataset status</p>
          <p className="mt-1 text-sm font-extrabold text-forest dark:text-emerald-300">
            Offline Verified Snapshot
          </p>
          <p className="numeric mt-1 text-xs text-muted dark:text-emerald-200/70">
            Checked: {agmarknetDbSnapshot.fetchedAt.slice(0, 10)}
          </p>
        </div>
      </header>

      <div className="mt-6 rounded-xl border border-hairline bg-white p-4 dark:border-emerald-900 dark:bg-forest-deep">
        <label
          htmlFor="agmarknet-district"
          className="text-sm font-bold text-forest dark:text-emerald-200"
        >
          {copy.districtLabel}
        </label>
        <select
          id="agmarknet-district"
          value={districtId}
          onChange={(event) => setDistrictId(Number(event.target.value))}
          className="mt-2 min-h-[44px] w-full rounded-lg border border-hairline bg-white px-3 text-base font-semibold text-ink dark:border-emerald-800 dark:bg-forest dark:text-white"
        >
          {districts.map((district) => (
            <option key={district.id} value={district.id}>
              {district.id} — {district.name}
            </option>
          ))}
        </select>
        <p className="mt-2 text-xs text-muted dark:text-emerald-200/75">
          {districts.length} districts · {agmarknetDbSnapshot.state.marketsCount} Telangana APMCs · Bundled offline
        </p>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="rounded-xl border border-hairline bg-white p-4 dark:border-emerald-900 dark:bg-forest-deep">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted dark:text-emerald-300/70">
                {copy.marketListTitle}
              </p>
              <p className="mt-1 text-base font-extrabold text-forest dark:text-emerald-100">
                {selectedDistrict?.name ?? "Nizamabad"}
              </p>
            </div>
            <p className="numeric text-xs font-bold text-forest dark:text-emerald-300">
              {markets.length} markets
            </p>
          </div>
          {markets.length === 0 ? (
            <p className="mt-4 rounded-lg border border-dashed border-hairline p-4 text-sm text-muted dark:border-emerald-800 dark:text-emerald-200/70">
              No markets indexed for this district in the offline snapshot.
            </p>
          ) : (
            <ul className="mt-3 max-h-72 divide-y divide-hairline overflow-y-auto rounded-lg border border-hairline dark:divide-emerald-900 dark:border-emerald-900">
              {markets.map((market) => (
                <li
                  key={market.id}
                  className="flex items-center justify-between gap-2 px-3 py-2.5 text-sm"
                >
                  <span className="font-semibold text-ink dark:text-emerald-100">{market.name}</span>
                  <span className="numeric text-xs text-muted dark:text-emerald-300/70">
                    #{num(market.id)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-hairline bg-white p-4 dark:border-emerald-900 dark:bg-forest-deep">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted dark:text-emerald-300/70">
            {copy.referenceTitle}
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline text-xs uppercase tracking-[0.06em] text-muted dark:border-emerald-900 dark:text-emerald-300/75">
                  <th className="py-2 pr-3 font-bold">Commodity</th>
                  <th className="py-2 pr-3 font-bold">Reference</th>
                  <th className="py-2 text-right font-bold">Rate (₹/qtl)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline dark:divide-emerald-900">
                {agmarknetDbSnapshot.rates.map((rate) => (
                  <tr key={rate.id}>
                    <td className="py-2.5 pr-3">
                      <p className="font-bold text-ink dark:text-emerald-100">
                        {RATE_NAME[rate.id] ?? rate.commodityName}
                      </p>
                      <p className="text-xs text-muted dark:text-emerald-200/70">
                        {rate.varietyName} · {rate.market}
                      </p>
                    </td>
                    <td className="py-2.5 pr-3 text-xs font-semibold text-body dark:text-emerald-200">
                      {rateLabel(rate)}
                      <span className="block text-[11px] text-muted dark:text-emerald-300/60">
                        {rate.asOf}
                      </span>
                    </td>
                    <td className="numeric py-2.5 text-right font-extrabold text-forest dark:text-emerald-300">
                      {rateValue(rate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border border-hairline bg-canvas p-3.5 text-xs leading-5 text-body dark:border-emerald-800 dark:bg-forest/40 dark:text-emerald-200">
            <p className="font-bold text-forest dark:text-emerald-100">
              Verified Support &amp; Feedback
            </p>
            <p className="mt-1">
              For project pilot support, data corrections, or FPO onboarding, contact{" "}
              <a
                href="mailto:auralexstudio.ai@gmail.com"
                className="font-bold text-emerald-700 underline dark:text-amber-300"
              >
                auralexstudio.ai@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
