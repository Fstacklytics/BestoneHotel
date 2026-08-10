import { PageShell } from '@bestone/ui';

export const revalidate = 300;

export default function Page() {
  return (
    <PageShell
      eyebrow="About"
      title="The philosophy of Bestone."
      description="Scaffold route for the brand story page."
    />
  );
}
