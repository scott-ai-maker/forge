import { describe, it, expect } from 'vitest'
import sitemap from './sitemap'

describe('app/sitemap.ts', () => {
  it('generates the lean production sitemap with only home and legal routes', () => {
    const entries = sitemap()

    expect(Array.isArray(entries)).toBe(true)
    expect(entries).toHaveLength(5)

    const urls = entries.map(e => e.url)
    expect(urls).toEqual([
      'https://forge-athletic.app/',
      'https://forge-athletic.app/privacy',
      'https://forge-athletic.app/health-privacy',
      'https://forge-athletic.app/terms',
      'https://forge-athletic.app/accessibility',
    ])

    for (const entry of entries) {
      expect(entry.priority).toBeGreaterThan(0)
      expect(entry.priority).toBeLessThanOrEqual(1.0)
      expect(entry.lastModified).toBeInstanceOf(Date)
    }
  })
})
