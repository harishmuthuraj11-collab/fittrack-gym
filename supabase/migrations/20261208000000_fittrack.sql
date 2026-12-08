create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  status text not null default 'New'
    check (status in ('New', 'Contacted', 'Trial Scheduled', 'Completed')),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  mobile text not null,
  preferred_location text not null,
  interested_program text not null,
  preferred_date text not null,
  preferred_time text not null,
  booking_type text not null
    check (booking_type in ('Free 7-Day Trial', 'Personal Training Consultation')),
  message text not null default ''
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  status text not null default 'Unread' check (status in ('Unread', 'Replied')),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  subject text not null,
  message text not null
);

create index if not exists contact_inquiries_created_at_idx
  on public.contact_inquiries (created_at desc);

create table if not exists public.admin_notifications (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('trial_booking', 'consultation_booking', 'contact_inquiry')),
  title text not null,
  summary text not null,
  reference_code text not null,
  created_at timestamptz not null default now(),
  read boolean not null default false
);

create index if not exists admin_notifications_created_at_idx
  on public.admin_notifications (created_at desc);

create table if not exists public.staff_accounts (
  id smallint primary key check (id = 1),
  email text not null unique,
  salt text not null,
  password_hash text not null,
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;
alter table public.contact_inquiries enable row level security;
alter table public.admin_notifications enable row level security;
alter table public.staff_accounts enable row level security;

revoke all on public.leads, public.contact_inquiries, public.admin_notifications, public.staff_accounts
  from anon, authenticated;
grant all on public.leads, public.contact_inquiries, public.admin_notifications, public.staff_accounts
  to service_role;

create or replace function public.create_lead_booking(p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  normalized_email text := lower(trim(coalesce(p_payload ->> 'email', '')));
  normalized_mobile text := right(regexp_replace(coalesce(p_payload ->> 'mobile', ''), '[^0-9]', '', 'g'), 10);
  existing_lead public.leads%rowtype;
  inserted_lead public.leads%rowtype;
  inserted_notification public.admin_notifications%rowtype;
begin
  perform pg_advisory_xact_lock(hashtext(normalized_email)::bigint);
  if length(normalized_mobile) = 10 then
    perform pg_advisory_xact_lock(hashtext(normalized_mobile)::bigint);
  end if;

  select * into existing_lead
  from public.leads
  where created_at >= now() - interval '24 hours'
    and (
      lower(email) = normalized_email
      or (
        length(normalized_mobile) = 10
        and right(regexp_replace(mobile, '[^0-9]', '', 'g'), 10) = normalized_mobile
      )
    )
    and booking_type = p_payload ->> 'bookingType'
    and preferred_location = p_payload ->> 'preferredLocation'
    and preferred_date = p_payload ->> 'preferredDate'
  order by created_at desc
  limit 1;

  if found then
    return jsonb_build_object('duplicate', true, 'existingRef', existing_lead.reference_code);
  end if;

  insert into public.leads (
    reference_code, full_name, email, mobile, preferred_location, interested_program,
    preferred_date, preferred_time, booking_type, message
  ) values (
    p_payload ->> 'referenceCode',
    trim(p_payload ->> 'fullName'),
    normalized_email,
    trim(p_payload ->> 'mobile'),
    p_payload ->> 'preferredLocation',
    p_payload ->> 'interestedProgram',
    p_payload ->> 'preferredDate',
    p_payload ->> 'preferredTime',
    p_payload ->> 'bookingType',
    trim(coalesce(p_payload ->> 'message', ''))
  ) returning * into inserted_lead;

  insert into public.admin_notifications (type, title, summary, reference_code)
  values (
    case
      when inserted_lead.booking_type = 'Free 7-Day Trial' then 'trial_booking'
      else 'consultation_booking'
    end,
    format('New %s: %s', inserted_lead.booking_type, inserted_lead.full_name),
    format(
      '%s at %s on %s (%s) · %s',
      inserted_lead.interested_program,
      inserted_lead.preferred_location,
      inserted_lead.preferred_date,
      inserted_lead.preferred_time,
      inserted_lead.mobile
    ),
    inserted_lead.reference_code
  ) returning * into inserted_notification;

  return jsonb_build_object(
    'duplicate', false,
    'lead', to_jsonb(inserted_lead),
    'notification', to_jsonb(inserted_notification)
  );
end;
$$;

create or replace function public.create_contact_inquiry(p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  inserted_inquiry public.contact_inquiries%rowtype;
  inserted_notification public.admin_notifications%rowtype;
begin
  insert into public.contact_inquiries (reference_code, name, email, phone, subject, message)
  values (
    p_payload ->> 'referenceCode',
    trim(p_payload ->> 'name'),
    lower(trim(p_payload ->> 'email')),
    trim(p_payload ->> 'phone'),
    trim(p_payload ->> 'subject'),
    trim(p_payload ->> 'message')
  ) returning * into inserted_inquiry;

  insert into public.admin_notifications (type, title, summary, reference_code)
  values (
    'contact_inquiry',
    format('New Contact Inquiry: %s', inserted_inquiry.subject),
    format('From %s (%s · %s)', inserted_inquiry.name, inserted_inquiry.phone, inserted_inquiry.email),
    inserted_inquiry.reference_code
  ) returning * into inserted_notification;

  return jsonb_build_object(
    'inquiry', to_jsonb(inserted_inquiry),
    'notification', to_jsonb(inserted_notification)
  );
end;
$$;

revoke all on function public.create_lead_booking(jsonb) from public, anon, authenticated;
revoke all on function public.create_contact_inquiry(jsonb) from public, anon, authenticated;
grant execute on function public.create_lead_booking(jsonb) to service_role;
grant execute on function public.create_contact_inquiry(jsonb) to service_role;
