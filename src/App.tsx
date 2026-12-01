// @ts-nocheck
/* =============================================================================
   MANDIMITRA — Offline Mandi Intelligence
   Brand & product explainer website · single self-contained React file.

   File map (everything lives in this one file):
     1. Imports & constants
     2. Translations  (English · తెలుగు · हिन्दी)
     3. Utilities & hooks  (reveal, parallax, scroll, cursor)
     4. Brand + UI primitives  (official logo, buttons, headings, photos)
     5. Editorial diagrams  (workflow art, deductions chart, offline graphic)
     6. Page sections  (nav → hero → … → footer)
     7. App root  (theme, language, splash, scroll engine)
     8. Embedded CSS  (design tokens, light/dark, responsive, motion)
   ============================================================================= */

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { MandiWebApp } from "./components/MandiWebApp";

import imgHero from "./assets/hero.jpg";
import imgHeroMobile from "./assets/hero-mobile.jpg";
import imgYard from "./assets/mandi-yard.jpg";
import imgFinger from "./assets/turmeric-finger.jpg";
import imgBulb from "./assets/turmeric-bulb.jpg";
import imgPaddyHarvest from "./assets/paddy-harvest.jpg";
import imgGrain from "./assets/paddy-grain.jpg";
import imgDrying from "./assets/grain-drying.jpg";
import imgTractor from "./assets/tractor.jpg";
import imgPorter from "./assets/porter.jpg";
import imgStall from "./assets/market-stall.jpg";
import imgDig from "./assets/turmeric-dig.jpg";
import imgTrailer from "./assets/farmers-trailer.jpg";
import imgSower from "./assets/paddy-sower.jpg";
import imgMist from "./assets/misty-field.jpg";

/* ── 1. Constants ─────────────────────────────────────────────────────────── */
const REPO = "https://github.com/sohamghugare7/mandimitra";
const RELEASE = "https://github.com/sohamghugare7/mandimitra/releases";
const APK_URL = "https://github.com/sohamghugare7/mandimitra/releases/download/v1/MandiMitra-v1.apk";
const IPA_URL = "https://github.com/sohamghugare7/mandimitra/releases/download/v1/MandiMitra-v1.ipa";
const APP_URL = "https://mandimitra-opal.vercel.app";
const EMAIL = "auralexstudio.ai@gmail.com";

const LANGS = [
  { code: "en", full: "English", short: "EN" },
  { code: "te", full: "తెలుగు", short: "తె" },
  { code: "hi", full: "हिन्दी", short: "हि" },
];

const SECTIONS = ["home", "problem", "solution", "how", "needs", "offline", "vision", "about", "faq", "start"];
const NAV_LINKS = ["home", "problem", "solution", "how", "vision", "about"];

/* ── 2. Translations ──────────────────────────────────────────────────────── */
/* "*word*" marks italic/serif emphasis inside headlines. Missing keys fall back to English. */
const COPY = {
  en: {
    meta: {
      title: "MandiMitra — Offline Mandi Intelligence for Telangana Farmers",
      desc: "Free, open-source, offline-first mandi guidance for Telangana turmeric and paddy farmers. Understand market arrivals, moisture benchmarks and net take-home comparisons before transporting your harvest.",
    },
    splash: { sub: "Offline Mandi Intelligence" },
    nav: {
      home: "Home", problem: "The Problem", solution: "Our Solution", how: "How It Works", vision: "Our Vision", about: "About",
      cta: "Get Started", github: "GitHub repository", menu: "Menu", close: "Close", skip: "Skip to content", lang: "Language",
      themeLight: "Switch to light mode", themeDark: "Switch to dark mode",
      primary: "Primary navigation", mobile: "Mobile navigation",
    },
    hero: {
      eyebrow: "Free · Open source · Offline-first · No AI guesswork",
      title: "Know your clean cash *before loading the tractor.*",
      sub: "MandiMitra helps Telangana's turmeric and paddy farmers understand market arrivals, moisture deductions and net take-home comparisons before their harvest leaves the farm.",
      cta1: "Get Started", cta2: "Discover how it works", scroll: "Scroll",
      meta1: "Telangana", meta2: "Turmeric · Paddy",
      caption: "Illustrative image of a Telangana turmeric farm",
    },
    trust: {
      label: "Verified project facts",
      items: [
        { k: "Free", t: "Free & open source", d: "No price, no subscription. The code is public on GitHub." },
        { k: "Offline", t: "Offline-first by design", d: "Built to keep working when the network doesn't." },
        { k: "3", t: "Three languages", d: "English, తెలుగు and हिन्दी across the whole tool." },
        { k: "206", t: "Bundled market records", d: "Telangana mandi/APMC records across 33 districts." },
      ],
    },
    problem: {
      label: "The problem",
      title: "The mandi price is *not the money you take home.*",
      intro: "A quoted rate is only the starting point. Before a farmer can know what reaches their hand, several smaller things have to be counted — and most of them are unknown until the tractor is already on the road.",
      items: [
        { tag: "Yard pressure", t: "Arrival uncertainty", d: "When many tractors reach a yard on the same day, queues grow and so does the waiting. Farmers rarely know that pressure before they leave." },
        { tag: "Moisture", t: "Moisture deductions", d: "A reading above the reference threshold can turn into a cut in weight. The reference limit and a trader's cut are not always the same thing." },
        { tag: "Freight & hamali", t: "Transport and handling costs", d: "Vehicle freight and hamali — the cost of loading and unloading — are counted per trip and per bag. They come out of the final amount." },
        { tag: "Market channels", t: "Market-channel uncertainty", d: "A mandi, a sub-market and an FPO can each leave a different amount in hand, even when the quoted rate looks similar." },
      ],
      water: {
        title: "How small deductions add up",
        sub: "A simplified picture. Illustration only — these are not real prices or typical amounts.",
        bars: ["Quoted value", "Moisture", "Freight", "Hamali", "In hand"],
      },
      closing: "The central problem is uncertainty before departure.",
    },
    solution: {
      label: "Our solution",
      badge: "Before you load",
      title: "A clearer decision *starts before the journey.*",
      p1: "How busy will the yard be, how dry is the lot, what is left after costs, which market makes sense? A farmer usually has to ask these separately. MandiMitra brings them into one transparent, step-by-step check — before the harvest is loaded.",
      p2: "It is deterministic: the same inputs give the same answer, with the working visible. No AI guesswork, no hidden scoring.",
      stages: [
        { t: "Market Advisory", d: "How busy will the yard be?" },
        { t: "Moisture Audit", d: "What will moisture cost?" },
        { t: "Net Take-Home", d: "Which channel leaves more in hand?" },
        { t: "Offline Directory", d: "Which markets — and what did I check before?" },
      ],
      final: "One transparent decision",
      note: "Before the tractor leaves the farm",
    },
    how: {
      label: "How it works",
      title: "Four steps. *One clear picture.*",
      intro: "Each stage answers one practical question. Together they replace guesswork with a clear comparison — all before the journey begins.",
      step: "Step",
      nodes: ["Advisory", "Moisture", "Net", "Directory"],
      steps: [
        {
          t: "Market Advisory", lead: "Understand how busy the yard may be.",
          d: "See normal, moderate and heavy arrival conditions for Turmeric Finger, Turmeric Bulb and Paddy Grade-A — so you know whether to expect quick buying or long queues.",
          bullets: ["Normal, moderate and heavy-arrival scenarios", "Works crop by crop"],
          note: "The scenarios — about 4,600, 7,450 and 12,800 bags — are illustrative reference scenarios bundled with the tool. They are not live market arrivals.",
        },
        {
          t: "Moisture Audit", lead: "Know what moisture really means for your lot.",
          d: "Moisture reference thresholds run from 12% to 14%, depending on the crop standard. The audit sets those thresholds and the physical Snap Test cues beside a trader's cut, so the difference is easier to see and talk about.",
          bullets: ["12%–14% reference thresholds, by crop", "Snap Test cues you can check by hand", "Reference threshold vs. trader-side deduction"],
          note: "This is information to help you understand the numbers. It is not legal or regulatory advice.",
        },
        {
          t: "Net Take-Home Comparison", lead: "Compare what is left, not just what is quoted.",
          d: "The quoted rate is only one line. MandiMitra accounts for vehicle freight, hamali handling expenses and deductions, then compares the available channels side by side.",
          bullets: ["Nizamabad APMC", "Armoor Sub-Market", "Pallikonda FPO"],
          note: "Channel names are reference examples used in the tool — not live prices or availability.",
        },
        {
          t: "Offline Directory & Local History", lead: "Keep your market knowledge in your pocket.",
          d: "206 Telangana mandi/APMC records across 33 districts are bundled with the tool. Each pre-departure check is saved on your own device, so you can look back without an account or a connection.",
          bullets: ["206 bundled records · 33 districts", "History stored locally on the device"],
          note: "The tool keeps its history in the device's own browser storage (IndexedDB). This website only remembers your language and theme choice.",
        },
      ],
      art: {
        a1: { cap: "Illustrative reference scenarios", normal: "Normal", moderate: "Moderate", heavy: "Heavy", unit: "bags" },
        a2: { ruler: "Moisture", ref: "Reference threshold", trader: "Trader-side cut", differ: "may differ", snap: "Snap Test" },
        a3: { net: "Net take-home", ded: "Freight · hamali · cuts", chA: "Nizamabad", chB: "Armoor", chC: "Pallikonda", cap: "Shape only — not real prices" },
        a4: { head: "206 records · 33 districts", local: "Saved on this device" },
      },
    },
    needs: {
      label: "Built around real needs",
      title: "Made for the *crops and yards* of Telangana.",
      intro: "MandiMitra starts where its first users are: turmeric and paddy growers around Nizamabad. These are its current reference crops and markets — a starting point, not a limit.",
      cropsLabel: "Reference crops",
      crops: [
        { t: "Turmeric Finger", d: "The long, slender rhizomes sold as fingers." },
        { t: "Turmeric Bulb", d: "The rounder mother rhizomes, graded separately." },
        { t: "Paddy Grade-A", d: "Harvested paddy sold by grade." },
      ],
      marketsLabel: "Reference markets in the comparison",
      markets: [
        { t: "Nizamabad APMC", d: "An agricultural produce market committee yard." },
        { t: "Armoor Sub-Market", d: "A sub-market in Nizamabad district." },
        { t: "Pallikonda FPO", d: "A farmer producer organisation (FPO) channel." },
      ],
      note: "Reference examples only. They are not the only crops or markets, not live prices, and not a claim of availability.",
      coverage: "206 records · 33 districts",
    },
    offline: {
      label: "Offline by design. Private by principle.",
      title: "Useful intelligence shouldn't depend on *a constant internet connection.*",
      p: "Village signal comes and goes. MandiMitra is built so the tool and its data live on your device — and nothing about your lot, your mandi or your plans is sent anywhere.",
      principles: [
        "Offline-first architecture", "Data stored on your device", "No cloud tracking", "No account required",
        "No advertisements", "No subscriptions", "No AI-generated financial guesswork",
      ],
      installTitle: "How offline works, honestly",
      install: [
        { t: "Android", d: "The Android release is packaged for offline first launch." },
        { t: "Web app (PWA)", d: "Needs one online visit to cache itself. After that it can work offline." },
        { t: "iPhone & iPad", d: "No App Store app yet. Install the PWA from Safari with Add to Home Screen." },
      ],
      graphic: { device: "Your device", cloud: "Cloud tracking: none", chips: ["Stored locally", "Works offline", "No account", "No ads"] },
    },
    vision: {
      label: "Future vision",
      tag: "A direction, not a roadmap",
      title: "Building a more *informed agricultural future.*",
      intro: "MandiMitra is an independent project, and it is still growing. These are the directions it hopes to move toward — shared as a vision, not as promises or dates.",
      items: [
        { t: "Broader mandi and regional coverage", d: "More markets and more regions, beyond today's reference examples." },
        { t: "More agricultural reference information", d: "Clearer reference material to read alongside every comparison." },
        { t: "Expanded crop coverage", d: "Room for more of the crops farmers actually grow and sell." },
        { t: "Better multilingual accessibility", d: "Simpler wording and more ways to understand it in your own language." },
        { t: "Greater reach among farmers and FPO communities", d: "Tools that reach more farmers and the FPO groups they work with." },
        { t: "More transparent local decision support", d: "Information that stays open to inspect, and close to the people it serves." },
      ],
      disclaimer: "No launch dates, partnerships or confirmed features are implied.",
    },
    about: {
      label: "Open source & about",
      title: "An independent project, *open to everyone.*",
      p1: "MandiMitra is an independent open-source project built by Soham Ghugare.",
      p2: "The motivation is simple: make agricultural decisions easier to understand through transparent information and practical technology — transparent math, stored on the user's own device.",
      p3: "The code is public. Anyone can read it, run it and suggest improvements.",
      name: "Soham Ghugare", role: "Independent open-source builder",
      links: { repo: "View the repository", release: "Android release v1", app: "Open the web app", email: "Email" },
    },
    faq: {
      label: "Questions",
      title: "Quick *answers.*",
      items: [
        { q: "Is MandiMitra really free?", a: "Yes. It is free and open source, with no subscriptions and no advertisements." },
        { q: "Does it need an internet connection?", a: "The Android release is packaged for offline first launch. The web app needs to be loaded online once so it can cache itself; after that it can work offline." },
        { q: "Does it use AI?", a: "No. The comparison is plain, visible arithmetic. There is no AI guesswork." },
        { q: "Where is my data stored?", a: "Checks you save in the tool stay on your own device. There is no account and no cloud tracking." },
        { q: "Is there an iPhone app?", a: "Not a native App Store app. On iPhone and iPad you can install the web app (PWA) from Safari using Add to Home Screen." },
        { q: "Are these live market prices?", a: "No. The figures on this website are reference examples. Actual arrivals, moisture readings, deductions and rates depend on the day and the buyer." },
        { q: "Is this website the app?", a: "No. This website explains MandiMitra. The tool itself is the separate MandiMitra app." },
      ],
    },
    cta: {
      label: "Start here",
      title: "Better decisions begin *before the harvest leaves the farm.*",
      p: "MandiMitra is free, open and built to work where you do. Read the code, try the app, or share it with a farmer who could use a clearer number.",
      btn: "Explore the Open-Source Project", app: "Open the web app", apk: "Android release",
    },
    footer: {
      tagline: "Know your clean cash before loading the tractor.",
      desc: "Free, open-source, offline-first mandi guidance for Telangana's turmeric and paddy farmers.",
      explore: "Explore", project: "Project", contact: "Contact", language: "Language",
      copy: "© 2026 MandiMitra. An independent open-source project by Soham Ghugare.",
      disclaimer: "This website explains MandiMitra. It is not the app, shows no live market data and gives no legal or regulatory advice.",
      credits: "Photography via Pexels contributors. The hero and mandi-yard images are AI-generated illustrations.",
      top: "Back to top",
    },
    alt: {
      hero: "Turmeric rows in red soil with a loaded tractor trailer and rocky hills at sunrise (illustration)",
      yard: "Covered mandi yard with rows of turmeric sacks and a weighing platform (illustration)",
      finger: "A heap of turmeric fingers",
      bulb: "Freshly dug turmeric bulbs and fingers",
      paddyHarvest: "Women harvesting golden paddy in a field",
      grain: "A hand holding freshly threshed paddy grains",
      drying: "Aerial view of a worker raking grain spread out to dry",
      tractor: "A tractor carrying a load along a village road beside green fields",
      porter: "A porter carrying a sack through a busy market street",
      stall: "Sacks of grains and pulses beside a weighing scale at a market stall",
      dig: "Hands holding a freshly dug turmeric plant",
      trailer: "Farmers standing beside a tractor trailer loaded with harvested crop",
      sower: "A farmer working in a paddy nursery beside a water channel",
      mist: "A farmer walking through a misty field at dawn",
    },
  },

  te: {
    meta: {
      title: "మండి మిత్ర — తెలంగాణ రైతులకు ఆఫ్‌లైన్ మండి సమాచారం",
      desc: "తెలంగాణ పసుపు, వరి రైతుల కోసం ఉచిత, ఓపెన్ సోర్స్, ఆఫ్‌లైన్ మండి మార్గదర్శనం. పంటను తరలించే ముందు మండిలో సరుకు రాక, తేమ ప్రమాణాలు, నికరంగా చేతికి వచ్చే మొత్తం పోలికలను తెలుసుకోండి.",
    },
    splash: { sub: "ఆఫ్‌లైన్ మండి సమాచారం" },
    nav: {
      home: "హోమ్", problem: "సమస్య", solution: "మా పరిష్కారం", how: "ఎలా పనిచేస్తుంది", vision: "మా లక్ష్యం", about: "మా గురించి",
      cta: "ప్రారంభించండి", github: "GitHub రిపోజిటరీ", menu: "మెనూ", close: "మూసివేయి", skip: "విషయానికి వెళ్ళండి", lang: "భాష",
      themeLight: "లైట్ మోడ్‌కు మార్చండి", themeDark: "డార్క్ మోడ్‌కు మార్చండి",
      primary: "ప్రధాన నావిగేషన్", mobile: "మొబైల్ నావిగేషన్",
    },
    hero: {
      eyebrow: "ఉచితం · ఓపెన్ సోర్స్ · ఆఫ్‌లైన్ · AI ఊహలు లేవు",
      title: "ట్రాక్టర్ లోడ్ చేసే ముందే *మీ చేతికొచ్చే సొమ్ము తెలుసుకోండి.*",
      sub: "తెలంగాణ పసుపు, వరి రైతులు పంట పొలం దాటకముందే మండిలో సరుకు రాక, తేమ కోతలు, నికరంగా చేతికి వచ్చే మొత్తం పోలికలను అర్థం చేసుకోవడానికి మండి మిత్ర సహాయపడుతుంది.",
      cta1: "ప్రారంభించండి", cta2: "ఎలా పనిచేస్తుందో చూడండి", scroll: "కిందికి",
      meta1: "తెలంగాణ", meta2: "పసుపు · వరి",
      caption: "తెలంగాణ పసుపు పొలానికి ఉదాహరణ చిత్రం",
    },
    trust: {
      label: "ధృవీకరించిన ప్రాజెక్ట్ వివరాలు",
      items: [
        { k: "ఉచితం", t: "ఉచితం & ఓపెన్ సోర్స్", d: "ధర లేదు, చందా లేదు. కోడ్ GitHub లో అందరికీ అందుబాటులో ఉంది." },
        { k: "ఆఫ్‌లైన్", t: "ఆఫ్‌లైన్‌కు ప్రాధాన్యం", d: "నెట్‌వర్క్ లేకపోయినా పనిచేసేలా రూపొందించబడింది." },
        { k: "3", t: "మూడు భాషలు", d: "ఇంగ్లీష్, తెలుగు, హిందీ — మొత్తం టూల్‌లో." },
        { k: "206", t: "ఉన్న మార్కెట్ రికార్డులు", d: "33 జిల్లాల్లోని తెలంగాణ మండి/APMC రికార్డులు." },
      ],
    },
    problem: {
      label: "సమస్య",
      title: "మండి ధర అంటే *మీ చేతికొచ్చే సొమ్ము కాదు.*",
      intro: "చెప్పిన ధర కేవలం మొదటి అడుగు. చేతికి ఎంత వస్తుందో తెలియాలంటే చిన్న చిన్న ఖర్చులు, కోతలు లెక్కలోకి రావాలి — వాటిలో చాలావరకు ట్రాక్టర్ రోడ్డెక్కాకే తెలుస్తాయి.",
      items: [
        { tag: "యార్డు రద్దీ", t: "సరుకు రాక అనిశ్చితి", d: "ఒకే రోజు చాలా ట్రాక్టర్లు యార్డుకు వస్తే వరుసలు పెరుగుతాయి, ఎదురుచూపు సమయమూ పెరుగుతుంది. బయలుదేరే ముందు ఆ ఒత్తిడి రైతుకు చాలాసార్లు తెలియదు." },
        { tag: "తేమ", t: "తేమ కోతలు", d: "ప్రమాణ పరిమితి కంటే తేమ ఎక్కువైతే బరువులో కోత పడవచ్చు. ప్రమాణ పరిమితి, వ్యాపారి విధించే కోత ఒకటే కాకపోవచ్చు." },
        { tag: "రవాణా & హమాలీ", t: "రవాణా, హమాలీ ఖర్చులు", d: "వాహన కిరాయి, హమాలీ (ఎత్తడం, దించడం ఖర్చు) ట్రిప్పుకు, బస్తాకు లెక్కవుతాయి. అవి చివరి మొత్తం నుంచే తగ్గుతాయి." },
        { tag: "మార్కెట్ మార్గాలు", t: "మార్కెట్ ఎంపిక అనిశ్చితి", d: "మండి, సబ్-మార్కెట్, FPO — చెప్పిన ధర ఒకేలా కనిపించినా, ఒక్కోదాంట్లో చేతికి వచ్చే మొత్తం వేర్వేరుగా ఉండవచ్చు." },
      ],
      water: {
        title: "చిన్న కోతలు ఎలా కలుస్తాయి",
        sub: "సరళీకరించిన చిత్రం. ఉదాహరణ మాత్రమే — ఇవి నిజమైన ధరలు లేదా సాధారణ మొత్తాలు కావు.",
        bars: ["చెప్పిన విలువ", "తేమ", "రవాణా", "హమాలీ", "చేతికి"],
      },
      closing: "అసలు సమస్య: బయలుదేరే ముందు ఉండే అనిశ్చితి.",
    },
    solution: {
      label: "మా పరిష్కారం",
      badge: "లోడ్ చేసే ముందు",
      title: "స్పష్టమైన నిర్ణయం *ప్రయాణానికి ముందే మొదలవుతుంది.*",
      p1: "యార్డులో ఎంత రద్దీ, సరుకు తేమ ఎంత, ఖర్చులు పోను ఎంత మిగులుతుంది, ఏ మార్కెట్ మేలు — ఇవన్నీ రైతు వేర్వేరుగా ఆలోచించాల్సి వస్తుంది. మండి మిత్ర వీటిని పంట లోడ్ చేసే ముందే ఒకే పారదర్శక, దశలవారీ పరిశీలనలోకి తెస్తుంది.",
      p2: "ఇది నిర్ణీత పద్ధతిలో పనిచేస్తుంది: ఒకే వివరాలు ఇస్తే ఒకే ఫలితం, లెక్క కళ్ళ ముందే. AI ఊహలు లేవు, దాచిన స్కోరింగ్ లేదు.",
      stages: [
        { t: "మార్కెట్ సలహా", d: "యార్డులో ఎంత రద్దీ ఉంటుంది?" },
        { t: "తేమ పరిశీలన", d: "తేమ వల్ల ఎంత కోత?" },
        { t: "నికర పోలిక", d: "ఏ మార్గంలో చేతికి ఎక్కువ?" },
        { t: "ఆఫ్‌లైన్ డైరెక్టరీ", d: "ఏ మార్కెట్లు, ఇంతకుముందు ఏం చూశాను?" },
      ],
      final: "ఒకే పారదర్శక నిర్ణయం",
      note: "పొలం నుంచి ట్రాక్టర్ బయలుదేరే ముందు",
    },
    how: {
      label: "ఎలా పనిచేస్తుంది",
      title: "నాలుగు దశలు. *ఒకే స్పష్టమైన చిత్రం.*",
      intro: "ప్రతి దశ ఒక ఆచరణాత్మక ప్రశ్నకు జవాబిస్తుంది. అన్నీ కలిసి ఊహల స్థానంలో స్పష్టమైన పోలికను ఇస్తాయి — ప్రయాణం మొదలయ్యే ముందే.",
      step: "దశ",
      nodes: ["సలహా", "తేమ", "నికరం", "డైరెక్టరీ"],
      steps: [
        {
          t: "మార్కెట్ సలహా", lead: "యార్డులో ఎంత రద్దీ ఉండొచ్చో తెలుసుకోండి.",
          d: "పసుపు ఫింగర్, పసుపు బల్బ్, వరి గ్రేడ్-A పంటలకు సాధారణ, మధ్యస్థ, అధిక రాక పరిస్థితులను చూడండి — త్వరగా కొనుగోళ్లు జరుగుతాయా, లేక పొడవైన వరుసలా అనేది అంచనా వేయవచ్చు.",
          bullets: ["సాధారణ, మధ్యస్థ, అధిక రాక పరిస్థితులు", "పంట వారీగా పనిచేస్తుంది"],
          note: "సుమారు 4,600, 7,450, 12,800 బస్తాల పరిస్థితులు టూల్‌లో ఉన్న ఉదాహరణ సూచనలు మాత్రమే. ఇవి ప్రస్తుత మార్కెట్ రాకలు కావు.",
        },
        {
          t: "తేమ పరిశీలన", lead: "మీ సరుకుకు తేమ అంటే ఏమిటో తెలుసుకోండి.",
          d: "పంట ప్రమాణాన్ని బట్టి తేమ ప్రమాణ పరిమితులు 12% నుంచి 14% వరకు ఉంటాయి. ఈ పరిమితులను, చేత్తో చూసే స్నాప్ టెస్ట్ సూచనలను వ్యాపారి కోత పక్కన ఉంచి చూపిస్తుంది — తేడా సులభంగా అర్థమవుతుంది.",
          bullets: ["పంటను బట్టి 12%–14% ప్రమాణ పరిమితులు", "చేత్తో తనిఖీ చేయగల స్నాప్ టెస్ట్ సూచనలు", "ప్రమాణ పరిమితి vs వ్యాపారి కోత"],
          note: "సంఖ్యలను అర్థం చేసుకోవడానికి ఇది సమాచారం మాత్రమే. ఇది న్యాయపరమైన లేదా నియమావళి సలహా కాదు.",
        },
        {
          t: "నికర చేతికొచ్చే పోలిక", lead: "చెప్పిన ధర కాదు, మిగిలేది పోల్చండి.",
          d: "చెప్పిన ధర ఒక్క లైన్ మాత్రమే. మండి మిత్ర వాహన కిరాయి, హమాలీ ఖర్చులు, కోతలను లెక్కలోకి తీసుకుని, అందుబాటులో ఉన్న మార్గాలను పక్కపక్కనే పోలుస్తుంది.",
          bullets: ["నిజామాబాద్ APMC", "ఆర్మూర్ సబ్-మార్కెట్", "పల్లికొండ FPO"],
          note: "మార్గాల పేర్లు టూల్‌లో ఉపయోగించిన ఉదాహరణలు మాత్రమే — ప్రస్తుత ధరలు లేదా లభ్యత కాదు.",
        },
        {
          t: "ఆఫ్‌లైన్ డైరెక్టరీ & స్థానిక చరిత్ర", lead: "మార్కెట్ సమాచారాన్ని మీ జేబులోనే ఉంచుకోండి.",
          d: "33 జిల్లాల్లోని 206 తెలంగాణ మండి/APMC రికార్డులు టూల్‌తో పాటే ఉంటాయి. బయలుదేరే ముందు చేసిన ప్రతి పరిశీలన మీ సొంత ఫోన్‌లోనే నిల్వ అవుతుంది — ఖాతా, ఇంటర్నెట్ లేకుండానే తిరిగి చూసుకోవచ్చు.",
          bullets: ["206 రికార్డులు · 33 జిల్లాలు", "చరిత్ర పరికరంలోనే నిల్వ"],
          note: "టూల్ తన చరిత్రను పరికరంలోని బ్రౌజర్ నిల్వలో (IndexedDB) ఉంచుతుంది. ఈ వెబ్‌సైట్ మీ భాష, థీమ్ ఎంపికను మాత్రమే గుర్తుంచుకుంటుంది.",
        },
      ],
      art: {
        a1: { cap: "ఉదాహరణ సూచన పరిస్థితులు", normal: "సాధారణ", moderate: "మధ్యస్థ", heavy: "అధిక", unit: "బస్తాలు" },
        a2: { ruler: "తేమ", ref: "ప్రమాణ పరిమితి", trader: "వ్యాపారి కోత", differ: "భిన్నం కావచ్చు", snap: "స్నాప్ టెస్ట్" },
        a3: { net: "చేతికొచ్చేది", ded: "రవాణా · హమాలీ · కోతలు", chA: "నిజామాబాద్", chB: "ఆర్మూర్", chC: "పల్లికొండ", cap: "ఆకారం మాత్రమే — నిజమైన ధరలు కావు" },
        a4: { head: "206 రికార్డులు · 33 జిల్లాలు", local: "ఈ పరికరంలో నిల్వ" },
      },
    },
    needs: {
      label: "నిజమైన అవసరాల ఆధారంగా",
      title: "తెలంగాణ *పంటలు, యార్డుల కోసం* రూపొందింది.",
      intro: "మండి మిత్ర తన మొదటి వినియోగదారులున్న చోట ప్రారంభమైంది: నిజామాబాద్ చుట్టుపక్కల పసుపు, వరి రైతులు. ఇవి ప్రస్తుత సూచన పంటలు, మార్కెట్లు — ఇది ఆరంభం మాత్రమే, పరిమితి కాదు.",
      cropsLabel: "సూచన పంటలు",
      crops: [
        { t: "పసుపు ఫింగర్", d: "పొడవైన, సన్నని కొమ్ములు — ఫింగర్‌గా అమ్ముతారు." },
        { t: "పసుపు బల్బ్", d: "గుండ్రని తల్లి గడ్డలు — విడిగా గ్రేడ్ చేస్తారు." },
        { t: "వరి గ్రేడ్-A", d: "గ్రేడ్ ప్రకారం అమ్మే వరి ధాన్యం." },
      ],
      marketsLabel: "పోలికలో ఉన్న సూచన మార్కెట్లు",
      markets: [
        { t: "నిజామాబాద్ APMC", d: "వ్యవసాయ మార్కెట్ కమిటీ యార్డు." },
        { t: "ఆర్మూర్ సబ్-మార్కెట్", d: "నిజామాబాద్ జిల్లాలోని సబ్-మార్కెట్." },
        { t: "పల్లికొండ FPO", d: "రైతు ఉత్పత్తిదారుల సంస్థ (FPO) మార్గం." },
      ],
      note: "ఇవి ఉదాహరణలు మాత్రమే. ఇవే ఏకైక పంటలు, మార్కెట్లు కావు; ప్రస్తుత ధరలు కావు; లభ్యత హామీ కూడా కాదు.",
      coverage: "206 రికార్డులు · 33 జిల్లాలు",
    },
    offline: {
      label: "డిజైన్‌లోనే ఆఫ్‌లైన్. సూత్రంగా గోప్యత.",
      title: "ఉపయోగకరమైన సమాచారం *ఎప్పుడూ ఇంటర్నెట్ మీద ఆధారపడకూడదు.*",
      p: "పల్లెల్లో సిగ్నల్ వస్తుంది, పోతుంది. టూల్, దాని సమాచారం మీ పరికరంలోనే ఉండేలా మండి మిత్ర రూపొందింది — మీ సరుకు, మీ మండి, మీ ప్రణాళికల గురించి ఏదీ ఎక్కడికీ పంపబడదు.",
      principles: [
        "ఆఫ్‌లైన్‌కు ప్రాధాన్యమిచ్చే నిర్మాణం", "సమాచారం మీ పరికరంలోనే నిల్వ", "క్లౌడ్ ట్రాకింగ్ లేదు", "ఖాతా అవసరం లేదు",
        "ప్రకటనలు లేవు", "చందాలు లేవు", "AI ఊహాజనిత ఆర్థిక సలహా లేదు",
      ],
      installTitle: "ఆఫ్‌లైన్ ఎలా పనిచేస్తుందో నిజాయితీగా",
      install: [
        { t: "ఆండ్రాయిడ్", d: "ఆండ్రాయిడ్ విడుదల మొదటిసారే ఆఫ్‌లైన్‌లో తెరుచుకునేలా ప్యాక్ చేయబడింది." },
        { t: "వెబ్ యాప్ (PWA)", d: "ఒకసారి ఆన్‌లైన్‌లో తెరిచి క్యాష్ చేసుకోవాలి. ఆ తర్వాత ఆఫ్‌లైన్‌లో పనిచేస్తుంది." },
        { t: "ఐఫోన్ & ఐప్యాడ్", d: "ఇంకా App Store యాప్ లేదు. Safari లో ‘Add to Home Screen’ ద్వారా PWA ఇన్‌స్టాల్ చేసుకోండి." },
      ],
      graphic: { device: "మీ పరికరం", cloud: "క్లౌడ్ ట్రాకింగ్: లేదు", chips: ["స్థానికంగా నిల్వ", "ఆఫ్‌లైన్‌లో పని", "ఖాతా లేదు", "ప్రకటనలు లేవు"] },
    },
    vision: {
      label: "భవిష్యత్ లక్ష్యం",
      tag: "దిశ మాత్రమే, రోడ్‌మ్యాప్ కాదు",
      title: "మరింత *సమాచారవంతమైన వ్యవసాయ భవిష్యత్తు* నిర్మిద్దాం.",
      intro: "మండి మిత్ర ఒక స్వతంత్ర ప్రాజెక్ట్, ఇంకా ఎదుగుతోంది. ఇవి అది ముందుకు సాగాలనుకునే దిశలు — లక్ష్యంగా పంచుకుంటున్నాం, హామీలుగా లేదా తేదీలుగా కాదు.",
      items: [
        { t: "విస్తృత మండి, ప్రాంతీయ కవరేజీ", d: "ఈనాటి సూచన ఉదాహరణలకు మించి మరిన్ని మార్కెట్లు, మరిన్ని ప్రాంతాలు." },
        { t: "మరింత వ్యవసాయ సూచన సమాచారం", d: "ప్రతి పోలికతో పాటు చదవడానికి స్పష్టమైన సూచన సమాచారం." },
        { t: "మరిన్ని పంటలకు విస్తరణ", d: "రైతులు నిజంగా పండించి అమ్మే మరిన్ని పంటలకు చోటు." },
        { t: "మెరుగైన బహుభాషా అందుబాటు", d: "సులభమైన పదాలు, మీ సొంత భాషలో అర్థం చేసుకునే మరిన్ని మార్గాలు." },
        { t: "రైతులు, FPO సముదాయాల్లో మరింత చేరువ", d: "మరింత మంది రైతులకు, వారితో పనిచేసే FPO సమూహాలకు చేరే సాధనాలు." },
        { t: "మరింత పారదర్శక స్థానిక నిర్ణయ సహాయం", d: "ఎవరైనా పరిశీలించగల, వినియోగదారులకు దగ్గరగా ఉండే సమాచారం." },
      ],
      disclaimer: "ప్రారంభ తేదీలు, భాగస్వామ్యాలు, నిర్ధారిత ఫీచర్లు ఏవీ సూచించబడలేదు.",
    },
    about: {
      label: "ఓపెన్ సోర్స్ & మా గురించి",
      title: "స్వతంత్ర ప్రాజెక్ట్, *అందరికీ తెరిచే ఉంది.*",
      p1: "మండి మిత్ర సోహమ్ ఘుగారే రూపొందించిన స్వతంత్ర ఓపెన్ సోర్స్ ప్రాజెక్ట్.",
      p2: "ఉద్దేశం సరళం: పారదర్శక సమాచారం, ఆచరణాత్మక సాంకేతికతతో వ్యవసాయ నిర్ణయాలను సులభంగా అర్థమయ్యేలా చేయడం — పారదర్శకమైన లెక్క, వినియోగదారుని సొంత పరికరంలోనే నిల్వ.",
      p3: "కోడ్ బహిరంగంగా ఉంది. ఎవరైనా చదవవచ్చు, నడపవచ్చు, మెరుగుదలలు సూచించవచ్చు.",
      name: "సోహమ్ ఘుగారే", role: "స్వతంత్ర ఓపెన్ సోర్స్ డెవలపర్",
      links: { repo: "రిపోజిటరీ చూడండి", release: "ఆండ్రాయిడ్ విడుదల v1", app: "వెబ్ యాప్ తెరవండి", email: "ఇమెయిల్" },
    },
    faq: {
      label: "ప్రశ్నలు",
      title: "త్వరిత *జవాబులు.*",
      items: [
        { q: "మండి మిత్ర నిజంగా ఉచితమా?", a: "అవును. ఇది ఉచితం, ఓపెన్ సోర్స్. చందాలు, ప్రకటనలు లేవు." },
        { q: "ఇంటర్నెట్ అవసరమా?", a: "ఆండ్రాయిడ్ విడుదల మొదటిసారే ఆఫ్‌లైన్‌లో తెరుచుకునేలా ప్యాక్ చేయబడింది. వెబ్ యాప్‌ను ఒకసారి ఆన్‌లైన్‌లో తెరిచి క్యాష్ చేసుకోవాలి; ఆ తర్వాత ఆఫ్‌లైన్‌లో పనిచేస్తుంది." },
        { q: "ఇందులో AI ఉందా?", a: "లేదు. పోలిక సాదా, కనిపించే లెక్కలు మాత్రమే. AI ఊహలు లేవు." },
        { q: "నా సమాచారం ఎక్కడ నిల్వ అవుతుంది?", a: "టూల్‌లో సేవ్ చేసిన పరిశీలనలు మీ సొంత పరికరంలోనే ఉంటాయి. ఖాతా లేదు, క్లౌడ్ ట్రాకింగ్ లేదు." },
        { q: "ఐఫోన్ యాప్ ఉందా?", a: "App Store నేటివ్ యాప్ లేదు. ఐఫోన్, ఐప్యాడ్‌లో Safari లో ‘Add to Home Screen’ ఉపయోగించి వెబ్ యాప్ (PWA) ఇన్‌స్టాల్ చేసుకోవచ్చు." },
        { q: "ఇవి ప్రస్తుత మార్కెట్ ధరలా?", a: "కాదు. ఈ వెబ్‌సైట్‌లోని సంఖ్యలు ఉదాహరణలు మాత్రమే. నిజమైన రాకలు, తేమ కొలతలు, కోతలు, ధరలు రోజును, కొనుగోలుదారును బట్టి మారతాయి." },
        { q: "ఈ వెబ్‌సైట్ యాపేనా?", a: "కాదు. ఈ వెబ్‌సైట్ మండి మిత్రను వివరిస్తుంది. టూల్ వేరుగా ఉన్న మండి మిత్ర యాప్." },
      ],
    },
    cta: {
      label: "ఇక్కడ ప్రారంభించండి",
      title: "మంచి నిర్ణయాలు *పంట పొలం దాటకముందే మొదలవుతాయి.*",
      p: "మండి మిత్ర ఉచితం, తెరిచినది, మీరు ఉన్న చోటే పనిచేసేలా రూపొందింది. కోడ్ చదవండి, యాప్ ప్రయత్నించండి, స్పష్టమైన లెక్క అవసరమైన రైతుకు పంచుకోండి.",
      btn: "ఓపెన్ సోర్స్ ప్రాజెక్ట్ చూడండి", app: "వెబ్ యాప్ తెరవండి", apk: "ఆండ్రాయిడ్ విడుదల",
    },
    footer: {
      tagline: "ట్రాక్టర్ లోడ్ చేసే ముందే మీ చేతికొచ్చే సొమ్ము తెలుసుకోండి.",
      desc: "తెలంగాణ పసుపు, వరి రైతుల కోసం ఉచిత, ఓపెన్ సోర్స్, ఆఫ్‌లైన్ మండి మార్గదర్శనం.",
      explore: "అన్వేషించండి", project: "ప్రాజెక్ట్", contact: "సంప్రదించండి", language: "భాష",
      copy: "© 2026 మండి మిత్ర. సోహమ్ ఘుగారే రూపొందించిన స్వతంత్ర ఓపెన్ సోర్స్ ప్రాజెక్ట్.",
      disclaimer: "ఈ వెబ్‌సైట్ మండి మిత్రను వివరిస్తుంది. ఇది యాప్ కాదు, ప్రస్తుత మార్కెట్ సమాచారం చూపదు, న్యాయపరమైన లేదా నియమావళి సలహా ఇవ్వదు.",
      credits: "ఛాయాచిత్రాలు Pexels కళాకారుల నుంచి. హీరో, మండి యార్డు చిత్రాలు AI సృష్టించిన ఉదాహరణలు.",
      top: "పైకి",
    },
    alt: {
      hero: "సూర్యోదయ వేళ ఎర్రమట్టిలో పసుపు వరుసలు, లోడ్ ఉన్న ట్రాక్టర్ ట్రాలీ, రాతి కొండలు (ఉదాహరణ చిత్రం)",
      yard: "పసుపు బస్తాల వరుసలు, తూకం వేదికతో కప్పబడిన మండి యార్డు (ఉదాహరణ చిత్రం)",
      finger: "పసుపు ఫింగర్ల రాశి",
      bulb: "కొత్తగా తవ్విన పసుపు బల్బులు, ఫింగర్లు",
      paddyHarvest: "పొలంలో బంగారు వరి కోస్తున్న మహిళలు",
      grain: "కొత్తగా నూర్చిన వడ్లను పట్టుకున్న చేయి",
      drying: "ఆరబెట్టిన ధాన్యాన్ని తిప్పుతున్న కార్మికుడి పై నుంచి దృశ్యం",
      tractor: "పచ్చని పొలాల పక్కన పల్లె రోడ్డుపై లోడ్‌తో వెళ్తున్న ట్రాక్టర్",
      porter: "రద్దీ మార్కెట్ వీధిలో బస్తా మోస్తున్న హమాలీ",
      stall: "మార్కెట్ దుకాణంలో తూకం యంత్రం పక్కన ధాన్యాలు, పప్పుల బస్తాలు",
      dig: "కొత్తగా తవ్విన పసుపు మొక్కను పట్టుకున్న చేతులు",
      trailer: "పంట నింపిన ట్రాక్టర్ ట్రాలీ పక్కన నిలబడిన రైతులు",
      sower: "నీటి కాలువ పక్కన వరి నారుమడిలో పని చేస్తున్న రైతు",
      mist: "ఉదయపు పొగమంచులో పొలంలో నడుస్తున్న రైతు",
    },
  },

  hi: {
    meta: {
      title: "मंडीमित्र — तेलंगाना के किसानों के लिए ऑफ़लाइन मंडी जानकारी",
      desc: "तेलंगाना के हल्दी और धान किसानों के लिए मुफ़्त, ओपन-सोर्स, ऑफ़लाइन-फ़र्स्ट मंडी मार्गदर्शन। फसल ले जाने से पहले मंडी की आवक, नमी के मानक और हाथ में आने वाली शुद्ध रकम की तुलना समझें।",
    },
    splash: { sub: "ऑफ़लाइन मंडी जानकारी" },
    nav: {
      home: "होम", problem: "समस्या", solution: "हमारा समाधान", how: "कैसे काम करता है", vision: "हमारा विज़न", about: "परिचय",
      cta: "शुरू करें", github: "GitHub रिपॉज़िटरी", menu: "मेनू", close: "बंद करें", skip: "मुख्य सामग्री पर जाएँ", lang: "भाषा",
      themeLight: "लाइट मोड चालू करें", themeDark: "डार्क मोड चालू करें",
      primary: "मुख्य नेविगेशन", mobile: "मोबाइल नेविगेशन",
    },
    hero: {
      eyebrow: "मुफ़्त · ओपन सोर्स · ऑफ़लाइन-फ़र्स्ट · AI अंदाज़ा नहीं",
      title: "ट्रैक्टर लादने से पहले *जानिए हाथ में कितनी साफ़ रकम आएगी।*",
      sub: "मंडीमित्र तेलंगाना के हल्दी और धान किसानों को फसल खेत से निकलने से पहले मंडी की आवक, नमी की कटौती और हाथ में आने वाली शुद्ध रकम की तुलना समझने में मदद करता है।",
      cta1: "शुरू करें", cta2: "जानिए कैसे काम करता है", scroll: "नीचे",
      meta1: "तेलंगाना", meta2: "हल्दी · धान",
      caption: "तेलंगाना के हल्दी खेत का उदाहरण चित्र",
    },
    trust: {
      label: "पुष्ट प्रोजेक्ट तथ्य",
      items: [
        { k: "मुफ़्त", t: "मुफ़्त और ओपन सोर्स", d: "न कीमत, न सब्सक्रिप्शन। कोड GitHub पर सबके लिए खुला है।" },
        { k: "ऑफ़लाइन", t: "ऑफ़लाइन-फ़र्स्ट डिज़ाइन", d: "नेटवर्क न हो तब भी काम करने के लिए बनाया गया।" },
        { k: "3", t: "तीन भाषाएँ", d: "पूरे टूल में अंग्रेज़ी, తెలుగు और हिन्दी।" },
        { k: "206", t: "शामिल मंडी रिकॉर्ड", d: "33 जिलों के तेलंगाना मंडी/APMC रिकॉर्ड।" },
      ],
    },
    problem: {
      label: "समस्या",
      title: "मंडी का भाव *वह रकम नहीं जो घर आती है।*",
      intro: "बताया गया भाव सिर्फ़ शुरुआत है। हाथ में कितना आएगा, यह जानने के लिए कई छोटी बातें गिननी पड़ती हैं — और उनमें से ज़्यादातर तब पता चलती हैं जब ट्रैक्टर सड़क पर निकल चुका होता है।",
      items: [
        { tag: "यार्ड का दबाव", t: "आवक की अनिश्चितता", d: "एक ही दिन बहुत ट्रैक्टर यार्ड पहुँचें तो कतारें लंबी होती हैं और इंतज़ार भी। निकलने से पहले किसान को अक्सर यह दबाव पता नहीं होता।" },
        { tag: "नमी", t: "नमी की कटौती", d: "नमी मानक सीमा से ऊपर निकले तो वज़न में कटौती हो सकती है। मानक सीमा और व्यापारी की कटौती हमेशा एक जैसी नहीं होती।" },
        { tag: "भाड़ा और हम्माली", t: "भाड़े और हम्माली का खर्च", d: "गाड़ी का भाड़ा और हम्माली (चढ़ाई-उतराई का खर्च) हर फेरे और हर बोरी पर लगता है। यह अंतिम रकम में से ही कटता है।" },
        { tag: "मंडी के रास्ते", t: "मंडी चुनने की अनिश्चितता", d: "मंडी, उप-मंडी और FPO — भाव एक जैसा दिखे तब भी हर जगह हाथ में आने वाली रकम अलग हो सकती है।" },
      ],
      water: {
        title: "छोटी कटौतियाँ कैसे जुड़ती हैं",
        sub: "सरल चित्र। केवल उदाहरण — ये असली भाव या सामान्य रकम नहीं हैं।",
        bars: ["बताया भाव", "नमी", "भाड़ा", "हम्माली", "हाथ में"],
      },
      closing: "असल समस्या है: निकलने से पहले की अनिश्चितता।",
    },
    solution: {
      label: "हमारा समाधान",
      badge: "लादने से पहले",
      title: "साफ़ फ़ैसला *सफ़र से पहले शुरू होता है।*",
      p1: "यार्ड में कितनी भीड़ होगी, उपज कितनी सूखी है, खर्च के बाद क्या बचेगा, कौन-सी मंडी ठीक रहेगी — किसान को ये सवाल अक्सर अलग-अलग सोचने पड़ते हैं। मंडीमित्र इन्हें फसल लादने से पहले एक पारदर्शी, चरण-दर-चरण जाँच में ले आता है।",
      p2: "यह तय नियमों पर चलता है: वही जानकारी, वही नतीजा, और हिसाब सामने दिखता है। न AI अंदाज़ा, न छिपा स्कोर।",
      stages: [
        { t: "मार्केट एडवाइज़री", d: "यार्ड में कितनी भीड़ होगी?" },
        { t: "नमी जाँच", d: "नमी से कितनी कटौती?" },
        { t: "शुद्ध तुलना", d: "किस रास्ते से हाथ में ज़्यादा?" },
        { t: "ऑफ़लाइन डायरेक्टरी", d: "कौन-सी मंडियाँ, और पहले क्या जाँचा?" },
      ],
      final: "एक पारदर्शी फ़ैसला",
      note: "खेत से ट्रैक्टर निकलने से पहले",
    },
    how: {
      label: "कैसे काम करता है",
      title: "चार चरण। *एक साफ़ तस्वीर।*",
      intro: "हर चरण एक व्यावहारिक सवाल का जवाब देता है। साथ मिलकर ये अंदाज़े की जगह साफ़ तुलना देते हैं — सफ़र शुरू होने से पहले।",
      step: "चरण",
      nodes: ["एडवाइज़री", "नमी", "शुद्ध", "डायरेक्टरी"],
      steps: [
        {
          t: "मार्केट एडवाइज़री", lead: "जानिए यार्ड में कितनी भीड़ हो सकती है।",
          d: "हल्दी फिंगर, हल्दी बल्ब और धान ग्रेड-A के लिए सामान्य, मध्यम और भारी आवक की स्थितियाँ देखिए, ताकि पता रहे कि खरीदारी जल्दी होगी या लंबी कतार मिलेगी।",
          bullets: ["सामान्य, मध्यम और भारी आवक की स्थितियाँ", "फसल के हिसाब से काम करता है"],
          note: "लगभग 4,600, 7,450 और 12,800 बोरियों वाली स्थितियाँ टूल में शामिल उदाहरण-संदर्भ हैं। ये बाज़ार की ताज़ा आवक नहीं हैं।",
        },
        {
          t: "नमी जाँच", lead: "समझिए कि आपकी उपज के लिए नमी का क्या मतलब है।",
          d: "फसल के मानक के अनुसार नमी की संदर्भ सीमा 12% से 14% तक होती है। यह जाँच इन सीमाओं और हाथ से परखे जाने वाले स्नैप टेस्ट संकेतों को व्यापारी की कटौती के बगल में रखती है, ताकि फ़र्क़ समझना आसान हो।",
          bullets: ["फसल के अनुसार 12%–14% संदर्भ सीमा", "हाथ से जाँचे जा सकने वाले स्नैप टेस्ट संकेत", "संदर्भ सीमा बनाम व्यापारी की कटौती"],
          note: "यह आँकड़े समझने में मदद करने वाली जानकारी है। यह कानूनी या नियामक सलाह नहीं है।",
        },
        {
          t: "शुद्ध हाथ-में-आने वाली तुलना", lead: "भाव नहीं, बचने वाली रकम की तुलना कीजिए।",
          d: "बताया गया भाव सिर्फ़ एक पंक्ति है। मंडीमित्र गाड़ी का भाड़ा, हम्माली का खर्च और कटौतियाँ गिनकर उपलब्ध रास्तों की आमने-सामने तुलना करता है।",
          bullets: ["निज़ामाबाद APMC", "आर्मूर उप-मंडी", "पल्लीकोंडा FPO"],
          note: "रास्तों के नाम टूल में इस्तेमाल हुए उदाहरण हैं — ताज़ा भाव या उपलब्धता नहीं।",
        },
        {
          t: "ऑफ़लाइन डायरेक्टरी और स्थानीय इतिहास", lead: "मंडी की जानकारी अपनी जेब में रखिए।",
          d: "33 जिलों के 206 तेलंगाना मंडी/APMC रिकॉर्ड टूल के साथ ही आते हैं। निकलने से पहले की हर जाँच आपके अपने फ़ोन में सहेजी जाती है — बिना खाते और बिना इंटरनेट के दोबारा देख सकते हैं।",
          bullets: ["206 रिकॉर्ड · 33 जिले", "इतिहास डिवाइस पर ही सहेजा जाता है"],
          note: "टूल इतिहास को डिवाइस के अपने ब्राउज़र स्टोरेज (IndexedDB) में रखता है। यह वेबसाइट केवल आपकी भाषा और थीम की पसंद याद रखती है।",
        },
      ],
      art: {
        a1: { cap: "उदाहरण-संदर्भ स्थितियाँ", normal: "सामान्य", moderate: "मध्यम", heavy: "भारी", unit: "बोरियाँ" },
        a2: { ruler: "नमी", ref: "संदर्भ सीमा", trader: "व्यापारी कटौती", differ: "अलग हो सकती है", snap: "स्नैप टेस्ट" },
        a3: { net: "हाथ में आने वाला", ded: "भाड़ा · हम्माली · कटौती", chA: "निज़ामाबाद", chB: "आर्मूर", chC: "पल्लीकोंडा", cap: "सिर्फ़ आकार — असली भाव नहीं" },
        a4: { head: "206 रिकॉर्ड · 33 जिले", local: "इस डिवाइस पर सहेजा" },
      },
    },
    needs: {
      label: "असली ज़रूरतों पर आधारित",
      title: "तेलंगाना की *फसलों और मंडियों* के लिए बना।",
      intro: "मंडीमित्र वहीं से शुरू हुआ जहाँ इसके पहले उपयोगकर्ता हैं: निज़ामाबाद के आसपास के हल्दी और धान किसान। ये इसकी मौजूदा संदर्भ फसलें और मंडियाँ हैं — शुरुआत हैं, सीमा नहीं।",
      cropsLabel: "संदर्भ फसलें",
      crops: [
        { t: "हल्दी फिंगर", d: "लंबी, पतली गाँठें — फिंगर के रूप में बिकती हैं।" },
        { t: "हल्दी बल्ब", d: "गोल मातृ-गाँठें — अलग से ग्रेड होती हैं।" },
        { t: "धान ग्रेड-A", d: "ग्रेड के अनुसार बिकने वाला धान।" },
      ],
      marketsLabel: "तुलना में शामिल संदर्भ मंडियाँ",
      markets: [
        { t: "निज़ामाबाद APMC", d: "कृषि उपज मंडी समिति का यार्ड।" },
        { t: "आर्मूर उप-मंडी", d: "निज़ामाबाद जिले की एक उप-मंडी।" },
        { t: "पल्लीकोंडा FPO", d: "किसान उत्पादक संगठन (FPO) का रास्ता।" },
      ],
      note: "ये केवल उदाहरण हैं। यही एकमात्र फसलें या मंडियाँ नहीं हैं; ये ताज़ा भाव नहीं हैं; और उपलब्धता का दावा भी नहीं।",
      coverage: "206 रिकॉर्ड · 33 जिले",
    },
    offline: {
      label: "डिज़ाइन से ऑफ़लाइन। सिद्धांत से निजी।",
      title: "काम की जानकारी *हर वक़्त इंटरनेट पर निर्भर नहीं होनी चाहिए।*",
      p: "गाँव में सिग्नल आता-जाता रहता है। मंडीमित्र ऐसे बना है कि टूल और उसका डेटा आपके डिवाइस पर रहे — आपकी उपज, आपकी मंडी या आपकी योजना के बारे में कुछ भी कहीं नहीं भेजा जाता।",
      principles: [
        "ऑफ़लाइन-फ़र्स्ट ढाँचा", "डेटा आपके डिवाइस पर ही", "क्लाउड ट्रैकिंग नहीं", "खाते की ज़रूरत नहीं",
        "कोई विज्ञापन नहीं", "कोई सब्सक्रिप्शन नहीं", "AI से वित्तीय अंदाज़ा नहीं",
      ],
      installTitle: "ऑफ़लाइन कैसे काम करता है, ईमानदारी से",
      install: [
        { t: "Android", d: "Android रिलीज़ पहली बार ही ऑफ़लाइन खुलने के लिए पैक किया गया है।" },
        { t: "वेब ऐप (PWA)", d: "एक बार ऑनलाइन खोलकर कैश करना होता है। उसके बाद ऑफ़लाइन चल सकता है।" },
        { t: "iPhone और iPad", d: "अभी App Store ऐप नहीं है। Safari में ‘Add to Home Screen’ से PWA इंस्टॉल करें।" },
      ],
      graphic: { device: "आपका डिवाइस", cloud: "क्लाउड ट्रैकिंग: नहीं", chips: ["स्थानीय रूप से सहेजा", "ऑफ़लाइन चलता है", "खाता नहीं", "विज्ञापन नहीं"] },
    },
    vision: {
      label: "भविष्य का विज़न",
      tag: "दिशा, रोडमैप नहीं",
      title: "एक *ज़्यादा जानकार कृषि भविष्य* बनाना।",
      intro: "मंडीमित्र एक स्वतंत्र प्रोजेक्ट है और अभी बढ़ रहा है। ये वे दिशाएँ हैं जिनकी ओर यह बढ़ना चाहता है — विज़न के रूप में साझा, वादों या तारीखों के रूप में नहीं।",
      items: [
        { t: "व्यापक मंडी और क्षेत्रीय कवरेज", d: "आज के संदर्भ उदाहरणों से आगे और मंडियाँ, और क्षेत्र।" },
        { t: "ज़्यादा कृषि संदर्भ जानकारी", d: "हर तुलना के साथ पढ़ने के लिए साफ़ संदर्भ सामग्री।" },
        { t: "ज़्यादा फसलों तक विस्तार", d: "उन फसलों के लिए जगह जिन्हें किसान सचमुच उगाते और बेचते हैं।" },
        { t: "बेहतर बहुभाषी पहुँच", d: "आसान शब्द और अपनी भाषा में समझने के ज़्यादा तरीके।" },
        { t: "किसानों और FPO समुदायों तक ज़्यादा पहुँच", d: "ज़्यादा किसानों और उनके साथ काम करने वाले FPO समूहों तक पहुँचने वाले साधन।" },
        { t: "ज़्यादा पारदर्शी स्थानीय निर्णय सहायता", d: "ऐसी जानकारी जिसे कोई भी जाँच सके और जो उपयोगकर्ता के क़रीब रहे।" },
      ],
      disclaimer: "कोई लॉन्च तारीख़, साझेदारी या पक्की सुविधा नहीं बताई गई है।",
    },
    about: {
      label: "ओपन सोर्स और परिचय",
      title: "स्वतंत्र प्रोजेक्ट, *सबके लिए खुला।*",
      p1: "मंडीमित्र सोहम घुगारे द्वारा बनाया गया स्वतंत्र ओपन-सोर्स प्रोजेक्ट है।",
      p2: "मक़सद सीधा है: पारदर्शी जानकारी और व्यावहारिक तकनीक से खेती के फ़ैसले समझना आसान बनाना — पारदर्शी हिसाब, उपयोगकर्ता के अपने डिवाइस पर सहेजा हुआ।",
      p3: "कोड सार्वजनिक है। कोई भी इसे पढ़ सकता है, चला सकता है और सुधार सुझा सकता है।",
      name: "सोहम घुगारे", role: "स्वतंत्र ओपन-सोर्स डेवलपर",
      links: { repo: "रिपॉज़िटरी देखें", release: "Android रिलीज़ v1", app: "वेब ऐप खोलें", email: "ईमेल" },
    },
    faq: {
      label: "सवाल",
      title: "झटपट *जवाब।*",
      items: [
        { q: "क्या मंडीमित्र सचमुच मुफ़्त है?", a: "हाँ। यह मुफ़्त और ओपन सोर्स है। कोई सब्सक्रिप्शन या विज्ञापन नहीं।" },
        { q: "क्या इंटरनेट चाहिए?", a: "Android रिलीज़ पहली बार ही ऑफ़लाइन खुलने के लिए पैक किया गया है। वेब ऐप को एक बार ऑनलाइन खोलकर कैश करना होता है; उसके बाद वह ऑफ़लाइन चल सकता है।" },
        { q: "क्या इसमें AI है?", a: "नहीं। तुलना सीधा, दिखने वाला हिसाब है। AI अंदाज़ा नहीं।" },
        { q: "मेरा डेटा कहाँ सहेजा जाता है?", a: "टूल में सहेजी गई जाँचें आपके अपने डिवाइस पर रहती हैं। न खाता, न क्लाउड ट्रैकिंग।" },
        { q: "क्या iPhone ऐप है?", a: "App Store का नेटिव ऐप नहीं है। iPhone और iPad पर Safari में ‘Add to Home Screen’ से वेब ऐप (PWA) इंस्टॉल किया जा सकता है।" },
        { q: "क्या ये ताज़ा मंडी भाव हैं?", a: "नहीं। इस वेबसाइट के आँकड़े केवल उदाहरण हैं। असल आवक, नमी की रीडिंग, कटौतियाँ और भाव दिन और ख़रीदार पर निर्भर करते हैं।" },
        { q: "क्या यह वेबसाइट ही ऐप है?", a: "नहीं। यह वेबसाइट मंडीमित्र को समझाती है। टूल अलग मंडीमित्र ऐप है।" },
      ],
    },
    cta: {
      label: "यहाँ से शुरू करें",
      title: "बेहतर फ़ैसले *फसल खेत से निकलने से पहले शुरू होते हैं।*",
      p: "मंडीमित्र मुफ़्त है, खुला है और वहीं काम करने के लिए बना है जहाँ आप हैं। कोड पढ़िए, ऐप आज़माइए, या किसी ऐसे किसान को बताइए जिसे साफ़ हिसाब चाहिए।",
      btn: "ओपन-सोर्स प्रोजेक्ट देखें", app: "वेब ऐप खोलें", apk: "Android रिलीज़",
    },
    footer: {
      tagline: "ट्रैक्टर लादने से पहले जानिए हाथ में कितनी साफ़ रकम आएगी।",
      desc: "तेलंगाना के हल्दी और धान किसानों के लिए मुफ़्त, ओपन-सोर्स, ऑफ़लाइन-फ़र्स्ट मंडी मार्गदर्शन।",
      explore: "खोजें", project: "प्रोजेक्ट", contact: "संपर्क", language: "भाषा",
      copy: "© 2026 मंडीमित्र। सोहम घुगारे का स्वतंत्र ओपन-सोर्स प्रोजेक्ट।",
      disclaimer: "यह वेबसाइट मंडीमित्र को समझाती है। यह ऐप नहीं है, ताज़ा बाज़ार जानकारी नहीं दिखाती और कानूनी या नियामक सलाह नहीं देती।",
      credits: "तस्वीरें Pexels के फ़ोटोग्राफ़रों से। हीरो और मंडी-यार्ड की तस्वीरें AI से बने उदाहरण हैं।",
      top: "ऊपर",
    },
    alt: {
      hero: "सूर्योदय के समय लाल मिट्टी में हल्दी की क्यारियाँ, लदी ट्रैक्टर-ट्रॉली और चट्टानी पहाड़ियाँ (उदाहरण चित्र)",
      yard: "हल्दी की बोरियों की क़तारों और तौल मंच वाला ढका हुआ मंडी यार्ड (उदाहरण चित्र)",
      finger: "हल्दी फिंगर का ढेर",
      bulb: "ताज़ा खोदे गए हल्दी बल्ब और फिंगर",
      paddyHarvest: "खेत में सुनहरा धान काटती महिलाएँ",
      grain: "ताज़ा झाड़े गए धान के दाने हाथ में",
      drying: "सूखने के लिए फैलाए अनाज को पलटते मज़दूर का ऊपर से दृश्य",
      tractor: "हरे खेतों के पास गाँव की सड़क पर माल लादे जाता ट्रैक्टर",
      porter: "भीड़ भरे बाज़ार की गली में बोरी ढोता हम्माल",
      stall: "बाज़ार की दुकान में तराजू के पास अनाज और दालों की बोरियाँ",
      dig: "ताज़ा खोदे हल्दी के पौधे को पकड़े हाथ",
      trailer: "कटी फसल से लदी ट्रैक्टर-ट्रॉली के पास खड़े किसान",
      sower: "पानी की नहर के पास धान की नर्सरी में काम करता किसान",
      mist: "सुबह की धुंध में खेत से गुज़रता किसान",
    },
  },
};

/* Merge a language over English so a missing key can never render blank. */
function mergeDeep(base, over) {
  if (Array.isArray(base)) return Array.isArray(over) ? over : base;
  if (base && typeof base === "object") {
    const out = {};
    Object.keys(base).forEach((k) => {
      out[k] = over && over[k] !== undefined ? mergeDeep(base[k], over[k]) : base[k];
    });
    return out;
  }
  return over !== undefined ? over : base;
}

/* ── 3. Utilities & hooks ─────────────────────────────────────────────────── */
const prefersReduced = () =>
  typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const pad2 = (n) => String(n).padStart(2, "0");

/** "Know *this* part" → [{t:"Know"},{t:"this",em:true},…] */
function splitRich(text) {
  const out = [];
  text.split("*").forEach((seg, i) => {
    seg.split(" ").filter(Boolean).forEach((w) => out.push({ t: w, em: i % 2 === 1 }));
  });
  return out;
}

/** One IntersectionObserver per element; unobserves itself once seen. */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === "undefined" || prefersReduced()) {
      setSeen(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

/* Shared, ref-counted parallax loop: one scroll listener, one rAF, removed when unused. */
const PX = { items: new Set(), raf: 0, bound: false };
function pxRun() {
  PX.raf = 0;
  const vh = window.innerHeight;
  const k = window.innerWidth < 720 ? 0.5 : 1;
  PX.items.forEach((it) => {
    const r = it.el.getBoundingClientRect();
    if (r.bottom < -300 || r.top > vh + 300) return;
    const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
    it.el.style.setProperty("--py", `${(-p * it.s * k * r.height).toFixed(1)}px`);
  });
}
function pxSchedule() {
  if (!PX.raf) PX.raf = requestAnimationFrame(pxRun);
}
function usePx(ref, strength) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !strength || prefersReduced()) return undefined;
    const item = { el, s: strength };
    PX.items.add(item);
    if (!PX.bound) {
      PX.bound = true;
      window.addEventListener("scroll", pxSchedule, { passive: true });
      window.addEventListener("resize", pxSchedule);
    }
    pxSchedule();
    return () => {
      PX.items.delete(item);
      if (!PX.items.size && PX.bound) {
        PX.bound = false;
        window.removeEventListener("scroll", pxSchedule);
        window.removeEventListener("resize", pxSchedule);
        cancelAnimationFrame(PX.raf);
        PX.raf = 0;
      }
    };
  }, [ref, strength]);
}

/* ── 4. Brand + UI primitives ─────────────────────────────────────────────── */

/** The REAL MandiMitra mark — paths copied unchanged from the official
    /icon.svg and /brand/logo-mark.svg (mandimitra-opal.vercel.app / GitHub public/brand).
    The #FAF8F4 tile is the same background the official logo-full.svg uses. */
function Logo({ size = 40, tile = true, className = "", animated = false }) {
  return (
    <svg
      className={`logo-mark ${animated ? "logo-anim" : ""} ${className}`}
      viewBox="0 0 120 120"
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label="MandiMitra logo"
    >
      {tile && <rect className="lm-tile" width="120" height="120" rx="20" fill="#FAF8F4" />}
      <g className="lm-sprout">
        <path d="M58 58V41C58 29 48 16 26 15C26 32 37 44 55 46V74L60 71V46C79 44 90 32 90 15C68 16 58 29 58 41" fill="#0B6B36" />
        <path d="M51 39C44 33 38 28 33 24" stroke={tile ? "#FAF8F4" : "#FFFFFF"} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M65 39C72 33 78 28 83 24" stroke={tile ? "#FAF8F4" : "#FFFFFF"} strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <g className="lm-m">
        <path d="M22 106V40L55 64V76L36 62V106H22Z" fill="#0B6B36" />
        <path d="M94 106V40L61 64V76L80 62V106H94Z" fill="#0B6B36" />
      </g>
      <g className="lm-bars">
        <path className="lm-bar b1" d="M40 106V88L49 85V106H40Z" fill="#F59E0B" />
        <path className="lm-bar b2" d="M53.5 106V82L62.5 79V106H53.5Z" fill="#F59E0B" />
        <path className="lm-bar b3" d="M67 106V76L76 73V106H67Z" fill="#F59E0B" />
      </g>
    </svg>
  );
}

const ArrowIcon = () => (
  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 10h12M11 5l5 5-5 5" />
  </svg>
);
const ExtIcon = () => (
  <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 14L14 6M7.5 5.5H14.5V12.5" />
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="10" cy="10" r="8.2" strokeOpacity=".45" />
    <path d="M6.2 10.3l2.6 2.6 5-5.4" />
  </svg>
);
const SunIcon = () => (
  <svg className="i-sun" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
  </svg>
);
const MoonIcon = () => (
  <svg className="i-moon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4 8.2 8.2 0 1 0 20 14.2z" />
  </svg>
);
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);

/** Primary / light / outline buttons — anchor-based so every CTA is a real link. */
function Btn({ href, variant = "primary", external = false, children, className = "", onClick, size }) {
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a className={`btn btn-${variant} ${size ? `btn-${size}` : ""} ${className}`} href={href} onClick={onClick} {...ext}>
      <span className="btn-t">{children}</span>
      <span className="btn-i">{external ? <ExtIcon /> : <ArrowIcon />}</span>
    </a>
  );
}

function Label({ children, light = false }) {
  const [ref, seen] = useInView(0.5);
  return (
    <p ref={ref} className={`label rv rv-up ${seen ? "in" : ""} ${light ? "label-light" : ""}`}>
      <span className="label-line" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Generic scroll reveal wrapper (opacity + translate). */
function Reveal({ as: Tag = "div", className = "", delay = 0, kind = "up", style, children, ...rest }) {
  const [ref, seen] = useInView(0.12);
  return (
    <Tag ref={ref} className={`rv rv-${kind} ${seen ? "in" : ""} ${className}`} style={{ "--d": `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

/** Word-by-word masked headline reveal. `*emphasis*` renders in the italic serif. */
function Headline({ as: Tag = "h2", text, className = "", play, delay = 0, id }) {
  const [ref, seen] = useInView(0.3);
  const on = play === undefined ? seen : play;
  const words = useMemo(() => splitRich(text), [text]);
  return (
    <Tag ref={ref} id={id} className={`hl display ${on ? "in" : ""} ${className}`} style={{ "--d": `${delay}ms` }}>
      {words.map((w, i) => (
        <Fragment key={`${i}-${w.t}`}>
          <span className="w">
            <span className={w.em ? "wi em" : "wi"} style={{ "--i": i }}>{w.t}</span>
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}

/** Photograph with clip-path reveal, scale settle, subtle parallax and gentle hover zoom. */
function Photo({ src, alt, ratio, className = "", strength = 0.06, pos = "center", eager = false, children }) {
  const [ref, seen] = useInView(0.12);
  usePx(ref, strength);
  return (
    <figure ref={ref} className={`photo ${seen ? "in" : ""} ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <div className="photo-mask">
        <img src={src} alt={alt} style={{ objectPosition: pos }} loading={eager ? "eager" : "lazy"} decoding="async" draggable="false" />
      </div>
      {children}
    </figure>
  );
}

function LangSwitch({ lang, setLang, label, className = "" }) {
  return (
    <div className={`lang ${className}`} role="group" aria-label={label}>
      {LANGS.map((l) => (
        <button key={l.code} type="button" lang={l.code} className={`lang-b ${lang === l.code ? "on" : ""}`} aria-pressed={lang === l.code} aria-label={l.full} onClick={() => setLang(l.code)}>
          <span className="lf">{l.full}</span>
          <span className="ls">{l.short}</span>
        </button>
      ))}
    </div>
  );
}

function ThemeToggle({ theme, onToggle, t, className = "" }) {
  const label = theme === "dark" ? t.nav.themeLight : t.nav.themeDark;
  return (
    <button type="button" className={`icon-btn theme-toggle ${className}`} onClick={onToggle} aria-label={label} title={label}>
      <SunIcon />
      <MoonIcon />
    </button>
  );
}

/* ── 5. Editorial diagrams (static explanatory art — not working tools) ───── */
const ART_TEXT = { fontFamily: "inherit" };

function ArtScenarios({ on, L }) {
  const cols = [
    { x: 70, n: 3, o: 0.4, name: L.normal, val: "4,600" },
    { x: 180, n: 5, o: 0.68, name: L.moderate, val: "7,450" },
    { x: 290, n: 8, o: 1, name: L.heavy, val: "12,800" },
  ];
  return (
    <svg className={`art ${on ? "on" : ""}`} viewBox="0 0 360 300" focusable="false" aria-hidden="true">
      <text x="180" y="24" textAnchor="middle" className="at at-s" style={ART_TEXT}>{L.cap}</text>
      <line x1="20" y1="228" x2="340" y2="228" className="al" />
      {cols.map((c, ci) => (
        <g key={ci}>
          {Array.from({ length: c.n }).map((_, r) => (
            <rect key={r} className="pop" style={{ transitionDelay: `${ci * 140 + r * 60}ms` }} x={c.x - 36} y={224 - (r + 1) * 23} width="72" height="19" rx="7" fill="#F6F5EF" fillOpacity={c.o} />
          ))}
          <text x={c.x} y="252" textAnchor="middle" className="at at-b" style={ART_TEXT}>{c.name}</text>
          <text x={c.x} y="274" textAnchor="middle" className="at" style={ART_TEXT}>{c.val} {L.unit}</text>
        </g>
      ))}
    </svg>
  );
}

function ArtMoisture({ on, L }) {
  return (
    <svg className={`art ${on ? "on" : ""}`} viewBox="0 0 360 300" focusable="false" aria-hidden="true">
      <text x="180" y="30" textAnchor="middle" className="at at-b" style={ART_TEXT}>{L.ref}</text>
      <rect className="pop" x="90" y="44" width="180" height="36" rx="6" fill="#F6F5EF" />
      <text x="180" y="68" textAnchor="middle" className="at at-b at-dark" style={ART_TEXT}>12% – 14%</text>
      <line x1="90" y1="82" x2="90" y2="118" className="al al-dash" />
      <line x1="270" y1="82" x2="270" y2="118" className="al al-dash" />
      <line x1="24" y1="122" x2="336" y2="122" className="al" />
      {[{ x: 90, l: "12%" }, { x: 180, l: "13%" }, { x: 270, l: "14%" }].map((k) => (
        <g key={k.l}>
          <line x1={k.x} y1="112" x2={k.x} y2="132" className="al" />
          <text x={k.x} y="154" textAnchor="middle" className="at" style={ART_TEXT}>{k.l}</text>
        </g>
      ))}
      <text x="24" y="104" className="at at-s" style={ART_TEXT}>{L.ruler}</text>
      {/* Snap Test sketch: a grain breaking in two */}
      <g className="pop" style={{ transitionDelay: "200ms" }}>
        <path d="M44 214q10-17 22-17v34q-12 0-22-17z" fill="#F6F5EF" fillOpacity=".9" />
        <path d="M78 197q12 0 22 17-10 17-22 17z" fill="#F6F5EF" fillOpacity=".9" />
        <path d="M72 190l-2-10M66 192l-6-8M78 192l6-8" className="al" />
      </g>
      <text x="72" y="266" textAnchor="middle" className="at at-b" style={ART_TEXT}>{L.snap}</text>
      {/* Trader-side cut: arrow that may land elsewhere */}
      <g className="pop" style={{ transitionDelay: "380ms" }}>
        <path d="M168 214h130" className="al al-dash" />
        <path d="M296 207l12 7-12 7" className="al" />
      </g>
      <text x="240" y="248" textAnchor="middle" className="at at-b" style={ART_TEXT}>{L.trader}</text>
      <text x="240" y="270" textAnchor="middle" className="at at-s" style={ART_TEXT}>{L.differ}</text>
    </svg>
  );
}

function ArtNet({ on, L }) {
  const bars = [
    { x: 70, net: 104, name: L.chA },
    { x: 180, net: 84, name: L.chB },
    { x: 290, net: 122, name: L.chC },
  ];
  return (
    <svg className={`art ${on ? "on" : ""}`} viewBox="0 0 360 300" focusable="false" aria-hidden="true">
      <rect x="22" y="14" width="14" height="14" rx="3" fill="#F6F5EF" />
      <text x="46" y="26" className="at at-s" style={ART_TEXT}>{L.net}</text>
      <rect x="22" y="38" width="14" height="14" rx="3" fill="#F6F5EF" fillOpacity=".2" stroke="#F6F5EF" strokeOpacity=".7" strokeDasharray="3 3" />
      <text x="46" y="50" className="at at-s" style={ART_TEXT}>{L.ded}</text>
      <line x1="20" y1="236" x2="340" y2="236" className="al" />
      {bars.map((b, i) => {
        const ded = 150 - b.net;
        return (
          <g key={i}>
            <rect className="pop" style={{ transitionDelay: `${i * 140}ms` }} x={b.x - 28} y="86" width="56" height={ded} rx="3" fill="#F6F5EF" fillOpacity=".2" stroke="#F6F5EF" strokeOpacity=".7" strokeDasharray="3 3" />
            <rect className="grow" style={{ transitionDelay: `${i * 140 + 120}ms` }} x={b.x - 28} y={86 + ded} width="56" height={b.net} rx="3" fill="#F6F5EF" />
            <text x={b.x} y="260" textAnchor="middle" className="at at-b" style={ART_TEXT}>{b.name}</text>
          </g>
        );
      })}
      <text x="180" y="286" textAnchor="middle" className="at at-s" style={ART_TEXT}>{L.cap}</text>
    </svg>
  );
}

function ArtDirectory({ on, L }) {
  const dots = useMemo(
    () =>
      Array.from({ length: 206 }).map((_, i) => ({
        i,
        cx: 26 + (i % 23) * 13.9,
        cy: 52 + Math.floor(i / 23) * 14,
        hl: (i * 31) % 206 < 33, // exactly 33 highlighted — one per district, decorative
      })),
    []
  );
  return (
    <svg className={`art ${on ? "on" : ""}`} viewBox="0 0 360 300" focusable="false" aria-hidden="true">
      <text x="180" y="26" textAnchor="middle" className="at at-b" style={ART_TEXT}>{L.head}</text>
      {dots.map((d) => (
        <circle key={d.i} className="dpop" style={{ transitionDelay: `${(d.i % 23) * 14 + Math.floor(d.i / 23) * 26}ms` }} cx={d.cx} cy={d.cy} r={d.hl ? 3.7 : 2.8} fill="#F6F5EF" fillOpacity={d.hl ? 1 : 0.3} />
      ))}
      <path d="M180 182v22" className="al" />
      <path d="M172 197l8 9 8-9" className="al" />
      <rect className="pop" style={{ transitionDelay: "600ms" }} x="66" y="214" width="228" height="62" rx="12" fill="#F6F5EF" fillOpacity=".08" stroke="#F6F5EF" strokeOpacity=".8" />
      <g className="pop" style={{ transitionDelay: "700ms" }} fill="none" stroke="#F6F5EF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="88" y="236" width="18" height="14" rx="3" />
        <path d="M92 236v-4a5 5 0 0 1 10 0v4" />
      </g>
      <text x="120" y="250" className="at at-b" style={ART_TEXT}>{L.local}</text>
    </svg>
  );
}

function Art({ i, on, L }) {
  const C = [ArtScenarios, ArtMoisture, ArtNet, ArtDirectory][i];
  return <C on={on} L={L[`a${i + 1}`]} />;
}

/** Mobile/inline version — animates when scrolled into view. */
function ArtInView({ i, L }) {
  const [ref, seen] = useInView(0.3);
  return (
    <div ref={ref} className="step-art-box">
      <Art i={i} on={seen} L={L} />
    </div>
  );
}

/** "How small deductions add up" — simplified, clearly-labelled illustration. */
function Deductions({ w }) {
  const [ref, seen] = useInView(0.35);
  const segs = [
    { k: "full", b: 0, h: 100 },
    { k: "cut", b: 90, h: 10 },
    { k: "cut", b: 78, h: 12 },
    { k: "cut", b: 71, h: 7 },
    { k: "net", b: 0, h: 71 },
  ];
  return (
    <div ref={ref} className={`dd ${seen ? "in" : ""}`}>
      <div className="dd-head">
        <h3 className="display">{w.title}</h3>
        <p>{w.sub}</p>
      </div>
      <div className="dd-chart" role="img" aria-label={`${w.title}. ${w.sub}`}>
        {segs.map((s, i) => (
          <div className="dd-col" key={i}>
            <div className="dd-area">
              <span className={`dd-seg dd-${s.k}`} style={{ bottom: `${s.b}%`, height: `${s.h}%`, "--d": `${i * 150}ms` }} />
            </div>
            <span className="dd-lbl">{w.bars[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Local-first graphic: your device at the centre, nothing leaving it. */
function OfflineGraphic({ g }) {
  return (
    <div className="og">
      <div className="og-vis" aria-hidden="true">
        <span className="og-ring r3" />
        <span className="og-ring r2" />
        <span className="og-ring r1" />
        <div className="og-core">
          <Logo size={92} />
        </div>
        <div className="og-cloud">
          <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 34h19a8 8 0 0 0 1.4-15.9A11 11 0 0 0 13 20.5 7 7 0 0 0 14 34z" />
            <path d="M7 7l34 34" />
          </svg>
        </div>
      </div>
      <p className="og-device">{g.device}</p>
      <p className="og-none">{g.cloud}</p>
      <ul className="og-chips">
        {g.chips.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </div>
  );
}

/* ── 6. Page sections ─────────────────────────────────────────────────────── */

function Splash({ phase, t }) {
  if (phase === "gone") return null;
  return (
    <div className={`splash ${phase}`} role="status" aria-label="Loading MandiMitra">
      <div className="splash-inner">
        <Logo size={116} animated className="splash-logo" />
        <p className="splash-word">MandiMitra</p>
        <p className="splash-sub">{t.splash.sub}</p>
        <div className="splash-bar" aria-hidden="true"><i /></div>
      </div>
    </div>
  );
}

function Cursor() {
  const root = useRef(null);
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches || prefersReduced()) return undefined;
    const el = root.current;
    document.documentElement.classList.add("has-cursor");
    let tx = -100, ty = -100, rx = -100, ry = -100, raf = 0, shown = false;
    const loop = () => {
      rx += (tx - rx) * 0.17;
      ry += (ty - ry) * 0.17;
      if (ring.current) ring.current.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
      raf = Math.abs(tx - rx) > 0.15 || Math.abs(ty - ry) > 0.15 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${tx}px,${ty}px,0)`;
      if (!shown) {
        shown = true;
        rx = tx;
        ry = ty;
        el.classList.add("on");
      }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onOver = (e) => {
      const hit = e.target && e.target.closest && e.target.closest("a,button,summary,label,[role='button'],input,select,textarea");
      el.classList.toggle("hover", !!hit);
    };
    const onDown = () => el.classList.add("down");
    const onUp = () => el.classList.remove("down");
    const onLeave = () => el.classList.remove("on");
    const onEnter = () => shown && el.classList.add("on");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);
  return (
    <div ref={root} className="cursor" aria-hidden="true">
      <div ref={ring} className="cursor-ring"><i /></div>
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}

const NAV_ACTIVE = { needs: "how", offline: "how", faq: "about", start: "about" };

function Nav({ t, lang, setLang, theme, onTheme, active, scrolled, menuOpen, setMenuOpen }) {
  const current = NAV_ACTIVE[active] || active;
  const close = () => setMenuOpen(false);
  return (
    <>
      <header className={`nav ${scrolled || menuOpen ? "solid" : ""} ${menuOpen ? "open" : ""}`}>
        <div className="nav-in">
          <a className="brand" href="#home" onClick={close} aria-label="MandiMitra — home">
            <Logo size={38} />
            <span className="brand-name">MandiMitra</span>
          </a>
          <nav className="nav-links" aria-label={t.nav.primary}>
            <ul>
              {NAV_LINKS.map((id) => (
                <li key={id}>
                  <a className="nav-link" href={`#${id}`} aria-current={current === id ? "true" : undefined}>
                    <span>{t.nav[id]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-tools">
            <LangSwitch lang={lang} setLang={setLang} label={t.nav.lang} className="nav-lang" />
            <ThemeToggle theme={theme} onToggle={onTheme} t={t} />
            <a className="icon-btn" href={REPO} target="_blank" rel="noopener noreferrer" aria-label={t.nav.github} title={t.nav.github}>
              <GitHubIcon />
            </a>
            <a className="btn btn-nav nav-cta" href="#start">
              <span className="btn-t">{t.nav.cta}</span>
              <span className="btn-i"><ArrowIcon /></span>
            </a>
            <button type="button" className={`burger ${menuOpen ? "on" : ""}`} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? t.nav.close : t.nav.menu} onClick={() => setMenuOpen(!menuOpen)}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mmenu ${menuOpen ? "open" : ""}`} inert={!menuOpen} role="dialog" aria-modal="true" aria-label={t.nav.mobile}>
        <nav aria-label={t.nav.mobile}>
          <ol>
            {NAV_LINKS.map((id, i) => (
              <li key={id} style={{ "--i": i }}>
                <a href={`#${id}`} onClick={close} aria-current={current === id ? "true" : undefined}>
                  <span className="mm-n">{pad2(i + 1)}</span>
                  <span className="display">{t.nav[id]}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mm-foot">
          <LangSwitch lang={lang} setLang={setLang} label={t.nav.lang} className="lang-lg" />
          <div className="mm-row">
            <ThemeToggle theme={theme} onToggle={onTheme} t={t} />
            <a className="icon-btn" href={REPO} target="_blank" rel="noopener noreferrer" aria-label={t.nav.github} title={t.nav.github}>
              <GitHubIcon />
            </a>
            <Btn href="#start" variant="light" onClick={close}>{t.nav.cta}</Btn>
          </div>
        </div>
      </div>
    </>
  );
}

function Hero({ t, ready }) {
  const bg = useRef(null);
  usePx(bg, 0.1);
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div ref={bg} className="hero-bg" aria-hidden={false}>
        <picture>
          <source media="(max-width: 720px)" srcSet={imgHeroMobile} />
          <img src={imgHero} alt={t.alt.hero} loading="eager" decoding="async" fetchPriority="high" draggable="false" />
        </picture>
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="wrap hero-in">
        <p className="eyebrow hrv" style={{ "--d": "350ms" }}>{t.hero.eyebrow}</p>
        <Headline as="h1" id="hero-title" text={t.hero.title} className="hero-title" play={ready} delay={450} />
        <p className="hero-sub hrv" style={{ "--d": "900ms" }}>{t.hero.sub}</p>
        <div className="hero-cta hrv" style={{ "--d": "1050ms" }}>
          <Btn href="#start" variant="light">{t.hero.cta1}</Btn>
          <Btn href="#how" variant="outline">{t.hero.cta2}</Btn>
        </div>
      </div>
      <div className="wrap hero-foot hrv" style={{ "--d": "1300ms" }}>
        <a className="cue" href="#problem">
          <span className="cue-line" aria-hidden="true"><i /></span>
          {t.hero.scroll}
        </a>
        <p className="hero-meta"><span>{t.hero.meta1}</span><span>{t.hero.meta2}</span></p>
        <p className="hero-cap">{t.hero.caption}</p>
      </div>
    </section>
  );
}

function Trust({ t }) {
  return (
    <section className="trust" aria-label={t.trust.label}>
      <div className="wrap">
        <ul className="trust-list">
          {t.trust.items.map((it, i) => (
            <Reveal as="li" key={i} delay={i * 90} className="trust-i">
              <span className="trust-k display">{it.k}</span>
              <div>
                <p className="trust-t">{it.t}</p>
                <p className="trust-d">{it.d}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Problem({ t }) {
  const p = t.problem;
  const it = p.items;
  return (
    <section id="problem" className="sec sec-problem" aria-labelledby="problem-title">
      <div className="wrap">
        <header className="sec-head">
          <div>
            <Label>{p.label}</Label>
            <Headline id="problem-title" text={p.title} className="h2" />
          </div>
          <Reveal as="p" className="lead" delay={120}>{p.intro}</Reveal>
        </header>

        <article className="pb pb-a">
          <Photo className="pb-photo" src={imgDrying} ratio="4/3" alt={t.alt.drying} />
          <Reveal className="pb-text">
            <span className="pb-num display" aria-hidden="true">01</span>
            <span className="pb-tag">{it[0].tag}</span>
            <h3 className="display">{it[0].t}</h3>
            <p>{it[0].d}</p>
          </Reveal>
        </article>

        <article className="pb pb-b">
          <Reveal className="pb-text">
            <span className="pb-num display" aria-hidden="true">02</span>
            <span className="pb-tag">{it[1].tag}</span>
            <h3 className="display">{it[1].t}</h3>
            <p>{it[1].d}</p>
          </Reveal>
          <Photo className="pb-photo" src={imgGrain} ratio="4/5" alt={t.alt.grain} />
        </article>

        <div className="pb-duo">
          <article className="pb-card">
            <div className="pb-media">
              <Photo src={imgTractor} ratio="4/3" alt={t.alt.tractor} />
              <Photo className="pb-inset" src={imgPorter} ratio="3/4" alt={t.alt.porter} strength={0.03} pos="50% 20%" />
            </div>
            <Reveal className="pb-text">
              <span className="pb-num display" aria-hidden="true">03</span>
              <span className="pb-tag">{it[2].tag}</span>
              <h3 className="display">{it[2].t}</h3>
              <p>{it[2].d}</p>
            </Reveal>
          </article>
          <article className="pb-card">
            <div className="pb-media">
              <Photo src={imgStall} ratio="4/3" alt={t.alt.stall} />
            </div>
            <Reveal className="pb-text" delay={120}>
              <span className="pb-num display" aria-hidden="true">04</span>
              <span className="pb-tag">{it[3].tag}</span>
              <h3 className="display">{it[3].t}</h3>
              <p>{it[3].d}</p>
            </Reveal>
          </article>
        </div>

        <Reveal className="dd-wrap">
          <Deductions w={p.water} />
        </Reveal>
        <Reveal as="p" className="closing display">{p.closing}</Reveal>
      </div>
    </section>
  );
}

function Solution({ t }) {
  const s = t.solution;
  return (
    <section id="solution" className="sec sec-forest" aria-labelledby="solution-title">
      <div className="wrap sol-grid">
        <div className="sol-copy">
          <Label light>{s.label}</Label>
          <Headline id="solution-title" text={s.title} className="h2" />
          <Reveal as="p" className="lead" delay={100}>{s.p1}</Reveal>
          <Reveal as="p" className="sol-p2" delay={180}>{s.p2}</Reveal>
        </div>
        <div className="sol-flow">
          <Reveal as="p" className="sol-badge">{s.badge}</Reveal>
          <ol>
            {s.stages.map((st, i) => (
              <Reveal as="li" key={i} delay={i * 110} className="sol-stage">
                <span className="sol-n display" aria-hidden="true">{pad2(i + 1)}</span>
                <div>
                  <h3>{st.t}</h3>
                  <p>{st.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="sol-final" delay={200}>
            <Logo size={46} />
            <div>
              <strong>{s.final}</strong>
              <span>{s.note}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Scroll-driven four-step storytelling: sticky stage on desktop, vertical timeline on mobile. */
function Workflow({ t }) {
  const h = t.how;
  const wrap = useRef(null);
  const stepRefs = useRef([]);
  const [cur, setCur] = useState(0);

  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const vh = window.innerHeight;
      const els = stepRefs.current.filter(Boolean);
      if (els.length < 4) return;
      const centers = els.map((el) => {
        const r = el.getBoundingClientRect();
        return r.top + r.height / 2;
      });
      let c = 0;
      let best = Infinity;
      centers.forEach((cy, i) => {
        const d = Math.abs(cy - vh * 0.5);
        if (d < best) {
          best = d;
          c = i;
        }
      });
      setCur(c);
      const p = clamp((vh * 0.5 - centers[0]) / Math.max(centers[3] - centers[0], 1));
      if (wrap.current) wrap.current.style.setProperty("--wp", p.toFixed(4));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    run();
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="how" className="sec sec-how" aria-labelledby="how-title">
      <div className="wrap">
        <header className="sec-head">
          <div>
            <Label>{h.label}</Label>
            <Headline id="how-title" text={h.title} className="h2" />
          </div>
          <Reveal as="p" className="lead" delay={120}>{h.intro}</Reveal>
        </header>

        <div className="wf" ref={wrap} style={{ "--wp": 0 }}>
          <div className="wf-stage-col">
            <div className="wf-stage">
              <div className="wf-stage-top">
                <span className="wf-count display" aria-hidden="true">{pad2(cur + 1)}<small>/04</small></span>
                <span className="wf-stage-title" key={cur}>{h.steps[cur].t}</span>
              </div>
              <div className="wf-art">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className={`wf-panel ${cur === i ? "on" : ""}`} aria-hidden="true">
                    <Art i={i} on={cur === i} L={h.art} />
                  </div>
                ))}
              </div>
              <ol className="wf-nodes">
                {h.nodes.map((n, i) => (
                  <li key={i} className={i < cur ? "past" : ""}>
                    <a href={`#step-${i + 1}`} className={cur === i ? "on" : ""} aria-current={cur === i ? "step" : undefined}>
                      <span className="dot">{i + 1}</span>
                      <span className="lbl">{n}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <ol className="wf-steps">
            {h.steps.map((s, i) => (
              <li key={i} id={`step-${i + 1}`} ref={(el) => (stepRefs.current[i] = el)} className={`wf-step ${cur === i ? "on" : ""}`}>
                <Reveal className="wf-step-in">
                  <p className="wf-kicker"><span className="wf-n display">{pad2(i + 1)}</span>{h.step} {i + 1} / 4</p>
                  <h3 className="display">{s.t}</h3>
                  <p className="wf-lead">{s.lead}</p>
                  <ArtInViewMobile i={i} L={h.art} />
                  <p className="wf-d">{s.d}</p>
                  <ul className="wf-bul">
                    {s.bullets.map((b) => (
                      <li key={b}><CheckIcon />{b}</li>
                    ))}
                  </ul>
                  <p className="wf-note">{s.note}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
/* Small wrapper so the inline art only mounts its observer (and shows) on narrow layouts. */
function ArtInViewMobile({ i, L }) {
  return (
    <div className="step-art">
      <ArtInView i={i} L={L} />
    </div>
  );
}

function Needs({ t }) {
  const n = t.needs;
  const crops = [imgFinger, imgBulb, imgPaddyHarvest];
  const cropAlts = [t.alt.finger, t.alt.bulb, t.alt.paddyHarvest];
  const poses = ["50% 50%", "50% 40%", "50% 40%"];
  return (
    <section id="needs" className="sec-needs" aria-labelledby="needs-title">
      <div className="wrap needs-top">
        <header className="sec-head">
          <div>
            <Label>{n.label}</Label>
            <Headline id="needs-title" text={n.title} className="h2" />
          </div>
          <Reveal as="p" className="lead" delay={120}>{n.intro}</Reveal>
        </header>
        <p className="mini-label">{n.cropsLabel}</p>
        <ul className="crops">
          {n.crops.map((c, i) => (
            <li key={i} className="crop">
              <Photo src={crops[i]} alt={cropAlts[i]} ratio="3/4" pos={poses[i]} />
              <Reveal className="crop-cap" delay={i * 80}>
                <span className="crop-n">{pad2(i + 1)}</span>
                <h3 className="display">{c.t}</h3>
                <p>{c.d}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div className="yard">
        <Photo className="yard-bg" src={imgYard} alt={t.alt.yard} strength={0.09} />
        <div className="yard-shade" aria-hidden="true" />
        <div className="wrap yard-in">
          <p className="mini-label light">{n.marketsLabel}</p>
          <ul className="markets">
            {n.markets.map((m, i) => (
              <Reveal as="li" key={i} delay={i * 110} className="market">
                <span className="mk-n">{pad2(i + 1)}</span>
                <h3 className="display">{m.t}</h3>
                <p>{m.d}</p>
              </Reveal>
            ))}
          </ul>
          <div className="yard-foot">
            <p>{n.note}</p>
            <span className="pill">{n.coverage}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Offline({ t }) {
  const o = t.offline;
  return (
    <section id="offline" className="sec sec-deep" aria-labelledby="offline-title">
      <div className="deep-bg" aria-hidden="true">
        <img src={imgMist} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="wrap off-grid">
        <div className="off-copy">
          <Label light>{o.label}</Label>
          <Headline id="offline-title" text={o.title} className="h2" />
          <Reveal as="p" className="lead" delay={100}>{o.p}</Reveal>
          <ul className="principles">
            {o.principles.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 60}><CheckIcon />{p}</Reveal>
            ))}
          </ul>
        </div>
        <Reveal className="off-vis" kind="fade">
          <OfflineGraphic g={o.graphic} />
        </Reveal>
      </div>
      <div className="wrap">
        <div className="install">
          <h3 className="inst-title">{o.installTitle}</h3>
          <ul>
            {o.install.map((x, i) => (
              <Reveal as="li" key={x.t} delay={i * 100}>
                <strong>{x.t}</strong>
                <p>{x.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Vision({ t }) {
  const v = t.vision;
  return (
    <section id="vision" className="sec sec-vision" aria-labelledby="vision-title">
      <div className="wrap vis-grid">
        <div className="vis-media">
          <Photo src={imgTrailer} alt={t.alt.trailer} ratio="4/5" pos="50% 60%" strength={0.05} />
        </div>
        <div className="vis-copy">
          <Reveal className="vis-tag"><span className="pill pill-solid">{v.label}</span><span>{v.tag}</span></Reveal>
          <Headline id="vision-title" text={v.title} className="h2" />
          <Reveal as="p" className="lead" delay={100}>{v.intro}</Reveal>
          <ol className="vis-list">
            {v.items.map((x, i) => (
              <Reveal as="li" key={i} delay={i * 70}>
                <span className="vis-n display" aria-hidden="true">{pad2(i + 1)}</span>
                <div>
                  <h3>{x.t}</h3>
                  <p>{x.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <p className="fine">{v.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}

function About({ t, onOpenApp, onOpenDownload }) {
  const a = t.about;
  return (
    <section id="about" className="sec sec-about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="about-media">
          <Photo src={imgDig} alt={t.alt.dig} ratio="4/5" strength={0.05} />
        </div>
        <div className="about-copy">
          <Label>{a.label}</Label>
          <Headline id="about-title" text={a.title} className="h2" />
          <Reveal as="p" className="lead" delay={100}>{a.p1}</Reveal>
          <Reveal as="p" delay={160}>{a.p2}</Reveal>
          <Reveal as="p" delay={200}>{a.p3}</Reveal>
          <Reveal className="builder" delay={220}>
            <Logo size={52} />
            <div>
              <strong>{a.name}</strong>
              <span>{a.role}</span>
            </div>
          </Reveal>
          <Reveal className="about-links" delay={260}>
            <Btn href={REPO} external>{a.links.repo}</Btn>
            <button type="button" className="btn mm-dl-btn" onClick={onOpenDownload}>
              <span className="btn-t">Download App (v1)</span>
              <span className="btn-i"><ArrowIcon /></span>
            </button>
            <a className="tlink" href="/app" onClick={(e) => { e.preventDefault(); onOpenApp(); }}>{a.links.app}<ExtIcon /></a>
            <a className="tlink" href={`mailto:${EMAIL}`}>{a.links.email}: {EMAIL}</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Faq({ t }) {
  const f = t.faq;
  return (
    <section id="faq" className="sec sec-faq" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div>
          <Label>{f.label}</Label>
          <Headline id="faq-title" text={f.title} className="h2" />
        </div>
        <div className="faq-list">
          {f.items.map((q, i) => (
            <Reveal as="details" key={i} className="faq-i" delay={i * 50}>
              <summary>
                <span>{q.q}</span>
                <i className="plus" aria-hidden="true" />
              </summary>
              <p>{q.a}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta({ t, onOpenApp, onOpenDownload }) {
  const c = t.cta;
  return (
    <section id="start" className="cta" aria-labelledby="cta-title">
      <Photo className="cta-bg" src={imgSower} alt={t.alt.sower} strength={0.08} pos="50% 35%" />
      <div className="cta-shade" aria-hidden="true" />
      <div className="wrap cta-in">
        <Label light>{c.label}</Label>
        <Headline id="cta-title" text={c.title} className="cta-title" />
        <Reveal as="p" className="cta-p" delay={120}>{c.p}</Reveal>
        <Reveal className="cta-actions" delay={220}>
          <Btn href="/app" variant="light" size="lg" onClick={(e) => { e.preventDefault(); onOpenApp(); }}>{c.app}</Btn>
          <button type="button" className="tlink tlink-light" onClick={onOpenDownload} style={{ background: "none", borderLeft: 0, borderRight: 0, borderTop: 0, cursor: "pointer" }}>
            Download App (Android &amp; iOS)
          </button>
          <a className="tlink tlink-light" href={REPO} target="_blank" rel="noopener noreferrer">{c.btn}<ExtIcon /></a>
        </Reveal>
      </div>
    </section>
  );
}

function DownloadSheet({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="legal-backdrop" role="dialog" aria-modal="true" aria-labelledby="dl-title" onClick={onClose}>
      <article className="legal-sheet" data-lenis-prevent onClick={(e) => e.stopPropagation()}>
        <div className="legal-top">
          <span className="pill pill-solid">MandiMitra v1</span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <h2 id="dl-title" className="display legal-h">Download MandiMitra App</h2>
        <p className="legal-date">Offline-first mobile app · Direct binary download (v1)</p>
        <div className="legal-body">
          <p>Install MandiMitra directly on your phone. Opens straight into the 3-question setup and works offline with IndexedDB storage.</p>
          <div style={{ display: "grid", gap: "12px", marginTop: "6px" }}>
            <a className="btn" href={APK_URL} download="MandiMitra-v1.apk" style={{ justifyContent: "space-between", width: "100%" }}>
              <span className="btn-t">Download for Android (.apk · v1)</span>
              <span className="btn-i"><ArrowIcon /></span>
            </a>
            <a className="btn btn-outline" href={IPA_URL} download="MandiMitra-v1.ipa" style={{ justifyContent: "space-between", width: "100%" }}>
              <span className="btn-t">Download for iOS (.ipa · v1)</span>
              <span className="btn-i"><ArrowIcon /></span>
            </a>
          </div>
          <p style={{ fontSize: "0.84rem", color: "var(--muted)", marginTop: "6px" }}>
            Android: open the downloaded <code>MandiMitra-v1.apk</code> and tap Install. iOS: sideload <code>MandiMitra-v1.ipa</code> via AltStore/Sideloadly, or open <code>/app</code> in Safari and tap <strong>Add to Home Screen</strong>.
          </p>
        </div>
      </article>
    </div>
  );
}

function LegalSheet({ doc, onClose, t }) {
  useEffect(() => {
    if (!doc) return undefined;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [doc, onClose]);

  if (!doc) return null;
  const isPrivacy = doc === "privacy";

  return (
    <div className="legal-backdrop" role="dialog" aria-modal="true" aria-labelledby="legal-title" onClick={onClose}>
      <article className="legal-sheet" data-lenis-prevent onClick={(e) => e.stopPropagation()}>
        <div className="legal-top">
          <span className="eyebrow">{isPrivacy ? "Field Data Charter · Privacy" : "Open Source Terms · Usage"}</span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.nav.close}>✕</button>
        </div>
        <h2 id="legal-title" className="display legal-h">
          {isPrivacy ? "Field Data Charter (Privacy Policy)" : "Open Source & Reference Terms"}
        </h2>
        <p className="legal-date">Last updated: 1 December 2026 · MandiMitra</p>
        <div className="legal-body">
          {isPrivacy ? (
            <>
              <p><strong>1. Zero Cloud Collection:</strong> MandiMitra runs locally in your browser or installed app. We do not operate user accounts, login systems, analytics trackers, or remote databases.</p>
              <p><strong>2. Device-Only Storage:</strong> Language and theme preferences, plus any saved pre-departure checks in the calculator, stay strictly on your own device.</p>
              <p><strong>3. Regulatory Context:</strong> No personal data leaves your device. This notice aligns with the principles of India&apos;s Digital Personal Data Protection (DPDP) Act, 2023 as general operational guidance.</p>
              <p><strong>4. Contact:</strong> Privacy questions may be sent to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
            </>
          ) : (
            <>
              <p><strong>1. Free &amp; Open Source:</strong> MandiMitra is free to use and inspect on GitHub with no subscriptions, ads, or payment flows.</p>
              <p><strong>2. Curated Reference Data:</strong> All arrival scenarios (4,600 / 7,450 / 12,800 bags), moisture baselines (12%–14%), and 206 Telangana APMC records are offline reference snapshots, not live auction feeds.</p>
              <p><strong>3. Local Responsibility:</strong> Clearing browser or app storage removes locally saved records on your device.</p>
              <p><strong>4. Contact:</strong> Support inquiries: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
            </>
          )}
        </div>
      </article>
    </div>
  );
}

function Footer({ t, lang, setLang, onOpenLegal }) {
  const f = t.footer;
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <a className="brand" href="#home" aria-label="MandiMitra — home">
              <Logo size={46} />
              <span className="brand-name">MandiMitra</span>
            </a>
            <p className="foot-tag display">{f.tagline}</p>
            <p className="foot-desc">{f.desc}</p>
          </div>
          <div>
            <p className="fh">{f.explore}</p>
            <ul>
              {NAV_LINKS.map((id) => (
                <li key={id}><a href={`#${id}`}>{t.nav[id]}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="fh">{f.project}</p>
            <ul>
              <li><a href={REPO} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href={RELEASE} target="_blank" rel="noopener noreferrer">{t.cta.apk} v1</a></li>
              <li><a href={APP_URL} target="_blank" rel="noopener noreferrer">{t.cta.app}</a></li>
              <li><button type="button" className="foot-link-btn" onClick={() => onOpenLegal("privacy")}>Field Data Charter</button></li>
              <li><button type="button" className="foot-link-btn" onClick={() => onOpenLegal("terms")}>Open Source Terms</button></li>
            </ul>
          </div>
          <div>
            <p className="fh">{f.contact}</p>
            <ul>
              <li><a href={`mailto:${EMAIL}`} className="mail">{EMAIL}</a></li>
            </ul>
            <p className="fh fh-gap">{f.language}</p>
            <LangSwitch lang={lang} setLang={setLang} label={t.nav.lang} className="lang-foot" />
          </div>
        </div>
        <div className="foot-base">
          <p>{f.copy}</p>
          <p className="foot-fine">{f.disclaimer}</p>
          <p className="foot-fine">{f.credits}</p>
          <a className="foot-top" href="#home">{f.top}<span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}

/* ── 7. App root ──────────────────────────────────────────────────────────── */
export default function App() {
  /* language — English default, persisted */
  const [lang, setLangState] = useState(() => {
    try {
      const s = localStorage.getItem("mm-lang");
      if (s === "en" || s === "te" || s === "hi") return s;
    } catch (e) {}
    return "en";
  });
  const t = useMemo(() => mergeDeep(COPY.en, COPY[lang]), [lang]);
  const setLang = useCallback((l) => {
    setLangState(l);
    try { localStorage.setItem("mm-lang", l); } catch (e) {}
  }, []);

  /* theme — persisted choice, otherwise light mode default */
  const [theme, setTheme] = useState(() => {
    try {
      const s = localStorage.getItem("mm-theme");
      if (s === "light" || s === "dark") return s;
    } catch (e) {}
    return "light";
  });
  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add("theme-anim");
    window.setTimeout(() => root.classList.remove("theme-anim"), 600);
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try { localStorage.setItem("mm-theme", next); } catch (e) {}
      return next;
    });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", theme === "dark" ? "#0B1612" : "#F6F5EF");
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    const d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", t.meta.desc);
  }, [lang, t]);

  /* splash — once per session, skippable, never blocks the page */
  const [splash, setSplash] = useState(() => {
    try {
      if (prefersReduced() || sessionStorage.getItem("mm-intro")) return "gone";
    } catch (e) {}
    return "show";
  });
  const [ready, setReady] = useState(splash === "gone");
  const leave = useCallback(() => {
    setSplash((p) => (p === "show" ? "leaving" : p));
    setReady(true);
    try { sessionStorage.setItem("mm-intro", "1"); } catch (e) {}
  }, []);
  useEffect(() => {
    if (splash !== "show") return undefined;
    let dead = false;
    const t0 = performance.now();
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const imgReady = new Promise((res) => {
      const im = new Image();
      im.onload = res;
      im.onerror = res;
      im.src = imgHero;
      if (im.decode) im.decode().then(res, res);
    });
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([Promise.all([imgReady, fontsReady]), wait(2200)])
      .then(() => wait(Math.max(0, 1050 - (performance.now() - t0))))
      .then(() => { if (!dead) leave(); })
      .catch(() => { if (!dead) leave(); });
    const failsafe = setTimeout(() => { if (!dead) leave(); }, 4000);
    return () => { dead = true; clearTimeout(failsafe); };
  }, [splash, leave]);
  useEffect(() => {
    if (splash !== "leaving") return undefined;
    const id = setTimeout(() => setSplash("gone"), 1000);
    return () => clearTimeout(id);
  }, [splash]);

  /* mobile menu, legal sheet & download sheet */
  const [menuOpen, setMenuOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState(null);
  const [downloadOpen, setDownloadOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = splash === "show" || menuOpen || legalDoc || downloadOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [splash, menuOpen, legalDoc, downloadOpen]);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    const onResize = () => { if (window.innerWidth >= 1100) setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  /* smooth scroll-driven inertia via Lenis (desktop/touch, reduced-motion safe) */
  const lenisRef = useRef(null);
  useEffect(() => {
    if (typeof window === "undefined" || prefersReduced()) return undefined;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: true,
    });
    lenisRef.current = lenis;
    return () => {
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (menuOpen || legalDoc) lenis.stop();
    else lenis.start();
  }, [menuOpen, legalDoc]);

  /* scroll engine — active section & top progress bar */
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const topRef = useRef(null);
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - vh;
      if (topRef.current) topRef.current.style.setProperty("--p", (max > 0 ? clamp(y / max) : 0).toFixed(4));
      setScrolled(y > 24);
      let idx = 0;
      for (let i = 0; i < SECTIONS.length; i++) {
        const el = document.getElementById(SECTIONS[i]);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= vh * 0.45) idx = i;
      }
      setActive(SECTIONS[idx]);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    run();
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  const isNative = typeof window !== "undefined" && !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const [route, setRoute] = useState(() =>
    isNative || (typeof window !== "undefined" && window.location.pathname.startsWith("/app")) ? "app" : "landing"
  );

  const openWebApp = useCallback(() => {
    setMenuOpen(false);
    setRoute("app");
    window.history.pushState(null, "", "/app");
    window.scrollTo(0, 0);
  }, []);

  const backToLanding = useCallback(() => {
    setRoute("landing");
    window.history.pushState(null, "", "/");
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const onPop = () => {
      setRoute(window.location.pathname.startsWith("/app") ? "app" : "landing");
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  /* clean URL navigation: smooth scroll without #hash in Chrome URL bar */
  useEffect(() => {
    if (route !== "landing") return undefined;
    const onClick = (e) => {
      const a = e.target && e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href");
      if (!hash || hash.length < 2) return;
      e.preventDefault();
      if (hash === "#start") {
        openWebApp();
        return;
      }
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      if (lenisRef.current) lenisRef.current.scrollTo(target);
      else target.scrollIntoView({ behavior: "smooth" });
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [route, openWebApp]);

  return (
    <div className={`app ${ready ? "ready" : ""}`}>
      <style>{CSS}</style>
      <Splash phase={splash} t={t} />
      {route === "app" ? (
        <MandiWebApp
          theme={theme}
          onToggleTheme={toggleTheme}
          lang={lang}
          setLang={setLang}
          onBackToLanding={backToLanding}
          isNative={isNative}
        />
      ) : (
        <>
          <a className="skip" href="#main">{t.nav.skip}</a>
          <div className="topbar" ref={topRef} aria-hidden="true"><i /></div>
          <Nav t={t} lang={lang} setLang={setLang} theme={theme} onTheme={toggleTheme} active={active} scrolled={scrolled} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
          <main id="main">
            <Hero t={t} ready={ready} />
            <Trust t={t} />
            <Problem t={t} />
            <Solution t={t} />
            <Workflow t={t} />
            <Needs t={t} />
            <Offline t={t} />
            <Vision t={t} />
            <About t={t} onOpenApp={openWebApp} onOpenDownload={() => setDownloadOpen(true)} />
            <Faq t={t} />
            <FinalCta t={t} onOpenApp={openWebApp} onOpenDownload={() => setDownloadOpen(true)} />
          </main>
          <Footer t={t} lang={lang} setLang={setLang} onOpenLegal={setLegalDoc} />
          <LegalSheet doc={legalDoc} onClose={() => setLegalDoc(null)} t={t} />
          <DownloadSheet open={downloadOpen} onClose={() => setDownloadOpen(false)} />
          <Cursor />
        </>
      )}
    </div>
  );
}

/* ── 8. Embedded CSS ──────────────────────────────────────────────────────── */
const CSS = `
/* ===== Custom minimal premium scrollbar & legal modal ===== */
*{scrollbar-width:thin;scrollbar-color:rgba(23,63,47,.32) transparent}
[data-theme="dark"] *{scrollbar-color:rgba(140,203,168,.34) transparent}
::-webkit-scrollbar{width:6px;height:6px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:rgba(23,63,47,.28);border-radius:999px;transition:background-color .2s}
::-webkit-scrollbar-thumb:hover{background:rgba(23,63,47,.58)}
[data-theme="dark"] ::-webkit-scrollbar-thumb{background:rgba(140,203,168,.3)}
[data-theme="dark"] ::-webkit-scrollbar-thumb:hover{background:rgba(140,203,168,.62)}
::-webkit-scrollbar-button{display:none;width:0;height:0}
.foot-link-btn{background:none;border:0;padding:0;color:inherit;font:inherit;cursor:pointer;text-align:left;text-decoration:none}
.foot-link-btn:hover{text-decoration:underline;text-underline-offset:3px}
.legal-backdrop{position:fixed;inset:0;z-index:120;background:rgba(9,25,18,.68);backdrop-filter:blur(8px);display:grid;place-items:center;padding:1.25rem;animation:fadeUp .3s var(--ease) both}
.legal-sheet{width:100%;max-width:640px;max-height:85vh;overflow-y:auto;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:var(--r-lg);padding:clamp(1.4rem,3.5vw,2.2rem);box-shadow:var(--shadow)}
.legal-top{display:flex;align-items:center;justify-content:space-between;gap:1rem}
.legal-h{margin-top:1rem;font-size:clamp(1.6rem,3vw,2.2rem);line-height:1.1}
.legal-date{margin-top:.5rem;font-size:.82rem;color:var(--muted)}
.legal-body{margin-top:1.25rem;display:grid;gap:.9rem;font-size:.96rem;line-height:1.68;color:var(--ink-2)}
.legal-body a{color:var(--accent);font-weight:700}

/* ===== Design tokens ===== */
:root{
  --forest:#173F2F; --forest-2:#1F5240; --forest-deep:#0F2D21; --ivory:#F6F5EF; --mint:#A9D4B8; --mint-2:#CFE7D8;
  --f-sans:"Manrope","Noto Sans Telugu","Noto Sans Devanagari",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  --f-serif:"Instrument Serif","Noto Serif Telugu","Noto Serif Devanagari",Georgia,"Times New Roman",serif;
  --fs-label:.75rem; --fs-sm:.875rem; --fs-base:1rem; --fs-lead:clamp(1.05rem,.95rem + .5vw,1.3rem);
  --fs-h3:clamp(1.7rem,1.2rem + 1.6vw,2.5rem); --fs-h2:clamp(2.2rem,1.2rem + 3.8vw,4.6rem);
  --sp-1:.25rem; --sp-2:.5rem; --sp-3:.75rem; --sp-4:1rem; --sp-5:1.5rem; --sp-6:2rem; --sp-7:3rem; --sp-8:4.5rem; --sp-9:7rem;
  --pad-x:clamp(1.25rem,4.2vw,3rem); --maxw:1320px; --sec-y:clamp(5rem,11vw,9.5rem);
  --r-sm:6px; --r-md:12px; --r-lg:18px; --r-pill:999px;
  --ease:cubic-bezier(.22,1,.36,1); --ease-io:cubic-bezier(.65,0,.35,1);
  --dur-1:.2s; --dur-2:.45s; --dur-3:.9s; --dur-4:1.3s;
}
:root,[data-theme="light"]{
  --bg:#F6F5EF; --bg-2:#ECEADD; --surface:#FBFAF6; --ink:#12221A; --ink-2:#3C4F45; --muted:#53655B;
  --line:rgba(23,63,47,.17); --accent:#2B6549; --glass:rgba(246,245,239,.82);
  --btn-bg:#173F2F; --btn-fg:#F6F5EF; --btn-hover:#2B6549; --btn-hover-fg:#FFFFFF;
  --rail-fill:#173F2F; --img-filter:none; --focus:#173F2F; --shadow:0 18px 50px -24px rgba(15,45,33,.35);
}
[data-theme="dark"]{
  --bg:#0B1612; --bg-2:#0F1D17; --surface:#13241C; --ink:#EDEBDF; --ink-2:#B7C5BC; --muted:#93A59A;
  --line:rgba(246,245,239,.15); --accent:#8CCBA8; --glass:rgba(11,22,18,.78);
  --btn-bg:#F6F5EF; --btn-fg:#173F2F; --btn-hover:#A9D4B8; --btn-hover-fg:#0F2D21;
  --rail-fill:#8CCBA8; --img-filter:brightness(.88) contrast(1.03); --focus:#CFE7D8; --shadow:0 18px 50px -24px rgba(0,0,0,.7);
}
html[lang="te"]{--f-serif:"Noto Serif Telugu","Instrument Serif",Georgia,serif}
html[lang="hi"]{--f-serif:"Noto Serif Devanagari","Instrument Serif",Georgia,serif}

/* ===== Base ===== */
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%;overflow-x:clip}
html.lenis,html.lenis body{height:auto}
.lenis.lenis-smooth{scroll-behavior:auto !important}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--f-sans);font-size:var(--fs-base);line-height:1.65;font-weight:500;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overflow-x:clip}
html[lang="te"] body{line-height:1.85}
html[lang="hi"] body{line-height:1.72}
html.theme-anim *{transition:background-color .5s ease,color .5s ease,border-color .5s ease,fill .5s ease,stroke .5s ease !important}
.app{position:relative;overflow-x:clip}
.app *,.app *::before,.app *::after{box-sizing:border-box}
:where(.app) p{margin:0;text-wrap:pretty}
:where(.app) ul,:where(.app) ol{list-style:none;margin:0;padding:0}
:where(.app) h1,:where(.app) h2,:where(.app) h3{margin:0}
:where(.app) img{max-width:100%}
:focus-visible{outline:2px solid var(--focus);outline-offset:3px;border-radius:4px}
.hero,.sec-forest,.sec-deep,.cta,.foot,.mmenu,.yard,.dd,.wf-stage,.splash-skip{--focus:#CFE7D8}
.nav:not(.solid){--focus:#fff}
::selection{background:var(--forest);color:var(--ivory)}
.skip{position:fixed;left:1rem;top:-5rem;z-index:300;background:var(--ivory);color:var(--forest);padding:.8rem 1.2rem;border-radius:8px;font-weight:700;text-decoration:none;transition:top .2s}
.skip:focus{top:1rem}
.wrap{width:100%;max-width:calc(var(--maxw) + var(--pad-x)*2);margin-inline:auto;padding-inline:var(--pad-x)}
.display{font-family:var(--f-serif);font-weight:400;letter-spacing:-.012em}
html[lang="te"] .display,html[lang="hi"] .display{font-weight:600;letter-spacing:0}
.sec{position:relative;padding-block:var(--sec-y)}
.lead{font-size:var(--fs-lead);line-height:1.62;color:var(--ink-2);max-width:37rem}
html[lang="te"] .lead{line-height:1.85}
.label,.eyebrow,.mini-label,.pb-tag,.sol-badge,.fh,.wf-kicker,.inst-title{text-transform:uppercase;letter-spacing:.15em;font-size:var(--fs-label);font-weight:700}
html[lang="te"] :is(.label,.eyebrow,.mini-label,.pb-tag,.sol-badge,.fh,.wf-kicker,.inst-title),
html[lang="hi"] :is(.label,.eyebrow,.mini-label,.pb-tag,.sol-badge,.fh,.wf-kicker,.inst-title){text-transform:none;letter-spacing:.03em;font-size:.84rem}
.label{display:flex;align-items:center;gap:.75rem;color:var(--accent);margin-bottom:1.5rem}
.label-line{display:block;width:30px;height:1px;background:currentColor;flex:none}
.label-light{color:var(--mint)}
.mini-label{color:var(--muted);margin-bottom:1.4rem}
.mini-label.light{color:rgba(246,245,239,.8)}
.pill{display:inline-flex;align-items:center;border:1px solid var(--line);border-radius:var(--r-pill);padding:.4rem .95rem;font-size:.8125rem;font-weight:700;line-height:1.3}
.pill-solid{background:var(--btn-bg);color:var(--btn-fg);border-color:transparent}
.yard .pill{border-color:rgba(246,245,239,.5);color:#F6F5EF}

/* ===== Reveal system ===== */
.rv{opacity:0;transform:translate3d(0,28px,0);transition:opacity .9s var(--ease) var(--d,0ms),transform 1.05s var(--ease) var(--d,0ms)}
.rv.rv-fade{transform:none}
.rv.in{opacity:1;transform:none}
.hl{line-height:1.04;text-wrap:balance}
html[lang="te"] .hl{line-height:1.34}
html[lang="hi"] .hl{line-height:1.3}
.hl .w{display:inline-block;overflow:hidden;vertical-align:top;padding:.12em .08em .16em 0;margin:-.12em -.08em -.16em 0}
html[lang="te"] .hl .w,html[lang="hi"] .hl .w{padding-top:.24em;margin-top:-.24em}
.hl .wi{display:inline-block;transform:translate3d(0,118%,0);transition:transform 1.05s var(--ease);transition-delay:calc(var(--d,0ms) + var(--i,0)*55ms)}
.hl.in .wi{transform:none}
.hl .em{font-style:italic;color:var(--accent)}
html[lang="te"] .hl .em,html[lang="hi"] .hl .em{font-style:normal}
.h2{font-size:var(--fs-h2);color:var(--ink);max-width:14em}
html[lang="te"] .h2{font-size:clamp(1.9rem,1.1rem + 2.9vw,3.6rem)}
html[lang="hi"] .h2{font-size:clamp(2rem,1.1rem + 3.2vw,4rem)}
.sec-forest .hl,.sec-deep .hl,.cta .hl,.hero .hl{color:#F6F5EF}
.sec-forest .hl .em,.sec-deep .hl .em,.cta .hl .em,.hero .hl .em{color:var(--mint-2)}

/* ===== Photography ===== */
.photo{position:relative;margin:0;overflow:hidden;background:var(--bg-2)}
.photo-mask{position:absolute;inset:0;overflow:hidden;clip-path:inset(100% 0 0 0);transform:scale(1.1);transition:clip-path 1.25s var(--ease),transform 1.7s var(--ease)}
.photo.in .photo-mask{clip-path:inset(0 0 0 0);transform:scale(1)}
.photo.in:hover .photo-mask{transform:scale(1.035);transition-duration:1.2s}
.photo img{display:block;width:100%;height:100%;object-fit:cover;filter:var(--img-filter);transform:translate3d(0,var(--py,0px),0) scale(1.14);will-change:transform;user-select:none}

/* ===== Buttons & links ===== */
.btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:.7rem;min-height:48px;padding:.9rem 1.5rem;border-radius:var(--r-pill);border:1px solid transparent;font-weight:700;font-size:.95rem;line-height:1.25;text-align:center;text-decoration:none;overflow:hidden;isolation:isolate;cursor:pointer;transition:color .35s var(--ease),border-color .35s var(--ease),transform .35s var(--ease)}
.btn::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;transform:translateY(101%);transition:transform .55s var(--ease)}
.btn:hover::before,.btn:focus-visible::before{transform:none}
.btn:active{transform:scale(.98)}
.btn-i{display:inline-grid;place-items:center;transition:transform .4s var(--ease)}
.btn:hover .btn-i{transform:translateX(3px)}
.btn-lg{min-height:58px;padding:1.1rem 1.9rem;font-size:1.02rem}
.btn-primary,.btn-nav{background:var(--btn-bg);color:var(--btn-fg)}
.btn-primary::before,.btn-nav::before{background:var(--btn-hover)}
.btn-primary:hover,.btn-nav:hover{color:var(--btn-hover-fg)}
.btn-light{background:#F6F5EF;color:#173F2F}
.btn-light::before{background:var(--mint)}
.btn-light:hover{color:#0F2D21}
.btn-outline{border-color:rgba(246,245,239,.6);color:#F6F5EF;background:rgba(246,245,239,.04)}
.btn-outline::before{background:#F6F5EF}
.btn-outline:hover{color:#173F2F;border-color:#F6F5EF}
.btn-nav{min-height:42px;padding:.55rem 1.1rem;font-size:.85rem}
.nav:not(.solid) .btn-nav{background:#F6F5EF;color:#173F2F}
.nav:not(.solid) .btn-nav::before{background:var(--mint)}
.tlink{display:inline-flex;align-items:center;gap:.45rem;font-weight:700;color:var(--ink);padding-bottom:2px;border-bottom:1px solid var(--line);overflow-wrap:anywhere;transition:border-color .3s,color .3s}
.tlink:hover{color:var(--accent);border-color:var(--accent)}
.tlink svg{flex:none;transition:transform .35s var(--ease)}
.tlink:hover svg{transform:translate(2px,-2px)}
.tlink-light{color:#F6F5EF;border-color:rgba(246,245,239,.4)}
.tlink-light:hover{color:var(--mint-2);border-color:var(--mint-2)}
.icon-btn{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:50%;border:1px solid var(--line);background:transparent;color:inherit;cursor:pointer;transition:background-color .3s,border-color .3s,transform .4s var(--ease)}
.icon-btn:hover{background:rgba(127,160,140,.18);transform:rotate(14deg)}
.nav:not(.solid) .icon-btn{border-color:rgba(255,255,255,.4)}
[data-theme="light"] .i-sun,[data-theme="dark"] .i-moon{display:none}

/* ===== Language switch ===== */
.lang{display:inline-flex;align-items:center;gap:2px;padding:3px;border:1px solid var(--line);border-radius:var(--r-pill)}
.nav:not(.solid) .lang{border-color:rgba(255,255,255,.4)}
.lang-b{min-height:34px;padding:.3rem .7rem;border:0;border-radius:var(--r-pill);background:transparent;color:inherit;font:inherit;font-size:.8125rem;font-weight:700;line-height:1;cursor:pointer;transition:background-color .3s,color .3s}
.lang-b:hover{background:rgba(127,160,140,.2)}
.lang-b.on{background:var(--btn-bg);color:var(--btn-fg)}
.nav:not(.solid) .lang-b.on{background:#F6F5EF;color:#173F2F}
.lang-b .lf{display:none}
.lang-lg .lang-b,.lang-foot .lang-b{min-height:44px;padding:.5rem 1rem;font-size:.95rem}
.lang-lg .lf,.lang-foot .lf{display:inline}
.lang-lg .ls,.lang-foot .ls{display:none}
.lang-lg,.lang-foot{border-color:rgba(246,245,239,.3);color:#F6F5EF}
.lang-lg .lang-b.on,.lang-foot .lang-b.on{background:#F6F5EF;color:#173F2F}

/* ===== Splash ===== */
.splash{position:fixed;inset:0;z-index:100;display:grid;place-items:center;background:var(--bg);color:var(--ink);clip-path:inset(0 0 0 0);transition:clip-path 1s var(--ease-io)}
.splash.leaving{clip-path:inset(0 0 100% 0);pointer-events:none}
.splash-inner{display:grid;justify-items:center;gap:.5rem;text-align:center;padding:2rem;transition:opacity .45s ease,transform .9s var(--ease)}
.splash.leaving .splash-inner{opacity:0;transform:translateY(-24px) scale(1.04)}
.splash-logo{animation:splashIn 1s var(--ease) both}
.logo-anim .lm-sprout{transform-box:fill-box;transform-origin:50% 100%;animation:sprout .85s .2s var(--ease) both}
.logo-anim .lm-bar{transform-box:fill-box;transform-origin:50% 100%;animation:barUp .7s var(--ease) both}
.logo-anim .lm-bar.b1{animation-delay:.4s}.logo-anim .lm-bar.b2{animation-delay:.5s}.logo-anim .lm-bar.b3{animation-delay:.6s}
.splash-word{margin-top:.9rem;font-weight:800;font-size:clamp(1.9rem,6vw,2.7rem);letter-spacing:-.03em;line-height:1.1;animation:fadeUp .9s .5s var(--ease) both}
.splash-sub{color:var(--muted);text-transform:uppercase;letter-spacing:.2em;font-size:.72rem;font-weight:700;animation:fadeUp .9s .65s var(--ease) both}
html[lang="te"] .splash-sub,html[lang="hi"] .splash-sub{text-transform:none;letter-spacing:.05em;font-size:.85rem}
.splash-bar{width:120px;height:2px;margin-top:1.3rem;overflow:hidden;border-radius:2px;background:var(--line);animation:fadeUp .9s .8s var(--ease) both}
.splash-bar i{display:block;width:40%;height:100%;background:var(--accent);animation:sweep 1.15s var(--ease-io) infinite}
.splash-skip{position:absolute;right:var(--pad-x);bottom:1.6rem;min-height:44px;padding:.55rem 1.1rem;border-radius:var(--r-pill);border:1px solid var(--line);background:transparent;color:var(--ink);font:inherit;font-size:.85rem;font-weight:700;cursor:pointer;transition:background-color .3s}
.splash-skip:hover{background:rgba(127,160,140,.2)}
@keyframes splashIn{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:none}}
@keyframes sprout{from{opacity:0;transform:scale(.25) translateY(12px)}to{opacity:1;transform:none}}
@keyframes barUp{from{transform:scaleY(0)}to{transform:none}}
@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes sweep{from{transform:translateX(-100%)}to{transform:translateX(260%)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes fadeIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
@keyframes cue{0%{transform:translateY(-100%)}60%,100%{transform:translateY(100%)}}

/* ===== Progress, rail, cursor ===== */
.topbar{position:fixed;top:0;left:0;right:0;height:3px;z-index:90;pointer-events:none}
.topbar i{display:block;height:100%;background:var(--rail-fill);transform-origin:0 50%;transform:scaleX(var(--p,0))}
.rail{display:none}
.cursor{position:fixed;inset:0;z-index:45;pointer-events:none;display:none}
.has-cursor .cursor{display:block}
.cursor-dot,.cursor-ring{position:fixed;left:0;top:0;opacity:0;transition:opacity .3s}
.cursor.on .cursor-dot,.cursor.on .cursor-ring{opacity:1}
.cursor-dot{width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:#F6F5EF;box-shadow:0 0 0 1px rgba(10,30,22,.65)}
.cursor-ring i{display:block;width:36px;height:36px;margin:-18px 0 0 -18px;border-radius:50%;border:1.5px solid #F6F5EF;box-shadow:0 0 0 1px rgba(10,30,22,.45),inset 0 0 0 1px rgba(10,30,22,.25);transition:transform .4s var(--ease),background-color .3s}
.cursor.hover .cursor-ring i{transform:scale(1.65);background:rgba(246,245,239,.16)}
.cursor.hover .cursor-dot{transform-origin:center}
.cursor.down .cursor-ring i{transform:scale(.8)}

/* ===== Navigation ===== */
.nav{position:fixed;top:14px;left:0;right:0;z-index:60;padding-inline:var(--pad-x);pointer-events:none;color:#F6F5EF}
.nav-in{pointer-events:auto;max-width:var(--maxw);margin-inline:auto;height:64px;display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding:0 .6rem 0 1.05rem;border-radius:var(--r-pill);border:1px solid transparent;transition:background-color .4s,border-color .4s,box-shadow .4s,backdrop-filter .4s}
.nav.solid .nav-in{background:var(--glass);-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);border-color:var(--line);box-shadow:var(--shadow);color:var(--ink)}
.nav.open .nav-in{background:transparent;border-color:transparent;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;color:#F6F5EF}
.nav.open{--focus:#fff}
.brand{display:inline-flex;align-items:center;gap:.7rem;text-decoration:none;color:inherit;min-height:44px}
.brand-name{font-weight:800;font-size:1.18rem;letter-spacing:-.03em;line-height:1}
.logo-mark{display:block;flex:none}
.nav-links{display:none}
.nav-links ul{display:flex;gap:.1rem}
.nav-link{position:relative;display:inline-flex;align-items:center;min-height:44px;padding:.5rem .7rem;font-size:.875rem;font-weight:700;text-decoration:none;opacity:.86;transition:opacity .3s}
.nav-link span{position:relative}
.nav-link span::after{content:"";position:absolute;left:0;right:0;bottom:-5px;height:2px;border-radius:2px;background:currentColor;transform:scaleX(0);transform-origin:left;transition:transform .45s var(--ease)}
.nav-link:hover,.nav-link[aria-current="true"]{opacity:1}
.nav-link:hover span::after,.nav-link[aria-current="true"] span::after{transform:scaleX(1)}
.nav-tools{display:flex;align-items:center;gap:.5rem}
.nav-lang,.nav-cta{display:none}
.burger{position:relative;width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:transparent;color:inherit;cursor:pointer;transition:background-color .3s}
.nav.solid:not(.open) .burger{border-color:var(--line)}
.burger span{position:absolute;left:14px;right:14px;height:2px;border-radius:2px;background:currentColor;transition:transform .5s var(--ease),top .5s var(--ease)}
.burger span:nth-child(1){top:19px}.burger span:nth-child(2){top:25px}
.burger.on span:nth-child(1){top:22px;transform:rotate(45deg)}
.burger.on span:nth-child(2){top:22px;transform:rotate(-45deg)}
.mmenu{position:fixed;inset:0;z-index:55;display:flex;flex-direction:column;justify-content:space-between;gap:1.5rem;padding:96px var(--pad-x) 1.6rem;background:var(--forest-deep);color:#F6F5EF;overflow-y:auto;visibility:hidden;clip-path:inset(0 0 100% 0);transition:clip-path .75s var(--ease),visibility 0s .75s}
.mmenu.open{visibility:visible;clip-path:inset(0 0 0 0);transition:clip-path .75s var(--ease),visibility 0s}
.mmenu li{opacity:0;transform:translateY(18px);transition:opacity .6s var(--ease),transform .7s var(--ease)}
.mmenu.open li{opacity:1;transform:none;transition-delay:calc(.2s + var(--i)*70ms)}
.mmenu li a{display:flex;align-items:baseline;gap:1rem;padding:.4rem 0;border-bottom:1px solid rgba(246,245,239,.14);text-decoration:none;font-size:clamp(1.55rem,5.4vh,2.5rem);line-height:1.25}
.mmenu li a[aria-current="true"]{color:var(--mint-2)}
.mm-n{font-family:var(--f-sans);font-size:.78rem;font-weight:700;letter-spacing:.12em;opacity:.6;min-width:1.8rem}
.mm-foot{display:grid;gap:1.1rem}
.mm-row{display:flex;align-items:center;gap:.8rem;flex-wrap:wrap}
.mmenu .icon-btn{border-color:rgba(246,245,239,.4)}

/* ===== Hero ===== */
.hero{position:relative;isolation:isolate;overflow:hidden;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:flex-end;color:#F6F5EF}
.hero-bg{position:absolute;inset:0;z-index:-2;overflow:hidden;background:#12281E;opacity:0;transform:scale(1.08);transition:opacity 1.6s var(--ease),transform 2.6s var(--ease)}
.ready .hero-bg{opacity:1;transform:none}
.hero-bg picture{display:block;width:100%;height:100%}
.hero-bg img{display:block;width:100%;height:100%;object-fit:cover;object-position:62% 50%;transform:translate3d(0,var(--py,0px),0) scale(1.14);will-change:transform}
.hero-shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(7,20,14,.66) 0%,rgba(7,20,14,.08) 30%,rgba(7,20,14,.34) 58%,rgba(7,20,14,.9) 100%),linear-gradient(90deg,rgba(7,20,14,.62) 0%,rgba(7,20,14,0) 64%)}
.hero-in{padding-top:clamp(7.5rem,17vh,10rem);padding-bottom:clamp(1.5rem,3vh,2.2rem)}
.eyebrow{display:inline-block;max-width:34rem;color:var(--mint-2);margin-bottom:1.4rem;line-height:1.6}
.hero-title{font-size:clamp(2.6rem,min(7.2vw,12.8vh),6.8rem);max-width:11.6em;margin-bottom:2rem}
html[lang="te"] .hero-title{font-size:clamp(2.1rem,min(5.3vw,9.4vh),4.9rem);max-width:13em}
html[lang="hi"] .hero-title{font-size:clamp(2.2rem,min(5.8vw,10vh),5.4rem);max-width:13em}
.hero-sub{max-width:38rem;font-size:clamp(1rem,.92rem + .45vw,1.2rem);line-height:1.62;color:rgba(246,245,239,.9)}
.hero-cta{display:flex;flex-wrap:wrap;gap:.8rem;margin-top:2rem}
.hero-foot{display:flex;align-items:center;justify-content:space-between;gap:1.5rem;padding-bottom:clamp(1.2rem,3vh,2rem)}
.hero-foot::before{content:"";position:absolute;left:var(--pad-x);right:var(--pad-x);top:0;height:1px;background:rgba(246,245,239,.22)}
.hero-foot{position:relative;padding-top:1.1rem;margin-top:clamp(1.6rem,5vh,3.5rem)}
.hrv{opacity:0;transform:translate3d(0,22px,0);transition:opacity 1s var(--ease) var(--d,0ms),transform 1.1s var(--ease) var(--d,0ms)}
.ready .hrv{opacity:1;transform:none}
.cue{display:inline-flex;align-items:center;gap:.8rem;min-height:44px;font-size:.8rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;text-decoration:none;color:#F6F5EF}
html[lang="te"] .cue,html[lang="hi"] .cue{text-transform:none;letter-spacing:.04em;font-size:.9rem}
.cue-line{position:relative;display:block;width:1px;height:38px;background:rgba(246,245,239,.3);overflow:hidden}
.cue-line i{position:absolute;inset:0;background:#F6F5EF;animation:cue 2.2s var(--ease-io) infinite}
.hero-meta{display:none;gap:1.4rem;font-size:.85rem;font-weight:700;color:rgba(246,245,239,.88)}
.hero-meta span+span::before{content:"·";margin-right:1.4rem;opacity:.6}
.hero-cap{font-size:.78rem;color:rgba(246,245,239,.72);text-align:right;max-width:15rem;line-height:1.4}

/* ===== Trust strip ===== */
.trust{background:var(--bg);border-bottom:1px solid var(--line)}
.trust-list{display:grid;grid-template-columns:1fr}
.trust-i{display:flex;align-items:center;gap:1.1rem;padding:1.5rem 0;border-top:1px solid var(--line)}
.trust-i:first-child{border-top:0}
.trust-k{flex:none;min-width:4.6rem;font-size:clamp(2.1rem,6vw,2.8rem);line-height:1;color:var(--accent)}
html[lang="te"] .trust-k,html[lang="hi"] .trust-k{font-size:clamp(1.5rem,4.6vw,2.1rem)}
.trust-t{font-weight:800;font-size:1rem;line-height:1.3;margin-bottom:.25rem}
.trust-d{font-size:.9rem;line-height:1.5;color:var(--ink-2)}

/* ===== Section header ===== */
.sec-head{display:grid;gap:1.8rem;margin-bottom:clamp(2.8rem,6vw,5rem)}

/* ===== Problem ===== */
.sec-problem{background:var(--bg)}
.pb{display:grid;gap:1.8rem;align-items:center;margin-bottom:clamp(3.5rem,8vw,7rem)}
.pb-text{max-width:30rem}
.pb-num{display:block;font-size:clamp(4rem,10vw,8rem);line-height:.95;color:transparent;-webkit-text-stroke:1px var(--accent);margin-bottom:.8rem;font-weight:400 !important}
.pb-tag{display:inline-block;color:var(--accent);margin-bottom:.8rem}
.pb-text h3{font-size:var(--fs-h3);line-height:1.12;color:var(--ink);margin-bottom:1rem}
html[lang="te"] .pb-text h3,html[lang="hi"] .pb-text h3{font-size:clamp(1.5rem,1.1rem + 1.3vw,2.1rem);line-height:1.35}
.pb-text p{color:var(--ink-2);font-size:1.05rem;line-height:1.7}
.pb-duo{display:grid;gap:3.5rem;align-items:start}
.pb-media{position:relative}
.pb-card .pb-text{margin-top:1.6rem}
.pb-card:first-child .pb-text{margin-top:3.4rem}
.pb-inset{position:absolute !important;right:1rem;bottom:-2.2rem;width:32%;border:6px solid var(--bg);box-shadow:var(--shadow)}
.dd-wrap{margin-top:clamp(3rem,7vw,6rem)}
.dd{background:var(--forest);color:#F6F5EF;border-radius:var(--r-lg);padding:clamp(1.3rem,4vw,3.4rem)}
.dd-head{display:grid;gap:.8rem;margin-bottom:clamp(1.6rem,4vw,2.8rem)}
.dd-head h3{font-size:clamp(1.8rem,1.2rem + 2vw,2.8rem);line-height:1.15}
.dd-head p{max-width:34rem;font-size:.95rem;color:rgba(246,245,239,.82);line-height:1.6}
.dd-chart{display:flex;gap:clamp(.3rem,1.6vw,1.2rem)}
.dd-col{flex:1;min-width:0;display:flex;flex-direction:column}
.dd-area{position:relative;height:clamp(170px,30vw,290px);border-bottom:1px solid rgba(246,245,239,.4)}
.dd-seg{position:absolute;left:10%;right:10%;border-radius:3px;transform:scaleY(0);transform-origin:50% 100%;transition:transform 1s var(--ease) var(--d,0ms)}
.dd.in .dd-seg{transform:none}
.dd-full{background:rgba(246,245,239,.92)}
.dd-cut{transform-origin:50% 0;background:repeating-linear-gradient(135deg,rgba(246,245,239,.55) 0 4px,rgba(246,245,239,.12) 4px 8px);border:1px dashed rgba(246,245,239,.8)}
.dd-net{background:var(--mint)}
.dd-lbl{margin-top:.75rem;text-align:center;font-size:max(.78rem,12.5px);font-weight:700;line-height:1.3;color:rgba(246,245,239,.92);overflow-wrap:anywhere}
.closing{margin-top:clamp(2.8rem,6vw,5rem);max-width:21ch;font-size:clamp(1.7rem,1.1rem + 2.6vw,3.3rem);line-height:1.16;color:var(--ink);padding-left:1.2rem;border-left:2px solid var(--accent)}
html[lang="te"] .closing,html[lang="hi"] .closing{font-size:clamp(1.5rem,1rem + 2vw,2.5rem);line-height:1.4;max-width:26ch}

/* ===== Solution ===== */
.sec-forest{background:var(--forest);color:#F6F5EF}
.sol-grid{display:grid;gap:3.2rem}
.sec-forest .lead{color:rgba(246,245,239,.86)}
.sol-p2{margin-top:1.4rem;padding-left:1.1rem;border-left:2px solid var(--mint);color:#F6F5EF;font-size:1.02rem;max-width:34rem}
.sol-badge{display:inline-block;border:1px solid rgba(246,245,239,.4);border-radius:var(--r-pill);padding:.4rem .95rem;color:var(--mint-2);margin-bottom:1.2rem}
.sol-stage{display:flex;gap:1.2rem;padding:1.35rem 0;border-top:1px solid rgba(246,245,239,.2)}
.sol-n{flex:none;min-width:3.2rem;font-size:2.4rem;line-height:1;color:var(--mint);font-weight:400 !important}
.sol-stage h3{font-size:1.2rem;font-weight:800;line-height:1.3;margin-bottom:.2rem}
.sol-stage p{color:rgba(246,245,239,.8);font-size:.98rem}
.sol-final{display:flex;align-items:center;gap:1rem;margin-top:1.2rem;padding:1.1rem 1.3rem;border:1px solid rgba(246,245,239,.22);background:rgba(246,245,239,.07);border-radius:var(--r-md)}
.sol-final strong{display:block;font-size:1.1rem;line-height:1.3}
.sol-final span{display:block;font-size:.88rem;color:rgba(246,245,239,.8)}

/* ===== Workflow (scroll-driven) ===== */
.sec-how{background:var(--bg-2)}
.wf{position:relative}
.wf-stage-col{display:none}
.wf-steps{position:relative;padding-left:3.1rem}
.wf-steps::before,.wf-steps::after{content:"";position:absolute;left:11px;top:.6rem;bottom:.6rem;width:2px;border-radius:2px;background:var(--line)}
.wf-steps::after{background:var(--accent);transform-origin:50% 0;transform:scaleY(var(--wp,0));bottom:.6rem}
.wf-step{position:relative;padding-bottom:3.6rem}
.wf-step:last-child{padding-bottom:0}
.wf-step::before{content:"";position:absolute;left:calc(-3.1rem + 3px);top:.35rem;width:18px;height:18px;border-radius:50%;background:var(--bg-2);border:2px solid var(--accent);transition:background-color .4s}
.wf-step.on::before{background:var(--accent)}
.wf-step-in{max-width:32rem}
.wf-kicker{display:flex;align-items:center;gap:.8rem;color:var(--muted);margin-bottom:.8rem}
.wf-n{font-size:2.6rem;line-height:1;color:var(--accent);font-weight:400 !important;letter-spacing:0}
.wf-step h3{font-size:clamp(1.8rem,1.3rem + 1.8vw,2.8rem);line-height:1.1;color:var(--ink);margin-bottom:.8rem}
html[lang="te"] .wf-step h3,html[lang="hi"] .wf-step h3{font-size:clamp(1.55rem,1.2rem + 1.2vw,2.2rem);line-height:1.35}
.wf-lead{font-weight:800;font-size:1.1rem;line-height:1.4;color:var(--ink);margin-bottom:1rem}
.step-art-box{background:var(--forest);border-radius:var(--r-md);padding:1rem .6rem;margin-bottom:1.3rem}
.step-art-box .art{max-width:420px;margin-inline:auto}
.wf-d{color:var(--ink-2);margin-bottom:1.1rem}
.wf-bul{display:grid;gap:.55rem;margin-bottom:1.3rem}
.wf-bul li{display:flex;align-items:flex-start;gap:.65rem;font-weight:700;font-size:.97rem;line-height:1.45}
.wf-bul svg{flex:none;margin-top:.15rem;color:var(--accent)}
.wf-note{padding-left:1rem;border-left:2px solid var(--accent);font-size:.9rem;line-height:1.6;color:var(--muted)}

.art{display:block;width:100%;height:auto;overflow:visible}
.at{fill:#F6F5EF;font-size:15px;font-weight:600}
.at-s{font-size:14.5px;font-weight:500;fill-opacity:.85}
.at-b{font-size:16px;font-weight:800}
.at-dark{fill:#173F2F}
.al{stroke:#F6F5EF;stroke-opacity:.85;stroke-width:1.8;fill:none;stroke-linecap:round;stroke-linejoin:round}
.al-dash{stroke-dasharray:4 5;stroke-opacity:.65}
.pop{opacity:0;transform:translateY(10px);transition:opacity .6s var(--ease),transform .8s var(--ease)}
.art.on .pop{opacity:1;transform:none}
.grow{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0);transition:transform 1s var(--ease)}
.art.on .grow{transform:none}
.dpop{opacity:0;transition:opacity .5s ease}
.art.on .dpop{opacity:1}

/* ===== Needs ===== */
.sec-needs{background:var(--bg);padding-top:var(--sec-y)}
.crops{display:grid;gap:2.4rem}
.crop .photo{aspect-ratio:5/4 !important}
.crop-cap{padding-top:1.1rem}
.crop-n{display:block;font-size:.8rem;font-weight:800;letter-spacing:.12em;color:var(--accent);margin-bottom:.3rem}
.crop-cap h3{font-size:clamp(1.8rem,1.3rem + 1.3vw,2.4rem);line-height:1.12;margin-bottom:.4rem}
html[lang="te"] .crop-cap h3,html[lang="hi"] .crop-cap h3{font-size:clamp(1.5rem,1.2rem + 1vw,2rem);line-height:1.35}
.crop-cap p{color:var(--ink-2);font-size:.98rem}
.yard{position:relative;isolation:isolate;overflow:hidden;min-height:clamp(560px,82vh,840px);margin-top:clamp(4rem,9vw,8rem);display:flex;align-items:flex-end;color:#F6F5EF}
.yard-bg{position:absolute !important;inset:0;z-index:-2}
.yard-shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(7,20,14,.3) 0%,rgba(7,20,14,.45) 40%,rgba(7,20,14,.92) 100%)}
.yard-in{padding-block:clamp(3rem,8vw,6rem)}
.markets{display:grid;gap:1.8rem}
.market{padding-top:1.2rem;border-top:1px solid rgba(246,245,239,.4)}
.mk-n{display:block;font-size:.8rem;font-weight:800;letter-spacing:.12em;color:var(--mint-2);margin-bottom:.4rem}
.market h3{font-size:clamp(1.7rem,1.3rem + 1.2vw,2.3rem);line-height:1.12;margin-bottom:.4rem;color:#fff}
html[lang="te"] .market h3,html[lang="hi"] .market h3{font-size:clamp(1.45rem,1.2rem + .9vw,1.9rem);line-height:1.35}
.market p{color:rgba(246,245,239,.88);font-size:.98rem}
.yard-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem 2rem;margin-top:clamp(2rem,5vw,3.5rem);padding-top:1.2rem;border-top:1px solid rgba(246,245,239,.22)}
.yard-foot p{max-width:40rem;font-size:.9rem;line-height:1.6;color:rgba(246,245,239,.86)}

/* ===== Offline ===== */
.sec-deep{background:var(--forest-deep);color:#F6F5EF;overflow:hidden}
.deep-bg{position:absolute;inset:0;opacity:.2;-webkit-mask-image:linear-gradient(90deg,transparent 5%,#000 80%);mask-image:linear-gradient(90deg,transparent 5%,#000 80%)}
.deep-bg img{width:100%;height:100%;object-fit:cover;display:block}
.off-grid{position:relative;display:grid;gap:3.4rem}
.sec-deep .lead{color:rgba(246,245,239,.86)}
.principles{display:grid;gap:.75rem 1.6rem;margin-top:2.2rem}
.principles li{display:flex;align-items:center;gap:.7rem;font-weight:700;font-size:.98rem;line-height:1.4}
.principles svg{flex:none;color:var(--mint)}
.og{display:flex;flex-direction:column;align-items:center;gap:.5rem;text-align:center}
.og-vis{position:relative;width:min(100%,380px);aspect-ratio:1;display:grid;place-items:center}
.og-ring{position:absolute;border-radius:50%;border:1px dashed rgba(246,245,239,.38)}
.og-ring::after{content:"";position:absolute;top:-4px;left:50%;width:8px;height:8px;margin-left:-4px;border-radius:50%;background:var(--mint)}
.og-ring.r1{inset:25%;animation:spin 30s linear infinite}
.og-ring.r2{inset:11%;animation:spin 44s linear infinite reverse}
.og-ring.r3{inset:0;animation:spin 62s linear infinite}
.og-core{position:relative;border-radius:22px;box-shadow:0 0 0 12px rgba(246,245,239,.06),0 0 0 30px rgba(246,245,239,.04)}
.og-cloud{position:absolute;top:5%;right:5%;display:grid;place-items:center;width:60px;height:60px;border-radius:50%;border:1px dashed rgba(246,245,239,.6);background:rgba(246,245,239,.08);color:rgba(246,245,239,.9)}
.og-device{font-weight:800;font-size:1.05rem;margin-top:.6rem}
.og-none{font-size:.9rem;color:rgba(246,245,239,.78)}
.og-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:.5rem;margin-top:.8rem}
.og-chips li{padding:.4rem .95rem;border:1px solid rgba(246,245,239,.35);border-radius:var(--r-pill);font-size:.85rem;font-weight:700;line-height:1.4}
.install{position:relative;margin-top:clamp(3rem,7vw,5.5rem);padding-top:2rem;border-top:1px solid rgba(246,245,239,.2)}
.inst-title{color:var(--mint-2);margin-bottom:1.5rem}
.install ul{display:grid;gap:1.6rem}
.install strong{display:block;font-size:1.1rem;margin-bottom:.3rem}
.install p{color:rgba(246,245,239,.82);font-size:.97rem}

/* ===== Vision ===== */
.sec-vision{background:var(--bg)}
.vis-grid{display:grid;gap:2.6rem}
.vis-tag{display:flex;flex-wrap:wrap;align-items:center;gap:.8rem;margin-bottom:1.6rem;font-size:.9rem;font-weight:700;color:var(--muted)}
.sol-copy .hl,.off-copy .hl,.vis-copy .hl,.about-copy .hl{margin-bottom:1.8rem}
.vis-list{margin-top:2.4rem}
.vis-list li{display:flex;gap:1.1rem;padding:1.15rem 0;border-top:1px solid var(--line)}
.vis-list li:last-child{border-bottom:1px solid var(--line)}
.vis-n{flex:none;min-width:2.6rem;font-size:1.9rem;line-height:1.1;color:var(--accent);font-weight:400 !important}
.vis-list h3{font-size:1.12rem;font-weight:800;line-height:1.35;margin-bottom:.15rem}
.vis-list p{color:var(--ink-2);font-size:.96rem}
.fine{margin-top:1.4rem;font-size:.88rem;color:var(--muted);line-height:1.6}

/* ===== About ===== */
.sec-about{background:var(--bg-2)}
.about-grid{display:grid;gap:2.6rem}
.about-copy .lead{margin-bottom:1rem;color:var(--ink)}
.about-copy>p:not(.lead):not(.label){color:var(--ink-2);max-width:36rem;margin-bottom:.9rem}
.builder{display:flex;align-items:center;gap:1rem;margin-top:1.8rem;padding-top:1.4rem;border-top:1px solid var(--line);max-width:36rem}
.builder strong{display:block;font-size:1.1rem;line-height:1.3}
.builder span{display:block;font-size:.9rem;color:var(--muted)}
.about-links{display:flex;flex-wrap:wrap;align-items:center;gap:1rem 1.6rem;margin-top:1.6rem}

/* ===== FAQ ===== */
.sec-faq{background:var(--bg)}
.faq-grid{display:grid;gap:2.2rem}
.faq-i{border-bottom:1px solid var(--line)}
.faq-i:first-child{border-top:1px solid var(--line)}
.faq-i summary{display:flex;align-items:center;justify-content:space-between;gap:1.2rem;min-height:64px;padding:1.1rem 0;list-style:none;cursor:pointer;font-weight:800;font-size:1.06rem;line-height:1.4}
.faq-i summary::-webkit-details-marker{display:none}
.faq-i summary:hover{color:var(--accent)}
.plus{position:relative;flex:none;width:22px;height:22px}
.plus::before,.plus::after{content:"";position:absolute;left:3px;right:3px;top:10px;height:2px;border-radius:2px;background:currentColor;transition:transform .45s var(--ease)}
.plus::after{transform:rotate(90deg)}
.faq-i[open] .plus::after{transform:rotate(0)}
.faq-i p{padding:0 2.2rem 1.4rem 0;color:var(--ink-2);max-width:42rem}
.faq-i[open] p{animation:fadeIn .5s var(--ease)}

/* ===== Final CTA ===== */
.cta{position:relative;isolation:isolate;overflow:hidden;min-height:min(92vh,860px);display:flex;align-items:center;padding-block:clamp(5rem,10vw,8rem);color:#F6F5EF}
.cta-bg{position:absolute !important;inset:0;z-index:-2}
.cta-shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(15,45,33,.95) 0%,rgba(23,63,47,.84) 48%,rgba(23,63,47,.55) 100%)}
.cta-title{font-size:clamp(2.4rem,1.1rem + 5.2vw,5.8rem);max-width:14em}
html[lang="te"] .cta-title{font-size:clamp(2rem,1rem + 3.4vw,4rem);max-width:15em}
html[lang="hi"] .cta-title{font-size:clamp(2.1rem,1rem + 3.8vw,4.4rem);max-width:15em}
.cta-p{margin-top:1.6rem;max-width:36rem;font-size:var(--fs-lead);line-height:1.62;color:rgba(246,245,239,.9)}
.cta-actions{display:flex;flex-wrap:wrap;align-items:center;gap:1.2rem 1.8rem;margin-top:2.2rem}

/* ===== Footer ===== */
.foot{background:var(--forest-deep);color:#F6F5EF;padding:clamp(3.5rem,7vw,5.5rem) 0 2rem}
.foot-grid{display:grid;gap:2.6rem}
.foot-tag{margin-top:1.4rem;font-size:clamp(1.5rem,1.1rem + 1.3vw,2.1rem);line-height:1.2;max-width:19em}
html[lang="te"] .foot-tag,html[lang="hi"] .foot-tag{font-size:clamp(1.3rem,1rem + 1vw,1.7rem);line-height:1.5}
.foot-desc{margin-top:1rem;max-width:26rem;color:rgba(246,245,239,.78);font-size:.96rem}
.fh{color:var(--mint-2);margin-bottom:1rem}
.fh-gap{margin-top:1.8rem}
.foot li a{display:inline-flex;align-items:center;min-height:36px;color:rgba(246,245,239,.88);font-size:.97rem;text-decoration:none;background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .4s var(--ease),color .3s}
.foot li a:hover{color:#fff;background-size:100% 1px}
.foot .mail{overflow-wrap:anywhere}
.foot-base{display:grid;gap:.7rem;margin-top:clamp(2.6rem,6vw,4rem);padding-top:1.6rem;border-top:1px solid rgba(246,245,239,.18);font-size:.85rem;color:rgba(246,245,239,.78)}
.foot-fine{font-size:.8rem;max-width:52rem;color:rgba(246,245,239,.7)}
.foot-top{display:inline-flex;align-items:center;gap:.5rem;min-height:44px;width:fit-content;font-weight:800;color:#F6F5EF;text-decoration:none}
.foot-top span{transition:transform .35s var(--ease)}
.foot-top:hover span{transform:translateY(-3px)}

/* ===== Tablet ≥ 640 ===== */
@media (min-width:640px){
  .trust-list{grid-template-columns:1fr 1fr}
  .trust-i{border-top:1px solid var(--line)}
  .trust-i:nth-child(-n+2){border-top:0}
  .trust-i:nth-child(even){padding-left:1.6rem;border-left:1px solid var(--line)}
  .nav-lang{display:inline-flex}
  .principles{grid-template-columns:1fr 1fr}
  .hero-meta{display:flex}
}
@media (min-width:720px){
  .crops{grid-template-columns:repeat(3,1fr);gap:1.4rem}
  .crop .photo{aspect-ratio:3/4 !important}
  .crop:nth-child(2){margin-top:3.2rem}
  .markets{grid-template-columns:repeat(3,1fr);gap:2rem}
  .install ul{grid-template-columns:repeat(3,1fr);gap:2.2rem}
  .foot-grid{grid-template-columns:1fr 1fr}
  .foot-brand{grid-column:1/-1}
}
@media (min-width:860px){
  .sec-head{grid-template-columns:1.35fr 1fr;align-items:end;gap:4rem}
  .pb-a{grid-template-columns:7fr 5fr;gap:clamp(2.5rem,6vw,5.5rem)}
  .pb-b{grid-template-columns:6fr 5fr;gap:clamp(2.5rem,6vw,5.5rem)}
  .pb-b .pb-photo{justify-self:end;width:100%;max-width:30rem}
  .pb-duo{grid-template-columns:1fr 1fr;gap:clamp(2.5rem,5vw,4.5rem)}
  .pb-card:nth-child(2){margin-top:clamp(2rem,5vw,5rem)}
  .pb-card:nth-child(2) .pb-text{margin-top:1.6rem}
  .dd-head{grid-template-columns:1fr 1fr;align-items:end;gap:3rem}
  .about-grid{grid-template-columns:5fr 6fr;gap:clamp(3rem,7vw,6.5rem);align-items:center}
  .faq-grid{grid-template-columns:5fr 7fr;gap:clamp(3rem,7vw,6rem)}
  .foot-grid{grid-template-columns:1.7fr 1fr 1fr 1.3fr}
  .foot-brand{grid-column:auto}
  .foot-base{grid-template-columns:1fr auto;align-items:center}
  .foot-base .foot-fine{grid-column:1}
  .foot-top{grid-column:2;grid-row:1/span 3;align-self:end}
}
@media (min-width:960px){
  .sol-grid{grid-template-columns:1fr 1fr;gap:clamp(3rem,7vw,6.5rem);align-items:start}
  .off-grid{grid-template-columns:1.1fr .9fr;gap:clamp(3rem,6vw,5.5rem);align-items:center}
  .vis-grid{grid-template-columns:5fr 6fr;gap:clamp(3rem,7vw,6.5rem);align-items:start}
  .vis-media{position:sticky;top:7.5rem}
}
@media (min-width:1000px){
  .trust-list{grid-template-columns:repeat(4,1fr)}
  .trust-i{flex-direction:column;align-items:flex-start;gap:.9rem;padding:2rem 1.6rem 2rem 1.6rem;border-top:0 !important;border-left:1px solid var(--line)}
  .trust-i:first-child{border-left:0;padding-left:0}
  .wf{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(3rem,6vw,5.5rem);align-items:start}
  .wf-stage-col{display:block;position:sticky;top:max(5.8rem,11vh);align-self:start}
  .wf-stage{display:flex;flex-direction:column;gap:1rem;min-height:min(640px,78vh);padding:1.6rem 1.8rem 1.5rem;border-radius:var(--r-lg);background:var(--forest);color:#F6F5EF;box-shadow:var(--shadow)}
  .wf-stage-top{display:flex;align-items:baseline;justify-content:space-between;gap:1rem;padding-bottom:1rem;border-bottom:1px solid rgba(246,245,239,.2)}
  .wf-count{font-size:3.4rem;line-height:1;font-weight:400 !important;letter-spacing:0}
  .wf-count small{font-family:var(--f-sans);font-size:.85rem;font-weight:700;opacity:.6;margin-left:.4rem}
  .wf-stage-title{font-weight:800;font-size:1.05rem;text-align:right;animation:fadeIn .5s var(--ease)}
  .wf-art{position:relative;flex:1;display:grid;place-items:center;min-height:280px}
  .wf-panel{grid-area:1/1;width:100%;max-width:480px;opacity:0;transform:translateY(14px) scale(.985);transition:opacity .6s var(--ease),transform .8s var(--ease);pointer-events:none}
  .wf-panel.on{opacity:1;transform:none}
  .wf-nodes{position:relative;display:flex}
  .wf-nodes::before,.wf-nodes::after{content:"";position:absolute;left:12.5%;right:12.5%;top:15px;height:2px;border-radius:2px;background:rgba(246,245,239,.2)}
  .wf-nodes::after{background:var(--mint);transform-origin:0 50%;transform:scaleX(var(--wp,0))}
  .wf-nodes li{position:relative;z-index:1;flex:1}
  .wf-nodes a{display:flex;flex-direction:column;align-items:center;gap:.45rem;min-height:44px;text-decoration:none;color:rgba(246,245,239,.78);font-size:.78rem;font-weight:700;text-align:center;line-height:1.25}
  .wf-nodes .dot{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--forest);border:2px solid rgba(246,245,239,.4);font-size:.82rem;transition:background-color .4s,color .4s,border-color .4s,transform .4s var(--ease)}
  .wf-nodes .past .dot{border-color:var(--mint);color:var(--mint)}
  .wf-nodes a.on{color:#fff}
  .wf-nodes a.on .dot{background:#F6F5EF;color:#173F2F;border-color:#F6F5EF;transform:scale(1.12)}
  .wf-nodes a:hover .dot{border-color:#F6F5EF}
  .wf-steps{padding-left:0}
  .wf-steps::before,.wf-steps::after,.wf-step::before{display:none}
  .wf-step{min-height:78vh;display:flex;align-items:center;padding-bottom:0;scroll-margin-top:10vh;opacity:.42;transition:opacity .6s var(--ease)}
  .wf-step.on{opacity:1}
  .wf-step:last-child{min-height:62vh}
  .step-art{display:none}
}
@media (min-width:1100px){
  .nav-links{display:block}
  .burger{display:none}
  .topbar{display:none}
  .nav-link{padding:.5rem .66rem}
}
@media (min-width:1360px){
  .nav-cta{display:inline-flex}
  .nav-lang .lf{display:inline}
  .nav-lang .ls{display:none}
  .nav-link{padding:.5rem .8rem}
}
@media (min-width:1500px){ .hero-title{font-size:clamp(5.4rem,min(7vw,13vh),7.4rem)} }

/* ===== Small phones ===== */
@media (max-width:719px){
  .step-art-box{margin-left:-2.9rem;padding-inline:.4rem}
  .step-art-box .at{font-size:16.5px}
  .step-art-box .at-s{font-size:15.5px}
  .step-art-box .at-b{font-size:17.5px}
  .hero-bg img{object-position:50% 50%}
  .hero-cta .btn{flex:1 1 100%}
  .hero-foot{align-items:center}
  .hero-cap{text-align:right;max-width:11rem}
  .pb-inset{width:36%;right:.6rem}
  .brand-name{font-size:1.08rem}
  .dd{border-radius:var(--r-md)}
  .splash-skip{bottom:1.1rem}
}
@media (max-width:380px){
  .brand-name{font-size:1rem}
  .nav-in{padding-left:.7rem}
  .btn{padding-inline:1.15rem}
}
@media (max-height:620px) and (min-width:720px){
  .hero-title{font-size:clamp(2.4rem,9vh,4.2rem)}
}

/* ===== Reduced motion — everything visible, nothing animated ===== */
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{animation-duration:.001ms !important;animation-iteration-count:1 !important;animation-delay:0s !important;transition-duration:.001ms !important;transition-delay:0s !important}
  .rv,.hrv{opacity:1 !important;transform:none !important}
  .hl .wi{transform:none !important}
  .photo-mask{clip-path:none !important;transform:none !important}
  .photo img,.hero-bg img{transform:scale(1.02) !important}
  .hero-bg{opacity:1 !important;transform:none !important}
  .pop,.dpop{opacity:1 !important;transform:none !important}
  .grow,.dd-seg{transform:none !important}
  .wf-step{opacity:1 !important}
  .og-ring{animation:none !important}
  .splash{display:none}
}

/* ===== MandiMitra Web App (/app) ===== */
.mm-app-shell{min-height:100dvh;background:var(--bg);color:var(--ink);display:flex;flex-direction:column;padding-bottom:env(safe-area-inset-bottom)}
.mm-app-top{position:sticky;top:0;z-index:60;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px clamp(16px,4vw,40px);padding-top:max(12px,env(safe-area-inset-top));background:var(--surface);border-bottom:1px solid var(--line)}
.mm-brand-btn{display:inline-flex;align-items:center;gap:10px;border:0;background:transparent;color:var(--ink);font-family:var(--display);font-size:1.35rem;font-weight:700;cursor:pointer;padding:4px 0}
.mm-top-tabs{display:flex;align-items:center;gap:6px}
.mm-top-tabs button,.mm-settings-btn,.mm-icon-btn{display:inline-flex;align-items:center;gap:8px;min-height:42px;padding:8px 14px;border-radius:999px;border:1px solid transparent;background:transparent;color:var(--ink-2);font-size:.9rem;font-weight:600;cursor:pointer;transition:background .18s ease,color .18s ease}
.mm-top-tabs button:hover,.mm-settings-btn:hover,.mm-icon-btn:hover{background:var(--surface-2)}
.mm-top-tabs button.active,.mm-settings-btn.active{background:#173F2F;color:#F6F5EF}
[data-theme="dark"] .mm-top-tabs button.active,[data-theme="dark"] .mm-settings-btn.active{background:#8CCBA8;color:#0B1612}
.mm-top-right{display:flex;align-items:center;gap:8px}
.mm-icon-btn{border-color:var(--line)}

.mm-app-main{flex:1;width:100%;max-width:1160px;margin:0 auto;padding:clamp(20px,3.5vw,36px) clamp(16px,4vw,32px)}
.mm-head-row{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:20px}
.mm-h1{font-family:var(--display);font-size:clamp(1.75rem,3.4vw,2.4rem);line-height:1.12;margin:0;color:var(--ink)}
.mm-date-line,.mm-sub{margin:6px 0 0;color:var(--muted);font-size:.95rem}
.mm-kicker{font-size:.78rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin:0 0 8px}

.mm-filter-card{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px;margin-bottom:20px;box-shadow:0 4px 18px rgba(17,40,30,.04)}
.mm-filter-col{display:flex;flex-direction:column;gap:6px}
.mm-filter-col span{font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.mm-filter-col select,.mm-filter-col input,.mm-field select,.mm-field input,.mm-search{width:100%;min-height:44px;padding:8px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font-size:.94rem;font-weight:500}

.mm-table-card,.mm-card{background:var(--surface);border:1px solid var(--line);border-radius:16px;overflow:hidden;box-shadow:0 4px 18px rgba(17,40,30,.04)}
.mm-card{padding:20px}
.mm-card h2,.mm-card h3{margin:0 0 10px;font-size:1.15rem}
.mm-table-banner{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;background:rgba(140,203,168,.16);border-bottom:1px solid var(--line);font-weight:700;font-size:.95rem}
.mm-unit{font-weight:500;font-size:.86rem;color:var(--muted)}
.mm-table-wrap{overflow-x:auto}
.mm-table{width:100%;border-collapse:collapse;text-align:left}
.mm-table th{padding:12px 18px;font-size:.74rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);border-bottom:1px solid var(--line)}
.mm-table td{padding:14px 18px;border-bottom:1px solid var(--line);font-size:.96rem;vertical-align:middle}
.mm-table tr:last-child td{border-bottom:0}
.mm-sub-cell{display:block;font-size:.78rem;color:var(--muted);font-weight:400;margin-top:2px}
.mm-num{font-variant-numeric:tabular-nums}
.mm-price-pill{display:inline-block;padding:5px 12px;border-radius:999px;background:rgba(140,203,168,.26);color:#173F2F;font-weight:700}
[data-theme="dark"] .mm-price-pill{background:rgba(140,203,168,.2);color:#8CCBA8}
.mm-pos{color:#15803d;font-weight:700}
.mm-neg{color:#c8524a;font-weight:700}
[data-theme="dark"] .mm-pos{color:#6ee7b7}
[data-theme="dark"] .mm-neg{color:#fca5a5}
.mm-table-foot{display:flex;align-items:center;gap:8px;padding:12px 18px;font-size:.82rem;color:var(--muted);border-top:1px solid var(--line)}
.mm-dot{width:8px;height:8px;border-radius:999px;flex-shrink:0}
.mm-dot.live{background:#16a34a}
.mm-dot.snap{background:#e8a817}

.mm-grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.mm-grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.mm-row-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.mm-field{display:flex;flex-direction:column;gap:8px;margin-bottom:14px}
.mm-field span{font-size:.84rem;font-weight:600;color:var(--ink-2)}
.mm-pill-row{display:flex;flex-wrap:wrap;gap:8px}
.mm-snap-btn{min-height:40px;padding:8px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink-2);font-size:.84rem;font-weight:600;cursor:pointer}
.mm-snap-btn.active{background:#173F2F;color:#F6F5EF;border-color:#173F2F}
[data-theme="dark"] .mm-snap-btn.active{background:#8CCBA8;color:#0B1612;border-color:#8CCBA8}

.mm-res-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line);font-size:.92rem}
.mm-res-hero{display:flex;justify-content:space-between;align-items:baseline;padding:14px 0 8px;font-size:1rem;font-weight:700}
.mm-res-hero strong{font-size:1.6rem;color:#173F2F}
[data-theme="dark"] .mm-res-hero strong{color:#8CCBA8}
.mm-advice{margin:8px 0 16px;padding:12px 14px;border-radius:10px;background:var(--bg);font-size:.92rem;line-height:1.5;color:var(--ink-2)}
.mm-best{border-color:#173F2F;box-shadow:0 0 0 1px #173F2F}
[data-theme="dark"] .mm-best{border-color:#8CCBA8;box-shadow:0 0 0 1px #8CCBA8}
.mm-cmp-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px}

.mm-primary-btn,.mm-ghost-btn{min-height:44px;padding:10px 20px;border-radius:999px;font-size:.94rem;font-weight:700;cursor:pointer;border:1px solid transparent}
.mm-primary-btn{background:#173F2F;color:#F6F5EF}
[data-theme="dark"] .mm-primary-btn{background:#8CCBA8;color:#0B1612}
.mm-ghost-btn{background:transparent;border-color:var(--line);color:var(--ink)}
.mm-btn-pair{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.mm-toast{padding:6px 12px;border-radius:999px;background:rgba(22,163,74,.14);color:#15803d;font-size:.84rem;font-weight:700}

.mm-onboard-wrap{flex:1;display:grid;place-items:center;padding:24px 16px}
.mm-onboard-card{width:100%;max-width:520px;background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:clamp(20px,4vw,32px);box-shadow:0 12px 36px rgba(17,40,30,.08)}
.mm-q-group{margin:20px 0}
.mm-check-row{display:flex;align-items:flex-start;gap:12px;padding:12px;border:1px solid var(--line);border-radius:12px;margin-bottom:10px;cursor:pointer}
.mm-check-row input{width:20px;height:20px;margin-top:2px;accent-color:#173F2F}
.mm-check-row strong{display:block;font-size:.95rem}
.mm-check-row small{display:block;color:var(--muted);font-size:.84rem;margin-top:2px}

.mm-search{margin-bottom:12px}
.mm-list{display:grid;gap:10px;max-height:360px;overflow-y:auto}
.mm-list-item{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 12px;border:1px solid var(--line);border-radius:10px}
.mm-list-item small{display:block;color:var(--muted);font-size:.8rem;margin-top:2px}
.mm-list-right{display:flex;align-items:center;gap:8px}
.mm-del-btn{border:0;background:transparent;color:#c8524a;font-size:.82rem;font-weight:600;cursor:pointer;min-height:36px}
.mm-settings-card{max-width:680px}

.mm-bottom-tabs{display:none}

@media (max-width: 820px){
  .mm-top-tabs,.mm-hide-sm,.mm-col-hide-sm{display:none}
  .mm-filter-card,.mm-grid-2,.mm-grid-3,.mm-row-2{grid-template-columns:1fr}
  .mm-app-main{padding-bottom:92px}
  .mm-bottom-tabs{
    position:fixed;left:0;right:0;bottom:0;z-index:70;
    display:grid;grid-template-columns:repeat(4,1fr);gap:6px;
    padding:8px 12px max(8px,env(safe-area-inset-bottom));
    background:var(--surface);border-top:1px solid var(--line);
  }
  .mm-bottom-tabs button{
    min-height:48px;border:0;border-radius:12px;
    background:transparent;color:var(--muted);
    display:grid;place-items:center;cursor:pointer;
  }
  .mm-bottom-tabs button.active{background:#173F2F;color:#F6F5EF}
  [data-theme="dark"] .mm-bottom-tabs button.active{background:#8CCBA8;color:#0B1612}
}
.mm-live-badge{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:.72rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.mm-live-badge i{width:7px;height:7px;border-radius:999px;display:inline-block}
.mm-live-badge.live{background:rgba(22,163,74,.14);color:#15803d}
.mm-live-badge.live i{background:#16a34a}
.mm-live-badge.snap{background:rgba(232,168,23,.18);color:#925800}
.mm-live-badge.snap i{background:#e8a817}
[data-theme="dark"] .mm-live-badge.live{color:#6ee7b7}
[data-theme="dark"] .mm-live-badge.snap{color:#fcd34d}
.mm-dl-btn{background:var(--surface) !important;color:var(--ink) !important;border:1.5px solid var(--accent) !important}
.mm-dl-btn:hover{background:var(--accent) !important;color:#F6F5EF !important}
[data-theme="dark"] .mm-dl-btn:hover{color:#0B1612 !important}
`;

