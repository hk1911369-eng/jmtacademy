'use client';

import { useEffect, useMemo, useState } from 'react';

type Locale = 'en' | 'bn';
type Category = 'length' | 'mass' | 'time' | 'speed' | 'temperature';

const formulas = [
  { id: 'newton-2', subject: 'Physics', title: 'Newton’s second law', titleBn: 'নিউটনের দ্বিতীয় সূত্র', formula: 'F = ma', detail: 'Net force equals mass multiplied by acceleration.', bn: 'লব্ধি বল = ভর × ত্বরণ।', tags: 'mechanics force motion' },
  { id: 'kinetic', subject: 'Physics', title: 'Kinetic energy', titleBn: 'গতিশক্তি', formula: 'K = ½mv²', detail: 'Translational kinetic energy for a body of mass m moving at speed v.', bn: 'ভর m ও বেগ v হলে গতিশক্তি K = ½mv²।', tags: 'energy work motion' },
  { id: 'ohm', subject: 'Physics', title: 'Ohm’s law', titleBn: 'ওহমের সূত্র', formula: 'V = IR', detail: 'For an ohmic conductor under constant physical conditions.', bn: 'নির্দিষ্ট ভৌত অবস্থায় বিভব পার্থক্য V = IR।', tags: 'electricity current resistance' },
  { id: 'wave', subject: 'Physics', title: 'Wave relation', titleBn: 'তরঙ্গের সম্পর্ক', formula: 'v = fλ', detail: 'Wave speed equals frequency multiplied by wavelength.', bn: 'তরঙ্গের বেগ = কম্পাঙ্ক × তরঙ্গদৈর্ঘ্য।', tags: 'waves frequency wavelength' },
  { id: 'quadratic', subject: 'Mathematics', title: 'Quadratic equation roots', titleBn: 'দ্বিঘাত সমীকরণের মূল', formula: 'x = (−b ± √(b² − 4ac)) / 2a', detail: 'For ax² + bx + c = 0, where a ≠ 0.', bn: 'ax² + bx + c = 0 সমীকরণের মূল নির্ণয়ের সূত্র; a ≠ 0।', tags: 'algebra polynomial roots' },
  { id: 'distance', subject: 'Mathematics', title: 'Distance between two points', titleBn: 'দুটি বিন্দুর মধ্যবর্তী দূরত্ব', formula: 'd = √((x₂−x₁)² + (y₂−y₁)²)', detail: 'Euclidean distance between two points in a Cartesian plane.', bn: 'কার্তেসীয় সমতলে দুটি বিন্দুর মধ্যবর্তী দূরত্ব।', tags: 'coordinate geometry' },
  { id: 'derivative', subject: 'Mathematics', title: 'Power rule', titleBn: 'ঘাতের অন্তরীকরণ সূত্র', formula: 'd(xⁿ)/dx = nxⁿ⁻¹', detail: 'For a constant exponent n where the derivative is defined.', bn: 'n ধ্রুবক হলে xⁿ-এর অন্তরক nxⁿ⁻¹।', tags: 'calculus differentiation' },
  { id: 'molarity', subject: 'Chemistry', title: 'Molarity', titleBn: 'মোলারিটি', formula: 'M = n / V', detail: 'Amount of solute in moles divided by solution volume in litres.', bn: 'দ্রবণের প্রতি লিটারে দ্রবের মোল সংখ্যা।', tags: 'solution concentration' },
  { id: 'ideal-gas', subject: 'Chemistry', title: 'Ideal gas equation', titleBn: 'আদর্শ গ্যাস সমীকরণ', formula: 'PV = nRT', detail: 'Use consistent units for pressure, volume, amount, gas constant and temperature.', bn: 'চাপ, আয়তন, মোল, গ্যাস ধ্রুবক ও তাপমাত্রার একক সামঞ্জস্যপূর্ণ হতে হবে।', tags: 'gas thermodynamics' },
  { id: 'photosynthesis', subject: 'Biology', title: 'Photosynthesis (simplified)', titleBn: 'সালোকসংশ্লেষণ (সরলীকৃত)', formula: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', detail: 'Simplified overall equation; actual photosynthesis proceeds through multiple stages.', bn: 'এটি সামগ্রিক সরলীকৃত সমীকরণ; সালোকসংশ্লেষণ একাধিক ধাপে ঘটে।', tags: 'plant energy' },
];

const unitLabels: Record<Category, { en: string; bn: string; units: string[] }> = {
  length: { en: 'Length', bn: 'দৈর্ঘ্য', units: ['m', 'km', 'cm', 'mm'] },
  mass: { en: 'Mass', bn: 'ভর', units: ['kg', 'g', 'mg'] },
  time: { en: 'Time', bn: 'সময়', units: ['s', 'min', 'h'] },
  speed: { en: 'Speed', bn: 'বেগ', units: ['m/s', 'km/h'] },
  temperature: { en: 'Temperature', bn: 'তাপমাত্রা', units: ['°C', '°F', 'K'] },
};
const factors: Partial<Record<Category, Record<string, number>>> = {
  length: { m: 1, km: 1000, cm: 0.01, mm: 0.001 },
  mass: { kg: 1, g: 0.001, mg: 0.000001 },
  time: { s: 1, min: 60, h: 3600 },
  speed: { 'm/s': 1, 'km/h': 1 / 3.6 },
};

const copy = {
  en: {
    eyebrow: 'STUDENT TOOLKIT', title: 'Tools for thinking, not just getting answers.',
    intro: 'A focused workspace for mathematical reference, measurement and deliberate study. Advanced graphing and calculation open in established specialist tools.',
    prototype: 'JMT WORKSPACE · FIRST-PARTY TOOLS + EXTERNAL SPECIALIST TOOLS',
    focus: 'Focus session', focusIntro: 'A quiet timer for one deliberate block of work. This session is not saved to an academic record.',
    start: 'Start focus', pause: 'Pause', resume: 'Resume', reset: 'Reset', complete: 'Session finished. Take a short break before the next block.',
    focusPreset: 'Session length', minutes: 'minutes', focusNote: 'The timer runs in this browser tab only. No notifications or background alarms are configured.',
    formulaTitle: 'Formula reference', formulaIntro: 'Search a concise, curriculum-oriented reference. Always check conditions and units before applying a formula.',
    searchFormula: 'Search formulas, topics or subjects', allSubjects: 'All subjects', copy: 'Copy formula', copied: 'Formula copied', copyFailed: 'Clipboard access is unavailable.',
    unitsTitle: 'Unit converter', unitsIntro: 'Convert common SI and classroom units. Temperature uses explicit conversion equations.',
    category: 'Quantity', value: 'Value', from: 'From', to: 'To', result: 'Converted value', invalid: 'Enter a valid finite number.',
    graphTitle: 'Advanced mathematics', graphIntro: 'Use mature tools for expression graphing, CAS and dynamic mathematics instead of relying on a partial in-house engine.',
    geogebra: 'Open GeoGebra Calculator Suite', desmos: 'Open Desmos Graphing Calculator', external: 'External service · opens in a new tab',
    safety: 'Safe execution boundary', safetyBody: 'Code, SQL and C execution are not available in this workspace. They require an isolated, resource-limited sandbox with no production credentials or unrestricted network access.',
    status: 'Prototype boundary', statusBody: 'Focus and unit conversion run locally in this browser. Formula entries are reference content. Advanced calculators open external services; JMT does not receive their calculations or save their work.',
    empty: 'No formulas match this search.', physics: 'Physics', mathematics: 'Mathematics', chemistry: 'Chemistry', biology: 'Biology',
  },
  bn: {
    eyebrow: 'শিক্ষার্থীর টুলকিট', title: 'শুধু উত্তর নয়—চিন্তাকে এগিয়ে নেওয়ার সরঞ্জাম।',
    intro: 'গাণিতিক সূত্র, পরিমাপ ও মনোযোগ দিয়ে পড়ার জন্য একটি কাজের জায়গা। উন্নত গ্রাফিং ও গণনার জন্য প্রতিষ্ঠিত বিশেষায়িত টুল খোলা যাবে।',
    prototype: 'জেএমটি কর্মক্ষেত্র · নিজস্ব টুল + বাহ্যিক বিশেষায়িত টুল',
    focus: 'মনোযোগ সেশন', focusIntro: 'একটি নির্দিষ্ট সময় মনোযোগ দিয়ে কাজ করার জন্য শান্ত টাইমার। এই সেশন একাডেমিক রেকর্ডে সংরক্ষিত হয় না।',
    start: 'মনোযোগ শুরু', pause: 'বিরতি', resume: 'আবার শুরু', reset: 'রিসেট', complete: 'সেশন শেষ। পরের সেশনের আগে ছোট বিরতি নিন।',
    focusPreset: 'সেশনের দৈর্ঘ্য', minutes: 'মিনিট', focusNote: 'টাইমার শুধু এই ব্রাউজার ট্যাবে চলে। নোটিফিকেশন বা ব্যাকগ্রাউন্ড অ্যালার্ম চালু নেই।',
    formulaTitle: 'সূত্রের সংগ্রহ', formulaIntro: 'পাঠ্যক্রমভিত্তিক সূত্র খুঁজুন। সূত্র প্রয়োগের আগে শর্ত ও একক যাচাই করুন।',
    searchFormula: 'সূত্র, বিষয় বা অধ্যায় খুঁজুন', allSubjects: 'সব বিষয়', copy: 'সূত্র কপি', copied: 'সূত্র কপি হয়েছে', copyFailed: 'ক্লিপবোর্ড ব্যবহারের অনুমতি নেই।',
    unitsTitle: 'একক রূপান্তর', unitsIntro: 'সাধারণ SI ও শ্রেণিকক্ষের একক রূপান্তর করুন। তাপমাত্রায় নির্দিষ্ট রূপান্তর সমীকরণ ব্যবহৃত হয়।',
    category: 'রাশি', value: 'মান', from: 'থেকে', to: 'তে', result: 'রূপান্তরিত মান', invalid: 'সঠিক সসীম সংখ্যা লিখুন।',
    graphTitle: 'উন্নত গণিত', graphIntro: 'সীমিত নিজস্ব ইঞ্জিনের বদলে সমীকরণের গ্রাফ, CAS ও গতিশীল গণিতের জন্য প্রতিষ্ঠিত টুল ব্যবহার করুন।',
    geogebra: 'GeoGebra Calculator Suite খুলুন', desmos: 'Desmos Graphing Calculator খুলুন', external: 'বাহ্যিক সেবা · নতুন ট্যাবে খুলবে',
    safety: 'নিরাপদ এক্সিকিউশন সীমা', safetyBody: 'এই কর্মক্ষেত্রে কোড, SQL ও C চালানো যায় না। এর জন্য আলাদা, রিসোর্স-সীমিত স্যান্ডবক্স দরকার; সেখানে প্রোডাকশন ক্রেডেনশিয়াল বা অবাধ নেটওয়ার্ক থাকবে না।',
    status: 'প্রোটোটাইপের সীমা', statusBody: 'মনোযোগ টাইমার ও একক রূপান্তর এই ব্রাউজারে চলে। সূত্রগুলো রেফারেন্স কনটেন্ট। উন্নত ক্যালকুলেটর বাহ্যিক সেবা খোলে; জেএমটি তাদের গণনা পায় না বা কাজ সংরক্ষণ করে না।',
    empty: 'এই অনুসন্ধানে কোনো সূত্র নেই।', physics: 'পদার্থবিজ্ঞান', mathematics: 'গণিত', chemistry: 'রসায়ন', biology: 'জীববিজ্ঞান',
  },
};

function convertTemperature(value: number, from: string, to: string) {
  let celsius = value;
  if (from === '°F') celsius = (value - 32) * 5 / 9;
  if (from === 'K') celsius = value - 273.15;
  if (to === '°F') return celsius * 9 / 5 + 32;
  if (to === 'K') return celsius + 273.15;
  return celsius;
}

export function ProductivityWorkspace({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [duration, setDuration] = useState(25);
  const [remaining, setRemaining] = useState(25 * 60);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('all');
  const [feedback, setFeedback] = useState('');
  const [category, setCategory] = useState<Category>('length');
  const [amount, setAmount] = useState('1');
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('km');

  useEffect(() => {
    if (endsAt === null) return;
    const tick = () => {
      const next = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setRemaining(next);
      if (next === 0) {
        setEndsAt(null);
        setFinished(true);
      }
    };
    tick();
    const timer = window.setInterval(tick, 250);
    return () => window.clearInterval(timer);
  }, [endsAt]);

  const visibleFormulas = useMemo(() => formulas.filter(item => {
    const matchesSubject = subject === 'all' || item.subject === subject;
    const text = `${item.title} ${item.formula} ${item.subject} ${item.tags}`.toLowerCase();
    return matchesSubject && text.includes(query.toLowerCase().trim());
  }), [query, subject]);

  const unitOptions = unitLabels[category].units;
  const numericAmount = amount.trim() === '' ? Number.NaN : Number(amount);
  const converted = Number.isFinite(numericAmount) ? category === 'temperature'
    ? convertTemperature(numericAmount, fromUnit, toUnit)
    : numericAmount * (factors[category]?.[fromUnit] ?? 1) / (factors[category]?.[toUnit] ?? 1)
    : Number.NaN;

  function changeCategory(next: Category) {
    const units = unitLabels[next].units;
    setCategory(next);
    setFromUnit(units[0]);
    setToUnit(units[1] ?? units[0]);
  }

  function startTimer() {
    if (remaining > 0) {
      setFinished(false);
      setEndsAt(Date.now() + remaining * 1000);
    }
  }

  function pauseTimer() {
    if (endsAt !== null) {
      setRemaining(Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)));
      setEndsAt(null);
    }
  }

  function resetTimer() {
    setEndsAt(null);
    setRemaining(duration * 60);
    setFinished(false);
  }

  async function copyFormula(formula: string) {
    try {
      await navigator.clipboard.writeText(formula);
      setFeedback(t.copied);
    } catch {
      setFeedback(t.copyFailed);
    }
  }

  const time = `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`;
  const numberFormat = new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en', { maximumFractionDigits: 8 });

  return (
    <div className="productivity-workspace">
      <header className="productivity-hero">
        <div>
          <span className="productivity-eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
        <div className="productivity-truth">
          <strong>{t.prototype}</strong>
          <span>{t.statusBody}</span>
        </div>
      </header>

      <section className="productivity-grid" aria-label={t.eyebrow}>
        <article className="productivity-panel productivity-focus">
          <span className="productivity-eyebrow">01 / {t.focus}</span>
          <h2>{t.focus}</h2>
          <p>{t.focusIntro}</p>
          <div className="productivity-timer" role="timer" aria-live="off">{time}</div>
          <div className="productivity-presets" aria-label={t.focusPreset}>
            {[25, 45, 60].map(value => <button type="button" key={value} className={duration === value ? 'is-selected' : ''} aria-pressed={duration === value} disabled={endsAt !== null} onClick={() => { setDuration(value); setRemaining(value * 60); setFinished(false); }}>{value} {t.minutes}</button>)}
          </div>
          <div className="productivity-actions">
            {endsAt === null
              ? <button type="button" className="productivity-primary" onClick={startTimer} disabled={remaining === 0}>{finished ? t.resume : t.start}</button>
              : <button type="button" className="productivity-primary" onClick={pauseTimer}>{t.pause}</button>}
            <button type="button" className="productivity-secondary" onClick={resetTimer}>{t.reset}</button>
          </div>
          {finished && <p className="productivity-feedback" role="status">{t.complete}</p>}
          <p className="productivity-note">{t.focusNote}</p>
        </article>

        <article className="productivity-panel productivity-converter">
          <span className="productivity-eyebrow">02 / {t.unitsTitle}</span>
          <h2>{t.unitsTitle}</h2>
          <p>{t.unitsIntro}</p>
          <label>{t.category}
            <select value={category} onChange={event => changeCategory(event.target.value as Category)}>
              {(Object.keys(unitLabels) as Category[]).map(key => <option value={key} key={key}>{locale === 'bn' ? unitLabels[key].bn : unitLabels[key].en}</option>)}
            </select>
          </label>
          <label>{t.value}
            <input type="number" value={amount} onChange={event => setAmount(event.target.value)} inputMode="decimal" />
          </label>
          <div className="productivity-unit-row">
            <label>{t.from}<select value={fromUnit} onChange={event => setFromUnit(event.target.value)}>{unitOptions.map(unit => <option key={unit}>{unit}</option>)}</select></label>
            <label>{t.to}<select value={toUnit} onChange={event => setToUnit(event.target.value)}>{unitOptions.map(unit => <option key={unit}>{unit}</option>)}</select></label>
          </div>
          <div className="productivity-result"><span>{t.result}</span><strong>{Number.isFinite(converted) ? numberFormat.format(converted) : t.invalid} {Number.isFinite(converted) ? toUnit : ''}</strong></div>
        </article>
      </section>

      <section className="productivity-panel productivity-formulas">
        <div className="productivity-section-heading">
          <div><span className="productivity-eyebrow">03 / REFERENCE</span><h2>{t.formulaTitle}</h2><p>{t.formulaIntro}</p></div>
          <label className="productivity-search"><span>{t.searchFormula}</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder={t.searchFormula} /></label>
        </div>
        <div className="productivity-filter" aria-label={t.allSubjects}>
          {['all', 'Physics', 'Mathematics', 'Chemistry', 'Biology'].map(key => <button type="button" key={key} className={subject === key ? 'is-selected' : ''} aria-pressed={subject === key} onClick={() => setSubject(key)}>{key === 'all' ? t.allSubjects : t[key.toLowerCase() as 'physics' | 'mathematics' | 'chemistry' | 'biology']}</button>)}
        </div>
        {feedback && <p className="productivity-feedback" role="status">{feedback}</p>}
        <div className="productivity-formula-list">
          {visibleFormulas.map(item => <article className="productivity-formula" key={item.id}>
            <div><span>{locale === 'bn' ? t[item.subject.toLowerCase() as 'physics' | 'mathematics' | 'chemistry' | 'biology'] : item.subject}</span><h3>{locale === 'bn' ? item.titleBn : item.title}</h3><strong>{item.formula}</strong><p>{locale === 'bn' ? item.bn : item.detail}</p></div>
            <button type="button" className="productivity-secondary" onClick={() => copyFormula(item.formula)}>{t.copy}</button>
          </article>)}
          {visibleFormulas.length === 0 && <p className="productivity-empty">{t.empty}</p>}
        </div>
      </section>

      <section className="productivity-panel productivity-advanced">
        <span className="productivity-eyebrow">04 / ADVANCED MATHEMATICS</span>
        <h2>{t.graphTitle}</h2>
        <p>{t.graphIntro}</p>
        <div className="productivity-external-tools">
          <a href="https://www.geogebra.org/calculator" target="_blank" rel="noreferrer noopener"><strong>{t.geogebra}</strong><span>{t.external}</span></a>
          <a href="https://www.desmos.com/calculator" target="_blank" rel="noreferrer noopener"><strong>{t.desmos}</strong><span>{t.external}</span></a>
        </div>
      </section>

      <aside className="productivity-safety">
        <div><strong>{t.safety}</strong><p>{t.safetyBody}</p></div>
        <div><strong>{t.status}</strong><p>{t.statusBody}</p></div>
      </aside>
    </div>
  );
}
