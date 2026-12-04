import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { getServices, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema, getFaqSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Digital Marketing Services in Trivandrum | MiscArchive',
  description:
    'ROI-driven SEO, AEO, Google Ads & SMM services in Thiruvananthapuram serving Technopark, Kazhakootam, Kowdiar, Neyyattinkara, Kerala & India.',
  path: '/services/digital-marketing',
  keywords:
    'digital marketing services in trivandrum, digital marketing company in kerala, SEO AEO SMM Google Ads Thiruvananthapuram, MiscArchive',
});

export default async function DigitalMarketingPage() {
  const [service, settings, services] = await Promise.all([
    getUnifiedService('digital-marketing'),
    getSettings(),
    getServices(true),
  ]);

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/services/digital-marketing' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Digital Marketing', url: '/services/digital-marketing' }])} />
      <JsonLd data={getServiceSchema({ name: 'Digital Marketing Services in Thiruvananthapuram, Kerala & India', description: metadata.description, url: '/services/digital-marketing', serviceType: 'Digital Marketing Agency' })} />
      <JsonLd data={getFaqSchema(service?.faqs, '/services/digital-marketing')} />
      <Header settings={settings} services={services} />
      <main>
        <CommonServiceTemplate service={service} slug="digital-marketing" />
      </main>
      <FooterSection settings={settings} />
    </div>
  );
}
