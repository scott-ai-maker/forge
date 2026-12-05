import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const barlowCondensed = localFont({
  src: [
    { path: './fonts/barlow-condensed-500.woff2', weight: '500' },
    { path: './fonts/barlow-condensed-600.woff2', weight: '600' },
    { path: './fonts/barlow-condensed-700.woff2', weight: '700' },
    { path: './fonts/barlow-condensed-800.woff2', weight: '800' },
  ],
  display: 'swap',
  variable: '--font-barlow-condensed',
})

const inter = localFont({
  src: './fonts/inter-latin-variable.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--font-inter',
})

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NODE_ENV === 'production' ? 'https://forge-athletic.app' : 'http://localhost:3000')

export const metadata: Metadata = {
  title: {
    default: 'Forge Athletic | Remote Strength & Conditioning via NASM Edge',
    template: '%s | Forge Athletic',
  },
  description:
    'Remote strength and conditioning built around your calendar. Years of 1-on-1 coaching, delivered through NASM Edge with weekly adjustments—not a recycled PDF.',
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: './',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico?v=3', sizes: 'any' },
      { url: '/favicon.png?v=3', sizes: '512x512', type: 'image/png' },
      { url: '/favicon-32.png?v=3', sizes: '32x32', type: 'image/png' },
      { url: '/images/icon-192.png?v=3', sizes: '192x192', type: 'image/png' },
      { url: '/images/icon-512.png?v=3', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico?v=3',
    apple: [
      { url: '/apple-touch-icon.png?v=3', sizes: '180x180', type: 'image/png' },
      { url: '/images/icon-192.png?v=3', sizes: '192x192', type: 'image/png' },
    ],
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: 'Forge Athletic | Remote Strength & Conditioning via NASM Edge',
    description:
      'Years of 1-on-1 coaching, delivered through NASM Edge with weekly adjustments—not a recycled PDF.',
    url: siteUrl,
    siteName: 'Forge Athletic',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/brand/forge-crest-mark.png',
        width: 1024,
        height: 1024,
        alt: 'Forge Athletic crest mark',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Forge Athletic | Remote Strength & Conditioning via NASM Edge',
    description:
      'Years of 1-on-1 coaching, delivered through NASM Edge with weekly adjustments—not a recycled PDF.',
    images: ['/images/brand/forge-crest-mark.png'],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  other: {
    'geo.region': 'US',
    'geo.placename': 'United States',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0f172a',
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
}

const forgeStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Forge Athletic',
      alternateName: ['Forge', 'Forge Athletic Performance, LLC'],
      description:
        'Remote strength and conditioning delivered through NASM Edge with individualized weekly coaching adjustments.',
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/images/icon-512.png?v=3`,
        width: 512,
        height: 512,
      },
      image: `${siteUrl}/images/brand/forge-crest-mark.png`,
      founder: {
        '@type': 'Person',
        name: 'Scott Gordon',
        jobTitle: 'Founder & Head Coach, NASM-CPT',
      },
      areaServed: {
        '@type': 'Country',
        name: 'United States',
      },
      knowsAbout: [
        'Remote Strength and Conditioning',
        'NASM OPT Periodization',
        'NASM Edge Programming',
        'Asynchronous Video Form Coaching',
        '1-on-1 Virtual Personal Training',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Forge Athletic',
      description: 'Remote Strength & Conditioning via NASM Edge',
      publisher: {
        '@id': `${siteUrl}/#organization`,
      },
      inLanguage: 'en-US',
    },
    {
      '@type': ['ProfessionalService', 'SportsActivityLocation'],
      '@id': `${siteUrl}/#service`,
      name: 'Forge Athletic',
      url: siteUrl,
      image: `${siteUrl}/images/brand/forge-crest-mark.png`,
      priceRange: '$$',
      currenciesAccepted: 'USD',
      paymentAccepted: 'Credit Card, Apple Pay, Google Pay, Stripe',
      areaServed: {
        '@type': 'Country',
        name: 'United States',
      },
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'US',
      },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${barlowCondensed.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <meta name="darkreader-lock" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(forgeStructuredData) }}
        />
      </head>
      <body suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-xl focus:bg-amber-500 focus:px-4 focus:py-2 focus:font-bold focus:text-slate-950 focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}
