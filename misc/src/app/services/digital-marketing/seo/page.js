import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { getServices, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema, getFaqSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'SEO Company in Thiruvananthapuram & Kerala | MiscArchive',
  description:
    'Rank top on Google & AI search with technical SEO, Local SEO & AEO from MiscArchive in Thiruvananthapuram, serving Kerala & India.',
  path: '/services/digital-marketing/seo',
  keywords: 'SEO Company in Trivandrum, SEO Agency in Thiruvananthapuram, SEO Agency in Kerala, SEO India, Technical SEO AEO GEO',
});

export default async function SeoPage() {
  const [service, settings, services] = await Promise.all([
    getUnifiedService('seo'),
    getSettings(),
    getServices(true),
  ]);

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/services/digital-marketing/seo' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Digital Marketing', url: '/services/digital-marketing' }, { name: 'SEO', url: '/services/digital-marketing/seo' }])} />
      <JsonLd data={getServiceSchema({ name: 'Search Engine Optimization (SEO) in Thiruvananthapuram, Kerala & India', description: metadata.description, url: '/services/digital-marketing/seo', serviceType: 'SEO Services' })} />
      <JsonLd data={getFaqSchema(service?.faqs, '/services/digital-marketing/seo')} />
      <Header settings={settings} services={services} />
      <CommonServiceTemplate
        service={service}
        slug="seo"
        isSubService={true}
        parentService={{ title: 'Digital Marketing', route: '/services/digital-marketing' }}
      />
      <FooterSection settings={settings} />
    </div>
  );
}
