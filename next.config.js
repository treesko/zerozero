const { HTML_LIMITED_BOT_UA_RE } = require('next/dist/shared/lib/router/utils/html-bots')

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
  htmlLimitedBots: new RegExp(`${HTML_LIMITED_BOT_UA_RE.source}|${SEARCH_CRAWLERS}`, 'i'),
};

module.exports = nextConfig;
