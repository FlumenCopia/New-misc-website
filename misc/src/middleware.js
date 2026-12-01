import { NextResponse } from 'next/server';

export function middleware(request) {
  if (request.nextUrl.pathname === '/neyyattinkara') {
    const url = request.nextUrl.clone();
    url.pathname = '/Neyyattinkara';
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/neyyattinkara'],
};
