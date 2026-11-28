import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import Sitemap from 'vite-plugin-sitemap'
import { caseStudies } from './src/data/case-studies.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    Sitemap({
      hostname: 'https://mills.co.ke',
      exclude: ['/portfolio'],
      // /portfolio stays out of the sitemap and carries a noindex tag. It is not
      // disallowed here: that would stop Google reading the noindex and stop
      // LinkedIn and other preview bots from fetching it when the link is shared.
      robots: [
        {
          userAgent: '*',
          allow: '/',
        },
      ],
      dynamicRoutes: [
        '/services',
        '/contact',
        '/about',
        ...caseStudies.map((c) => `/work/${c.slug}`),
      ],
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
