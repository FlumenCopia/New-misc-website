import FooterSection from '@/components/common/Footer';
import Header from '@/components/common/Header';
import TermsSection from '@/components/terms/TermsSection';
import JsonLd from '@/components/common/JsonLd';
import { getServices, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema } from '@/lib/seo';
import React from 'react';

export const metadata = buildMetadata({
  title: 'Terms and Conditions | MiscArchive Thiruvananthapuram',
  description:
    'Review the Terms and Conditions governing digital marketing, SEO, web development, and creative agency services provided by MiscArchive.',
  path: '/terms-and-conditions',
});

async function page() {
  const [settings, services] = await Promise.all([getSettings(), getServices(true)]);
  return (
    <div>
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Terms & Conditions', url: '/terms-and-conditions' }])} />
      <Header settings={settings} services={services} />
      <TermsSection />
      <FooterSection settings={settings} />
    </div>
  );
}

export default page;