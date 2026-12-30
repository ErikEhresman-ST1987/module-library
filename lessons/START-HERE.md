# Troubleshooting and reusable lessons
VERSION: 1.2
APPROVED: 2026-12-30
AUTHORITY: [root START-HERE](../START-HERE.md), approved project Foundation and [Development Principles](../principles/app-development-principles.md).
## DIAGNOSE
1. Translate user's symptom into candidate causes internally. Search [Problems We've Solved](../MODULE-INDEX.md#problems-weve-solved) and relevant specialist references before repeating attempts.
2. Establish actual repository/branch, intended revision, last verified checkpoint, observed symptom, environment and protected data. Distinguish source, build, publication, device activation, runtime state and presentation.
3. Inspect actual relevant source/configuration/evidence. Separate confirmed cause from hypothesis; a plausible prior fix is not proof of current cause.
4. Choose smallest coherent correction that can be verified and recovered. Avoid unrelated refactors, data clearing, reinstalling or replacing proven architecture as first response. If confidence is inadequate, isolate uncertainty under the approved safe-success rule.
5. Verify original symptom, relevant regressions and protected state. If a correction fails, retain evidence and reassess the cause. Do not make another speculative correction without new diagnostic evidence. If the cause cannot be established, isolate the failure, introduce appropriate diagnostics, or disclose the blocker. Report blockers and untested paths.
6. Distinguish an actual failed operation from premature execution termination (approved work remains and no evidenced blocker explains the stop). Resume from the last verified checkpoint; do not invent a cause or request routine reapproval. See the execution continuity route below.
## KNOWN_ROUTES
| Symptom | Retrieve |
|---|---|
| Approved execution stops after planning/inspection, or repeatedly needs continuation prompts | [Execution continuity research and recovery](execution-continuity-research.md), [Instant execution case study](instant-execution-case-study.md) |
| Commit exists but live site is old or blank | [Deployment verification](../verification/github-actions-deployment-verification.md), [Vite](../technology/vite.md) |
| Installed app detects update but stays old, or static shell loads without dynamic UI | [Stale asset recovery](pwa-stale-asset-recovery.md), [versioned build](../modules/versioned-offline-build/) |
| New worker expects missing files | [Shell release order](pwa-release-order.md) |
| Saved data appears missing after release | [Storage identity](storage-key-is-not-release-version.md), inspect actual save contract before recovery |
| New story breaks old progress | [Story addition](story-addition-save-compatibility-and-branch-testing.md) |
| Choice repeats rewards or journey charges | [Ink adventure integration](ink-adventure-package-integration.md) |
| World changes repeat or knowledge reveals prematurely | [Event-driven world development](event-driven-world-development.md) |
| Graphics replacement removes motion, or scene overlaps | [Native SVG/CSS](../graphics/native-svg-css.md), [interactive scenes](../graphics/native-interactive-scenes.md) |
| Documentation contradicts active runtime | [Ink workflow](../narrative/ink-integration.md); inspect entry point and actual revision, resolve approved intent conflicts |
## CONTRIBUTE
Use the existing root Compact Improvement Record: everyday problem, change/attempt, actual verification, result and limits. Include source revision/path where available. Improve existing canonical item rather than duplicating; index new symptom routes. Preserve useful failed attempts without promoting them as proven solutions. Routine verified non-destructive contributions require no separate approval; governing changes and consequential canonical replacements do. No automatic backport.
