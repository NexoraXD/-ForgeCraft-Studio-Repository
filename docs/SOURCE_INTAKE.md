# Original source intake checklist

Import the complete source export from the existing ForgeCraft Studio project. Do not export only the built website or compiled JavaScript bundle.

Required items:
- Application source directories and all components.
- `package.json` and the package-manager lockfile.
- Build configuration and TypeScript configuration, if present.
- Public/static assets and application-specific configuration templates.
- Existing tests, fixtures, and test configuration.
- README or setup instructions needed to reproduce the current build.

Before committing:
- Remove `.env`, credentials, tokens, private keys, and personal data.
- Keep an `.env.example` containing names/placeholders only.
- Verify the source is the actual project behind the published ForgeCraft site.
- Record the source version and export date.
- Preserve a separate backup of the original export.

Do not:
- Rebuild a replacement application from screenshots.
- invent missing source modules.
- copy proprietary Minecraft assets into the repository.
- deploy or overwrite the live site during source intake.
