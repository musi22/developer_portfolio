# Asset Pipeline & Attribution (`docs/ASSET_PIPELINE.md` & `docs/ASSET_LICENSES.md`)

All 3D models, materials, block-letter typography, and audio effects are **original procedural TypeScript / Three.js implementations**:
- **3D Models (`src/components/world/`):** Procedural low-poly geometries + `InstancedMesh` (trees, data packets) + 5×5 voxelized block typography (`BlockLetters3D.tsx`).
- **Audio (`src/lib/world/audio.ts`):** Procedural Web Audio API synthesizer (muted by default, requiring explicit user toggle).
- **Project Screenshots (`public/images/projects/`):** Captured directly from Rashmi Shaw's public MIT/Apache repositories (`StreamAlpha`, `mcpshield`, `nexus_ai`).

See [`ASSET_LICENSES.md`](./ASSET_LICENSES.md) for full dependency & asset license attribution.
