import type { InquiryStatus, Prisma, PrismaClient } from '@prisma/client';

export interface FindDuplicateInquiryInput {
  guestEmailHmac: string;
  propertyId: string;
  checkInDate: Date;
  submittedAfter: Date;
}

export interface InquiryListFilter {
  allowedPropertyIds: string[];
  status?: InquiryStatus;
  submittedFrom?: Date;
  submittedTo?: Date;
  take: number;
  skip: number;
}

export class InquiryRepository {
  constructor(private readonly db: PrismaClient) {}

  async findDuplicate(input: FindDuplicateInquiryInput) {
    return this.db.reservationInquiry.findFirst({
      where: {
        guestEmailHmac: input.guestEmailHmac,
        propertyId: input.propertyId,
        checkInDate: input.checkInDate,
        submittedAt: { gte: input.submittedAfter },
      },
      select: {
        id: true,
        referenceNumber: true,
        status: true,
      },
    });
  }

  async listForAdmin(filter: InquiryListFilter) {
    return this.db.reservationInquiry.findMany({
      where: {
        propertyId: { in: filter.allowedPropertyIds },
        ...(filter.status ? { status: filter.status } : {}),
        ...(filter.submittedFrom || filter.submittedTo
          ? {
              submittedAt: {
                ...(filter.submittedFrom ? { gte: filter.submittedFrom } : {}),
                ...(filter.submittedTo ? { lte: filter.submittedTo } : {}),
              },
            }
          : {}),
      },
      orderBy: { submittedAt: 'desc' },
      take: filter.take,
      skip: filter.skip,
      select: {
        id: true,
        referenceNumber: true,
        propertyId: true,
        targetRoomName: true,
        status: true,
        checkInDate: true,
        checkOutDate: true,
        nights: true,
        adults: true,
        children: true,
        submittedAt: true,
        assignedToAdminUserId: true,
      },
    });
  }

  async createWithTransaction(data: Prisma.ReservationInquiryCreateInput) {
    return this.db.reservationInquiry.create({ data });
  }
}
