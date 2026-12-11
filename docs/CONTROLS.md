# Driving & Navigation Controls

## Desktop Keyboard
- `W` / `ArrowUp`: Accelerate
- `S` / `ArrowDown`: Reverse
- `A` / `ArrowLeft`: Steer Left
- `D` / `ArrowRight`: Steer Right
- `Space`: Brake
- `Shift`: Boost
- `J`: Hop / Jump
- `H`: Electric Horn + Headlight Pulse
- `Enter`: Open active zone interactive panel
- `M`: Toggle expanded World Map & Fast Travel directory
- `R`: Respawn truck at Central Avenue
- `Escape`: Close active dialog/panel or pause Guided Tour

**Input Safety:** `useVehicleControls` ignores keyboard events whenever an `<input>`, `<textarea>`, `<select>`, `contentEditable`, or `[role="dialog"]` is focused, and only calls `preventDefault()` on driving keys while actively piloting the truck.

## Mobile Touch Controls
`MobileTouchControls` provides large touch-friendly Left/Right steering buttons, Accelerate, Brake, Reverse, Map, Tour, and a contextual **Open [Zone]** button when inside a zone's interaction radius.
