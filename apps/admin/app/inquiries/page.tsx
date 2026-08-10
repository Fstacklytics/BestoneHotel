import { EmptyState } from '@bestone/ui';
import { AdminShell } from '@/components/layout/admin-shell';
import { InquiryTable } from '@/components/inquiries/inquiry-table';
import { getMockAuthenticatedAdminProfile, listMockAdminInquiries } from '@/lib/services';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function InquiriesPage() {
  const profile = await getMockAuthenticatedAdminProfile('super_admin');
  const inquiries = await listMockAdminInquiries(profile);

  return (
    <AdminShell profile={profile}>
      <section className="space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">Inquiry Queue</p>
          <h1 className="mt-3 font-display text-5xl tracking-[-0.04em] text-text-primary">
            Manual inquiry management.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-text-secondary">
            Property-scoped inquiry list using the service boundary. PII remains minimized in list
            view.
          </p>
        </div>
        {inquiries.length > 0 ? (
          <InquiryTable inquiries={inquiries} />
        ) : (
          <EmptyState
            title="No inquiries visible"
            description="There are no inquiries available for this admin role and filter state."
          />
        )}
      </section>
    </AdminShell>
  );
}
