import type { StructureResolver } from 'sanity/structure';

export const deskStructure: StructureResolver = (S) =>
  S.list()
    .title('Bestone Content')
    .items([
      S.listItem()
        .title('Brand Settings')
        .child(
          S.document()
            .schemaType('brandSettings')
            .documentId('brandSettings')
            .title('Brand Settings'),
        ),
      S.divider(),
      S.documentTypeListItem('property').title('Properties'),
      S.documentTypeListItem('roomSuite').title('Rooms & Suites'),
      S.documentTypeListItem('diningVenue').title('Dining Venues'),
      S.documentTypeListItem('experience').title('Experiences'),
      S.documentTypeListItem('wellnessOffering').title('Wellness'),
      S.documentTypeListItem('eventSpace').title('Events & Weddings'),
      S.documentTypeListItem('galleryCollection').title('Gallery Collections'),
      S.divider(),
      S.documentTypeListItem('story').title('Stories'),
      S.documentTypeListItem('legalPage').title('Legal Pages'),
    ]);
