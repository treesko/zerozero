import { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.zerozero-ks.com'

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
