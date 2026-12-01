import React from 'react';
import Header from '@/components/common/Header';
import FooterSection from '@/components/common/Footer';
import ComingSoon from '@/components/common/ComingSoon';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Coming Soon | MiscArchive Thiruvananthapuram',
  description:
    'Upcoming digital marketing, web development, and creative solutions from MiscArchive in Thiruvananthapuram, Kerala.',
  path: '/coming-soon',
  noIndex: true,
});

export default function page() {
  return (
    <div>
      <Header />
      <ComingSoon />
      <FooterSection />
    </div>
  );
}
