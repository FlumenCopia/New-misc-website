export const MAIN_PORTFOLIO_PORTAL_URL = 'https://miscarchiveportfolio.com/';

export const MAIN_PORTFOLIO_GALLERIES = [
  {
    title: 'Web Development Gallery',
    description: 'Corporate platforms, resorts, schools, healthcare clinics & e-commerce stores shipped by MiscArchive.',
    href: 'https://miscarchiveportfolio.com/Web-gallery.html',
    badge: 'WebSites',
  },
  {
    title: 'Graphic Designing Gallery',
    description: 'Brand identity systems, social media posters, print collateral & visual storytelling creatives.',
    href: 'https://miscarchiveportfolio.com/GD-gallery.html',
    badge: 'Graphic Design',
  },
  {
    title: 'Video Editing & Reels Gallery',
    description: 'Short-form social reels, commercial motion cuts & campaign edit reels showcased on our main portal.',
    href: 'https://miscarchiveportfolio.com/Video-Gallery.html',
    badge: 'Video Editing',
  },
];

export const CLIENT_WEBSITE_SHOWCASE = [
  { name: 'Hotel Vismaya', category: 'Hospitality Website', url: 'https://hotelvismaya.com/' },
  { name: 'Luvall', category: 'Brand & E-Commerce', url: 'https://www.luvall.in/' },
  { name: 'RRV Central School', category: 'Education Website', url: 'https://rrvcentralschool.in/' },
  { name: 'Ananthapuri CDC', category: 'Healthcare & Clinic Web', url: 'https://www.ananthapuricdc.com/' },
  { name: 'Fun at Cocoon', category: 'Lifestyle Brand Website', url: 'http://www.funatcocoon.com/' },
  { name: 'EinsteinIQ Cosmetics', category: 'Product & Brand Web', url: 'https://www.einsteiniqcosmetics.com/' },
];

export const VERIFIED_CLIENT_TESTIMONIALS = [
  {
    author: 'Rohini Suresh',
    quote:
      "I had a fantastic experience with Misc Archive. Their strategic approach and creativity significantly boosted our online presence. The team's responsiveness and commitment to results make them a top choice for anyone seeking effective digital marketing solutions.",
  },
  {
    author: 'Arya Jayachandran',
    quote:
      'Thanks for the incredible team with an awesome service. Happy to know about such passionate people. Really satisfied by your service.',
  },
  {
    author: 'Akshay Gopal V J',
    quote:
      'Good service with energetic professionals. I like the branding service. Affordable package. Also they custom logos with new ideas.',
  },
  {
    author: 'Sreejith Sreeju',
    quote:
      'Best services for digital marketing and well experienced employees. MiscArchive is best digital marketing company in Trivandrum.',
  },
  {
    author: 'Gokul SK',
    quote:
      "It's the best digital marketing agency in Kerala. For website development and lead generation we can approach them, no doubt. The team effort is amazing, and the end result is fabulous. I highly recommend MISC ARCHIVE for all your website, online marketing and branding needs.",
  },
];

export function resolvePortfolioImage(raw, slug = '') {
  if (!raw || String(raw).startsWith('/assets/images/project/')) {
    const s = String(slug || '').toLowerCase();
    if (s.includes('audible')) return '/assets/images/services/service-card-06.webp';
    if (s.includes('flumenx') || s.includes('web')) return '/assets/images/services/service-card-03.webp';
    return '/assets/images/services/service-card-01.webp';
  }
  return raw;
}

export function normalizePortfolioProjects(list) {
  const src = Array.isArray(list) && list.length > 0 ? list : FALLBACK_PORTFOLIO_PROJECTS;
  return src.map((p) => {
    const cleanThumb = resolvePortfolioImage(p?.thumbnailImage || p?.galleryImages?.[0], p?.slug);
    return {
      ...p,
      thumbnailImage: cleanThumb,
      galleryImages: [cleanThumb],
    };
  });
}

export const FALLBACK_PORTFOLIO_PROJECTS = [
  {
    slug: 'audibles-studio-platform',
    title: 'Audibles Studio Platform',
    category: 'Web Development',
    client: 'MiscArchive Audibles',
    shortDescription: 'Interactive audio portfolio and digital production showcase platform.',
    descriptionHtml:
      'Engineered an immersive audio production showcase platform featuring high-fidelity audio previews and clean service discovery for podcasting, voiceovers, and audiobook mastering.',
    servicesDelivered: ['Next.js', 'Web Audio API', 'UI/UX Design'],
    projectUrl: 'https://audible.miscarchive.com/',
    thumbnailImage: '/assets/images/services/service-card-06.webp',
  },
  {
    slug: 'flumenx-digital-infrastructure',
    title: 'FlumenX Digital Infrastructure',
    category: 'Software & Web',
    client: 'FlumenX',
    shortDescription: 'Cloud application architecture and scalable real-time enterprise dashboards.',
    descriptionHtml:
      'Custom corporate web platform and cloud architecture engineered with modern React interfaces, API orchestration, and performance-first engineering.',
    servicesDelivered: ['Cloud Engineering', 'React', 'Node.js'],
    projectUrl: 'https://flumenx.com/',
    thumbnailImage: '/assets/images/services/service-card-03.webp',
  },
  {
    slug: 'neyyattinkara-regional-commerce',
    title: 'Neyyattinkara Regional Commerce Hub',
    category: 'Digital Marketing',
    client: 'MiscArchive Regional Hub',
    shortDescription: 'Localized marketing hub driving footfall, skill training, and business growth across South Trivandrum.',
    descriptionHtml:
      'Hyperlocal regional growth initiative combining Google Business Profile visibility, Tamil & Malayalam-English bilingual outreach, and direct lead funnels across Neyyattinkara and nearby corridors.',
    servicesDelivered: ['Local SEO', 'Social Media Marketing', 'Paid Campaigns'],
    projectUrl: '/Neyyattinkara',
    thumbnailImage: '/assets/images/services/service-card-01.webp',
  },
];
