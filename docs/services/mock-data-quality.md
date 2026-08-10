# Mock Data Quality — Bestone Hotel Phase 6

## Purpose

Mock data must expose real layout, access-control, and edge-case issues before backend integration.

## Implemented Mock Content

Public mock content includes:

- Active property: Bestone Aspen.
- Coming-soon property: Bestone Lamu.
- Seasonal-closure property: Bestone Townhouse.
- Rooms with display rates.
- Rooms without display rates.
- Villa category room.
- Empty gallery collection.
- Dining venue.
- Experience.
- Editorial stories.
- Realistic image metadata and alt text.

## Implemented Mock Admin Data

Admin mock data includes:

- Super Admin.
- Property Manager.
- Reservations Agent.
- Content Editor.
- Property-scoped inquiries.
- Masked guest email and phone.
- Status history/audit examples.
- Different inquiry states.

## Edge Cases Covered

- Coming-soon property appears in public content.
- Seasonal closure property appears in public content.
- Room with no static display rate.
- Empty gallery collection.
- Property-scoped admin visibility.
- Unauthorized admin detail access can throw a mock service error.

## Required Future Mock Additions

Before major UI build-out, add:

- Long property names.
- Very long special request previews.
- Large inquiry list for pagination testing.
- Empty inquiry list for each role.
- Failed inquiry submission mock path.
- Email notification failure mock path.
- Admin user deactivated state.
