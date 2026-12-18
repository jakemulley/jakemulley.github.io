import { defineConfig } from 'oxfmt';

export default defineConfig({
  singleQuote: true,
  printWidth: 80,
  sortPackageJson: false,
  sortImports: {
    newlinesBetween: false,
  },
  sortTailwindcss: {
    stylesheet: './src/styles/global.css',
  },
  overrides: [
    {
      files: ['**/*.astro'],
      options: {
        sortImports: false,
      },
    },
  ],
  ignorePatterns: ['.amp/', '.astro/', 'dist/', 'package-lock.json'],
});
