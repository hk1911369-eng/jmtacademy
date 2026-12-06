import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('public offline course copy does not promise recordings to every offline enrollee', async () => {
  const page = await readFile(new URL('../app/courses/[slug]/page.tsx', import.meta.url), 'utf8');

  assert.match(page, /Eligible physical offline students with an academy-approved roll number may access missed-class recordings free of charge/);
  assert.match(page, /subject to batch, class and entitlement checks/);
  assert.doesNotMatch(page, /Active offline students also receive recorded lessons free as make-up support/);
});
