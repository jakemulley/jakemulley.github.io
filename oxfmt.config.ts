import { defineConfig } from 'oxfmt';

export default defineConfig({
  singleQuote: true,
  printWidth: 80,
  sortImports: true,
  sortTailwindcss: {
    stylesheet: './src/styles/global.css',
  },
});
