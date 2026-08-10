import { Card, Field, Input } from '@bestone/ui';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function MfaPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-6 py-16">
      <Card className="w-full max-w-lg space-y-8 p-8 md:p-10">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">
            Multi-Factor Authentication
          </p>
          <h1 className="mt-4 font-display text-5xl tracking-[-0.04em] text-text-primary">
            Verify access.
          </h1>
          <p className="mt-4 text-base leading-7 text-text-secondary">
            All admin users must complete MFA before viewing inquiry or PII-adjacent operations.
          </p>
        </div>
        <Field label="Authenticator Code" htmlFor="code">
          <Input id="code" inputMode="numeric" placeholder="000000" />
        </Field>
      </Card>
    </main>
  );
}
