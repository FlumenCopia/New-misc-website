import React from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/common/Header';
import FooterSection from '@/components/common/Footer';
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { buildMetadata, getBreadcrumbSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const service = await getUnifiedService(slug);

  if (!service) {
    return buildMetadata({
      title: 'Our Services | MiscArchive Thiruvananthapuram, Kerala',
      description: 'Explore tailored digital marketing, SEO, web & mobile app development, and design services from MiscArchive.',
      path: `/services/${slug || ''}`,
    });
  }

  return buildMetadata({
    title: `${service.title} in Thiruvananthapuram, Kerala | MiscArchive Services`,
    description: service.shortDescription,
    path: service.route || `/services/${slug}`,
    keywords: service.features ? service.features.join(', ') : service.title,
  });
}

export default async function ServiceDynamicPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const service = await getUnifiedService(slug);

  if (!service) {
    notFound();
  }

  const pageUrl = service.route || `/services/${slug}`;

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: `${service.title} | MiscArchive`, description: service.shortDescription, url: pageUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: service.title, url: pageUrl }])} />
      <JsonLd data={getServiceSchema({ name: service.title, description: service.shortDescription, url: pageUrl, serviceType: service.title })} />
      <Header />
      <CommonServiceTemplate service={service} slug={slug} />
      <FooterSection />
    </div>
  );
}
