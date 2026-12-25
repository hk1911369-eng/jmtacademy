'use client';

import { useId, useMemo, useState } from 'react';
import { simulateProjectileMotion } from './projectile-motion-model.mjs';

type Locale = 'en' | 'bn';
type Props = {
  locale: Locale;
  onInteraction?: () => void;
};

export function ProjectileMotionLab({ locale, onInteraction }: Props) {
  const bn = locale === 'bn';
  const copy = (en: string, bnText: string) => bn ? bnText : en;
  const id = useId();
  const [speed, setSpeed] = useState(20);
  const [angle, setAngle] = useState(45);
  const [gravity, setGravity] = useState(9.81);
  const [drag, setDrag] = useState(0);
  const [mass, setMass] = useState(0.145);

  const result = useMemo(() => simulateProjectileMotion({
    speedMps: speed,
    angleDegrees: angle,
    gravity,
    dragCoefficient: drag,
    massKg: mass,
  }), [speed, angle, gravity, drag, mass]);

  const radians = angle * Math.PI / 180;
  const idealRange = speed * speed * Math.sin(2 * radians) / gravity;
  const idealHeight = speed * speed * Math.sin(radians) ** 2 / (2 * gravity);
  const idealFlightTime = 2 * speed * Math.sin(radians) / gravity;

  const plotWidth = 640;
  const plotHeight = 320;
  const left = 58;
  const right = 620;
  const top = 24;
  const bottom = 258;
  const maxX = Math.max(1, ...result.points.map(point => point.x));
  const maxY = Math.max(1, ...result.points.map(point => point.y));
  const path = result.points.map((point, index) => {
    const x = left + point.x / maxX * (right - left);
    const y = bottom - point.y / maxY * (bottom - top);
    return `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(' ');

  const update = (setter: (value: number) => void, value: number) => {
    setter(value);
    onInteraction?.();
  };

  const reset = () => {
    setSpeed(20);
    setAngle(45);
    setGravity(9.81);
    setDrag(0);
    setMass(0.145);
    onInteraction?.();
  };

  return <section className="projectile-motion-lab" aria-labelledby={`projectile-title-${id}`}>
    <div className="projectile-motion-heading">
      <div>
        <span className="auth-kicker">{copy('PHYSICS · MECHANICS', 'পদার্থবিজ্ঞান · বলবিদ্যা')}</span>
        <h3 id={`projectile-title-${id}`}>{copy('Projectile motion laboratory', 'প্রক্ষেপণের গতির পরীক্ষাগার')}</h3>
        <p className="muted">{copy('Change the launch conditions and compare an ideal trajectory with a bounded quadratic-drag model.', 'নিক্ষেপের শর্ত পরিবর্তন করুন এবং আদর্শ গতিপথের সঙ্গে সীমাবদ্ধ দ্বিঘাত বায়ু-প্রতিরোধ মডেলের তুলনা করুন।')}</p>
      </div>
      <span className="projectile-model-tag">{copy('SI units · RK4 model', 'SI একক · RK4 মডেল')}</span>
    </div>

    <div className="projectile-motion-controls">
      <label htmlFor={`projectile-speed-${id}`}>
        <span>{copy('Launch speed', 'প্রারম্ভিক বেগ')}</span>
        <b>{speed.toFixed(1)} m/s</b>
        <input id={`projectile-speed-${id}`} type="range" min="0" max="40" step="0.5" value={speed} onChange={event => update(setSpeed, Number(event.target.value))}/>
      </label>
      <label htmlFor={`projectile-angle-${id}`}>
        <span>{copy('Launch angle', 'নিক্ষেপের কোণ')}</span>
        <b>{angle}°</b>
        <input id={`projectile-angle-${id}`} type="range" min="0" max="90" step="1" value={angle} onChange={event => update(setAngle, Number(event.target.value))}/>
      </label>
      <label htmlFor={`projectile-gravity-${id}`}>
        <span>{copy('Gravity', 'মহাকর্ষজ ত্বরণ')}</span>
        <b>{gravity.toFixed(2)} m/s²</b>
        <input id={`projectile-gravity-${id}`} type="range" min="1" max="25" step="0.01" value={gravity} onChange={event => update(setGravity, Number(event.target.value))}/>
      </label>
      <label htmlFor={`projectile-drag-${id}`}>
        <span>{copy('Drag coefficient', 'বায়ু প্রতিরোধের সহগ')}</span>
        <b>{drag.toFixed(2)}</b>
        <input id={`projectile-drag-${id}`} type="range" min="0" max="1.2" step="0.01" value={drag} onChange={event => update(setDrag, Number(event.target.value))}/>
      </label>
      <label htmlFor={`projectile-mass-${id}`}>
        <span>{copy('Projectile mass', 'প্রক্ষেপকের ভর')}</span>
        <b>{mass.toFixed(3)} kg</b>
        <input id={`projectile-mass-${id}`} type="range" min="0.02" max="1" step="0.005" value={mass} onChange={event => update(setMass, Number(event.target.value))}/>
      </label>
    </div>

    <div className="virtual-lab-results projectile-motion-results" aria-live="polite">
      <div><strong>{result.rangeM.toFixed(2)} m</strong><span>{copy('Horizontal range', 'অনুভূমিক পাল্লা')}</span></div>
      <div><strong>{result.peakHeightM.toFixed(2)} m</strong><span>{copy('Maximum height', 'সর্বোচ্চ উচ্চতা')}</span></div>
      <div><strong>{result.flightTimeSeconds.toFixed(2)} s</strong><span>{copy('Flight time', 'উড্ডয়নকাল')}</span></div>
    </div>

    <figure className="projectile-motion-plot">
      <figcaption>
        <b>{copy('Trajectory', 'গতিপথ')}</b>
        <span>{copy('Horizontal distance (m) · Height (m)', 'অনুভূমিক দূরত্ব (m) · উচ্চতা (m)')}</span>
      </figcaption>
      <svg viewBox={`0 0 ${plotWidth} ${plotHeight}`} role="img" aria-label={copy(
        `Projectile trajectory. Range ${result.rangeM.toFixed(2)} metres, maximum height ${result.peakHeightM.toFixed(2)} metres, flight time ${result.flightTimeSeconds.toFixed(2)} seconds.`,
        `প্রক্ষেপণের গতিপথ। পাল্লা ${result.rangeM.toFixed(2)} মিটার, সর্বোচ্চ উচ্চতা ${result.peakHeightM.toFixed(2)} মিটার, উড্ডয়নকাল ${result.flightTimeSeconds.toFixed(2)} সেকেন্ড।`,
      )}>
        {[0, 0.5, 1].map(fraction => {
          const y = bottom - fraction * (bottom - top);
          return <g key={fraction}>
            <line x1={left} x2={right} y1={y} y2={y} className="projectile-gridline"/>
            <text x={left - 9} y={y + 4} textAnchor="end">{(maxY * fraction).toFixed(1)}</text>
          </g>;
        })}
        <line x1={left} x2={right} y1={bottom} y2={bottom} className="projectile-axis"/>
        <path d={path} className="projectile-trajectory"/>
        <text x={left} y="286">0 m</text>
        <text x={right} y="286" textAnchor="end">{maxX.toFixed(1)} m</text>
        <text x="10" y="15">{copy('Height (m)', 'উচ্চতা (m)')}</text>
        <text x="340" y="310" textAnchor="middle">{copy('Horizontal distance (m)', 'অনুভূমিক দূরত্ব (m)')}</text>
      </svg>
      <p className="projectile-motion-text-alt">{copy(
        `Text summary: the projectile travels ${result.rangeM.toFixed(2)} m horizontally, reaches ${result.peakHeightM.toFixed(2)} m, and remains in flight for ${result.flightTimeSeconds.toFixed(2)} s.`,
        `লিখিত সারাংশ: প্রক্ষেপটি অনুভূমিকভাবে ${result.rangeM.toFixed(2)} মিটার যায়, ${result.peakHeightM.toFixed(2)} মিটার উচ্চতায় পৌঁছায় এবং ${result.flightTimeSeconds.toFixed(2)} সেকেন্ড উড্ডয়নে থাকে।`,
      )}</p>
    </figure>

    <div className="projectile-motion-comparison">
      <b>{copy('Ideal no-drag reference', 'বায়ু প্রতিরোধহীন আদর্শ মান')}</b>
      <p>{copy(
        `At the same speed, angle and gravity: range ${idealRange.toFixed(2)} m, maximum height ${idealHeight.toFixed(2)} m and flight time ${idealFlightTime.toFixed(2)} s.`,
        `একই বেগ, কোণ ও মহাকর্ষজ ত্বরণে: পাল্লা ${idealRange.toFixed(2)} m, সর্বোচ্চ উচ্চতা ${idealHeight.toFixed(2)} m এবং উড্ডয়নকাল ${idealFlightTime.toFixed(2)} s।`,
      )}</p>
      <small>{copy('The ideal equations assume launch and landing at the same height with no air resistance. The plotted numerical model uses fourth-order Runge–Kutta integration and, when enabled, quadratic drag with constant air density (1.225 kg/m³) and fixed reference area (0.0042 m²). Wind, spin, lift, shape effects and changing air density are omitted.', 'আদর্শ সমীকরণে নিক্ষেপ ও অবতরণের উচ্চতা সমান এবং বায়ু প্রতিরোধ নেই বলে ধরা হয়। চিত্রের সংখ্যাতাত্ত্বিক মডেলে চতুর্থ-ক্রমের Runge–Kutta পদ্ধতি এবং প্রয়োজনে ধ্রুব বায়ু ঘনত্ব (1.225 kg/m³) ও নির্দিষ্ট রেফারেন্স ক্ষেত্রফল (0.0042 m²) সহ দ্বিঘাত বায়ু-প্রতিরোধ ব্যবহৃত হয়। বাতাসের দিক, ঘূর্ণন, উত্তোলন বল, আকৃতির প্রভাব ও পরিবর্তনশীল বায়ু ঘনত্ব অন্তর্ভুক্ত নয়।')}</small>
    </div>

    <div className="projectile-motion-footer">
      <button type="button" className="virtual-lab-secondary-action" onClick={reset}>{copy('Reset experiment', 'পরীক্ষা পুনরায় সেট করুন')}</button>
      <small>{copy('This static plot uses no continuous animation and respects reduced motion preferences. Educational model only; not a ballistics, sports-performance or safety tool.', 'এই স্থির চিত্রে ধারাবাহিক অ্যানিমেশন নেই এবং reduced motion পছন্দকে সম্মান করে। এটি কেবল শিক্ষামূলক মডেল; ব্যালিস্টিক, ক্রীড়া-দক্ষতা বা নিরাপত্তা সরঞ্জাম নয়।')}</small>
    </div>
  </section>;
}
