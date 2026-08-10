export type TransactionalTemplateKey =
  | 'guest-inquiry-confirmation'
  | 'staff-inquiry-notification'
  | 'admin-assignment-notification';

export interface EmailAddress {
  email: string;
  name?: string;
}

export interface QueuedEmailMessage {
  templateKey: TransactionalTemplateKey;
  to: EmailAddress[];
  subject: string;
  inquiryId?: string;
  referenceNumber?: string;
}
