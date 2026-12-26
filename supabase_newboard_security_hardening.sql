-- NEWBOARD multidb. Perlindungan akses toko dan pendaftaran.
-- Skema ditinjau pada proyek brxwhppefkycvghjqklh.
-- Tidak menghapus atau mengubah data bisnis yang sudah ada.
begin;

create or replace function public.newboard_current_toko_id()
returns text language sql stable security definer set search_path = ''
as $$
  select p.toko_id from public.profiles p where p.id = (select auth.uid())
$$;
create or replace function public.newboard_current_role()
returns text language sql stable security definer set search_path = ''
as $$
  select lower(coalesce(p.role, '')) from public.profiles p where p.id = (select auth.uid())
$$;
revoke all on function public.newboard_current_toko_id() from public, anon;
revoke all on function public.newboard_current_role() from public, anon;
grant execute on function public.newboard_current_toko_id(), public.newboard_current_role() to authenticated;

-- Metadata pengguna tidak boleh menentukan keanggotaan toko atau peran.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare
  new_store_id text := pg_catalog.gen_random_uuid()::text;
  store_name text := nullif(btrim(new.raw_user_meta_data ->> 'nama_toko'), '');
  person_name text := coalesce(nullif(btrim(new.raw_user_meta_data ->> 'nama_lengkap'), ''), 'Pemilik');
begin
  if nullif(btrim(new.raw_user_meta_data ->> 'toko_id'), '') is not null then
    raise exception 'Pendaftaran ke toko yang ada memerlukan undangan yang diverifikasi.';
  end if;
  if store_name is null then
    raise exception 'Nama toko wajib diisi untuk pendaftaran pemilik.';
  end if;
  insert into public.toko (id, nama_toko, alamat)
    values (new_store_id, store_name, nullif(btrim(new.raw_user_meta_data ->> 'alamat_toko'), ''));
  insert into public.profiles (id, toko_id, nama_lengkap, role)
    values (new.id, new_store_id, person_name, 'OWNER');
  return new;
end;
$$;
revoke all on function public.handle_new_user() from public, anon, authenticated;

-- Batasi tabel operasional ke toko pada profil yang dikelola server.
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'agen','barang','harga_agen','karyawan','karyawan_kasbon_tabungan',
    'kas_manual','kendaraan','pekerjaan','pembayaran_bon','pembelian_detail',
    'pembelian_header','pesanan_pending','produksi_harian','rekap_laporan_driver',
    'riwayat_gajian','stok_keluar_bahan','stok_masuk','tarif_karyawan',
    'transaksi_pengiriman','transaksi_pengiriman_detail','validasi_kas'
  ] loop
    execute format('alter table public.%I enable row level security', tbl);
    execute format('revoke all on table public.%I from public, anon, authenticated', tbl);
    execute format('grant select, insert, update, delete on table public.%I to authenticated', tbl);
    execute format('create policy newboard_store_access on public.%I for all to authenticated using (toko_id::text = (select public.newboard_current_toko_id())) with check (toko_id::text = (select public.newboard_current_toko_id()))', tbl);
  end loop;
end
$$;

alter table public.profiles enable row level security;
revoke all on table public.profiles from public, anon, authenticated;
grant select on table public.profiles to authenticated;
create policy newboard_profile_read on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.current_user_is_superadmin()));

alter table public.toko enable row level security;
revoke all on table public.toko from public, anon, authenticated;
grant select, update on table public.toko to authenticated;
create policy newboard_store_read on public.toko for select to authenticated
  using (id = (select public.newboard_current_toko_id()) or (select public.current_user_is_superadmin()));
create policy newboard_store_update on public.toko for update to authenticated
  using ((id = (select public.newboard_current_toko_id()) and
          (select public.newboard_current_role()) in ('owner','admin')) or
         (select public.current_user_is_superadmin()))
  with check ((id = (select public.newboard_current_toko_id()) and
               (select public.newboard_current_role()) in ('owner','admin')) or
              (select public.current_user_is_superadmin()));

alter table public.store_page_permissions enable row level security;
revoke all on table public.store_page_permissions from public, anon, authenticated;
grant select, insert, update, delete on table public.store_page_permissions to authenticated;
create policy newboard_permission_admin on public.store_page_permissions for all to authenticated
  using ((select public.current_user_is_superadmin()))
  with check ((select public.current_user_is_superadmin()));

alter table public.riwayat_bon enable row level security;
revoke all on table public.riwayat_bon from public, anon, authenticated;
grant select, insert, update, delete on table public.riwayat_bon to authenticated;
create policy newboard_bon_store on public.riwayat_bon for all to authenticated
  using (exists (select 1 from public.agen a where a.id = riwayat_bon.agen_id and a.toko_id = (select public.newboard_current_toko_id())))
  with check (exists (select 1 from public.agen a where a.id = riwayat_bon.agen_id and a.toko_id = (select public.newboard_current_toko_id())));

-- Pertahankan kebijakan checklist yang sudah ada dan hilangkan akses anonim.
revoke all on table public.transaksi_pengiriman_checklist from public, anon, authenticated;
grant select, insert, update on table public.transaksi_pengiriman_checklist to authenticated;

revoke all on function public.current_user_is_superadmin() from public, anon;
grant execute on function public.current_user_is_superadmin() to authenticated;
alter function public.current_user_is_superadmin() set search_path = '';
-- RPC lama belum memiliki validasi tipe dan nilai yang memadai untuk akses publik.
revoke all on function public.simpan_penerimaan_stok(uuid,text,text,jsonb) from public, anon, authenticated;
revoke all on function public.simpan_stok_keluar(uuid,text,jsonb) from public, anon, authenticated;
commit;
