# Parallel engineering workflow

## Work allocation

### ChatGPT workstream
- Architecture and data contracts.
- Independent utilities and regression tests.
- Code review, edge-case analysis, and integration review.
- Supabase schema and security review before migrations are applied.

### Manus workstream
- Original application source inspection when the source workspace is attached.
- UI and renderer implementation in a dedicated feature branch.
- Browser/manual verification and build/test execution in the real app environment.
- Return changed-file list, commit/branch, test output, screenshots, and known limitations.

## Shared integration rules

1. Workstreams must not edit the same files concurrently.
2. Use separate branches, for example `work/chatgpt-asset-tools` and `work/manus-renderer`.
3. Agree on interfaces before connecting independently built modules.
4. Never merge an unverified branch into `main`.
5. Prefer pull requests with a concise test report.
6. Keep production deployments and Supabase production changes separate from development work.

## Current blocker

The repository was empty when initialized, and the original web application source is not available in the connected workspace. The published bundle is not a substitute for editable source. Renderer work inside the real application must wait until the original source is imported or its WebDev project is attached.
