# Procedural 3D Models

All 3D landmarks, vehicles, typography (`RASHMI SHAW`), and environmental structures in **Rashmi's Engineering Universe** are generated procedurally using Three.js geometry primitives (`BoxGeometry`, `CylinderGeometry`, `ConeGeometry`, `ExtrudeGeometry`, `InstancedMesh`) in `src/components/world/`.

This avoids third-party license ambiguity, removes external CDN/fetch failure modes, and keeps bundle size minimal and deterministic offline.
