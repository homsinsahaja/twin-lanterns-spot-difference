// Twin Lanterns — hand-in program (Node 22, standard library only).
// Copies game/ and screenshots/ beside this file into /output (or
// MAKEFUN_OUTPUT_DIR outside the grader), writes /output/dossier.json with
// the vendored make.fun library, then verifies every copied file byte for
// byte against its source so a truncated copy can never pass silently.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): number {
  const src = join(here, name);
  if (!existsSync(src)) throw new Error(name + '/ is missing beside main.ts');
  cpSync(src, join(out, name), { recursive: true });
  let files = 0;
  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const from = join(dir, entry.name);
      if (entry.isDirectory()) { walk(from); continue; }
      if (!entry.isFile()) continue;
      const rel = relative(here, from);
      const copied = readFileSync(join(out, rel));
      const original = readFileSync(from);
      if (copied.length !== original.length || !copied.equals(original)) {
        throw new Error('copy verification failed for ' + rel);
      }
      files++;
    }
  };
  walk(src);
  return files;
}

mkdirSync(out, { recursive: true });
const gameFiles = copyTree('game');
const shotFiles = copyTree('screenshots');
if (shotFiles < 3 || shotFiles > 4) {
  throw new Error('screenshots/ must hold 3 or 4 images, found ' + shotFiles);
}
for (const name of readdirSync(join(here, 'screenshots'))) {
  const bytes = statSync(join(here, 'screenshots', name)).size;
  if (bytes > 262144) throw new Error('screenshots/' + name + ' is ' + bytes + ' bytes (max 262144)');
}

const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier);
const reread = readFileSync(join(out, 'dossier.json'));
if (reread.length !== dossier.length || !reread.equals(Buffer.from(dossier))) {
  throw new Error('dossier.json read-back mismatch');
}

console.log(
  'Twin Lanterns handed in: ' + gameFiles + ' game file(s), ' + shotFiles +
  ' screenshot(s), dossier.json ' + dossier.length + ' bytes, all copies verified.',
);
