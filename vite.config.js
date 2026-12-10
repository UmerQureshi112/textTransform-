import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
    base: process.env.DEPLOY_TARGET === "github"
    ? "/GitHub-textTransform-/"
    : "/",
  plugins: [react()],
})
