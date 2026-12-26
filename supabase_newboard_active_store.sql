-- Toko yang diarsipkan tidak dapat mengakses data operasional.
create or replace function public.newboard_current_toko_id()
returns text language sql stable security definer set search_path = ''
as $$
  select p.toko_id
  from public.profiles p
  join public.toko t on t.id = p.toko_id
  where p.id = (select auth.uid())
    and t.is_active is true
    and nullif(btrim(p.role), '') is not null
$$;
