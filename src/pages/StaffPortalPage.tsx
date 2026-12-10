import { useCallback, useEffect, useState } from 'react';
import { Bell, CheckCheck, LogOut, RefreshCw } from 'lucide-react';
import type {
  AdminNotification,
  ContactInquiryRecord,
  LeadRecord,
  LeadStatus,
} from '../types/fittrack.ts';
import { ModernStunningSignIn } from '../components/ui/modern-stunning-sign-in.tsx';

interface DashboardPayload {
  leads: LeadRecord[];
  inquiries: ContactInquiryRecord[];
  notifications: AdminNotification[];
  unreadCount: number;
}

export function StaffPortalPage() {
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [staffEmail, setStaffEmail] = useState<string | null>(null);
  const [needsSetup, setNeedsSetup] = useState<boolean>(false);
  const [checkingStatus, setCheckingStatus] = useState<boolean>(true);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [loadingDash, setLoadingDash] = useState(false);
  const [dashError, setDashError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/status')
      .then((res) => res.json())
      .then((data: { needsSetup?: boolean }) => {
        if (active) setNeedsSetup(Boolean(data.needsSetup));
      })
      .catch(() => {
        if (active) setNeedsSetup(false);
      })
      .finally(() => {
        if (active) setCheckingStatus(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const loadDashboard = useCallback(async (token: string) => {
    setLoadingDash(true);
    setDashError(null);
    try {
      const res = await fetch('/api/staff/dashboard', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        setAuthToken(null);
        setStaffEmail(null);
        setDashboard(null);
        return;
      }
      if (!res.ok) {
        throw new Error('Failed to load staff leads and notifications.');
      }
      const data = (await res.json()) as DashboardPayload;
      setDashboard(data);
    } catch (err) {
      setDashError(err instanceof Error ? err.message : 'Unable to load dashboard.');
    } finally {
      setLoadingDash(false);
    }
  }, []);

  useEffect(() => {
    if (authToken) {
      void loadDashboard(authToken);
    }
  }, [authToken, loadDashboard]);

  const handleLeadStatusChange = async (id: string, status: LeadStatus) => {
    if (!authToken) return;
    const res = await fetch(`/api/staff/leads/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      void loadDashboard(authToken);
    }
  };

  const handleMarkAllRead = async () => {
    if (!authToken) return;
    const res = await fetch('/api/staff/notifications/read-all', {
      method: 'POST',
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (res.ok) {
      void loadDashboard(authToken);
    }
  };

  if (checkingStatus) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#101010] text-sm text-[#BDBDBD]">
        Checking studio staff authentication status...
      </div>
    );
  }

  if (!authToken) {
    return (
      <ModernStunningSignIn
        mode={needsSetup ? 'setup' : 'login'}
        onAuthenticated={(token, email) => {
          setNeedsSetup(false);
          setAuthToken(token);
          setStaffEmail(email);
        }}
      />
    );
  }

  return (
    <div className="bg-[#101010] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#333333] pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
              Studio Operations · Lead Notification Workflow
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              Incoming Trials, Consultations &amp; Inquiries
            </h1>
            <p className="mt-1 text-xs text-[#BDBDBD]">Signed in as {staffEmail}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void loadDashboard(authToken)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#303030] bg-[#171717] px-3.5 py-2 text-xs font-semibold text-[#F5F5F5] hover:border-[#FF8500] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthToken(null);
                setStaffEmail(null);
                setDashboard(null);
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#303030] bg-[#171717] px-3.5 py-2 text-xs font-semibold text-[#BDBDBD] hover:border-[#FF8500] hover:text-[#F5F5F5] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {dashError && (
          <div className="rounded-xl border border-red-500/60 bg-red-950/40 p-4 text-sm text-red-200">
            {dashError}
          </div>
        )}

        {loadingDash && !dashboard ? (
          <div className="py-12 text-center text-sm text-[#BDBDBD]">
            Loading incoming bookings and notifications...
          </div>
        ) : dashboard ? (
          <>
            {/* Admin Notification Stream */}
            <section className="rounded-2xl border border-[#303030] bg-[#171717] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#303030] pb-4">
                <div className="flex items-center gap-2.5">
                  <Bell className="h-5 w-5 text-[#FF8500]" aria-hidden="true" />
                  <h2 className="text-lg font-bold text-[#F5F5F5]">
                    Admin Notifications ({dashboard.unreadCount} unread)
                  </h2>
                </div>
                {dashboard.unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={() => void handleMarkAllRead()}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#FF8500] px-4 py-1.5 text-xs font-bold text-[#0D0D0D] hover:bg-[#FFAA00] cursor-pointer"
                  >
                    <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mark All Read</span>
                  </button>
                )}
              </div>

              {dashboard.notifications.length === 0 ? (
                <p className="mt-4 text-sm text-[#BDBDBD]">
                  No notifications yet. New trial bookings and contact messages will appear here
                  immediately.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-[#303030]">
                  {dashboard.notifications.slice(0, 8).map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs font-semibold ${
                              item.read ? 'text-[#BDBDBD]' : 'text-[#FF8500]'
                            }`}
                          >
                            {item.read ? 'Read' : 'New Alert'}
                          </span>
                          <span className="font-mono text-xs text-[#FFAA00]">
                            {item.referenceCode}
                          </span>
                        </div>
                        <div className="text-sm font-semibold text-[#F5F5F5]">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#BDBDBD]">{item.summary}</div>
                      </div>
                      <time className="text-xs text-[#BDBDBD] tabular-nums">
                        {new Date(item.createdAt).toLocaleString()}
                      </time>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Saved Trial & Consultation Leads */}
            <section className="rounded-2xl border border-[#303030] bg-[#171717] p-6">
              <h2 className="text-lg font-bold text-[#F5F5F5]">
                Trial &amp; Consultation Leads ({dashboard.leads.length})
              </h2>
              {dashboard.leads.length === 0 ? (
                <p className="mt-3 text-sm text-[#BDBDBD]">
                  No trial or consultation bookings recorded yet.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {dashboard.leads.map((lead) => (
                    <div
                      key={lead.id}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-[#303030] bg-[#0D0D0D] p-4 lg:flex-row lg:items-center"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-semibold text-[#FFAA00]">
                            {lead.referenceCode}
                          </span>
                          <span className="text-[#FF8500]">· {lead.bookingType}</span>
                        </div>
                        <div className="text-base font-bold text-[#F5F5F5]">
                          {lead.fullName}
                        </div>
                        <div className="text-xs text-[#BDBDBD]">
                          {lead.mobile} · {lead.email}
                        </div>
                        <div className="text-xs text-[#BDBDBD]">
                          {lead.interestedProgram} · {lead.preferredLocation} ·{' '}
                          {lead.preferredDate} ({lead.preferredTime})
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <label htmlFor={`lead-status-${lead.id}`} className="sr-only">
                          Status for {lead.fullName}
                        </label>
                        <select
                          id={`lead-status-${lead.id}`}
                          value={lead.status}
                          onChange={(e) =>
                            void handleLeadStatusChange(
                              lead.id,
                              e.target.value as LeadStatus
                            )
                          }
                          className="min-h-[40px] rounded-lg border border-[#303030] bg-[#171717] px-3 py-1.5 text-xs font-semibold text-[#F5F5F5] focus:border-[#FF8500] focus:outline-none"
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Trial Scheduled">Trial Scheduled</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Saved Contact Inquiries */}
            <section className="rounded-2xl border border-[#303030] bg-[#171717] p-6">
              <h2 className="text-lg font-bold text-[#F5F5F5]">
                Contact Form Messages ({dashboard.inquiries.length})
              </h2>
              {dashboard.inquiries.length === 0 ? (
                <p className="mt-3 text-sm text-[#BDBDBD]">
                  No contact form inquiries recorded yet.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {dashboard.inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="rounded-xl border border-[#303030] bg-[#0D0D0D] p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono text-[#FFAA00]">{inq.referenceCode}</span>
                        <span className="text-[#BDBDBD]">{inq.status}</span>
                      </div>
                      <div className="text-base font-bold text-[#F5F5F5]">{inq.subject}</div>
                      <div className="text-xs text-[#BDBDBD]">
                        {inq.name} · {inq.phone} · {inq.email}
                        {inq.preferredLocation ? ` · ${inq.preferredLocation}` : ''}
                      </div>
                      <p className="text-sm text-[#F5F5F5]/90">{inq.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        ) : null}
      </div>
    </div>
  );
}
