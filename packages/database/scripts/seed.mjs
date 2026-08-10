import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import pg from 'pg';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const repoRoot = resolve(__dirname, '../../..');

const databaseUrl =
  process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/bestone';

console.log('Seeding operational database data...');

async function runSeedOnClient(queryFn) {
  // 1. Seed Properties
  const properties = [
    {
      id: '00000000-0000-0000-0000-000000000001',
      sanity_id: 'property-bestone-flagship',
      slug: 'bestone-flagship',
      display_name: 'Bestone Flagship Hotel',
      status: 'active',
      timezone: 'Africa/Nairobi',
      currency: 'USD',
    },
    {
      id: '00000000-0000-0000-0000-000000000002',
      sanity_id: 'property-bestone-safari-lodge',
      slug: 'bestone-safari-lodge',
      display_name: 'Bestone Safari Lodge & Spa',
      status: 'active',
      timezone: 'Africa/Nairobi',
      currency: 'USD',
    },
    {
      id: '00000000-0000-0000-0000-000000000003',
      sanity_id: 'property-bestone-coastal-resort',
      slug: 'bestone-coastal-resort',
      display_name: 'Bestone Coastal Sanctuary',
      status: 'active',
      timezone: 'Africa/Nairobi',
      currency: 'USD',
    },
  ];

  for (const prop of properties) {
    await queryFn(
      `INSERT INTO "properties" ("id", "sanity_id", "slug", "display_name", "status", "timezone", "currency", "is_active", "created_at", "updated_at")
       VALUES ($1, $2, $3, $4, $5, $6, $7, true, NOW(), NOW())
       ON CONFLICT ("sanity_id") DO UPDATE SET
         "slug" = EXCLUDED."slug",
         "display_name" = EXCLUDED."display_name",
         "status" = EXCLUDED."status",
         "timezone" = EXCLUDED."timezone",
         "currency" = EXCLUDED."currency",
         "updated_at" = NOW();`,
      [
        prop.id,
        prop.sanity_id,
        prop.slug,
        prop.display_name,
        prop.status,
        prop.timezone,
        prop.currency,
      ],
    );

    await queryFn(
      `INSERT INTO "property_operational_configs" ("id", "property_id", "inquiry_enabled", "default_response_hours", "escalation_enabled", "created_at", "updated_at")
       VALUES (gen_random_uuid(), $1, true, 24, false, NOW(), NOW())
       ON CONFLICT ("property_id") DO UPDATE SET
         "inquiry_enabled" = true,
         "updated_at" = NOW();`,
      [prop.id],
    );
  }

  // 2. Seed Default Recipient Group
  const groupId = '00000000-0000-0000-0000-000000000010';
  await queryFn(
    `INSERT INTO "inquiry_recipient_groups" ("id", "property_id", "name", "description", "is_active", "created_at", "updated_at")
     VALUES ($1, NULL, 'Central Reservations Team', 'Global reservations escalation and routing fallback', true, NOW(), NOW())
     ON CONFLICT ("id") DO UPDATE SET "name" = EXCLUDED."name", "updated_at" = NOW();`,
    [groupId],
  );

  await queryFn(
    `INSERT INTO "inquiry_recipients" ("id", "group_id", "email", "display_name", "is_active", "receives_escalations", "created_at", "updated_at")
     VALUES (gen_random_uuid(), $1, 'reservations@bestonehotel.com', 'Head Concierge', true, true, NOW(), NOW())
     ON CONFLICT ("id") DO NOTHING;`,
    [groupId],
  );

  // 3. Seed Default Admin User
  const adminId = '00000000-0000-0000-0000-000000000020';
  const supabaseUserId = '00000000-0000-0000-0000-000000000099';
  await queryFn(
    `INSERT INTO "admin_user_profiles" ("id", "supabase_user_id", "email", "display_name", "role", "is_active", "mfa_required", "created_at", "updated_at")
     VALUES ($1, $2, 'admin@bestonehotel.com', 'Bestone Super Administrator', 'super_admin', true, true, NOW(), NOW())
     ON CONFLICT ("email") DO UPDATE SET "display_name" = EXCLUDED."display_name", "role" = EXCLUDED."role", "updated_at" = NOW();`,
    [adminId, supabaseUserId],
  );

  for (const prop of properties) {
    await queryFn(
      `INSERT INTO "property_admin_access" ("id", "admin_user_id", "property_id", "created_at")
       VALUES (gen_random_uuid(), $1, $2, NOW())
       ON CONFLICT ("admin_user_id", "property_id") DO NOTHING;`,
      [adminId, prop.id],
    );
  }
}

// Try connecting to running Postgres or fallback to PGlite
try {
  const client = new pg.Client({ connectionString: databaseUrl });
  await client.connect();
  await runSeedOnClient((text, params) => client.query(text, params));
  await client.end();
  console.log('✔ Operational data seeded successfully via PostgreSQL client.');
} catch {
  const dataDir = process.env.PGDATA || join(repoRoot, '.database/pgdata');
  mkdirSync(dataDir, { recursive: true });
  const db = new PGlite(dataDir);
  await db.waitReady;
  await runSeedOnClient((text, params) => db.query(text, params));
  await db.close();
  console.log(`✔ Operational data seeded successfully in local database at ${dataDir}.`);
}

console.log('Database seeding completed.');
