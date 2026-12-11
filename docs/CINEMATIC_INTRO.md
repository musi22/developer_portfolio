# Cinematic Opening Sequence (`src/lib/world/cinematic.ts`)

When a visitor opens `/` for the first time (unless `prefers-reduced-motion: reduce` is enabled or `rashmi-universe-intro-seen-v3` is stored in `localStorage`), an accessible HTML intro overlay renders immediately while WebGL initializes, followed by a deterministic `7.2s` four-scene sequence evaluated by `evaluateIntroFrame(elapsedSec)`:

1. **Scene 1 (`0.0s – 2.0s`) — Garage Awakening:** Overhead garage lights (`1..4`) illuminate sequentially, the north shutter door slides open, cyan LED headlights switch on, and the truck drives out from `z = 38` to `z = 33`.
2. **Scene 2 (`2.0s – 4.6s`) — Journey:** The truck drives north up Central Avenue (`z = 33 -> 15.5`) framed from a rear-quarter cinematic camera angle as proximity streetlights respond.
3. **Scene 3 (`4.6s – 6.0s`) — Introduction Plaza:** Truck arrives at `(0, 14)` facing the giant **RASHMI SHAW** 3D typography while the accessible HTML intro card presents **Explore World**, **Guided Tour**, **View Resume**, and **Recruiter Mode**.
4. **Scene 4 (`6.0s – 7.2s`) — World Reveal:** Camera smoothly pulls back to reveal the city and hands full manual control to the visitor.

**Controls:** An immediate **Skip Intro** button is visible throughout, preference is persisted in `localStorage`, and **Replay Intro** in the HUD clears the flag to re-watch on demand.
