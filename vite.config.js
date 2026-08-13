import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // "prompt" gives the app full control over when the update banner is
      // shown to the user instead of silently reloading the page.
      registerType: 'prompt',
      // The service worker is registered explicitly from React via
      // `virtual:pwa-register/react` (see src/PwaUpdateNotifier.jsx), so the
      // plugin's own auto-injected register script is disabled to avoid
      // registering the worker twice.
      injectRegister: false,
      includeAssets: ['favicon.svg', 'favicon.ico', 'icons.svg'],
      manifest: {
        id: '/',
        name: 'Pocket Tasks',
        short_name: 'Pocket Tasks',
        description:
          'Pocket Tasks is a synthetic local-first task manager created for AI benchmarking.',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#eef0f3',
        theme_color: '#7e14ff',
        orientation: 'portrait-primary',
        icons: [
          {
            src: '/icons/icon-72.png',
            sizes: '72x72',
            type: 'image/png',
          },
          {
            src: '/icons/icon-96.png',
            sizes: '96x96',
            type: 'image/png',
          },
          {
            src: '/icons/icon-128.png',
            sizes: '128x128',
            type: 'image/png',
          },
          {
            src: '/icons/icon-144.png',
            sizes: '144x144',
            type: 'image/png',
          },
          {
            src: '/icons/icon-152.png',
            sizes: '152x152',
            type: 'image/png',
          },
          {
            src: '/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icons/icon-384.png',
            sizes: '384x384',
            type: 'image/png',
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icons/icon-maskable-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'maskable',
          },
          {
            src: '/icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // Precache the built app shell so it loads while offline.
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/api\//],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        runtimeCaching: [
          {
            // Cache same-origin static assets not covered by precache
            // (e.g. late-added images) using a stale-while-revalidate
            // strategy so updates still reach the user quickly.
            urlPattern: ({ request, sameOrigin }) =>
              sameOrigin &&
              ['style', 'script', 'image', 'font'].includes(request.destination),
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'pocket-tasks-static-assets',
            },
          },
        ],
      },
      devOptions: {
        // Allow testing the service worker with `npm run dev` as well.
        enabled: true,
        type: 'module',
      },
    }),
  ],
})
