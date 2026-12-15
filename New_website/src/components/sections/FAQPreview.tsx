import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { HOME_FAQS } from '@/lib/home-data';

export function FAQPreview() {
  return (
    <section className="bg-surface-container-low py-16 md:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="mb-3 text-sm font-medium text-primary">Common questions</p>
            <h2 className="mb-4 font-display text-3xl font-semibold tracking-tight text-on-background md:text-4xl">
              What to know before a demo.
            </h2>
            <p className="mb-6 leading-relaxed text-on-surface-variant">
              Ask us about the storefront, order workflow, and whether Groovia fits your business.
            </p>
            <Button href="/contact" variant="outline" size="md">
              Contact Groovia
            </Button>
          </div>

          <div className="divide-y divide-outline-variant border-y border-outline-variant bg-white">
            {HOME_FAQS.map((faq) => (
              <details key={faq.question} className="group px-5">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary [&::-webkit-details-marker]:hidden">
                  <span className="font-medium text-on-surface">{faq.question}</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-primary transition-transform duration-150 group-open:rotate-45">
                    <Plus size={18} aria-hidden="true" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-5 pr-12 text-sm leading-relaxed text-on-surface-variant">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
