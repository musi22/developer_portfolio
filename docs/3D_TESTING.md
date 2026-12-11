# 3D Testing Strategy

## Unit & Integration Tests (Vitest)
- `tests/world-physics.test.ts`: Tests forward acceleration, reverse, braking, boost speed ceiling, steering yaw, jump + gravity landing, chassis pitch/roll, AABB obstacle collision sliding, world boundary clamping, and respawn.
- `tests/world-systems.test.ts`: Tests 4-scene cinematic timeline progression (`evaluateIntroFrame`), localStorage intro skip persistence, guided tour steering convergence, nearest-zone proximity detection, quality preset scaling, local achievements, and `/hire` content validation.

## End-to-End Browser Tests (Playwright + SwiftShader WebGL)
- `tests/e2e/universe-3d.spec.ts`: Runs headless Chromium with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` to verify real WebGL rendering:
  - Canvas mount with non-zero dimensions & zero console/hydration errors
  - Cinematic intro overlay & Skip Intro persistence
  - Manual keyboard driving (`KeyW`, `KeyD`, `Space`, `KeyR`) updating vehicle position
  - Guided Tour activation, navigation, and manual takeover
  - Mini-map fast travel & Zone Panel interactive simulators (StreamAlpha Backpressure, MCPShield Policy, Open Source PRs, AI Agent Lab 9-node trace, Contact Airport Departure Board)
  - Day/Night mode toggle & Quality selector
  - Mobile (`390×844`) touch controls & zero horizontal overflow
  - `prefers-reduced-motion: reduce` behavior
  - WebGL failure fallback (`WebGLFallbackView`) when `getContext` returns `null`
  - `/hire` Recruiter Mode and `/resume.pdf` HTTP 200 verification
