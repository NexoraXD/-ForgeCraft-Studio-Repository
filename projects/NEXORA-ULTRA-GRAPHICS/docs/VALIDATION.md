# Validation checklist — Lite 0.1.1

## Completed local structural checks
- [x] Root manifest parses as JSON.
- [x] Header and resource-module UUIDs are distinct.
- [x] Header and module versions match at [0, 1, 1].
- [x] Pack archive contains manifest.json at its root (no enclosing folder).
- [x] All 11 terrain texture PNGs decode successfully and are 16x16.
- [x] Pack icon decodes as a 64x64 PNG.
- [x] No PBR/deferred material files, scripts, or Behavior Pack are present.

## Still required in Minecraft Bedrock
- [ ] Import the .mcpack on the actual Android installation.
- [ ] Confirm the installed client build shown in About; do not assume 1.26.66.1 is an engine-version value.
- [ ] Activate globally and on a test world.
- [ ] Inspect stone, dirt, grass, cobblestone, sand, gravel, planks, and leaves for missing textures or incorrect paths.
- [ ] Test Fancy and Simple graphics modes.
- [ ] Check pack stacking and conflicts with other resource packs.
- [ ] Test multiplayer/server use and resource download behavior.
- [ ] Compare baseline vs pack on the same world/settings; record frame pacing, memory, heat, stutter, and crashes.

## Release rule
Do not mark this build stable or claim an FPS improvement until the on-device tests above are recorded.
