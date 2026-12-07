import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const destination = resolve(process.argv[2] ?? 'dist');
const mode = process.argv[3];
process.env.VITE_MUSEUM_STUDIO_RELEASE = mode === '--studio' ? 'true' : 'false';
process.env.VITE_MUSEUM_LIVING_RELEASE = mode === '--living' ? 'true' : 'false';
await build({ base: './', ...(mode === '--living' ? { publicDir: false } : {}),
  build: { outDir: destination, emptyOutDir: false } });
const verifier = fileURLToPath(new URL('./verify-museum.mjs', import.meta.url));
const verification = spawnSync(process.execPath, [verifier, destination], { stdio: 'inherit' });
if (verification.error) throw verification.error;
process.exitCode = verification.status ?? 1;
