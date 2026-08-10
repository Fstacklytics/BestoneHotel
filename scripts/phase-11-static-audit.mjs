import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const roots = ['apps', 'packages'];
const textExtensions = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.md', '.css', '.json']);

function walk(directory) {
  const entries = readdirSync(directory);
  const files = [];

  for (const entry of entries) {
    const path = join(directory, entry);
    const stat = statSync(path);

    if (stat.isDirectory()) {
      if (['node_modules', '.next', 'dist', 'build', 'coverage'].includes(entry)) {
        continue;
      }
      files.push(...walk(path));
    } else {
      files.push(path);
    }
  }

  return files;
}

function hasTextExtension(path) {
  return [...textExtensions].some((extension) => path.endsWith(extension));
}

const files = roots.flatMap((root) => walk(root)).filter(hasTextExtension);
const findings = [];

const forbiddenPlaceholders = [new RegExp('T' + 'ODO', 'i'), new RegExp('Lorem' + ' ipsum', 'i')];
const forbiddenBookingCtas = [
  /\bBook Now\b/i,
  /\bCheck Availability\b/i,
  /\bConfirm Booking\b/i,
  /\bPay Now\b/i,
  /\bCredit Card\b/i,
  /\bCard Number\b/i,
];

for (const file of files) {
  const content = readFileSync(file, 'utf8');
  const lines = content.split('\n');

  lines.forEach((line, index) => {
    for (const pattern of forbiddenPlaceholders) {
      if (pattern.test(line)) {
        findings.push({ file, line: index + 1, type: 'placeholder', text: line.trim() });
      }
    }

    for (const pattern of forbiddenBookingCtas) {
      if (pattern.test(line)) {
        findings.push({
          file,
          line: index + 1,
          type: 'phase-1-booking-language',
          text: line.trim(),
        });
      }
    }

    if (file.includes('/components/') || file.includes('/app/')) {
      if (line.includes('/mocks/') || line.includes('../mocks')) {
        findings.push({
          file,
          line: index + 1,
          type: 'direct-mock-import-outside-service',
          text: line.trim(),
        });
      }
    }

    if (
      !file.endsWith('package.json') &&
      !file.includes('/lib/cms/') &&
      line.includes('@sanity/client')
    ) {
      findings.push({
        file,
        line: index + 1,
        type: 'sanity-import-outside-cms-layer',
        text: line.trim(),
      });
    }
  });
}

if (findings.length > 0) {
  console.log('Phase 11 static audit findings:');
  for (const finding of findings) {
    console.log(`${finding.type}: ${finding.file}:${finding.line} — ${finding.text}`);
  }
  process.exitCode = 1;
} else {
  console.log(
    'Phase 11 static audit passed: no placeholder text, forbidden booking CTAs, direct mock imports, or Sanity boundary violations found.',
  );
}
