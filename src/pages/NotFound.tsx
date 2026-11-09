import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'
import { ButtonLink, Container } from '../components/ui'

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main>
        <Container className="py-24 text-center">
          <h1 className="text-4xl font-bold">Page not found</h1>
          <p className="mt-4 text-lg text-muted-foreground">That page doesn't exist. Let's get you back.</p>
          <ButtonLink to="/" className="mt-8">
            Go to the home page
          </ButtonLink>
        </Container>
      </main>
      <SiteFooter />
    </>
  )
}
