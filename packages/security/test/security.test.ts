import test from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import {
  encryptPii,
  decryptPii,
  createSha256Hmac,
  normalizeForHmac,
  createCsrfTokenPair,
  verifyCsrfTokenPair,
  createSignedFormIntent,
  verifySignedFormIntent,
  hashIpAddress,
  hashUserAgent,
} from '../src/server';
import { hasPropertyAccess, canPerformAdminAction } from '../src/policies';
import type { AdminProfile } from '@bestone/types';

const testKeyBase64 = randomBytes(32).toString('base64');
const testPepperBase64 = randomBytes(32).toString('base64');
const keyMaterial = { keyBase64: testKeyBase64, version: 1 };

test('encryptPii & decryptPii properly encrypts and restores plaintext', () => {
  const plaintext = 'Sensitive Guest Information 12345';
  const encrypted = encryptPii(plaintext, keyMaterial);

  assert.equal(encrypted.algorithm, 'AES-256-GCM');
  assert.equal(encrypted.keyVersion, 1);
  assert.notEqual(encrypted.ciphertextBase64, plaintext);

  const decrypted = decryptPii(encrypted, keyMaterial);
  assert.equal(decrypted, plaintext);
});

test('decryptPii throws on version mismatch', () => {
  const encrypted = encryptPii('Secret message', keyMaterial);
  assert.throws(() => {
    decryptPii(encrypted, { keyBase64: testKeyBase64, version: 2 });
  }, /version mismatch/);
});

test('HMAC blind index produces deterministic normalized hash', () => {
  const email1 = '  Guest.Name@Example.COM ';
  const email2 = 'guest.name@example.com';

  const normalized1 = normalizeForHmac(email1);
  const normalized2 = normalizeForHmac(email2);
  assert.equal(normalized1, normalized2);

  const hash1 = createSha256Hmac(normalized1, { keyBase64: testPepperBase64 });
  const hash2 = createSha256Hmac(normalized2, { keyBase64: testPepperBase64 });
  assert.equal(hash1, hash2);
});

test('CSRF token pair creation and validation', () => {
  const pair = createCsrfTokenPair({ keyBase64: testPepperBase64 });
  assert.ok(pair.cookieToken);
  assert.ok(pair.formToken);

  const isValid = verifyCsrfTokenPair(pair.cookieToken, pair.formToken, {
    keyBase64: testPepperBase64,
  });
  assert.equal(isValid, true);

  const isInvalid = verifyCsrfTokenPair(pair.cookieToken, 'tampered-token', {
    keyBase64: testPepperBase64,
  });
  assert.equal(isInvalid, false);
});

test('Signed form intent creation and verification', () => {
  const signedIntent = createSignedFormIntent(
    { routeContext: 'inquiry', ttlMs: 60000, propertySlug: 'bestone-flagship' },
    { keyBase64: testPepperBase64 },
  );

  const verification = verifySignedFormIntent(signedIntent, { keyBase64: testPepperBase64 });
  assert.equal(verification.ok, true);
  if (verification.ok) {
    assert.equal(verification.payload.routeContext, 'inquiry');
    assert.equal(verification.payload.propertySlug, 'bestone-flagship');
  }
});

test('hashIpAddress & hashUserAgent produce non-empty hashes', () => {
  const ipHash = hashIpAddress('192.168.1.1', testPepperBase64);
  const uaHash = hashUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', testPepperBase64);
  assert.ok(ipHash.length > 0);
  assert.ok(uaHash.length > 0);
});

test('RBAC role access control checks', () => {
  const superAdmin: AdminProfile = {
    id: '1',
    supabaseUserId: 'u1',
    email: 'admin@bestone.example',
    displayName: 'Admin',
    role: 'super_admin',
    isActive: true,
    assignedPropertyIds: [],
  };

  const propertyManager: AdminProfile = {
    id: '2',
    supabaseUserId: 'u2',
    email: 'pm@bestone.example',
    displayName: 'PM',
    role: 'property_manager',
    isActive: true,
    assignedPropertyIds: ['prop-1'],
  };

  assert.equal(hasPropertyAccess(superAdmin, 'prop-any'), true);
  assert.equal(hasPropertyAccess(propertyManager, 'prop-1'), true);
  assert.equal(hasPropertyAccess(propertyManager, 'prop-2'), false);

  assert.equal(canPerformAdminAction(superAdmin, 'admin-user:manage'), true);
  assert.equal(canPerformAdminAction(propertyManager, 'admin-user:manage'), false);
  assert.equal(canPerformAdminAction(propertyManager, 'inquiry:update-status'), true);
});
