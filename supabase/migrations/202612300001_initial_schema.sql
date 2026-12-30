create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  role text not null default 'user'
    check (role in ('user', 'admin')),
  created_at timestamptz default now()
);

create table public.content (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text not null,
  thumbnail_url text,
  media_url text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_at timestamptz default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  plan text not null default 'free'
    check (plan in ('free', 'premium')),
  status text not null default 'active'
    check (status in ('active', 'pending', 'past_due', 'cancelled')),
  provider text,
  provider_subscription_id text unique,
  current_period_start timestamptz,
  current_period_end timestamptz,
  created_at timestamptz default now()
);

create table public.payment_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  provider text not null,
  provider_event_id text not null unique,
  amount numeric(12,2) not null,
  currency text not null default 'ZAR',
  status text not null,
  event_type text,
  created_at timestamptz default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data ->> 'display_name',
      split_part(coalesce(new.email, ''), '@', 1)
    )
  );
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create schema if not exists private;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function private.is_admin() from public;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

alter table public.profiles enable row level security;
alter table public.content enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payment_events enable row level security;

revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (display_name, avatar_url) on public.profiles to authenticated;

create policy "Read own profile or admin"
on public.profiles for select to authenticated
using (id = (select auth.uid()) or (select private.is_admin()));

create policy "Update own profile"
on public.profiles for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

revoke all on public.content from anon, authenticated;
grant select on public.content to anon, authenticated;
grant insert, update, delete on public.content to authenticated;

create policy "Read published content"
on public.content for select to anon, authenticated
using (status = 'published');

create policy "Admins manage content"
on public.content for all to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

revoke all on public.subscriptions from anon, authenticated;
grant select on public.subscriptions to authenticated;

create policy "Read own subscriptions or admin"
on public.subscriptions for select to authenticated
using (user_id = (select auth.uid()) or (select private.is_admin()));

revoke all on public.payment_events from anon, authenticated;
grant select on public.payment_events to authenticated;

create policy "Read own payment history or admin"
on public.payment_events for select to authenticated
using (user_id = (select auth.uid()) or (select private.is_admin()));

create index content_status_idx on public.content(status);
create index content_category_idx on public.content(category);
create index subscriptions_user_id_idx on public.subscriptions(user_id);
create index payment_events_user_id_idx on public.payment_events(user_id);
