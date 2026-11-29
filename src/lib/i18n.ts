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
  nav: {
    advisory: string;
    moisture: string;
    compare: string;
    centers: string;
    agmarknet: string;
    fpo: string;
    language: string;
    openMobile: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  kpis: readonly { value: string; label: string }[];
  bentoSectionTitle: string;
  bento: readonly { title: string; body: string }[];
  advisor: {
    title: string;
    subtitle: string;
    recommendedChannel: string;
    trendTitle: string;
    listenBtn: string;
    stopBtn: string;
    quickChips: { glut: string; moisture15: string; reset: string };
  };
  scenarios: {
    title: string;
    arrivalLabel: string;
    items: Record<
      ScenarioId,
      { label: string; note: string; badge: string; speech: string }
    >;
    advice: Record<TrafficLevel, string>;
  };
  crops: {
    title: string;
    labels: Record<CropId, string>;
    mspTag: string;
    commercialTag: string;
    stdMoistureLabel: string;
    spotRefLabel: string;
  };
  polish: {
    title: string;
    options: Record<PolishId, { label: string; detail: string }>;
  };
  compare: {
    title: string;
    printBtn: string;
    vehicleLabel: string;
    vehicles: Record<VehicleId, string>;
    destinations: Record<DestinationId, { name: string; tag: string }>;
    kmUnit: string;
    bestBadge: string;
    netCashLabel: string;
    grossLabel: string;
    moistureCutLabel: string;
    freightLabel: string;
    hamaliLabel: string;
    feeLabel: string;
    queueLabel: string;
  };
  moisture: {
    title: string;
    statutoryFairCut: string;
    subjectiveTraderCut: string;
    rupeesProtected: string;
    bagStepper: string;
    printMandiSlip: string;
    slipTitle: string;
    crop: string;
    lotBags: string;
    moistureReading: string;
    winningChannel: string;
    perBag: string;
    stdLabel: string;
    readingLabel: string;
    withinLimitMsg: string;
    excessMsg: string;
    lotsLabel: string;
    bagsUnit: string;
    fairCutLabel: string;
    traderCutLabel: string;
    protectedLabel: string;
    perTrolleyLabel: string;
    perLotLabel: string;
  };
  mobileTabs: {
    advisory: string;
    moisture: string;
    compare: string;
    centers: string;
  };
  footerNote: string;
  precision: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: readonly { title: string; description: string }[];
  };
  snapTest: {
    eyebrow: string;
    title: string;
    subtitle: string;
    currentReading: string;
    currentStage: string;
    stageLabel: string;
    stages: readonly { range: string; title: string; description: string }[];
  };
  vehicles: Record<VehicleId, { label: string }>;
  destinations: Record<DestinationId, { label: string }>;
  directory: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fpo: { title: string; description: string };
    cwc: { title: string; description: string };
    ntb: { title: string; description: string };
    kisan: { title: string; description: string };
    callNow: string;
    verificationNote: string;
  };
  agmarknet: {
    title: string;
    subtitle: string;
    districtLabel: string;
    marketListTitle: string;
    nizamabadMarketsTitle: string;
    referenceTitle: string;
    referenceSubtitle: string;
    referenceNote: string;
    directoryTitle: string;
    directorySubtitle: string;
    callNow: string;
  };
};

export const COPY: Record<Lang, CopyBundle> = {
  en: {
    nav: {
      advisory: "Advisory",
      moisture: "Moisture",
      compare: "Compare",
      centers: "Centers",
      agmarknet: "Agmarknet",
      fpo: "FPO desk",
      language: "Change language",
      openMobile: "Open mobile workspace",
    },
    hero: {
      eyebrow: "TFIC 1.0 · Nizamabad TL8326",
      headline: "Know Your Clean Cash Before Loading the Tractor.",
      subtitle:
        "Check mandi arrivals, moisture deductions and the money you will actually take home, all before the lot leaves your village.",
      ctaPrimary: "Start the pre-departure check",
      ctaSecondary: "Open the mobile workspace",
    },
    kpis: [
      { value: "10%–12%", label: "Statutory Moisture Limit" },
      {
        value: "₹1,500–₹4,000",
        label: "Average Cut Prevented per Trolley",
      },
      { value: "206 / 10", label: "Telangana APMCs / Nizamabad" },
      { value: "0", label: "Keyboard Typing Required" },
    ],
    bentoSectionTitle: "Precision intelligence for the road to mandi",
    bento: [
      {
        title: "Arrival Glut Radar",
        body: "See seven days of arrivals and spot the day when heavy buying can push prices down.",
      },
      {
        title: "Fair Moisture Audit",
        body: "Compare the statutory dry-weight deduction with the trader's usual cut, bag by bag.",
      },
      {
        title: "Net Profit Comparator",
        body: "Match gross rate against freight, fees, moisture cuts and queues to find the real return.",
      },
    ],
    advisor: {
      title: "Farmer advisor",
      subtitle: "A short recommendation for today's market and your current lot.",
      recommendedChannel: "Recommended channel",
      trendTitle: "7-day arrival trend",
      listenBtn: "Listen",
      stopBtn: "Stop",
      quickChips: {
        glut: "Test heavy glut",
        moisture15: "Set moisture to 15%",
        reset: "Reset to normal",
      },
    },
    scenarios: {
      title: "Today's market scenario",
      arrivalLabel: "Expected arrivals",
      items: {
        normal: {
          label: "Normal day",
          note: "Buyers are active and queues stay short.",
          badge: "Green · Normal",
          speech: "arrivals are normal",
        },
        moderate: {
          label: "Moderate rush",
          note: "Selective buying and a slower auction.",
          badge: "Amber · Moderate",
          speech: "a moderate rush is building",
        },
        glut: {
          label: "Heavy glut",
          note: "Heavy arrivals push the spot price down.",
          badge: "Red · Heavy",
          speech: "a heavy arrival glut is likely",
        },
      },
      advice: {
        safe: "Buyers are active and queues are short. A normal departure window is open.",
        moderate:
          "Buying is selective and the auction is slower. Compare travel and queue costs before leaving.",
        alert:
          "Heavy arrivals can depress the spot rate. Consider a later window, FPO purchase or pledge storage.",
      },
    },
    crops: {
      title: "Choose the crop",
      labels: {
        "turmeric-finger": "Turmeric Finger",
        "turmeric-bulb": "Turmeric Bulb",
        "paddy-grade-a": "Paddy Grade-A",
      },
      mspTag: "MSP",
      commercialTag: "Commercial",
      stdMoistureLabel: "Standard moisture",
      spotRefLabel: "Nov 2026 spot range",
    },
    polish: {
      title: "Lot preparation",
      options: {
        double: {
          label: "Double-polished",
          detail: "Full polish, so the lot receives the full quoted rate.",
        },
        unpolished: {
          label: "Unpolished / FAQ",
          detail: "An unpolished lot is usually priced about four percent below the quote.",
        },
      },
    },
    compare: {
      title: "Net profit comparator",
      printBtn: "Print mandi slip",
      vehicleLabel: "Transport vehicle",
      vehicles: {
        auto: "Auto-Trolley",
        tractor: "Tractor",
        mini: "Mini Truck",
      },
      destinations: {
        nizamabad: { name: "Nizamabad Main APMC", tag: "Main mandi" },
        armoor: { name: "Armoor APMC", tag: "Nearby sub-yard" },
        pallikonda: { name: "Pallikonda FPO", tag: "Direct purchase" },
      },
      kmUnit: "km away",
      bestBadge: "Best net",
      netCashLabel: "Estimated net cash",
      grossLabel: "Gross value",
      moistureCutLabel: "Moisture cut",
      freightLabel: "Freight",
      hamaliLabel: "Labour",
      feeLabel: "Market fee",
      queueLabel: "Queue cost",
    },
    moisture: {
      title: "Fair moisture audit",
      statutoryFairCut: "Statutory Fair Cut",
      subjectiveTraderCut: "Subjective Trader Cut",
      rupeesProtected: "Rupees Protected",
      bagStepper: "Bag stepper",
      printMandiSlip: "Print Mandi Slip",
      slipTitle: "Mandi Pre-Departure Slip",
      crop: "Crop",
      lotBags: "Lot bags",
      moistureReading: "Moisture reading",
      winningChannel: "Winning channel",
      perBag: "per bag",
      stdLabel: "Standard moisture",
      readingLabel: "Moisture reading",
      withinLimitMsg: "This reading is within the statutory moisture limit.",
      excessMsg: "This reading is above the statutory limit. Ask for a measured weight check.",
      lotsLabel: "Lot size in bags",
      bagsUnit: "bags",
      fairCutLabel: "Statutory Fair Cut",
      traderCutLabel: "Subjective Trader Cut",
      protectedLabel: "Rupees Protected",
      perTrolleyLabel: "per trolley",
      perLotLabel: "for this lot",
    },
    mobileTabs: {
      advisory: "Advisory",
      moisture: "Moisture",
      compare: "Compare",
      centers: "Centers",
    },
    footerNote:
      "MandiMitra is a decision aid. Confirm the final rate, weight and payment terms at the mandi.",
    precision: {
      eyebrow: "Precision Intelligence",
      title: "Three signals. One clear decision.",
      subtitle: "Check the market before choosing where your lot goes.",
      cards: [
        {
          title: "Arrival Glut Radar",
          description:
            "See seven days of arrivals and spot the day when heavy buying can push prices down.",
        },
        {
          title: "Fair Moisture Audit",
          description:
            "Compare the statutory dry-weight deduction with the trader's usual cut, bag by bag.",
        },
        {
          title: "Net Profit Comparator",
          description:
            "Match gross rate against freight, fees, moisture cuts and queues to find the real return.",
        },
      ],
    },
    snapTest: {
      eyebrow: "Zero-hardware snap test",
      title: "Check moisture with a turmeric finger",
      subtitle:
        "Break one clean finger. The sound gives a rough moisture range, not a legal weighing.",
      currentReading: "Current moisture reading",
      currentStage: "Current stage",
      stageLabel: "Stage {number}",
      stages: [
        {
          range: "≤10%",
          title: "Export / Metallic Snap",
          description:
            "A hard, metallic snap points to dry turmeric at or below ten percent moisture.",
        },
        {
          range: "11%–12%",
          title: "Standard Clean Break",
          description:
            "A clean break with little bend suggests the lot is within the usual twelve percent limit.",
        },
        {
          range: ">13%",
          title: "Needs Sun Drying / Bends",
          description:
            "If the finger bends, dry the lot in the sun and test again before loading.",
        },
      ],
    },
    vehicles: {
      auto: { label: "Auto-Trolley" },
      tractor: { label: "Tractor" },
      mini: { label: "Mini Truck" },
    },
    destinations: {
      nizamabad: { label: "Nizamabad Main APMC 42 km" },
      armoor: { label: "Armoor APMC 16 km" },
      pallikonda: { label: "Pallikonda FPO 2 km" },
    },
    directory: {
      eyebrow: "Buying and support desks",
      title: "Call before the tractor moves",
      subtitle:
        "Confirm the buyer, rate and lot conditions on the phone. Do not rely on a verbal estimate alone.",
      fpo: {
        title: "Armoor Turmeric FPO",
        description:
          "Ask the Kisan Call Centre to connect you to the local Armoor procurement desk.",
      },
      cwc: {
        title: "CWC Nizamabad 7% Pledge Warehouse",
        description:
          "Ask about pledge finance for stored turmeric and the warehouse's current storage terms.",
      },
      ntb: {
        title: "National Turmeric Board Nizamabad Desk",
        description:
          "Check market guidance and quality references before accepting a moisture deduction.",
      },
      kisan: {
        title: "Kisan Call Centre 1800-180-1551",
        description: "Free national farm advice in Telugu and Hindi.",
      },
      callNow: "Call now",
      verificationNote:
        "Rates and desk contacts can change. Confirm the day's terms before loading.",
    },
    agmarknet: {
      title: "District markets and reference rates",
      subtitle:
        "Verified Nizamabad data appears immediately, then live Agmarknet filters replace it when available.",
      districtLabel: "Telangana district",
      marketListTitle: "APMC list",
      nizamabadMarketsTitle: "10 verified Nizamabad APMCs",
      referenceTitle: "Nizamabad spot and MSP references",
      referenceSubtitle: "Rupees per quintal · November 2026 reference set",
      referenceNote: "Reference, not a live gate bid",
      directoryTitle: "Verified buying and support desks",
      directorySubtitle:
        "Call before loading. Confirm the buyer, rate and lot conditions on the phone.",
      callNow: "Call now",
    },
  },
  te: {
    nav: {
      advisory: "సలహా",
      moisture: "తేమ",
      compare: "పోలిక",
      centers: "కేంద్రాలు",
      agmarknet: "అగ్‌మార్కెట్",
      fpo: "FPO డెస్క్",
      language: "భాష మార్చండి",
      openMobile: "మొబైల్ వర్క్‌స్పేస్ తెరవండి",
    },
    hero: {
      eyebrow: "TFIC 1.0 · నిజామాబాద్ TL8326",
      headline: "ట్రాక్టర్‌లో లోడ్ చేయడానికి ముందే మీ స్వచ్ఛ డబ్బు ఎంతో తెలుసుకోండి.",
      subtitle:
        "పొద్దు, వరి రైతుల కోసం మండీకి వెళ్లే ముందే వచ్చేల ప్రమాదం, తేమ తగ్గింపు, నిజమైన లాభాన్ని ఒకే స్క్రీన్‌లో చూడండి.",
      ctaPrimary: "రంగానికి ముందు పరిశీలన ప్రారంభించండి",
      ctaSecondary: "మొబైల్ వర్క్‌స్పేస్ తెరవండి",
    },
    kpis: [
      { value: "10%–12%", label: "కానూన్ తేమ పరిమితి" },
      {
        value: "₹1,500–₹4,000",
        label: "ఒక్క ట్రాలీకి సగటున తగ్గింపు నిరోధం",
      },
      { value: "206 / 10", label: "తెలంగాణ APMCలు / నిజామాబాద్" },
      { value: "0", label: "కీబోర్డ్‌లో టైప్ చేయాల్సిన అవసరం" },
    ],
    bentoSectionTitle: "మండీకి వెళ్లే దారిలో కచ్చితమైన సమాచారం",
    bento: [
      {
        title: "వచ్చేల గ్లట్ రేడార్",
        body: "ఏడు రోజుల వచ్చేలను చూడండి. భారీ కొనుగోలు ధరను దించే రోజును గుర్తించండి.",
      },
      {
        title: "న్యాయమైన తేమ ఆడిట్",
        body: "కానూన్ డ్రై వెయిట్ తగ్గింపుతో ట్రేడర్ సాధారణ తగ్గింపును బ్యాగ్‌వారీగా పోల్చండి.",
      },
      {
        title: "నిజ లాభ పోలిక",
        body: "బొక్క రేట్‌ను ఫ్రెైట్, ఫీలు, తేమ తగ్గింపు, క్యూ ఖర్చులతో పోల్చి నిజమైన రాబ్బును తెలుసుకోండి.",
      },
    ],
    advisor: {
      title: "రైతు సలహాదారు",
      subtitle: "ఈరోజు మార్కెట్, మీ ప్రస్తుత లాట్‌కు చిన్న సూచన.",
      recommendedChannel: "సిఫార్సు చేసిన చానల్",
      trendTitle: "7 రోజుల వచ్చేల ప్రవాహం",
      listenBtn: "వినండి",
      stopBtn: "ఆపండి",
      quickChips: {
        glut: "అధిక వచ్చేల పరీక్ష",
        moisture15: "తేమ 15%కు సెట్ చేయండి",
        reset: "సాధారణ పరిస్థితికి మార్చండి",
      },
    },
    scenarios: {
      title: "ఈరోజు మార్కెట్ పరిస్థితి",
      arrivalLabel: "ఎంత వచ్చేలు అవుతాయి",
      items: {
        normal: {
          label: "సాధారణ రోజు",
          note: "కొనుగోలేవారు చురుగా ఉండి, క్యూ నిర్మాణం తక్కువగా ఉంటుంది.",
          badge: "ఆకుపచ్చ · సాధారణం",
          speech: "వచ్చేల సాధారణంగా ఉన్నాయి",
        },
        moderate: {
          label: "మధ్యస్థ సంచృత్తి",
          note: "కొనుగోలు ఎంపికగా ఉంటుంది; లెంటా కొంత నెమ్మదిగా ఉంటుంది.",
          badge: "కాషాయి · మధ్యస్థం",
          speech: "మధ్యస్థ సంచృత్తి పెరుగుతోంది",
        },
        glut: {
          label: "అధిక వచ్చేల",
          note: "భారీ వచ్చేల కారణంగా స్పాట్ ధర పడుతుంది.",
          badge: "ఎరుపు · అధికం",
          speech: "అధిక వచ్చేల జోరంగా ఉండవచ్చు",
        },
      },
      advice: {
        safe: "కొనుగోలేవారు చురుగా ఉండి, క్యూలు తక్కువ. సాధారణ రంగానికి వెళ్లవచ్చు.",
        moderate:
          "కొనుగోలు ఎంపికగా ఉంది, లెంటా నెమ్మదిగా ఉంది. వెళ్లే ముందు ప్రయాణ, క్యూ ఖర్చులు పోల్చండి.",
        alert:
          "భారీ వచ్చేలు స్పాట్ ధరను దించవచ్చు. వెండని సమయం, FPO కొనుగోలు లేదా pledge storage పరిశీలించండి.",
      },
    },
    crops: {
      title: "పంటను ఎంచుకోండి",
      labels: {
        "turmeric-finger": "పొద్దు కొమ్ము",
        "turmeric-bulb": "గోళ పొద్దు",
        "paddy-grade-a": "వరి సన్నాలు",
      },
      mspTag: "MSP",
      commercialTag: "వాణిజ్య ధర",
      stdMoistureLabel: "కానూన్ తేమ",
      spotRefLabel: "నవం‌బర్ 2026 స్పాట్ పరిమితి",
    },
    polish: {
      title: "లాట్ సిద్ధపాటు",
      options: {
        double: {
          label: "రెట్టింపు పూర్తి పొద్దు",
          detail: "పూర్తి రెట్టింపు, కాబట్టి లాట్‌కు పేర్కొన్న పూర్తి ధర దొరుకుతుంది.",
        },
        unpolished: {
          label: "రెట్టింపు లేని / FAQ",
          detail: "రెట్టింపు లేని లాట్ ధర సాధారణంగా పేర్కొన్న ధర కంటే నాలుగు శాతం తక్కువ.",
        },
      },
    },
    compare: {
      title: "నిజ లాభ పోలిక",
      printBtn: "మండీ స్లిప్ ముద్రించండి",
      vehicleLabel: "రవాణా వాహనం",
      vehicles: {
        auto: "ఆటో ట్రాలీ",
        tractor: "ట్రాక్టర్",
        mini: "మిని ట్రక్",
      },
      destinations: {
        nizamabad: { name: "నిజామాబాద్ ప్రధాన APMC", tag: "ప్రధాన మండీ" },
        armoor: { name: "ఆర్మూర్ APMC", tag: "దగ్గరి సబ్‌యార్డ్" },
        pallikonda: { name: "పల్లికొండ FPO", tag: "ప్రత్యక్ష కొనుగోలు" },
      },
      kmUnit: "కి.మీ. దూరం",
      bestBadge: "అత్యుత్తమైన లాభం",
      netCashLabel: "అంచనా శుద్ధ డబ్బు",
      grossLabel: "మొత్తం విలువ",
      moistureCutLabel: "తేమ తగ్గింపు",
      freightLabel: "రవాణా ఖర్చు",
      hamaliLabel: "కార్మిక ఖర్చు",
      feeLabel: "మండీ ఫీజు",
      queueLabel: "క్యూ ఖర్చు",
    },
    moisture: {
      title: "న్యాయమైన తేమ ఆడిట్",
      statutoryFairCut: "కానూన్ న్యాయమైన తగ్గింపు",
      subjectiveTraderCut: "ట్రేడర్ ఇచ్ఛాధారక తగ్గింపు",
      rupeesProtected: "రక్షించబడిన రూపాయలు",
      bagStepper: "బ్యాగ్ స్టెప్పర్",
      printMandiSlip: "మండీ స్లిప్ ముద్రించండి",
      slipTitle: "మండీ ప్రీ-డిపార్చర్ స్లిప్",
      crop: "పంట",
      lotBags: "లాట్ బ్యాగ్‌లు",
      moistureReading: "తేమ కొలత",
      winningChannel: "అత్యుత్తమైన చానల్",
      perBag: "ఒక బ్యాగ్‌కు",
      stdLabel: "కానూన్ తేమ",
      readingLabel: "తేమ కొలత",
      withinLimitMsg: "ఈ కొలత కానూన్ తేమ పరిమితిలో ఉంది.",
      excessMsg: "ఈ కొలత కానూన్ పరిమితి కంటే ఎక్కువ. కొలతతో బరువు పరీక్షించమని అడగండి.",
      lotsLabel: "లాట్ బ్యాగ్‌లు",
      bagsUnit: "బ్యాగ్‌లు",
      fairCutLabel: "కానూన్ న్యాయమైన తగ్గింపు",
      traderCutLabel: "ట్రేడర్ ఇచ్ఛాధారక తగ్గింపు",
      protectedLabel: "రక్షించబడిన రూపాయలు",
      perTrolleyLabel: "ఒక ట్రాలీకి",
      perLotLabel: "ఈ లాట్‌కు",
    },
    mobileTabs: {
      advisory: "సలహా",
      moisture: "తేమ",
      compare: "పోలిక",
      centers: "కేంద్రాలు",
    },
    footerNote:
      "మండీమిత్ర నిర్ణయ సహాయకుడు. చివరి ధర, బరువు, చెల్లింపు షరతులను మండీలో నిర్ధారించండి.",
    precision: {
      eyebrow: "కచ్చితమైన మార్కెట్ సమాచారం",
      title: "మూడు సంకేతాలు. ఒక స్పష్టమైన నిర్ణయం.",
      subtitle: "మీ లాట్ ఎక్కడికి వెళ్లిందో నిర్ణయించే ముందే మండీ పరిస్థితిని చూడండి.",
      cards: [
        {
          title: "వచ్చేల గ్లట్ రేడార్",
          description: "ఏడు రోజుల వచ్చేలను చూడండి. భారీ కొనుగోలు ధరను దించే రోజును గుర్తించండి.",
        },
        {
          title: "న్యాయమైన తేమ ఆడిట్",
          description: "కానూన్ డ్రై వెయిట్ తగ్గింపుతో ట్రేడర్ సాధారణ తగ్గింపును బ్యాగ్‌వారీగా పోల్చండి.",
        },
        {
          title: "నిజ లాభ పోలిక",
          description: "బొక్క రేట్‌ను ఫ్రెైట్, ఫీలు, తేమ తగ్గింపు, క్యూ ఖర్చులతో పోల్చి నిజమైన రాబ్బును తెలుసుకోండి.",
        },
      ],
    },
    snapTest: {
      eyebrow: "హార్డ్‌వేర్ లేకుండా స్నాప్ టెస్ట్",
      title: "పొద్దు కొమ్ము ద్వారా తేమ తెలుసుకోండి",
      subtitle:
        "శుభ్రమైన ఒక కొమ్మును బదిల్లండి. శబ్దం తేమకు దాదాపు పరిమితి ఇస్తుంది, కానీ అధికారికి కొలత కాదు.",
      currentReading: "ప్రస్తుత తేమ కొలత",
      currentStage: "ప్రస్తుత స్థాయి",
      stageLabel: "స్థాయి {number}",
      stages: [
        {
          range: "≤10%",
          title: "ఎగుమతి / మెటాలిక్ స్నాప్",
          description: "కఠినమైన మెటాలిక్ శబ్దం పది శాతం లేదా తక్కువ తేమ ఉన్న పొద్దును సూచిస్తుంది.",
        },
        {
          range: "11%–12%",
          title: "సాధారణ స్పష్టమైన మిగుత",
          description: "స్పష్టంగా మిగితే, తేమ సాధారణ పన్నెండు శాతం పరిమితిలో ఉందని సూచిస్తుంది.",
        },
        {
          range: ">13%",
          title: "సూర్యకు ఎండబెట్టాలి / వంగుతుంది",
          description: "కొమ్ము వంగితే, లోడ్ చేయడానికి ముందు లాట్‌ను సూర్యకు ఎండబెట్టి మళ్లీ పరీక్షించండి.",
        },
      ],
    },
    vehicles: {
      auto: { label: "ఆటో ట్రాలీ" },
      tractor: { label: "ట్రాక్టర్" },
      mini: { label: "మిని ట్రక్" },
    },
    destinations: {
      nizamabad: { label: "నిజామాబాద్ ప్రధాన APMC 42 కి.మీ." },
      armoor: { label: "ఆర్మూర్ APMC 16 కి.మీ." },
      pallikonda: { label: "పల్లికొండ FPO 2 కి.మీ." },
    },
    directory: {
      eyebrow: "కొనుగోలు, సహాయ కేంద్రాలు",
      title: "ట్రాక్టర్ కలిసే ముందే కాల్ చేయండి",
      subtitle:
        "ఫోన్‌లో కొనుగోలేవారు, ధర, లాట్ షరతులను నిర్ధారించండి. మాత్రమే మౌఖిక అంచనాపై ఆధారపడకండి.",
      fpo: {
        title: "ఆర్మూర్ పొద్దు FPO",
        description: "కిసాన్ కాల్ సెంటర్‌ను సంప్రదించి ఆర్మూర్ ప్రొక్యూర్‌మెంట్ డెస్క్‌ను కలిపించమని అడగండి.",
      },
      cwc: {
        title: "CWC నిజామాబాద్ 7% ప్లెడ్జ్ వేర్‌హౌస్",
        description: "నిల్వ వేసిన పొద్దుకు pledge finance మరియు ప్రస్తుత స్టోరేజ్ నిబంధనలను అడగండి.",
      },
      ntb: {
        title: "నేషనల్ టర్మరిక్ బోర్డ్ నిజామాబాద్ డెస్క్",
        description: "తేమ తగ్గింపును అంగీకరించే ముందు మార్కెట్ సలహా, నాణ్యత సూచనలు తెలుసుకోండి.",
      },
      kisan: {
        title: "కిసాన్ కాల్ సెంటర్ 1800-180-1551",
        description: "తెలుగు, హిందీలో ఉచిత జాతీయ రైతు సలహా.",
      },
      callNow: "ఇప్పుడే కాల్ చేయండి",
      verificationNote: "ధరలు, డెస్క్ సంప్రదాలు మారవచ్చు. లోడ్ చేయడానికి ముందు ఆ రోజు షరతులు నిర్ధారించండి.",
    },
    agmarknet: {
      title: "జిల్లా మార్కెట్లు, సూచన ధరలు",
      subtitle: "నిజామాబాద్ ధృవీకరించిన డేటా వెంటనే కనిపిస్తుంది. తర్వాత అవుపలుట్లో అగ్‌మార్కెట్ ఫిల్టర్లు అప్‌డేట్ అవుతాయి.",
      districtLabel: "తెలంగాణ జిల్లా",
      marketListTitle: "APMC జాబితా",
      nizamabadMarketsTitle: "నిజామాబాద్ 10 ధృవీకరించిన APMCs",
      referenceTitle: "నిజామాబాద్ స్పాట్, MSP సూచనలు",
      referenceSubtitle: "క్వింటాల్‌కు రూపాయలు · నవం‌బర్ 2026 సూచనలు",
      referenceNote: "సూచన ధర, ప్రత్యక్ష గేట్ బిడ్ కాదు",
      directoryTitle: "ధృవీకరించిన కొనుగోలు, సహాయ డెస్క్‌లు",
      directorySubtitle: "లోడ్ చేయడానికి ముందే కాల్ చేయండి. కొనుగోలేవారు, ధర, లాట్ షరతులను ఫోన్‌లో నిర్ధారించండి.",
      callNow: "ఇప్పుడే కాల్ చేయండి",
    },
  },
  hi: {
    nav: {
      advisory: "सलाह",
      moisture: "नमी",
      compare: "तुलना",
      centers: "केंद्र",
      agmarknet: "अगमार्कनेट",
      fpo: "FPO डेस्क",
      language: "भाषा बदलें",
      openMobile: "मोबाइल वर्कस्पेस खोलें",
    },
    hero: {
      eyebrow: "TFIC 1.0 · निज़ामाबाद TL8326",
      headline: "ट्रैक्टर में लोड करने से पहले अपना साफ़ पैसा जानें।",
      subtitle:
        "हल्दी और धान के किसानों के लिए मंडी में आवक, नमी कटौती और असली आमदनी, लॉट गाँव से निकलने से पहले देखें।",
      ctaPrimary: "जाने से पहले जाँच शुरू करें",
      ctaSecondary: "मोबाइल वर्कस्पेस खोलें",
    },
    kpis: [
      { value: "10%–12%", label: "वैध नमी सीमा" },
      {
        value: "₹1,500–₹4,000",
        label: "प्रति ट्रॉली बचाई गई औसत कटौती",
      },
      { value: "206 / 10", label: "तेलंगाना APMC / निज़ामाबाद" },
      { value: "0", label: "कीबोर्ड पर टाइप करने की ज़रूरत" },
    ],
    bentoSectionTitle: "मंडी की राह की सटीक जानकारी",
    bento: [
      {
        title: "आवक की भीड़ रेडार",
        body: "सात दिन की आवक देखें और भारी खरीद से भाव गिरने का दिन पहचानें।",
      },
      {
        title: "निष्पक्ष नमी जाँच",
        body: "वैध सूखे वज़न की कटौती की तुलना व्यापारी की आम कटौती से बोरी-बोरी करें।",
      },
      {
        title: "असली मुनाफ़ा तुलना",
        body: "मोटी दर से भाड़ा, शुल्क, नमी कटौती और कतार के खर्च मिलाकर असली रिटर्न जानें।",
      },
    ],
    advisor: {
      title: "किसान सलाहकार",
      subtitle: "आज की मंडी और आपके मौजूदा लॉट के लिए छोटी सलाह।",
      recommendedChannel: "सुझाया गया चैनल",
      trendTitle: "7 दिन की आवक",
      listenBtn: "सुनें",
      stopBtn: "रोकें",
      quickChips: {
        glut: "भारी आवक जाँचें",
        moisture15: "नमी 15% पर रखें",
        reset: "सामान्य स्थिति पर लौटें",
      },
    },
    scenarios: {
      title: "आज की मंडी स्थिति",
      arrivalLabel: "अनुमानित आवक",
      items: {
        normal: {
          label: "सामान्य दिन",
          note: "खरीदार सक्रिय हैं और कतारें छोटी रहती हैं।",
          badge: "हरा · सामान्य",
          speech: "आवक सामान्य है",
        },
        moderate: {
          label: "मध्यम भीड़",
          note: "खरीद सीमित रहती है और नीलाम कुछ धीमी चलती है।",
          badge: "पीला · मध्यम",
          speech: "मध्यम भीड़ बन रही है",
        },
        glut: {
          label: "भारी आवक",
          note: "भारी आवक से स्पॉट भाव गिर जाता है।",
          badge: "लाल · भारी",
          speech: "भारी आवक का जोखिम है",
        },
      },
      advice: {
        safe: "खरीदार सक्रिय हैं और कतारें छोटी हैं। सामान्य समय पर निकलना ठीक है।",
        moderate:
          "खरीद सीमित है और नीलाम धीमी चल रही है। निकलने से पहले यात्रा और कतार की लागत मिलाएँ।",
        alert:
          "भारी आवक से स्पॉट भाव गिर सकता है। देर का समय, FPO खरीद या pledge storage देखें।",
      },
    },
    crops: {
      title: "फसल चुनें",
      labels: {
        "turmeric-finger": "हल्दी उंगली",
        "turmeric-bulb": "हल्दी कली",
        "paddy-grade-a": "धान ग्रेड-A",
      },
      mspTag: "MSP",
      commercialTag: "व्यापारिक भाव",
      stdMoistureLabel: "वैध नमी",
      spotRefLabel: "नवंबर 2026 स्पॉट सीमा",
    },
    polish: {
      title: "लॉट की तैयारी",
      options: {
        double: {
          label: "दोहरी पॉलिश",
          detail: "पूरी पॉलिश होने पर लॉट को तय की गई पूरी दर मिलती है।",
        },
        unpolished: {
          label: "बिना पॉलिश / FAQ",
          detail: "बिना पॉलिश वाला लॉट आम तौर पर तय दर से लगभग चार प्रतिशत कम दाम पर बिकता है।",
        },
      },
    },
    compare: {
      title: "असली मुनाफ़ा तुलना",
      printBtn: "मंडी स्लिप प्रिंट करें",
      vehicleLabel: "परिवहन वाहन",
      vehicles: {
        auto: "ऑटो-ट्रॉली",
        tractor: "ट्रैक्टर",
        mini: "मिनी ट्रक",
      },
      destinations: {
        nizamabad: { name: "निज़ामाबाद मुख्य APMC", tag: "मुख्य मंडी" },
        armoor: { name: "आरमूर APMC", tag: "नज़दीकी सब-यार्ड" },
        pallikonda: { name: "पल्लिकोंडा FPO", tag: "सीधी खरीद" },
      },
      kmUnit: "किमी दूर",
      bestBadge: "सबसे अच्छा लाभ",
      netCashLabel: "अनुमानित शुद्ध रकम",
      grossLabel: "कुल मूल्य",
      moistureCutLabel: "नमी कटौती",
      freightLabel: "भाड़ा",
      hamaliLabel: "मज़दूरी",
      feeLabel: "मंडी शुल्क",
      queueLabel: "कतार की लागत",
    },
    moisture: {
      title: "निष्पक्ष नमी जाँच",
      statutoryFairCut: "वैध निष्पक्ष कटौती",
      subjectiveTraderCut: "व्यापारी की अनिर्धारित कटौती",
      rupeesProtected: "बचाए गए रुपये",
      bagStepper: "बोरी स्टेपर",
      printMandiSlip: "मंडी स्लिप प्रिंट करें",
      slipTitle: "मंडी प्री-डिपार्चर स्लिप",
      crop: "फसल",
      lotBags: "लॉट की बोरियाँ",
      moistureReading: "नमी का पाठ्यांक",
      winningChannel: "सबसे अच्छा चैनल",
      perBag: "प्रति बोरी",
      stdLabel: "वैध नमी",
      readingLabel: "नमी का पाठ्यांक",
      withinLimitMsg: "यह पाठ्यांक वैध नमी सीमा में है।",
      excessMsg: "यह पाठ्यांक वैध सीमा से ऊपर है. मापे हुए वज़न की जाँच माँगें।",
      lotsLabel: "लॉट की बोरियाँ",
      bagsUnit: "बोरियाँ",
      fairCutLabel: "वैध निष्पक्ष कटौती",
      traderCutLabel: "व्यापारी की अनिर्धारित कटौती",
      protectedLabel: "बचाए गए रुपये",
      perTrolleyLabel: "प्रति ट्रॉली",
      perLotLabel: "इस लॉट के लिए",
    },
    mobileTabs: {
      advisory: "सलाह",
      moisture: "नमी",
      compare: "तुलना",
      centers: "केंद्र",
    },
    footerNote:
      "मंडीमित्र निर्णय में मदद करता है। अंतिम भाव, वज़न और भुगतान की शर्तें मंडी में पक्की करें।",
    precision: {
      eyebrow: "सटीक मंडी सूचना",
      title: "तीन संकेत। एक साफ़ फैसला।",
      subtitle: "अपना लॉट कहाँ भेजना है, यह तय करने से पहले मंडी की हालत देखें।",
      cards: [
        {
          title: "आवक की भीड़ रेडार",
          description: "सात दिन की आवक देखें और भारी खरीद से भाव गिरने का दिन पहचानें।",
        },
        {
          title: "निष्पक्ष नमी जाँच",
          description: "वैध सूखे वज़न की कटौती की तुलना व्यापारी की आम कटौती से बोरी-बोरी करें।",
        },
        {
          title: "असली मुनाफ़ा तुलना",
          description: "मोटी दर से भाड़ा, शुल्क, नमी कटौती और कतार के खर्च मिलाकर असली रिटर्न जानें।",
        },
      ],
    },
    snapTest: {
      eyebrow: "बिना उपकरण स्नैप टेस्ट",
      title: "हल्दी उंगली से नमी की जाँच",
      subtitle:
        "एक साफ़ उंगली तोड़ें। आवाज़ नमी की अनुमानित सीमा बताती है, कानूनी तौल नहीं।",
      currentReading: "मौजूदा नमी का पाठ्यांक",
      currentStage: "मौजूदा स्थिति",
      stageLabel: "चरण {number}",
      stages: [
        {
          range: "≤10%",
          title: "निर्यात / धातु जैसी आवाज़",
          description: "तेज़ धातु जैसी आवाज़ दस प्रतिशत या उससे कम नमी वाली सूखी हल्दी का संकेत है।",
        },
        {
          range: "11%–12%",
          title: "साफ़ टूटना",
          description: "बिना झुके साफ़ टूटने का अर्थ आम तौर पर लॉट बारह प्रतिशत सीमा में होना है।",
        },
        {
          range: ">13%",
          title: "धूप में सुखाना / मुड़ना",
          description: "उंगली मुड़े तो लॉट को धूप में सुखाकर लोड करने से पहले फिर जाँचें।",
        },
      ],
    },
    vehicles: {
      auto: { label: "ऑटो-ट्रॉली" },
      tractor: { label: "ट्रैक्टर" },
      mini: { label: "मिनी ट्रक" },
    },
    destinations: {
      nizamabad: { label: "निज़ामाबाद मुख्य APMC 42 किमी" },
      armoor: { label: "आरमूर APMC 16 किमी" },
      pallikonda: { label: "पल्लिकोंडा FPO 2 किमी" },
    },
    directory: {
      eyebrow: "खरीद और सहायता केंद्र",
      title: "ट्रैक्टर चलने से पहले कॉल करें",
      subtitle:
        "खरीदार, भाव और लॉट की शर्तें फ़ोन पर पक्की करें। सिर्फ़ मौखिक अनुमान पर भरोसा न करें।",
      fpo: {
        title: "आरमूर हल्दी FPO",
        description: "किसान कॉल सेंटर से आरमूर के स्थानीय खरीद केंद्र से जोड़ने के लिए कहें।",
      },
      cwc: {
        title: "CWC निज़ामाबाद 7% प्लेज गोदाम",
        description: "रखी हल्दी के लिए प्लेज फ़ाइनेंस और गोदाम की मौजूदा भंडारण शर्तों के बारे में पूछें।",
      },
      ntb: {
        title: "नेशनल टरमरिक बोर्ड निज़ामाबाद डेस्क",
        description: "नमी की कटौती मानने से पहले बोर्ड की बाज़ार सलाह और गुणवत्ता संदर्भ जानें।",
      },
      kisan: {
        title: "किसान कॉल सेंटर 1800-180-1551",
        description: "तेलुगू और हिंदी में मुफ़्त राष्ट्रीय किसान सलाह।",
      },
      callNow: "अभी कॉल करें",
      verificationNote:
        "भाव और डेस्क संपर्क बदल सकते हैं। लोड करने से पहले उस दिन की शर्तें पक्की करें।",
    },
    agmarknet: {
      title: "ज़िले के बाज़ार और संदर्भ भाव",
      subtitle:
        "निज़ामाबाद का सत्यापित डेटा तुरंत दिखता है। इसके बाद अगमार्कनेट के लाइव फ़िल्टर उपलब्ध होने पर अपडेट होता है।",
      districtLabel: "तेलंगाना ज़िला",
      marketListTitle: "APMC सूची",
      nizamabadMarketsTitle: "निज़ामाबाद के 10 सत्यापित APMC",
      referenceTitle: "निज़ामाबाद स्पॉट और MSP संदर्भ",
      referenceSubtitle: "प्रति क्विंटल रुपये · नवंबर 2026 संदर्भ",
      referenceNote: "संदर्भ भाव, लाइव गेट बोड नहीं",
      directoryTitle: "सत्यापित खरीद और सहायता डेस्क",
      directorySubtitle:
        "लोड करने से पहले कॉल करें। खरीदार, भाव और लॉट की शर्तें फ़ोन पर पक्की करें।",
      callNow: "अभी कॉल करें",
    },
  },
};

export type SpeechSummaryInput = {
  lang: Lang;
  cropName: string;
  moisture: number;
  lotBags: number;
  winnerName: string;
  winnerNet: number;
  scenarioId?: ScenarioId;
  traffic?: TrafficLevel;
  protectedAmount?: number;
  protectedRupees?: number;
  bagsArrival?: number;
};

function spokenNumber(value: number): string {
  return Math.max(0, Math.round(value)).toLocaleString("en-IN");
}

function scenarioFromTraffic(traffic: TrafficLevel): ScenarioId {
  if (traffic === "alert") return "glut";
  if (traffic === "moderate") return "moderate";
  return "normal";
}

export function buildSpeechSummary({
  lang,
  scenarioId,
  traffic,
  bagsArrival,
  cropName,
  moisture,
  lotBags,
  protectedAmount,
  protectedRupees,
  winnerName,
  winnerNet,
}: SpeechSummaryInput): string {
  const resolvedScenario = scenarioId ?? (traffic ? scenarioFromTraffic(traffic) : "normal");
  const scenario = COPY[lang].scenarios.items[resolvedScenario];
  const moisturePercent = spokenNumber(moisture);
  const bags = spokenNumber(lotBags);
  const protectedRupeesValue = spokenNumber(protectedAmount ?? protectedRupees ?? 0);
  const netRupees = spokenNumber(winnerNet);
  const arrivals = bagsArrival === undefined ? "" : ` ${spokenNumber(bagsArrival)} bags are expected.`;

  if (lang === "te") {
    return `${cropName}. ${scenario.speech}.${arrivals} ప్రస్తుత తేమ ${moisturePercent} శాతం. మీ లాట్‌లో ${bags} బ్యాగ్‌లు ఉన్నాయి. సరైన తేమ పరిశీలన ద్వారా దాదాపు ${protectedRupeesValue} రూపాయలు రక్షించవచ్చు. ${winnerName}లో అత్యధిక అంచనా శుద్ధ లాభం ${netRupees} రూపాయలు. ట్రాక్టర్‌లో లోడ్ చేయడానికి ముందు మండీ స్లిప్ చూడండి.`;
  }

  if (lang === "hi") {
    return `${cropName} के लिए ${scenario.speech}।${arrivals} मौजूदा नमी ${moisturePercent} प्रतिशत है। आपके लॉट में ${bags} बोरियाँ हैं। सही नमी जाँच से लगभग ${protectedRupeesValue} रुपये बच सकते हैं। ${winnerName} में अनुमानित शुद्ध आय ${netRupees} रुपये सबसे अच्छी है। ट्रैक्टर में लोड करने से पहले मंडी स्लिप देखें।`;
  }

  return `${cropName}. Today ${scenario.speech}.${arrivals} The moisture reading is ${moisturePercent} percent. Your lot has ${bags} bags. A fair moisture check can protect about ${protectedRupeesValue} rupees. ${winnerName} has the highest estimated net return at ${netRupees} rupees. Check the mandi slip before loading the tractor.`;
}
