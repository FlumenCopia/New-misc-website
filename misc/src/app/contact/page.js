import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import ContactContent from '@/components/contact/ContactContent';
import JsonLd from '@/components/common/JsonLd';
import { getSettings } from "@/lib/api";
import { buildMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Contact MiscArchive | Digital Marketing Agency in Thiruvananthapuram',
  description:
    'Get in touch with MiscArchive in Kanjirampara, Thiruvananthapuram (Trivandrum) for SEO, social media marketing, Google Ads, web development, or branding enquiries.',
  path: '/contact',
  keywords: 'Contact MiscArchive, Digital Marketing Agency Thiruvananthapuram, Trivandrum SEO Agency',
});

export default async function page() {
  const settings = await getSettings();

  return (
    <div>
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Contact', url: '/contact' }])} />
      <Header settings={settings} />
      <ContactContent initialSettings={settings} />
      <FooterSection settings={settings} />
    </div>
  );
}
