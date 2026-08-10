import { Card, Field, Input } from '@bestone/ui';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-6 py-16">
      <Card className="w-full max-w-lg space-y-8 p-8 md:p-10">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">Bestone Admin</p>
          <h1 className="mt-4 font-display text-5xl tracking-[-0.04em] text-text-primary">
            Secure sign in.
          </h1>
          <p className="mt-4 text-base leading-7 text-text-secondary">
            Admin authentication will use Supabase Auth with MFA. This is the operational login
            scaffold.
          </p>
        </div>
        <div className="space-y-5">
          <Field label="Email" htmlFor="email">
            <Input id="email" type="email" placeholder="name@bestone.example" />
          </Field>
          <Field label="Password" htmlFor="password">
            <Input id="password" type="password" />
          </Field>
        </div>
      </Card>
    </main>
  );
}
