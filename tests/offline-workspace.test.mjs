import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../app/offline/page.tsx', import.meta.url), 'utf8');
const component = await readFile(new URL('../components/offline-workspace.tsx', import.meta.url), 'utf8');
const styles = await readFile(new URL('../app/offline/offline.css', import.meta.url), 'utf8');
const navigation = await readFile(new URL('../components/portal-layout.tsx', import.meta.url), 'utf8');

test('offline workspace is a protected, noindex student prototype', () => {
  assert.match(page, /index: false, follow: false/);
  assert.match(page, /auth\.getUser/);
  assert.match(page, /profile\?\.role !== 'student'/);
  assert.match(page, /OfflineWorkspace/);
  assert.match(navigation, /href: '\/offline'/);
  assert.match(navigation, /অফলাইন শেখা/);
});

test('offline library supports search, selection and an honest local queue preview', () => {
  for (const token of ['useMemo', 'setQuery', 'setSelected', 'prepareQueue', 'queuePrepared', 'Queued (preview only)', 'কিউ প্রস্তুত করুন']) {
    assert.ok(component.includes(token), token);
  }
  assert.match(component, /No file has been downloaded/);
  assert.match(component, /কোনো ফাইল ডাউনলোড হয়নি/);
});

test('offline and sync claims are explicitly bounded; no local persistence or false confirmation', () => {
  assert.match(component, /does not download files/);
  assert.match(component, /does not.*sync with JMT servers/);
  assert.match(component, /Sync service is not connected/);
  assert.match(component, /server-authoritative/);
  assert.doesNotMatch(component, /localStorage|indexedDB|navigator\.serviceWorker/);
  assert.doesNotMatch(component, /Payment confirmed|Attendance submitted|Grade saved/);
});

test('production requirements include encryption, integrity, revocation and conflict-safe sync', () => {
  for (const token of ['encrypted storage', 'file integrity', 'expiry and revocation', 'idempotency keys', 'conflict review', 'Server-confirmed status']) {
    assert.ok(component.includes(token), token);
  }
});

test('offline workspace is responsive and keyboard visible', () => {
  assert.match(styles, /@media\(max-width:760px\)/);
  assert.match(styles, /focus-visible/);
  assert.match(styles, /grid-template-columns:1fr/);
});
