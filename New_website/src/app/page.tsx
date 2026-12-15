import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';
import { Hero } from '@/components/sections/Hero';
import { FeaturesShowcase } from '@/components/sections/FeaturesShowcase';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { MiddleCTA } from '@/components/sections/MiddleCTA';
import { FAQPreview } from '@/components/sections/FAQPreview';
import { FinalCTA } from '@/components/sections/FinalCTA';

export const metadata: Metadata = createMetadata({
  title: 'Local Shop Storefront and Order Management',
  description:
    'Give customers a storefront link to browse your shop. Keep incoming order requests and product details organized in one dashboard with Groovia.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturesShowcase />
      <HowItWorks />
      <MiddleCTA />
      <FAQPreview />
      <FinalCTA />
    </>
  );
}
