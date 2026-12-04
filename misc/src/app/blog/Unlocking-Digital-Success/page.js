import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import Blogtitle from '@/components/blog/Blogtitle';
import CmsBlogArticle from '@/components/blog/CmsBlogArticle';
import Unlocking_Digital_Success from '@/components/blog/Unlocking_Digital_Success';
import { getBlogBySlug } from '@/lib/api';
import JsonLd from '@/components/common/JsonLd';
import { buildBlogPageMetadata, getBreadcrumbSchema, getBlogPostingSchema } from '@/lib/seo';

const SLUG = 'Unlocking-Digital-Success';

export async function generateMetadata() {
    const blog = await getBlogBySlug(SLUG);
    return buildBlogPageMetadata(blog, SLUG, 'Unlocking Digital Success: Why Choosing the Right Digital Marketing Company in Trivandrum Matters');
}

export default async function page() {
    const blog = await getBlogBySlug(SLUG);

    return (
                <div>
            <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }, { name: blog?.title || 'Unlocking Digital Success: Why Choosing the Right Digital Marketing Company in Trivandrum Matters', url: `/blog/${SLUG}` }])} />
            <JsonLd data={getBlogPostingSchema({ title: blog?.title || 'Unlocking Digital Success: Why Choosing the Right Digital Marketing Company in Trivandrum Matters', description: blog?.seoDescription || blog?.excerpt || blog?.shortDescription, url: `/blog/${SLUG}`, image: blog?.featuredImage || blog?.image, publishDate: blog?.publishDate || blog?.createdAt, dateModified: blog?.updatedAt || blog?.publishDate || blog?.createdAt, author: blog?.author, category: blog?.category })} />
            <Header />
            <Blogtitle title={blog?.title || "Unlocking Digital Success: Why Choosing the Right Digital Marketing Company in Trivandrum Matters"} />
            <CmsBlogArticle slug={SLUG} initialBlog={blog} fallback={<Unlocking_Digital_Success />} />
            <FooterSection />
        </div>
    );
}
