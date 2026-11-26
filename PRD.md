# Product Requirements Document (PRD) — MandiMitra (మండి మిత్ర)

**Student Lead:** Soham Ghugare (Class 9, ZPHS Pallikonda, Nizamabad)  
**Project Track:** Agriculture, Market Intelligence & Fair Trade  
**Competition:** Telangana Future Innovators Challenge (TFIC 1.0) 2026–2027  
**Version:** 1.0 (Frontend Prototype Specification)  
**Date:** 2 November 2026

---

## 1. Executive Summary & Product Overview
**MandiMitra (మండి మిత్ర)** is a bilingual (Telugu and English), low-bandwidth mobile web application designed for smallholder turmeric and paddy farmers in the Nizamabad agricultural district. The tool serves as a pre-departure decision engine that calculates fair moisture deductions, estimates market arrival gluts, and compares net realized earnings across alternative selling channels (Nizamabad Main Yard vs. Armoor Sub-Market vs. Local FPOs) before the farmer spends money renting transport.

---

## 2. Problem Definition & Market Opportunity
Smallholder farmers cultivating 1 to 5 acres in Nizamabad, Armoor, Balkonda, and Bodhan mandals regularly transport 10 to 30 quintals of turmeric to the Nizamabad Agricultural Market Yard (NAMY) without advance visibility into daily arrival gluts or prevailing gate discounts. When thousands of trolleys arrive simultaneously on peak trading mornings, open-auction spot rates drop sharply below theoretical benchmark prices (falling from ₹14,000–₹15,000/quintal to ₹8,000–₹11,000/quintal). 

Simultaneously, private commission agents impose arbitrary moisture deductions (typically 3 to 6 kg per bag) using subjective touch instead of calibrated moisture standards. Having already paid non-refundable tractor rent (₹1,500–₹3,500) and lacking immediate storage, farmers are forced into distress sales. MandiMitra eliminates this information asymmetry by giving farmers an objective pre-departure net calculation tool.

---

## 3. Product Objectives
- **Pre-Departure Risk Awareness:** Provide an immediate visual traffic-light indicator (Green / Amber / Red) evaluating daily market arrival volume risks.
- **Fair Moisture Audit:** Translate raw moisture readings into standard statutory AGMARKNET/NTB deductions versus typical trader cuts, quantifying unfair deductions in rupees.
- **Net Realization Comparison:** Compare estimated net profit (Gross revenue minus freight and moisture deductions) between Nizamabad Market Yard, Armoor Sub-yard, and local FPO direct procurement.
- **Zero-Barrier Usability:** Ensure a Class 9 student and a first-time smartphone-using farmer can operate the application with large visual touch targets, clear bilingual copy, and zero manual typing.

---

## 4. Target Users & Personas

### Primary Persona: Mallesh (Turmeric Smallholder Farmer)
- **Profile:** 42-year-old farmer in Pallikonda village, Nizamabad district. Cultivates 2.5 acres of turmeric (Armoor variety).
- **Behavior:** Owns a basic Android smartphone with a 3G/4G prepaid connection. Speaks Telugu fluently; limited formal English literacy.
- **Pain Point:** Rented a tractor for ₹2,500 to go to Nizamabad yard, only to find 12,000 bags already queued. The trader deducted 5 kg per bag for moisture, costing him ₹8,000 in lost revenue.
- **Goal:** Wants to know *before loading the tractor* whether he should travel today, what the fair moisture cut should be, and whether selling to the local FPO center is more profitable.

### Secondary Persona: Suresh (Rythu Bharosa Kendra / VLE Facilitator)
- **Profile:** 24-year-old Village Level Entrepreneur (VLE) assisting farmers in the Gram Panchayat.
- **Goal:** Needs a quick, authoritative digital reference to advise 15–20 visiting farmers daily on fair mandi rates.

---

## 5. User Stories
- **US-01 (Arrival Check):** As a farmer, I want to check today's market arrival risk before renting transport, so I don't enter a market glut.
- **US-02 (Moisture Calculation):** As a farmer, I want to slide my crop moisture percentage to see the fair weight deduction, so the commission agent cannot arbitrarily cut extra kilograms.
- **US-03 (Channel Comparison):** As a farmer, I want to compare my net take-home earnings at Nizamabad vs. Armoor vs. FPO, so I choose the most profitable destination.
- **US-04 (Language Toggle):** As a rural user, I want all buttons and figures available in clear Telugu and English with one tap.

---

## 6. Information Architecture & Navigation

The application uses an intuitive single-page tabbed dashboard structure:

```
[MandiMitra Header: Telugu/English Toggle | Nizamabad Mandi Status Badge]
   │
   ├── Tab 1: Pre-Departure Advisor (మార్కెట్ సలహా)
   │     └─ Today's Traffic Light | Modal Price Trend | Arrival Volume Gauge
   │
   ├── Tab 2: Fair Moisture Calculator (తేమ లెక్కింపు)
   │     └─ Moisture Slider | Standard vs Trader Cut | Cash Difference Audit
   │
   ├── Tab 3: Net Profit Comparator (లాభాల పోలిక)
   │     └─ Bag Counter | Freight Calculator | Nizamabad vs Armoor vs FPO
   │
   └── Tab 4: FPO & Warehouse Directory (సమీప కేంద్రాలు)
         └─ Verified local procurement centers in Nizamabad district
```

---

## 7. Detailed Screen Requirements

### Screen 1: Pre-Departure Market Advisor
- **Market Status Header:** Live status pill (`మార్కెట్ తెరిచి ఉంది` / Market Open), date, and current modal benchmark (₹13,850 / Quintal).
- **Traffic Light Advisory Card:**
  - *Green (Normal Arrivals < 6,000 bags):* Favorable auction conditions.
  - *Amber (Moderate Arrivals 6,000–10,000 bags):* Expect minor delays and selective buying.
  - *Red (Severe Glut > 10,000 bags):* High risk of auction price depression. Recommended: Hold or divert to FPO.
- **Arrival Volume Meter:** Visual gauge showing 7,450 bags arrived by 7:00 AM (Amber Zone).
- **Quick Action:** "Calculate My Net Earnings" button leading to Tab 2.

### Screen 2: Fair Moisture Deduction Calculator
- **Crop Selector:** Turmeric Finger (కొమ్ము), Turmeric Bulb (గోళ), Paddy (వరి).
- **Interactive Moisture Slider:** Range 8% to 20% (Default baseline: 12% standard).
- **Comparative Output Cards:**
  - *Card A (Statutory Standard Cut):* E.g. at 14% moisture, standard allowable deduction is 1.5 kg / bag.
  - *Card B (Typical Trader Arbitrary Cut):* Trader claims 4.0 kg / bag deduction.
  - *Card C (Fair Money Saved):* Highlights ₹1,850 saved per 10 quintals by insisting on calibrated testing.
- **Moisture Visual Guide:** Graphic showing how to do the "Snap Test" (snapping a turmeric finger to estimate moisture).

### Screen 3: Net Profit & Channel Comparator
- **Input Parameters:**
  - Number of bags (Steppers: 10, 20, 30, 50 bags).
  - Transport vehicle (Auto-Trolley ₹1,200 | Tractor ₹2,400 | Mini-Truck ₹3,500).
- **Comparative Realization Grid:**
  - *Destination 1: Nizamabad Main Yard (45 km):* High gross bid, high transport, moderate gate delay. Estimated Net: ₹1,18,400.
  - *Destination 2: Armoor Sub-Market (18 km):* Moderate gross bid, low transport, zero gate queue. Estimated Net: ₹1,19,200.
  - *Destination 3: Pallikonda FPO Depot (2 km):* Fixed MSP-linked procurement, negligible transport, zero deduction. Estimated Net: ₹1,20,500.
- **Clear Recommendation Banner:** Highlights the optimal economic choice based on current parameters.

### Screen 4: Local Directory & National Turmeric Board Resources
- List of verified Nizamabad District FPO procurement points with contact persons and phone numbers.
- Central Warehousing Corporation (CWC) pledge finance options (storing turmeric at 7% subsidised loan).
- National Turmeric Board (NTB) Nizamabad helpline contact cards.

---

## 8. Functional Requirements for the Prototype
1. **Dynamic State Management:** Sliders and bag counters must update moisture deduction and net profit cards in real time (<50ms).
2. **Deterministic Calculations:** All mathematical models must be calculated client-side using validated agricultural market yard equations.
3. **Bilingual Strings:** Complete dictionary of Telugu terms mapped to English keys with immediate state switching.
4. **Offline Caching:** The application must function offline once loaded via browser service worker / cache.

---

## 9. Non-Functional Requirements & Design Tokens
- **Design Aesthetic:** High-contrast, clean civic technology (no generic gradients or dark terminal styles). Warm agricultural amber/gold accent (`#d97706`), clean white cards (`#ffffff`), slate slate-800 text (`#1e293b`), and emerald green (`#059669`) for positive margins.
- **Performance:** Vite production bundle < 250 KB gzip. First Contentful Paint < 1.0s on 3G.
- **Accessibility:** Minimum touch target size 48x48px. Minimum contrast ratio 4.5:1 for all text elements.
- **Mobile Responsiveness:** Tested and verified on 360x800px (entry-level Android) up to 1440x900px (desktop).

---

## 10. Sample Data Dictionaries (Nizamabad Specific)
- **Turmeric Finger Benchmark:** ₹13,850 / quintal.
- **Turmeric Bulb Benchmark:** ₹12,400 / quintal.
- **Paddy Grade-A MSP:** ₹2,320 / quintal.
- **Standard Baseline Moisture:** 12.0% for turmeric.
- **Local Centers:** Nizamabad Agricultural Market Yard (Varni Road), Armoor Sub-Yard (Mamillapally), Balkonda Rythu Seva Kendra.

---

## 11. Out-of-Scope Functionality
- No live e-NAM server API integration (simulated curated historical datasets used).
- No payment gateway or transactional money transfers.
- No farmer user account registration or Aadhaar authentication.

---

## 12. Acceptance Criteria & Demo Script Plan
- [x] Sliders adjust calculations instantly without page reloads.
- [x] Switching language toggles all headers, labels, and helper text between English and Telugu.
- [x] Net realization comparator shows distinct, defensible financial outcomes for all 3 destinations.
- [x] Layout reflows seamlessly on mobile screens without horizontal scroll leak.
