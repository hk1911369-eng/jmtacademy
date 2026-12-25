# JMT Virtual Labs — Ray Optics and Wave Interference Research

**Date:** 25 December 2026  
**Scope:** Research gate for the next Physics sub-experiments inside the existing student-only `/labs` workflow.  
**Status:** Research only. No implementation or scientific sign-off is claimed.

## 1. Current integration boundary

The active redesign branch keeps the existing `physics` subject as the only Physics completion identifier. The current `/labs` page authenticates the learner, requires an active student profile and an active paid-through Physics enrolment, and passes eligible course IDs into `VirtualLabStudio`. The existing completion action accepts the five established subject IDs and records through the existing server RPC.

The active task capsule permits `app/**`, `components/**`, `public/**`, `docs/**`, `tests/**`, and the capsule itself. It prohibits `lib/**`, `supabase/**`, scripts, dependency manifests/lockfiles, middleware, deployment configuration, environment files and the evidence ledger. Therefore:
- Do not port PR #42's model imports from `@/lib/virtual-lab-models.mjs`.
- Do not add simulation-specific database template IDs or widen the server completion allowlist.
- Implement any new experiment as a local child view of the existing Physics subject, with the same eligible Physics course selection and server-authoritative completion action.
- Treat PR #42 as a behavior/specification reference only. It is open, draft and based on an older main commit; it is not a merge-ready dependency.

## 2. Ray optics: thin-lens experiment

### Learning objective
Learners should predict and verify the image position, orientation and relative size produced by an ideal thin converging or diverging lens.

### Governing relationships
Use a clearly stated Cartesian sign convention:
- Real object: object distance (d_o>0).
- Converging lens: focal length (f>0); diverging lens: (f<0).
- Thin-lens equation: (1/f=1/d_o+1/d_i).
- Magnification: (m=h_i/h_o=-d_i/d_o).
- Lens power: (P=1/f), in dioptres when (f) is in metres.

A stable computation is (d_i=1/(1/f-1/d_o)). If the denominator approaches zero, report the image as tending to infinity rather than drawing an unbounded coordinate. For (d_i<0), the image is virtual; for (d_i>0), it is real. The sign of (m) indicates inversion, and (|m|) indicates relative image height.

### Interaction and acceptance
- Controls: lens type, focal length magnitude, object distance and object height, all with visible SI units and bounded ranges.
- Diagram: optical axis, lens, principal focal points, object arrow, principal rays and image arrow. Distinguish real solid rays from virtual backward extensions with both line style and text labels; do not rely on colour alone.
- Readout: signed image distance, image height, magnification, real/virtual classification and upright/inverted classification.
- Edge cases: object at the converging focal plane, object inside/outside focal length, diverging lens, finite bounds and near-zero denominator.
- Include a text summary that communicates image position and orientation independently of the SVG.
- Bangla and English labels, keyboard-operable controls, reset, and no scroll-trapping diagram.
- Label the thin-lens/paraxial assumptions. Do not imply thick-lens aberrations, wavelength dispersion or a physical ray trace.

### Reference
OpenStax, *Physics*, Chapter 16.1–16.3: reflection, refraction, thin lenses and ray construction. The text distinguishes geometric optics as an approximation for objects much larger than the wavelength and presents the lens equation and magnification relationship.
- https://openstax.org/books/physics/pages/16-introduction
- https://openstax.org/books/physics/pages/16-1-reflection
- https://openstax.org/books/physics/pages/16-3-lenses
- https://openstax.org/books/physics/pages/16-key-equations

## 3. Wave interference: two coherent sources

### Learning objective
Learners should connect path difference and phase difference to constructive/destructive interference, and distinguish a time-averaged intensity pattern from instantaneous wave displacement.

### Governing relationships
For two equal-amplitude coherent sources with wavelength (lambda), frequency (f), source separation (d), and observation point ((x,D)), use the exact geometric path difference:
[
Delta r=sqrt{(x-d/2)^2+D^2}-sqrt{(x+d/2)^2+D^2}.
]
The relative phase is (delta=2piDelta r/lambda+phi_0), where (phi_0) is the source phase offset. For equal coherent amplitudes, the normalized time-averaged intensity is (I/I_{max}=cos^2(delta/2)). The approximate far-field fringe spacing is (Delta xapproxlambda D/d) only when the small-angle/far-field assumptions hold. Wave speed follows (v=flambda).

Do not conflate instantaneous displacement with time-averaged intensity. They are different observables and need separately labelled plots/readouts. If the interface includes a time slider, the instantaneous displacement must be calculated from the two source wave phases at the selected observation point; it must not alter the time-averaged intensity field.

### Interaction and acceptance
- Controls: wavelength, frequency, source separation, observation distance, source phase difference, and optionally snapshot time.
- Screen plot: normalized time-averaged intensity against transverse screen position, with explicit axis units and a central reference.
- Geometry view: two sources, observation plane and representative path lengths; ensure labels remain legible at mobile widths.
- Readout: wave speed, exact central path difference, central relative phase and central normalized intensity. Show the far-field fringe-spacing estimate only with its approximation label.
- Challenge: predict the central result at zero and 180-degree source phase difference, then reveal the computed result.
- Bound all inputs and sample counts. Avoid unbounded loops and avoid claiming a real water/sound/light medium is fully modelled.
- Bangla and English labels, text alternative, keyboard-operable controls and reset.
- State the equal-amplitude, coherent, monochromatic, ideal point-source and observation geometry assumptions.

### Reference
OpenStax, *University Physics Volume 1*, §16.5, explains superposition and constructive/destructive interference. OpenStax *Physics*, §13.3 and §13 section summary explain interference and standing-wave context.
- https://openstax.org/books/university-physics-volume-1/pages/16-5-interference-of-waves
- https://openstax.org/books/physics/pages/13-3-wave-interaction-superposition-and-interference
- https://openstax.org/books/physics/pages/13-section-summary

## 4. Licensing and reuse decision

PhET's regular HTML simulations are CC BY-NC 4.0. Its official licensing page explicitly treats paid/subscription products and monetized websites as commercial use and requires a commercial licence for commercial use. JMT must not embed, redistribute, screenshot or adapt PhET simulation assets/code into its paid Academy product without an appropriate written commercial licence. PhET can remain a pedagogical benchmark only.
- https://phet.colorado.edu/en/licensing/

The PR #42 ray-optics and wave-interference components are JMT project code from an unmerged, older-base PR. Reuse is subject to the current task capsule and a fresh source/test review. The old components import `lib/virtual-lab-models.mjs`, which is prohibited in this task. Reimplement only the validated equations within allowed `components/**` files; do not copy the old model wholesale or transplant its database catalogue work.

## 5. Verification plan before implementation

1. Run the live task-capsule preflight and confirm this task/branch/allowlist.
2. Add model/component regression tests first and observe them fail.
3. Implement bounded pure calculations inside allowed component modules (or an allowed component-local model file), with explicit unit/sign conventions.
4. Test analytical edge cases: lens at focal plane, real/virtual images, magnification sign, equal-source constructive/destructive centre, non-zero phase, exact path difference versus far-field approximation, invalid/non-finite inputs and sample bounds.
5. Wire both experiments as Physics sub-experiments without changing the existing `physics` subject ID, completion server action, database, RLS, migrations or paid-course eligibility.
6. Run EIRS preflight, evidence validation/GitHub verification, regression tests, lint, typecheck, production build and dependency audit on the exact head.
7. Visual review in English and Bangla at 320/390/768/1440 CSS px, then authenticated student workflow review and subject-teacher scientific review. Until those occur, keep the experiments marked implementation/test status only, not production accepted.

## 6. Explicit non-claims

This research note does not claim either experiment has been implemented, tested, visually inspected, authenticated end-to-end, scientifically signed off or deployed. No code, schema, RLS, production data, dependency, provider, deployment or evidence-ledger change is authorized by this note.
