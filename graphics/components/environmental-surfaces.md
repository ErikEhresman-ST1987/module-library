# Environmental surface recipes
Status: production-backed adaptable reference, not independently verified standalone.
Source: [Native SVG/CSS G01](../native-svg-css.md#environmental-graphics--production-recipe-g01), [accepted Idle World snapshot](https://github.com/ErikEhresman-ST1987/idle-world/tree/054f6c34d1e1b6b803b3569727491697fd013e92/games/space-enterprise).
Purpose: add static surface texture and lighting without raster assets. Use a base fill and a bounded overlay. Example adapted from canonical guide:
```svg
<defs>
  <filter id="scene-texture" x="0%" y="0%" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".12 .22" numOctaves="3" seed="731"/>
    <feColorMatrix type="saturate" values="0"/>
  </filter>
</defs>
<rect width="480" height="95" fill="#9bbccc"/>
<rect width="480" height="95" filter="url(#scene-texture)" opacity=".19"/>
```
Embed in an SVG with appropriate viewBox; adapt geometry, palette, opacity and unique IDs. For rough and reflective surfaces use the diffuse/specular recipes in the canonical guide. Keep texture stationary; animate separate unfiltered layers. No dependencies. 
Improvement Record: flat environments and slow displaced moving water prompted static texture/material lighting and separate motion. G01 visual production acceptance and isolated phone evidence are recorded in the source guide; six templates 23,524 UTF-8 bytes, 20 isolated runs median/p95 17 ms. These figures do not measure this extracted snippet, full-game GPU, battery or tablet performance. Verify target appearance, filter bounds, IDs and performance. No standalone test performed.
