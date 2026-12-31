import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

// GitHub Pages only serves real files, so a direct hit on a client-side route
// (for example /mobile-apps/sorta/privacy) would answer 404 and rely on the
// 404.html redirect. Writing index.html into a folder for each route makes
// those addresses answer 200, which is what App Store review and crawlers expect.
// Keep this list in step with the <Route> paths in src/App.jsx.
const routes = [
  'mobile-apps',
  'mobile-apps/rps/privacy',
  'mobile-apps/sorta/privacy',
  'mobile-apps/sorta/support',
]

const routeIndexFiles = () => {
  let outDir = 'dist'
  return {
    name: 'route-index-files',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      for (const route of routes) {
        const dir = join(outDir, route)
        mkdirSync(dir, { recursive: true })
        copyFileSync(join(outDir, 'index.html'), join(dir, 'index.html'))
      }
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), routeIndexFiles()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})
