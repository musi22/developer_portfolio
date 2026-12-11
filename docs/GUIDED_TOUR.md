# Guided Tour System (`src/lib/world/tour.ts`)

Clicking **Guided Tour** drives the electric truck automatically along the road network across all 7 destinations in order:
1. Introduction Plaza
2. StreamAlpha Data Factory
3. MCPShield Security Fortress
4. Open Source City
5. AI Agent Laboratory
6. NIT Kurukshetra Campus
7. Contact Airport

## Behavior
- `computeTourSteeringInput()` converts target approach coordinates into `ControlInput` fed through the exact same `stepVehiclePhysics()` loop as manual driving.
- Arriving within `2.4m` brakes smoothly, frames the landmark via `UniverseCamera`, and opens the tour control bar with **Previous**, **Pause/Resume**, **Next**, **Inspect Interactive Panel**, **Open Full Case Study**, and **Drive Manually**.
- Pressing any manual driving key (`WASD`/Arrows/`Space`) immediately yields control back to the visitor.
