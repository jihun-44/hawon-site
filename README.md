# 기호 2번 이하원 홍보사이트

## 실행
npm install
npm run dev

## 글 고치기
src/data.js 만 열어서 고치면 됩니다.
자기소개(about.lines)는 선택: 넣으면 소개 제목 아래에 나와요.
빨간 버전: red.html (또는 주소 끝에 ?red)

## 배포 (GitHub Pages)
main 브랜치에 push하면 GitHub Actions가 자동으로 빌드해서 배포합니다.
주소: https://jihun-44.github.io/hawon-site/
다른 곳(Vercel 등)으로 옮기면 index.html의 og:image, og:url 주소도 바꿔주세요. (카톡 미리보기용)

## 애니메이션
- 컴퓨터(화면 769px 이상): 화면에 들어오면 한 번 재생. ‘거꾸로’ 장면은 재생되는 동안 스크롤이 잠깐 잠김.
- 폰: 애니메이션 없이 완성된 모습으로 표시.
