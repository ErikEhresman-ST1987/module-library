# Reasoning-efficient execution — Crown & County case study
Date: 2026-12-26. Authority: [Development Principles §4](../principles/app-development-principles.md). Evidence-backed lesson, not a separate lifecycle or mandatory release sequence.

## Problem and outcome
The player could not shoot from a tower over an intact wall. The approved R03b-2 outcome was a narrow elevation correction, retaining range, cover, field rules, saves and fair AI. The operator explicitly chose to try Instant and decompose if necessary. R03b-3 ultimately restored usable controls and the player confirmed successful elevated fire; the player still lost, which is not evidence of a balance defect.

## Execution sequence and evidence
1. Discover actual tools and read governing principles, continuity and engine. Initial case-sensitive search for lowercase github falsely suggested no connector; correct discovery found GitHub tools. Never escalate based on a superficial discovery failure.
2. Isolate the rule and preserve elevation at original endpoints throughout recursive line-of-sight. Both sides use the same legal rules. Focused temporary tests reproduced the failure and passed the correction in both fortifications.
3. Run bounded controlled simulations in the available JavaScript execution environment. Native structuredClone was absent; JSON clone was suitable for these JSON-compatible states. 960 encounters completed; each palisade role 84 attacker/156 defender wins, each keep role 107/133, all breached, no draws. No balance retuning.
4. Commit coherent engine, tests, instructions, release/cache markers and continuity to isolated verification branch. Candidate 91e0796e3575e5297977fa1288c8f882884f0890. Permanent focused tests passed in temporary runner. Use native CI when local execution is unavailable or insufficient: branch-only workflow d14f98349cf616e59cc58643307e15fdf15166a3, run [51975850912](https://github.com/ErikEhresman-ST1987/idle-world/actions/runs/51975850912) succeeded (native regression, siege and field simulations).
5. Promote tested implementation without temporary workflow; confirm exact revision and deployment separately. Pages run 51975990931 initially queued; operator later confirmed deployment.
6. Real-device evaluation exposed a release-blocking reload loop despite passing domain tests. definitions.js remained R03b-1 while release manifest and worker were R03b-2. Corrected all markers, bounded automatic reload to one attempt per target version per session with manual fallback, added permanent consistency test. Hotfix ad03c81a708b469d5ea9f5c87b1af2ea1ac8ca82. Precommit version check passed; operator confirmed usable game and elevated shots. Full native hotfix suite, offline upgrade and fallback paths not independently verified in this record.

## Reusable operating method
Keep one approved outcome and release boundary. Classify constraints (volume, reasoning, access, execution environment). Divide work into meaningful ordered execution checkpoints: actual source inspection and reproduction → bounded implementation/proof → affected regression and simulation → coherent candidate and native verification → deployment and lifecycle checks → real use and evaluation. Combine steps when safe; order may vary. At each checkpoint state purpose, actual result, remaining risk and exact next action. Continue routine work autonomously when available; a notification is not an approval request. If a turn must end, leave a safe resumable checkpoint, not a claim of background continuation. Several turns in this case stopped after planning or tool-schema inspection and required unnecessary operator prompts; that is friction to eliminate, not a pattern to reproduce.

Use actual available tools before requesting escalation; a missing API or runtime feature is a capability issue, not necessarily a reasoning issue. A temporary runner is useful for focused proof but does not replace native or target-device verification. Preserve quality and recovery; do not treat a successful domain test as proof of release lifecycle. Escalate only for a concrete unresolved blocker under the canonical framework.

## Improvement record
- Friction: false tool absence, repeated operator prompts, native execution limitations, release reload loop.
- Change: verified tool discovery, bounded executable proof, isolated branch CI, version consistency and reload guard.
- Evidence: above commits, CI and operator report.
- Result: Instant execution and gameplay correction verified in this project; initial release failed; hotfix partially verified technically and accepted in real play.
- Limits: not a benchmark of model cost or capability; no proof every project can use Instant; no claim of native hotfix or offline test completion. Do not retrofit other projects automatically.

Source: ErikEhresman-ST1987/idle-world/games/crown-and-county, R03b-2/R03b-3.
