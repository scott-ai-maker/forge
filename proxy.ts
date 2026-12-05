import { NextResponse, type NextRequest } from 'next/server'

const ALLOWED_PUBLIC_PATHS = new Set([
  '/',
  '/privacy',
  '/terms',
  '/health-privacy',
  '/accessibility',
  '/robots.txt',
  '/sitemap.xml',
  '/manifest.webmanifest',
])

/**
 * Single-page launch mode proxy for Forge Athletic (NASM Edge delivery).
 * Keeps `/` + legal policy routes + `/api/intake` live and cleanly redirects
 * retired multi-page marketing/app URLs to the single-page home screen.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    ALLOWED_PUBLIC_PATHS.has(pathname) ||
    pathname === '/api/intake' ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/images/') ||
    pathname.startsWith('/splash/') ||
    pathname.startsWith('/favicon') ||
    pathname.startsWith('/apple-touch-icon')
  ) {
    return NextResponse.next({ request })
  }

  // Block retired API endpoints cleanly with 410 Gone
  if (pathname.startsWith('/api/')) {
    return NextResponse.json(
      { error: 'This endpoint has been retired. Clients now train inside NASM Edge.' },
      { status: 410 }
    )
  }

  // Redirect all retired multi-page routes cleanly to the single-page home
  const url = request.nextUrl.clone()
  url.pathname = '/'
  url.search = ''
  return NextResponse.redirect(url)
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2)$).*)',
  ],
}
