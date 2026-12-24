# JMT Academy — Feature Benchmark & Open-Source Reuse Matrix v1

**Task:** JMT-COMPLETE-PRODUCT-REDESIGN-002  
**Source basis:** Founder Project Constitution/FL-001, Best-in-Class Benchmark Standard, market-intelligence audit dated 1 Dec 2026, North Star, Learning OS roadmap, atomic acceptance backlog and virtual-lab open-source review.  
**Evidence labels:** First-party product evidence verifies vendor-described capability, not learning impact; independent research supports only the studied population/task; user-friction signals are anecdotal, not prevalence estimates; JMT source evidence must be tied to an exact branch/commit; hypotheses require direct user testing.

## 1. Permanent benchmark-before-build law

For every feature, including small interactions and operational workflows:

1. Research the strongest relevant local/international products and credible open-source/research alternatives.
2. Inspect actual workflows, not marketing alone.
3. Record strengths, weaknesses, user complaints, trade-offs, unknowns, licences and technical fit.
4. Define matched-task benchmarks and measurable acceptance criteria before design/build.
5. Design an original JMT solution.
6. Implement safely and incrementally, adopting mature open-source primitives when they fit.
7. Test against the same benchmark tasks.
8. Report wins, ties, losses and unknowns honestly.

“100x better” is an ambition, never a measured claim without comparable evidence. Do not clone competitor UI, branding, assets or proprietary content.

## 2. Bangladesh market references

| Reference | First-party capability signals recorded | Friction signals recorded | JMT opportunity / what to test |
|---|---|---|---|
| ACS / Apar's Classroom | HSC 2027/2028 subject/cohort catalogue; online/offline course packaging; chapter-wise exams; repeat attempts; live/recorded delivery; labs, scientific calculator, Class Snap, Focus Mode and community promoted | Public app reviews mention multi-click course access, unclear class start/access duration, desire for note annotation, and network issues blocking courses/slides. Anecdotal only. | Benchmark cohort → syllabus → course-cycle → lesson → assessment linkage; show teacher interaction, course duration and entitlement before payment; one-step resume/search; legal note annotation; interruption recovery. |
| 10 Minute School | Weekly live classes, recordings, homework, weekly tests, MCQ practice, question bank, model tests, doubt support, offline downloads and parent counselling | Individual reviews report recording failures, screenshot restrictions, logout on app switching, layout/rotation issues, storage burden and navigation instability. Anecdotal only. | Protect self-study/rest; robust recording resume, quality/speed controls and app-switch recovery; contextual doubt escalation; explicit access dates/download rules. |
| Shikho | Priority subjects, chapter progress, routine with live classes/exams, Explore, Continue Watching, Focus Hub and AI module | Reviews request search to find classes; other reviews mention unwanted sales calls/notifications, support and technical issues. Anecdotal only. | Search by subject/chapter/lesson/teacher/date; explain recommendation basis; separate marketing preferences from academic alerts; preserve student control. |

Local market synthesis: feature checklists alone will not differentiate JMT. The target is one coherent, student-controlled, evidence-backed Learning OS that connects cohort/syllabus, class, lesson, missed-work recovery, practice, revision, teacher feedback, tools and support. This is a product hypothesis to test through matched student walkthroughs, not a claim that all competitors fail to do it.

Official source candidates:
- ACS: https://app.aparsclassroom.bd/ and https://play.google.com/store/apps/details?id=com.asgshop.acs
- 10 Minute School: https://10minuteschool.com/en/ and https://play.google.com/store/apps/details?id=com.a10minuteschool.tenminuteschool
- Shikho: https://shikho.com/courses/hsc and https://play.google.com/store/apps/details?id=tech.shikho.android

## 3. International feature reference map

| JMT job | Reference | Useful observed pattern | Trade-off / caution | JMT adaptation and matched task |
|---|---|---|---|---|
| Student Today / next action | Khan Academy Reimagined Learning Queue; Duolingo Teaching Method | Daily/weekly/unit missions; path and list views; overdue work remains visible; guided progression and appropriate challenge | Khan queue is mainly teacher-assigned work; Duolingo mechanics/branding must not be copied | Student finds the most useful next action, understands why, opens it directly, reschedules safely and sees evidence change |
| Personal planner | MyStudyLife; Khan Academy Missions | Rotating/block timetables, tasks, exams, reminders, calendar views, work ordering | Manual-entry burden; plan/feature limits vary by tier | Merge school/college, tuition, JMT class, exam, assignment, self-study and rest; test plan creation and disruption recovery |
| AI Teacher | Khanmigo and research-based tutoring | Hints-first coaching, structured learning history, stepwise support | AI access is not proof of learning gain; independent outcomes may be modest/mixed | Bilingual syllabus-grounded tutor in lesson/practice flow; test correctness, source grounding, transfer and teacher escalation |
| Exam Predictor | Official exam corpora; educational measurement and temporal validation | Provenance, syllabus version, chronological holdouts, leakage prevention, calibrated uncertainty | No validated direct competitor for exact Bangladesh board-paper prediction found | Revision-priority forecasting with back-tests; never guarantee exact questions |
| Virtual labs | PhET; GeoGebra; Labster (commercial reference) | Inquiry, interactivity, multiple representations, visible mental models, immediate feedback | Simulation is not a physical lab; licensing and scientific validity vary | Bangladesh curriculum-mapped, teacher-reviewed labs with evidence, graphs, notebooks and practical assessment |
| Community | Ed Discussion; Piazza; ClassDojo portfolios | Threaded Q&A, anonymous questions, LaTeX/image annotation, instructor endorsement, moderated family visibility | Moderation burden, privacy risks, popularity bias, notification overload | Small curriculum-linked doubt/notes community with teacher-verified answers and anti-abuse controls |
| Assessment | Gradescope; Canvas New Quizzes; Moodle Quiz; PrairieLearn | Rubric workflows, regrade requests, item banks, moderation, accommodations and item analysis | Some question types have accessibility gaps; plan constraints vary | Source-linked Bengali/math/science question bank, written work, teacher moderation and auditable feedback |
| Academic toolkit | GeoGebra; Desmos; Replit | Visual mathematics, graphing, code editor/preview workflows | Sandboxes require isolation; generic tools lack JMT syllabus context | Contextual tools linked to lessons and explanations; isolate untrusted code from app server/data/secrets |
| Live classes | BigBlueButton; Zoom Education | Whiteboard, polls, breakout rooms, hand-raise, shared notes and participation signals | Video infrastructure, concurrency, storage and support cost | Begin with provider-neutral class links/recordings; integrate deeper only after cost/reliability benchmarking |
| Teacher workspace | Google Classroom; Canvas; Gradescope | Review queues, comment banks, media feedback, rubrics and regrade workflows | Role/course models and plan boundaries vary | Batch-scoped queues, feedback history, intervention signals and safe authoring studio |
| Guardian workspace | Canvas Observer; ClassDojo | Relationship-linked read-only view; teacher approval before family-visible student work | Privacy and family permissions vary by institution/age | Guardian scope based on verified relationship, consent and explicit data categories |
| Admin/finance | Moodle roles; bKash and Bangladesh PSP APIs | Role scopes, review queues, provider-side verification and decision history | Providers require onboarding, contracts/credentials; manual proof is not a gateway | Bangladesh-specific finance operations with maker-checker, reconciliation and clear manual-vs-automated states |

Reference sources:
- Khan Academy: https://support.khanacademy.org/hc/en-us/articles/38555649696397-How-is-a-student-s-learning-queue-organized-on-Khan-Academy-reimagined
- Duolingo: https://blog.duolingo.com/duolingo-teaching-method/ and https://handbook.duolingo.com/
- MyStudyLife: https://care.mystudylife.com/en/articles/9502657-how-to-use-msl and https://mystudylife.com/faq/
- Moodle: https://docs.moodle.org/405/en/Quiz_activity and https://docs.moodle.org/500/en/Assignment_activity
- Google Classroom: https://support.google.com/edu/classroom/answer/6388136
- Canvas: https://community.instructure.com/en/instructure/kb/articles/662734-what-is-the-observer-role
- Gradescope: https://guides.gradescope.com/hc/en-us/articles/22249389005709-Grading-submissions-with-rubrics
- PhET: https://phet.colorado.edu/en/about
- GeoGebra: https://help.geogebra.org/hc/en-us/articles/15294353125533-Teachers-Using-GeoGebra-Math-Practice-in-class
- BigBlueButton: https://bigbluebutton.org/features/
- Ed Discussion: https://teachingcommons.stanford.edu/resources/learning-technology/ed-discussion
- bKash Create Payment API: https://developer.bka.sh/docs/create-payment-1
- SSLCOMMERZ: https://developer.sslcommerz.com/doc/v4/
- shurjoPay: https://shurjopay.com.bd/frontend-developers/direct-integration-with-api

## 4. Open-source reuse register

| Project | Licence / evidence | Decision | Reuse boundary |
|---|---|---|---|
| BN Lab Simulations | MIT; licence and notices reviewed in PR #42 research | Adopt selectively | Adapt double-pendulum equations/RK4 approach only; JMT owns typed SI model, bounds, renderer, mobile controls and regression tests |
| myPhysicsLab | Apache-2.0; documented build expects TypeScript, esbuild, Perl and GNU Make | Reference, do not import wholesale | Evaluate individual future models only after scoped source/licence/test/mobile review |
| VChemLab | MIT; static monolithic HTML/CSS/JS, localStorage progress | Reference, do not import wholesale | Use experiment catalogue/apparatus pedagogy; its local progress model does not replace server-authoritative JMT access/teacher/audit workflows |
| Virtual Microscope | No root licence found in reviewed repository | Do not copy | Interaction ideas only; no code, specimen images or assets without verified rights |
| Virtual lab protocol simulation | LGPL-3.0 code / CC-BY-4.0 content | Do not import yet | Revisit only after distribution and content-attribution compliance review |
| PhET | Open-source simulations, licence must be checked per asset/embedding context | Evaluate for embed/adaptation | Preserve attribution; validate curriculum fit, mobile, accessibility and data integration |
| Moodle / Open edX | Open-source LMS ecosystems | Architecture/reference evaluation, not assumed replacement | Compare operational fit and integration cost before considering any adoption |
| BigBlueButton | Open-source conferencing | Evaluate as self-hostable live-class option | Verify hosting, bandwidth, concurrency, recording, support and operations before production |
| H5P | Open-source interactive content ecosystem | Evaluate for reusable interactive lessons | Verify content portability, accessibility, authoring and Next.js integration |

General rule: adopt mature free/open-source components when they materially solve the need. Verify active maintenance, licence, security, accessibility, mobile support, data portability and integration fit. Do not rewrite solved primitives or import a whole application whose architecture conflicts with JMT. Credit licences in source/technical docs, not with unnecessary public-facing credits.

## 5. Evidence and measurement rubric

Before implementation, define one matched task and baseline per feature. Measure:
- Student UX: task completion, time to first useful study action, lesson continuation after interruption, catch-up success, comprehension and reported clarity—not time-on-site.
- Learning: retrieval/practice performance, retention interval, curriculum coverage and validated assessment outcomes; separate activity from mastery.
- Teacher/admin: handling time, unresolved queue, correction rate, data completeness and permission errors.
- Payment: verified completion, duplicate/false-positive rate, reconciliation exceptions, refunds and settlement match; redirect or uploaded screenshot is not proof.
- Live class: successful joins, audio/video reliability, moderation, recording integrity, device compatibility and bandwidth resilience.
- Accessibility: WCAG 2.2 AA minimum plus keyboard, screen reader, zoom, contrast and touch scenarios.
- Research quality: sample size, dates, device/network mix, exclusions, uncertainty and confounders.

A UI mockup, route, database table or source-regex test alone does not pass a feature. Each module needs functional, authorization, abuse, accessibility, performance and retention tests plus usable empty/loading/error/offline states.

## 6. Research gaps to resolve before claiming a benchmark win

- Conduct matched-task walkthroughs of ACS, 10 Minute School and Shikho on course selection, lesson resume, search, planner, practice, doubt help and payment/access clarity.
- Verify current feature availability, country constraints, plan boundaries and release dates from first-party sources; the 1 Dec 2026 audit is a starting snapshot, not permanent truth.
- Evaluate AI tutor/predictor against independent subject-teacher-reviewed test sets, not vendor claims alone.
- Validate PhET/GeoGebra/lab models against curriculum and subject experts.
- Verify Bangladesh merchant onboarding, API, settlement and official country/product availability before selecting any payment provider. Google Pay receiving is an explicit product requirement but still requires country/product/merchant clarification.
- Test low-cost Android and weak-network journeys with real Bangladesh students/teachers/guardians before declaring major modules ready.


## 7. Additional platform-level open-source candidates and licence gates

- **Moodle** — GPL-3.0. Strong role/activity/gradebook/localisation reference and mature LMS, but its PHP platform is not a drop-in Next.js component. Evaluate only if a separately justified integration or reuse path emerges.
- **Open edX** — AGPLv3 core plus Apache-licensed components. Strong Studio/LMS separation, modular courses, assessment, analytics and APIs; substantial operational and licence review required before adoption.
- **H5P** — licensing is generally MIT for core code, but individual content libraries/components have caveats. Check the exact library licence and host integration before use.
- **JupyterLite** — BSD-3-Clause; candidate for browser-contained notebook execution through WebAssembly. It is not a server-side C/SQL sandbox and does not replace isolation for other untrusted execution.
- **PhET regular HTML simulations** — the reviewed licence is CC BY-NC 4.0. Do not embed/adapt in a paid/commercial JMT product without obtaining the required commercial licence or confirming a separate permitted asset. “Open source/free” does not mean commercial reuse is allowed.
- **GeoGebra / Desmos** — valuable maths/graphing references; do not assume their products, embeddable components or assets are open-source. Verify exact licence, embedding terms, account/data handling and commercial use before adoption.
- **Replit** — product workflow reference, not a default open-source dependency. A hosted third-party sandbox may introduce cost, student-data and vendor-dependency constraints; compare self-hostable alternatives.

A dependency decision must record exact repository/version, licence file, transitive notices, maintenance/security posture, accessibility, mobile behavior, data portability, hosting/operational cost and the specific JMT problem solved. Do not adopt a product merely because it is popular or described as open-source.


## 2026-12-21 focused research update — academic productivity toolkit

| JMT job | Reference checked | Verified pattern / technical fit | Decision for JMT |
|---|---|---|---|
| Integrated scientific mathematics | GeoGebra Calculator Suite official help centre | Linked algebra, graphics, tools, table and CAS views; supports graphing, equations, derivatives/integrals, geometry, 3D and probability. | Use as a mature external destination for advanced work until exact embedding/licensing is approved; do not reproduce its engine. |
| Expression-first graphing | Desmos Graphing Calculator official user guide | Expression list + graph canvas; points, equations, tables and keyboard shortcuts; dedicated accessibility guidance. | Use as an external specialist hand-off; adopt keyboard-first expression workflows in any future first-party graph experience. |
| Embeddable open-source graphing | JSXGraph official site and GitHub | Browser-side interactive geometry/plotting; SVG/canvas, touch, ARIA authoring; dual LGPL/MIT licensing. | Future candidate after dependency-policy clearance, release/security audit, client-only Next.js proof and MIT-compatible distribution decision. |
| Numerical/expression engine | Math.js official download/licence page | Browser-capable math library under Apache 2.0. | Future candidate after parser allowlisting, complexity/precision testing and dependency-policy clearance. Never pass arbitrary learner text to `eval`/Function. |
| Focus workflow | FocusTimer open-source project | Low-interaction Pomodoro approach; keyboard shortcuts and focus/break cycles. | JMT uses a minimal local timer first; defer analytics, alarms and persistence until product/privacy needs are specified. |

First-party sources checked on 21 Dec 2026:
- GeoGebra Calculator Suite: https://help.geogebra.org/hc/en-us/articles/8379325433629-Calculator-Suite
- GeoGebra licensing/download: https://www.geogebra.org/download?lang=en (free for non-commercial use; commercial use requires separate licensing).
- Desmos user guide: https://help.desmos.com/hc/en-us/articles/202529279-Desmos-Graphing-Calculator-User-Guide
- Desmos accessibility: https://help.desmos.com/hc/en-us/articles/4404860698253-Introduction-to-Accessibility-Features
- JSXGraph: https://jsxgraph.org/ and https://github.com/jsxgraph/jsxgraph
- Math.js: https://mathjs.org/download.html
- FocusTimer: https://github.com/focustimerhq/FocusTimer

This is a first-party capability and licensing review, not a comparative usability study. The external tools have not been embedded or user-tested in JMT. The exact tool choice and any commercial embedding remain subject to licence, terms, security and product-fit review. See `docs/research/JMT_PRODUCTIVITY_TOOLKIT_RESEARCH_2026-12-21.md` for the implementation decision and acceptance checks.


## 2026-12-21 focused research update — virtual lab / projectile motion

| JMT job | Reference checked | Verified pattern / technical fit | Decision for JMT |
|---|---|---|---|
| Projectile motion teaching model | OpenStax University Physics Vol. 1 §4.3 and OpenStax Physics §5.3 | Separates horizontal and vertical motion; derives same-height time of flight, range and maximum height; explicitly bounds the ideal equations to the no-drag, same-height case. | Use the equations as an independently derived no-drag reference. Keep the plotted drag-enabled trajectory as a separate RK4 numerical result; expose units and assumptions. |
| Interactive science learning reference | PhET official simulations and licensing | Strong simulation pedagogy, but regular HTML simulations are CC BY-NC 4.0; PhET explicitly identifies paid/subscription products as commercial use requiring a commercial licence. PhET-iO is separately licensed. | Research reference only; no embed, redistribution, screenshot or brand reuse without a suitable commercial licence. |
| Browser math/graph primitive | JSXGraph official project/GitHub | Browser-side plotting and geometry; touch and ARIA authoring support; dual MIT/LGPL licence. | Do not add for this projectile plot; use SVG and semantic text in the current dependency-restricted slice. Reassess for a future graphing toolkit. |
| Multi-subject computational experiments | Molecular Workbench / Concord Consortium | MIT-licensed source and broad computational science activities; hosted service has separate terms and commercial use requires written agreement. | Candidate for future lab-content research, not a direct hosted-service dependency. Review model accuracy and embed terms per activity. |

First-party and technical sources:
- OpenStax University Physics §4.3: https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion
- OpenStax Physics §5.3: https://openstax.org/books/physics/pages/5-3-projectile-motion
- PhET licensing: https://phet.colorado.edu/en/licensing/
- JSXGraph: https://jsxgraph.org/ and https://github.com/jsxgraph/jsxgraph
- Molecular Workbench: https://mw.concord.org/nextgen/

Implementation decision: a second Physics sub-experiment uses the existing Physics subject/course completion contract. The bounded model is placed in `components/**` because the active task capsule prohibits `lib/**` changes. It uses SI units, RK4 integration, optional quadratic drag with constant air density and fixed area, a ground-impact interpolation, finite-value guards and bounded parameter/time limits. The student UI compares that result with the ideal same-height/no-drag formula, provides Bangla/English controls and a text alternative for the SVG trajectory. No new dependency, server template ID, RPC parameter, migration or entitlement path was introduced.

This is a source and implementation review, not scientific sign-off or a matched-task usability study. The simulation still requires Physics teacher review, independent domain validation, browser/mobile inspection and accessibility review before production acceptance. See `docs/research/JMT_VIRTUAL_LABS_RESEARCH_2026-12-21.md`.


## 2026-12-21 mandatory design-quality research update

| Design concern | Primary reference checked | Verified guidance | JMT rule |
|---|---|---|---|
| Material hierarchy / Liquid Glass | Apple HIG Materials and Adopting Liquid Glass | Liquid Glass is a distinct functional layer for controls/navigation; Apple advises against using it in the content layer and recommends restraint. Standard materials remain appropriate for content surfaces. | Use only where functional layering improves navigation/control clarity. CSS blur alone is not Liquid Glass. Any web version is Liquid Glass-inspired, not native Apple Liquid Glass. Test fallback, contrast, reduced transparency/motion and performance. |
| Responsive/adaptive layout | Material Design 3 adaptive design principles | Adaptive experiences change structure and panes with device/context, rather than merely scaling one layout. | Design deliberate mobile, tablet and desktop information architecture; do not shrink desktop layouts. |
| Accessibility | W3C WCAG 2.2 and WAI Target Size (Minimum) | WCAG 2.2 AA includes contrast and target-size requirements; automated checks do not prove full conformance. | Target WCAG 2.2 AA, with manual keyboard, focus, screen-reader, zoom, reflow, target spacing and reduced-motion review. JMT's 44px target is a design goal above the WCAG minimum where practical. |
| Runtime performance | web.dev Core Web Vitals | LCP, INP and CLS measure loading, interaction responsiveness and visual stability. | Measure real/lab performance; do not let blur layers, oversized media, layout shifts or unnecessary client code undermine low-end Android and weak-network use. |

First-party sources checked 21 Dec 2026:
- Apple HIG Materials: https://developer.apple.com/design/human-interface-guidelines/materials
- Apple Adopting Liquid Glass: https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass
- Material Design 3 adaptive design: https://m3.material.io/foundations/layout/applying-layout/window-size-classes
- W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/
- WAI Target Size (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- web.dev Core Web Vitals: https://web.dev/articles/vitals

This is a standards review, not proof that JMT currently conforms or performs well. See `docs/JMT_PRODUCT_DESIGN_QUALITY_STANDARD_V1.md` for mandatory implementation and acceptance gates.


## 2026-12-24 payment-acceptance source check

This is a dated first-party source update, not evidence that JMT has been onboarded or integrated.

| Method | Current source finding | Product consequence | Status |
|---|---|---|---|
| Google Pay / Google Wallet | Google's country list includes Bangladesh for online or in-app payments at participating websites/apps. Its Bangladesh Wallet page separately confirms the Wallet app and contactless payments. Neither statement establishes that JMT can receive merchant payments, that a particular Bangladesh bank/card is eligible for an online checkout, or that a Google Pay merchant settlement flow is available to this academy. | Keep the method behind a provider-availability decision and a verified merchant/acquirer contract. Do not present it as a currently usable JMT receiving method or substitute contactless consumer wallet availability for online merchant acceptance. | Requires product/provider clarification; integration pending. |
| bKash Merchant / online business | bKash's first-party business pages explicitly describe merchant acceptance, online payment gateway/API products and education-related fee collection. The merchant application asks for business identity and supporting information; actual eligibility, product scope, commercial terms and credentials still require direct onboarding. | Design a provider-neutral checkout and finance workflow, then integrate only after JMT's legal/business eligibility and merchant/API access are confirmed. Personal-wallet transfers are not equivalent to merchant gateway acceptance. | Integration pending; merchant onboarding required. |

First-party references:
- Google Pay participating online/in-app country list: https://support.google.com/googlepay/answer/12429287
- Google Wallet Bangladesh availability: https://support.google.com/wallet/answer/12060037?co=ADWORDS.BillingCountryCode%3DBD
- Google Wallet supported Bangladesh payment methods: https://support.google.com/wallet/answer/12059326?co=GENIE.CountryCode%3DBD
- bKash Business and education-fee collection: https://www.bkash.com/en/business
- bKash Merchant onboarding: https://www.bkash.com/index.php/en/business/merchant
- bKash Online Business: https://www.bkash.com/en/business/online-business

No credentials, provider activation, payment code, production data or financial state were changed. This update must not be read as a live-integration claim.
