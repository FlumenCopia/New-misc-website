import React from 'react';
import Link from 'next/link';
import Header from '@/components/common/Header';
import FooterSection from '@/components/common/Footer';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Page Not Found (404) | MiscArchive',
  description:
    'The page you are looking for could not be found. Explore MiscArchive digital marketing, SEO, web & mobile app development services in Thiruvananthapuram, Kerala.',
  path: '/404',
  noIndex: true,
});

export default function NotFound() {
  return (
    <div>
      <Header />
      <main
        style={{
          minHeight: '62vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '130px 24px 80px 24px',
          backgroundColor: '#ffffff',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '640px', width: '100%' }}>
          <p
            style={{
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#d97706',
              marginBottom: '12px',
            }}
          >
            404 • Page Not Found
          </p>
          <h1
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              color: '#0f172a',
              marginBottom: '16px',
              lineHeight: 1.15,
            }}
          >
            We couldn&apos;t find that page
          </h1>
          <p
            style={{
              fontSize: '1.05rem',
              color: '#475569',
              lineHeight: 1.7,
              marginBottom: '32px',
            }}
          >
            The link may have moved or expired. Explore our digital marketing, SEO, or web &amp; mobile app development services below.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
            <Link
              href="/"
              style={{
                backgroundColor: '#f5a623',
                color: '#0f172a',
                fontWeight: 700,
                padding: '12px 24px',
                borderRadius: '9999px',
                textDecoration: 'none',
              }}
            >
              Back to Home
            </Link>
            <Link
              href="/services/digital-marketing"
              style={{
                border: '1px solid #cbd5e1',
                color: '#0f172a',
                fontWeight: 600,
                padding: '12px 22px',
                borderRadius: '9999px',
                textDecoration: 'none',
              }}
            >
              Digital Marketing
            </Link>
            <Link
              href="/services/web-development"
              style={{
                border: '1px solid #cbd5e1',
                color: '#0f172a',
                fontWeight: 600,
                padding: '12px 22px',
                borderRadius: '9999px',
                textDecoration: 'none',
              }}
            >
              Web &amp; Mobile Apps
            </Link>
            <Link
              href="/contact"
              style={{
                border: '1px solid #cbd5e1',
                color: '#0f172a',
                fontWeight: 600,
                padding: '12px 22px',
                borderRadius: '9999px',
                textDecoration: 'none',
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
