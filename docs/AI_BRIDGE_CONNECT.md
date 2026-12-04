# Connect NEXORA AI Bridge to Claude

This guide applies after the `mcp` Edge Function is deployed and the private bearer token is configured.

## Claude remote connector

1. Open [Edge Function Secrets for CraftVerse](https://supabase.com/dashboard/project/ygzkwbglcnewhydjahvh/functions/secrets). Add one secret named `MCP_BEARER_TOKEN` with a long random value you generate privately. Keep it private: do not send it in this chat or commit it to GitHub. Supabase injects `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` into Edge Functions automatically.
2. Open Claude and go to **Settings → Connectors** (the exact menu label may vary).
3. Choose **Add custom connector**.
4. Name it `NEXORA AI Bridge`.
5. Enter the deployed endpoint:
   `https://ygzkwbglcnewhydjahvh.supabase.co/functions/v1/mcp`
6. Choose **No sign in** if Claude asks about OAuth.
7. Under **Request headers**, add:
   - Header name: `Authorization`
   - Header value: `Bearer <YOUR_PRIVATE_TOKEN>`
8. Save the connector and enable it in the conversation.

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
