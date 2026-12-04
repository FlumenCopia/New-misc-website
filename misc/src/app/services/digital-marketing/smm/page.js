import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { getServices, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema, getFaqSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Social Media Marketing Agency Trivandrum | MiscArchive',
  description:
    'Build brand engagement & leads across Instagram, LinkedIn & Meta Ads with strategic social media marketing in Thiruvananthapuram, Kerala & India.',
  path: '/services/digital-marketing/smm',
  keywords: 'Social Media Marketing Agency in Trivandrum, SMM Agency Thiruvananthapuram, Meta Ads Kerala India',
});

export default async function SmmPage() {
  const [service, settings, services] = await Promise.all([
    getUnifiedService('smm'),
    getSettings(),
    getServices(true),
  ]);

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/services/digital-marketing/smm' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Digital Marketing', url: '/services/digital-marketing' }, { name: 'SMM', url: '/services/digital-marketing/smm' }])} />
      <JsonLd data={getServiceSchema({ name: 'Social Media Marketing (SMM) in Thiruvananthapuram', description: metadata.description, url: '/services/digital-marketing/smm', serviceType: 'Social Media Marketing' })} />
      <JsonLd data={getFaqSchema(service?.faqs, '/services/digital-marketing/smm')} />
      <Header settings={settings} services={services} />
      <CommonServiceTemplate
        service={service}
        slug="smm"
        isSubService={true}
        parentService={{ title: 'Digital Marketing', route: '/services/digital-marketing' }}
      />
      <FooterSection settings={settings} />
    </div>
  );
}
