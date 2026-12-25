import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const portal = await readFile(new URL('../components/portal-layout.tsx', import.meta.url), 'utf8');
const page = await readFile(new URL('../app/intelligence/predictor/page.tsx', import.meta.url), 'utf8');
const component = await readFile(new URL('../components/predictor-workflow.tsx', import.meta.url), 'utf8');
const styles = await readFile(new URL('../app/intelligence/predictor/predictor.css', import.meta.url), 'utf8');

test('student navigation exposes a distinct Exam Question Predictor workflow in both locales', () => {
  assert.match(portal, /href:\s*'\/intelligence\/predictor'/);
  assert.match(portal, /label:\s*'Exam Question Predictor'/);
  assert.match(portal, /'exam-predictor':\s*'Exam Question Predictor'/);
  assert.match(portal, /'exam-predictor':\s*'পরীক্ষার প্রশ্ন পূর্বাভাস'/);
});

test('predictor route preserves student authorization and stays out of public indexing', () => {
  assert.match(page, /auth\.getUser\(\)/);
  assert.match(page, /profile\?\.role !== 'student'/);
  assert.match(page, /active="exam-predictor"/);
  assert.match(page, /index: false, follow: false/);
});

test('predictor form exposes every required exam dimension as a named control', () => {
  for (const field of ['exam', 'board', 'year', 'subject', 'paper', 'chapter', 'topic', 'questionType', 'marks']) {
    assert.ok(component.includes(`name="${field}"`), `missing named control: ${field}`);
  }
});

test('predictor refuses to fabricate predictions without corpus and calibration evidence', () => {
  assert.match(component, /No prediction has been generated/);
  assert.match(component, /No prediction, probability, topic ranking or exam outcome has been calculated/);
  assert.match(component, /Chronological sample size/);
  assert.match(component, /Back-test calibration/);
  assert.match(component, /পরীক্ষার প্রশ্ন পূর্বাভাস/);
  assert.match(styles, /@media\(max-width:520px\)/);
  assert.match(styles, /prefers-reduced-motion:reduce/);
});
