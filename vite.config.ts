import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  base: './',
  build: {
    chunkSizeWarningLimit: 850,
    rolldownOptions: {
      output: {
        // Keep the downloadable document self-contained. On the web,
        // Three.js can stay in the browser cache through game updates.
        codeSplitting:
          mode === 'portable' ? false : { groups: [{ name: 'three', test: /node_modules[/\\]three[/\\]/ }] },
      },
    },
  },
}))
