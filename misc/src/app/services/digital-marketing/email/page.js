import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import CommonServiceTemplate from '@/components/services/CommonServiceTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getUnifiedService } from '@/lib/servicesData';
import { buildMetadata, getBreadcrumbSchema, getServiceSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Email Marketing & Automation Services in Thiruvananthapuram | MiscArchive',
  description:
    'Turn leads into repeat customers with personalized email campaigns, lifecycle automation, and high-converting newsletters crafted by MiscArchive Thiruvananthapuram.',
  path: '/services/digital-marketing/email',
  keywords: 'Email Marketing Thiruvananthapuram, Drip Campaigns Kerala, Marketing Automation Trivandrum',
});

export default async function EmailMarketingPage() {
  const service = await getUnifiedService('email');

  return (
    <div>
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: 'Digital Marketing', url: '/services/digital-marketing' }, { name: 'Email Marketing', url: '/services/digital-marketing/email' }])} />
      <JsonLd data={getServiceSchema({ name: 'Email Marketing & Automation Services', description: metadata.description, url: '/services/digital-marketing/email', serviceType: 'Email Marketing' })} />
      <Header />
      <CommonServiceTemplate
        service={service}
        slug="email"
        isSubService={true}
        parentService={{ title: 'Digital Marketing', route: '/services/digital-marketing' }}
      />
      <FooterSection />
    </div>
  );
}
