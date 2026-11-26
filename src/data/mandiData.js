export const MANDI_STATUS = {
  marketName: "Nizamabad Agricultural Market Yard (NAMY)",
  marketNameTe: "నిజామాబాద్ వ్యవసాయ మార్కెట్ యార్డ్ (NAMY)",
  location: "Varni Road, Nizamabad, Telangana",
  locationTe: "వర్ని రోడ్, నిజామాబాద్, తెలంగాణ",
  status: "OPEN",
  statusTe: "యార్డ్ తెరిచి ఉంది",
  date: "Thursday, 26 November 2026",
  dateTe: "గురువారం, 26 నవంబర్ 2026",
  normalCapacityBags: 6000,
  peakGlutThresholdBags: 10000,
  benchmarkModalPrice: 15850,
  priceTrend: "+350",
  scenarios: [
    {
      id: "normal",
      labelEn: "Normal Day (4,600 bags)",
      labelTe: "సాధారణ రోజు (4,600 బస్తాలు)",
      arrivalsBags: 4600,
      level: "NORMAL",
      badgeEn: "FAVORABLE ARRIVALS",
      badgeTe: "అనుకూల రద్దీ",
      waitTimeEn: "Under 1.5 hours",
      waitTimeTe: "1.5 గంటల లోపు వేలం",
      priceImpactPct: 0,
      adviceEn: "Auction queue is light today. Proceed with calibrated moisture check and avoid paying above ₹1,200–₹2,400 standard tractor freight.",
      adviceTe: "ఈరోజు మార్కెట్ యార్డులో రద్దీ తక్కువగా ఉంది. తేమ 12% లోపు ఉంటే మంచి వేలం ధర వచ్చే అవకాశం ఉంది."
    },
    {
      id: "moderate",
      labelEn: "Moderate Rush (7,450 bags)",
      labelTe: "మధ్యస్థ రద్దీ (7,450 బస్తాలు)",
      arrivalsBags: 7450,
      level: "MODERATE",
      badgeEn: "MODERATE CONGESTION",
      badgeTe: "మధ్యస్థ రద్దీ",
      waitTimeEn: "3 to 4 hours gate queue",
      waitTimeTe: "3 – 4 గంటల గేటు వేచి సమయం",
      priceImpactPct: -0.025,
      adviceEn: "Gate wait times are 3–4 hours. Unless your turmeric is double-polished (<10% moisture), compare Armoor sub-yard or Pallikonda FPO net cash first.",
      adviceTe: "గేటు వద్ద 3–4 గంటలు వేచి ఉండాల్సి రావచ్చు. ఆర్మూర్ ఉప-మార్కెట్ లేదా పల్లికొండ FPO నికర లాభాలను ముందుగా పోల్చి చూడండి."
    },
    {
      id: "glut",
      labelEn: "Monday Glut (12,800 bags)",
      labelTe: "భారీ రద్దీ (12,800 బస్తాలు)",
      arrivalsBags: 12800,
      level: "GLUT",
      badgeEn: "SEVERE ARRIVAL GLUT",
      badgeTe: "ధర పడిపోయే ప్రమాదం (రద్దీ ఎక్కువ)",
      waitTimeEn: "6+ hours / next-day spillover",
      waitTimeTe: "6+ గంటలు / మరుసటి రోజు వేలం",
      priceImpactPct: -0.14,
      adviceEn: "HOLD DEPARTURE: Over 12,000 bags queued. Gate spot bids are dropping ₹1,800–₹2,500/qtl below modal rate. Use CWC pledge storage (7% interest) or sell via FPO.",
      adviceTe: "ప్రయాణం ఆపండి: 12,000 బస్తాలకు పైగా వచ్చాయి. ధర క్వింటాల్‌కు ₹1,800–₹2,500 తగ్గే అవకాశం ఉంది. FPO లేదా CWC గిడ్డంగిని ఉపయోగించండి."
    }
  ],
  crops: [
    {
      id: "turmeric_finger",
      nameEn: "Turmeric Finger (కొమ్ము)",
      nameTe: "పసుపు కొమ్ము",
      benchmarkPrice: 15850,
      standardMoisture: 12.0,
      exportMoisture: 10.0,
      curcuminRange: "2.5% – 4.8% (Nizamabad FAQ)"
    },
    {
      id: "turmeric_bulb",
      nameEn: "Turmeric Bulb (గోళ)",
      nameTe: "పసుపు గోళ",
      benchmarkPrice: 13400,
      standardMoisture: 12.0,
      exportMoisture: 10.0,
      curcuminRange: "2.2% – 4.0% (Gola Grade)"
    },
    {
      id: "paddy_grade_a",
      nameEn: "Paddy Grade-A (వరి సన్నాలు)",
      nameTe: "వరి సన్నాలు (Grade-A)",
      benchmarkPrice: 2320,
      standardMoisture: 14.0,
      exportMoisture: 14.0,
      curcuminRange: "MSP Benchmark 2026"
    }
  ],
  destinations: [
    {
      id: "nizamabad_main",
      nameEn: "Nizamabad Main Market Yard",
      nameTe: "నిజామాబాద్ ప్రధాన మార్కెట్ యార్డ్",
      distanceKm: 42,
      priceRatio: 1.0,
      applyGlutImpact: true,
      transportCostPerQuintal: 115,
      handlingFeePerBag: 28,
      delayHours: "3 – 5 Hours (Gate Queue)",
      delayHoursTe: "3 – 5 గంటల గేటు వేచి సమయం"
    },
    {
      id: "armoor_sub",
      nameEn: "Armoor Sub-Market Yard",
      nameTe: "ఆర్మూర్ ఉప-మార్కెట్ యార్డ్",
      distanceKm: 16,
      priceRatio: 0.975,
      applyGlutImpact: false,
      transportCostPerQuintal: 48,
      handlingFeePerBag: 20,
      delayHours: "Under 1 Hour",
      delayHoursTe: "1 గంట లోపు (వేగవంతం)"
    },
    {
      id: "pallikonda_fpo",
      nameEn: "Pallikonda FPO Direct Center",
      nameTe: "పల్లికొండ రైతు ఉత్పత్తిదారుల కేంద్రం (FPO)",
      distanceKm: 2,
      priceRatio: 0.985,
      applyGlutImpact: false,
      transportCostPerQuintal: 15,
      handlingFeePerBag: 0,
      delayHours: "Immediate Digital Weighing",
      delayHoursTe: "తక్షణ డిజిటల్ తూకం (హమాలీ సున్నా)"
    }
  ],
  snapTestGuide: [
    {
      moisture: "≤ 10%",
      titleEn: "Metallic Snap (Export Grade)",
      titleTe: "గట్టి శబ్దంతో విరగడం (ఎగుమతి గ్రేడ్)",
      descEn: "Finger snaps cleanly with a sharp crack. Zero trader cut permitted.",
      descTe: "కొమ్ము వంచితే కరకరలాడుతూ తక్షణమే విరుగుతుంది. కటింగ్ సున్నా."
    },
    {
      moisture: "11% – 12%",
      titleEn: "Clean Snap (Statutory Limit)",
      titleTe: "సహజ విరుగుడు (ప్రభుత్వ ప్రమాణం)",
      descEn: "Passes National Turmeric Board / AGMARKNET 12% commercial moisture threshold.",
      descTe: "జాతీయ పసుపు బోర్డు 12% ప్రామాణిక తేమకు సరిపోతుంది."
    },
    {
      moisture: "14% – 16%+",
      titleEn: "Bends Before Breaking",
      titleTe: "వంచినప్పుడు మెత్తగా వంగడం",
      descEn: "Dry 1–2 extra days on tarpaulin before loading tractor to avoid 3–5 kg/bag cuts.",
      descTe: "ట్రాక్టర్ లోడ్ చేసే ముందు మరో 1–2 రోజులు ఎండబెట్టడం వల్ల ₹3,000+ ఆదా అవుతుంది."
    }
  ],
  fpoDirectory: [
    {
      nameEn: "Armoor Turmeric Farmers Producer Co. (FPO)",
      nameTe: "ఆర్మూర్ పసుపు రైతుల ఉత్పత్తిదారుల సంస్థ (FPO)",
      location: "Mamillapally, Armoor Mandal, Nizamabad",
      contact: "Rajeshwar Rao (FPO Coordinator)",
      phone: "+91 94401 23456",
      servicesEn: "Direct procurement with calibrated moisture meter, zero arbitrary hand-touch cut, bank transfer in 24 hrs.",
      servicesTe: "డిజిటల్ తేమ మీటర్‌తో తూకం, అక్రమ కటింగ్ సున్నా, 24 గంటల్లో బ్యాంకు ఖాతాకు నగదు."
    },
    {
      nameEn: "Central Warehousing Corporation (CWC) Nizamabad",
      nameTe: "కేంద్ర గిడ్డంగుల సంస్థ (CWC) నిజామాబాద్",
      location: "Industrial Area, Sarangapur, Nizamabad",
      contact: "Warehouse Manager",
      phone: "08462-238910",
      servicesEn: "Scientific storage during market gluts + 7% subsidised e-NWR pledge loan so farmers never distress-sell.",
      servicesTe: "ధర తక్కువగా ఉన్నప్పుడు గిడ్డంగిలో నిల్వ మరియు 7% వడ్డీతో తక్షణ రుణ సౌకర్యం."
    },
    {
      nameEn: "National Turmeric Board (NTB) Headquarters & Desk",
      nameTe: "జాతీయ పసుపు బోర్డు (NTB) ప్రధాన కార్యాలయం",
      location: "Nizamabad District Hub, Telangana",
      contact: "Farmer Quality & Export Helpline",
      phone: "08462-220011",
      servicesEn: "Official curcumin & moisture grading support, FPO linkage, and Sunhari Mitti Abhiyaan advisory.",
      servicesTe: "కర్కుమిన్ & తేమ నాణ్యత నిర్ధారణ, ఎగుమతి గ్రేడింగ్ సహాయం."
    }
  ]
};
