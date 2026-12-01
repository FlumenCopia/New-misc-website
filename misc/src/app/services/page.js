import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import ServicesPage from '@/components/services/ServicesPage';
import JsonLd from '@/components/common/JsonLd';
import { getServices, getServiceBySlug, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema, getServiceSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Digital Marketing, SEO & Web Development Services in Thiruvananthapuram | MiscArchive',
  description:
    'Explore MiscArchive services in Thiruvananthapuram (Trivandrum): SEO, Google Ads (SEM), social media marketing, custom web development, graphic design & audio production.',
  path: '/services',
  keywords: 'Digital Marketing Services Thiruvananthapuram, SEO Services Trivandrum, Web Development Kerala',
});

export default async function page() {
  const [services, mainService, settings] = await Promise.all([
    getServices(true),
    getServiceBySlug('main-services'),
    getSettings(),
  ]);

  return (
    <div>
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }])} />
      <JsonLd data={getServiceSchema({ name: 'Digital Marketing & IT Solutions', description: 'End-to-end digital marketing, SEO, web engineering, and branding in Thiruvananthapuram.', url: '/services', serviceType: 'Digital Marketing Services' })} />
      <Header settings={settings} services={services} />
      <ServicesPage initialServices={services} initialMainService={mainService} />
      <FooterSection settings={settings} />
    </div>
  );
}
