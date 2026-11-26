import { unstable_cache } from "next/cache";
import { NextResponse } from "next/server";

import {
  AGMARKNET_FILTERS_URL,
  agmarknetDbSnapshot,
  agmarknetFilters,
  nizamabadSpotRates,
  TELANGANA_STATE,
} from "@/data/agmarknetDb";

export const dynamic = "force-dynamic";

const CACHE_CONTROL = "public, s-maxage=86400, stale-while-revalidate=604800";

const BROWSER_HEADERS = {
  Accept: "application/json, text/plain, */*",
  "Accept-Language": "en-IN,en;q=0.9",
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
};

const RELEVANT_COMMODITY_IDS = [35, 610, 2, 343, 620, 113, 15];

type JsonRecord = Record<string, unknown>;

type FilterSet = {
  states: unknown[];
  districts: unknown[];
  markets: unknown[];
  commodities: unknown[];
  varieties: unknown[];
  grades: unknown[];
};

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asArray(value: unknown): JsonRecord[] {
  return Array.isArray(value) ? value.filter(isRecord) : [];
}

function numberField(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function normalizeLiveFilters(payload: unknown): FilterSet {
  const envelope = isRecord(payload) ? payload : {};
  const data = isRecord(envelope.data) ? envelope.data : envelope;

  const states = asArray(data.state_data);
  const districts = asArray(data.district_data).filter(
    (district) => district.state_id === TELANGANA_STATE.id,
  );
  const markets = asArray(data.market_data).filter(
    (market) => market.state_id === TELANGANA_STATE.id,
  );
  const commodities = asArray(data.cmdt_data).filter((commodity) =>
    RELEVANT_COMMODITY_IDS.includes(Number(commodity.cmdt_id)),
  );
  const varieties = asArray(data.variety_data).filter((variety) => {
    const ids = Array.isArray(variety.cmdt_id)
      ? variety.cmdt_id
      : [variety.cmdt_id];
    return ids.some((id) => RELEVANT_COMMODITY_IDS.includes(Number(id)));
  });
  const grades = asArray(data.grade_data);

  return {
    states: states.map((state) => ({
      id: numberField(state.state_id),
      state_id: numberField(state.state_id),
      state_name: String(state.state_name ?? ""),
    })),
    districts: districts.map((district) => ({
      id: numberField(district.id),
      district_name: String(district.district_name ?? ""),
      state_id: numberField(district.state_id),
    })),
    markets: markets.map((market) => ({
      id: numberField(market.id),
      mkt_name: String(market.mkt_name ?? ""),
      state_id: numberField(market.state_id),
      district_id: numberField(market.district_id),
    })),
    commodities: commodities.map((commodity) => ({
      cmdt_id: numberField(commodity.cmdt_id),
      cmdt_name: String(commodity.cmdt_name ?? ""),
      cmdt_group_id: numberField(commodity.cmdt_group_id),
    })),
    varieties: varieties.map((variety) => ({
      id: numberField(variety.id),
      variety_name: String(variety.variety_name ?? ""),
      cmdt_id: variety.cmdt_id,
    })),
    grades: grades.map((grade) => ({
      grade_id: numberField(grade.grade_id),
      grade_name: String(grade.grade_name ?? ""),
    })),
  };
}

async function requestLiveFilters(): Promise<{
  fetchedAt: string;
  filters: FilterSet;
}> {
  const response = await fetch(AGMARKNET_FILTERS_URL, {
    method: "GET",
    headers: BROWSER_HEADERS,
    signal: AbortSignal.timeout(12000),
  });

  if (!response.ok) {
    throw new Error(`Agmarknet upstream responded with ${response.status}`);
  }

  const body = await response.text();
  if (!body.trim()) {
    throw new Error("Agmarknet upstream returned an empty body");
  }

  const payload = JSON.parse(body) as unknown;
  const envelope = isRecord(payload) ? payload : {};

  if (envelope.status === false) {
    throw new Error(
      typeof envelope.message === "string"
        ? envelope.message
        : "Agmarknet upstream reported a failure",
    );
  }

  return {
    fetchedAt: new Date().toISOString(),
    filters: normalizeLiveFilters(payload),
  };
}

const getCachedLiveFilters = unstable_cache(requestLiveFilters, [
  "agmarknet-daily-price-arrival-filters",
], {
  revalidate: 86400,
  tags: ["agmarknet-filters"],
});

export async function GET() {
  const curated = {
    state: agmarknetDbSnapshot.state,
    nizamabadMarkets: agmarknetDbSnapshot.nizamabadMarkets,
    topTelanganaMarkets: agmarknetDbSnapshot.topTelanganaMarkets,
    rates: nizamabadSpotRates,
  };

  try {
    const live = await getCachedLiveFilters();

    return NextResponse.json(
      {
        ok: true,
        source: "live",
        fetchedAt: live.fetchedAt,
        filters: live.filters,
        curated,
        fallbackApplied: false,
      },
      {
        headers: {
          "Cache-Control": CACHE_CONTROL,
          "X-Agmarknet-Source": "live",
        },
      },
    );
  } catch (error) {
    const reason =
      error instanceof Error ? error.message : "Unknown upstream error";

    return NextResponse.json(
      {
        ok: true,
        source: "fallback",
        fetchedAt: agmarknetDbSnapshot.fetchedAt,
        fallbackReason: reason,
        filters: agmarknetFilters,
        curated,
        fallbackApplied: true,
      },
      {
        headers: {
          "Cache-Control": CACHE_CONTROL,
          "X-Agmarknet-Source": "fallback",
        },
      },
    );
  }
}
