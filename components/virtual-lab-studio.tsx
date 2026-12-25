'use client';

import { useMemo, useState } from 'react';
import { ProjectileMotionLab } from '@/components/projectile-motion-lab';
import { recordSimulationCompletion } from '@/app/actions/virtual-labs';

const labs = [
  { id: 'physics', subject: 'Physics', title: "Ohm's law circuit", summary: 'Explore how voltage and resistance affect current.', principle: 'For an ideal resistor, current I = V ÷ R and power P = V × I.' },
  { id: 'chemistry', subject: 'Chemistry', title: 'Acid–base titration', summary: 'Add a simulated base and observe the equivalence point.', principle: 'At equivalence for a strong monoprotic acid and strong base, acid and base moles are equal.' },
  { id: 'biology', subject: 'Biology', title: 'Inheritance simulator', summary: 'Explore genotype outcomes in a monohybrid cross.', principle: 'A Punnett square shows theoretical allele combinations, not guaranteed outcomes for an individual family.' },
  { id: 'maths', subject: 'Mathematics', title: 'Linear function explorer', summary: 'Change slope and intercept and inspect y = mx + b.', principle: 'The slope m controls the line direction and steepness; b is the y-intercept.' },
  { id: 'ict', subject: 'ICT', title: 'Binary number converter', summary: 'Convert binary digits into a decimal number.', principle: 'Each binary digit represents a power of two, starting with 2⁰ at the right.' },
] as const;


const labCopy: Record<(typeof labs)[number]['id'], { subject: string; title: string; summary: string; principle: string }> = {
  physics: { subject: 'পদার্থবিজ্ঞান', title: 'ওহমের সূত্রের বর্তনী', summary: 'ভোল্টেজ ও রোধ কীভাবে বিদ্যুৎ প্রবাহকে প্রভাবিত করে তা অন্বেষণ করুন।', principle: 'আদর্শ রোধকের ক্ষেত্রে বিদ্যুৎ প্রবাহ I = V ÷ R এবং ক্ষমতা P = V × I।' },
  chemistry: { subject: 'রসায়ন', title: 'অম্ল-ক্ষার টাইট্রেশন', summary: 'সিমুলেশনে ক্ষার যোগ করুন এবং সমতুল্যতার বিন্দু পর্যবেক্ষণ করুন।', principle: 'শক্তিশালী এক-প্রোটনবিশিষ্ট অম্ল ও শক্তিশালী ক্ষারের সমতুল্যতায় অম্ল ও ক্ষারের মোল সমান হয়।' },
  biology: { subject: 'জীববিজ্ঞান', title: 'বংশগতির সিমুলেটর', summary: 'এক-সংকর জননে জিনোটাইপের সম্ভাব্য ফলাফল অন্বেষণ করুন।', principle: 'পানেট বর্গ সম্ভাব্য অ্যালিল-সমন্বয় দেখায়; কোনো নির্দিষ্ট পরিবারের নিশ্চিত ফলাফল নয়।' },
  maths: { subject: 'গণিত', title: 'সরলরৈখিক ফাংশন অন্বেষণ', summary: 'ঢাল ও ছেদক পরিবর্তন করে y = mx + b সমীকরণটি পর্যবেক্ষণ করুন।', principle: 'ঢাল m সরলরেখার দিক ও খাড়াভাব নিয়ন্ত্রণ করে; b হলো y-অক্ষের ছেদক।' },
  ict: { subject: 'তথ্য ও যোগাযোগ প্রযুক্তি', title: 'দ্বিমিক সংখ্যা রূপান্তরক', summary: 'দ্বিমিক অঙ্ককে দশমিক সংখ্যায় রূপান্তর করুন।', principle: 'প্রতিটি দ্বিমিক অঙ্ক দুইয়ের একটি ঘাত নির্দেশ করে; ডান দিক থেকে শুরু হয় 2⁰ দিয়ে।' },
};
type Locale = 'en' | 'bn';
function localizedLab(lab: (typeof labs)[number], locale: Locale) { return locale === 'bn' ? { ...lab, ...labCopy[lab.id] } : lab; }

const subjectKey = (value: string) => value.toLowerCase().replace(/[^a-z]/g, '').replace('mathematics', 'math').replace('maths', 'math');

type LabCourse = { id: string; title: string; subjects: string[] | null };

export function VirtualLabStudio({ courses, subjects, locale }: { courses: LabCourse[]; subjects: string[]; locale: Locale }) {
  const bn = locale === 'bn';
  const copy = (en: string, bnText: string) => bn ? bnText : en;
  const visibleLabs = labs.filter(lab => subjects.some(subject => subjectKey(subject) === subjectKey(lab.subject)));
  const [active, setActive] = useState<string>('physics');
  const [physicsExperiment, setPhysicsExperiment] = useState<'circuit' | 'projectile'>('circuit');
  const [voltage, setVoltage] = useState(6);
  const [resistance, setResistance] = useState(12);
  const [acid, setAcid] = useState(0.1);
  const [base, setBase] = useState(0.1);
  const [baseMl, setBaseMl] = useState(0);
  const [parentA, setParentA] = useState('Aa');
  const [parentB, setParentB] = useState('Aa');
  const [slope, setSlope] = useState(2);
  const [intercept, setIntercept] = useState(1);
  const [binary, setBinary] = useState('101101');
  const [courseId, setCourseId] = useState(courses[0]?.id ?? '');
  const [hasInteracted, setHasInteracted] = useState(false);
  const [startedAt, setStartedAt] = useState(Date.now());

  const activeLabId = visibleLabs.some(lab => lab.id === active) ? active : (visibleLabs[0]?.id ?? '');
  const selected = labs.find(lab => lab.id === activeLabId) ?? labs[0];
  const selectedView = localizedLab(selected, locale);
  const selectedCourses = courses.filter(course => (course.subjects ?? []).some(subject => subjectKey(subject) === subjectKey(selected.subject)));
  const selectedCourseId = selectedCourses.some(course => course.id === courseId) ? courseId : (selectedCourses[0]?.id ?? '');
  const current = voltage / resistance;
  const acidMoles = acid * 0.025;
  const baseMoles = base * baseMl / 1000;
  const totalLitres = (25 + baseMl) / 1000;
  const excess = acidMoles - baseMoles;
  const concentration = Math.max(Math.abs(excess) / totalLitres, 1e-14);
  const pH = Math.max(0, Math.min(14, Math.abs(excess) < 1e-12 ? 7 : excess > 0 ? -Math.log10(concentration) : 14 + Math.log10(concentration)));
  const equivalence = acid * 25 / base;
  const punnett = useMemo(() => parentA.split('').flatMap(a => parentB.split('').map(b => a + b)), [parentA, parentB]);
  const binaryValid = /^[01]{1,16}$/.test(binary);
  const decimal = binaryValid ? Number.parseInt(binary, 2) : null;
  const points = [-2, -1, 0, 1, 2].map(x => ({ x, y: slope * x + intercept }));

  return <div className="virtual-lab-studio">
    {visibleLabs.length === 0 ? <article className="portal-card"><h2>{copy('No matching simulation yet', 'এখনো কোনো উপযুক্ত সিমুলেশন নেই')}</h2><p className="muted">{copy('Your currently enrolled courses do not have a supported simulation mapped to their subjects yet.', 'আপনার বর্তমানে ভর্তি করা কোর্সগুলোর বিষয়ের জন্য এখনো সমর্থিত কোনো সিমুলেশন যুক্ত করা হয়নি।')}</p></article> : <>
    <nav className="virtual-lab-catalogue" aria-label={copy('Simulation catalogue', 'সিমুলেশনের তালিকা')}>
      {visibleLabs.map(lab => { const view = localizedLab(lab, locale); return <button type="button" key={lab.id} onClick={() => { setActive(lab.id); setPhysicsExperiment('circuit'); setHasInteracted(false); setStartedAt(Date.now()); }} className={activeLabId === lab.id ? 'virtual-lab-choice is-active' : 'virtual-lab-choice'}>
        <small>{view.subject}</small><b>{view.title}</b><span>{view.summary}</span>
      </button>; })}
    </nav>
    <article className="portal-card virtual-lab-workspace">
      <span className="auth-kicker">{copy(selected.subject.toUpperCase() + ' SIMULATION', selectedView.subject + ' সিমুলেশন')}</span>
      <h2>{selectedView.title}</h2><p className="muted">{selectedView.summary}</p>

      {activeLabId === 'physics' && <div className="virtual-lab-subexperiment-tabs" role="group" aria-label={copy('Physics experiments', 'পদার্থবিজ্ঞানের পরীক্ষা')}>
        <button type="button" className={physicsExperiment === 'circuit' ? 'is-active' : ''} aria-pressed={physicsExperiment === 'circuit'} onClick={() => setPhysicsExperiment('circuit')}>{copy("Ohm's law circuit", 'ওহমের সূত্রের বর্তনী')}</button>
        <button type="button" className={physicsExperiment === 'projectile' ? 'is-active' : ''} aria-pressed={physicsExperiment === 'projectile'} onClick={() => setPhysicsExperiment('projectile')}>{copy('Projectile motion', 'প্রক্ষেপণের গতি')}</button>
      </div>}

      {activeLabId === 'physics' && physicsExperiment === 'circuit' && <div className="virtual-lab-experiment">
        <label>{copy("Voltage", "ভোল্টেজ")}: <b>{voltage} V</b><input type="range" min="1" max="24" value={voltage} onChange={e => { setHasInteracted(true); setVoltage(Number(e.target.value)); }}/></label>
        <label>{copy("Resistance", "রোধ")}: <b>{resistance} Ω</b><input type="range" min="1" max="100" value={resistance} onChange={e => { setHasInteracted(true); setResistance(Number(e.target.value)); }}/></label>
        <div className="virtual-lab-results"><div><strong>{current.toFixed(3)} A</strong><span>{copy("Current", "বিদ্যুৎ প্রবাহ")}</span></div><div><strong>{(voltage * current).toFixed(2)} W</strong><span>{copy("Power", "ক্ষমতা")}</span></div></div>
      </div>}

      {activeLabId === 'physics' && physicsExperiment === 'projectile' && <ProjectileMotionLab locale={locale} onInteraction={() => setHasInteracted(true)} />}

      {activeLabId === 'chemistry' && <div className="virtual-lab-experiment">
        <label>{copy("Acid concentration", "অম্লের ঘনত্ব")}: <b>{acid.toFixed(2)} mol/L</b><input type="range" min="0.02" max="0.5" step="0.01" value={acid} onChange={e => { setHasInteracted(true); setAcid(Number(e.target.value)); }}/></label>
        <label>{copy("Base concentration", "ক্ষারের ঘনত্ব")}: <b>{base.toFixed(2)} mol/L</b><input type="range" min="0.02" max="0.5" step="0.01" value={base} onChange={e => { setHasInteracted(true); setBase(Number(e.target.value)); }}/></label>
        <label>{copy("Base added", "যোগ করা ক্ষারের পরিমাণ")}: <b>{baseMl} mL</b><input type="range" min="0" max="60" value={baseMl} onChange={e => { setHasInteracted(true); setBaseMl(Number(e.target.value)); }}/></label>
        <div className="virtual-lab-results"><div><strong>{pH.toFixed(2)}</strong><span>{copy("Estimated pH", "আনুমানিক pH")}</span></div><div><strong>{equivalence.toFixed(1)} mL</strong><span>{copy("Equivalence volume", "সমতুল্যতার আয়তন")}</span></div></div>
        <p>{copy("Indicator model:", "নির্দেশকের মডেল:")} <b>{pH >= 8.2 ? copy("pink — base side", "গোলাপি — ক্ষারীয় অবস্থা") : copy("colourless — acid / near-neutral side", "বর্ণহীন — অম্লীয় / প্রায় নিরপেক্ষ অবস্থা")}</b></p>
        <small className="muted">{copy("Simplified model: 25 mL strong monoprotic acid, strong base and 25°C.", "সরলীকৃত মডেল: ২৫ mL শক্তিশালী এক-প্রোটনবিশিষ্ট অম্ল, শক্তিশালী ক্ষার এবং ২৫°C।")}</small>
      </div>}

      {activeLabId === 'biology' && <div className="virtual-lab-experiment">
        <div className="virtual-lab-selects">
          <label>{copy("Parent 1", "পিতামাতা ১")}<select value={parentA} onChange={e => { setHasInteracted(true); setParentA(e.target.value); }}><option>Aa</option><option>AA</option><option>aa</option></select></label>
          <label>{copy("Parent 2", "পিতামাতা ২")}<select value={parentB} onChange={e => { setHasInteracted(true); setParentB(e.target.value); }}><option>Aa</option><option>AA</option><option>aa</option></select></label>
        </div>
        <div className="virtual-punnett-grid" aria-label={copy("Punnett square", "পানেট বর্গ")}>{punnett.map((value, index) => <strong key={index}>{value}</strong>)}</div>
        <p>{copy("Possible combinations:", "সম্ভাব্য সমন্বয়:")} {Object.entries(punnett.reduce<Record<string, number>>((acc, value) => { const key = value === 'aA' ? 'Aa' : value; acc[key] = (acc[key] ?? 0) + 1; return acc; }, {})).map(([key, count]) => key + ' ' + count * 25 + '%').join(' · ')}</p>
      </div>}

      {activeLabId === 'maths' && <div className="virtual-lab-experiment">
        <label>{copy("Slope (m)", "ঢাল (m)")}: <b>{slope}</b><input type="range" min="-5" max="5" step="0.5" value={slope} onChange={e => { setHasInteracted(true); setSlope(Number(e.target.value)); }}/></label>
        <label>{copy("Intercept (b)", "ছেদক (b)")}: <b>{intercept}</b><input type="range" min="-8" max="8" value={intercept} onChange={e => { setHasInteracted(true); setIntercept(Number(e.target.value)); }}/></label>
        <p>{copy("Equation:", "সমীকরণ:")} <b>y = {slope}x {intercept < 0 ? '−' : '+ '} {Math.abs(intercept)}</b></p>
        <div className="virtual-lab-point-table">{points.map(point => <span key={point.x}>({point.x}, {point.y})</span>)}</div>
      </div>}

      {activeLabId === 'ict' && <div className="virtual-lab-experiment">
        <label>{copy("Binary value", "দ্বিমিক মান")}<input value={binary} onChange={e => { setHasInteracted(true); setBinary(e.target.value.replace(/[^01]/g, '').slice(0, 16)); }} inputMode="numeric" maxLength={16}/></label>
        <div className="virtual-lab-results"><div><strong>{decimal === null ? copy("Invalid", "অবৈধ") : decimal}</strong><span>{copy("Decimal value", "দশমিক মান")}</span></div><div><strong>{binary.length}</strong><span>{copy("Binary digits", "দ্বিমিক অঙ্ক")}</span></div></div>
        <small className="muted">{copy("Enter 1–16 binary digits (0 or 1).", "১–১৬টি দ্বিমিক অঙ্ক দিন (০ অথবা ১)।")}</small>
      </div>}

      <form action={recordSimulationCompletion} className="auth-form virtual-lab-completion">
        <label>{copy("Record this experiment under course", "এই কোর্সের অধীনে পরীক্ষাটি সংরক্ষণ করুন")}
          <select name="course_id" value={selectedCourseId} onChange={e => setCourseId(e.target.value)} required>
            {selectedCourses.map(course => <option key={course.id} value={course.id}>{course.title}</option>)}
          </select>
        </label>
        <input type="hidden" name="lab_id" value={selected.id}/>
        <input type="hidden" name="duration_seconds" value={Math.min(7200, Math.max(0, Math.round((Date.now() - startedAt) / 1000)))}/>
        <button type="submit" disabled={!hasInteracted || !selectedCourseId}>{copy("Mark simulation complete", "সিমুলেশন সম্পন্ন হিসেবে চিহ্নিত করুন")}</button>
        <small className="muted">{copy("Change at least one experiment setting before recording it. Time is an approximate learning signal, not a graded result.", "সংরক্ষণের আগে পরীক্ষার অন্তত একটি সেটিং পরিবর্তন করুন। সময়টি শেখার একটি আনুমানিক সূচক, নম্বরভিত্তিক ফলাফল নয়।")}</small>
      </form>

      <div className="virtual-lab-principle"><b>{copy("Learning principle", "শেখার মূলনীতি")}</b><p>{selectedView.principle}</p></div>
      <p className="muted small-note">{copy("Educational simulations only. They do not replace supervised physical laboratory work or professional safety procedures.", "এগুলো কেবল শিক্ষামূলক সিমুলেশন। তত্ত্বাবধানে পরিচালিত বাস্তব পরীক্ষাগার বা পেশাগত নিরাপত্তা পদ্ধতির বিকল্প নয়।")}</p>
    </article>
    </>}
  </div>;
}
