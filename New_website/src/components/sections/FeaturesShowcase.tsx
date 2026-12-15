import { ArrowRight, MessageSquareText, Package, Store } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { FEATURES_SHOWCASE } from '@/lib/home-data';

const ICON_MAP = { MessageSquareText, Package, Store };

export function FeaturesShowcase() {
  return (
    <section className="border-y border-outline-variant bg-surface-container-low py-16 md:py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-medium text-primary">The essentials</p>
            <h2 className="mb-3 font-display text-3xl font-semibold tracking-tight text-on-background md:text-4xl">
              A clearer way to handle everyday orders.
            </h2>
            <p className="text-base leading-relaxed text-on-surface-variant md:text-lg">
              Start with a shop link for customers, then manage product details and incoming
              requests from one dashboard.
            </p>
          </div>
          <Link
            href="/features"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:opacity-80"
          >
            Explore features <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {FEATURES_SHOWCASE.map((feature) => {
            const Icon = ICON_MAP[feature.icon as keyof typeof ICON_MAP];
            return (
              <article
                key={feature.title}
                className="rounded-lg border border-outline-variant bg-white p-6 md:p-7"
              >
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="mb-2 font-display text-lg font-medium text-on-surface">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
