-- Referensi migrasi NEWBOARD. Terapkan sebelum merilis alur undangan.
begin;
create schema if not exists newboard_private;
revoke all on schema newboard_private from public, anon, authenticated;
create table if not exists newboard_private.staff_invites (
  token_hash bytea primary key,
  email text not null,
  toko_id text not null references public.toko(id) on delete cascade,
  created_by uuid not null,
  expires_at timestamptz not null
);
alter table newboard_private.staff_invites enable row level security;
revoke all on table newboard_private.staff_invites from public, anon, authenticated;

create or replace function public.newboard_create_staff_invite(p_email text, p_toko_id text)
returns text language plpgsql security definer set search_path = ''
as $$
declare
  v_email text := lower(btrim(p_email));
  v_token text := replace(pg_catalog.gen_random_uuid()::text, '-', '') ||
                  replace(pg_catalog.gen_random_uuid()::text, '-', '');
begin
  if auth.uid() is null or (
    public.current_user_is_superadmin() or
    (p_toko_id = public.newboard_current_toko_id() and
     public.newboard_current_role() in ('owner', 'admin'))
  ) is not true then raise exception 'Akses undangan ditolak.'; end if;
  if v_email is null or length(v_email) > 254 or
     v_email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$' then
    raise exception 'Email tidak valid.';
  end if;
  if not exists (select 1 from public.toko where id = p_toko_id and is_active is true) then
    raise exception 'Toko tidak aktif atau tidak ditemukan.';
  end if;
  delete from newboard_private.staff_invites where expires_at <= now();
  insert into newboard_private.staff_invites(token_hash, email, toko_id, created_by, expires_at)
    values (pg_catalog.sha256(pg_catalog.convert_to(v_token, 'UTF8')), v_email, p_toko_id, auth.uid(), now() + interval '24 hours');
  return v_token;
end;
$$;
revoke all on function public.newboard_create_staff_invite(text,text) from public, anon;
grant execute on function public.newboard_create_staff_invite(text,text) to authenticated;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare
  v_token text := nullif(btrim(new.raw_user_meta_data ->> 'invite_token'), '');
  v_store text;
  v_name text := coalesce(nullif(btrim(new.raw_user_meta_data ->> 'nama_lengkap'), ''), 'Pengguna');
  v_store_name text := nullif(btrim(new.raw_user_meta_data ->> 'nama_toko'), '');
begin
  if v_token is not null then
    delete from newboard_private.staff_invites
      where token_hash = pg_catalog.sha256(pg_catalog.convert_to(v_token, 'UTF8'))
        and email = lower(btrim(new.email)) and expires_at > now()
        and exists (select 1 from public.toko t where t.id = staff_invites.toko_id and t.is_active is true)
      returning toko_id into v_store;
    if not found then raise exception 'Undangan tidak valid atau sudah kedaluwarsa.'; end if;
    insert into public.profiles(id, toko_id, nama_lengkap, role)
      values (new.id, v_store, v_name, 'KARYAWAN');
  else
    if nullif(btrim(new.raw_user_meta_data ->> 'toko_id'), '') is not null or v_store_name is null then
      raise exception 'Nama toko atau undangan yang valid diperlukan.';
    end if;
    v_store := pg_catalog.gen_random_uuid()::text;
    insert into public.toko(id, nama_toko, alamat)
      values (v_store, v_store_name, nullif(btrim(new.raw_user_meta_data ->> 'alamat_toko'), ''));
    insert into public.profiles(id, toko_id, nama_lengkap, role)
      values (new.id, v_store, v_name, 'OWNER');
  end if;
  return new;
end;
$$;
revoke all on function public.handle_new_user() from public, anon, authenticated;
commit;
