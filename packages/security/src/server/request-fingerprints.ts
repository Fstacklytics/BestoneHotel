import { createHash } from 'node:crypto';

export function sha256Hex(value: string): string {
  return createHash('sha256').update(value, 'utf8').digest('hex');
}

export function hashIpAddress(ipAddress: string, pepper: string): string {
  return sha256Hex(`${pepper}:${ipAddress.trim()}`);
}

export function hashUserAgent(userAgent: string, pepper: string): string {
  return sha256Hex(`${pepper}:${userAgent.trim()}`);
}
