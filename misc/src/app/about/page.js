

import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import AboutUs from '@/components/about/About_about';
import AboutBanner from '@/components/about/AboutBanner';
import LogosSection from '@/components/home/Logo';
import JsonLd from '@/components/common/JsonLd';
import { getClientLogos, getServices, getSettings, getTeamMembers } from "@/lib/api";
import { buildMetadata, FALLBACK_TEAM_MEMBERS, getBreadcrumbSchema, getPersonSchemas, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'About MiscArchive | Digital Agency Thiruvananthapuram',
  description:
    'Meet the leadership, SEO strategists & engineers at MiscArchive in Kundamonbhagam, Peyad, Thiruvananthapuram serving Kerala and India with digital marketing & apps.',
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
  const resolvedTeam = Array.isArray(initialTeam) && initialTeam.length > 0 ? initialTeam : FALLBACK_TEAM_MEMBERS;

  return (
    <div>
        <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/about', type: 'AboutPage' })} />
        <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'About Us', url: '/about' }])} />
        <JsonLd data={getPersonSchemas(resolvedTeam, '/about')} />
        <Header settings={initialSettings} services={initialServices} />
        <AboutBanner />
        <AboutUs initialTeam={resolvedTeam} />
        <LogosSection initialLogos={initialLogos} />
        <FooterSection settings={initialSettings} />
    </div>
  );
}
