# Build notes — Lite 0.2.0

The pack overrides existing vanilla texture paths; it does not define new blocks or gameplay behavior. Catalog path validation used Mojang's public Bedrock sample resource pack, especially `resource_pack/textures/terrain_texture.json`. This sample is a moving reference and does not establish compatibility with every client build.

Known scope gaps:
- No red sandstone, copper ore, Nether terrain palette, End terrain palette, glass/water/sky customization, item overhaul, entity overhaul, or UI redesign in this build.
- Some included files may be consumed by only a face, variant, or shared catalog entry; do not infer that every named block has a complete six-face redesign.
- Test target client and Content Log before treating texture coverage as confirmed.
