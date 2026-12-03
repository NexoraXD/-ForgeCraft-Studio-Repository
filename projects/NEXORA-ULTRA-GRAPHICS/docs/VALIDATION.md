# Validation checklist

## Before import
- [ ] Parse manifest JSON.
- [ ] Confirm UUID uniqueness.
- [ ] Verify all referenced files exist.
- [ ] Verify texture names, atlas mappings, and dimensions.
- [ ] Check alpha channels and transparent texture overdraw.
- [ ] Check that no PBR/deferred material files are present.

## In Minecraft Bedrock 1.26.66.1
- [ ] Pack imports without warnings.
- [ ] Global activation and world-level activation both work.
- [ ] Blocks, items, entities, particles, and UI show no missing textures.
- [ ] Test Fancy and Simple graphics modes where relevant.
- [ ] Test a multiplayer/server world without changing gameplay behavior.
- [ ] Check memory use, heat, stutter, and sustained frame pacing on the target phone.

## Release criteria
Do not publish as stable until all applicable checks pass. Record exact game version, graphics settings, device, and observed limitations.
