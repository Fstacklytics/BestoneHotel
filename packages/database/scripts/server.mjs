import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { createServer } from 'pglite-server';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const repoRoot = resolve(__dirname, '../../..');
const dataDir = process.env.PGDATA || join(repoRoot, '.database/pgdata');
mkdirSync(dataDir, { recursive: true });

const port = parseInt(process.env.PGPORT || process.env.DATABASE_PORT || '5432', 10);
const host = process.env.PGHOST || '0.0.0.0';

console.log(`Starting embedded PostgreSQL database at ${dataDir}...`);
const db = new PGlite(dataDir);
await db.waitReady;

// Initialize schema if tables not created
const schemaPath = join(repoRoot, 'packages/database/prisma/schema.sql');
if (existsSync(schemaPath)) {
  const sql = readFileSync(schemaPath, 'utf8');
  await db.exec(sql);
  console.log('✔ Operational PostgreSQL schema verified/applied.');
}

const server = createServer(db);
server.listen(port, host, () => {
  console.log(`🚀 Bestone PostgreSQL database server running on ${host}:${port}`);
  console.log(`Connection URL: postgresql://postgres:postgres@localhost:${port}/bestone`);
});

process.on('SIGTERM', async () => {
  console.log('Shutting down database server...');
  server.close(() => {
    process.exit(0);
  });
});

process.on('SIGINT', async () => {
  console.log('Shutting down database server...');
  server.close(() => {
    process.exit(0);
  });
});
