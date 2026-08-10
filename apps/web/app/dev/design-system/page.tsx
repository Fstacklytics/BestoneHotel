import {
  Badge,
  Button,
  Card,
  Checkbox,
  EmptyState,
  ErrorState,
  Field,
  Input,
  PageShell,
  Skeleton,
  Textarea,
  EditorialSection,
} from '@bestone/ui';

const colorSwatches = [
  ['Surface', 'bg-surface'],
  ['Surface Elevated', 'bg-surface-elevated'],
  ['Surface Subtle', 'bg-surface-subtle'],
  ['Accent', 'bg-accent'],
  ['Accent Readable', 'bg-accent-readable'],
  ['Accent Soft', 'bg-accent-soft'],
  ['Border Subtle', 'bg-border-subtle'],
  ['Success', 'bg-success'],
  ['Warning', 'bg-warning'],
  ['Error', 'bg-error'],
] as const;

export const metadata = {
  title: 'Design System Reference',
};

export default function DesignSystemPage() {
  return (
    <main className="bg-surface text-text-primary">
      <PageShell
        eyebrow="Development Reference"
        title="Bestone design system foundation."
        description="A development-only reference for tokens, primitive states, editorial rhythm, and form foundations. Remove or protect this route before production launch."
      />

      <section className="mx-auto max-w-6xl space-y-10 px-6 py-16 md:px-10">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.22em] text-accent-readable">Color</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {colorSwatches.map(([label, className]) => (
              <Card key={label} className="p-4">
                <div className={`h-20 border border-border-subtle ${className}`} />
                <p className="mt-3 text-sm text-text-secondary">{label}</p>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.22em] text-accent-readable">
            Typography
          </p>
          <Card className="space-y-6">
            <h1 className="font-display text-6xl leading-none tracking-[-0.03em]">
              Editorial display heading
            </h1>
            <h2 className="font-display text-4xl leading-tight tracking-[-0.025em]">
              Section heading with measured restraint
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-text-secondary">
              Body copy should feel calm, readable, and spatially generous. Bestone’s digital
              language relies on editorial pacing rather than visual noise.
            </p>
          </Card>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.22em] text-accent-readable">
            Buttons and Badges
          </p>
          <Card className="flex flex-wrap items-center gap-4">
            <Button>Primary</Button>
            <Button tone="secondary">Secondary</Button>
            <Button tone="ghost">Ghost</Button>
            <Button disabled>Disabled</Button>
            <Badge tone="accent">Open</Badge>
            <Badge tone="warning">Seasonal</Badge>
            <Badge tone="error">Attention</Badge>
          </Card>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.22em] text-accent-readable">Forms</p>
          <Card className="grid gap-6 md:grid-cols-2">
            <Field
              label="Guest Name"
              htmlFor="guest-name"
              description="Field styling remains quiet and legible."
            >
              <Input id="guest-name" placeholder="Alexandra Whitmore" />
            </Field>
            <Field label="Email" htmlFor="guest-email" error="Please enter a valid email address.">
              <Input
                id="guest-email"
                type="email"
                placeholder="guest@example.com"
                aria-invalid="true"
              />
            </Field>
            <Field label="Special Requests" htmlFor="special-requests">
              <Textarea id="special-requests" placeholder="Share any preferences for your stay." />
            </Field>
            <div className="flex items-end">
              <Checkbox label="I agree to the privacy policy and consent to being contacted by Bestone." />
            </div>
          </Card>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.22em] text-accent-readable">
            Feedback States
          </p>
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="space-y-3">
              <Skeleton className="h-8 w-2/3" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-8 w-1/2" />
            </Card>
            <EmptyState
              title="No inquiries yet"
              description="When guests submit inquiries, they will appear here for the reservations team."
            />
            <ErrorState
              title="We could not load this view"
              description="Refresh the page or contact the platform team if the issue continues."
            />
          </div>
        </div>
      </section>

      <EditorialSection
        eyebrow="Editorial Layout"
        title="Composed for atmosphere, not templates."
        body="The design system supports quiet rhythm: large type, controlled accents, warm surfaces, and deliberate spacing."
      />
    </main>
  );
}
