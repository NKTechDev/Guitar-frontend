import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,  // Expose the server to the local network
    port: 5173,  // (optional) You can specify the port number here
  },
})
