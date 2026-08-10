export interface TurnstileVerificationRequest {
  token: string;
  remoteIp?: string;
  expectedHostname?: string;
  expectedAction?: string;
}

export interface TurnstileVerificationResult {
  success: boolean;
  action?: string;
  hostname?: string;
  challengeTimestamp?: string;
  errorCodes: string[];
}
