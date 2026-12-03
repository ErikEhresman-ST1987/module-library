# Capability discovery — conditional selection reference
VERSION: 1.0
PURPOSE: translate desired experience into candidate technologies and reusable approaches without requiring technical vocabulary.
READ: [Development Principles](../principles/app-development-principles.md), [Module Index](../MODULE-INDEX.md).
RULE: Identify the desired outcome, constraints and evidence needs; compare fitting candidates and known failures. Read actual source/contract before selection. No candidate is mandatory. Offline preference follows OFFLINE_SELECTION_RULE. Research possibilities are not verified implementations.

| Desired outcome | Candidate and evidence | Reference |
|---|---|---|
| Lightweight animated buildings, vehicles, rooms or characters | Native SVG/CSS; Idle World production accepted; Sprite Factory modular feasibility accepted | [Idle World guide](https://github.com/ErikEhresman-ST1987/idle-world/blob/main/NATIVE-GRAPHICS-GUIDE.md), [Sprite Factory entry](https://github.com/ErikEhresman-ST1987/sprite-factory/blob/main/AI-START-HERE.md); central graphics consolidation ML06 |
| Prepare raster art, compose scenes or export animation | Sprite Factory workshop; inspect specific contract and limitations | [Sprite Factory entry](https://github.com/ErikEhresman-ST1987/sprite-factory/blob/main/AI-START-HERE.md) |
| Layered illustrated effects, continuous ambience and audio | PixiJS; Fire Ambience project lessons, not universal performance evidence | [PixiJS](pixijs.md) |
| Real-time game with simultaneous steering and firing | Phaser; Pop Squadron source and recorded device experience | [Phaser](phaser.md) |
| Build and publish bundled browser app | Vite; Pop Squadron observed build pattern | [Vite](vite.md) |
| Installable or offline app, safe updates | Simple app shell or version-aware compiled build when justified; device-tested precedents | [Vite](vite.md), [simple shell](../modules/offline-app-shell/), [versioned build](../modules/versioned-offline-build/) |
| Local durable data and portable backups | Existing JSON state and backup modules; verify schema and integration | [Local JSON state](../modules/local-json-state/), [JSON backup](../modules/json-backup-file/) |
| Develop stories with meaningful choices | OmniQuest canonical creative specification; v0.3.1 practical verification pending | [OmniQuest](../narrative/OMNIQUEST-GAME-STORY-FOUNDRY.md) |
| Branching stories with persistent progress or gameplay consequences | Ink; Little Field Farm device-verified save compatibility; Farpoint Rift bounded integration feasibility | [Story compatibility](../lessons/story-addition-save-compatibility-and-branch-testing.md), [Ink integration](../lessons/ink-adventure-package-integration.md) |
| World changes without continuous simulation | Controlled event-driven development; accepted feasibility, target integration pending | [World development](../lessons/event-driven-world-development.md) |
| Very large idle-game numbers and progression | Fixed-point BigInt candidate; Idle World source-confirmed, exact numerical test records not recovered; Number-to-BigInt precision risk | [Idle World economy source](https://github.com/ErikEhresman-ST1987/idle-world/blob/main/games/space-enterprise/economy.js); inspect before reuse |

## MOBILE_INTERACTION_SELECTION
For touch-first projects, identify actual device, orientation, interaction and layout requirements. Semantic HTML/CSS controls for ordinary UI; logical playfield and independent pointer ownership where real-time gameplay requires it. Use responsive composition and test legibility, touch targets, simultaneous input, interruption, orientation, accessibility and actual device performance as applicable. Source: shared principles, Phaser guide and ML01 Pop Squadron inspection. Not a replacement for a fully validated responsive design manual; graphics-specific composition consolidated ML06.

## MAINTENANCE
Add discovery routes to existing canonical items, not duplicate technical instructions. Keep evidence and limits with the authoritative item. This map is a provisional capability route; ML09 integrates navigation and checks links. No claim of exhaustive technology coverage.
