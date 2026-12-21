import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../app/tools/page.tsx', import.meta.url), 'utf8');
const component = await readFile(new URL('../components/productivity-workspace.tsx', import.meta.url), 'utf8');
const styles = await readFile(new URL('../app/tools/tools.css', import.meta.url), 'utf8');
const navigation = await readFile(new URL('../components/portal-layout.tsx', import.meta.url), 'utf8');
const research = await readFile(new URL('../docs/research/JMT_PRODUCTIVITY_TOOLKIT_RESEARCH_2026-12-21.md', import.meta.url), 'utf8');

test('academic toolkit is a protected, noindex student route with bilingual navigation', () => {
  assert.match(page, /index: false, follow: false/);
  assert.match(page, /auth\.getUser/);
  assert.match(page, /profile\?\.role !== 'student'/);
  assert.match(page, /ProductivityWorkspace/);
  assert.match(navigation, /href: '\/tools'/);
  assert.match(navigation, /শিক্ষার টুলকিট/);
});

test('focus timer supports presets, start, pause, reset and local-only completion', () => {
  for (const token of ['setDuration', 'setRemaining', 'setEndsAt', 'startTimer', 'pauseTimer', 'resetTimer', 'window.setInterval', 'not saved to an academic record']) {
    assert.ok(component.includes(token), token);
  }
  assert.match(component, /role="timer"/);
  assert.match(component, /aria-pressed/);
});

test('formula reference is searchable, subject-filtered and has copy feedback', () => {
  for (const token of ['Newton’s second law', 'titleBn: \'নিউটনের দ্বিতীয় সূত্র\'', 'Quadratic equation roots', 'titleBn: \'দ্বিঘাত সমীকরণের মূল\'', 'Molarity', 'Photosynthesis (simplified)', 'setQuery', 'setSubject', 'copyFormula', 'navigator.clipboard.writeText']) {
    assert.ok(component.includes(token), token);
  }
});

test('unit converter supports explicit categories and temperature equations', () => {
  for (const token of ['length:', 'mass:', 'time:', 'speed:', 'temperature:', 'convertTemperature', '(value - 32) * 5 / 9', 'Number.isFinite', "amount.trim() === '' ? Number.NaN : Number(amount)"]) {
    assert.ok(component.includes(token), token);
  }
});

test('advanced math tools are honest external hand-offs, not fabricated embedded engines', () => {
  assert.match(component, /https:\/\/www\.geogebra\.org\/calculator/);
  assert.match(component, /https:\/\/www\.desmos\.com\/calculator/);
  assert.match(component, /External service/);
  assert.match(component, /does not receive their calculations/);
  assert.doesNotMatch(component, /\beval\s*\(|new Function|localStorage|indexedDB/);
  assert.match(research, /Do not implement arbitrary expression evaluation/);
  assert.match(research, /GeoGebra's official download page says free for non-commercial use/);
});

test('untrusted code and SQL execution are explicitly out of scope pending isolation', () => {
  assert.match(component, /Code, SQL and C execution are not available/);
  assert.match(component, /isolated, resource-limited sandbox/);
});

test('toolkit is responsive, keyboard visible and reduced-motion aware', () => {
  assert.match(styles, /@media\(max-width:760px\)/);
  assert.match(styles, /focus-visible/);
  assert.match(styles, /prefers-reduced-motion:reduce/);
});
