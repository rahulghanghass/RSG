import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-6 py-3 font-heading text-base font-semibold transition-colors duration-200 focus-visible:outline-offset-2'

const variants = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
  accent: 'bg-accent text-on-accent hover:bg-accent-hover',
  outline: 'border-2 border-primary text-primary hover:bg-background',
}

type Variant = keyof typeof variants

/** A link that looks like a button. Uses the router for in-site links, <a> for tel:/mailto:/external. */
export function ButtonLink({
  to,
  variant = 'primary',
  className = '',
  children,
  ...rest
}: { to: string; variant?: Variant; className?: string; children: ReactNode } & Omit<ComponentProps<'a'>, 'href'>) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (to.startsWith('/')) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <a href={to} className={cls} {...rest}>
      {children}
    </a>
  )
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow?: string
  title: string
  intro?: ReactNode
  center?: boolean
}) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="mb-3 font-heading text-sm font-semibold tracking-wide text-primary uppercase">{eyebrow}</p>}
      <h2 className="text-3xl leading-tight font-bold sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-muted-foreground">{intro}</p>}
    </div>
  )
}
