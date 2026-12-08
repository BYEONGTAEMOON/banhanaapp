import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from './_components/sections';
import { REGIONS, regionPath } from '@/lib/regions';
import { SITE_NAME } from '@/lib/seo';

// Unknown URLs answer 404 (proxy.ts rewrites unknown slugs here before rendering) and
// Next adds noindex. Links back into the site instead of redirecting everything to "/".
export const metadata: Metadata = {
    title: { absolute: `페이지를 찾을 수 없습니다 | ${SITE_NAME}` },
};

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col bg-cream">
            <main className="mx-auto flex w-full max-w-[720px] flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
                <div className="text-[13px] tracking-[.3em] text-gold">404 NOT FOUND</div>
                <h1 className="m-0 text-[clamp(28px,4vw,40px)] leading-[1.3] font-bold">
                    페이지를 찾을 수 없습니다
                </h1>
                <p className="m-0 text-[15px] leading-[1.7] text-muted">
                    주소가 바뀌었거나 삭제된 페이지입니다. 아래에서 지역별 허니문박람회를 찾아보세요.
                </p>
                <nav aria-label="허니문박람회 바로가기">
                    <ul className="m-0 flex list-none flex-wrap justify-center gap-3 p-0">
                        <li>
                            <Link
                                href="/"
                                className="block rounded bg-primary px-5 py-3 text-[15px] font-semibold text-white hover:bg-primary-dark hover:text-white"
                            >
                                전체 허니문박람회
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/schedule"
                                className="block rounded border border-taupe bg-paper px-5 py-3 text-[15px] font-semibold text-primary"
                            >
                                허니문박람회 일정
                            </Link>
                        </li>
                        {REGIONS.map((r) => (
                            <li key={r.id}>
                                <Link
                                    href={regionPath(r.id)}
                                    className="block rounded border border-taupe bg-paper px-5 py-3 text-[15px] font-semibold text-primary"
                                >
                                    {r.label} 허니문박람회
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </main>
            <SiteFooter />
        </div>
    );
}
