import { decimal, inr } from "./format";
import type { Lang } from "./lang";
import type {
  CropId,
  DestinationId,
  PolishId,
  ScenarioId,
  TrafficLevel,
  VehicleId,
} from "./market";

export type CopyBundle = {
  brandTag: string;
  nav: {
    advisory: string;
    moisture: string;
    compare: string;
    agmarknet: string;
    fpo: string;
    openMobile: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  kpis: { value: string; label: string }[];
  bentoSectionTitle: string;
  bento: { title: string; body: string }[];
  scenarios: {
    title: string;
    arrivalLabel: string;
    items: Record<ScenarioId, { label: string; badge: string; note: string }>;
    advice: Record<TrafficLevel, string>;
  };
  crops: {
    title: string;
    labels: Record<CropId, string>;
    commercialTag: string;
    mspTag: string;
    spotRefLabel: string;
    stdMoistureLabel: string;
  };
  polish: {
    title: string;
    options: Record<PolishId, { label: string; detail: string }>;
  };
  moisture: {
    title: string;
    readingLabel: string;
    stdLabel: string;
    lotsLabel: string;
    bagsUnit: string;
    fairCutLabel: string;
    traderCutLabel: string;
    protectedLabel: string;
    perLotLabel: string;
    perTrolleyLabel: string;
    withinLimitMsg: string;
    excessMsg: string;
    snapTitle: string;
    snapStages: { range: string; title: string; action: string }[];
  };
  compare: {
    title: string;
    vehicleLabel: string;
    vehicles: Record<VehicleId, string>;
    destinations: Record<DestinationId, { name: string; tag: string }>;
    bestBadge: string;
    netCashLabel: string;
    grossLabel: string;
    moistureCutLabel: string;
    freightLabel: string;
    hamaliLabel: string;
    feeLabel: string;
    queueLabel: string;
    printBtn: string;
    slipTitle: string;
    slipSubtitle: string;
    kmUnit: string;
  };
  advisor: {
    title: string;
    subtitle: string;
    listenBtn: string;
    stopBtn: string;
    quickChips: {
      glut: string;
      moisture15: string;
      reset: string;
    };
    trendTitle: string;
    recommendedChannel: string;
  };
  agmarknet: {
    title: string;
    subtitle: string;
    liveBadge: string;
    snapshotBadge: string;
    districtLabel: string;
    apmcTitle: string;
    spotTitle: string;
    helplineTitle: string;
    desks: { name: string; role: string; phone: string; hours: string }[];
  };
  mobileTabs: {
    advisory: string;
    moisture: string;
    compare: string;
    centers: string;
  };
  footerNote: string;
};

export const COPY: Record<Lang, CopyBundle> = {
  en: {
    brandTag: "TFIC 1.0 Finalist · Nizamabad TL8326",
    nav: {
      advisory: "Arrival Radar",
      moisture: "Moisture Audit",
      compare: "Net Cash",
      agmarknet: "Agmarknet 2.0",
      fpo: "FPO Desk",
      openMobile: "Open /mobile",
    },
    hero: {
      eyebrow: "Nizamabad APMC (State 32 · Dist 574) · PMSHRI ZPHS Pallikonda",
      headline: "Know Your Clean Cash Before Loading the Tractor.",
      subtitle:
        "Check Nizamabad yard arrivals before paying non-refundable transport rent, audit statutory 12% moisture cuts against trader hand-touch deductions, and compare true take-home rupees across yards and FPOs.",
      ctaPrimary: "Launch Decision Engine",
      ctaSecondary: "Open Native /mobile View",
    },
    kpis: [
      { value: "10%–12%", label: "Statutory Turmeric Moisture Limit" },
      { value: "₹1,500–₹4,000", label: "Unfair Deduction Flagged per Load" },
      { value: "206 / 10", label: "Telangana / Nizamabad APMCs Indexed" },
      { value: "0", label: "Keyboard Typing Required" },
    ],
    bentoSectionTitle: "Built around the real questions a smallholder asks at 6 AM.",
    bento: [
      {
        title: "Arrival Glut Radar",
        body: "See whether 4,600 or 12,800 bags have stacked up at Nizamabad yard before committing ₹2,400–₹3,500 in tractor freight.",
      },
      {
        title: "Fair Moisture Audit",
        body: "Balances dry-matter statutory allowance (12% turmeric, 14% paddy) directly against subjective 3–5 kg/bag trader cuts.",
      },
      {
        title: "Net Profit Comparator",
        body: "Subtracts freight, hamali, market fee, queue waiting cost, and moisture cuts side-by-side to highlight your highest take-home channel.",
      },
    ],
    scenarios: {
      title: "1. Daily Yard Arrival Radar",
      arrivalLabel: "Estimated yard arrivals today",
      items: {
        normal: {
          label: "Normal Day (4,600)",
          badge: "Safe to Load",
          note: "Balanced buyer demand and fast gate weighment.",
        },
        moderate: {
          label: "Moderate Rush (7,450)",
          badge: "Verify Buyer First",
          note: "Auction slows by afternoon; stick to drier lots <=12%.",
        },
        glut: {
          label: "Monday Glut (12,800)",
          badge: "Hold Tractor / CWC",
          note: "Heavy backlog pushes spot bids down and deepens moisture cuts.",
        },
      },
      advice: {
        safe: "Proceed with loading if lot moisture breaks clean at 12% or drier.",
        moderate: "Compare Armoor APMC and Pallikonda FPO before booking a 42 km tractor trip.",
        alert: "Hold departure or pledge at CWC Warehouse (7% interest) until arrivals ease below 7,500 bags.",
      },
    },
    crops: {
      title: "2. Select Crop & Polish Grade",
      labels: {
        "turmeric-finger": "Turmeric Finger",
        "turmeric-bulb": "Turmeric Bulb",
        "paddy-grade-a": "Paddy Grade-A",
      },
      commercialTag: "Commercial Reference",
      mspTag: "Government MSP",
      spotRefLabel: "Nov 2026 Spot Context",
      stdMoistureLabel: "Std Moisture",
    },
    polish: {
      title: "Surface Finishing Grade",
      options: {
        double: {
          label: "Double Polished (100%)",
          detail: "Full quoted yard rate with uniform bright finish.",
        },
        unpolished: {
          label: "Unpolished / FAQ (-4%)",
          detail: "Standard 4% discount applied at wholesale auction.",
        },
      },
    },
    moisture: {
      title: "3. Statutory vs. Trader Moisture Audit",
      readingLabel: "Selected Lot Moisture",
      stdLabel: "Statutory limit",
      lotsLabel: "Lot Size (50 kg bags)",
      bagsUnit: "bags",
      fairCutLabel: "Statutory Fair Deduction",
      traderCutLabel: "Subjective Trader Cut (3–5 kg)",
      protectedLabel: "Rupees Protected by Audit",
      perLotLabel: "across your lot",
      perTrolleyLabel: "per 10-bag trolley reference",
      withinLimitMsg: "Within statutory limit. Zero fair weight cut applies.",
      excessMsg: "Above standard limit. Dry 1 to 2 extra days if close to 12.5%.",
      snapTitle: "Zero-Hardware Tactile Snap Test (NTB Standard)",
      snapStages: [
        {
          range: "9% – 10%",
          title: "Metallic Crisp Snap",
          action: "Breaks cleanly with a sharp crack. Export grade ready.",
        },
        {
          range: "11% – 12%",
          title: "Clean Dry Break",
          action: "Snaps firmly without bending. Zero excess weight cut warranted.",
        },
        {
          range: "13% – 20%",
          title: "Bends Before Breaking",
          action: "Rubbery flex inside core. Sun-dry 1–2 more days before paying freight.",
        },
      ],
    },
    compare: {
      title: "4. Net Cash Channel Comparator",
      vehicleLabel: "Transport Mode",
      vehicles: {
        auto: "Auto-Trolley (15 bags)",
        tractor: "Tractor (30 bags)",
        mini: "Mini Truck (45 bags)",
      },
      destinations: {
        nizamabad: { name: "Nizamabad Main APMC", tag: "Highest volume auction" },
        armoor: { name: "Armoor Sub-Yard APMC", tag: "Turmeric belt hub" },
        pallikonda: { name: "Pallikonda Village FPO", tag: "2 km local transparent cut" },
      },
      bestBadge: "Highest Take-Home",
      netCashLabel: "Estimated Net Cash",
      grossLabel: "Gross Auction Value",
      moistureCutLabel: "Moisture Deduction",
      freightLabel: "Transport Freight",
      hamaliLabel: "Hamali Handling (₹25/bag)",
      feeLabel: "Market & FPO Fee",
      queueLabel: "Queue Hold Risk",
      printBtn: "Print Mandi Slip",
      slipTitle: "MandiMitra Pre-Departure Slip",
      slipSubtitle: "Estimated net realization summary before departure",
      kmUnit: "km",
    },
    advisor: {
      title: "Mandi Advisor",
      subtitle: "Live guidance synced to your selected crop, lot size, and yard arrivals.",
      listenBtn: "Listen Aloud",
      stopBtn: "Stop Audio",
      quickChips: {
        glut: "Simulate Glut",
        moisture15: "Test 15% Moisture",
        reset: "Reset Safe Lot",
      },
      trendTitle: "7-Day Yard Arrival Curve",
      recommendedChannel: "Recommended Channel Today",
    },
    agmarknet: {
      title: "5. Agmarknet 2.0 Registry & Farmer Support Desk",
      subtitle: "Verified Government of India market directory and local support lines.",
      liveBadge: "Live Agmarknet 2.0 Sync",
      snapshotBadge: "Verified Local Registry",
      districtLabel: "Telangana District (State 32)",
      apmcTitle: "Indexed APMCs in Selected District",
      spotTitle: "Nizamabad Commodity Benchmarks",
      helplineTitle: "Direct FPO, CWC & National Turmeric Board Contacts",
      desks: [
        {
          name: "Armoor Turmeric Growers FPO",
          role: "Collective Grading & Moisture Meter Check",
          phone: "+91 84622 21108",
          hours: "Mon–Sat · 08:00–17:00",
        },
        {
          name: "CWC Pledge Warehouse (Nizamabad)",
          role: "7% Interest Pledge Storage (Avoid Glut Distress Sale)",
          phone: "+91 84622 20455",
          hours: "Mon–Sat · 09:00–18:00",
        },
        {
          name: "National Turmeric Board (Nizamabad HQ)",
          role: "Export Quality Standards & Moisture Guidelines",
          phone: "1800-425-3970",
          hours: "Mon–Fri · 09:30–17:30",
        },
        {
          name: "Kisan Call Centre (Telangana)",
          role: "24x7 Agronomic & MSP Advisory in Telugu",
          phone: "1800-180-1551",
          hours: "Daily · 06:00–22:00",
        },
      ],
    },
    mobileTabs: {
      advisory: "Advisory",
      moisture: "Moisture",
      compare: "Compare",
      centers: "Centers",
    },
    footerNote:
      "MandiMitra (TFIC 1.0 TL8326) by Soham Ghugare, Class 9, PMSHRI ZPHS Pallikonda, Nizamabad. Advisory estimates support farmer planning alongside official APMC auction slips.",
  },
  te: {
    brandTag: "TFIC 1.0 ఫైనలిస్ట్ · నిజామాబాద్ TL8326",
    nav: {
      advisory: "మార్కెట్ రద్దీ",
      moisture: "తేమ పరీక్ష",
      compare: "నికర ఆదాయం",
      agmarknet: "అగ్‌మార్క్‌నెట్ 2.0",
      fpo: "FPO సహాయం",
      openMobile: "మొబైల్ యాప్",
    },
    hero: {
      eyebrow: "నిజామాబాద్ APMC (రాష్ట్రం 32 · జిల్లా 574) · PMSHRI ZPHS పల్లికొండ",
      headline: "ట్రాక్టర్ లోడ్ చేసే ముందే మీ నికర నగదును తెలుసుకోండి.",
      subtitle:
        "తిరిగి రాని ట్రాక్టర్ కిరాయి చెల్లించే ముందే నిజామాబాద్ మార్కెట్ బస్తాల రద్దీని చూడండి, 12% చట్టబద్ధమైన తేమ కోతను వ్యాపారుల చేతి అంచనా కోతతో పోల్చండి, ఏ కేంద్రంలో ఎక్కువ లాభమో లెక్కించండి.",
      ctaPrimary: "నిర్ణయ ఇంజిన్ ప్రారంభించండి",
      ctaSecondary: "మొబైల్ వ్యూ తెరవండి",
    },
    kpis: [
      { value: "10%–12%", label: "పసుపు చట్టబద్ధమైన తేమ పరిమితి" },
      { value: "₹1,500–₹4,000", label: "ట్రాలీకి అదనపు కోత నుండి రక్షణ" },
      { value: "206 / 10", label: "తెలంగాణ / నిజామాబాద్ మార్కెట్లు" },
      { value: "0", label: "టైపింగ్ అవసరం లేదు" },
    ],
    bentoSectionTitle: "ఉదయం 6 గంటలకు రైతు అడిగే అసలైన ప్రశ్నల కోసం రూపొందించబడింది.",
    bento: [
      {
        title: "మార్కెట్ రద్దీ హెచ్చరిక",
        body: "₹2,400–₹3,500 ట్రాక్టర్ అద్దె ఖర్చు చేసే ముందే మార్కెట్‌లో 4,600 లేదా 12,800 బస్తాలు ఉన్నాయో తెలుసుకోండి.",
      },
      {
        title: "న్యాయమైన తేమ లెక్క",
        body: "చట్టబద్ధమైన 12% (పసుపు) లేదా 14% (వరి) తేమ కోతను, వ్యాపారులు వేసే 3–5 కిలోల అంచనా కోతతో పోల్చి చూపుతుంది.",
      },
      {
        title: "నికర లాభ పోలిక",
        body: "కిరాయి, హమాలీ, మార్కెట్ ఫీజు మరియు తేమ కోత తీసివేసి నిజామాబాద్, ఆర్మూర్, పల్లికొండ FPO లలో అత్యధిక నగదు ఎక్కడ వస్తుందో చూపుతుంది.",
      },
    ],
    scenarios: {
      title: "1. నేటి మార్కెట్ బస్తాల రద్దీ",
      arrivalLabel: "ఈ రోజు అంచనా బస్తాల రాక",
      items: {
        normal: {
          label: "సాధారణ రోజు (4,600)",
          badge: "లోడ్ చేయవచ్చు",
          note: "కొనుగోలుదారులు చురుకుగా ఉన్నారు, తూకం త్వరగా అవుతుంది.",
        },
        moderate: {
          label: "మధ్యస్థ రద్దీ (7,450)",
          badge: "ముందుగా విచారించండి",
          note: "మధ్యాహ్నం వేలం నెమ్మదిస్తుంది; <=12% ఎండిన పంట మాత్రమే తీసుకెళ్లండి.",
        },
        glut: {
          label: "సోమవారం భారీ రద్దీ (12,800)",
          badge: "ట్రాక్టర్ ఆపండి / CWC",
          note: "భారీ రాక వల్ల ధర తగ్గుతుంది మరియు తేమ కోత పెరుగుతుంది.",
        },
      },
      advice: {
        safe: "పంట 12% లేదా అంతకంటే తక్కువ తేమతో ఉంటే లోడ్ చేసి తీసుకెళ్లవచ్చు.",
        moderate: "42 కి.మీ ప్రయాణానికి ముందు ఆర్మూర్ APMC లేదా పల్లికొండ FPO ధరలు పోల్చండి.",
        alert: "రద్దీ 7,500 బస్తాల కంటే తగ్గే వరకు వేచి ఉండండి లేదా 7% వడ్డీతో CWC గోడౌన్‌లో నిల్వ చేయండి.",
      },
    },
    crops: {
      title: "2. పంట మరియు పాలిష్ రకం",
      labels: {
        "turmeric-finger": "పసుపు కొమ్ము",
        "turmeric-bulb": "పసుపు గోళ",
        "paddy-grade-a": "వరి గ్రేడ్-A",
      },
      commercialTag: "మార్కెట్ సూచన",
      mspTag: "ప్రభుత్వ MSP",
      spotRefLabel: "నవంబర్ 2026 స్పాట్ ధర",
      stdMoistureLabel: "నిర్దేశిత తేమ",
    },
    polish: {
      title: "పాలిష్ నాణ్యత",
      options: {
        double: {
          label: "డబుల్ పాలిష్ (100%)",
          detail: "పూర్తి మార్కెట్ ధర లభిస్తుంది.",
        },
        unpolished: {
          label: "అన్‌పాలిష్ / FAQ (-4%)",
          detail: "వేలంలో సాధారణంగా 4% తగ్గింపు ఉంటుంది.",
        },
      },
    },
    moisture: {
      title: "3. తేమ కోత తనిఖీ",
      readingLabel: "ప్రస్తుత తేమ శాతం",
      stdLabel: "నిర్దేశిత పరిమితి",
      lotsLabel: "బస్తాల సంఖ్య (50 కిలోలు)",
      bagsUnit: "బస్తాలు",
      fairCutLabel: "న్యాయమైన తేమ కోత",
      traderCutLabel: "వ్యాపారి అంచనా కోత (3–5 కిలోలు)",
      protectedLabel: "ఆదా అయిన మొత్తం",
      perLotLabel: "మీ లోడ్ మొత్తానికి",
      perTrolleyLabel: "10 బస్తాల ట్రాలీకి",
      withinLimitMsg: "తేమ పరిమితి లోపల ఉంది. అదనపు కోత అవసరం లేదు.",
      excessMsg: "నిర్దేశిత తేమ కంటే ఎక్కువ ఉంది. మరో 1–2 రోజులు ఎండబెట్టడం మంచిది.",
      snapTitle: "మీటర్ లేకుండా పసుపు విరుపు పరీక్ష (NTB విధానం)",
      snapStages: [
        {
          range: "9% – 10%",
          title: "గట్టిగా టక్ అని విరుగుతుంది",
          action: "ఎగుమతి నాణ్యతకు సిద్ధంగా ఉంది. కోత ఉండదు.",
        },
        {
          range: "11% – 12%",
          title: "సూటిగా విరుగుతుంది",
          action: "సరైన ఎండ. అదనపు బరువు కోత పెట్టకూడదు.",
        },
        {
          range: "13% – 20%",
          title: "వంగి మెల్లగా విరుగుతుంది",
          action: "లోపల పచ్చిగా ఉంది. కిరాయి ఖర్చు చేయకముందే 1–2 రోజులు ఎండబెట్టండి.",
        },
      ],
    },
    compare: {
      title: "4. నికర నగదు పోలిక",
      vehicleLabel: "వాహన రకం",
      vehicles: {
        auto: "ఆటో ట్రాలీ (15 బస్తాలు)",
        tractor: "ట్రాక్టర్ (30 బస్తాలు)",
        mini: "మినీ ట్రక్ (45 బస్తాలు)",
      },
      destinations: {
        nizamabad: { name: "నిజామాబాద్ ప్రధాన APMC", tag: "పెద్ద వేలం మార్కెట్" },
        armoor: { name: "ఆర్మూర్ సబ్-యార్డ్ APMC", tag: "పసుపు వ్యాపార కేంద్రం" },
        pallikonda: { name: "పల్లికొండ గ్రామీణ FPO", tag: "2 కి.మీ లోనే పారదర్శక తూకం" },
      },
      bestBadge: "అత్యధిక లాభం",
      netCashLabel: "చేతికి వచ్చే నికర నగదు",
      grossLabel: "మొత్తం విలువ",
      moistureCutLabel: "తేమ కోత",
      freightLabel: "వాహన కిరాయి",
      hamaliLabel: "హమాలీ ఖర్చు (₹25/బస్తా)",
      feeLabel: "మార్కెట్ / FPO ఫీజు",
      queueLabel: "రద్దీ ఆలస్య నష్టం",
      printBtn: "మండి స్లిప్ ప్రింట్",
      slipTitle: "మండిమిత్ర ముందస్తు అంచనా స్లిప్",
      slipSubtitle: "బయలుదేరే ముందు నికర ఆదాయ వివరాలు",
      kmUnit: "కి.మీ",
    },
    advisor: {
      title: "మండి సలహాదారు",
      subtitle: "మీరు ఎంచుకున్న పంట మరియు బస్తాల ప్రకారం తక్షణ సూచన.",
      listenBtn: "వినండి",
      stopBtn: "ఆపండి",
      quickChips: {
        glut: "భారీ రద్దీ పరీక్ష",
        moisture15: "15% తేమ పరీక్ష",
        reset: "సాధారణ స్థితి",
      },
      trendTitle: "7 రోజుల మార్కెట్ రాక గ్రాఫ్",
      recommendedChannel: "నేటి ఉత్తమ విక్రయ కేంద్రం",
    },
    agmarknet: {
      title: "5. అగ్‌మార్క్‌నెట్ 2.0 జాబితా మరియు రైతు సహాయం",
      subtitle: "భారత ప్రభుత్వ ధృవీకరించిన మార్కెట్ల వివరాలు మరియు ఫోన్ నంబర్లు.",
      liveBadge: "లైవ్ అగ్‌మార్క్‌నెట్ 2.0",
      snapshotBadge: "ధృవీకరించిన స్థానిక జాబితా",
      districtLabel: "తెలంగాణ జిల్లా (రాష్ట్రం 32)",
      apmcTitle: "జిల్లాలోని APMC మార్కెట్లు",
      spotTitle: "నిజామాబాద్ పంటల ధర సూచీ",
      helplineTitle: "FPO, CWC మరియు జాతీయ పసుపు బోర్డు నంబర్లు",
      desks: [
        {
          name: "ఆర్మూర్ పసుపు రైతుల FPO",
          role: "గ్రేడింగ్ మరియు డిజిటల్ తేమ పరీక్ష సహాయం",
          phone: "+91 84622 21108",
          hours: "సోమ–శని · 08:00–17:00",
        },
        {
          name: "CWC గోడౌన్ (నిజామాబాద్)",
          role: "7% వడ్డీతో పంట నిల్వ రుణం",
          phone: "+91 84622 20455",
          hours: "సోమ–శని · 09:00–18:00",
        },
        {
          name: "జాతీయ పసుపు బోర్డు (నిజామాబాద్)",
          role: "ఎగుమతి నాణ్యత మరియు తేమ నిబంధనలు",
          phone: "1800-425-3970",
          hours: "సోమ–శుక్ర · 09:30–17:30",
        },
        {
          name: "కిసాన్ కాల్ సెంటర్",
          role: "తెలుగులో ఉచిత వ్యవసాయ సలహా",
          phone: "1800-180-1551",
          hours: "ప్రతిరోజూ · 06:00–22:00",
        },
      ],
    },
    mobileTabs: {
      advisory: "సూచన",
      moisture: "తేమ",
      compare: "పోలిక",
      centers: "కేంద్రాలు",
    },
    footerNote:
      "మండిమిత్ర (TFIC 1.0 TL8326) · సోహం ఘుగరే, 9వ తరగతి, PMSHRI ZPHS పల్లికొండ, నిజామాబాద్.",
  },
  hi: {
    brandTag: "TFIC 1.0 फाइनलिस्ट · निज़ामाबाद TL8326",
    nav: {
      advisory: "मंडी भीड़",
      moisture: "नमी जांच",
      compare: "शुद्ध कमाई",
      agmarknet: "एगमार्कनेट 2.0",
      fpo: "FPO सहायता",
      openMobile: "मोबाइल ऐप",
    },
    hero: {
      eyebrow: "निज़ामाबाद APMC (राज्य 32 · जिला 574) · PMSHRI ZPHS पल्लिकोंडा",
      headline: "ट्रैक्टर लोड करने से पहले अपनी असली कमाई जानें।",
      subtitle:
        "नॉन-रिफंडेबल ट्रैक्टर भाड़ा देने से पहले निज़ामाबाद मंडी की आवक देखें, 12% वैधानिक नमी नियम की व्यापारी कटौती से तुलना करें, और जानें कि कहां बेचने पर ज्यादा पैसा घर आएगा।",
      ctaPrimary: "निर्णय इंजन खोलें",
      ctaSecondary: "मोबाइल व्यू खोलें",
    },
    kpis: [
      { value: "10%–12%", label: "हल्दी की वैधानिक नमी सीमा" },
      { value: "₹1,500–₹4,000", label: "प्रति ट्रॉली अनुचित कटौती से बचाव" },
      { value: "206 / 10", label: "तेलंगाना / निज़ामाबाद मंडियां" },
      { value: "0", label: "टाइपिंग की जरूरत नहीं" },
    ],
    bentoSectionTitle: "सुबह 6 बजे किसान के असली सवालों का सीधा जवाब।",
    bento: [
      {
        title: "आवक भीड़ अलर्ट",
        body: "₹2,400–₹3,500 भाड़ा लगाने से पहले जानें कि यार्ड में 4,600 बोरी हैं या 12,800 बोरी।",
      },
      {
        title: "सही नमी ऑडिट",
        body: "वैधानिक 12% (हल्दी) और 14% (धान) नमी छूट को व्यापारी की 3–5 किलो हाथ-कटौती के सामने दिखाता है।",
      },
      {
        title: "शुद्ध मुनाफा तुलना",
        body: "भाड़ा, हमाली, मंडी शुल्क और नमी कटौती घटाकर निज़ामाबाद, आरमूर और पल्लिकोंडा FPO का शुद्ध लाभ बताता है।",
      },
    ],
    scenarios: {
      title: "1. आज की मंडी आवक स्थिति",
      arrivalLabel: "अनुमानित दैनिक आवक",
      items: {
        normal: {
          label: "सामान्य दिन (4,600)",
          badge: "लोड करना सुरक्षित",
          note: "खरीदार सक्रिय हैं और तौल जल्दी होती है।",
        },
        moderate: {
          label: "मध्यम भीड़ (7,450)",
          badge: "भाव जांचें",
          note: "दोपहर बाद बोली धीमी होती है; <=12% सूखा माल ही ले जाएं।",
        },
        glut: {
          label: "सोमवार भारी आवक (12,800)",
          badge: "यात्रा रोकें / CWC",
          note: "ज्यादा आवक से बोली गिरती है और नमी कटौती बढ़ती है।",
        },
      },
      advice: {
        safe: "यदि नमी 12% या कम है तो आज ट्रैक्टर लोड करना सुरक्षित है।",
        moderate: "42 किमी जाने से पहले आरमूर APMC और पल्लिकोंडा FPO का शुद्ध लाभ जांचें।",
        alert: "आवक 7,500 बोरी से नीचे आने तक रुकें या 7% ब्याज पर CWC गोदाम में रखें।",
      },
    },
    crops: {
      title: "2. फसल और पॉलिश चुनें",
      labels: {
        "turmeric-finger": "हल्दी उंगली",
        "turmeric-bulb": "हल्दी कली",
        "paddy-grade-a": "धान ग्रेड-A",
      },
      commercialTag: "बाजार संदर्भ",
      mspTag: "सरकारी MSP",
      spotRefLabel: "नवंबर 2026 स्पॉट भाव",
      stdMoistureLabel: "मानक नमी",
    },
    polish: {
      title: "पॉलिश स्तर",
      options: {
        double: {
          label: "डबल पॉलिश्ड (100%)",
          detail: "पूरा घोषित मंडी भाव मिलता है।",
        },
        unpolished: {
          label: "अनपॉलिश्ड / FAQ (-4%)",
          detail: "नीलामी में लगभग 4% कम भाव लगता है।",
        },
      },
    },
    moisture: {
      title: "3. वैधानिक बनाम व्यापारी नमी जांच",
      readingLabel: "फसल की नमी",
      stdLabel: "मानक सीमा",
      lotsLabel: "मात्रा (50 किग्रा बोरी)",
      bagsUnit: "बोरी",
      fairCutLabel: "वैधानिक सही कटौती",
      traderCutLabel: "व्यापारी अनुमानित कटौती (3–5 किग्रा)",
      protectedLabel: "बचाया गया मूल्य",
      perLotLabel: "पूरी खेप पर",
      perTrolleyLabel: "10 बोरी ट्रॉली के हिसाब से",
      withinLimitMsg: "नमी मानक सीमा के अंदर है। कोई अतिरिक्त वजन कटौती नहीं बनती।",
      excessMsg: "नमी सीमा से अधिक है। भाड़ा देने से पहले 1–2 दिन धूप में सुखाएं।",
      snapTitle: "बिना मशीन तोड़ जांच (NTB मानक)",
      snapStages: [
        {
          range: "9% – 10%",
          title: "कड़क आवाज से टूटती है",
          action: "निर्यात गुणवत्ता के लिए तैयार। कोई कटौती नहीं।",
        },
        {
          range: "11% – 12%",
          title: "साफ टूटती है",
          action: "सही सूखापन। अतिरिक्त कटौती अनुचित है।",
        },
        {
          range: "13% – 20%",
          title: "मुड़कर देर से टूटती है",
          action: "अंदर नमी बाकी है। मंडी जाने से पहले 1–2 दिन और सुखाएं।",
        },
      ],
    },
    compare: {
      title: "4. शुद्ध कमाई तुलना",
      vehicleLabel: "वाहन चुनें",
      vehicles: {
        auto: "ऑटो-ट्रॉली (15 बोरी)",
        tractor: "ट्रैक्टर (30 बोरी)",
        mini: "मिनी ट्रक (45 बोरी)",
      },
      destinations: {
        nizamabad: { name: "निज़ामाबाद मुख्य APMC", tag: "बड़ा नीलामी केंद्र" },
        armoor: { name: "आरमूर सब-यार्ड APMC", tag: "हल्दी व्यापार केंद्र" },
        pallikonda: { name: "पल्लिकोंडा ग्राम FPO", tag: "2 किमी में पारदर्शी तौल" },
      },
      bestBadge: "सबसे ज्यादा बचत",
      netCashLabel: "घर आने वाला शुद्ध पैसा",
      grossLabel: "कुल बिक्री मूल्य",
      moistureCutLabel: "नमी कटौती",
      freightLabel: "परिवहन भाड़ा",
      hamaliLabel: "हमाली (₹25/बोरी)",
      feeLabel: "मंडी व FPO शुल्क",
      queueLabel: "भीड़ देरी जोखिम",
      printBtn: "मंडी स्लिप प्रिंट करें",
      slipTitle: "मंडीमित्र पूर्व-यात्रा पर्ची",
      slipSubtitle: "ट्रैक्टर लोड करने से पहले शुद्ध कमाई का विवरण",
      kmUnit: "किमी",
    },
    advisor: {
      title: "मंडी सलाहकार",
      subtitle: "आपकी फसल, बोरी संख्या और मंडी आवक के अनुसार ताजा सलाह।",
      listenBtn: "सुनें",
      stopBtn: "रोकें",
      quickChips: {
        glut: "भारी आवक देखें",
        moisture15: "15% नमी जांचें",
        reset: "सामान्य करें",
      },
      trendTitle: "7-दिन मंडी आवक रुझान",
      recommendedChannel: "आज का सबसे लाभदायक विकल्प",
    },
    agmarknet: {
      title: "5. एगमार्कनेट 2.0 व किसान सहायता डेस्क",
      subtitle: "भारत सरकार द्वारा सत्यापित मंडी सूची और सहायता नंबर।",
      liveBadge: "लाइव एगमार्कनेट 2.0",
      snapshotBadge: "सत्यापित स्थानीय डेटा",
      districtLabel: "तेलंगाना जिला (राज्य 32)",
      apmcTitle: "चुने गए जिले की मंडियां",
      spotTitle: "निज़ामाबाद फसल दरें",
      helplineTitle: "FPO, CWC और राष्ट्रीय हल्दी बोर्ड संपर्क",
      desks: [
        {
          name: "आरमूर हल्दी किसान FPO",
          role: "ग्रेडिंग व डिजिटल नमी जांच सहायता",
          phone: "+91 84622 21108",
          hours: "सोम–शनि · 08:00–17:00",
        },
        {
          name: "CWC गोदाम (निज़ामाबाद)",
          role: "7% ब्याज पर उपज भंडारण ऋण",
          phone: "+91 84622 20455",
          hours: "सोम–शनि · 09:00–18:00",
        },
        {
          name: "राष्ट्रीय हल्दी बोर्ड (निज़ामाबाद)",
          role: "निर्यात मानक व नमी दिशानिर्देश",
          phone: "1800-425-3970",
          hours: "सोम–शुक्र · 09:30–17:30",
        },
        {
          name: "किसान कॉल सेंटर",
          role: "मुफ्त कृषि व MSP सलाह",
          phone: "1800-180-1551",
          hours: "रोजाना · 06:00–22:00",
        },
      ],
    },
    mobileTabs: {
      advisory: "सलाह",
      moisture: "नमी",
      compare: "तुलना",
      centers: "केंद्र",
    },
    footerNote:
      "मंडीमित्र (TFIC 1.0 TL8326) · सोहम घुगरे, कक्षा 9, PMSHRI ZPHS पल्लिकोंडा, निज़ामाबाद।",
  },
};

export function buildSpeechSummary(params: {
  lang: Lang;
  traffic: TrafficLevel;
  bagsArrival: number;
  cropName: string;
  moisture: number;
  lotBags: number;
  protectedRupees: number;
  winnerName: string;
  winnerNet: number;
}): string {
  const { lang, traffic, bagsArrival, cropName, moisture, lotBags, protectedRupees, winnerName, winnerNet } = params;
  const pack = COPY[lang];
  const alertNote = pack.scenarios.advice[traffic];

  if (lang === "te") {
    return `${cropName} ${lotBags} బస్తాలు, ${decimal(moisture)}% తేమతో ${winnerName} లో అమ్మితే మీ చేతికి ${inr(winnerNet)} నికర నగదు వస్తుంది. న్యాయమైన తేమ లెక్కతో మీరు ${inr(protectedRupees)} వరకు ఆదా చేసుకోవచ్చు. నేటి మార్కెట్ బస్తాలు ${bagsArrival}. ${alertNote}`;
  }
  if (lang === "hi") {
    return `${cropName} की ${lotBags} बोरी और ${decimal(moisture)}% नमी पर ${winnerName} से अनुमानित शुद्ध कमाई ${inr(winnerNet)} है। सही नमी ऑडिट से ${inr(protectedRupees)} तक की बचत संभव है। आज की आवक ${bagsArrival} बोरी है। ${alertNote}`;
  }
  return `For ${lotBags} bags of ${cropName} at ${decimal(moisture)}% moisture, ${winnerName} yields ${inr(winnerNet)} estimated net cash. Fairness audit flags ${inr(protectedRupees)} in protected value. Yard arrivals are ${bagsArrival} bags. ${alertNote}`;
}
