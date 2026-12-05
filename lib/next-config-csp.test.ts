import { describe, it, expect } from 'vitest'
import nextConfig from '../next.config'

describe('Content Security Policy & Security Headers (next.config.ts)', () => {
  it('enforces strict lean Content-Security-Policy with zero retired third-party origins', async () => {
    const headersFn = nextConfig.headers
    expect(headersFn).toBeDefined()
    if (!headersFn) return

    const headerConfigs = await headersFn()
    const globalHeader = headerConfigs.find(h => h.source === '/:path*')
    expect(globalHeader).toBeDefined()

    const cspHeader = globalHeader?.headers.find(h => h.key === 'Content-Security-Policy')
    expect(cspHeader).toBeDefined()
    const cspValue = cspHeader?.value || ''

    // Strict self-only lean policy
    expect(cspValue).toContain("default-src 'self'")
    expect(cspValue).toContain("connect-src 'self'")
    expect(cspValue).toContain("frame-ancestors 'self'")
    expect(cspValue).toContain("form-action 'self'")
    expect(cspValue).toContain("object-src 'none'")

    // Zero retired third-party app/analytics/WASM origins
    expect(cspValue).not.toContain('supabase.co')
    expect(cspValue).not.toContain('tryvital.io')
    expect(cspValue).not.toContain('open.spotify.com')
    expect(cspValue).not.toContain('googletagmanager.com')
    expect(cspValue).not.toContain('google-analytics.com')
    expect(cspValue).not.toContain("'unsafe-eval'")
    expect(cspValue).not.toContain("'wasm-unsafe-eval'")

    const permissionsHeader = globalHeader?.headers.find(h => h.key === 'Permissions-Policy')
    expect(permissionsHeader?.value).toBe('camera=(), microphone=(), geolocation=()')
  })

  it('caches static images with stale-while-revalidate and noai directives', async () => {
    const headersFn = nextConfig.headers
    if (!headersFn) return

    const headerConfigs = await headersFn()
    const imagesHeader = headerConfigs.find(h => h.source === '/images/:path*')
    expect(imagesHeader).toBeDefined()

    const cacheHeader = imagesHeader?.headers.find(h => h.key === 'Cache-Control')
    expect(cacheHeader?.value).not.toContain('immutable')
    expect(cacheHeader?.value).toContain('stale-while-revalidate')

    const robotsHeader = imagesHeader?.headers.find(h => h.key === 'X-Robots-Tag')
    expect(robotsHeader?.value).toBe('noai, noimageai')
  })
})
