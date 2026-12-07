'use strict';

const fs = require('node:fs');
const path = require('node:path');

const source = path.resolve('supabase', 'migrations');
const workdir = process.env.SUPABASE_WORKDIR;
if (!workdir) throw new Error('SUPABASE_WORKDIR must point to the disposable audit workspace.');
if (!fs.existsSync(source)) throw new Error(`Migration directory not found: ${source}`);

const destination = path.join(workdir, 'supabase', 'migrations');
fs.mkdirSync(destination, { recursive: true });

const preexistingSql = fs.readdirSync(destination).filter((name) => name.endsWith('.sql'));
if (preexistingSql.length > 0) {
  throw new Error('Refusing to overwrite existing SQL files in the disposable migration directory.');
}

const files = fs.readdirSync(source).filter((name) => name.endsWith('.sql')).sort();
if (files.length === 0) throw new Error('No SQL migrations found.');

const sourceVersions = new Map();
const mapping = files.map((name, index) => {
  const match = name.match(/^([0-9]+)_(.+[.]sql)$/);
  if (!match) throw new Error(`Unsupported migration filename: ${name}`);

  const originalVersion = match[1];
  const normalizedVersion = String(index + 1).padStart(14, '0');
  const normalizedName = `${normalizedVersion}_${match[2]}`;

  fs.copyFileSync(path.join(source, name), path.join(destination, normalizedName));
  if (!sourceVersions.has(originalVersion)) sourceVersions.set(originalVersion, []);
  sourceVersions.get(originalVersion).push(name);

  return { original: name, normalized: normalizedName };
});

const duplicates = [...sourceVersions.entries()].filter(([, names]) => names.length > 1);
console.log(`Prepared ${mapping.length} disposable migration copies in original filename sort order.`);
console.log('Duplicate source-version groups:');
console.log(JSON.stringify(duplicates, null, 2));

const runnerTemp = process.env.RUNNER_TEMP;
if (!runnerTemp) throw new Error('RUNNER_TEMP is not available.');
fs.writeFileSync(
  path.join(runnerTemp, 'jmt-migration-version-map.json'),
  JSON.stringify(mapping, null, 2)
);
