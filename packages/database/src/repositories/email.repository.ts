import type { EmailStatus, Prisma, PrismaClient } from '@prisma/client';

export interface CreateEmailNotificationInput {
  inquiryId?: string;
  recipientType: string;
  recipientEmail: string;
  templateKey: string;
}

export class EmailRepository {
  constructor(private readonly db: PrismaClient) {}

  async createQueued(input: CreateEmailNotificationInput) {
    const data: Prisma.EmailNotificationUncheckedCreateInput = {
      ...(input.inquiryId ? { inquiryId: input.inquiryId } : {}),
      recipientType: input.recipientType,
      recipientEmail: input.recipientEmail,
      templateKey: input.templateKey,
      status: 'queued',
    };

    return this.db.emailNotification.create({ data });
  }

  async updateStatus(
    id: string,
    status: EmailStatus,
    providerMessageId?: string,
    errorMessage?: string,
  ) {
    const data: Prisma.EmailNotificationUpdateInput = {
      status,
      ...(providerMessageId ? { providerMessageId } : {}),
      ...(errorMessage ? { errorMessage } : {}),
      ...(status === 'sent' ? { sentAt: new Date() } : {}),
    };

    return this.db.emailNotification.update({
      where: { id },
      data,
    });
  }
}
