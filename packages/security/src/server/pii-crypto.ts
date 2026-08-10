import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';

const AES_256_GCM_KEY_BYTES = 32;
const GCM_IV_BYTES = 12;
const GCM_AUTH_TAG_BYTES = 16;

export interface PiiEncryptionKey {
  keyBase64: string;
  version: number;
}

export interface EncryptedPiiPayload {
  algorithm: 'AES-256-GCM';
  keyVersion: number;
  ivBase64: string;
  ciphertextBase64: string;
  authTagBase64: string;
}

function decodeKey(keyBase64: string): Buffer {
  const key = Buffer.from(keyBase64, 'base64');

  if (key.length !== AES_256_GCM_KEY_BYTES) {
    throw new Error('PII encryption key must decode to 32 bytes for AES-256-GCM.');
  }

  return key;
}

export function encryptPii(plaintext: string, keyMaterial: PiiEncryptionKey): EncryptedPiiPayload {
  const key = decodeKey(keyMaterial.keyBase64);
  const iv = randomBytes(GCM_IV_BYTES);
  const cipher = createCipheriv('aes-256-gcm', key, iv, { authTagLength: GCM_AUTH_TAG_BYTES });

  const ciphertext = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return {
    algorithm: 'AES-256-GCM',
    keyVersion: keyMaterial.version,
    ivBase64: iv.toString('base64'),
    ciphertextBase64: ciphertext.toString('base64'),
    authTagBase64: authTag.toString('base64'),
  };
}

export function decryptPii(payload: EncryptedPiiPayload, keyMaterial: PiiEncryptionKey): string {
  const algorithm = (payload as { algorithm?: string }).algorithm;
  if (algorithm !== 'AES-256-GCM') {
    throw new Error(`Unsupported PII encryption algorithm: ${String(algorithm)}`);
  }

  if (payload.keyVersion !== keyMaterial.version) {
    throw new Error('PII encryption key version mismatch. Key rotation resolver is required.');
  }

  const key = decodeKey(keyMaterial.keyBase64);
  const decipher = createDecipheriv('aes-256-gcm', key, Buffer.from(payload.ivBase64, 'base64'), {
    authTagLength: GCM_AUTH_TAG_BYTES,
  });

  decipher.setAuthTag(Buffer.from(payload.authTagBase64, 'base64'));

  return Buffer.concat([
    decipher.update(Buffer.from(payload.ciphertextBase64, 'base64')),
    decipher.final(),
  ]).toString('utf8');
}
