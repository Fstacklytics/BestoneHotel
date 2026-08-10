import { randomBytes } from 'node:crypto';

function secret(bytes = 32) {
  return randomBytes(bytes).toString('base64');
}

const values = {
  PII_ENCRYPTION_KEY_BASE64: secret(32),
  PII_HMAC_PEPPER_BASE64: secret(32),
  CSRF_HMAC_SECRET_BASE64: secret(32),
  FORM_INTENT_HMAC_SECRET_BASE64: secret(32),
  SANITY_REVALIDATE_SECRET: secret(32),
};

console.log('# Generated Bestone security secrets');
console.log(
  '# Store these in the appropriate environment secret manager. Do not commit real values.',
);
console.log('PII_ENCRYPTION_KEY_VERSION=1');
for (const [key, value] of Object.entries(values)) {
  console.log(`${key}=${value}`);
}
