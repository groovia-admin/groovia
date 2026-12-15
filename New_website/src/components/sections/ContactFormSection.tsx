'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Send, AlertCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

const BUSINESS_TYPES = [
  'Grocery & Kirana',
  'Restaurant & Café',
  'Bakeries & Sweets',
  'Pharmacies',
  'Retail & Boutique',
  'Home-based Business',
  'Fruit & Vegetable Vendor',
  'Other',
];

export function ContactFormSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const formData = Object.fromEntries(new FormData(e.currentTarget).entries());

    try {
      const response = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, kind: 'contact' }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitted(true);
        (e.target as HTMLFormElement).reset();
      } else {
        setError('We could not send your message. Please try again later.');
      }
    } catch {
      setError('We could not send your message. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <section className="py-16 md:py-20 bg-surface-container-low">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg mx-auto text-center bg-white rounded-3xl p-8 md:p-12 border border-outline-variant shadow-elevation-2"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="text-primary" size={40} />
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-semibold mb-4">
              Thanks for reaching out!
            </h2>
            <p className="text-on-surface-variant mb-6">
              We&apos;ve received your request. The Groovia team will review the details and contact
              you using the information you provided.
            </p>
            <Button href="/" variant="primary" fullWidth>
              Return to Homepage
            </Button>
          </motion.div>
        </Container>
      </section>
    );
  }

  return (
    <section id="contact-form" className="scroll-mt-24 py-16 md:py-20 bg-surface-container-low">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-white rounded-3xl border border-outline-variant shadow-elevation-1 p-8 md:p-10">
            <div className="mb-8 text-center">
              <h2 className="font-display text-2xl md:text-3xl font-semibold mb-2">
                Fill in your details
              </h2>
              <p className="text-on-surface-variant">
                We&apos;ll get in touch to schedule your demo.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              {/* Name & Phone Row */}
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2">
                    Your Name <span className="text-error">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Rajesh Kumar"
                    className="w-full h-11 px-4 rounded-lg border border-outline-variant bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                    Phone Number <span className="text-error">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    className="w-full h-11 px-4 rounded-lg border border-outline-variant bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2">
                  Email Address <span className="text-error">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full h-11 px-4 rounded-lg border border-outline-variant bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                />
              </div>

              {/* Business Type */}
              <div>
                <label htmlFor="business_type" className="block text-sm font-semibold mb-2">
                  Business Type <span className="text-error">*</span>
                </label>
                <select
                  id="business_type"
                  name="business_type"
                  required
                  defaultValue=""
                  className="w-full h-11 px-4 rounded-lg border border-outline-variant bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                >
                  <option value="" disabled>
                    Select your business type
                  </option>
                  {BUSINESS_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your business or any specific questions you have..."
                  className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
                />
              </div>

              {error && (
                <div role="alert" className="bg-error/5 border border-error/20 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="text-error flex-shrink-0 mt-0.5" size={18} />
                  <p className="text-sm text-error">{error}</p>
                </div>
              )}

              <Button
                type="submit"
                fullWidth
                size="lg"
                disabled={submitting}
                icon={<Send size={16} />}
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </Button>

              <p className="text-xs text-center text-on-surface-variant">
                By submitting, you ask Groovia to contact you about this enquiry. See our{' '}
                <a href="/privacy-policy" className="text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  Privacy Policy
                </a>
                for information about how we use your details.
              </p>
            </form>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
