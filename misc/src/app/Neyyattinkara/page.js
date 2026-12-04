import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import Neyyattinkaratemplate from '@/components/Neyyattinkara/Neyyattinkaratemplate';
import NeyyattinkaraAbout from '@/components/Neyyattinkara/NeyyattinkaraAbout';
import ServicesNeyyattinkara from '@/components/Neyyattinkara/ServicesNeyyattinkara';
import WhyChoose from '@/components/Neyyattinkara/WhyChoose';
import ProcessSection from '@/components/Neyyattinkara/ProcessSection';
import WorkWith from '@/components/Neyyattinkara/WorkWith';
import JsonLd from '@/components/common/JsonLd';
import { getSettings, getPageBySlug, getServices } from "@/lib/api";
import { buildMetadata, getBreadcrumbSchema, getServiceSchema, getWebPageSchema } from '@/lib/seo';

export async function generateMetadata() {
  const page = await getPageBySlug('neyyattinkara');
  const rawTitle = page?.metaTitle || 'Digital Marketing & Web Agency Neyyattinkara | MiscArchive';
  const rawDesc =
    page?.metaDescription ||
    'Digital marketing, SEO, web & mobile app development in Neyyattinkara, Thiruvananthapuram—serving Balaramapuram, Vizhinjam, Nedumangad & South Kerala.';
  const title = rawTitle.length > 60 ? 'Digital Marketing & Web Agency Neyyattinkara | MiscArchive' : rawTitle;
  const description = rawDesc.length > 158 ? `${rawDesc.slice(0, 155).replace(/\s+\S*$/, '')}...` : rawDesc;

  return buildMetadata({
    title,
    description,
    path: '/Neyyattinkara',
    keywords:
      'Digital Marketing Neyyattinkara, SEO Neyyattinkara, Web & Mobile App Development South Thiruvananthapuram, Balaramapuram Poovar Parassala Nedumangad Kerala',
  });
}

export default async function NeyyattinkaraPage() {
  const [settings, pageData, services] = await Promise.all([
    getSettings(),
    getPageBySlug('neyyattinkara'),
    getServices(true),
  ]);

  // Section component mapping
  const componentMap = {
    hero: (key) => (
      <Neyyattinkaratemplate
        key={key}
        heroHeading={pageData?.heroHeading}
        heroSubheading={pageData?.heroSubheading}
      />
    ),
    about: (key) => <NeyyattinkaraAbout key={key} />,
    services: (key) => <ServicesNeyyattinkara key={key} />,
    whyChoose: (key) => <WhyChoose key={key} />,
    process: (key) => <ProcessSection key={key} />,
    whoWeWorkWith: (key) => <WorkWith key={key} />,
  };

  // If pageData has sections, sort and render enabled sections
  const sectionsToRender = pageData?.sections && Array.isArray(pageData.sections)
    ? [...pageData.sections]
        .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
        .filter((s) => s.isEnabled !== false)
    : null;

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: pageData?.metaTitle || 'Digital Marketing Agency in Neyyattinkara, Thiruvananthapuram', description: pageData?.metaDescription || 'Local SEO, social media marketing, web & mobile app development serving Neyyattinkara and South Thiruvananthapuram.', url: '/Neyyattinkara' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Neyyattinkara Hub', url: '/Neyyattinkara' }])} />
      <JsonLd data={getServiceSchema({ name: 'Digital Marketing & Creative Services in Neyyattinkara, Thiruvananthapuram', description: 'Local SEO, social media marketing, branding, and web development serving Neyyattinkara and South Thiruvananthapuram.', url: '/Neyyattinkara', serviceType: 'Digital Marketing Agency' })} />
      <Header settings={settings} services={services} />

      {sectionsToRender && sectionsToRender.length > 0 ? (
        sectionsToRender.map((sec, idx) => {
          const renderFn = componentMap[sec.sectionKey];
          return renderFn ? renderFn(sec.sectionKey || idx) : null;
        })
      ) : (
        /* Fallback default section sequence */
        <>
          <Neyyattinkaratemplate />
          <NeyyattinkaraAbout />
          <ServicesNeyyattinkara />
          <WhyChoose />
          <ProcessSection />
          <WorkWith />
        </>
      )}

      <FooterSection settings={settings} />
    </div>
  );
}
