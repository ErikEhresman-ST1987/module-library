# PixiJS — Rendering, Animation, and Audio Guide
**Version:** 2.0 | **Role:** Conditional specialist reference, not universal authority | **Status:** Consolidated from documented Fire Ambience experience; not a new runtime certification.


CANONICAL_CONTEXT: [Development Principles](../principles/app-development-principles.md) and approved project Foundation. Offline support is conditional; verify only promised connectivity behavior.

## When to use
Consult when a project's approved Foundation selects PixiJS, or when evaluating it for an illustrated scene with layered localized effects, continuous motion, or long-running ambience. Do not choose PixiJS merely because this guide exists. Follow the project's Goal Box, Foundation, and universal development principles first.

## Technology and ownership
- Select technology for the known experience and target devices; choosing PixiJS does not authorize premature complexity.
- Record and pin the actual PixiJS version; verify APIs against documentation for that version, not another project's examples. Fire Ambience used **8.21.0**; this is a historical example, **not a mandated version**.
- For offline operation, include the runtime locally and verify its exact deployed bytes/path, version and license; avoid runtime CDN dependence.
- PixiJS normally owns illustrated world layers and ephemeral effects. HTML/CSS normally owns semantic controls and accessible overlays. Keep authoritative game/app state independent of display objects.
- Organize visual layers according to actual experience; do not instantiate speculative systems. Fire Ambience's useful sequence was environment → fire bed/logs → embers → flames → optional particles → foreground.

## Graphical proof ladder
1. **Runtime proof:** Establish ticker, drawing, and repaint with a deliberately obvious temporary diagnostic.
2. **Position proof:** Use conspicuous temporary markers to validate local coordinates, masks, clipping, and the correct effect region.
3. **Perceptual proof:** Establish visibility at actual device size before tuning beauty.
4. **Naturalization:** Replace diagnostics with treatment that belongs in the approved art. Prefer transforming regions of existing artwork when drawn overlays look artificial.
5. **Spatial and temporal refinement:** Break synchronized broad regions into smaller independent changes; vary timing, phase, scale, and intensity.
6. **Real-use proof:** Observe for sufficient time on the target device. A restrained effect that feels alive without calling attention to itself may be the desired success.

**Evidence from Fire Ambience:** A bright green diagnostic established that the ticker worked. Temporary ellipses and white marks exposed placement/perceptual issues. Texture-derived ember attempts were too subtle. Localized filtered coal-bed regions worked better; splitting large synchronized regions into roughly twenty independently varying regions improved naturalness. This number is project-specific, not a general rule.

## Flames and other motion
Try bounded Graphics/filter/blend/blur primitives before escalating to custom shaders or emitters. Fire Ambience achieved convincing low flames without a particle system. Protect approved intensity while adjusting motion behavior. Evaluate visual quality in context, not by isolated technical sophistication.

## Audio when the experience requires it
- A single good-quality continuous recording can be the first complete audio proof; randomized events are a possible later expansion, not a default requirement.
- Preserve master source, license/provenance, and production derivative; a longer recording may be worthwhile if a short loop becomes recognizable.
- Plan for user-gesture initiation on mobile Safari. Give audio one clear owner for playback, loop, volume, and lifecycle. A useful experience pattern is **Open → Start Experience → controls recede**.
- Test audio and visuals together: sound energy must match the apparent visual state. Evaluate the combined experience before tuning either.

## Transfer, deployment, and verification
- Treat binary media and minified/vendor files as binary-safe transfers, not UTF-8 text edits. Verify path, size, decoding, identity/hash where possible, and deployed loading.
- Distinguish repository commit, deployment completion, hosted activation, and target-device success. GitHub Pages may cancel intermediate deployments when commits arrive rapidly.
- Check startup under the approved connectivity model (offline only when promised), actual renderer initialization, assets, device size/orientation, repeated activation, runtime performance, long-session perceptual quality, and any persistence touched by the work.
- Record **implemented → activated → verified → used/played → evaluated** separately.

## Boundaries and known limits
This guide does not define a complete PixiJS API, guarantee browser compatibility, or prescribe a version for future projects. Fire Ambience's audio and visual observations are verified project lessons, not universal renderer performance benchmarks. Do not migrate existing projects to PixiJS without an experience-based reason and separate approval.

## Source trace
- `PixiJS, Animation, and Audio — Reusable Lessons v1.1.md` §§1–5 (primary).
- `Graphical Design and Asset Principles v1.1.md` §§1–2, 7–11 (ownership, integration, real-device acceptance).
- `PixiJS and 2D Game Presentation — Research Plan1.0.md` (historical research intent only; **not** an implementation mandate).