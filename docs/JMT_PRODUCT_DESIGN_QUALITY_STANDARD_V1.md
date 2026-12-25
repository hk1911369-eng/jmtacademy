# JMT Academy — Non-Negotiable Product Design & Experience Standard

**Status:** Mandatory project standard  
**Applies to:** Every public page, authenticated portal, workflow, component, responsive state and future redesign task  
**Owner intent:** Build an exceptional, original Learning Experience OS; do not mistake visual fashion or a passing build for design quality.

This document is a durable execution rule. Read it before every design or UI implementation task, alongside the active task capsule, live EIRS instructions, product charter, feature inventory, sitemap, benchmark matrix and current handoff. If this document conflicts with a newer explicit owner instruction or a security/accessibility requirement, record the conflict and resolve it; do not silently ignore either.

## 1. The quality bar

A screen is not accepted because it is attractive in a static screenshot, resembles a fashionable product, uses glass/blur/gradients, or passes unit tests. It must be:

- **Useful:** organised around a real user goal and the next meaningful action.
- **Understandable:** clear hierarchy, labels, wayfinding, feedback and recovery.
- **Distinctive:** recognisably JMT, not a generic dashboard or competitor clone.
- **Coherent:** part of one system across public, student, teacher, guardian, admin and learning experiences.
- **Adaptive:** deliberately designed for small Android phones, tablets, laptops and large displays; not merely scaled down.
- **Inclusive:** usable with keyboard, screen readers, zoom, high contrast and reduced motion; Bangla and English receive equal design care.
- **Trustworthy:** real data is distinguished from demonstration fixtures, unavailable sources, stale data and pending integrations.
- **Fast and resilient:** effects, media and interaction complexity must not compromise low-bandwidth use or low-powered devices.
- **Verifiable:** visual, interaction, responsive, accessibility and performance evidence is recorded separately from build/test results.

Never claim “world-class”, “best”, “fully accessible” or “production-ready” without a defined evaluation and evidence.

## 2. Research before design and implementation

For every meaningful feature or design-system change:

1. Recover the user's job, product requirements, current implementation, route/permission/data contracts and unresolved decisions.
2. Research current first-party design guidance, relevant products and credible open-source primitives. Prefer official docs and actual workflow inspection over marketing pages.
3. Compare at least two plausible approaches when the decision has meaningful UX or engineering consequences.
4. Record source, date checked, what was actually verified, strengths, weaknesses, licence/maintenance/security/accessibility/mobile fit, integration cost and unknowns.
5. Define the task being optimised and acceptance measures before choosing.
6. Adapt patterns to JMT. Do not clone competitor layouts, brand assets, proprietary content or interaction details.
7. Record durable decisions in the repository. Recheck time-sensitive technical, licensing, country, pricing and provider claims before implementation.

Evidence must be labelled: first-party capability evidence, independent research, user-friction anecdote, JMT implementation evidence, or hypothesis. Do not turn anecdotal reviews into prevalence claims or vendor claims into proof of learning outcomes.

## 3. Liquid Glass and material policy

Liquid Glass is a **selective design reference**, not a mandatory decoration and not a synonym for CSS blur.

- Understand Apple's current Human Interface Guidelines for materials before adopting the visual language.
- Use a Liquid Glass-inspired treatment only where a distinct functional layer is justified—typically high-priority navigation, transient controls or floating utilities over suitable content.
- Keep primary learning content, lesson text, forms, tables, charts, cards and reading surfaces calm, opaque or appropriately standard-material. Do not turn every panel into glass.
- Do not call a simple `backdrop-filter: blur(...)` panel “Liquid Glass”. A web implementation is only “Liquid Glass-inspired”; it is not native Apple Liquid Glass.
- If using a glass-inspired surface, evaluate depth, edge treatment, translucency, background interaction, legibility, state changes, motion and fallback—not blur alone.
- Preserve contrast and content legibility over every background. Test light/dark themes, bright/dark imagery, reduced transparency, increased contrast and reduced motion.
- Provide a robust opaque fallback when `backdrop-filter` or related effects are unsupported, expensive or disabled.
- Never place essential text over uncontrolled moving imagery or depend on transparency for information hierarchy.
- Avoid stacked glass layers, ornamental reflections, excessive gradients, glowing borders and heavy shadows.
- Use blur only when it communicates layering or focus and remains performant; otherwise choose a solid surface.

Apple's guidance explicitly positions Liquid Glass as a functional layer for controls/navigation, advises against using it in the content layer and recommends restraint. JMT should apply the underlying principle, not copy native platform effects indiscriminately.

## 4. Visual system rules

- Establish a deliberate visual identity and token system before styling individual pages: semantic color roles, typography, Bangla typography, spacing, layout/grid, radii, borders, elevation/materials, iconography, motion and responsive breakpoints.
- Use semantic tokens, not arbitrary one-off values. Themes must change the actual semantic tokens and preserve contrast; a theme toggle must work, persist according to the approved settings model and respect system preference where intended.
- Typography must support long-form learning, mathematical notation, code, tables and Bangla script. Check font rendering, line-height, line wrapping, numerals and mixed-script alignment on real devices.
- Use editorial hierarchy, deliberate composition, meaningful whitespace and content-specific layouts. Avoid defaulting to repeated card grids.
- Use charts only when they answer a question. Label units, time ranges, denominators, provenance and uncertainty; never fabricate metrics.
- Use imagery and illustration only when they add meaning, are lawful and performant, and do not invent institutional evidence.
- Keep icons consistent, recognisable and paired with labels when ambiguity is possible.
- Design empty, loading, partial, stale, offline, error, permission-denied, disabled, pending, review, success, conflict and destructive-confirmation states.

## 5. Interaction and motion rules

Every control must have a defined purpose, keyboard/touch operation, visible state, feedback, disabled/busy behaviour and recovery path. No decorative buttons, dead links, fake provider actions or misleading success messages.

- Prefer direct, predictable interactions and visible system status.
- Preserve user context, unsaved work and navigation position when possible.
- Use motion to communicate cause/effect, hierarchy, continuity or state—not as decoration.
- Respect `prefers-reduced-motion`; provide reduced/removed motion without losing meaning.
- Avoid scroll-jacking, unnecessary parallax, long entrance sequences, flashing, motion that blocks task completion and animation that causes layout shift.
- Keep focus visible and logical; dialogs, menus, popovers and route changes must manage focus correctly.
- Touch controls should be comfortably sized and spaced; use 44×44 CSS px as JMT's design target where practical, while meeting WCAG 2.2 minimum target-size requirements and exceptions.
- Provide immediate feedback for local prototype interactions, but label them as local/demo and never imply server persistence or external completion.

## 6. Responsive, bilingual and low-bandwidth rules

- Design mobile structure intentionally. Do not simply compress desktop navigation, columns, tables or charts.
- Test at minimum 320, 360, 390, 430, 768, 1024 and 1440 CSS px; include portrait/landscape and browser zoom where relevant.
- Prioritise common Android touch workflows, interrupted sessions, variable network and low-powered devices.
- Make Bangla a first-class language: real reviewed copy, appropriate font metrics, natural line breaks, no clipped labels, preserved routes/context and parity of actions/states.
- Avoid fixed heights for text-heavy content; test long Bangla strings, large text and browser zoom.
- Provide useful loading, retry, stale/offline and reconnect states. Do not make blur, video, remote fonts or large imagery prerequisites for core learning.
- Keep critical learning content readable and available when optional media or decorative assets fail.

## 7. Accessibility and performance acceptance

Target WCAG 2.2 AA, verified rather than assumed. At minimum inspect:

- Text and non-text contrast, focus visibility, keyboard-only operation, semantic structure, accessible names, form labels/errors, status announcements, heading order, dialog focus, target size/spacing, reflow/zoom, captions/transcripts where media is used, reduced motion and non-colour state cues.
- Run automated checks, but also perform manual keyboard and screen-reader spot checks on representative workflows. Automated tools alone do not prove conformance.
- Test real rendered screens and interactions in current supported browsers and representative Android devices or clearly record when physical-device testing is unavailable.
- Measure field/lab performance where available. Use Core Web Vitals as a diagnostic baseline, not a substitute for task performance or low-end-device testing.
- Avoid expensive blur/filter/backdrop effects on large scrolling surfaces, excessive layers, layout thrash, large unoptimised assets and unnecessary client JavaScript.
- Record exact viewports, browsers/devices, test method, results, known limitations and evidence links.

## 8. Product-specific experience standards

- **Public institution:** credible, original, editorially strong and conversion-clear; no invented outcomes, testimonials, staff biographies or statistics.
- **Student Today:** one explainable next action, why it matters, safe alternatives and evidence of progress—not a KPI-card wall.
- **Classroom/lesson:** learning task first; player, transcript, notes, resources, questions, progress and course navigation receive the same design depth as the homepage.
- **AI:** distinct workflows; source/provenance, uncertainty, context and teacher escalation visible. Drafts do not become institutional facts.
- **Labs/tools:** scientific assumptions, controls, units, outputs and limitations are explicit; unsafe code execution is never simulated as a live secure sandbox.
- **Teacher:** class/day and review-queue first, batch-scoped and auditable.
- **Guardian:** scoped, verified, consent-based and read-only where appropriate; no impersonation.
- **Admin/finance:** exception-first, least-privilege, maker-checker and auditable; no frontend-authoritative payment/grade/attendance state.
- **Community:** privacy, moderation, attribution, reporting and minor safety are part of the core experience.
- **Offline:** clear queued/syncing/conflict/expired/revoked states; never claim server-authoritative actions succeeded offline.

## 9. Mandatory design workflow and gates

Before implementation:
- Read active task capsule and live EIRS rules; run required preflight.
- Read product charter, inventory, sitemap, benchmark matrix, current state/handoff and relevant specs/PRs.
- Inspect current route/component and real data/permission contracts.
- Produce or update the research/decision record and screen/workflow acceptance criteria.
- For direction selection, compare A/B/C on the exact same six screens, same content, density and interaction depth; inspect actual responsive implementations. Do not choose a direction from a moodboard or a single hero screenshot.

During implementation:
- Build reusable, accessible primitives and semantic tokens; avoid local style hacks.
- Preserve security, permissions, existing contracts and task-capsule path boundaries.
- Keep prototypes visibly marked, noindex where appropriate and isolated from production data.
- Implement real interaction outcomes, validation and recovery states.

Before marking a screen/feature accepted:
- Inspect rendered desktop and mobile screens in English and Bangla.
- Exercise all controls and critical state transitions.
- Check keyboard/focus and representative screen-reader output.
- Check responsive overflow, text expansion, zoom, reduced motion, theme contrast and low-bandwidth fallback.
- Run relevant automated tests, lint, typecheck, build and security checks.
- Record visual evidence and unresolved defects. If a check was not performed, mark it **not verified**; never infer success from source code or CI.

Before delivery:
- Update feature status, route map, current work state and handoff with exact commit/PR/check state, screenshots/test evidence, prototype/backend/integration truth, limitations and next task.
- Do not merge or deploy without fresh explicit task-specific owner approval.

## 10. Design review scorecard

Score each representative workflow from 0–5 and attach evidence. A score without evidence is not a pass.

1. Task clarity and next action.
2. Information hierarchy and scan/read quality.
3. Distinctive JMT identity and consistency.
4. Navigation, context preservation and recovery.
5. Interaction completeness and feedback.
6. Mobile usability and responsive reflow.
7. Bangla/English parity and typography.
8. Accessibility and inclusive states.
9. Performance and low-bandwidth resilience.
10. Trust, provenance and truthful system state.

**Release gate:** no critical workflow may ship with a 0–2 in task clarity, interaction completeness, accessibility, mobile usability or trust. Any untested category is marked “not verified”, not scored as passed. Owner approval remains separate from engineering verification.

## 11. Primary references

Recheck current versions when a task begins:

- Apple Human Interface Guidelines — Materials: https://developer.apple.com/design/human-interface-guidelines/materials
- Apple — Adopting Liquid Glass: https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass
- Apple — Liquid Glass overview: https://developer.apple.com/documentation/technologyoverviews/liquid-glass
- W3C — WCAG 2.2: https://www.w3.org/TR/WCAG22/
- W3C WAI — Target Size (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- Google web.dev — Core Web Vitals: https://web.dev/articles/vitals

These references are foundations, not an exhaustive list or a claim that one design system governs the entire web.
