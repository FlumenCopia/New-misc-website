import fs from 'fs';
import path from 'path';
import { getBlogs, getServices } from '@/lib/api';
import { SITE_URL } from '@/lib/seo';

export const revalidate = 3600;

function getStaticBlogSlugs() {
  try {
    const blogDir = path.join(process.cwd(), 'src', 'app', 'blog');
    if (!fs.existsSync(blogDir)) return [];
    return fs
      .readdirSync(blogDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && d.name !== '[slug]' && !d.name.startsWith('.'))
      .map((d) => d.name);
  } catch {
    return [];
  }
}

export default async function sitemap() {
  const now = new Date();

  const coreRoutes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/services/digital-marketing', priority: 0.95, changeFrequency: 'weekly' },
    { path: '/services/digital-marketing/seo', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/services/digital-marketing/sem', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/services/digital-marketing/smm', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/services/digital-marketing/email', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/services', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/services/web-development', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/services/graphic-designing', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/services/miscaudibles', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/Neyyattinkara', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/blog', priority: 0.85, changeFrequency: 'daily' },
    { path: '/career', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/privacy-policy', priority: 0.4, changeFrequency: 'yearly' },
    { path: '/terms-and-conditions', priority: 0.4, changeFrequency: 'yearly' },
  ];

  const urlMap = new Map();

  for (const r of coreRoutes) {
    const fullUrl = r.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${r.path}`;
    urlMap.set(fullUrl, {
      url: fullUrl,
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    });
  }

  // Add all static blog directory routes
  for (const slug of getStaticBlogSlugs()) {
    const fullUrl = `${SITE_URL}/blog/${encodeURIComponent(slug).replace(/%26/g, '&')}`;
    if (!urlMap.has(fullUrl)) {
      urlMap.set(fullUrl, {
        url: fullUrl,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.65,
      });
    }
  }

  // Merge active CMS services & published blogs dynamically
  try {
    const [cmsServices, cmsBlogs] = await Promise.all([
      getServices(true),
      getBlogs({ limit: 500 }),
    ]);

    if (Array.isArray(cmsServices)) {
      for (const s of cmsServices) {
        if (!s || s.isActive === false || s.slug === 'main-services') continue;
        const route = s.route && s.route.startsWith('/') ? s.route : `/services/${s.slug}`;
        const fullUrl = `${SITE_URL}${route}`;
        if (!urlMap.has(fullUrl) && !route.startsWith('http')) {
          urlMap.set(fullUrl, {
            url: fullUrl,
            lastModified: s.updatedAt ? new Date(s.updatedAt) : now,
            changeFrequency: 'monthly',
            priority: 0.8,
          });
        }
      }
    }

    if (Array.isArray(cmsBlogs)) {
      for (const b of cmsBlogs) {
        if (!b?.slug) continue;
        const fullUrl = `${SITE_URL}/blog/${encodeURIComponent(b.slug)}`;
        // Avoid case-insensitive duplicates with static blog folders
        const alreadyExists = Array.from(urlMap.keys()).some(
          (k) => k.toLowerCase() === fullUrl.toLowerCase()
        );
        if (!alreadyExists) {
          urlMap.set(fullUrl, {
            url: fullUrl,
            lastModified: b.updatedAt ? new Date(b.updatedAt) : now,
            changeFrequency: 'monthly',
            priority: 0.7,
          });
        }
      }
    }
  } catch {
    // Graceful fallback to static entries if CMS API is momentarily unavailable during build
  }

  return Array.from(urlMap.values());
}
