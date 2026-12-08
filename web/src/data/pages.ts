// 하위 페이지 문구. 회사 정보 출처: 회사소개서.pptx
// 근거가 없는 수치(규격 등)는 넣지 않는다. 확인이 필요한 값은 TODO 로 표시.
import type { Lang } from './content';

/* ---------------- 제품 ---------------- */
export type Product = {
  id: string;
  photo: string;
  name: string;
  summary: string;
  features: string[];
  uses: string[];
  forms: string;
};

const productsKo: Product[] = [
  {
    id: 'vci', photo: 'prod-vci', name: '방청필름 · 방청 BAG',
    summary: '금속 제품과 부품이 운송·보관 중에 녹슬지 않도록 막아주는 기능성 포장재입니다. 장거리 해상 운송이 필요한 수출 포장에 많이 쓰입니다.',
    features: ['금속 표면의 녹 발생을 억제', '필름·BAG·커버 등 형태 선택', '수출 엔진·부품 포장 납품 실적(멕시코·인도)'],
    uses: ['자동차 부품', '엔진·변속기', '금속 가공품', '수출 화물'],
    forms: '롤 필름, BAG(봉투), 커버',
  },
  {
    id: 'ldpe', photo: 'prod-ldpe', name: 'LDPE 필름',
    summary: '부드럽고 잘 늘어나며 질긴 저밀도 폴리에틸렌 필름입니다. 산업 포장부터 농업용까지 가장 폭넓게 쓰이는 범용 필름입니다.',
    features: ['유연하고 찢어짐에 강함', '열 접착(실링)이 쉬움', '두께·폭·색상 주문 생산'],
    uses: ['일반 산업 포장', '부품 낱개 포장', '농업용 필름', '팔레트 커버'],
    forms: '롤 필름, 시트, 봉투, 커버',
  },
  {
    id: 'hdpe', photo: 'prod-hdpe', name: 'HDPE 필름',
    summary: '얇게 만들어도 단단하고 힘이 있는 고밀도 폴리에틸렌 필름입니다. 무게를 줄이면서 강도가 필요한 산업용 포장에 알맞습니다.',
    features: ['얇아도 강도가 높음', '바스락거리는 단단한 촉감', '원료 사용량을 줄일 수 있음'],
    uses: ['산업용 포장재', '봉투·백', '내장 포장'],
    forms: '롤 필름, 봉투',
  },
  {
    id: 'pp', photo: 'prod-pp', name: 'PP 필름',
    summary: '투명하고 광택이 좋은 폴리프로필렌 필름입니다. 내용물이 잘 보여야 하는 의류·식품·앨범 포장에 쓰입니다.',
    features: ['높은 투명도와 광택', '빳빳해서 형태가 잘 유지됨', '인쇄 가능'],
    uses: ['의류 포장', '식품 포장', '앨범·테이프'],
    forms: '롤 필름, 봉투',
  },
  {
    id: 'seat-cover', photo: 'prod-seat', name: '차량 시트 커버',
    summary: '완성된 차량 시트에 씌워 운송·조립 중 먼지와 오염을 막는 비닐 커버(Dust Cover)입니다. 국내외 시트 제조사에 납품하고 있습니다.',
    features: ['시트 형태에 맞춘 재단·실링', '국내·멕시코 시트 공장 납품 실적', '대량 반복 생산'],
    uses: ['완성 시트 운송', '조립 라인 보호'],
    forms: '맞춤 커버',
  },
  {
    id: 'export', photo: 'prod-export', name: '수출용 포장재',
    summary: '장거리 해상 운송과 긴 보관 기간을 견디도록 설계한 포장재입니다. 방청필름과 함께 CKD 부품 포장에 쓰입니다.',
    features: ['습기·오염 차단', '팔레트·화물 단위 포장', '방청필름과 조합 가능'],
    uses: ['CKD 부품 수출', '해외 공장 공급 부품', '화물 포장'],
    forms: '대형 커버, 롤 필름, BAG',
  },
  {
    id: 'opp-tape', photo: 'prod-tape', name: 'OPP 테이프',
    summary: '박스를 밀봉하는 포장용 OPP 테이프입니다. 2012년 테이프 제조 설비를 인수해 직접 생산하고 있습니다.',
    features: ['자체 설비로 직접 생산', '필름과 함께 일괄 공급'],
    uses: ['박스 밀봉', '물류 포장'],
    forms: '롤 테이프',
  },
];

const productsEn: Product[] = [
  {
    id: 'vci', photo: 'prod-vci', name: 'VCI anti-rust film & bags',
    summary: 'Functional packaging that keeps metal goods and parts from rusting in transit and storage. Widely used for export packing on long sea routes.',
    features: ['Suppresses rust on metal surfaces', 'Available as film, bags or covers', 'Supplied for export engines and parts to Mexico and India'],
    uses: ['Auto parts', 'Engines and transmissions', 'Machined metal goods', 'Export cargo'],
    forms: 'Roll film, bags, covers',
  },
  {
    id: 'ldpe', photo: 'prod-ldpe', name: 'LDPE film',
    summary: 'Soft, stretchy and tough low-density polyethylene film. The most versatile film, from industrial packaging to agriculture.',
    features: ['Flexible and tear-resistant', 'Easy to heat-seal', 'Thickness, width and colour made to order'],
    uses: ['General industrial packaging', 'Individual part wrapping', 'Agricultural film', 'Pallet covers'],
    forms: 'Roll film, sheets, bags, covers',
  },
  {
    id: 'hdpe', photo: 'prod-hdpe', name: 'HDPE film',
    summary: 'High-density polyethylene film that stays stiff and strong even when thin. Suited to industrial packaging that needs strength with less weight.',
    features: ['High strength at low gauge', 'Crisp, firm feel', 'Uses less resin'],
    uses: ['Industrial packaging', 'Bags and sacks', 'Inner packaging'],
    forms: 'Roll film, bags',
  },
  {
    id: 'pp', photo: 'prod-pp', name: 'PP film',
    summary: 'Clear, glossy polypropylene film for packaging where the contents must show: apparel, food and albums.',
    features: ['High clarity and gloss', 'Stiff, holds its shape', 'Printable'],
    uses: ['Apparel', 'Food', 'Albums and tapes'],
    forms: 'Roll film, bags',
  },
  {
    id: 'seat-cover', photo: 'prod-seat', name: 'Seat dust covers',
    summary: 'Film covers fitted over finished car seats to keep out dust and dirt during transport and assembly. Supplied to seat makers in Korea and abroad.',
    features: ['Cut and sealed to the seat shape', 'Supplied to seat plants in Korea and Mexico', 'High-volume repeat production'],
    uses: ['Shipping finished seats', 'Protection on the assembly line'],
    forms: 'Custom covers',
  },
  {
    id: 'export', photo: 'prod-export', name: 'Export packaging',
    summary: 'Packaging built to survive long sea freight and long storage. Used with VCI film for CKD parts.',
    features: ['Keeps out moisture and dirt', 'Pallet and cargo-level packing', 'Combines with VCI film'],
    uses: ['CKD parts export', 'Parts for overseas plants', 'Cargo wrapping'],
    forms: 'Large covers, roll film, bags',
  },
  {
    id: 'opp-tape', photo: 'prod-tape', name: 'OPP tape',
    summary: 'OPP packing tape for sealing cartons. Made on our own tape line, acquired in 2012.',
    features: ['Made on our own line', 'Supplied together with film'],
    uses: ['Carton sealing', 'Logistics packing'],
    forms: 'Tape rolls',
  },
];

export const products: Record<Lang, Product[]> = { ko: productsKo, en: productsEn };

/* ---------------- 공통 문구 ---------------- */
export const p = {
  ko: {
    about: {
      title: '회사소개',
      lead: '2003년 용인에서 시작해, 원료 압출부터 배송까지 직접 하는 산업용 포장필름 제조사입니다.',
      nav: [['overview', '개요'], ['history', '연혁'], ['certs', '인증·수상'], ['org', '조직'], ['location', '오시는 길']],
      overviewTitle: '회사 개요',
      overview: [
        ['회사명', '대흥씨엔에스 주식회사 (대흥CNS)'],
        ['대표이사', '김기섭'],
        ['설립', '2003년 8월 (2013년 대흥상사에서 사명 변경)'],
        ['자본금', '5억 원'],
        ['임직원', '42명'],
        ['사업 분야', 'PE·PP 산업용 포장필름, 방청필름, 수출용 포장재, OPP 테이프 제조'],
        ['제1공장 · 본사', '경기도 용인시 처인구 이동읍 안터로15번길 25 · 대지 2,000평, 공장 800평'],
        ['제2공장', '경기도 용인시 처인구 이동읍 안터로45번길 30 · 대지 1,100평, 공장 600평'],
      ],
      historyTitle: '연혁',
      historyLead: '20년 넘게 이어진 거래가 가장 확실한 품질 증명이라고 생각합니다.',
      history: [
        ['2023', ['아시아나에어포트 포장자재 납품', '현대모비스 포장업체 납품 계약']],
        ['2022', ['용인세무서 모범납세자 표창 (2회째)']],
        ['2021', ['베트남 세화비나 수출용 포장자재 납품', '압출기 60MM 설비 증설']],
        ['2020', ['대한항공·삼성물산 포장자재 납품', 'GRS(Global Recycled Standard) 인증']],
        ['2019', ['ISO 9001·ISO 14001 인증', '대흥기술연구소 설립', '멕시코 엔진 포장용 방청 BAG 수출', '현대글로비스 인도공장 방청필름 수출']],
        ['2018', ['국방조달청 PE 제품 납품', '압출기 50MM 증설, 월 80톤 추가 생산', '최대 폭 4m 가공 설비 도입']],
        ['2017', ['제2공장 부지·건물 매입 (대지 1,100평, 건물 600평)', 'NICE평가정보 기술평가 우수기업 인증', '용인세무서 모범납세자 표창', '멕시코 차량 시트 비닐 수출']],
        ['2015–2016', ['압출기 100MM 설비 증설', '존슨콘트롤즈오토모티브코리아 차량 시트 비닐 납품', '멕시코 법인 차량 시트 비닐 납품']],
        ['2014', ['현대모비스 우수업체 선정', '금호타이어·금호아시아나 포장자재 납품', '현대·기아자동차 방청필름 납품']],
        ['2013', ['사명 대흥CNS(주)로 변경', 'ISO 9001·ISO 14001 인증', '압출기 6기·절단 가공 설비 증설', 'SPC그룹 포장자재 납품', 'S-ERP 도입']],
        ['2010–2012', ['현대오토넷·한국바이린 포장자재 납품', 'OPP 테이프 제조 설비 인수']],
        ['2005–2009', ['만도·서영 등 포장자재 납품 확대', '슬로바키아 수출 계약']],
        ['2003–2004', ['대흥상사 주식회사 설립', '현대자동차·기아·현대모비스 포장자재 납품 시작', '현대글로비스·동희오토·현대위아 등 납품']],
      ] as [string, string[]][],
      certsTitle: '인증·수상',
      certsLead: '인증서와 상장 원본은 요청하시면 보내드립니다.',
      certs: [
        { photo: 'cert-iso9001', name: 'ISO 9001', desc: '품질경영시스템 인증' },
        { photo: 'cert-iso14001', name: 'ISO 14001', desc: '환경경영시스템 인증' },
        { photo: 'cert-grs', name: 'GRS', desc: '재활용 원료 함유 인증 · 2020' },
        { photo: 'award-mobis', name: '현대모비스 우수업체', desc: '2014' },
        { photo: 'award-nice', name: '기술평가 우수기업', desc: 'NICE평가정보 · 2017' },
        { photo: 'award-tax', name: '모범납세자 표창', desc: '용인세무서 · 2017, 2022' },
      ],
      orgTitle: '조직',
      orgLead: '42명이 생산부터 배송까지 나눠 맡고 있습니다.',
      org: [
        ['경영', ['대표이사', '관리부', '총무부']],
        ['영업', ['영업부', '영업·물류팀']],
        ['생산', ['생산팀', '절단가공팀', '실링가공팀']],
        ['품질', ['품질관리·자재팀', '대흥기술연구소']],
      ] as [string, string[]][],
      locationTitle: '오시는 길',
      plants: [
        { name: '제1공장 · 본사', addr: '경기도 용인시 처인구 이동읍 안터로15번길 25', q: '경기도 용인시 처인구 이동읍 안터로15번길 25' },
        { name: '제2공장', addr: '경기도 용인시 처인구 이동읍 안터로45번길 30', q: '경기도 용인시 처인구 이동읍 안터로45번길 30' },
      ],
      mapNaver: '네이버 지도',
      mapKakao: '카카오맵',
    },

    products: {
      title: '제품',
      lead: 'PE·PP 원료를 직접 압출해 두께, 폭, 색상, 인쇄, 가공 형태를 주문에 맞춰 만듭니다.',
      can: [
        ['원료', 'LDPE · HDPE · PP'],
        ['인쇄', '2도 인쇄'],
        ['가공', '실링 · 절단 · 밴딩 · 성형 · 고주파'],
        ['최대 가공 폭', '4m'],
        ['형태', '롤 · 시트 · 봉투(BAG) · 커버'],
      ],
      canTitle: '만들 수 있는 범위',
      more: '자세히 보기',
      detail: {
        uses: '주요 용도', features: '특징', forms: '공급 형태',
        spec: '두께·폭·수량 등 상세 규격은 용도에 맞춰 정합니다. 필요한 조건을 알려주시면 맞는 규격과 견적을 제안해 드립니다.',
        cta: '이 제품 견적 문의', back: '전체 제품', others: '다른 제품',
      },
    },

    facility: {
      title: '생산·품질',
      lead: '압출기 14대로 월 약 500톤을 생산하고, 자체 연구소에서 품질을 확인한 뒤 자체 차량으로 배송합니다.',
      nav: [['process', '생산 공정'], ['equipment', '설비'], ['lab', '기술연구소'], ['logistics', '물류']],
      equipmentTitle: '보유 설비',
      equipmentLead: '모든 공정을 한 울타리 안에서 처리합니다.',
      equipCols: ['설비', '규격·수량', '용도', '월 생산능력'],
      equipment: [
        ['압출기', '100MM · 3대', 'PE 필름', '250톤'],
        ['압출기', '60MM · 3대', 'PE·PP 겸용', '50톤'],
        ['압출기', '55MM · 2대', 'PE 필름', '80톤'],
        ['압출기', '50MM · 1대', 'PE 필름', '40톤'],
        ['압출기', '45MM · 3대', 'PE·PP 겸용', '40톤'],
        ['압출기', '40MM · 2대', 'PE·PP 겸용', '40톤'],
        ['배합기', '12대', '원료 배합', ''],
        ['대형 가공기', '2대', '화물 포장용', ''],
        ['비닐 접착기', '4대', '커버 제작', ''],
        ['실링기', '15대', '비닐 가공', ''],
        ['프레스기', '2대', '비닐 성형', ''],
        ['밴딩기', '8대', '포장', ''],
        ['인쇄기', '2도 · 1대', '비닐 인쇄', ''],
        ['고주파기', '1대', '고주파 접합', ''],
        ['랩핑기', '2대', '포장', ''],
        ['밴딩 실링기', '1대', '밴드 가공', ''],
      ] as string[][],
      total: ['압출기 합계', '14대', '', '약 500톤'],
      labTitle: '대흥기술연구소',
      labLead: '2019년에 세운 연구소에서 납품 제품을 시험하고 시험성적서를 발급합니다.',
      tests: [
        ['항온항습 시험', '온도·습도 변화에서 필름 상태 확인'],
        ['인장 시험', '필름이 끊어지기까지 견디는 힘 측정'],
        ['신장 시험', '필름이 늘어나는 정도 측정'],
        ['제습 관리', '보관 중 습기에 의한 품질 변화 관리'],
      ],
      logisticsTitle: '물류',
      logisticsLead: '외부 운송사에 맡기지 않고 자체 차량으로 직접 납품해 납기를 지킵니다.',
      fleet: [
        ['화물차', '10대', '1톤부터 11.7톤 윙바디까지'],
        ['지게차', '8대', '상차·자재 이동'],
      ],
    },

    clients: {
      title: '납품실적',
      lead: '2003년부터 자동차, 항공, 식품, 물류, 공공 분야의 기업과 기관에 포장재를 납품해 왔습니다.',
      byIndustry: '산업별 주요 고객',
      industries: [
        ['자동차·부품', ['현대자동차', '기아', '현대모비스', 'HL만도', '현대위아', '현대글로비스', '현대오토넷', '현대다이모스', '현대엠시트', '존슨콘트롤즈오토모티브코리아', '동희오토', '서영', '프라코', '에코플라스틱']],
        ['항공', ['대한항공', '금호아시아나', '아시아나에어포트']],
        ['타이어', ['금호타이어']],
        ['식품', ['SPC그룹']],
        ['무역·건설', ['삼성물산']],
        ['공공', ['국방조달청', '용인시청']],
      ] as [string, string[]][],
      exportTitle: '수출',
      exports: [
        ['멕시코', '차량 시트 비닐, 엔진 포장용 방청 BAG'],
        ['인도', '현대글로비스 인도공장 방청필름'],
        ['베트남', '수출용 포장자재'],
        ['슬로바키아', '포장자재'],
      ],
      logosTitle: '함께하는 기업',
    },

    contact: {
      title: '견적·샘플 문의',
      lead: '용도와 규격을 알려주시면 맞는 제품과 견적을 제안해 드립니다. 샘플과 카탈로그도 보내드립니다.',
      form: {
        company: '회사명', name: '담당자', phone: '연락처', email: '이메일',
        product: '관심 제품', productAny: '정하지 않음 / 상담 필요',
        detail: '문의 내용', detailHint: '용도, 두께, 폭, 수량, 납기 등 알고 계신 만큼 적어주세요.',
        wants: '함께 요청', sample: '샘플', catalog: '카탈로그',
        agree: '문의 답변을 위한 개인정보 수집·이용에 동의합니다.', agreeLink: '내용 보기',
        required: '필수', submit: '문의 보내기',
        sent: '메일 앱이 열렸습니다. 내용을 확인하고 보내기를 눌러주세요.',
        error: '필수 항목을 확인해 주세요.',
      },
      direct: '바로 연락하기',
      phoneLabel: '전화', faxLabel: '팩스', mailLabel: '이메일',
      catalogTitle: '카탈로그',
      catalogBody: '제품 카탈로그는 위 문의 양식에서 \'카탈로그\'를 선택하시면 이메일로 보내드립니다.',
    },

    privacy: {
      title: '개인정보처리방침',
      draft: '이 방침은 초안입니다. 게시 전 회사의 검토가 필요합니다.',
    },
  },

  en: {
    about: {
      title: 'Company',
      lead: 'An industrial packaging film maker founded in Yongin, Korea in 2003, running every step from extrusion to delivery.',
      nav: [['overview', 'Overview'], ['history', 'History'], ['certs', 'Certifications'], ['org', 'Organisation'], ['location', 'Location']],
      overviewTitle: 'Overview',
      overview: [
        ['Company', 'DAEHEUNG CNS Co., Ltd.'],
        ['CEO', 'Kim Ki Soup'],
        ['Founded', 'August 2003 (renamed from Daeheung Sangsa in 2013)'],
        ['Capital', 'KRW 500 million'],
        ['Employees', '42'],
        ['Business', 'PE and PP industrial packaging film, VCI anti-rust film, export packaging, OPP tape'],
        ['Plant 1 · HQ', '25, Anteo-ro 15beon-gil, Idong-eup, Cheoin-gu, Yongin-si, Gyeonggi-do · site 6,600 m², plant 2,640 m²'],
        ['Plant 2', '30, Anteo-ro 45beon-gil, Idong-eup, Cheoin-gu, Yongin-si, Gyeonggi-do · site 3,640 m², plant 1,980 m²'],
      ],
      historyTitle: 'History',
      historyLead: 'Relationships that have lasted over twenty years are our clearest proof of quality.',
      history: [
        ['2023', ['Supply to Asiana Airport', 'Packaging supply contract with Hyundai Mobis']],
        ['2022', ['Model Taxpayer award from Yongin Tax Office (second time)']],
        ['2021', ['Export packaging supply to Sehwa Vina, Vietnam', 'Added a 60 mm extruder']],
        ['2020', ['Supply to Korean Air and Samsung C&T', 'GRS (Global Recycled Standard) certified']],
        ['2019', ['ISO 9001 and ISO 14001 certified', 'Opened the Daeheung R&D lab', 'Export of VCI bags for engines to Mexico', 'Export of VCI film to Hyundai Glovis India']],
        ['2018', ['PE products supplied to the Defense Acquisition Program', 'Added a 50 mm extruder (+80 t a month)', 'Converting equipment up to 4 m wide']],
        ['2017', ['Bought the Plant 2 site and building', 'Excellent technology company rating from NICE', 'Model Taxpayer award', 'Seat film export to Mexico']],
        ['2015–2016', ['Added 100 mm extruders', 'Seat film supply to Johnson Controls Automotive Korea', 'Seat film supply to a plant in Mexico']],
        ['2014', ['Named an excellent supplier by Hyundai Mobis', 'Supply to Kumho Tire and Kumho Asiana', 'VCI film supply to Hyundai and Kia']],
        ['2013', ['Renamed DAEHEUNG CNS Co., Ltd.', 'ISO 9001 and ISO 14001 certified', 'Added six extruders and cutting lines', 'Supply to SPC Group', 'Introduced ERP']],
        ['2010–2012', ['Supply to Hyundai Autonet and Korea Vilene', 'Acquired an OPP tape line']],
        ['2005–2009', ['Expanded supply to Mando, Seoyoung and others', 'Export contract for Slovakia']],
        ['2003–2004', ['Founded as Daeheung Sangsa Co., Ltd.', 'Began supplying Hyundai, Kia and Hyundai Mobis', 'Supply to Hyundai Glovis, Donghee Auto, Hyundai WIA and others']],
      ] as [string, string[]][],
      certsTitle: 'Certifications & awards',
      certsLead: 'Copies of certificates are available on request.',
      certs: [
        { photo: 'cert-iso9001', name: 'ISO 9001', desc: 'Quality management' },
        { photo: 'cert-iso14001', name: 'ISO 14001', desc: 'Environmental management' },
        { photo: 'cert-grs', name: 'GRS', desc: 'Global Recycled Standard · 2020' },
        { photo: 'award-mobis', name: 'Hyundai Mobis', desc: 'Excellent supplier · 2014' },
        { photo: 'award-nice', name: 'Technology rating', desc: 'NICE Information Service · 2017' },
        { photo: 'award-tax', name: 'Model Taxpayer', desc: 'Yongin Tax Office · 2017, 2022' },
      ],
      orgTitle: 'Organisation',
      orgLead: '42 people share the work from production to delivery.',
      org: [
        ['Management', ['CEO', 'Administration', 'General affairs']],
        ['Sales', ['Sales', 'Sales & logistics']],
        ['Production', ['Production', 'Cutting', 'Sealing']],
        ['Quality', ['Quality & materials', 'R&D lab']],
      ] as [string, string[]][],
      locationTitle: 'Location',
      plants: [
        { name: 'Plant 1 · HQ', addr: '25, Anteo-ro 15beon-gil, Idong-eup, Cheoin-gu, Yongin-si, Gyeonggi-do, Korea', q: '경기도 용인시 처인구 이동읍 안터로15번길 25' },
        { name: 'Plant 2', addr: '30, Anteo-ro 45beon-gil, Idong-eup, Cheoin-gu, Yongin-si, Gyeonggi-do, Korea', q: '경기도 용인시 처인구 이동읍 안터로45번길 30' },
      ],
      mapNaver: 'Naver Map',
      mapKakao: 'Kakao Map',
    },

    products: {
      title: 'Products',
      lead: 'We extrude PE and PP in-house, so thickness, width, colour, print and converting are made to your order.',
      can: [
        ['Resin', 'LDPE · HDPE · PP'],
        ['Printing', 'Two colours'],
        ['Converting', 'Sealing · cutting · banding · forming · HF welding'],
        ['Max. width', '4 m'],
        ['Formats', 'Rolls · sheets · bags · covers'],
      ],
      canTitle: 'What we can make',
      more: 'Details',
      detail: {
        uses: 'Typical uses', features: 'Features', forms: 'Formats',
        spec: 'Thickness, width and quantity are set to your use. Tell us your conditions and we will propose a spec and a quote.',
        cta: 'Request a quote for this product', back: 'All products', others: 'Other products',
      },
    },

    facility: {
      title: 'Production & quality',
      lead: 'Fourteen extruders make about 500 t a month. Our own lab checks quality and our own trucks deliver.',
      nav: [['process', 'Process'], ['equipment', 'Equipment'], ['lab', 'R&D lab'], ['logistics', 'Logistics']],
      equipmentTitle: 'Equipment',
      equipmentLead: 'Every step happens inside one fence.',
      equipCols: ['Machine', 'Size · units', 'Use', 'Monthly capacity'],
      equipment: [
        ['Extruder', '100 mm · 3', 'PE film', '250 t'],
        ['Extruder', '60 mm · 3', 'PE / PP', '50 t'],
        ['Extruder', '55 mm · 2', 'PE film', '80 t'],
        ['Extruder', '50 mm · 1', 'PE film', '40 t'],
        ['Extruder', '45 mm · 3', 'PE / PP', '40 t'],
        ['Extruder', '40 mm · 2', 'PE / PP', '40 t'],
        ['Blender', '12', 'Resin blending', ''],
        ['Large converter', '2', 'Cargo packaging', ''],
        ['Film bonder', '4', 'Covers', ''],
        ['Sealer', '15', 'Film converting', ''],
        ['Press', '2', 'Film forming', ''],
        ['Banding machine', '8', 'Packing', ''],
        ['Printer', '2-colour · 1', 'Film printing', ''],
        ['HF welder', '1', 'HF welding', ''],
        ['Wrapper', '2', 'Packing', ''],
        ['Band sealer', '1', 'Band converting', ''],
      ] as string[][],
      total: ['Extruders in total', '14', '', 'about 500 t'],
      labTitle: 'Daeheung R&D lab',
      labLead: 'Opened in 2019, the lab tests supplied products and issues test reports.',
      tests: [
        ['Climate test', 'Film condition under changing temperature and humidity'],
        ['Tensile test', 'Force the film withstands before breaking'],
        ['Elongation test', 'How far the film stretches'],
        ['Humidity control', 'Prevents quality change from moisture in storage'],
      ],
      logisticsTitle: 'Logistics',
      logisticsLead: 'We deliver with our own trucks rather than outside carriers, so we keep our lead times.',
      fleet: [
        ['Trucks', '10', 'From 1 t vans to an 11.7 t wing body'],
        ['Forklifts', '8', 'Loading and material handling'],
      ],
    },

    clients: {
      title: 'Clients',
      lead: 'Since 2003 we have supplied packaging to companies and public bodies in auto, aviation, food, logistics and the public sector.',
      byIndustry: 'Main clients by industry',
      industries: [
        ['Auto & parts', ['Hyundai Motor', 'Kia', 'Hyundai Mobis', 'HL Mando', 'Hyundai WIA', 'Hyundai Glovis', 'Hyundai Autonet', 'Hyundai Dymos', 'Hyundai M Seat', 'Johnson Controls Automotive Korea', 'Donghee Auto', 'Seoyoung', 'Placo', 'Eco Plastic']],
        ['Aviation', ['Korean Air', 'Kumho Asiana', 'Asiana Airport']],
        ['Tyres', ['Kumho Tire']],
        ['Food', ['SPC Group']],
        ['Trading & construction', ['Samsung C&T']],
        ['Public sector', ['Defense Acquisition Program', 'Yongin City']],
      ] as [string, string[]][],
      exportTitle: 'Exports',
      exports: [
        ['Mexico', 'Seat film, VCI bags for engines'],
        ['India', 'VCI film for Hyundai Glovis India'],
        ['Vietnam', 'Export packaging'],
        ['Slovakia', 'Packaging materials'],
      ],
      logosTitle: 'Companies we work with',
    },

    contact: {
      title: 'Quotes & samples',
      lead: 'Tell us the use and spec and we will propose the right product and a quote. We also send samples and our catalogue.',
      form: {
        company: 'Company', name: 'Your name', phone: 'Phone', email: 'Email',
        product: 'Product', productAny: 'Not sure yet',
        detail: 'Message', detailHint: 'Use, thickness, width, quantity, delivery date: whatever you know.',
        wants: 'Also send', sample: 'Samples', catalog: 'Catalogue',
        agree: 'I agree to the collection and use of my details to answer this enquiry.', agreeLink: 'Read',
        required: 'required', submit: 'Send enquiry',
        sent: 'Your mail app has opened. Check the message and press send.',
        error: 'Please check the required fields.',
      },
      direct: 'Contact us directly',
      phoneLabel: 'Phone', faxLabel: 'Fax', mailLabel: 'Email',
      catalogTitle: 'Catalogue',
      catalogBody: 'Tick "Catalogue" in the form above and we will email it to you.',
    },

    privacy: {
      title: 'Privacy policy',
      draft: 'This policy is a draft and needs the company\'s review before publication.',
    },
  },
} as const;
