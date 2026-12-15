import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';

export function WhatWeDo() {
  return (
    <section className="py-20 md:py-28 bg-surface-container-low">
      <Container>
        <Reveal className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            What We Do
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-6 text-balance">
            A shop link for customers. A dashboard for the shop.
          </h2>
          <p className="text-lg md:text-xl text-on-surface-variant leading-relaxed">
            Groovia brings a customer-facing storefront and the shop&apos;s incoming order requests
            into a simple digital workflow.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
