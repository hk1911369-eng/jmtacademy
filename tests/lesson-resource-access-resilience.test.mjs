import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('lesson resource preview recovers from rejected requests and always clears busy state', async () => {
  const component = await readFile(new URL('../components/lesson-resource-access.tsx', import.meta.url), 'utf8');

  assert.match(component, /try\s*\{\s*const result = await getLessonResourceUrl/);
  assert.match(component, /catch\s*\{\s*setError\('This file could not be opened right now\. Check your connection and try again\.'\);\s*\}/);
  assert.match(component, /finally\s*\{\s*setBusy\(false\);\s*\}/);
  assert.match(component, /This file is not available to your account/);
  assert.match(component, /disabled=\{busy\}/);
  assert.match(component, /role="status"/);
  assert.match(component, /className="resource-access" aria-busy=\{busy\}/);
});
