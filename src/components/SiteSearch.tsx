import { ArrowRight, MessageSquareText, Phone, Search, Tag, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { popularFaqs, type Faq } from '../content/faq'
import { phoneHref, site, smsHref } from '../content/site'
import { related, search } from '../lib/search'

export const SEARCH_PLACEHOLDER = 'Ask me about the business…'

/* Open the search box from anywhere: openSearch() or openSearch("haircut price") */
const EVENT = 'site-search:open'
export const openSearch = (query = '') => window.dispatchEvent(new CustomEvent(EVENT, { detail: query }))

/* ---------- The pop-up search box (mounted once, in the header) ---------- */
export function SearchDialog() {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const open = (e: Event) => {
      setQuery((e as CustomEvent<string>).detail ?? '')
      if (!dialog.current?.open) dialog.current?.showModal()
      document.documentElement.style.overflow = 'hidden'
      requestAnimationFrame(() => input.current?.focus())
    }
    // Press "/" anywhere (outside a text field) to open search
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (e.key === '/' && !el.closest('input, textarea, [contenteditable="true"]')) {
        e.preventDefault()
        openSearch()
      }
    }
    window.addEventListener(EVENT, open)
    window.addEventListener('keydown', onKey)
    // A link like rsgnexus.com/?ask=haircut opens the search with that question
    const ask = new URLSearchParams(window.location.search).get('ask')
    if (ask !== null) openSearch(ask)
    return () => {
      window.removeEventListener(EVENT, open)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const close = () => dialog.current?.close()
  const { results, priceIntent } = useMemo(() => search(query), [query])
  const more = useMemo(() => related(results), [results])
  const typed = query.trim().length > 0

  return (
    <dialog
      ref={dialog}
      aria-label="Search questions about the business"
      onClose={() => (document.documentElement.style.overflow = '')}
      onClick={(e) => e.target === dialog.current && close()}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-card p-0 text-foreground backdrop:bg-foreground/50 sm:mx-auto sm:mt-[8vh] sm:h-fit sm:max-h-[80vh] sm:max-w-2xl sm:rounded-2xl sm:shadow-[0_8px_24px_rgba(31,27,22,0.12)]"
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        {/* Search field */}
        <div className="flex items-center gap-2 border-b border-border p-3 sm:p-4">
          <label className="flex min-h-12 flex-1 items-center gap-3 rounded-lg border border-input bg-card px-4 focus-within:border-foreground">
            <Search className="size-[18px] shrink-0 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />
            <span className="sr-only">Ask a question about the business</span>
            <input
              ref={input}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={SEARCH_PLACEHOLDER}
              autoComplete="off"
              enterKeyHint="search"
              aria-controls="search-results"
              className="w-full bg-transparent py-3 text-lg text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
            />
            {typed && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  input.current?.focus()
                }}
                className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted"
                aria-label="Clear search"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </label>
          <button
            type="button"
            onClick={close}
            className="min-h-12 rounded-lg px-3 font-medium text-muted-foreground hover:text-foreground"
          >
            Close
          </button>
        </div>

        {/* Results */}
        <div id="search-results" className="flex-1 overflow-y-auto p-4 sm:p-5">
          <p className="sr-only" aria-live="polite">
            {typed ? `${results.length} answers found` : ''}
          </p>

          {!typed && <Suggestions title="Popular questions" items={popularFaqs} onPick={setQuery} />}

          {typed && results.length > 0 && (
            <>
              {priceIntent && results.some((r) => r.priceList) && (
                <p className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <Tag className="size-4" aria-hidden="true" /> Shop prices below are from the sample sites, to show what a
                  price list on your site could look like.
                </p>
              )}
              <ul className="space-y-3">
                {results.map((f) => (
                  <li key={f.id}>
                    <Answer faq={f} onNavigate={close} />
                  </li>
                ))}
              </ul>
              {more.length > 0 && <Suggestions title="Other questions" items={more} onPick={setQuery} className="mt-6" />}
            </>
          )}

          {typed && results.length === 0 && (
            <div>
              <div className="rounded-xl bg-muted p-5">
                <p className="text-lg font-medium">I don't have a ready answer for that one</p>
                <p className="mt-1 text-muted-foreground">
                  Ask me directly. I reply {site.replyTime}.
                </p>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <a
                    href={phoneHref}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 font-medium text-on-primary hover:bg-primary-hover"
                  >
                    <Phone className="size-4" aria-hidden="true" /> Call {site.phone}
                  </a>
                  <a
                    href={smsHref}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-input bg-card px-4 font-medium text-foreground hover:border-foreground"
                  >
                    <MessageSquareText className="size-4" aria-hidden="true" /> Send a text
                  </a>
                </div>
              </div>
              <Suggestions title="People also ask" items={popularFaqs} onPick={setQuery} className="mt-6" />
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}

function Answer({ faq, onNavigate }: { faq: Faq; onNavigate: () => void }) {
  return (
    <article className="rounded-xl border border-border p-4">
      <h3 className="text-base sm:text-lg">{faq.question}</h3>
      {faq.priceList ? (
        <ul className="mt-2 grid gap-x-6 gap-y-1 text-muted-foreground sm:grid-cols-2">
          {faq.answer.split(' · ').map((line) => {
            const i = line.indexOf(': ')
            return (
              <li key={line} className="flex gap-2 py-1">
                <span>{line.slice(0, i)}</span>
                <span aria-hidden="true" className="mb-1.5 min-w-4 flex-1 self-end border-b border-dotted border-input" />
                <span className="shrink-0 font-medium text-foreground tabular-nums">{line.slice(i + 2)}</span>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="mt-1.5 text-muted-foreground">{faq.answer}</p>
      )}
      {faq.link && (
        <Link
          to={faq.link.to}
          onClick={onNavigate}
          className="mt-3 inline-flex min-h-11 items-center gap-1 font-medium text-primary hover:underline"
        >
          {faq.link.label} <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </article>
  )
}

function Suggestions({
  title,
  items,
  onPick,
  className = '',
}: {
  title: string
  items: Faq[]
  onPick: (q: string) => void
  className?: string
}) {
  return (
    <div className={className}>
      <p className="mb-3 text-sm text-muted-foreground">{title}</p>
      <ul className="flex flex-wrap gap-2">
        {items.map((f) => (
          <li key={f.id}>
            <button
              type="button"
              onClick={() => onPick(f.question)}
              className="min-h-11 rounded-lg border border-border bg-background px-3 py-2 text-left text-sm transition-colors duration-150 hover:border-input"
            >
              {f.question}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- The big search bar on the page (opens the pop-up) ---------- */
export function SearchBar({ hint, className = '' }: { hint?: string; className?: string }) {
  const examples = ['How does the free trial work?', 'Haircut price', 'How long does it take?']
  return (
    <div className={className}>
      {hint && <p className="mb-2 font-medium text-foreground">{hint}</p>}
      <button
        type="button"
        onClick={() => openSearch()}
        className="flex min-h-14 w-full items-center gap-3 rounded-lg border border-input bg-background px-4 text-left transition-colors duration-150 hover:border-foreground"
        aria-label="Ask me about the business: open search"
      >
        <Search className="size-[18px] shrink-0 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />
        <span className="flex-1 text-lg text-muted-foreground">{SEARCH_PLACEHOLDER}</span>
        <kbd className="hidden rounded border border-border bg-card px-1.5 font-mono text-xs text-muted-foreground sm:inline">/</kbd>
      </button>
      <p className="mt-1 flex flex-wrap items-center gap-x-1 text-sm text-muted-foreground">
        Try:
        {examples.map((q, i) => (
          <span key={q} className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => openSearch(q)}
              className="inline-flex min-h-11 items-center text-foreground underline decoration-input underline-offset-4 hover:decoration-foreground"
            >
              {q}
            </button>
            {i < examples.length - 1 && <span aria-hidden="true">·</span>}
          </span>
        ))}
      </p>
    </div>
  )
}
