# ForgeCraft Studio

A Minecraft Bedrock creation workspace for geometry, characters, mobs, blocks, textures, animations, resource packs, and behavior packs.

> **Repository status:** This repository is being initialized as the shared engineering workspace. The original published ForgeCraft application source has not yet been imported. Nothing in this repository claims to replace or reproduce the live application.

## Current work

- Establish a safe, reviewable repository structure.
- Build independent Bedrock asset tooling that can later be integrated into the original application.
- Keep renderer/importer fixes isolated and regression-tested.
- Preserve the existing published ForgeCraft Studio until its original source is available.

## Planned workspaces

| Area | Responsibility |
| --- | --- |
| `apps/studio` | Original ForgeCraft web application source (pending source import) |
| `packages/bedrock-geometry-validator` | Standalone geometry JSON validation utilities |
| `docs` | Architecture, source intake, and parallel engineering workflow |

## Development principles

1. Do not replace the original application with a newly generated approximation.
2. Do not commit secrets, API keys, service-role keys, or private user data.
3. Keep independent work on separate branches and integrate through reviewed pull requests.
4. Validate Bedrock assets with synthetic or redistributable fixtures; do not redistribute proprietary vanilla assets.
5. Treat unsupported geometry features as explicit warnings, not silently successful imports.
6. No deployment or production database changes without explicit authorization.

See [Project structure](docs/PROJECT_STRUCTURE.md), [parallel workflow](docs/PARALLEL_WORKFLOW.md), and [source intake checklist](docs/SOURCE_INTAKE.md).
