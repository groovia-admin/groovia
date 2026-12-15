import Image from 'next/image';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/constants';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export function Logo({ className = '', width = 160, height = 44 }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center ${className}`}
      aria-label={`${SITE_CONFIG.name} home`}
    >
      <Image
        src="/logo/main-logo.png"
        alt={`${SITE_CONFIG.name} logo`}
        width={width}
        height={height}
        priority
        style={{
          width: 'auto',
          height: '40px',
          objectFit: 'contain',
        }}
      />
    </Link>
  );
}