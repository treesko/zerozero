// next.config.js carries a copy of Next.js's own list of crawlers that need metadata in
// <head> (their file is not a public API). If a Next.js upgrade changes that list,
// this test fails: copy the new list into next.config.js.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

test('copied crawler list matches the installed Next.js', () => {
  const { HTML_LIMITED_BOT_UA_RE } = require('next/dist/shared/lib/router/utils/html-bots')
  const config = readFileSync(new URL('../next.config.js', import.meta.url), 'utf8')
  const copied = JSON.parse(config.match(/const NEXT_DEFAULT_BOTS = (".*")/)[1])
  assert.equal(copied, HTML_LIMITED_BOT_UA_RE.source)
})

test('search crawlers get <head> metadata, ordinary browsers do not', () => {
  const re = require('../next.config.js').htmlLimitedBots
  for (const ua of ['Googlebot/2.1', 'bingbot/2.0', 'OAI-SearchBot/1.4', 'Claude-SearchBot', 'PerplexityBot/1.0', 'facebookexternalhit/1.1', 'LinkedInBot/1.0', 'Twitterbot/1.0'])
    assert.ok(re.test(ua), ua)
  assert.ok(!re.test('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36'))
})
