import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type {
  AdminNotification,
  BookingFormValues,
  ContactFormValues,
  ContactInquiryRecord,
  LeadRecord,
  LeadStatus,
} from '../src/types/fittrack.ts';
import * as fileStore from './store.ts';

type FitTrackDatabase = Awaited<ReturnType<typeof fileStore.readStore>>;

interface LeadRow {
  id: string;
  reference_code: string;
  status: LeadStatus;
  created_at: string;
  full_name: string;
  email: string;
  mobile: string;
  preferred_location: string;
  interested_program: string;
  preferred_date: string;
  preferred_time: string;
  booking_type: BookingFormValues['bookingType'];
  message: string;
}

interface InquiryRow {
  id: string;
  reference_code: string;
  status: ContactInquiryRecord['status'];
  created_at: string;
  name: string;
  email: string;
  phone: string;
  preferred_location?: string;
  subject: string;
  message: string;
}

interface NotificationRow {
  id: string;
  type: AdminNotification['type'];
  title: string;
  summary: string;
  reference_code: string;
  created_at: string;
  read: boolean;
}

interface StaffAccountRow {
  id: number;
  email: string;
  salt: string;
  password_hash: string;
  created_at: string;
}

interface DuplicateBookingRpcResult {
  duplicate: true;
  existingRef: string;
}

interface NewBookingRpcResult {
  duplicate: false;
  lead: LeadRow;
  notification: NotificationRow;
}

interface NewInquiryRpcResult {
  inquiry: InquiryRow;
  notification: NotificationRow;
}

let supabaseClient: SupabaseClient | undefined;

function usesSupabase(): boolean {
  return Boolean(
    process.env.VERCEL ||
      process.env.NODE_ENV === 'production' ||
      process.env.SUPABASE_URL ||
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

function getSupabaseClient(): SupabaseClient {
  const url = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceRoleKey) {
    throw new Error(
      'Supabase is required in production. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.'
    );
  }
  supabaseClient ??= createClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  return supabaseClient;
}

function throwOnError(error: { message: string } | null, operation: string): void {
  if (error) {
    throw new Error(`${operation} failed: ${error.message}`);
  }
}

function mapLead(row: LeadRow): LeadRecord {
  return {
    id: row.id,
    referenceCode: row.reference_code,
    status: row.status,
    createdAt: row.created_at,
    fullName: row.full_name,
    email: row.email,
    mobile: row.mobile,
    preferredLocation: row.preferred_location,
    interestedProgram: row.interested_program,
    preferredDate: row.preferred_date,
    preferredTime: row.preferred_time,
    bookingType: row.booking_type,
    message: row.message,
  };
}

function mapInquiry(row: InquiryRow): ContactInquiryRecord {
  return {
    id: row.id,
    referenceCode: row.reference_code,
    status: row.status,
    createdAt: row.created_at,
    name: row.name,
    email: row.email,
    phone: row.phone,
    preferredLocation: row.preferred_location ?? 'FitTrack Coimbatore – Avinashi Road',
    subject: row.subject,
    message: row.message,
  };
}

function mapNotification(row: NotificationRow): AdminNotification {
  return {
    id: row.id,
    type: row.type,
    title: row.title,
    summary: row.summary,
    referenceCode: row.reference_code,
    createdAt: row.created_at,
    read: row.read,
  };
}

export async function readStore(): Promise<FitTrackDatabase> {
  if (!usesSupabase()) {
    return fileStore.readStore();
  }

  const supabase = getSupabaseClient();
  const [leadsResult, inquiriesResult, notificationsResult, staffResult] = await Promise.all([
    supabase.from('leads').select('*').order('created_at', { ascending: false }),
    supabase.from('contact_inquiries').select('*').order('created_at', { ascending: false }),
    supabase.from('admin_notifications').select('*').order('created_at', { ascending: false }),
    supabase.from('staff_accounts').select('*').eq('id', 1).maybeSingle(),
  ]);
  throwOnError(leadsResult.error, 'Loading leads');
  throwOnError(inquiriesResult.error, 'Loading contact inquiries');
  throwOnError(notificationsResult.error, 'Loading notifications');
  throwOnError(staffResult.error, 'Loading staff account');

  const leads = leadsResult.data as LeadRow[] | null;
  const inquiries = inquiriesResult.data as InquiryRow[] | null;
  const notifications = notificationsResult.data as NotificationRow[] | null;
  const staff = staffResult.data as StaffAccountRow | null;
  return {
    leads: (leads ?? []).map(mapLead),
    inquiries: (inquiries ?? []).map(mapInquiry),
    notifications: (notifications ?? []).map(mapNotification),
    staffAccount: staff
      ? {
          email: staff.email,
          salt: staff.salt,
          passwordHash: staff.password_hash,
          createdAt: staff.created_at,
        }
      : null,
  };
}

export async function createLeadBooking(
  payload: BookingFormValues
): Promise<
  | { duplicate: true; existingRef: string }
  | { duplicate: false; lead: LeadRecord; notification: AdminNotification }
> {
  if (!usesSupabase()) {
    return fileStore.createLeadBooking(payload);
  }

  const { data, error } = await getSupabaseClient().rpc('create_lead_booking', {
    p_payload: {
      referenceCode: fileStore.generateReferenceCode(
        payload.bookingType === 'Free Trial' ? 'FT-TRIAL' : 'FT-PT'
      ),
      ...payload,
    },
  });
  throwOnError(error, 'Creating booking');
  const result = data as DuplicateBookingRpcResult | NewBookingRpcResult | null;
  if (!result) {
    throw new Error('Creating booking returned no result.');
  }
  if (result.duplicate) {
    return result;
  }
  return {
    duplicate: false,
    lead: mapLead(result.lead),
    notification: mapNotification(result.notification),
  };
}

export async function createContactInquiry(
  payload: ContactFormValues
): Promise<{ inquiry: ContactInquiryRecord; notification: AdminNotification }> {
  if (!usesSupabase()) {
    return fileStore.createContactInquiry(payload);
  }

  const { data, error } = await getSupabaseClient().rpc('create_contact_inquiry', {
    p_payload: {
      referenceCode: fileStore.generateReferenceCode('FT-MSG'),
      ...payload,
    },
  });
  throwOnError(error, 'Creating contact inquiry');
  const result = data as NewInquiryRpcResult | null;
  if (!result) {
    throw new Error('Creating contact inquiry returned no result.');
  }
  return {
    inquiry: mapInquiry(result.inquiry),
    notification: mapNotification(result.notification),
  };
}

export async function updateLeadStatus(
  id: string,
  status: LeadStatus
): Promise<LeadRecord | null> {
  if (!usesSupabase()) {
    return fileStore.updateLeadStatus(id, status);
  }

  const { data, error } = await getSupabaseClient()
    .from('leads')
    .update({ status })
    .eq('id', id)
    .select('*')
    .maybeSingle();
  throwOnError(error, 'Updating lead');
  return data ? mapLead(data) : null;
}

export async function updateInquiryStatus(
  id: string,
  status: ContactInquiryRecord['status']
): Promise<ContactInquiryRecord | null> {
  if (!usesSupabase()) {
    return fileStore.updateInquiryStatus(id, status);
  }

  const { data, error } = await getSupabaseClient()
    .from('contact_inquiries')
    .update({ status })
    .eq('id', id)
    .select('*')
    .maybeSingle();
  throwOnError(error, 'Updating contact inquiry');
  return data ? mapInquiry(data) : null;
}

export async function markAllNotificationsRead(): Promise<number> {
  if (!usesSupabase()) {
    return fileStore.markAllNotificationsRead();
  }

  const { data, error } = await getSupabaseClient()
    .from('admin_notifications')
    .update({ read: true })
    .eq('read', false)
    .select('id');
  throwOnError(error, 'Marking notifications as read');
  return data?.length ?? 0;
}

export async function claimInitialStaffAccount(
  email: string,
  password: string
): Promise<{ ok: true } | { ok: false; reason: string }> {
  if (!usesSupabase()) {
    return fileStore.claimInitialStaffAccount(email, password);
  }

  const { salt, hash } = fileStore.hashPassword(password);
  const { error } = await getSupabaseClient().from('staff_accounts').insert({
    id: 1,
    email: email.trim().toLowerCase(),
    salt,
    password_hash: hash,
  });
  if (error?.code === '23505') {
    return { ok: false, reason: 'Staff account is already configured.' };
  }
  throwOnError(error, 'Creating staff account');
  return { ok: true };
}

export const verifyPasswordHash = fileStore.verifyPasswordHash;
