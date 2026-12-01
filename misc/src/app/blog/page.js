import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import BlogContent from '@/components/blog/BlogContent';
import JsonLd from '@/components/common/JsonLd';
import { getBlogs, getSettings, getServices } from "@/lib/api";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Digital Marketing, SEO, Web & Mobile App Blog | MiscArchive Thiruvananthapuram',
  description:
    'Read expert guides from MiscArchive Thiruvananthapuram on SEO, Answer Engine Optimization (AEO), Google Ads, social media growth, and web & mobile app development in Kerala and India.',
  path: '/blog',
  keywords: 'Digital Marketing Blog Kerala, SEO Tips Thiruvananthapuram, Mobile App & Web Dev Blog India, MiscArchive',
});

export default async function page() {
  const [blogs, settings, services] = await Promise.all([
    getBlogs({ limit: 100 }),
    getSettings(),
    getServices(true),
  ]);

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/blog', type: 'CollectionPage' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }])} />
      <Header settings={settings} services={services} />
      <BlogContent initialBlogs={blogs} />
      <FooterSection settings={settings} />
    </div>
  );
}
