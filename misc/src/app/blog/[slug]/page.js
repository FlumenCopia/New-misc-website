import React from 'react';
import { notFound } from 'next/navigation';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import Blogtitle from '@/components/blog/Blogtitle';
import CommonBlogTemplate from '@/components/blog/CommonBlogTemplate';
import JsonLd from '@/components/common/JsonLd';
import { getBlogBySlug, getSettings, getServices } from '@/lib/api';
import { buildBlogPageMetadata, buildMetadata, getBreadcrumbSchema, getBlogPostingSchema } from '@/lib/seo';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const blog = await getBlogBySlug(slug);
  if (!blog) {
    return buildMetadata({
      title: 'Article Not Found | MiscArchive',
      description: 'Explore digital marketing, SEO, web & mobile app articles on MiscArchive.',
      path: `/blog/${slug || ''}`,
      noIndex: true,
    });
  }
  return buildBlogPageMetadata(blog, slug);
}

export default async function DynamicBlogPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const [blog, settings, services] = await Promise.all([
    getBlogBySlug(slug),
    getSettings(),
    getServices(true),
  ]);

  if (!blog) {
    notFound();
  }

  const pageUrl = `/blog/${blog.slug || slug}`;

  return (
    <div>
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }, { name: blog.title, url: pageUrl }])} />
      <JsonLd data={getBlogPostingSchema({ title: blog.title, description: blog.seoDescription || blog.excerpt || blog.shortDescription, url: pageUrl, image: blog.featuredImage || blog.image, publishDate: blog.publishDate || blog.createdAt, dateModified: blog.updatedAt || blog.publishDate || blog.createdAt, author: blog.author, category: blog.category })} />
      <Header settings={settings} services={services} />
      <Blogtitle title={blog.title} />
      <CommonBlogTemplate slug={slug} initialBlog={blog} />
      <FooterSection settings={settings} />
    </div>
  );
}
