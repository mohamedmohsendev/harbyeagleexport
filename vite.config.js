import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    build: {
        chunkSizeWarningLimit: 1000, // Suppress chunk size warning (in kB)
    },
    server: {
        port: 3000,
        open: true,
    },
})
