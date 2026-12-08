#!/usr/bin/env node
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');

const root = process.cwd();
const validator = path.join(root, 'scripts', 'validate-research-aggregate.cjs');
const originalFleet = fs.readFileSync(path.join(root, 'app', 'fleet-content.ts'), 'utf8');

function runCase(name, transform, expectedStatus) {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'research-aggregate-'));
  try {
    fs.cpSync(path.join(root, 'app'), path.join(fixture, 'app'), {recursive: true});
    const fleetPath = path.join(fixture, 'app', 'fleet-content.ts');
    fs.writeFileSync(fleetPath, transform(originalFleet));
    fs.writeFileSync(path.join(fixture, 'app', 'research-fixture.ts'), "export const researchFixture = [{slug:'fixture'}];");
    const result = spawnSync(process.execPath, [validator], {cwd: fixture, encoding: 'utf8'});
    if ((result.status === 0) !== (expectedStatus === 0)) {
      console.error(`${name}: expected exit ${expectedStatus}, got ${result.status}.`);
      console.error(result.stdout);
      console.error(result.stderr);
      process.exit(1);
    }
  } finally {
    fs.rmSync(fixture, {recursive: true, force: true});
  }
}

runCase('valid aggregate', (source) => source, 0);
const withRecord = (source, entries) => source.replace('export const researchPosts: readonly ResearchPost[] = [];', `const sample = {slug: 'sample'}; export const researchPosts = [${entries}];`);
runCase('duplicate slug', (source) => withRecord(source, 'sample, sample'), 1);
runCase('invalid slug', (source) => withRecord(source, '{slug: ""}'), 1);
runCase('missing imported record', (source) => "import { researchFixture } from './research-fixture';\n" + source, 1);
console.log('Research aggregate validator mutation tests passed.');
