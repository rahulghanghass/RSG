import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Handshake,
  MapPin,
  MessageSquareText,
  Phone,
  Search,
  Smartphone,
  Sparkles,
  Store,
  Timer,
  Zap,
} from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ContactForm from '../components/ContactForm'
import PhonePreview from '../components/PhonePreview'
import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'
import { ButtonLink, Container, SectionHeading } from '../components/ui'
import { demos, moreBusinessTypes } from '../content/demos'
import { phoneHref, pricing, site, smsHref } from '../content/site'

/* ---------------------------------------------------------------
 * All the words on your home page live in this file.
 * Business name, phone, prices etc. come from src/content/site.ts.
 * --------------------------------------------------------------- */

export default function HomePage() {
  useEffect(() => {
    document.title = `${site.businessName} | Websites for local businesses in ${site.city}`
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
        <Problem />
        <Examples />
        <HowItWorks />
        <Included />
        <Pricing />
        <About />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}

/* ---------- 1. Hero ---------- */
function Hero() {
  return (
    <section className="overflow-hidden bg-background">
      <Container className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5 text-sm font-semibold text-primary">
            <MapPin className="size-4" aria-hidden="true" /> Websites for local businesses in {site.city}
          </p>
          <h1 className="mt-5 text-4xl leading-[1.1] font-bold sm:text-5xl lg:text-6xl">
            A website that brings customers through your door.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
            I build simple, good-looking websites for barber shops, laundromats, tailors, corner markets — every
            kind of local shop. <strong className="text-foreground">See a free sample of your own site before you pay a cent.</strong>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/#contact" variant="accent">
              Get my free sample <ArrowRight className="size-5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/#examples" variant="outline">
              See example sites
            </ButtonLink>
          </div>
          <ul className="mt-8 grid gap-2 text-foreground sm:grid-cols-3">
            {['Free sample first', 'Plain, upfront prices', 'One person you can call'].map((t) => (
              <li key={t} className="flex items-center gap-2 font-medium">
                <Check className="size-5 shrink-0 text-primary" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto flex h-[30rem] w-full max-w-md items-center justify-center">
          <div className="absolute inset-6 rounded-full bg-secondary/25 blur-3xl" aria-hidden="true" />
          <PhonePreview demo={demos[1]} className="absolute top-8 left-0 hidden -rotate-6 sm:block" />
          <PhonePreview demo={demos[0]} className="relative z-10 rotate-3 sm:translate-x-16" />
        </div>
      </Container>
    </section>
  )
}

/* ---------- 2. The problem (why they need a site) ---------- */
const stats = [
  { value: '73%', text: 'of people start looking for a local business on their phone.', icon: Smartphone },
  { value: '75%', text: 'make up their mind in under 30 minutes.', icon: Timer },
  { value: '72%', text: 'look at three businesses or fewer before they choose.', icon: Search },
]

function Problem() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why it matters"
          title="Your next customer is on their phone right now, deciding where to go."
          intro="They look up a few shops, check the hours and prices, and pick one. If they can't find yours, or can't tell if you're open, they go with the shop that makes it easy."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {stats.map(({ value, text, icon: Icon }) => (
            <div key={value} className="rounded-2xl border border-border bg-card p-6">
              <Icon className="size-8 text-primary" aria-hidden="true" />
              <p className="mt-4 font-heading text-5xl font-bold text-primary">{value}</p>
              <p className="mt-2 text-lg">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Source: BrightLocal survey of 1,227 U.S. shoppers who recently searched for a local business, 2026.
        </p>
      </Container>
    </section>
  )
}

/* ---------- 3. Example sites ---------- */
function Examples() {
  return (
    <section id="examples" className="bg-background py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Example sites"
          title="Pick your kind of shop. See what your site could look like."
          intro="Each one is a full working sample, built for a different kind of local business. Tap one and look at it on your phone — that's how your customers will see it."
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {demos.map((d) => {
            const Icon = d.icon
            return (
              <li key={d.slug}>
                <Link
                  to={`/examples/${d.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow duration-200 hover:shadow-lg"
                >
                  <div className="flex h-32 flex-col justify-between p-4" style={{ background: d.theme.bg, color: d.theme.text }}>
                    <span
                      className="grid size-10 place-items-center rounded-lg"
                      style={{ background: d.theme.primary, color: d.theme.onPrimary }}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-lg leading-tight font-bold">{d.name}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-heading text-sm font-semibold tracking-wide text-primary uppercase">{d.type}</p>
                    <p className="mt-2 flex-1 text-muted-foreground">{d.pitch}</p>
                    <span className="mt-4 inline-flex items-center gap-1 font-semibold text-primary group-hover:underline">
                      See this site <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="mt-12 rounded-2xl border border-border bg-card p-6 md:p-8">
          <h3 className="flex items-center gap-2 text-xl font-bold">
            <Store className="size-6 text-primary" aria-hidden="true" /> Don't see your kind of business? I build for these too:
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {moreBusinessTypes.map((t) => (
              <li key={t} className="rounded-full bg-muted px-4 py-2 text-sm font-medium">
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-muted-foreground">
            If you serve customers in {site.city}, I can build you a site. These examples use made-up shop names so you
            can picture your own.
          </p>
        </div>
      </Container>
    </section>
  )
}

/* ---------- 4. How it works ---------- */
const steps = [
  {
    title: 'We talk for 15 minutes',
    text: "By phone, or I'll stop by your shop. Tell me what you do and what customers always ask you.",
    icon: MessageSquareText,
  },
  {
    title: 'I build a free sample',
    text: 'In a few days you get a link to a real sample of your site, with your name, your services, your hours.',
    icon: Sparkles,
  },
  {
    title: 'You decide',
    text: "Like it? We finish it and put it online. Don't like it? You owe nothing. No hard feelings.",
    icon: Handshake,
  },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="You see it before you pay for it."
          intro="No contracts to sign up front, no tech talk. You run your shop. I handle the website."
          center
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map(({ title, text, icon: Icon }, i) => (
            <li key={title} className="relative rounded-2xl border border-border bg-card p-6">
              <span className="absolute -top-4 left-6 grid size-8 place-items-center rounded-full bg-primary font-heading font-bold text-on-primary">
                {i + 1}
              </span>
              <Icon className="mt-2 size-8 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <ButtonLink to="/#contact" variant="accent">
            Start with a free sample
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}

/* ---------- 5. What every site includes ---------- */
const included = [
  { title: 'Looks great on phones', text: "That's where most of your customers will see it.", icon: Smartphone },
  { title: 'Tap to call, tap for directions', text: 'One tap and they are calling you or driving over.', icon: Phone },
  { title: 'Your hours, up front', text: 'Shows if you are open today, so nobody shows up to a locked door.', icon: Clock },
  { title: 'Found on Google', text: 'I connect your site to your Google listing and set it up right.', icon: Search },
  { title: 'Loads fast', text: "People leave slow sites. Yours won't be one of them.", icon: Zap },
  { title: 'Changes? Just text me', text: 'New prices or holiday hours? Send me a text and it is done.', icon: MessageSquareText },
]

function Included() {
  return (
    <section className="bg-background py-16 md:py-24">
      <Container>
        <SectionHeading eyebrow="Every site includes" title="Everything a customer needs to pick you." />
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {included.map(({ title, text, icon: Icon }) => (
            <div key={title} className="flex gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-card text-primary">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1 text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------- 6. Pricing ---------- */
const money = (n: number) => `$${n.toLocaleString('en-US')}`

function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Simple prices. No surprises."
          intro={
            <>
              One price to build it, then {money(pricing.carePlan.price)} {pricing.carePlan.label} to keep it online,
              safe, and up to date. Pay half to start and half when you're happy with it.
            </>
          }
          center
        />
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {pricing.packages.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-2xl border bg-card p-7 ${
                p.highlight ? 'border-2 border-primary shadow-xl' : 'border-border'
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3.5 left-7 rounded-full bg-primary px-3 py-1 text-sm font-semibold text-on-primary">
                  Most popular
                </span>
              )}
              <h3 className="text-2xl font-bold">{p.name}</h3>
              <p className="mt-1 text-muted-foreground">{p.bestFor}</p>
              <p className="mt-6">
                <span className="font-heading text-5xl font-bold">{money(p.price)}</span>
                <span className="ml-2 text-muted-foreground">one time</span>
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                + {money(pricing.carePlan.price)} {pricing.carePlan.label} care plan
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" /> {f}
                  </li>
                ))}
              </ul>
              <ButtonLink to="/#contact" variant={p.highlight ? 'accent' : 'outline'} className="mt-8">
                Start with a free sample
              </ButtonLink>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl bg-muted p-6 text-center">
          <h3 className="text-lg font-bold">The {money(pricing.carePlan.price)}/month care plan covers:</h3>
          <p className="mt-2 text-muted-foreground">
            Hosting (keeping your site online), your web address renewal, security updates, and small changes like new
            prices, hours, or photos. Cancel any time. Your site and your web address stay yours.
          </p>
        </div>
      </Container>
    </section>
  )
}

/* ---------- 7. About ---------- */
function About() {
  const initials = site.ownerName.slice(0, 1).toUpperCase()
  return (
    <section className="bg-background py-16 md:py-24">
      <Container className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
        {site.ownerPhoto ? (
          <img
            src={site.ownerPhoto}
            alt={`${site.ownerName}, owner of ${site.businessName}`}
            width={224}
            height={224}
            loading="lazy"
            className="mx-auto size-48 rounded-full object-cover md:size-56"
          />
        ) : (
          <div
            className="mx-auto grid size-48 place-items-center rounded-full bg-primary font-heading text-7xl font-bold text-on-primary md:size-56"
            aria-hidden="true"
          >
            {initials}
          </div>
        )}
        <div className="max-w-2xl">
          <p className="mb-3 font-heading text-sm font-semibold tracking-wide text-primary uppercase">Who you'll work with</p>
          <h2 className="text-3xl leading-tight font-bold sm:text-4xl">Hi, I'm {site.ownerName}.</h2>
          <div className="mt-5 space-y-4 text-lg text-muted-foreground">
            <p>
              I build websites for the local shops in {site.city} — the barber you've gone to for years, the laundromat
              down the street, the tailor who fixes everything. Great businesses that are too often hard to find online.
            </p>
            <p>
              When you work with me, you deal with me. Not a call center, not a different person every time. You'll
              have my cell number, and I answer it.
            </p>
          </div>
          <div className="mt-8 rounded-2xl border-2 border-dashed border-primary bg-card p-6">
            <h3 className="text-xl font-bold text-foreground">Founding client offer</h3>
            <p className="mt-2 text-muted-foreground">
              I'm building my list of local clients. The first 10 shops that sign up get{' '}
              <strong className="text-foreground">3 months of the care plan free</strong>. All I ask in return is an
              honest Google review once your site is live.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ---------- 8. FAQ ---------- */
const faqs: { q: string; a: string }[] = [
  {
    q: 'I already have a Facebook page and a Google listing. Do I really need a website?',
    a: "Those are great, and I'll link them all together. But a website is the one place you control: your prices, your photos, your hours, no ads from other shops next to yours. It also helps you show up higher on Google.",
  },
  {
    q: "I'm not good with computers. Is that a problem?",
    a: "Not at all. You don't have to touch anything technical. You tell me what you want, and I do the rest. When something needs changing later, just text me.",
  },
  {
    q: "What if I don't like the free sample?",
    a: "Then you don't pay anything. I'd rather you only pay for something you're proud to show customers.",
  },
  {
    q: 'How long does it take?',
    a: "You'll see your free sample within a few days. Most sites are finished and online in 1 to 3 weeks, depending on the package.",
  },
  {
    q: 'Do I have to pay every month?',
    a: `The ${money(pricing.carePlan.price)}/month care plan keeps your site online and up to date — every website needs hosting somewhere. You can cancel any time, and you keep your site and your web address.`,
  },
  {
    q: 'Who owns the website?',
    a: 'You do. Your web address is registered in your name, and if you ever want to move on, I hand everything over.',
  },
  {
    q: 'Can my site be in Spanish or another language?',
    a: 'Yes. The Busy Shop package includes a second language, and I can add one to the other packages too.',
  },
  {
    q: 'What do you need from me?',
    a: 'About 15 minutes to talk, your logo if you have one, and a few photos of your shop and your work. No photos? I can take some when I stop by.',
  },
]

function Faq() {
  return (
    <section id="faq" className="py-16 md:py-24">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="Questions" title="Things shop owners usually ask me" center />
        <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-card">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6">
              <summary className="flex min-h-16 list-none items-center justify-between gap-4 py-4 font-heading text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  className="size-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-5 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------- 9. Contact ---------- */
function Contact() {
  return (
    <section id="contact" className="bg-background py-16 md:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHeading
            eyebrow="Free sample"
            title="Let's see what your site could look like."
            intro="Tell me a little about your business. I'll build a free sample and send you the link. No cost, no pressure."
          />
          <div className="mt-8 space-y-3">
            <p className="font-semibold">Rather talk? Call or text me:</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 font-semibold text-on-primary transition-colors duration-200 hover:bg-primary-hover"
              >
                <Phone className="size-5" aria-hidden="true" /> {site.phone}
              </a>
              <a
                href={smsHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-primary px-5 font-semibold text-primary transition-colors duration-200 hover:bg-card"
              >
                <MessageSquareText className="size-5" aria-hidden="true" /> Send a text
              </a>
            </div>
            <p className="text-muted-foreground">
              Or email{' '}
              <a href={`mailto:${site.email}`} className="font-semibold text-primary underline">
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
