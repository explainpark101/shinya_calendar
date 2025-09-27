import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import electron from 'vite-plugin-electron';
import renderer from 'vite-plugin-electron-renderer';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'icons/icon-1.png', 'icons/icon-2.png', 'icons/icon-3.png', 'icons/icon-4.png', 'icons/icon-5.png', 'icons/icon-6.png'],
      manifest: {
        name: 'Shinya Calendar',
        short_name: 'Shinya',
        description: 'A calendar application for personal use.',
        theme_color: '#ffffff',
        icons: [
          {
            src: 'icons/icon-1.png',
            sizes: '256x256',
            type: 'image/png'
          },
          {
            src: 'icons/icon-2.png',
            sizes: '128x128',
            type: 'image/png'
          },
          {
            src: 'icons/icon-3.png',
            sizes: '64x64',
            type: 'image/png'
          },
          {
            src: 'icons/icon-4.png',
            sizes: '48x48',
            type: 'image/png'
          },
          {
            src: 'icons/icon-5.png',
            sizes: '32x32',
            type: 'image/png'
          },
          {
            src: 'icons/icon-6.png',
            sizes: '16x16',
            type: 'image/png'
          },
        ]
      }
    }),
    electron([
      {
        entry: 'electron/main.ts',
        vite: {
          build: {
            outDir: 'dist-electron',
            rollupOptions: {
              external: ['electron']
            }
          }
        }
      },
      {
        entry: 'electron/preload.ts',
        vite: {
          build: {
            outDir: 'dist-electron',
            rollupOptions: {
              external: ['electron']
            }
          }
        }
      }
    ]),
    renderer()
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@store': path.resolve(__dirname, './src/store'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@types': path.resolve(__dirname, './src/types'),
      '@styles': path.resolve(__dirname, './src/styles'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@services': path.resolve(__dirname, './src/services')
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler', // Modern API 사용
        additionalData: `@use "@styles/_variables" as *;
@use "@styles/_mixins" as *;`,
        silenceDeprecations: ['legacy-js-api'] // 경고 억제
      }
    }
  }
});