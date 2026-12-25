'use client';

import { useState, type FormEvent } from 'react';

type Locale = 'en' | 'bn';
type Criteria = {
  exam: string;
  board: string;
  year: string;
  subject: string;
  paper: string;
  chapter: string;
  topic: string;
  questionType: string;
  marks: string;
};

const initialCriteria: Criteria = {
  exam: 'HSC',
  board: 'Dhaka',
  year: '2027',
  subject: 'Physics',
  paper: 'Paper 1',
  chapter: '',
  topic: '',
  questionType: 'Creative question',
  marks: '5',
};

const copy = {
  en: {
    eyebrow: 'JMT INTELLIGENCE ENGINE',
    title: 'Exam Question Predictor',
    intro: 'Build a transparent analysis request around a specific exam context. A prediction is only useful when its source corpus, syllabus mapping and uncertainty can be inspected.',
    prototype: 'PROTOTYPE / DEMONSTRATION',
    noService: 'Historical question corpus and prediction model are not connected.',
    configuration: '01 / Define the exam context',
    exam: 'Exam',
    board: 'Board / authority',
    year: 'Exam year',
    subject: 'Subject',
    paper: 'Paper',
    chapter: 'Chapter',
    topic: 'Topic',
    questionType: 'Question format',
    marks: 'Marks',
    chapterHint: 'Enter the chapter exactly as it appears in the approved syllabus.',
    topicHint: 'Optional focus. Do not enter a guessed syllabus topic.',
    submit: 'Review analysis readiness',
    reset: 'Clear topic focus',
    evidence: '02 / Evidence required before prediction',
    corpus: 'Historical corpus coverage',
    corpusValue: 'Not connected',
    provenance: 'Source provenance',
    provenanceValue: 'Not verified',
    syllabus: 'Syllabus version',
    syllabusValue: 'Not loaded',
    sample: 'Chronological sample size',
    sampleValue: 'Unavailable',
    calibration: 'Back-test calibration',
    calibrationValue: 'Not measured',
    output: '03 / Analysis status',
    waiting: 'No prediction has been generated',
    waitingBody: 'This preview does not query an AI model or historical question database. Your selections stay in this page state only.',
    reviewed: 'Analysis request reviewed locally',
    reviewedBody: 'The selected exam context is ready for a future evidence-backed analysis. No prediction, probability, topic ranking or exam outcome has been calculated.',
    missingTitle: 'Required services are not connected',
    missingBody: 'A real analysis needs a lawful, rights-reviewed question corpus, a versioned syllabus map, source-level provenance and chronological holdout evaluation. Until then, showing likely questions or confidence percentages would be misleading.',
    futureOutput: 'When connected, the report will separate:',
    priority: 'Topic priorities with supporting source references',
    uncertainty: 'Uncertainty and calibrated confidence, not guarantees',
    practice: 'Practice sets mapped to question type and marks',
    revision: 'Revision actions linked to syllabus coverage',
    return: 'Back to Student Today',
    selected: 'Selected context',
    demoOnly: 'DEMONSTRATION STATE · NOT A REAL PREDICTION',
    boardOptions: ['Dhaka', 'Rajshahi', 'Chattogram', 'Cumilla', 'Jashore', 'Barishal', 'Sylhet', 'Dinajpur', 'Mymensingh', 'Madrasah', 'Technical'],
    subjects: ['Physics', 'Chemistry', 'Biology', 'Higher Mathematics', 'ICT', 'English', 'Bangla'],
    questionTypes: ['MCQ', 'Short answer', 'Creative question', 'Numerical problem'],
    papers: ['Paper 1', 'Paper 2', 'Combined / not applicable'],
    exams: ['HSC', 'SSC', 'Admission'],
  },
  bn: {
    eyebrow: 'জেএমটি ইন্টেলিজেন্স ইঞ্জিন',
    title: 'পরীক্ষার প্রশ্ন পূর্বাভাস',
    intro: 'নির্দিষ্ট পরীক্ষার প্রেক্ষাপটে স্বচ্ছ বিশ্লেষণের অনুরোধ তৈরি করুন। উৎসের প্রশ্নভান্ডার, পাঠ্যসূচির মানচিত্র ও অনিশ্চয়তা যাচাই করা না গেলে পূর্বাভাস বিশ্বাসযোগ্য নয়।',
    prototype: 'প্রোটোটাইপ / প্রদর্শনী',
    noService: 'ঐতিহাসিক প্রশ্নভান্ডার ও পূর্বাভাস মডেল সংযুক্ত নয়।',
    configuration: '০১ / পরীক্ষার প্রেক্ষাপট নির্ধারণ',
    exam: 'পরীক্ষা',
    board: 'বোর্ড / কর্তৃপক্ষ',
    year: 'পরীক্ষার বছর',
    subject: 'বিষয়',
    paper: 'পত্র',
    chapter: 'অধ্যায়',
    topic: 'বিষয়বস্তু',
    questionType: 'প্রশ্নের ধরন',
    marks: 'নম্বর',
    chapterHint: 'অনুমোদিত পাঠ্যসূচিতে অধ্যায়ের যে নাম আছে, সেটিই লিখুন।',
    topicHint: 'ঐচ্ছিক ফোকাস। অনুমান করে পাঠ্যসূচির বিষয় লিখবেন না।',
    submit: 'বিশ্লেষণের প্রস্তুতি যাচাই',
    reset: 'বিষয়বস্তু মুছুন',
    evidence: '০২ / পূর্বাভাসের আগে প্রয়োজনীয় প্রমাণ',
    corpus: 'ঐতিহাসিক প্রশ্নভান্ডারের পরিধি',
    corpusValue: 'সংযুক্ত নয়',
    provenance: 'উৎসের পরিচয়',
    provenanceValue: 'যাচাই হয়নি',
    syllabus: 'পাঠ্যসূচির সংস্করণ',
    syllabusValue: 'লোড হয়নি',
    sample: 'সময়ক্রমিক নমুনার সংখ্যা',
    sampleValue: 'পাওয়া যায়নি',
    calibration: 'ব্যাক-টেস্ট ক্যালিব্রেশন',
    calibrationValue: 'পরিমাপ হয়নি',
    output: '০৩ / বিশ্লেষণের অবস্থা',
    waiting: 'কোনো পূর্বাভাস তৈরি হয়নি',
    waitingBody: 'এই প্রিভিউ কোনো AI মডেল বা ঐতিহাসিক প্রশ্নভান্ডারে অনুসন্ধান করে না। আপনার নির্বাচন শুধু এই পৃষ্ঠার স্থানীয় অবস্থায় থাকে।',
    reviewed: 'স্থানীয়ভাবে অনুরোধ পর্যালোচনা হয়েছে',
    reviewedBody: 'নির্বাচিত পরীক্ষার প্রেক্ষাপট ভবিষ্যতের প্রমাণভিত্তিক বিশ্লেষণের জন্য প্রস্তুত। কোনো পূর্বাভাস, সম্ভাবনা, বিষয় অগ্রাধিকার বা পরীক্ষার ফল গণনা করা হয়নি।',
    missingTitle: 'প্রয়োজনীয় সেবা সংযুক্ত নয়',
    missingBody: 'বাস্তব বিশ্লেষণের জন্য আইনসম্মত ও অধিকার-পর্যালোচিত প্রশ্নভান্ডার, সংস্করণভিত্তিক পাঠ্যসূচির মানচিত্র, প্রতিটি উৎসের পরিচয় এবং সময়ক্রমিক holdout মূল্যায়ন দরকার। এগুলো ছাড়া সম্ভাব্য প্রশ্ন বা confidence শতাংশ দেখানো বিভ্রান্তিকর হবে।',
    futureOutput: 'সংযুক্ত হলে প্রতিবেদনে আলাদা করে দেখানো হবে:',
    priority: 'উৎস-উদ্ধৃতিসহ বিষয় অগ্রাধিকার',
    uncertainty: 'নিশ্চয়তা নয়—অনিশ্চয়তা ও ক্যালিব্রেটেড confidence',
    practice: 'প্রশ্নের ধরন ও নম্বর অনুযায়ী অনুশীলন',
    revision: 'পাঠ্যসূচির অগ্রগতির সঙ্গে যুক্ত পুনরাবৃত্তি',
    return: 'শিক্ষার্থীর আজকের পাতায় ফিরুন',
    selected: 'নির্বাচিত প্রেক্ষাপট',
    demoOnly: 'প্রদর্শনী অবস্থা · বাস্তব পূর্বাভাস নয়',
    boardOptions: ['ঢাকা', 'রাজশাহী', 'চট্টগ্রাম', 'কুমিল্লা', 'যশোর', 'বরিশাল', 'সিলেট', 'দিনাজপুর', 'ময়মনসিংহ', 'মাদ্রাসা', 'কারিগরি'],
    subjects: ['পদার্থবিজ্ঞান', 'রসায়ন', 'জীববিজ্ঞান', 'উচ্চতর গণিত', 'তথ্য ও যোগাযোগ প্রযুক্তি', 'ইংরেজি', 'বাংলা'],
    questionTypes: ['বহুনির্বাচনী', 'সংক্ষিপ্ত উত্তর', 'সৃজনশীল প্রশ্ন', 'গাণিতিক সমস্যা'],
    papers: ['প্রথম পত্র', 'দ্বিতীয় পত্র', 'সম্মিলিত / প্রযোজ্য নয়'],
    exams: ['এইচএসসি', 'এসএসসি', 'ভর্তি'],
  },
} as const;

export function PredictorWorkflow({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [criteria, setCriteria] = useState<Criteria>(initialCriteria);
  const [reviewed, setReviewed] = useState(false);
  const update = (key: keyof Criteria, value: string) => {
    setCriteria(current => ({ ...current, [key]: value }));
    setReviewed(false);
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReviewed(true);
  };
  const boardLabels = t.boardOptions;
  const subjectLabels = t.subjects;
  const paperLabels = t.papers;
  const examLabels = t.exams;
  const questionLabels = t.questionTypes;

  return (
    <div className="predictor-page">
      <header className="predictor-intro">
        <div>
          <span className="predictor-eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
        <aside className="predictor-truth">
          <strong>{t.prototype}</strong>
          <span>{t.noService}</span>
        </aside>
      </header>

      <div className="predictor-grid">
        <section className="predictor-panel" aria-labelledby="predictor-config-title">
          <div className="predictor-section-heading">
            <span>{t.configuration}</span>
            <span>INPUT</span>
          </div>
          <form className="predictor-form" onSubmit={submit}>
            <div className="predictor-field-grid">
              <label>{t.exam}
                <select name="exam" value={criteria.exam} onChange={event => update('exam', event.target.value)}>
                  {t.exams.map((label, index) => <option key={label} value={['HSC', 'SSC', 'Admission'][index]}>{label}</option>)}
                </select>
              </label>
              <label>{t.board}
                <select name="board" value={criteria.board} onChange={event => update('board', event.target.value)}>
                  {boardLabels.map((label, index) => <option key={label} value={['Dhaka', 'Rajshahi', 'Chattogram', 'Cumilla', 'Jashore', 'Barishal', 'Sylhet', 'Dinajpur', 'Mymensingh', 'Madrasah', 'Technical'][index]}>{label}</option>)}
                </select>
              </label>
              <label>{t.year}
                <select name="year" value={criteria.year} onChange={event => update('year', event.target.value)}>
                  {['2024', '2025', '2026', '2027', '2028'].map(year => <option key={year}>{year}</option>)}
                </select>
              </label>
              <label>{t.subject}
                <select name="subject" value={criteria.subject} onChange={event => update('subject', event.target.value)}>
                  {subjectLabels.map((label, index) => <option key={label} value={['Physics', 'Chemistry', 'Biology', 'Higher Mathematics', 'ICT', 'English', 'Bangla'][index]}>{label}</option>)}
                </select>
              </label>
              <label>{t.paper}
                <select name="paper" value={criteria.paper} onChange={event => update('paper', event.target.value)}>
                  {paperLabels.map((label, index) => <option key={label} value={['Paper 1', 'Paper 2', 'Combined / not applicable'][index]}>{label}</option>)}
                </select>
              </label>
              <label>{t.questionType}
                <select name="questionType" value={criteria.questionType} onChange={event => update('questionType', event.target.value)}>
                  {questionLabels.map((label, index) => <option key={label} value={['MCQ', 'Short answer', 'Creative question', 'Numerical problem'][index]}>{label}</option>)}
                </select>
              </label>
              <label className="predictor-field-wide">{t.chapter}
                <input name="chapter" value={criteria.chapter} onChange={event => update('chapter', event.target.value)} required maxLength={120} placeholder={locale === 'bn' ? 'অধ্যায়ের নাম' : 'Chapter name'} />
                <small>{t.chapterHint}</small>
              </label>
              <label className="predictor-field-wide">{t.topic}
                <input name="topic" value={criteria.topic} onChange={event => update('topic', event.target.value)} maxLength={120} placeholder={locale === 'bn' ? 'ঐচ্ছিক বিষয়' : 'Optional topic'} />
                <small>{t.topicHint}</small>
              </label>
              <label>{t.marks}
                <select name="marks" value={criteria.marks} onChange={event => update('marks', event.target.value)}>
                  {['1', '2', '3', '4', '5', '6', '7', '8', '10', '20'].map(mark => <option key={mark}>{mark}</option>)}
                </select>
              </label>
            </div>
            <div className="predictor-actions">
              <button type="submit" className="btn" disabled={!criteria.chapter.trim()}>{t.submit}</button>
              <button type="button" className="predictor-reset" onClick={() => { setCriteria(initialCriteria); setReviewed(false); }}>{t.reset}</button>
            </div>
          </form>
        </section>

        <aside className="predictor-panel predictor-evidence" aria-labelledby="predictor-evidence-title">
          <div className="predictor-section-heading">
            <span id="predictor-evidence-title">{t.evidence}</span>
            <span>REQUIRED</span>
          </div>
          <dl>
            <div><dt>{t.corpus}</dt><dd>{t.corpusValue}</dd></div>
            <div><dt>{t.provenance}</dt><dd>{t.provenanceValue}</dd></div>
            <div><dt>{t.syllabus}</dt><dd>{t.syllabusValue}</dd></div>
            <div><dt>{t.sample}</dt><dd>{t.sampleValue}</dd></div>
            <div><dt>{t.calibration}</dt><dd>{t.calibrationValue}</dd></div>
          </dl>
          <div className="predictor-warning">
            <strong>{t.missingTitle}</strong>
            <p>{t.missingBody}</p>
          </div>
        </aside>
      </div>

      <section className="predictor-output" aria-live="polite" aria-labelledby="predictor-output-title">
        <div className="predictor-section-heading">
          <span>{t.output}</span>
          <span>{t.demoOnly}</span>
        </div>
        <div className="predictor-output-body">
          <div>
            <span className="predictor-output-mark">∅</span>
            <h2 id="predictor-output-title">{reviewed ? t.reviewed : t.waiting}</h2>
            <p>{reviewed ? t.reviewedBody : t.waitingBody}</p>
          </div>
          <aside>
            <small>{t.selected}</small>
            <strong>{criteria.exam} · {criteria.board} · {criteria.year}</strong>
            <span>{criteria.subject} · {criteria.paper} · {criteria.questionType} · {criteria.marks}</span>
            <span>{criteria.chapter}{criteria.topic ? ` / ${criteria.topic}` : ''}</span>
          </aside>
        </div>
        <div className="predictor-future-output">
          <strong>{t.futureOutput}</strong>
          <ul>
            <li>{t.priority}</li>
            <li>{t.uncertainty}</li>
            <li>{t.practice}</li>
            <li>{t.revision}</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
