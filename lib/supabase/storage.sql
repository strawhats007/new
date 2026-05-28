-- =====================================================
-- OtakuVaultBD — Storage Setup
-- 
-- STEP 1: Run THIS SQL in Supabase Dashboard → SQL Editor
-- (creates the is_admin helper + all storage RLS policies)
--
-- STEP 2: Then run the PowerShell script below to create
-- the buckets via Storage REST API (SQL can't write to
-- storage.buckets because the schema is owned by
-- supabase_storage_admin, not postgres)
-- =====================================================

-- ════════════════════════════════════════════════════
-- PART 1: RLS Recursion Fix (for all is_admin policies)
-- ════════════════════════════════════════════════════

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

drop policy if exists "Admins can read all profiles" on profiles;
drop policy if exists "Admins can manage products" on products;
drop policy if exists "Admins can read all orders" on orders;
drop policy if exists "Admins can update orders" on orders;
drop policy if exists "Admins can read all order items" on order_items;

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
-- PART 2: Storage RLS Policies
-- ════════════════════════════════════════════════════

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

-- avatars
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

-- order-attachments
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

-- Block anon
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
