export interface EncryptedPiiJsonEnvelope {
  algorithm: 'AES-256-GCM';
  keyVersion: number;
  ivBase64: string;
  ciphertextBase64: string;
  authTagBase64: string;
}

export function isEncryptedPiiJsonEnvelope(value: unknown): value is EncryptedPiiJsonEnvelope {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Partial<EncryptedPiiJsonEnvelope>;

  return (
    candidate.algorithm === 'AES-256-GCM' &&
    typeof candidate.keyVersion === 'number' &&
    typeof candidate.ivBase64 === 'string' &&
    typeof candidate.ciphertextBase64 === 'string' &&
    typeof candidate.authTagBase64 === 'string'
  );
}
