import { randomInt } from 'node:crypto';

export function generateInquiryReference(date = new Date()): string {
  const year = date.getUTCFullYear();
  const sequence = randomInt(0, 1_000_000).toString().padStart(6, '0');
  return `BES-${year}-${sequence}`;
}
