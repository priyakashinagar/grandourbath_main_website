import Button from '../components/Button'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="The page you are looking for could not be found." noindex />
      <section className="container-luxe flex min-h-[70vh] max-h-[900px] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-[8rem] leading-none text-gold/40">404</p>
      <h1 className="mt-4 text-4xl sm:text-5xl">This room doesn't exist</h1>
      <p className="mt-4 text-muted">The page you're looking for has moved or never was.</p>
      <Button to="/" className="mt-10">Back to home</Button>
    </section>
    </>
  )
}
