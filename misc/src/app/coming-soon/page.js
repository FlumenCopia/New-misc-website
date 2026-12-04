import React from 'react';
import Header from '@/components/common/Header';
import FooterSection from '@/components/common/Footer';
import ComingSoon from '@/components/common/ComingSoon';
import { getServices, getSettings } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Coming Soon | MiscArchive Thiruvananthapuram',
  description:
    'Upcoming digital marketing, web development, and creative solutions from MiscArchive in Thiruvananthapuram, Kerala.',
  path: '/coming-soon',
  noIndex: true,
});

export default async function page() {
  const [settings, services] = await Promise.all([getSettings(), getServices(true)]);
  return (
    <div>
      <Header settings={settings} services={services} />
      <ComingSoon />
      <FooterSection settings={settings} />
    </div>
  );
}
