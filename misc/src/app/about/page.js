

import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import AboutUs from '@/components/about/About_about';
import AboutBanner from '@/components/about/AboutBanner';
import LogosSection from '@/components/home/Logo';
import JsonLd from '@/components/common/JsonLd';
import { getClientLogos, getServices, getSettings, getTeamMembers } from "@/lib/api";
import { buildMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'About MiscArchive | Digital Marketing & IT Agency in Thiruvananthapuram',
  description:
    'Meet the leadership and digital team behind MiscArchive in Kanjirampara, Thiruvananthapuram (Trivandrum), Kerala—specialists in SEO, SMM, Google Ads, and custom web development.',
  path: '/about',
  keywords: 'About MiscArchive, Digital Marketing Team Thiruvananthapuram, Trivandrum Marketing Agency',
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
        <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'About Us', url: '/about' }])} />
        <Header settings={initialSettings} services={initialServices} />
        <AboutBanner />
        <AboutUs initialTeam={initialTeam} />
        <LogosSection initialLogos={initialLogos} />
        <FooterSection settings={initialSettings} />
    </div>
  );
}
