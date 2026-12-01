import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { buildMetadata, getBreadcrumbSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Website & Mobile App Development Company in Thiruvananthapuram, Kerala | MiscArchive',
  description:
    'Build high-speed websites and Android/iOS mobile apps with MiscArchive in Thiruvananthapuram (Trivandrum)—serving Technopark, Kazhakootam, Kerala & India with Next.js, React Native, Flutter & E-commerce development.',
  path: '/services/web-development',
  keywords:
    'website development company in trivandrum, web development thiruvananthapuram, mobile app development company in thiruvananthapuram, android ios app development kerala india, Next.js React Native Flutter agency',
});

export default async function WebDevelopmentPage() {
  const service = await getUnifiedService('web-development');

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/services/web-development' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Web & Mobile App Development', url: '/services/web-development' }])} />
      <JsonLd data={getServiceSchema({ name: 'Website & Mobile App Development in Thiruvananthapuram, Kerala & India', description: metadata.description, url: '/services/web-development', serviceType: 'Web and Mobile App Development' })} />
      <Header />
      <main>
        <CommonServiceTemplate service={service} slug="web-development" />
      </main>
      <FooterSection />
    </div>
  );
}
