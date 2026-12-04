import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { getServices, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema, getFaqSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Google Ads & PPC Agency in Trivandrum | MiscArchive',
  description:
    'Drive qualified leads & maximize ROAS with targeted Google Ads & Search Engine Marketing (SEM) managed in Thiruvananthapuram for Kerala & India.',
  path: '/services/digital-marketing/sem',
  keywords: 'Google Ads Agency in Trivandrum, PPC Agency Thiruvananthapuram, SEM Services Kerala India',
});

export default async function SemPage() {
  const [service, settings, services] = await Promise.all([
    getUnifiedService('sem'),
    getSettings(),
    getServices(true),
  ]);

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/services/digital-marketing/sem' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Digital Marketing', url: '/services/digital-marketing' }, { name: 'SEM', url: '/services/digital-marketing/sem' }])} />
      <JsonLd data={getServiceSchema({ name: 'Search Engine Marketing (SEM) & PPC Advertising', description: metadata.description, url: '/services/digital-marketing/sem', serviceType: 'PPC & Google Ads Management' })} />
      <JsonLd data={getFaqSchema(service?.faqs, '/services/digital-marketing/sem')} />
      <Header settings={settings} services={services} />
      <CommonServiceTemplate
        service={service}
        slug="sem"
        isSubService={true}
        parentService={{ title: 'Digital Marketing', route: '/services/digital-marketing' }}
      />
      <FooterSection settings={settings} />
    </div>
  );
}
