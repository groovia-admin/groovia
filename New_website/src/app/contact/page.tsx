import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';
import { ContactHero } from '@/components/sections/ContactHero';
import { ContactFormSection } from '@/components/sections/ContactFormSection';
import { ContactMethods } from '@/components/sections/ContactMethods';
import { DemoCTA } from '@/components/sections/DemoCTA';

export const metadata: Metadata = createMetadata({
  title: 'Contact Us',
  description:
    'Get in touch with Groovia to discuss your local business and request a product walkthrough.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactFormSection />
      <ContactMethods />
      <DemoCTA />
    </>
  );
}
