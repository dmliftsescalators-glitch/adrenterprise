import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { generateSeoArtifacts } from './scripts/generateSeoPages.mjs'

function seoPrerenderPlugin() {
  return {
    name: 'adr-seo-prerender',
    closeBundle() {
      const res = generateSeoArtifacts()
      console.log(
        `[seo-prerender] Generated ${res.generatedCount} static SEO pages and ${res.sitemapUrls} sitemap URLs.`
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPrerenderPlugin()],
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-dom') || id.includes('react/')) {
              return 'react-vendor'
            }
            if (id.includes('motion') || id.includes('framer-motion')) {
              return 'motion-vendor'
            }
            if (id.includes('@hugeicons')) {
              return 'icons-vendor'
            }
          }
        },
      },
    },
  },
})
