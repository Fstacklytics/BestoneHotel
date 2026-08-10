import { notFound } from 'next/navigation';
import { EmptyState, PageShell } from '@bestone/ui';
import { RoomCard } from '@/components/room/room-card';
import { getPropertyBySlug, getRoomsByPropertySlug } from '@/lib/services';

export const revalidate = 120;

export default async function RoomsPage({
  params,
}: Readonly<{ params: { propertySlug: string } }>) {
  try {
    const [property, rooms] = await Promise.all([
      getPropertyBySlug(params.propertySlug),
      getRoomsByPropertySlug(params.propertySlug),
    ]);

    return (
      <main>
        <PageShell
          eyebrow={property.displayName}
          title="Rooms and suites."
          description="Static accommodation content only. Rates are indicative where shown, and availability is confirmed manually by the reservations team."
        />
        <section className="mx-auto max-w-7xl px-6 pb-24 md:px-10">
          {rooms.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-3">
              {rooms.map((room) => (
                <RoomCard key={room.id} room={room} propertySlug={property.slug} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Rooms are being prepared"
              description="The property team is curating accommodation details for this page."
            />
          )}
        </section>
      </main>
    );
  } catch {
    notFound();
  }
}
