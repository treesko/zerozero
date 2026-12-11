// Every article has fixed publication dates, and nothing falls back to "now".
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ARTICLE_DATES } from '../lib/articleDates.ts'
import { read } from './calculators.mjs'

test('every article in every language has both dates', () => {
  for (const lang of ['sq', 'en', 'de']) {
    const dict = read(`../lib/dictionaries/${lang}.ts`)
    const slugs = [...dict.matchAll(/slug: '([^']+)'/g)].map((m) => m[1])
    assert.equal(slugs.length, 3, lang)
    for (const slug of slugs) {
      const d = ARTICLE_DATES[slug]
      assert.ok(d, 'no dates for ' + slug)
      assert.ok(!Number.isNaN(Date.parse(d.published)) && !Number.isNaN(Date.parse(d.modified)), slug)
      assert.ok(Date.parse(d.published) <= Date.parse(d.modified), slug)
    }
  }
})

test('the article schema takes no date from the current time', () => {
  assert.ok(!read('../components/JsonLd.tsx').includes('new Date('))
})
