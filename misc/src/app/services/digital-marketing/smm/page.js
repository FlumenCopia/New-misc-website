import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { buildMetadata, getBreadcrumbSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Social Media Marketing Agency in Thiruvananthapuram (SMM) | Kerala | MiscArchive',
  description:
    'Build brand authority and convert followers into customers with strategic Instagram, LinkedIn, Facebook & Meta Ads social media marketing in Thiruvananthapuram, Kerala, and India.',
  path: '/services/digital-marketing/smm',
  keywords: 'Social Media Marketing Agency in Trivandrum, SMM Agency Thiruvananthapuram, Meta Ads Kerala India',
});

export default async function SmmPage() {
  const service = await getUnifiedService('smm');

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/services/digital-marketing/smm' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Digital Marketing', url: '/services/digital-marketing' }, { name: 'SMM', url: '/services/digital-marketing/smm' }])} />
      <JsonLd data={getServiceSchema({ name: 'Social Media Marketing (SMM) in Thiruvananthapuram', description: metadata.description, url: '/services/digital-marketing/smm', serviceType: 'Social Media Marketing' })} />
      <Header />
      <CommonServiceTemplate
        service={service}
        slug="smm"
        isSubService={true}
        parentService={{ title: 'Digital Marketing', route: '/services/digital-marketing' }}
      />
      <FooterSection />
    </div>
  );
}
