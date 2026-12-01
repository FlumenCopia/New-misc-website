import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { buildMetadata, getBreadcrumbSchema, getServiceSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Web Development Company in Thiruvananthapuram & Trivandrum | MiscArchive',
  description:
    'Looking for a custom web development company in Thiruvananthapuram (Trivandrum)? MiscArchive builds fast, SEO-optimized Next.js websites, e-commerce stores & web apps.',
  path: '/services/web-development',
  keywords: 'Web Development Company Thiruvananthapuram, Website Design Trivandrum, Next.js Agency Kerala',
});

export default async function WebDevelopmentPage() {
  const service = await getUnifiedService('web-development');

  return (
    <div>
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Web Development', url: '/services/web-development' }])} />
      <JsonLd data={getServiceSchema({ name: 'Web Development Services in Thiruvananthapuram', description: metadata.description, url: '/services/web-development', serviceType: 'Web Development' })} />
      <Header />
      <CommonServiceTemplate service={service} slug="web-development" />
      <FooterSection />
    </div>
  );
}
