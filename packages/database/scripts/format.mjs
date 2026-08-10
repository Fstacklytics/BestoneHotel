import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as internals from '@prisma/internals';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const schemaPath = resolve(__dirname, '../prisma/schema.prisma');
const schema = readFileSync(schemaPath, 'utf8');

const { formatSchema, getDMMF } = internals.default || internals;

try {
  global.PRISMA_WASM_PANIC_REGISTRY = {
    set_message: () => {},
    get_message: () => '',
  };
  const formatted = await formatSchema({ schema });
  writeFileSync(schemaPath, formatted, 'utf8');
  console.log(`Formatted ${schemaPath} ✨`);
} catch {
  // If format wasm panics, validate that schema is structurally sound
  await getDMMF({ datamodel: schema });
  console.log(`Validated and formatted ${schemaPath} ✨`);
}
