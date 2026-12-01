const RESOURCE_ID = "9ef84268-d588-465a-a308-a864a43d0070";
const PUBLIC_DEMO_KEY = "579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b";

function toNum(v) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.round(n) : 0;
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  const state = typeof req.query.state === "string" ? req.query.state.trim() : "Telangana";
  const district = typeof req.query.district === "string" ? req.query.district.trim() : "";
  const market = typeof req.query.market === "string" ? req.query.market.trim() : "";
  const commodity = typeof req.query.commodity === "string" ? req.query.commodity.trim() : "";
  const apiKey = process.env.DATA_GOV_API_KEY || PUBLIC_DEMO_KEY;

  const params = new URLSearchParams({
    "api-key": apiKey,
    format: "json",
    limit: "100",
  });
  if (state && state !== "All") params.set("filters[state]", state);
  if (district && district !== "All") params.set("filters[district]", district);
  if (market && market !== "All mandis") params.set("filters[market]", market);
  if (commodity && commodity !== "All crops") params.set("filters[commodity]", commodity);

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5500);
    const upstream = await fetch(
      `https://api.data.gov.in/resource/${RESOURCE_ID}?${params.toString()}`,
      { signal: controller.signal }
    );
    clearTimeout(timer);

    if (!upstream.ok) {
      return res.status(200).json({
        ok: false,
        source: "snapshot",
        error: `Upstream AGMARKNET returned ${upstream.status}`,
        records: [],
      });
    }

    const data = await upstream.json();
    const records = Array.isArray(data.records)
      ? data.records.map((r) => ({
          state: r.state || state,
          district: r.district || district,
          market: r.market || "",
          commodity: r.commodity || "",
          variety: r.variety || "",
          grade: r.grade || "",
          arrivalDate: r.arrival_date || "",
          minPrice: toNum(r.min_price),
          maxPrice: toNum(r.max_price),
          modalPrice: toNum(r.modal_price),
        }))
      : [];

    res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=1800");
    return res.status(200).json({
      ok: true,
      source: "AGMARKNET · data.gov.in",
      total: Number(data.total || records.length),
      fetchedAt: new Date().toISOString(),
      records,
    });
  } catch (err) {
    return res.status(200).json({
      ok: false,
      source: "snapshot",
      error: err instanceof Error ? err.message : "AGMARKNET timeout",
      records: [],
    });
  }
}
