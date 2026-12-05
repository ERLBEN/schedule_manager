create table if not exists public.schedules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 100),
  schedule_date date not null,
  created_at timestamptz not null default now()
);

alter table public.schedules enable row level security;

create policy "Users can view their own schedules"
on public.schedules for select to authenticated
using (auth.uid() = user_id);

create policy "Users can create their own schedules"
on public.schedules for insert to authenticated
with check (auth.uid() = user_id);
