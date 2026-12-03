# NEXORA ULTRA GRAPHICS

Original-art visual overhaul for Minecraft Bedrock Edition. This repository preserves the original ForgeCraft Studio project and keeps the pack in its own project folder.

## Current build: Lite 0.1.1 — preview

The first usable resource-pack prototype is packaged at:
`dist/NEXORA_ULTRA_GRAPHICS_Lite_0.1.1.mcpack`

The editable pack source is in `NEXORA_ULTRA_GRAPHICS/`.

### Included original 16x16 terrain textures
- Stone, dirt, grass top and grass side
- Cobblestone, sand and gravel
- Oak and spruce planks
- Oak and spruce leaves

An original 64x64 `pack_icon.png` is included. Texture art was authored for this project; no vanilla texture images were copied.

## Technical profile

- Resource Pack only; no Behavior Pack or scripts
- `manifest.json` format version 2; module/header versions are `[0, 1, 1]`
- Conservative `min_engine_version` floor: `[1, 21, 0]`; this is not a claim that the displayed build string `1.26.66.1` is the engine version
- 16x16 terrain PNGs to keep the initial texture set compact
- No PBR maps, deferred materials, RTX dependency, custom shader code, or experimental toggles

Texture identifiers and paths were cross-checked against Mojang's public Bedrock sample resource-pack terrain catalog. The sample repository tracks a moving main branch, so exact-client compatibility still requires testing.

## Status and limits

**Built and locally validated as an archive:** the ZIP structure, root manifest JSON, unique pack/module UUIDs, PNG format, and texture dimensions were checked.

**Not yet tested in Minecraft:** import, texture resolution on the installed client, global/world activation, Fancy/Simple graphics, multiplayer distribution, and sustained performance on the Samsung Galaxy M13 remain unverified.

This is the Lite terrain foundation, not yet a full overhaul of every block, item, entity, UI element, sky, or water effect. Do not describe it as a stable or fully compatible release until the on-device validation checklist is complete.
