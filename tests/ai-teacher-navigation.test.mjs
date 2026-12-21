import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const portal = await readFile(new URL('../components/portal-layout.tsx', import.meta.url), 'utf8');
const page = await readFile(new URL('../app/intelligence/teacher/page.tsx', import.meta.url), 'utf8');
const component = await readFile(new URL('../components/ai-teacher-workflow.tsx', import.meta.url), 'utf8');
const styles = await readFile(new URL('../app/intelligence/teacher/ai-teacher.css', import.meta.url), 'utf8');

test('student navigation exposes a distinct JMT AI Teacher workflow in both locales', () => {
  assert.match(portal, /href:\s*'\/intelligence\/teacher'/);
  assert.match(portal, /label:\s*'JMT AI Teacher'/);
  assert.match(portal, /'ai-teacher':\s*'JMT AI Teacher'/);
  assert.match(portal, /'ai-teacher':\s*'জেএমটি এআই শিক্ষক'/);
});

test('AI Teacher route preserves student authorization and stays out of public indexing', () => {
  assert.match(page, /auth\.getUser\(\)/);
  assert.match(page, /profile\?\.role !== 'student'/);
  assert.match(page, /active="ai-teacher"/);
  assert.match(page, /index: false, follow: false/);
});

test('AI Teacher request is distinct from a generic chat and never fabricates a tutor answer', () => {
  for (const field of ['subject', 'course', 'lesson', 'topic', 'language', 'mode', 'level', 'question']) {
    assert.ok(component.includes(`name="${field}"`), `missing tutoring context: ${field}`);
  }
  assert.match(component, /No AI response generated/);
  assert.match(component, /No answer, hint, explanation or quiz has been generated/);
  assert.match(component, /Approved JMT source library/);
  assert.match(component, /Prepare teacher escalation/);
  assert.match(component, /This draft is not sent/);
  assert.match(component, /জেএমটি এআই শিক্ষক/);
  assert.match(styles, /@media\(max-width:520px\)/);
  assert.match(styles, /prefers-reduced-motion:reduce/);
});
