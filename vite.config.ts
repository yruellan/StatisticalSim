import { defineConfig } from 'vite';

// Replace 'StatisticalSim' with your actual repo name if different
export default defineConfig({
  base: '/StatisticalSim/',
  root: '.',
  build: {
    outDir: 'dist',
  },
  server: {
    open: true,
  },
});
