import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { getCodingPlatformStats } from './api/coding-platforms.js'

// Serve the same live stats in local previews without a separate backend process.
function mountStats(server) {
  server.middlewares.use('/api/coding-platforms', async (req, res, next) => {
    if (req.method !== 'GET') return next()
    try {
      const platforms = await getCodingPlatformStats()
      res.setHeader('Cache-Control', 'no-store')
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ platforms, updatedAt: new Date().toISOString() }))
    } catch (error) {
      next(error)
    }
  })
}

export default defineConfig({
  plugins: [
    react(), tailwindcss(),
    { name: 'coding-platforms', configureServer: mountStats, configurePreviewServer: mountStats },
  ],
  server: {
    proxy: { '/api': 'http://localhost:5000' },
  },
})
