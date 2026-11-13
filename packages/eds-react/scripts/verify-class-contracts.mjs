#!/usr/bin/env node
/**
 * Verifies every class name published by a `*Classes` module against the BUILT
 * package.
 *
 * `@vanilla-extract/integration` strips rule-less compositions out of exported
 * class strings, but only where a trailing space follows the id. A bare id a
 * `*Classes` module publishes survives serialization while disappearing from
 * the class string the component renders. `@vanilla-extract/jest-transform`
 * never runs that serializer, so only `dist` shows it.
 *
 * It also checks type-ramp precedence: an element can carry two ramps of one
 * family (a `Tag` at `size="sm"` rendered `as={Button}`), and only file order
 * decides between their equally specific rules.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = fileURLToPath(new URL("..", import.meta.url));
const distDir = join(packageRoot, "dist");

/** Class ids look like `eds_390_1n7c7c13`; CSS custom properties do not. */
const CLASS_ID = /^eds_[A-Za-z0-9_]+$/;
/**
 * Whole tokens with leading dashes attached: a custom property `--eds_390_x`
 * (still emitted by `createVar`) must not mark `eds_390_x` alive, nor
 * `eds_390_1n7c7c11a` its prefix.
 */
const TOKEN = /[A-Za-z0-9_-]+/g;

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) out.push(...walk(path));
    else out.push(path);
  }
  return out;
}

function tokensOf(source) {
  return source.match(TOKEN) ?? [];
}

function publishedIds(source) {
  const body = source
    .split("\n")
    .filter(line => !line.startsWith("import "))
    .join("\n");
  const ids = new Set();
  for (const match of body.matchAll(/'([^']*)'|"([^"]*)"/g)) {
    for (const token of tokensOf(match[1] ?? match[2] ?? "")) {
      if (CLASS_ID.test(token)) ids.add(token);
    }
  }
  return ids;
}

let files;
try {
  files = walk(distDir);
} catch {
  console.error(
    `verify-class-contracts: no built output at ${distDir}. Build the package first.`
  );
  process.exit(1);
}

const contractModules = files.filter(f => f.endsWith("Classes.styles.js"));
if (contractModules.length === 0) {
  console.error(
    "verify-class-contracts: found no *Classes.styles.js modules in dist, the build output looks wrong."
  );
  process.exit(1);
}

// Contract modules are excluded so two modules publishing the same dead id
// cannot validate each other.
const contractModuleSet = new Set(contractModules);
const alive = new Set();
for (const file of files) {
  if (contractModuleSet.has(file)) continue;
  if (!file.endsWith(".js") && !file.endsWith(".css")) continue;
  for (const token of tokensOf(readFileSync(file, "utf8"))) {
    if (CLASS_ID.test(token)) alive.add(token);
  }
}

const failures = [];
for (const file of contractModules) {
  const dead = [...publishedIds(readFileSync(file, "utf8"))]
    .filter(id => !alive.has(id))
    .sort();
  if (dead.length > 0) {
    failures.push({
      module: relative(packageRoot, file).split(sep).join("/"),
      dead,
    });
  }
}

if (failures.length > 0) {
  const total = failures.reduce((sum, f) => sum + f.dead.length, 0);
  console.error(
    `verify-class-contracts: ${total} published class name(s) are never rendered or defined by the built package.\n`
  );
  for (const { module, dead } of failures) {
    console.error(`  ${module}: ${dead.length} dead value(s):`);
    for (const id of dead) console.error(`    ${id}`);
  }
  console.error(
    "\nA dead value means a consumer stylesheet keyed on it matches nothing. Publish a class the component actually renders."
  );
  process.exit(1);
}

// --- Ramp precedence ---

const CUSTOM_PROPERTY = /(--eds\d+-[A-Za-z0-9-]+):\s*([^;}]+)/g;
const SIZE_VARYING = ["font-size", "line-height", "letter-spacing"];
const SINGLE_CLASS = /^\.(eds_[A-Za-z0-9_]+)$/;

function declarationsOf(block) {
  const out = new Map();
  for (const declaration of block.split(";")) {
    const at = declaration.indexOf(":");
    if (at === -1) continue;
    out.set(declaration.slice(0, at).trim(), declaration.slice(at + 1).trim());
  }
  return out;
}

/**
 * Single-class rules, in file order. At-rule openers are dropped first so a
 * rule nested in `@media` is still seen; only a bare class competes the way a
 * ramp does, so compound and pseudo selectors are skipped.
 */
function flatRules(source) {
  const out = [];
  for (const chunk of source.replace(/@[^{}]*\{/g, "").split("}")) {
    const at = chunk.indexOf("{");
    if (at === -1) continue;
    const id = SINGLE_CLASS.exec(chunk.slice(0, at).trim())?.[1];
    if (id) out.push({ id, declarations: declarationsOf(chunk.slice(at + 1)) });
  }
  return out;
}

/**
 * Numeric token values per theme. Every theme is read because a density mode
 * can rebind two tokens to the same value. Weights are unitless, sizes `rem`.
 */
const themeScales = files
  .filter(f => f.includes(`${sep}theme${sep}`) && f.endsWith(".css"))
  .map(f => {
    const scale = new Map();
    for (const [, name, value] of readFileSync(f, "utf8").matchAll(
      CUSTOM_PROPERTY
    )) {
      const numeric = /^([\d.]+)(?:rem)?$/.exec(value.trim());
      if (numeric) scale.set(name, Number(numeric[1]));
    }
    return scale;
  })
  .filter(scale => scale.size > 0);

function tokenOf(declarations, property) {
  const raw = declarations.get(property);
  return raw
    ? (/var\((--eds\d+-[A-Za-z0-9-]+)\)/.exec(raw)?.[1] ?? null)
    : null;
}

/** Published leaf names by class id, so a failure reads as API, not as a hash. */
const leafNames = new Map();
for (const file of contractModules) {
  const module = relative(packageRoot, file).split(sep).join("/");
  for (const [, key, id] of readFileSync(file, "utf8").matchAll(
    /(\w+)\s*:\s*'(eds_[A-Za-z0-9_]+)'/g
  )) {
    if (!leafNames.has(id)) leafNames.set(id, `${module} → ${key}`);
  }
}

function describe(id) {
  return leafNames.get(id) ?? id;
}

/**
 * Ramp pairs, within one family's rules, whose file order puts the smaller
 * metric last across every theme, the collision `orderFailures` reports.
 */
function rampOrderFailures(ramps) {
  const pairs = [];
  for (let i = 0; i < ramps.length - 1; i++) {
    for (let j = i + 1; j < ramps.length; j++) {
      const grows = themeScales.some(scale => {
        const earlier = scale.get(ramps[i].token);
        const later = scale.get(ramps[j].token);
        return earlier !== undefined && later !== undefined && earlier < later;
      });
      if (grows) pairs.push({ earlier: i, later: j });
    }
  }
  return pairs;
}

/** The last-defined id among `ids` that declares font-weight. */
function weightWinner(ids, declarationsById, position) {
  let winner = null;
  for (const id of ids) {
    const declarations = declarationsById.get(id);
    const token = declarations && tokenOf(declarations, "font-weight");
    if (!token) continue;
    const pos = position.get(id);
    if (!winner || pos > winner.position) winner = { id, token, position: pos };
  }
  return winner;
}

/**
 * Weight-precedence collisions across every distinct pair of variants in a
 * family. Weight resolves by weight value alone (Bold beats Medium) regardless
 * of which ramp size carries it, so pairs are compared on weight, not size.
 */
function weightCollisions(variants, declarationsById, position) {
  const failures = [];
  for (let i = 0; i < variants.length - 1; i++) {
    for (let j = i + 1; j < variants.length; j++) {
      const a = variants[i];
      const b = variants[j];
      if (a.weight.token === b.weight.token) continue;

      const aHeavier = themeScales.some(scale => {
        const av = scale.get(a.weight.token);
        const bv = scale.get(b.weight.token);
        return av !== undefined && bv !== undefined && av > bv;
      });
      const bHeavier = themeScales.some(scale => {
        const av = scale.get(a.weight.token);
        const bv = scale.get(b.weight.token);
        return av !== undefined && bv !== undefined && bv > av;
      });
      // A theme that doesn't resolve a consistent order between these two
      // weights has nothing for this pair to say about precedence.
      if (aHeavier === bHeavier) continue;

      const heavy = aHeavier ? a : b;
      const light = aHeavier ? b : a;
      const winner = weightWinner(
        new Set([...heavy.ids.split(" "), ...light.ids.split(" ")]),
        declarationsById,
        position
      );

      if (winner && winner.token !== heavy.weight.token) {
        failures.push({ heavy, light, winnerId: winner.id });
      }
    }
  }
  return failures;
}

/**
 * Each variant's own size and weight: the last of its composed ids to declare
 * each. An id every variant composes (the shared base) is skipped for weight,
 * so an unweighted ramp is not credited with the base weight.
 */
function familyVariants(rawVariants, declarationsById) {
  const usageCount = new Map();
  for (const id of rawVariants.flatMap(({ ids }) => [...new Set(ids)]))
    usageCount.set(id, (usageCount.get(id) ?? 0) + 1);
  const isUniversal = id => usageCount.get(id) === rawVariants.length;

  const variants = [];
  for (const { name, ids } of rawVariants) {
    let size = null;
    let weight = null;
    for (const id of ids) {
      const declarations = declarationsById.get(id);
      if (!declarations) continue;
      const sizeToken = tokenOf(declarations, "font-size");
      if (sizeToken) size = { id, token: sizeToken };
      const weightToken = tokenOf(declarations, "font-weight");
      if (weightToken && !isUniversal(id)) weight = { id, token: weightToken };
    }
    if (size && weight)
      variants.push({ name, ids: ids.join(" "), size, weight });
  }
  return variants;
}

const orderFailures = [];
const weightFailures = [];
for (const file of files) {
  if (!file.includes(`variant-styles${sep}`) || !file.endsWith(".css"))
    continue;

  const rules = flatRules(readFileSync(file, "utf8"));

  const ramps = [];
  for (const { id, declarations } of rules) {
    const token = tokenOf(declarations, "font-size");
    // The ramp a rule speaks for is its size-varying declarations alone; a
    // weight or numeric delta rides along without naming a different ramp.
    if (token)
      ramps.push({
        id,
        token,
        key: SIZE_VARYING.map(property => declarations.get(property)).join(";"),
      });
  }

  // Only a family that emits several rules per ramp can lose a metric to a
  // sibling; one rule per ramp leaves nothing for order to decide.
  const perRamp = new Map();
  for (const ramp of ramps)
    perRamp.set(ramp.key, (perRamp.get(ramp.key) ?? 0) + 1);
  if ([...perRamp.values()].some(count => count > 1)) {
    // Larger ramps first, so the smallest ramp on an element is the last rule
    // defined, what the family rendered before its leaves carried metrics.
    for (const { earlier, later } of rampOrderFailures(ramps)) {
      orderFailures.push({
        file: relative(packageRoot, file).split(sep).join("/"),
        earlier: { position: earlier, id: ramps[earlier].id },
        later: { position: later, id: ramps[later].id },
      });
    }
  }

  // Raw rules pairwise would flag each ramp's own weight declaration even
  // where a later shared weight rule wins, so compare each variant's full
  // composed id list from the sibling `.js` module instead.
  let variantSource;
  try {
    variantSource = readFileSync(file.replace(/\.css$/, ".js"), "utf8");
  } catch {
    continue;
  }

  const position = new Map(rules.map((rule, index) => [rule.id, index]));
  const declarationsById = new Map(
    rules.map(rule => [rule.id, rule.declarations])
  );

  const rawVariants = [
    ...variantSource.matchAll(/var\s+(\w+)\s*=\s*'([^']*)';/g),
  ].map(([, name, idList]) => ({
    name,
    ids: idList.split(" ").filter(Boolean),
  }));

  const variants = familyVariants(rawVariants, declarationsById);

  for (const { heavy, light, winnerId } of weightCollisions(
    variants,
    declarationsById,
    position
  )) {
    weightFailures.push({
      file: relative(packageRoot, file).split(sep).join("/"),
      heavy,
      light,
      winnerId,
    });
  }
}

if (orderFailures.length > 0) {
  console.error(
    `verify-class-contracts: ${orderFailures.length} ramp rule pair(s) are defined out of size order.\n`
  );
  // One misplaced rule inverts against every ramp it passed, so the full list is
  // the same mistake counted many times. A handful is enough to locate it.
  const SHOWN = 10;
  for (const { file, earlier, later } of orderFailures.slice(0, SHOWN)) {
    console.error(`  ${file}`);
    console.error(`    #${earlier.position} ${describe(earlier.id)}`);
    console.error(
      `    #${later.position} ${describe(later.id)}: larger ramp, defined later`
    );
  }
  if (orderFailures.length > SHOWN) {
    console.error(`  … and ${orderFailures.length - SHOWN} more pair(s).`);
  }
  console.error(
    "\nThese rules are equally specific, so the later one wins on an element carrying both.\nA larger ramp defined after a smaller one silently restyles every consumer that\nstacks two ramps of this family. Order the rules largest ramp first."
  );
}

if (weightFailures.length > 0) {
  console.error(
    `verify-class-contracts: ${weightFailures.length} ramp collision(s) lose weight precedence.\n`
  );
  const SHOWN = 10;
  for (const { file, heavy, light, winnerId } of weightFailures.slice(
    0,
    SHOWN
  )) {
    console.error(`  ${file}`);
    console.error(
      `    ${heavy.name}: heavier weight ${describe(heavy.weight.id)}`
    );
    console.error(
      `    ${light.name}: lighter weight ${describe(light.weight.id)}`
    );
    console.error(
      `    → resolves to ${describe(winnerId)} when both land on one element, not ${heavy.name}'s weight`
    );
  }
  if (weightFailures.length > SHOWN) {
    console.error(`  … and ${weightFailures.length - SHOWN} more pair(s).`);
  }
  console.error(
    "\nWeight must resolve by weight value alone, independent of which ramp size\ncarries it. Give the family a shared weight-only rule per weight value,\nordered heaviest last, so the heavier weight always wins a collision."
  );
}

if (orderFailures.length > 0 || weightFailures.length > 0) {
  process.exit(1);
}

console.log(
  `verify-class-contracts: ${contractModules.length} class-contract module(s) verified against dist.`
);
