'use client';

import { useMemo, useState, type FormEvent } from 'react';

type Locale = 'en' | 'bn';
type Stage = 'draft' | 'invitation' | 'channel' | 'consent' | 'review' | 'active' | 'revoked';

const stages: Stage[] = ['draft', 'invitation', 'channel', 'consent', 'review', 'active'];
const copy = {
  en: {
    eyebrow: 'JMT LEARNING ECOSYSTEM / GUARDIAN WORKSPACE',
    title: 'A clearer view of learning. With the learner in control.',
    intro: 'A guardian relationship is created only after identity checks, learner consent where required, and academy approval. This screen demonstrates the intended journey; it does not connect to real accounts or student records.',
    prototype: 'PROTOTYPE / DEMONSTRATION',
    warning: 'Do not enter real personal information. This preview stores nothing and sends no invitation.',
    journey: 'Relationship approval journey',
    steps: ['Prepare request', 'Invitation', 'Verify channel', 'Learner consent', 'Academy review', 'Scoped access'],
    draft: 'Prepare a relationship request',
    draftBody: 'The guardian and learner must be identified independently. A contact detail alone does not prove a relationship.',
    guardian: 'Guardian display name',
    email: 'Guardian email (example only)',
    learner: 'Learner reference (example only)',
    relation: 'Relationship',
    relationOptions: ['Parent', 'Legal guardian', 'Other authorised caregiver'],
    prepare: 'Preview request',
    localOnly: 'Local preview only — no message is sent and no identity is verified.',
    invitation: 'Invitation prepared — not sent',
    invitationBody: 'A real system would send a one-time, expiring invitation through a verified channel. No invitation was sent in this preview.',
    channel: 'Channel verification required',
    channelBody: 'A real system would verify control of the invited email or phone using a time-limited code. No code was sent or checked.',
    consent: 'Learner consent / assent required',
    consentBody: 'The learner must be informed about exactly what will be shared. Consent rules depend on age, policy and applicable law.',
    review: 'Academy review required',
    reviewBody: 'Authorised staff review the relationship evidence and scope. This prototype cannot approve a guardian relationship.',
    active: 'Scoped access preview',
    activeBody: 'This is a demonstration of the narrow information boundary after approval. No real learner data is available here.',
    revoked: 'Relationship access preview revoked',
    revokedBody: 'A real revocation would immediately invalidate active sessions and future access, with an auditable reason and timestamp.',
    advance: 'Preview next stage',
    back: 'Previous stage',
    reset: 'Reset preview',
    revoke: 'Preview revocation',
    state: 'Demonstration state',
    permitted: 'Potentially shareable after approval',
    private: 'Always private unless a separate lawful permission exists',
    categories: ['Attendance summaries', 'Learning progress summaries', 'Academic calendar', 'Fee status and receipts', 'Academy notices'],
    privateItems: ['Private learner messages', 'Personal notes and drafts', 'Other students’ records', 'Authentication credentials', 'Unreleased grades and internal staff notes'],
    boundaryTitle: 'The learner is not impersonated',
    boundaryBody: 'Guardians receive their own identity and permissions. They never sign in as the learner or inherit the learner’s role.',
    auditTitle: 'Every access decision is accountable',
    auditBody: 'Invitation, verification, consent, approval, viewing, dispute and revocation events need an immutable audit trail.',
    footer: 'Prototype only. Relationship verification, consent capture, academy approval, notifications and access enforcement are not connected.',
    submitted: 'Request preview created locally. Nothing was sent or saved.',
    labels: { draft: 'Draft', invitation: 'Invitation prepared', channel: 'Verification pending', consent: 'Consent pending', review: 'Academy review', active: 'Scoped access preview', revoked: 'Revoked preview' },
    status: 'Not connected',
  },
  bn: {
    eyebrow: 'জেএমটি লার্নিং ইকোসিস্টেম / অভিভাবক কর্মক্ষেত্র',
    title: 'শেখার অগ্রগতি জানুন। শিক্ষার্থীর নিয়ন্ত্রণ অক্ষুণ্ণ রেখে।',
    intro: 'পরিচয় যাচাই, প্রয়োজনীয় ক্ষেত্রে শিক্ষার্থীর সম্মতি এবং একাডেমির অনুমোদনের পরেই অভিভাবক-সম্পর্ক তৈরি হবে। এই পৃষ্ঠাটি প্রস্তাবিত প্রক্রিয়ার প্রদর্শনী; বাস্তব অ্যাকাউন্ট বা শিক্ষার্থীর তথ্যের সঙ্গে সংযুক্ত নয়।',
    prototype: 'প্রোটোটাইপ / প্রদর্শনী',
    warning: 'বাস্তব ব্যক্তিগত তথ্য দেবেন না। এই প্রিভিউ কিছু সংরক্ষণ করে না এবং কোনো আমন্ত্রণ পাঠায় না।',
    journey: 'সম্পর্ক অনুমোদনের ধাপ',
    steps: ['অনুরোধ প্রস্তুত', 'আমন্ত্রণ', 'যোগাযোগ যাচাই', 'শিক্ষার্থীর সম্মতি', 'একাডেমি পর্যালোচনা', 'সীমিত প্রবেশাধিকার'],
    draft: 'সম্পর্কের অনুরোধ প্রস্তুত করুন',
    draftBody: 'অভিভাবক ও শিক্ষার্থীর পরিচয় আলাদাভাবে যাচাই করতে হবে। শুধু যোগাযোগের তথ্য সম্পর্কের প্রমাণ নয়।',
    guardian: 'অভিভাবকের প্রদর্শিত নাম',
    email: 'অভিভাবকের ইমেইল (শুধু উদাহরণ)',
    learner: 'শিক্ষার্থীর রেফারেন্স (শুধু উদাহরণ)',
    relation: 'সম্পর্ক',
    relationOptions: ['মা-বাবা', 'আইনগত অভিভাবক', 'অনুমোদিত পরিচর্যাকারী'],
    prepare: 'অনুরোধের প্রিভিউ',
    localOnly: 'শুধু স্থানীয় প্রিভিউ — কোনো বার্তা পাঠানো বা পরিচয় যাচাই হয় না।',
    invitation: 'আমন্ত্রণ প্রস্তুত — পাঠানো হয়নি',
    invitationBody: 'বাস্তব ব্যবস্থায় যাচাইকৃত মাধ্যমে একবার ব্যবহারযোগ্য, মেয়াদযুক্ত আমন্ত্রণ পাঠানো হতো। এই প্রিভিউতে কিছু পাঠানো হয়নি।',
    channel: 'যোগাযোগের মাধ্যম যাচাই প্রয়োজন',
    channelBody: 'বাস্তব ব্যবস্থায় সময়সীমাবদ্ধ কোড দিয়ে ইমেইল বা ফোনের নিয়ন্ত্রণ যাচাই করা হতো। কোনো কোড পাঠানো বা যাচাই করা হয়নি।',
    consent: 'শিক্ষার্থীর সম্মতি / স্বীকৃতি প্রয়োজন',
    consentBody: 'ঠিক কোন তথ্য শেয়ার হবে তা শিক্ষার্থীকে জানাতে হবে। বয়স, নীতি ও প্রযোজ্য আইন অনুযায়ী সম্মতির নিয়ম নির্ধারিত হবে।',
    review: 'একাডেমির পর্যালোচনা প্রয়োজন',
    reviewBody: 'অনুমোদিত কর্মীরা সম্পর্কের প্রমাণ ও তথ্যের সীমা যাচাই করবেন। এই প্রোটোটাইপ অভিভাবক-সম্পর্ক অনুমোদন করতে পারে না।',
    active: 'সীমিত প্রবেশাধিকারের প্রিভিউ',
    activeBody: 'অনুমোদনের পর তথ্যের সীমা কেমন হবে তার প্রদর্শনী। এখানে কোনো বাস্তব শিক্ষার্থীর তথ্য নেই।',
    revoked: 'সম্পর্কের প্রবেশাধিকার প্রত্যাহারের প্রিভিউ',
    revokedBody: 'বাস্তব প্রত্যাহারে সক্রিয় সেশন ও ভবিষ্যৎ প্রবেশাধিকার বাতিল হবে; কারণ ও সময় অডিটে থাকবে।',
    advance: 'পরবর্তী ধাপের প্রিভিউ',
    back: 'আগের ধাপ',
    reset: 'প্রিভিউ রিসেট',
    revoke: 'প্রত্যাহারের প্রিভিউ',
    state: 'প্রদর্শনী অবস্থা',
    permitted: 'অনুমোদনের পর সম্ভাব্য শেয়ারযোগ্য',
    private: 'আলাদা আইনসম্মত অনুমতি না থাকলে ব্যক্তিগত',
    categories: ['উপস্থিতির সারাংশ', 'শেখার অগ্রগতির সারাংশ', 'শিক্ষাপঞ্জি', 'ফি-র অবস্থা ও রসিদ', 'একাডেমির নোটিশ'],
    privateItems: ['শিক্ষার্থীর ব্যক্তিগত বার্তা', 'ব্যক্তিগত নোট ও খসড়া', 'অন্য শিক্ষার্থীর তথ্য', 'লগইন পরিচয়পত্র', 'প্রকাশ না করা ফল ও কর্মীদের অভ্যন্তরীণ নোট'],
    boundaryTitle: 'শিক্ষার্থীর পরিচয়ে প্রবেশ নয়',
    boundaryBody: 'অভিভাবকের নিজস্ব পরিচয় ও অনুমতি থাকবে। শিক্ষার্থীর হয়ে লগইন বা তার ভূমিকা গ্রহণ করা যাবে না।',
    auditTitle: 'প্রতিটি প্রবেশাধিকার সিদ্ধান্তের জবাবদিহি',
    auditBody: 'আমন্ত্রণ, যাচাই, সম্মতি, অনুমোদন, তথ্য দেখা, আপত্তি ও প্রত্যাহারের ঘটনা অপরিবর্তনীয় অডিটে রাখতে হবে।',
    footer: 'শুধু প্রোটোটাইপ। সম্পর্ক যাচাই, সম্মতি, একাডেমির অনুমোদন, নোটিফিকেশন ও প্রবেশাধিকার নিয়ন্ত্রণ সংযুক্ত নয়।',
    submitted: 'অনুরোধের প্রিভিউ স্থানীয়ভাবে তৈরি হয়েছে। কিছু পাঠানো বা সংরক্ষণ করা হয়নি।',
    labels: { draft: 'খসড়া', invitation: 'আমন্ত্রণ প্রস্তুত', channel: 'যাচাই অপেক্ষমাণ', consent: 'সম্মতি অপেক্ষমাণ', review: 'একাডেমি পর্যালোচনা', active: 'সীমিত প্রবেশাধিকার প্রিভিউ', revoked: 'প্রত্যাহার প্রিভিউ' },
    status: 'সংযুক্ত নয়',
  },
} as const;

export function GuardianWorkspacePrototype({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [stage, setStage] = useState<Stage>('draft');
  const [guardian, setGuardian] = useState('');
  const [email, setEmail] = useState('guardian@example.test');
  const [learner, setLearner] = useState('DEMO-LEARNER-001');
  const [relation, setRelation] = useState(0);
  const [message, setMessage] = useState('');
  const index = useMemo(() => stages.indexOf(stage), [stage]);
  const title = stage === 'draft' ? t.draft : stage === 'invitation' ? t.invitation : stage === 'channel' ? t.channel : stage === 'consent' ? t.consent : stage === 'review' ? t.review : stage === 'active' ? t.active : t.revoked;
  const body = stage === 'draft' ? t.draftBody : stage === 'invitation' ? t.invitationBody : stage === 'channel' ? t.channelBody : stage === 'consent' ? t.consentBody : stage === 'review' ? t.reviewBody : stage === 'active' ? t.activeBody : t.revokedBody;

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStage('invitation');
    setMessage(t.submitted);
  }
  function next() {
    setMessage('');
    setStage(stages[Math.min(index + 1, stages.length - 1)]);
  }
  function previous() {
    setMessage('');
    setStage(stages[Math.max(index - 1, 0)]);
  }
  function revoke() {
    setStage('revoked');
    setMessage('');
  }
  function reset() {
    setStage('draft');
    setGuardian('');
    setEmail('guardian@example.test');
    setLearner('DEMO-LEARNER-001');
    setRelation(0);
    setMessage('');
  }

  return (
    <main className="guardian-prototype" lang={locale}>
      <header className="guardian-heading">
        <div>
          <span className="guardian-eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
        <aside className="guardian-truth" role="note">
          <strong>{t.prototype}</strong>
          <span>{t.warning}</span>
        </aside>
      </header>

      <section className="guardian-journey" aria-labelledby="guardian-journey-title">
        <div className="guardian-section-heading"><h2 id="guardian-journey-title">{t.journey}</h2><span>{t.state}: {t.labels[stage]}</span></div>
        <ol className="guardian-steps">
          {stages.map((item, i) => <li key={item} className={i === index ? 'current' : i < index ? 'complete' : ''} aria-current={i === index ? 'step' : undefined}><span>{String(i + 1).padStart(2, '0')}</span><b>{t.steps[i]}</b></li>)}
        </ol>
      </section>

      <div className="guardian-columns">
        <section className="guardian-panel" aria-live="polite">
          <div className="guardian-section-heading"><h2>{title}</h2><span>{t.status}</span></div>
          <p className="guardian-description">{body}</p>
          {stage === 'draft' ? (
            <form className="guardian-form" onSubmit={prepare}>
              <label>{t.guardian}<input value={guardian} onChange={e => setGuardian(e.target.value)} maxLength={80} placeholder={locale === 'bn' ? 'উদাহরণ: অভিভাবক' : 'Example: Guardian'} /></label>
              <label>{t.email}<input type="email" value={email} onChange={e => setEmail(e.target.value)} required maxLength={120} /></label>
              <label>{t.learner}<input value={learner} onChange={e => setLearner(e.target.value)} required maxLength={40} /></label>
              <label>{t.relation}<select value={relation} onChange={e => setRelation(Number(e.target.value))}>{t.relationOptions.map((option, i) => <option value={i} key={option}>{option}</option>)}</select></label>
              <p className="guardian-local-note">{t.localOnly}</p>
              <button className="guardian-primary" type="submit">{t.prepare}</button>
            </form>
          ) : (
            <div className="guardian-state-card">
              <div className="guardian-state-mark" aria-hidden="true">{stage === 'revoked' ? '×' : '✓'}</div>
              <p>{title}</p>
              <small>{t.localOnly}</small>
              <div className="guardian-actions">
                {index > 0 && stage !== 'revoked' && <button type="button" className="guardian-secondary" onClick={previous}>{t.back}</button>}
                {stage !== 'active' && stage !== 'revoked' && <button type="button" className="guardian-primary" onClick={next}>{t.advance}</button>}
                {stage === 'active' && <button type="button" className="guardian-danger" onClick={revoke}>{t.revoke}</button>}
                <button type="button" className="guardian-secondary" onClick={reset}>{t.reset}</button>
              </div>
            </div>
          )}
          {message && <p className="guardian-status" role="status">{message}</p>}
        </section>

        <aside className="guardian-panel guardian-boundaries">
          <div className="guardian-section-heading"><h2>{t.active}</h2><span>{t.prototype}</span></div>
          <h3>{t.permitted}</h3>
          <ul>{t.categories.map(item => <li key={item}>{item}</li>)}</ul>
          <h3>{t.private}</h3>
          <ul className="guardian-private">{t.privateItems.map(item => <li key={item}>{item}</li>)}</ul>
        </aside>
      </div>

      <section className="guardian-principles">
        <article><span>01</span><h2>{t.boundaryTitle}</h2><p>{t.boundaryBody}</p></article>
        <article><span>02</span><h2>{t.auditTitle}</h2><p>{t.auditBody}</p></article>
      </section>
      <footer className="guardian-footer"><p>{t.footer}</p><button type="button" className="guardian-secondary" onClick={reset}>{t.reset}</button></footer>
    </main>
  );
}
