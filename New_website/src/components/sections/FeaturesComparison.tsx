import { X, Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { COMPARISON_DATA } from '@/lib/features-data';

export function FeaturesComparison() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            Groovia vs Traditional Methods
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 text-balance">
            See the difference for yourself
          </h2>
          <p className="text-on-surface-variant text-lg">
            Here&apos;s how running your business with Groovia compares to the old way.
          </p>
        </div>

        <Reveal className="max-w-5xl mx-auto">
          {/* Table Header */}
          <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr] gap-4 mb-4">
            <div className="hidden md:block" />
            <div className="bg-error/5 border border-error/20 rounded-2xl p-4 text-center">
              <div className="inline-flex items-center gap-2 text-error font-semibold text-sm mb-1">
                <X size={16} /> Traditional Way
              </div>
              <p className="text-xs text-on-surface-variant">Manual, disconnected tools</p>
            </div>
            <div className="bg-primary/5 border border-primary/30 rounded-2xl p-4 text-center relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider">
                Recommended
              </div>
              <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm mb-1">
                <Check size={16} /> With Groovia
              </div>
              <p className="text-xs text-on-surface-variant">All-in-one platform</p>
            </div>
          </div>

          {/* Table Body */}
          <div className="bg-white rounded-2xl border border-outline-variant overflow-hidden shadow-elevation-1">
            {COMPARISON_DATA.map((row, i) => (
              <Reveal
                key={row.feature}
                delay={i * 0.04}
                y={12}
                className={`grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr] gap-4 p-5 md:p-6 items-start ${
                  i !== COMPARISON_DATA.length - 1 ? 'border-b border-outline-variant' : ''
                } hover:bg-surface-container-low transition-colors`}
              >
                <div>
                  <p className="font-display font-semibold text-on-surface">{row.feature}</p>
                </div>
                <div className="flex items-start gap-2">
                  <X size={16} className="text-error/70 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-on-surface-variant">{row.traditional}</p>
                </div>
                <div className="flex items-start gap-2">
                  <Check size={16} className="text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-on-surface font-medium">{row.groovia}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
