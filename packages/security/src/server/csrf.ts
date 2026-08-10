import { randomBytes } from 'node:crypto';
import { createBase64UrlHmac, verifyBase64UrlHmac, type HmacKeyMaterial } from './hmac';

export interface CsrfTokenPair {
  cookieToken: string;
  formToken: string;
}

export function createCsrfTokenPair(keyMaterial: HmacKeyMaterial): CsrfTokenPair {
  const cookieToken = randomBytes(32).toString('base64url');
  const signature = createBase64UrlHmac(cookieToken, keyMaterial);

  return {
    cookieToken,
    formToken: `${cookieToken}.${signature}`,
  };
}

export function verifyCsrfTokenPair(
  cookieToken: string | null | undefined,
  submittedFormToken: string | null | undefined,
  keyMaterial: HmacKeyMaterial,
): boolean {
  if (!cookieToken || !submittedFormToken) {
    return false;
  }

  const [submittedCookieToken, submittedSignature, unexpectedPart] = submittedFormToken.split('.');

  if (!submittedCookieToken || !submittedSignature || unexpectedPart !== undefined) {
    return false;
  }

  if (submittedCookieToken !== cookieToken) {
    return false;
  }

  return verifyBase64UrlHmac(submittedCookieToken, submittedSignature, keyMaterial);
}
