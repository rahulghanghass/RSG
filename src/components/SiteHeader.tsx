import { House, Menu, Phone, Search, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { phoneHref, site } from '../content/site'
import { openSearch, SearchDialog } from './SiteSearch'
import { ButtonLink, Container } from './ui'

const links = [
  { to: '/#examples', label: 'Examples' },
  { to: '/#how-it-works', label: 'How it works' },
  { to: '/#faq', label: 'Questions' },
]

export function Logo() {
  return (
    <Link to="/" className="flex min-h-11 items-center gap-2 font-heading text-lg font-semibold text-foreground">
      <span className="grid size-8 place-items-center rounded-lg bg-primary text-on-primary" aria-hidden="true">
        <House className="size-[18px]" strokeWidth={1.75} />
      </span>
      {site.businessName}
    </Link>
  )
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-lg px-3 py-2 text-[15px] text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => openSearch()}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-[15px] text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            <Search className="size-4" strokeWidth={1.75} aria-hidden="true" /> Ask a question
            <kbd className="rounded border border-border bg-card px-1.5 font-mono text-xs">/</kbd>
          </button>
          <ButtonLink to="/#contact" variant="accent" className="ml-3 min-h-10 px-4 py-2 text-[15px]">
            Try free for {site.trialDays} days
          </ButtonLink>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            onClick={() => openSearch()}
            className="grid size-11 place-items-center rounded-lg text-foreground hover:bg-muted"
            aria-label="Ask a question about the business"
          >
            <Search className="size-5" aria-hidden="true" />
          </button>
          <a
            href={phoneHref}
            className="grid size-11 place-items-center rounded-lg text-foreground hover:bg-muted"
            aria-label={`Call ${site.ownerName}`}
          >
            <Phone className="size-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-lg hover:bg-muted"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-border bg-background md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center rounded-lg px-3 text-lg hover:bg-muted"
              >
                {l.label}
              </Link>
            ))}
            <ButtonLink to="/#contact" variant="accent" className="mt-2" onClick={() => setOpen(false)}>
              Try free for {site.trialDays} days
            </ButtonLink>
          </Container>
        </nav>
      )}
    </header>
    <SearchDialog />
    </>
  )
}
