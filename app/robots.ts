import { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'

const BASE_URL = SITE.url

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Search crawlers and user-requested fetches. A named group replaces "*",
      // so it repeats the same rules. /api/og is the social preview image.
      {
        userAgent: ['*', 'Googlebot', 'Bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User'],
        allow: ['/', '/api/og'],
        disallow: ['/api/'],
      },
      // AI model training crawlers are blocked.
      {
        userAgent: ['GPTBot', 'ClaudeBot'],
        disallow: ['/'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
