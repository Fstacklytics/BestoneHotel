import { Card } from '@bestone/ui';
import { AdminShell } from '@/components/layout/admin-shell';
import { getMockAuthenticatedAdminProfile } from '@/lib/services';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function SettingsPage() {
  const profile = await getMockAuthenticatedAdminProfile('super_admin');

  return (
    <AdminShell profile={profile}>
      <section className="space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">Settings</p>
          <h1 className="mt-3 font-display text-5xl tracking-[-0.04em] text-text-primary">
            Operational settings.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-text-secondary">
            Future settings will manage routing rules, property recipient groups, and inquiry SLA
            expectations.
          </p>
        </div>
        <Card>
          <p className="text-sm leading-7 text-text-secondary">
            Configuration changes will require Super Admin authorization and audit logging. No
            booking-engine settings exist in Phase 1.
          </p>
        </Card>
      </section>
    </AdminShell>
  );
}
