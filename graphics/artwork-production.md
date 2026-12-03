# Graphical Artwork and Sprite Production Guide
**Version:** 2.0 | **Role:** Conditional specialist reference for illustrated apps/games | **Status:** Consolidated operational guide; canonical project artwork remains separately authoritative.

## Core contract
**CREATE → APPROVE → LOCK CANONICAL → PREPARE → VERIFY → IMPLEMENT.** The approved source image is visual truth. After approval, do not regenerate or silently alter the artwork to solve a technical preparation problem. Creative revision requires a new explicit visual decision; deterministic preparation must preserve the approved identity and appearance.

The user normally requests an image, approves the result, and receives verified production assets. Technical crop, mask, file conversion, hashes, reconstruction and transfer belong to the AI unless they change the visual result or require a consequential choice.

## Before creation
- Define the artwork's job in the intended experience: gameplay clarity, recognition, feedback, atmosphere, orientation, or satisfaction.
- Choose a medium (CSS, SVG, raster, sprite sheet, PixiJS/Phaser integration) that suits the approved visual goal and target devices. Selecting a renderer does not justify building unused systems.
- Establish an approved reference and compact brief: viewpoint, palette, lighting, composition, material, silhouettes, size at play, states, exclusions and intended layer ownership.
- Design scenes as coherent compositions first. Split elements into layers only when interaction, animation, reuse, depth, or responsive behavior earns the complexity.

## Related sprite families
1. Select the **actual approved visual reference**, identifying whether it governs style, character identity, geometry, or all three.
2. Fix viewpoint, shared footprint/anchor, intended state differences, frame arrangement, and gameplay size before generating a family.
3. Produce **one representative family** first. Multi-panel output is acceptable only when subjects stay separated at sufficient resolution; otherwise produce separate states using the same reference/template.
4. Inspect identity, pose readability, silhouette, size, palette, lighting, alignment, background and edge quality. Do not assume a repeated prompt guarantees consistency.
5. Diagnose failed states; change the strategy rather than indefinitely stacking prompt restrictions. Approve final creative sources before production processing.

## Canonical source and preparation
- Retain the exact approved source and identifier. Preserve original bytes, dimensions, alpha, aspect ratio and provenance when available.
- Derive only the assets needed by the current meaningful implementation: transparency, crop, sizing, WebP conversion, sheets, masks, or layers as appropriate.
- Preserve legitimate white details, thin outlines, shadows, and edge softness; background removal can damage pale interior artwork. Preview at actual gameplay size and against intended backgrounds.
- Do not assume that a background, sprite, or animation frame requires the same extraction method. A full-scene background must preserve sky/clouds; an isolated sprite may require alpha; an animation sheet must preserve frame boundaries and anchors.
- For overlapping characters, use diagnostics and refuse unsafe cuts instead of producing damaged frames. Sprite Factory's smart-boundary and connected-component methods are **limited experimental tools**, not general-purpose segmentation.
- Avoid inventing layers from a flattened illustration when that cannot faithfully reconstruct the approved scene. If reconstruction is required, compare the assembled production layers to the canonical source before integration.

## Verification gate
1. Confirm exact source, intended output dimensions, alpha, color/edges, orientation and any fixed anchors.
2. Check that prepared assets preserve approved visual identity; for layered scenes, perform reconstruction comparison where applicable.
3. Inspect on actual device and at gameplay scale; test frame alignment and motion in animation preview.
4. Verify filename, case-sensitive repository path, binary transfer integrity (size/hash where available), decode and actual deployed asset request.
5. Confirm responsive placement, interaction, accessibility/semantic UI separation, layering and performance.
6. Integrate only verified assets; distinguish technical processing success from visual acceptance.

## Operational prompts (compact)
**Creative family brief:** “Using the attached approved reference for [style/identity], create [one family or state] for [gameplay role]. Preserve [viewpoint, anchor, proportions, palette, lighting]. Show [specific distinct states] with [layout]. Avoid [known drift/failures]. This is creative artwork for review, not approved production output.”

**Production brief:** “Using the exact approved canonical source [file], derive only [needed outputs] at [dimensions/format/anchor]. Do not regenerate or redesign the art. Preserve [critical details]. Verify transparency, reconstruction if applicable, dimensions, file integrity, and appearance at actual gameplay size. Report any unavoidable visible deviation for approval before integration.”

## Specialized material preserved outside this concise guide
The original **Graphical Artwork and Production Asset Pipeline v1.5** contains extensive Wayfarer-specific character and environment contracts and a detailed internal asset recipe. These are **not universal rules** and should remain archived or in the relevant project's own asset contract. The **Sprite Artwork Prompting System v1.0** contains five longer prompts and a trial/approval protocol; retain as an optional detailed prompt reference if a complex sprite family needs it. Do not delete these historical sources until the relevant project-specific details have been safely retained.

## Source trace
- `Graphical Artwork and Production Asset Pipeline v1.5(1).md` §§1–18 (primary; Wayfarer-specific §§15–17 intentionally not generalized).
- `Graphical Design and Asset Principles v1.1.md` §§1–11 (scene, medium, SVG, accessibility, transfer and acceptance).
- `Sprite Artwork Prompting System v1.0.md` §§1–9 (reference-led family creation, prompt patterns and trial gate).
- Sprite Factory README (read-only October 23, 2026; production modes and experimental limitations).