import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import ContactContent from '@/components/contact/ContactContent';
import JsonLd from '@/components/common/JsonLd';
import { getSettings } from "@/lib/api";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Contact MiscArchive | Digital Marketing, Web & Mobile App Agency in Thiruvananthapuram',
  description:
    'Get in touch with MiscArchive in Kanjirampara, Thiruvananthapuram (Trivandrum), Kerala for SEO, social media marketing, Google Ads, custom websites & mobile app development across India.',
  path: '/contact',
  keywords: 'Contact MiscArchive, Digital Marketing Agency Thiruvananthapuram, Web & Mobile App Development Kerala India',
});

export default async function page() {
  const settings = await getSettings();

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/contact', type: 'ContactPage' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Contact', url: '/contact' }])} />
      <Header settings={settings} />
      <ContactContent initialSettings={settings} />
      <FooterSection settings={settings} />
    </div>
  );
}
