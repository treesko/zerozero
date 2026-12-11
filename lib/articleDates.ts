// Fixed publication dates of the articles, taken from the git history:
// published = the commit that first added the article,
// modified  = the last commit that changed its text (in any language).
// Update `modified` by hand when an article's text changes.
export const ARTICLE_DATES: Record<string, { published: string; modified: string }> = {
  '5-accounting-mistakes-small-businesses-make': { published: '2025-11-23T02:45:08+01:00', modified: '2026-12-01T12:34:47+01:00' },
  'how-to-prepare-for-year-end-taxes': { published: '2025-11-23T02:45:08+01:00', modified: '2026-12-01T12:34:47+01:00' },
  'what-your-financial-statements-are-really-telling-you': { published: '2025-11-23T02:45:08+01:00', modified: '2026-12-01T12:34:47+01:00' },
}
