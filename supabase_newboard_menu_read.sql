-- Referensi migrasi. Izinkan toko membaca pengaturan menu miliknya.
create policy newboard_permission_store_read
  on public.store_page_permissions for select to authenticated
  using (store_id = (select public.newboard_current_toko_id()));
