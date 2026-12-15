import { Container } from '@/components/ui/Container';

export function ContactHero() {
  return (
    <section className="border-b border-outline-variant bg-white py-14 md:py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium text-primary">Talk with Groovia</p>
          <h1 className="mb-5 font-display text-4xl font-semibold leading-tight tracking-tight text-on-background sm:text-5xl">
            See the product with your shop in mind.
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-on-surface-variant">
            Tell us a little about your business and what you want to improve. Our team can arrange a
            walkthrough and answer your questions.
          </p>
        </div>
      </Container>
    </section>
  );
}
