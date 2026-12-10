create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category text not null,
  description text not null,
  price_toman bigint not null check (price_toman >= 0),
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null,
  body text not null,
  seo_title text not null,
  seo_description text not null,
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.products enable row level security;
alter table public.posts enable row level security;

create policy "Admins can read their own allowlist row"
  on public.admin_users for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Public can read published products and admins can read all"
  on public.products for select to anon, authenticated
  using (
    is_published or exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );
create policy "Admins can add products"
  on public.products for insert to authenticated
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));
create policy "Admins can update products"
  on public.products for update to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));
create policy "Admins can delete products"
  on public.products for delete to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create policy "Public can read published posts and admins can read all"
  on public.posts for select to anon, authenticated
  using (
    is_published or exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );
create policy "Admins can add posts"
  on public.posts for insert to authenticated
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));
create policy "Admins can update posts"
  on public.posts for update to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));
create policy "Admins can delete posts"
  on public.posts for delete to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

grant select on public.products, public.posts to anon, authenticated;
grant insert, update, delete on public.products, public.posts to authenticated;
grant select on public.admin_users to anon, authenticated;
