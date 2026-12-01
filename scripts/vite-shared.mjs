
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { cpSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));

const copyExtraPublicFolder = () => ({
  name: 'copy-extra-public-folder',
  apply: 'build',
  closeBundle() {
    const outputDir = resolve(root, 'dist');
    const sourceDir = resolve(root, 'public');

    if (existsSync(sourceDir)) {
      cpSync(sourceDir, outputDir, { recursive: true });
      console.log('Cartella public copiata in dist.');
    }
  },
});

export const config = {
  configFile: false,
  root,
  publicDir: 'public-site',
  plugins: [react(), copyExtraPublicFolder()],
  base: './',
  optimizeDeps: { noDiscovery: true, include: [] },
};
