'use client';

import { ReactNode, useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, FileText, ArrowUp } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SITE_CONFIG } from '@/lib/constants';

interface Section {
  id: string;
  title: string;
}

interface LegalLayoutProps {
  title: string;
  description: string;
  effectiveDate: string;
  lastUpdated: string;
  sections: Section[];
  children: ReactNode;
}

export function LegalLayout({
  title,
  description,
  effectiveDate,
  lastUpdated,
  sections,
  children,
}: LegalLayoutProps) {
  const [activeSection, setActiveSection] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);

      const scrollPos = window.scrollY + 150;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <section className="border-b border-outline-variant bg-surface-container-low py-12 md:py-16">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
              <FileText size={14} /> Legal Document
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-semibold mb-4 text-balance">
              {title}
            </h1>
            <p className="text-on-surface-variant text-lg mb-6 max-w-2xl mx-auto">
              {description}
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-on-surface-variant">
              <div>
                <span className="font-semibold text-on-surface">Effective:</span> {effectiveDate}
              </div>
              <div>
                <span className="font-semibold text-on-surface">Last Updated:</span> {lastUpdated}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Table of Contents Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="bg-white rounded-2xl border border-outline-variant p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-4">
                Table of Contents
              </p>
              <nav>
                <ul className="space-y-1">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-all ${
                          activeSection === section.id
                            ? 'bg-primary/10 text-primary font-semibold'
                            : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
                        }`}
                      >
                        {activeSection === section.id && (
                          <ChevronRight size={14} className="flex-shrink-0" />
                        )}
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-6 pt-6 border-t border-outline-variant">
                <p className="text-xs text-on-surface-variant mb-3">Have questions?</p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2 transition-all"
                >
                  Contact us <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          </aside>

          {/* Content */}
          <article className="min-w-0">
            <div className="prose prose-lg max-w-none legal-content">
              {children}
            </div>

            {/* Contact Footer */}
            <div className="mt-16 p-6 md:p-8 bg-primary/5 rounded-2xl border border-primary/20">
              <h3 className="font-display text-xl font-semibold mb-3">Questions about this document?</h3>
              <p className="text-on-surface-variant mb-4">
                If you have any questions or concerns, please don&apos;t hesitate to reach out.
              </p>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-semibold">Contact:</span>{' '}
                  <a href="/contact" className="text-primary hover:underline">Contact Groovia</a>
                </p>
                <p>
                  <span className="font-semibold">Phone:</span>{' '}
                  <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="text-primary hover:underline">
                    {SITE_CONFIG.phone}
                  </a>
                </p>
                <p>
                  <span className="font-semibold">Address:</span> {SITE_CONFIG.city}, {SITE_CONFIG.country}
                </p>
              </div>
            </div>
          </article>
        </div>
      </Container>

      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-primary text-on-primary shadow-elevation-3 flex items-center justify-center hover:scale-110 transition-transform z-40"
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
