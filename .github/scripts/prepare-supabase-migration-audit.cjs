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

const continuationMigration = '20261108123730_require_active_profile_for_app_rate_limits.sql';
const continuationEntry = mapping.find((item) => item.original === continuationMigration);
if (!continuationEntry) throw new Error(`Expected continuation migration is missing: ${continuationMigration}`);

const continuationPath = path.join(destination, continuationEntry.normalized);
const continuationSource = fs.readFileSync(continuationPath, 'utf8');
const brittleGuard = "    'if v_user is null then raise exception ''Authentication required'' using errcode=''42501''; end if;',";
const multilineGuard = "    'if v_user is null then\n    raise exception ''Authentication required'' using errcode = ''42501'';\n  end if;',";

if (continuationSource.split(brittleGuard).length !== 2) {
  throw new Error('Local-only continuation shim did not find exactly one original brittle guard literal.');
}
fs.writeFileSync(continuationPath, continuationSource.replace(brittleGuard, multilineGuard));
console.log('LOCAL-ONLY SHIM 1/2: migration 55 copied guard text aligned to the original multi-line function definition.');

const schedulerMigration = '20261111140000_harden_spaced_review_scheduler.sql';
const schedulerEntry = mapping.find((item) => item.original === schedulerMigration);
if (!schedulerEntry) throw new Error(`Expected scheduler migration is missing: ${schedulerMigration}`);

const schedulerDefinitionPath = path.join(source, '20261108214010_learning_os_adaptive_spaced_revision_scheduler.sql');
const schedulerDefinition = fs.readFileSync(schedulerDefinitionPath, 'utf8');
if (!schedulerDefinition.includes('CREATE OR REPLACE FUNCTION public.schedule_revision_for_lesson_completion()')) {
  throw new Error('Expected current revision scheduler definition was not found in its source migration.');
}

const schedulerPath = path.join(destination, schedulerEntry.normalized);
const schedulerSource = fs.readFileSync(schedulerPath, 'utf8');
const staleFunctionName = 'public.schedule_revision_after_mastery_update()';
const currentFunctionName = 'public.schedule_revision_for_lesson_completion()';
if (schedulerSource.split(staleFunctionName).length !== 3) {
  throw new Error('Local-only scheduler shim expected exactly two stale function references.');
}
fs.writeFileSync(schedulerPath, schedulerSource.replaceAll(staleFunctionName, currentFunctionName));
console.log('LOCAL-ONLY SHIM 2/2: migration 116 target aligned to the scheduler function actually created by migration 90.');

const assertionVersion = String(mapping.length + 1).padStart(14, '0');
const assertionName = `${assertionVersion}_jmt_local_only_migration_audit_assertions.sql`;
const assertionSql = `DO $$
DECLARE
  rate_limit_definition text;
  scheduler_is_security_definer boolean;
  scheduler_config text[];
BEGIN
  SELECT pg_catalog.pg_get_functiondef(p.oid)
    INTO rate_limit_definition
  FROM pg_catalog.pg_proc p
  JOIN pg_catalog.pg_namespace n ON n.oid = p.pronamespace
  WHERE n.nspname = 'public'
    AND p.proname = 'consume_app_rate_limit'
    AND pg_catalog.oidvectortypes(p.proargtypes) = 'text';

  IF rate_limit_definition IS NULL
     OR pg_catalog.position('public.current_role() is null' in pg_catalog.lower(rate_limit_definition)) = 0 THEN
    RAISE EXCEPTION 'Local audit assertion failed: rate-limit function lacks the intended profile-presence guard';
  END IF;

  SELECT p.prosecdef, p.proconfig
    INTO scheduler_is_security_definer, scheduler_config
  FROM pg_catalog.pg_proc p
  JOIN pg_catalog.pg_namespace n ON n.oid = p.pronamespace
  WHERE n.nspname = 'public'
    AND p.proname = 'schedule_revision_for_lesson_completion'
    AND p.pronargs = 0;

  IF scheduler_is_security_definer IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'Local audit assertion failed: revision scheduler is not SECURITY DEFINER';
  END IF;

  IF NOT coalesce(array_to_string(scheduler_config, ',') LIKE '%search_path=""%', false) THEN
    RAISE EXCEPTION 'Local audit assertion failed: revision scheduler search_path is not empty';
  END IF;
END
$$;
`;
fs.writeFileSync(path.join(destination, assertionName), assertionSql);
console.log(`Added local-only post-migration assertions as ${assertionName}; no source migration file was changed.`);
