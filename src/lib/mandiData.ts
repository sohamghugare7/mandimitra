export interface MandiRateRow {
  crop: string;
  lowest: number;
  highest: number;
  typical: number;
  change: number | null;
  market: string;
  district: string;
  state: string;
  arrivalDate: string;
  isLive: boolean;
}

export interface CropStandard {
  id: string;
  name: string;
  agmarknetName: string;
  statutoryMoisturePct: number;
  safeRangeLabel: string;
  defaultBagKg: number;
  defaultPricePerQtl: number;
  snapRules: {
    id: "metallic" | "clean" | "bends";
    label: string;
    moistureEstimate: number;
    verdict: string;
  }[];
}

export const CROP_STANDARDS: CropStandard[] = [
  {
    id: "turmeric-finger",
    name: "Turmeric Finger",
    agmarknetName: "Turmeric",
    statutoryMoisturePct: 12.0,
    safeRangeLabel: "10% – 12%",
    defaultBagKg: 50,
    defaultPricePerQtl: 15850,
    snapRules: [
      {
        id: "metallic",
        label: "Metallic snap (≤10%)",
        moistureEstimate: 10.0,
        verdict: "Fully cured. Zero moisture weight deduction is justified.",
      },
      {
        id: "clean",
        label: "Clean break (11–12%)",
        moistureEstimate: 12.0,
        verdict: "Meets statutory 12% APMC baseline. Contest any 3–5 kg/bag cut.",
      },
      {
        id: "bends",
        label: "Bends without snapping (>13%)",
        moistureEstimate: 13.5,
        verdict: "Dry 1–2 extra days on the farm before paying tractor freight.",
      },
    ],
  },
  {
    id: "paddy-grade-a",
    name: "Paddy Grade-A",
    agmarknetName: "Paddy(Dhan)(Common)",
    statutoryMoisturePct: 17.0,
    safeRangeLabel: "14% – 17%",
    defaultBagKg: 50,
    defaultPricePerQtl: 2320,
    snapRules: [
      {
        id: "metallic",
        label: "Hard bite / crisp crack (≤14%)",
        moistureEstimate: 14.0,
        verdict: "Well below 17% FCI limit. Eligible for full Grade-A rate.",
      },
      {
        id: "clean",
        label: "Firm dry grain (15–17%)",
        moistureEstimate: 16.5,
        verdict: "Within 17% FCI statutory procurement norm. No extra cut allowed.",
      },
      {
        id: "bends",
        label: "Soft / dents under nail (>18%)",
        moistureEstimate: 18.5,
        verdict: "High moisture risk. Dry on tarpaulin before loading.",
      },
    ],
  },
  {
    id: "turmeric-bulb",
    name: "Turmeric Bulb",
    agmarknetName: "Turmeric",
    statutoryMoisturePct: 12.0,
    safeRangeLabel: "10% – 12%",
    defaultBagKg: 50,
    defaultPricePerQtl: 13400,
    snapRules: [
      {
        id: "metallic",
        label: "Hard dry thud (≤10%)",
        moistureEstimate: 10.0,
        verdict: "Fully cured bulb. Zero moisture deduction justified.",
      },
      {
        id: "clean",
        label: "Clean split (11–12%)",
        moistureEstimate: 12.0,
        verdict: "Meets 12% APMC baseline. Contest arbitrary trader cuts.",
      },
      {
        id: "bends",
        label: "Spongy core (>13.5%)",
        moistureEstimate: 14.0,
        verdict: "Needs 2 more days of sun drying to avoid heavy gate cuts.",
      },
    ],
  },
  {
    id: "maize",
    name: "Maize",
    agmarknetName: "Maize",
    statutoryMoisturePct: 14.0,
    safeRangeLabel: "12% – 14%",
    defaultBagKg: 50,
    defaultPricePerQtl: 2110,
    snapRules: [
      {
        id: "metallic",
        label: "Rattles crisp in palm (≤12%)",
        moistureEstimate: 12.0,
        verdict: "Storage-safe. Full FAQ price applies.",
      },
      {
        id: "clean",
        label: "Hard kernel (13–14%)",
        moistureEstimate: 13.8,
        verdict: "Meets 14% statutory FAQ limit.",
      },
      {
        id: "bends",
        label: "Thumb indents kernel (>15.5%)",
        moistureEstimate: 16.0,
        verdict: "Above 14% limit. Sun-dry before departure.",
      },
    ],
  },
  {
    id: "cotton",
    name: "Cotton",
    agmarknetName: "Cotton",
    statutoryMoisturePct: 10.0,
    safeRangeLabel: "8% – 10%",
    defaultBagKg: 50,
    defaultPricePerQtl: 6950,
    snapRules: [
      {
        id: "metallic",
        label: "Fluffy dry lint (≤8%)",
        moistureEstimate: 8.0,
        verdict: "Prime CCI FAQ grade. Zero moisture cut.",
      },
      {
        id: "clean",
        label: "Crisp seed coat (9–10%)",
        moistureEstimate: 10.0,
        verdict: "Within 10% baseline. Contest arbitrary cuts.",
      },
      {
        id: "bends",
        label: "Damp / clumped lint (>12%)",
        moistureEstimate: 12.5,
        verdict: "Air-dry before taking to CCI/APMC yard.",
      },
    ],
  },
];

export const STATE_DISTRICTS: Record<string, string[]> = {
  Telangana: [
    "Nizamabad",
    "Kamareddy",
    "Jagtial",
    "Karimnagar",
    "Nirmal",
    "Adilabad",
    "Warangal",
    "Khammam",
    "Nalgonda",
    "Suryapet",
    "Siddipet",
    "Medak",
    "Sangareddy",
    "Ranga Reddy",
    "Hyderabad",
    "Mahabubnagar",
    "Jangaon",
    "Mancherial",
    "Peddapalli",
    "Rajanna Sircilla",
    "Yadadri Bhuvanagiri",
    "Mahabubabad",
    "Bhadradri Kothagudem",
    "Hanumakonda",
    "Jayashankar Bhupalpally",
    "Jogulamba Gadwal",
    "Kumuram Bheem Asifabad",
    "Medchal Malkajgiri",
    "Mulugu",
    "Nagarkurnool",
    "Narayanpet",
    "Vikarabad",
    "Wanaparthy",
  ],
  Maharashtra: ["Nanded", "Sangli", "Latur", "Hingoli", "Parbhani", "Akola", "Nagpur"],
  "Andhra Pradesh": ["Guntur", "Kurnool", "Nandyal", "Kadapa", "Krishna", "East Godavari"],
  Karnataka: ["Chamarajanagar", "Mysuru", "Belagavi", "Raichur", "Kalaburagi"],
  "Madhya Pradesh": ["Indore", "Ujjain", "Sehore", "Dewas"],
};

export interface ApmcEntry {
  name: string;
  district: string;
  state: string;
  specialty: string;
  distanceKmFromNzb: number;
}

export const TELANGANA_APMCS: ApmcEntry[] = [
  { name: "Nizamabad APMC", district: "Nizamabad", state: "Telangana", specialty: "Turmeric Finger & Bulb, Paddy", distanceKmFromNzb: 0 },
  { name: "Armoor APMC", district: "Nizamabad", state: "Telangana", specialty: "Turmeric, Maize, Paddy", distanceKmFromNzb: 26 },
  { name: "Bodhan APMC", district: "Nizamabad", state: "Telangana", specialty: "Paddy, Sugarcane, Maize", distanceKmFromNzb: 28 },
  { name: "Balkonda APMC", district: "Nizamabad", state: "Telangana", specialty: "Turmeric, Maize", distanceKmFromNzb: 36 },
  { name: "Bheemgal APMC", district: "Nizamabad", state: "Telangana", specialty: "Turmeric, Paddy", distanceKmFromNzb: 42 },
  { name: "Morthad Market Yard", district: "Nizamabad", state: "Telangana", specialty: "Turmeric, Maize", distanceKmFromNzb: 48 },
  { name: "Pallikonda FPO", district: "Nizamabad", state: "Telangana", specialty: "Direct Turmeric & Paddy Collection", distanceKmFromNzb: 14 },
  { name: "Kamareddy APMC", district: "Kamareddy", state: "Telangana", specialty: "Paddy, Maize, Pulses", distanceKmFromNzb: 52 },
  { name: "Banswada APMC", district: "Kamareddy", state: "Telangana", specialty: "Paddy, Cotton", distanceKmFromNzb: 56 },
  { name: "Jagtial APMC", district: "Jagtial", state: "Telangana", specialty: "Turmeric, Paddy, Mango", distanceKmFromNzb: 84 },
  { name: "Metpally APMC", district: "Jagtial", state: "Telangana", specialty: "Turmeric, Maize", distanceKmFromNzb: 62 },
  { name: "Korutla APMC", district: "Jagtial", state: "Telangana", specialty: "Turmeric, Paddy", distanceKmFromNzb: 70 },
  { name: "Nirmal APMC", district: "Nirmal", state: "Telangana", specialty: "Turmeric, Cotton, Soyabean", distanceKmFromNzb: 74 },
  { name: "Bhainsa APMC", district: "Nirmal", state: "Telangana", specialty: "Cotton, Soyabean, Red Gram", distanceKmFromNzb: 68 },
  { name: "Karimnagar APMC", district: "Karimnagar", state: "Telangana", specialty: "Paddy, Cotton, Maize", distanceKmFromNzb: 138 },
  { name: "Warangal Enumamula APMC", district: "Warangal", state: "Telangana", specialty: "Turmeric, Chilli, Cotton", distanceKmFromNzb: 210 },
  { name: "Adilabad APMC", district: "Adilabad", state: "Telangana", specialty: "Cotton, Soyabean", distanceKmFromNzb: 148 },
  { name: "Khammam APMC", district: "Khammam", state: "Telangana", specialty: "Chilli, Cotton, Paddy", distanceKmFromNzb: 285 },
  { name: "Siddipet APMC", district: "Siddipet", state: "Telangana", specialty: "Paddy, Maize, Vegetables", distanceKmFromNzb: 122 },
  { name: "Jangaon APMC", district: "Jangaon", state: "Telangana", specialty: "Paddy(Common), Cotton", distanceKmFromNzb: 175 },
  { name: "Suryapet APMC", district: "Suryapet", state: "Telangana", specialty: "Paddy, Chilli", distanceKmFromNzb: 245 },
  { name: "Nalgonda APMC", district: "Nalgonda", state: "Telangana", specialty: "Paddy, Sweet Orange", distanceKmFromNzb: 225 },
  { name: "Mahabubnagar APMC", district: "Mahabubnagar", state: "Telangana", specialty: "Paddy, Groundnut, Cotton", distanceKmFromNzb: 255 },
  { name: "Gadwal APMC", district: "Jogulamba Gadwal", state: "Telangana", specialty: "Cotton, Groundnut, Paddy", distanceKmFromNzb: 310 },
];

export const SNAPSHOT_RATES: MandiRateRow[] = [
  { crop: "Turmeric Finger", lowest: 15200, highest: 16100, typical: 15850, change: 120, market: "Nizamabad APMC", district: "Nizamabad", state: "Telangana", arrivalDate: "2026-12-01", isLive: false },
  { crop: "Paddy Grade-A", lowest: 2250, highest: 2390, typical: 2320, change: null, market: "Nizamabad APMC", district: "Nizamabad", state: "Telangana", arrivalDate: "2026-12-01", isLive: false },
  { crop: "Turmeric Bulb", lowest: 12900, highest: 13800, typical: 13400, change: -80, market: "Nizamabad APMC", district: "Nizamabad", state: "Telangana", arrivalDate: "2026-12-01", isLive: false },
  { crop: "Maize", lowest: 2050, highest: 2180, typical: 2110, change: 35, market: "Armoor APMC", district: "Nizamabad", state: "Telangana", arrivalDate: "2026-12-01", isLive: false },
  { crop: "Cotton", lowest: 6800, highest: 7100, typical: 6950, change: null, market: "Bodhan APMC", district: "Nizamabad", state: "Telangana", arrivalDate: "2026-12-01", isLive: false },
];

function getApiBase(): string {
  if (typeof window === "undefined") return "";
  const proto = window.location.protocol;
  if (proto === "capacitor:" || proto === "file:" || window.location.hostname === "localhost") {
    return "https://mandimitra-opal.vercel.app";
  }
  return "";
}

export async function fetchMandiRates(filters: {
  state: string;
  district: string;
  market: string;
  crop: string;
}): Promise<{ rows: MandiRateRow[]; source: string; live: boolean; updatedAt: string }> {
  const qs = new URLSearchParams();
  if (filters.state) qs.set("state", filters.state);
  if (filters.district && filters.district !== "All") qs.set("district", filters.district);
  if (filters.market && filters.market !== "All mandis") qs.set("market", filters.market);

  const cropMeta = CROP_STANDARDS.find((c) => c.name === filters.crop);
  if (filters.crop && filters.crop !== "All crops") {
    qs.set("commodity", cropMeta ? cropMeta.agmarknetName : filters.crop);
  }

  try {
    const base = getApiBase();
    const res = await fetch(`${base}/api/rates?${qs.toString()}`);
    if (res.ok) {
      const data = await res.json();
      const raw = Array.isArray(data.records) ? data.records : [];
      if (data.ok && raw.length > 0) {
        const mapped: MandiRateRow[] = raw.slice(0, 25).map((r: any) => ({
          crop: r.variety ? `${r.commodity} (${r.variety})` : r.commodity,
          lowest: Number(r.minPrice ?? r.modalPrice ?? 0),
          highest: Number(r.maxPrice ?? r.modalPrice ?? 0),
          typical: Number(r.modalPrice ?? r.maxPrice ?? 0),
          change: null,
          market: r.market || filters.district,
          district: r.district || filters.district,
          state: r.state || filters.state,
          arrivalDate: r.arrivalDate || "Today",
          isLive: true,
        }));
        return {
          rows: mapped,
          source: data.source || "AGMARKNET · data.gov.in",
          live: true,
          updatedAt: data.fetchedAt || new Date().toISOString(),
        };
      }
    }
  } catch {
    // Offline or network error — fall back cleanly to checked snapshot
  }

  const fallback = SNAPSHOT_RATES.filter((r) => {
    if (filters.crop && filters.crop !== "All crops" && r.crop !== filters.crop) return false;
    return true;
  }).map((r) => ({
    ...r,
    state: filters.state || r.state,
    district: filters.district || r.district,
  }));

  return {
    rows: fallback,
    source: "Checked AGMARKNET offline snapshot (1 Dec 2026)",
    live: false,
    updatedAt: "2026-12-01",
  };
}

export interface MoistureResult {
  cropName: string;
  statutoryPct: number;
  measuredPct: number;
  totalKg: number;
  statutoryCutKg: number;
  traderCutKg: number;
  statutoryNetKg: number;
  traderNetKg: number;
  statutoryNetCash: number;
  traderNetCash: number;
  savedCash: number;
  advice: string;
}

export function calculateMoistureAudit(params: {
  cropId: string;
  measuredPct: number;
  bags: number;
  bagKg: number;
  pricePerQtl: number;
}): MoistureResult {
  const std = CROP_STANDARDS.find((c) => c.id === params.cropId) || CROP_STANDARDS[0];
  const totalKg = Math.max(1, params.bags) * Math.max(10, params.bagKg);
  const excessPct = Math.max(0, params.measuredPct - std.statutoryMoisturePct);

  // Statutory moisture weight equivalence: only excess moisture above statutory baseline is deductible
  const statutoryCutKg = Math.round((totalKg * (excessPct / 100)) * 10) / 10;
  // Typical unverified hand-touch trader cut: 4 kg per 50 kg bag (3-5 kg/bag midpoint)
  const traderCutKg = Math.round(params.bags * 4 * 10) / 10;

  const statutoryNetKg = Math.max(0, totalKg - statutoryCutKg);
  const traderNetKg = Math.max(0, totalKg - traderCutKg);

  const ratePerKg = params.pricePerQtl / 100;
  const statutoryNetCash = Math.round(statutoryNetKg * ratePerKg);
  const traderNetCash = Math.round(traderNetKg * ratePerKg);
  const savedCash = Math.max(0, statutoryNetCash - traderNetCash);

  let advice = `Within ${std.statutoryMoisturePct}% statutory limit — contest any arbitrary weight cut.`;
  if (excessPct > 0 && excessPct <= 1.5) {
    advice = `Slightly above ${std.statutoryMoisturePct}% (${params.measuredPct}%). Fair cut is ${statutoryCutKg} kg, not ${traderCutKg} kg.`;
  } else if (excessPct > 1.5) {
    advice = `High moisture (${params.measuredPct}%). Dry 1–2 extra days on the farm before paying freight.`;
  }

  return {
    cropName: std.name,
    statutoryPct: std.statutoryMoisturePct,
    measuredPct: params.measuredPct,
    totalKg,
    statutoryCutKg,
    traderCutKg,
    statutoryNetKg,
    traderNetKg,
    statutoryNetCash,
    traderNetCash,
    savedCash,
    advice,
  };
}

export interface VenueComparison {
  venue: string;
  distanceKm: number;
  ratePerQtl: number;
  grossCash: number;
  freight: number;
  hamaliAndWeighing: number;
  marketAndCommission: number;
  netCash: number;
  recommended?: boolean;
}

export function compareMandiEarnings(params: {
  cropId: string;
  bags: number;
  bagKg: number;
  basePricePerQtl: number;
  distanceKm: number;
}): VenueComparison[] {
  const qtl = (Math.max(1, params.bags) * Math.max(10, params.bagKg)) / 100;
  const hamaliPerBag = 25;
  const weighingPerBag = 5;
  const baseFreight = Math.round(Math.max(800, params.distanceKm * 65));

  const venues = [
    {
      venue: "Nizamabad APMC (Statutory)",
      distanceKm: params.distanceKm,
      ratePerQtl: params.basePricePerQtl,
      freight: baseFreight,
      hamali: params.bags * (hamaliPerBag + weighingPerBag),
      feeRate: 0.01, // 1% APMC market fee
    },
    {
      venue: "Armoor Market Yard",
      distanceKm: Math.max(10, params.distanceKm - 12),
      ratePerQtl: Math.round(params.basePricePerQtl * 0.985),
      freight: Math.round(Math.max(700, Math.max(10, params.distanceKm - 12) * 65)),
      hamali: params.bags * (hamaliPerBag + weighingPerBag),
      feeRate: 0.02, // 1% fee + 1% handling
    },
    {
      venue: "Pallikonda FPO (Local)",
      distanceKm: 6,
      ratePerQtl: Math.round(params.basePricePerQtl * 0.975),
      freight: 500,
      hamali: params.bags * 15,
      feeRate: 0, // Zero commission at FPO
    },
  ];

  const rows: VenueComparison[] = venues.map((v) => {
    const grossCash = Math.round(qtl * v.ratePerQtl);
    const marketAndCommission = Math.round(grossCash * v.feeRate);
    const netCash = grossCash - v.freight - v.hamali - marketAndCommission;
    return {
      venue: v.venue,
      distanceKm: v.distanceKm,
      ratePerQtl: v.ratePerQtl,
      grossCash,
      freight: v.freight,
      hamaliAndWeighing: v.hamali,
      marketAndCommission,
      netCash,
    };
  });

  const best = Math.max(...rows.map((r) => r.netCash));
  return rows.map((r) => ({ ...r, recommended: r.netCash === best }));
}

/* ============================================================================
   Local-Only IndexedDB History (Zero Cloud Tracking)
   ============================================================================ */
export interface SavedCalculation {
  id: string;
  createdAt: string;
  kind: "moisture" | "compare";
  title: string;
  summary: string;
  netCash: number;
}

const DB_NAME = "mandimitra_db";
const DB_VERSION = 1;
const STORE = "calculations";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveCalculation(item: SavedCalculation): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(item);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    const list = await getCalculations();
    localStorage.setItem("mm-history-fallback", JSON.stringify([item, ...list.filter((x) => x.id !== item.id)]));
  }
}

export async function getCalculations(): Promise<SavedCalculation[]> {
  try {
    const db = await openDb();
    const rows = await new Promise<SavedCalculation[]>((resolve, reject) => {
      const tx = db.transaction(STORE, "readonly");
      const req = tx.objectStore(STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return rows.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  } catch {
    try {
      return JSON.parse(localStorage.getItem("mm-history-fallback") || "[]");
    } catch {
      return [];
    }
  }
}

export async function deleteCalculation(id: string): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    const list = await getCalculations();
    localStorage.setItem("mm-history-fallback", JSON.stringify(list.filter((x) => x.id !== id)));
  }
}

export async function clearAllCalculations(): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    localStorage.removeItem("mm-history-fallback");
  }
}
