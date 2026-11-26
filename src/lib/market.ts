export type ScenarioId = "normal" | "moderate" | "glut";
export type CropId = "turmeric-finger" | "turmeric-bulb" | "paddy-grade-a";
export type PolishId = "double" | "unpolished";
export type VehicleId = "auto" | "tractor" | "mini";
export type DestinationId = "nizamabad" | "armoor" | "pallikonda";
export type TrafficLevel = "safe" | "moderate" | "alert";

export const BAG_KG = 50;
export const BAG_QTL = BAG_KG / 100;
export const HAMALI_PER_BAG = 25;
export const TROLLEY_BAGS = 10;

export type Scenario = {
  id: ScenarioId;
  bags: number;
  traffic: TrafficLevel;
  pricePressure: number;
  note: string;
};

export const SCENARIOS: Scenario[] = [
  {
    id: "normal",
    bags: 4600,
    traffic: "safe",
    pricePressure: 0,
    note: "Buyers are active and queues stay short.",
  },
  {
    id: "moderate",
    bags: 7450,
    traffic: "moderate",
    pricePressure: 0.015,
    note: "Selective buying and a slower auction.",
  },
  {
    id: "glut",
    bags: 12800,
    traffic: "alert",
    pricePressure: 0.045,
    note: "Heavy arrivals push the spot price down.",
  },
];

export type Crop = {
  id: CropId;
  name: string;
  localName: string;
  hindiName: string;
  pricePerQtl: number;
  standardMoisture: number;
  benchmark: "commercial" | "msp";
  commodityId: number;
  spotReference?: { min: number; max: number };
};

export const CROPS: Crop[] = [
  {
    id: "turmeric-finger",
    name: "Turmeric Finger",
    localName: "పొద్దు కొమ్ము",
    hindiName: "हल्दी उंगली",
    pricePerQtl: 15850,
    standardMoisture: 12,
    benchmark: "commercial",
    commodityId: 35,
    spotReference: { min: 22400, max: 24119 },
  },
  {
    id: "turmeric-bulb",
    name: "Turmeric Bulb",
    localName: "గోళ పొద్దు",
    hindiName: "हल्दी कली",
    pricePerQtl: 13400,
    standardMoisture: 12,
    benchmark: "commercial",
    commodityId: 35,
  },
  {
    id: "paddy-grade-a",
    name: "Paddy Grade-A",
    localName: "వరి సన్నాలు",
    hindiName: "धान ग्रेड-A",
    pricePerQtl: 2320,
    standardMoisture: 14,
    benchmark: "msp",
    commodityId: 620,
  },
];

export type Polish = {
  id: PolishId;
  factor: number;
  detail: string;
};

export const POLISH_OPTIONS: Polish[] = [
  { id: "double", factor: 1, detail: "Full polish, 100% of the quoted rate." },
  { id: "unpolished", factor: 0.96, detail: "FAQ or unpolished lot, about 4% below quote." },
];

export type Vehicle = {
  id: VehicleId;
  name: string;
  localName: string;
  hindiName: string;
  costPerTrip: number;
  capacityBags: number;
};

export const VEHICLES: Vehicle[] = [
  {
    id: "auto",
    name: "Auto-Trolley",
    localName: "ఆటో ట్రాలీ",
    hindiName: "ऑटो-ट्रॉली",
    costPerTrip: 1200,
    capacityBags: 15,
  },
  {
    id: "tractor",
    name: "Tractor",
    localName: "ట్రాక్టర్",
    hindiName: "ट्रैक्टर",
    costPerTrip: 2400,
    capacityBags: 30,
  },
  {
    id: "mini",
    name: "Mini Truck",
    localName: "మిని ట్రక్",
    hindiName: "मिनी ट्रक",
    costPerTrip: 3500,
    capacityBags: 45,
  },
];

export type Destination = {
  id: DestinationId;
  name: string;
  localName: string;
  hindiName: string;
  km: number;
  priceFactor: number;
  feeRate: number;
  queueCostPerBag: Record<TrafficLevel, number>;
  cutProfile: "trader" | "fair";
};

export const DESTINATIONS: Destination[] = [
  {
    id: "nizamabad",
    name: "Nizamabad Main APMC",
    localName: "నిజామాబాద్ ప్రధాన APMC",
    hindiName: "निज़ामाबाद मुख्य APMC",
    km: 42,
    priceFactor: 1,
    feeRate: 0.02,
    queueCostPerBag: { safe: 0, moderate: 6, alert: 12 },
    cutProfile: "trader",
  },
  {
    id: "armoor",
    name: "Armoor APMC",
    localName: "ఆర్మూర్ APMC",
    hindiName: "आरमूर APMC",
    km: 16,
    priceFactor: 0.985,
    feeRate: 0.015,
    queueCostPerBag: { safe: 0, moderate: 3, alert: 6 },
    cutProfile: "trader",
  },
  {
    id: "pallikonda",
    name: "Pallikonda FPO",
    localName: "పల్లికొండ FPO",
    hindiName: "पल्लिकोंडा FPO",
    km: 2,
    priceFactor: 0.962,
    feeRate: 0.005,
    queueCostPerBag: { safe: 0, moderate: 0, alert: 0 },
    cutProfile: "fair",
  },
];

export const LOT_SIZES = [10, 15, 20, 30, 50];

export const MOISTURE_MIN = 9;
export const MOISTURE_MAX = 20;

export const ARRIVAL_TREND: Record<ScenarioId, number[]> = {
  normal: [4150, 4520, 4380, 4710, 4600, 4480, 4600],
  moderate: [6820, 7240, 6980, 7610, 7450, 7320, 7450],
  glut: [10400, 11800, 11240, 12900, 12150, 12600, 12800],
};

export function getScenario(id: ScenarioId): Scenario {
  return SCENARIOS.find((scenario) => scenario.id === id) ?? SCENARIOS[0];
}

export function getCrop(id: CropId): Crop {
  return CROPS.find((crop) => crop.id === id) ?? CROPS[0];
}

export function getPolish(id: PolishId): Polish {
  return POLISH_OPTIONS.find((polish) => polish.id === id) ?? POLISH_OPTIONS[0];
}

export function getVehicle(id: VehicleId): Vehicle {
  return VEHICLES.find((vehicle) => vehicle.id === id) ?? VEHICLES[0];
}

export function getDestination(id: DestinationId): Destination {
  return DESTINATIONS.find((destination) => destination.id === id) ?? DESTINATIONS[0];
}

/**
 * Statutory allowance uses a dry-matter basis: a 50 kg bag holding the stated
 * excess moisture dries to the statutory limit by losing water only.
 */
export function fairCutKgPerBag(moisture: number, standardMoisture: number): number {
  if (moisture <= standardMoisture) return 0;
  const wet = moisture / 100;
  const dry = standardMoisture / 100;
  return BAG_KG * (1 - (1 - wet) / (1 - dry));
}

/** Trader cuts in Nizamabad run 3 kg to 5 kg per bag without a meter reading. */
export function traderCutKgPerBag(moisture: number, standardMoisture: number): number {
  const excess = Math.max(0, moisture - standardMoisture);
  return 3 + Math.min(1, excess / 8) * 2;
}

export type MoistureAudit = {
  standardMoisture: number;
  fairKgPerBag: number;
  traderKgPerBag: number;
  protectedKgPerBag: number;
  protectedPerLot: number;
  protectedPerTrolley: number;
  withinLimit: boolean;
};

export function auditMoisture(moisture: number, crop: Crop, bags: number): MoistureAudit {
  const fairKgPerBag = fairCutKgPerBag(moisture, crop.standardMoisture);
  const traderKgPerBag = traderCutKgPerBag(moisture, crop.standardMoisture);
  const protectedKgPerBag = Math.max(0, traderKgPerBag - fairKgPerBag);
  const perKg = crop.pricePerQtl / BAG_KG;

  return {
    standardMoisture: crop.standardMoisture,
    fairKgPerBag,
    traderKgPerBag,
    protectedKgPerBag,
    protectedPerLot: protectedKgPerBag * bags * perKg,
    protectedPerTrolley: protectedKgPerBag * TROLLEY_BAGS * perKg,
    withinLimit: moisture <= crop.standardMoisture,
  };
}

export type ChannelResult = {
  destination: Destination;
  trips: number;
  gross: number;
  moistureCutValue: number;
  freight: number;
  hamali: number;
  fee: number;
  queue: number;
  net: number;
  ratePerQtl: number;
};

export type Comparison = {
  rows: ChannelResult[];
  winner: ChannelResult;
  bestById: Record<DestinationId, ChannelResult>;
};

export function compareChannels(input: {
  bags: number;
  crop: Crop;
  polish: Polish;
  vehicle: Vehicle;
  scenario: Scenario;
  moisture: number;
}): Comparison {
  const { bags, crop, polish, vehicle, scenario, moisture } = input;
  const trips = Math.max(1, Math.ceil(bags / vehicle.capacityBags));
  const freight = trips * vehicle.costPerTrip;
  const quintals = bags * BAG_QTL;
  const fairKg = fairCutKgPerBag(moisture, crop.standardMoisture);
  const traderKg = traderCutKgPerBag(moisture, crop.standardMoisture);
  const perKg = crop.pricePerQtl / BAG_KG;

  const rows: ChannelResult[] = DESTINATIONS.map((destination) => {
    const ratePerQtl =
      crop.pricePerQtl * polish.factor * destination.priceFactor * (1 - scenario.pricePressure);
    const gross = quintals * ratePerQtl;
    const cutKg = destination.cutProfile === "fair" ? fairKg : traderKg;
    const moistureCutValue = cutKg * bags * perKg;
    const hamali = bags * HAMALI_PER_BAG;
    const fee = gross * destination.feeRate;
    const queue = bags * destination.queueCostPerBag[scenario.traffic];
    const net = gross - moistureCutValue - freight - hamali - fee - queue;

    return {
      destination,
      trips,
      gross,
      moistureCutValue,
      freight,
      hamali,
      fee,
      queue,
      net,
      ratePerQtl,
    };
  });

  const winner = rows.reduce((best, row) => (row.net > best.net ? row : best), rows[0]);
  const bestById = rows.reduce(
    (map, row) => {
      map[row.destination.id] = row;
      return map;
    },
    {} as Record<DestinationId, ChannelResult>,
  );

  return { rows, winner, bestById };
}
