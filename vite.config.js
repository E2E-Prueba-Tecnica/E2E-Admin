import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // `strictPort` en vez del salto automático al 5174: el panel se abre siempre
  // en la misma dirección, y si el puerto está ocupado conviene enterarse en el
  // arranque y no descubrirlo mirando una pestaña que muestra otra aplicación.
  server: {
    port: 5173,
    strictPort: true,
  },
})
