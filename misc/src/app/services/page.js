import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import ServicesPage from '@/components/services/ServicesPage';
import JsonLd from '@/components/common/JsonLd';
import { getServices, getServiceBySlug, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Digital Marketing, SEO, Web & Mobile App Development Services in Thiruvananthapuram, Kerala | MiscArchive',
  description:
    'Explore MiscArchive services across Thiruvananthapuram (Trivandrum), Kerala, and India: SEO, Google Ads (SEM), SMM, custom Next.js websites, Android & iOS mobile apps, and branding.',
  path: '/services',
  keywords:
    'Digital Marketing Services Thiruvananthapuram, SEO Company Trivandrum, Web & Mobile App Development Kerala India, Branding Agency',
});

export default async function page() {
  const [services, mainService, settings] = await Promise.all([
    getServices(true),
    getServiceBySlug('main-services'),
    getSettings(),
  ]);

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/services' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }])} />
      <JsonLd data={getServiceSchema({ name: 'Digital Marketing, Web & Mobile App Development', description: metadata.description, url: '/services', serviceType: 'Digital Marketing and Software Development' })} />
      <Header settings={settings} services={services} />
      <ServicesPage initialServices={services} initialMainService={mainService} />
      <FooterSection settings={settings} />
    </div>
  );
}
