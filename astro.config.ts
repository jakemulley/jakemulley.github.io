import { cp } from 'node:fs/promises';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://jakemulley.com',
  trailingSlash: 'always',
  integrations: [
    sitemap(),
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
