import { faqs, popularFaqs, type Faq } from '../content/faq'

/*
 * Simple keyword search over the questions & answers. No AI, no server:
 * it only ever shows answers written in src/content/faq.ts.
 */

const STOP = new Set(
  'a an the is are am be do does did you your yours i me my we our to of for in on at and or it its can could would will what whats which how why when where there this that with about get give tell please much many any some take need want per'.split(
    ' ',
  ),
)

const PRICE_WORDS = new Set([
  'price', 'prices', 'pricing', 'cost', 'costs', 'charge', 'charges', 'fee', 'fees', 'rate', 'rates',
  'quote', 'budget', 'expensive', 'cheap', 'hourly', 'hour', '$',
])

export const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9$&\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const words = (s: string) => normalize(s).split(' ').filter(Boolean)

type Indexed = { faq: Faq; q: Set<string>; k: string[]; kWords: Set<string>; a: Set<string> }

const index: Indexed[] = faqs.map((faq) => {
  const k = faq.keywords.map(normalize)
  return {
    faq,
    q: new Set(words(faq.question)),
    k,
    kWords: new Set(k.flatMap((x) => x.split(' '))),
    a: new Set(words(faq.answer)),
  }
})

const hasPrefix = (set: Set<string>, t: string) => {
  for (const w of set) if (w.startsWith(t)) return true
  return false
}

export type SearchResult = { results: Faq[]; priceIntent: boolean }

export function search(query: string, limit = 6): SearchResult {
  const nq = normalize(query)
  if (!nq) return { results: [], priceIntent: false }

  const all = nq.split(' ')
  const priceIntent = /how much/.test(nq) || all.some((t) => PRICE_WORDS.has(t))
  const tokens = all.filter((t) => t.length > 1 && !STOP.has(t) && !PRICE_WORDS.has(t))
  const padded = ` ${nq} `

  const scored = index.map(({ faq, q, k, kWords, a }) => {
    let score = 0
    // whole keyword phrases found in the query ("wash and fold", "oil change")
    for (const phrase of k) if (padded.includes(` ${phrase} `)) score += 2 + phrase.split(' ').length
    for (const t of tokens) {
      if (q.has(t)) score += 2
      else if (t.length >= 3 && hasPrefix(q, t)) score += 1
      if (kWords.has(t)) score += 1.5
      else if (t.length >= 3 && hasPrefix(kWords, t)) score += 1
      if (a.has(t)) score += 0.5
    }
    if (priceIntent) {
      // Your own pricing answer always shows for a price question.
      if (faq.id === 'website-cost') score += tokens.length === 0 ? 6 : 1.5
      // Shop price lists: all of them for a bare "price", otherwise only the shops that matched.
      if (faq.priceList && (tokens.length === 0 || score > 0)) score += 1.5
    }
    return { faq, score }
  })

  const results = scored
    .filter((r) => r.score >= 1)
    .sort((x, y) => y.score - x.score)
    .slice(0, priceIntent && tokens.length === 0 ? 9 : limit)
    .map((r) => r.faq)

  return { results, priceIntent }
}

/** A few other useful questions to show under the results, so nobody hits a dead end. */
export function related(exclude: Faq[], count = 4): Faq[] {
  const seen = new Set(exclude.map((f) => f.id))
  return popularFaqs.filter((f) => !seen.has(f.id)).slice(0, count)
}
