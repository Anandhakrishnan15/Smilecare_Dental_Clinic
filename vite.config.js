import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  ...(isSsrBuild && {
    ssr: { noExternal: ['react-helmet-async'] },
  }),
  build: {
    sourcemap: false,
    ...(!isSsrBuild && {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            motion: ['framer-motion'],
          },
        },
      },
    }),
  },
}))
