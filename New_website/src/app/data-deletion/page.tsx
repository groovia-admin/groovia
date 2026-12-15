'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldAlert, Phone, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/constants';

export default function DataDeletionPage() {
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
        body: JSON.stringify({ ...formData, kind: 'deletion' }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitted(true);
      } else {
        setError('We could not submit your request. Please try again later.');
      }
    } catch {
      setError('We could not submit your request. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg mx-auto text-center bg-white rounded-3xl p-8 md:p-12 border border-outline-variant shadow-elevation-2"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="text-primary" size={40} />
            </div>
            <h1 className="font-display text-3xl font-semibold mb-4">Request Received</h1>
            <p className="text-on-surface-variant mb-2">
              Our team has received your data deletion request.
            </p>
            <p className="text-on-surface-variant mb-8">
              We will review your request and follow up after verifying your identity. Deletion
              requests are processed within <strong>30 days</strong>, subject to legal retention requirements.
            </p>
            <div className="space-y-3">
              <Button href="/" fullWidth size="lg">
                Return to Homepage
              </Button>
              <p className="text-sm text-on-surface-variant">
                Questions?{' '}
                <a
                  href="/contact"
                  className="text-primary hover:underline font-semibold"
                >
                  Contact us
                </a>
              </p>
            </div>
          </motion.div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-16 md:py-20">
      <Container>
        <div className="max-w-2xl mx-auto">
          {/* Back link */}
          <Link
            href="/privacy-policy"
            className="inline-flex min-h-11 items-center gap-2 px-3 text-sm text-on-surface-variant hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:text-primary transition-colors mb-6"
          >
            <ArrowLeft size={16} /> Back to Privacy Policy
          </Link>

          {/* Header */}
          <div className="mb-8">
            <h1 className="font-display text-3xl md:text-4xl font-semibold mb-3">
              Data Deletion Request
            </h1>
            <p className="text-on-surface-variant text-lg">
              Submit this form to permanently remove your account and personal data from Groovia.
            </p>
          </div>

          {/* Info box */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 mb-8">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <ShieldAlert size={18} className="text-primary" />
              Before you submit
            </h3>
            <ul className="text-sm text-on-surface-variant space-y-1.5 pl-6 list-disc">
              <li>We may contact you to verify your request</li>
              <li>Deletion is processed within 30 days from active systems</li>
              <li>Certain data may be retained for legal compliance (tax records, etc.)</li>
              <li>Deletion is <strong>permanent and cannot be undone</strong></li>
            </ul>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-outline-variant p-6 md:p-8 space-y-5"
          >
            <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
              <label htmlFor="deletion-website">Leave this field empty</label>
              <input id="deletion-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full h-11 px-4 rounded-lg border border-outline-variant bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                  Registered Phone *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full h-11 px-4 rounded-lg border border-outline-variant bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold mb-2">
                Registered Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full h-11 px-4 rounded-lg border border-outline-variant bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="user_type" className="block text-sm font-semibold mb-2">
                  I am a *
                </label>
                <select
                  id="user_type"
                  name="user_type"
                  required
                  className="w-full h-11 px-4 rounded-lg border border-outline-variant bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                >
                  <option value="Merchant/Shopkeeper">Merchant/Shopkeeper</option>
                  <option value="Customer">Customer</option>
                </select>
              </div>
              <div>
                <label htmlFor="request_type" className="block text-sm font-semibold mb-2">
                  Request Type *
                </label>
                <select
                  id="request_type"
                  name="request_type"
                  required
                  className="w-full h-11 px-4 rounded-lg border border-outline-variant bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                >
                  <option value="Full Account Deletion">Full Account Deletion</option>
                  <option value="Specific Data Removal">Specific Data Removal</option>
                  <option value="Marketing Data Only">Marketing Data Only</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="business_name" className="block text-sm font-semibold mb-2">
                Business/Shop Name (if applicable)
              </label>
              <input
                id="business_name"
                name="business_name"
                type="text"
                className="w-full h-11 px-4 rounded-lg border border-outline-variant bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
              />
            </div>

            <div>
              <label htmlFor="reason" className="block text-sm font-semibold mb-2">
                Reason for Deletion (Optional)
              </label>
              <textarea
                id="reason"
                name="reason"
                rows={4}
                placeholder="Tell us why you're leaving (helps us improve)"
                className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
              />
            </div>

            <div className="bg-tertiary/5 border border-tertiary/20 rounded-lg p-4 flex gap-3">
              <ShieldAlert className="text-tertiary shrink-0 mt-0.5" size={18} />
              <div>
                <p className="text-xs font-semibold text-tertiary uppercase tracking-wider mb-1">
                  Important Warning
                </p>
                <p className="text-sm text-on-surface">
                  Deletion is permanent. You will lose access to all order history, invoices, and
                  business data. This action cannot be reversed.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="confirm"
                name="confirm"
                required
                className="mt-1 w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary"
              />
              <label htmlFor="confirm" className="text-sm text-on-surface">
                I understand that this action is permanent, my data will be deleted according to
                the timeline specified, and certain data may be retained for legal compliance.
              </label>
            </div>

            {error && (
              <div className="bg-error/5 border border-error/20 rounded-lg p-4 text-sm text-error">
                {error}
              </div>
            )}

            <Button type="submit" fullWidth size="lg" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Deletion Request'}
            </Button>
          </form>

          {/* Alternative contact */}
          <div className="mt-8 text-center">
            <p className="text-sm text-on-surface-variant mb-3">
              Need help with your request?
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Contact us
              </a>
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <Phone size={14} /> {SITE_CONFIG.phone}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
