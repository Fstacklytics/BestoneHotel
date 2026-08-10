import { PageShell } from '@bestone/ui';

export const revalidate = 300;

export default function Page() {
  return (
    <PageShell
      eyebrow="Privacy"
      title="Privacy policy."
      description="Scaffold route for privacy content."
    />
  );
}
