'use client';

import { useMemo, useState } from 'react';

type Locale = 'en' | 'bn';
type Resource = { id: string; title: string; course: string; size: string; duration: string; type: string; status: 'available' | 'queued' | 'saved' | 'expired'; };
const initialResources: Resource[] = [
  { id: 'physics-01', title: 'Vectors and components', course: 'Physics · Mechanics', size: '18 MB', duration: '24 min', type: 'Lesson', status: 'available' },
  { id: 'chemistry-02', title: 'Chemical equilibrium', course: 'Chemistry · Physical chemistry', size: '26 MB', duration: '31 min', type: 'Lesson', status: 'available' },
  { id: 'math-03', title: 'Matrix operations — revision sheet', course: 'Higher Mathematics · Matrices', size: '2 MB', duration: '8 min', type: 'Study note', status: 'saved' },
  { id: 'biology-04', title: 'Cell division — class recording', course: 'Biology · Cell biology', size: '142 MB', duration: '52 min', type: 'Recording', status: 'available' },
];
const copy = {
  en: {
    eyebrow: 'LEARNING CONTINUITY', title: 'Keep learning when the network does not.', intro: 'A clear offline library for eligible lessons, notes and recordings—with honest download and sync states.',
    marker: 'FRONTEND PROTOTYPE · DEMONSTRATION FIXTURES', warning: 'This preview does not download files, encrypt local data, grant offline entitlements or sync with JMT servers.',
    available: 'Library', savedState: 'Saved fixture', queuedState: 'Queued (preview only)', expiredState: 'Expired fixture', availableState: 'Available to request',
    search: 'Search lessons, courses or resource types', download: 'Queue download preview', selected: 'selected', selectedLabel: 'Select for queue', empty: 'No resources match this search.',
    size: 'File size', downloadTitle: 'Download queue', queueIntro: 'Choose what should be available during a network interruption.', queueEmpty: 'Nothing is queued. Select a resource to prepare a download request preview.',
    queueButton: 'Prepare queue', queuePrepared: 'Queue prepared locally for review. No file has been downloaded.',
    syncTitle: 'Sync and recovery', syncBody: 'Real sync must be server-authoritative, idempotent and conflict-aware. A queued action is never proof that attendance, grades, payments or submissions were accepted.',
    sync: 'Check sync readiness', syncUnavailable: 'Sync service is not connected. Nothing was uploaded or confirmed.',
    safeguards: 'What production offline needs', safeguardsList: ['Account-scoped encrypted storage and device binding', 'Verified file integrity, version, expiry and revocation', 'Durable outbox with idempotency keys and conflict review', 'Server-confirmed status for grades, attendance, fees and exams', 'Authorised offline-batch entitlement; learners cannot self-grant it'],
    states: 'Continuity states', stateList: ['Downloaded · available offline', 'Queued · waiting for network', 'Syncing · request in progress', 'Conflict · needs learner review', 'Expired or revoked · access removed', 'Error · retry safely'],
    privacy: 'Device and privacy', privacyBody: 'Do not use a shared device for private learning material. Sign out and clear authorised downloads when a device is lost or shared. This prototype stores no files or personal data.',
    back: 'Back to learning', selectedCount: 'selected', notReal: 'No real files or records are present.', note: 'FRONTEND PROTOTYPE · DEMONSTRATION FIXTURES'
  },
  bn: {
    eyebrow: 'শেখার ধারাবাহিকতা', title: 'নেটওয়ার্ক না থাকলেও শেখা চালিয়ে যান।', intro: 'অনুমোদিত পাঠ, নোট ও রেকর্ডিংয়ের জন্য পরিষ্কার অফলাইন লাইব্রেরি—ডাউনলোড ও সিঙ্কের অবস্থা স্পষ্টভাবে দেখায়।',
    marker: 'ফ্রন্টএন্ড প্রোটোটাইপ · প্রদর্শনী তথ্য', warning: 'এই প্রিভিউ ফাইল ডাউনলোড, স্থানীয় তথ্য এনক্রিপ্ট, অফলাইন অনুমতি প্রদান বা জেএমটি সার্ভারে সিঙ্ক করে না।',
    available: 'লাইব্রেরি', savedState: 'সংরক্ষিত নমুনা', queuedState: 'কিউতে আছে (শুধু প্রিভিউ)', expiredState: 'মেয়াদোত্তীর্ণ নমুনা', availableState: 'অনুরোধের জন্য উপলভ্য',
    search: 'পাঠ, কোর্স বা রিসোর্স খুঁজুন', download: 'ডাউনলোড অনুরোধের প্রিভিউ', selected: 'নির্বাচিত', selectedLabel: 'কিউয়ের জন্য নির্বাচন', empty: 'এই অনুসন্ধানে কোনো রিসোর্স নেই।',
    size: 'ফাইলের আকার', downloadTitle: 'ডাউনলোড কিউ', queueIntro: 'নেটওয়ার্ক বিচ্ছিন্ন হলে কোন উপকরণ পাওয়া উচিত তা বেছে নিন।', queueEmpty: 'কিছু কিউতে নেই। ডাউনলোড অনুরোধের প্রিভিউ তৈরি করতে একটি রিসোর্স নির্বাচন করুন।',
    queueButton: 'কিউ প্রস্তুত করুন', queuePrepared: 'কিউ স্থানীয়ভাবে পর্যালোচনার জন্য প্রস্তুত। কোনো ফাইল ডাউনলোড হয়নি।',
    syncTitle: 'সিঙ্ক ও পুনরুদ্ধার', syncBody: 'বাস্তব সিঙ্ক সার্ভার-নিয়ন্ত্রিত, পুনরাবৃত্তি-নিরাপদ এবং দ্বন্দ্ব শনাক্ত করতে সক্ষম হতে হবে। কিউতে থাকা মানেই উপস্থিতি, ফলাফল, পেমেন্ট বা জমা গ্রহণ করা হয়েছে—এমন নয়।',
    sync: 'সিঙ্ক প্রস্তুতি যাচাই', syncUnavailable: 'সিঙ্ক সার্ভিস যুক্ত নয়। কিছু আপলোড বা নিশ্চিত করা হয়নি।',
    safeguards: 'বাস্তব অফলাইন ব্যবস্থায় যা লাগবে', safeguardsList: ['অ্যাকাউন্ট-নির্দিষ্ট এনক্রিপ্টেড স্টোরেজ ও ডিভাইস সংযোগ', 'যাচাইকৃত ফাইল অখণ্ডতা, সংস্করণ, মেয়াদ ও প্রত্যাহার', 'পুনরাবৃত্তি-নিরাপদ কিউ এবং দ্বন্দ্ব পর্যালোচনা', 'ফলাফল, উপস্থিতি, ফি ও পরীক্ষার সার্ভার-নিশ্চিত অবস্থা', 'অনুমোদিত অফলাইন ব্যাচের অধিকার; শিক্ষার্থী নিজে অনুমতি দিতে পারবে না'],
    states: 'ধারাবাহিকতার অবস্থা', stateList: ['ডাউনলোড হয়েছে · অফলাইনে ব্যবহারযোগ্য', 'কিউতে · নেটওয়ার্কের অপেক্ষায়', 'সিঙ্ক হচ্ছে · অনুরোধ চলছে', 'দ্বন্দ্ব · শিক্ষার্থীর পর্যালোচনা দরকার', 'মেয়াদ শেষ বা প্রত্যাহৃত · প্রবেশ বন্ধ', 'ত্রুটি · নিরাপদে আবার চেষ্টা করুন'],
    privacy: 'ডিভাইস ও গোপনীয়তা', privacyBody: 'ব্যক্তিগত শেখার উপকরণ শেয়ার করা ডিভাইসে ব্যবহার করবেন না। ডিভাইস হারালে বা শেয়ার করলে সাইন আউট করুন এবং অনুমোদিত ডাউনলোড মুছে ফেলুন। এই প্রোটোটাইপ কোনো ফাইল বা ব্যক্তিগত তথ্য সংরক্ষণ করে না।',
    back: 'শেখায় ফিরে যান', selectedCount: 'নির্বাচিত', notReal: 'কোনো বাস্তব ফাইল বা রেকর্ড নেই।', note: 'ফ্রন্টএন্ড প্রোটোটাইপ · প্রদর্শনী তথ্য'
  }
};

export function OfflineWorkspace({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [resources, setResources] = useState(initialResources);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [prepared, setPrepared] = useState(false);
  const [syncMessage, setSyncMessage] = useState('');
  const filtered = useMemo(() => resources.filter(item => (item.title + item.course + item.type).toLowerCase().includes(query.toLowerCase())), [resources, query]);
  const queued = resources.filter(item => item.status === 'queued');
  function toggle(id: string) {
    setSelected(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]);
    setPrepared(false);
  }
  function prepareQueue() {
    setResources(current => current.map(item => selected.includes(item.id) && item.status !== 'saved' ? { ...item, status: 'queued' } : item));
    setPrepared(true);
  }
  return <main className="offline-workspace" lang={locale}>
    <header className="offline-hero">
      <div><span className="offline-eyebrow">{t.eyebrow}</span><h1>{t.title}</h1><p>{t.intro}</p></div>
      <aside className="offline-truth"><b>{t.marker}</b>{t.warning}</aside>
    </header>
    <div className="offline-alert" role="note"><strong>{t.notReal}</strong> {t.warning}</div>
    <section className="offline-library">
      <div className="offline-section-heading"><div><span className="offline-eyebrow">{t.available}</span><h2>{t.available}</h2></div><span className="offline-count">{filtered.length} / {resources.length}</span></div>
      <label className="offline-search"><span className="sr-only">{t.search}</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder={t.search}/></label>
      <div className="offline-resource-list">
        {filtered.map(item => <article className="offline-resource" key={item.id}>
          <div className="offline-resource-icon" aria-hidden="true">{item.type === 'Recording' ? '▶' : item.type === 'Study note' ? '▤' : '◫'}</div>
          <div className="offline-resource-copy"><div className="offline-resource-meta">{item.course} · {item.type}</div><h3>{item.title}</h3><p>{t.size}: {item.size} · {item.duration}</p><span className={'offline-status offline-status-' + item.status}>{item.status === 'saved' ? t.savedState : item.status === 'queued' ? t.queuedState : item.status === 'expired' ? t.expiredState : t.availableState}</span></div>
          <label className="offline-select"><input type="checkbox" checked={selected.includes(item.id)} disabled={item.status === 'saved' || item.status === 'expired'} onChange={() => toggle(item.id)}/><span>{t.selectedLabel}</span></label>
        </article>)}
        {!filtered.length && <p className="offline-empty">{t.empty}</p>}
      </div>
      <div className="offline-queue-action"><span>{selected.length} {t.selected}</span><button type="button" onClick={prepareQueue} disabled={!selected.length}>{t.queueButton}</button></div>
      {prepared && <p className="offline-feedback" role="status">{t.queuePrepared}</p>}
    </section>
    <div className="offline-columns">
      <section className="offline-panel"><span className="offline-eyebrow">{t.downloadTitle}</span><h2>{t.downloadTitle}</h2><p>{t.queueIntro}</p>{queued.length ? <ul className="offline-queue-list">{queued.map(item => <li key={item.id}><span>{item.title}</span><small>{t.queuedState}</small></li>)}</ul> : <p className="offline-empty">{t.queueEmpty}</p>}</section>
      <section className="offline-panel"><span className="offline-eyebrow">{t.syncTitle}</span><h2>{t.syncTitle}</h2><p>{t.syncBody}</p><button type="button" className="offline-secondary" onClick={() => setSyncMessage(t.syncUnavailable)}>{t.sync}</button>{syncMessage && <p role="status" className="offline-feedback">{syncMessage}</p>}</section>
    </div>
    <div className="offline-columns">
      <section className="offline-panel"><h2>{t.safeguards}</h2><ul>{t.safeguardsList.map(item => <li key={item}>{item}</li>)}</ul></section>
      <section className="offline-panel"><h2>{t.states}</h2><ul>{t.stateList.map(item => <li key={item}>{item}</li>)}</ul></section>
    </div>
    <section className="offline-privacy"><h2>{t.privacy}</h2><p>{t.privacyBody}</p></section>
  </main>;
}
