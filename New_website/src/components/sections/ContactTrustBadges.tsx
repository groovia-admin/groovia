import { ShieldCheck, BadgeCheck, MapPin, Clock } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';

const BADGES = [
  {
    icon: ShieldCheck,
    label: 'Udyam Registered',
    subtext: 'MSME Verified',
  },
  {
    icon: BadgeCheck,
    label: 'Meta Verified',
    subtext: 'Business Partner',
  },
  {
    icon: MapPin,
    label: 'Ahmedabad',
    subtext: 'Made in India',
  },
  {
    icon: Clock,
    label: 'Same Day Response',
    subtext: 'Guaranteed',
  },
];

export function ContactTrustBadges() {
  return (
    <section className="py-16 md:py-20 bg-surface-container-low">
      <Container>
        <Reveal className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-sm text-on-surface-variant font-semibold">
              A company you can trust
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {BADGES.map((badge, i) => {
              const Icon = badge.icon;
              return (
                <Reveal
                  key={badge.label}
                  delay={i * 0.08}
                  scale={0.9}
                  className="bg-white rounded-2xl border border-outline-variant p-4 md:p-5 text-center hover:border-primary transition-colors"
                >
                  <div className="inline-flex w-10 h-10 rounded-full bg-primary/10 text-primary items-center justify-center mb-3">
                    <Icon size={18} />
                  </div>
                  <p className="font-display text-sm md:text-base font-semibold mb-1">
                    {badge.label}
                  </p>
                  <p className="text-xs text-on-surface-variant">{badge.subtext}</p>
                </Reveal>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
