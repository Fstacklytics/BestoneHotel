import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { isEncryptedPiiJsonEnvelope } from '../src/encrypted-json';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const schemaPath = resolve(__dirname, '../prisma/schema.sql');

test('isEncryptedPiiJsonEnvelope validates AES-256-GCM envelope shape', () => {
  const validEnvelope = {
    algorithm: 'AES-256-GCM',
    keyVersion: 1,
    ivBase64: 'dGVzdGl2',
    ciphertextBase64: 'dGVzdGNpcGhlcg==',
    authTagBase64: 'dGVzdHRhZw==',
  };

  assert.equal(isEncryptedPiiJsonEnvelope(validEnvelope), true);

  assert.equal(isEncryptedPiiJsonEnvelope(null), false);
  assert.equal(isEncryptedPiiJsonEnvelope('string'), false);
  assert.equal(isEncryptedPiiJsonEnvelope({ algorithm: 'DES' }), false);
  assert.equal(isEncryptedPiiJsonEnvelope({ ...validEnvelope, keyVersion: 'one' }), false);
});

test('PostgreSQL schema.sql executes cleanly and creates all tables and enums', async () => {
  assert.equal(existsSync(schemaPath), true);
  const sql = readFileSync(schemaPath, 'utf8');

  const db = new PGlite();
  await db.waitReady;
  await db.exec(sql);

  const tablesResult = await db.query<{ table_name: string }>(
    "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name;",
  );
  const tables = tablesResult.rows.map((r) => r.table_name);

  assert.ok(tables.includes('properties'));
  assert.ok(tables.includes('property_operational_configs'));
  assert.ok(tables.includes('admin_user_profiles'));
  assert.ok(tables.includes('property_admin_access'));
  assert.ok(tables.includes('reservation_inquiries'));
  assert.ok(tables.includes('inquiry_status_history'));
  assert.ok(tables.includes('inquiry_internal_notes'));
  assert.ok(tables.includes('inquiry_recipient_groups'));
  assert.ok(tables.includes('inquiry_recipients'));
  assert.ok(tables.includes('inquiry_routing_rules'));
  assert.ok(tables.includes('inquiry_routing_evaluations'));
  assert.ok(tables.includes('email_notifications'));
  assert.ok(tables.includes('spam_signals'));
  assert.ok(tables.includes('form_intents'));
  assert.ok(tables.includes('audit_logs'));
  assert.ok(tables.includes('admin_session_audits'));

  await db.close();
});
