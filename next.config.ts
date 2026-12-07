import type { NextConfig } from 'next';

// Only this project's Blob store may be resized by the image optimizer, so it can't be used
// to proxy (and bill for) images from other stores. The token reads
// "vercel_blob_rw_<storeId>_<secret>"; the store is served from <storeId>.public.blob.vercel-storage.com.
const blobStoreId = process.env.BLOB_READ_WRITE_TOKEN?.split('_')[3]?.toLowerCase();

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
    images: {
        // Photos uploaded from the admin live in Vercel Blob.
        remotePatterns: blobStoreId
            ? [{ protocol: 'https', hostname: `${blobStoreId}.public.blob.vercel-storage.com`, pathname: '/**' }]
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
