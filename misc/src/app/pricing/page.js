import React from 'react';
import Header from '@/components/common/Header';
import FooterSection from '@/components/common/Footer';
import JsonLd from '@/components/common/JsonLd';
import PricingContent from '@/components/pricing/PricingContent';
import { getServices, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema, SITE_URL } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Digital Marketing & Growth Pricing | MiscArchive',
  description:
    'Explore Foundation, Growth, Strategic Presence, Authority Builder & Ecosystem Growth digital marketing packages by MiscArchive Thiruvananthapuram.',
  path: '/pricing',
  keywords:
    'Digital Marketing Pricing Trivandrum, Social Media Packages Kerala, Growth Retainers India, MiscArchive Packages',
});

export default async function PricingPage() {
  const [settings, services] = await Promise.all([
    getSettings(),
    getServices(true),
  ]);

  const offerCatalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'MiscArchive Digital Marketing & Growth Packages',
    url: `${SITE_URL}/pricing`,
    sameAs: 'https://miscarchiveportfolio.com/#pricing',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Foundation Plan',
        price: '17000',
        priceCurrency: 'INR',
        itemOffered: { '@type': 'Service', name: 'Foundation Digital Marketing & Social Retainer', url: `${SITE_URL}/services/digital-marketing` },
      },
      {
        '@type': 'Offer',
        name: 'Growth Plan',
        price: '25000',
        priceCurrency: 'INR',
        itemOffered: { '@type': 'Service', name: 'Growth Digital Marketing & GMB Retainer', url: `${SITE_URL}/services/digital-marketing` },
      },
      {
        '@type': 'Offer',
        name: 'Strategic Presence Plan',
        price: '30000',
        priceCurrency: 'INR',
        itemOffered: { '@type': 'Service', name: 'Strategic Presence & Local SEO Retainer', url: `${SITE_URL}/services/digital-marketing/seo` },
      },
      {
        '@type': 'Offer',
        name: 'Authority Builder Plan',
        price: '38000',
        priceCurrency: 'INR',
        itemOffered: { '@type': 'Service', name: 'Authority Builder Narrative & Growth Plan', url: `${SITE_URL}/services/digital-marketing` },
      },
      {
        '@type': 'Offer',
        name: 'Ecosystem Growth Plan',
        price: '50000',
        priceCurrency: 'INR',
        itemOffered: { '@type': 'Service', name: 'Ecosystem Growth Full-Funnel Retainer', url: `${SITE_URL}/services/digital-marketing` },
      },
    ],
  };

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/pricing' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Pricing', url: '/pricing' }])} />
      <JsonLd data={offerCatalogSchema} />
      <Header settings={settings} services={services} />
      <PricingContent />
      <FooterSection settings={settings} />
    </div>
  );
}
