import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 font-heading text-base font-medium transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98] focus-visible:outline-offset-2'

const variants = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
  accent: 'bg-accent text-on-accent hover:bg-accent-hover',
  outline: 'border border-input bg-card text-foreground hover:border-foreground',
  inverse: 'bg-background text-foreground hover:bg-muted', // for dark sections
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
      {eyebrow && <p className="mb-4 text-sm text-muted-foreground">{eyebrow}</p>}
      <h2 className="text-4xl leading-[1.08] sm:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-lg text-muted-foreground">{intro}</p>}
    </div>
  )
}
