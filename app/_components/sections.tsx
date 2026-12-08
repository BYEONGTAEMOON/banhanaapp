// Building blocks shared by the region landing pages and the "/" overview.
import Link from 'next/link';
import { REGIONS, regionPath } from '@/lib/regions';
import { BENEFITS, DESTINATIONS, WHY } from '../_content';

// Schema.org data for search engines; `<` is escaped so content can't close the tag.
export function JsonLd({ data }: { data: object }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
    );
}

// Sticky top bar. On phones the section links scroll sideways on a second row
// so the bar stays two rows tall instead of wrapping into three.
export function SiteHeader({
    brand,
    nav,
    ctaHref,
}: {
    brand: string;
    nav: { href: string; label: string }[];
    ctaHref: string;
}) {
    return (
        <header className="sticky top-0 z-20 border-b border-line bg-cream/90 backdrop-blur-[10px]">
            <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 py-3.5">
                <a href="#top" className="order-1 flex items-baseline gap-2.5 text-ink">
                    <span className="text-[17px] font-semibold tracking-[.14em] text-primary sm:text-xl sm:tracking-[.18em]">
                        {brand}
                    </span>
                    <span className="hidden text-[13px] text-muted sm:inline">
                        허니문박람회
                    </span>
                </a>
                <nav
                    aria-label="페이지 내 이동"
                    className="order-3 flex w-full gap-[22px] overflow-x-auto text-sm whitespace-nowrap [scrollbar-width:none] md:order-2 md:w-auto"
                >
                    {nav.map((n) => (
                        <a key={n.href} href={n.href} className="py-1 text-body">
                            {n.label}
                        </a>
                    ))}
                </nav>
                <a
                    href={ctaHref}
                    className="order-2 rounded-full bg-primary px-[18px] py-2.5 text-sm font-semibold text-white hover:bg-primary-dark hover:text-white md:order-3"
                >
                    사전예약
                </a>
            </div>
        </header>
    );
}

// Small label above a section title. `as="h2"` when it is the section's only heading.
export function Eyebrow({
    children,
    className = 'text-gold',
    as: Tag = 'div',
}: {
    children: React.ReactNode;
    className?: string;
    as?: 'div' | 'h2';
}) {
    return (
        <Tag
            className={`m-0 text-[13px] font-normal tracking-[.3em] ${className}`}
        >
            {children}
        </Tag>
    );
}

export function SectionTitle({
    children,
    className = '',
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <h2
            className={`m-0 text-[clamp(30px,3.6vw,42px)] leading-[1.3] font-bold ${className}`}
        >
            {children}
        </h2>
    );
}

export function WhySection() {
    return (
        <section className="bg-petal text-petal-ink">
            <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-10 px-6 py-[72px]">
                <div className="flex flex-col gap-3">
                    <Eyebrow className="text-petal-body">WHY BANHANATOUR</Eyebrow>
                    <h2 className="m-0 text-[26px] leading-[1.45] font-bold text-petal-ink">
                        우리는 다릅니다.
                        <br />
                        반하나투어 허니문
                    </h2>
                </div>
                {WHY.map((w) => (
                    <div
                        key={w.title}
                        className="flex flex-col gap-2.5 border-t border-petal-ink/20 pt-5"
                    >
                        <div className="text-4xl font-bold text-petal-ink">
                            {w.highlight ? (
                                <>
                                    {w.stat.replace(w.highlight, '')}
                                    <span className="text-primary-dark">
                                        {w.highlight}
                                    </span>
                                </>
                            ) : (
                                w.stat
                            )}
                        </div>
                        <div className="font-semibold text-petal-ink">
                            {w.title}
                        </div>
                        <div className="text-sm leading-[1.7] text-petal-body">
                            {w.desc}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

// Popular honeymoon destinations, each with what the fair can arrange there.
export function DestinationsSection() {
    return (
        <section id="destinations" className="mx-auto max-w-[1200px] px-6 py-24">
            <div className="mb-12 flex flex-col items-center gap-3.5 text-center">
                <Eyebrow>HONEYMOON DESTINATIONS</Eyebrow>
                <SectionTitle>인기 허니문 여행지 비교 상담</SectionTitle>
                <p className="m-0 max-w-[620px] text-[15px] leading-[1.7] break-keep text-muted text-balance">
                    허니문박람회에서 몰디브·발리·하와이 허니문과 유럽 신혼여행을 한자리에서 비교해 보세요.
                    여행지별 특가와 단독 특전을 전문가가 1:1로 안내합니다.
                </p>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-4">
                {DESTINATIONS.map((d) => (
                    <article key={d.title} className="flex flex-col gap-2 border border-line bg-paper p-6">
                        <div className="text-xs tracking-[.2em] text-gold">{d.en}</div>
                        <h3 className="m-0 text-xl leading-[1.4] font-bold break-keep">{d.title}</h3>
                        <p className="m-0 text-sm leading-[1.7] break-keep text-muted">{d.desc}</p>
                    </article>
                ))}
            </div>
            <div className="mt-10 text-center">
                <Link href="/schedule" className="text-sm text-primary underline underline-offset-4">
                    지역별 허니문박람회 일정 확인하기
                </Link>
            </div>
        </section>
    );
}

export function BenefitsSection({ title }: { title: React.ReactNode }) {
    return (
        <section id="benefits" className="border-b border-line bg-paper">
            <div className="mx-auto max-w-[1100px] px-6 py-24">
                <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                    <div className="flex flex-col gap-3.5">
                        <Eyebrow>HONEYMOON BENEFITS</Eyebrow>
                        <SectionTitle>{title}</SectionTitle>
                    </div>
                    <p className="m-0 max-w-[340px] text-[15px] leading-[1.7] text-muted">
                        오로지 반하나투어 박람회에서만 받을 수 있는 혜택입니다. 풀옵션 럭셔리 투어, 저희가 전부 챙겨드립니다.
                    </p>
                </div>

                <div className="flex flex-col border-t border-ink">
                    {BENEFITS.map((b, i) => (
                        <div
                            key={b.title}
                            className="grid grid-cols-1 gap-y-3 border-b border-line py-7 sm:grid-cols-[minmax(150px,220px)_minmax(0,1fr)] sm:items-baseline sm:gap-x-10 sm:gap-y-6 sm:py-8"
                        >
                            <div className="text-[28px] font-bold text-primary">
                                {b.value}
                            </div>
                            <div className="flex flex-col gap-2.5">
                                <h3 className="m-0 text-xl font-bold">
                                    <span className="mr-3 text-sm text-gold">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    {b.title}
                                </h3>
                                <div className="text-[15px] leading-[1.7] break-keep text-body">
                                    {/* Phones: one "· item" per line. Larger screens: a single "a · b · c" line. */}
                                    {b.details.map(([label, bold], j) => (
                                        <span
                                            key={label}
                                            className="block pl-3 -indent-3 sm:inline sm:pl-0 sm:indent-0"
                                        >
                                            <span className={j === 0 ? 'sm:hidden' : undefined}>
                                                {' · '}
                                            </span>
                                            {label}
                                            {bold && (
                                                <>
                                                    {' '}
                                                    <b className="text-ink">
                                                        {bold}
                                                    </b>
                                                </>
                                            )}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function SiteFooter() {
    return (
        <footer className="bg-petal text-[13px] leading-[1.8] text-petal-body">
            <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-6 px-6 pt-12 pb-[120px]">
                <div className="flex flex-col gap-3">
                    <div className="text-lg tracking-[.18em] text-petal-ink">
                        BANHANATOUR
                    </div>
                    {/* Every fair page links to the others and to the overview. */}
                    <nav aria-label="지역별 허니문박람회">
                        <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0">
                            <li>
                                <Link href="/" className="text-petal-ink hover:text-petal-ink">
                                    전체 박람회
                                </Link>
                            </li>
                            <li>
                                <Link href="/schedule" className="text-petal-ink hover:text-petal-ink">
                                    허니문박람회 일정
                                </Link>
                            </li>
                            {REGIONS.map((r) => (
                                <li key={r.id}>
                                    <Link href={regionPath(r.id)} className="text-petal-ink hover:text-petal-ink">
                                        {r.label} 허니문박람회
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
                <div>
                    반하나투어 (BANHANATOUR) · (주)반하다컨설팅 · 대표 이호진
                    <br />
                    사업자등록번호 199-86-00338 · 대표전화{' '}
                    <a href="tel:01088270696" className="text-petal-ink hover:text-petal-ink">
                        010-8827-0696
                    </a>
                    <br />
                    부산광역시 부산진구 자유평화로 11, 2층(범천동, 누리엔)
                    <br />
                    <a
                        href="#top"
                        className="text-petal-ink underline hover:text-petal-ink"
                    >
                        개인정보처리방침
                    </a>{' '}
                    · © 2026 BANHANATOUR.
                    <div>designed by {'dfill'}</div>
                </div>
            </div>
        </footer>
    );
}
