# JMT Academy — Coded Design Direction Exploration V1

**Task:** JMT-COMPLETE-PRODUCT-REDESIGN-002  
**Branch:** `redesign/jmt-complete-product-experience-001`  
**Review route:** `/design-lab` (noindex, prototype only)  
**Current code checkpoint:** the three-direction workspace is implemented; the route has passed CI, quality checks and LMS quality on commit `e17d8e4f62feb95de174469230cacab4eb7afd32`. A subsequent palette refinement is on the current branch and awaits its own exact-head checks.

## 1. Comparison contract

All directions use the same product content, data density and six matched experiences:

1. Institutional homepage
2. Course discovery
3. Course detail
4. Student dashboard
5. Lesson/classroom
6. Mobile homepage

Direction and screen switching, subject search/filter, course shortlisting, lesson resource tabs, a demonstration checkpoint and English/Bangla switching are interactive. Fixture data is visibly labelled. No live identity, AI, academic, media or payment service is connected.

The mobile homepage is a responsive composition with its own narrow-screen layout; it is not a cropped desktop frame. The review route has keyboard focus styling, touch-target sizing and reduced-motion handling. Browser, real-device and WCAG 2.2 AA verification remain NOT RUN.

## 2. Direction comparison

| Criterion | A — Editorial Academic | B — Contemporary Scientific | C — Modern Global Institution |
|---|---|---|---|
| Core character | Literary, scholarly, human | Instrument-led, precise, experimental | Calm, structured, international |
| Visual hierarchy | Strong narrative hierarchy; large serif display | High contrast, labelled systems, monospace hierarchy | Clear task hierarchy, restrained sans-serif |
| Trust signal | Institutional voice and academic gravitas | Evidence, precision and technical transparency | Consistency, legibility and operational clarity |
| Course discovery | Strong for programme storytelling and long-form comparison | Strong for structured filters and data-led comparison | Strong balance of scanability and decision support |
| Student dashboard | Reflective, but can consume space in dense daily workflows | High information density; risk of instrument-panel fatigue | Best balance of next action, context and secondary tasks |
| Lesson/classroom | Strong for explanation and reading | Strong for formulas, graphs and lab instrumentation | Clear learning task with supporting resources |
| Bangla typography | Serif/Latin contrast needs careful Bengali pairing | Monospace can make Bengali labels visually awkward | Neutral sans-serif is the safest base for bilingual UI |
| Mobile behaviour | Strong editorial impact, but large type needs discipline | Dense labels and technical controls need simplification | Most predictable responsive hierarchy |
| Cross-role extensibility | Distinctive, but harder to sustain across operations-heavy portals | Powerful for labs/predictor, less welcoming as the whole institution | Strongest common foundation across student, teacher, guardian and admin |
| Main trade-off | Character versus compactness | Precision versus approachability | Systematic clarity versus visual distinctiveness |

## 3. Recommendation

**Provisional recommendation: C — Modern Global Institution.**

JMT is not one public marketing site. It is a multi-role learning and operating environment. C has the strongest balance across the six matched experiences and is the least likely to force teachers, guardians and administrators into a student-facing visual metaphor. Its task hierarchy also gives the best foundation for low-bandwidth mobile workflows and bilingual information density.

The trade-off is that C can become generic if it relies on colour and cards alone. Its identity must come from JMT's information architecture, disciplined type scale, academic content structure, distinctive but restrained graphic language and excellent workflow continuity—not decoration.

### Palette reassessment

C does **not** inherit the earlier navy/ivory/jade/copper palette. The coded C exploration now uses a cool neutral paper/white surface, graphite-blue text, mineral blue accent and pale blue-grey support surfaces. This is a new direction hypothesis, not a final brand approval.

### What the other directions do better

- A is the strongest alternative for public institutional storytelling and reading-led academic content.
- B is the strongest alternative for specialist lab, graph, predictor evidence and technical instrumentation.
- Neither is as balanced as a whole-product design system across the six matched tasks.

## 4. Decision boundary

This is a reasoned design recommendation, not a claim of measured superiority. No learner usability study or comparative task-time test has been run. The owner can inspect all three coded directions at `/design-lab` on the redesign branch. The C recommendation is provisional until owner review; no direction has been represented as owner-approved.

## 5. Remaining design acceptance work

- Browser screenshots and visual inspection at 320, 390, 768 and 1440 px.
- Real Android device checks, zoom, keyboard and screen-reader review.
- Full Bangla parity and Bengali font fallback verification on all six experiences.
- WCAG 2.2 AA contrast and focus audit.
- Matched-task evaluation with representative students and staff.
- Apply the selected direction to the full route system only after those checks and the source/permission reconciliation gates.
