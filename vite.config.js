import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// base './' : les chemins sont relatifs, donc ça marche quel que soit le nom du repo GitHub
export default defineConfig({
  base: './',
  plugins: [svelte()],
});
