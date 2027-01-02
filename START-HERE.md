# START HERE — Module Library Operating Instructions

**Audience:** Any ChatGPT development chat or project using this repository.
**Purpose:** Use proven parts and contribute verified learning without imposing a framework on projects.

## First-read sequence and task routing
Resolve the designated target repository and branch. Read this entry, then retrieve only task-relevant material; do not recursively load the library. For development and project planning read [App Development Principles and Methods](principles/app-development-principles.md), the canonical cross-project standards. Consult [Module Index](MODULE-INDEX.md) for discovery and read the selected item's actual contract, source, verification and limits. [README](README.md) owns orientation and the Proven Value and Reuse Test.

| Assignment | Additional retrieval |
|---|---|
| New sustained project | [Canonical lifecycle](planning/ai-project-planning-instructions.md), [Goal Box](planning/goal-box-base.md), [Foundation](planning/project-foundation-base.md), [Continuity Base](planning/project-continuity-base.md) as applicable; follow existing approval sequence. |
| Resume sustained project | Local PROJECT-CONTINUITY.md, governing Goal Box/Foundation, [canonical lifecycle](planning/ai-project-planning-instructions.md), relevant actual code and verification evidence. |
| New game or material change to game goals/enjoyment | [Purposeful Game Design](planning/game-design-guidance.md) alongside Goal Box and project records. Adapt through actual play; no extra checklist, experiment or automatic retrofit. |
| Brainstorming or technology choice | [Capability Discovery](technology/CAPABILITY-DISCOVERY.md); compare candidates and evidence, retrieve relevant specialist guides. Apply canonical OFFLINE_SELECTION_RULE; connected and partial-offline models permitted when justified. |
| New UI, interface evolution or modernization | [UI Design Method](ui/UI-DESIGN-METHOD.md) and relevant [Selectable Foundations](ui/UI-FOUNDATIONS.md). Reassess affected UI each meaningful increment; consult on consequential unresolved choices. [Research index](research/README.md) is bounded evidence, not production modules. |
| Graphics selection, creation or integration | [Graphics routing](graphics/START-HERE.md), relevant canonical protocols and centralized workshop contracts when applicable. |
| Narrative creation or refinement | [Narrative routing](narrative/START-HERE.md), then read [OmniQuest Game Story Foundry](narrative/OMNIQUEST-GAME-STORY-FOUNDRY.md) in full from current main. Use project-local canon, story register, approved direction and resources; no competing copies. Technical implementation separate. |
| Technical narrative or continuity assignment | [Narrative routing](narrative/START-HERE.md) distinguishes creative, technical and continuity work; retrieve applicable local records. |
| Operator requests a fragmentation check | [Approved fragmentation check](research/fragmentation-check.md); read-only diagnosis, no automatic consolidation. |
| Implementation acceptance or release | [Verification](verification/START-HERE.md) and applicable recipes. |
| Failure or recurring friction | Problem-first discovery below, then [Troubleshooting](lessons/START-HERE.md); preserve evidence, protected data and recovery checkpoints. |
| Reusable knowledge harvest | Contribution and evidence rules below; use README's Proven Value and Reuse Test. |

Routes are cumulative only when relevant. The operator need not name specialist guides. Report unavailable references rather than inventing context. Governing specialist methodology changes require human approval; routine verified non-destructive contributions follow the existing rules.

## Problem-first discovery — required
The user describes a problem, symptom, frustration, or desired outcome in ordinary language. **Do not require the user to know or supply technical terminology, module names, file paths, or implementation details.** Translate their description into possible technical causes and search terms internally; search the [Problems We've Solved](MODULE-INDEX.md#problems-weve-solved) section first, then scan the rest of the index and linked lessons/modules for related symptoms and goals. Check plausible matches, including alternatives and known failures, before recommending reuse. Explain the result in the user's language, with technical names only when they help implementation. If no match exists, say so; do not invent a prior solution.

## Retrieve and apply (library → project)
- At project startup, before a relevant capability is built, and when debugging recurring friction, check the library for a proven starting point.
- Match the project's actual needs, dependencies, constraints, maintenance cost and target devices; do not force adoption.
- Preserve project ownership of architecture, UI, state schema, and acceptance criteria.
- Copy, import or adapt the smallest coherent part. Check its known limits and past failed approaches before changing it.
- Verify integration in the target project, including interactions with existing behavior and real-device/offline checks when relevant.
- Library admission is evidence of prior usefulness, **not** proof of compatibility or verification in the new project.

## Harvest and contribute (project → library)
At meaningful checkpoints after verification and real use, ask whether a reusable improvement was discovered: code, configuration, planning method, verification recipe, fix, or lesson.
1. Identify the concrete friction and evidence from the project.
2. Check whether an existing library item covers it; prefer improving that item over creating a duplicate.
3. Apply the README's Proven Value and Reuse Test. One demonstrated project is enough when future usefulness is plausible. Do not promote hypothetical or unverified code as proven; preserve evidenced failed attempts as lessons when useful.
4. Extract the smallest coherent reusable part; keep project-specific assumptions in the project.
5. Verify the extracted/adapted part and document the evidence and remaining limits. A real-project verification can establish value; independently verify adaptation when integrating into another project.
6. **Document verified, useful reusable learning as part of the normal development workflow; no separate approval is required for a new evidence-backed lesson or a non-destructive index addition.** Do not silently replace proven code, rewrite existing project behavior, or change library-wide standards beyond the user's direction. Obtain human approval before governing methodology changes, destructive changes, consequential replacement of proven canonical implementations, or changes to another project's working behavior.
7. Update the authoritative item, its Improvement Record, and the index's plain-language problem lookup (for new items **and** new problems solved by existing items). Record the symptom or goal and link to the actual solution rather than duplicating code. Existing projects are not automatically back-ported.

## Compact Improvement Record
For each reusable item, maintain a brief history in its own documentation (or link to an existing detailed lesson rather than duplicating it). Each meaningful attempt should record the **original problem in everyday words** so it can be recognized without knowing technical terms. Then capture:

- **Failure or friction:** What actually went wrong or what recurring effort needed reducing?
- **Change made:** What was tried, including unsuccessful or regressive attempts?
- **Verification performed:** Tests, deployments, target devices, real use, and any untested scenarios.
- **Result:** **Verified**, **Partially verified**, **Failed/regressive**, or **Not yet verified**, with observed evidence rather than inferred success.
- **Known limits:** Remaining uncertainty, compatibility boundaries, or regression risks.

Keep the **current proven version authoritative**. A failed or promising experiment never replaces it. Preserve unsuccessful attempts concisely when they prevent rediscovery; do not archive full debugging transcripts. If no improvement attempts exist, say so rather than inventing a record. Existing incident histories may satisfy this requirement if the five fields are discoverable.

## Evidence and promotion
Distinguish a project-specific proven example, reusable recipe or lesson, adaptable reference code, and general reusable module. A general module needs clear responsibility, interface, dependencies and sufficient compatibility/integration evidence; a second project is not a mandatory admission gate. Label proposed capabilities and research as such. Preserve source project/path/revision where available and distinguish source-confirmed behavior from actual tests. Never claim a test ran merely because it exists.

Distinguish **implemented → activated/deployed → verified → used/played → evaluated**. Passing CI alone is not device validation. Do not claim a fix is proven until the relevant evidence supports it. Label partial confidence accurately. A failed experiment can be a valuable recorded lesson without being promoted as canonical code.

## Scope and economy
This library is a **toolbox and development touchstone, not a framework**. The project remains authoritative. Avoid unnecessary documentation, speculative modules and forced reuse. Preserve the minimum history needed to make future decisions better.

## Quick invocation for another chat
“Consult `ErikEhresman-ST1987/module-library/START-HERE.md`, search by the problem or goal in ordinary language, and use fitting proven parts. After verified real use, document useful reusable improvements and index them without waiting for separate approval. Ask before governing methodology changes, destructive changes, consequential replacement of proven canonical code or changing another project's working behavior.”

If repository access is unavailable, say so and request access or the relevant files rather than claiming the library was consulted.


## Universal knowledge ownership
Apply [UNIVERSAL_KNOWLEDGE_OWNERSHIP](PROJECT-FOUNDATION.md#universal_knowledge_ownership). Store reusable knowledge directly in this library; external project references are provenance or implementation evidence, not substitutes for shared instructions. Keep project-specific records and actual implementation local.
