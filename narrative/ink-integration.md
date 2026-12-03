# Ink narrative integration — selection and production workflow
VERSION: 1.0
EVIDENCE: Little Field Farm production-tested additive stories; Farpoint Rift bounded accepted feasibility. Not a universal runtime or new module.
READ [production story-addition lesson](../lessons/story-addition-save-compatibility-and-branch-testing.md) and [adventure package integration](../lessons/ink-adventure-package-integration.md) for exact methods, evidence and limits.

## SELECT
Use Ink when authored dialogue, branching, chapter progress or persistent narrative state materially supports the approved experience. Inspect actual project runtime and pipeline; never silently replace an approved Ink workflow with hardcoded dialogue or a catalog-only runner.

## IMPLEMENT
1. Receive approved narrative handoff; preserve stable story/chapter/contact/location IDs, shared and conditional outcomes, player-owned details and unresolved dependencies. Host owns eligibility, physical access, objectives, economy and durable gameplay; Ink owns narrative progression. Presentation owns neither.
2. Inspect actual compiler, generated registry, bundle and loaded entry point. Author source and manifest, compile with existing pipeline, verify old and new content in actual build. Do not infer playable content from source presence.
3. Keep additive story registration compatible with existing saves: missing newly introduced records may initialize; malformed, unknown or duplicate records must not be silently accepted. Validate before replacing live state. Preserve storage namespace and prior progress.
4. For consequential choices, use the bounded Farpoint transaction pattern where appropriate: temporary Ink advance, validate host action, commit narrative state and related host effects together, reject stale/conflicting actions, identical receipt idempotent, abort unchanged, reopen without replay. Do not claim generic effects or arbitrary package support from the fixture.
5. Verify choices, objectives, old/new progress, reload, invalid inputs, interruption, duplicate actions, actual device and deployment. Test backup/restore and offline only as promised by approved contracts. Preserve existing save before same-URL branch testing; single-player Pages switching is not universal hosting advice.

## SOURCE-CONFIRMED FARM PATTERN
Little Field Farm main: scene-rebuild/story-ink-entry.cjs (blob b5875d68b4b390511fbcf7b1889c50b3a39d2be3) initializes progress by manifest story ID, rejects unknown IDs and malformed/duplicate chapter records, accepts absent new records, validates objective event and prevents duplicate completion. scene-rebuild/story-engine/shared-game-narrative.cjs (blob 8e89610d134798bb155a71c1e124880cfa3bdeda) schema 1 snapshot contains game and narrative; restore constructs fresh game and manager before swapping, validates shared host marker. This is source inspection, not new tests or proof of durable atomic storage. See [farm continuity](https://github.com/ErikEhresman-ST1987/little-field-farm/blob/main/PROJECT-CONTINUITY.md) for PR10 restoration and PR14 device evidence. Compiler details not independently inspected in this consolidation.
Documentation drift previously displaced Ink and caused costly restoration; inspect active entry and current commits before declaring a runtime obsolete.

## EVIDENCE AND LIMITS
Farm: Andy and Juliette three chapters each; user completed Andy on iPad, reloaded both Completed with farm intact. Not all alternate branches, offline or multi-story backup roundtrip verified.
Farpoint: independent packages, atomic effects and interrupted journey patterns accepted in isolated F04; expanded directory 94/95 (stale count assertion), manual conversation/reopen accepted. Fixture restricts contact/location/prerequisite, version, effect and terminal outcomes; no universal dispatcher or production merge established by that evidence. Inspect current target code before applying.
