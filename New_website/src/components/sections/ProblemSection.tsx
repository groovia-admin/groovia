'use client';

import { motion } from 'framer-motion';
import { FileX, TrendingDown, PackageX, ArrowDown } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { PAIN_POINTS } from '@/lib/home-data';

const ICON_MAP = { FileX, TrendingDown, PackageX };

export function ProblemSection() {
  return (
    <section className="py-20 md:py-28 bg-[#0a1f1c] text-white relative overflow-hidden">
      {/* Decorative teal glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary-fixed-dim/10 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-fixed-dim mb-3">
            The daily reality
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 text-balance">
            Running a local shop today is{' '}
            <span className="text-primary-fixed-dim">harder than ever</span>
          </h2>
          <p className="text-white/70 text-lg">
            You&apos;re doing everything right — but the tools you have are working against you.
            Sound familiar?
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PAIN_POINTS.map((pain, i) => {
            const Icon = ICON_MAP[pain.icon as keyof typeof ICON_MAP];
            return (
              <motion.div
                key={pain.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-primary-fixed-dim/20 hover:border-primary-fixed-dim/40 hover:bg-white/[0.07] transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-fixed-dim/15 text-primary-fixed-dim flex items-center justify-center mb-5">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 text-white">
                  {pain.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">{pain.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bridge statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col items-center gap-3">
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-12 h-12 rounded-full bg-primary/30 flex items-center justify-center"
            >
              <ArrowDown className="text-primary-fixed-dim" size={20} />
            </motion.div>
            <p className="text-lg text-white/90 font-semibold">
              <span className="text-primary-fixed-dim">There&apos;s a simpler way.</span>{' '}
              <span className="text-white/60 font-normal">Meet Groovia.</span>
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}