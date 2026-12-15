import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';
import { AboutHero } from '@/components/sections/AboutHero';
import { WhatWeDo } from '@/components/sections/WhatWeDo';
import { MissionVision } from '@/components/sections/MissionVision';
import { CoreValues } from '@/components/sections/CoreValues';
import { FinalCTA } from '@/components/sections/FinalCTA';

export const metadata: Metadata = createMetadata({
  title: 'About Us',
  description:
    'Learn about Groovia and its storefront and order management tools for local businesses.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <WhatWeDo />
      <MissionVision />
      <CoreValues />
      <FinalCTA background="container" />
    </>
  );
}
