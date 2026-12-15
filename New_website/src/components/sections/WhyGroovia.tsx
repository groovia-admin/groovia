'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
  Sparkles,
  Layers,
  MessageCircle,
  Check,
  Clock,
  Zap,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { WHY_GROOVIA_TABS } from '@/lib/home-data';

const ICON_MAP = { Sparkles, Layers, MessageCircle };

// Photos for each tab
const TAB_VISUALS = [
  {
    // Simple
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80',
    overlay: {
      icon: Clock,
      title: 'Setup Progress',
      metric: '87%',
      subtitle: 'Almost done!',
      color: 'primary',
    },
  },
  {
    // All-in-One
    image: 'https://images.unsplash.com/photo-1522199755839-a2bacb67c546?auto=format&fit=crop&w=600&q=80',
    overlay: {
      icon: Layers,
      title: '6 Apps → 1',
      metric: 'Groovia',
      subtitle: 'Everything unified',
      color: 'primary',
    },
  },
  {
    // Familiar
    image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=600&q=80',
    overlay: {
      icon: Zap,
      title: 'Zero Learning Curve',
      metric: '100%',
      subtitle: 'Customer friendly',
      color: 'primary',
    },
  },
];

export function WhyGroovia() {
  const [activeTab, setActiveTab] = useState(0);
  const active = WHY_GROOVIA_TABS[activeTab];
  const ActiveIcon = ICON_MAP[active.icon as keyof typeof ICON_MAP];
  const visual = TAB_VISUALS[activeTab];
  const OverlayIcon = visual.overlay.icon;

  return (
    <section className="py-20 md:py-28 bg-background">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            The Groovia difference
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 text-balance">
            One platform, built for how you actually work
          </h2>
          <p className="text-on-surface-variant text-lg">
            No jargon. No complex setup. No commissions on every sale. Just the tools you need — in the way that fits your business.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10">
          {WHY_GROOVIA_TABS.map((tab, i) => {
            const Icon = ICON_MAP[tab.icon as keyof typeof ICON_MAP];
            const isActive = activeTab === i;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(i)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-glow-primary'
                    : 'bg-white text-on-surface border border-outline-variant hover:border-primary'
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl border border-outline-variant p-8 md:p-12 shadow-elevation-2"
          >
            <div className="grid md:grid-cols-2 gap-10 items-center">
              {/* Left: Content */}
              <div>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <ActiveIcon size={26} />
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-semibold mb-4">
                  {active.title}
                </h3>
                <p className="text-on-surface-variant leading-relaxed mb-6">
                  {active.description}
                </p>
                <ul className="space-y-3">
                  {active.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check size={12} className="text-primary" />
                      </div>
                      <span className="text-sm text-on-surface">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: Real photo with animated overlay */}
              <div className="relative aspect-[4/5] max-w-sm mx-auto rounded-2xl overflow-hidden shadow-elevation-2">
                {/* Background photo */}
                <Image
                  src={visual.image}
                  alt={active.title}
                  fill
                  sizes="(min-width: 768px) 384px, 90vw"
                  className="object-cover"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-on-background/70 via-on-background/20 to-transparent" />

                {/* Animated overlay card */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl shadow-elevation-3 p-4"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <OverlayIcon size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant">
                        {visual.overlay.title}
                      </p>
                      <p className="text-xs text-on-surface-variant">
                        {visual.overlay.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <p className="font-display text-2xl font-semibold gradient-text">
                      {visual.overlay.metric}
                    </p>
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-2 h-2 rounded-full bg-primary"
                    />
                  </div>
                </motion.div>

                {/* Small floating badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="absolute top-4 right-4 bg-primary text-on-primary px-3 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider shadow-elevation-2"
                >
                  Live
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}