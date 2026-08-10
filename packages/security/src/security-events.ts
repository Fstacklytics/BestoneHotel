export type AuditActorType = 'system' | 'admin' | 'public_guest' | 'webhook';

export type SecurityAuditAction =
  | 'ADMIN_LOGIN_SUCCEEDED'
  | 'ADMIN_LOGIN_FAILED'
  | 'MFA_CHALLENGE_SUCCEEDED'
  | 'MFA_CHALLENGE_FAILED'
  | 'INQUIRY_CREATED'
  | 'INQUIRY_VIEWED'
  | 'PII_VIEWED'
  | 'INQUIRY_STATUS_CHANGED'
  | 'INTERNAL_NOTE_ADDED'
  | 'INQUIRY_ASSIGNED'
  | 'CSV_EXPORTED'
  | 'EMAIL_NOTIFICATION_SENT'
  | 'EMAIL_NOTIFICATION_FAILED'
  | 'SANITY_WEBHOOK_ACCEPTED'
  | 'SANITY_WEBHOOK_REJECTED'
  | 'RATE_LIMIT_TRIGGERED'
  | 'SPAM_CLASSIFIED';

export interface SecurityAuditEvent {
  actorType: AuditActorType;
  action: SecurityAuditAction;
  resourceType: string;
  resourceId?: string;
  propertyId?: string;
  inquiryId?: string;
  metadata?: Record<string, unknown>;
}
