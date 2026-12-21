import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../app/community/page.tsx', import.meta.url), 'utf8');
const component = await readFile(new URL('../components/community-workspace.tsx', import.meta.url), 'utf8');

test('community route is bilingual, discoverable and excluded from indexing', () => {
  assert.match(page, /CommunityWorkspace/);
  assert.match(page, /index: false, follow: false/);
  assert.match(page, /LocaleSwitcher/);
  assert.match(component, /শিক্ষার্থী কমিউনিটি/);
  assert.match(component, /LEARNING COMMUNITY/);
});

test('discussion and notes workflows have search, subject filters, local draft preview and save states', () => {
  for (const token of ['Discussions', 'Notes library', 'setQuery', 'setSubject', 'setPreview', 'saveDraft', 'Unpublished demonstration draft']) {
    assert.ok(component.includes(token), token);
  }
  assert.match(component, /No matching items/);
  assert.match(component, /Your draft preview is ready/);
});

test('moderation and privacy controls are explicitly demonstration-only', () => {
  assert.match(component, /Moderation is not connected/);
  assert.match(component, /reportOptions/);
  assert.match(component, /Do not post phone numbers/);
  assert.match(component, /Nothing is published/);
});

test('prototype has accessible dialog semantics, focus indicators and responsive layouts', () => {
  assert.match(component, /role="dialog"/);
  assert.match(component, /aria-modal="true"/);
  assert.match(component, /focus-visible/);
  assert.match(component, /max-width:760px/);
  assert.match(component, /prefers-reduced-motion:reduce/);
});
