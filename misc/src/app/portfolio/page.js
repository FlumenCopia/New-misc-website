import React from 'react';
import Header from '@/components/common/Header';
import FooterSection from '@/components/common/Footer';
import JsonLd from '@/components/common/JsonLd';
import PortfolioContent from '@/components/portfolio/PortfolioContent';
import { FALLBACK_PORTFOLIO_PROJECTS } from '@/lib/portfolioData';
import { getProjects, getServices, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema, SITE_URL } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Portfolio & Work Highlights | MiscArchive',
  description:
    'Explore web platforms, cloud engineering, and digital marketing projects delivered by MiscArchive in Thiruvananthapuram, Kerala & India.',
  path: '/portfolio',
  keywords:
    'MiscArchive Portfolio, Web Development Projects Trivandrum, Digital Marketing Case Work Kerala',
});

export default async function PortfolioPage() {
  const [projects, settings, services] = await Promise.all([
    getProjects(),
    getSettings(),
    getServices(true),
  ]);

  const resolvedProjects =
    Array.isArray(projects) && projects.length > 0 ? projects : FALLBACK_PORTFOLIO_PROJECTS;

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'MiscArchive Portfolio Projects',
    itemListElement: resolvedProjects.map((p, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'CreativeWork',
        name: p.title,
        description: p.shortDescription || p.title,
        url: p.projectUrl && p.projectUrl.startsWith('http') ? p.projectUrl : `${SITE_URL}${p.projectUrl || '/portfolio'}`,
      },
    })),
  };

  const webPageSchema = {
    ...getWebPageSchema({
      title: metadata.title,
      description: metadata.description,
      url: '/portfolio',
      type: 'CollectionPage',
    }),
    relatedLink: 'https://miscarchiveportfolio.com/',
  };

  return (
    <div>
      <JsonLd data={webPageSchema} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Portfolio', url: '/portfolio' }])} />
      <JsonLd data={itemListSchema} />
      <Header settings={settings} services={services} />
      <PortfolioContent initialProjects={resolvedProjects} />
      <FooterSection settings={settings} />
    </div>
  );
}
