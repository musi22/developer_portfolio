# 3D Performance & Optimization (`src/lib/world/webgl.ts`)

## Applied Optimizations
1. **Low-Poly Procedural Geometry & Instancing:** Trees (`InstancedMesh`) and StreamAlpha conveyor packets (`InstancedMesh`) minimize draw calls.
2. **Throttled React HUD Updates:** Physics and Three.js transforms mutate refs inside R3F `useFrame`; React HUD state (`HudSnapshot`) updates at ~12 Hz (`0.08s` intervals) or on discrete zone entry.
3. **Off-Screen Tab Suspension:** `document.visibilityState` pauses the simulation loop whenever the browser tab is hidden.
4. **Quality Presets (`Auto`, `Low`, `Medium`, `High`):** Scales DPR (`[1,1]` to `[1,2]`), shadow maps (`off`, `1024`, `2048`), particles (`30`–`120`), clouds (`5`–`12`), and antialiasing.
5. **Client-Only Isolation & Graceful 2D Fallback:** Loaded via `next/dynamic(..., { ssr: false })` with `isWebGLAvailable()` + `CanvasErrorBoundary` falling back automatically to `<WebGLFallbackView />` and `/hire`.

## Measured Local Metrics (Headless Chromium + SwiftShader Software WebGL)
- **Observed WebGL Frame Rate (Software SwiftShader, `1440x900` Auto/High):** `20–60 FPS` depending on camera zone density (60 FPS on Intro Plaza idle overview, ~20–26 FPS over multi-tower landmarks under software rasterization; hardware GPU browsers run smoothly at display refresh rates).
- **Cinematic Intro Duration:** ~`7.8s` total timeline (`Scene 1 Garage` -> `Scene 2 Journey` -> `Scene 3 Plaza Reveal` -> `Scene 4 Complete`), immediately skippable via `Skip Intro` or bypassed via `prefers-reduced-motion: reduce` and returning-visitor `localStorage`.
- **Recruiter Mode Zero-WebGL Route (`/hire`):** Static/ISR pre-rendered HTML route with zero WebGL/Three.js bundle execution.
