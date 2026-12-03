# Project structure

This is the intended repository layout. Directories for the original application are reserved until its actual source export is available.

```
.
├── apps/
│   └── studio/                       # Original app source; pending import
├── packages/
│   └── bedrock-geometry-validator/   # Independent, testable geometry tooling
├── docs/
│   ├── PROJECT_STRUCTURE.md
│   ├── PARALLEL_WORKFLOW.md
│   └── SOURCE_INTAKE.md
└── README.md
```

## Boundaries

- `apps/studio` must contain the real existing ForgeCraft source, not a replacement shell.
- `packages/bedrock-geometry-validator` must remain framework-independent and have no browser or Three.js dependency.
- Renderer integration belongs in the application layer after the source and current import pipeline have been inspected.
- Supabase schema changes are tracked separately as migrations after the existing project is restored and inspected.
