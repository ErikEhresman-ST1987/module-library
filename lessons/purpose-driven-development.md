# Purpose-driven development — Space Enterprise
DATE: 2026-12-16
TYPE: Reusable planning lesson; observed in one project, not proof of universal effectiveness.
RESULT: Partially verified — T02 and T03 accepted in actual play; T04 deployed and technically verified; final T04 player evaluation pending.
AUTHORITY: [Development Principles v3.3](../principles/app-development-principles.md), [AI Project Planning Instructions v2.1](../planning/ai-project-planning-instructions.md).

## Problem / friction
The game looks good, but within less than a minute the player has nothing to do and must wait hours. The player accepted T01's zones, graphics and interface but rejected its slow, limited gameplay. A long feature-by-feature plan or more upgrades alone would not establish whether the intended experience was engaging.

## Change / approach
- Preserve the accepted interface, art, colony mechanics, save data and deployment path. Change the activity/progression model rather than restart the project.
- Research comparable gameplay concepts, prioritize what addresses the actual problem, and revise the Goal Box and Foundation for a peaceful tycoon adventure: action-driven time, commerce, exploration, discoveries, contacts and regional opportunities. Research informed hypotheses; it was not copied implementation or proof of fun.
- Group mutually supporting mechanics into complete increments. Give each a distinct purpose and a question the player can answer; keep later expansion conditional.
- Deliver and verify each complete increment, then obtain real feedback before changing scope. Technical proof, simulation and verification can be subdivided internally without creating artificial player-facing milestones.

| Increment | Purpose / acceptance question | Observed result |
|---|---|---|
| T02 — Tycoon Adventure | Establish engagement; is the commerce/exploration loop fun without enforced waiting? | Player reported "super fun," then "fun but limited"; proceed to depth. |
| T03 — Enterprise Development | Add strategic depth; do investments, relationships, commerce and ship capabilities create meaningful alternatives? | Player described the upgrade as "super effective." |
| T04 — Interplanetary Expansion | Expand scale; does opening new destinations, another colony and automation deliver meaningful new opportunities rather than repeat existing activity? | Deployed and technically verified; player responded positively to the release and planned to play. Experiential acceptance pending. |

## Verification / evidence
- T02 and T03: deployment and core live interaction checks; explicit player feedback as above.
- T04: 653 automated assertions (engine, mock UI/cache and regression checks); Pages deployment run 49822206767; live Chrome verification of T03 migration, interplanetary drive, site charter, travel to/from Europa, interrupted encounter reload, Mars founding and combined colony income.
- Implementation checkpoint: [T04 code commit](https://github.com/ErikEhresman-ST1987/idle-world/commit/2cfbdde50637f95c6b5141982703cab1bda5191c).
- Project evidence and actual roadmap: [Space Enterprise Continuity](https://github.com/ErikEhresman-ST1987/idle-world/blob/dbfd0bd6b541fbbdb81c1fa5c9f70d1a9b2de9e2/games/space-enterprise/PROJECT-CONTINUITY.md).

## Reusable decision rule
1. Identify the actual experiential weakness and the successful portions to protect.
2. If needed, research comparable approaches and prioritize only concepts addressing the intended outcome.
3. Define the next complete, independently useful result and its evaluation question. Combine complementary work when separating adds no useful evidence, progress or safety.
4. Use internal proof or subdivisions to manage meaningful risk; keep operator-facing increments understandable.
5. Verify, deploy, use/play, evaluate and reassess conditional scope. Stop rather than create another increment automatically.

## Limits
This is evidence from one project and two accepted gameplay increments, not a controlled comparison of development productivity. T04's real play, iPhone/iPad installed update and physical offline verification remain outstanding. Exact gameplay economics and features are project-specific; do not copy or automatically backport them. This rule reinforces the existing smallest meaningful slice, recovery and safe-success requirements; it does not justify oversized, unbounded work or eliminate justified proof steps. No additional documents or research phases are mandatory for simple changes.
