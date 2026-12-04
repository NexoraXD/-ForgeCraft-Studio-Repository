# Connect NEXORA AI Bridge to Claude

This guide applies after the `mcp` Edge Function is deployed and the private bearer token is configured.

## Claude remote connector

1. Open Claude and go to **Settings → Connectors** (the exact menu label may vary).
2. Choose **Add custom connector**.
3. Name it `NEXORA AI Bridge`.
4. Enter the deployed endpoint:
   `https://<PROJECT_REF>.supabase.co/functions/v1/mcp`
5. Choose **No sign in** if Claude asks about OAuth.
6. Under **Request headers**, add:
   - Header name: `Authorization`
   - Header value: `Bearer <YOUR_PRIVATE_TOKEN>`
7. Save the connector and enable it in the conversation.

Never paste the token into a public chat, GitHub issue, repository file, or screenshot. Enter it only in Claude's private connector settings and Supabase's Edge Function secrets.

## ChatGPT limitation

Custom remote MCP connections are not available in every ChatGPT plan. The current OpenAI help documentation lists custom MCP connections for Business and Enterprise/Edu workspaces; availability can change. On accounts without custom MCP access, use the shared GitHub/Supabase task records through the integrations already available in that ChatGPT workspace. This is still shared state, but it is not a direct custom MCP connection from the ChatGPT app.

## Shared workflow

- Create one task with `create_task`.
- Assign it to `claude` or `human`.
- Claude reads the task with `list_tasks` / `get_task`.
- Claude records progress with `update_task_status`.
- ChatGPT can read the same task record through an authorized Supabase or GitHub integration.

The bridge shares only explicit task records and notes, never private model conversations.
