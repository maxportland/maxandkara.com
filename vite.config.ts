import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Connect } from 'vite'
import vercel from './vercel.json' with { type: 'json' }

// Mirror the site's exact-path Vercel redirects during local development and preview.
function localRedirects({ middlewares }: { middlewares: Connect.Server }) {
  middlewares.use((req, res, next) => {
    const path = req.url?.split('?')[0].replace(/\/$/, '')
    const redirect = vercel.redirects.find(({ source }) => source === path)
    if (!redirect) return next()
    res.writeHead(redirect.permanent ? 308 : 307, { Location: redirect.destination }).end()
  })
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    { name: 'local-redirects', configureServer: localRedirects, configurePreviewServer: localRedirects },
  ],
})
