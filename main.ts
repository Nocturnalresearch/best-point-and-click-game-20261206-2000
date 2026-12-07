// main.ts — hands in "The Last Light of Gull Rock" for make.fun.
// Node 22, standard library only. Copies game/ and screenshots/ from this
// repository into /output (or $MAKEFUN_OUTPUT_DIR) and writes
// /output/dossier.json with buildDossier from vendor/makefun-game.ts.
// Deterministic: two runs write byte-identical output.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function copyTreeSorted(srcDir: string, dstDir: string): void {
  mkdirSync(dstDir, { recursive: true });
  const entries = readdirSync(srcDir).sort();
  for (const name of entries) {
    const src = join(srcDir, name);
    const dst = join(dstDir, name);
    const st = statSync(src);
    if (st.isDirectory()) {
      copyTreeSorted(src, dst);
    } else if (st.isFile()) {
      cpSync(src, dst);
    }
  }
}

function main(): void {
  const gameDir = join(REPO_ROOT, 'game');
  const shotsDir = join(REPO_ROOT, 'screenshots');
  if (!existsSync(gameDir)) throw new Error('game/: no such directory');
  if (!existsSync(shotsDir)) throw new Error('screenshots/: no such directory');

  mkdirSync(OUT_DIR, { recursive: true });
  copyTreeSorted(gameDir, join(OUT_DIR, 'game'));
  copyTreeSorted(shotsDir, join(OUT_DIR, 'screenshots'));

  const dossier = buildDossier(OUT_DIR, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  // The gate refuses a dossier over 1.5 MiB; fail loudly here instead.
  if (dossier.length > 1572864) {
    throw new Error(`dossier.json is ${dossier.length} bytes, over the 1.5 MiB gate cap`);
  }
  writeFileSync(join(OUT_DIR, 'dossier.json'), dossier);
  console.log(`wrote ${OUT_DIR}/dossier.json (${dossier.length} bytes)`);
}

main();
