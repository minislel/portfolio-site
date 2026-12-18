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

// The stylesheet goes straight into index.html, so the first paint waits for one request
// (the HTML) instead of two. Fonts used above the fold are preloaded, because in an SPA the
// browser only finds them after the JS has rendered the page.
const PRELOAD_FONTS = /^assets\/(bricolage-grotesque-latin(-ext)?-standard|hanken-grotesk-latin(-ext)?-wght)-normal-[\w-]+\.woff2$/
const inlineCss = () => ({
  name: 'inline-css',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, { bundle }) {
      if (!bundle) return html
      for (const [name, file] of Object.entries(bundle)) {
        if (file.type !== 'asset' || !name.endsWith('.css')) continue
        const link = new RegExp(`<link rel="stylesheet"[^>]*href="/${name}"[^>]*>`)
        if (!link.test(html)) continue
        html = html.replace(link, () => `<style>${file.source}</style>`)
        delete bundle[name]
      }
      const fonts = [...Object.keys(bundle).filter((n) => PRELOAD_FONTS.test(n)).map((n) => '/' + n), '/flags-pl-gb.woff2']
      return {
        html,
        tags: fonts.map((href) => ({
          tag: 'link',
          attrs: { rel: 'preload', href, as: 'font', type: 'font/woff2', crossorigin: '' },
          injectTo: 'head',
        })),
      }
    },
  },
})

export default defineConfig({
  plugins: [vue(), sitemap(), inlineCss()],
  define: {
    __BUILD_SHA__: JSON.stringify(buildSha),
    __BUILD_DATE__: JSON.stringify(buildDate),
  },
  build: {
    target: ['es2020', 'chrome80', 'safari13', 'edge80', 'firefox80'],
    cssTarget: ['chrome80', 'safari13', 'edge80', 'firefox80']
  }
})
