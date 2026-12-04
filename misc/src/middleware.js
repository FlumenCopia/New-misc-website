import { NextResponse } from 'next/server';

const BLOG_CONSOLIDATION_SLUGS = new Set([
  'blog-misc-archive',
  'digital-marketing-company',
  'navigating-the-digital-future',
  'unlocking-digital-success',
  'unlocking-growth',
  'digital-marketer-in-trivandrum',
  'how-a-digital-markting-in-trivandrum',
]);

export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (pathname === '/neyyattinkara') {
    const url = request.nextUrl.clone();
    url.pathname = '/Neyyattinkara';
    return NextResponse.redirect(url, 308);
  }

  if (pathname === '/miscarchive_pricing.html') {
    const url = request.nextUrl.clone();
    url.pathname = '/pricing';
    return NextResponse.redirect(url, 308);
  }

  if (pathname.startsWith('/blog/')) {
    const slugLower = pathname.slice('/blog/'.length).replace(/\/$/, '').toLowerCase();
    if (BLOG_CONSOLIDATION_SLUGS.has(slugLower)) {
      const url = request.nextUrl.clone();
      url.pathname = '/blog/Digital-Marketing-tvm-blogs';
      return NextResponse.redirect(url, 308);
    }
  }

  const rawPathname = new URL(request.url).pathname;
  if (rawPathname === '/blog/AR-%26-VR-Magic') {
    const url = request.nextUrl.clone();
    url.pathname = '/blog/AR-&-VR-Magic';
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/neyyattinkara',
    '/miscarchive_pricing.html',
    '/blog/AR-&-VR-Magic',
    '/blog/AR-%26-VR-Magic',
    '/blog/Blog-misc-archive',
    '/blog/Digital-Marketing-Company',
    '/blog/Navigating-the-Digital-Future',
    '/blog/Unlocking-Digital-Success',
    '/blog/Unlocking-Growth',
    '/blog/digital-marketer-in-trivandrum',
    '/blog/how-a-digital-markting-in-trivandrum',
  ],
};
