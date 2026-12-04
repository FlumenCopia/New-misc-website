import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CareerContent from '@/components/career/CareerContent';
import JsonLd from '@/components/common/JsonLd';
import { getCareers, getSettings, getServices } from "@/lib/api";
import { buildMetadata, getBreadcrumbSchema, getJobPostingSchemas, getWebPageSchema } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildMetadata({
  title: 'Careers at MiscArchive | Digital Jobs Trivandrum',
  description:
    'Explore digital marketing, SEO, content, UI/UX design, web & mobile app developer career openings at MiscArchive in Thiruvananthapuram, Kerala.',
  path: '/career',
  keywords: 'Digital Marketing Jobs Thiruvananthapuram, Web & App Developer Jobs Trivandrum, MiscArchive Careers Kerala',
});

export default async function page() {
  const [careers, settings, services] = await Promise.all([
    getCareers(),
    getSettings(),
    getServices(true),
  ]);

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/career' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Careers', url: '/career' }])} />
      <JsonLd data={getJobPostingSchemas(careers)} />
      <Header settings={settings} services={services} />
      <CareerContent initialCareers={careers} />
      <FooterSection settings={settings} />
    </div>
  );
}
