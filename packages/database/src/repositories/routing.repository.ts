import type { PrismaClient } from '@prisma/client';

export interface RoutingRuleLookupInput {
  propertyId: string;
  inquiryType?: string;
  roomCategory?: string;
  specialOccasion?: string;
  budgetIndicator?: string;
  guestCountry?: string;
}

export class RoutingRepository {
  constructor(private readonly db: PrismaClient) {}

  async findActiveRulesForProperty(propertyId: string) {
    return this.db.inquiryRoutingRule.findMany({
      where: {
        status: 'active',
        OR: [{ propertyId }, { propertyId: null }],
      },
      orderBy: { priority: 'asc' },
      include: { recipientGroup: { include: { recipients: true } } },
    });
  }

  async findFallbackGroup(propertyId: string) {
    return this.db.inquiryRecipientGroup.findFirst({
      where: {
        propertyId,
        isActive: true,
      },
      include: { recipients: true },
      orderBy: { createdAt: 'asc' },
    });
  }
}
