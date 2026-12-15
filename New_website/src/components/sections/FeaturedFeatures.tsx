import { MessageSquareText, Package, Store } from 'lucide-react';
import { Container } from '@/components/ui/Container';

const CAPABILITIES = [
  {
    id: 'storefront',
    icon: Store,
    title: 'A storefront customers can browse',
    description:
      'Share a link where customers can view the products your shop chooses to show.',
  },
  {
    id: 'orders',
    icon: MessageSquareText,
    title: 'Incoming requests in one view',
    description:
      'Review customer requests and their details from the shop dashboard.',
  },
  {
    id: 'products',
    icon: Package,
    title: 'Product details you can update',
    description:
      'Keep the information customers see current as products and availability change.',
  },
];

export function FeaturedFeatures() {
  return (
    <section id="features" className="bg-surface-container-low py-16 md:py-20">
      <Container>
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-medium text-primary">What you can do</p>
          <h2 className="mb-3 font-display text-3xl font-semibold tracking-tight text-on-background md:text-4xl">
            The storefront and order flow.
          </h2>
          <p className="leading-relaxed text-on-surface-variant">
            Start with the customer experience and the information your team needs to follow up.
          </p>
        </div>
        <div className="divide-y divide-outline-variant border-y border-outline-variant bg-white">
          {CAPABILITIES.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <article
                key={capability.id}
                id={capability.id}
                className="grid gap-3 px-5 py-6 sm:grid-cols-[48px_1fr] sm:gap-5 sm:px-7 md:py-8"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-surface-container-low text-primary">
                  <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="grid gap-2 md:grid-cols-2 md:gap-8">
                  <h3 className="font-display text-lg font-medium text-on-surface md:text-xl">
                    {capability.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant md:text-base">
                    {capability.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-on-surface-variant">
          Details can vary by shop setup. Request a demo to see the current product workflow.
        </p>
      </Container>
    </section>
  );
}
