// 사이트 문구. 한국어(ko)와 영어(en)를 같은 구조로 둔다.
// 회사 정보 출처: 회사소개서.pptx (2025)

export type Lang = 'ko' | 'en';

export const company = {
  phone: '031-336-2762',
  phoneIntl: '+82-31-336-2762',
  fax: '031-336-2764',
  email: 'dhcns2762@naver.com',
  founded: 2003,
};

export const clients = [
  // 업종이 섞여 보이도록 순서를 정함
  { id: 'hyundai', ko: '현대자동차', en: 'Hyundai Motor' },
  { id: 'koreanair', ko: '대한항공', en: 'Korean Air' },
  { id: 'spc', ko: 'SPC', en: 'SPC Group' },
  { id: 'samsungcnt', ko: '삼성물산', en: 'Samsung C&T' },
  { id: 'kia', ko: '기아', en: 'Kia' },
  { id: 'kumho', ko: '금호타이어', en: 'Kumho Tire' },
  { id: 'glovis', ko: '현대글로비스', en: 'Hyundai Glovis' },
  { id: 'mobis', ko: '현대모비스', en: 'Hyundai Mobis' },
  { id: 'mando', ko: 'HL만도', en: 'HL Mando' },
  { id: 'wia', ko: '현대위아', en: 'Hyundai WIA' },
];

export const t = {
  ko: {
    name: '대흥씨엔에스',
    legal: '대흥씨엔에스 주식회사',
    address: '경기도 용인시 처인구 이동읍 안터로15번길 25',
    nav: [
      { href: '/about', label: '회사소개' },
      { href: '/products', label: '제품' },
      { href: '/facility', label: '생산·품질' },
      { href: '/clients', label: '납품실적' },
    ],
    cta: '견적 문의',
    catalog: '카탈로그 받기',
    skip: '본문 바로가기',
    langSwitch: { href: '/en/', label: 'English' },
    menu: '메뉴',

    hero: {
      title: '품질은 포장에서\n완성됩니다',
      body: '생산부터 배송까지, 직접 책임지는 포장필름 파트너',
      alt: '대흥CNS 용인 공장의 압출기가 필름을 뽑아 올리는 모습',
    },

    facts: [
      { value: '2003', unit: '년', label: '설립, 23년째 포장필름 생산' },
      { value: '500', unit: '톤', label: '월 생산능력, 압출기 14대' },
      { value: '30', unit: '곳+', label: '납품 기업, 자동차·항공·식품·물류' },
      { value: '4', unit: '개국', label: '수출, 멕시코·슬로바키아·인도·베트남' },
    ],

    clientsTitle: '자동차부터 식품까지\n여러 산업이 대흥 필름을 씁니다',

    productsTitle: '제품',
    productsBody: 'PE·PP 원료를 직접 압출해 두께, 폭, 인쇄, 가공 형태를 주문에 맞춰 만듭니다.',
    productsMore: '전체 제품 보기',
    products: [
      { id: 'vci', photo: 'prod-vci', name: '방청필름 · 방청 BAG', use: '금속 제품과 부품의 녹 방지. 장거리·수출 포장' },
      { id: 'ldpe', photo: 'prod-ldpe', name: 'LDPE 필름', use: '부드럽고 질긴 범용 포장, 농업용' },
      { id: 'hdpe', photo: 'prod-hdpe', name: 'HDPE 필름', use: '얇고 단단한 산업용 포장재' },
      { id: 'pp', photo: 'prod-pp', name: 'PP 필름', use: '투명도가 높은 의류·식품·앨범 포장' },
      { id: 'seat-cover', photo: 'prod-seat', name: '차량 시트 커버', use: '완성 시트의 먼지·오염 방지(Dust Cover)' },
      { id: 'export', photo: 'prod-export', name: '수출용 포장재', use: '장거리 해상 운송, 팔레트·화물 포장' },
      { id: 'opp-tape', photo: 'prod-tape', name: 'OPP 테이프', use: '박스 밀봉용 포장 테이프' },
    ],

    plant: {
      title: '용인에 공장 두 곳,\n대지 3,100평',
      body: '2017년 제2공장을 더해 압출기 14대, 실링기 15대, 인쇄·가공 설비와 화물차 10대를 한 울타리 안에서 운영합니다.',
      alt: '대흥CNS 용인 제1공장 외관',
      more: '설비 자세히 보기',
    },

    processTitle: '원료가 들어와서 고객사에 닿기까지',
    processBody: '외주 없이 한 공장에서 이어지기 때문에 납기와 품질을 직접 책임집니다.',
    process: [
      { photo: 'line-05', name: '원료 입고', desc: 'LDPE·HDPE·PP 원료와 배합' },
      { photo: 'line-01', name: '압출', desc: '압출기 14대, 월 500톤' },
      { photo: 'line-03', name: '인쇄', desc: '2도 인쇄로 로고·표기' },
      { photo: 'line-04', name: '가공', desc: '실링·절단·밴딩, 최대 폭 4m' },
      { photo: 'lab-01', name: '검사', desc: '자체 연구소 시험성적서' },
      { photo: 'logi-01', name: '배송', desc: '자체 차량 10대로 직접 납품' },
    ],

    qualityTitle: '품질은 시험성적서로 확인하실 수 있습니다',
    qualityBody: '2019년 세운 대흥기술연구소에서 항온항습·인장·신장 시험을 하고, 납품 제품의 시험성적서를 발급합니다.',
    certs: [
      { name: 'ISO 9001', desc: '품질경영시스템' },
      { name: 'ISO 14001', desc: '환경경영시스템' },
      { name: 'GRS', desc: '재활용 원료 함유 인증' },
      { name: '현대모비스 우수업체', desc: '2014년 선정' },
    ],

    contactBar: {
      title: '견적·샘플 문의',
      desc: '용도와 규격만 알려주세요. 견적과 샘플을 보내드립니다.',
      button: '문의하기',
      call: '전화하기',
    },
    contactTitle: '필요한 규격을 알려주시면 견적을 보내드립니다',
    contactBody: '용도, 두께, 폭, 수량을 적어 보내주세요. 샘플도 보내드립니다.',
    contactPhone: '전화',
    contactMail: '이메일',

    footer: {
      ceo: '대표이사 김기섭',
      biz: '사업자등록번호 확인 필요',
      plant1: '제1공장 · 본사',
      plant2: '제2공장',
      plant2Addr: '경기도 용인시 처인구 이동읍 안터로45번길 30',
      privacy: '개인정보처리방침',
    },
  },

  en: {
    name: 'DAEHEUNG CNS',
    legal: 'DAEHEUNG CNS Co., Ltd.',
    address: '25, Anteo-ro 15beon-gil, Idong-eup, Cheoin-gu, Yongin-si, Gyeonggi-do, Korea',
    nav: [
      { href: '/en/about', label: 'Company' },
      { href: '/en/products', label: 'Products' },
      { href: '/en/facility', label: 'Production' },
      { href: '/en/clients', label: 'Clients' },
    ],
    cta: 'Request a quote',
    catalog: 'Get the catalogue',
    skip: 'Skip to content',
    langSwitch: { href: '/', label: '한국어' },
    menu: 'Menu',

    hero: {
      title: 'Quality is finished\nin the packaging',
      body: 'Your packaging film partner, responsible from production to delivery',
      alt: 'Blown film extruder at the DAEHEUNG CNS plant in Yongin',
    },

    facts: [
      { value: '2003', unit: '', label: 'Founded; making packaging film ever since' },
      { value: '500', unit: 't', label: 'Monthly capacity on 14 extruders' },
      { value: '30', unit: '+', label: 'Client companies in auto, aviation, food and logistics' },
      { value: '4', unit: '', label: 'Export countries: Mexico, Slovakia, India, Vietnam' },
    ],

    clientsTitle: 'From cars to food,\nmany industries use our film',

    productsTitle: 'Products',
    productsBody: 'We extrude PE and PP in-house, so thickness, width, print and converting are made to your order.',
    productsMore: 'All products',
    products: [
      { id: 'vci', photo: 'prod-vci', name: 'VCI anti-rust film & bags', use: 'Corrosion protection for metal goods and parts in long transit' },
      { id: 'ldpe', photo: 'prod-ldpe', name: 'LDPE film', use: 'Soft, tough general packaging and agricultural film' },
      { id: 'hdpe', photo: 'prod-hdpe', name: 'HDPE film', use: 'Thin, stiff industrial packaging' },
      { id: 'pp', photo: 'prod-pp', name: 'PP film', use: 'High-clarity film for apparel, food and albums' },
      { id: 'seat-cover', photo: 'prod-seat', name: 'Seat dust covers', use: 'Keeps finished car seats clean in transit' },
      { id: 'export', photo: 'prod-export', name: 'Export packaging', use: 'Long sea freight, pallet and cargo wrapping' },
      { id: 'opp-tape', photo: 'prod-tape', name: 'OPP tape', use: 'Carton sealing tape' },
    ],

    plant: {
      title: 'Two plants in Yongin,\n10,000 m² of site',
      body: 'Since adding Plant 2 in 2017 we run 14 extruders, 15 sealing machines, printing and converting lines and 10 trucks inside one fence.',
      alt: 'Exterior of DAEHEUNG CNS Plant 1 in Yongin',
      more: 'See our equipment',
    },

    processTitle: 'From resin to your door',
    processBody: 'Every step runs in one company, so we answer for lead time and quality ourselves.',
    process: [
      { photo: 'line-05', name: 'Resin', desc: 'LDPE, HDPE and PP resin and blending' },
      { photo: 'line-01', name: 'Extrusion', desc: '14 extruders, 500 t a month' },
      { photo: 'line-03', name: 'Printing', desc: 'Two-colour printing for logos and marks' },
      { photo: 'line-04', name: 'Converting', desc: 'Sealing, cutting, banding, up to 4 m wide' },
      { photo: 'lab-01', name: 'Testing', desc: 'Test reports from our own lab' },
      { photo: 'logi-01', name: 'Delivery', desc: 'Our own fleet of 10 trucks' },
    ],

    qualityTitle: 'Every delivery can come with a test report',
    qualityBody: 'Our R&D lab, opened in 2019, runs humidity, tensile and elongation tests and issues test reports for supplied products.',
    certs: [
      { name: 'ISO 9001', desc: 'Quality management' },
      { name: 'ISO 14001', desc: 'Environmental management' },
      { name: 'GRS', desc: 'Global Recycled Standard' },
      { name: 'Hyundai Mobis', desc: 'Excellent supplier, 2014' },
    ],

    contactBar: {
      title: 'Quotes & samples',
      desc: 'Tell us the use and spec. We will send a quote and samples.',
      button: 'Contact us',
      call: 'Call',
    },
    contactTitle: 'Send us your spec and we will send a quote',
    contactBody: 'Tell us the use, thickness, width and quantity. We can ship samples too.',
    contactPhone: 'Phone',
    contactMail: 'Email',

    footer: {
      ceo: 'CEO Kim Ki Soup',
      biz: '',
      plant1: 'Plant 1 · Head office',
      plant2: 'Plant 2',
      plant2Addr: '30, Anteo-ro 45beon-gil, Idong-eup, Cheoin-gu, Yongin-si, Gyeonggi-do, Korea',
      privacy: 'Privacy policy',
    },
  },
} as const;
