# Technical scope and constraints

## Resource-pack capabilities
A Bedrock resource pack can replace supported textures, UI assets, sounds, models/geometry, render-controller references, and animation assets subject to engine-version constraints. Actual support must be verified against the target client.

## Explicit limitations
- A resource pack alone does not provide a general-purpose custom post-processing shader.
- PBR material maps and deferred-rendering features are intentionally excluded.
- Ray tracing is not a target and must not be implied by texture changes.
- Water appearance and sky behavior are constrained by the engine's supported resource-pack interfaces.
- Some visual changes can affect memory, fill rate, alpha overdraw, and frame time.

## Device constraints
Primary target: Exynos 850, 4 GB physical RAM, Android. Prefer efficient texture sizes, avoid unnecessary animated textures, minimize transparent foliage layers, and keep texture atlases compact. RAM Plus is storage-backed and must not be treated as equivalent to physical RAM.

## Planned profiles
- Balanced: richer original textures while retaining conservative dimensions.
- Lite: reduced texture dimensions and animation/particle complexity.

The final profiles must be measured on-device; FPS targets are goals, not guarantees.
