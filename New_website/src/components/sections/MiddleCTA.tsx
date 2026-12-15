import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export function MiddleCTA() {
  return (
    <section className="bg-white py-10 md:py-14">
      <Container>
        <div className="flex flex-col gap-6 border-y border-outline-variant py-8 md:flex-row md:items-center md:justify-between md:py-10">
          <div className="max-w-2xl">
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-on-background md:text-3xl">
              See the order flow with your shop in mind.
            </h2>
            <p className="leading-relaxed text-on-surface-variant">
              Request a walkthrough and bring the questions that matter to your business.
            </p>
          </div>
          <Button href="/contact" size="lg" icon={<ArrowRight size={18} />}>
            Book a demo
          </Button>
        </div>
      </Container>
    </section>
  );
}
