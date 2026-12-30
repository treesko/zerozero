// Tells IndexNow (Bing, Yandex and others; not Google) which pages changed.
// It reads the live sitemap, compares each page's title, description and visible text with the
// previous run (state file) and sends only new, changed or removed pages.
// Runs from .github/workflows/indexnow.yml after a production deployment.
//   node scripts/indexnow.mjs --dry-run   shows what would be sent and sends nothing
//   node scripts/indexnow.mjs --all       sends every page in the sitemap
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

export const SITE_URL = 'https://www.zerozero-ks.com'
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const STATE_FILE = process.env.INDEXNOW_STATE || '.indexnow/state.json'
const PUBLIC_DIR = fileURLToPath(new URL('../public/', import.meta.url))

// The key is public by design: it is the name and the content of public/<key>.txt.
export function readKey(dir = PUBLIC_DIR) {
  const files = readdirSync(dir).filter((f) => /^[0-9a-f]{32}\.txt$/.test(f))
  if (files.length !== 1) throw new Error(`Expected one IndexNow key file in public/, found ${files.length}`)
  const key = files[0].slice(0, -4)
  if (readFileSync(dir + files[0], 'utf8') !== key) throw new Error('The key file must contain exactly its own name')
  return key
}

export function sitemapUrls(xml) {
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
  return [...new Set(urls)].filter((u) => u.startsWith(`${SITE_URL}/`))
}

// Only what a reader or a search result shows. Scripts and asset names change on every build.
export function fingerprint(html) {
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ''
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? html
  const text = main
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return createHash('sha256').update([title, description, text].join('\n')).digest('hex')
}

export function changedUrls(previous, current) {
  const changed = Object.keys(current).filter((u) => previous[u] !== current[u])
  const removed = Object.keys(previous).filter((u) => !(u in current))
  return [...changed, ...removed]
}

export function payload(key, urlList) {
  return { host: new URL(SITE_URL).host, key, keyLocation: `${SITE_URL}/${key}.txt`, urlList }
}

async function get(url) {
  // A crawler name from next.config.js, so title and description come in <head>.
  const res = await fetch(url, { headers: { 'user-agent': 'Bingbot (ZEROZERO IndexNow check)' }, cache: 'no-store' })
  if (!res.ok) throw new Error(`${url} answered ${res.status}`)
  return res.text()
}

async function main() {
  const dryRun = process.argv.includes('--dry-run')
  const all = process.argv.includes('--all')
  const key = readKey()
  if ((await get(`${SITE_URL}/${key}.txt`)).trim() !== key) throw new Error('The key file on the live site does not match')

  const urls = sitemapUrls(await get(`${SITE_URL}/sitemap.xml`))
  if (urls.length === 0) throw new Error('The sitemap has no pages')
  const current = {}
  for (const url of urls) current[url] = fingerprint(await get(url))

  const previous = existsSync(STATE_FILE) ? JSON.parse(readFileSync(STATE_FILE, 'utf8')) : {}
  const list = all ? urls : changedUrls(previous, current)
  console.log(`${urls.length} pages in the sitemap, ${list.length} to send`)
  for (const u of list) console.log(`  ${u}`)
  if (dryRun) return console.log('Dry run: nothing was sent')

  if (list.length > 0) {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload(key, list)),
    })
    // 200 = received, 202 = received, the key is still being checked
    if (res.status !== 200 && res.status !== 202) throw new Error(`IndexNow answered ${res.status}: ${await res.text()}`)
    console.log(`IndexNow answered ${res.status}`)
  }
  mkdirSync(dirname(STATE_FILE), { recursive: true })
  writeFileSync(STATE_FILE, JSON.stringify(current, null, 1))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main()
