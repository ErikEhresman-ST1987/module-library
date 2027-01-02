# Module Index

For the complete retrieval, contribution, and Improvement Record procedure, begin with [START HERE](START-HERE.md).

Fast lookup for approved guidance, reusable parts and bounded evidence. Use the item's own current contract and evidence as authority.

**Interpret the sections:** Shared standards and planning are approved guidance; reusable modules are admitted implementations; templates/configurations may require adaptation; source references preserve tested project code without claiming standalone compatibility; verification recipes describe checks; lessons and research preserve observed results and limits. Proposed or pending work is not proven. A source project passing tests does not establish target-project compatibility.

## Problems We've Solved

**Start with the problem, not a technical name.** These are examples of everyday descriptions a user might give. Follow the links to examine the solution, its verification and limitations; a match is a starting point, not proof that it fits every project.

| Problem or goal in everyday language | Where to look |
|---|---|
| **“We've done a lot of work; check whether the game is scattered across files or test folders.”** | [Human-triggered fragmentation check](research/fragmentation-check.md) — approved bounded diagnostic, no automatic consolidation |
| **“My installed app is stuck on an old version,” “updates aren't showing up,” or “an older installed game won't refresh.”** | [Versioned Offline Build](modules/versioned-offline-build/) and [Stale-Asset Recovery](lessons/pwa-stale-asset-recovery.md); [Release Verification](verification/local-first-pwa-release.md) |
| **“The updated app flickers or reloads constantly and I cannot tap anything.”** | [PWA release verification](verification/local-first-pwa-release.md) and [Crown & County case study](lessons/instant-execution-case-study.md) — runtime version mismatch and bounded reload recovery |
| **“Can we finish complex work in Instant without repeatedly asking me to continue?”** | [Execution continuity research and recovery](lessons/execution-continuity-research.md), [Reasoning-efficient execution case study](lessons/instant-execution-case-study.md) and [Development Principles §4](principles/app-development-principles.md) |
| **“I want the app to open without internet,” or “it should load reliably after I add it to my phone.”** | [Offline App Shell](modules/offline-app-shell/), [PWA Manifest Template](templates/pwa-manifest/), and [Release Verification](verification/local-first-pwa-release.md) |
| **“An app update broke the offline version,” or “the new version seems to be mixing old and new files.”** | [PWA Shell Release Order](lessons/pwa-release-order.md), [Versioned Offline Build](modules/versioned-offline-build/), and [Stale-Asset Recovery](lessons/pwa-stale-asset-recovery.md) |
| **“I added another game story and don't want my old stories or saved game to disappear,” or “I want to test a story without setting up another website.”** | [Story Addition, Save Compatibility and Branch Testing](lessons/story-addition-save-compatibility-and-branch-testing.md) |
| **“I need to back up my app's information to a file and restore it later.”** | [JSON Backup File](modules/json-backup-file/) |
| **“My app forgets what I entered after I close or reopen it.”** | [Local JSON State](modules/local-json-state/) — assess whether persistence is the actual cause before applying |
| **“I need connected regions or to identify territory cut off from its capital.”** | [Connected maps](lessons/crown-county-implementation-references.md#connected-maps) — source reference; adapt and test |
| **“I need reliable recovery from interrupted saves or protection against stale writes.”** | [Transactional IndexedDB snapshots](lessons/crown-county-implementation-references.md#transactional-indexeddb-snapshots) — source reference; adapt and test |
| **“The game should show legal moves and reject invalid commands.”** | [Legal actions](lessons/crown-county-implementation-references.md#legal-actions) — source reference; adapt and test |
| **“I need a forecast that matches the actual simulation rules.”** | [Forecasts](lessons/crown-county-implementation-references.md#forecasts) — source reference; adapt and test |
| **“An update should not erase my saved information,” or “I don't want app versions confused with saved-data versions.”** | [Storage Key Is Not the Release Version](lessons/storage-key-is-not-release-version.md) and [Local JSON State](modules/local-json-state/) |
| **“A name or note containing special characters displays incorrectly in generated page content.”** | [HTML Escape](modules/html-escape/) — applies to text inserted into generated HTML strings |
| **“The app shows the wrong day around midnight,” or “daily items reset on the wrong date.”** | [Local Date Key](modules/local-date-key/) |
| **“My tests pass but the game fails to open or buttons do not work in the browser.”** | [Browser regression CI reference](templates/browser-regression-ci/) — early syntax checks, native tests, actual Chromium interactions and isolated persistence checks; adapt and verify |
| **“GitHub says I pushed an update, but I don't know whether the website actually deployed.”** | [GitHub Actions Deployment Verification](verification/github-actions-deployment-verification.md) |
| **“My generated sprite has a colored background,” “background removal erases white details,” or “colored outlines remain around leaves and stems.”** | [Selected-Color Sprite Background Removal](lessons/selected-color-sprite-background-removal.md) — sampled HEX color, enclosed-gap removal, tested edge cleanup, and limits |
| **“My apps all look generic,” “new features keep getting buried,” or “I want to improve an existing interface without losing what works.”** | [UI/UX Design Method](ui/UI-DESIGN-METHOD.md) and [Selectable Foundations](ui/UI-FOUNDATIONS.md) — approved specialist guidance, not production templates; [research evidence](research/README.md) |
| **“The game has too many controls,” or “I cannot find an action that already exists.”** | [UI design method — Crown & County improvement record](ui/UI-DESIGN-METHOD.md#improvement-record--crown--county-2026-12-31-ml-cc-01) — player-accepted navigation simplification and map interaction; contextual action discovery and technical evidence |
| **“I have an app idea but need to define what it should become and what it should not do.”** | [Goal Box Base](planning/goal-box-base.md) |
| **“We've agreed on the goal; how do we choose the technical foundation and first useful piece?”** | [Project Foundation Base](planning/project-foundation-base.md) and [AI Project Planning Instructions](planning/ai-project-planning-instructions.md) |
| **“We're building tiny technical steps that aren't meaningful to test,” or “the project keeps drifting away from the agreed plan.”** | [AI Project Planning Instructions](planning/ai-project-planning-instructions.md) and [Purpose-driven development](lessons/purpose-driven-development.md) |
| **“The game looks good but I run out of things to do,” or “we keep adding features without improving the experience.”** | [Purposeful Game Design](planning/game-design-guidance.md) — approved starting guidance; [Purpose-driven development](lessons/purpose-driven-development.md) — observed lessons and conditional increments |
| **“I want attractive lightweight game graphics without drawing every asset,” or “I want clickable rooms, characters and animated vehicles.”** | [Graphics selection](graphics/START-HERE.md) — native modular SVG/CSS and integrated scenes, accepted feasibility; target verification required |
| **“I want richer backgrounds without large images,” or “animated water slows the game.”** | [Native SVG/CSS environmental production recipe](graphics/native-svg-css.md#environmental-graphics--production-recipe-g01) — layered terrain, static textures, material lighting and separated filtered/moving layers; G01 visual acceptance and isolated phone evidence |
| **“I want to add branching adventures that affect gameplay without breaking existing saves.”** | [Ink adventure integration](lessons/ink-adventure-package-integration.md) — accepted Farpoint Rift feasibility; bounded dispatcher and atomic effects |
| **“I want a world that develops without continuously simulating it.”** | [Controlled world development](lessons/event-driven-world-development.md) — optional, accepted feasibility; target integration pending |
| “I want to write or refine an interactive story.” | [Narrative routing](narrative/START-HERE.md), [OmniQuest](narrative/OMNIQUEST-GAME-STORY-FOUNDRY.md) |
| “I want to resume a project without losing previous decisions.” | [Continuity Base](planning/project-continuity-base.md) |
| “A game won't reopen, or one broken game disables the menu.” | [Browser game lifecycle](lessons/browser-game-lifecycle.md) |
| “Random puzzles are unsolvable or repetitive.” | [Verified procedural puzzle generation](lessons/verified-procedural-puzzle-generation.md) |
| “Hard puzzles are too easy.” | [Puzzle difficulty calibration](lessons/puzzle-difficulty-calibration.md) |
| “I want to verify a puzzle collection after an update.” | [Browser puzzle release](verification/browser-puzzle-game-release.md) |
| “The character's arms look glued together, elbows bend backward, or hands don't follow the tool.” | [Independent object-constrained arms](graphics/components/articulated-motion.md) — Gold & Fortune G02d operator accepted |
| “NPCs blend into the room, or work scenes look flat and unfinished.” | [Readable NPCs](graphics/modular-characters.md) and [side-view scene recipes](graphics/components/modular-environments.md) — Gold & Fortune production evidence |

**For future contributions:** Add or refine a plain-language problem entry whenever a verified solution or lesson addresses a problem not already discoverable here. Multiple descriptions may point to the same item. Keep this table concise and link to the existing authoritative source; do not duplicate implementations or invent symptoms not supported by project experience.

## Reusable graphics components
For “I need a surface texture, material lighting, or local animation without rebuilding the artwork,” consult the [graphics component catalog](graphics/components/README.md). Initial source-backed references are adaptable examples, not independently tested standalone modules.

## Reusable modules

| Module | Function | Useful when | Proven source projects |
|---|---|---|---|
| [Versioned Offline Build](modules/versioned-offline-build/) | Generates a coherent versioned offline cache plus a network-only release probe, build-identified service-worker refresh, release-specific navigation, and retryable manual Check for Updates control, retaining older hashed assets for safe transitions. | A compiled static game needs same-release HTML/JS/CSS offline and safe installed-PWA updates, including an older installed client stuck on a previous release; use this version-aware method for new Vite/GitHub Pages PWAs when appropriate. | Pop Squadron (device-tested; specialized variant) |
| [Offline App Shell](modules/offline-app-shell/) | Provides a small network-first service worker with app-shell caching, old-cache cleanup, and navigation fallback. | A static browser app or game needs dependable offline startup and refreshed online assets. | Personal Dashboard; Follow-Up Tracker; Hall Cleaning List; Stranded Colony |
| [JSON Backup File](modules/json-backup-file/) | Handles generic JSON backup envelope creation, serialization, browser download, and safe file reading/parsing. | A local-first app needs user-owned export/restore files without coupling the module to the app's data schema. | Personal Dashboard; Follow-Up Tracker; Simple Notebook |
| [Local JSON State](modules/local-json-state/) | Loads, saves, and clears JSON state in localStorage while leaving defaults/normalization to the host. | A lightweight app or game needs simple durable on-device state. | Personal Dashboard; Follow-Up Tracker; Hall Cleaning List; Little Field Farm; Haven's Reach |
| [HTML Escape](modules/html-escape/) | Escapes HTML-sensitive characters for values interpolated into generated HTML strings. | A project builds HTML strings containing dynamic text. | Personal Dashboard; Follow-Up Tracker; Haven's Reach |
| [Local Date Key](modules/local-date-key/) | Returns the device-local calendar date as YYYY-MM-DD without UTC rollover mistakes. | Local-first scheduling, daily reset, reporting, or dated filenames. | Personal Dashboard; Follow-Up Tracker |

## How to use this index

Start with the **Problems We've Solved** section using the user's symptoms or goal in everyday language; then consult the technical index below for other plausible matches. Open the module folder, read its short contract, and decide whether it fits the current project's actual requirements.

Presence in this index does not establish that an item is a proven implementation. Read its classification and actual evidence; use fitting admitted parts only, and verify target integration.

Project-specific validation, state shape, UI, naming, and policy stay with the project unless they independently earn reuse.


## Templates and Configurations

| Item | Function | Proven in |
|---|---|---|
| [PWA Manifest Template](templates/pwa-manifest/) | Baseline installable-PWA manifest using relative GitHub-Pages-safe routing and project-owned appearance/icon metadata. | Personal Dashboard; Follow-Up Tracker; Simple Notebook; Hall Cleaning List; Stranded Colony |

## Source-extracted implementation references

| Item | Responsibility | Evidence and limits |
|---|---|---|
| [Browser regression CI reference](templates/browser-regression-ci/) | Exact source workflow for native and Chromium verification, with adaptation guidance; not a drop-in generic template. | Crown & County P03a (exact revision CI verified) |
| [Crown & County implementation references](lessons/crown-county-implementation-references.md) | Connected maps, transactional snapshots, legal actions and forecasts. | Exact source excerpts and tests; source CI verified, not standalone or independently adapted. |

## Verification Recipes

| Item | Function | Proven in |
|---|---|---|
| [Local-First PWA Release Verification](verification/local-first-pwa-release.md) | Reusable online, persistence, installed-device, and offline release checks. | Personal Dashboard; Follow-Up Tracker; Simple Notebook; Hall Cleaning List; Stranded Colony |
| [GitHub Actions Deployment Verification](verification/github-actions-deployment-verification.md) | Verify push-triggered GitHub Pages workflow runs by matching commit SHA, status, job steps, and actual publish outcome using connected GitHub fetch. | Pop Squadron (confirmed Mission 23 deployment) |

## Proven Fixes and Lessons

| Item | Function | Proven source |
|---|---|---|
| [Installed PWA Stale-Asset Recovery](lessons/pwa-stale-asset-recovery.md) | Recovery procedures for stale installed-PWA releases: preserved hashed assets, visible-client refresh, and physical renaming only when needed. | Stranded Colony; Pop Squadron |
| [PWA Shell Release Order](lessons/pwa-release-order.md) | Publish changed shell files before the new service worker so a new cache does not activate against unavailable files. | Personal Dashboard |
| [Storage Key Is Not the Release Version](lessons/storage-key-is-not-release-version.md) | Keeps durable data namespace, schema version, application release, and service-worker cache version conceptually separate. | Personal Dashboard; reinforced across local-first projects |
| [Selected-Color Sprite Background Removal](lessons/selected-color-sprite-background-removal.md) | Reusable solution and verification recipe for removing contrasting solid backgrounds from generated game artwork while preserving white details and fine edges. | Sprite Factory (Version 3 + color sampler; iPad user-tested) |
| [Story Addition, Save Compatibility and Branch Testing](lessons/story-addition-save-compatibility-and-branch-testing.md) | Add a story without rejecting old saves; compile and verify old/new content; use simple GitHub Pages branch testing for a single-player game. | Little Field Farm (Andy + Juliette; iPad-tested) |
| [Purpose-driven development](lessons/purpose-driven-development.md) | Research-informed direction, preserving accepted behavior, consolidating increments around evaluation questions, and conditional roadmaps. | Space Enterprise (T02/T03 player accepted; T04 technically verified, play pending) |

## Project Planning

| Item | Function | Proven across |
|---|---|---|
| [Goal Box Base](planning/goal-box-base.md) | Defines the reusable backbone for establishing a project's mature destination, protected experience, boundaries, known requirements, non-goals, and intentionally open decisions without forcing a fixed document size. | Follow-Up Tracker; Fire Ambience; Haven's Reach; Stranded Colony planning evolution |
| [Project Foundation Base](planning/project-foundation-base.md) | Translates an approved Goal Box into durable ownership, technology, data/recovery, conditional project contracts, verification, and a bounded next meaningful slice. | Follow-Up Tracker; Fire Ambience; Haven's Reach; Stranded Colony |
| [AI Project Planning Instructions](planning/ai-project-planning-instructions.md) | Governs how the AI authors and applies Goal Boxes and Foundations, including re-grounding and the corrected Smallest Meaningful Slice rule: determine meaning first, then minimize while preserving diagnosability. | Repeated cross-project planning and increment-sizing experience |


## Shared standards and specialist routes

| Assignment | Canonical reference |
|---|---|
| Game goals and enjoyment | [Purposeful Game Design](planning/game-design-guidance.md) — approved starting guidance, future effectiveness to be evaluated |
| Development standards | [Principles](principles/app-development-principles.md) |
| Resume and handoff | [Continuity Base](planning/project-continuity-base.md) |
| Discover capabilities | [Capability Discovery](technology/CAPABILITY-DISCOVERY.md) |
| Real-time game rendering | [Phaser](technology/phaser.md) |
| Layered animation and audio | [PixiJS](technology/pixijs.md) |
| Build and deployment | [Vite](technology/vite.md) |
| UI/UX design, incremental evolution, and modernization | [UI/UX design method](ui/UI-DESIGN-METHOD.md), [selectable foundations](ui/UI-FOUNDATIONS.md) |
| Graphics production | [Graphics routing](graphics/START-HERE.md) |
| Creative and technical narrative | [Narrative routing](narrative/START-HERE.md) |
| Verification | [Verification routing](verification/START-HERE.md) |
| Troubleshooting | [Troubleshooting routing](lessons/START-HERE.md) |
| Puzzle generation, difficulty and lifecycle | [Generation](lessons/verified-procedural-puzzle-generation.md), [Difficulty](lessons/puzzle-difficulty-calibration.md), [Lifecycle](lessons/browser-game-lifecycle.md), [Release](verification/browser-puzzle-game-release.md) |

## Additional centralized technical knowledge

- [Workshop operation and contracts](graphics/START-HERE.md): image preparation, scenes, animation, integration and verification.
- [Graphics research roadmap](graphics/AI-GRAPHICS-RESEARCH-ROADMAP.md): proposed experiments and accepted methods.
- [Fixed-point economies](technology/fixed-point-economies.md): large balances, fractional accrual, rounding and bulk purchases.

## Environmental graphics research evidence
- [Advanced native environmental graphics research record](graphics/AI-ENVIRONMENTAL-GRAPHICS-RESEARCH.md): completed G00/G01 evidence; operational guidance in [Native SVG/CSS](graphics/native-svg-css.md).

## Native graphics composition
For changing weather, lighting, material surfaces or machinery effects without redrawing geometry, consult [native composition](graphics/components/native-composition.md). Accepted isolated R01–R04 research, target verification required.

## Articulated animation
For walking characters, animals, jointed machinery, wheels and state-driven doors, use [native articulated motion](graphics/components/articulated-motion.md). Accepted isolated R05 research; verify target integration.

## Programmatic pixel art
For intentional retro sprites, configurable pixel assets and independent cached animation frames, use [programmatic pixel art](graphics/components/programmatic-pixel-art.md). Accepted isolated NG-B research; target verification required.

## Modular environments
For connected terrain, deterministic landscapes, buildings, spacecraft, stations and mines with atmospheric lighting and effects, use [modular environment construction](graphics/components/modular-environments.md). Accepted isolated R06 research; target integration required.

## Reference-informed native SVG
For detailed native machinery, vehicles, buildings and spacecraft, use [reference-informed SVG construction](graphics/components/reference-informed-svg.md). Accepted isolated NG-A01 research; target verification required.
