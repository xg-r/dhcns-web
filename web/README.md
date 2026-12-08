# 대흥CNS 홈페이지

## 사진 넣기
1. 사진 파일 이름을 촬영 목록의 ID로 바꾼다. (예: `hero-01.jpg`, `prod-vci.jpg`)
   - 목록: `../docs/기획서.md` 4장, 또는 `src/data/photos.ts`
2. `public/photos/` 폴더에 넣는다.
3. 다시 빌드하면 안내 상자 대신 사진이 들어간다.

로고: `public/brand/logo.svg` · 고객사 로고: `public/logos/<id>.svg`

## 문구 고치기
`src/data/content.ts` — 한국어(ko)와 영어(en)가 같은 구조로 들어 있다.

## 실행
```
npm install
npm run dev      # http://localhost:4321 에서 미리보기 (고치면 바로 반영)
npm run build    # dist/ 에 배포용 파일 생성
```
