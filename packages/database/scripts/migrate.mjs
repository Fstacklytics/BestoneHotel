import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import pg from 'pg';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const repoRoot = resolve(__dirname, '../../..');
const schemaSqlPath = join(repoRoot, 'packages/database/prisma/schema.sql');

if (!existsSync(schemaSqlPath)) {
  console.error(`Schema SQL file not found at: ${schemaSqlPath}`);
  process.exit(1);
}

const sql = readFileSync(schemaSqlPath, 'utf8');
const databaseUrl = process.env.DATABASE_URL || process.env.DIRECT_DATABASE_URL;

console.log('Applying database schema and migrations...');

let applied = false;

if (
  databaseUrl &&
  !databaseUrl.includes('localhost:5432') &&
  !databaseUrl.includes('127.0.0.1:5432')
) {
  try {
    const client = new pg.Client({ connectionString: databaseUrl });
    await client.connect();
    await client.query(sql);
    await client.end();
    console.log('✔ Migrations applied successfully to remote database via DATABASE_URL.');
    applied = true;
  } catch (err) {
    console.warn(
      `Remote database connection failed (${err.message}). Falling back to local embedded Postgres.`,
    );
  }
}

if (!applied) {
  // Try connecting to running local Postgres server on port 5432 first
  try {
    const client = new pg.Client({
      connectionString: databaseUrl || 'postgresql://postgres:postgres@localhost:5432/bestone',
    });
    await client.connect();
    await client.query(sql);
    await client.end();
    console.log('✔ Migrations applied successfully to local PostgreSQL server.');
    applied = true;
  } catch {
    // Apply directly to persistent local PGlite database directory
    const dataDir = process.env.PGDATA || join(repoRoot, '.database/pgdata');
    mkdirSync(dataDir, { recursive: true });
    const db = new PGlite(dataDir);
    await db.waitReady;
    await db.exec(sql);
    await db.close();
    console.log(`✔ Migrations applied successfully to local database at ${dataDir}.`);
    applied = true;
  }
}

console.log('Database migration completed.');
