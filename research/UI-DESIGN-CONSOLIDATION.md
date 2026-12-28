# UI Design — R09 consolidation and organizational review

STATUS: APPROVED AND INTEGRATED — operator approved R09 authoritative integration 2026-12-27. Historical review below retains original proposal wording; current governing specialist documents are [UI Design Method](../ui/UI-DESIGN-METHOD.md) and [Selectable Foundations](../ui/UI-FOUNDATIONS.md).
DATE: 2026-12-27
SOURCE: [UI design research](UI-DESIGN-RESEARCH.md), [retained experiments](README.md), existing [development principles](../principles/app-development-principles.md) v3.5 and [lifecycle](../planning/ai-project-planning-instructions.md) v2.2.
SCOPE: AI-facing reusable design knowledge, applicable to new and existing applications. No production changes, governing changes or automatic adoption authorized by this document.

## 1. Organizational decision for approval

Retain four logical resources, but avoid four overlapping authoritative documents. Recommended final routing:

| Resource | Proposed home | Authority and responsibility |
|---|---|---|
| UI/UX design principles | `ui/UI-DESIGN-METHOD.md`, part I | Specialist design judgments; subordinate to core principles and approved project direction |
| AI-directed design methodology | Same document, part II | Execution decisions and human consultation; uses, does not replace, existing lifecycle |
| Selectable design foundations | `ui/UI-FOUNDATIONS.md` | Activity and identity options, reference examples; not compulsory layouts |
| Research/reference library | Existing research record, index and fixtures | Evidence, methods, limits, reusable reference implementations; not a parallel authority |

This proposal supplies the reviewable contents of both proposed specialist documents below. On approval, split by responsibility once, migrate the content rather than duplicate it; retain this review and existing historical evidence. Keep `START-HERE.md` and `MODULE-INDEX.md` as discovery routes, not copies. Add concise links at appropriate core/lifecycle locations (proposed §6). Do not establish a second Goal Box, Foundation, Continuity, framework, required design questionnaire or mandatory human review for routine increments.

### Authority model

Use current explicit operator instructions, approved project Goal Box/amendments, Foundation and core development principles in their existing precedence. Specialist UI guidance refines design within that authority; it cannot override data safety, approved behavior, project scope, verification, reasoning-efficient execution, deployment or other governing requirements. Research evidence informs judgment; it neither grants production authorization nor sets universal rules. In this proposal **MUST** denotes a proposed operational obligation (subject to existing authority), **SHOULD** a strong context-sensitive default, and **MAY** an option. No requirement to use a specific visual style, framework, rendering technique or menu architecture.

## 2. Proposed UI/UX specialist principles (part I)

Aim: a dependable, purposeful experience with visual and experiential individuality. Reuse behavior; adapt the experience. Aesthetics, clarity and function are interdependent, not independent passes. Six umbrellas absorb accepted findings; the terms below are decision aids, not separately enforced checklists.

### P1 — Purpose and attention
Design for the human activity and desired experience, not a collection of features. Assign semantic importance to information/actions: primary focus, immediate context, supporting information, peripheral; update these roles when activity genuinely changes. Protect what the person needs to understand and act. For utilities, reduce mental effort and friction; for creative tools, prioritize the subject and meaningful experimentation; for games, remove interface obstruction without removing meaningful decisions, discovery, challenge or participation. Simplicity means ease, not emptiness. Functional Visual Richness permits graphics, meaningful indicators, typography and surfaces when they clarify or enrich. Contextual Importance means adapt without diminishing a necessary anchor (e.g., the map in E02). Purpose-Adjusted Engagement: choose the simplest sufficiently meaningful representation, not minimal or graphical by default.

### P2 — Composition and organization
Composition before components: relate activities, objects and priorities spatially, then choose controls. Organize by human tasks/relationships, not file names or code modules. Organizational Economy: use the fewest meaningful groupings that preserve discovery and clarity; consolidate before subdividing. Maintain relevant visibility, clear hierarchy, readable data and purpose-adjusted density. Navigation may be parallel, hierarchical, spatial, contextual, sequential or mixed. A stable layout, adaptive activity-aware layout or hybrid preserving a primary anchor can all be appropriate. Use available space, actual activity and touch needs rather than mechanically shrinking or using device-name breakpoints. Preserve orientation and selection; do not hide essential context to make adaptation look clever. Reassess the entire affected interface with each meaningful increment; don't merely append new items.

### P3 — Visual identity
Separate functional foundation from individual identity. Deliberately choose composition, typography, semantic and identity colors, materials, geometry, imagery, motion and personality. Use visual roles consistently (display, headings, body, control, data, annotations). Meanings such as danger, success, disabled, selected and primary action must remain unambiguous and not depend on color alone. Expressive materials, surfaces, coherent visual language, motion and optional sound MAY communicate personality, but protect contrast, readability and function. Identity may be refined, expressive or integrated experiential, not a quality ladder. Challenge default cards, pills, dashboards, badges, tiny type, monotonous spacing and purely decorative styling; familiar controls remain useful if purposefully chosen. Consistency within an app does not imply identical aesthetics across apps.

### P4 — Natural interaction
Make available actions discoverable and their effect predictable. Object-centered interaction MAY use direct graphical manipulation; choose abstract/native commands for simplicity or precision when better. Graphical Interaction Legibility: graphics should explain subject/state and clearly indicate actions, not demand trial and error. Functional Proportionality: equivalent opposing actions receive comparable prominence and reach unless their actual priority differs. Pair exploratory controls with precise alternatives where needed. Use touch-friendly spacing/targets, keyboard focus and semantic control names, non-gesture alternatives, no hover-only, color-only, sound-only or drag-only essentials. Contextual selection and state-aware actions should not remove legitimate choices; communicate unavailable conditions. Preserve meaningful gameplay/creative effort while removing needless navigation and uncertainty.

### P5 — Continuity and control
Preserve task location, selection, drafts, meaningful state, operator agency and recovery as applicable during navigation, recomposition, orientation and reload. Separate authoritative application state from interaction state, presentation preferences and transient feedback; persist according to consequences, not indiscriminately. Protect data, identity, approved workflows and recovery checkpoints; prefer reversible routine actions and proportionate protective confirmation for destructive actions. Creative work requires a safe distinction between editable projects, snapshots/variations and finished exports; use non-destructive refinement and undo when justified. Scope offline/local persistence and backup by actual requirements under existing policy. Modernization protects value, not obsolete design: explicitly identify potentially beneficial behavior or architecture changes, propose them, obtain approval when consequential, and verify them separately.

### P6 — Communication and consistency
Make state, meaning, outcomes, limitations and next actions legible. Use intrinsic changes/local feedback for routine actions, salient signals for material changes, protective interruption only when justified. Use meaningful finite motion (acknowledgment, transition, mechanical action) or optional ambient atmosphere when it contributes; respect reduced motion, ensure static equivalent semantics, avoid unnecessary distraction. Distinguish currency, provenance, ownership and status of information; do not imply unavailable sync, access or automation. Establish predictable semantic behavior while allowing independent visual identity. Use proportionate verification: functional, responsive, accessible, experiential and performance/offline if required, separately classified. A successful isolated trial is not a general production guarantee.

## 3. Proposed AI-directed human-guided execution (part II)

The following decisions fit within the existing Goal Box → Foundation → meaningful increment → implementation → activation → verification → use/evaluation loop. They are not alternative gates. Operator owns intent and consequential choices; AI owns routine implementation and judgment.

### Entry and selection
- MUST retrieve task-relevant current project direction, continuity, prior decisions, relevant code and verification checkpoint; resolve conflict and actual source/data ownership. If missing record, reconstruct only verified information and ask for consequential gaps. Use approved existing design where still appropriate. Do not ask for information already available.
- Infer an **experience contract** (brief statement of dominant activities, desired feel, protected context, priorities and non-goals) from Goal Box and decisions. Recommend one or combined foundations by activity, then identity archetype(s) and rationale; render a meaningful contrast if subjective words are insufficient. A simple well-understood utility may need only one short line; a novel/game/creative project may warrant exploration. Do not classify by app title or impose one foundation everywhere.
- Consult only material unknowns: intended feel, interaction balance, priorities/visibility, tolerable interruption, gameplay meaning, privacy or lasting workflow consequences. Example: "When you adjust equipment, do you want a compact precise instrument or the feeling of operating machinery? Which matters most?" Ask what matters, not technical CSS choices. If choice is routine/reversible and known context resolves it, proceed and record material assumptions. If the issue changes approved direction, risk/data/workflow, material cost or identity or is subjective with meaningful alternatives, request decision before implementing that change. If conflicting preferences persist, prototype a bounded comparison or narrow scope. Approval is never inferred from silence.

### Foundation — Progressive Interface Realization
After Goal Box direction, collaborate on intended mature UI activities and functions, priorities, relationships, navigation, contexts, devices and visual identity. Plan for known and likely destination without committing every anticipated feature. A provisional living interface blueprint belongs in the existing Foundation (not a separate required file). Mark capabilities as committed, anticipated or exploratory; group by relationships provisionally, not premature permanent menu headings. Reserve seams/space when genuinely useful. MAY use labeled development-only placeholders, hidden planned functions or clearly intentional game discovery; no misleading dead action or feature commitment. Prefer a working current UI with flexible grouping over speculative empty scaffolding. Choose semantic roles, clear ownership, separable state/behavior/composition/presentation where useful, adjustable identity/role values, independent grouping and contextual actions; do not force a framework or gratuitous wrappers.

Document only durable, consequential decisions: experience contract, selected foundations, identity intent not obvious from source, important visual anchor and navigation/expansion relationships, constraints/exclusions/recovery, and target-device acceptance. Source remains evidence of actual realization. Avoid repeating obvious styles in text (E05). Example compact record:

    Foundation: personal command environment + digital instrument (capture)
    Experience: calm, immediate next actions; forward look visible without competing
    Identity: quiet editorial; warm paper, readable data; semantic urgency independent
    Anchors: Today and current task context; preserve selection/draft on source navigation
    Expansion: planned recurring tasks and review; provisional category, no dead controls
    Targets: phone/iPad both orientations; local-first per existing contract
    Protected: task data and current source rules; proposed direct completion separate approval

### Every meaningful increment — Evolutionary Interface Design
MUST re-ground in actual implementation and existing accepted experience; assess affected activity priorities, relationships, categories, discoverability, context, density, identity, device layout and workflow. Determine if the new requirement should extend, group, promote, contextualize or recompose existing regions. Keep organization proportional; avoid automatic append, buried features, inflated highlight and unnecessary categories. Choose lowest disruptive adequate response:
- **Local integration:** existing structure still fits; extend it consistently.
- **Structural refinement:** revise grouping, priority, navigation or composition where new/changed functions warrant.
- **Experiential recomposition:** material change to experience/behavior; present proposals, expected benefit, tradeoffs, protected invariants, recovery and verify plan, seek consequential approval before change.
Reassess actual need; no gratuitous redesign, no forced global sweep of unrelated screens. Preserve prior working value and identity unless reason to change. Implement within approved meaningful slice; record material decisions and any changed durable contract in existing project records.

### Existing-app modernization branch
Inspect actual UX (representative user paths, friction, screen usage, current visual priorities), source/state/coupling and existing constraints first. Protect meaningful behavior/data and rollback. Recommend foundation/identity consistent or intentionally revised, explain why; separate visual recomposition, interaction improvements and underlying functional/data/mechanical proposals. Compare equivalent mechanics when isolating presentation effects, but never rule out better workflows. Show benefit and tradeoffs; request approval for consequential functional changes, implement independently verifiable increments; check nearby regressions, actual devices and operator experience. Do not automatically retrofit previously built applications.

### Lightweight construction and verification
- Pick smallest suitable technology for intended mature experience. Semantic HTML/native controls for data and actions; CSS for layout, material and transitions; SVG for scalable maps/instruments/objects; Canvas for demanding scenes; raster/WebP for detailed imagery; JS owns behavior. Combine native technologies deliberately; use existing graphics guides and modules, no default framework. Separate state validation from visual representation; adjustable semantic and identity values; composable regions where useful. Reuse engineering without fixing appearance. Performance, accessibility, offline and resource requirements follow project-specific contracts. Do not use different storage per visual mode unless intentionally separate projects.
- Define experiential question and evidence before building, consistent with existing verification lifecycle. Compare realistic alternatives with equivalent mechanics/data/precision/outcomes unless intentionally testing behavior; never artificially weaken baseline. Verify new paths, adjacent regressions, interruption/recovery, meaningful constraints, selection/drafts, responsive behavior and orientation, semantic/keyboard/touch alternatives, resource/performance/offline where applicable. Include actual Safari and actual device checks where required. Use bounded quantitative measures under documented conditions; do not equate desktop CSS viewports with physical devices, test counts with quality, measured latency with subjective usability, or screenshots with complete functional coverage.
- Record implemented/deployed/verified/used/evaluated separately; report failures, anomalies, untested scope, actual operator feedback and conditional inference. Ask focused human evaluation on the real activity, not generic thumbs up. Decide keep/refine/remove; revisit foundation or goal only where evidence changes durable direction. Record concise accepted intent in Foundation/continuity; reusable lesson, recipe, pattern, extracted component or reference implementation in Library following evidence/promotion rules. No speculative catalog or automatic module promotion.

## 4. Proposed selectable foundation catalog

Select by dominant activity; mix across activities, not by software label. These are starting patterns with representative evaluation questions, not presets or mandated screen arrangements. Foundation A–H preserve R03–R05 accepted taxonomy.

| ID / foundation | Dominant activity and primary focus | Supporting regions, interaction and evaluation |
|---|---|---|
| A — Digital Instrument | Measure, calculate, record, control, or follow procedure; immediate value/action | Clear primary control, current state/units, relevant bounds, proportional feedback, optional precise details. Is frequent action reliably easy with low error? |
| B — Personal Command Environment | Capture, plan, complete, review; attention and mental offloading | Immediate/forward/reference awareness, distinct urgency vs incompletion, context-preserving source actions. Can the user quickly see and act on what matters? E06 is a bounded reference. |
| C — Situational Awareness Environment | Organizational coordination, accountability, comparison | Structured records, related people/tasks/context, shared status and currency/provenance; truthful storage/sync. Can the user understand relationships and know what is current? |
| D — Creative Workbench | Create/refine/evaluate/deliver; subject or desired result | Subject-first when useful, explicit selection/contextual inspector, tools, optional layers/timeline/history/assets, precise + exploratory controls, non-destructive variations, distinct editable save/export. All-properties when multi-object comparison matters. Does experimentation remain enjoyable and recoverable? E07. |
| E — Living Activity Environment | Casual/idle participation, growth, discovery and progress | Engaging world/objects, contextual management, proportionate return summaries, atmosphere; preserve rewarding activity, don't add tedious UI effort. |
| F — Strategic Command Environment | Geography, connected information, decisions/consequences | Preserve map or strategic anchor, context panels/comparison, legible tradeoffs and intentional uncertainty, thematic advisors; avoid unnecessary subdivisions. Can the player reason about decisions? E02 warns against shrinking primary context. |
| G — Inhabited World | Exploration, narrative, equipment, character/world interactions | Coherent locations, narrative context and hands-on varied mechanics, visible outcomes; diegetic, spatial, non-diegetic or meta representation where apt. Is participation meaningful and discoverable? E03/03b. |
| H — Contemplative Play Environment | Focused puzzle, relaxation, deliberate challenge | Preserve play surface, appropriate pacing, optional support/hints/sound, proportionate feedback. Does the interface sustain focus without extraneous interruption? |

Games distinguish world interaction, interpretation (status/context/guidance/decisions) and player support (settings/save/accessibility); not every control must exist in fiction. Creativity distinguishes object creation, configuration and outcome evaluation; media-specific workspace representations allowed. None of the eight foundations is certified as a universal app template.

### Individual identity selection

Choose separately from foundation. Combine/refine, and deliberately vary visual roles and experiential character. Examples are illustrative, not mandatory palettes or copies.

| Archetype | Possible identity intent |
|---|---|
| Quiet editorial | Paper-like surfaces, restrained type hierarchy, calm planning/readability |
| Precision instrument | Clear units/state, technical typography, calibrated indicators |
| Historical craft | Warm crafted material, tactile surfaces, period-inspired forms |
| Cozy handcrafted | Soft shapes, warm illustration and gentle feedback |
| Structured professional | Ordered records, clearly grouped information, reserved emphasis |
| Immersive cinematic | Scene-led focus, environmental cues and meaningful depth |
| Minimal functional | Sparse yet complete, obvious actions, strong information hierarchy |
| Modern workshop | Subject-led preview, material/engineering clarity, contextual tools |

For each selected identity consider composition, typography, color, materials, geometry, imagery, motion and personality to the extent consequential. Identity axes can mix (e.g. strategy + historical craft, instrument + precision, planner + quiet editorial, creative workbench + modern workshop). Never imply a historical texture alone constitutes an identity. Protect semantic status independent of palette. Use harmonized product family when intentional. Default to compact documentation only when intent is not clear from source or approved records.

### Reference construction toolbox

Use evidence-backed examples rather than required components: navigation shells, context inspectors, actions, displays, feedback, workspaces, data entry, graphical manipulation with explicit paired controls, environmental objects, dialogue, progression and recovery. Material recipe when applicable: base, edges, lighting, texture, structural detail, legible content and adjustable parameters. Consult [graphics guidance](../graphics/START-HERE.md) for implementation. Reusable resources should specify purpose, input/output, behavior contract, representations, identity hooks, dependencies, failure conditions, verification and evidence status; extract only demonstrated useful pieces.

## 5. Evidence-to-guidance crosswalk (retain limits)

| Experiment | Actual operator finding | Implication and limit |
|---|---|---|
| [E01](ui-lab/README.md) | Distinct same-behavior identities felt like different apps; historical and precision easier to read than minimal; tested functions worked | Visual richness and identity independence plausible; no universal style ranking |
| [E01b](ui-lab/e01b/README.md) | B evolutionary reassessment most consistent, useful categories without excess subdivision | Reassess each increment; Foundation brainstorming remains provisional, not proof of model C or effort savings; sequential source checkpoints vs runtime simulation distinguished |
| [E02](ui-lab/e02/README.md) | Conventional A preferred for larger map; B useful elsewhere | Preserve critical visual anchor; no blanket adaptive-layout mandate; hybrid untested |
| [E03](ui-lab/e03/README.md) / [E03b](ui-lab/e03b/README.md) | A intuitive, B engaging but unbalanced; C both most intuitive and engaging; A when simplicity matters | Explicit proportionate graphical controls plus precise alternatives; no universal superiority |
| [E04](ui-lab/e04/README.md) | Animated C preferred; responsive, both orientations and tested offline worked; reduced motion looked like B | Meaningful finite motion with static equivalent; bounded browser timing anomalies retained, no generic performance or full offline/accessibility proof |
| [E05](ui-lab/e05/README.md) | Separate-session A/B virtually identical to operator, no discernible benefit of added identity guidance | Read existing source; retain compact intent beyond code only when material; no proven effort/fidelity advantage or quantitative equivalence |
| [E06](ui-lab/e06/README.md) | B preferred in every way; phone and iPad portrait and landscape tried | Source-grounded recomposition can improve perceived experience without changing mechanics; no production-wide or measured benefit claim |
| [E07](ui-lab/e07/README.md) | Both worked really well; B subject-first preferred | Subject focus/contextual tools as strong candidate; all-properties valid; no universal victory, export contents/device coverage not established |

All are bounded isolated research, with separate model/browser/device/experiential records; R01–R07 accepted directions include exploratory chat examples rather than independent device verification. No formal comprehensive accessibility audit, population/general preference proof, or production validation is implied. Operator acceptance supports project-specific guidance, not automatic promotion of individual patterns as proven production modules. This synthesis retains negative and equivocal results. See canonical records for counts, deployment, anomalies and exact coverage.

### Coverage trace
R01 → P1–P3/P6 (attention, composition, roles, color, materials, density, visual independence); R02 → P2/P4–P6 (object/nav/context/relevance/feedback/forgiveness/visibility/meaningful effort/physical awareness); R03 → P1/P2/P6 and A–C; R04 → P1/P4–P5 and D; R05 → P1/P4/P6 and E–H; R06 → P3 + identity selection and consultation; R07 → lightweight construction, reference toolbox, state/recovery and verification; progressive realization, evolution-ready construction and evolutionary reassessment → §3 Foundation/increment/modernization; R08 refinements → P1/P2/P4–P6 and §5. All accepted research concepts have an operational home; no competing rule list.

## 6. Proposed governing integration (NOT yet applied)

On explicit approval of promotion:
1. Create `ui/UI-DESIGN-METHOD.md` from §2–3 and `ui/UI-FOUNDATIONS.md` from §4, with status, version, scope/authority, compact cross-links, evidence references and stable headings. Keep original research and this review retained.
2. Core principles: add one short UI specialist paragraph/link under §6, invoking design judgment, consequential consultation, visual independence and proportional evolutionary reassessment; do not duplicate specialist content or change precedence. Bump version according to existing convention.
3. Canonical lifecycle: add UI route at Foundation and every meaningful increment plus experiential evaluation reference; avoid additional lifecycle stages/approvals. Bump version if edited.
4. Foundation Base: add conditional living interface blueprint (durable intent, selected foundation/identity, activity priorities/anchors, provisional grouping and known expansion, target fit). No additional required file. Keep Goal Box Base unchanged (already captures experience and known destination); Continuity Base unchanged (already owns material decisions, active increments and verification); only link when useful.
5. START-HERE and MODULE-INDEX: add problem-first UI routing and authority classification. Existing root/research portal links may advertise the specialist route after approval; keep evidence links/fixtures intact.
6. Verify diff scope, all relative links, authority clarity, original principle coverage/evidence restrictions and compatibility with existing core/lifecycle. Use dry-run scenarios below to check AI execution and consultation. No production application change or automatic retrofits. Promotion remains subject to approval of edited governing text; report verification separately from real project adoption.

### Dry-run acceptance scenarios for promotion review (analytical, not implementation tests)
- Simple tally counter: select A, derive identity if known, optimize primary tap; no forced blueprint complexity or new framework; check accidental taps/undo, real-device reach.
- Existing daily planner: select B, inspect source and use data; propose direct completion if genuinely beneficial, separate approval before altered source semantics; include stable data and source navigation regression, both orientations.
- Strategy map: select F, preserve map anchor, compare context panel and stable split; do not force activity-aware collapse; preserve decisions and gameplay effort.
- Asset workshop: select D, expose current subject, selected part and precision controls, safe variation/editable persistence/finished export; all-properties alternative for comparison.
- New mid-development feature changes priorities: re-read actual interface; group/promote/recompose rather than append when appropriate, choose least disruption; no speculative placeholder or arbitrary extra category.
- New AI session with strong existing identity: read source; ask only genuine gaps, retain compact intent beyond code; no extensive identity record by default.

**Decision requested:** Approve the proposed two specialist documents, six umbrella principles, eight selectable foundations/identity catalog and minimal integration plan, or identify revisions. No authoritative documents changed yet. After approval, implement integration as separately verifiable increment; then consider applying it to one existing app/new increment with project-specific approval and actual evaluation.

## R09 integration record — 2026-12-27

Operator approved authoritative integration following review. The canonical specialist sources are [UI Design Method v1.0](../ui/UI-DESIGN-METHOD.md) and [UI Foundations v1.0](../ui/UI-FOUNDATIONS.md). The historical proposal above remains preserved for rationale; read the canonical files for current instructions. Core v3.6, lifecycle v2.3 and Foundation Base v3.2 integrate UI through minimal additions; START-HERE, module index and portal route to them. Goal Box Base and Continuity Base unchanged. No production app, runtime, lab fixture, privacy or deployment setting changed.

### Analytical dry-run review (not new app/device tests)

| Scenario | Review outcome |
|---|---|
| Simple tally | A digital instrument; small experience statement; primary tap prioritized; no unnecessary framework/record, verify reach and reversal where applicable. Method admits local integration. |
| Existing planner | B personal command; inspect source and scope, preserve data and source navigation; direct completion is a separate consequential proposal, not silently added. |
| Strategy map | F strategic command; critical map anchor protected by P1/P2; stable, adaptive or hybrid selected for purpose; preserve gameplay meaning. |
| Asset editor | D creative workbench; subject/context/precision plus safe history, editable persistence vs export; all-properties alternative remains available. |
| Mid-development new feature | Foundation provisional grouping and current source reassessment determine local extension, grouping/promotion or approved recomposition; no default append or forced subdivision. |
| Fresh AI session, established style | Source + approved records first; consult only material uncertainty; no lengthy identity record if intent is already clear. |

Reviewed all six scenarios against current specialist text and lifecycle links. These are document-level decision traces, not independent AI-session trials, implementation or empirical outcomes. R09 static verification checked 45 newly introduced path references (all resolve), six principles, eight activity foundations, eight identities, unchanged lifecycle sequence, Goal Box/Continuity templates untouched, evidence exceptions retained, and doc/portal-only change scope. Target-application adoption still needs project-specific approval and evaluation.
