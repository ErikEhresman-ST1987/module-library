# Browser regression CI — proven reference configuration

**Classification:** Exact project-specific reference, adaptable configuration; not a drop-in generic module or mandatory framework.
**Source:** [Crown P03a workflow at tested revision](https://github.com/ErikEhresman-ST1987/idle-world/blob/df6a085f72068a86e66b5ef2a2d3c23202a0e5ab/.github/workflows/crown-p03a-verification.yml).
**Evidence:** [Run 53086303495](https://github.com/ErikEhresman-ST1987/idle-world/actions/runs/53086303495), exact SHA df6a085f72068a86e66b5ef2a2d3c23202a0e5ab; both native and browser jobs and all steps independently confirmed successful. Project continuity records 115 native and 14 browser tests passed, no failures/skips, plus browser interaction assertions.

## When useful
A static JavaScript application or game has enough interacting behavior that native tests alone miss browser initialization, UI wiring, IndexedDB, service-worker or reload regressions. For simpler projects use proportionate checks.

## Preserved part
[crown-p03a-reference.yml](crown-p03a-reference.yml) is the unchanged source workflow (blob 75e42de915f1ade6f9be9a36e2af71f2abef3357), stored outside active workflows. It runs Node 24 syntax checks and native tests, and a separate bounded Chromium job with Playwright, a local HTTP server, actual UI interactions, offline reload and browser harness assertions. It does not publish or deploy.

## Adaptation
- Copy only the relevant jobs to a target repository's verification branch workflow. Replace branch, working directory, test globs, entry page, selectors, fixtures, expected results and service-worker assumptions with the target's actual contracts. Node syntax checking assumes compatible module configuration.
- Keep native domain tests separate from browser-specific checks. Test actual user actions and verify consequential state after reload; use fresh browser contexts and isolated test database names. Never point tests at real user saves.
- Use bounded readiness and completion waits; emit diagnostic output on timeout and fail on unexpected results. The source logs page errors but does not independently fail on every page error; consider explicit error assertions where appropriate. The source's exact 14-pass text check is project-specific, not a universal test-count rule.
- Source uses unpinned Playwright installation; pin a compatible version if reproducibility requires it and verify the adapted workflow. Do not claim an adapted workflow is proven until it runs successfully.
- Keep temporary verification workflow separate from publication when appropriate. Verify the exact tested revision, release consistency and deployed file identity using [deployment verification](../../verification/github-actions-deployment-verification.md) and [PWA release verification](../../verification/local-first-pwa-release.md).

## Improvement record
Problem: Browser initialization failed after an orphaned else; earlier browser harness completion detection timed out because of a double-escaped regex. Change: early syntax checks, literal completion detection, bounded waits and timeout diagnostics; real click/reload checks added as interaction defects emerged. Evidence: [execution continuity research](../../lessons/execution-continuity-research.md), [project continuity](https://github.com/ErikEhresman-ST1987/idle-world/blob/main/games/crown-and-county/PROJECT-CONTINUITY.md) and exact successful run above. Result: verified in source project; unchanged reference preserved, no new generic implementation tested. Limits: Chromium viewport checks are not physical iPad/iPhone or Safari acceptance; offline emulation is not actual disconnected-device proof. Gameplay assertions remain source-specific. No mandatory CI architecture.
