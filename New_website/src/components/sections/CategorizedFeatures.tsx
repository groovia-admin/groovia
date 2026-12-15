'use client';

import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { FEATURE_CATEGORIES } from '@/lib/features-data';

export function CategorizedFeatures() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            At a glance
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 text-balance">
            A clearer view of your day-to-day work
          </h2>
          <p className="text-on-surface-variant text-lg">
            Groovia brings common shop tasks together, so your team can spend less time switching between tools.
          </p>
        </div>

        <div className="space-y-16 md:space-y-20">
          {FEATURE_CATEGORIES.map((category, catIndex) => {
            const CategoryIcon = (Icons as any)[category.icon];
            return (
              <motion.div
                key={category.id}
                id={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5 }}
                className="scroll-mt-24"
              >
                {/* Category Header */}
                <div className="text-center mb-10">
                  <div className="inline-flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                      <CategoryIcon size={22} />
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-semibold">
                      {category.name}
                    </h3>
                  </div>
                  <p className="text-on-surface-variant">{category.description}</p>
                </div>

                {/* Feature Cards Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                  {category.features.map((feature, i) => {
                    const Icon = (Icons as any)[feature.icon];
                    return (
                      <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                        whileHover={{ y: -4 }}
                        className="group bg-white rounded-2xl border border-outline-variant p-6 md:p-8 hover:border-primary hover:shadow-elevation-2 transition-all"
                      >
                        <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-on-primary transition-colors">
                          <Icon size={22} />
                        </div>
                        <h4 className="font-display text-xl font-semibold mb-3">
                          {feature.title}
                        </h4>
                        <p className="text-on-surface-variant text-sm leading-relaxed mb-5">
                          {feature.description}
                        </p>
                        <ul className="space-y-2">
                          {feature.benefits.map((benefit: string) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2 text-sm text-on-surface"
                            >
                              <Icons.Check
                                size={14}
                                className="text-primary flex-shrink-0 mt-0.5"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
