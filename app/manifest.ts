import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Forge Athletic',
    short_name: 'Forge',
    description: 'Remote strength and conditioning delivered through NASM Edge.',
    start_url: '/',
    scope: '/',
    display: 'browser',
    background_color: '#0f172a',
    theme_color: '#0f172a',
    lang: 'en-US',
    dir: 'ltr',
    categories: ['fitness', 'health', 'sports'],
    icons: [
      {
        src: '/images/icon-192.png?v=3',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/images/icon-512.png?v=3',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/images/icon-maskable-192.png?v=3',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/images/icon-maskable-512.png?v=3',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/images/icon-monochrome.png?v=3',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'monochrome',
      },
      {
        src: '/apple-touch-icon.png?v=3',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  }
}
