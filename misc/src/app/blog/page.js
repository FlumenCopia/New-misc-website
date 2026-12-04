import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import BlogContent from '@/components/blog/BlogContent';
import JsonLd from '@/components/common/JsonLd';
import { getAllBlogs, getSettings, getServices } from "@/lib/api";
import { isConsolidatedBlogSlug } from "@/lib/blogsData";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'SEO, Digital Marketing & App Dev Blog | MiscArchive',
  description:
    'Actionable playbooks on SEO, AEO, GEO, Google Ads, social media & Next.js web/app engineering from MiscArchive Thiruvananthapuram.',
  path: '/blog',
  keywords: 'Digital Marketing Blog Kerala, SEO Tips Thiruvananthapuram, Mobile App & Web Dev Blog India, MiscArchive',
});

export default async function page() {
  const [blogs, settings, services] = await Promise.all([
    getAllBlogs({ status: 'published', maxPages: 10 }),
    getSettings(),
    getServices(true),
  ]);
  const visibleBlogs = Array.isArray(blogs)
    ? blogs.filter((b) => b?.slug && !isConsolidatedBlogSlug(b.slug))
    : blogs;

  return (
    <div>
      <JsonLd data={getWebPageSchema({ title: metadata.title, description: metadata.description, url: '/blog', type: 'CollectionPage' })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }])} />
      <Header settings={settings} services={services} />
      <BlogContent initialBlogs={visibleBlogs} />
      <FooterSection settings={settings} />
    </div>
  );
}
