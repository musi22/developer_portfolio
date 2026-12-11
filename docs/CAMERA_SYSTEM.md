# Camera System (`src/components/world/camera/UniverseCamera.tsx`)

- **Intro Framing:** Interpolates smoothly along `evaluateIntroFrame(elapsedSec)` `cameraPos` and `cameraTarget` coordinates across Scenes 1–4.
- **Manual Driving Follow:** Isometric / rear-quarter camera offset (`+6.5` lateral, `13.5` height, `15.5..19.5` speed-adaptive trailing distance behind truck heading) looking `3.5m` ahead of the truck nose.
- **Guided Tour Framing:** When arrived at a zone stop, transitions smoothly to that zone's curated `cameraOffset` looking at the landmark centerpiece.
- **Reduced Motion:** When `prefers-reduced-motion: reduce` is active, damping snaps immediately (`1.0`) without sweeping motion sickness transitions.
