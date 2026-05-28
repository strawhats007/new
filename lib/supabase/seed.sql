-- =====================================================
-- OtakuVaultBD — Full Schema + Seed Data
-- Run this ONCE in Supabase SQL Editor
-- =====================================================

-- 0. Extensions
create extension if not exists "pgcrypto";

-- 1. Helper: check if current user is admin (security definer ⇒ no recursion)
create or replace function public.is_admin()
returns boolean
language plpgsql
security definer
stable
as $$
begin
  return exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
end;
$$;

-- 2. Profiles (extends auth.users)
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  phone text,
  avatar_url text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  updated_at timestamptz default now()
);

alter table profiles enable row level security;

drop policy if exists "Users can view own profile" on profiles;
create policy "Users can view own profile"
  on profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can update own profile" on profiles;
create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

drop policy if exists "Admins can read all profiles" on profiles;
create policy "Admins can read all profiles"
  on profiles for select
  using (is_admin());

-- Auto-create profile on signup
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- 2. Products
create table if not exists products (
  id serial primary key,
  name text not null,
  price numeric(10,2) not null,
  original_price numeric(10,2),
  image text not null,
  second_image text,
  hover_image_url text,
  category text,
  series text,
  scale text,
  material text,
  size text,
  stock integer default 0,
  badge text,
  is_preorder boolean default false,
  created_at timestamptz default now()
);

alter table products enable row level security;

drop policy if exists "Public can view products" on products;
create policy "Public can view products"
  on products for select
  using (true);

drop policy if exists "Admins can manage products" on products;
create policy "Admins can manage products"
  on products for all
  using (is_admin());

-- 3. Cart Items
create table if not exists cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  product_id integer not null references products on delete cascade,
  quantity integer not null default 1 check (quantity > 0),
  created_at timestamptz default now(),
  unique (user_id, product_id)
);

alter table cart_items enable row level security;

drop policy if exists "Users can manage own cart" on cart_items;
create policy "Users can manage own cart"
  on cart_items for all
  using (auth.uid() = user_id);

-- 4. Orders
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users,
  order_id text not null,
  customer_name text not null,
  phone text not null,
  email text,
  address text not null,
  city text not null,
  subtotal numeric(10,2) not null,
  delivery_fee numeric(10,2) not null default 150,
  discount numeric(10,2) not null default 0,
  total numeric(10,2) not null,
  payment_method text not null,
  note text,
  status text not null default 'Pending' check (status in ('Pending', 'Processing', 'Delivered', 'Cancelled')),
  created_at timestamptz default now()
);

alter table orders enable row level security;

drop policy if exists "Users can insert orders" on orders;
create policy "Users can insert orders"
  on orders for insert
  with check (true);

drop policy if exists "Users can view own orders" on orders;
create policy "Users can view own orders"
  on orders for select
  using (auth.uid() = user_id);

drop policy if exists "Admins can read all orders" on orders;
create policy "Admins can read all orders"
  on orders for select
  using (is_admin());

drop policy if exists "Admins can update orders" on orders;
create policy "Admins can update orders"
  on orders for update
  using (is_admin());

-- 5. Order Items
create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders on delete cascade,
  product_id integer not null references products on delete cascade,
  product_name text not null,
  product_image text not null,
  price numeric(10,2) not null,
  quantity integer not null,
  created_at timestamptz default now()
);

alter table order_items enable row level security;

drop policy if exists "Users can view own order items" on order_items;
create policy "Users can view own order items"
  on order_items for select
  using (
    exists (select 1 from orders where id = order_items.order_id and orders.user_id = auth.uid())
  );

drop policy if exists "Admins can read all order items" on order_items;
create policy "Admins can read all order items"
  on order_items for select
  using (is_admin());

drop policy if exists "Users can insert order items" on order_items;
create policy "Users can insert order items"
  on order_items for insert
  with check (true);

-- 6. Discount Codes
create table if not exists discount_codes (
  id serial primary key,
  code text not null unique,
  percentage integer not null check (percentage > 0 and percentage <= 100),
  expiry_date date,
  active boolean default true,
  created_at timestamptz default now()
);

alter table discount_codes enable row level security;

drop policy if exists "Anyone can read active codes" on discount_codes;
create policy "Anyone can read active codes"
  on discount_codes for select
  using (active = true and (expiry_date is null or expiry_date >= current_date));

-- 7. Seed: Products
insert into products (name, price, original_price, image, category, series, scale, material, size, stock, badge) values
  ('Monkey D. Luffy - Gear 5', 2899, 3599, '/images/luffy_gear5_1779161050741.png', 'Action Figures', 'One Piece', '1/8 Scale', 'PVC', '20cm', 10, '-20%'),
  ('Naruto Uzumaki - Sage Mode', 4199, null, '/images/naruto_sage_1779161069637.png', 'Statues/PVC', 'Naruto', '1/7 Scale', 'PVC', '24cm', 5, 'NEW'),
  ('Nezuko Kamado - Demon Form', 3499, null, '/images/nezuko_demon_1779161090026.png', 'Statues/PVC', 'Demon Slayer', '1/8 Scale', 'PVC', '18cm', 8, 'HOT'),
  ('Goku - Ultra Instinct', 8999, null, '/images/goku_ui_1779161109260.png', 'Statues/PVC', 'Dragon Ball Z', '1/4 Scale', 'PVC', '32cm', 3, null),
  ('Gojo Satoru - Blindfolded', 4749, 5599, '/images/gojo_satoru_1779161136685.png', 'Action Figures', 'Jujutsu Kaisen', '1/7 Scale', 'PVC', '22cm', 7, '-15%'),
  ('Eren Yeager - Founding Titan', 5299, null, '/images/eren_yeager_1779161155761.png', 'Action Figures', 'Attack on Titan', '1/8 Scale', 'PVC', '26cm', 4, 'NEW'),
  ('Izuku Midoriya - Full Cowl', 3199, null, '/images/izuku_midoriya_1779161169887.png', 'Statues/PVC', 'My Hero Academia', '1/8 Scale', 'PVC', '20cm', 6, null),
  ('Roronoa Zoro - Wado Ichimonji', 1499, 1999, '/images/zoro_wado_1779161184154.png', 'Nendoroids', 'One Piece', 'Chibi/SD', 'PVC', '10cm', 15, '-25%'),
  ('Rengoku Kyojuro - Flame Hashira', 4899, null, '/images/rengoku_flame_1779161199200.png', 'Statues/PVC', 'Demon Slayer', '1/7 Scale', 'PVC', '25cm', 0, 'PRE-ORDER')
on conflict (id) do nothing;

-- 8. Seed: Discount Codes
insert into discount_codes (code, percentage, expiry_date, active) values
  ('WELCOME10', 10, '2026-12-31', true),
  ('OTAKU10', 10, '2026-12-31', true),
  ('OTAKU20', 20, '2026-12-31', true),
  ('VAULT20', 20, '2026-12-31', true)
on conflict (code) do nothing;
