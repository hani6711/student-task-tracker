-- Run once in the Supabase SQL Editor
create table if not exists public.tasks (
  id          bigint generated always as identity primary key,
  title       varchar(100) not null check (length(trim(title)) > 0),
  description text not null default '',
  priority    text not null check (priority in ('Low', 'Medium', 'High')),
  due_date    date not null,
  status      text not null default 'Pending' check (status in ('Pending', 'Done')),
  created_at  timestamptz not null default now()
);

-- Row Level Security stays on; this policy lets the backend (publishable key) manage tasks
alter table public.tasks enable row level security;
grant select, insert, update, delete on public.tasks to anon;

drop policy if exists "api can manage tasks" on public.tasks;
create policy "api can manage tasks" on public.tasks
  for all to anon using (true) with check (true);

insert into public.tasks (title, description, priority, due_date, status) values
  ('Finish Web Tech lab report', 'Add screenshots and export the PDF', 'High', '2026-12-23', 'Pending'),
  ('Revise Express middleware', 'Read lab notes on routing and error handling', 'Medium', '2026-12-27', 'Pending'),
  ('Submit database assignment', 'ER diagram and normalisation questions', 'High', '2026-12-29', 'Pending'),
  ('Return library books', 'Two books are due this week', 'Low', '2026-12-30', 'Done');
