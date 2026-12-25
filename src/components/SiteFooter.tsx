import { Link } from 'react-router-dom'
import { phoneHref, site } from '../content/site'
import { Logo } from './SiteHeader'
import { Container } from './ui'

export default function SiteFooter() {
  return (
    <footer className="border-t border-border py-12">
      <Container className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-3 text-muted-foreground">
            Websites for the local shops that keep neighborhoods running.
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <p className="font-medium">Get in touch</p>
          <a href={phoneHref} className="py-1 text-muted-foreground hover:text-foreground">
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="py-1 text-muted-foreground hover:text-foreground">
            {site.email}
          </a>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-1">
          <p className="font-medium">On this site</p>
          <Link to="/#examples" className="py-1 text-muted-foreground hover:text-foreground">Examples</Link>
          <Link to="/#faq" className="py-1 text-muted-foreground hover:text-foreground">Questions</Link>
          <Link to="/#contact" className="py-1 text-muted-foreground hover:text-foreground">Contact</Link>
        </nav>
      </Container>
      <Container>
        <p className="mt-10 text-sm text-muted-foreground">
          © {new Date().getFullYear()} {site.businessName}. The example sites show made-up businesses.
        </p>
      </Container>
    </footer>
  )
}
