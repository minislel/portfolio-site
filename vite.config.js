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
export default defineConfig({
  plugins: [vue()],
  define: {
    __BUILD_SHA__: JSON.stringify(buildSha),
    __BUILD_DATE__: JSON.stringify(buildDate),
  },
  build: {
    target: ['es2020', 'chrome80', 'safari13', 'edge80', 'firefox80'],
    cssTarget: ['chrome80', 'safari13', 'edge80', 'firefox80']
  }
})
