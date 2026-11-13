#!/usr/bin/env node
// Checks packed tarballs against the legal requirements for publishing.
// Usage: node .github/scripts/check-tarball.mjs <tarball.tgz>...
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const tarballs = process.argv.slice(2);
if (tarballs.length === 0) {
  console.error('usage: check-tarball.mjs <tarball.tgz>...');
  process.exit(2);
}

const fromRepoRoot = (file) => readFileSync(new URL(`../../${file}`, import.meta.url));

// sha256 of the upstream OFL texts (rsms/inter v3.19 LICENSE.txt, arrowtype/recursive v1.085 OFL.txt)
const fontLicenseSha256 = {
  'epic-typeface-inter': '4d7d9c95e7d7f2f0ebf76d5e0b344826b74e903a34028ee18ab54bb639e45906',
  'epic-typeface-recursive': 'f9f539cf7549bd417159dbdb9c400943a5b60a7366c2c6fbde9f095173d82479',
};

// null when the tarball has no such file at the package root
function fromTarball(tarball, file) {
  try {
    return execFileSync('tar', ['-xOzf', tarball, `package/${file}`], { stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return null;
  }
}

function check(tarball) {
  const manifest = fromTarball(tarball, 'package.json');
  if (!manifest) return ['package.json is missing'];
  const pkg = JSON.parse(manifest);
  const errors = [];

  // The font packages carry their upstream OFL text; the others share the repo root's
  // MIT LICENSE and NOTICE.
  const dir = String(pkg.name).replace(/^@epicgames\//, '');
  const font = dir.startsWith('epic-typeface-');
  const license = font ? 'OFL-1.1' : 'MIT';
  const sameAs = font ? { LICENSE: `packages/${dir}/LICENSE`, NOTICE: `packages/${dir}/NOTICE` } : { LICENSE: 'LICENSE', NOTICE: 'NOTICE' };
  for (const file of ['LICENSE', 'NOTICE']) {
    const packed = fromTarball(tarball, file);
    if (!packed) errors.push(`${file} is missing`);
    else if (sameAs[file] && !packed.equals(fromRepoRoot(sameAs[file]))) errors.push(`${file} differs from ${sameAs[file]} in the repo`);
    else if (font && file === 'LICENSE' && createHash('sha256').update(packed).digest('hex') !== fontLicenseSha256[dir]) errors.push('LICENSE is not the pinned upstream OFL text');
  }
  if (font) {
    const packedFiles = execFileSync('tar', ['-tzf', tarball], { encoding: 'utf8' }).split('\n');
    if (!packedFiles.includes('package/index.css')) errors.push('index.css is missing');
    if (!packedFiles.some((file) => /^package\/files\/[^/]+\.woff2$/.test(file))) errors.push('files/ has no .woff2 font');
  }

  if (pkg.license !== license) errors.push(`license is ${JSON.stringify(pkg.license)}, expected ${JSON.stringify(license)}`);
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
