import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const engineeringFieldCookie = request.cookies.get('engineeringField');
  const engineeringField = engineeringFieldCookie?.value;

  // If the user is trying to access the welcome page but has already selected a field,
  // redirect them to the dashboard.
  if (pathname === '/' && engineeringField) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // If the user is trying to access any page other than the welcome page
  // and has NOT selected a field, redirect them to the welcome page.
  if (pathname !== '/') {
    // Allow access to public files, api routes, and Next.js internals
    if (pathname.startsWith('/_next/') || pathname.startsWith('/api/') || pathname.includes('.')) {
        return NextResponse.next();
    }
    if (!engineeringField) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
