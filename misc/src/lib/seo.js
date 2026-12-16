export const SITE_URL = 'https://miscarchive.com';
export const SITE_NAME = 'MiscArchive';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/images/MISC-BANNER.jpg`;
export const DEFAULT_LOGO_URL = `${SITE_URL}/assets/images/logo22.png`;

export const TVM_LOCAL_AREAS = [
  'Kanjirampara',
  'Kazhakootam',
  'Technopark',
  'Kowdiar',
  'Pattom',
  'Kesavadasapuram',
  'Vazhuthacaud',
  'Vellayambalam',
  'Sasthamangalam',
  'Neyyattinkara',
  'Nedumangad',
  'Attingal',
  'Balaramapuram',
  'Nemom',
  'Vizhinjam',
];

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
    'V builders, Kundamankadavu Vattiyoorkavu Rd, near Kundamonkadavu Bridge, Kundamonbhagam, Thiruvananthapuram, Peyad, Keralam 695573';

  const sameAs = Array.from(
    new Set(
      [
        settings?.socialLinks?.instagram || 'https://www.instagram.com/misc_archive_/',
        settings?.socialLinks?.facebook || 'https://www.facebook.com/miscarchives',
        settings?.socialLinks?.linkedin || 'https://www.linkedin.com/company/misc-archive/',
        settings?.socialLinks?.twitter || 'https://twitter.com/misc_archive',
        'https://miscarchiveportfolio.com/',
        settings?.socialLinks?.youtube,
      ].filter(Boolean)
    )
  );

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'MiscArchive',
        legalName: 'Misc Archive Private Limited',
        alternateName: ['Misc Archive', 'Miscarchive'],
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: DEFAULT_LOGO_URL,
          width: 180,
          height: 46,
        },
        founder: [
          {
            '@type': 'Person',
            '@id': `${SITE_URL}/about#anoop-krishna`,
            name: 'Anoop Krishna',
            jobTitle: 'CEO, Founder',
          },
          {
            '@type': 'Person',
            '@id': `${SITE_URL}/about#rohini-a-pillai`,
            name: 'Rohini A Pillai',
            jobTitle: 'Co-Founder, COO',
          },
        ],
        email,
        telephone: phones[0],
        sameAs,
        knowsAbout: [
          'Digital Marketing',
          'Search Engine Optimization (SEO)',
          'Answer Engine Optimization (AEO)',
          'Generative Engine Optimization (GEO)',
          'Social Media Marketing (SMM)',
          'Search Engine Marketing (SEM)',
          'Web Development',
          'Mobile App Development',
          'Android & iOS App Development',
          'Graphic Design & Branding',
          'Audio Production',
        ],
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
        name: 'MiscArchive',
        legalName: 'Misc Archive Private Limited',
        description:
          'Digital marketing agency, SEO & AEO company, and custom Next.js web & Android/iOS mobile app development agency in Thiruvananthapuram, Kerala, India.',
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
          postalCode: '695573',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 8.5090851,
          longitude: 77.0050624,
        },
        areaServed: [
          { '@type': 'City', name: 'Thiruvananthapuram' },
          { '@type': 'City', name: 'Trivandrum' },
          ...TVM_LOCAL_AREAS.map((area) => ({ '@type': 'Place', name: `${area}, Thiruvananthapuram` })),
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
          name: 'Digital Marketing, Web & Mobile App Development Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Digital Marketing Agency in Thiruvananthapuram, Kerala & India',
                url: `${SITE_URL}/services/digital-marketing`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Search Engine Optimization (SEO) & AEO Services',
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
                name: 'Website & Next.js Web Application Development',
                url: `${SITE_URL}/services/web-development`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Mobile App Development (Android, iOS, Flutter & React Native)',
                url: `${SITE_URL}/services/mobile-app-development`,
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
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Brand Strategy & Identity Design',
                url: `${SITE_URL}/services/branding`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Audio Production & Sonic Branding (Misc Audible)',
                url: `${SITE_URL}/services/miscaudibles`,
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
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${SITE_URL}/blog?search={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
        inLanguage: 'en-IN',
      },
    ],
  };
}

export function getWebPageSchema({ title, description, url = '/', type = 'WebPage' }) {
  const fullUrl = url.startsWith('http') ? url : `${SITE_URL}${url === '/' ? '' : url}`;
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${fullUrl}#webpage`,
    url: fullUrl,
    name: title,
    description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#localbusiness` },
    inLanguage: 'en-IN',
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
      { '@type': 'Country', name: 'India' },
    ],
  };
}

export function getFaqSchema(faqs = [], url = '/') {
  const valid = (Array.isArray(faqs) ? faqs : []).filter((f) => (f?.q || f?.question) && (f?.a || f?.answer));
  if (valid.length === 0) return null;
  const fullUrl = url.startsWith('http') ? url : `${SITE_URL}${url === '/' ? '' : url}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${fullUrl}#faq`,
    mainEntity: valid.map((f) => ({
      '@type': 'Question',
      name: (f.q || f.question).trim(),
      acceptedAnswer: {
        '@type': 'Answer',
        text: (f.a || f.answer).trim(),
      },
    })),
  };
}

export const FALLBACK_TEAM_MEMBERS = [
  {
    name: 'Anoop D Anil',
    designation: 'Vice President, CFO',
    bio: 'Executive leader directing financial strategy, corporate growth, and enterprise governance at MiscArchive.',
    photoImage: '/assets/images/sunny.webp',
    order: 0,
    isActive: true,
  },
  {
    name: 'Anoop Krishna',
    designation: 'CEO, FOUNDER',
    bio: 'Founder and Chief Executive Officer spearheading agency innovation, client partnerships, and creative technology.',
    photoImage: '/assets/images/anoop.webp',
    order: 1,
    isActive: true,
  },
  {
    name: 'Rohini A Pillai',
    designation: 'Co-Founder, COO',
    bio: 'Co-Founder and Chief Operating Officer overseeing operational excellence, agency delivery, and team execution.',
    photoImage: '/assets/images/anju.webp',
    order: 2,
    isActive: true,
  },
];

export function getPersonSchemas(members = [], pageUrl = '/about') {
  const cmsActive = (Array.isArray(members) ? members : []).filter((m) => m && m.isActive !== false && m.name);
  const active = cmsActive.length > 0 ? cmsActive : FALLBACK_TEAM_MEMBERS;
  const fullPageUrl = `${SITE_URL}${pageUrl === '/' ? '' : pageUrl}`;
  return {
    '@context': 'https://schema.org',
    '@graph': active.map((m) => {
      const slug = m.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const sameAs = Object.values(m.socialLinks || {}).filter(Boolean);
      return {
        '@type': 'Person',
        '@id': `${fullPageUrl}#${slug}`,
        name: m.name,
        ...(m.designation ? { jobTitle: m.designation } : {}),
        ...(m.bio ? { description: m.bio } : {}),
        ...(m.photoImage ? { image: toAbsoluteUrl(m.photoImage) } : {}),
        url: fullPageUrl,
        worksFor: { '@id': `${SITE_URL}/#organization` },
        ...(sameAs.length > 0 ? { sameAs } : {}),
      };
    }),
  };
}

export function getJobPostingSchemas(jobs = []) {
  const list = Array.isArray(jobs) ? jobs : Array.isArray(jobs?.data) ? jobs.data : [];
  const open = list.filter((j) => j && j.title && (j.status === 'open' || j.status === 'actively_hiring' || !j.status));
  if (open.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@graph': open.map((job) => {
      const desc = (job.descriptionHtml || job.description || `${job.title} opening at MiscArchive in Thiruvananthapuram, Kerala.`)
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      const rawType = (job.employmentType || '').toUpperCase();
      const employmentType = rawType.includes('PART') ? 'PART_TIME' : rawType.includes('INTERN') ? 'INTERN' : 'FULL_TIME';
      const postedDate = job.createdAt ? new Date(job.createdAt).toISOString().split('T')[0] : '2026-11-19';
      return {
        '@type': 'JobPosting',
        '@id': `${SITE_URL}/career#${job._id || job.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        title: job.title,
        description: desc,
        datePosted: postedDate,
        employmentType,
        hiringOrganization: {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: 'MiscArchive',
          sameAs: SITE_URL,
          logo: DEFAULT_LOGO_URL,
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'V builders, Kundamankadavu Vattiyoorkavu Rd, near Kundamonkadavu Bridge, Kundamonbhagam, Peyad',
            addressLocality: 'Thiruvananthapuram',
            addressRegion: 'Kerala',
            postalCode: '695573',
            addressCountry: 'IN',
          },
        },
        url: `${SITE_URL}/career`,
      };
    }),
  };
}

export function getBlogPostingSchema({
  title,
  description,
  url,
  image,
  publishDate,
  dateModified,
  author = 'MiscArchive Team',
  category = 'Digital Marketing',
}) {
  let isoPublished = '2026-01-01';
  if (publishDate) {
    const parsed = new Date(publishDate);
    if (!Number.isNaN(parsed.getTime())) {
      isoPublished = parsed.toISOString();
    }
  }
  let isoModified = isoPublished;
  if (dateModified) {
    const parsedMod = new Date(dateModified);
    if (!Number.isNaN(parsedMod.getTime())) {
      isoModified = parsedMod.toISOString();
    }
  }
  const fullUrl = url.startsWith('http') ? url : `${SITE_URL}${url}`;
  const isIndividual = author && !/team|miscarchive|misc archive/i.test(author);

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: description || title,
    image: [toAbsoluteUrl(image)],
    datePublished: isoPublished,
    dateModified: isoModified,
    author: isIndividual
      ? {
          '@type': 'Person',
          name: author,
          url: `${SITE_URL}/about`,
          worksFor: { '@id': `${SITE_URL}/#organization` },
        }
      : {
          '@type': 'Organization',
          name: author || 'MiscArchive Team',
          url: `${SITE_URL}/about`,
        },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${fullUrl}#webpage`,
    },
    articleSection: category,
    inLanguage: 'en-IN',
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
  const rawTitle = (blog?.seoTitle || blog?.title || defaultTitle || cleanTitleFromSlug || 'Blog Article').trim();
  let finalTitle = rawTitle.length <= 46 && !rawTitle.includes('MiscArchive')
    ? `${rawTitle} | MiscArchive`
    : rawTitle;
  if (finalTitle.length > 60) {
    finalTitle = `${finalTitle.slice(0, 57).replace(/\s+\S*$/, '')}...`;
  }
  const rawDesc =
    blog?.seoDescription ||
    blog?.excerpt ||
    blog?.shortDescription ||
    `Read ${rawTitle} — digital marketing, SEO, web & mobile app development insights from MiscArchive Thiruvananthapuram, Kerala.`;
  const normalizedDesc = String(rawDesc).replace(/\s+/g, ' ').trim();
  const resolvedDescription =
    normalizedDesc.length > 158
      ? `${normalizedDesc.slice(0, 155).replace(/\s+\S*$/, '')}...`
      : normalizedDesc;
  const keywords =
    blog?.seoKeywords && Array.isArray(blog.seoKeywords) && blog.seoKeywords.length > 0
      ? blog.seoKeywords.join(', ')
      : `${rawTitle}, ${blog?.category || 'Digital Marketing'}, MiscArchive, Thiruvananthapuram, Kerala, India`;

  return buildMetadata({
    title: finalTitle,
    description: resolvedDescription,
    path: `/blog/${slug}`,
    keywords,
    ogImage: blog?.featuredImage || blog?.image || DEFAULT_OG_IMAGE,
    type: 'article',
  });
}
