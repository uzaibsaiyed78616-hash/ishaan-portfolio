import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite'; // Ye add kar
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Ye add kar
  ],
});