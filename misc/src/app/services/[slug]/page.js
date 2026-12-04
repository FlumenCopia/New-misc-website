import React from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/common/Header';
import FooterSection from '@/components/common/Footer';
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { getServices, getSettings } from '@/lib/api';
import { buildMetadata, getBreadcrumbSchema, getFaqSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const service = await getUnifiedService(slug);

  if (!service) {
    return buildMetadata({
      title: 'Service Not Found | MiscArchive',
      description: 'Explore digital marketing, SEO, web & mobile app development services from MiscArchive.',
      path: `/services/${slug || ''}`,
      noIndex: true,
    });
  }

  const candidateLong = `${service.title} in Trivandrum | MiscArchive`;
  const title = candidateLong.length <= 60 ? candidateLong : `${service.title} | MiscArchive`;
  const rawDesc = service.shortDescription || '';
  const description = rawDesc.length > 158 ? `${rawDesc.slice(0, 155).replace(/\s+\S*$/, '')}...` : rawDesc;

  return buildMetadata({
    title,
    description,
    path: service.route || `/services/${slug}`,
    keywords: service.features ? service.features.join(', ') : service.title,
  });
}

export default async function ServiceDynamicPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const [service, settings, services] = await Promise.all([
    getUnifiedService(slug),
    getSettings(),
    getServices(true),
  ]);

  if (!service) {
    notFound();
  }

  const pageUrl = service.route || `/services/${slug}`;

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: `${service.title} | MiscArchive`, description: service.shortDescription, url: pageUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: service.title, url: pageUrl }])} />
      <JsonLd data={getServiceSchema({ name: service.title, description: service.shortDescription, url: pageUrl, serviceType: service.title })} />
      <JsonLd data={getFaqSchema(service?.faqs, pageUrl)} />
      <Header settings={settings} services={services} />
      <CommonServiceTemplate service={service} slug={slug} />
      <FooterSection settings={settings} />
    </div>
  );
}
