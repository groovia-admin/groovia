import { ArrowUpRight, LayoutDashboard, Share2, Store } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { HOW_IT_WORKS } from '@/lib/home-data';

const ICON_MAP = { Store, Share2, LayoutDashboard };

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-white py-16 md:py-20">
      <Container>
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-medium text-primary">How it works</p>
          <h2 className="mb-3 font-display text-3xl font-semibold tracking-tight text-on-background md:text-4xl">
            From shop link to order follow-up.
          </h2>
          <p className="text-base leading-relaxed text-on-surface-variant md:text-lg">
            A straightforward flow for customers and the people running the shop.
          </p>
        </div>

        <ol className="grid gap-0 border-y border-outline-variant md:grid-cols-3">
          {HOW_IT_WORKS.map((step, index) => {
            const Icon = ICON_MAP[step.icon as keyof typeof ICON_MAP];
            return (
              <li
                key={step.step}
                className={`grid grid-cols-[36px_1fr] gap-x-3 py-6 md:block md:px-6 md:py-7 ${
                  index > 0 ? 'border-t border-outline-variant md:border-l md:border-t-0' : ''
                } ${index === 0 ? 'md:pl-0' : ''} ${
                  index === HOW_IT_WORKS.length - 1 ? 'md:pr-0' : ''
                }`}
              >
                <span className="row-span-2 pt-1 text-sm font-medium text-primary md:mb-6 md:block md:pt-0">
                  {step.step}
                </span>
                <div className="mb-4 hidden h-10 w-10 items-center justify-center rounded-md bg-surface-container-low text-primary md:flex">
                  <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="mb-2 font-display text-lg font-medium text-on-surface">
                    {step.title}
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-on-surface-variant">
                    {step.subtitle}
                  </p>
                  <ul className="space-y-2">
                    {step.what_you_do.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-on-surface-variant">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>

        <Link
          href="/features"
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:opacity-80"
        >
          See the product details <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </Container>
    </section>
  );
}
