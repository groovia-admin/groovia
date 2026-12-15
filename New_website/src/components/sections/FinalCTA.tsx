import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export function FinalCTA({ background = 'default' }: { background?: 'default' | 'container' }) {
  const bgClass = background === 'container' ? 'bg-surface-container-low' : 'bg-white';

  return (
    <section className={`${bgClass} py-16 md:py-20`}>
      <Container>
        <div className="border border-outline-variant bg-white px-6 py-10 text-center md:px-12 md:py-14">
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-4 font-display text-3xl font-semibold tracking-tight text-on-background md:text-4xl">
              See whether Groovia fits your shop.
            </h2>
            <p className="mb-7 leading-relaxed text-on-surface-variant">
              Request a demo to walk through the storefront and order workflow with our team.
            </p>
            <Button href="/contact" size="lg" icon={<ArrowRight size={18} />}>
              Request a demo
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
