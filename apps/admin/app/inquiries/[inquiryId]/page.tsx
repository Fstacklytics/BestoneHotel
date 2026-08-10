import { notFound } from 'next/navigation';
import { Card } from '@bestone/ui';
import { AdminShell } from '@/components/layout/admin-shell';
import { InquiryStatusBadge } from '@/components/inquiries/inquiry-status-badge';
import { StatusWorkflowPanel } from '@/components/inquiries/status-workflow-panel';
import { getMockAdminInquiryDetail, getMockAuthenticatedAdminProfile } from '@/lib/services';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function InquiryDetailPage({
  params,
}: Readonly<{ params: { inquiryId: string } }>) {
  const profile = await getMockAuthenticatedAdminProfile('super_admin');

  try {
    const inquiry = await getMockAdminInquiryDetail(profile, params.inquiryId);

    return (
      <AdminShell profile={profile}>
        <section className="grid gap-8 xl:grid-cols-[1fr_380px]">
          <div className="space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">
                Inquiry Detail
              </p>
              <h1 className="mt-3 font-display text-5xl tracking-[-0.04em] text-text-primary">
                {inquiry.referenceNumber}
              </h1>
              <div className="mt-5">
                <InquiryStatusBadge status={inquiry.status} />
              </div>
            </div>

            <Card className="grid gap-6 md:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-accent-readable">Guest</p>
                <p className="mt-2 text-lg text-text-primary">{inquiry.guestDisplayName}</p>
                <p className="mt-1 text-sm text-text-secondary">{inquiry.guestEmailMasked}</p>
                {inquiry.guestPhoneMasked ? (
                  <p className="mt-1 text-sm text-text-secondary">{inquiry.guestPhoneMasked}</p>
                ) : null}
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-accent-readable">Stay</p>
                <p className="mt-2 text-lg text-text-primary">{inquiry.propertyDisplayName}</p>
                <p className="mt-1 text-sm text-text-secondary">
                  {inquiry.checkInDate} → {inquiry.checkOutDate}
                </p>
                <p className="mt-1 text-sm text-text-secondary">
                  {inquiry.nights} nights · {inquiry.adults} adults · {inquiry.children} children
                </p>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs uppercase tracking-[0.18em] text-accent-readable">
                  Special Requests Preview
                </p>
                <p className="mt-2 text-base leading-7 text-text-secondary">
                  {inquiry.specialRequestsPreview ?? 'No special requests preview available.'}
                </p>
              </div>
            </Card>

            <Card>
              <p className="mb-5 text-xs uppercase tracking-[0.18em] text-accent-readable">
                Audit Trail
              </p>
              <div className="space-y-4">
                {inquiry.auditEvents.map((event) => (
                  <div key={event.id} className="border-l border-border-accent pl-4">
                    <p className="text-sm font-semibold text-text-primary">{event.action}</p>
                    <p className="mt-1 text-sm text-text-secondary">
                      {event.actor} · {new Date(event.occurredAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <StatusWorkflowPanel status={inquiry.status} />
        </section>
      </AdminShell>
    );
  } catch {
    notFound();
  }
}
