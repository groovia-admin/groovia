import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export function DemoCTA() {
  return (
    <section className="bg-surface-container-low py-14 md:py-16">
      <Container>
        <div className="mx-auto max-w-3xl border border-outline-variant bg-white p-7 text-center md:p-10">
          <p className="mb-3 text-sm font-medium text-primary">A closer look</p>
          <h2 className="mb-3 font-display text-2xl font-semibold tracking-tight text-on-background md:text-3xl">
            Walk through Groovia with our team.
          </h2>
          <p className="mx-auto mb-6 max-w-xl leading-relaxed text-on-surface-variant">
            Request a demo to see how the storefront and order workflow could fit your business.
          </p>
          <Button href="/contact" size="lg" icon={<ArrowRight size={18} />}>
            Request a demo
          </Button>
        </div>
      </Container>
    </section>
  );
}
