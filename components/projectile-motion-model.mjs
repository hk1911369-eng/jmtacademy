/**
 * Bounded projectile motion teaching model.
 * SI units throughout; idealised model, not ballistics or a safety tool.
 */
const finite = value => typeof value === 'number' && Number.isFinite(value);

function derivative(state, parameters) {
  const speed = Math.hypot(state.vx, state.vy);
  const dragScale = speed === 0 ? 0
    : 0.5 * parameters.airDensity * parameters.dragCoefficient
      * parameters.areaM2 * speed / parameters.massKg;
  return {
    x: state.vx,
    y: state.vy,
    vx: -dragScale * state.vx,
    vy: -parameters.gravity - dragScale * state.vy,
  };
}

function addScaled(state, slope, scale) {
  return {
    x: state.x + slope.x * scale,
    y: state.y + slope.y * scale,
    vx: state.vx + slope.vx * scale,
    vy: state.vy + slope.vy * scale,
  };
}

function rk4(state, step, parameters) {
  const k1 = derivative(state, parameters);
  const k2 = derivative(addScaled(state, k1, step / 2), parameters);
  const k3 = derivative(addScaled(state, k2, step / 2), parameters);
  const k4 = derivative(addScaled(state, k3, step), parameters);
  return {
    x: state.x + step / 6 * (k1.x + 2 * k2.x + 2 * k3.x + k4.x),
    y: state.y + step / 6 * (k1.y + 2 * k2.y + 2 * k3.y + k4.y),
    vx: state.vx + step / 6 * (k1.vx + 2 * k2.vx + 2 * k3.vx + k4.vx),
    vy: state.vy + step / 6 * (k1.vy + 2 * k2.vy + 2 * k3.vy + k4.vy),
  };
}

export function simulateProjectileMotion(options) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw new RangeError('Projectile parameters must be supplied as an object.');
  }

  const {
    speedMps,
    angleDegrees,
    gravity = 9.81,
    massKg = 0.145,
    dragCoefficient = 0,
    areaM2 = 0.0042,
    airDensity = 1.225,
    timeStepSeconds = 0.005,
    maxFlightSeconds = 30,
  } = options;
  const parameters = { gravity, massKg, dragCoefficient, areaM2, airDensity };

  for (const [name, value] of Object.entries({
    speedMps, angleDegrees, ...parameters, timeStepSeconds, maxFlightSeconds,
  })) {
    if (!finite(value)) throw new RangeError(name + ' must be a finite number.');
  }

  if (speedMps < 0 || speedMps > 100
    || angleDegrees < 0 || angleDegrees > 90
    || gravity <= 0 || gravity > 30
    || massKg < 0.01 || massKg > 10
    || dragCoefficient < 0 || dragCoefficient > 2
    || areaM2 <= 0 || areaM2 > 0.1
    || airDensity < 0 || airDensity > 2
    || timeStepSeconds < 0.001 || timeStepSeconds > 0.02
    || maxFlightSeconds < 1 || maxFlightSeconds > 60) {
    throw new RangeError('Projectile parameters are outside the bounded educational model.');
  }

  const radians = angleDegrees * Math.PI / 180;
  const initial = {
    x: 0,
    y: 0,
    vx: speedMps * Math.cos(radians),
    vy: speedMps * Math.sin(radians),
  };
  const points = [{ t: 0, ...initial }];

  // At zero speed or a horizontal launch from ground level, impact is immediate.
  if (speedMps === 0 || angleDegrees === 0) {
    return {
      points,
      rangeM: 0,
      flightTimeSeconds: 0,
      peakHeightM: 0,
      apexTimeSeconds: 0,
      finalHorizontalSpeedMps: initial.vx,
      model: dragCoefficient === 0
        ? 'RK4 numerical integration; no air resistance'
        : 'RK4 numerical integration; quadratic drag with constant air density and fixed drag coefficient',
    };
  }

  let state = initial;
  let time = 0;
  let peakHeightM = 0;
  let apexTimeSeconds = 0;
  const maximumPoints = 12001;

  while (time < maxFlightSeconds) {
    const next = rk4(state, timeStepSeconds, parameters);
    const nextTime = time + timeStepSeconds;

    if (![next.x, next.y, next.vx, next.vy].every(finite)) {
      throw new RangeError('Projectile integration became non-finite.');
    }

    if (next.y < 0) {
      const fraction = Math.max(0, Math.min(1, state.y / (state.y - next.y)));
      const landing = {
        x: state.x + (next.x - state.x) * fraction,
        y: 0,
        t: time + timeStepSeconds * fraction,
        vx: state.vx + (next.vx - state.vx) * fraction,
        vy: state.vy + (next.vy - state.vy) * fraction,
      };
      points.push(landing);
      return {
        points,
        rangeM: landing.x,
        flightTimeSeconds: landing.t,
        peakHeightM,
        apexTimeSeconds,
        finalHorizontalSpeedMps: landing.vx,
        model: dragCoefficient === 0
          ? 'RK4 numerical integration; no air resistance'
          : 'RK4 numerical integration; quadratic drag with constant air density and fixed drag coefficient',
      };
    }

    state = next;
    time = nextTime;
    if (state.y > peakHeightM) {
      peakHeightM = state.y;
      apexTimeSeconds = time;
    }
    if (points.length < maximumPoints) points.push({ t: time, ...state });
  }

  throw new RangeError('Projectile did not reach the ground within the simulation time limit.');
}
