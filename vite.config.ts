import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [
      react(), 
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
        manifest: {
          name: 'Pancs no Quintal: Passaporte PANC',
          short_name: 'Pancs no Quintal',
          description: 'Descubra e cultive Plantas Alimentícias Não Convencionais em Sorocaba.',
          theme_color: '#22c55e',
          background_color: '#fefce8',
          display: 'standalone',
          icons: [
            {
              src: 'panc-192.png',
              sizes: '192x192',
              type: 'image/png'
            },
            {
              src: 'panc-512.png',
              sizes: '512x512',
              type: 'image/png'
            },
            {
              src: 'panc-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any maskable'
            }
          ]
        }
      })
    ],
    define: {
      // GEMINI_API_KEY intentionally excluded — handled server-side only via /api/identify
      'global': 'window',
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâ€”file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
