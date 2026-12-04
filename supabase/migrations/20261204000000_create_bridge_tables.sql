-- NEXORA AI Bridge v0.1
-- Task metadata only. Do not store source files, API keys, or private personal data here.

create table if not exists public.bridge_tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 160),
  description text not null default '' check (char_length(description) <= 4000),
  area text not null check (area in ('software', 'video', 'research', 'operations')),
  priority text not null default 'normal' check (priority in ('low', 'normal', 'high', 'urgent')),
  assignee text not null default 'unassigned' check (assignee in ('unassigned', 'chatgpt', 'claude', 'manus', 'human')),
  status text not null default 'queued' check (status in ('queued', 'in_progress', 'blocked', 'review', 'done', 'cancelled')),
  created_by text not null default 'human' check (created_by in ('human', 'chatgpt', 'claude', 'manus')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists bridge_tasks_status_updated_idx
  on public.bridge_tasks (status, updated_at desc);

create index if not exists bridge_tasks_area_updated_idx
  on public.bridge_tasks (area, updated_at desc);

create table if not exists public.bridge_task_events (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references public.bridge_tasks(id) on delete cascade,
  actor text not null check (actor in ('human', 'chatgpt', 'claude', 'manus')),
  event_type text not null check (event_type in ('created', 'status_changed', 'note')),
  note text not null default '' check (char_length(note) <= 2000),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists bridge_task_events_task_created_idx
  on public.bridge_task_events (task_id, created_at desc);

alter table public.bridge_tasks enable row level security;
alter table public.bridge_task_events enable row level security;

-- No direct access for browser/client roles. The Edge Function uses the server-only service role.
revoke all on table public.bridge_tasks from anon, authenticated;
revoke all on table public.bridge_task_events from anon, authenticated;
grant all on table public.bridge_tasks to service_role;
grant all on table public.bridge_task_events to service_role;
