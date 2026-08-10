import type { AuditActorType, Prisma, PrismaClient } from '@prisma/client';

export interface CreateAuditLogInput {
  actorType: AuditActorType;
  actorAdminUserId?: string;
  action: string;
  resourceType: string;
  resourceId?: string;
  propertyId?: string;
  inquiryId?: string;
  ipAddressHash?: string;
  metadata?: Prisma.InputJsonValue;
}

export class AuditRepository {
  constructor(private readonly db: PrismaClient) {}

  async create(input: CreateAuditLogInput) {
    const data: Prisma.AuditLogUncheckedCreateInput = {
      actorType: input.actorType,
      action: input.action,
      resourceType: input.resourceType,
      ...(input.actorAdminUserId ? { actorAdminUserId: input.actorAdminUserId } : {}),
      ...(input.resourceId ? { resourceId: input.resourceId } : {}),
      ...(input.propertyId ? { propertyId: input.propertyId } : {}),
      ...(input.inquiryId ? { inquiryId: input.inquiryId } : {}),
      ...(input.ipAddressHash ? { ipAddressHash: input.ipAddressHash } : {}),
      ...(input.metadata ? { metadata: input.metadata } : {}),
    };

    return this.db.auditLog.create({ data });
  }
}
