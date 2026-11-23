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
      robots: [
        {
          userAgent: '*',
          disallow: '/portfolio',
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
