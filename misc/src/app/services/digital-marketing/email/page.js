import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { getServices, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema, getFaqSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Email Marketing & Automation Services | MiscArchive',
  description:
    'Convert leads into repeat buyers with lifecycle email automation, segmentation & newsletters built in Thiruvananthapuram for Kerala & Indian brands.',
  path: '/services/digital-marketing/email',
  keywords: 'Email Marketing Thiruvananthapuram, Drip Campaigns Kerala, Marketing Automation Trivandrum India',
});

export default async function EmailMarketingPage() {
  const [service, settings, services] = await Promise.all([
    getUnifiedService('email'),
    getSettings(),
    getServices(true),
  ]);

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/services/digital-marketing/email' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Digital Marketing', url: '/services/digital-marketing' }, { name: 'Email Marketing', url: '/services/digital-marketing/email' }])} />
      <JsonLd data={getServiceSchema({ name: 'Email Marketing & Automation Services', description: metadata.description, url: '/services/digital-marketing/email', serviceType: 'Email Marketing' })} />
      <JsonLd data={getFaqSchema(service?.faqs, '/services/digital-marketing/email')} />
      <Header settings={settings} services={services} />
      <CommonServiceTemplate
        service={service}
        slug="email"
        isSubService={true}
        parentService={{ title: 'Digital Marketing', route: '/services/digital-marketing' }}
      />
      <FooterSection settings={settings} />
    </div>
  );
}
