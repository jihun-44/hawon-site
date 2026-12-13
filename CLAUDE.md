# 프로젝트 안내 (Claude Code용)

부산소프트웨어마이스터고 2학년 부회장 후보 **기호 2번 이하원**의 선거 홍보 사이트.
React 18 + Vite 5 + Motion(`motion/react`) 정적 페이지. GitHub Pages(https://jihun-44.github.io/hawon-site/)에 배포, main에 push하면 자동 배포(`.github/workflows/deploy.yml`). 경로는 상대 경로(`base: './'`, `img/...`)로 써야 함.

## 구조
- `src/data.js`: 사이트의 모든 글. 자기소개(`about.lines`): 후보가 직접 쓴 소개(기숙사장 경험·출마 이유) + 마지막 줄 다짐. 상 이름이 정해지면 한 줄 추가. 선거송 가사(`song.lyrics`)는 화면 어디에도 안 나옴.
- `src/useAnimate.js`: 화면 769px 이상 + 동작 줄이기 꺼짐일 때만 애니메이션(`useAnimate()`). `fadeUp(on, delay)`·`EASE`·`VIEW` 공용 설정.
- `src/components/Rise.jsx`: 가려진 칸 아래에서 글자가 올라오는 효과(제목용).
- 섹션 순서: 히어로 → 약속 문장 → 공약 → 거꾸로 → 소개(마지막 줄이 하고 싶은 말) → 포스터·피켓 → 마무리(문의는 지금 꺼 둠).
- `src/components/`: Header, Hero(국밥 + 김), Promise(글자 채우기), Flip(‘거꾸로’가 똑바로→뒤집힘), Pledges(공약 3개 차례로), About, Gallery(포스터·피켓, 라이트박스), Song(오른쪽 아래 고정 CD 플레이어, 눈 감은 얼굴 짤(`face-cd.webp`)이 CD, 재생 중 회전, 자동재생 없음, 반복), Contact(`contact.enabled`로 켜고 끔, 지금 false), Outro(마무리 문장 + 이름).
- `public/img`, `public/audio`: 포스터·피켓 PDF에서 뽑은 사진, 선거송(14초 m4a).

## 정해진 방향 (바꾸지 말 것)
- 애니메이션은 Beauté 템플릿(ovo-beaute.webflow.io)처럼 화면에 들어오면 한 번 재생(outExpo, 약 1~1.3초). 올려도 되돌리지 않음.
- 글자 채우기(Promise)와 ‘거꾸로’(Flip)는 화면에 60% 이상 들어오면 자동 재생. 스크롤 고정·스크롤 연동은 쓰지 않음(내리기 귀찮다는 피드백).
- 폰(768px 이하)은 애니메이션 없음.
- 흰 바탕 + 파랑 `#2D5BE3` + 하늘색 `#74C3FF`, 폰트 Pretendard(npm으로 번들). 빨간 버전은 `red.html`(미리보기 `og-red.jpg`) 또는 주소에 `?red`(index.html에서 켬. index.html 머리 부분을 고치면 red.html도 같이. 색은 styles.css 맨 위 변수, FillText 색과 프로필 사진 `logo-red.png`만 JS).
- 통통 튀는 스크롤 화살표 없음. 공약 카드·포스터는 0.1초 간격으로 차례로 등장.
- 선거송 자동재생 금지.

## 남은 일
- 대회 수상 내용(이름 받으면 `about.lines`에 한 줄)
