# Graphics selection and production — shared AI entry
SELECT by approved experience, actual display size, visual quality, human effort, integration and resource cost. Do not force one medium or introduce an editor/engine solely for artwork.
- Native objects, machinery and local motion: [Native SVG/CSS](native-svg-css.md), production accepted in Idle World.
- Related vehicles and parts: [Modular SVG](modular-svg.md); [characters](modular-characters.md); [structures and interactive scenes](native-interactive-scenes.md). Accepted isolated/integrated feasibility, target production verification required.
- Detailed backgrounds, portraits, complex sprites: [Artwork production](artwork-production.md); preserve approved sources and deterministic derivatives.
- Raster processing, composition, animation and export: retrieve [central workshop instructions](workshop/AI-SPRITE-FACTORY.md), [scene editor](workshop/AI-SCENE-EDITOR.md), [animation studio](workshop/AI-ANIMATION-STUDIO.md), [integration](workshop/AI-ASSET-INTEGRATION.md), [export contract](workshop/EXPORT-CONTRACT-v1.md) and [visual locations contract](workshop/VISUAL-LOCATIONS-CONTRACT-v1.md) as applicable. Sprite: cutout; Background: fill/crop; Standard Image: preserve illustration; Scene Graphics: partial scenery/overlay; Sprite Sheet: horizontal strip. Animation Studio: editable project plus matching WebP strip/JSON; Scene Editor: editable project plus placement or visual locations JSON and separate assets. Exports do not install assets or implement actions. Validate paths, dimensions, anchors, coordinate conventions and metadata against current contracts. Actual workshop implementation remains local; shared export contracts are centralized.
- Hybrid scenes: combine raster scenery, native objects and semantic controls when justified. Use [renderer selection and practical complexity](native-svg-css.md#renderer-selection-and-practical-complexity--approved-guidance) for CSS/SVG/Canvas tradeoffs; profile representative workloads before considering a Canvas migration. [PixiJS](../technology/pixijs.md) or [Phaser](../technology/phaser.md) only when appropriate.
- Rich lightweight environments: [Native SVG/CSS environmental production recipe](native-svg-css.md#environmental-graphics--production-recipe-g01). G01 production appearance accepted; isolated phone benchmark verified. [Research evidence](AI-ENVIRONMENTAL-GRAPHICS-RESEARCH.md); target integration verification required.
- Research: advanced reference-driven SVG has accepted isolated research; programmatic pixel art has accepted isolated research; 3D model workflow demonstrated rendering/export/restoration but deprioritized due to original model creation friction. See [research roadmap](AI-GRAPHICS-RESEARCH-ROADMAP.md). No new workshop feature authorized.
VERIFY actual game-size appearance, state binding, local motion, reduced motion, responsive composition, touch/keyboard access, clipping, save and gameplay regressions. Source bytes, DOM counts and frame intervals are distinct measurements; do not claim GPU/heap or full-game performance from isolated fixtures. Preserve visual approval separately from technical tests.
OWNERSHIP: central shared protocols here; Sprite Factory owns implementation and project-specific research records; individual games own assets, canon, gameplay and production acceptance. Shared protocols here supersede competing shared copies after verified migration; source references retained until ML11. Follow [Development Principles](../principles/app-development-principles.md) including conditional offline selection.

Additional shared workshop references: [workflow](workshop/WORKFLOW.md), [regression checks](workshop/RELIABILITY-REGRESSION-4B.md), [visual locations integration](workshop/visual-locations-integration.md). Project status links are evidence only.

## Reusable graphics parts
Before reconstructing a material, motion or other graphical component, consult the [graphics component library](components/README.md). Use fitting source-backed references or verified components, adapt to target style and verify locally. The [research roadmap](AI-GRAPHICS-RESEARCH-ROADMAP.md) owns pending experiments; do not treat candidates as proven.

For reusable materials, lighting, weather and operational animation together, use [native composition](components/native-composition.md), accepted R01–R04 isolated research. Verify target integration.

For a scene that feels static or overly synchronized, consult [ambient activity composition](components/motion-primitives.md#ambient-activity-composition--approved-guidance-target-evidence-pending); independent timing and intermittent motion are approved guidance, target benefit pending.

For economical background people or animals, consult [economical background characters](modular-characters.md#economical-background-characters--candidate-pattern); shared symbol parts and simplified rigs are candidates, not proven upgrades.

For characters, animals, robotic joints, wheels and event-driven doors, consult [native articulated motion](components/articulated-motion.md). Advanced continuous default; simple and discrete alternatives; accepted isolated R05 evidence, target verification required.

For intentional retro sprites and independent cached pixel animation, consult [programmatic pixel art](components/programmatic-pixel-art.md). Accepted isolated NG-B research; 48px/12fps default candidate, target verification required.

For connected terrain, seeded outdoor maps, buildings, spacecraft/station interiors and mines, consult [modular environment construction](components/modular-environments.md). Accepted isolated R06 research; use existing materials, lighting and effects selectively. Logical connectivity is not physical navigation verification.

For detailed native machinery, vehicles, buildings and spacecraft, consult [reference-informed SVG construction](components/reference-informed-svg.md). Accepted NG-A01 research; use actual render inspection and verify target integration.

For arms that look fused, elbows that bend backward, or hands that must follow tools, see the Gold & Fortune production extension in [articulated motion](components/articulated-motion.md). For NPCs blending into rooms and flat side-view scenes, see [characters](modular-characters.md) and [modular environments](components/modular-environments.md). Accepted project evidence; adapt and verify target.

For high-detail lightweight native graphics, read [SVG-R08 rich native construction](components/rich-native-svg.md) before constructing architecture, organic scenery or animated actors. Quality first, optimize after acceptance; target performance verification required.
