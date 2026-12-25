import { ArrowRight, ChevronDown, MessageSquareText, Phone } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ContactForm from '../components/ContactForm'
import { SearchBar } from '../components/SiteSearch'
import PhonePreview from '../components/PhonePreview'
import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'
import { ButtonLink, Container, SectionHeading } from '../components/ui'
import { demos, moreBusinessTypes } from '../content/demos'
import { pageFaqs } from '../content/faq'
import { phoneHref, site, smsHref } from '../content/site'

/* ---------------------------------------------------------------
 * All the words on your home page live in this file.
 * Business name, phone, email etc. come from src/content/site.ts.
 * --------------------------------------------------------------- */

export default function HomePage() {
  useEffect(() => {
    document.title = `${site.businessName} | Websites for local businesses`
  }, [])

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded bg-primary px-4 py-2 text-on-primary focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <TrialOffer />
        <Problem />
        <Examples />
        <HowItWorks />
        <Included />
        <About />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}

/** The site's signature: a dotted leader, like the line between an item and its price on a shop board. */
function Leader({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`mb-1.5 min-w-6 flex-1 self-end border-b border-dotted ${className}`} />
}

/* ---------- 1. Hero ---------- */
function Hero() {
  return (
    <section>
      <Container className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <h1 className="text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">A website that brings customers through your door</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
            I build simple, good-looking websites for barber shops, laundromats, tailors and corner markets, every kind of
            local shop. Try yours free for {site.trialDays} days, with nothing to pay upfront.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/#contact" variant="accent">
              Start my free trial <ArrowRight className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/#examples" variant="outline">
              See example sites
            </ButtonLink>
          </div>
        </div>

        {/* Two real sample sites, as a customer would see them on a phone. Two fit side by side only when the
            column is wide: below sm, and between lg and xl, it shows one. */}
        <div className="flex items-start justify-center gap-4 overflow-hidden rounded-2xl bg-muted px-6 py-10">
          <PhonePreview demo={demos[0]} />
          <PhonePreview demo={demos[1]} className="mt-12 hidden sm:block lg:hidden xl:block" />
        </div>
      </Container>
    </section>
  )
}

/* ---------- 1b. Free trial offer (right after the hero, so everyone sees it) ---------- */
function TrialOffer() {
  const points = [
    {
      title: 'Built for your shop',
      text: 'Your name, your services, your hours. A real, working website, not a blank template.',
    },
    {
      title: `${site.trialDays} full days to try it`,
      text: 'Share the link with customers, open it on your phone, show your family. Use it like it is already yours.',
    },
    {
      title: 'Nothing upfront',
      text: 'No deposit and nothing to pay to get started. Not the right fit? Just tell me. You will not owe a thing.',
    },
  ]
  return (
    <section id="free-trial" aria-labelledby="free-trial-title" className="bg-foreground py-16 text-background md:py-24">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-4 text-sm text-background/70">The {site.trialDays}-day free trial</p>
          <h2 id="free-trial-title" className="text-4xl leading-[1.08] sm:text-5xl">
            Use your new website free for {site.trialDays} days. Pay nothing upfront.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-background/75">
            I build a working website for your business and hand it over. You try it for {site.trialDays} days,
            risk-free. You only keep it if you love it.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink to="/#contact" variant="inverse">
              Start my free {site.trialDays}-day trial
            </ButtonLink>
            <a
              href={phoneHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 font-medium text-background/85 transition-colors duration-150 hover:text-background"
            >
              <Phone className="size-[18px]" strokeWidth={1.75} aria-hidden="true" /> Or call {site.phone}
            </a>
          </div>
        </div>
        <ol className="divide-y divide-background/15 border-y border-background/15">
          {points.map(({ title, text }, i) => (
            <li key={title} className="grid grid-cols-[2rem_1fr] gap-x-4 py-6">
              <span className="pt-0.5 font-mono text-sm text-background/60 tabular-nums">0{i + 1}</span>
              <div>
                <h3 className="text-lg">{title}</h3>
                <p className="mt-1 text-background/70">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

/* ---------- 2. The problem (why they need a site) ---------- */
const stats = [
  { value: '73%', text: 'of people start looking for a local business on their phone.' },
  { value: '75%', text: 'make up their mind in under 30 minutes.' },
  { value: '72%', text: 'look at three businesses or fewer before they choose.' },
]

function Problem() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why it matters"
          title="Your next customer is on their phone right now, deciding where to go"
          intro="They look up a few shops, check the hours and reviews, and pick one. If they can't find yours, or can't tell if you're open, they go with the shop that makes it easy."
        />
        <dl className="mt-12 grid gap-8 md:grid-cols-3">
          {stats.map(({ value, text }) => (
            <div key={value} className="border-t border-foreground/80 pt-5">
              <dt className="text-5xl font-medium tabular-nums">{value}</dt>
              <dd className="mt-3 text-lg text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-muted-foreground">
          Source: BrightLocal survey of 1,227 U.S. shoppers who recently searched for a local business, 2026.
        </p>
      </Container>
    </section>
  )
}

/* ---------- 3. Example sites ---------- */
function Examples() {
  return (
    <section id="examples" className="border-t border-border bg-card py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Example sites"
          title="Pick your kind of shop. See what your site could look like"
          intro="Each one is a full working sample in a completely different design style, built for a different kind of local business. Tap one and look at it on your phone. That's how your customers will see it."
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {demos.map((d) => {
            const Icon = d.icon
            return (
              <li key={d.slug}>
                <Link
                  to={`/examples/${d.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background transition-colors duration-150 hover:border-input"
                >
                  <div
                    className="flex h-32 flex-col justify-between p-4"
                    style={{ background: d.glass ? d.glass.base : d.theme.bg, color: d.theme.text }}
                  >
                    <span
                      className="grid size-9 place-items-center rounded-lg"
                      style={{ background: d.theme.primary, color: d.theme.onPrimary }}
                    >
                      <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="text-lg leading-tight font-semibold">{d.name}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-medium">{d.type}</p>
                    <p className="mt-2 flex-1 text-muted-foreground">{d.pitch}</p>
                    <p className="mt-4 text-sm text-muted-foreground">{d.styleLabel}</p>
                    <span className="mt-4 inline-flex items-center gap-1 font-medium text-primary group-hover:underline">
                      See this site <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="mt-12 border-t border-border pt-8">
          <h3 className="text-xl">Don't see your kind of business? I build for these too</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {moreBusinessTypes.map((t) => (
              <li key={t} className="rounded-md border border-border bg-background px-3 py-1.5 text-sm">
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            If you serve customers in your neighborhood, I can build you a site. These examples use made-up shop names
            so you can picture your own.
          </p>
        </div>
      </Container>
    </section>
  )
}

/* ---------- 4. How it works ---------- */
const steps = [
  {
    title: 'We talk',
    time: '15 minutes',
    text: "By phone, or I'll stop by your shop. Tell me what you do and what customers always ask you.",
  },
  {
    title: 'I build your website',
    time: 'A few days',
    text: 'You get a real, working website with your name, your services and your hours. Nothing to pay upfront.',
  },
  {
    title: 'You try it',
    time: `${site.trialDays} days, free`,
    text: "Share it, test it, show it off. Love it? It's yours to keep. Not the right fit? Walk away. No hard feelings.",
  },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-border py-16 md:py-24">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="How it works"
            title="Try it before you pay a thing"
            intro="No tech talk. You run your shop. I handle the website."
          />
          <ButtonLink to="/#contact" variant="accent" className="mt-8">
            Start my free trial
          </ButtonLink>
        </div>
        <ol>
          {steps.map(({ title, time, text }, i) => (
            <li key={title} className="border-t border-border py-6 first:border-t-0 first:pt-0 lg:first:pt-2">
              <div className="flex items-baseline gap-3 text-xl">
                <span className="font-mono text-sm text-muted-foreground tabular-nums">0{i + 1}</span>
                <h3>{title}</h3>
                <Leader className="border-input" />
                <span className="font-medium whitespace-nowrap text-primary">{time}</span>
              </div>
              <p className="mt-2 pl-9 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

/* ---------- 5. What every site includes ---------- */
const included = [
  { title: 'Looks great on phones', text: "That's where most of your customers will see it." },
  { title: 'Tap to call, tap for directions', text: 'One tap and they are calling you or driving over.' },
  { title: 'Your hours, up front', text: 'Shows if you are open today, so nobody shows up to a locked door.' },
  { title: 'Found on Google', text: 'I connect your site to your Google listing and set it up right.' },
  { title: 'Loads fast', text: "People leave slow sites. Yours won't be one of them." },
  { title: 'Changes? Just text me', text: 'New services or holiday hours? Send me a text and it is done.' },
]

function Included() {
  return (
    <section className="border-t border-border bg-card py-16 md:py-24">
      <Container>
        <SectionHeading eyebrow="Every site includes" title="Everything a customer needs to pick you" />
        <ul className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {included.map(({ title, text }) => (
            <li key={title} className="border-t border-border py-6">
              <h3 className="text-lg">{title}</h3>
              <p className="mt-1 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ---------- 6. About ---------- */
function About() {
  const initials = site.ownerName.slice(0, 1).toUpperCase()
  return (
    <section className="border-t border-border py-16 md:py-24">
      <Container className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
        {site.ownerPhoto ? (
          <img
            src={site.ownerPhoto}
            alt={`${site.ownerName}, owner of ${site.businessName}`}
            width={224}
            height={224}
            loading="lazy"
            className="mx-auto size-48 rounded-2xl object-cover md:size-56"
          />
        ) : (
          <div
            className="mx-auto grid size-48 place-items-center rounded-2xl bg-muted font-display text-8xl text-primary md:size-56"
            aria-hidden="true"
          >
            {initials}
          </div>
        )}
        <div className="max-w-2xl">
          <p className="mb-4 text-sm text-muted-foreground">Who you'll work with</p>
          <h2 className="text-4xl leading-[1.08] sm:text-5xl">Hi, I'm {site.ownerName}</h2>
          <div className="mt-5 space-y-4 text-lg text-muted-foreground">
            <p>
              I build websites for neighborhood shops: the barber you've gone to for years, the laundromat down the
              street, the tailor who fixes everything. Great businesses that are too often hard to find online.
            </p>
            <p>
              When you work with me, you deal with me. Not a call center, not a different person every time. You'll
              have my cell number, and I answer it.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ---------- 7. FAQ ---------- */
function Faq() {
  return (
    <section id="faq" className="border-t border-border bg-card py-16 md:py-24">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow="Questions" title="Things shop owners usually ask me" />
          <SearchBar className="mt-8" />
        </div>
        <div className="border-b border-border">
          {pageFaqs.map((f) => (
            <details key={f.id} className="group border-t border-border">
              <summary className="flex min-h-16 list-none items-center justify-between gap-4 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {f.question}
                <ChevronDown
                  className="size-[18px] shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-open:rotate-180"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-muted-foreground">{f.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------- 8. Contact ---------- */
function Contact() {
  return (
    <section id="contact" className="border-t border-border py-16 md:py-24">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow={`Free ${site.trialDays}-day trial`}
            title="Let's see what your site could look like"
            intro={`Tell me a little about your business. I'll build your website and you can use it free for ${site.trialDays} days. Nothing to pay upfront.`}
          />
          <div className="mt-8 space-y-3">
            <p className="font-medium">Rather talk? Call or text me</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink to={phoneHref} variant="outline">
                <Phone className="size-[18px]" strokeWidth={1.75} aria-hidden="true" /> {site.phone}
              </ButtonLink>
              <ButtonLink to={smsHref} variant="outline">
                <MessageSquareText className="size-[18px]" strokeWidth={1.75} aria-hidden="true" /> Send a text
              </ButtonLink>
            </div>
            <p className="text-muted-foreground">
              Or email{' '}
              <a href={`mailto:${site.email}`} className="font-medium text-primary underline underline-offset-2">
                {site.email}
              </a>
            </p>
          </div>
        </div>
        <ContactForm />
      </Container>
    </section>
  )
}
