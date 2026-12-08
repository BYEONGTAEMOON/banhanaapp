// Shared SEO settings: the canonical domain, page metadata, and Schema.org JSON-LD
// built from the same content the pages render.
import type { Metadata } from 'next';
import { cacheLife } from 'next/cache';
import { FAQS } from '@/app/_content';
import { REGION_LABELS, regionInfo, regionPath, type RegionId } from './regions';
import type { SiteContent } from './site-content';

// Canonical origin: NEXT_PUBLIC_SITE_URL once the domain is connected, else the Vercel
// production domain, else local dev.
export const SITE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : 'http://localhost:3000')
).replace(/\/$/, '');
export const SITE_NAME = '반하나투어 허니문박람회';
// Brand as it ends each region page title ("대구 허니문박람회 | 반하나투어").
export const BRAND = '반하나투어';
// Date the site went live; stands in for "last updated" where nothing was saved yet.
export const SITE_PUBLISHED = '2026-10-20T00:00:00+09:00';

// Brand card used as the share image on every page.
export const DEFAULT_OG_IMAGE = {
    url: '/og/banhanatour.jpg',
    width: 1200,
    height: 630,
    alt: 'BANHANATOUR 반하나투어 허니문박람회',
};

// "/": title, description and share copy.
export const HOME_SEO = {
    title: `${SITE_NAME} | ${REGION_LABELS}`,
    description: `${REGION_LABELS} 허니문박람회 일정과 혜택을 확인하세요. 몰디브, 발리, 하와이, 유럽 등 인기 신혼여행지 상담부터 허니문 특가와 다양한 계약 혜택까지 반하나투어에서 만나보세요.`,
    ogDescription: `${REGION_LABELS} 허니문박람회 일정과 신혼여행 특가 혜택을 확인하세요. 인기 허니문 지역 비교 상담과 다양한 박람회 혜택을 제공합니다.`,
};

// "/schedule" title; the description adds the current dates (see app/schedule/page.tsx).
export const SCHEDULE_TITLE = `${REGION_LABELS} 허니문박람회 일정 | ${BRAND}`;
export const SCHEDULE_DESCRIPTION = `${REGION_LABELS} 허니문박람회(신혼여행박람회) 일정을 한눈에 확인하세요. 지역별 장소와 시간, 무료 사전예약 혜택을 안내합니다.`;

// "대구 허니문박람회 | 반하나투어"
export const regionTitle = (region: RegionId) => `${regionInfo(region).label} 허니문박람회 | ${BRAND}`;

// Business details as printed in the site footer.
const ORGANIZATION = {
    '@type': 'TravelAgency',
    '@id': `${SITE_URL}/#organization`,
    name: '반하나투어',
    alternateName: 'BANHANATOUR',
    legalName: '(주)반하다컨설팅',
    taxID: '199-86-00338',
    telephone: '+82-10-8827-0696',
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
    address: {
        '@type': 'PostalAddress',
        streetAddress: '자유평화로 11, 2층(범천동, 누리엔)',
        addressLocality: '부산진구',
        addressRegion: '부산광역시',
        addressCountry: 'KR',
    },
};

type PageSeo = {
    title: string;
    description: string;
    path: string;
    ogTitle?: string;
    ogDescription?: string;
    // Absolute URL of a page-specific share image; falls back to DEFAULT_OG_IMAGE.
    image?: string;
};

// Page metadata with canonical URL, Open Graph and Twitter card filled in consistently.
export function pageMetadata({ title, description, path, ogTitle, ogDescription, image }: PageSeo): Metadata {
    const images = image ? [{ url: image, alt: ogTitle ?? title }] : [DEFAULT_OG_IMAGE];
    return {
        title: { absolute: title },
        description,
        // Lets Google show the large share image in results and Discover.
        robots: { index: true, follow: true, 'max-image-preview': 'large' },
        alternates: { canonical: path, types: { 'application/rss+xml': '/rss.xml' } },
        openGraph: {
            type: 'website',
            locale: 'ko_KR',
            siteName: SITE_NAME,
            url: path,
            title: ogTitle ?? title,
            description: ogDescription ?? description,
            images,
        },
        twitter: {
            card: 'summary_large_image',
            title: ogTitle ?? title,
            description: ogDescription ?? description,
            images: images.map((i) => i.url),
        },
    };
}

// Placeholder copy new regions start with ("일정 추후 안내", "… (추후 안내)").
const isPlaceholder = (s: string) => !s || s.includes('추후');

export function regionDescription(region: RegionId, { event, location }: SiteContent) {
    const { label } = regionInfo(region);
    const when = isPlaceholder(event.dateMain) ? '' : ` ${event.dateMain}`;
    const where = isPlaceholder(location.placeName) ? '' : `, ${location.placeName}`;
    // "대구 허니문박람회 1.9 (토) – 1.10 (일), 대구 신세계백화점 일정과 혜택을 확인하세요. …"
    return `${label} 허니문박람회${when}${where} 일정과 혜택을 확인하세요. 몰디브·발리·하와이·유럽 등 인기 신혼여행지 1:1 상담과 허니문 특가, 박람회 계약 혜택을 반하나투어에서 만나보세요.`;
}

// Photo for a region's Event markup: the hero uploaded from the admin, if any.
export const regionImage = ({ hero }: SiteContent) =>
    hero.image.startsWith('https://') ? hero.image : undefined;

/* ---------- JSON-LD ---------- */

export function homeJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@graph': [
            ORGANIZATION,
            {
                '@type': 'WebSite',
                '@id': `${SITE_URL}/#website`,
                name: SITE_NAME,
                alternateName: ['반하나투어 허니문 박람회', 'BANHANATOUR HONEYMOON FAIR'],
                description: HOME_SEO.description,
                url: SITE_URL,
                inLanguage: 'ko-KR',
                publisher: { '@id': `${SITE_URL}/#organization` },
            },
            {
                '@type': 'FAQPage',
                mainEntity: FAQS.map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
            },
        ],
    };
}

// Today in Korea. Cached for a day so static pages can read the clock.
export async function kstToday() {
    'use cache';
    cacheLife('days');
    const now = new Date(Date.now() + 9 * 3600_000);
    return {
        year: now.getUTCFullYear(),
        month: now.getUTCMonth() + 1,
        iso: now.toISOString().slice(0, 10),
    };
}

const pad = (n: number) => String(n).padStart(2, '0');

// "10.24 (토) – 10.25 (일)" → ISO dates. The text carries no year, so a date more than
// three months before `today` is taken to be next year's. Returns null when undated.
export function fairDates(dateMain: string, today: { year: number; month: number }) {
    const days = [...dateMain.matchAll(/(\d{1,2})\.(\d{1,2})/g)].map((m) => [Number(m[1]), Number(m[2])]);
    if (!days.length) return null;
    const [[sm, sd], [em, ed] = days[0]] = days;
    const startYear = sm < today.month - 3 ? today.year + 1 : today.year;
    const endYear = em < sm ? startYear + 1 : startYear;
    return {
        startDate: `${startYear}-${pad(sm)}-${pad(sd)}`,
        endDate: `${endYear}-${pad(em)}-${pad(ed)}`,
    };
}

// Event markup for a region's fair, or null until it has a real date and venue.
export function fairEvent(
    region: RegionId,
    content: SiteContent,
    today: { year: number; month: number },
) {
    const { label } = regionInfo(region);
    const url = `${SITE_URL}${regionPath(region)}`;
    const dates = fairDates(content.event.dateMain, today);
    const { location } = content;
    if (!dates || isPlaceholder(location.placeName)) return null;
    return {
        '@type': 'Event',
        name: `${label} 허니문박람회`,
        alternateName: [`${label} 허니문 박람회`, `${label} 신혼여행박람회`],
        description: regionDescription(region, content),
        url,
        ...dates,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        isAccessibleForFree: true,
        location: {
            '@type': 'Place',
            name: location.placeName,
            address: {
                '@type': 'PostalAddress',
                streetAddress: [location.address1, location.address2].filter(Boolean).join(' '),
                addressCountry: 'KR',
            },
        },
        image: [regionImage(content) ?? `${SITE_URL}${DEFAULT_OG_IMAGE.url}`],
        organizer: ORGANIZATION,
        // The page advertises free entry ("입장료 무료").
        offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'KRW',
            availability: 'https://schema.org/InStock',
            url,
        },
    };
}

export function regionJsonLd(
    region: RegionId,
    content: SiteContent,
    today: { year: number; month: number },
) {
    const { label } = regionInfo(region);
    const event = fairEvent(region, content, today);
    const graph: object[] = [
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
                { '@type': 'ListItem', position: 2, name: `${label} 허니문박람회`, item: `${SITE_URL}${regionPath(region)}` },
            ],
        },
        ...(event ? [event] : []),
    ];
    return { '@context': 'https://schema.org', '@graph': graph };
}
