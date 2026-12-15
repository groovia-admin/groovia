import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';

const CATEGORIES = [
  'GROCERY & KIRANA',
  'BAKERIES & SWEETS',
  'PHARMACIES',
  'RETAIL & BOUTIQUE',
  'HOME BUSINESSES',
  'FRUIT & VEG VENDORS',
];

export function TrustedBy() {
  return (
    <section className="py-12 md:py-16 bg-white border-y border-outline-variant/60">
      <Container>
        <Reveal
          y={0}
          className="text-center text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-8"
        >
          Designed for local businesses across India
        </Reveal>

        <Reveal
          delay={0.1}
          y={10}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:gap-x-14"
        >
          {CATEGORIES.map((cat) => (
            <span
              key={cat}
              className="font-display text-sm md:text-base font-semibold tracking-wider text-on-surface-variant/70 hover:text-primary transition-colors cursor-default"
            >
              {cat}
            </span>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
