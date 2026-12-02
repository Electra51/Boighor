import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const materialTailwindShim = fileURLToPath(
  new URL('./src/lib/material-tailwind.ts', import.meta.url)
);
const heroiconsOutlineShim = fileURLToPath(
  new URL('./src/lib/heroicons-outline-shim.ts', import.meta.url)
);
const heroiconsSolidShim = fileURLToPath(
  new URL('./src/lib/heroicons-solid-shim.ts', import.meta.url)
);

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        // Use a local shim so unused Material Tailwind components are not
        // pulled into the bundle by the package's barrel export.
        find: /^@material-tailwind\/react$/,
        replacement: materialTailwindShim,
      },
      {
        // Material Tailwind's theme requires the Heroicons barrel. Map it to
        // a shim so only the icons the theme uses are bundled.
        find: /^@heroicons\/react\/24\/outline$/,
        replacement: heroiconsOutlineShim,
      },
      {
        find: /^@heroicons\/react\/24\/solid$/,
        replacement: heroiconsSolidShim,
      },
    ],
  },
  server: {
    port: 3000,
  },
});
