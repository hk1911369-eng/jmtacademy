import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('public homepage presents the academy as multi-subject rather than fixed chemistry cohorts', async () => {
  const page = await readFile(new URL('../app/page.tsx', import.meta.url), 'utf8');
  const copy = await readFile(new URL('../components/public-copy.ts', import.meta.url), 'utf8');
  assert.ok(page.includes('copy.schoolStage'));
  assert.ok(page.includes('copy.higherStage'));
  assert.ok(page.includes('copy.nextStage'));
  assert.ok(copy.includes("schoolStage: 'School & secondary'"));
  assert.ok(copy.includes("schoolStage: 'স্কুল ও মাধ্যমিক'"));
  assert.ok(copy.includes("higherStage: 'Higher secondary'"));
  assert.ok(copy.includes("nextStage: 'Admission, university & skills'"));
  assert.equal(/HSC 2027|HSC 2028|Admission Batch/.test(page), false);
  assert.ok(page.includes('(c.subjects??[]).join'));
});
