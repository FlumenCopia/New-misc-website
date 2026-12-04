const API_URL = typeof window !== 'undefined'
  ? (process.env.NEXT_PUBLIC_CMS_API_URL || '/api')
  : (process.env.CMS_INTERNAL_API_URL || 'http://127.0.0.1:5050/api');

/**
 * Helper to safely resolve media asset URLs
 */
export function resolveMediaUrl(url) {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('//') || url.startsWith('data:')) {
    return url;
  }
  if (url.startsWith('/uploads/')) {
    return url;
  }
  return url;
}

/**
 * Generic fetcher with fallback and timeout
 */
async function fetchFromCms(endpoint, options = {}) {
  const url = `${API_URL}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    const fetchOptions = {
      ...(options.cache ? {} : { next: { revalidate: 60 } }),
      ...options,
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
        ...(options.headers || {}),
      },
    };

    const res = await fetch(url, fetchOptions);
    clearTimeout(timeout);

    if (!res.ok) {
      console.warn(`[CMS API] Failed to fetch ${endpoint} (Status ${res.status})`);
      return null;
    }

    const json = await res.json();
    return json.success ? json.data : null;
  } catch (err) {
    console.warn(`[CMS API] Error fetching ${endpoint}:`, err.message);
    return null;
  }
}

/**
 * Fetch global website settings (contacts, social links, logos, etc.)
 */
export async function getSettings() {
  return await fetchFromCms('/settings');
}

/**
 * Fetch active hero banners
 */
export async function getBanners() {
  return await fetchFromCms('/banners');
}

/**
 * Fetch services (optionally active only)
 */
export async function getServices(activeOnly = true) {
  const data = await fetchFromCms('/services');
  if (!data || !Array.isArray(data)) return null;
  return activeOnly ? data.filter((s) => s.isActive !== false) : data;
}

/**
 * Fetch single service by slug or ID
 */
export async function getServiceBySlug(slug) {
  if (!slug) return null;
  return await fetchFromCms(`/services/${encodeURIComponent(slug)}`);
}

/**
 * Fetch sub-services
 */
export async function getSubServices() {
  return await fetchFromCms('/sub-services');
}

/**
 * Fetch client logos
 */
export async function getClientLogos(activeOnly = true) {
  const data = await fetchFromCms('/client-logos');
  if (!data || !Array.isArray(data)) return null;
  return activeOnly ? data.filter((l) => l.isActive !== false) : data;
}

/**
 * Fetch team members
 */
export async function getTeamMembers(activeOnly = true) {
  const data = await fetchFromCms('/team-members');
  if (!data || !Array.isArray(data)) return null;
  return activeOnly ? data.filter((m) => m.isActive !== false) : data;
}

/**
 * Fetch FAQs
 */
export async function getFaqs(activeOnly = true) {
  const data = await fetchFromCms('/faqs');
  if (!data || !Array.isArray(data)) return null;
  return activeOnly ? data.filter((f) => f.isActive !== false) : data;
}

/**
 * Fetch careers
 */
export async function getCareers() {
  return await fetchFromCms('/careers');
}

/**
 * Fetch blog list with pagination/search
 */
export async function getBlogs({ page = 1, limit = 50, search = '', category = '' } = {}) {
  let query = `?page=${page}&limit=${limit}&status=published`;
  if (search) query += `&search=${encodeURIComponent(search)}`;
  if (category) query += `&category=${encodeURIComponent(category)}`;
  return await fetchFromCms(`/blogs${query}`);
}

export async function getAllBlogs({ status = 'published', maxPages = 10 } = {}) {
  const all = [];
  const limit = 100;
  for (let page = 1; page <= maxPages; page += 1) {
    const query = `?page=${page}&limit=${limit}&status=${encodeURIComponent(status)}`;
    const batch = await fetchFromCms(`/blogs${query}`);
    if (!Array.isArray(batch) || batch.length === 0) break;
    all.push(...batch);
    if (batch.length < limit) break;
  }
  return all;
}

/**
 * Fetch single blog by slug or ID
 */
export async function getBlogBySlug(slug) {
  if (!slug) return null;
  return await fetchFromCms(`/blogs/${encodeURIComponent(slug)}`);
}

/**
 * Fetch single website page metadata and sections by slug or route
 */
export async function getPageBySlug(slug) {
  if (!slug) return null;
  return await fetchFromCms(`/pages/${encodeURIComponent(slug)}`);
}

/**
 * Fetch portfolio projects
 */
export async function getProjects() {
  return await fetchFromCms('/projects?published=true');
}

/**
 * Fetch navigation menu links
 */
export async function getNavigation(placement = 'header') {
  return await fetchFromCms(`/navigation?placement=${encodeURIComponent(placement)}&active=true`);
}

/**
 * Submit contact or sidebar enquiry to primary CMS API
 */
export async function submitEnquiry(payload) {
  const url = `${API_URL}/enquiries`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || `Enquiry submission failed (${res.status})`);
  }
  return data;
}

/**
 * Submit enquiry with automatic failover to Next.js /enquiry-relay when CMS API is unreachable.
 */
export async function submitEnquiryWithFallback(payload) {
  try {
    const data = await submitEnquiry(payload);
    return { ...data, viaFallback: false };
  } catch {
    const relayRes = await fetch('/enquiry-relay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    let relayData = null;
    try {
      relayData = await relayRes.json();
    } catch {
      relayData = null;
    }
    if (!relayRes.ok || !relayData?.success) {
      throw new Error(relayData?.message || 'Fallback relay failed');
    }
    return { ...relayData, viaFallback: true };
  }
}
