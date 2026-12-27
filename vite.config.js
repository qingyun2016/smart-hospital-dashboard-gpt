import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const [owner, repository] = (process.env.GITHUB_REPOSITORY || '').split('/')
const pagesBase = process.env.GITHUB_ACTIONS === 'true'
  ? (repository === `${owner}.github.io` ? '/' : `/${repository}/`)
  : '/'

export default defineConfig({
  base: pagesBase,
  plugins: [vue()],
})
