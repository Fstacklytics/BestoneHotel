import { Card } from '@bestone/ui';
import { AdminShell } from '@/components/layout/admin-shell';
import { getMockAuthenticatedAdminProfile } from '@/lib/services';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function ExportsPage() {
  const profile = await getMockAuthenticatedAdminProfile('super_admin');

  return (
    <AdminShell profile={profile}>
      <section className="space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">Exports</p>
          <h1 className="mt-3 font-display text-5xl tracking-[-0.04em] text-text-primary">
            Controlled inquiry exports.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-text-secondary">
            Export operations must be server-authorized and audit logged. PII export is restricted
            to Super Admin.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <p className="text-xs uppercase tracking-[0.18em] text-accent-readable">
              Standard Export
            </p>
            <h2 className="mt-4 font-display text-3xl tracking-[-0.025em]">
              Non-PII inquiry report
            </h2>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              Includes reference, property, dates, status, and operational metadata.
            </p>
          </Card>
          <Card>
            <p className="text-xs uppercase tracking-[0.18em] text-error">Restricted</p>
            <h2 className="mt-4 font-display text-3xl tracking-[-0.025em]">PII export</h2>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              Requires Super Admin authorization and creates an immutable audit event.
            </p>
          </Card>
        </div>
      </section>
    </AdminShell>
  );
}
