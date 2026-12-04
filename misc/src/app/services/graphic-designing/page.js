import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { getServices, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema, getFaqSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Graphic Design & Branding in Trivandrum | MiscArchive',
  description:
    'Custom brand identity, logos, packaging & digital campaign creatives crafted in Thiruvananthapuram (Trivandrum) for Kerala & Indian businesses.',
  path: '/services/graphic-designing',
  keywords: 'Graphic Design Agency Thiruvananthapuram, Branding Trivandrum, Logo Design Kerala India',
});

export default async function GraphicDesigningPage() {
  const [service, settings, services] = await Promise.all([
    getUnifiedService('graphic-designing'),
    getSettings(),
    getServices(true),
  ]);

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/services/graphic-designing' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Graphic Designing', url: '/services/graphic-designing' }])} />
      <JsonLd data={getServiceSchema({ name: 'Graphic Designing & Branding Services', description: metadata.description, url: '/services/graphic-designing', serviceType: 'Graphic Design & Branding' })} />
      <JsonLd data={getFaqSchema(service?.faqs, '/services/graphic-designing')} />
      <Header settings={settings} services={services} />
      <CommonServiceTemplate service={service} slug="graphic-designing" />
      <FooterSection settings={settings} />
    </div>
  );
}
