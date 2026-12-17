import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Wurzel, weil die Seite auf der eigenen Subdomain audi.lukasrandecker.de liegt (Freigabe von Lukas am 05.09.2026).
  base: "/",
  plugins: [react(), tailwindcss()],
})
