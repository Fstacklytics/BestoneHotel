import { Card } from '@bestone/ui';

export function MetricCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string | number;
  detail: string;
}) {
  return (
    <Card className="space-y-3">
      <p className="text-xs uppercase tracking-[0.2em] text-accent-readable">{label}</p>
      <p className="font-display text-5xl tracking-[-0.04em] text-text-primary">{value}</p>
      <p className="text-sm leading-6 text-text-secondary">{detail}</p>
    </Card>
  );
}
