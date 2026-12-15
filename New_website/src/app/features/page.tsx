import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';
import { FeaturesHero } from '@/components/sections/FeaturesHero';
import { FeaturedFeatures } from '@/components/sections/FeaturedFeatures';
import { FinalCTA } from '@/components/sections/FinalCTA';

export const metadata: Metadata = createMetadata({
  title: 'Features',
  description: 'An overview of tools for local shops to manage orders and day-to-day work.',
  path: '/features',
});

export default function FeaturesPage() {
  return (
    <>
      <FeaturesHero />
      <FeaturedFeatures />
      <FinalCTA background="container" />
    </>
  );
}
