create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  appointment_date date not null,
  time_slot text not null check (time_slot ~ '^\d{2}:\d{2}$'),
  patient_name text not null check (char_length(trim(patient_name)) between 2 and 120),
  patient_age smallint not null check (patient_age between 1 and 120),
  patient_phone text not null check (patient_phone ~ '^\d{10}$'),
  health_problem text not null check (char_length(trim(health_problem)) between 2 and 500),
  language text not null default 'en' check (language in ('en', 'hi')),
  status text not null default 'booked' check (status in ('booked', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

create unique index if not exists appointments_active_slot_unique_idx
  on public.appointments (appointment_date, time_slot)
  where status in ('booked', 'completed');

alter table public.appointments enable row level security;
revoke all on table public.appointments from anon, authenticated;
grant insert on table public.appointments to anon, authenticated;

create policy "Anyone can book an appointment"
  on public.appointments
  for insert
  to anon, authenticated
  with check (
    status = 'booked'
    and appointment_date >= (timezone('Asia/Kolkata', now()))::date
    and char_length(trim(patient_name)) >= 2
    and patient_age between 1 and 120
    and patient_phone ~ '^\d{10}$'
    and char_length(trim(health_problem)) >= 2
  );

create table if not exists public.booked_slots (
  id uuid primary key default gen_random_uuid(),
  appointment_date date not null,
  time_slot text not null check (time_slot ~ '^\d{2}:\d{2}$'),
  status text not null default 'booked' check (status = 'booked'),
  created_at timestamptz not null default now(),
  constraint booked_slots_date_slot_unique unique (appointment_date, time_slot)
);

alter table public.booked_slots replica identity full;
alter table public.booked_slots enable row level security;
revoke all on table public.booked_slots from anon, authenticated;
grant select on table public.booked_slots to anon, authenticated;

create policy "Anyone can view booked time slots"
  on public.booked_slots
  for select
  to anon, authenticated
  using ( true );

create or replace function private.sync_appointment_to_booked_slots()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (tg_op = 'DELETE') then
    delete from public.booked_slots
    where appointment_date = old.appointment_date
      and time_slot = old.time_slot;
    return old;
  end if;

  if (tg_op = 'UPDATE') then
    if (old.appointment_date <> new.appointment_date or old.time_slot <> new.time_slot) then
      delete from public.booked_slots
      where appointment_date = old.appointment_date
        and time_slot = old.time_slot;
    end if;
  end if;

  if (new.status in ('booked', 'completed')) then
    insert into public.booked_slots (appointment_date, time_slot, status)
    values (new.appointment_date, new.time_slot, 'booked')
    on conflict (appointment_date, time_slot)
    do update set status = 'booked';
  else
    delete from public.booked_slots
    where appointment_date = new.appointment_date
      and time_slot = new.time_slot;
  end if;

  return new;
end;
$$;

revoke all on function private.sync_appointment_to_booked_slots() from public, anon, authenticated;

drop trigger if exists trg_sync_appointment_booked_slots on public.appointments;
create trigger trg_sync_appointment_booked_slots
  after insert or update or delete on public.appointments
  for each row
  execute function private.sync_appointment_to_booked_slots();

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'booked_slots'
  ) then
    alter publication supabase_realtime add table public.booked_slots;
  end if;
end;
$$;
