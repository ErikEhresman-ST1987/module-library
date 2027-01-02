# F01 — Human-triggered fragmentation and integration check
STATUS: EXPERIMENTAL — operator-approved trial, 2027-01-02. Not a governing standard or proven tool.
Authority: [Development Principles](../principles/app-development-principles.md), especially fragmentation prevention and change completeness; [START-HERE](../START-HERE.md).

## Invocation and purpose
When the operator says "run a fragmentation check" or describes accumulated development and asks whether the game is scattered, perform a read-only evidence-based diagnostic. AI owns retrieval, analysis and reporting. Preserve intentional test isolation; do not optimize folder aesthetics. No scheduled checks, new mandatory inventory, external tool or framework.

## Procedure
1. Resolve repository, branch, authoritative project directory, actual launcher/deployment entry and last verified integrated commit (from existing continuity and Git evidence). If no baseline is evidenced, label unknown; inspect current state and relevant history instead. Do not assume main is production.
2. Discover relevant active previews, branches, experiments and accepted increments using continuity, Git history and actual files. Classify intentional isolation, transitional accepted work awaiting integration, uncontrolled divergence, or unknown. A duplicate or unused file alone is not a defect.
3. Derive a scoped dependency map from actual source: HTML entry points, static/dynamic JS imports, CSS and SVG/assets, manifests, service worker/cache, configuration, persistence/schema, launcher and deployment paths, tests as applicable. Resolve paths relative to their owners; distinguish reachable, conditional, unresolved and apparently unused files. Static inspection cannot prove all runtime relationships. Record exact paths and revisions; do not maintain a permanent exhaustive map.
4. Compare actual reachable implementation and changes since baseline with accepted increments and intended deployment. Check missing or stale implementations, divergent copies, missing references, unexpected cross-preview dependencies and incomplete integration. Verify feature wiring, not just file presence. Compare content/behavior rather than assuming different hashes or unmerged commits imply missing functionality. Distinguish source-confirmed, runtime-verified and unknown.
5. Report scope, baseline/current revisions, evidence, meaningful discrepancies, intentional isolation to retain, unknowns and smallest proposed corrections. For each actionable finding give source path/ref, target path/ref, affected dependencies and verification plan. No destructive operations, merges, moves or production edits during diagnosis.
6. Only after approval, integrate bounded corrections with a recovery checkpoint; preserve unrelated work, saves and experiments. Apply existing change completeness, regression, release and relevant device/offline verification. Record actual results and last verified integrated revision in existing continuity. Never equate source presence, acceptance, integration and release.

## Minimal continuity information (reuse existing fields)
Authoritative location/ref; last verified integrated revision and evidence; active experiments and accepted-but-unintegrated increments with source/target refs when material. Distinguish implemented, verified (scope), accepted, integrated and released; these are independent evidence states, not a mandatory new lifecycle. No operator recordkeeping or separate mandatory integration map.

## Evaluation
F02: apply read-only to Crown & County after recent consolidation; compare findings with actual accepted work and known consolidation evidence. F03: repeat on a simpler game. Record actionable findings, false positives, missed known issues, unresolved dynamic dependencies and effort; do not claim completeness without evidence. F04: retain/refine/remove based on demonstrated value. No scanner implementation until repeated friction justifies it.

## Research leads and limits
[Aider repository map](https://aider.chat/docs/repomap.html): source-derived AI context; [branching patterns](https://martinfowler.com/articles/branching-patterns.html): integration tradeoffs; [dependency-cruiser](https://github.com/sverweij/dependency-cruiser): candidate JS dependency analysis, not a complete PWA scanner. These motivate the trial, not proof of its effectiveness. No external tools installed or evaluated.
