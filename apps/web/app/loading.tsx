import { Skeleton } from '@bestone/ui';

export default function Loading() {
  return (
    <main className="min-h-screen bg-surface px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-24 w-full max-w-3xl" />
        <Skeleton className="h-40 w-full" />
      </div>
    </main>
  );
}
