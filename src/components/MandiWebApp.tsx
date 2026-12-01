import { useEffect, useMemo, useState } from "react";
import {
  CROP_STANDARDS,
  STATE_DISTRICTS,
  TELANGANA_APMCS,
  calculateMoistureAudit,
  clearAllCalculations,
  compareMandiEarnings,
  deleteCalculation,
  fetchMandiRates,
  getCalculations,
  saveCalculation,
  type MandiRateRow,
  type SavedCalculation,
} from "../lib/mandiData";

export type AppTab = "rates" | "moisture" | "compare" | "history" | "settings";
export type LangCode = "en" | "te" | "hi";

interface SetupState {
  state: string;
  district: string;
  crop: string;
  offlineStorage: boolean;
  voiceAloud: boolean;
  completed: boolean;
}

const SETUP_KEY = "mm-app-setup-v1";

const APP_I18N: Record<LangCode, any> = {
  en: {
    tabs: {
      rates: "Market Rates",
      moisture: "Moisture Check",
      compare: "Compare Earnings",
      history: "Mandis & History",
      settings: "Settings",
    },
    onboard: {
      kicker: "Quick Setup",
      stepOf: "of 2",
      h1: "Set your language, mandi & crop",
      sub: "Three quick choices so today's rates open ready for you.",
      q1: "1. Choose your language",
      q2: "2. Where do you sell? (State & District)",
      q3: "3. What is your main crop?",
      allCrops: "All crops",
      proceed: "Proceed",
      permH1: "Local-only permissions",
      permSub: "No login or cloud tracking. Everything stays on this device.",
      perm1Title: "Offline Device Storage (IndexedDB)",
      perm1Desc: "Saves your mandi checks and rates on this phone with zero internet.",
      perm2Title: "Voice Read-Aloud (Optional)",
      perm2Desc: "Reads earnings and moisture advice aloud in EN / తెలుగు / हिन्दी.",
      back: "Back",
      openRates: "Open Market Rates",
    },
    rates: {
      title: "Today's Mandi Rates",
      refresh: "Refresh",
      refreshing: "Refreshing…",
      state: "STATE",
      district: "DISTRICT",
      mandi: "MANDI (OPTIONAL)",
      crop: "CROP",
      allMandis: "All mandis",
      allCrops: "All crops",
      unit: "Prices in ₹ / quintal",
      colCrop: "CROP",
      colLow: "LOWEST PRICE",
      colHigh: "HIGHEST PRICE",
      colTyp: "TYPICAL PRICE",
      colChg: "CHANGE",
      sourcePrefix: "Source:",
      verifyNote: "verify at mandi auction before selling",
    },
    moisture: {
      title: "Moisture Check",
      sub: "Compare statutory 12%–17% norms & Snap Test against 3–5 kg/bag cuts",
      crop: "Crop",
      snap: "Quick Snap Test (no meter needed)",
      measured: "Measured / Estimated Moisture",
      bags: "Bags (50 kg each)",
      rate: "Rate (₹ / quintal)",
      statutory: "Statutory Baseline",
      trader: "Typical Unverified Trader Cut (4 kg/bag)",
      cutLabel: "cut",
      protectedVal: "Protected Value",
      save: "Save to History",
      saved: "Saved to device",
      readAloud: "Read Aloud",
    },
    compare: {
      title: "Compare Earnings",
      sub: "Net take-home cash after freight, ₹25/bag hamali & APMC fees",
      crop: "CROP",
      bags: "BAGS (50 KG)",
      dist: "DISTANCE (KM)",
      rate: "BASE RATE (₹/QTL)",
      bestNet: "Best Net",
      gross: "Gross",
      freight: "Tractor Freight",
      hamali: "Hamali & Weighing",
      fees: "Market / Commission Fee",
      netCash: "Net Take-Home",
      saveBest: "Save Best Option",
      print: "Print Slip",
    },
    history: {
      title: "Mandis & History",
      sub: "Offline Telangana APMC directory & your local IndexedDB checks",
      savedTitle: "Saved Calculations",
      empty: "No saved checks yet. Save a Moisture Check or Compare Earnings result.",
      remove: "Remove",
      dirTitle: "Telangana APMC Directory",
      searchPlaceholder: "Search district or mandi (e.g. Nizamabad, Armoor)…",
    },
    settings: {
      title: "Settings & About",
      sub: "Simple preferences and plain-language guide",
      prefsTab: "Preferences",
      aboutTab: "About the 4 Tabs",
      appearance: "Appearance",
      toLight: "Switch to Light Mode",
      toDark: "Switch to Dark Mode",
      language: "Language",
      setupLabel: "Default Language, Location & Crop",
      rerunSetup: "Re-run Quick Setup",
      localHistory: "Local IndexedDB History",
      clearHistory: "Clear Saved History",
      aboutCards: [
        { title: "1. Market Rates", body: "Shows today's lowest, highest, and typical mandi prices from AGMARKNET (data.gov.in) or our checked offline snapshot when you have no signal." },
        { title: "2. Moisture Check", body: "Helps you check if your turmeric or paddy is dry enough (12% for turmeric, 17% for paddy) using the simple Snap Test, so traders cannot take unfair extra kg cuts." },
        { title: "3. Compare Earnings", body: "Subtracts tractor rent, ₹25/bag hamali, and market fees so you see your real cash in hand before loading the tractor." },
        { title: "4. Mandis & History", body: "Lets you search Telangana market yards offline and keeps a private record of your past checks right inside your phone." },
      ],
    },
  },
  te: {
    tabs: {
      rates: "మార్కెట్ ధరలు",
      moisture: "తేమ తనిఖీ",
      compare: "ఆదాయ పోలిక",
      history: "మండీలు & చరిత్ర",
      settings: "సెట్టింగులు",
    },
    onboard: {
      kicker: "త్వరిత సెటప్",
      stepOf: "/ 2",
      h1: "మీ భాష, మండి & పంటను ఎంచుకోండి",
      sub: "నేటి ధరలు మీ కోసం సిద్ధంగా తెరుచుకోవడానికి 3 చిన్న ఎంపికలు.",
      q1: "1. మీ భాషను ఎంచుకోండి",
      q2: "2. మీరు ఎక్కడ అమ్ముతారు? (రాష్ట్రం & జిల్లా)",
      q3: "3. మీ ప్రధాన పంట ఏమిటి?",
      allCrops: "అన్ని పంటలు",
      proceed: "ముందుకు వెళ్ళండి",
      permH1: "స్థానిక నిల్వ అనుమతులు",
      permSub: "లాగిన్ లేదు, క్లౌడ్ ట్రాకింగ్ లేదు. సమాచారం మీ ఫోన్‌లోనే ఉంటుంది.",
      perm1Title: "ఆఫ్‌లైన్ నిల్వ (IndexedDB)",
      perm1Desc: "ఇంటర్నెట్ లేకపోయినా మీ లెక్కలు, ధరలను ఫోన్‌లో భద్రపరుస్తుంది.",
      perm2Title: "వాయిస్ రీడ్-అలౌడ్ (ఐచ్ఛికం)",
      perm2Desc: "ఫలితాలను తెలుగు / హిందీ / ఇంగ్లీషులో చదివి వినిపిస్తుంది.",
      back: "వెనక్కి",
      openRates: "మార్కెట్ ధరలు తెరవండి",
    },
    rates: {
      title: "నేటి మండి ధరలు",
      refresh: "రిఫ్రెష్",
      refreshing: "లోడ్ అవుతోంది…",
      state: "రాష్ట్రం",
      district: "జిల్లా",
      mandi: "మండి (ఐచ్ఛికం)",
      crop: "పంట",
      allMandis: "అన్ని మండీలు",
      allCrops: "అన్ని పంటలు",
      unit: "ధరలు ₹ / క్వింటాల్‌కు",
      colCrop: "పంట",
      colLow: "కనిష్ట ధర",
      colHigh: "గరిష్ట ధర",
      colTyp: "సాధారణ ధర",
      colChg: "మార్పు",
      sourcePrefix: "మూలం:",
      verifyNote: "అమ్మే ముందు మండి వేలంలో సరిచూసుకోండి",
    },
    moisture: {
      title: "తేమ తనిఖీ",
      sub: "3–5 కిలోల అన్యాయపు కోతలపై 12%–17% నిబంధన & స్నాప్ టెస్ట్ పోలిక",
      crop: "పంట",
      snap: "త్వరిత స్నాప్ టెస్ట్ (మీటర్ అవసరం లేదు)",
      measured: "కొలిచిన / అంచనా తేమ",
      bags: "బస్తాలు (ఒక్కోటి 50 కిలోలు)",
      rate: "ధర (₹ / క్వింటాల్)",
      statutory: "ప్రభుత్వ నిబంధన",
      trader: "సాధారణ వ్యాపారి కోత (బస్తాకు 4 కిలోలు)",
      cutLabel: "కోత",
      protectedVal: "మీరు ఆదా చేసిన మొత్తం",
      save: "చరిత్రలో సేవ్ చేయండి",
      saved: "ఫోన్‌లో సేవ్ అయింది",
      readAloud: "చదివి వినిపించు",
    },
    compare: {
      title: "ఆదాయ పోలిక",
      sub: "ట్రాక్టర్ అద్దె, ₹25/బస్తా హమాలీ & ఫీజుల తర్వాత నికర నగదు",
      crop: "పంట",
      bags: "బస్తాలు (50 కిలోలు)",
      dist: "దూరం (కి.మీ.)",
      rate: "ప్రాథమిక ధర (₹/క్వింటాల్)",
      bestNet: "ఉత్తమ ఆదాయం",
      gross: "మొత్తం విలువ",
      freight: "ట్రాక్టర్ అద్దె",
      hamali: "హమాలీ & తూకం",
      fees: "మార్కెట్ / కమిషన్ ఫీజు",
      netCash: "చేతికి వచ్చే నికర నగదు",
      saveBest: "ఉత్తమ ఎంపిక సేవ్ చేయండి",
      print: "స్లిప్ ప్రింట్",
    },
    history: {
      title: "మండీలు & చరిత్ర",
      sub: "ఆఫ్‌లైన్ తెలంగాణ APMC జాబితా & మీ సేవ్ చేసిన లెక్కలు",
      savedTitle: "సేవ్ చేసిన లెక్కలు",
      empty: "ఇంకా ఏ లెక్కలు సేవ్ చేయలేదు. తేమ లేదా ఆదాయ పోలికను సేవ్ చేయండి.",
      remove: "తొలగించు",
      dirTitle: "తెలంగాణ APMC మార్కెట్లు",
      searchPlaceholder: "జిల్లా లేదా మండి పేరు వెతకండి (ఉదా. Nizamabad, Armoor)…",
    },
    settings: {
      title: "సెట్టింగులు & వివరాలు",
      sub: "సాధారణ సెట్టింగులు మరియు 4 ట్యాబ్‌ల వివరణ",
      prefsTab: "సెట్టింగులు",
      aboutTab: "4 ట్యాబ్‌ల గురించి",
      appearance: "థీమ్",
      toLight: "లైట్ మోడ్‌కు మార్చండి",
      toDark: "డార్క్ మోడ్‌కు మార్చండి",
      language: "భాష",
      setupLabel: "డిఫాల్ట్ భాష, ప్రాంతం & పంట",
      rerunSetup: "సెటప్ మళ్ళీ చేయండి",
      localHistory: "స్థానిక చరిత్ర (IndexedDB)",
      clearHistory: "సేవ్ చేసిన చరిత్ర క్లియర్ చేయండి",
      aboutCards: [
        { title: "1. మార్కెట్ ధరలు", body: "AGMARKNET (data.gov.in) నుండి నేటి కనిష్ట, గరిష్ట మరియు సాధారణ మండి ధరలను చూపిస్తుంది. సిగ్నల్ లేనప్పుడు ఆఫ్‌లైన్ ధరలను చూపిస్తుంది." },
        { title: "2. తేమ తనిఖీ", body: "పసుపు (12%) లేదా వరి (17%) సరిగ్గా ఆరిందో లేదో స్నాప్ టెస్ట్ ద్వారా చూసి, వ్యాపారులు చేసే అదనపు కోతలను ఆపుతుంది." },
        { title: "3. ఆదాయ పోలిక", body: "ట్రాక్టర్ కిరాయి, బస్తాకు ₹25 హమాలీ, ఫీజులు తీసేసి ట్రాక్టర్ లోడ్ చేసే ముందే చేతికి వచ్చే నికర డబ్బును చూపిస్తుంది." },
        { title: "4. మండీలు & చరిత్ర", body: "తెలంగాణలోని మార్కెట్ యార్డులను ఆఫ్‌లైన్‌లో వెతకవచ్చు మరియు మీ పాత లెక్కలను మీ ఫోన్‌లోనే భద్రంగా ఉంచుతుంది." },
      ],
    },
  },
  hi: {
    tabs: {
      rates: "मंडी भाव",
      moisture: "नमी जाँच",
      compare: "कमाई तुलना",
      history: "मंडियाँ व इतिहास",
      settings: "सेटिंग्स",
    },
    onboard: {
      kicker: "त्वरित सेटअप",
      stepOf: "/ 2",
      h1: "अपनी भाषा, मंडी और फसल चुनें",
      sub: "तीन आसान विकल्प ताकि आज के भाव आपके लिए तैयार खुलें।",
      q1: "1. अपनी भाषा चुनें",
      q2: "2. आप कहाँ बेचते हैं? (राज्य और जिला)",
      q3: "3. आपकी मुख्य फसल क्या है?",
      allCrops: "सभी फसलें",
      proceed: "आगे बढ़ें",
      permH1: "लोकल स्टोरेज अनुमतियाँ",
      permSub: "कोई लॉगिन या क्लाउड ट्रैकिंग नहीं। सारा डेटा आपके फोन में रहता है।",
      perm1Title: "ऑफ़लाइन डिवाइस स्टोरेज (IndexedDB)",
      perm1Desc: "बिना इंटरनेट के भी आपकी गणना और भाव फोन में सुरक्षित रखता है।",
      perm2Title: "आवाज़ में पढ़ें (वैकल्पिक)",
      perm2Desc: "परिणाम और सलाह को हिन्दी / तेलुगु / अंग्रेज़ी में पढ़कर सुनाता है।",
      back: "वापस",
      openRates: "मंडी भाव खोलें",
    },
    rates: {
      title: "आज के मंडी भाव",
      refresh: "रिफ्रेश",
      refreshing: "लोड हो रहा है…",
      state: "राज्य",
      district: "जिला",
      mandi: "मंडी (वैकल्पिक)",
      crop: "फसल",
      allMandis: "सभी मंडियाँ",
      allCrops: "सभी फसलें",
      unit: "भाव ₹ / क्विंटल में",
      colCrop: "फसल",
      colLow: "न्यूनतम भाव",
      colHigh: "अधिकतम भाव",
      colTyp: "सामान्य भाव",
      colChg: "बदलाव",
      sourcePrefix: "स्रोत:",
      verifyNote: "बेचने से पहले मंडी नीलामी में जाँच लें",
    },
    moisture: {
      title: "नमी जाँच",
      sub: "3–5 किलो/बोरी मनमानी कटौती के विरुद्ध 12%–17% नियम व स्नैप टेस्ट",
      crop: "फसल",
      snap: "त्वरित स्नैप टेस्ट (मीटर की ज़रूरत नहीं)",
      measured: "मापी / अनुमानित नमी",
      bags: "बोरियाँ (50 किलो प्रत्येक)",
      rate: "भाव (₹ / क्विंटल)",
      statutory: "सरकारी मानक",
      trader: "सामान्य व्यापारी कटौती (4 किलो/बोरी)",
      cutLabel: "कटौती",
      protectedVal: "बचाई गई राशि",
      save: "इतिहास में सहेजें",
      saved: "फोन में सहेजा गया",
      readAloud: "सुनें",
    },
    compare: {
      title: "कमाई तुलना",
      sub: "ट्रैक्टर भाड़ा, ₹25/बोरी हमाली और शुल्क के बाद शुद्ध नकद",
      crop: "फसल",
      bags: "बोरियाँ (50 किलो)",
      dist: "दूरी (किमी)",
      rate: "आधार भाव (₹/क्विंटल)",
      bestNet: "सर्वोत्तम शुद्ध",
      gross: "कुल मूल्य",
      freight: "ट्रैक्टर भाड़ा",
      hamali: "हमाली और तुलाई",
      fees: "मंडी / कमीशन शुल्क",
      netCash: "हाथ में शुद्ध नकद",
      saveBest: "सर्वोत्तम विकल्प सहेजें",
      print: "पर्ची प्रिंट",
    },
    history: {
      title: "मंडियाँ व इतिहास",
      sub: "ऑफ़लाइन तेलंगाना APMC सूची और आपकी सहेजी गई गणनाएँ",
      savedTitle: "सहेजी गई गणनाएँ",
      empty: "अभी कोई गणना नहीं। नमी जाँच या कमाई तुलना सहेजें।",
      remove: "हटाएँ",
      dirTitle: "तेलंगाना APMC मंडियाँ",
      searchPlaceholder: "जिला या मंडी खोजें (जैसे Nizamabad, Armoor)…",
    },
    settings: {
      title: "सेटिंग्स और परिचय",
      sub: "सरल सेटिंग्स और आसान भाषा में जानकारी",
      prefsTab: "पसंद",
      aboutTab: "4 टैब्स के बारे में",
      appearance: "थीम",
      toLight: "लाइट मोड चालू करें",
      toDark: "डार्क मोड चालू करें",
      language: "भाषा",
      setupLabel: "डिफ़ॉल्ट भाषा, स्थान और फसल",
      rerunSetup: "त्वरित सेटअप फिर से चलाएँ",
      localHistory: "लोकल इतिहास (IndexedDB)",
      clearHistory: "सहेजा गया इतिहास मिटाएँ",
      aboutCards: [
        { title: "1. मंडी भाव", body: "AGMARKNET (data.gov.in) से आज के न्यूनतम, अधिकतम और सामान्य मंडी भाव दिखाता है। नेटवर्क न होने पर ऑफ़लाइन स्नैपशॉट दिखाता है।" },
        { title: "2. नमी जाँच", body: "हल्दी (12%) या धान (17%) ठीक से सूखा है या नहीं, यह आसान स्नैप टेस्ट से बताता है ताकि व्यापारी ज़्यादा वजन न काटें।" },
        { title: "3. कमाई तुलना", body: "ट्रैक्टर किराया, ₹25/बोरी हमाली और शुल्क घटाकर लोडिंग से पहले ही असली नकद कमाई दिखाता है।" },
        { title: "4. मंडियाँ व इतिहास", body: "तेलंगाना की मंडियाँ ऑफ़लाइन खोजने देता है और आपकी पिछली जाँचों को आपके फोन में सुरक्षित रखता है।" },
      ],
    },
  },
};

function loadSetup(): SetupState {
  try {
    const raw = localStorage.getItem(SETUP_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.completed) return parsed;
    }
  } catch {}
  return {
    state: "Telangana",
    district: "Nizamabad",
    crop: "All crops",
    offlineStorage: true,
    voiceAloud: true,
    completed: false,
  };
}

function formatINR(n: number): string {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

function formatToday(lang: LangCode): string {
  const loc = lang === "te" ? "te-IN" : lang === "hi" ? "hi-IN" : "en-IN";
  return new Date().toLocaleDateString(loc, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const RupeeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3a4 4 0 0 0 0-8" />
  </svg>
);
const DropletIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
  </svg>
);
const CalcIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
  </svg>
);
const PinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const GearIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const BrandMark = () => (
  <svg width="30" height="30" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <rect width="64" height="64" rx="14" fill="#173F2F" />
    <path d="M14 46V20l18 13 18-13v26" stroke="#8CCBA8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M23 46V32l9 6.5L41 32v14" stroke="#E8A817" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function MandiWebApp({
  theme,
  onToggleTheme,
  lang,
  setLang,
  onBackToLanding,
  isNative = false,
}: {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  lang: LangCode;
  setLang: (l: LangCode) => void;
  onBackToLanding: () => void;
  isNative?: boolean;
}) {
  const L = APP_I18N[lang] || APP_I18N.en;
  const [setup, setSetup] = useState<SetupState>(loadSetup);
  const [onboardStep, setOnboardStep] = useState<1 | 2>(1);
  const [tab, setTab] = useState<AppTab>("rates");

  const [stateFilter, setStateFilter] = useState(setup.state);
  const [districtFilter, setDistrictFilter] = useState(setup.district);
  const [marketFilter, setMarketFilter] = useState("All mandis");
  const [cropFilter, setCropFilter] = useState(setup.crop || "All crops");
  const [rates, setRates] = useState<MandiRateRow[]>([]);
  const [rateSource, setRateSource] = useState("Checking AGMARKNET · data.gov.in…");
  const [isLive, setIsLive] = useState(false);
  const [loadingRates, setLoadingRates] = useState(false);

  const [mCropId, setMCropId] = useState("turmeric-finger");
  const [mPct, setMPct] = useState(12.0);
  const [mBags, setMBags] = useState(15);
  const [mPrice, setMPrice] = useState(15850);

  const [cCropId, setCCropId] = useState("turmeric-finger");
  const [cBags, setCBags] = useState(15);
  const [cKm, setCKm] = useState(32);
  const [cPrice, setCPrice] = useState(15850);

  const [history, setHistory] = useState<SavedCalculation[]>([]);
  const [mandiQuery, setMandiQuery] = useState("");
  const [savedNotice, setSavedNotice] = useState("");
  const [settingsSub, setSettingsSub] = useState<"prefs" | "about">("prefs");

  const districtsForState = useMemo(() => STATE_DISTRICTS[stateFilter] || ["Nizamabad"], [stateFilter]);

  const marketsForDistrict = useMemo(() => {
    const list = TELANGANA_APMCS.filter(
      (m) => m.district.toLowerCase() === districtFilter.toLowerCase()
    ).map((m) => m.name);
    return ["All mandis", ...list];
  }, [districtFilter]);

  const loadRates = async () => {
    setLoadingRates(true);
    const res = await fetchMandiRates({
      state: stateFilter,
      district: districtFilter,
      market: marketFilter,
      crop: cropFilter,
    });
    setRates(res.rows);
    setRateSource(res.source);
    setIsLive(res.live);
    setLoadingRates(false);
  };

  useEffect(() => {
    if (setup.completed) {
      loadRates();
      getCalculations().then(setHistory);
    }
  }, [setup.completed, stateFilter, districtFilter, marketFilter, cropFilter]);

  const finishOnboarding = () => {
    const next: SetupState = { ...setup, completed: true };
    setSetup(next);
    setStateFilter(next.state);
    setDistrictFilter(next.district);
    setCropFilter(next.crop);
    try {
      localStorage.setItem(SETUP_KEY, JSON.stringify(next));
    } catch {}
    setTab("rates");
    window.history.replaceState(null, "", "/app/rates");
  };

  const switchTab = (next: AppTab) => {
    setTab(next);
    const path = next === "rates" ? "/app" : `/app/${next}`;
    window.history.replaceState(null, "", path);
  };

  const moistureRes = useMemo(
    () =>
      calculateMoistureAudit({
        cropId: mCropId,
        measuredPct: mPct,
        bags: mBags,
        bagKg: 50,
        pricePerQtl: mPrice,
      }),
    [mCropId, mPct, mBags, mPrice]
  );

  const compareRows = useMemo(
    () =>
      compareMandiEarnings({
        cropId: cCropId,
        bags: cBags,
        bagKg: 50,
        basePricePerQtl: cPrice,
        distanceKm: cKm,
      }),
    [cCropId, cBags, cKm, cPrice]
  );

  const handleSaveCalc = async (item: SavedCalculation) => {
    await saveCalculation(item);
    const updated = await getCalculations();
    setHistory(updated);
    setSavedNotice(L.moisture.saved);
    setTimeout(() => setSavedNotice(""), 2200);
  };

  const speakSummary = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "te" ? "te-IN" : lang === "hi" ? "hi-IN" : "en-IN";
    window.speechSynthesis.speak(u);
  };

  const filteredApmcs = useMemo(() => {
    const q = mandiQuery.trim().toLowerCase();
    if (!q) return TELANGANA_APMCS;
    return TELANGANA_APMCS.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.district.toLowerCase().includes(q) ||
        a.specialty.toLowerCase().includes(q)
    );
  }, [mandiQuery]);

  /* ==========================================================================
     ONBOARDING (Language + Location + Crop + Permissions)
     ========================================================================== */
  if (!setup.completed) {
    const dList = STATE_DISTRICTS[setup.state] || ["Nizamabad"];
    return (
      <div className="mm-app-shell">
        <header className="mm-app-top">
          <button type="button" className="mm-brand-btn" onClick={onBackToLanding}>
            <BrandMark />
            <span>MandiMitra</span>
          </button>
          <button type="button" className="mm-icon-btn" onClick={onToggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </header>

        <main className="mm-onboard-wrap">
          <div className="mm-onboard-card">
            <p className="mm-kicker">{L.onboard.kicker} · {onboardStep} {L.onboard.stepOf}</p>
            {onboardStep === 1 ? (
              <>
                <h1 className="mm-h1">{L.onboard.h1}</h1>
                <p className="mm-sub">{L.onboard.sub}</p>

                <div className="mm-q-group">
                  <label className="mm-field">
                    <span>{L.onboard.q1}</span>
                    <select
                      aria-label="Language"
                      value={lang}
                      onChange={(e) => setLang(e.target.value as LangCode)}
                    >
                      <option value="en">English</option>
                      <option value="te">తెలుగు (Telugu)</option>
                      <option value="hi">हिन्दी (Hindi)</option>
                    </select>
                  </label>

                  <label className="mm-field">
                    <span>{L.onboard.q2}</span>
                    <div className="mm-row-2">
                      <select
                        value={setup.state}
                        onChange={(e) => {
                          const st = e.target.value;
                          const firstDist = (STATE_DISTRICTS[st] || ["Nizamabad"])[0];
                          setSetup((s) => ({ ...s, state: st, district: firstDist }));
                        }}
                      >
                        {Object.keys(STATE_DISTRICTS).map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                      <select
                        value={setup.district}
                        onChange={(e) => setSetup((s) => ({ ...s, district: e.target.value }))}
                      >
                        {dList.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                  </label>

                  <label className="mm-field">
                    <span>{L.onboard.q3}</span>
                    <select
                      value={setup.crop}
                      onChange={(e) => setSetup((s) => ({ ...s, crop: e.target.value }))}
                    >
                      <option value="All crops">{L.onboard.allCrops}</option>
                      {CROP_STANDARDS.map((c) => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <button type="button" className="mm-primary-btn" onClick={() => setOnboardStep(2)}>
                  {L.onboard.proceed}
                </button>
              </>
            ) : (
              <>
                <h1 className="mm-h1">{L.onboard.permH1}</h1>
                <p className="mm-sub">{L.onboard.permSub}</p>

                <div className="mm-q-group">
                  <label className="mm-check-row">
                    <input
                      type="checkbox"
                      checked={setup.offlineStorage}
                      onChange={(e) => setSetup((s) => ({ ...s, offlineStorage: e.target.checked }))}
                    />
                    <div>
                      <strong>{L.onboard.perm1Title}</strong>
                      <small>{L.onboard.perm1Desc}</small>
                    </div>
                  </label>

                  <label className="mm-check-row">
                    <input
                      type="checkbox"
                      checked={setup.voiceAloud}
                      onChange={(e) => setSetup((s) => ({ ...s, voiceAloud: e.target.checked }))}
                    />
                    <div>
                      <strong>{L.onboard.perm2Title}</strong>
                      <small>{L.onboard.perm2Desc}</small>
                    </div>
                  </label>
                </div>

                <div className="mm-btn-pair">
                  <button type="button" className="mm-ghost-btn" onClick={() => setOnboardStep(1)}>
                    {L.onboard.back}
                  </button>
                  <button type="button" className="mm-primary-btn" onClick={finishOnboarding}>
                    {L.onboard.openRates}
                  </button>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    );
  }

  /* ==========================================================================
     MAIN WEB APP (Matches MandiMitra App UI Design.png)
     ========================================================================== */
  return (
    <div className="mm-app-shell">
      <header className="mm-app-top">
        <button type="button" className="mm-brand-btn" onClick={isNative ? () => switchTab("rates") : onBackToLanding} title="MandiMitra">
          <BrandMark />
          <span>MandiMitra</span>
        </button>

        <nav className="mm-top-tabs" aria-label="App sections">
          <button type="button" className={tab === "rates" ? "active" : ""} onClick={() => switchTab("rates")}>
            <RupeeIcon /><span>{L.tabs.rates}</span>
          </button>
          <button type="button" className={tab === "moisture" ? "active" : ""} onClick={() => switchTab("moisture")}>
            <DropletIcon /><span>{L.tabs.moisture}</span>
          </button>
          <button type="button" className={tab === "compare" ? "active" : ""} onClick={() => switchTab("compare")}>
            <CalcIcon /><span>{L.tabs.compare}</span>
          </button>
          <button type="button" className={tab === "history" ? "active" : ""} onClick={() => switchTab("history")}>
            <PinIcon /><span>{L.tabs.history}</span>
          </button>
        </nav>

        <div className="mm-top-right">
          <button
            type="button"
            className={`mm-settings-btn ${tab === "settings" ? "active" : ""}`}
            onClick={() => switchTab("settings")}
            aria-label={L.tabs.settings}
          >
            <GearIcon />
            <span className="mm-hide-sm">{L.tabs.settings}</span>
          </button>
          <button type="button" className="mm-icon-btn" onClick={onToggleTheme} aria-label="Toggle dark or light mode">
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </header>

      <main className="mm-app-main">
        {/* TAB 1: MARKET RATES */}
        {tab === "rates" && (
          <section className="mm-pane" aria-label={L.rates.title}>
            <div className="mm-head-row">
              <div>
                <h1 className="mm-h1">{L.rates.title}</h1>
                <p className="mm-date-line">{formatToday(lang)}</p>
              </div>
              <button type="button" className="mm-ghost-btn" onClick={loadRates} disabled={loadingRates}>
                {loadingRates ? L.rates.refreshing : L.rates.refresh}
              </button>
            </div>

            <div className="mm-filter-card">
              <label className="mm-filter-col">
                <span>{L.rates.state}</span>
                <select
                  value={stateFilter}
                  onChange={(e) => {
                    const st = e.target.value;
                    setStateFilter(st);
                    setDistrictFilter((STATE_DISTRICTS[st] || ["Nizamabad"])[0]);
                    setMarketFilter("All mandis");
                  }}
                >
                  {Object.keys(STATE_DISTRICTS).map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </label>

              <label className="mm-filter-col">
                <span>{L.rates.district}</span>
                <select
                  value={districtFilter}
                  onChange={(e) => {
                    setDistrictFilter(e.target.value);
                    setMarketFilter("All mandis");
                  }}
                >
                  {districtsForState.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </label>

              <label className="mm-filter-col">
                <span>{L.rates.mandi}</span>
                <select value={marketFilter} onChange={(e) => setMarketFilter(e.target.value)}>
                  {marketsForDistrict.map((m) => (
                    <option key={m} value={m}>{m === "All mandis" ? L.rates.allMandis : m}</option>
                  ))}
                </select>
              </label>

              <label className="mm-filter-col">
                <span>{L.rates.crop}</span>
                <select value={cropFilter} onChange={(e) => setCropFilter(e.target.value)}>
                  <option value="All crops">{L.rates.allCrops}</option>
                  {CROP_STANDARDS.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mm-table-card">
              <div className="mm-table-banner">
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  <span>{districtFilter} · {stateFilter}</span>
                  <span className={`mm-live-badge ${isLive ? "live" : "snap"}`}>
                    <i />
                    {isLive ? "LIVE · AGMARKNET" : "OFFLINE SNAPSHOT"}
                  </span>
                </div>
                <span className="mm-unit">{L.rates.unit}</span>
              </div>

              <div className="mm-table-wrap">
                <table className="mm-table">
                  <thead>
                    <tr>
                      <th>{L.rates.colCrop}</th>
                      <th className="mm-col-hide-sm">{L.rates.colLow}</th>
                      <th className="mm-col-hide-sm">{L.rates.colHigh}</th>
                      <th>{L.rates.colTyp}</th>
                      <th className="mm-col-hide-sm">{L.rates.colChg}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rates.map((r, i) => (
                      <tr key={`${r.crop}-${r.market}-${i}`}>
                        <td>
                          <strong>{r.crop}</strong>
                          <small className="mm-sub-cell">{r.market}</small>
                        </td>
                        <td className="mm-col-hide-sm mm-num">{formatINR(r.lowest)}</td>
                        <td className="mm-col-hide-sm mm-num">{formatINR(r.highest)}</td>
                        <td className="mm-num">
                          <span className="mm-price-pill">{formatINR(r.typical)}</span>
                        </td>
                        <td className="mm-col-hide-sm mm-num">
                          {r.change === null ? (
                            <span className="mm-muted">—</span>
                          ) : r.change >= 0 ? (
                            <span className="mm-pos">+{formatINR(r.change)}</span>
                          ) : (
                            <span className="mm-neg">-{formatINR(Math.abs(r.change))}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mm-table-foot">
                <span className={`mm-dot ${isLive ? "live" : "snap"}`} />
                <span>{L.rates.sourcePrefix} {rateSource} · {L.rates.verifyNote}</span>
              </div>
            </div>
          </section>
        )}

        {/* TAB 2: MOISTURE CHECK */}
        {tab === "moisture" && (
          <section className="mm-pane" aria-label={L.moisture.title}>
            <div className="mm-head-row">
              <div>
                <h1 className="mm-h1">{L.moisture.title}</h1>
                <p className="mm-date-line">{L.moisture.sub}</p>
              </div>
              {savedNotice && <span className="mm-toast">{savedNotice}</span>}
            </div>

            <div className="mm-grid-2">
              <div className="mm-card">
                <label className="mm-field">
                  <span>{L.moisture.crop}</span>
                  <select
                    value={mCropId}
                    onChange={(e) => {
                      const next = CROP_STANDARDS.find((c) => c.id === e.target.value) || CROP_STANDARDS[0];
                      setMCropId(next.id);
                      setMPct(next.statutoryMoisturePct);
                      setMPrice(next.defaultPricePerQtl);
                    }}
                  >
                    {CROP_STANDARDS.map((c) => (
                      <option key={c.id} value={c.id}>{c.name} ({c.statutoryMoisturePct}%)</option>
                    ))}
                  </select>
                </label>

                <div className="mm-field">
                  <span>{L.moisture.snap}</span>
                  <div className="mm-pill-row">
                    {(CROP_STANDARDS.find((c) => c.id === mCropId) || CROP_STANDARDS[0]).snapRules.map((rule) => (
                      <button
                        key={rule.id}
                        type="button"
                        className={`mm-snap-btn ${Math.abs(mPct - rule.moistureEstimate) < 0.6 ? "active" : ""}`}
                        onClick={() => setMPct(rule.moistureEstimate)}
                      >
                        {rule.label}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="mm-field">
                  <span>{L.moisture.measured}: <strong>{mPct.toFixed(1)}%</strong></span>
                  <input
                    type="range"
                    min="8"
                    max="22"
                    step="0.5"
                    value={mPct}
                    onChange={(e) => setMPct(Number(e.target.value))}
                  />
                </label>

                <div className="mm-row-2">
                  <label className="mm-field">
                    <span>{L.moisture.bags}</span>
                    <input type="number" min="1" max="500" value={mBags} onChange={(e) => setMBags(Number(e.target.value) || 1)} />
                  </label>
                  <label className="mm-field">
                    <span>{L.moisture.rate}</span>
                    <input type="number" min="500" step="50" value={mPrice} onChange={(e) => setMPrice(Number(e.target.value) || 1000)} />
                  </label>
                </div>
              </div>

              <div className="mm-card mm-result-card">
                <div className="mm-res-row">
                  <span>{L.moisture.statutory} ({moistureRes.statutoryPct}%)</span>
                  <strong className="mm-num">{moistureRes.statutoryCutKg} kg {L.moisture.cutLabel} · {formatINR(moistureRes.statutoryNetCash)}</strong>
                </div>
                <div className="mm-res-row">
                  <span>{L.moisture.trader}</span>
                  <strong className="mm-num mm-neg">{moistureRes.traderCutKg} kg {L.moisture.cutLabel} · {formatINR(moistureRes.traderNetCash)}</strong>
                </div>
                <div className="mm-res-hero">
                  <span>{L.moisture.protectedVal}</span>
                  <strong className="mm-num">{formatINR(moistureRes.savedCash)}</strong>
                </div>
                <p className="mm-advice">{moistureRes.advice}</p>

                <div className="mm-btn-pair">
                  <button
                    type="button"
                    className="mm-primary-btn"
                    onClick={() =>
                      handleSaveCalc({
                        id: `m-${Date.now()}`,
                        createdAt: new Date().toISOString(),
                        kind: "moisture",
                        title: `${moistureRes.cropName} · ${mBags} bags (${mPct}%)`,
                        summary: moistureRes.advice,
                        netCash: moistureRes.statutoryNetCash,
                      })
                    }
                  >
                    {L.moisture.save}
                  </button>
                  {setup.voiceAloud && (
                    <button type="button" className="mm-ghost-btn" onClick={() => speakSummary(moistureRes.advice)}>
                      {L.moisture.readAloud}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 3: COMPARE EARNINGS */}
        {tab === "compare" && (
          <section className="mm-pane" aria-label={L.compare.title}>
            <div className="mm-head-row">
              <div>
                <h1 className="mm-h1">{L.compare.title}</h1>
                <p className="mm-date-line">{L.compare.sub}</p>
              </div>
              {savedNotice && <span className="mm-toast">{savedNotice}</span>}
            </div>

            <div className="mm-filter-card">
              <label className="mm-filter-col">
                <span>{L.compare.crop}</span>
                <select
                  value={cCropId}
                  onChange={(e) => {
                    const next = CROP_STANDARDS.find((c) => c.id === e.target.value) || CROP_STANDARDS[0];
                    setCCropId(next.id);
                    setCPrice(next.defaultPricePerQtl);
                  }}
                >
                  {CROP_STANDARDS.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </label>
              <label className="mm-filter-col">
                <span>{L.compare.bags}</span>
                <input type="number" min="1" max="500" value={cBags} onChange={(e) => setCBags(Number(e.target.value) || 1)} />
              </label>
              <label className="mm-filter-col">
                <span>{L.compare.dist}</span>
                <input type="number" min="1" max="300" value={cKm} onChange={(e) => setCKm(Number(e.target.value) || 5)} />
              </label>
              <label className="mm-filter-col">
                <span>{L.compare.rate}</span>
                <input type="number" min="500" step="50" value={cPrice} onChange={(e) => setCPrice(Number(e.target.value) || 1000)} />
              </label>
            </div>

            <div className="mm-grid-3">
              {compareRows.map((v) => (
                <article key={v.venue} className={`mm-card ${v.recommended ? "mm-best" : ""}`}>
                  <div className="mm-cmp-head">
                    <strong>{v.venue}</strong>
                    {v.recommended && <span className="mm-price-pill">{L.compare.bestNet}</span>}
                  </div>
                  <div className="mm-res-row"><span>{L.compare.gross} ({formatINR(v.ratePerQtl)}/qtl)</span><strong className="mm-num">{formatINR(v.grossCash)}</strong></div>
                  <div className="mm-res-row"><span>{L.compare.freight} ({v.distanceKm} km)</span><strong className="mm-num">-{formatINR(v.freight)}</strong></div>
                  <div className="mm-res-row"><span>{L.compare.hamali}</span><strong className="mm-num">-{formatINR(v.hamaliAndWeighing)}</strong></div>
                  <div className="mm-res-row"><span>{L.compare.fees}</span><strong className="mm-num">-{formatINR(v.marketAndCommission)}</strong></div>
                  <div className="mm-res-hero">
                    <span>{L.compare.netCash}</span>
                    <strong className="mm-num">{formatINR(v.netCash)}</strong>
                  </div>
                </article>
              ))}
            </div>

            <div className="mm-btn-pair" style={{ marginTop: "1rem" }}>
              <button
                type="button"
                className="mm-primary-btn"
                onClick={() => {
                  const best = compareRows.find((r) => r.recommended) || compareRows[0];
                  handleSaveCalc({
                    id: `c-${Date.now()}`,
                    createdAt: new Date().toISOString(),
                    kind: "compare",
                    title: `${best.venue} · ${cBags} bags`,
                    summary: `Net ${formatINR(best.netCash)} after ₹${best.freight} freight & fees`,
                    netCash: best.netCash,
                  });
                }}
              >
                {L.compare.saveBest}
              </button>
              <button type="button" className="mm-ghost-btn" onClick={() => window.print()}>
                {L.compare.print}
              </button>
            </div>
          </section>
        )}

        {/* TAB 4: MANDIS & HISTORY */}
        {tab === "history" && (
          <section className="mm-pane" aria-label={L.history.title}>
            <div className="mm-head-row">
              <div>
                <h1 className="mm-h1">{L.history.title}</h1>
                <p className="mm-date-line">{L.history.sub}</p>
              </div>
            </div>

            <div className="mm-grid-2">
              <div className="mm-card">
                <div className="mm-card-head">
                  <h2>{L.history.savedTitle} ({history.length})</h2>
                </div>
                {history.length === 0 ? (
                  <p className="mm-muted">{L.history.empty}</p>
                ) : (
                  <div className="mm-list">
                    {history.map((item) => (
                      <div key={item.id} className="mm-list-item">
                        <div>
                          <strong>{item.title}</strong>
                          <small>{item.summary}</small>
                        </div>
                        <div className="mm-list-right">
                          <span className="mm-price-pill mm-num">{formatINR(item.netCash)}</span>
                          <button
                            type="button"
                            className="mm-del-btn"
                            onClick={async () => {
                              await deleteCalculation(item.id);
                              setHistory(await getCalculations());
                            }}
                          >
                            {L.history.remove}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mm-card">
                <div className="mm-card-head">
                  <h2>{L.history.dirTitle}</h2>
                </div>
                <input
                  type="search"
                  className="mm-search"
                  placeholder={L.history.searchPlaceholder}
                  value={mandiQuery}
                  onChange={(e) => setMandiQuery(e.target.value)}
                />
                <div className="mm-list">
                  {filteredApmcs.map((a) => (
                    <div key={a.name} className="mm-list-item">
                      <div>
                        <strong>{a.name}</strong>
                        <small>{a.district} · {a.specialty}</small>
                      </div>
                      <span className="mm-muted mm-num">{a.distanceKmFromNzb} km</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SETTINGS & ABOUT */}
        {tab === "settings" && (
          <section className="mm-pane" aria-label={L.settings.title}>
            <div className="mm-head-row">
              <div>
                <h1 className="mm-h1">{L.settings.title}</h1>
                <p className="mm-date-line">{L.settings.sub}</p>
              </div>
              <div className="mm-pill-row">
                <button
                  type="button"
                  className={`mm-snap-btn ${settingsSub === "prefs" ? "active" : ""}`}
                  onClick={() => setSettingsSub("prefs")}
                >
                  {L.settings.prefsTab}
                </button>
                <button
                  type="button"
                  className={`mm-snap-btn ${settingsSub === "about" ? "active" : ""}`}
                  onClick={() => setSettingsSub("about")}
                >
                  {L.settings.aboutTab}
                </button>
              </div>
            </div>

            {settingsSub === "prefs" ? (
              <div className="mm-card mm-settings-card">
                <div className="mm-res-row">
                  <span>{L.settings.appearance}</span>
                  <button type="button" className="mm-ghost-btn" onClick={onToggleTheme}>
                    {theme === "dark" ? L.settings.toLight : L.settings.toDark}
                  </button>
                </div>
                <div className="mm-res-row">
                  <span>{L.settings.language}</span>
                  <select
                    aria-label={L.settings.language}
                    value={lang}
                    onChange={(e) => setLang(e.target.value as LangCode)}
                    style={{ width: "auto", minWidth: "170px", minHeight: "42px", padding: "8px 12px", borderRadius: "10px", border: "1px solid var(--line)", background: "var(--bg)", color: "var(--ink)" }}
                  >
                    <option value="en">English</option>
                    <option value="te">తెలుగు (Telugu)</option>
                    <option value="hi">हिन्दी (Hindi)</option>
                  </select>
                </div>
                <div className="mm-res-row">
                  <span>{L.settings.setupLabel}</span>
                  <button
                    type="button"
                    className="mm-ghost-btn"
                    onClick={() => {
                      localStorage.removeItem(SETUP_KEY);
                      setSetup((s) => ({ ...s, completed: false }));
                      setOnboardStep(1);
                    }}
                  >
                    {L.settings.rerunSetup}
                  </button>
                </div>
                <div className="mm-res-row">
                  <span>{L.settings.localHistory}</span>
                  <button
                    type="button"
                    className="mm-ghost-btn"
                    onClick={async () => {
                      await clearAllCalculations();
                      setHistory([]);
                    }}
                  >
                    {L.settings.clearHistory}
                  </button>
                </div>
              </div>
            ) : (
              <div className="mm-grid-2">
                {L.settings.aboutCards.map((c: { title: string; body: string }) => (
                  <div key={c.title} className="mm-card">
                    <h3>{c.title}</h3>
                    <p className="mm-muted">{c.body}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Mobile Bottom Tab Bar — ICONS ONLY */}
      <nav className="mm-bottom-tabs" aria-label="Mobile navigation">
        <button type="button" className={tab === "rates" ? "active" : ""} onClick={() => switchTab("rates")} aria-label={L.tabs.rates} title={L.tabs.rates}>
          <RupeeIcon />
        </button>
        <button type="button" className={tab === "moisture" ? "active" : ""} onClick={() => switchTab("moisture")} aria-label={L.tabs.moisture} title={L.tabs.moisture}>
          <DropletIcon />
        </button>
        <button type="button" className={tab === "compare" ? "active" : ""} onClick={() => switchTab("compare")} aria-label={L.tabs.compare} title={L.tabs.compare}>
          <CalcIcon />
        </button>
        <button type="button" className={tab === "history" ? "active" : ""} onClick={() => switchTab("history")} aria-label={L.tabs.history} title={L.tabs.history}>
          <PinIcon />
        </button>
      </nav>
    </div>
  );
}
