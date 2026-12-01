import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { buildMetadata, getBreadcrumbSchema, getServiceSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'SEO Company in Thiruvananthapuram | Search Engine Optimization | MiscArchive',
  description:
    'Rank #1 on Google and AI search with MiscArchive SEO & AEO services in Thiruvananthapuram (Trivandrum)—technical audits, local SEO, schema, and authority link building.',
  path: '/services/digital-marketing/seo',
  keywords: 'SEO Company Thiruvananthapuram, SEO Services Trivandrum, Local SEO Kerala, Technical SEO, AEO',
});

export default async function SeoPage() {
  const service = await getUnifiedService('seo');

  return (
    <div>
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Digital Marketing', url: '/services/digital-marketing' }, { name: 'SEO', url: '/services/digital-marketing/seo' }])} />
      <JsonLd data={getServiceSchema({ name: 'Search Engine Optimization (SEO) in Thiruvananthapuram', description: metadata.description, url: '/services/digital-marketing/seo', serviceType: 'SEO Services' })} />
      <Header />
      <CommonServiceTemplate
        service={service}
        slug="seo"
        isSubService={true}
        parentService={{ title: 'Digital Marketing', route: '/services/digital-marketing' }}
      />
      <FooterSection />
    </div>
  );
}
