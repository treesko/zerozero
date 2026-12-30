// Meta descriptions are long enough, and the IndexNow script sends only the right pages.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { YEAR_END_ARTICLE, RESOURCES_DESCRIPTION, ARTICLE_DESCRIPTION } from '../lib/seoTexts.ts'
import { FAQ_PAGE } from '../lib/faqPage.ts'
import { BUSINESS_SETUP } from '../lib/businessSetup.ts'
import { SITE } from '../lib/site.ts'
import { SITE_URL, readKey, sitemapUrls, fingerprint, changedUrls, payload } from '../scripts/indexnow.mjs'

test('no meta description is shorter than 140 characters or uses a dash', () => {
  const texts = [
    ...Object.values(YEAR_END_ARTICLE).map((a) => a.description),
    ...Object.values(RESOURCES_DESCRIPTION),
    ...Object.values(ARTICLE_DESCRIPTION).flatMap((a) => Object.values(a)),
    ...Object.values(FAQ_PAGE).map((p) => p.metaDescription),
    ...Object.values(BUSINESS_SETUP).map((p) => p.metaDescription),
  ]
  for (const lang of ['sq', 'en', 'de', 'tr']) {
    const dict = readFileSync(new URL(`../lib/dictionaries/${lang}.ts`, import.meta.url), 'utf8')
    texts.push(...[...dict.matchAll(/"?metaDescription"?: (['"])(.*?)\1,\n/g)].map((m) => m[2]))
  }
  assert.ok(texts.length >= 40, String(texts.length))
  for (const s of texts) {
    assert.ok(s.length >= 140, `${s.length}: ${s}`)
    assert.ok(!/[—–]/.test(s), s)
  }
})

test('IndexNow uses the official address and a valid key file', () => {
  assert.equal(SITE_URL, SITE.url)
  const p = payload(readKey(), [`${SITE_URL}/sq`])
  assert.equal(p.host, 'www.zerozero-ks.com')
  assert.equal(p.keyLocation, `${SITE_URL}/${p.key}.txt`)
})

test('only pages of this site are read from the sitemap', () => {
  assert.deepEqual(sitemapUrls(`<loc>${SITE_URL}/sq</loc><loc>https://example.com/a</loc><loc>${SITE_URL}/sq</loc>`), [`${SITE_URL}/sq`])
})

test('a new build does not count as a change, a new text does', () => {
  const page = (text, asset) => `<title>T</title><meta name="description" content="D"/><main class="${asset}"><p>${text}</p><script>${asset}</script></main>`
  assert.equal(fingerprint(page('a', 'x1')), fingerprint(page('a', 'x2')))
  assert.notEqual(fingerprint(page('a', 'x1')), fingerprint(page('b', 'x1')))
  assert.deepEqual(changedUrls({ a: '1', b: '1', c: '1' }, { a: '1', b: '2', d: '1' }).sort(), ['b', 'c', 'd'])
})
