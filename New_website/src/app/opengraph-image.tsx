import { ImageResponse } from 'next/og';
import { SITE_CONFIG } from '@/lib/constants';

export const runtime = 'edge';
export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          padding: '80px',
          backgroundColor: '#172724',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            marginBottom: 48,
          }}
        >
          <div
            style={{
              display: 'flex',
              width: 56,
              height: 56,
              borderRadius: 16,
              backgroundColor: '#e9f3ef',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 30,
              fontWeight: 600,
              color: '#17392f',
            }}
          >
            G
          </div>
          <div style={{ display: 'flex', fontSize: 34, fontWeight: 600, color: '#ffffff' }}>
            {SITE_CONFIG.name}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 60,
            fontWeight: 600,
            color: '#ffffff',
            lineHeight: 1.15,
            maxWidth: 900,
          }}
        >
          {SITE_CONFIG.tagline}
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 32,
            fontSize: 26,
            color: '#c9ded5',
            maxWidth: 850,
          }}
        >
          A storefront link and order dashboard for local shops.
        </div>
      </div>
    ),
    { ...size }
  );
}
