import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateProjectileMotion } from '../components/projectile-motion-model.mjs';

test('ideal same-height projectile matches independently derived kinematic values', () => {
  const result = simulateProjectileMotion({ speedMps: 20, angleDegrees: 45, gravity: 9.81 });
  assert.ok(Math.abs(result.rangeM - 40.7747) < 0.02, `range was ${result.rangeM} m`);
  assert.ok(Math.abs(result.peakHeightM - 10.1937) < 0.02, `height was ${result.peakHeightM} m`);
  assert.ok(Math.abs(result.flightTimeSeconds - 2.8832) < 0.01, `flight time was ${result.flightTimeSeconds} s`);
  assert.ok(Math.abs(result.apexTimeSeconds - result.flightTimeSeconds / 2) < 0.01);
  assert.match(result.model, /no air resistance/);
});

test('quadratic air drag reduces range for the same bounded launch conditions', () => {
  const ideal = simulateProjectileMotion({ speedMps: 20, angleDegrees: 45, gravity: 9.81 });
  const drag = simulateProjectileMotion({
    speedMps: 20, angleDegrees: 45, gravity: 9.81,
    massKg: 0.145, dragCoefficient: 0.47, areaM2: 0.0042, airDensity: 1.225,
  });
  assert.ok(drag.rangeM < ideal.rangeM);
  assert.match(drag.model, /quadratic drag/);
  assert.ok(drag.points.every(point => Object.values(point).every(Number.isFinite)));
});

test('zero-angle launch at ground level returns a finite zero-flight boundary state', () => {
  const result = simulateProjectileMotion({ speedMps: 20, angleDegrees: 0, gravity: 9.81 });
  assert.equal(result.rangeM, 0);
  assert.equal(result.flightTimeSeconds, 0);
  assert.equal(result.peakHeightM, 0);
  assert.deepEqual(result.points, [{ t: 0, x: 0, y: 0, vx: 20, vy: 0 }]);
});

test('projectile model rejects non-finite and out-of-domain parameters', () => {
  assert.throws(() => simulateProjectileMotion({ speedMps: Number.NaN, angleDegrees: 45 }), RangeError);
  assert.throws(() => simulateProjectileMotion({ speedMps: 101, angleDegrees: 45 }), RangeError);
  assert.throws(() => simulateProjectileMotion({ speedMps: 20, angleDegrees: 91 }), RangeError);
  assert.throws(() => simulateProjectileMotion({ speedMps: 20, angleDegrees: 45, gravity: 0 }), RangeError);
  assert.throws(() => simulateProjectileMotion({ speedMps: 20, angleDegrees: 45, dragCoefficient: 2.1 }), RangeError);
  assert.throws(() => simulateProjectileMotion({ speedMps: 20, angleDegrees: 45, massKg: 0 }), RangeError);
  assert.throws(() => simulateProjectileMotion({ speedMps: 20, angleDegrees: 45, timeStepSeconds: 0.0001 }), RangeError);
  assert.throws(() => simulateProjectileMotion({ speedMps: 20, angleDegrees: 45, maxFlightSeconds: 0.5 }), RangeError);
});

test('near-vertical launch remains bounded and produces finite trajectory samples', () => {
  const result = simulateProjectileMotion({ speedMps: 18, angleDegrees: 90, gravity: 9.81 });
  assert.ok(result.peakHeightM > 16);
  assert.ok(result.rangeM < 0.001);
  assert.ok(result.flightTimeSeconds > 3.5 && result.flightTimeSeconds < 3.8);
  assert.ok(result.points.length < 1000);
  assert.ok(result.points.every(point => Object.values(point).every(Number.isFinite)));
});
