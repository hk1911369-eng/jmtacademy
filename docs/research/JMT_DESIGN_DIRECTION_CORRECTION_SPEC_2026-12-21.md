# JMT Academy — A/B/C Design-System & Layout Correction Specification

**Date:** 21 Dec 2026  
**Task:** JMT-COMPLETE-PRODUCT-REDESIGN-002  
**Branch:** `redesign/jmt-complete-product-experience-001`  
**Status:** Design implementation specification; not a visual acceptance or owner selection.  
**Evidence basis:** Source audit `docs/research/JMT_DESIGN_DIRECTION_SOURCE_AUDIT_2026-12-21.md`, current design-lab source, recovered feature inventory, benchmark matrix, sitemap/role-navigation specification and owner execution prompt.

## 1. Decision and scope

The current A/B/C lab is an early comparison scaffold, not three distinct product design systems. The shared component tree and near-identical screen composition make it too easy to confuse theme variation with genuinely different design direction.

**Do not choose a winner or extend the current C palette by default.** Build three parallel coded directions with different composition rules, information architecture expression, navigation behaviour and component grammars. Keep the product tasks, copy, facts, fixture values, data density and interaction outcomes equivalent so the comparison remains fair.

The six required review experiences are fixed:

1. Public homepage.
2. Course discovery.
3. Course detail.
4. Student Today dashboard.
5. Lesson/classroom.
6. Mobile homepage — the same homepage and conversion journey as desktop, responsively reflowed.

All are visibly labelled **Prototype / demonstration** where fixture data or local-only state is used. Do not fabricate institutional statistics, faculty identities, prices, outcomes, course availability or learner records.

## 2. Shared comparison contract

### Same content and task depth

Use one canonical content/data fixture and translation dictionary for all directions. A/B/C may change layout and interaction presentation, but may not change facts, number of results, course attributes, Student Today priorities, lesson structure or action outcomes.

| Experience | Required content | Required interactions / states |
|---|---|---|
| Homepage | Institutional proposition, learning model, verified trust content only, programme discovery, product pillars, admissions/support paths | Public navigation, language switch, theme switch, programme search/discovery entry, admissions CTA, mobile menu |
| Course discovery | Same programme/course list, subjects, levels, format, schedule/fee only where verified, access/availability truth | Search, filter, sort, clear filters, result count, empty state, loading/error fixture |
| Course detail | Same overview, curriculum, delivery format, prerequisites, access facts, faculty only if verified, application/enrolment next step | Curriculum expand/collapse, save/share local preview, CTA with honest integration state, breadcrumb/back-to-results |
| Student Today | Same demo learner context, priority task, reason/evidence, deadline/context, progress explanation, course continuity | Complete/undo local demo action, inspect why, open related learning task, empty/offline/permission states |
| Lesson/classroom | Same lesson, media placeholder, outline, notes, transcript availability, questions, resources, progress and next/previous lesson | Tabs/sections, local note, bookmark, quiz feedback, resume-position preview, unavailable transcript/media state |
| Mobile homepage | Exact same homepage content and primary conversion tasks | Mobile menu/drawer, touch-safe controls, preserved language/theme, same CTA paths; no separate simplified artboard |

### Required viewport checks

- 320, 360, 390 and 430 CSS px (small Android through large phone).
- 768 px tablet.
- 1024 px compact laptop/tablet landscape.
- 1440 px desktop.
- Test long Bangla strings, mixed English/Bangla labels, browser zoom, text scaling and keyboard navigation. No horizontal overflow or hidden primary actions.

### Shared truth and state rules

- Every fixture is explicitly marked demo; no fixture is written to production records.
- Prototype actions may change local review state only. Do not imply server persistence, authentication, payment, attendance, grade, AI inference or provider completion.
- Include loading, empty, error/retry, offline, permission-denied, disabled, success-local, pending-review and conflict examples where relevant.
- Preserve route, selected course/lesson and language context when navigating back.
- All controls need visible focus, touch target, label, feedback and recovery.

## 3. Three genuinely distinct design grammars

### A — Editorial Academic

**Design thesis:** A serious learning institution expressed through editorial hierarchy, carefully composed text, intellectual character and human teaching.

- **Composition:** Asymmetric editorial grid; large but disciplined typographic lead; long-form content rhythm; deliberate side-notes and marginal metadata; strong section transitions. Avoid turning every content unit into a card.
- **Navigation:** Horizontal institutional masthead on public pages; compact contextual rail or text-led section index in learning workspaces; mobile navigation becomes a labelled bottom task bar plus structured menu.
- **Typography:** High-contrast display serif for editorial headings paired with a highly legible sans-serif for UI; Bangla uses a tested, readable Bengali family with matching weight/line-height hierarchy. Do not force a Latin serif onto Bangla.
- **Surfaces:** Warm neutral paper-like base, ink-like text, one restrained institutional accent and a separate semantic status palette. Use rules, spacing and typography—not shadow—to group information.
- **Data and learning:** Evidence appears as annotated tables, progress narratives, syllabus margin markers and clearly labelled compact charts. Student Today reads as an editorial daily brief with a prominent next action and its rationale.
- **Classroom:** Reading-first lesson canvas, persistent lesson outline, generous content measure, notes and transcript as adjacent study apparatus.
- **Trade-off to test:** Strong institutional voice and reading comfort versus potentially slower scanning and denser operational views.

### B — Contemporary Scientific

**Design thesis:** A precise, exploratory learning instrument. It should make systems, evidence, models and progress understandable without looking like a developer console.

- **Composition:** Modular scientific workspace; measured grid; explicit panels for controls, experiment/output and evidence; strong alignment; compact but readable data density. Use cards only when they represent distinct tools or states.
- **Navigation:** Persistent product rail with clear active workspace and contextual sub-navigation; mobile switches to task-focused bottom navigation plus an accessible workspace drawer.
- **Typography:** Highly legible sans-serif for content and a restrained monospace for variables, units, IDs and data—not body paragraphs. Bengali UI remains in a dedicated readable Bengali font, never monospace by default.
- **Surfaces:** Neutral high-contrast canvas with controlled technical accent colours and semantic chart colours. No default dark-mode assumption; both light and dark must meet contrast.
- **Data and learning:** Charts must show unit, period, scale and interpretation. Student Today is an evidence panel: priority → why → evidence → next action. Predictor and lab concepts can extend naturally into this system.
- **Classroom:** Workbench layout with lesson content, outline, notes/transcript and questions as coordinated panels; mobile reorders these into a clear sequential flow.
- **Trade-off to test:** High clarity for complex academic tools versus risk of excessive density or an impersonal interface.

### C — Modern Global Institution

**Design thesis:** A calm, coherent institutional platform with predictable navigation, refined typography and clear operational hierarchy across every role.

- **Composition:** Strong, consistent page grid; disciplined content width; clear primary/secondary regions; restrained hero compositions; reusable but not repetitive page templates. Avoid a generic dashboard card matrix.
- **Navigation:** Stable institutional header for public surfaces; role-specific workspace navigation with persistent location/context; mobile uses four or fewer primary destinations and a structured secondary drawer.
- **Typography:** Contemporary sans-serif system with carefully tuned Bengali pairing; strong hierarchy, generous line height and consistent numeric treatment.
- **Surfaces:** Neutral foundation, one carefully selected brand accent and explicit semantic states. Flat surfaces and borders first; elevation only where layering or focus genuinely requires it.
- **Data and learning:** Clear summaries, tables and restrained charts with explanatory labels. Student Today prioritises one main action, a compact rationale and a progress/continuity trail.
- **Classroom:** Balanced learning canvas with persistent course context, readable lesson content and accessible secondary study tools.
- **Trade-off to test:** Cross-portal consistency and extensibility versus risk of looking too conventional unless brand expression and content hierarchy are distinctive.

**Palette rule:** Reassess all palettes from first principles. The previous navy/ivory/jade/copper combination is not inherited or privileged. Each direction gets a complete semantic token set (surface, text, border, focus, interactive, status, chart) and contrast-tested light/dark themes.

## 4. Interaction and theme system

Implement a functional design-lab theme control with three explicit modes:

- Light.
- Dark.
- System (uses the current platform preference where the browser environment supports it).

The switch must update the entire selected direction, not only the preview shell. Use semantic tokens for text, surfaces, borders, focus, charts, disabled and status states. Persist only if the existing app has an approved preference mechanism; otherwise label the setting as local preview state and reset on reload.

A theme control is not a substitute for accessible contrast. Test normal text, large text, controls, focus rings, chart labels, disabled states and status colours in both themes.

### Material / Liquid Glass policy

Liquid Glass is an optional material experiment, not a mandate and not a synonym for modern design. Compare any translucent floating control/navigation surface against an opaque baseline on the same screen. Only retain it if it improves hierarchy or spatial understanding and passes:
- text and control contrast over variable content;
- reduced-transparency/opaque fallback;
- reduced-motion behaviour;
- legibility at 200% zoom and mobile;
- low-end Android performance and scrolling;
- no obstruction of lesson content or touch targets.

Do not call CSS blur “native Apple Liquid Glass”. No decorative blur, frosted cards or glass applied indiscriminately.

## 5. Screen-level composition acceptance

### Homepage
- Same institutional narrative and programme CTA across A/B/C.
- Distinct hero composition, content sequencing and navigation grammar per direction.
- No invented student counts, success rates, testimonials or teacher profiles.
- Show the Learning OS, Intelligence Engine and ecosystem as a connected product story—not three unrelated marketing cards.
- Public pages must remain distinct from authenticated role workspaces.

### Course discovery
- Search and filters remain reachable without dominating the page.
- Course result comparison uses verified attributes only.
- Show clear result count, active filters, clear-all, no-results and retry states.
- A/B/C differ in result presentation and hierarchy, not in the underlying dataset or filtering logic.

### Course detail
- Make curriculum, delivery, prerequisites, schedule/access and verified teacher information easy to inspect before application.
- Distinguish recorded, live and blended delivery.
- No fake fees, seat counts, deadlines or access rights.
- Provide a clear return to discovery preserving filters/query.

### Student Today
- Must answer: What matters now? Why? What should the learner do? How is progress measured?
- One dominant next action with evidence/rationale; supporting deadlines and continuity should not compete equally.
- Do not invent a KPI dashboard. Demo learner fixtures must be clearly labelled.
- Show incomplete context and offline/empty states without manufacturing certainty.

### Lesson/classroom
- Must include lesson content/media state, outline, progress, notes, transcript availability, questions, resources, bookmark and next/previous navigation.
- Preserve current course and lesson context.
- Distinguish media unavailable, transcript unavailable and playback integration pending.
- Local notes/bookmarks/quiz feedback must say they are local demo state.

### Mobile homepage
- Same content and conversion journey as desktop, reflowed using responsive rules.
- Do not use a separate reduced phone illustration.
- Ensure menu, language/theme, programme discovery and admissions CTA remain reachable.
- Verify long Bangla headings, text wrapping, 44px-class touch targets, safe-area spacing and no horizontal scroll.

## 6. Bilingual and accessibility gates

- Complete English and Bangla parity for all six screens, navigation, controls, validation, empty/error/offline states, tooltips and prototype disclosures.
- Use actual reviewed Bangla copy; do not translate only headings while leaving controls and status text in English.
- Check Bengali conjuncts, punctuation, numerals, mixed-language wrapping and line-height.
- Semantic headings/landmarks, form labels, button names, keyboard operation, visible focus, focus order and screen-reader announcements for state changes.
- WCAG 2.2 AA contrast and keyboard/touch accessibility must be tested, not inferred from CSS.
- Respect reduced motion and reduced transparency; never use colour alone to convey status.

## 7. Evaluation scorecard

Score each direction from 1–5 on the same evidence rubric. Record screenshots/test notes and defects; do not award points from taste alone.

| Dimension | Evidence required |
|---|---|
| Task clarity | Can a first-time user identify the primary task and complete it without coaching? |
| Information hierarchy | Can the user distinguish primary, supporting and metadata content quickly? |
| Trust and truthfulness | Are facts, prototype fixtures, uncertainty and pending integrations unmistakable? |
| Learning focus | Does the design support sustained study rather than dashboard browsing? |
| Navigation/context | Can users locate themselves, move to related tasks and return without losing context? |
| Data comprehension | Are units, ranges, source, confidence and interpretation clear where relevant? |
| Bangla quality | Is Bangla fully legible, correctly shaped and equal in workflow coverage? |
| Accessibility | Keyboard, focus, contrast, screen-reader semantics, zoom and reduced motion/transparency evidence |
| Mobile usability | Completion at 320–430px, touch comfort, overflow and interruption recovery |
| Extensibility | Can the same grammar support student, teacher, guardian, admin, AI, finance and labs without template sprawl? |
| Performance | Layout stability, asset weight, interaction responsiveness and low-end Android behaviour |
| Distinctiveness | Does it express a coherent, recognisable system rather than a skin or competitor clone? |

Do not compute a final winner while browser/device evidence is unavailable. Record source-level hypotheses separately from observed results. The owner makes the final selection after inspecting the coded directions.

## 8. Implementation sequence

1. Preserve the existing review route and isolate a canonical fixture/content layer shared by A/B/C.
2. Refactor the lab so each direction has its own composition/layout components and navigation grammar. Shared primitives are allowed only where the interaction and visual semantics are genuinely identical.
3. Build the six experiences for A, then B, then C against the same fixture contract; do not build six different data implementations.
4. Add complete light/dark/system local preview control and semantic tokens.
5. Complete Bangla parity and responsive homepage reflow.
6. Add state coverage and keyboard semantics.
7. Run source tests, lint, typecheck and production build at exact head.
8. Obtain an inspectable preview without changing production hosting. If the free preview path is blocked, investigate a repository-native or existing free static preview route; do not buy services, create a subscription, change deployment config or claim preview availability without testing.
9. Capture actual rendered screenshots at the required widths and both themes, exercise keyboard/touch flows, log defects and score the three directions.
10. Present all three to the owner with trade-offs. No final selection before owner review.

## 9. Safety and scope

- Re-read the active task capsule and EIRS preflight before every code-change task.
- Current capsule allowlist: `app/**`, `components/**`, `public/**`, `docs/**`, `tests/**`, `.jmt/task-capsule.json`.
- Do not modify prohibited paths, Supabase, schema, RLS, production data, credentials, environment, payment activation, paid services or deployment configuration.
- Do not merge PR #117 or deploy without fresh explicit approval.
- Do not edit the evidence ledger manually or invent evidence.
- No new dependency unless an actual gap is demonstrated and the licence/security/maintenance fit is verified; the active capsule prohibits package manifest changes.
- Owner has no PC; review must be possible on a phone and must not depend on a paid subscription.

## 10. Current blockers and next action

- Current A/B/C source composition is insufficiently distinct.
- Existing mobile screen is not proof of a responsive homepage.
- Full Bangla parity and theme switching are not present.
- Classroom and Student Today are review slices, not complete learning workflows.
- Browser/device visual inspection is unavailable in the current session; Vercel preview previously returned a 24-hour rate limit. No production deployment or hosting configuration change is permitted.

**Next single action:** implement the design-lab refactor so A/B/C use genuinely separate layout/navigation grammars while sharing the same six-screen content and interaction contract. Before that code change, re-run EIRS preflight in an execution environment that can access the repository. If that environment is unavailable, continue source-level planning only and do not claim the implementation or visual review occurred.
