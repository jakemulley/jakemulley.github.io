import { cp, readFile, writeFile } from 'node:fs/promises';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { favicons } from 'favicons';

// https://astro.build/config
export default defineConfig({
  site: 'https://jakemulley.com',
  trailingSlash: 'always',
  integrations: [
    sitemap(),
    {
      name: 'single-source-icons',
      hooks: {
        'astro:config:setup': async ({ config, addWatchFile }) => {
          const source = new URL('favicon.svg', config.publicDir);
          addWatchFile(source);

          const { images } = await favicons(await readFile(source), {
            icons: {
              android: [
                'android-chrome-192x192.png',
                'android-chrome-512x512.png',
              ],
              appleIcon: ['apple-touch-icon.png'],
              appleStartup: false,
              favicons: ['favicon.ico'],
              windows: false,
              yandex: false,
            },
            output: { files: false, html: false },
          });

          const legacyNames: Record<string, string> = {
            'android-chrome-192x192.png': 'icon-192.png',
            'android-chrome-512x512.png': 'icon-512.png',
          };
          await Promise.all(
            images.map(({ name, contents }) =>
              writeFile(
                new URL(legacyNames[name] ?? name, config.publicDir),
                contents,
              ),
            ),
          );
        },
      },
    },
    {
      name: 'legacy-image-urls',
      hooks: {
        // Preserve existing image URLs without maintaining duplicate originals.
        'astro:build:done': ({ dir }) =>
          cp(
            new URL('./src/assets/', import.meta.url),
            new URL('images/', dir),
            {
              recursive: true,
            },
          ),
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
