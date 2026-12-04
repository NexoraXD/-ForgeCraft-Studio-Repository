# NEXORA AI Bridge

A small, private-by-default MCP task hub for coordinating ChatGPT, Claude, and Manus across software and video work.

## Architecture

- **MCP transport:** Streamable HTTP on a Supabase Edge Function.
- **Shared state:** Supabase Postgres tables in the `public` schema, protected by RLS and server-only access.
- **Source of truth for code:** GitHub. The bridge stores task metadata and short handoff notes, not source files.
- **Authentication:** A dedicated `MCP_BEARER_TOKEN` checked by the Edge Function. Supabase JWT verification is disabled only because the function performs its own bearer-token verification.

## Tools in v0.1

- `bridge_health` — checks server configuration without revealing secrets.
- `create_task` — creates a shared task and its first event.
- `list_tasks` — returns a compact, bounded task list.
- `get_task` — returns one task and its latest events.
- `update_task_status` — changes status and records an event.

Areas: `software`, `video`, `research`, `operations`.

Statuses: `queued`, `in_progress`, `blocked`, `review`, `done`, `cancelled`.

Assignees: `unassigned`, `chatgpt`, `claude`, `manus`, `human`.

## Important security rules

1. Never commit `MCP_BEARER_TOKEN`, Supabase keys, or any other credentials.
2. Store `MCP_BEARER_TOKEN` and `SUPABASE_SERVICE_ROLE_KEY` only as server-side Edge Function secrets.
3. The service-role key must never be sent to Claude, ChatGPT, a browser, or a mobile app.
4. Do not put private source code or personal data into task descriptions.
5. The MCP server is not a direct bridge into ChatGPT's private conversation history. Agents exchange only the tasks and notes explicitly stored here.
6. Keep the initial tool set narrow. Add GitHub write operations only after review and explicit approval.

## Setup overview

1. Apply `supabase/migrations/20261204000000_create_bridge_tables.sql`.
2. Deploy `supabase/functions/mcp/index.ts` as the `mcp` Edge Function with JWT verification disabled at the platform layer; the function verifies its own bearer token.
3. Set Edge Function secrets:
   - `MCP_BEARER_TOKEN` — a long random token generated and stored privately.
   - `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` — Supabase server environment values.
4. Connect Claude using the deployed HTTPS endpoint and the bearer token in the client's secret/header configuration.
5. Connect ChatGPT only if the account/workspace surface supports custom remote MCP apps. Otherwise, use GitHub as the handoff surface from ChatGPT.

## Current deployment status

- Database migration applied successfully to Supabase project `CraftVerse`.
- Tables `public.bridge_tasks` and `public.bridge_task_events` verified with RLS enabled.
- Edge Function `mcp` deployed and ACTIVE.
- Endpoint: `https://ygzkwbglcnewhydjahvh.supabase.co/functions/v1/mcp`
- **Final activation step:** set the `MCP_BEARER_TOKEN` secret in Supabase Edge Function secrets. The endpoint intentionally returns HTTP 401 until this private secret is set and a matching Bearer token is supplied.
- Supabase automatically provides `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions; do not copy those values into source files or expose them to clients.

This deployment uses the existing Free-plan project. No new Supabase project or paid branch was created.
