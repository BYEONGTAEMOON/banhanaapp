import { NextResponse, type NextRequest } from 'next/server';
import { isRegion } from './lib/regions';
import { refreshSessionToken, SESSION_COOKIE, SESSION_COOKIE_OPTIONS } from './lib/session';

// Single-segment pages other than the regions.
const PAGES = new Set(['schedule']);

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Optimistic redirect for signed-out visitors. Every admin loader and
    // Server Function still calls requireAdmin() itself.
    if (pathname === '/admin' || pathname.startsWith('/admin/')) {
        if (pathname === '/admin/login') return;
        const refreshed = refreshSessionToken(request.cookies.get(SESSION_COOKIE)?.value);
        if (!refreshed) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }
        // Only real activity pushes the idle deadline forward: opening an admin page, or the
        // idle guard's keep-alive when someone clicks or types. Background fetches (prefetches,
        // router requests) don't; Next strips their router headers before this runs, but the
        // browser's Sec-Fetch-Dest still tells a page load apart. Same rule as IdleGuard.
        const pageLoad = request.headers.get('sec-fetch-dest') === 'document';
        if (!pageLoad && pathname !== '/admin/session') return;
        const response = NextResponse.next();
        response.cookies.set(SESSION_COOKIE, refreshed.token, { ...SESSION_COOKIE_OPTIONS, maxAge: refreshed.maxAge });
        return response;
    }

    // "/[region]" streams its page, so notFound() there would keep a 200 status.
    // Unknown slugs are rejected here, before rendering starts. Files ("/favicon.ico")
    // and framework paths ("/_next", "/__nextjs…") pass through.
    const slug = pathname.slice(1);
    // "/Daegu" → "/daegu" (301), so a mistyped or shared mixed-case link keeps one URL.
    const lower = slug.toLowerCase();
    if (lower !== slug && (isRegion(lower) || PAGES.has(lower))) {
        const url = request.nextUrl.clone();
        url.pathname = `/${lower}`;
        return NextResponse.redirect(url, 301);
    }
    if (!isRegion(slug) && !PAGES.has(slug) && !slug.includes('.') && !slug.startsWith('_')) {
        return NextResponse.rewrite(new URL('/_not-found', request.url), { status: 404 });
    }
}

export const config = {
    matcher: ['/admin', '/admin/:path*', '/:slug'],
};
