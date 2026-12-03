# NEXORA ULTRA GRAPHICS

Original-art visual overhaul for Minecraft Bedrock Edition. This project is isolated from the original ForgeCraft Studio application.

## Current build: Lite 0.2.0 — preview

The editable Resource Pack source is in `NEXORA_ULTRA_GRAPHICS/`. The installable .mcpack preview is supplied as a conversation attachment; the repository stores unpacked source assets rather than a binary archive.

### Included original terrain textures
- Base terrain: stone, dirt, grass, cobblestone, sand, gravel, oak/spruce planks and leaves.
- Stone variants: granite, diorite, andesite (regular/smooth), stone brick variants, brick, bedrock, obsidian, clay, and nether brick.
- Ores: coal, iron, gold, lapis, diamond, redstone, emerald, and quartz.
- Sandstone: top, bottom, and side/normal textures.

Total: 37 original 16x16 terrain PNGs plus a 64x64 pack icon.

## Technical profile
- Resource Pack only; no Behavior Pack or scripts
- `manifest.json` format version 2; header and module versions `[0, 2, 0]`
- Conservative `min_engine_version` floor: `[1, 21, 0]`; this is not a claim that the displayed client build string `1.26.66.1` is the engine version
- No PBR maps, deferred materials, RTX dependency, custom shader code, or experimental toggles

Texture identifiers and paths were cross-checked against Mojang's public Bedrock sample terrain catalog. That repository tracks a moving main branch, so exact-client compatibility still requires testing.

## Status and limits

**Built and structurally validated as an archive:** ZIP integrity, root manifest JSON, distinct pack/module UUIDs, PNG decoding, 37 texture dimensions (16x16), and pack icon dimensions (64x64) passed local checks.

**Not yet tested in Minecraft:** import, texture resolution on the installed client, global/world activation, Fancy/Simple graphics, multiplayer distribution, Content Log, and sustained performance on Samsung Galaxy M13 remain unverified.

This is a terrain-texture foundation, not yet a full overhaul of every block, item, entity, UI element, sky, or water effect. Do not describe it as a stable or fully compatible release until the on-device validation checklist is complete.
