# Vehicle Physics & Controller (`src/lib/world/physics.ts`)

## Design Choice
To guarantee deterministic 60 FPS performance, React 19 / Next.js 16 Turbopack compatibility, and offline testability without external WASM fetch dependencies, the electric pickup truck uses a custom TypeScript rigid-body + 4-wheel suspension + AABB sliding collision model (`stepVehiclePhysics`).

## Vehicle Parameters (`VEHICLE_CONSTANTS`)
- **Max Forward Speed:** `22 m/s` (`~70 km/h` HUD)
- **Max Boost Speed:** `31 m/s` (`Shift` or boost pads)
- **Max Reverse Speed:** `10 m/s`
- **Acceleration / Brake:** `24 m/s²` (`36 m/s²` boost) / `38 m/s²` brake
- **Natural Rolling Drag:** `8.5 m/s²`
- **Steering:** Speed-ratio-scaled yaw rotation (`steerSpeed = 2.5 rad/s`), front wheel visual steer angle clamped to `±0.45 rad`.
- **Suspension & Hop:** Smoothly damped chassis pitch (`±0.06 rad`) on throttle/brake, roll (`±0.08 rad`) on cornering, and optional stable hop (`jumpVelocity = 7.2 m/s`, `gravity = 20 m/s²`).
- **Collisions:** Circle-vs-AABB resolution (`chassisRadius = 1.55`) against `WORLD_COLLIDERS` with wall sliding and `0.72` speed damping, plus `WORLD_BOUNDS` clamping and `R` respawn to `(0, 16)`.
