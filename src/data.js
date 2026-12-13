// ============================================================
//  사이트에 들어가는 글은 전부 여기서 고치면 됩니다.
//  비어 있는 글 자리(lines: [])는 넣으면 나오고, 비워두면 안 보이거나 점선 칸이 보여요.
// ============================================================

// 프로필(헤더·CD): 빨간 버전은 배경을 빨갛게 칠한 사진
export const logo = document.documentElement.dataset.theme === 'red' ? 'img/logo-red.png' : 'img/logo.png'

export const candidate = {
  number: 2,
  name: '이하원',
  role: '2학년 부회장 후보',
  school: '부산소프트웨어마이스터고등학교',
}

export const hero = {
  top: '뜨끈하고',
  big: '든든한',
  tail: '후보',
  sub: '국밥처럼 믿고 찾는, 우리의 부회장',
}

export const promise = '여러분의 의견, 한 숟갈도 놓치지 않겠습니다.'

export const pledges = [
  {
    tag: '행사',
    title: '교내 행사 확대화',
    desc: '구기종목 반대항전 · e스포츠 · 전공 대회 등 함께 즐기는 행사!',
  },
  {
    tag: '소통',
    title: '익명 건의 사이트',
    desc: '익명으로 편하게 건의! 매일 확인하고 빠르게 답변!',
  },
  {
    tag: '휴식',
    title: '1인용 소파 각반 배치',
    desc: '쉬는 시간 · 식사시간, 편하게 쉬어 갈 휴식 공간!',
  },
]

export const about = {
  headline: ['회장단의 든든한 오른팔,', '여러분의 친근한 부회장.'],
  // 자기소개: 처음 보는 사람을 위한 짧은 소개. 한 줄에 한 문장씩 (상 이름이 정해지면 한 줄 추가)
  lines: [
    '기호 2번 이하원입니다.',
    '한 해 동안 기숙사장을 맡으면서 친구들과 이야기하며 학교의 불편한 점들을 들어 왔습니다.',
    '그 불편함을 직접 해결하고 싶어 부회장에 출마하게 되었습니다.',
    '작은 불편 하나까지, 끝까지 해결하겠습니다.',
  ],
}

export const song = {
  title: '이하원 선거송',
  src: 'audio/song.m4a',
  // TODO: 가사. 한 줄에 하나씩.
  lyrics: [],
}

// 선관위에서 안 된다고 하면 enabled를 false로 바꾸면 문의 섹션이 사라져요.
export const contact = {
  enabled: false,
  // 인스타 아이디 (@ 빼고)
  instagram: 'hxwon10',
  // 선택: 디스코드 사용자명 (있으면 "사용자명 복사" 버튼이 생겨요)
  discord: 'hawon728',
  // 디스코드 숫자 ID ("프로필 열기" 링크)
  discordId: '1235914824504967219',
}

export const closing = '조용히 듣고, 확실히 움직이겠습니다.'
