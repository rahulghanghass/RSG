import { CircleCheck, LoaderCircle } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { phoneHref, site } from '../content/site'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const field =
  'mt-1.5 block w-full rounded-lg border border-input bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary'

/**
 * Sends messages to your email through Web3Forms (works on Cloudflare Pages).
 * Set `formAccessKey` in src/content/site.ts. Without a key, the form opens the
 * visitor's email app with their message filled in, so nothing is lost.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    if (data.botcheck) return // spam bot filled the hidden field

    if (!site.formAccessKey) {
      const body = [
        `Name: ${data.name}`,
        `Business: ${data.business}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email}`,
        '',
        data.message,
      ].join('\n')
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `Free trial request: ${data.business}`,
      )}&body=${encodeURIComponent(body)}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: site.formAccessKey,
          subject: `Free trial request: ${data.business}`,
          from_name: `${site.businessName} website`,
          replyto: data.email,
          ...data,
        }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error(json.message ?? String(res.status))
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-2xl border border-border bg-card p-8 text-center">
        <CircleCheck className="mx-auto size-12 text-primary" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-bold">Got it — thank you!</h3>
        <p className="mt-2 text-muted-foreground">
          I'll get back to you {site.replyTime}. If it's urgent, call or text me at{' '}
          <a href={phoneHref} className="font-semibold text-primary underline">
            {site.phone}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-medium">
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block font-medium">
          Business name
          <input name="business" required autoComplete="organization" className={field} />
        </label>
        <label className="block font-medium">
          Phone
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" className={field} />
        </label>
        <label className="block font-medium">
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="block font-medium sm:col-span-2">
          What kind of business? Anything you'd like on your site?{' '}
          <span className="font-normal text-muted-foreground">(optional)</span>
          <textarea
            name="message"
            rows={4}
            className={field}
            placeholder="e.g. Barber shop on Main St. I want people to book online."
          />
        </label>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-5 rounded-lg bg-red-50 p-4 text-red-800">
          Sorry, that didn't send. Please call or text me at{' '}
          <a href={phoneHref} className="font-semibold underline">
            {site.phone}
          </a>{' '}
          or email{' '}
          <a href={`mailto:${site.email}`} className="font-semibold underline">
            {site.email}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-heading text-base font-semibold text-on-accent transition-colors duration-200 hover:bg-accent-hover disabled:opacity-70 sm:w-auto"
      >
        {status === 'sending' && <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />}
        {status === 'sending' ? 'Sending…' : `Send — start my free ${site.trialDays}-day trial`}
      </button>
      <p className="mt-3 text-sm text-muted-foreground">
        Nothing to pay upfront. I'll reply {site.replyTime}.
      </p>
    </form>
  )
}
