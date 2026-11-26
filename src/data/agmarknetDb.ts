export type AgmarknetDistrict = {
  id: number;
  stateId: number;
  name: string;
};

export type AgmarknetMarket = {
  id: number;
  name: string;
  stateId: number;
  districtId: number;
};

export type AgmarknetCommodity = {
  id: number;
  name: string;
  groupId: number;
};

export type AgmarknetVariety = {
  id: number;
  name: string;
  commodityIds: number[];
};

export type AgmarknetGrade = {
  id: number;
  name: string;
};

export type MarketRate = {
  id: string;
  commodityId: number;
  commodityName: string;
  varietyId?: number;
  varietyName: string;
  gradeId?: number;
  gradeName?: string;
  price: number;
  minPrice?: number;
  maxPrice?: number;
  unit: "qtl";
  priceType: "commercial-reference" | "spot" | "msp" | "market-range";
  market: string;
  asOf: string;
  reference: string;
};

export const AGMARKNET_FILTERS_URL =
  "https://api.agmarknet.gov.in/v1/daily-price-arrival/filters";

export const TELANGANA_STATE = {
  id: 32,
  name: "Telangana",
  districtsCount: 33,
  marketsCount: 206,
} as const;

export const indiaTotals = {
  states: 37,
  districts: 751,
  markets: 4176,
  commodities: 609,
} as const;

export const telanganaDistricts: AgmarknetDistrict[] = [
  { id: 565, stateId: 32, name: "Adilabad" },
  { id: 729, stateId: 32, name: "Asifabad" },
  { id: 704, stateId: 32, name: "Bhadradri Kothagudem" },
  { id: 703, stateId: 32, name: "Bhupalapally" },
  { id: 701, stateId: 32, name: "Hanumakonda" },
  { id: 566, stateId: 32, name: "Hyderabad" },
  { id: 567, stateId: 32, name: "Jagtial" },
  { id: 702, stateId: 32, name: "Jangaon" },
  { id: 730, stateId: 32, name: "Jogulamba Gadwal" },
  { id: 568, stateId: 32, name: "Kamareddy" },
  { id: 569, stateId: 32, name: "Karimnagar" },
  { id: 570, stateId: 32, name: "Khammam" },
  { id: 731, stateId: 32, name: "Mahabubabad" },
  { id: 571, stateId: 32, name: "Mahbubnagar" },
  { id: 706, stateId: 32, name: "Mancherial" },
  { id: 572, stateId: 32, name: "Medak" },
  { id: 732, stateId: 32, name: "Medchal Malkajgiri" },
  { id: 733, stateId: 32, name: "Mulugu" },
  { id: 734, stateId: 32, name: "Nagarkurnool" },
  { id: 573, stateId: 32, name: "Nalgonda" },
  { id: 735, stateId: 32, name: "Narayanpet" },
  { id: 736, stateId: 32, name: "Nirmal" },
  { id: 574, stateId: 32, name: "Nizamabad" },
  { id: 737, stateId: 32, name: "Peddapalli" },
  { id: 705, stateId: 32, name: "Rajanna Siricilla" },
  { id: 575, stateId: 32, name: "Ranga Reddy" },
  { id: 700, stateId: 32, name: "Sangareddy" },
  { id: 576, stateId: 32, name: "Siddipet" },
  { id: 738, stateId: 32, name: "Suryapet" },
  { id: 708, stateId: 32, name: "Vikarabad" },
  { id: 707, stateId: 32, name: "Wanaparthy" },
  { id: 577, stateId: 32, name: "Warangal" },
  { id: 739, stateId: 32, name: "Yadadri Bhuvanagiri" },
];

export const nizamabadMarkets: AgmarknetMarket[] = [
  { id: 371, name: "Armoor APMC", stateId: 32, districtId: 574 },
  { id: 17, name: "Banswada APMC", stateId: 32, districtId: 574 },
  { id: 15, name: "Bodhan APMC", stateId: 32, districtId: 574 },
  { id: 3397, name: "Kammarpally APMC", stateId: 32, districtId: 574 },
  { id: 3507, name: "Kotagiri APMC", stateId: 32, districtId: 574 },
  { id: 1191, name: "NGOs Colony, RBZ", stateId: 32, districtId: 574 },
  { id: 14, name: "Nizamabad APMC", stateId: 32, districtId: 574 },
  { id: 1190, name: "Pullanga X Road, RBZ", stateId: 32, districtId: 574 },
  { id: 2814, name: "Varni APMC", stateId: 32, districtId: 574 },
  { id: 3510, name: "Velpur APMC", stateId: 32, districtId: 574 },
];

export const topTelanganaMarkets: AgmarknetMarket[] = [
  ...nizamabadMarkets,
  { id: 19, name: "Warangal APMC", stateId: 32, districtId: 577 },
  { id: 3, name: "Karimnagar APMC", stateId: 32, districtId: 569 },
  { id: 5, name: "Khammam APMC", stateId: 32, districtId: 570 },
  { id: 10, name: "Siddipet APMC", stateId: 32, districtId: 576 },
  { id: 8, name: "Mahbubnagar APMC", stateId: 32, districtId: 571 },
  { id: 963, name: "Nalgonda APMC", stateId: 32, districtId: 573 },
  { id: 827, name: "Adilabad APMC", stateId: 32, districtId: 565 },
  { id: 16, name: "Kamareddy APMC", stateId: 32, districtId: 568 },
  { id: 896, name: "Jagtial APMC", stateId: 32, districtId: 567 },
  { id: 945, name: "Mancherial APMC", stateId: 32, districtId: 706 },
  { id: 950, name: "Medchal APMC", stateId: 32, districtId: 732 },
  { id: 1202, name: "Sangareddy APMC", stateId: 32, districtId: 700 },
  { id: 989, name: "Peddapalli APMC", stateId: 32, districtId: 737 },
  { id: 1055, name: "Wanaparthy town APMC", stateId: 32, districtId: 707 },
];

export const commodities: AgmarknetCommodity[] = [
  { id: 35, name: "Turmeric", groupId: 7 },
  { id: 610, name: "Turmeric Powder", groupId: 7 },
  { id: 2, name: "Paddy(Common)", groupId: 1 },
  { id: 343, name: "Paddy(Basmati)", groupId: 1 },
  { id: 620, name: "Paddy(Fine/Superfine/Grade A)", groupId: 1 },
  { id: 113, name: "Dry Chillies", groupId: 7 },
  { id: 15, name: "Cotton", groupId: 4 },
];

export const varieties: AgmarknetVariety[] = [
  { id: 302, name: "Bulb", commodityIds: [35] },
  { id: 457, name: "Cured", commodityIds: [35] },
  { id: 586, name: "Finger", commodityIds: [35] },
  { id: 1377, name: "Phode", commodityIds: [35] },
  { id: 1468, name: "Rajapuri", commodityIds: [35] },
  { id: 1478, name: "Rajmundhry", commodityIds: [35] },
  { id: 1525, name: "Root", commodityIds: [35] },
  { id: 2038, name: "Sukha", commodityIds: [35] },
  { id: 1781, name: "Turmeric", commodityIds: [35] },
  { id: 1784, name: "Turmeric Powder", commodityIds: [35] },
  { id: 1785, name: "Turmeric Round", commodityIds: [35] },
  { id: 1786, name: "Turmeric Stick", commodityIds: [35] },
  { id: 1782, name: "Turmeric-Organic", commodityIds: [35] },
  { id: 548, name: "Erode K.K.S.", commodityIds: [35] },
  { id: 4, name: "1001", commodityIds: [2, 620] },
  { id: 7, name: "1121", commodityIds: [2, 343, 620] },
  { id: 2083, name: "1692", commodityIds: [2] },
  { id: 2079, name: "1718", commodityIds: [2] },
  { id: 2084, name: "1847", commodityIds: [2] },
  { id: 2081, name: "1885", commodityIds: [2] },
  { id: 2080, name: "1886", commodityIds: [2] },
  { id: 2082, name: "2552", commodityIds: [2] },
  { id: 24, name: "5001", commodityIds: [2] },
  { id: 149, name: "B P T", commodityIds: [2, 3, 620] },
  { id: 215, name: "Basmati", commodityIds: [2, 3, 343, 569] },
  { id: 193, name: "Basmati 1509", commodityIds: [2, 343, 620] },
  { id: 425, name: "Common", commodityIds: [2, 3, 38, 620, 622] },
  { id: 1652, name: "Sona", commodityIds: [1, 2, 3, 620, 622] },
  { id: 1300, name: "Paddy fine", commodityIds: [2, 620] },
  { id: 1295, name: "Paddy-Organic", commodityIds: [2] },
  { id: 14, name: "1st Sort", commodityIds: [23, 113] },
  { id: 18, name: "2nd Sort", commodityIds: [23, 113] },
  { id: 23, name: "3rd Sort", commodityIds: [113] },
  { id: 219, name: "BCL", commodityIds: [113] },
  { id: 311, name: "Byadgi", commodityIds: [113] },
  { id: 482, name: "DCL", commodityIds: [113] },
  { id: 486, name: "Delhi Hot", commodityIds: [113] },
  { id: 524, name: "Dry", commodityIds: [26, 27, 35, 113] },
  { id: 525, name: "Dry 1st Sort", commodityIds: [113] },
  { id: 526, name: "Dry 2nd Sort", commodityIds: [113] },
  { id: 527, name: "Dry Chillies", commodityIds: [113] },
  { id: 605, name: "G. I. 1", commodityIds: [113] },
  { id: 606, name: "G. I. 2", commodityIds: [113] },
  { id: 712, name: "Guntur", commodityIds: [113] },
  { id: 954, name: "Kiran", commodityIds: [113] },
  { id: 2150, name: "Gowribidanur", commodityIds: [113] },
  { id: 1219, name: "Mysore", commodityIds: [113, 121] },
  { id: 1443, name: "Pushajwala", commodityIds: [113] },
  { id: 11, name: "170-C2 (Ginned)", commodityIds: [15] },
  { id: 12, name: "170-CO2 (Unginned)", commodityIds: [15] },
  { id: 21, name: "320F", commodityIds: [15] },
  { id: 32, name: "A-51-9 24mm Fine", commodityIds: [15] },
  { id: 34, name: "A.C. 122-H4", commodityIds: [15] },
  { id: 35, name: "A.K. 235 (Ginned)", commodityIds: [15] },
  { id: 36, name: "A.K. 235 (Unginned)", commodityIds: [15] },
  { id: 435, name: "Cotton (Ginned)", commodityIds: [15] },
  { id: 436, name: "Cotton (Unginned)", commodityIds: [15] },
  { id: 915, name: "Kapas (Adoni)", commodityIds: [15] },
  { id: 1054, name: "Long fiber", commodityIds: [15] },
  { id: 1141, name: "MCU", commodityIds: [15] },
  { id: 1144, name: "MCU 5", commodityIds: [15] },
  { id: 1142, name: "MCU-5 (A) 31mm Fine", commodityIds: [15] },
  { id: 1143, name: "MCU-7", commodityIds: [15] },
  { id: 1149, name: "Medium Fiber", commodityIds: [15] },
];

export const grades: AgmarknetGrade[] = [
  { id: 100003, name: "All Grades" },
  { id: 4, name: "FAQ" },
  { id: 10, name: "Grade A" },
  { id: 11, name: "Grade B" },
  { id: 12, name: "Grade C" },
  { id: 6, name: "Grade Range-1" },
  { id: 7, name: "Grade Range-2" },
  { id: 8, name: "Grade Range-3" },
  { id: 1, name: "Large" },
  { id: 5, name: "Local" },
  { id: 2, name: "Medium" },
  { id: 9, name: "Non-FAQ" },
  { id: 3, name: "Small" },
  { id: 13, name: "TD 1 (FAQ)" },
  { id: 14, name: "TD 2 (FAQ)" },
  { id: 15, name: "TD 3 (FAQ)" },
  { id: 16, name: "TD 4 (Non-FAQ)" },
  { id: 17, name: "TD 5 (Non-FAQ)" },
];

export const nizamabadSpotRates: MarketRate[] = [
  {
    id: "turmeric-finger-commercial-reference",
    commodityId: 35,
    commodityName: "Turmeric",
    varietyId: 586,
    varietyName: "Finger",
    price: 15850,
    unit: "qtl",
    priceType: "commercial-reference",
    market: "Nizamabad",
    asOf: "2026-11",
    reference: "Nizamabad commercial reference, November 2026",
  },
  {
    id: "turmeric-finger-nov-2026-peak-range",
    commodityId: 35,
    commodityName: "Turmeric",
    varietyId: 586,
    varietyName: "Finger",
    price: 22400,
    minPrice: 22400,
    maxPrice: 24119,
    unit: "qtl",
    priceType: "market-range",
    market: "Nizamabad",
    asOf: "2026-11",
    reference: "NCDEX and Agmarknet November 2026 peak context",
  },
  {
    id: "turmeric-bulb-spot",
    commodityId: 35,
    commodityName: "Turmeric",
    varietyId: 302,
    varietyName: "Bulb",
    price: 13400,
    unit: "qtl",
    priceType: "spot",
    market: "Nizamabad",
    asOf: "2026-11",
    reference: "Nizamabad spot reference, November 2026",
  },
  {
    id: "paddy-grade-a-msp",
    commodityId: 620,
    commodityName: "Paddy (Fine/Superfine/Grade A)",
    varietyId: 1294,
    varietyName: "Paddy",
    gradeId: 10,
    gradeName: "Grade A",
    price: 2320,
    unit: "qtl",
    priceType: "msp",
    market: "Nizamabad",
    asOf: "2026-11",
    reference: "Minimum support price, Grade A paddy",
  },
  {
    id: "dry-chillies-spot",
    commodityId: 113,
    commodityName: "Dry Chillies",
    varietyId: 527,
    varietyName: "Dry Chillies",
    price: 18200,
    unit: "qtl",
    priceType: "spot",
    market: "Nizamabad",
    asOf: "2026-11",
    reference: "Nizamabad spot reference, November 2026",
  },
  {
    id: "cotton-msp",
    commodityId: 15,
    commodityName: "Cotton",
    varietyId: 631,
    varietyName: "Ginned Cotton",
    gradeId: 10,
    gradeName: "Grade A",
    price: 7521,
    unit: "qtl",
    priceType: "msp",
    market: "Nizamabad",
    asOf: "2026-11",
    reference: "Minimum support price, cotton",
  },
];

export const agmarknetFilters = {
  states: [
    {
      id: TELANGANA_STATE.id,
      state_id: TELANGANA_STATE.id,
      state_name: TELANGANA_STATE.name,
    },
  ],
  districts: telanganaDistricts.map((district) => ({
    id: district.id,
    district_name: district.name,
    state_id: district.stateId,
  })),
  markets: topTelanganaMarkets.map((market) => ({
    id: market.id,
    mkt_name: market.name,
    state_id: market.stateId,
    district_id: market.districtId,
  })),
  commodities: commodities.map((commodity) => ({
    cmdt_id: commodity.id,
    cmdt_name: commodity.name,
    cmdt_group_id: commodity.groupId,
  })),
  varieties: varieties.map((variety) => ({
    id: variety.id,
    variety_name: variety.name,
    cmdt_id: variety.commodityIds,
  })),
  grades: grades.map((grade) => ({
    grade_id: grade.id,
    grade_name: grade.name,
  })),
};

export const agmarknetDbSnapshot = {
  source: AGMARKNET_FILTERS_URL,
  fetchedAt: "2026-11-26T11:55:00+05:30",
  indiaTotals,
  state: TELANGANA_STATE,
  nizamabadDistrictId: 574,
  nizamabadMarkets,
  topTelanganaMarkets,
  rates: nizamabadSpotRates,
  filters: agmarknetFilters,
};
