import { Card } from '@bestone/ui';
import { AdminShell } from '@/components/layout/admin-shell';
import { getMockAuthenticatedAdminProfile, listMockAdminUsers } from '@/lib/services';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function UsersPage() {
  const profile = await getMockAuthenticatedAdminProfile('super_admin');
  const users = await listMockAdminUsers(profile);

  return (
    <AdminShell profile={profile}>
      <section className="space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">Administration</p>
          <h1 className="mt-3 font-display text-5xl tracking-[-0.04em] text-text-primary">
            Admin users.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-text-secondary">
            User management remains Super Admin scoped and will integrate with Supabase Auth in the
            auth implementation phase.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {users.map((user) => (
            <Card key={user.id} className="space-y-3">
              <p className="text-xs uppercase tracking-[0.18em] text-accent-readable">
                {user.role.replaceAll('_', ' ')}
              </p>
              <h2 className="font-display text-3xl tracking-[-0.025em]">{user.displayName}</h2>
              <p className="text-sm text-text-secondary">{user.email}</p>
              <p className="text-sm text-text-secondary">
                Assigned properties: {user.assignedPropertyIds.length || 'Global / none'}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </AdminShell>
  );
}
