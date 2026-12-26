-- Referensi migrasi untuk ditinjau bersama aturan peran NEWBOARD.
-- Kebijakan toko yang ada tetap berlaku. Kebijakan ini menambah pembatas peran.
begin;
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'kas_manual', 'karyawan_kasbon_tabungan', 'pembayaran_bon',
    'pembelian_detail', 'pembelian_header', 'produksi_harian',
    'rekap_laporan_driver', 'riwayat_gajian', 'stok_keluar_bahan',
    'stok_masuk', 'tarif_karyawan', 'validasi_kas'
  ] loop
    execute format(
      'create policy newboard_management_role on public.%I as restrictive for all to authenticated using ((select public.newboard_current_role()) in (''owner'',''admin'',''superadmin'')) with check ((select public.newboard_current_role()) in (''owner'',''admin'',''superadmin''))',
      tbl
    );
  end loop;
  foreach tbl in array array['harga_agen', 'karyawan', 'kendaraan'] loop
    execute format(
      'create policy newboard_management_insert on public.%I as restrictive for insert to authenticated with check ((select public.newboard_current_role()) in (''owner'',''admin'',''superadmin''))', tbl);
    execute format(
      'create policy newboard_management_update on public.%I as restrictive for update to authenticated using ((select public.newboard_current_role()) in (''owner'',''admin'',''superadmin'')) with check ((select public.newboard_current_role()) in (''owner'',''admin'',''superadmin''))', tbl);
    execute format(
      'create policy newboard_management_delete on public.%I as restrictive for delete to authenticated using ((select public.newboard_current_role()) in (''owner'',''admin'',''superadmin''))', tbl);
  end loop;
end
$$;
commit;
