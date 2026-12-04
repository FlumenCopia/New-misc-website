import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { getServices, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema, getFaqSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Misc Audible Audio Studio Trivandrum | MiscArchive',
  description:
    'Thiruvananthapuram audio production studio for podcasts, audiobooks, voiceovers, mixing, sound design & sonic branding across Kerala & India.',
  path: '/services/miscaudibles',
  keywords: 'Misc Audible, Audio Production Thiruvananthapuram, Podcast Studio Trivandrum, Sonic Branding Kerala India',
});

export default async function MiscAudiblesPage() {
  const [service, settings, services] = await Promise.all([
    getUnifiedService('miscaudibles'),
    getSettings(),
    getServices(true),
  ]);

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/services/miscaudibles' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Misc Audible', url: '/services/miscaudibles' }])} />
      <JsonLd data={getServiceSchema({ name: 'Audio Production & Sound Design (Misc Audible)', description: metadata.description, url: '/services/miscaudibles', serviceType: 'Audio Production' })} />
      <JsonLd data={getFaqSchema(service?.faqs, '/services/miscaudibles')} />
      <Header settings={settings} services={services} />
      <CommonServiceTemplate service={service} slug="miscaudibles" />
      <FooterSection settings={settings} />
    </div>
  );
}
