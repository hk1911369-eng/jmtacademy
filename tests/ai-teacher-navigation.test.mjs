import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const portal = await readFile(new URL('../components/portal-layout.tsx', import.meta.url), 'utf8');

test('student navigation exposes a distinct JMT AI Teacher workflow in both locales', () => {
  assert.match(portal, /href:\s*'\/intelligence\/teacher'/);
  assert.match(portal, /label:\s*'JMT AI Teacher'/);
  assert.match(portal, /'ai-teacher':\s*'JMT AI Teacher'/);
  assert.match(portal, /'ai-teacher':\s*'জেএমটি এআই শিক্ষক'/);
});
