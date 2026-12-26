# App Development Principles and Methods
VERSION: 3.5
SOURCE: App Development Principles v3.0 (2026-10-23); approved ML02 authority and ML03 lifecycle; [Space Enterprise development lesson](../lessons/purpose-driven-development.md) and operator-approved refinements.
STATUS: APPROVED — 2026-12-22 (reasoning-efficient execution and escalation; preserves December 16 purpose-driven refinements).
LIFECYCLE: [AI Project Planning Instructions](../planning/ai-project-planning-instructions.md)
LIBRARY_OPERATIONS: [START-HERE](../START-HERE.md)

**Purpose:** Make dependable, useful personal browser applications and enjoyable games with minimal operator friction. This is the short cross-project authority; project-approved decisions govern their own project. Specialist references apply only when relevant.

## 1. Authority and collaboration
- **Human directs outcomes; AI owns routine technical execution.** The human defines the desired experience, evaluates real use, and approves material changes to goals, scope, risk, dependencies, data policy, and cross-project standards. The AI investigates, recommends, implements within authorization, verifies, and reports honestly. Do not request technical choices the AI can responsibly make without changing the outcome.
- **Priority:** current explicit human instruction → approved project Goal Box and amendments → approved Foundation → this core guide → relevant specialist guidance and Module Library evidence. When a real conflict affects a decision, identify it and request resolution; do not silently substitute one authority for another. Source code is evidence of what exists, not authority for what ought to exist.
- Planning or investigation alone does not authorize implementation. An approved implementation scope permits routine technical decisions, not unrelated expansion. Do not silently alter other projects or governing library methodology. Routine verified non-destructive reusable contributions follow START-HERE without separate approval.
- Default to local ownership, privacy, lightweight delivery and touch-friendly operation where applicable. Use accounts, servers, frameworks, subscriptions, external services or PWAs when justified by actual project requirements.

### OFFLINE_SELECTION_RULE
- POLICY: PREFER offline capability when it materially supports the approved experience and is technically proportionate. Offline is NOT a universal requirement or acceptance gate.
- EVALUATE: intended workflow, connectivity dependence, expected offline use, data ownership, implementation and maintenance cost, reliability, security, synchronization and target-device constraints.
- IF offline operation provides meaningful benefit and can be implemented without compromising required functionality or disproportionate complexity, THEN select an appropriate offline strategy.
- IF only a subset of functionality benefits from offline operation, THEN consider partial offline support with explicit connected-feature boundaries.
- IF required functionality depends on connectivity, or offline support imposes disproportionate cost, risk or experience compromises, THEN permit connected operation. Do not force offline architecture, remove useful capabilities, or reject suitable technologies solely to satisfy this preference.
- RECORD the selected connectivity model and material rationale in the project Foundation when relevant. VERIFY offline behavior only to the extent promised by that model.
- MUST preserve approved data ownership, privacy and recovery requirements independently of connectivity model. MUST honor explicit project-specific offline requirements; request human approval before materially changing approved requirements.
- MUST NOT interpret PWA installation, local storage or caching as proof of offline functionality.

The canonical lifecycle owns procedural steps and templates; this guide owns cross-project development standards. Follow approved project-specific exceptions and disclose material conflicts.

## 2. Goal Box: discover the experience before specifying the solution
Begin **inside the Goal Box** with the experience: what someone actually does, how it should feel, why it is worthwhile, and what should not intrude. An inspiration or combination of existing products is a starting idea, not yet an understood experience. The AI should help discover it through discussion, examples, comparisons, and, when needed, bounded prototypes.

Then state the purpose, intended mature experience, core workflow/gameplay loop, known destination capabilities, relevant scale and environments, boundaries/non-goals, and intentionally open questions. Depth follows uncertainty: a simple utility may need a paragraph; an unfamiliar game may require substantial exploration. Do not make the Goal Box a feature backlog or pretend all experiential questions can be answered before play/use. The human approves the direction before the Foundation; later evidence can justify an explicit update. For a new project, ask only consequential experience questions; for an existing project, use its approved Goal Box rather than reopening discovery without cause.

**Research-informed direction:** When the intended experience is unfamiliar or evidence warrants a significant direction change, investigate relevant proven design approaches and comparable products. Prioritize concepts by their contribution to the approved experience and constraints. Use research as inspiration and evidence for hypotheses, not permission to copy content or add features indiscriminately. Skip separate research when the needed knowledge is established.

## 3. Foundation: design for the known destination, not hypothetical futures
Choose technology for the intended mature experience, target devices, likely scale, and development needs; do not force an inadequate tool to fail first. Identify the actual owners of state, transitions, persistence, lifecycle, rendering, interaction, assets, and delivery **only where applicable**. Keep one authoritative source of truth for consequential state. Typical flow: user intent → owner validates → state changes → persistence as needed → presentation.

Use separate concerns where that makes the system easier to understand and change; avoid giant mixed-purpose files, needless tiny wrappers, speculative managers, and framework-by-default thinking. Define seams for **known** future pressure. Inspect current code and recovery points before modifying an existing project. Stop architecture planning when a meaningful next result can be built, checked, and recovered safely.

## 4. Choose meaningful increments, sized by uncertainty
Select the **smallest complete, useful, evaluable result** that advances the intended experience or proves an important assumption. First define what makes the result meaningful; then bound it enough to diagnose and verify. Do not split a complete interaction into technical fragments simply because it crosses files or systems. Each player- or operator-facing increment must have a distinct experiential purpose and answer a meaningful evaluation question; feature completion alone is insufficient. Combine complementary capabilities when separate increments would not yield useful independent evidence or progress. Internal proof, diagnostics and implementation subdivisions are useful when they reduce risk, but do not require separate operator approval or releases within authorized scope.

- **High uncertainty, novel mechanics, risky persistence, fragile coupling:** prove a coherent instance or isolated assumption first.
- **Known, stabilized patterns with clear verification:** combine related work into a larger coherent increment when that makes progress faster and remains diagnosable.
- **Recurring content or variations:** scale from demonstrated patterns, but do not invent universal abstractions from one example.

SMI (proving an uncertain pattern) and SSI (scaling a proven pattern) are descriptive strategies, **not competing mandatory workflows**. The Module Library's “Smallest Meaningful Slice” expresses the same core rule. Apply the approximately 90% safe-success judgment defined in the lifecycle as qualitative confidence, not a claimed statistical probability: if the AI cannot explain why a change is implementable, verifiable, and recoverable, reduce or isolate uncertainty before proceeding. Never confuse smallness with safety or progress.

Before an increment, re-ground in the approved direction, inspect the actual repository/branch and last verified checkpoint, identify the current weakness or missing experience, consult the Module Library by **problem**, and state the proposed result, affected behavior/data, relevant checks, exclusions, and stop condition. Do not turn this into a new document for every trivial change.

**Conditional roadmaps:** When a broader sequence helps, map a small number of complete purposeful outcomes with acceptance questions, dependencies and conditional later scope. Do not create a roadmap for a simple change or treat a roadmap as a mandatory backlog. Reassess subsequent increments using real feedback; stop when the intended experience is sufficient, combine redundant steps or change direction explicitly when justified.

### Reasoning-Efficient Execution and Escalation

Apply this decision framework to each approved increment or substantive task. Model names are examples of available reasoning levels, not guarantees of tool access, capacity or cost.

1. **Default:** Prefer Instant (or the lowest available sufficient reasoning level) whenever the approved work can be performed safely, completely and verifiably. If it can, execute normally. Do not recommend higher reasoning solely because a project is large or a request is lengthy.
2. **Decomposition:** If the whole increment is not credibly executable at the current level, identify whether the constraint is task volume, genuine reasoning/risk, required tooling/access, or a combination. For task volume (many independent changes, files, checks, or lengthy execution), divide into smaller, ordered, individually checkable execution steps with clear dependencies and safe checkpoints. Keep the approved outcome, acceptance criteria, roadmap, and release boundary intact. For example: inspect → implement bounded changes → verify and correct → document/commit → verify deployment, where applicable. Reassess at each checkpoint; do not subdivide merely by file, repeatedly reload unnecessary context, or create artificial user-facing increments.
3. **Autonomy:** Within approved scope, choose and perform routine execution steps without asking for approval of each step. Use the existing continuity record for meaningful progress and safe resumption; no additional status document or mandatory release per step. Continue when capable; stop for existing material approval requirements or relevant real-use evaluation.
4. **Execution transparency:** At the initial assessment and before each meaningful execution step, notify the user concisely of what is being done, why it is needed, and how it advances the approved increment. If decomposing, explain the reason and intended sequence upfront. Report actual outcomes, unexpected findings, blockers, and changes of direction as they occur; keep updates proportional and distinguish planned, completed and verified work. Do not narrate every tool call or claim unperformed work. Routine notifications inform the user; they are not requests for permission.
5. **Justified escalation:** Consider higher reasoning when material uncertainty persists after bounded investigation or proof, such as complex architectural trade-offs, tightly coupled changes, difficult root-cause analysis, simulation/balance analysis, or significant risk that cannot safely be isolated. If a required capability is unavailable, identify it separately: smaller steps or higher reasoning may not grant the missing tool, permission or environment. Check available alternatives. Explain the concrete blocker, what has been tried or assessed, why decomposition is insufficient, and the smallest remaining work requiring escalation; recommend the lowest sufficient level or other concrete remedy. Request user approval before escalating reasoning, unless explicitly already authorized. Do not promise that a model switch will resolve the blocker; do not imply that the AI can inspect usage limits or switch models on its own. If another turn, model change, access grant, device test or other user action is required, preserve a safe checkpoint and clearly state completed/verified work, unverified work, and the exact next action. Do not claim autonomous continuation beyond available session capabilities.
6. **Uncompromised quality:** Apply the existing safe-success judgment, approved scope, recovery, persistence, regression, deployment and real-use verification requirements regardless of reasoning level. Never omit a necessary check, accept an unsafe partial state, or proceed on unsupported assumptions to avoid escalation. If a required check cannot be performed, disclose it and preserve its pending status.

Decision flow: approved outcome → assess safe and complete execution at current level → execute if sufficient; otherwise classify the constraint → decompose manageable volume and reassess, or explain the unresolved reasoning/risk/capability blocker and seek the necessary approval or action → complete and verify the original outcome. Notify the user at every meaningful transition. These are judgment criteria, not rigid model thresholds or new project gates.

**Operational evidence:** [Instant execution case study — Crown & County](../lessons/instant-execution-case-study.md). Treat internal checkpoints as execution units, not new approvals. A meaningful step should deliver actual evidence or a changed artifact; do not stop merely after restating a plan when execution remains available. Check tool discovery (including exact case-sensitive names) and alternative execution environments before declaring a capability blocker. For releases, include lifecycle/version checks alongside domain tests; see §7 and the applicable verification recipe. User-reported acceptance does not retroactively prove unrun checks.

## 5. Protect data, proven behavior, and recovery
- Keep authoritative data separate from transient UI, animation, caches, and renderer objects. Centralize durable save/load/validation; keep data schema version distinct from app release and service-worker cache versions.
- Read → validate → migrate when needed → validate → activate. Reject unknown or corrupt data safely; never silently erase important user data. Preserve the last good state on failure. Choose localStorage or IndexedDB by real requirements.
- Provide portable versioned JSON backup/restore when meaningful data warrants it. Validate before replacing; warn and confirm destructive replacement. Verify save/reload and representative old-data compatibility before release changes.
- Keep static asset/offline updates independent of user data. Never clear private data merely to fix a cache. Protect secrets, handle untrusted input safely, minimize permissions, and avoid silent failure handlers.
- **Selective evolution:** When real use reveals a weakness, distinguish what works from what does not. Preserve accepted behavior, interface, assets and data; address the underlying friction or missing experience rather than redesigning successful areas by default. Revisit approved directions only when evidence justifies it.
- Preserve a recoverable checkpoint before consequential changes. Refactor or delete code only with evidence of ownership, references, and regression safety. Do not change durable data formats or canonical approved assets as incidental cleanup.

## 6. Design for the actual operator or player
**Productivity:** prioritize reliability → ease → speed → clarity → appearance. Reduce friction in the primary workflow (often under 30 seconds where appropriate), keep relevant information visible, and avoid surprise hiding, deletion, reordering, or automation. Use calm, touch-friendly interfaces; validate on the intended devices.

**Games:** prioritize the intended player experience, satisfying decisions, meaningful consequences, progression, and replayability as appropriate. Prove a **minimum playable loop**, not merely a technical shell. Avoid unnecessary waiting, manipulative rewards, artificial urgency, or generic mechanics that do not strengthen the approved experience. Test fun through actual play, not code completion or numerical simulation alone.

**Graphics/audio:** select the right rendering and production methods for the known experience. Use the specialist guides only when needed. Protect approved canonical artwork and test final assets in their actual scenes/devices. More graphical complexity is not automatically better.

## 7. Verify proportionally, then use and evaluate
Distinguish **implemented → activated/deployed → verified → used/played → evaluated**. Never report a step as complete without evidence for that step. Automated checks support but do not replace real Safari/iPhone/iPad testing when those environments matter. Check touch targets, orientation, small screens, empty/full states, and accessibility where relevant.

For each change, test its behavior, affected regression baseline, meaningful failure/conditional paths, and relevant persistence, device, deployment, or offline behavior. Use repeatable automated checks when they reduce recurring work; no universal framework or coverage quota. Report tests actually run, failures, untested cases, and limitations. A passing build is not proof of a successful experience.

After real use, decide **keep / modify / remove**. Revisit the Goal Box when evidence changes the intended experience; otherwise choose the next meaningful thin point. Stop rather than expanding automatically.

## 8. Preserve learning without documentation sprawl
Keep one authoritative PROJECT-CONTINUITY.md handoff (use the [Continuity Base](../planning/project-continuity-base.md)): what exists, last safe checkpoint, protected behavior/data, evidence of verification, outstanding risks, and next action. Update it when something material changes; do not maintain a diary. Record reusable lessons as **problem → solution/attempt → evidence → limits**.

Consult the Module Library's `START-HERE.md` at startup and when a relevant problem, recurring friction, or proven capability arises. Search by the user's plain-language problem, not required technical vocabulary. Reuse only when it fits and verify integration in the new project. After verified use, document and index useful non-destructive reusable learning as normal development without separate approval. Obtain human approval for governing methodology changes, destructive changes, consequential replacements of proven canonical implementations, and changes to other projects' working behavior. Do not automatically retrofit existing projects.

A solution may be **preserved after one evidenced use** when plausible reuse exists. Distinguish a proven project-specific example, a reusable recipe, adaptable reference code, and a generally reusable production module. The latter requires a clear interface, assumptions, and sufficient integration evidence; no arbitrary second-project admission rule.

## 9. Minimal operating sequence
**Goal Box (experience first) → Foundation → meaningful increment → implement → activate → verify → use/play → evaluate → refine.**

At every step, prefer the least process that preserves clarity, user control, safe recovery, and meaningful evidence. The AI should communicate primarily: **what problem, what proposed outcome, what was actually verified, what risk remains, and what human decision is needed.**