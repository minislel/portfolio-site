import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { execSync } from 'node:child_process'

// commit shown in the footer; CI passes GITHUB_SHA, locally we ask git
function git(args) {
  try {
    return execSync(`git ${args}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
  } catch {
    return ''
  }
}
const buildSha = process.env.GITHUB_SHA || git('rev-parse HEAD')
const buildDate = git('log -1 --format=%cI') || new Date().toISOString()

// https://vite.dev/config/
// sitemap is written at build time so lastmod follows the latest commit
const SITE = 'https://portfolio.minislel.xyz/'
const sitemap = () => ({
  name: 'sitemap',
  apply: 'build',
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${SITE}</loc>
    <lastmod>${buildDate.slice(0, 10)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="pl" href="${SITE}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}"/>
  </url>
</urlset>
`,
    })
  },
})

export default defineConfig({
  plugins: [vue(), sitemap()],
  define: {
    __BUILD_SHA__: JSON.stringify(buildSha),
    __BUILD_DATE__: JSON.stringify(buildDate),
  },
  build: {
    target: ['es2020', 'chrome80', 'safari13', 'edge80', 'firefox80'],
    cssTarget: ['chrome80', 'safari13', 'edge80', 'firefox80']
  }
})
