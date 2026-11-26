import React, { useMemo, useState } from 'react';
import { MANDI_STATUS } from './data/mandiData';

function Icon({ name, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true'
  };

  switch (name) {
    case 'signal':
      return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
    case 'droplet':
      return <svg {...common}><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" /></svg>;
    case 'scale':
      return <svg {...common}><path d="M12 3v18" /><path d="M5 7h14" /><path d="M3 15l3-8 3 8a3 3 0 0 1-6 0z" /><path d="M15 15l3-8 3 8a3 3 0 0 1-6 0z" /></svg>;
    case 'map':
      return <svg {...common}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>;
    case 'volume':
      return <svg {...common}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /></svg>;
    case 'printer':
      return <svg {...common}><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></svg>;
    case 'phone':
      return <svg {...common}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
    default:
      return null;
  }
}

export default function App() {
  const [lang, setLang] = useState('te');
  const [activeTab, setActiveTab] = useState('advisory');
  const [scenarioId, setScenarioId] = useState('moderate');
  const [selectedCrop, setSelectedCrop] = useState(MANDI_STATUS.crops[0]);
  const [polishGrade, setPolishGrade] = useState('double_polished'); // double_polished | unpolished
  const [moisture, setMoisture] = useState(14.0);
  const [bags, setBags] = useState(15);
  const [transportType, setTransportType] = useState('tractor');
  const [voiceNotice, setVoiceNotice] = useState('');

  const isTe = lang === 'te';
  const scenario = MANDI_STATUS.scenarios.find((s) => s.id === scenarioId) || MANDI_STATUS.scenarios[1];

  const polishMultiplier = selectedCrop.id.startsWith('turmeric') && polishGrade === 'unpolished' ? 0.96 : 1.0;
  const effectiveBenchmarkPrice = Math.round(selectedCrop.benchmarkPrice * polishMultiplier);

  const excessMoisture = Math.max(0, moisture - selectedCrop.standardMoisture);
  const fairDeductionPerBagKg = Number((excessMoisture * 0.85).toFixed(1));
  const traderArbitraryCutPerBagKg = Number(
    moisture <= selectedCrop.standardMoisture ? 1.5 : Math.max(2.5, excessMoisture * 2.2 + 1.2)
  ).toFixed(1);
  const unfairLossKgTotal = Number(((Number(traderArbitraryCutPerBagKg) - fairDeductionPerBagKg) * bags).toFixed(1));
  const unfairLossRupees = Math.max(0, Math.round((unfairLossKgTotal / 100) * effectiveBenchmarkPrice));

  const vehicleFreightMultiplier = transportType === 'auto' ? 0.8 : transportType === 'tractor' ? 1.0 : 1.3;

  const destinationsComputed = useMemo(() => {
    const computed = MANDI_STATUS.destinations.map((dest) => {
      const glutFactor = dest.applyGlutImpact ? 1 + scenario.priceImpactPct : 1;
      const estimatedBid = Math.round(effectiveBenchmarkPrice * dest.priceRatio * glutFactor);
      const grossValue = bags * estimatedBid;
      const transportTotal = Math.round(dest.transportCostPerQuintal * bags * vehicleFreightMultiplier);
      const handlingTotal = dest.handlingFeePerBag * bags;
      const fairDeductionTotal = Math.round(((fairDeductionPerBagKg * bags) / 100) * estimatedBid);
      const netTakeHome = grossValue - transportTotal - handlingTotal - fairDeductionTotal;
      return {
        ...dest,
        estimatedBid,
        grossValue,
        transportTotal,
        handlingTotal,
        fairDeductionTotal,
        netTakeHome
      };
    });
    const maxNet = Math.max(...computed.map((d) => d.netTakeHome));
    return computed.map((d) => ({ ...d, isTopChoice: d.netTakeHome === maxNet }));
  }, [bags, effectiveBenchmarkPrice, fairDeductionPerBagKg, scenario.priceImpactPct, vehicleFreightMultiplier]);

  const topDestination = destinationsComputed.find((d) => d.isTopChoice) || destinationsComputed[0];

  const speakSummary = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setVoiceNotice(isTe ? 'ఈ బ్రౌజర్‌లో వాయిస్ సపోర్ట్ లేదు.' : 'Speech synthesis not supported in this browser.');
      return;
    }
    window.speechSynthesis.cancel();
    const message = isTe
      ? `నేటి నిజామాబాద్ మార్కెట్ అంచనా ${scenario.arrivalsBags} బస్తాలు. మీ ${bags} బస్తాల పంటకు అత్యుత్తమ కేంద్రం ${topDestination.nameTe}, నికర ఆదాయం ${topDestination.netTakeHome} రూపాయలు.`
      : `Today Nizamabad market arrival is ${scenario.arrivalsBags} bags. Best option for ${bags} bags is ${topDestination.nameEn} with estimated net take-home of ${topDestination.netTakeHome} rupees.`;
    const utter = new SpeechSynthesisUtterance(message);
    utter.lang = isTe ? 'te-IN' : 'en-IN';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
    setVoiceNotice(isTe ? 'వాయిస్ సలహా వినిపిస్తోంది...' : 'Playing voice advisory...');
  };

  const levelBadgeClass =
    scenario.level === 'NORMAL'
      ? 'badge-success'
      : scenario.level === 'MODERATE'
      ? 'badge-warning'
      : 'badge-danger';

  const levelAccentColor =
    scenario.level === 'NORMAL' ? '#047857' : scenario.level === 'MODERATE' ? '#b45309' : '#b91c1c';

  const arrivalFillPct = Math.min(100, Math.round((scenario.arrivalsBags / 14000) * 100));

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ background: '#451a03', color: '#ffffff', padding: '0.85rem 1rem' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
            padding: 0
          }}
        >
          <div>
            <div style={{ fontSize: '0.72rem', opacity: 0.85, letterSpacing: '0.07em', fontWeight: 700 }}>
              TFIC 1.0 • PMSHRI ZPHS PALLIKONDA, NIZAMABAD
            </div>
            <h1 style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)', fontWeight: 800, margin: '0.12rem 0' }}>
              MandiMitra (మండి మిత్ర)
            </h1>
            <div style={{ fontSize: '0.84rem', opacity: 0.92 }}>
              {isTe
                ? 'పసుపు & వరి రైతుల ప్రయాణ పూర్వ మండి నిర్ణయ సహాయకం'
                : 'Pre-Departure Mandi Decision & Fair Moisture Engine'}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
            <span
              className="badge"
              style={{ background: '#064e3b', color: '#ecfdf5', border: '1px solid #34d399' }}
            >
              ● {isTe ? MANDI_STATUS.statusTe : 'NAMY YARD OPEN'}
            </span>
            <button
              onClick={speakSummary}
              className="btn"
              style={{
                background: 'rgba(255,255,255,0.12)',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.28)',
                padding: '0.4rem 0.8rem',
                fontSize: '0.82rem'
              }}
            >
              <Icon name="volume" size={16} />
              {isTe ? 'వినండి' : 'Listen'}
            </button>
            <button
              onClick={() => setLang(isTe ? 'en' : 'te')}
              className="btn"
              style={{
                background: '#f59e0b',
                color: '#1c1917',
                fontWeight: 700,
                padding: '0.4rem 0.85rem',
                fontSize: '0.84rem'
              }}
            >
              {isTe ? 'English' : 'తెలుగు'}
            </button>
          </div>
        </div>
      </header>

      <nav
        style={{
          background: '#ffffff',
          borderBottom: '1px solid var(--border-subtle)',
          position: 'sticky',
          top: 0,
          zIndex: 20
        }}
      >
        <div className="container nav-strip" style={{ padding: '0.55rem 1rem' }}>
          <button
            onClick={() => setActiveTab('advisory')}
            className={`btn ${activeTab === 'advisory' ? 'btn-primary' : 'btn-outline'}`}
            style={{ whiteSpace: 'nowrap' }}
          >
            <Icon name="signal" size={16} />
            {isTe ? 'మార్కెట్ సలహా' : '1. Market Advisory'}
          </button>
          <button
            onClick={() => setActiveTab('moisture')}
            className={`btn ${activeTab === 'moisture' ? 'btn-primary' : 'btn-outline'}`}
            style={{ whiteSpace: 'nowrap' }}
          >
            <Icon name="droplet" size={16} />
            {isTe ? 'తేమ లెక్కింపు' : '2. Moisture Audit'}
          </button>
          <button
            onClick={() => setActiveTab('comparator')}
            className={`btn ${activeTab === 'comparator' ? 'btn-primary' : 'btn-outline'}`}
            style={{ whiteSpace: 'nowrap' }}
          >
            <Icon name="scale" size={16} />
            {isTe ? 'నికర లాభాల పోలిక' : '3. Net Profit Compare'}
          </button>
          <button
            onClick={() => setActiveTab('directory')}
            className={`btn ${activeTab === 'directory' ? 'btn-primary' : 'btn-outline'}`}
            style={{ whiteSpace: 'nowrap' }}
          >
            <Icon name="map" size={16} />
            {isTe ? 'FPO & NTB కేంద్రాలు' : '4. FPO & NTB Desk'}
          </button>
        </div>
      </nav>

      <main className="container" style={{ flex: 1, padding: '1.25rem 1rem' }}>
        {voiceNotice && (
          <div
            className="no-print"
            style={{
              marginBottom: '0.85rem',
              padding: '0.55rem 0.9rem',
              background: '#fffbeb',
              border: '1px solid #fde68a',
              borderRadius: '8px',
              fontSize: '0.85rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span>{voiceNotice}</span>
            <button
              onClick={() => setVoiceNotice('')}
              style={{ background: 'transparent', minHeight: '28px', fontWeight: 700, padding: '0 0.4rem' }}
            >
              ×
            </button>
          </div>
        )}

        {activeTab === 'advisory' && (
          <div>
            <div className="card" style={{ borderLeft: `6px solid ${levelAccentColor}` }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '0.75rem'
                }}
              >
                <div>
                  <div className={`badge ${levelBadgeClass}`} style={{ marginBottom: '0.5rem' }}>
                    {isTe ? scenario.badgeTe : scenario.badgeEn}
                  </div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1c1917' }}>
                    {isTe ? MANDI_STATUS.marketNameTe : MANDI_STATUS.marketName}
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    {isTe ? MANDI_STATUS.dateTe : MANDI_STATUS.date} •{' '}
                    {isTe ? MANDI_STATUS.locationTe : MANDI_STATUS.location}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {isTe ? 'పసుపు కొమ్ము బెంచ్‌మార్క్' : 'Turmeric Finger Spot Ref'}
                  </div>
                  <div className="mono" style={{ fontSize: '1.6rem', fontWeight: 800, color: '#047857' }}>
                    ₹{MANDI_STATUS.benchmarkModalPrice.toLocaleString('en-IN')}
                    <span style={{ fontSize: '0.85rem', fontWeight: 500 }}> / qtl</span>
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#047857', fontWeight: 600 }}>
                    ▲ {MANDI_STATUS.priceTrend} {isTe ? 'వారపు పెరుగుదల' : 'weekly Nizamabad trend'}
                  </div>
                </div>
              </div>

              {/* Scenario Simulator for Judge / Farmer Stress-Testing */}
              <div
                className="no-print"
                style={{
                  marginTop: '1rem',
                  padding: '0.75rem',
                  background: 'var(--bg-muted)',
                  borderRadius: 'var(--radius-sm)'
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
                  {isTe ? 'మార్కెట్ రద్దీ పరిస్థితిని పరీక్షించండి (Demo Simulation):' : 'TEST ARRIVAL SCENARIO (LIVE SIMULATION):'}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {MANDI_STATUS.scenarios.map((sc) => (
                    <button
                      key={sc.id}
                      onClick={() => setScenarioId(sc.id)}
                      className={`btn ${scenarioId === sc.id ? 'btn-primary' : 'btn-outline'}`}
                      style={{ fontSize: '0.82rem', padding: '0.45rem 0.8rem' }}
                    >
                      {isTe ? sc.labelTe : sc.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              <div
                style={{
                  marginTop: '1rem',
                  padding: '1rem',
                  background: '#fffbeb',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid #fde68a'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    marginBottom: '0.45rem',
                    flexWrap: 'wrap',
                    gap: '0.35rem'
                  }}
                >
                  <span>{isTe ? 'ఉదయం 7:00 వరకు యార్డుకు వచ్చిన లోడ్:' : 'Morning Arrivals Logged (7:00 AM):'}</span>
                  <span className="mono" style={{ color: levelAccentColor }}>
                    {scenario.arrivalsBags.toLocaleString('en-IN')} / 10,000 {isTe ? 'బస్తాలు' : 'Bags'}
                  </span>
                </div>
                <div style={{ height: '12px', background: '#e7e5e4', borderRadius: '9999px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${arrivalFillPct}%`,
                      height: '100%',
                      background: levelAccentColor,
                      transition: 'width 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
                    }}
                  />
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    marginTop: '0.35rem'
                  }}
                >
                  <span>0 ({isTe ? 'తక్కువ' : 'Low'})</span>
                  <span>6,000 ({isTe ? 'సాధారణం' : 'Normal Cap'})</span>
                  <span>10,000+ ({isTe ? 'భారీ రద్దీ' : 'Glut Threshold'})</span>
                </div>
              </div>

              <div
                style={{
                  marginTop: '1rem',
                  padding: '0.9rem',
                  background: '#f8fafc',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.92rem'
                }}
              >
                <strong>{isTe ? 'రైతుకు స్పష్టమైన సూచన: ' : 'Pre-Departure Advice: '}</strong>
                {isTe ? scenario.adviceTe : scenario.adviceEn}
                <div style={{ marginTop: '0.35rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {isTe ? 'అంచనా గేటు వేచి సమయం:' : 'Estimated Gate Queue:'}{' '}
                  <strong>{isTe ? scenario.waitTimeTe : scenario.waitTimeEn}</strong>
                </div>
              </div>

              <div style={{ marginTop: '1.15rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button onClick={() => setActiveTab('moisture')} className="btn btn-primary">
                  {isTe ? 'తేమ లెక్కింపు ప్రారంభించండి →' : 'Audit Moisture Deduction →'}
                </button>
                <button onClick={() => setActiveTab('comparator')} className="btn btn-outline">
                  {isTe ? 'నికర లాభం పోల్చండి' : 'Compare Net Take-Home'}
                </button>
              </div>
            </div>

            <div className="grid-3">
              {MANDI_STATUS.crops.map((crop) => (
                <div key={crop.id} className="card" style={{ borderTop: '4px solid var(--color-primary)' }}>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    {isTe ? crop.nameTe : crop.nameEn}
                  </div>
                  <div className="mono" style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0.3rem 0' }}>
                    ₹{crop.benchmarkPrice.toLocaleString('en-IN')}
                    <span style={{ fontSize: '0.8rem', fontWeight: 500 }}> / qtl</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {isTe
                      ? `ప్రామాణిక తేమ: ${crop.standardMoisture}%`
                      : `Statutory Moisture: ${crop.standardMoisture}% • ${crop.curcuminRange}`}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'moisture' && (
          <div>
            <div className="card">
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                {isTe ? 'శాస్త్రీయ తేమ మినహాయింపు లెక్కింపు' : 'Fair Moisture Deduction Audit'}
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.2rem' }}>
                {isTe
                  ? 'చేతితో చూసి వ్యాపారులు చేసే అక్రమ కిలోల కటింగ్‌ను అరికట్టండి. AGMARKNET మరియు జాతీయ పసుపు బోర్డు 12% ప్రమాణం ప్రకారం అసలు కటింగ్ చూడండి.'
                  : 'Prevent arbitrary hand-touch deductions by commission agents. Compare statutory AGMARKNET & National Turmeric Board standards against typical gate cuts.'}
              </p>

              <div style={{ marginBottom: '1.15rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.45rem' }}>
                  {isTe ? '1. పంట రకం:' : '1. Select Crop:'}
                </label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {MANDI_STATUS.crops.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setSelectedCrop(c)}
                      className={`btn ${selectedCrop.id === c.id ? 'btn-primary' : 'btn-outline'}`}
                      style={{ fontSize: '0.85rem' }}
                    >
                      {isTe ? c.nameTe : c.nameEn}
                    </button>
                  ))}
                </div>
              </div>

              {selectedCrop.id.startsWith('turmeric') && (
                <div style={{ marginBottom: '1.15rem' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.45rem' }}>
                    {isTe ? '2. పాలిష్ గ్రేడ్ (NCDEX / బోర్డు ప్రమాణం):' : '2. Polish Grade (Quality Premium):'}
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => setPolishGrade('double_polished')}
                      className={`btn ${polishGrade === 'double_polished' ? 'btn-primary' : 'btn-outline'}`}
                      style={{ fontSize: '0.85rem' }}
                    >
                      {isTe ? 'డబుల్ పాలిష్ (ప్రామాణిక ధర)' : 'Double Polished (100% Rate)'}
                    </button>
                    <button
                      onClick={() => setPolishGrade('unpolished')}
                      className={`btn ${polishGrade === 'unpolished' ? 'btn-primary' : 'btn-outline'}`}
                      style={{ fontSize: '0.85rem' }}
                    >
                      {isTe ? 'అన్‌పాలిష్డ్ / FAQ (-4% తేడా)' : 'Unpolished / FAQ (-4% Spread)'}
                    </button>
                  </div>
                </div>
              )}

              <div
                style={{
                  marginBottom: '1.25rem',
                  background: 'var(--bg-muted)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.5rem'
                  }}
                >
                  <label htmlFor="moisture-range" style={{ fontSize: '0.9rem', fontWeight: 700 }}>
                    {isTe ? '3. పంట తేమ శాతం:' : '3. Crop Moisture Percentage:'}
                  </label>
                  <span
                    className="mono"
                    style={{
                      fontSize: '1.4rem',
                      fontWeight: 800,
                      color: moisture > 14 ? '#b91c1c' : moisture > selectedCrop.standardMoisture ? '#b45309' : '#047857'
                    }}
                  >
                    {moisture.toFixed(1)}%
                  </span>
                </div>
                <input
                  id="moisture-range"
                  type="range"
                  min="9"
                  max="20"
                  step="0.5"
                  value={moisture}
                  onChange={(e) => setMoisture(parseFloat(e.target.value))}
                  className="range-slider"
                />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    marginTop: '0.35rem'
                  }}
                >
                  <span>9% ({isTe ? 'ఎగుమతి' : 'Export <10%'})</span>
                  <span>{selectedCrop.standardMoisture}% ({isTe ? 'ప్రామాణికం' : '0 Cut Limit'})</span>
                  <span>16% ({isTe ? 'తడి' : 'Damp'})</span>
                  <span>20% ({isTe ? 'పచ్చిది' : 'Wet'})</span>
                </div>
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.45rem' }}>
                  {isTe ? '4. బస్తాల సంఖ్య (క్వింటాళ్లు):' : '4. Harvest Lot Size (Bags / Quintals):'}{' '}
                  <strong className="mono">{bags}</strong>
                </label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {[10, 15, 20, 30, 50].map((b) => (
                    <button
                      key={b}
                      onClick={() => setBags(b)}
                      className={`btn mono ${bags === b ? 'btn-primary' : 'btn-outline'}`}
                      style={{ padding: '0.4rem 0.9rem', fontSize: '0.88rem' }}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid-2">
                <div className="card" style={{ background: '#ecfdf5', borderColor: '#a7f3d0' }}>
                  <div style={{ fontSize: '0.82rem', color: '#065f46', fontWeight: 700 }}>
                    {isTe ? 'చట్టబద్ధమైన ప్రామాణిక కటింగ్' : 'STATUTORY FAIR DEDUCTION'}
                  </div>
                  <div className="mono" style={{ fontSize: '1.85rem', fontWeight: 800, color: '#047857', margin: '0.3rem 0' }}>
                    {fairDeductionPerBagKg} <span style={{ fontSize: '0.95rem', fontWeight: 600 }}>kg / bag</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#065f46' }}>
                    {isTe
                      ? `${bags} బస్తాలకు మొత్తం: ${(fairDeductionPerBagKg * bags).toFixed(1)} కిలోలు`
                      : `Total across ${bags} bags: ${(fairDeductionPerBagKg * bags).toFixed(1)} kg`}
                  </div>
                </div>

                <div className="card" style={{ background: '#fef2f2', borderColor: '#fecaca' }}>
                  <div style={{ fontSize: '0.82rem', color: '#991b1b', fontWeight: 700 }}>
                    {isTe ? 'వ్యాపారుల సాధారణ అక్రమ కటింగ్' : 'TYPICAL TRADER ARBITRARY CUT'}
                  </div>
                  <div className="mono" style={{ fontSize: '1.85rem', fontWeight: 800, color: '#b91c1c', margin: '0.3rem 0' }}>
                    {traderArbitraryCutPerBagKg} <span style={{ fontSize: '0.95rem', fontWeight: 600 }}>kg / bag</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#991b1b' }}>
                    {isTe
                      ? `అదనంగా కోల్పోయే బరువు: ${unfairLossKgTotal} కిలోలు`
                      : `Excess weight demanded: ${unfairLossKgTotal} kg`}
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: '#fffbeb',
                  padding: '1rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid #fde68a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  marginBottom: '1.25rem'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.85rem', color: '#92400e', fontWeight: 700 }}>
                    {isTe
                      ? 'సరైన తేమ లెక్కింపు ద్వారా మీరు కాపాడుకునే నగదు:'
                      : 'Farmer Money Protected via Calibrated Audit:'}
                  </div>
                  <div className="mono" style={{ fontSize: '1.55rem', fontWeight: 800, color: '#b45309' }}>
                    ₹{unfairLossRupees.toLocaleString('en-IN')}
                  </div>
                </div>
                <button onClick={() => setActiveTab('comparator')} className="btn btn-primary">
                  {isTe ? 'విక్రయ కేంద్రాలను పోల్చండి →' : 'Compare Net Profit →'}
                </button>
              </div>

              {/* Snap Test Visual Guide */}
              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.65rem' }}>
                  {isTe ? 'విరిగింపు పరీక్ష (పరికరం లేనప్పుడు తేమ అంచనా):' : 'Zero-Hardware "Snap Test" Field Moisture Guide:'}
                </div>
                <div className="grid-3">
                  {MANDI_STATUS.snapTestGuide.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '0.8rem',
                        background: 'var(--bg-muted)',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-subtle)'
                      }}
                    >
                      <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                        {item.moisture}
                      </div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, margin: '0.15rem 0' }}>
                        {isTe ? item.titleTe : item.titleEn}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {isTe ? item.descTe : item.descEn}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'comparator' && (
          <div>
            <div className="card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  marginBottom: '1rem'
                }}
              >
                <div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                    {isTe ? 'విక్రయ కేంద్రాల నికర లాభాల పోలిక' : 'Net Realization Channel Comparator'}
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    {isTe
                      ? `${bags} బస్తాల ${selectedCrop.nameTe} (${moisture.toFixed(1)}% తేమ) విక్రయ అంచనా.`
                      : `Live net cash calculation for ${bags} bags of ${selectedCrop.nameEn} at ${moisture.toFixed(1)}% moisture.`}
                  </p>
                </div>
                <button onClick={() => window.print()} className="btn btn-outline no-print">
                  <Icon name="printer" size={16} />
                  {isTe ? 'రైతు స్లిప్ ప్రింట్' : 'Print Mandi Slip'}
                </button>
              </div>

              <div className="no-print" style={{ display: 'flex', gap: '0.6rem', marginBottom: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                  {isTe ? 'రవాణా వాహనం:' : 'Transport Mode:'}
                </span>
                {[
                  { id: 'auto', en: 'Auto-Trolley (0.8x)', te: 'ఆటో-ట్రాలీ' },
                  { id: 'tractor', en: 'Tractor Trolley (1.0x)', te: 'ట్రాక్టర్ ట్రాలీ' },
                  { id: 'mini_truck', en: 'Mini Truck (1.3x)', te: 'మినీ లారీ' }
                ].map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setTransportType(v.id)}
                    className={`btn ${transportType === v.id ? 'btn-primary' : 'btn-outline'}`}
                    style={{ fontSize: '0.84rem', padding: '0.4rem 0.85rem' }}
                  >
                    {isTe ? v.te : v.en}
                  </button>
                ))}
              </div>

              <div className="grid-3">
                {destinationsComputed.map((dest) => (
                  <div
                    key={dest.id}
                    className="card"
                    style={{
                      border: dest.isTopChoice ? '2px solid #047857' : '1px solid var(--border-subtle)',
                      background: dest.isTopChoice ? '#f0fdf4' : '#ffffff',
                      position: 'relative',
                      marginBottom: 0
                    }}
                  >
                    {dest.isTopChoice && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '-11px',
                          right: '12px',
                          background: '#047857',
                          color: '#ffffff',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.6rem',
                          borderRadius: '9999px'
                        }}
                      >
                        {isTe ? '★ అత్యధిక నికర ఆదాయం' : '★ HIGHEST NET TAKE-HOME'}
                      </div>
                    )}
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#1c1917' }}>
                      {isTe ? dest.nameTe : dest.nameEn}
                    </h3>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                      {isTe
                        ? `పల్లికొండ నుండి ${dest.distanceKm} కి.మీ`
                        : `${dest.distanceKm} km from Pallikonda`}
                    </div>

                    <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.6rem', fontSize: '0.85rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                        <span>{isTe ? 'అంచనా వేలం ధర:' : 'Expected Bid:'}</span>
                        <strong className="mono">₹{dest.estimatedBid.toLocaleString('en-IN')}/qtl</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem', color: '#b91c1c' }}>
                        <span>{isTe ? '(-) రవాణా ఖర్చు:' : '(-) Freight Rent:'}</span>
                        <span className="mono">-₹{dest.transportTotal.toLocaleString('en-IN')}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem', color: '#b91c1c' }}>
                        <span>{isTe ? '(-) హమాలీ/రుసుము:' : '(-) Handling Fees:'}</span>
                        <span className="mono">-₹{dest.handlingTotal.toLocaleString('en-IN')}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.55rem', color: '#b91c1c' }}>
                        <span>{isTe ? '(-) తేమ మినహాయింపు:' : '(-) Fair Moisture Cut:'}</span>
                        <span className="mono">-₹{dest.fairDeductionTotal.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <div style={{ borderTop: '2px dashed #cbd5e1', paddingTop: '0.6rem', marginTop: '0.25rem' }}>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                        {isTe ? 'రైతు చేతికి వచ్చే నికర నగదు:' : 'Net Take-Home Cash:'}
                      </div>
                      <div
                        className="mono"
                        style={{
                          fontSize: '1.5rem',
                          fontWeight: 800,
                          color: dest.isTopChoice ? '#047857' : '#1c1917'
                        }}
                      >
                        ₹{dest.netTakeHome.toLocaleString('en-IN')}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                        {isTe ? dest.delayHoursTe : dest.delayHours}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'directory' && (
          <div>
            <div className="card">
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                {isTe ? 'నిజామాబాద్ FPO & జాతీయ పసుపు బోర్డు కేంద్రాలు' : 'Verified Nizamabad FPO, CWC & NTB Directory'}
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.15rem' }}>
                {isTe
                  ? 'దళారుల ప్రమేయం లేకుండా ప్రత్యక్ష కొనుగోలు, 7% గిడ్డంగి రుణాలు మరియు నాణ్యత నిర్ధారణ అందించే స్థానిక కేంద్రాలు.'
                  : 'Direct farmer collectives, Central Warehousing Corporation pledge centers, and National Turmeric Board support desks.'}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {MANDI_STATUS.fpoDirectory.map((fpo, i) => (
                  <div key={i} className="card" style={{ marginBottom: 0, borderLeft: '4px solid var(--color-primary)' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        gap: '0.75rem'
                      }}
                    >
                      <div style={{ flex: '1 1 280px' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#1c1917' }}>
                          {isTe ? fpo.nameTe : fpo.nameEn}
                        </h3>
                        <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                          {fpo.location} • {fpo.contact}
                        </div>
                        <p style={{ fontSize: '0.86rem', color: '#44403c', marginTop: '0.4rem' }}>
                          {isTe ? fpo.servicesTe : fpo.servicesEn}
                        </p>
                      </div>
                      <a
                        href={`tel:${fpo.phone.replace(/\s+/g, '')}`}
                        className="btn btn-outline mono"
                        style={{ color: 'var(--color-primary)', borderColor: 'var(--color-primary)', fontSize: '0.84rem' }}
                      >
                        <Icon name="phone" size={15} />
                        {fpo.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer
        style={{
          background: '#ffffff',
          borderTop: '1px solid var(--border-subtle)',
          padding: '1rem',
          textAlign: 'center',
          fontSize: '0.8rem',
          color: 'var(--text-muted)'
        }}
      >
        <div>MandiMitra (TL8326) • Built by Soham Ghugare (Class 9), PMSHRI ZPHS Pallikonda, Nizamabad</div>
        <div style={{ marginTop: '0.2rem' }}>
          Telangana Future Innovators Challenge (TFIC 1.0) • Advisory Prototype (Curated NAMY / NTB / AGMARKNET Reference Data)
        </div>
      </footer>
    </div>
  );
}
