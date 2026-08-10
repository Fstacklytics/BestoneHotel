import { Skeleton } from '@bestone/ui';

export default function PropertyLoading() {
  return (
    <main className="min-h-screen bg-surface px-6 py-24 md:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <Skeleton className="h-6 w-56" />
        <Skeleton className="h-32 w-full max-w-4xl" />
        <div className="grid gap-6 md:grid-cols-3">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    </main>
  );
}
