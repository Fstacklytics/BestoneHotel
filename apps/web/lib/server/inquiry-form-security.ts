import {
  createBase64UrlHmac,
  type FormIntentPayload,
  type HmacKeyMaterial,
} from '@bestone/security/server';

export function createHoneypotFieldName(
  payload: Pick<FormIntentPayload, 'nonce'>,
  keyMaterial: HmacKeyMaterial,
): string {
  const fragment = createBase64UrlHmac(`honeypot:${payload.nonce}`, keyMaterial).slice(0, 16);
  return `bestone_${fragment}`;
}

export function isSuspiciouslyFastSubmission(issuedAt: number, now = Date.now()): boolean {
  return now - issuedAt < 4_500;
}
