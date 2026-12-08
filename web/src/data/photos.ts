// 사진 촬영 목록 (docs/기획서.md 4장과 같은 ID)
// 사진을 public/photos/<ID>.jpg (또는 .jpeg .png .webp) 로 넣으면 사이트의 같은 자리에 자동으로 들어갑니다.
// 사진이 없으면 그 자리에 "어떤 사진을 올릴지" 안내 상자가 표시됩니다.

export const photos: Record<string, { what: string; tip?: string }> = {
  'hero-01': { what: '압출기(100MM)가 필름을 위로 뽑아 올리는 모습 전체', tip: '아래에서 위로 올려다보듯, 가로로' },
  'hero-02': { what: '완성된 필름 롤이 감기는 장면 클로즈업', tip: '빛이 필름에 비치게' },
  'plant-01': { what: '제1공장 외관 정면', tip: '차량이 없을 때, 간판이 보이게' },
  'plant-02': { what: '제2공장 외관' },
  'plant-03': { what: '공장 입구(大興 표석)' },
  'line-01': { what: '압출 라인 전경, 여러 대가 보이게', tip: '높은 곳에서' },
  'line-02': { what: '압출기 조작 패널을 다루는 작업자 손' },
  'line-03': { what: '2도 인쇄기 가동' },
  'line-04': { what: '실링기·대형 가공기 작업' },
  'line-05': { what: '원료(LDPE 포대) 적재', tip: '정돈된 상태로' },
  'lab-01': { what: '연구소 시험 장비(항온항습기·인장시험기)' },
  'lab-02': { what: '필름 시편을 측정하는 장면' },
  'logi-01': { what: '윙바디 트럭에 제품 상차(지게차)' },
  'logi-02': { what: '출고 대기 중인 완제품 적재' },
  'prod-ldpe': { what: 'LDPE 필름 롤', tip: '흰 벽·바닥 앞에서 단독으로' },
  'prod-hdpe': { what: 'HDPE 필름 롤 또는 봉투', tip: '흰 배경' },
  'prod-pp': { what: 'PP 필름', tip: '흰 배경' },
  'prod-vci': { what: '방청필름·방청 BAG, 가능하면 부품을 감싼 모습' },
  'prod-export': { what: '수출용 포장 상태(포장된 팔레트 등)' },
  'prod-tape': { what: 'OPP 테이프', tip: '흰 배경' },
  'prod-seat': { what: '차량 시트에 씌운 비닐 커버' },
  'cert-iso9001': { what: 'ISO 9001 인증서 스캔', tip: '세로, 스캔 또는 정면 촬영' },
  'cert-iso14001': { what: 'ISO 14001 인증서 스캔', tip: '세로, 스캔 또는 정면 촬영' },
  'cert-grs': { what: 'GRS 인증서 스캔', tip: '세로' },
  'award-mobis': { what: '현대모비스 우수업체 상장', tip: '세로' },
  'award-nice': { what: 'NICE 기술평가 우수기업 인증서', tip: '세로' },
  'award-tax': { what: '모범납세자 표창장', tip: '세로' },
  'team-01': { what: '직원 단체 사진(선택)' },
};
