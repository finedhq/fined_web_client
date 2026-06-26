import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { auth0 } from '@/lib/auth0'; // Import from your lib file

export async function proxy(request: NextRequest) {
  const isMaintenance = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === "true";

  if (isMaintenance) {
    const { pathname } = request.nextUrl;

    // Allow requests to:
    // 1. Root path '/' (renders ComingSoonPage)
    // 2. Next.js internal assets (_next/static, _next/image)
    // 3. Any backend api routes, if called on this origin
    // 4. Public files with file extensions (logos, favicon, fonts, etc.)
    if (
      pathname === '/' ||
      pathname.startsWith('/api') ||
      pathname.startsWith('/_next') ||
      pathname.includes('.')
    ) {
      return NextResponse.next();
    }

    // Redirect all other pages to the root '/'
    return NextResponse.redirect(new URL('/', request.url));
  }

  return await auth0.middleware(request);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
    '/admin',
  ],
};