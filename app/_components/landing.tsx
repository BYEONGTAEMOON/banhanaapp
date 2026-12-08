import Image from 'next/image';
import Link from 'next/link';
import { Faq } from './faq';
import { Partners } from './partners';
import { ReservationProvider } from './reservation-context';
import { ReviewSlider } from './review-slider';
import { RsvpForm } from './rsvp-form';
import { BenefitsSection, Eyebrow, JsonLd, SectionTitle, SiteFooter, SiteHeader, WhySection } from './sections';
import { StickyCta } from './sticky-cta';
import { Ticker } from './ticker';
import { NAV, PROMISES, TRUST } from '../_content';
// Static import: the URL carries a content hash, so replacing the file always shows the new image.
// Used unless an image was uploaded from the admin (hero.image).
import heroImage from '@/public/assets/hero.jpg';
import reviewMainImage from '@/public/assets/review-main.jpg';
import { getSiteContent } from '@/lib/content';
import { regionInfo, type RegionId } from '@/lib/regions';
import { kstToday, regionJsonLd } from '@/lib/seo';
import { googleMapEmbedUrl, naverMapUrl, tickerText } from '@/lib/site-content';

function Stars({ className }: { className: string }) {
    return (
        <div role="img" className={`text-rose ${className}`} aria-label="별점 5점">
            ★★★★★
        </div>
    );
}

// The whole landing page for one region, served at "/[region]".
export async function Landing({ region }: { region: RegionId }) {
    const [content, today] = await Promise.all([getSiteContent(region), kstToday()]);
    const { event, hero, reviews, seats, location, form, ticker, partners } = content;
    const seatsPct = `${Math.round(((seats.total - seats.left) / seats.total) * 100)}%`;
    const { label } = regionInfo(region);
    // Until the admin fills in the venue it reads "… (추후 안내)".
    const venueKnown = !location.placeName.includes('추후');

    return (
        <ReservationProvider>
            <div className="min-h-screen bg-cream">
                {ticker.enabled && (
                    <Ticker items={ticker.entries.map(tickerText)} />
                )}

                <SiteHeader brand={event.brand} nav={NAV} ctaHref="#rsvp" />

                <JsonLd data={regionJsonLd(region, content, today)} />

                <main>
                {/* Breadcrumb: 전체 박람회 › 대구 허니문박람회 */}
                <nav aria-label="현재 위치" className="mx-auto max-w-[1200px] px-6 pt-6 text-[13px] text-muted">
                    <ol className="m-0 flex list-none gap-1.5 p-0">
                        <li>
                            <Link href="/" className="text-muted hover:text-primary">
                                전체 박람회
                            </Link>
                        </li>
                        <li aria-hidden="true">›</li>
                        <li aria-current="page" className="text-body">
                            {label} 허니문박람회
                        </li>
                    </ol>
                </nav>

                {/* Hero */}
                <section
                    id="top"
                    className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-center gap-14 px-6 pt-8 pb-[72px]"
                >
                    <div className="flex flex-col gap-7">
                        <div className="text-[13px] tracking-[.32em] text-mauve">
                            {event.eyebrow}
                        </div>
                        <h1 className="m-0 text-[clamp(40px,5.6vw,60px)] leading-[1.18] font-bold tracking-[-.02em] text-balance">
                            {event.titleLine1}
                            <br />
                            <span className="text-primary">
                                {event.titleAccent}
                            </span>{' '}
                            {event.titleRest}
                        </h1>
                        <p className="m-0 max-w-[440px] text-[17px] leading-[1.75] whitespace-pre-line text-body text-pretty">
                            {event.subtitle}
                        </p>

                        <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-5 rounded border border-line bg-paper p-6">
                            <div className="flex flex-col gap-1.5">
                                <div className="text-xs font-semibold tracking-[.12em] text-gold">
                                    DATE
                                </div>
                                <div className="text-lg font-semibold">
                                    {event.dateMain}
                                </div>
                                {event.dateSub && (
                                    <div className="text-[13px] text-muted">
                                        {event.dateSub}
                                    </div>
                                )}
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <div className="text-xs font-semibold tracking-[.12em] text-gold">
                                    PLACE
                                </div>
                                <div className="text-lg font-semibold">
                                    {location.placeName}
                                </div>
                                <div className="text-[13px] text-muted">
                                    {location.placeAddress}
                                </div>
                            </div>
                        </div>

                        <div className="flex max-w-[520px] flex-col gap-2.5">
                            <div className="flex justify-between text-[13px] text-body">
                                <span>행사 주 {seats.total}팀 한정</span>
                                <span>
                                    잔여{' '}
                                    <strong className="text-rose">
                                        {seats.left}석
                                    </strong>
                                </span>
                            </div>
                            <div className="h-1 overflow-hidden rounded-[2px] bg-line">
                                <div
                                    className="h-full bg-primary"
                                    style={{ width: seatsPct }}
                                />
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <a
                                href="#rsvp"
                                className="rounded bg-primary px-8 py-[17px] text-base font-semibold text-white shadow-[0_10px_24px_-12px_rgba(21,85,159,.55)] hover:bg-primary-dark hover:text-white"
                            >
                                무료 사전예약하기
                            </a>
                            <a
                                href="#benefits"
                                className="rounded border border-taupe px-7 py-4 text-base font-semibold text-primary hover:bg-paper"
                            >
                                혜택 먼저 보기
                            </a>
                        </div>
                    </div>

                    <div className="relative aspect-[4/5] max-h-[720px] w-full justify-self-center">
                        <Image
                            src={hero.image || heroImage}
                            alt={hero.alt}
                            fill
                            preload
                            sizes="(max-width: 1000px) 100vw, 560px"
                            className="rounded-[200px_200px_4px_4px] object-cover"
                        />
                    </div>
                </section>

                <WhySection />

                <BenefitsSection title={`박람회 등록 ${seats.total}팀에게만`} />

                {/* RSVP */}
                <section id="rsvp" className="bg-primary">
                    <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-start gap-14 px-6 py-24">
                        <div className="flex flex-col gap-5 text-white/90">
                            <div className="text-[30px] font-semibold text-champagne">
                                Bon voyage
                            </div>
                            <h2 className="m-0 text-[clamp(32px,4vw,48px)] leading-[1.3] font-bold text-white">
                                허니문 걱정 노놉.
                                <br />
                                말씀만 해주세요.
                            </h2>
                            <p className="m-0 max-w-[400px] text-base leading-[1.75] text-white/80">
                                걱정 하나 없이, 저희가 1부터 100까지 전부
                                맞춰드릴게요. 사전예약 후 허니문 전문 담당자가
                                확인 연락을 드립니다.
                            </p>
                            <ul className="m-0 mt-2 flex list-none flex-col gap-2.5 p-0 text-[15px] text-white/90">
                                {PROMISES.map((item) => (
                                    <li key={item} className="flex gap-2.5">
                                        <span className="text-champagne">
                                            ✓
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded bg-paper p-[clamp(24px,4vw,40px)] shadow-[0_30px_60px_-30px_rgba(0,0,0,.5)]">
                            <RsvpForm
                                region={region}
                                weddingMonths={form.weddingMonths}
                                visitDays={form.visitDays}
                            />
                        </div>
                    </div>
                </section>

                {/* Partners */}
                <section
                    id="partners"
                    className="mx-auto max-w-[1200px] px-6 py-24"
                >
                    <div className="mb-10 flex flex-col items-center gap-3.5 text-center">
                        <Eyebrow>EARLY BIRD</Eyebrow>
                        <SectionTitle>
                            허니문 얼리버드 특가 프로모션
                        </SectionTitle>
                        <p className="m-0 max-w-[620px] text-[15px] leading-[1.7] break-keep text-muted text-balance">
                            발리, 유럽, 몰디브, 하와이, 푸켓, 코사무이, 칸쿤, 괌,
                            모리셔스 등 인기 지역 총출동. 커플 최대 할인에
                            서비스 보장제로 안심여행을 보장합니다.
                        </p>
                    </div>
                    <Partners categories={partners} />
                </section>

                {/* Reviews */}
                <section id="reviews" className="bg-sand">
                    <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-6 py-24">
                        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-center gap-12">
                            <div className="relative aspect-[4/5] max-h-[600px] w-full">
                                <Image
                                    src={reviewMainImage}
                                    alt="바다가 내려다보이는 인피니티풀 리조트"
                                    fill
                                    sizes="(max-width: 900px) 100vw, 560px"
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex flex-col gap-6">
                                <Eyebrow as="h2">REVIEWS · 허니문 고객 후기</Eyebrow>
                                <Stars className="tracking-[4px]" />
                                <blockquote className="m-0 text-[clamp(22px,2.4vw,30px)] leading-[1.6] font-medium text-pretty">
                                    “같은 리조트, 같은 일정인데 다른 박람회
                                    견적보다{' '}
                                    <span className="font-bold text-primary">
                                        20만 원
                                    </span>
                                    이나 저렴했어요. 단독 특전까지 챙겨 주셔서
                                    최고의 허니문이었습니다.”
                                </blockquote>
                                <div className="text-sm text-muted">
                                    김지은 · 이준호 — 발리 허니문
                                </div>
                            </div>
                        </div>
                        <ReviewSlider reviews={reviews} />
                    </div>
                </section>

                {/* Trust */}
                <section
                    id="trust"
                    className="mx-auto max-w-[1200px] px-6 py-24"
                >
                    <div className="mb-12 flex flex-col items-center gap-3.5 text-center">
                        <Eyebrow>SAFE TRAVEL AGENCY</Eyebrow>
                        <SectionTitle>안전한 여행사, 반하나투어</SectionTitle>
                        <p className="m-0 text-[15px] text-muted">
                            항상 고객님과 함께하는 믿을 수 있는 여행사입니다.
                        </p>
                    </div>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-4">
                        {TRUST.map((t, i) => (
                            <div
                                key={t.title}
                                className="flex flex-col gap-2 border border-line bg-paper p-6"
                            >
                                <div className="text-4xl font-bold text-primary/30">
                                    {String(i + 1).padStart(2, '0')}
                                </div>
                                <h3 className="m-0 mt-2 text-lg leading-[1.4] font-bold break-keep">
                                    {t.title}
                                </h3>
                                <div className="text-sm leading-[1.6] break-keep text-muted">
                                    {t.desc}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* FAQ */}
                <section id="faq" className="mx-auto max-w-[900px] px-6 py-24">
                    <div className="mb-10 flex flex-col items-center gap-3.5 text-center">
                        <Eyebrow>FAQ</Eyebrow>
                        <SectionTitle className="leading-normal">
                            자주 묻는 질문
                        </SectionTitle>
                    </div>
                    <Faq />
                </section>

                {/* Location */}
                <section id="location" className="bg-sand">
                    <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] gap-10 px-6 py-24">
                        <div className="flex flex-col gap-7">
                            <div className="flex flex-col gap-3.5">
                                <Eyebrow>LOCATION</Eyebrow>
                                <SectionTitle className="leading-normal">
                                    오시는 길
                                </SectionTitle>
                                {venueKnown && (
                                    <p className="m-0 text-[15px] leading-[1.7] break-keep text-muted">
                                        {label} 허니문박람회는 {location.placeName}에서 열립니다.
                                    </p>
                                )}
                            </div>
                            <div className="flex flex-col gap-2">
                                <div className="text-[13px] font-semibold tracking-widest text-mauve">
                                    ADDRESS
                                </div>
                                <div className="text-[17px] leading-[1.6]">
                                    {location.address1}
                                    {location.address2 && (
                                        <>
                                            <br />
                                            {location.address2}
                                        </>
                                    )}
                                </div>
                                {location.addressNote && (
                                    <div className="text-sm leading-[1.7] text-muted">
                                        {location.addressNote}
                                    </div>
                                )}
                            </div>
                            <div className="flex flex-col gap-2 border-t border-taupe pt-6">
                                <div className="text-[13px] font-semibold tracking-widest text-mauve">
                                    Customer Service Center
                                </div>
                                {location.phone && (
                                    <div className="text-[15px] leading-[1.7]">
                                        <b>문의</b> · {location.phone}
                                    </div>
                                )}
                                {location.hours && (
                                    <div className="text-[15px] leading-[1.7]">
                                        <b>영업시간</b> · {location.hours}
                                    </div>
                                )}
                                {location.notice && (
                                    <div className="text-sm leading-[1.7] text-rose">
                                        {location.notice}
                                    </div>
                                )}
                            </div>
                            <div className="flex flex-wrap gap-2.5">
                                <a
                                    href={naverMapUrl(location)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded border border-taupe bg-paper px-5 py-[13px] text-sm font-semibold text-ink"
                                >
                                    네이버 지도
                                </a>
                                {location.tmapUrl && (
                                    <a
                                        href={location.tmapUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="rounded border border-taupe bg-paper px-5 py-[13px] text-sm font-semibold text-ink"
                                    >
                                        TMAP
                                    </a>
                                )}
                                <a
                                    href="#rsvp"
                                    className="rounded bg-primary px-5 py-[13px] text-sm font-semibold text-white hover:text-white"
                                >
                                    사전 예약하기
                                </a>
                            </div>
                        </div>
                        <div className="min-h-[420px] overflow-hidden rounded bg-parchment">
                            <iframe
                                title="박람회 위치 지도"
                                src={googleMapEmbedUrl(location.mapQuery)}
                                loading="lazy"
                                className="block size-full min-h-[420px] border-0 [filter:grayscale(.2)]"
                            />
                        </div>
                    </div>
                </section>

                </main>

                <SiteFooter />

                <StickyCta seatsLeft={seats.left} />
            </div>
        </ReservationProvider>
    );
}
