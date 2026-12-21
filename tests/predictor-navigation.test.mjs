import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const portal = await readFile(new URL('../components/portal-layout.tsx', import.meta.url), 'utf8');

test('student navigation exposes a distinct Exam Question Predictor workflow in both locales', () => {
  assert.match(portal, /href:\s*'\/intelligence\/predictor'/);
  assert.match(portal, /label:\s*'Exam Question Predictor'/);
  assert.match(portal, /'exam-predictor':\s*'Exam Question Predictor'/);
  assert.match(portal, /'exam-predictor':\s*'পরীক্ষার প্রশ্ন পূর্বাভাস'/);
});
