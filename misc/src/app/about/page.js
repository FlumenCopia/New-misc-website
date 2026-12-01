

import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import AboutUs from '@/components/about/About_about';
import AboutBanner from '@/components/about/AboutBanner';
import LogosSection from '@/components/home/Logo';
import JsonLd from '@/components/common/JsonLd';
import { getClientLogos, getServices, getSettings, getTeamMembers } from "@/lib/api";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'About MiscArchive | Digital Marketing, Web & Mobile App Agency in Thiruvananthapuram',
  description:
    'Meet the leadership, SEO strategists, and engineering team behind MiscArchive in Kanjirampara, Thiruvananthapuram (Trivandrum)—serving Kerala and India with digital marketing, websites & mobile apps.',
  path: '/about',
  keywords: 'About MiscArchive, Digital Marketing Team Thiruvananthapuram, Web & Mobile App Agency Kerala India',
});

export default async function page() {
  const [initialSettings, initialLogos, initialTeam, initialServices] = await Promise.all([
    getSettings(),
    getClientLogos(),
    getTeamMembers(),
    getServices(true),
  ]);

  return (
    <div>
        <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/about', type: 'AboutPage' })} />
        <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'About Us', url: '/about' }])} />
        <Header settings={initialSettings} services={initialServices} />
        <AboutBanner />
        <AboutUs initialTeam={initialTeam} />
        <LogosSection initialLogos={initialLogos} />
        <FooterSection settings={initialSettings} />
    </div>
  );
}
