import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import ContactContent from '@/components/contact/ContactContent';
import JsonLd from '@/components/common/JsonLd';
import { getServices, getSettings } from "@/lib/api";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Contact MiscArchive | Digital Agency Thiruvananthapuram',
  description:
    'Contact MiscArchive in Kundamonbhagam, Peyad, Thiruvananthapuram for SEO, Google Ads, social media, custom websites & mobile app consultations.',
  path: '/contact',
  keywords: 'Contact MiscArchive, Digital Marketing Agency Thiruvananthapuram, Web & Mobile App Development Kerala India',
});

export default async function page() {
  const [settings, services] = await Promise.all([
    getSettings(),
    getServices(true),
  ]);

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/contact', type: 'ContactPage' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Contact', url: '/contact' }])} />
      <Header settings={settings} services={services} />
      <ContactContent initialSettings={settings} />
      <FooterSection settings={settings} />
    </div>
  );
}
