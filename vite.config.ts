import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  // GitHub Pages配下での正しい相対パス解決
  base: process.env.GITHUB_REPOSITORY?.split('/')[1]
    ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/`
    : '/',
});
