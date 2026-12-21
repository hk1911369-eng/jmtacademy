# Physics Projectile Motion Lab Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a bilingual, bounded projectile-motion experiment as a second Physics sub-experiment without changing JMT's existing enrolment, payment eligibility or subject-level completion contract.

**Architecture:** Keep the pure numerical model in an allowed `components/**` module with a TypeScript declaration. Add a client component for controls and trajectory rendering, then expose it from the existing Physics workspace alongside Ohm's-law. The parent owns the interaction flag; the existing server action continues to receive the Physics subject ID and eligible course ID.

**Tech Stack:** Existing Next.js/React/TypeScript; plain JavaScript numerical module; SVG; Node built-in test runner. No new dependencies.

**Spec:** `docs/JMT_ACADEMY_COMPLETE_PRODUCT_DESIGN_PROMPT.md`; research decision: `docs/research/JMT_VIRTUAL_LABS_RESEARCH_2026-12-21.md`.

## Global Constraints

- Keep all writes within `app/**`, `components/**`, `docs/**`, `tests/**`, `public/**` and the active task capsule.
- Do not modify `supabase/**`, `lib/**`, `scripts/**`, package manifests/lockfiles, middleware, environment files or deployment configuration.
- Preserve student authentication, active paid-enrolment eligibility, subject-to-course mapping and server-authoritative completion.
- A Physics sub-experiment must submit only the existing `lab_id=physics`; never introduce a client-only simulation ID into the server RPC.
- No arbitrary code execution, external simulator embedding, local persistence or invented academic records.
- English and Bangla labels, reduced-motion compatibility, keyboard/touch-operable controls and graph text alternatives are required.
- Scientific model assumptions must be visible; this is not a physical-lab substitute or a safety/ballistics model.

## Review Focus

- Zero-degree launch and near-zero speed must not cause division by zero or NaN; define and test boundary behavior.
- Quadratic drag must reduce or preserve range relative to the ideal no-drag reference for the chosen controlled test case; all output samples remain finite.
- A high drag coefficient or short maximum duration must not create an unbounded loop; invalid parameters fail fast.
- A graph must remain readable at narrow widths and have an equivalent textual result summary.
- Changing sub-experiment must not change the eligible course selection or bypass the parent completion guard.

---

### Task 1: Bounded projectile-motion model

**Files:**
- Create: `components/projectile-motion-model.mjs`
- Create: `components/projectile-motion-model.d.ts`
- Test: `tests/projectile-motion-model.test.mjs`

**Interface:** `simulateProjectileMotion(parameters)` returns finite sampled points, range, peak height, flight time, apex time and an explicit model description. Parameters and bounds are documented in the research note.

- [ ] Write model tests first: canonical 20 m/s, 45°, 9.81 m/s² no-drag case; drag reduces range; zero-angle boundary; malformed/non-finite/out-of-range parameters; finite output and bounded flight.
- [ ] Commit the tests alone and verify CI fails specifically because the model module is missing.
- [ ] Implement the bounded RK4 model in the components directory and its declaration.
- [ ] Verify the exact-head CI model tests pass.

### Task 2: Bilingual interactive component

**Files:**
- Create: `components/projectile-motion-lab.tsx`
- Modify: `components/virtual-lab-studio.tsx`
- Modify: `app/design-system.css`
- Test: `tests/virtual-labs.test.mjs` (or a focused new source-contract test if required)

**Interface:** `ProjectileMotionLab({ locale, onInteraction })`; `onInteraction` is called only when a learner changes a parameter or resets the experiment.

- [ ] Add the component integration test before implementation and verify it fails.
- [ ] Build EN/BN controls, result summary, SVG graph with units/accessible text, ideal no-drag comparison and assumptions.
- [ ] Add a Physics sub-experiment selector preserving the existing Ohm's-law view.
- [ ] Keep the parent completion form and `lab_id=physics`; no changes to `app/actions/virtual-labs.ts` or its RPC.
- [ ] Verify the targeted regression test, full test suite, lint, typecheck and build on the exact PR head.

### Task 3: Documentation and handoff

**Files:**
- Modify: `docs/CURRENT_WORK_STATE.md`
- Modify: `docs/JMT_ACADEMY_COMPLETE_PRODUCT_REDESIGN_HANDOFF.md`
- Modify: `docs/superpowers/specs/JMT_FEATURE_BENCHMARK_MATRIX_V1.md`

- [ ] Record the source evidence, model assumptions, status and licence decisions.
- [ ] Read the changed files back from GitHub.
- [ ] Verify EIRS, CI, quality checks and exact-head build. Browser/device/scientific sign-off remains explicitly pending until performed.
