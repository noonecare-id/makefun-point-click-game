import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

// Package the exact static game and its four browser renders, without a build step.
const sourceRoot = fileURLToPath(new URL('.', import.meta.url));
const outputRoot = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
if (outputRoot === resolve(sourceRoot)) throw new Error('Output must be separate from the entry.');
const limits: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
mkdirSync(outputRoot, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  cpSync(join(sourceRoot, folder), join(outputRoot, folder), { recursive: true });
}
try {
  const dossier = buildDossier(outputRoot, limits);
  writeFileSync(join(outputRoot, 'dossier.json'), dossier);
  console.log(`Packaged Mira and the Tide Lantern: ${dossier.byteLength} dossier bytes.`);
} catch (error) {
  console.error('The entry could not be packaged:', error);
  process.exitCode = 1;
}
