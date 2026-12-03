# Validation checklist — Lite 0.2.0

## Completed local structural checks
- [x] Root manifest parses as JSON.
- [x] Header and resource-module UUIDs are distinct.
- [x] Header and module versions match at [0, 2, 0].
- [x] Pack archive has manifest.json at its root (no enclosing folder).
- [x] All 37 terrain PNGs decode successfully and are 16x16.
- [x] Pack icon decodes as a 64x64 PNG.
- [x] No PBR/deferred material files, scripts, or Behavior Pack are present.
- [x] ZIP integrity test completed without errors.

## Still required in Minecraft Bedrock
- [ ] Confirm the installed client build shown in About; do not assume 1.26.66.1 is an engine-version value.
- [ ] Import the .mcpack on the actual Android installation.
- [ ] Activate globally and on a test world.
- [ ] Inspect replaced blocks and faces for missing textures or incorrect paths.
- [ ] Test Fancy and Simple graphics modes.
- [ ] Check pack stacking and conflicts with other resource packs.
- [ ] Test multiplayer/server resource download behavior.
- [ ] Review Content Log for missing references and format errors.
- [ ] Compare baseline vs pack on the same world/settings; record frame pacing, memory, heat, stutter, and crashes.

## Release rule
Do not mark this build stable or claim an FPS improvement until the on-device tests above are recorded.
