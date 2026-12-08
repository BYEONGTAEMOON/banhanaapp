// Admin-editable site content: shape, defaults, and input sanitizing.
// Shared by the public page, the admin editors, and the server actions.
// Every section is stored per region (see lib/regions.ts).

import { DEFAULT_REGION, regionInfo, type RegionId } from './regions';

// `desc` is the perk line under the name, e.g. "리조트 런치&디너 · 풀빌라 4박 무료 업그레이드".
export type PartnerItem = { name: string; image: string; desc: string };
export type PartnerCategory = {
    id: string;
    label: string;
    count: string;
    items: PartnerItem[];
};

export type TickerEntry = { name: string; phone4: string; ago: string };

// `bold` follows `text` in bold, e.g. "…견적과 비교해 봤는데" + "20만 원 더 저렴했어요!"
export type Review = { text: string; bold: string; author: string; image: string };

export type SiteContent = {
    // Header brand and hero copy. `subtitle` may contain line breaks.
    event: {
        brand: string;
        eyebrow: string;
        titleLine1: string;
        titleAccent: string;
        titleRest: string;
        subtitle: string;
        dateMain: string;
        dateSub: string;
    };
    // image '' means the bundled public/assets/hero.jpg.
    hero: { image: string; alt: string };
    reviews: Review[];
    seats: { total: number; left: number };
    location: {
        placeName: string;
        placeAddress: string;
        address1: string;
        address2: string;
        addressNote: string;
        phone: string;
        hours: string;
        notice: string;
        mapQuery: string;
        naverUrl: string;
        tmapUrl: string;
    };
    form: {
        weddingMonths: string[];
        visitDays: string[];
    };
    ticker: { enabled: boolean; entries: TickerEntry[] };
    partners: PartnerCategory[];
};

export type SectionKey = keyof SiteContent;
export const SECTION_KEYS: SectionKey[] = [
    'event',
    'hero',
    'reviews',
    'seats',
    'location',
    'form',
    'ticker',
    'partners',
];

const r = (name: string, image: string, desc: string): PartnerItem => ({
    name,
    image: `/assets/resorts/${image}.jpg`,
    desc,
});

export const DEFAULT_CONTENT: SiteContent = {
    event: {
        brand: 'BANHANATOUR',
        eyebrow: 'BANHANATOUR HONEYMOON FAIR · VOL.2026',
        titleLine1: '대구 신혼여행',
        titleAccent: '허니문',
        titleRest: '박람회',
        subtitle: '상상 그 이상, 오로지 반하나투어 박람회에서만 받을 수 있는 혜택.\n허니문 10년 이상의 전문가가 여행을 도와드립니다.',
        dateMain: '1.9 (토) – 1.10 (일)',
        dateSub: '',
    },
    hero: { image: '', alt: '대구 허니문박람회 – 수상 방갈로와 야자수가 보이는 리조트 수영장' },
    // Sample reviews: replace them with real ones from the admin before launch.
    reviews: [
        {
            text: '같은 리조트, 같은 일정으로 다른 박람회 견적과 비교해 봤는데',
            bold: '반하나투어가 20만 원 더 저렴했어요!',
            author: '김서연 · 박준호 — 발리 허니문',
            image: '',
        },
        {
            text: '여행지를 하나도 정하지 못하고 갔는데 예산이랑 취향을 듣고 딱 맞는 곳을 골라 주셨어요.',
            bold: '막막했던 신혼여행 준비가 한 번에 끝났습니다.',
            author: '이지은 · 최현우 — 코사무이 허니문',
            image: '',
        },
        {
            text: '단독 차량에 단독 가이드라 다른 일행 신경 쓸 일 없이 둘만 오롯이 즐겼어요.',
            bold: '스냅 사진도 인생샷으로 남았습니다.',
            author: '박소영 · 김민재 — 발리 허니문',
            image: '',
        },
        {
            text: '유럽 일정이 복잡해서 걱정했는데 나라별로 동선을 꼼꼼하게 짜 주셨어요.',
            bold: '융프라우 등정권까지 챙겨 주셔서 감동이었어요.',
            author: '정유진 · 이동현 — 서유럽 허니문',
            image: '',
        },
        {
            text: '계약을 강요하지 않고 저희 상황에 맞는 리조트를 추천해 주셔서 편하게 상담받았어요.',
            bold: '여러 견적을 비교하고 결정할 수 있다는 점이 가장 만족스러웠습니다.',
            author: '최다은 · 이승현 — 코사무이 허니문',
            image: '',
        },
        {
            text: '현지에서 비행기 일정이 바뀌었는데 바로 연락이 닿아서 금방 해결해 주셨어요.',
            bold: '1:1 밀착 케어가 뭔지 제대로 느꼈습니다.',
            author: '한지민 · 김도윤 — 발리 허니문',
            image: '',
        },
        {
            text: '풀빌라 무료 업그레이드에 플로팅 조식까지 포함이라 같은 예산으로 훨씬 좋게 다녀왔어요.',
            bold: '생각보다 합리적인 비용으로 꿈꾸던 허니문을 다녀왔습니다.',
            author: '오하늘 · 박지훈 — 코사무이 허니문',
            image: '',
        },
        {
            text: '둘 다 직장인이라 알아볼 시간이 부족했는데 박람회 한 번 방문으로 리조트 비교까지 끝냈어요.',
            bold: '시간도 아끼고 견적도 아꼈습니다.',
            author: '서예린 · 정민수 — 동유럽 허니문',
            image: '',
        },
        {
            text: '맛집이랑 관광지까지 하나하나 알려 주셔서 현지에서 헤맬 일이 없었어요.',
            bold: '말씀만 하면 다 맞춰 주신다는 게 진짜였어요.',
            author: '강수빈 · 이재훈 — 스페인 허니문',
            image: '',
        },
        {
            text: '처음에는 구경만 하려고 방문했는데 상담이 정말 알찼어요. 궁금했던 부분도 꼼꼼하게 설명해 주시고 저희에게 맞는 특전까지 안내해 주셔서',
            bold: '주변 예비부부에게도 추천하고 싶어요!',
            author: '윤채원 · 김태민 — 발리 허니문',
            image: '',
        },
    ],
    seats: { total: 100, left: 23 },
    location: {
        placeName: '대구 신세계백화점',
        placeAddress: '대구 동구 동부로 149 신세계백화점 7층',
        address1: '대구 동구 동부로 149',
        address2: '신세계백화점 7층',
        addressNote: '',
        phone: '010.8827.0696',
        hours: '오전 11:00 ~ 오후 8:00',
        notice: '',
        mapQuery: '대구 동구 동부로 149 신세계백화점',
        naverUrl: '',
        tmapUrl: 'https://tmap.life',
    },
    form: {
        weddingMonths: ['2026년 하반기', '2027년 상반기', '2027년 하반기', '미정'],
        visitDays: ['1/9(토)', '1/10(일)'],
    },
    ticker: {
        enabled: true,
        entries: [
            { name: '정O연', phone4: '2582', ago: '19분 전' },
            { name: '김O훈', phone4: '7710', ago: '7분 전' },
            { name: '이O서', phone4: '0943', ago: '3분 전' },
            { name: '박O민', phone4: '3318', ago: '방금 전' },
        ],
    },
    // Honeymoon-only resorts by destination, recommended PICKs first; every region starts with the same list.
    partners: [
        {
            id: 'bali',
            label: '발리',
            count: '12곳',
            items: [
                r('울루밸리 리트리트', 'bali-ulu-valley-retreat', '프라이빗 풀빌라에서 발리의 아름다운 자연을 만끽하는 럭셔리 리조트'),
                r('사마베 발리 스위트 앤 빌라', 'bali-samabe-suites-villas', '눈부신 인도양 전망과 프라이빗 풀빌라가 선사하는 품격 있는 휴식'),
                r('포시즌스 앳 짐바란 베이', 'bali-four-seasons-jimbaran', '짐바란의 아름다운 선셋과 발리 전통의 감성이 어우러진 럭셔리 리조트'),
                r('블루라군 아비아', 'bali-blue-lagoon-avia', '리조트 런치&디너 · 사누르↔렘봉안 왕복 비용'),
                r('문뚝플랜테이션', 'bali-munduk-plantation', '리조트 런치&디너 + 스파 · 데일리 애프터눈티'),
                r('밤부텔', 'bali-bambu-tel', '리조트 런치&디너&와인 + 마사지 · 데일리 선셋칵테일'),
                r('와카강가', 'bali-wakagangga', '리조트 런치&캔들라이트디너 + 스파 · 와카랜드크루즈 제공'),
                r('원일레븐', 'bali-one-eleven', '리조트 런치&캔들라이트디너 + 스파 · 풀빌라 4박 무료 업그레이드'),
                r('켄란', 'bali-kenran', '리조트 런치&디너 · 리조트 마사지'),
                r('스마트스미냑', 'bali-smart-seminyak', '리조트 런치&디너 + 마사지 · 풀빌라 4박 무료 업그레이드'),
                r('비바라', 'bali-vivara', '리조트 런치&디너 + 마사지 · 풀빌라 4박 무료 업그레이드'),
                r('룸비니', 'bali-lumbini', '리조트 런치&디너 + 마사지 · 풀빌라 4박 무료 업그레이드'),
            ],
        },
        {
            id: 'samui',
            label: '코사무이',
            count: '9곳',
            items: [
                r('W 코사무이', 'samui-w', '파노라마 오션뷰의 우바와 프라이빗 비치 · 한 단계 무료 룸 업그레이드 · 플로팅 조식'),
                r('더 리츠칼튼 코사무이', 'samui-ritz-carlton', '광활한 자연 속 품격 있는 휴양 · 커플 스파 1시간 1회 · 리조트 중식 1회'),
                r('콘래드 코사무이', 'samui-conrad', '다섯 개의 섬이 보이는 절벽 위 선셋 · 리조트 중식 1회 · 리조트 디너 1회'),
                r('아만타라푸라', 'samui-amantara-pura', '플로팅 조식 · 풀빌라 4박 업그레이드'),
                r('온더블루', 'samui-on-the-blue', '플로팅 조식 · 풀빌라 4박 업그레이드'),
                r('힐사이드비치', 'samui-hillside-beach', '플로팅 조식 · 풀빌라 4박 업그레이드'),
                r('통사이베이', 'samui-tongsai-bay', '와인 1병 · 리조트 중식 1회'),
                r('식스센스', 'samui-six-senses', '리조트 중식 1회 · 리조트 디너 1회'),
                r('사이사무이', 'samui-sai-samui', '리조트 중식 1회 · 리조트 디너 1회'),
            ],
        },
        {
            id: 'europe',
            label: '유럽',
            count: '4코스',
            items: [
                r('서유럽', 'europe-west', '각 나라 허니문 전용투어 · 스위스 융프라우 등정권'),
                r('동유럽', 'europe-east', '각 나라 허니문 전용투어 · 근교 도시 관광'),
                r('남유럽', 'europe-south', '풍부한 역사와 눈부신 지중해의 풍경이 어우러진 매력적인 여행지'),
                r('스페인', 'europe-spain', '허니문 전용투어 · 근교 도시 관광'),
            ],
        },
        {
            id: 'maldives',
            label: '몰디브',
            count: '3곳',
            items: [
                r('시암월드', 'maldives-siyam-world', '지루할 틈 없이 다채로운 액티비티와 즐길 거리로 가득한 몰디브의 대형 리조트'),
                r('시루펜푸시', 'maldives-sirru-fen-fushi', "넓고 투명한 라군에서 조용하고 프라이빗한 진짜 휴식을 만끽하는 '비밀의 섬'"),
                r('헤리턴스 아라', 'maldives-heritance-aarah', '수준급 다이닝과 럭셔리한 휴양을 동시에 즐기는 프리미엄 올인클루시브 리조트'),
            ],
        },
        {
            id: 'hawaii',
            label: '하와이',
            count: '3곳',
            items: [
                r('알로힐라니 리조트', 'hawaii-alohilani', '와이키키의 활기와 아름다운 오션뷰가 어우러진 감각적인 리조트'),
                r('힐튼 가든 인 와이키키 비치', 'hawaii-hilton-garden-inn-waikiki', '하와이의 설렘과 여유, 실속 있는 휴식의 완벽한 밸런스'),
                r('쉐라톤 와이키키', 'hawaii-sheraton-waikiki', '다이아몬드 헤드를 바라보는 인피니티풀에서 영화 같은 허니문을 즐길 수 있는 리조트'),
            ],
        },
    ],
};

// Each region's own fair: title, dates, venue and visit-day choices. Everything else
// starts from the Daegu content.
const REGION_FAIRS: Partial<
    Record<
        RegionId,
        {
            event: Partial<SiteContent['event']>;
            location: Partial<SiteContent['location']>;
            visitDays: string[];
        }
    >
> = {
    ulsan: {
        event: { titleLine1: '울산 신선도원', dateMain: '12.12 (토) – 12.13 (일)' },
        location: {
            placeName: '울산 신선도원몰',
            placeAddress: '울산 북구 진장17길 10 신선도원몰 본관 1층 반하나투어',
            address1: '울산 북구 진장17길 10',
            address2: '신선도원몰 본관 1층 반하나투어',
            mapQuery: '울산 북구 진장17길 10',
        },
        visitDays: ['12/12(토)', '12/13(일)'],
    },
    pohang: {
        event: { titleLine1: '포항 신혼여행', dateMain: '12.19 (토) – 12.20 (일)' },
        location: {
            placeName: '롯데백화점 포항점',
            placeAddress: '포항시 북구 학산로 62 롯데백화점',
            address1: '포항시 북구 학산로 62',
            address2: '롯데백화점 포항점',
            mapQuery: '포항시 북구 학산로 62 롯데백화점',
        },
        visitDays: ['12/19(토)', '12/20(일)'],
    },
};

// Other regions start from the Daegu content with their own fair details; a region
// without them shows "추후 안내" until filled in from the admin.
export function defaultContent(region: RegionId): SiteContent {
    if (region === DEFAULT_REGION) return DEFAULT_CONTENT;
    const { label } = regionInfo(region);
    const fair = REGION_FAIRS[region];
    return {
        ...DEFAULT_CONTENT,
        event: fair
            ? { ...DEFAULT_CONTENT.event, ...fair.event }
            : { ...DEFAULT_CONTENT.event, titleLine1: label, dateMain: '일정 추후 안내' },
        hero: { ...DEFAULT_CONTENT.hero, alt: `${label} 허니문박람회 – 수상 방갈로와 야자수가 보이는 리조트 수영장` },
        location: fair
            ? { ...DEFAULT_CONTENT.location, ...fair.location }
            : {
                  ...DEFAULT_CONTENT.location,
                  placeName: `${label} 박람회장 (추후 안내)`,
                  placeAddress: '',
                  address1: `${label} (주소 추후 안내)`,
                  address2: '',
                  mapQuery: label,
              },
        form: fair ? { ...DEFAULT_CONTENT.form, visitDays: fair.visitDays } : DEFAULT_CONTENT.form,
    };
}

export const tickerText = (e: TickerEntry) =>
    `${e.name}님 010-****-${e.phone4} · ${e.ago} 신청 완료`;

export const naverMapUrl = (loc: SiteContent['location']) =>
    loc.naverUrl || `https://map.naver.com/p/search/${encodeURIComponent(loc.mapQuery)}`;

export const googleMapEmbedUrl = (query: string) =>
    `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;

/* ---------- Sanitizing: coerce untrusted input into the expected shape ---------- */

const str = (v: unknown, max = 200) =>
    typeof v === 'string' ? v.trim().slice(0, max) : '';

const strList = (v: unknown, maxItems = 30) =>
    Array.isArray(v) ? v.map((x) => str(x, 60)).filter(Boolean).slice(0, maxItems) : [];

const int = (v: unknown, min: number, max: number) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;
};

const obj = (v: unknown): Record<string, unknown> =>
    v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {};

// Only same-site asset paths and https URLs are allowed as image/link targets.
// Site paths or https URLs only; "//host" (protocol-relative) would point off-site.
const safeUrl = (v: unknown) => {
    const s = str(v, 500);
    return (s.startsWith('/') && !s.startsWith('//')) || s.startsWith('https://') ? s : '';
};

export const sanitize: { [K in SectionKey]: (v: unknown) => SiteContent[K] } = {
    event(v) {
        const o = obj(v);
        return {
            brand: str(o.brand, 40),
            eyebrow: str(o.eyebrow, 80),
            titleLine1: str(o.titleLine1, 40),
            titleAccent: str(o.titleAccent, 40),
            titleRest: str(o.titleRest, 40),
            subtitle: str(o.subtitle, 300),
            dateMain: str(o.dateMain, 60),
            dateSub: str(o.dateSub, 60),
        };
    },
    hero(v) {
        const o = obj(v);
        return { image: safeUrl(o.image), alt: str(o.alt, 100) };
    },
    reviews(v) {
        return (Array.isArray(v) ? v : [])
            .map((r) => {
                const o = obj(r);
                return {
                    text: str(o.text, 500),
                    bold: str(o.bold, 200),
                    author: str(o.author, 80),
                    image: safeUrl(o.image),
                };
            })
            .filter((r) => r.text || r.bold)
            .slice(0, 40);
    },
    seats(v) {
        const o = obj(v);
        const total = int(o.total, 1, 100000);
        return { total, left: int(o.left, 0, total) };
    },
    location(v) {
        const o = obj(v);
        const address1 = str(o.address1);
        return {
            placeName: str(o.placeName),
            placeAddress: str(o.placeAddress),
            address1,
            address2: str(o.address2),
            addressNote: str(o.addressNote),
            phone: str(o.phone, 40),
            hours: str(o.hours, 80),
            notice: str(o.notice, 300),
            mapQuery: str(o.mapQuery) || address1,
            naverUrl: safeUrl(o.naverUrl),
            tmapUrl: safeUrl(o.tmapUrl),
        };
    },
    form(v) {
        const o = obj(v);
        const weddingMonths = strList(o.weddingMonths);
        const visitDays = strList(o.visitDays);
        return {
            weddingMonths: weddingMonths.length ? weddingMonths : DEFAULT_CONTENT.form.weddingMonths,
            visitDays: visitDays.length ? visitDays : DEFAULT_CONTENT.form.visitDays,
        };
    },
    ticker(v) {
        const o = obj(v);
        const entries = (Array.isArray(o.entries) ? o.entries : [])
            .map((e) => {
                const r = obj(e);
                return {
                    name: str(r.name, 20),
                    phone4: str(r.phone4, 4).replace(/\D/g, '').padStart(4, '0'),
                    ago: str(r.ago, 20),
                };
            })
            .filter((e) => e.name)
            .slice(0, 100);
        return { enabled: o.enabled !== false, entries };
    },
    partners(v) {
        return (Array.isArray(v) ? v : [])
            .map((c, i) => {
                const r = obj(c);
                return {
                    id: str(r.id, 40) || `cat-${i}`,
                    label: str(r.label, 30),
                    count: str(r.count, 20),
                    items: (Array.isArray(r.items) ? r.items : [])
                        .map((it) => {
                            const x = obj(it);
                            return { name: str(x.name, 60), image: safeUrl(x.image), desc: str(x.desc, 120) };
                        })
                        .filter((it) => it.name)
                        .slice(0, 50),
                };
            })
            .filter((c) => c.label)
            .slice(0, 12);
    },
};

/* ---------- Random applicant generator for the ticker ---------- */

const SURNAMES = '김이박최정강조윤장임한오서신권황안송류홍';
const GIVEN = '민서지수현은하윤예준도건우진영아연유채원나경';
const pick = (s: string) => s[Math.floor(Math.random() * s.length)];

export function randomTickerEntries(count: number): TickerEntry[] {
    const minutes = Array.from({ length: count }, () => Math.floor(Math.random() * 60))
        .sort((a, b) => b - a);
    return minutes.map((m) => ({
        name: `${pick(SURNAMES)}O${pick(GIVEN)}`,
        phone4: String(Math.floor(Math.random() * 10000)).padStart(4, '0'),
        ago: m < 1 ? '방금 전' : `${m}분 전`,
    }));
}
