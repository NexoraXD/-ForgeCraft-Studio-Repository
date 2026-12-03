# Art direction

## Visual identity
A high-detail but unmistakably Minecraft-native visual language: crisp pixel clusters, controlled texture noise, readable silhouettes, restrained highlights, and consistent material response.

## Palette
- Grass and leaves: varied natural greens; avoid oversaturated neon.
- Stone: cool neutral greys with subtle mineral variation.
- Dirt and wood: warm earth tones with clear grain direction.
- Sand: muted golden-beige with low-contrast grain.
- Ores: distinct mineral colors and strong local readability without glowing outlines.
- Water: blue-cyan palette with restrained transparency cues where the engine supports them.

## Texture rules
1. Preserve vanilla UV layout and expected texture dimensions unless a documented atlas supports a change.
2. Avoid noisy single-pixel dithering that shimmers at distance.
3. Keep block faces readable at native gameplay scale.
4. Use consistent light direction for painted highlights; do not bake fake global illumination into every face.
5. Avoid oversized textures on the Lite profile.
6. Create original assets; do not copy proprietary game textures.

## Planned content order
1. Core terrain: grass, dirt, stone, cobblestone, sand, gravel, deepslate.
2. Wood family: logs, planks, leaves, saplings.
3. Ores and common utility blocks.
4. Water/lava, sky/environment, particles.
5. Items, tools, armor, and selected entity textures.
6. Nether and End.
7. UI polish only if it does not reduce touch usability.
