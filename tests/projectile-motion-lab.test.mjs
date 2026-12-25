import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('projectile lab exposes bilingual controls, units, model assumptions and an accessible trajectory', async () => {
  const source = await readFile(new URL('../components/projectile-motion-lab.tsx', import.meta.url), 'utf8');
  for (const token of ['locale', 'onInteraction', 'speedMps', 'angleDegrees', 'gravity', 'dragCoefficient',
    'm/s', 'm/s²', 'aria-labelledby', 'role="img"', 'viewBox', 'reduced motion',
    'বেগ', 'নিক্ষেপের কোণ', 'মহাকর্ষজ ত্বরণ', 'বায়ু প্রতিরোধ']) {
    assert.ok(source.toLowerCase().includes(token.toLowerCase()), `missing projectile lab contract: ${token}`);
  }
  assert.ok(source.includes('simulateProjectileMotion'));
  assert.ok(source.includes('onInteraction?.()'));
  assert.ok(!/dangerouslySetInnerHTML|\beval\s*\(|new Function/.test(source));
});

test('Physics workspace keeps Ohm law and adds projectile motion without changing the subject completion contract', async () => {
  const source = await readFile(new URL('../components/virtual-lab-studio.tsx', import.meta.url), 'utf8');
  const action = await readFile(new URL('../app/actions/virtual-labs.ts', import.meta.url), 'utf8');
  assert.ok(source.includes('ProjectileMotionLab'));
  assert.ok(source.includes('physicsExperiment'));
  assert.ok(source.includes('Ohm'));
  assert.ok(source.includes('Projectile'));
  assert.ok(source.includes('lab_id'));
  assert.ok(source.includes('selected.id'));
  assert.ok(source.includes('onInteraction'));
  assert.ok(action.includes("['physics','chemistry','biology','maths','ict'].includes(labId)"));
  assert.ok(action.includes("rpc('record_simulation_completion'"));
});
