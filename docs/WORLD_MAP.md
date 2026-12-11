# World Map & Coordinate System

World ground spans `[-88, 88]` on `X` and `[-78, 82]` on `Z` (Y-up, `0` = ground plane).

## Destinations & Coordinates (`src/lib/world/map.ts`)

| Order | Zone ID | Title | Center `[x, y, z]` | Approach `[x, y, z]` | Interaction Radius |
|---|---|---|---|---|---|
| Start | `garage` | Startup Garage | `[0, 0, 38.5]` | `[0, 0, 33]` | — |
| 1 | `intro-plaza` | Introduction Plaza | `[0, 0, 2]` | `[0, 0, 14]` | `11` |
| 2 | `streamalpha` | StreamAlpha Data Factory | `[-46, 0, -6]` | `[-32, 0, -6]` | `12` |
| 3 | `mcpshield` | MCPShield Security Fortress | `[46, 0, -6]` | `[32, 0, -6]` | `12` |
| 4 | `open-source` | Open Source City | `[0, 0, -48]` | `[0, 0, -34]` | `13` |
| 5 | `ai-agent-lab` | AI Agent Laboratory | `[-46, 0, -48]` | `[-34, 0, -38]` | `12` |
| 6 | `nit-campus` | NIT Kurukshetra Campus | `[46, 0, -48]` | `[34, 0, -38]` | `12` |
| 7 | `contact-airport` | Contact Airport | `[0, 0, 62]` | `[0, 0, 50]` | `12` |

## Road Network & Boost Pads
- **Central Boulevard:** `x = 0`, `z = -43..55` (connects Contact Airport → Garage → Intro Plaza → Open Source City).
- **Mid Corridor:** `z = -6`, `x = -41..41` (connects StreamAlpha ↔ Intro Plaza ↔ MCPShield).
- **North Avenue:** `z = -36`, `x = -41..41` (connects AI Agent Lab ↔ Open Source City ↔ NIT Campus).
- **West & East Connectors:** `x = ±32`, `z = -40.5..-1.5`.
- **Boost Pads:** `(0, 24)` and `(0, -26)` (`radius = 3.0`).
