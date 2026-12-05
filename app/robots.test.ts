import { describe, it, expect } from 'vitest'
import robots from './robots'

describe('app/robots.ts', () => {
  it('allows only active lean launch and legal routes and disallows /api/', () => {
    const config = robots()
    expect(config).toBeDefined()
    expect(config.sitemap).toContain('sitemap.xml')

    const rules = Array.isArray(config.rules) ? config.rules : [config.rules]
    const wildcardRule = rules.find(r => r.userAgent === '*')
    expect(wildcardRule).toBeDefined()

    const allow = Array.isArray(wildcardRule?.allow)
      ? wildcardRule?.allow
      : [wildcardRule?.allow]

    expect(allow).toEqual([
      '/',
      '/privacy',
      '/health-privacy',
      '/terms',
      '/accessibility',
    ])

    const disallow = Array.isArray(wildcardRule?.disallow)
      ? wildcardRule?.disallow
      : [wildcardRule?.disallow]

    expect(disallow).toContain('/api/')
  })
})
