import { Eye, Target } from 'lucide-react';
import { Container } from '@/components/ui/Container';

const PURPOSES = [
  {
    icon: Target,
    label: 'Our mission',
    title: 'Make everyday shop workflows easier to manage.',
    body: 'Build practical digital tools around the way local businesses share products and handle customer requests.',
  },
  {
    icon: Eye,
    label: 'Our vision',
    title: 'Local businesses with a clearer digital presence.',
    body: 'Help more neighborhood shops give customers a simple way to find products and get in touch.',
  },
];

export function MissionVision() {
  return (
    <section className="bg-white py-16 md:py-20">
      <Container>
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium text-primary">Our purpose</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-on-background md:text-4xl">
            What we are working toward.
          </h2>
        </div>
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
          {PURPOSES.map((purpose) => {
            const Icon = purpose.icon;
            return (
              <article key={purpose.label} className="border border-outline-variant p-7 md:p-9">
                <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-md bg-surface-container-low text-primary">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <p className="mb-2 text-sm font-medium text-primary">{purpose.label}</p>
                <h3 className="mb-3 font-display text-xl font-medium tracking-tight text-on-surface md:text-2xl">
                  {purpose.title}
                </h3>
                <p className="leading-relaxed text-on-surface-variant">{purpose.body}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
