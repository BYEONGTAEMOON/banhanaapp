import type { Metadata } from 'next';
import Link from 'next/link';
import { Eyebrow, JsonLd, SiteFooter, SiteHeader } from '../_components/sections';
import { loadFairs, startLabel } from '@/lib/fairs';
import { REGION_LABELS, regionPath } from '@/lib/regions';
import { fairEvent, kstToday, pageMetadata, SCHEDULE_DESCRIPTION, SCHEDULE_TITLE, SITE_NAME, SITE_URL } from '@/lib/seo';

// One page answering "허니문박람회 일정": every region's fair, soonest first.

const NAV = [
    { href: '#schedule', label: '박람회 일정' },
    { href: '/#benefits', label: '혜택' },
    { href: '/#faq', label: '자주 묻는 질문' },
];

export async function generateMetadata(): Promise<Metadata> {
    const fairs = await loadFairs();
    // "대구 12.5 · 울산 12.26 · …" so search results show the current dates.
    const dates = fairs
        .filter((f) => startLabel(f.event.dateMain))
        .map((f) => `${f.label} ${startLabel(f.event.dateMain)}`)
        .join(' · ');
    return pageMetadata({
        title: SCHEDULE_TITLE,
        description: dates ? SCHEDULE_DESCRIPTION.replace('확인하세요.', `확인하세요 (${dates}).`) : SCHEDULE_DESCRIPTION,
        path: '/schedule',
    });
}

const statusOf = (endDate: string | undefined, todayIso: string) =>
    !endDate ? '일정 준비 중' : endDate < todayIso ? '종료' : '예약 접수 중';

export default async function SchedulePage() {
    const [fairs, today] = await Promise.all([loadFairs(), kstToday()]);
    const events = fairs.map((f) => fairEvent(f.id, f, today)).filter((e) => e !== null);

    return (
        <div className="min-h-screen bg-cream">
            <SiteHeader brand="BANHANATOUR" nav={NAV} ctaHref="#schedule" />
            <JsonLd
                data={{
                    '@context': 'https://schema.org',
                    '@graph': [
                        {
                            '@type': 'BreadcrumbList',
                            itemListElement: [
                                { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
                                { '@type': 'ListItem', position: 2, name: '허니문박람회 일정', item: `${SITE_URL}/schedule` },
                            ],
                        },
                        {
                            '@type': 'ItemList',
                            name: `${REGION_LABELS} 허니문박람회 일정`,
                            itemListElement: events.map((e, i) => ({ '@type': 'ListItem', position: i + 1, item: e })),
                        },
                    ],
                }}
            />

            <main>
                <nav aria-label="현재 위치" className="mx-auto max-w-[1000px] px-6 pt-6 text-[13px] text-muted">
                    <ol className="m-0 flex list-none gap-1.5 p-0">
                        <li>
                            <Link href="/" className="text-muted hover:text-primary">
                                전체 박람회
                            </Link>
                        </li>
                        <li aria-hidden="true">›</li>
                        <li aria-current="page" className="text-body">
                            허니문박람회 일정
                        </li>
                    </ol>
                </nav>

                <section id="top" className="mx-auto flex max-w-[1000px] flex-col gap-5 px-6 pt-10 pb-12">
                    <Eyebrow>HONEYMOON FAIR SCHEDULE</Eyebrow>
                    <h1 className="m-0 text-[clamp(36px,5vw,52px)] leading-[1.2] font-bold tracking-[-.02em]">
                        허니문박람회 일정
                    </h1>
                    <p className="m-0 max-w-[560px] text-[17px] leading-[1.75] text-body text-pretty">
                        {REGION_LABELS}에서 열리는 반하나투어 허니문박람회(신혼여행박람회) 일정입니다. 지역을
                        골라 장소와 시간을 확인하고 무료로 사전예약하세요.
                    </p>
                </section>

                <section id="schedule" className="mx-auto max-w-[1000px] px-6 pb-24">
                    <ol className="m-0 flex list-none flex-col border-t border-ink p-0">
                        {fairs.map((f) => {
                            const status = statusOf(f.dates?.endDate, today.iso);
                            return (
                                <li
                                    key={f.id}
                                    className="grid gap-x-10 gap-y-4 border-b border-line py-8 sm:grid-cols-[200px_minmax(0,1fr)_auto] sm:items-center"
                                >
                                    <div className="flex flex-col gap-1.5">
                                        <div className="text-xs tracking-[.2em] text-gold">{f.en}</div>
                                        <h2 className="m-0 text-2xl font-bold">
                                            {f.label} 허니문박람회
                                        </h2>
                                        <span
                                            className={`self-start rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                status === '종료' ? 'bg-line text-muted' : 'bg-petal/40 text-primary-dark'
                                            }`}
                                        >
                                            {status}
                                        </span>
                                    </div>
                                    <dl className="m-0 grid gap-x-6 gap-y-3 break-keep sm:grid-cols-2">
                                        <div className="flex flex-col gap-0.5">
                                            <dt className="text-xs font-semibold tracking-[.12em] text-gold">DATE</dt>
                                            <dd className="m-0 text-[17px]">{f.event.dateMain}</dd>
                                            {f.event.dateSub && (
                                                <dd className="m-0 text-[13px] text-muted">{f.event.dateSub}</dd>
                                            )}
                                        </div>
                                        <div className="flex flex-col gap-0.5">
                                            <dt className="text-xs font-semibold tracking-[.12em] text-gold">PLACE</dt>
                                            <dd className="m-0 text-[17px]">{f.location.placeName}</dd>
                                            {f.location.address1 && (
                                                <dd className="m-0 text-[13px] text-muted">
                                                    {[f.location.address1, f.location.address2].filter(Boolean).join(' ')}
                                                </dd>
                                            )}
                                        </div>
                                    </dl>
                                    <Link
                                        href={regionPath(f.id)}
                                        className="rounded bg-primary px-5 py-3.5 text-center text-[15px] font-semibold whitespace-nowrap text-white hover:bg-primary-dark hover:text-white"
                                    >
                                        {f.label} 허니문박람회 사전예약
                                    </Link>
                                </li>
                            );
                        })}
                    </ol>
                </section>
            </main>

            <SiteFooter />
        </div>
    );
}
