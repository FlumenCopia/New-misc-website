import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CareerContent from '@/components/career/CareerContent';
import JsonLd from '@/components/common/JsonLd';
import { getCareers, getSettings, getServices } from "@/lib/api";
import { buildMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildMetadata({
  title: 'Careers at MiscArchive | Digital Marketing Jobs in Thiruvananthapuram',
  description:
    'Explore digital marketing, SEO, content, design, and software career openings at MiscArchive in Thiruvananthapuram (Trivandrum), Kerala. Apply online today.',
  path: '/career',
  keywords: 'Digital Marketing Jobs Thiruvananthapuram, MiscArchive Careers, Trivandrum Agency Jobs',
});

export default async function page() {
  const [careers, settings, services] = await Promise.all([
    getCareers(),
    getSettings(),
    getServices(true),
  ]);

  return (
    <div>
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Careers', url: '/career' }])} />
      <Header settings={settings} services={services} />
      <CareerContent initialCareers={careers} />
      <FooterSection settings={settings} />
    </div>
  );
}
