import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    viteStaticCopy({
      targets: [
        {
          src: 'public/manifest.json',
          dest: '.'       // copy to dist root
        },
        {
          src: 'public/background.js',
          dest: '.'       // copy to dist root
        },
        {
          src: 'public/content.js',
          dest: '.'       // copy to dist root
        }
      ]
    })
  ],
  build: {
    rollupOptions: {
      input: {
        popup: 'index.html', // entry for popup
      }
    }
  }
})
