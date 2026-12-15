import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export function FeaturesHero() {
  return (
    <section className="border-b border-outline-variant bg-white py-14 md:py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium text-primary">Product overview</p>
          <h1 className="mb-5 font-display text-4xl font-semibold leading-tight tracking-tight text-on-background sm:text-5xl">
            Share your shop online. Keep requests organized.
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-on-surface-variant">
            Groovia gives customers a storefront link to browse and gives your team one place to
            review incoming order requests and product details.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/contact" size="lg" icon={<ArrowRight size={18} />}>
              Request a demo
            </Button>
            <Button href="#features" variant="outline" size="lg">
              Explore the workflow
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
