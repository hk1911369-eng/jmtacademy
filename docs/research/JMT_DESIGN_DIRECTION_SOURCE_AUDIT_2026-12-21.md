# JMT Academy — Design Direction Source Audit

**Date:** 21 Dec 2026  
**Scope:** Static source review of the current PR #117 design-direction exploration; not a browser/visual audit.  
**Files inspected:** `app/design-lab/page.tsx`, `components/design-direction-lab.tsx`, `app/design-lab/design-lab.css`.  
**Current reviewed branch head at inspection:** `e4b088314c0fadf8f3b3d2c456a225f31422ad72` (design-lab files unchanged at inspected blobs).  
**Status:** Findings are source-level observations and hypotheses. They are not a visual acceptance decision.

## 1. What exists

- A noindex owner-review route at `/design-lab`.
- Three selectable labels: A Editorial Academic, B Contemporary Scientific, C Modern Global Institution.
- Six screen selectors: homepage, course discovery, course detail, student dashboard, lesson/classroom and mobile homepage.
- Shared demonstration content and local state for search/filter, save, lesson tabs, checkpoint toggling and a small quiz feedback state.
- English/Bangla locale toggle.
- CSS responsive breakpoints and reduced-motion override.
- Visible prototype/demo labels and explicit no-live-service copy.

## 2. Material and Liquid Glass finding

The inspected design-lab CSS contains no `backdrop-filter`, `-webkit-backdrop-filter`, blur-based surface or Liquid Glass implementation. This is not inherently a defect: the design directions are not required to use glass everywhere. The larger issue is that the existing design exploration has not yet tested or documented a deliberate material hierarchy or whether a selective floating navigation/control layer would improve the product.

Do not add blur as a cosmetic response to this audit. If a glass-inspired material is explored, compare it against an opaque alternative on the same task, and test legibility, fallback, reduced transparency, contrast and performance. Never label CSS blur as native Apple Liquid Glass.

## 3. Direction distinctiveness finding

All three directions currently render through one shared React component tree and mostly the same screen composition. Their visual differentiation is primarily CSS custom-property changes (paper/ink/accent/soft/line), typography, selected background treatments and a few sidebar/navigation details.

- A is primarily serif/editorial styling.
- B is primarily monospace/technical styling with a dark sidebar and stronger cyan/teal surfaces.
- C is primarily sans-serif/institutional styling with blue/navy surfaces.

This is a useful early visual-variable comparison, but it does not yet prove three genuinely distinct design systems. They need stronger differences in information architecture, layout rhythm, component language, density, navigation behaviour, interaction patterns and content presentation—while preserving identical tasks and data.

## 4. Screen and workflow limitations

- Homepage, discovery, course detail, student dashboard and classroom are simplified review slices, not full product journeys.
- The mobile screen is a phone-shaped demonstration composition with its own simplified content. It is not yet evidence that the exact desktop homepage reflows into a tested mobile experience with equivalent content and conversion tasks.
- The classroom shows a media placeholder, local checkpoint toggle, notes/transcript/questions tabs and a tiny demonstration question. It does not yet demonstrate real playback, resume, bookmarks, resources, full question workflow, transcript sync or class continuity.
- Student Today contains one illustrative next-action fixture and local completion toggle; no real Student Today service or source data is connected.
- Course discovery filters only the small local subject list; no complete catalogue, sorting, result-count, empty/error/loading states or real query integration are demonstrated.
- Course detail includes illustrative structure and an application hand-off, not verified price, schedule, faculty, access or enrolment details.

## 5. Bilingual and interaction limitations

- The locale switch changes some copy but does not establish full English/Bangla parity. Several navigation labels, review metadata, mobile footer labels, sidebar items and fixture labels remain English.
- Local interactions are meaningful for a design review but are not persisted or server-backed. The demo checkpoint and saved state are not learner records.
- No visible theme switch or user-selectable theme workflow is present in the inspected design-lab component.
- The component has reduced-motion CSS and focus-visible styling; source presence does not prove keyboard, screen-reader or contrast conformance.
- Some links navigate to actual product routes, but this does not turn the surrounding fixture into a live workflow.

## 6. Source-level strengths

- Explicit noindex metadata and prototype/demo disclosure.
- Shared matched content makes early A/B/C comparison easier.
- Search/filter, locale, tabs, save and local feedback give reviewers something to interact with.
- Responsive CSS exists for multiple breakpoints.
- Reduced-motion and visible keyboard focus styles are present.
- The source avoids claiming that AI, payment, identity, video or academic records are connected.

## 7. Priority correction plan

1. **Do not select a winner yet.** The current three directions are early visual skins over a shared prototype, not sufficient evidence for final design selection.
2. Build a comparative design-system layer for each direction: semantic tokens, typography (including Bangla), spacing/grid, navigation, controls, content surfaces, data visualisation, motion and responsive rules.
3. Give A/B/C genuinely different layout and component compositions while holding six screen tasks, content, data density and interactions constant.
4. Make the mobile homepage a true responsive counterpart to the same homepage content and conversion journey; add explicit 320/360/390/430 widths and test overflow/long Bangla copy.
5. Add theme switching as a working prototype interaction with light/dark/system previews and contrast-safe semantic tokens; do not imply persistence until implemented.
6. Improve classroom and Student Today task depth before polishing the hero: lesson outline, player state, notes, transcript availability, questions, resources, next action, reason/evidence and return-to-course context.
7. Add full bilingual coverage, including all navigation, controls, states, errors and mobile labels.
8. Add explicit empty/loading/error/denied/offline states to the comparison, with truthful fixture labels.
9. Run browser-based visual inspection and interaction tests at mobile/tablet/desktop sizes, then keyboard/screen-reader/contrast/reduced-motion and performance checks. Capture evidence and score each direction with the new design standard.
10. Only then recommend a direction with evidence and owner trade-offs. Do not equate a reviewer preference with measured usability.

## 8. Verification limits

No browser session, screenshot capture, visual regression, authenticated role journey, Android device test, formal WCAG 2.2 AA audit, performance measurement or student/teacher usability study was available/performed during this source review. The next work must not claim any of these checks as passed.
