#!/usr/bin/env node
// Checks packed tarballs against the legal requirements for publishing.
// Usage: node .github/scripts/check-tarball.mjs <tarball.tgz>...
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const tarballs = process.argv.slice(2);
if (tarballs.length === 0) {
  console.error('usage: check-tarball.mjs <tarball.tgz>...');
  process.exit(2);
}

const fromRepoRoot = (file) => readFileSync(new URL(`../../${file}`, import.meta.url));

// null when the tarball has no such file at the package root
function fromTarball(tarball, file) {
  try {
    return execFileSync('tar', ['-xOzf', tarball, `package/${file}`], { stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return null;
  }
}

function check(tarball) {
  const errors = [];
  for (const file of ['LICENSE', 'NOTICE']) {
    const packed = fromTarball(tarball, file);
    if (!packed) errors.push(`${file} is missing`);
    else if (!packed.equals(fromRepoRoot(file))) errors.push(`${file} differs from the repo root ${file}`);
  }

  const manifest = fromTarball(tarball, 'package.json');
  if (!manifest) return [...errors, 'package.json is missing'];
  const pkg = JSON.parse(manifest);

  if (pkg.license !== 'MIT') errors.push(`license is ${JSON.stringify(pkg.license)}, expected "MIT"`);
  if (!String(pkg.name).startsWith('@epicgames/')) errors.push(`name ${JSON.stringify(pkg.name)} is not in the @epicgames scope`);
  if (pkg.private) errors.push('package is private');
  for (const field of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
    for (const [name, range] of Object.entries(pkg[field] ?? {})) {
      if (String(range).includes('workspace:')) errors.push(`${field}.${name} is ${JSON.stringify(range)}`);
    }
  }
  return errors;
}

let failed = false;
for (const tarball of tarballs) {
  const errors = check(tarball);
  failed ||= errors.length > 0;
  console.log(`${errors.length ? 'FAIL' : 'ok'}  ${tarball}`);
  for (const error of errors) console.log(`      ${error}`);
}
process.exit(failed ? 1 : 0);
