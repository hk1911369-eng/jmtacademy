export type ProjectileMotionParameters = {
  speedMps: number;
  angleDegrees: number;
  gravity?: number;
  massKg?: number;
  dragCoefficient?: number;
  areaM2?: number;
  airDensity?: number;
  timeStepSeconds?: number;
  maxFlightSeconds?: number;
};

export type ProjectileMotionPoint = {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
};

export type ProjectileMotionResult = {
  points: ProjectileMotionPoint[];
  rangeM: number;
  flightTimeSeconds: number;
  peakHeightM: number;
  apexTimeSeconds: number;
  finalHorizontalSpeedMps: number;
  model: string;
};

export function simulateProjectileMotion(
  parameters: ProjectileMotionParameters,
): ProjectileMotionResult;
