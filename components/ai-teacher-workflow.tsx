'use client';

import { useState, type FormEvent } from 'react';

type Locale = 'en' | 'bn';
type TutorRequest = {
  subject: string;
  course: string;
  lesson: string;
  topic: string;
  language: 'bn' | 'en';
  mode: 'hints' | 'steps' | 'example' | 'quiz';
  level: 'foundation' | 'standard' | 'advanced';
  question: string;
};

const initialRequest: TutorRequest = {
  subject: 'Physics',
  course: '',
  lesson: '',
  topic: '',
  language: 'bn',
  mode: 'hints',
  level: 'foundation',
  question: '',
};

const copy = {
  en: {
    eyebrow: 'JMT INTELLIGENCE ENGINE',
    title: 'JMT AI Teacher',
    intro: 'A curriculum-aware teaching workspace should begin with the learner’s subject, lesson and goal—not an ungrounded general chat. Shape a question, choose how you want to learn, then inspect what evidence a real tutor would need.',
    prototype: 'PROTOTYPE / DEMONSTRATION',
    disconnected: 'No approved JMT knowledge library or AI model is connected.',
    context: '01 / Learning context',
    subject: 'Subject',
    course: 'Course / programme',
    coursePlaceholder: 'Optional course context',
    lesson: 'Lesson / chapter',
    lessonPlaceholder: 'Optional lesson context',
    topic: 'Concept / topic',
    topicPlaceholder: 'What concept are you studying?',
    answerLanguage: 'Explanation language',
    bangla: 'বাংলা',
    english: 'English',
    learningMode: 'Teaching approach',
    hints: 'Hints first',
    steps: 'Step-by-step explanation',
    example: 'Worked example',
    quiz: 'Check my understanding',
    level: 'Explanation level',
    foundation: 'Foundation',
    standard: 'Standard',
    advanced: 'Advanced',
    question: 'Your question',
    questionPlaceholder: 'Write the question in your own words. Text only in this prototype.',
    review: 'Review learning request',
    clear: 'Clear request',
    grounding: '02 / Grounding and answer integrity',
    library: 'Approved JMT source library',
    unavailable: 'Not connected',
    references: 'Source references',
    none: 'Unavailable',
    answerKeys: 'Verified answer keys',
    notLoaded: 'Not loaded',
    confidence: 'Answer confidence',
    notMeasured: 'Not measured',
    continuity: 'Session continuity',
    localOnly: 'Local page state only',
    integrityTitle: 'No answer has been generated',
    integrityBody: 'This prototype does not call a model or retrieve textbook content. It will not invent a citation, formula, syllabus statement or worked solution.',
    workflow: '03 / Teaching workflow',
    noResponse: 'No AI response generated',
    noResponseBody: 'Your question has not been sent anywhere. The request summary below is assembled in this browser page only.',
    reviewed: 'Learning request reviewed locally',
    reviewedBody: 'The context and teaching approach are ready for a future grounded tutor. No answer, hint, explanation or quiz has been generated.',
    requestSummary: 'Request summary',
    noContext: 'No course context supplied',
    noLesson: 'No lesson context supplied',
    sourceNeeded: 'Evidence needed before a real answer',
    sourceNeededItems: ['Teacher-approved syllabus and lesson mapping', 'Approved explanation, formula or worked-example sources', 'Verified answer keys and calculation checks where relevant', 'Bengali and English subject-specific evaluation'],
    escalation: 'Prepare teacher escalation',
    escalationReady: 'Teacher-help draft prepared locally',
    escalationBody: 'This draft is not sent. No teacher queue, notification or support ticket is connected.',
    escalationPrompt: 'Suggested teacher-help brief',
    future: 'A connected tutor will support',
    futureItems: ['Hints-first and Socratic prompts', 'Stepwise derivations and unit checks', 'Worked examples and short practice checks', 'Cited lesson sources and explicit uncertainty'],
    return: 'Back to Student Today',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Higher Mathematics', 'ICT', 'Bangla', 'English'],
  },
  bn: {
    eyebrow: 'জেএমটি ইন্টেলিজেন্স ইঞ্জিন',
    title: 'জেএমটি এআই শিক্ষক',
    intro: 'পাঠ্যসূচি-সচেতন শিক্ষার কাজ শুরু হওয়া উচিত শিক্ষার্থীর বিষয়, পাঠ ও লক্ষ্য দিয়ে—উৎসহীন সাধারণ চ্যাট দিয়ে নয়। প্রশ্ন সাজান, শেখার পদ্ধতি বেছে নিন, তারপর বাস্তব টিউটরের কী প্রমাণ দরকার তা দেখুন।',
    prototype: 'প্রোটোটাইপ / প্রদর্শনী',
    disconnected: 'অনুমোদিত JMT জ্ঞানভান্ডার বা AI মডেল সংযুক্ত নয়।',
    context: '০১ / শেখার প্রেক্ষাপট',
    subject: 'বিষয়',
    course: 'কোর্স / প্রোগ্রাম',
    coursePlaceholder: 'ঐচ্ছিক কোর্সের প্রেক্ষাপট',
    lesson: 'পাঠ / অধ্যায়',
    lessonPlaceholder: 'ঐচ্ছিক পাঠের প্রেক্ষাপট',
    topic: 'ধারণা / বিষয়',
    topicPlaceholder: 'কোন ধারণাটি পড়ছেন?',
    answerLanguage: 'ব্যাখ্যার ভাষা',
    bangla: 'বাংলা',
    english: 'English',
    learningMode: 'শেখানোর পদ্ধতি',
    hints: 'আগে ইঙ্গিত',
    steps: 'ধাপে ধাপে ব্যাখ্যা',
    example: 'সমাধানসহ উদাহরণ',
    quiz: 'বোঝাপড়া যাচাই',
    level: 'ব্যাখ্যার স্তর',
    foundation: 'ভিত্তি',
    standard: 'মাঝারি',
    advanced: 'উন্নত',
    question: 'আপনার প্রশ্ন',
    questionPlaceholder: 'নিজের ভাষায় প্রশ্ন লিখুন। এই প্রোটোটাইপে শুধু লেখা সমর্থিত।',
    review: 'শেখার অনুরোধ পর্যালোচনা',
    clear: 'অনুরোধ মুছুন',
    grounding: '০২ / উৎস ও উত্তরের নির্ভরযোগ্যতা',
    library: 'অনুমোদিত JMT উৎসভান্ডার',
    unavailable: 'সংযুক্ত নয়',
    references: 'উৎসের উল্লেখ',
    none: 'পাওয়া যায়নি',
    answerKeys: 'যাচাইকৃত উত্তরমালা',
    notLoaded: 'লোড হয়নি',
    confidence: 'উত্তরের confidence',
    notMeasured: 'পরিমাপ হয়নি',
    continuity: 'সেশনের ধারাবাহিকতা',
    localOnly: 'শুধু এই পৃষ্ঠায়',
    integrityTitle: 'কোনো উত্তর তৈরি হয়নি',
    integrityBody: 'এই প্রোটোটাইপ কোনো মডেল চালায় না বা পাঠ্যবইয়ের তথ্য খোঁজে না। এটি কোনো উদ্ধৃতি, সূত্র, পাঠ্যসূচির দাবি বা সমাধান বানিয়ে দেখাবে না।',
    workflow: '০৩ / শেখার কার্যপ্রবাহ',
    noResponse: 'কোনো AI উত্তর তৈরি হয়নি',
    noResponseBody: 'আপনার প্রশ্ন কোথাও পাঠানো হয়নি। নিচের অনুরোধের সারাংশ শুধু এই ব্রাউজার পৃষ্ঠায় তৈরি হয়েছে।',
    reviewed: 'স্থানীয়ভাবে শেখার অনুরোধ পর্যালোচনা হয়েছে',
    reviewedBody: 'প্রেক্ষাপট ও শেখার পদ্ধতি ভবিষ্যতের উৎসভিত্তিক টিউটরের জন্য প্রস্তুত। কোনো উত্তর, ইঙ্গিত, ব্যাখ্যা বা কুইজ তৈরি হয়নি।',
    requestSummary: 'অনুরোধের সারাংশ',
    noContext: 'কোর্সের প্রেক্ষাপট দেওয়া হয়নি',
    noLesson: 'পাঠের প্রেক্ষাপট দেওয়া হয়নি',
    sourceNeeded: 'বাস্তব উত্তর দেওয়ার আগে প্রয়োজনীয় প্রমাণ',
    sourceNeededItems: ['শিক্ষক-অনুমোদিত পাঠ্যসূচি ও পাঠের মানচিত্র', 'অনুমোদিত ব্যাখ্যা, সূত্র ও সমাধানসহ উদাহরণের উৎস', 'যাচাইকৃত উত্তরমালা ও প্রাসঙ্গিক গণনা যাচাই', 'বাংলা ও ইংরেজি বিষয়ভিত্তিক মূল্যায়ন'],
    escalation: 'শিক্ষকের সহায়তার খসড়া তৈরি',
    escalationReady: 'শিক্ষক-সহায়তার খসড়া স্থানীয়ভাবে তৈরি',
    escalationBody: 'এই খসড়া পাঠানো হয়নি। কোনো শিক্ষক-সারি, নোটিফিকেশন বা সহায়তা টিকিট সংযুক্ত নয়।',
    escalationPrompt: 'শিক্ষকের জন্য প্রস্তাবিত সারাংশ',
    future: 'সংযুক্ত টিউটর যা সহায়তা দেবে',
    futureItems: ['আগে ইঙ্গিত ও Socratic প্রশ্ন', 'ধাপে ধাপে সমাধান ও একক যাচাই', 'সমাধানসহ উদাহরণ ও ছোট অনুশীলন', 'পাঠের উৎস-উদ্ধৃতি ও স্পষ্ট অনিশ্চয়তা'],
    return: 'শিক্ষার্থীর আজকের পাতায় ফিরুন',
    subjects: ['পদার্থবিজ্ঞান', 'রসায়ন', 'জীববিজ্ঞান', 'উচ্চতর গণিত', 'তথ্য ও যোগাযোগ প্রযুক্তি', 'বাংলা', 'ইংরেজি'],
  },
} as const;

export function AITeacherWorkflow({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [request, setRequest] = useState<TutorRequest>(initialRequest);
  const [reviewed, setReviewed] = useState(false);
  const [escalation, setEscalation] = useState(false);
  const update = <K extends keyof TutorRequest>(key: K, value: TutorRequest[K]) => {
    setRequest(current => ({ ...current, [key]: value }));
    setReviewed(false);
    setEscalation(false);
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReviewed(true);
    setEscalation(false);
  };

  return (
    <div className="ai-teacher-page">
      <header className="ai-teacher-intro">
        <div>
          <span className="ai-teacher-eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
        <aside className="ai-teacher-truth">
          <strong>{t.prototype}</strong>
          <span>{t.disconnected}</span>
        </aside>
      </header>

      <div className="ai-teacher-grid">
        <section className="ai-teacher-panel" aria-labelledby="ai-teacher-context-title">
          <div className="ai-teacher-section-heading"><span id="ai-teacher-context-title">{t.context}</span><span>INPUT</span></div>
          <form className="ai-teacher-form" onSubmit={submit}>
            <div className="ai-teacher-fields">
              <label>{t.subject}
                <select name="subject" value={request.subject} onChange={event => update('subject', event.target.value)}>
                  {t.subjects.map((label, index) => <option key={label} value={['Physics', 'Chemistry', 'Biology', 'Higher Mathematics', 'ICT', 'Bangla', 'English'][index]}>{label}</option>)}
                </select>
              </label>
              <label>{t.answerLanguage}
                <select name="language" value={request.language} onChange={event => update('language', event.target.value as TutorRequest['language'])}>
                  <option value="bn">{t.bangla}</option><option value="en">{t.english}</option>
                </select>
              </label>
              <label>{t.course}<input name="course" value={request.course} onChange={event => update('course', event.target.value)} maxLength={120} placeholder={t.coursePlaceholder} /></label>
              <label>{t.lesson}<input name="lesson" value={request.lesson} onChange={event => update('lesson', event.target.value)} maxLength={120} placeholder={t.lessonPlaceholder} /></label>
              <label className="ai-teacher-field-wide">{t.topic}<input name="topic" value={request.topic} onChange={event => update('topic', event.target.value)} maxLength={120} placeholder={t.topicPlaceholder} /></label>
              <label>{t.learningMode}
                <select name="mode" value={request.mode} onChange={event => update('mode', event.target.value as TutorRequest['mode'])}>
                  <option value="hints">{t.hints}</option><option value="steps">{t.steps}</option><option value="example">{t.example}</option><option value="quiz">{t.quiz}</option>
                </select>
              </label>
              <label>{t.level}
                <select name="level" value={request.level} onChange={event => update('level', event.target.value as TutorRequest['level'])}>
                  <option value="foundation">{t.foundation}</option><option value="standard">{t.standard}</option><option value="advanced">{t.advanced}</option>
                </select>
              </label>
              <label className="ai-teacher-field-wide">{t.question}
                <textarea name="question" required value={request.question} onChange={event => update('question', event.target.value)} maxLength={2000} rows={5} placeholder={t.questionPlaceholder} />
                <small>{request.question.length}/2000</small>
              </label>
            </div>
            <div className="ai-teacher-actions">
              <button type="submit" className="btn" disabled={!request.question.trim()}>{t.review}</button>
              <button type="button" className="ai-teacher-reset" onClick={() => { setRequest(initialRequest); setReviewed(false); setEscalation(false); }}>{t.clear}</button>
            </div>
          </form>
        </section>

        <aside className="ai-teacher-panel ai-teacher-grounding">
          <div className="ai-teacher-section-heading"><span>{t.grounding}</span><span>REQUIRED</span></div>
          <dl>
            <div><dt>{t.library}</dt><dd>{t.unavailable}</dd></div>
            <div><dt>{t.references}</dt><dd>{t.none}</dd></div>
            <div><dt>{t.answerKeys}</dt><dd>{t.notLoaded}</dd></div>
            <div><dt>{t.confidence}</dt><dd>{t.notMeasured}</dd></div>
            <div><dt>{t.continuity}</dt><dd>{t.localOnly}</dd></div>
          </dl>
          <div className="ai-teacher-integrity"><strong>{t.integrityTitle}</strong><p>{t.integrityBody}</p></div>
        </aside>
      </div>

      <section className="ai-teacher-output" aria-live="polite" aria-labelledby="ai-teacher-output-title">
        <div className="ai-teacher-section-heading"><span>{t.workflow}</span><span>LOCAL PREVIEW</span></div>
        <div className="ai-teacher-output-main">
          <div>
            <span className="ai-teacher-output-mark">?</span>
            <h2 id="ai-teacher-output-title">{reviewed ? t.reviewed : t.noResponse}</h2>
            <p>{reviewed ? t.reviewedBody : t.noResponseBody}</p>
          </div>
          <aside>
            <small>{t.requestSummary}</small>
            <strong>{request.subject} · {request.language === 'bn' ? t.bangla : t.english}</strong>
            <span>{request.course || t.noContext}</span>
            <span>{request.lesson || t.noLesson}</span>
            <span>{request.topic || '—'}</span>
            <span>{request.question || '—'}</span>
          </aside>
        </div>
        <div className="ai-teacher-output-bottom">
          <div>
            <strong>{t.sourceNeeded}</strong>
            <ul>{t.sourceNeededItems.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <strong>{t.future}</strong>
            <ul>{t.futureItems.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
        <div className="ai-teacher-escalation">
          <button type="button" className="btn" disabled={!reviewed} onClick={() => setEscalation(true)}>{t.escalation}</button>
          {escalation && <div className="ai-teacher-escalation-status" role="status"><strong>{t.escalationReady}</strong><p>{t.escalationBody}</p><small>{t.escalationPrompt}: {request.question}</small></div>}
        </div>
      </section>
    </div>
  );
}
