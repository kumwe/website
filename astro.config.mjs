import { readFile, readdir, writeFile } from 'node:fs/promises';

import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Capture core first because the WebGL renderer also imports it.
const threeGroups = [
  { name: 'three-core', test: '/three/build/three.core.js', priority: 10 },
  { name: 'three-webgl', test: '/three/build/three.module.js' },
];

// Astro emits the scene entry script. Start its two static imports in parallel
// on the home page, once the production build has assigned content hashes.
/** @type {import('astro').AstroIntegration} */
const preloadThree = {
  name: 'preload-three',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const assets = await readdir(new URL('_astro/', dir));
      const links = threeGroups.map(({ name }) => {
        const pattern = new RegExp(`^${name}\\.[\\w-]+\\.js$`);
        const files = assets.filter((file) => pattern.test(file));
        if (files.length !== 1) {
          throw new Error(`Expected one ${name} bundle, found ${files.length}`);
        }
        return `<link rel="modulepreload" href="/_astro/${files[0]}">`;
      });

      const home = new URL('index.html', dir);
      const html = await readFile(home, 'utf8');
      if (!html.includes('</head>')) {
        throw new Error('Missing home page head for Three.js preloads');
      }
      await writeFile(home, html.replace('</head>', links.join('') + '</head>'));
    },
  },
};

export default defineConfig({
  site: 'https://www.kumwe.net',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  i18n: {
    defaultLocale: 'en-GB',
    locales: ['en-GB'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    build: {
      rolldownOptions: {
        output: { codeSplitting: { groups: threeGroups } },
      },
    },
  },
  integrations: [sitemap(), preloadThree],
});
