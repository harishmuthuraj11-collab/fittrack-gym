import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import type {
  AdminNotification,
  BookingFormValues,
  ContactFormValues,
  ContactInquiryRecord,
  LeadRecord,
  LeadStatus,
} from '../src/types/fittrack.ts';

interface StaffCredentials {
  email: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

interface FitTrackDatabase {
  leads: LeadRecord[];
  inquiries: ContactInquiryRecord[];
  notifications: AdminNotification[];
  staffAccount: StaffCredentials | null;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'fittrack-leads.json');

const EMPTY_DB: FitTrackDatabase = {
  leads: [],
  inquiries: [],
  notifications: [],
  staffAccount: null,
};

let writeQueue: Promise<void> = Promise.resolve();

async function ensureDbFile(): Promise<FitTrackDatabase> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<FitTrackDatabase>;
    return {
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
      staffAccount: parsed.staffAccount ?? null,
    };
  } catch {
    await fs.writeFile(DB_FILE, JSON.stringify(EMPTY_DB, null, 2), 'utf8');
    return structuredClone(EMPTY_DB);
  }
}

async function withStoreWrite<T>(mutator: (db: FitTrackDatabase) => Promise<T> | T): Promise<T> {
  let result!: T;
  const task = writeQueue.then(async () => {
    const db = await ensureDbFile();
    result = await mutator(db);
    const tmpFile = `${DB_FILE}.${process.pid}.${Date.now()}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(db, null, 2), 'utf8');
    await fs.rename(tmpFile, DB_FILE);
  });
  writeQueue = task.then(
    () => undefined,
    () => undefined
  );
  await task;
  return result;
}

export async function readStore(): Promise<FitTrackDatabase> {
  return ensureDbFile();
}

export function generateReferenceCode(prefix: string): string {
  const num = crypto.randomInt(1000, 9999);
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `${prefix}-${num}${suffix}`;
}

export function normalizeMobileDigits(mobile: string): string {
  return mobile.replace(/\D/g, '').slice(-10);
}

export async function createLeadBooking(
  payload: BookingFormValues
): Promise<
  | { duplicate: true; existingRef: string }
  | { duplicate: false; lead: LeadRecord; notification: AdminNotification }
> {
  const normalizedEmail = payload.email.trim().toLowerCase();
  const normalizedPhone = normalizeMobileDigits(payload.mobile);
  const nowIso = new Date().toISOString();
  const twentyFourHoursAgo = Date.now() - 24 * 60 * 60 * 1000;

  return withStoreWrite((db) => {
    const existing = db.leads.find((lead) => {
      const createdTime = new Date(lead.createdAt).getTime();
      const sameContact =
        lead.email.trim().toLowerCase() === normalizedEmail ||
        (normalizedPhone.length >= 10 && normalizeMobileDigits(lead.mobile) === normalizedPhone);
      const sameIntent =
        lead.bookingType === payload.bookingType &&
        lead.preferredLocation === payload.preferredLocation &&
        lead.preferredDate === payload.preferredDate;
      return sameContact && sameIntent && createdTime >= twentyFourHoursAgo;
    });

    if (existing) {
      return { duplicate: true as const, existingRef: existing.referenceCode };
    }

    const referenceCode = generateReferenceCode(
      payload.bookingType === 'Free Trial' ? 'FT-TRIAL' : 'FT-PT'
    );
    const lead: LeadRecord = {
      id: crypto.randomUUID(),
      referenceCode,
      status: 'New',
      createdAt: nowIso,
      fullName: payload.fullName.trim(),
      email: normalizedEmail,
      mobile: payload.mobile.trim(),
      preferredLocation: payload.preferredLocation,
      interestedProgram: payload.interestedProgram,
      preferredDate: payload.preferredDate,
      preferredTime: payload.preferredTime,
      bookingType: payload.bookingType,
      message: payload.message.trim(),
    };

    const notification: AdminNotification = {
      id: crypto.randomUUID(),
      type:
        payload.bookingType === 'Free Trial' ? 'trial_booking' : 'consultation_booking',
      title: `New ${payload.bookingType}: ${lead.fullName}`,
      summary: `${lead.interestedProgram} at ${lead.preferredLocation} on ${lead.preferredDate} (${lead.preferredTime}) · ${lead.mobile}`,
      referenceCode,
      createdAt: nowIso,
      read: false,
    };

    db.leads.unshift(lead);
    db.notifications.unshift(notification);

    return { duplicate: false as const, lead, notification };
  });
}

export async function createContactInquiry(
  payload: ContactFormValues
): Promise<{ inquiry: ContactInquiryRecord; notification: AdminNotification }> {
  const nowIso = new Date().toISOString();
  const referenceCode = generateReferenceCode('FT-MSG');

  return withStoreWrite((db) => {
    const inquiry: ContactInquiryRecord = {
      id: crypto.randomUUID(),
      referenceCode,
      status: 'Unread',
      createdAt: nowIso,
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      phone: payload.phone.trim(),
      preferredLocation: payload.preferredLocation.trim(),
      subject: payload.subject.trim() || `Enquiry — ${payload.preferredLocation.trim()}`,
      message: payload.message.trim(),
    };

    const notification: AdminNotification = {
      id: crypto.randomUUID(),
      type: 'contact_inquiry',
      title: `New Contact Inquiry: ${inquiry.subject}`,
      summary: `From ${inquiry.name} (${inquiry.phone} · ${inquiry.email}) · ${inquiry.preferredLocation}`,
      referenceCode,
      createdAt: nowIso,
      read: false,
    };

    db.inquiries.unshift(inquiry);
    db.notifications.unshift(notification);

    return { inquiry, notification };
  });
}

export async function updateLeadStatus(
  id: string,
  status: LeadStatus
): Promise<LeadRecord | null> {
  return withStoreWrite((db) => {
    const target = db.leads.find((item) => item.id === id);
    if (!target) return null;
    target.status = status;
    return target;
  });
}

export async function updateInquiryStatus(
  id: string,
  status: 'Unread' | 'Replied'
): Promise<ContactInquiryRecord | null> {
  return withStoreWrite((db) => {
    const target = db.inquiries.find((item) => item.id === id);
    if (!target) return null;
    target.status = status;
    return target;
  });
}

export async function markAllNotificationsRead(): Promise<number> {
  return withStoreWrite((db) => {
    let updated = 0;
    for (const item of db.notifications) {
      if (!item.read) {
        item.read = true;
        updated += 1;
      }
    }
    return updated;
  });
}

export function hashPassword(password: string, salt?: string): { salt: string; hash: string } {
  const effectiveSalt = salt ?? crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, effectiveSalt, 64).toString('hex');
  return { salt: effectiveSalt, hash: derived };
}

export function verifyPasswordHash(password: string, salt: string, expectedHash: string): boolean {
  const { hash } = hashPassword(password, salt);
  const a = Buffer.from(hash, 'hex');
  const b = Buffer.from(expectedHash, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function claimInitialStaffAccount(
  email: string,
  password: string
): Promise<{ ok: true } | { ok: false; reason: string }> {
  return withStoreWrite((db) => {
    if (db.staffAccount) {
      return { ok: false as const, reason: 'Staff account is already configured.' };
    }
    const { salt, hash } = hashPassword(password);
    db.staffAccount = {
      email: email.trim().toLowerCase(),
      salt,
      passwordHash: hash,
      createdAt: new Date().toISOString(),
    };
    return { ok: true as const };
  });
}
