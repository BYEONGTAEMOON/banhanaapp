import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DEFAULT_OG_IMAGE, HOME_SEO, SITE_NAME, SITE_URL } from '@/lib/seo';
import { Tracking } from './_components/tracking';
import './globals.css';

// Defaults for every page; "/" and each region page override title, description,
// canonical URL and share image through pageMetadata() in lib/seo.ts.
export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: SITE_NAME,
    description: HOME_SEO.description,
    openGraph: { type: 'website', locale: 'ko_KR', siteName: SITE_NAME, images: [DEFAULT_OG_IMAGE] },
    twitter: { card: 'summary_large_image', images: [DEFAULT_OG_IMAGE.url] },
    verification: {
        other: {
            // Both Naver Search Advisor registrations; drop one only after it is removed there.
            'naver-site-verification': [
                '15ce7085dda37415e1b840d405fa0e4e840102fc',
                'de2c1ca39ab7134de43918804473a3cc964aa4c0',
            ],
            // Both Meta Business domain verifications; drop one only after it is removed there.
            'facebook-domain-verification': ['rzflmqqoytw7jce7p71z82z250m6n3', 'rm209f2v0nab67d7oq379mejtduxdt'],
        },
    },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="ko">
            <head>
                <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
                {/* Dynamic subset: the browser downloads only the Hangul ranges a page uses
                    instead of a ~750KB file per weight. */}
                <link
                    rel="stylesheet"
                    href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css"
                />
            </head>
            <body>
                {/* Tracking reads the URL (to skip /admin), so it streams in after the static shell. */}
                <Suspense fallback={null}>
                    <Tracking />
                </Suspense>
                {children}
                <Analytics />
            </body>
        </html>
    );
}
