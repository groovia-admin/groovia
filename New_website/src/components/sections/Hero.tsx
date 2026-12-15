import { ArrowRight, Check, MessageSquare, Package, Store } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export function Hero() {
  return (
    <section className="bg-white py-14 md:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="mb-5 text-sm font-medium text-primary">
              A simpler way to manage local orders
            </p>
            <h1 className="mb-5 max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-on-background sm:text-5xl lg:text-6xl">
              Orders and products, in one clear view.
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-on-surface-variant">
              Give customers a simple way to browse your shop. Keep incoming order requests and
              product details organized in one dashboard.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg" icon={<ArrowRight size={18} />}>
                Book a demo
              </Button>
              <Button
                href="/#how-it-works"
                variant="outline"
                size="lg"
                icon={<ArrowRight size={18} />}
              >
                See how it works
              </Button>
            </div>
            <p className="mt-4 text-sm text-on-surface-variant">
              Customers can browse from a link without installing another app.
            </p>
          </div>

          <OrderPreview />
        </div>
      </Container>
    </section>
  );
}

function OrderPreview() {
  return (
    <div
      aria-label="Illustrative Groovia order workflow with sample content"
      className="overflow-hidden rounded-xl border border-outline-variant bg-white shadow-elevation-1"
    >
      <div className="flex items-center justify-between border-b border-outline-variant px-5 py-4">
        <div className="flex items-center gap-2 text-sm font-medium text-on-surface">
          <Store size={16} className="text-primary" /> Your shop
        </div>
        <span className="text-xs text-on-surface-variant">Illustrative view · sample content</span>
      </div>

      <div className="grid divide-y divide-outline-variant sm:grid-cols-[0.9fr_1.1fr] sm:divide-x sm:divide-y-0">
        <div className="p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-medium text-on-surface">Shop link</h2>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
              Storefront
            </span>
          </div>
          <div className="rounded-lg border border-outline-variant p-4">
            <div className="mb-4 flex h-20 items-center justify-center rounded-md bg-surface-container-low">
              <Store size={28} strokeWidth={1.5} className="text-primary" />
            </div>
            <p className="mb-1 text-sm font-medium">Ravi&apos;s Corner Shop</p>
            <p className="mb-4 text-xs leading-relaxed text-on-surface-variant">
              Browse products and send the shop an order request.
            </p>
            <div className="flex items-center justify-between border-t border-outline-variant pt-3 text-xs text-on-surface-variant">
              <span>Everyday essentials</span>
              <Package size={14} />
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-medium text-on-surface">Incoming requests</h2>
            <MessageSquare size={16} className="text-primary" />
          </div>
          <div className="space-y-3">
            {[
              { initials: 'MP', name: 'Meera P.', items: '3 requested items', status: 'New' },
              { initials: 'AS', name: 'Arjun S.', items: '2 requested items', status: 'Reviewed' },
              { initials: 'NR', name: 'Nisha R.', items: '1 requested item', status: 'New' },
            ].map((order) => (
              <div
                key={order.initials}
                className="flex items-center gap-3 border-b border-outline-variant pb-3 last:border-0 last:pb-0"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-container-low text-xs font-medium text-on-surface-variant">
                  {order.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-on-surface">{order.name}</p>
                  <p className="text-xs text-on-surface-variant">{order.items}</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-surface-container-low px-2.5 py-1 text-xs text-on-surface-variant">
                  {order.status === 'Reviewed' && <Check size={12} aria-hidden="true" />}
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
