import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import Blogtitle from '@/components/blog/Blogtitle';
import CmsBlogArticle from '@/components/blog/CmsBlogArticle';
import OptimizeLandingPages from '@/components/blog/OptimizeLandingPages';
import { getBlogBySlug } from '@/lib/api';
import JsonLd from '@/components/common/JsonLd';
import { buildBlogPageMetadata, getBreadcrumbSchema, getBlogPostingSchema } from '@/lib/seo';

const SLUG = 'optimize-landing-pages';

export async function generateMetadata() {
    const blog = await getBlogBySlug(SLUG);
    return buildBlogPageMetadata(blog, SLUG, 'How to Optimize Landing Pages That Convert');
}

export default async function page() {
    const blog = await getBlogBySlug(SLUG);

    return (
                <div>
            <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }, { name: blog?.title || 'How to Optimize Landing Pages That Convert', url: `/blog/${SLUG}` }])} />
            <JsonLd data={getBlogPostingSchema({ title: blog?.title || 'How to Optimize Landing Pages That Convert', description: blog?.seoDescription || blog?.excerpt || blog?.shortDescription, url: `/blog/${SLUG}`, image: blog?.featuredImage || blog?.image, publishDate: blog?.publishDate || blog?.createdAt, dateModified: blog?.updatedAt || blog?.publishDate || blog?.createdAt, author: blog?.author, category: blog?.category })} />
            <Header />
            <Blogtitle title={blog?.title || "How to Optimize Landing Pages That Convert"} />
            <CmsBlogArticle slug={SLUG} initialBlog={blog} fallback={<OptimizeLandingPages />} />
            <FooterSection />
        </div>
    );
}
