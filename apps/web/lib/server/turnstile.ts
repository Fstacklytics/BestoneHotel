import type { TurnstileVerificationRequest, TurnstileVerificationResult } from '@bestone/security';

interface CloudflareTurnstileResponse {
  success: boolean;
  challenge_ts?: string;
  hostname?: string;
  action?: string;
  'error-codes'?: string[];
}

export async function verifyTurnstileToken(
  request: TurnstileVerificationRequest,
  secretKey: string | undefined,
): Promise<TurnstileVerificationResult> {
  if (!secretKey) {
    return {
      success: false,
      errorCodes: ['missing-secret'],
    };
  }

  const formData = new FormData();
  formData.append('secret', secretKey);
  formData.append('response', request.token);

  if (request.remoteIp) {
    formData.append('remoteip', request.remoteIp);
  }

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: formData,
  });

  const result = (await response.json()) as CloudflareTurnstileResponse;
  const hostnameMatches = request.expectedHostname
    ? result.hostname === request.expectedHostname
    : true;
  const actionMatches = request.expectedAction ? result.action === request.expectedAction : true;

  return {
    success: Boolean(result.success && hostnameMatches && actionMatches),
    ...(result.action ? { action: result.action } : {}),
    ...(result.hostname ? { hostname: result.hostname } : {}),
    ...(result.challenge_ts ? { challengeTimestamp: result.challenge_ts } : {}),
    errorCodes: result['error-codes'] ?? [],
  };
}
