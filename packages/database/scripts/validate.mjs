import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as internals from '@prisma/internals';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const schemaPath = resolve(__dirname, '../prisma/schema.prisma');
const schema = readFileSync(schemaPath, 'utf8');

const { getDMMF, getConfig } = internals.default || internals;

try {
  await getDMMF({ datamodel: schema });
  await getConfig({ datamodel: schema, ignoreEnvVarErrors: true });
  console.log(`The schema at ${schemaPath} is valid 🚀`);
} catch (error) {
  console.error('Schema validation failed:', error);
  process.exit(1);
}
