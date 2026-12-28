# Instant execution fallback — Simple Notebook v0.7.6
Date: 2026-12-27. Companion to [Instant execution case study](instant-execution-case-study.md) and [deployment verification](../verification/github-actions-deployment-verification.md).

## Failure pattern
Repeated inspection-only turns, unsupported local Git/DNS diagnoses and unnecessary operator prompts stalled a small approved PDF change. No actual network fault, rate limit or model regression was established. Never infer inability from incomplete execution or tool discovery.

## Proven recovery
1. Use connected GitHub writes; create isolated branch from production. Add branch-scoped Actions workflow with contents: read, checkout, Node setup and existing npm test. Automatic push trigger worked. Baseline [52220656918](https://github.com/ErikEhresman-ST1987/simple-notebook/actions/runs/52220656918): 62 passed, zero failed/skipped/cancelled.
2. Apply approved changes as coherent Git tree and commit; advance isolated branch with expected-head check. Candidate 0e6f9eb07ce5105f66c3012093bcb429afe43eab.
3. Run existing release preparation, regression and syntax checks in native CI. [52221070174](https://github.com/ErikEhresman-ST1987/simple-notebook/actions/runs/52221070174): all succeeded, 62/62 tests. Read actual job logs.
4. If local generated files cannot be retrieved, emit non-secret generated metadata in CI logs, recover exact contents through job-log connector, preserve whitespace and template bytes. Prefer final exact-tree regeneration/diff check; this case did not independently rerun final production tree.
5. Promote coherent release without temporary workflow; preserve storage and update continuity. Production 9c6dbfd4bb9aa55ea90b6522173312c1ab877957.
6. Match deployment SHA using connected REST workflow collection and inspect deploy job. [52221308385](https://github.com/ErikEhresman-ST1987/simple-notebook/actions/runs/52221308385) observed completed/success. GitHub fetch rejected github.io live URL; device activation and physical acceptance remain separate.

## Operating rule
Execute the next available concrete operation rather than repeating plans or asking for redundant approvals. Discover actual tools, test access with scoped operations, use isolated native CI when local execution is unavailable, inspect logs, promote verified changes and distinguish commit/test/deploy/device acceptance. All operations above used Instant. This is a proven fallback, not proof of a universal model capability or diagnosed local network fault.
