import { REGION_LABELS } from '@/lib/regions';

export const NAV = [
    { href: '#benefits', label: '혜택' },
    { href: '#partners', label: '특가 프로모션' },
    { href: '#reviews', label: '후기' },
    { href: '#trust', label: '안전한 여행사' },
    { href: '#location', label: '오시는 길' },
];

export const WHY = [
    {
        stat: '평균 10%',
        highlight: '10%',
        title: '견적 할인',
        desc: '할인 비교 쌉가능. 전국 대비 최저 견적으로 보내드립니다.',
    },
    {
        stat: '10년 무사고',
        highlight: '무사고',
        title: '10년 경력 허니문 여행사',
        desc: '산전수전 다 겪고 버텼습니다. 단 한 번의 사고도 없었습니다.',
    },
    {
        stat: '10억 보험',
        highlight: '보험',
        title: '여행업자배상책임 보험 가입',
        desc: '보증보험까지 가입해 안전한 여행의 기본을 준비하고 있습니다.',
    },
];

// Each detail is a list of [plain text, bold text] pairs joined with " · ".
export const BENEFITS: {
    value: string;
    title: string;
    details: [string, string][];
}[] = [
    {
        value: '1:1 맞춤',
        title: '허니문 전문가 상담',
        details: [
            ['허니문 경력', '10년 이상 전문가'],
            ['합리적인 금액과 예산', '일정 맞춤'],
            ['출발부터 귀국까지', '1:1 밀착 케어'],
        ],
    },
    {
        value: '평균 10%',
        title: '견적 할인',
        details: [
            ['같은 상품 기준 반하나투어', '220만 원'],
            ['타 박람회', '230만 원'],
            ['웨딩박람회', '240만 원'],
        ],
    },
    {
        value: '발리',
        title: '발리 단독 특전',
        details: [
            ['둘만의', '단독차량 & 단독가이드'],
            ['허니문 단독', '스냅촬영'],
            ['전일정', '데일리 마사지'],
            ['플로팅 조식', '1회 (리조트별 상이)'],
        ],
    },
    {
        value: '코사무이',
        title: '코사무이 단독 특전',
        details: [
            ['허니문', '스냅촬영'],
            ['플로팅 조식', '1회'],
            ['전일정 기사·가이드 팁', '포함'],
            ['2인 액티비티', '$300 상당'],
        ],
    },
    {
        value: '유럽',
        title: '유럽 단독 특전',
        details: [
            ['각 나라', '허니문 전용투어'],
            ['스위스', '융프라우 등정권'],
            ['근교 도시', '관광'],
        ],
    },
    {
        value: '모든 지역',
        title: '박람회 특별혜택',
        details: [
            ['박람회 당일 현장 계약 시', '추가 할인'],
            ['26인치 여행용 캐리어', '증정'],
            ['여행지별', '맞춤 특전 제공'],
        ],
    },
];

// "안전한 여행사" cards: why the agency can be trusted with the trip.
export const TRUST: { title: string; desc: string }[] = [
    {
        title: '10년 경력 여행사',
        desc: '산전수전 다 겪고 버텼습니다.',
    },
    {
        title: '10년 무사고',
        desc: '단 한 번의 사고도 없었습니다.',
    },
    {
        title: '여행업자배상책임 10억 보험',
        desc: '메리츠화재 증권번호 14850-354',
    },
    {
        title: '인·허가 보증보험 가입',
        desc: '서울보증보험으로 저희가 지켜드릴게요.',
    },
    {
        title: '여행자 보험 인증',
        desc: '여행자배상·여행자상해 보험 인증 여행사입니다.',
    },
    {
        title: '보험 파트너사',
        desc: 'SGI서울보증 · 메리츠화재 · KB손해보험 · 한화손해보험',
    },
    {
        title: '고객만족도 1등',
        desc: '서비스 · 제품 All 5.0 / 5.0 만점',
    },
    {
        title: '신용점수 999점',
        desc: '전국 어디든지 고객님 곁에 있는 여행사입니다.',
    },
];

// "인기 허니문 여행지" cards on "/". Only perks and resorts the site already lists
// (BENEFITS above, the partner resorts in lib/site-content.ts).
export const DESTINATIONS: { en: string; title: string; desc: string }[] = [
    {
        en: 'MALDIVES',
        title: '몰디브 허니문',
        desc: '투명한 라군 위 프라이빗 리조트에서 보내는 휴양형 신혼여행. 올인클루시브 리조트부터 액티비티가 풍부한 대형 리조트까지 예산에 맞춰 비교해 드립니다.',
    },
    {
        en: 'BALI',
        title: '발리 허니문',
        desc: '프라이빗 풀빌라와 단독 차량·단독 가이드, 허니문 스냅촬영, 전 일정 데일리 마사지까지 반하나투어 단독 특전으로 준비합니다.',
    },
    {
        en: 'HAWAII',
        title: '하와이 허니문',
        desc: '와이키키 오션뷰 리조트에서 휴양과 액티비티를 함께 즐기는 신혼여행. 리조트별 위치와 견적을 1:1로 비교해 드립니다.',
    },
    {
        en: 'EUROPE',
        title: '유럽 신혼여행',
        desc: '서유럽·동유럽·남유럽·스페인 허니문 전용투어와 스위스 융프라우 등정권 특전까지, 나라별 동선을 꼼꼼하게 설계합니다.',
    },
];

// "허니문 걱정 노놉" promises, listed next to the reservation form.
export const PROMISES = [
    '어디든지 가고 싶은 지역 말씀해 주세요.',
    '관광지 · 맛집 · 재밌는 거 다 알려드릴게요.',
    '가장 안전하게 여행 보내드릴게요.',
    '감성 가득한 신혼여행 만들어 드릴게요.',
];

export const FAQS = [
    {
        q: '허니문박람회에 방문하면 어떤 혜택이 있나요?',
        a: '허니문 10년 이상 경력의 전문가와 1:1 맞춤 상담을 받으실 수 있습니다. 발리 · 코사무이 · 몰디브 · 하와이 · 유럽 등 지역별 얼리버드 특가와 단독 특전, 현장 계약 추가 할인, 26인치 여행용 캐리어 증정 혜택을 한자리에서 확인해 보세요.',
    },
    {
        q: '허니문박람회 일정은 어디서 확인하나요?',
        a: `${REGION_LABELS} 허니문박람회(신혼여행박람회)의 날짜와 장소는 허니문박람회 일정 페이지와 각 지역 페이지에서 확인하실 수 있습니다. 방문하실 지역을 골라 무료로 사전예약하시면 허니문 전문 담당자가 확인 연락을 드립니다.`,
    },
    {
        q: '다른 곳에서 받은 견적과 비교해도 되나요?',
        a: '물론입니다. 받아 두신 견적서를 가져오시면 같은 리조트, 같은 일정 기준으로 비교해 드립니다. 반하나투어는 평균 10% 할인된 견적으로 전국 대비 최저 견적을 안내해 드립니다.',
    },
    {
        q: '아직 여행지를 정하지 못했는데 방문해도 되나요?',
        a: '네, 괜찮습니다. 원하시는 분위기와 예산, 결혼 일정을 말씀해 주시면 휴양지부터 유럽까지 두 분께 맞는 여행지와 리조트를 추천해 드립니다.',
    },
    {
        q: '예산에 맞춰 일정을 짤 수 있나요?',
        a: '합리적인 금액과 예산에 맞춰 일정을 설계해 드립니다. 리조트 조합, 풀빌라 업그레이드, 포함 특전까지 꼼꼼히 비교해 불필요한 비용 없이 준비하실 수 있습니다.',
    },
    {
        q: '여행 중 문제가 생기면 어떻게 하나요?',
        a: '출발부터 귀국까지 1:1 밀착 케어로 도와드립니다. 반하나투어는 여행업자배상책임 10억 보험과 인·허가 보증보험에 가입된 여행사로, 10년간 무사고로 운영해 왔습니다.',
    },
    {
        q: '꼭 계약해야 하나요?',
        a: '꼭 계약하실 필요는 없습니다. 충분히 상담받고 견적을 비교해 보세요. 평생 한 번뿐인 신혼여행인 만큼 원하시는 조건을 꼼꼼히 확인하고 신중하게 결정하시는 것이 좋습니다.',
    },
];

// Consent notices shown under the reservation form checkboxes.
export type ConsentNotice = { label: string; value: string }[];

export const PRIVACY_NOTICE: ConsentNotice = [
    { label: '수집 항목', value: '이름, 휴대폰 번호, 결혼 예정 시기, 방문 희망일' },
    { label: '이용 목적', value: '허니문 박람회 사전예약 접수, 방문 일정 확인 및 상담 안내 연락' },
    { label: '보유 기간', value: '박람회 종료 후 1년까지 보관 후 파기 (삭제를 요청하시면 즉시 파기)' },
    { label: '동의 거부', value: '동의를 거부할 수 있으며, 거부 시 사전예약 신청이 제한됩니다.' },
];

export const MARKETING_NOTICE: ConsentNotice = [
    { label: '수집 항목', value: '이름, 휴대폰 번호' },
    { label: '이용 목적', value: '허니문·여행 이벤트 혜택 및 박람회 일정 안내 (문자, 전화)' },
    { label: '보유 기간', value: '동의를 철회할 때까지' },
    { label: '동의 거부', value: '동의하지 않아도 사전예약 신청은 가능합니다.' },
];
