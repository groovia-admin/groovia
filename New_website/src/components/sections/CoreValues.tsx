'use client';

import { motion } from 'framer-motion';
import { Sparkles, Heart, Wallet, Flag } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { CORE_VALUES } from '@/lib/about-data';

const ICON_MAP = { Sparkles, Heart, Wallet, Flag };

export function CoreValues() {
  return (
    <section className="py-20 md:py-28 bg-surface-container-low">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            What We Stand For
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 text-balance">
            Our core values
          </h2>
          <p className="text-on-surface-variant text-lg">
            Four principles that guide every decision we make.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {CORE_VALUES.map((value, i) => {
            const Icon = ICON_MAP[value.icon as keyof typeof ICON_MAP];
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group bg-white rounded-2xl border border-outline-variant p-6 md:p-8 hover:border-primary hover:shadow-elevation-2 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-lg md:text-xl font-semibold mb-3">
                  {value.title}
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}