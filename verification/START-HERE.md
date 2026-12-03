# Verification — conditional execution guide
VERSION: 1.0
AUTHORITY: [Development Principles §7](../principles/app-development-principles.md) and approved project acceptance. This is an execution aid, not a new approval gate.
## SELECT_CHECKS
Before implementation, identify complete intended behavior, affected existing behavior, durable data, failure paths, deployment and target environment. Select only applicable checks; no universal test count or framework.
- Functional: exercise complete workflow or playable loop, boundaries, invalid inputs, cancellation, repeat actions and nearby regressions.
- Persistence: representative old saves, valid/invalid restore, reload, migration, duplicate effects and recovery as applicable. Preserve last good checkpoint.
- Presentation: actual display size, touch, orientation, accessibility, clipping and interruption as applicable; [graphics protocols](../graphics/START-HERE.md) and [Phaser](../technology/phaser.md).
- Narrative: compile and register actual content; test old/new progress, conditional outcomes and effects; [Ink workflow](../narrative/ink-integration.md).
- Deployment: match intended revision to actual publish evidence; [GitHub Actions recipe](github-actions-deployment-verification.md).
- Connectivity: apply OFFLINE_SELECTION_RULE; test promised online/partial/offline behavior. For relevant PWAs use [release checks](local-first-pwa-release.md) and [Vite guide](../technology/vite.md); repeated installed upgrades A→B→C and failed automatic/manual retry when using version-aware updates.
- Experience: real use/play and human evaluation; technical success alone cannot establish usefulness or enjoyment.
## EXECUTE_AND_REPORT
AI runs available relevant checks before requesting human device work. Provide concise numbered device actions with observable expected results, not internal implementation tasks. Record actual revision/environment, check performed, observed outcome and evidence source. Mark PASS, FAIL, PENDING or NOT APPLICABLE; do not count skipped or pending as passed. Distinguish source inspection, automated tests, deployment, activation, device checks and human acceptance. Never invent results or infer that a test ran because it exists.
IF a relevant check fails, isolate cause and preserve recovery point; follow [troubleshooting](../lessons/START-HERE.md). Re-run affected checks after correction. IF acceptance evidence remains unavailable, report scope and outstanding checks; human may accept a bounded limitation, but acceptance does not convert a failure or pending check to a pass.
Record meaningful results and next action in project Continuity; contribute reusable learning under root START-HERE. Do not create a parallel test-status ledger.
