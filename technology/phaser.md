# Phaser — Game Development Guide
**Version:** 1.0 | **Role:** Conditional specialist reference | **Evidence status:** Initial extraction from Pop Squadron source and recorded user testing. Not a comprehensive Phaser manual.


CANONICAL_CONTEXT: [Development Principles](../principles/app-development-principles.md) and approved project Foundation. Offline support is conditional; verify only promised connectivity behavior.

## When to use
Consult only if the approved game experience and Foundation call for Phaser. The gameplay experience determines the framework; the framework must not determine the gameplay experience.

## Proven project reference
Pop Squadron uses **Phaser 3.90.0**, Vite 6.3.5, and `node --test` according to its checked `package.json` (October 23, 2026). These are observed repository versions, not recommended latest versions. Its `src/main.js` constructs a `Phaser.Game` with `Phaser.AUTO`, a 360×640 logical canvas, `Phaser.Scale.FIT` / `CENTER_BOTH`, antialiasing, and `activePointers: 3` for independent touch steering and firing. Its flight gameplay uses a Phaser Scene while mission, balloon, weapon, projectile, loadout, ownership, wallet, and progression rules live in separate JavaScript modules. These are **source observations**, not independently rerun test results.

## Reusable decisions
1. **Experience and controls first.** Establish the actual play loop, pacing, loss conditions, between-mission choices, and intended device interaction before choosing scene structure or implementing content.
2. **Keep rules independent of the renderer where practical.** Put mission definitions, hit resolution, progression, economy, weapon and loadout rules in testable modules. Phaser Scenes own display, input routing, animation and the bridge to rules. Do not split tiny behavior into modules without an ownership or test benefit.
3. **Separate stable definitions from live state.** Mission/weapon definitions should not silently become authoritative mutable progress. Keep save formats and recovery under the project-owned persistence system.
4. **Use a deliberate logical playfield and scale policy.** Check real touch target size, visual legibility, edge behavior, and portrait/landscape requirements on the intended phone/tablet. Pop Squadron's portrait dimensions are a precedent, not a default for every game.
5. **Treat simultaneous touch as a distinct acceptance case.** Pop Squadron configures multiple active pointers and separate FIRE and steering interactions; verify independent press, hold, release, and interruption on actual hardware.
6. **Use stable asset identifiers and actual deployed paths.** Pop Squadron loads WebP assets with `import.meta.env.BASE_URL`; its source explicitly preserves an existing misspelled `assests/` directory path. Do not silently rename working production paths without migration and regression testing.
7. **Separate mission play from safe menus/hangar transitions.** Updates and persistence should not unexpectedly interrupt an active mission. Coordinate with the project's Vite/PWA lifecycle if installed offline operation is required.
8. **Grow in meaningful, diagnosable increments.** A playable loop may require several connected systems. Once systems are proven, related content and variations can be built together with regression coverage.

## Additional source-confirmed touch pattern (ML01, 2026-12-03)
Pop Squadron src/main.js: separate fire zone, pointer-ID steering ownership, relative drag deltas, bounds, release/outside/blur cleanup, shutdown listener removal. Verify simultaneous independent touches, interruption and re-entry on target hardware. This inspection did not rerun device tests.

## Verification recipe
- Run available rules tests and production build; report actual command outcomes, not assumptions.
- Exercise a full play loop: enter mission → move/fire → enemy interactions → win/lose → reward/progression → return to hangar → reload/reopen.
- Test multiple simultaneous touch inputs and touch release, HUD readability, target collisions, projectile behavior, scene transitions, and mission boundaries.
- Confirm asset requests and logical scaling on the intended real device.
- Verify save/load invariants and any affected purchases/ownership/progression; test failure/interruption paths.
- If installed as a PWA, run the separate Vite/offline release verification across more than one deployed version without clearing user data.
- Evaluate whether it is enjoyable, not merely whether the Scene runs.

## What has *not* been established
- No independent full-repository code review or local Phaser test execution was performed for this consolidation.
- No generalized performance limit, scene-management standard, collision strategy, audio architecture, or Phaser-version upgrade policy has been validated across multiple Phaser projects.
- Do not promote one Pop Squadron implementation choice into a universal requirement without further evidence.

## Source trace
- Live `ErikEhresman-ST1987/pop-squadron`: `package.json`, `vite.config.js`, `src/main.js` (read-only inspection October 23, 2026).
- Module Library `MODULE-INDEX.md`, `modules/versioned-offline-build/README.md` (reported real-device update history).
- `Graphical Design and Asset Principles v1.1.md` (general scene/asset/mobile guidance).