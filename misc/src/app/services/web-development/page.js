import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { getServices, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema, getFaqSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Website Development Company in Trivandrum | MiscArchive',
  description:
    'Custom Next.js, React & e-commerce websites plus Flutter/React Native apps built in Thiruvananthapuram for Technopark, Kerala & Indian brands.',
  path: '/services/web-development',
  keywords:
    'website development company in trivandrum, web development thiruvananthapuram, Next.js web agency kerala india, e-commerce development trivandrum',
});

export default async function WebDevelopmentPage() {
  const [service, settings, services] = await Promise.all([
    getUnifiedService('web-development'),
    getSettings(),
    getServices(true),
  ]);

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/services/web-development' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Web & Mobile App Development', url: '/services/web-development' }])} />
      <JsonLd data={getServiceSchema({ name: 'Website & Mobile App Development in Thiruvananthapuram, Kerala & India', description: metadata.description, url: '/services/web-development', serviceType: 'Web and Mobile App Development' })} />
      <JsonLd data={getFaqSchema(service?.faqs, '/services/web-development')} />
      <Header settings={settings} services={services} />
      <main>
        <CommonServiceTemplate service={service} slug="web-development" />
      </main>
      <FooterSection settings={settings} />
    </div>
  );
}
