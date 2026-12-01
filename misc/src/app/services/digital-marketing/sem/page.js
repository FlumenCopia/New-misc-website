import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { buildMetadata, getBreadcrumbSchema, getServiceSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Google Ads & PPC Agency in Thiruvananthapuram (SEM) | MiscArchive',
  description:
    'Drive instant qualified leads and maximize ROAS with targeted Google Ads & Search Engine Marketing (SEM) campaigns managed in Thiruvananthapuram by MiscArchive.',
  path: '/services/digital-marketing/sem',
  keywords: 'Google Ads Agency Thiruvananthapuram, PPC Trivandrum, SEM Services Kerala, Performance Marketing',
});

export default async function SemPage() {
  const service = await getUnifiedService('sem');

  return (
    <div>
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Digital Marketing', url: '/services/digital-marketing' }, { name: 'SEM', url: '/services/digital-marketing/sem' }])} />
      <JsonLd data={getServiceSchema({ name: 'Search Engine Marketing (SEM) & PPC Advertising', description: metadata.description, url: '/services/digital-marketing/sem', serviceType: 'PPC & Google Ads Management' })} />
      <Header />
      <CommonServiceTemplate
        service={service}
        slug="sem"
        isSubService={true}
        parentService={{ title: 'Digital Marketing', route: '/services/digital-marketing' }}
      />
      <FooterSection />
    </div>
  );
}
