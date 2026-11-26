import type { NextConfig } from 'next';

// Only this project's Supabase Storage may be resized by the image optimizer, so it can't
// be used to proxy (and bill for) images from other Supabase projects.
const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
    ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
    : null;

const nextConfig: NextConfig = {
    devIndicators: false,
    poweredByHeader: false,
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    // No framing anywhere (clickjacking on the admin and the reservation form).
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
                ],
            },
            {
                source: '/admin/:path*',
                headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
            },
        ];
    },
    async redirects() {
        // The Vercel default domain serves the same pages; send it to the canonical host.
        return [
            {
                source: '/:path*',
                has: [{ type: 'host', value: 'lamourwedding.vercel.app' }],
                destination: 'https://www.lamourwedding.app/:path*',
                permanent: true,
            },
        ];
    },
    images: {
        // Partner photos uploaded from the admin live in Supabase Storage.
        remotePatterns: supabaseHost
            ? [{ protocol: 'https', hostname: supabaseHost, pathname: '/storage/v1/object/public/**' }]
            : [],
    },
    experimental: {
        agentFeedback: true,
    },
    cacheComponents: true,
    partialPrefetching: true,
    turbopack: {
        rules: {
            '*.css': {
                loaders: ['@tailwindcss/turbopack'],
                as: '*.css',
            },
        },
    },
};

export default nextConfig;
