# JMT Virtual Labs — Projectile Motion Research Note

**Date:** 21 December 2026  
**Scope:** First physics-lab expansion inside the existing student virtual-lab workflow.  
**Status:** Research decision; not scientific sign-off for production.

## Existing JMT constraints discovered

- Current `/labs` is authenticated and student-only. It requires active enrolment, paid admission fee and current paid-through eligibility before showing the student catalogue.
- The completion server action authenticates the user and accepts only the existing subject identifiers: `physics`, `chemistry`, `biology`, `maths`, `ict`. It records through the existing `record_simulation_completion` RPC and revalidates student/teacher learning views.
- Therefore a projectile experiment must remain a child experiment of the existing `physics` subject, mapped to an eligible Physics course. Do not invent a new database template ID, alter the RPC, or let client code assert completion.
- Current branch has one Ohm's-law Physics experience. PR #42 contains an unmerged, more extensive Physics/chemistry/biology model suite, including projectile motion, double pendulum, optics and wave interference. Its studio depends on `lib/**` numerical models, dynamic database catalogue entries and migrations. The active task capsule prohibits changes to `lib/**` and `supabase/**`; PR #42 must not be copied wholesale.
- Reuse candidate: the JMT-authored projectile model/component from PR #42, adapted to allowed `components/**` paths and the current static subject contract. Retain its SI-unit model bounds and RK4 approach; write current-branch tests before porting behavior.

## Benchmark and evidence

| Reference | Relevant strengths | Licence / integration assessment | JMT decision |
|---|---|---|---|
| OpenStax University Physics, §4.3 Projectile Motion | Clear decomposition into horizontal and vertical motion; derives trajectory, flight time, range and maximum height; explicitly states same-height and no-drag assumptions for closed-form range | Open educational text; the implementation uses equations as scientific reference and does not copy textbook prose or figures | Use as the conceptual baseline. Clearly distinguish ideal closed-form results from any drag-enabled numerical trajectory. |
| OpenStax Physics, §5.3 Projectile Motion | Introductory treatment explains assumptions and why air resistance is often neglected in first-pass problems | Open educational text; no copied content/assets | Keep the first view understandable to HSC learners and show the model's assumptions beside the graph. |
| PhET Interactive Simulations | High-quality interactive science pedagogy and broad simulation collection | Official licence is CC BY-NC 4.0 for regular HTML sims. PhET explicitly treats paid/subscription products as commercial use and requires a separate commercial licence. PhET-iO is separately licensed. | Do not embed, redistribute, screenshot, or brand the JMT experience with PhET assets without a suitable commercial licence. Use as a research reference only. |
| JSXGraph | Browser-based interactive function plots/geometry, touch support, ARIA authoring support; MIT or LGPL dual licence | A future dependency candidate, not required for this bounded projectile graph. Active capsule prohibits package/lockfile/dependency changes. | Do not add it for this task. Use a small SVG trajectory with semantic labels and textual readouts. Reassess for the broader math toolkit. |
| Molecular Workbench | Browser-oriented computational experiments across science; models include gas laws, reactions, genetic code and photosynthesis | Source is MIT; hosted service terms separately say commercial use requires written agreement | Candidate for future scientific-content research; not needed for projectile motion and hosted service is not automatically reusable commercially. |

### Sources checked

- OpenStax, *University Physics Volume 1*, §4.3: https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion
- OpenStax, *Physics*, §5.3: https://openstax.org/books/physics/pages/5-3-projectile-motion
- PhET official licensing: https://phet.colorado.edu/en/licensing/
- JSXGraph official project and licence: https://jsxgraph.org/
- Molecular Workbench source/licence and hosted-use terms: https://mw.concord.org/nextgen/

## Decision

Implement one carefully bounded projectile-motion experiment as a second Physics sub-experiment, retaining the existing Ohm's-law circuit. Use the JMT model's fourth-order Runge–Kutta integration for optional quadratic drag; use the OpenStax ideal equations as a separately labelled no-drag reference. SI units throughout. Bound speed, angle, gravity, mass, drag, area, density, timestep and maximum simulated duration. Stop and interpolate at ground impact; reject non-finite/out-of-domain inputs.

The UI must expose launch speed, angle, gravity and a drag control, plus range, apex height, flight time and a responsive trajectory plot. The initial values and model assumptions must be explicit. Provide Bangla and English labels, keyboard-operable controls, a text alternative for graph values, and reset. Changing any simulation parameter may enable the existing subject-level learning-completion form; it must submit `lab_id=physics` and the currently eligible Physics course ID only. The existing server action remains the authority for recording.

## Limitations and release gates

- The model is an idealised educational model, not ballistics, sports-performance prediction or engineering safety analysis.
- Constant air density, fixed drag coefficient and fixed reference area omit wind, spin, changing density, shape effects and ground-height differences.
- No persisted lab notebook, experiment evidence upload, teacher review, or model-specific completion taxonomy is added in this frontend-only task.
- The code is not scientifically approved for production until a Physics teacher reviews the model and an independent numerical test set validates it.
- The active capsule prohibits `lib/**`, `supabase/**`, dependencies, middleware, scripts and deployment changes. Do not weaken those boundaries to make the feature appear complete.
