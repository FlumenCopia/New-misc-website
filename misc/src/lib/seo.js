export const SITE_URL = 'https://miscarchive.com';
export const SITE_NAME = 'MiscArchive';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/images/MISC-BANNER.jpg`;
export const DEFAULT_LOGO_URL = `${SITE_URL}/assets/images/logo22.png`;

/**
 * Ensures any relative or absolute image path resolves to an absolute HTTPS URL for OpenGraph/Schema.
 */
export function toAbsoluteUrl(pathOrUrl = '') {
  if (!pathOrUrl) return DEFAULT_OG_IMAGE;
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${normalized}`;
}

/**
 * Builds consistent Next.js Metadata including Canonical, OpenGraph, and Twitter Cards.
 */
export function buildMetadata({
  title,
  description,
  path = '/',
  keywords = '',
  ogImage = DEFAULT_OG_IMAGE,
  type = 'website',
  noIndex = false,
}) {
  const canonicalPath = path.startsWith('/') ? path : `/${path}`;
  const fullUrl = `${SITE_URL}${canonicalPath === '/' ? '' : canonicalPath}`;
  const imageUrl = toAbsoluteUrl(ogImage);

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: fullUrl,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {
          robots: {
            index: true,
            follow: true,
            googleBot: {
              index: true,
              follow: true,
              'max-image-preview': 'large',
              'max-snippet': -1,
              'max-video-preview': -1,
            },
          },
        }),
  };
}

/**
 * Global Organization + LocalBusiness (ProfessionalService) + WebSite Graph Schema
 */
export function getGlobalSchemas(settings = null) {
  const phones = settings?.contact?.phones?.length
    ? settings.contact.phones
    : ['+91 8907634900', '+91 8848608726'];
  const email = settings?.contact?.emails?.[0] || 'contact@miscarchive.com';
  const street =
    settings?.contact?.addressPrimary ||
    'Rohini, MRA E34, Mele kuzhivila lane, Maruthankuzhy Brg, Kanjirampara, Thiruvananthapuram, Kerala 695030';

  const sameAs = [
    settings?.socialLinks?.instagram || 'https://www.instagram.com/misc_archive_/',
    settings?.socialLinks?.facebook || 'https://www.facebook.com/miscarchives',
    settings?.socialLinks?.linkedin || 'https://www.linkedin.com/company/misc-archive/',
    settings?.socialLinks?.youtube || 'https://www.youtube.com/@miscarchive',
  ].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'MiscArchive',
        alternateName: ['Misc Archive', 'Miscarchive'],
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: DEFAULT_LOGO_URL,
        },
        email,
        telephone: phones[0],
        sameAs,
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: phones[0],
            email,
            contactType: 'customer service',
            areaServed: 'IN',
            availableLanguage: ['English', 'Malayalam'],
          },
        ],
      },
      {
        '@type': ['ProfessionalService', 'LocalBusiness'],
        '@id': `${SITE_URL}/#localbusiness`,
        name: 'MiscArchive — Digital Marketing Agency in Thiruvananthapuram',
        image: DEFAULT_OG_IMAGE,
        url: SITE_URL,
        telephone: phones[0],
        email,
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: street,
          addressLocality: 'Thiruvananthapuram',
          addressRegion: 'Kerala',
          postalCode: '695030',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 8.5170611,
          longitude: 76.9749135,
        },
        areaServed: [
          { '@type': 'City', name: 'Thiruvananthapuram' },
          { '@type': 'City', name: 'Trivandrum' },
          { '@type': 'City', name: 'Neyyattinkara' },
          { '@type': 'State', name: 'Kerala' },
          { '@type': 'Country', name: 'India' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:30',
            closes: '18:30',
          },
        ],
        sameAs,
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Digital Marketing & IT Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Digital Marketing in Thiruvananthapuram',
                url: `${SITE_URL}/services/digital-marketing`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Search Engine Optimization (SEO)',
                url: `${SITE_URL}/services/digital-marketing/seo`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Social Media Marketing (SMM)',
                url: `${SITE_URL}/services/digital-marketing/smm`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Search Engine Marketing (SEM / Google Ads)',
                url: `${SITE_URL}/services/digital-marketing/sem`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Web Development Services',
                url: `${SITE_URL}/services/web-development`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Graphic Designing & Branding',
                url: `${SITE_URL}/services/graphic-designing`,
              },
            },
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'MiscArchive',
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en-IN',
      },
    ],
  };
}

export function getBreadcrumbSchema(items = []) {
  if (!items || items.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function getServiceSchema({ name, description, url, serviceType }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType: serviceType || name,
    url: url.startsWith('http') ? url : `${SITE_URL}${url}`,
    provider: { '@id': `${SITE_URL}/#localbusiness` },
    areaServed: [
      { '@type': 'City', name: 'Thiruvananthapuram' },
      { '@type': 'City', name: 'Trivandrum' },
      { '@type': 'State', name: 'Kerala' },
    ],
  };
}

export function getFaqSchema(faqs = []) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function getBlogPostingSchema({
  title,
  description,
  url,
  image,
  publishDate,
  author = 'MiscArchive Team',
  category = 'Digital Marketing',
}) {
  let isoDate = '2026-01-01';
  if (publishDate) {
    const parsed = new Date(publishDate);
    if (!Number.isNaN(parsed.getTime())) {
      isoDate = parsed.toISOString();
    }
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: description || title,
    image: [toAbsoluteUrl(image)],
    datePublished: isoDate,
    dateModified: isoDate,
    author: {
      '@type': 'Organization',
      name: author || 'MiscArchive Team',
      url: SITE_URL,
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url.startsWith('http') ? url : `${SITE_URL}${url}`,
    },
    articleSection: category,
  };
}

/**
 * Resolves consistent Next.js Metadata for any static or dynamic blog article.
 */
export function buildBlogPageMetadata(blog, slug, defaultTitle = '') {
  const cleanTitleFromSlug = (slug || '')
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  const resolvedTitle = blog?.seoTitle || blog?.title || defaultTitle || cleanTitleFromSlug || 'Blog Article';
  const resolvedDescription =
    blog?.seoDescription ||
    blog?.excerpt ||
    blog?.shortDescription ||
    `Read ${resolvedTitle} — practical digital marketing, SEO, web development, and growth insights from MiscArchive Thiruvananthapuram.`;
  const keywords =
    blog?.seoKeywords && Array.isArray(blog.seoKeywords) && blog.seoKeywords.length > 0
      ? blog.seoKeywords.join(', ')
      : `${resolvedTitle}, ${blog?.category || 'Digital Marketing'}, MiscArchive, Thiruvananthapuram`;

  return buildMetadata({
    title: `${resolvedTitle} | MiscArchive`,
    description: resolvedDescription,
    path: `/blog/${slug}`,
    keywords,
    ogImage: blog?.featuredImage || blog?.image || DEFAULT_OG_IMAGE,
    type: 'article',
  });
}
