import React from 'react';
import Header from "@/components/common/Header";
import FooterSection from "@/components/common/Footer";
import Blogtitle from '@/components/blog/Blogtitle';
import CmsBlogArticle from '@/components/blog/CmsBlogArticle';
import KeepsWebsitesRunning from '@/components/blog/whatKeepsWebsitesRunning';
import { getBlogBySlug } from '@/lib/api';
import JsonLd from '@/components/common/JsonLd';
import { buildBlogPageMetadata, getBreadcrumbSchema, getBlogPostingSchema } from '@/lib/seo';

const SLUG = 'what-keeps-websites-running';

export async function generateMetadata() {
    const blog = await getBlogBySlug(SLUG);
    return buildBlogPageMetadata(blog, SLUG, 'A Guide to What Keeps Websites Running');
}

export default async function page() {
    const blog = await getBlogBySlug(SLUG);

    return (
                <div>
            <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }, { name: blog?.title || 'A Guide to What Keeps Websites Running', url: `/blog/${SLUG}` }])} />
            <JsonLd data={getBlogPostingSchema({ title: blog?.title || 'A Guide to What Keeps Websites Running', description: blog?.seoDescription || blog?.excerpt || blog?.shortDescription, url: `/blog/${SLUG}`, image: blog?.featuredImage || blog?.image, publishDate: blog?.publishDate || blog?.createdAt, dateModified: blog?.updatedAt || blog?.publishDate || blog?.createdAt, author: blog?.author, category: blog?.category })} />
            <Header />
            <Blogtitle title={blog?.title || "A Guide to What Keeps Websites Running"} />
            <CmsBlogArticle slug={SLUG} initialBlog={blog} fallback={<KeepsWebsitesRunning />} />
            <FooterSection />
        </div>
    );
}
