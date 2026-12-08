# Rendering methods actually used

| Asset | Method | Not |
|---|---|---|
| Byte on the website and in mission scenes | Hand-written parametric SVG (`components/brand/Byte.tsx`), from the v0.1 character spec | not V-Ray, not AI-generated |
| 3D Byte | Real-time WebGL in the browser: three.js `MeshStandardMaterial` (PBR), point and directional lights, contact shadows | not V-Ray, not Blender, no ray tracing, no ambient-occlusion pass |
| Mission environments | Programmatic SVG illustrations | not 3D renders |
| Book cover and sample pages | Supplied by the author's earlier production files (cover PNG; pages rendered from the Mission 1 prototype PDF) | |

No V-Ray or Blender was available in the build environment, so no such renders exist. Cinematic, print-resolution character renders are still open work.
