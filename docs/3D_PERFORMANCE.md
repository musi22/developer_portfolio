# 3D Performance & Optimization (`src/lib/world/webgl.ts`)

## Applied Optimizations
1. **Low-Poly Procedural Geometry & Instancing:** Trees (`InstancedMesh`) and StreamAlpha conveyor packets (`InstancedMesh`) minimize draw calls.
2. **Throttled React HUD Updates:** Physics and Three.js transforms mutate refs inside R3F `useFrame`; React HUD state (`HudSnapshot`) updates at ~12 Hz (`0.08s` intervals) or on discrete zone entry.
3. **Off-Screen Tab Suspension:** `document.visibilityState` pauses the simulation loop whenever the browser tab is hidden.
4. **Quality Presets (`Auto`, `Low`, `Medium`, `High`):** Scales DPR (`[1,1]` to `[1,2]`), shadow maps (`off`, `1024`, `2048`), particles (`30`–`120`), clouds (`5`–`12`), and antialiasing.
5. **Client-Only Isolation & Graceful 2D Fallback:** Loaded via `next/dynamic(..., { ssr: false })` with `isWebGLAvailable()` + `CanvasErrorBoundary` falling back automatically to `<WebGLFallbackView />` and `/hire`.

## Measured Local & Preview Metrics
*(Updated in `docs/RELEASE_REPORT.md` after running local & live Playwright WebGL verification.)*
