# Execution continuity: premature termination and recovery
VERSION: 1.1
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

## E05 — operator-paced recovery trial (2026-12-30)
Operator-approved fallback following repeated premature stops during Crown & County R05a-1. The operator hypothesized a limit on hidden execution iterations in Instant; this remains unverified. The practical intervention was to deliberately end turns after one or two meaningful operations, report verified progress and the exact next action, and await a simple continuation prompt. This is a recovery mode, not a replacement for autonomous execution when that works, nor a new design approval gate.

### Procedure
1. Preserve the approved outcome, branch, release boundary and safety constraints. Identify the last verified checkpoint.
2. Execute one or two coherent operations in Instant, including readback where practical. Do not substitute planning for an operation.
3. Report actual results, pending checks, concrete errors and the next action. Await operator continuation deliberately; distinguish this from unexplained premature termination.
4. On continuation resume the pending operation, not discovery or approval. For asynchronous CI/deployment, check the exact revision and report pending status rather than claiming completion.
5. Keep full regression, publication and real-device acceptance standards. Return to autonomous execution when reliable; escalate only for a concrete unresolved need. Do not fragment releases merely to fit checkpoints.

### Observed evidence and error recovery
- R05a-1 directed diplomacy, accepted/refused proposals and persistent per-house correspondence implemented on verify/crown-county-r05a-1. Repeated operator-paced turns progressed through implementation, regression, recovery and publication without reasoning escalation. This is observational evidence, not a controlled causal comparison.
- No branch CI runs and a workflow-directory lookup returned 404. Added branch-only native CI, then Chromium/Playwright browser CI; excluded temporary workflow from publication.
- Browser run 52824283742 timed out after 120 seconds: logs showed double-escaped completion regex. Replaced it with literal completion detection, added timeout output, independently verified correction f58ce465da3d63824f04a37f3fc9fac2b93fbec0. Run 52825503799 passed both suites.
- Version bump exposed one native regression failure (65/66); browser passed. Inspection showed the test correctly read release.json, which still held the old version. Updated metadata, not the test. Final candidate 4822ee71003e7962563d1bd3a88a143e5a25f20f passed both jobs in [run 52828413274](https://github.com/ErikEhresman-ST1987/idle-world/actions/runs/52828413274): 66 native and 11 browser tests. Preserve release consistency assertions.
- Promoted exactly ten preview files, excluding diagnostic workflow, with expected-parent guarded main update. All 54 preview file hashes matched the tested candidate. Publication commit 306f97ffece506ce2927da6c12fdcf76c916d761; [Pages run 52828697274](https://github.com/ErikEhresman-ST1987/idle-world/actions/runs/52828697274) build/report/deploy jobs succeeded. Standard game and storage namespace unchanged.
- GitHub connector rejected direct hosted release.json retrieval because the Pages host was outside its supported instance. This is a capability boundary, not a deployment failure. Hosted version readback and physical-device acceptance remained pending at this record.

### Conclusion
Operator-paced checkpoints were an effective practical fallback in this development session, including recovery from genuine test and tooling errors. They impose additional operator interaction, so use when repeated unexplained termination makes ordinary autonomous work unreliable. No evidence establishes the operator's proposed platform cause, an iteration limit, or superiority across all tasks. Retain the E04 autonomous default and distinguish intentional checkpoints from failures. Record actual outcomes rather than attributing success to a speculative cause.
