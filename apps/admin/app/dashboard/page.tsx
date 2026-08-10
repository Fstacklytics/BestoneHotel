import { AdminShell } from '@/components/layout/admin-shell';
import { MetricCard } from '@/components/dashboard/metric-card';
import { InquiryTable } from '@/components/inquiries/inquiry-table';
import { getMockAuthenticatedAdminProfile, listMockAdminInquiries } from '@/lib/services';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function DashboardPage() {
  const profile = await getMockAuthenticatedAdminProfile('super_admin');
  const inquiries = await listMockAdminInquiries(profile);
  const openInquiries = inquiries.filter(
    (inquiry) => !['converted', 'lost', 'spam'].includes(inquiry.status),
  );
  const properties = new Set(inquiries.map((inquiry) => inquiry.propertyId));

  return (
    <AdminShell profile={profile}>
      <section className="space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">Operations</p>
          <h1 className="mt-3 font-display text-5xl tracking-[-0.04em] text-text-primary">
            Reservations dashboard.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-text-secondary">
            A secure operational view of manual inquiries. This dashboard does not represent booking
            engine data.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <MetricCard
            label="Total Inquiries"
            value={inquiries.length}
            detail="Mock operational records currently visible to this role."
          />
          <MetricCard
            label="Open"
            value={openInquiries.length}
            detail="Submitted, under review, or awaiting response."
          />
          <MetricCard
            label="Properties"
            value={properties.size}
            detail="Properties represented in the current queue."
          />
        </div>
        <div>
          <h2 className="mb-5 font-display text-3xl tracking-[-0.025em]">Recent inquiries</h2>
          <InquiryTable inquiries={inquiries} />
        </div>
      </section>
    </AdminShell>
  );
}
