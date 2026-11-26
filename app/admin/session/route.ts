import { isAdmin } from '@/lib/auth';

// Keep-alive for the admin idle guard: proxy.ts refreshes the session cookie on this
// request; the status tells the page whether the session is still valid.
export async function GET() {
    return new Response(null, { status: (await isAdmin()) ? 204 : 401, headers: { 'Cache-Control': 'no-store' } });
}
