import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { buildMetadata, getBreadcrumbSchema, getServiceSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Misc Audible | Audio Production & Sound Design in Thiruvananthapuram | MiscArchive',
  description:
    'Misc Audible is a Thiruvananthapuram, Kerala audio production studio specializing in podcasts, audiobook narration, sound design, and sonic branding.',
  path: '/services/miscaudibles',
  keywords: 'Misc Audible, Audio Production Thiruvananthapuram, Podcast Studio Trivandrum, Sonic Branding Kerala',
});

export default async function MiscAudiblesPage() {
  const service = await getUnifiedService('miscaudibles');

  return (
    <div>
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Misc Audible', url: '/services/miscaudibles' }])} />
      <JsonLd data={getServiceSchema({ name: 'Audio Production & Sound Design (Misc Audible)', description: metadata.description, url: '/services/miscaudibles', serviceType: 'Audio Production' })} />
      <Header />
      <CommonServiceTemplate service={service} slug="miscaudibles" />
      <FooterSection />
    </div>
  );
}
