import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { buildMetadata, getBreadcrumbSchema, getServiceSchema, getFaqSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Digital Marketing Agency in Thiruvananthapuram & Trivandrum | MiscArchive',
  description:
    'Partner with MiscArchive—a results-driven digital marketing agency in Thiruvananthapuram (Trivandrum) offering SEO, AEO, Google Ads (SEM), social media marketing & email growth.',
  path: '/services/digital-marketing',
  keywords:
    'best digital marketing agency in thiruvananthapuram, digital marketing company in trivandrum, SEO thiruvananthapuram, performance marketing kerala, MiscArchive',
});

const dmFaqs = [
  {
    question: 'Why choose MiscArchive for digital marketing in Thiruvananthapuram?',
    answer:
      'MiscArchive combines local market expertise in Thiruvananthapuram (Trivandrum) with full-funnel execution across technical SEO, Answer Engine Optimization (AEO), Google Ads, Meta Ads, and conversion-focused web design.',
  },
  {
    question: 'What digital marketing services are included in your packages?',
    answer:
      'Our core offerings include Search Engine Optimization (SEO), Search Engine Marketing (SEM / Google Ads), Social Media Marketing (SMM), Email Marketing Automation, Analytics Attribution, and Landing Page Optimization.',
  },
];

export default async function DigitalMarketingPage() {
  const service = await getUnifiedService('digital-marketing');

  return (
    <div>
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Digital Marketing', url: '/services/digital-marketing' }])} />
      <JsonLd data={getServiceSchema({ name: 'Digital Marketing Services in Thiruvananthapuram', description: metadata.description, url: '/services/digital-marketing', serviceType: 'Digital Marketing Agency' })} />
      <JsonLd data={getFaqSchema(dmFaqs)} />
      <Header />
      <CommonServiceTemplate service={service} slug="digital-marketing" />
      <FooterSection />
    </div>
  );
}
