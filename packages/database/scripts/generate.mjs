import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, cpSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as internals from '@prisma/internals';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const pkgRoot = resolve(__dirname, '..');
const repoRoot = resolve(pkgRoot, '../..');
const schemaPath = join(pkgRoot, 'prisma/schema.prisma');

const schema = readFileSync(schemaPath, 'utf8');

const { getDMMF, getConfig } = internals.default || internals;

console.log('Validating and extracting DMMF from schema.prisma...');
const dmmf = await getDMMF({ datamodel: schema });
const config = await getConfig({ datamodel: schema, ignoreEnvVarErrors: true });

const outputDir = resolve(repoRoot, 'node_modules/.prisma/client');
mkdirSync(outputDir, { recursive: true });

const generator = config.generators[0] || {
  name: 'client',
  provider: { fromEnvVar: null, value: 'prisma-client-js' },
  output: null,
  config: {},
  binaryTargets: [],
  previewFeatures: [],
};

generator.output = {
  value: outputDir,
  fromEnvVar: null,
};

// Create dummy engine file if not exists
const dummyEngine = join('/tmp', 'libquery_engine-dummy.so.node');
if (!existsSync(dummyEngine)) {
  writeFileSync(dummyEngine, '');
}

// Find client generator-build index.js
let clientGenPath;
let clientVersion = '6.4.1'; // fallback if the package.json cannot be resolved
try {
  const resolved = import.meta.resolve('@prisma/client/package.json');
  const clientPkgPath = fileURLToPath(resolved);
  clientVersion = JSON.parse(readFileSync(clientPkgPath, 'utf8')).version;
  clientGenPath = join(dirname(clientPkgPath), 'generator-build/index.js');
} catch {
  clientGenPath = resolve(repoRoot, 'node_modules/@prisma/client/generator-build/index.js');
}

if (!existsSync(clientGenPath)) {
  // Try locating in node_modules/.pnpm
  const pnpmDir = resolve(repoRoot, 'node_modules/.pnpm');
  if (existsSync(pnpmDir)) {
    const entries = readdirSync(pnpmDir);
    const clientEntry = entries.find((e) => e.startsWith('@prisma+client@'));
    if (clientEntry) {
      const clientPkgPath = join(pnpmDir, clientEntry, 'node_modules/@prisma/client/package.json');
      clientVersion = JSON.parse(readFileSync(clientPkgPath, 'utf8')).version;
      clientGenPath = join(
        pnpmDir,
        clientEntry,
        'node_modules/@prisma/client/generator-build/index.js',
      );
    }
  }
}

console.log(`Generating Prisma client with generator at: ${clientGenPath}...`);

await new Promise((resolvePromise, rejectPromise) => {
  const proc = spawn(process.execPath, [clientGenPath], {
    stdio: ['pipe', 'pipe', 'pipe'],
    cwd: pkgRoot,
  });

  let responded = false;
  proc.stdout.on('data', (chunk) => {
    try {
      const msg = JSON.parse(chunk.toString().trim());
      if (msg.error) {
        rejectPromise(new Error(msg.error.message));
      } else {
        responded = true;
        proc.kill();
        resolvePromise();
      }
    } catch {
      // not full json line yet
    }
  });

  proc.on('close', (code) => {
    if (responded || code === 0) {
      resolvePromise();
    } else {
      rejectPromise(new Error(`Generator process exited with code ${code}`));
    }
  });

  const generateReq = {
    jsonrpc: '2.0',
    id: 1,
    method: 'generate',
    params: {
      otherGenerators: [],
      schemaPath,
      datamodel: schema,
      generator,
      dmmf,
      datasources: config.datasources,
      binaryPaths: {
        libqueryEngine: {
          'debian-openssl-3.0.x': dummyEngine,
        },
      },
      version: clientVersion,
      postinstall: false,
    },
  };

  proc.stdin.write(JSON.stringify(generateReq) + '\n');
  proc.stdin.end();
});

// Copy generated client to all relevant .prisma/client directories
const targetDirs = [
  resolve(repoRoot, 'node_modules/.prisma/client'),
  resolve(pkgRoot, 'node_modules/.prisma/client'),
];

const pnpmDir = resolve(repoRoot, 'node_modules/.pnpm');
if (existsSync(pnpmDir)) {
  const entries = readdirSync(pnpmDir);
  for (const entry of entries) {
    if (entry.startsWith('@prisma+client@')) {
      targetDirs.push(join(pnpmDir, entry, 'node_modules/.prisma/client'));
    }
  }
}

for (const dir of targetDirs) {
  if (dir !== outputDir) {
    mkdirSync(dirname(dir), { recursive: true });
    cpSync(outputDir, dir, { recursive: true, force: true });
  }
}

console.log(`✔ Generated Prisma Client to ${targetDirs.length} locations successfully.`);
