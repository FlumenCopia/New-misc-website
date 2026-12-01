import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { buildMetadata, getBreadcrumbSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Best Digital Marketing Agency in Thiruvananthapuram, Kerala & India | MiscArchive',
  description:
    'Partner with MiscArchive—a full-service digital marketing agency in Thiruvananthapuram (Trivandrum) serving Technopark, Kazhakootam, Kowdiar, Neyyattinkara, Kerala & India with SEO, AEO, Google Ads & SMM.',
  path: '/services/digital-marketing',
  keywords:
    'best digital marketing agency in thiruvananthapuram, digital marketing company in trivandrum, digital marketing agency in kerala, digital marketing agency india, SEO AEO SMM Google Ads, MiscArchive',
});

export default async function DigitalMarketingPage() {
  const service = await getUnifiedService('digital-marketing');

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/services/digital-marketing' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Digital Marketing', url: '/services/digital-marketing' }])} />
      <JsonLd data={getServiceSchema({ name: 'Digital Marketing Services in Thiruvananthapuram, Kerala & India', description: metadata.description, url: '/services/digital-marketing', serviceType: 'Digital Marketing Agency' })} />
      <Header />
      <main>
        <CommonServiceTemplate service={service} slug="digital-marketing" />
      </main>
      <FooterSection />
    </div>
  );
}
