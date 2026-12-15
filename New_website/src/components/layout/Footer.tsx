'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowRight, Check } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { SITE_CONFIG, FOOTER_LINKS } from '@/lib/constants';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const [subscribeError, setSubscribeError] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const website = (new FormData(e.currentTarget as HTMLFormElement).get('website') || '').toString();

    setSubscribing(true);
    setSubscribeError(false);
    try {
      const response = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'newsletter', email, website }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Subscription failed');
    } catch {
      setSubscribeError(true);
      setSubscribing(false);
      return;
    }
    setSubscribed(true);
    setEmail('');
    setSubscribing(false);
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-white border-t border-outline-variant" role="contentinfo">
      <div className="max-w-container mx-auto px-4 md:px-8 pt-16 md:pt-20 pb-8">
        {/* Newsletter CTA */}
        <div className="mb-16 border border-outline-variant bg-surface-container-low p-7 md:p-10">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-2 font-display text-2xl font-semibold tracking-tight text-on-background md:text-3xl">
                Product news from Groovia
              </h3>
              <p className="text-sm text-on-surface-variant md:text-base">
                Get occasional product and business updates by email.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                <label htmlFor="newsletter-website">Leave this field empty</label>
                <input id="newsletter-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address"
                className="min-h-11 flex-1 rounded-md border border-outline-variant bg-white px-4 text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              />
              <button
                type="submit"
                disabled={subscribing || subscribed}
                className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-primary px-6 font-medium text-on-primary transition-colors hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:scale-[0.98]"
              >
                {subscribed ? (
                  <>
                    <Check size={18} /> Subscribed
                  </>
                ) : subscribing ? (
                  'Subscribing…'
                ) : (
                  <>
                    Subscribe <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
            <p aria-live="polite" className="text-xs text-on-surface-variant md:col-start-2">
              By subscribing, you agree to receive Groovia updates. See our{' '}
              <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                Privacy Policy
              </Link>.
            </p>
            {subscribeError && (
              <p role="alert" className="text-sm text-error md:col-start-2">
                We could not subscribe you right now. Please try again later.
              </p>
            )}
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2">
            <Logo />
            <p className="mt-5 text-sm text-on-surface-variant leading-relaxed max-w-sm">
              Share a storefront link with customers and manage incoming order requests and product details from one dashboard.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <a href="/contact" className="flex min-h-11 items-center gap-2 text-on-surface-variant hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors">
                <Mail size={16} className="text-primary" /> Contact us
              </a>
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="flex min-h-11 items-center gap-2 text-on-surface-variant hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors">
                <Phone size={16} className="text-primary" /> {SITE_CONFIG.phone}
              </a>
              <p className="flex items-center gap-2 text-on-surface-variant">
                <MapPin size={16} className="text-primary" /> {SITE_CONFIG.city}, {SITE_CONFIG.country}
              </p>
            </div>
          </div>

          <FooterColumn title="Product" links={FOOTER_LINKS.product} />
          <FooterColumn title="Company" links={FOOTER_LINKS.company} />
          <FooterColumn title="Resources" links={FOOTER_LINKS.resources} />
          <FooterColumn title="Legal" links={FOOTER_LINKS.legal} />
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-outline-variant flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-on-surface-variant text-center md:text-left">
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved. Made with care in India.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-on-background mb-4 uppercase tracking-wider">{title}</h4>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex min-h-11 items-center text-sm text-on-surface-variant transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:opacity-80"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
