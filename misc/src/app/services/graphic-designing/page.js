import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { buildMetadata, getBreadcrumbSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Graphic Designing & Branding Agency in Thiruvananthapuram, Kerala | MiscArchive',
  description:
    'Stand out with custom brand identity, logo design, packaging, and digital campaign creatives crafted in Thiruvananthapuram (Trivandrum) for businesses across Kerala and India.',
  path: '/services/graphic-designing',
  keywords: 'Graphic Design Agency Thiruvananthapuram, Branding Trivandrum, Logo Design Kerala India',
});

export default async function GraphicDesigningPage() {
  const service = await getUnifiedService('graphic-designing');

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/services/graphic-designing' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Graphic Designing', url: '/services/graphic-designing' }])} />
      <JsonLd data={getServiceSchema({ name: 'Graphic Designing & Branding Services', description: metadata.description, url: '/services/graphic-designing', serviceType: 'Graphic Design & Branding' })} />
      <Header />
      <CommonServiceTemplate service={service} slug="graphic-designing" />
      <FooterSection />
    </div>
  );
}
