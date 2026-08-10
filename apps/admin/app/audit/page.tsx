import { Card } from '@bestone/ui';
import { AdminShell } from '@/components/layout/admin-shell';
import {
  getMockAdminInquiryDetail,
  getMockAuthenticatedAdminProfile,
  listMockAdminInquiries,
} from '@/lib/services';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AuditPage() {
  const profile = await getMockAuthenticatedAdminProfile('super_admin');
  const inquiries = await listMockAdminInquiries(profile);
  const details = await Promise.all(
    inquiries.map((inquiry) => getMockAdminInquiryDetail(profile, inquiry.id)),
  );
  const events = details.flatMap((detail) => detail.auditEvents);

  return (
    <AdminShell profile={profile}>
      <section className="space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">Audit</p>
          <h1 className="mt-3 font-display text-5xl tracking-[-0.04em] text-text-primary">
            Audit log viewer.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-text-secondary">
            The production audit viewer will show immutable admin, PII access, export, status, and
            security events.
          </p>
        </div>
        <div className="space-y-4">
          {events.map((event) => (
            <Card key={event.id}>
              <p className="text-xs uppercase tracking-[0.18em] text-accent-readable">
                {event.action}
              </p>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                {event.actor} · {new Date(event.occurredAt).toLocaleString()}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </AdminShell>
  );
}
