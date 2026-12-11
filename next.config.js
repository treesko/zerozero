// Next.js 15.5.22 default list, copied here because its file is not a public API.
// Check it again after a Next.js upgrade.
const NEXT_DEFAULT_BOTS = "[\\w-]+-Google|Google-[\\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight"

// By default Next.js streams title, description and canonical into <body> for most
// visitors, including Googlebot and AI search crawlers, and they stay there after
// JavaScript runs. Google accepts rel="canonical" only in <head>:
// https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
// Crawlers listed here receive them in <head>. Normal visitors keep the standard
// streaming behaviour. This option replaces Next's list, so the list is extended.
const SEARCH_CRAWLERS = 'Googlebot|OAI-SearchBot|ChatGPT-User|Claude-SearchBot|Claude-User|PerplexityBot|Perplexity-User'

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  htmlLimitedBots: new RegExp(`${NEXT_DEFAULT_BOTS}|${SEARCH_CRAWLERS}`, 'i'),
};

module.exports = nextConfig;
