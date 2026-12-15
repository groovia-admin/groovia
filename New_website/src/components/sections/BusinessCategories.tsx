'use client';

import { motion } from 'framer-motion';
import { ShoppingBasket, Cake, Pill, ShoppingBag, Home, Apple, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { BUSINESS_CATEGORIES } from '@/lib/constants';

const ICON_MAP = { ShoppingBasket, Cake, Pill, ShoppingBag, Home, Apple };

// Color themes for each category card
const COLOR_THEMES = [
  { bg: 'from-primary/10 to-primary/5', icon: 'bg-primary text-on-primary', accent: 'bg-primary' },
  { bg: 'from-tertiary/10 to-tertiary/5', icon: 'bg-tertiary text-on-tertiary', accent: 'bg-tertiary' },
  { bg: 'from-primary/10 to-secondary/10', icon: 'bg-primary-container text-on-primary-container', accent: 'bg-primary-container' },
  { bg: 'from-secondary/15 to-secondary/5', icon: 'bg-secondary text-on-secondary', accent: 'bg-secondary' },
  { bg: 'from-tertiary/10 to-primary/5', icon: 'bg-tertiary-container text-on-tertiary-container', accent: 'bg-tertiary-container' },
  { bg: 'from-primary/15 to-primary/5', icon: 'bg-primary text-on-primary', accent: 'bg-primary' },
];

export function BusinessCategories() {
  return (
    <section id="categories" className="py-20 md:py-28 bg-background">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            Built for every local business
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 text-balance">
            One platform, endless possibilities
          </h2>
          <p className="text-on-surface-variant text-lg">
            Whether you sell groceries, fresh bakes, medicines, or clothing — Groovia adapts to how your business runs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BUSINESS_CATEGORIES.map((cat, i) => {
            const Icon = ICON_MAP[cat.icon as keyof typeof ICON_MAP];
            const theme = COLOR_THEMES[i % COLOR_THEMES.length];
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative overflow-hidden rounded-3xl bg-white border border-outline-variant hover:border-primary hover:shadow-elevation-2 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Illustrated background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${theme.bg} opacity-60`} />

                {/* Decorative circles */}
                <div className={`absolute -top-8 -right-8 w-32 h-32 rounded-full ${theme.accent} opacity-10`} />
                <div className={`absolute -bottom-6 -left-6 w-24 h-24 rounded-full ${theme.accent} opacity-10`} />

                <div className="relative p-8">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 6, scale: 1.1 }}
                    className={`w-16 h-16 rounded-2xl ${theme.icon} flex items-center justify-center mb-6 shadow-elevation-2`}
                  >
                    <Icon size={28} />
                  </motion.div>

                  {/* Content */}
                  <h3 className="font-display text-xl md:text-2xl font-semibold mb-2">{cat.name}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-5">
                    {cat.description}
                  </p>

                  {/* Learn more link */}
                  <div className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowRight size={14} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View all link */}
        <div className="text-center mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            Don&apos;t see your business? Talk to us <ArrowRight size={16} />
          </Link>
        </div>
      </Container>
    </section>
  );
}