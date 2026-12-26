create table if not exists public.transaksi_pengiriman_checklist (
  id uuid primary key default gen_random_uuid(),
  toko_id text not null,
  no_nota text not null,
  nama_agen text not null,
  items jsonb not null default '[]'::jsonb,
  status text not null default 'awaiting_checker'
    check (status in ('awaiting_checker', 'awaiting_cashier', 'ready_for_driver', 'completed')),
  created_by uuid references auth.users(id),
  checker_name text,
  cashier_name text,
  driver_name text,
  driver_actuals jsonb not null default '[]'::jsonb,
  difference_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (toko_id, no_nota)
);

alter table public.transaksi_pengiriman_checklist
  add column if not exists diskon numeric not null default 0;

alter table public.transaksi_pengiriman
  add column if not exists diskon numeric not null default 0;

create index if not exists transaksi_pengiriman_checklist_queue_idx
  on public.transaksi_pengiriman_checklist (toko_id, status, created_at);

grant select, insert, update on public.transaksi_pengiriman_checklist to authenticated;

alter table public.transaksi_pengiriman_checklist enable row level security;

drop policy if exists "same store can view delivery checklist"
  on public.transaksi_pengiriman_checklist;
create policy "same store can view delivery checklist"
  on public.transaksi_pengiriman_checklist for select to authenticated
  using (
    toko_id = (select p.toko_id::text from public.profiles p where p.id = auth.uid())
  );

drop policy if exists "same store can create delivery checklist"
  on public.transaksi_pengiriman_checklist;
create policy "same store can create delivery checklist"
  on public.transaksi_pengiriman_checklist for insert to authenticated
  with check (
    toko_id = (select p.toko_id::text from public.profiles p where p.id = auth.uid())
    and (
      lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%admin%'
      or lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%owner%'
      or lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%kasir%'
      or lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%cashier%'
      or lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%checker%'
    )
  );

drop policy if exists "same store can update delivery checklist"
  on public.transaksi_pengiriman_checklist;
create policy "same store can update delivery checklist"
  on public.transaksi_pengiriman_checklist for update to authenticated
  using (
    toko_id = (select p.toko_id::text from public.profiles p where p.id = auth.uid())
    and (
      lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%admin%'
      or lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%owner%'
      or (status = 'awaiting_checker'
        and lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%checker%')
      or (status = 'awaiting_cashier'
        and (
          lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%kasir%'
          or lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%cashier%'
        ))
      or (status = 'ready_for_driver'
        and (
          lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%driver%'
          or lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%supir%'
          or lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%motoris%'
        ))
      or (status = 'completed'
        and items ->> 'jenis_transaksi' = 'belanja_toko'
        and (
          lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%kasir%'
          or lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%cashier%'
        ))
    )
  )
  with check (
    toko_id = (select p.toko_id::text from public.profiles p where p.id = auth.uid())
    and (
      lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%admin%'
      or lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%owner%'
      or (status = 'awaiting_cashier'
        and lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%checker%')
      or (status = 'ready_for_driver'
        and (
          lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%kasir%'
          or lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%cashier%'
        ))
      or (status = 'completed'
        and (
          lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%driver%'
          or lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%supir%'
          or lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%motoris%'
        ))
      or (status = 'completed'
        and items ->> 'jenis_transaksi' = 'belanja_toko'
        and (
          lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%kasir%'
          or lower(coalesce((select p.role from public.profiles p where p.id = auth.uid()), '')) like '%cashier%'
        ))
    )
  );
