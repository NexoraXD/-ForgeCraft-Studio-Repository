import "jsr:@supabase/functions-js/edge-runtime.d.ts";

import { McpServer } from "npm:@modelcontextprotocol/sdk@1.25.3/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "npm:@modelcontextprotocol/sdk@1.25.3/server/webStandardStreamableHttp.js";
import { z } from "npm:zod@4.1.13";

const SERVER_NAME = "nexora-ai-bridge";
const SERVER_VERSION = "0.1.0";
const AREAS = ["software", "video", "research", "operations"] as const;
const STATUSES = ["queued", "in_progress", "blocked", "review", "done", "cancelled"] as const;
const PRIORITIES = ["low", "normal", "high", "urgent"] as const;
const ASSIGNEES = ["unassigned", "chatgpt", "claude", "manus", "human"] as const;
const ACTORS = ["human", "chatgpt", "claude", "manus"] as const;

type JsonRecord = Record<string, unknown>;

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function jsonResponse(data: JsonRecord, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function textResult(value: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(value) }] };
}

function toolError(error: unknown) {
  const message = error instanceof Error ? error.message : "Unexpected server error";
  return { content: [{ type: "text" as const, text: message }], isError: true };
}

function requiredEnv(name: string): string {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Server configuration is missing: ${name}`);
  return value;
}

async function dbRequest(path: string, init: RequestInit = {}): Promise<unknown> {
  const supabaseUrl = requiredEnv("SUPABASE_URL").replace(/\/$/, "");
  const serviceKey = requiredEnv("SUPABASE_SERVICE_ROLE_KEY");
  const response = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: serviceKey,
      authorization: `Bearer ${serviceKey}`,
      "content-type": "application/json",
      ...(init.headers ?? {}),
    },
  });
  const body = await response.text();
  if (!response.ok) {
    throw new Error(`Database request failed with HTTP ${response.status}: ${body.slice(0, 500)}`);
  }
  return body ? JSON.parse(body) : null;
}

async function insertEvent(
  taskId: string,
  actor: typeof ACTORS[number],
  eventType: "created" | "status_changed" | "note",
  note = "",
): Promise<void> {
  await dbRequest("bridge_task_events", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ task_id: taskId, actor, event_type: eventType, note }),
  });
}

function buildServer(): McpServer {
  const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION });

  server.registerTool(
    "bridge_health",
    {
      title: "Bridge health",
      description: "Check whether the NEXORA AI Bridge is configured. Does not reveal credentials.",
      inputSchema: {},
    },
    async () => {
      const configured = Boolean(
        Deno.env.get("MCP_BEARER_TOKEN") &&
        Deno.env.get("SUPABASE_URL") &&
        Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")
      );
      return textResult({ name: SERVER_NAME, version: SERVER_VERSION, configured });
    },
  );

  server.registerTool(
    "create_task",
    {
      title: "Create shared task",
      description: "Create a shared software, video, research, or operations task for the AI team.",
      inputSchema: {
        title: z.string().min(1).max(160),
        description: z.string().max(4000).optional(),
        area: z.enum(AREAS),
        priority: z.enum(PRIORITIES).optional(),
        assignee: z.enum(ASSIGNEES).optional(),
        created_by: z.enum(ACTORS).optional(),
      },
    },
    async ({ title, description, area, priority, assignee, created_by }) => {
      try {
        const rows = await dbRequest("bridge_tasks", {
          method: "POST",
          headers: { Prefer: "return=representation" },
          body: JSON.stringify({
            title,
            description: description ?? "",
            area,
            priority: priority ?? "normal",
            assignee: assignee ?? "unassigned",
            created_by: created_by ?? "human",
          }),
        }) as Array<{ id: string; title: string; status: string }>;
        const task = rows[0];
        await insertEvent(task.id, created_by ?? "human", "created", "Task created");
        return textResult(task);
      } catch (error) {
        return toolError(error);
      }
    },
  );

  server.registerTool(
    "list_tasks",
    {
      title: "List shared tasks",
      description: "List a compact set of shared tasks. Results are capped at 25 to reduce context and token usage.",
      inputSchema: {
        status: z.enum(STATUSES).optional(),
        area: z.enum(AREAS).optional(),
        assignee: z.enum(ASSIGNEES).optional(),
        limit: z.number().int().min(1).max(25).optional(),
      },
    },
    async ({ status, area, assignee, limit }) => {
      try {
        const query = new URLSearchParams({
          select: "id,title,area,priority,assignee,status,created_by,created_at,updated_at",
          order: "updated_at.desc",
          limit: String(limit ?? 10),
        });
        if (status) query.set("status", `eq.${status}`);
        if (area) query.set("area", `eq.${area}`);
        if (assignee) query.set("assignee", `eq.${assignee}`);
        const rows = await dbRequest(`bridge_tasks?${query.toString()}`);
        return textResult(rows);
      } catch (error) {
        return toolError(error);
      }
    },
  );

  server.registerTool(
    "get_task",
    {
      title: "Get task details",
      description: "Read one task and its latest 10 handoff events.",
      inputSchema: { task_id: z.string().uuid() },
    },
    async ({ task_id }) => {
      try {
        const taskQuery = new URLSearchParams({ select: "*", id: `eq.${task_id}`, limit: "1" });
        const tasks = await dbRequest(`bridge_tasks?${taskQuery.toString()}`) as unknown[];
        if (!tasks.length) return toolError(new Error("Task not found"));
        const eventQuery = new URLSearchParams({
          select: "actor,event_type,note,created_at",
          task_id: `eq.${task_id}`,
          order: "created_at.desc",
          limit: "10",
        });
        const events = await dbRequest(`bridge_task_events?${eventQuery.toString()}`);
        return textResult({ task: tasks[0], events });
      } catch (error) {
        return toolError(error);
      }
    },
  );

  server.registerTool(
    "update_task_status",
    {
      title: "Update task status",
      description: "Change a task status and record who made the handoff. Use a short note; do not include secrets.",
      inputSchema: {
        task_id: z.string().uuid(),
        status: z.enum(STATUSES),
        actor: z.enum(ACTORS),
        note: z.string().max(2000).optional(),
      },
    },
    async ({ task_id, status, actor, note }) => {
      try {
        const query = new URLSearchParams({ id: `eq.${task_id}`, select: "id,title,status,updated_at" });
        const rows = await dbRequest(`bridge_tasks?${query.toString()}`, {
          method: "PATCH",
          headers: { Prefer: "return=representation" },
          body: JSON.stringify({ status, updated_at: new Date().toISOString() }),
        }) as Array<{ id: string }>;
        if (!rows.length) return toolError(new Error("Task not found"));
        await insertEvent(task_id, actor, "status_changed", note ?? `Status changed to ${status}`);
        return textResult(rows[0]);
      } catch (error) {
        return toolError(error);
      }
    },
  );

  return server;
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "access-control-allow-origin": "*",
        "access-control-allow-methods": "GET, POST, DELETE, OPTIONS",
        "access-control-allow-headers": "authorization, content-type, mcp-session-id, mcp-protocol-version, last-event-id",
      },
    });
  }

  const expectedToken = Deno.env.get("MCP_BEARER_TOKEN");
  const authHeader = request.headers.get("authorization") ?? "";
  const suppliedToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";

  if (!expectedToken || !constantTimeEqual(suppliedToken, expectedToken)) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }

  try {
    const server = buildServer();
    const transport = new WebStandardStreamableHTTPServerTransport();
    await server.connect(transport);
    return await transport.handleRequest(request);
  } catch (error) {
    console.error("MCP request failed", error);
    return jsonResponse({ error: "MCP request failed" }, 500);
  }
});
