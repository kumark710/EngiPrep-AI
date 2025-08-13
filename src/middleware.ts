import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const engineeringField = request.cookies.get('engineeringField')?.value || request.headers.get('x-engineering-field');

  // If the user is trying to access the welcome page but has already selected a field,
  // redirect them to the dashboard.
  if (pathname === '/' && engineeringField) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // If the user is trying to access any page other than the welcome page
  // and has NOT selected a field, redirect them to the welcome page.
  if (pathname !== '/' && !engineeringField) {
    // Allow access to static files and Next.js internals
    if (pathname.startsWith('/_next/') || pathname.startsWith('/static/') || pathname.includes('.')) {
        return NextResponse.next();
    }
    return NextResponse.redirect(new URL('/', request.url));
  }
  
  // For client-side routing, we need a way to know the field.
  // We check if the `localStorage` has the field. If not, we redirect.
  // The 'x-engineering-field' header can be used as a hint for server components.
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/roadmap') || pathname.startsWith('/resources') || pathname.startsWith('/mock-tests') || pathname.startsWith('/companies') || pathname.startsWith('/coding')) {
      if(!engineeringField) {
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
