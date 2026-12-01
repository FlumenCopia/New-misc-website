import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import BlogContent from '@/components/blog/BlogContent';
import JsonLd from '@/components/common/JsonLd';
import { getBlogs, getSettings, getServices } from "@/lib/api";
import { buildMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Digital Marketing, SEO & AI Search Insights Blog | MiscArchive',
  description:
    'Read expert guides from MiscArchive Thiruvananthapuram on SEO, Answer Engine Optimization (AEO), Google Ads, social media growth, and high-converting web design.',
  path: '/blog',
  keywords: 'Digital Marketing Blog Kerala, SEO Tips Thiruvananthapuram, AEO GEO Guide, MiscArchive Blog',
});

export default async function page() {
  const [blogs, settings, services] = await Promise.all([
    getBlogs({ limit: 100 }),
    getSettings(),
    getServices(true),
  ]);

  return (
    <div>
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }])} />
      <Header settings={settings} services={services} />
      <BlogContent initialBlogs={blogs} />
      <FooterSection settings={settings} />
    </div>
  );
}
