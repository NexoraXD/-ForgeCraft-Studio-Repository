# NEXORA AI Bridge — security and operating rules

## Trust boundary

The bridge is a shared task board, not a proxy into either model's private chat history. Only explicit task records and handoff notes are shared.

## Credentials

- Keep the MCP bearer token in each MCP client's private secret/header configuration.
- Keep the Supabase service-role key only in Edge Function secrets.
- Never place secrets in GitHub files, task descriptions, screenshots, or chat messages.
- If a token is exposed, rotate it immediately.

## Database

- RLS is enabled on both bridge tables.
- Browser roles `anon` and `authenticated` receive no table privileges.
- The Edge Function uses the service-role key server-side only.
- Task descriptions and event notes have strict length limits.

## Tool permissions

v0.1 supports task creation, bounded reads, and status updates. It does not provide arbitrary SQL, arbitrary HTTP requests, shell execution, GitHub writes, deployment, or credential retrieval.

## Collaboration workflow

1. A human creates a task or approves its scope.
2. One agent is assigned the task.
3. The agent reads only the task and its short handoff notes.
4. The agent works in its own branch or output artifact.
5. The agent records status and a concise result.
6. A human reviews code, media, and any deployment before merging or publishing.

Do not let two agents edit the same files concurrently. Prefer separate branches and pull requests.
