import { Mail, Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SITE_CONFIG } from '@/lib/constants';

const METHODS = [
  {
    icon: Mail,
    label: 'Contact form',
    value: 'Tell us about your shop',
    href: '#contact-form',
    description: 'Send a demo request or ask the team a question.',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: SITE_CONFIG.phone,
    href: `tel:${SITE_CONFIG.phoneRaw}`,
    description: 'Call the Groovia team directly.',
  },
];

export function ContactMethods() {
  return (
    <section className="bg-white py-14 md:py-16">
      <Container>
        <div className="mx-auto mb-9 max-w-2xl text-center">
          <h2 className="mb-3 font-display text-2xl font-semibold tracking-tight text-on-background md:text-3xl">
            Choose how to reach us.
          </h2>
          <p className="text-on-surface-variant">Use the form or call us directly.</p>
        </div>
        <div className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2">
          {METHODS.map((method) => {
            const Icon = method.icon;
            return (
              <a
                key={method.label}
                href={method.href}
                className="group block min-h-36 border border-outline-variant bg-white p-6 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:bg-surface-container-low"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-surface-container-low text-primary">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-on-surface">{method.label}</span>
                </div>
                <p className="mb-1 font-medium text-primary">{method.value}</p>
                <p className="text-sm leading-relaxed text-on-surface-variant">{method.description}</p>
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
