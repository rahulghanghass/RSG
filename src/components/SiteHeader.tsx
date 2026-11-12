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
    <Link to="/" className="flex min-h-11 items-center gap-2 font-heading text-lg font-bold text-foreground">
      <span className="grid size-9 place-items-center rounded-lg bg-primary text-on-primary" aria-hidden="true">
        <House className="size-5" />
      </span>
      {site.businessName}
    </Link>
  )
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-3 py-2 font-medium text-foreground transition-colors duration-200 hover:bg-background"
            >
              {l.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => openSearch()}
            className="ml-2 inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 font-medium text-muted-foreground transition-colors duration-200 hover:border-primary hover:text-foreground"
          >
            <Search className="size-4 text-primary" aria-hidden="true" /> Ask a question
          </button>
          <ButtonLink to="/#contact" variant="accent" className="ml-2 min-h-11 px-5 py-2">
            Try free for {site.trialDays} days
          </ButtonLink>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            onClick={() => openSearch()}
            className="grid size-11 place-items-center rounded-lg text-primary hover:bg-background"
            aria-label="Ask a question about the business"
          >
            <Search className="size-5" aria-hidden="true" />
          </button>
          <a
            href={phoneHref}
            className="grid size-11 place-items-center rounded-lg text-primary hover:bg-background"
            aria-label={`Call ${site.ownerName}`}
          >
            <Phone className="size-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-lg hover:bg-background"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-border bg-card md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center rounded-md px-3 text-lg font-medium hover:bg-background"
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
