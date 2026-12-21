import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../app/guardian/page.tsx', import.meta.url), 'utf8');
const component = await readFile(new URL('../components/guardian-workspace-prototype.tsx', import.meta.url), 'utf8');
const styles = await readFile(new URL('../app/guardian/guardian.css', import.meta.url), 'utf8');

test('guardian prototype is discoverable, bilingual and excluded from public indexing', () => {
  assert.match(page, /GuardianWorkspacePrototype/);
  assert.match(page, /index: false, follow: false/);
  assert.match(component, /জেএমটি লার্নিং ইকোসিস্টেম/);
  assert.match(component, /JMT LEARNING ECOSYSTEM/);
  assert.match(page, /LocaleSwitcher/);
});

test('relationship journey includes independent identity, channel verification, learner consent and academy review', () => {
  for (const term of ['identity checks', 'verified channel', 'Learner consent', 'Academy review', 'revocation']) {
    assert.ok(component.toLowerCase().includes(term.toLowerCase()), term);
  }
  for (const stage of ['draft', 'invitation', 'channel', 'consent', 'review', 'active', 'revoked']) {
    assert.ok(component.includes("'" + stage + "'"), stage);
  }
});

test('prototype never claims to send an invitation or verify identity', () => {
  assert.match(component, /no message is sent/i);
  assert.match(component, /no identity is verified/i);
  assert.match(component, /No invitation was sent/);
  assert.match(component, /No code was sent or checked/);
  assert.match(component, /Nothing was sent or saved/);
});

test('guardian visibility is scoped and excludes private learner information', () => {
  assert.match(component, /Private learner messages/);
  assert.match(component, /Personal notes and drafts/);
  assert.match(component, /Other students’ records/);
  assert.match(component, /never sign in as the learner/);
  assert.match(component, /immutable audit trail/);
});

test('guardian workflow has keyboard focus, mobile layouts and reduced-motion support', () => {
  assert.match(styles, /:focus-visible/);
  assert.match(styles, /max-width:800px/);
  assert.match(styles, /max-width:520px/);
  assert.match(styles, /prefers-reduced-motion:reduce/);
});
