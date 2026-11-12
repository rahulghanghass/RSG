import { ArrowLeft, Check, ChevronDown, Clock, Lightbulb, MapPin, Navigation, Phone, Quote, Star } from 'lucide-react'
import { useEffect, type CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { demos, findDemo, type Demo } from '../content/demos'
import { site } from '../content/site'
import { useGoogleFont } from '../lib/useGoogleFont'
import NotFound from './NotFound'

/*
 * One template renders every sample site. Each sample gets its own colors
 * and fonts (picked with UI UX Pro Max for that kind of business) and one
 * of three hero layouts, so they don't all look alike.
 */

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export default function DemoPage() {
  const { slug } = useParams()
  const demo = findDemo(slug)
  useGoogleFont(demo?.fontQuery ?? 'Poppins:wght@600;700')
  useGoogleFont(demo?.bodyFontQuery ?? 'Open+Sans:wght@400;600;700')

  useEffect(() => {
    if (demo) document.title = `${demo.name} — sample ${demo.type.toLowerCase()} site | ${site.businessName}`
  }, [demo])

  if (!demo) return <NotFound />

  const t = demo.theme
  const vars = {
    '--d-bg': t.bg,
    '--d-surface': t.surface,
    '--d-text': t.text,
    '--d-muted': t.muted,
    '--d-primary': t.primary,
    '--d-on-primary': t.onPrimary,
    '--d-cta': t.cta,
    '--d-on-cta': t.onCta,
    '--d-ink': t.ink,
    '--d-line': t.line,
    fontFamily: `"${demo.bodyFont}", ui-sans-serif, system-ui, sans-serif`,
  } as CSSProperties

  return (
    <>
      <SampleBanner demo={demo} />
      <div
        style={demo.glass ? { ...vars, background: demo.glass.base } : vars}
        data-style={demo.style}
        className={`demo-root relative isolate pb-20 text-[var(--d-text)] md:pb-0 ${demo.glass ? 'demo-glass overflow-hidden' : 'bg-[var(--d-bg)]'}`}
      >
        {demo.glass && <GlassGlows glass={demo.glass} />}
        <DemoNav demo={demo} />
        <main>
          <DemoHero demo={demo} />
          <InfoStrip demo={demo} />
          <Services demo={demo} />
          <Feature demo={demo} />
          <Reviews demo={demo} />
          <Visit demo={demo} />
        </main>
        <footer data-part="footer" className="border-t border-[var(--d-line)] py-8 text-center text-sm text-[var(--d-muted)]">
          <p>
            {demo.name} · {demo.address}
          </p>
          <p className="mt-1">
            Sample website built by{' '}
            <Link to="/" className="font-semibold underline">
              {site.businessName}
            </Link>
          </p>
        </footer>
        <MobileActionBar demo={demo} />
      </div>
      <NextSamples current={demo.slug} />
    </>
  )
}

/** "a barber shop" / "an auto repair" */
const withArticle = (w: string) => `${/^[aeiou]/i.test(w) ? 'an' : 'a'} ${w}`

/** Heading font helper — every sample uses its own. */
const hf = (demo: Demo): CSSProperties => ({
  fontFamily: `"${demo.font}", ui-serif, Georgia, serif`,
  fontWeight: demo.headingWeight ?? 700,
})

/* ---------- Banner that makes clear this is a sample (uses YOUR site colors) ---------- */
function SampleBanner({ demo }: { demo: Demo }) {
  return (
    <div className="bg-foreground font-body text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-sm sm:text-base">
          <strong>Sample site</strong> for a made-up {demo.type.toLowerCase()}, built by {site.businessName}.{' '}
          <span className="text-white/75">Design style: {demo.styleLabel}.</span>
        </p>
        <div className="flex gap-2">
          <Link
            to="/#examples"
            className="inline-flex min-h-11 items-center gap-1 rounded-lg px-3 text-sm font-semibold hover:bg-white/10"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> All examples
          </Link>
          <Link
            to="/#contact"
            className="inline-flex min-h-11 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-on-accent hover:bg-accent-hover"
          >
            Try one free for {site.trialDays} days
          </Link>
        </div>
      </div>
      <details className="group border-t border-white/15" open>
        <summary className="mx-auto flex min-h-11 max-w-6xl list-none items-center gap-2 px-4 text-sm font-semibold sm:px-6 lg:px-8 [&::-webkit-details-marker]:hidden">
          <Lightbulb className="size-4 text-secondary" aria-hidden="true" />
          Why this site works for {withArticle(demo.type.toLowerCase())}
          <ChevronDown className="size-4 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
        </summary>
        <ul className="mx-auto grid max-w-6xl gap-2 px-4 pb-4 text-sm sm:px-6 md:grid-cols-3 lg:px-8">
          {demo.whyItWorks.map((w) => (
            <li key={w} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-secondary" aria-hidden="true" /> {w}
            </li>
          ))}
        </ul>
      </details>
    </div>
  )
}

/* ---------- Sample site parts ---------- */
function PrimaryButton({ demo, className = '' }: { demo: Demo; className?: string }) {
  const Icon = demo.primaryCta.kind === 'directions' ? Navigation : demo.primaryCta.kind === 'call' ? Phone : Clock
  return (
    <a
      data-part="btn"
      href={demo.primaryCta.kind === 'call' ? `tel:${demo.phone.replace(/\D/g, '')}` : '#d-visit'}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[var(--d-cta)] px-6 font-semibold text-[var(--d-on-cta)] transition-opacity duration-200 hover:opacity-90 ${className}`}
    >
      <Icon className="size-5" aria-hidden="true" /> {demo.primaryCta.label}
    </a>
  )
}

function DemoNav({ demo }: { demo: Demo }) {
  const Icon = demo.icon
  return (
    <nav
      data-part="nav"
      aria-label={`${demo.name} sample`}
      className="border-b border-[var(--d-line)] bg-[var(--d-surface)]"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <span className="flex items-center gap-2 text-lg font-bold" style={hf(demo)}>
          <Icon className="size-6 text-[var(--d-primary)]" aria-hidden="true" />
          {demo.name}
        </span>
        <div className="hidden items-center gap-1 md:flex">
          {[
            ['#d-services', demo.servicesTitle],
            ['#d-reviews', 'Reviews'],
            ['#d-visit', 'Hours & location'],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-md px-3 py-2 font-medium hover:underline">
              {label}
            </a>
          ))}
          <a
            data-part="btn-alt"
            href={`tel:${demo.phone.replace(/\D/g, '')}`}
            className="ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg border-2 border-[var(--d-ink)] px-4 font-semibold text-[var(--d-ink)]"
          >
            <Phone className="size-4" aria-hidden="true" /> {demo.phone}
          </a>
        </div>
      </div>
    </nav>
  )
}

/** Soft colored lights behind the frosted panels (the "vibrant background" glass needs). */
function GlassGlows({ glass }: { glass: NonNullable<Demo['glass']> }) {
  const blob = 'pointer-events-none absolute -z-10 rounded-full blur-3xl'
  return (
    <div aria-hidden="true">
      <div className={`${blob} -top-32 -left-32 size-[34rem]`} style={{ background: glass.glowA }} />
      <div className={`${blob} top-[28%] -right-40 size-[38rem]`} style={{ background: glass.glowB }} />
      <div className={`${blob} top-[62%] -left-24 size-[30rem]`} style={{ background: glass.glowA }} />
      <div className={`${blob} -right-24 bottom-0 size-[28rem]`} style={{ background: glass.glowB }} />
    </div>
  )
}

function HeroArt({ demo }: { demo: Demo }) {
  const Icon = demo.icon
  return (
    <div
      data-part="art"
      aria-hidden="true"
      className={`relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl ${
        demo.glass ? 'border border-[var(--d-line)] bg-[var(--d-surface)]' : 'bg-[var(--d-primary)]'
      }`}
    >
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `radial-gradient(${demo.theme.onPrimary} 1.5px, transparent 1.5px)`,
          backgroundSize: '22px 22px',
        }}
      />
      <Icon
        className={`relative size-32 ${demo.glass ? 'text-[var(--d-cta)]' : 'text-[var(--d-on-primary)]'}`}
        strokeWidth={1.25}
      />
      <span className="absolute bottom-4 left-4 rounded-full bg-black/35 px-3 py-1 text-xs font-medium text-white">
        Your shop photo goes here
      </span>
    </div>
  )
}

function DemoHero({ demo }: { demo: Demo }) {
  const badge = (
    <span data-part="badge" className="inline-block rounded-full border border-[var(--d-line)] bg-[var(--d-surface)] px-4 py-1.5 text-sm font-semibold">
      {demo.badge}
    </span>
  )
  const text = (center: boolean) => (
    <div className={center ? 'mx-auto max-w-3xl text-center' : ''}>
      {badge}
      <h1 data-part="title" className="mt-5 text-4xl leading-[1.1] font-bold text-balance sm:text-5xl lg:text-6xl" style={hf(demo)}>
        {demo.headline}
      </h1>
      <p data-part="lead" className={`mt-5 text-lg text-[var(--d-muted)] sm:text-xl ${center ? 'mx-auto max-w-2xl' : 'max-w-xl'}`}>
        {demo.subline}
      </p>
      <div className={`mt-8 flex flex-col gap-3 sm:flex-row ${center ? 'sm:justify-center' : ''}`}>
        <PrimaryButton demo={demo} />
        <a
          data-part="btn-alt"
          href="#d-services"
          className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-[var(--d-line)] px-6 font-semibold hover:border-[var(--d-primary)]"
        >
          See {demo.servicesTitle.toLowerCase()}
        </a>
      </div>
    </div>
  )

  if (demo.layout === 'split') {
    return (
      <section data-part="hero" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8">
        {text(false)}
        <HeroArt demo={demo} />
      </section>
    )
  }
  if (demo.layout === 'centered') {
    return <section data-part="hero" className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">{text(true)}</section>
  }
  // banner: a strong full-width color band
  const Icon = demo.icon
  return (
    <section data-part="hero" className="relative overflow-hidden border-b border-[var(--d-line)] bg-[var(--d-surface)]">
      <Icon
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-10 size-80 text-[var(--d-primary)] opacity-10"
        strokeWidth={1}
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">{text(false)}</div>
    </section>
  )
}

function InfoStrip({ demo }: { demo: Demo }) {
  const today = days[new Date().getDay()]
  const todayHours = demo.hours.find(([d]) => d === today)?.[1] ?? ''
  const items = [
    { icon: Clock, label: `Today (${today})`, value: todayHours },
    { icon: MapPin, label: 'Address', value: demo.address },
    { icon: Phone, label: 'Phone', value: demo.phone },
  ]
  return (
    <section aria-label="Quick info" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div data-part="info" className="-mt-px grid gap-px overflow-hidden rounded-2xl border border-[var(--d-line)] bg-[var(--d-line)] sm:grid-cols-3">
        {items.map(({ icon: Icon, label, value }) => (
          <div key={label} data-part="info-item" className="flex items-center gap-3 bg-[var(--d-surface)] p-5">
            <Icon className="size-6 shrink-0 text-[var(--d-primary)]" aria-hidden="true" />
            <div>
              <p className="text-sm text-[var(--d-muted)]">{label}</p>
              <p className="font-semibold">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Services({ demo }: { demo: Demo }) {
  return (
    <section id="d-services" data-part="services" className="mx-auto max-w-6xl scroll-mt-4 px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <h2 data-part="heading" className="text-3xl font-bold sm:text-4xl" style={hf(demo)}>
        {demo.servicesTitle}
      </h2>
      <ul className="mt-8 grid gap-x-12 sm:grid-cols-2">
        {demo.services.map((s) => (
          <li key={s.name} data-part="service" className="flex items-baseline gap-3 border-b border-[var(--d-line)] py-4">
            <div className="min-w-0">
              <p className="font-semibold">{s.name}</p>
              {s.note && <p className="text-sm text-[var(--d-muted)]">{s.note}</p>}
            </div>
            <span data-part="leader" className="flex-1 border-b border-dotted border-[var(--d-line)]" aria-hidden="true" />
            <span data-part="price" className="shrink-0 font-bold text-[var(--d-ink)] tabular-nums">{s.price}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Feature({ demo }: { demo: Demo }) {
  return (
    <section data-part="feature" className="bg-[var(--d-surface)] py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        <div>
          <h2 data-part="heading" className="text-3xl font-bold sm:text-4xl" style={hf(demo)}>
            {demo.feature.title}
          </h2>
          <p data-part="lead" className="mt-4 text-lg text-[var(--d-muted)]">{demo.feature.body}</p>
          <PrimaryButton demo={demo} className="mt-6" />
        </div>
        <ul className="space-y-3">
          {demo.feature.items.map((i) => (
            <li
              key={i}
              data-part="chip"
              className="flex items-center gap-3 rounded-xl border border-[var(--d-line)] bg-[var(--d-bg)] p-4 font-semibold"
            >
              <span data-part="dot" className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--d-primary)] text-[var(--d-on-primary)]">
                <Check className="size-4" aria-hidden="true" />
              </span>
              {i}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Reviews({ demo }: { demo: Demo }) {
  return (
    <section id="d-reviews" data-part="reviews" className="mx-auto max-w-6xl scroll-mt-4 px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <h2 data-part="heading" className="text-3xl font-bold sm:text-4xl" style={hf(demo)}>
        What customers say
      </h2>
      <p className="mt-2 text-sm text-[var(--d-muted)]">Sample reviews — on your site, these come from your real Google reviews.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {demo.reviews.map((r) => (
          <figure key={r.name} data-part="card" className="rounded-2xl border border-[var(--d-line)] bg-[var(--d-surface)] p-6">
            <div data-part="stars" className="flex gap-0.5 text-[var(--d-primary)]" role="img" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="size-5 fill-current" aria-hidden="true" />
              ))}
            </div>
            <Quote className="mt-4 size-6 text-[var(--d-muted)]" aria-hidden="true" />
            <blockquote className="mt-2 text-lg">{r.text}</blockquote>
            <figcaption className="mt-4 font-semibold">— {r.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Visit({ demo }: { demo: Demo }) {
  const today = days[new Date().getDay()]
  return (
    <section id="d-visit" data-part="visit" className="scroll-mt-4 bg-[var(--d-surface)] py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        <div>
          <h2 data-part="heading" className="text-3xl font-bold sm:text-4xl" style={hf(demo)}>
            Hours & location
          </h2>
          <table className="mt-6 w-full text-left">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {demo.hours.map(([d, h]) => (
                <tr
                  key={d}
                  data-part={d === today ? 'today' : undefined}
                  className={`border-b border-[var(--d-line)] ${d === today ? 'font-bold text-[var(--d-ink)]' : ''}`}
                >
                  <th scope="row" className="py-3 font-[inherit]">
                    {d} {d === today && <span className="ml-1 text-sm">(today)</span>}
                  </th>
                  <td className="py-3 text-right">{h}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col">
          <div
            data-part="map"
            className="relative grid min-h-64 flex-1 place-items-center overflow-hidden rounded-2xl border border-[var(--d-line)] bg-[var(--d-bg)]"
            role="img"
            aria-label={`Map showing ${demo.name} at ${demo.address}`}
          >
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: `linear-gradient(${demo.theme.line} 2px, transparent 2px), linear-gradient(90deg, ${demo.theme.line} 2px, transparent 2px)`,
                backgroundSize: '48px 48px',
              }}
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-center gap-2">
              <MapPin className="size-12 fill-[var(--d-primary)] text-[var(--d-on-primary)]" aria-hidden="true" />
              <span className="rounded-lg bg-[var(--d-surface)] px-3 py-1 text-sm font-semibold shadow">{demo.address}</span>
            </div>
          </div>
          <a
            data-part="btn"
            href="#d-visit"
            className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[var(--d-cta)] px-6 font-semibold text-[var(--d-on-cta)]"
          >
            <Navigation className="size-5" aria-hidden="true" /> Get directions
          </a>
        </div>
      </div>
    </section>
  )
}

/** The "thumb bar" most local sites should have on phones. */
function MobileActionBar({ demo }: { demo: Demo }) {
  return (
    <div data-part="mobile-bar" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-[var(--d-line)] bg-[var(--d-surface)] p-3 md:hidden">
      <a
        data-part="btn"
        href={`tel:${demo.phone.replace(/\D/g, '')}`}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[var(--d-cta)] font-semibold text-[var(--d-on-cta)]"
      >
        <Phone className="size-5" aria-hidden="true" /> Call
      </a>
      <a
        data-part="btn-alt"
        href="#d-visit"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-[var(--d-ink)] font-semibold text-[var(--d-ink)]"
      >
        <Navigation className="size-5" aria-hidden="true" /> Directions
      </a>
    </div>
  )
}

/* ---------- Back on YOUR site: links to the other samples ---------- */
function NextSamples({ current }: { current: string }) {
  return (
    <section className="bg-background pt-12 pb-28 font-body md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold">See another kind of shop</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {demos
            .filter((d) => d.slug !== current)
            .map((d) => (
              <li key={d.slug}>
                <Link
                  to={`/examples/${d.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 font-medium hover:border-primary"
                >
                  {d.type}
                </Link>
              </li>
            ))}
        </ul>
        <Link
          to="/#contact"
          className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-accent px-6 font-heading font-semibold text-on-accent hover:bg-accent-hover"
        >
          Try a website like this free for {site.trialDays} days
        </Link>
      </div>
    </section>
  )
}
