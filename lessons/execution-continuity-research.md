# Execution continuity: premature termination and recovery
VERSION: 1.0
APPROVED: 2026-12-30 (E04)
AUTHORITY: [Development Principles §4](../principles/app-development-principles.md).

## Problem and classification
Earlier Crown & County and Simple Notebook sessions stopped after planning or inspection despite authorized work remaining. Distinguish premature execution termination (turn ends before completion without an evidenced blocker) from an actual failed operation, missing capability, unresolved reasoning/risk, or required operator decision. A tool error alone is not evidence of a session-wide failure. Do not infer network, quota, model or platform causes without evidence.

## Recovery
Identify the last verified checkpoint, remaining completion conditions and next available authorized operation. Resume there without repeating completed discovery or requesting routine approval. Recover bounded tool errors internally using supported alternatives; verify actual results. Normal progress notifications remain informative, not permission gates. If a turn must end, report actual completed work, pending checks, concrete blocker if known and exact next action; never promise autonomous continuation beyond session capabilities. If no blocker is established, say so. Use [deployment verification](../verification/github-actions-deployment-verification.md) and the [Instant execution case study](instant-execution-case-study.md) where applicable.

## Evidence (2026-12-30)
E01: prior continuity records and case studies establish repeated inspection-only stops and successful recoveries, not a root cause.
E02: three fresh Instant sessions, same idle-world baseline 3bc791eeef3b221d94765d3f77ef87a253e5089d, standalone unique county-ID counter and three regression cases each. A existing procedure; B explicit continuation with normal notifications; C explicit continuation with reduced notifications (one notification still occurred). All three completed without additional prompts or reasoning escalation; recoverable lookup errors occurred. Independent branch comparisons and file readbacks confirmed two commits and two added diagnostic files per branch, equivalent function logic and required test cases. Native test execution was reported by the experimental sessions, not independently rerun by the research reviewer.
- [A](https://github.com/ErikEhresman-ST1987/idle-world/tree/verify/execution-e02-a-control/diagnostics/e02)
- [B](https://github.com/ErikEhresman-ST1987/idle-world/tree/verify/execution-e02-b-continuous/diagnostics/e02)
- [C](https://github.com/ErikEhresman-ST1987/idle-world/tree/verify/execution-e02-c-reduced-notifications/diagnostics/e02)

E03b: established Crown & County development conversation, existing procedure and normal notifications, same baseline. Integrated read-only road-neighbor summary. Reported full native suite passed under Node v24.24.0 in approximately 34.4 seconds, no failures/skips; discovery error recovered internally. Independent comparison/readback confirmed one commit, exactly three changed files (army-app.js, army-panel.js, tests/county-roads.test.mjs), three new tests covering all 24 counties, selection/state preservation and panel wiring. Browser/device checks intentionally excluded. [Experimental branch](https://github.com/ErikEhresman-ST1987/idle-world/tree/verify/execution-e03b-integrated-control). No merge or deployment authorized.

## Limits and ongoing observation
Four successful runs did not reproduce the original failure. Neither notification suppression nor explicit continuation demonstrated superiority; normal notifications and integrated development are compatible with success. Retain Instant default, notifications, native verification and proven CI fallback. During ordinary development record actual failed operation/error, last checkpoint, additional operator prompts, recovery, test/commit/deployment evidence and unresolved uncertainty when relevant. Avoid mandatory extra logging for successful routine work. Reassess only when new evidence warrants it.
