import { Container } from '@/components/ui/Container';

export function AboutHero() {
  return (
    <section className="border-b border-outline-variant bg-white py-14 md:py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium text-primary">About Groovia</p>
          <h1 className="mb-5 font-display text-4xl font-semibold leading-tight tracking-tight text-on-background sm:text-5xl">
            Simple digital tools for local shops.
          </h1>
          <p className="text-lg leading-relaxed text-on-surface-variant">
            Groovia helps local businesses share a storefront link with customers and organize
            incoming order requests and product details in one dashboard.
          </p>
        </div>
      </Container>
    </section>
  );
}
