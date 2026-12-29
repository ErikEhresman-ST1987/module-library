# R04a/b — accepted construction process
2026-12-28: operator confirmed roof correction and approved chimney correction in landscape Chrome screenshots. R04a original 3380 bytes, aligned 3779 bytes; R04b original chimney 3811 bytes, corrected 4103 bytes/61 counted elements. Preserve fixtures.
## AI construction recipe
1. Define silhouette and individual surface polygons before details. Establish consistent projection and light direction.
2. Apply base fills and directional gradients. Define reusable material patterns in local surface coordinates; transform pattern axes to projected surface directions and clip by filling the surface polygon. R04a used separate front and side roof patterns; operator confirmed improvement. Front triangle is a stylized gable, not physically exact roof projection.
3. Reserve openings and attachment footprints. Construct protruding objects with explicit front/side/top faces. Draw roof first, then visible chimney faces, cap and flue. Confine masonry to its own face polygons; do not overlay texture on occluding roof.
4. Verify at enlarged and game scale, check overlap, surface alignment and attachment. Compare against preserved baseline. Record bytes and visual acceptance separately from runtime performance.
R04b approved visually; no full projection proof, portrait or runtime benchmark. Next R05: consistent projected geometry, local-plane materials and lighting.
