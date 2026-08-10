import type { PrismaClient } from '@prisma/client';

export interface OperationalPropertySeedInput {
  sanityId: string;
  slug: string;
  displayName: string;
  status: string;
  timezone: string;
  currency: string;
}

export class PropertyRepository {
  constructor(private readonly db: PrismaClient) {}

  async findBySlug(slug: string) {
    return this.db.property.findUnique({
      where: { slug },
      include: { operationalConfig: true },
    });
  }

  async findActiveInquiryEnabledProperty(propertyId: string) {
    return this.db.property.findFirst({
      where: {
        id: propertyId,
        isActive: true,
        operationalConfig: {
          inquiryEnabled: true,
        },
      },
      include: { operationalConfig: true },
    });
  }

  async upsertOperationalProperty(input: OperationalPropertySeedInput) {
    return this.db.property.upsert({
      where: { sanityId: input.sanityId },
      update: {
        slug: input.slug,
        displayName: input.displayName,
        status: input.status,
        timezone: input.timezone,
        currency: input.currency,
        isActive: input.status !== 'archived',
      },
      create: {
        sanityId: input.sanityId,
        slug: input.slug,
        displayName: input.displayName,
        status: input.status,
        timezone: input.timezone,
        currency: input.currency,
        operationalConfig: {
          create: {
            inquiryEnabled: input.status === 'active',
            defaultResponseHours: 24,
          },
        },
      },
    });
  }
}
