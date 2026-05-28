-- =====================================================
-- OtakuVaultBD — RLS Recursion Fix + Storage Setup
-- Safe to re-run. Uses IF NOT EXISTS / DROP POLICY IF EXISTS.
-- =====================================================

-- ════════════════════════════════════════════════════
-- PART 1: RLS Recursion Fix
-- ════════════════════════════════════════════════════

-- 1a. Create security definer helper (bypasses RLS, no recursion)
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

-- 1b. Drop ALL old policies that inline-query profiles (cause recursion)
drop policy if exists "Admins can read all profiles" on profiles;
drop policy if exists "Admins can manage products" on products;
drop policy if exists "Admins can read all orders" on orders;
drop policy if exists "Admins can update orders" on orders;
drop policy if exists "Admins can read all order items" on order_items;

-- 1c. Recreate using is_admin() (security definer ⇒ no recursion)
create policy "Admins can read all profiles"
  on profiles for select
  using (public.is_admin());

create policy "Admins can manage products"
  on products for all
  using (public.is_admin());

create policy "Admins can read all orders"
  on orders for select
  using (public.is_admin());

create policy "Admins can update orders"
  on orders for update
  using (public.is_admin());

create policy "Admins can read all order items"
  on order_items for select
  using (public.is_admin());


-- ════════════════════════════════════════════════════
-- PART 2: Supabase Storage Setup
-- ════════════════════════════════════════════════════

-- 2a. Create storage buckets (PRIVATE)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('avatars', 'avatars', false, 2097152, array['image/jpeg', 'image/png', 'image/webp']),
  ('order-attachments', 'order-attachments', false, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
on conflict (id) do nothing;

-- 2b. Drop any existing storage policies (safe re-run)
drop policy if exists "Users can upload own avatar" on storage.objects;
drop policy if exists "Users can read own avatar" on storage.objects;
drop policy if exists "Users can update own avatar" on storage.objects;
drop policy if exists "Users can delete own avatar" on storage.objects;

drop policy if exists "Users can upload own attachment" on storage.objects;
drop policy if exists "Users can read own attachment" on storage.objects;
drop policy if exists "Users can delete own attachment" on storage.objects;

drop policy if exists "No public upload to avatars" on storage.objects;
drop policy if exists "No public read from avatars" on storage.objects;
drop policy if exists "No public upload to attachments" on storage.objects;
drop policy if exists "No public read from attachments" on storage.objects;

-- 2c. RLS: avatars bucket
create policy "Users can upload own avatar"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users can read own avatar"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'avatars'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_admin()
    )
  );

create policy "Users can update own avatar"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users can delete own avatar"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- 2d. RLS: order-attachments bucket
create policy "Users can upload own attachment"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'order-attachments'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users can read own attachment"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'order-attachments'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_admin()
    )
  );

create policy "Users can delete own attachment"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'order-attachments'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- 2e. Block public (unauthenticated) access
create policy "No public upload to avatars"
  on storage.objects for insert
  to anon
  with check (false);

create policy "No public read from avatars"
  on storage.objects for select
  to anon
  using (false);

create policy "No public upload to attachments"
  on storage.objects for insert
  to anon
  with check (false);

create policy "No public read from attachments"
  on storage.objects for select
  to anon
  using (false);
