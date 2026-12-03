# NEXORA ULTRA GRAPHICS

Performance-first visual overhaul resource pack for Minecraft Bedrock Edition.

## Target device and version
- Initial target: Bedrock 1.26.66.1
- Primary performance target: Samsung Galaxy M13 / Exynos 850 / 4 GB physical RAM
- Rendering path: vanilla RenderDragon-compatible resource-pack assets
- PBR / RTX / custom shader dependency: excluded

## Status
**Phase 0 — project scaffold.** The manifest and technical specification are present. Texture atlases and final artwork have not yet been authored or tested in-game. This folder is not yet an installable finished pack.

## Planned visual scope
- Terrain and block textures: cohesive, detailed, natural material language.
- Foliage: richer leaf and plant textures without excessive alpha overdraw.
- Items and equipment: consistent icon and item texture redesign.
- Environment: supported sky, water, particles, and UI assets where Bedrock permits.
- Dimensions: Nether and End palettes, tested independently.
- Two profiles: Balanced and Lite, with Lite prioritizing memory and frame-time stability.

## Compatibility principles
- Keep vanilla gameplay and controls intact.
- Prefer resource-pack-only changes for server use.
- Do not include behavior scripts or experimental toggles unless separately justified.
- No PBR texture sets, ray tracing, or shader claims.
- Do not redistribute extracted proprietary vanilla textures. Create original artwork or use properly licensed assets.

## Validation
A release requires JSON validation, atlas/name verification, missing-texture checks, import testing on 1.26.66.1, and a sustained low-end-device performance pass.
