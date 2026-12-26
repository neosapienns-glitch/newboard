-- Referensi migrasi NEWBOARD. Terapkan bersama rilis bayar_bon.html.
-- Fungsi memakai hak pemanggil dan kebijakan RLS yang berlaku.
create or replace function public.newboard_bayar_bon(
  p_agen_id text, p_cash numeric, p_transfer numeric, p_tanggal date,
  p_keterangan text, p_kuitansi text, p_saldo_terakhir numeric
)
returns jsonb language plpgsql security invoker set search_path = ''
as $$
declare
  v_toko text := public.newboard_current_toko_id();
  v_agen public.agen%rowtype;
  v_nota public.transaksi_pengiriman%rowtype;
  v_existing public.pembayaran_bon%rowtype;
  v_sisa numeric;
  v_ref text;
begin
  if v_toko is null then raise exception 'Akses toko ditolak.'; end if;
  if (public.newboard_current_role() in ('owner', 'admin', 'superadmin')) is not true then
    raise exception 'Peran tidak diizinkan membayar bon.';
  end if;
  if p_cash is null or p_transfer is null or p_cash < 0 or p_transfer < 0
     or p_cash::text in ('NaN', 'Infinity', '-Infinity')
     or p_transfer::text in ('NaN', 'Infinity', '-Infinity')
     or p_cash + p_transfer <= 0 or p_tanggal is null
     or nullif(btrim(p_kuitansi), '') is null then
    raise exception 'Data pembayaran tidak valid.';
  end if;
  select * into v_agen from public.agen
    where id = p_agen_id and toko_id = v_toko for update;
  if not found or nullif(btrim(v_agen.nama_agen), '') is null then
    raise exception 'Agen tidak ditemukan atau akses ditolak.';
  end if;
  select * into v_existing from public.pembayaran_bon
    where toko_id = v_toko and no_kuitansi = p_kuitansi limit 1;
  if found then
    if v_existing.nama_agen is distinct from v_agen.nama_agen
       or v_existing.bayar_cash is distinct from p_cash
       or v_existing.bayar_transfer is distinct from p_transfer
       or v_existing.tanggal is distinct from p_tanggal then
      raise exception 'Nomor kuitansi sudah digunakan.';
    end if;
    return jsonb_build_object('no_nota_referensi', v_existing.no_nota_referensi, 'sisa', v_existing.sisa_bon_akhir);
  end if;
  if coalesce(v_agen.saldo_bon, 0) is distinct from p_saldo_terakhir then
    raise exception 'Saldo berubah. Muat ulang data.';
  end if;
  v_sisa := coalesce(v_agen.saldo_bon, 0) - p_cash - p_transfer;
  select * into v_nota from public.transaksi_pengiriman
    where toko_id = v_toko and nama_agen = v_agen.nama_agen
    order by created_at desc nulls last, id desc limit 1 for update;
  v_ref := coalesce(v_nota.no_nota, 'NON-NOTA');
  insert into public.pembayaran_bon
    (toko_id, no_kuitansi, no_nota_referensi, tanggal, nama_agen, bon_sebelumnya,
     bayar_cash, bayar_transfer, sisa_bon_akhir, keterangan, diinput_oleh)
    values (v_toko, p_kuitansi, v_ref, p_tanggal, v_agen.nama_agen,
      coalesce(v_agen.saldo_bon, 0), p_cash, p_transfer, v_sisa, p_keterangan, auth.uid()::text);
  update public.agen set saldo_bon = v_sisa where id = p_agen_id and toko_id = v_toko;
  if not found then raise exception 'Saldo agen gagal diperbarui.'; end if;
  if v_nota.id is not null then
    update public.transaksi_pengiriman set sisa_akhir = v_sisa where id = v_nota.id and toko_id = v_toko;
    if not found then raise exception 'Nota gagal diperbarui.'; end if;
  end if;
  return jsonb_build_object('no_nota_referensi', v_ref, 'sisa', v_sisa);
end;
$$;
revoke all on function public.newboard_bayar_bon(text,numeric,numeric,date,text,text,numeric) from public, anon;
grant execute on function public.newboard_bayar_bon(text,numeric,numeric,date,text,text,numeric) to authenticated;
