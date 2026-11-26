"use client";

import { useEffect, useMemo, useState } from "react";

import {
  agmarknetDbSnapshot,
  nizamabadMarkets,
  telanganaDistricts,
  topTelanganaMarkets,
  type AgmarknetDistrict,
  type AgmarknetMarket,
  type MarketRate,
} from "@/data/agmarknetDb";
import { inr, num } from "@/lib/format";
import { COPY } from "@/lib/i18n";
import type { Lang } from "@/lib/lang";

type ApiResponseShape = {
  source?: string;
  live?: boolean;
  rates?: MarketRate[];
  filters?: {
    districts?: { id: number | null; district_name: string }[];
    markets?: { id: number | null; mkt_name: string; district_id: number | null }[];
  };
};

export default function AgmarknetPanel({
  lang,
  compact = false,
}: {
  lang: Lang;
  compact?: boolean;
}) {
  const pack = COPY[lang];
  const [selectedDistrictId, setSelectedDistrictId] = useState<number>(574);
  const [isLive, setIsLive] = useState<boolean>(false);
  const [districts, setDistricts] = useState<AgmarknetDistrict[]>(telanganaDistricts);
  const [markets, setMarkets] = useState<AgmarknetMarket[]>([
    ...nizamabadMarkets,
    ...topTelanganaMarkets.filter((m) => m.districtId !== 574),
  ]);
  const [rates, setRates] = useState<MarketRate[]>(agmarknetDbSnapshot.rates);

  useEffect(() => {
    let active = true;
    fetch("/api/agmarknet")
      .then((res) => (res.ok ? res.json() : null))
      .then((json: ApiResponseShape | null) => {
        if (!active || !json) return;
        setIsLive(Boolean(json.live));
        if (Array.isArray(json.rates) && json.rates.length > 0) {
          setRates(json.rates);
        }
        const liveDistricts = json.filters?.districts;
        if (Array.isArray(liveDistricts) && liveDistricts.length > 0) {
          setDistricts(
            liveDistricts
              .filter((d): d is { id: number; district_name: string } => typeof d.id === "number")
              .map((d) => ({ id: d.id, stateId: 32, name: d.district_name }))
              .sort((a, b) => a.name.localeCompare(b.name)),
          );
        }
        const liveMarkets = json.filters?.markets;
        if (Array.isArray(liveMarkets) && liveMarkets.length > 0) {
          setMarkets(
            liveMarkets
              .filter(
                (m): m is { id: number; mkt_name: string; district_id: number } =>
                  typeof m.id === "number" && typeof m.district_id === "number",
              )
              .map((m) => ({
                id: m.id,
                stateId: 32,
                districtId: m.district_id,
                name: m.mkt_name,
              })),
          );
        }
      })
      .catch(() => {
        // Silent offline fallback: curated Telangana DB snapshot remains active.
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredMarkets = useMemo(
    () => markets.filter((m) => m.districtId === selectedDistrictId),
    [markets, selectedDistrictId],
  );

  return (
    <section
      id="agmarknet"
      className="workspace-card p-5 sm:p-6"
      aria-label={pack.agmarknet.title}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="card-heading text-forest">{pack.agmarknet.title}</h3>
          <p className="mt-1 text-xs leading-5 text-muted">{pack.agmarknet.subtitle}</p>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
            isLive
              ? "border-profit/30 bg-emerald-50 text-profit"
              : "border-turmeric/40 bg-turmeric-soft text-turmeric-hover"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${isLive ? "bg-profit" : "bg-turmeric"}`}
            aria-hidden="true"
          />
          {isLive ? pack.agmarknet.liveBadge : pack.agmarknet.snapshotBadge}
        </span>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-hairline bg-canvas p-4">
          <label
            htmlFor={compact ? "mobile-district-select" : "desktop-district-select"}
            className="block text-xs font-bold uppercase tracking-[0.06em] text-forest"
          >
            {pack.agmarknet.districtLabel} ({districts.length})
          </label>
          <select
            id={compact ? "mobile-district-select" : "desktop-district-select"}
            value={selectedDistrictId}
            onChange={(e) => setSelectedDistrictId(Number(e.target.value))}
            className="mt-2 min-h-[44px] w-full rounded-xl border border-hairline bg-white px-3 text-sm font-bold text-ink"
          >
            {districts.map((dist) => (
              <option key={dist.id} value={dist.id}>
                {dist.name} (ID {dist.id})
              </option>
            ))}
          </select>

          <p className="mt-4 text-xs font-bold uppercase tracking-[0.06em] text-muted">
            {pack.agmarknet.apmcTitle} ({num(filteredMarkets.length)})
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {filteredMarkets.slice(0, compact ? 10 : 16).map((mkt) => (
              <span
                key={mkt.id}
                className="rounded-lg border border-hairline bg-white px-2.5 py-1 text-xs font-semibold text-body"
              >
                {mkt.name}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-hairline bg-canvas p-4">
          <p className="text-xs font-bold uppercase tracking-[0.06em] text-forest">
            {pack.agmarknet.spotTitle}
          </p>
          <div className="mt-2.5 space-y-2">
            {rates.slice(0, compact ? 4 : 5).map((rate) => (
              <div
                key={rate.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-hairline bg-white px-3 py-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="truncate font-bold text-ink">
                    {rate.commodityName} · {rate.varietyName}
                  </p>
                  <p className="truncate text-[11px] text-muted">{rate.reference}</p>
                </div>
                <span className="numeric shrink-0 font-extrabold text-forest">
                  {rate.minPrice && rate.maxPrice
                    ? `${inr(rate.minPrice)}–${inr(rate.maxPrice)}`
                    : `${inr(rate.price)}/qtl`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div id="fpo-desk" className="mt-5">
        <p className="text-xs font-bold uppercase tracking-[0.06em] text-forest">
          {pack.agmarknet.helplineTitle}
        </p>
        <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
          {pack.agmarknet.desks.map((desk) => (
            <div
              key={desk.name}
              className="flex flex-col justify-between rounded-xl border border-hairline bg-stone/60 p-3.5"
            >
              <div>
                <p className="text-sm font-extrabold text-forest">{desk.name}</p>
                <p className="mt-0.5 text-xs text-body">{desk.role}</p>
                <p className="mt-1 text-[11px] text-muted">{desk.hours}</p>
              </div>
              <a
                href={`tel:${desk.phone.replace(/[^+\d]/g, "")}`}
                className="button-secondary mt-3 w-full text-xs"
              >
                {desk.phone}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
