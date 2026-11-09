import { CircleCheck, LoaderCircle } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { phoneHref, site } from '../content/site'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const field =
  'mt-1.5 block w-full rounded-lg border border-input bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary'

/**
 * Sends to Netlify Forms (free, no setup). Messages show up in your Netlify
 * dashboard and get emailed to you. Only works once the site is live on Netlify.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    const data = new FormData(e.currentTarget)
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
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
    <form
      name="contact"
      method="POST"
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Leave this empty: <input name="bot-field" />
        </label>
      </p>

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
        {status === 'sending' ? 'Sending…' : 'Send — get my free sample'}
      </button>
      <p className="mt-3 text-sm text-muted-foreground">
        No cost, no pressure. I'll reply {site.replyTime}.
      </p>
    </form>
  )
}
