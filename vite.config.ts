// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // base './' keeps the build fully static: host the dist/ folder anywhere.
// export default defineConfig({ base: './', plugins: [react()] })


import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
})
