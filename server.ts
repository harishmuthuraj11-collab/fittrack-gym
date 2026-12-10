import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';
import {
  claimInitialStaffAccount,
  createContactInquiry,
  createLeadBooking,
  markAllNotificationsRead,
  readStore,
  updateInquiryStatus,
  updateLeadStatus,
  verifyPasswordHash,
} from './server/dataStore.ts';
import {
  validateBookingForm,
  validateContactForm,
  validateStaffAuthInput,
} from './src/utils/validation.ts';
import type { LeadStatus } from './src/types/fittrack.ts';

const PORT = Number(process.env.PORT) || 3000;
const configuredSessionSecret = process.env.STAFF_SESSION_SECRET?.trim();
const isProductionRuntime = Boolean(process.env.VERCEL) || process.env.NODE_ENV === 'production';
if (isProductionRuntime) {
  const requiredEnv = [
    'SUPABASE_URL',
    'SUPABASE_SERVICE_ROLE_KEY',
    'STAFF_SESSION_SECRET',
    'FITTRACK_STAFF_PASSCODE',
  ];
  const missingEnv = requiredEnv.filter((name) => !process.env[name]?.trim());
  if (missingEnv.length > 0) {
    throw new Error(`Missing required production environment variables: ${missingEnv.join(', ')}`);
  }
}
const SESSION_SECRET = configuredSessionSecret || crypto.randomBytes(32).toString('hex');

interface SessionPayload {
  email: string;
  exp: number;
}

function signSessionToken(email: string): string {
  const payload: SessionPayload = {
    email,
    exp: Date.now() + 8 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${signature}`;
}

function verifySessionToken(token: string): SessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }
  try {
    const decoded = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as SessionPayload;
    if (!decoded.email || typeof decoded.exp !== 'number' || decoded.exp < Date.now()) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

function requireStaffAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const session = verifySessionToken(token);
  if (!session) {
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    return;
  }
  (req as Request & { staffEmail?: string }).staffEmail = session.email;
  next();
}

function asyncRoute(
  handler: (req: Request, res: Response, next: NextFunction) => Promise<void>
) {
  return (req: Request, res: Response, next: NextFunction) => {
    void handler(req, res, next).catch(next);
  };
}

async function dispatchAdminWebhook(event: string, data: unknown): Promise<void> {
  const webhookUrl = process.env.ADMIN_WEBHOOK_URL?.trim();
  if (!webhookUrl) return;
  try {
    const parsed = new URL(webhookUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return;
    await fetch(parsed.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, data, timestamp: new Date().toISOString() }),
      signal: AbortSignal.timeout(4000),
    });
  } catch (err) {
    console.warn('Webhook delivery skipped:', err instanceof Error ? err.message : 'error');
  }
}

export async function createApp(options: { useVite?: boolean; serveStatic?: boolean } = {}) {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/bookings', asyncRoute(async (req, res) => {
    const body = req.body ?? {};
    const values = {
      fullName: String(body.fullName ?? ''),
      email: String(body.email ?? ''),
      mobile: String(body.mobile ?? ''),
      preferredLocation: String(body.preferredLocation ?? ''),
      interestedProgram: String(body.interestedProgram ?? ''),
      preferredDate: String(body.preferredDate ?? ''),
      preferredTime: String(body.preferredTime ?? ''),
      bookingType:
        body.bookingType === 'Personal Training Consultation'
          ? ('Personal Training Consultation' as const)
          : ('Free Trial' as const),
      message: String(body.message ?? ''),
    };

    const validationErrors = validateBookingForm(values);
    if (Object.keys(validationErrors).length > 0) {
      res.status(400).json({
        error: 'Please check the highlighted booking fields and try again.',
        fieldErrors: validationErrors,
      });
      return;
    }

    try {
      const outcome = await createLeadBooking(values);
      if (outcome.duplicate) {
        res.status(409).json({
          error: `A booking with these details was already received (Reference: ${outcome.existingRef}). Our studio coordinator will reach out shortly.`,
          referenceCode: outcome.existingRef,
        });
        return;
      }

      void dispatchAdminWebhook('booking.created', {
        referenceCode: outcome.lead.referenceCode,
        bookingType: outcome.lead.bookingType,
        fullName: outcome.lead.fullName,
        preferredLocation: outcome.lead.preferredLocation,
        interestedProgram: outcome.lead.interestedProgram,
        preferredDate: outcome.lead.preferredDate,
        preferredTime: outcome.lead.preferredTime,
      });

      res.status(201).json({
        referenceCode: outcome.lead.referenceCode,
        bookingType: outcome.lead.bookingType,
        preferredLocation: outcome.lead.preferredLocation,
        preferredDate: outcome.lead.preferredDate,
        preferredTime: outcome.lead.preferredTime,
        message: 'Your booking request has been saved and our studio team has been notified.',
      });
    } catch (err) {
      console.error('Failed to save booking:', err);
      res.status(500).json({
        error: 'We could not save your booking right now. Please call +91 8023634512 or try again.',
      });
    }
  }));

  app.post('/api/contact', asyncRoute(async (req, res) => {
    const body = req.body ?? {};
    const preferredLocation = String(body.preferredLocation ?? '');
    const rawSubject = String(body.subject ?? '').trim();
    const values = {
      name: String(body.name ?? ''),
      email: String(body.email ?? ''),
      phone: String(body.phone ?? ''),
      preferredLocation,
      subject: rawSubject || (preferredLocation ? `Studio Enquiry (${preferredLocation})` : 'Studio Enquiry'),
      message: String(body.message ?? ''),
    };

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      res.status(400).json({
        error: 'Please check the highlighted contact fields and try again.',
        fieldErrors: validationErrors,
      });
      return;
    }

    try {
      const { inquiry } = await createContactInquiry(values);
      void dispatchAdminWebhook('contact.created', {
        referenceCode: inquiry.referenceCode,
        name: inquiry.name,
        subject: inquiry.subject,
      });

      res.status(201).json({
        referenceCode: inquiry.referenceCode,
        message: 'Your message has been delivered to FitTrack Coimbatore. We will respond shortly.',
      });
    } catch (err) {
      console.error('Failed to save contact inquiry:', err);
      res.status(500).json({
        error: 'Unable to send your message right now. Please email fittrackgym@gmail.com.',
      });
    }
  }));

  app.get('/api/auth/status', asyncRoute(async (_req, res) => {
    const envPasscodeConfigured = Boolean(process.env.FITTRACK_STAFF_PASSCODE?.trim());
    const db = await readStore();
    const needsSetup = !envPasscodeConfigured && !db.staffAccount;
    res.json({
      configured: !needsSetup,
      needsSetup,
      mode: envPasscodeConfigured ? 'env_passcode' : db.staffAccount ? 'staff_account' : 'setup_required',
    });
  }));

  app.post('/api/auth/setup', asyncRoute(async (req, res) => {
    const envPasscode = process.env.FITTRACK_STAFF_PASSCODE?.trim();
    if (envPasscode) {
      res.status(403).json({
        error: 'Staff access is managed by environment configuration. Use Sign In.',
      });
      return;
    }
    const email = String(req.body?.email ?? '');
    const password = String(req.body?.password ?? '');
    const validationError = validateStaffAuthInput(email, password);
    if (validationError) {
      res.status(400).json({ error: validationError });
      return;
    }

    const result = await claimInitialStaffAccount(email, password);
    if (!result.ok) {
      res.status(409).json({ error: result.reason });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const token = signSessionToken(normalizedEmail);
    res.status(201).json({ token, email: normalizedEmail });
  }));

  app.post('/api/auth/login', asyncRoute(async (req, res) => {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const password = String(req.body?.password ?? '');

    const validationError = validateStaffAuthInput(email, password);
    if (validationError) {
      res.status(400).json({ error: validationError });
      return;
    }

    const envPasscode = process.env.FITTRACK_STAFF_PASSCODE?.trim();
    if (envPasscode) {
      const a = Buffer.from(password);
      const b = Buffer.from(envPasscode);
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        res.status(401).json({ error: 'Invalid staff credentials.' });
        return;
      }
      const token = signSessionToken(email);
      res.json({ token, email });
      return;
    }

    const db = await readStore();
    if (!db.staffAccount) {
      res.status(409).json({
        error: 'Staff access has not been claimed yet. Complete first-time staff setup.',
      });
      return;
    }

    if (
      db.staffAccount.email !== email ||
      !verifyPasswordHash(password, db.staffAccount.salt, db.staffAccount.passwordHash)
    ) {
      res.status(401).json({ error: 'Invalid staff email or password.' });
      return;
    }

    const token = signSessionToken(email);
    res.json({ token, email });
  }));

  app.get('/api/staff/dashboard', requireStaffAuth, asyncRoute(async (_req, res) => {
    const db = await readStore();
    res.json({
      leads: db.leads,
      inquiries: db.inquiries,
      notifications: db.notifications,
      unreadCount: db.notifications.filter((n) => !n.read).length,
    });
  }));

  app.patch('/api/staff/leads/:id', requireStaffAuth, asyncRoute(async (req, res) => {
    const allowed: LeadStatus[] = ['New', 'Contacted', 'Trial Scheduled', 'Completed'];
    const status = req.body?.status as LeadStatus;
    if (!allowed.includes(status)) {
      res.status(400).json({ error: 'Invalid lead status.' });
      return;
    }
    const updated = await updateLeadStatus(req.params.id, status);
    if (!updated) {
      res.status(404).json({ error: 'Lead not found.' });
      return;
    }
    res.json({ lead: updated });
  }));

  app.patch('/api/staff/inquiries/:id', requireStaffAuth, asyncRoute(async (req, res) => {
    const status = req.body?.status;
    if (status !== 'Unread' && status !== 'Replied') {
      res.status(400).json({ error: 'Invalid inquiry status.' });
      return;
    }
    const updated = await updateInquiryStatus(req.params.id, status);
    if (!updated) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }
    res.json({ inquiry: updated });
  }));

  app.post('/api/staff/notifications/read-all', requireStaffAuth, asyncRoute(async (_req, res) => {
    const updated = await markAllNotificationsRead();
    res.json({ updated });
  }));

  if (options.useVite) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }
  if (options.serveStatic) {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Application build not found.');
      }
    });
  }

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Unhandled API request error:', err);
    res.status(500).json({ error: 'An unexpected server error occurred.' });
  });

  return app;
}

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  const app = await createApp({ useVite: !isProd, serveStatic: isProd });
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FitTrack server listening on http://localhost:${PORT}`);
  });
}

const entryPoint = process.argv[1]
  ? pathToFileURL(path.resolve(process.argv[1])).href
  : undefined;
if (import.meta.url === entryPoint) {
  startServer().catch((err) => {
    console.error('Failed to start FitTrack server:', err);
    process.exit(1);
  });
}
