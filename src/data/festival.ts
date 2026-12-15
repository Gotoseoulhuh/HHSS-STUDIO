/*
 * HHSS 연합영화제 — 시즌 한정 이벤트창·영화제 페이지(/festival)의 내용.
 * 날짜·장소·상영작을 바꾸려면 이 파일만 고치면 된다.
 *
 * 미리 보기: 주소 끝에 ?festival=on 을 붙이면 기간이 아니어도 이벤트창·메뉴가 나온다(그 탭에서만).
 *            ?festival=off 를 붙이면 원래대로 돌아간다.
 */
import type { MediaRef, WorkBlock } from './types'

const DIR = 'assets/festival/3rd'

/** 영상이 아직 없을 때 '영상은 곧 이곳에서 공개됩니다' 바로 아래 나오는 안내 (모든 작품 소개의 영화 보기 블록 공통) */
export const ONLINE_NOTE = '12월 19일부터 1월 19일까지 이곳에서 온라인 공개됩니다.'

/**
 * 다른 학교·팀 작품의 소개 페이지(/festival/:slug). HHSS 작품 소개(크게 소리치며·TAKE YOUR MARK)와 같은 틀:
 * 대표 이미지 위 제목 → 공개·장르·러닝타임·크레딧 → 블록(기획 의도 note, 프레임 뒤에서 behind, 줄거리 story, 메이킹 gallery …)
 */
export interface FestivalFilmPage {
  /** 주소 (/festival/slug) */
  slug: string
  /** 첫 화면 제목 아래 한 줄 */
  summary: string
  /** 첫 화면 대표 이미지(가로) */
  cover: MediaRef
  titleLines?: string[]
  workType?: string
  year?: number
  release?: string
  genre?: string
  runtime?: string
  credits: string[]
  blocks: WorkBlock[]
}

/** 상영작. slug가 있으면 HHSS 작품 소개(/works/slug)로, page가 있으면 영화제 작품 소개(/festival/page.slug)로 이어진다 */
export interface FestivalFilm {
  /** HHSS 작품이면 작품 주소(src/data/site.ts의 slug) */
  slug?: string
  title: string
  /** 개막작·메인작·초청작·폐막작 */
  role?: string
  /** 만든 팀 (예: '신흥초 SCENE흥스틸러') */
  team?: string
  poster?: MediaRef
  /** 온라인으로 볼 수 있는 주소(유튜브 등). 넣으면 '영화 보기' 단추가 생긴다 */
  watchUrl?: string
  /** 다른 학교·팀 작품의 소개 페이지 내용 */
  page?: FestivalFilmPage
}

/** 상영 순서의 한 부. films: 이 부에서 상영하는 편 수(lineup 순서대로 앞에서부터 나눔) */
export interface FestivalPart {
  label: string
  /** 상영 전에 있는 순서 (예: '무대 인사') */
  opening?: string
  films: number
}

/** 상영 시간표 한 줄. 비워 두면 시간표 구역이 나오지 않는다 */
export interface FestivalSlot {
  /** 상영일 (예: '2026-12-18') */
  day: string
  /** 예: '14:00' */
  time: string
  title: string
  note?: string
}

/** 작품 소개 페이지 그림 (public/assets/festival/3rd/films/작품/) */
const film = (dir: string, file: string, w: number, h: number, alt: string, caption?: string): MediaRef => ({
  src: `${DIR}/films/${dir}/${file}`,
  alt,
  caption,
  ratio: w / h,
})

/** ratio: 원본 포스터는 900×1273 안팎, 라인업 포스터에서 잘라낸 것은 230×326 */
const poster = (file: string, title: string, ratio = 900 / 1273): MediaRef => ({
  src: `${DIR}/poster-${file}.jpg`,
  alt: `〈${title}〉 포스터`,
  ratio,
})
/** 원본을 아직 못 받아 라인업 포스터에서 잘라낸 것 */
const CROP = 230 / 326

/* ───────────── 상영작 소개 페이지 ───────────── */

const A = 'ai-jaepan-tag-battle'
const AI_TAG: FestivalFilmPage = {
  slug: A,
  summary: '2050년 로봇이 판결하는 세상, 과연 누구의 잘못인가',
  cover: film(A, 'cover.jpg', 1920, 801, '교실 칠판 앞 탁자 위에 놓인 AI 판사 로봇과 의사봉, 그 양옆으로 흐릿하게 마주 보는 두 학생'),
  titleLines: ['AI 재판', 'TAG 배틀'],
  workType: '학생단편영화',
  year: 2026,
  release: '제3회 HHSS 연합영화제 개막작',
  credits: ['제작 신흥초 영화동아리 SCENE흥스틸러', '지도교사 이상환'],
  blocks: [
    {
      type: 'note',
      label: "Director's Note · 기획 의도",
      heading: 'Two Rights,\nbut One Dilemma',
      paragraphs: [
        '안녕하세요? 신흥초 영화동아리 SCENE흥 스틸러 지도교사 이상환입니다. 몇 년 전부터 영화 제작 프로젝트에 관심을 가졌고, 언젠가 긴 호흡으로 학생들과 작품 하나 완성해보는 기회를 마련해보고 싶었습니다.',
        '어떤 이야기를 담을지 고민하던 중 최근 우리 사회와 교육 현장에서 가장 자주 논의되던 교권과 학생 인권이라는 화제에 시선이 갔습니다. 두 가치(two rights)가 하나의 해결 문제(one dilemma)를 마주하는 내용을 담아내고 싶었습니다. 여기에 미래에 인구부족으로 인한 변화와 AI 기술의 발전까지 결합하여 2050년 AI 판사가 나타난 학교 현장이라는 공간적·시간적 배경을 완성하였습니다. AI조차 딜레마에 빠지며 결국 사람과 사람 간의 배려와 존중이 학교 평화의 핵심이라는 것을 전달하고 싶었습니다.',
        '학생들과 같이 대본도 다듬고 장면을 연출하며 우리의 시선으로 장면을 훔치고자 노력하였습니다. 지도교사로서 학생들과 함께 완성한 이 소소한 단편 영화가 하나의 메세지를 전달하고 학생들의 노고가 많이 들어간 만큼 시청하는 분들에게도 소중하게 다가갔으면 좋겠습니다.',
        'SCENE흥스틸러 화이팅! HHSS 화이팅!',
      ],
      signature: '2026 SCENE흥스틸러 지도교사 이상환',
      media: film(A, 'note-lee-sanghwan-letter.png', 1400, 1743, '이상환 선생님이 손글씨로 쓴 기획 의도 원본 (옆의 글과 같은 내용)', '이상환 선생님의 손글씨 기획 의도'),
    },
    {
      // 영상 주소는 아래 lineup의 watchUrl에 넣으면 여기·첫 화면 '▶ 영화 보기'·영화제 카드에 모두 연결된다
      type: 'video',
      label: 'Film · 영화 보기',
      heading: 'AI 재판 TAG 배틀',
      note: ONLINE_NOTE,
    },
    {
      type: 'behind',
      label: 'Behind the Frame · 프레임 뒤에서',
      heading: '힘들었지만\n행복했던 이야기',
      people: [
        {
          name: '김윤아',
          role: 'Making Film · 메이킹 필름',
          intro: '신흥초 영화동아리 SCENE흥스틸러에서 메이킹 필름을 맡았다. 찍던 영화를 끝내 다 찍지 못하게 된 일을 겪고도, 부원들과 다시 힘을 모아 〈AI 재판 TAG 배틀〉을 완성해 가는 과정을 곁에서 기록했다.',
          letter: film(
            A, 'behind-kim-yuna-letter.png', 1400, 1810,
            '김윤아의 손글씨 소감 — 안녕하세요? 힘들었지만 행복했던 저희의 이야기를 해볼게요! 영화 당시 모두가 노력해서 저희 동아리 부원, 영화가 조금이나마 빛날 수 있었던 거 같아요. 원래 전에 찍던 영화가 있었는데, 그걸 다 못 찍게 되는 일이 있었어요. 부원, 선생님 얼굴이 어둡고 힘들어 보여 저도 조금이라도 힘들었던 것 같아요. 또 다시 영화를 만드는 게 너무 힘들 것 같아서 불안했는데 부원들이 힘을 내고 선생님들이 도와주셔서 다시 행복한 동아리 생활을 하게 됐어요! 영화를 만들면서 불안하고 힘들었던 점도 있지만 그래도 나가고 싶다는 생각 1도 없이 활동하며 좋은 점만 있다라고 생각하게 해준 우리 동아리 부원, 선생님께 너무 감사하고 고마운 마음이 너무 크네요. 우리 아현, 세윤, 수진, 찬홍이 우리 동아리를 위해 힘써주고 영화를 조금이나마 빛나게 해줘서 고맙고, 원우, 지아, 찬영이도 조연도 해주고 스탭도 해줘서 고맙고, 친구들 덕에 영화가 심심한 데 없이 잘 나와서 고맙고, 한이는 자신이 맡은 역할 잘해주고 불만 없이 특별생을 잘 표현해줘서 고맙고, 지호도 자신의 역할을 잘 표현해주고 맞고소도 너무 좋았어. 그래서 더 고맙고 마지막으로 우리 상환쌤!! 너무 감사하고 내년에도 다시 만나요! — 메이킹 필름 김윤아 올림',
          ),
        },
      ],
    },
    {
      type: 'gallery',
      label: 'Making Film · 메이킹 필름',
      heading: 'SCENE흥스틸러의\n촬영 현장',
      layout: 'pairs',
      groups: [
        {
          title: '함께한 사람들',
          items: [film(A, 'making-group.jpg', 1600, 900, '슬레이트를 든 사람 곁에 모여 장난스럽게 포즈를 취한 SCENE흥스틸러 부원들의 단체 사진')],
        },
        {
          title: '촬영 현장',
          items: [
            film(A, 'making-01.jpg', 1600, 900, '대본을 얼굴 앞에 들고 함께 대사를 맞춰 보는 부원들'),
            film(A, 'making-02.jpg', 1600, 900, '태블릿 앞에 앉은 배우 옆에서 슬레이트를 치려는 부원들'),
            film(A, 'making-03.jpg', 1600, 900, '재판정으로 꾸민 교실에서 붐 마이크를 들고 위치를 잡는 부원과 대본을 읽는 배우들'),
            film(A, 'making-04.jpg', 1600, 900, '붉은 조명을 들어 올린 스태프와 슬레이트를 든 부원, 그 앞에 선 배우'),
            film(A, 'making-05.jpg', 1600, 900, 'AI 판사 로봇이 놓인 재판정 세트에서 슬레이트를 치는 부원과 방청석의 배우들'),
            film(A, 'making-06.jpg', 1600, 900, '수학자 그림이 붙은 교실에서 삼각대 카메라로 태블릿을 보는 배우들을 찍는 촬영 현장'),
          ],
        },
      ],
    },
    {
      type: 'credits',
      label: 'Credits · 크레딧',
      heading: 'SCENE흥스틸러',
      groups: [
        {
          title: 'Cast · 출연',
          rows: [
            { role: '주연 · 교권보호특별생', names: ['임한'] },
            { role: '주연 · 학생빌런', names: ['심지호'] },
            { role: '아나운서', names: ['민찬홍'] },
            { role: '로봇 음성', names: ['이세윤'] },
            { role: '조연', names: ['김수진', '김윤아', '김지아', '박찬영', '정아현', '주원우'] },
          ],
        },
        {
          title: 'Crew · 제작',
          rows: [
            { role: '연출', names: ['민찬홍'] },
            { role: '조연출', names: ['김수진'] },
            { role: '시나리오', names: ['김지아'] },
            { role: '촬영', names: ['이세윤', '박찬영'] },
            { role: '녹음', names: ['정아현'] },
            { role: '마이크', names: ['주원우'] },
            { role: '소품', names: ['김윤아'] },
            { role: '메이킹', names: ['김윤아'] },
            { role: '지도교사', names: ['이상환'] },
          ],
        },
      ],
    },
  ],
}

/**
 * 아직 기획 의도·소감·크레딧을 받지 못한 작품의 소개 페이지 틀.
 * 자료가 오면 blocks를 AI_TAG처럼 채운다: 기획 의도(note) → 영화 보기(video) → 프레임 뒤에서(behind) → 크레딧(credits).
 * 대표 이미지는 가로 스틸컷을 받기 전까지 포스터를 흐리게 깐 그림.
 */
/** note: 받은 기획 의도(없으면 '곧 실립니다' 자리) · more: 영화 보기 다음, 크레딧 앞에 넣을 블록 (메이킹 사진 등 먼저 받은 자료) · credits: 받은 크레딧(없으면 팀 이름만) */
const pending = (slug: string, title: string, team: string, release: string, cover: MediaRef, more: WorkBlock[] = [], note?: WorkBlock, credits?: WorkBlock, summary = `${team}에서 만든 학생단편영화`): FestivalFilmPage => ({
  slug,
  summary,
  cover,
  release,
  credits: [`제작 ${team}`],
  blocks: [
    note ?? {
      type: 'note',
      label: "Director's Note · 기획 의도",
      heading: `${title}`,
      paragraphs: ['지도교사의 기획 의도가 곧 이곳에 실립니다.'],
    },
    { type: 'video', label: 'Film · 영화 보기', heading: title, note: ONLINE_NOTE },
    ...more,
    credits ?? {
      type: 'credits',
      label: 'Credits · 크레딧',
      heading: team,
      groups: [{ title: 'Crew · 제작', rows: [{ role: '제작', names: [team] }] }],
    },
  ],
})
const posterCover = (dir: string, title: string) => film(dir, 'cover.jpg', 1920, 800, `〈${title}〉 포스터`)

const N = 'ne-beonjjae-sagwa'
const NE_BEONJJAE = pending(N, '네 번째 사과', '용봉초 Ready, Action!', '제3회 HHSS 연합영화제 메인작', film(N, 'headline-still.jpg', 1920, 1080, '책상 위에 한 입씩 베어 문 사과 네 개와 낡은 「신입 귀신 안내서 · 용봉초등학교」 책자'), [
  {
    type: 'behind',
    label: 'Behind the Frame · 프레임 뒤에서',
    heading: '카메라 뒤에서\n묵묵히',
    people: [
      {
        name: '임연아 · 김성만 · 김은지',
        role: 'Crew · 음향 · 소품',
        intro: '화면에는 나오지 않지만, 두 달 동안 촬영 현장을 지킨 용봉초 6학년 제작진 세 친구. 연아와 은지는 음향과 소품을, 성만이는 소품을 맡았다. 세 사람이 한 장에 이어 쓴 소감이다.',
        letter: film(
          N, 'behind-crew-letter.png', 1400, 1461,
          '제작진 세 사람의 손글씨 소감 — (임연아) 안녕하세요. 전 4학년 때부터 영화 촬영을 해 왔지만 스텝은 처음인지라 힘들까 봐 걱정했어요(제가 한다고 했지만). 근데 막상 해 보니 허상경 선생님과 조수현 선생님께서 스텝 역할을 재밌게 했어요. 그리고 은지와 함께 스텝을 하니 오히려 노는 것 같았어요. 배우 친구들도 대본 외우랴 리액션하랴 힘들었을 텐데 잘 참여해 줘서 고마워요. 나중에 영화 상영하면 모두 뿌듯하게 봤으면 좋겠어요. 다들 영화 찍느라 고생 많았고 [네 번째 사과] 재밌게 봐 주세요! — 연아 / (김성만) 안녕하세요. 저는 스텝 중 한 명인 김성만이에요. 영화 처음에는 거의 다 실수하고 오래 걸렸지만 점점 잘해졌어요. 전에 찍었던 영화가 2개 있었는데 이번에도 잘 찍을 수 있나 했는데 원래보다 더 어려운 거 같기도 하고 똑같은 거 같기도 했어요. 그래도 처음보다는 더 잘해졌다는 걸 느꼈고 힘들지만 재밌었어요. 영화가 잘 만들어지는 거 같아서 뿌듯했어요. 그리고 영화 찍는 거 도와주신 선생님들 감사해요. 영화(네 번째 사과) 많이 봐 주세요!! / (김은지) 안녕하세요. 저는 제작진 중 한 명인 김은지입니다. 비록 화면에 안 나왔지만, 제작진으로서 허상경 선생님 옆에 붙어 선생님께 대본을 보여 드리면서 옆에서 도와드렸다. 사실 속마음은 「나도 배우를 선택하는 게 더 나았을까?」 하는 아쉬운 마음이 들기도 했다. 하지만 늘 곁에서 이끌어 주신 허상경 선생님 덕분에 끝까지 맡은 역할에 최선을 다하고 힘낼 수 있었다. 그리고! 6학년 친구들과 힘을 합쳐 만든 이 영화는 초등학교 시절의 잊지 못할 추억으로 남을 것 같아! 모두 끝까지 화이팅! 〈네 번째 사과〉 많관부 해 주세요! (처음에 배우가 어려울 것 같아서 스텝 역할을 골랐지만, 스텝 활동을 하면서 배우를 안 고른 게 후회가 됐던 적은 있었지만 그래도 우리 6학년 영화 프로젝트가 나오니 그걸 바탕으로 힘냈던 것 같아요!)',
        ),
      },
    ],
  },
  {
    type: 'gallery',
    label: 'Making Film · 메이킹 필름',
    heading: 'Ready, Action!의\n촬영 현장',
    layout: 'pairs',
    groups: [
      {
        title: '함께한 사람들',
        items: [film(N, 'making-group.jpg', 1600, 900, '은행잎이 깔린 놀이터 정글짐에 올라 저마다 포즈를 취한 Ready, Action! 부원들의 단체 사진')],
      },
      {
        title: '촬영 현장',
        items: [
          film(N, 'making-01.jpg', 1600, 900, '교실 책상에 앉아 대본을 읽는 부원들'),
          film(N, 'making-02.jpg', 1600, 1200, '태극기 걸린 교실 칠판 앞에서 두 손을 내밀며 함께 포즈를 취한 부원들과 선생님'),
          film(N, 'making-03.jpg', 1600, 1200, '삼각대 카메라를 가운데 두고 헤드셋을 쓴 채 브이를 하는 부원들'),
          film(N, 'making-04.jpg', 1600, 1200, '교실에서 어깨동무를 하고 웃는 두 배우'),
          film(N, 'making-05.jpg', 1600, 1200, '카메라 모니터 너머로 책상에 앉은 배우들의 장면을 지켜보는 촬영 현장'),
          film(N, 'making-06.jpg', 1600, 1200, '비 오는 날 우산으로 카메라를 가리고 거리 장면을 찍는 제작진'),
          film(N, 'making-07.jpg', 1600, 1200, '학교 복도 바닥에 둘러앉아 카메라와 함께 쉬어 가는 제작진과 배우들'),
          film(N, 'making-08.jpg', 1600, 900, '교실 화면에 띄운 대본을 보며 대사를 맞춰 보는 부원들'),
        ],
      },
    ],
  },
], {
  type: 'note',
  label: "Director's Note · 기획 의도",
  heading: '이름을 불러 주는 일,\n진심으로 건네는 사과',
  paragraphs: [
    '안녕하세요? 용봉초등학교 영화동아리 지도교사 조수현입니다.',
    '저는 2023년부터 올해까지, 4년째 학생들과 같은 교실에서 생활하고 있습니다. 학생들이 졸업을 앞둔 2026년 가을, 6학년의 생각과 모습을 담아 두고 싶어 영화를 찍었습니다. 이야기를 구상하는 단계부터 학생들이 참여해, 귀신과 초등학생이 만나 마음을 나누는 과정을 그렸습니다. 잘 느껴지셨으면 좋겠습니다.',
    '귀신 파랑이를 연기한 주인공 예은이, 귀여운 쫄보 태겸이, 씩씩한 수아, 야무진 민서, 연기가 부쩍 는 세한이, 미스터리한 인수, 엉뚱한 시완이가 어떤 이야기를 풀어 갈지 기대해 주세요. 처음 연기에 도전한 시우(화장실 귀신), 능청스러운 레브(강당 귀신), 장면마다 눈길을 사로잡는 산이(선배 귀신)도 함께했습니다. 그리고 카메라 뒤에서 묵묵히 제 몫을 해 준 연아, 은지, 성만이까지, 열세 명이 두 달 동안 열심히 촬영했답니다.',
    '촬영을 맡아 주신 허상경 감독님, 권오현 감독님께 진심으로 감사드립니다. 「네 번째 사과」는 이름을 불러 주는 일과 진심으로 건네는 사과가 친구를 만든다는 이야기입니다. 영화를 보시고 나서 곁에 있는 누군가의 이름을 한 번 다정하게 불러 주신다면 더 바랄 것이 없겠습니다.',
  ],
  signature: '2026년 12월, 용봉초등학교 교사 조수현',
  media: film(N, 'note-jo-suhyeon-letter.png', 1400, 1239, '지도교사 조수현의 기획 의도 원문 (선생님 손글씨 글꼴)'),
}, {
  type: 'credits',
  label: 'Credits · 크레딧',
  heading: 'Ready, Action!',
  groups: [
    {
      title: 'Cast · 출연',
      rows: [
        { role: '출연', names: ['유예은', '강태겸', '김수아', '황민서', '송세한', '김인수', '안시완', '안시우', '이레브', '이산'] },
      ],
    },
    {
      title: 'Crew · 제작',
      rows: [
        { role: '제작 지도', names: ['조수현'] },
        { role: '촬영', names: ['허상경', '권오현'] },
        { role: '음향', names: ['임연아', '김은지'] },
        { role: '소품', names: ['김성만', '김은지', '임연아'] },
        { role: '편집', names: ['조수현'] },
        { role: '제작', names: ['용봉초등학교 영화동아리 Ready, Action!'] },
      ],
    },
  ],
})
const DANJAM = pending('danjam', '단잠', '한울초 한울빛', '제3회 HHSS 연합영화제 메인작', posterCover('danjam', '단잠'), [], undefined, {
  type: 'credits',
  label: 'Credits · 크레딧',
  heading: '한울빛',
  groups: [
    {
      title: 'Cast · 출연',
      rows: [
        { role: '출연', names: ['김지유', '정대원', '이루나', '김다운', '강솔', '이지율', '김지원', '공채연'] },
      ],
    },
    {
      title: 'Crew · 제작',
      rows: [
        { role: '감독', names: ['권오현'] },
        { role: '촬영', names: ['정대원', '최정환', '심정우'] },
        { role: '조명', names: ['허찬경', '박이솔', '차수혁', '심정우'] },
        { role: '음향', names: ['이루나', '송준호', '김지원', '허찬경'] },
        { role: '미술', names: ['강솔', '공채연', '김다운'] },
        { role: '메이킹 필름', names: ['이지율'] },
        { role: '제작', names: ['영상제작단 한울빛'] },
      ],
    },
  ],
})
const G = 'gyeongchip'
const gMaking = (n: number, alt: string) => film(G, `making-0${n}.jpg`, 1600, 900, alt)
const GYEONGCHIP = pending('gyeongchip', '경칩', '쌍용중 필름온', '제3회 HHSS 연합영화제 초청작', film(G, 'headline.jpg', 1920, 1100, '불 꺼진 학교 복도 끝 희미한 형광등을 등지고, 긴 머리의 교복 입은 학생이 겁먹은 얼굴로 뒤돌아본다'), [
  {
    type: 'behind',
    label: 'Behind the Frame · 프레임 뒤에서',
    heading: '더욱 돈독해진\n다섯 명',
    people: [
      {
        name: '이윤아',
        role: 'Lead Actor · 주연',
        intro: '쌍용중 영화창작동아리 필름온에서 〈경칩〉의 주연을 맡았다. 주말 새벽 4시 반부터 점심까지 이어진 촬영을 지도교사와 김소율·최지우·이희성, 이렇게 다섯이서 함께 해냈다.',
        letter: film(
          G, 'behind-lee-yuna-letter.png', 1400, 1947,
          '이윤아의 손글씨 소감 「작품 활동 하면서」 — 촬영 한 번 하고 끝날 때마다 맛있는 거 먹어서 좋았고, 주말에 새벽 4시 반부터 나와서 점심까지 촬영해서 정말 힘들었지만 그만큼 재밌고 많이 먹어서 좋았습니다. 동아리에는 사람이 정말 많았던 것 같은데 정작 촬영 같이 하는 사람들은 5명밖에 없어서 좀 힘들었지만, 그만큼 같이하는 5명(용학쌤, 김소율, 최지우, 이희성, 나)끼리는 더욱 돈독해진 것 같아 좋았습니다. 근데 용학 선생님이 밥이랑 간식 많이 사 주신 게 가장 기억에 많이 많이 남습니다. 필름온 같이 한 사람들 정말 고생했어요. 필름온 1기 사랑해! — 주연배우 이윤아 올림. 개구리·스누피·토끼·여자아이 그림과 하트가 곁들여 있다.',
        ),
      },
    ],
  },
  {
    type: 'gallery',
    label: 'Making Film · 메이킹 필름',
    heading: '필름온의\n촬영 현장',
    layout: 'pairs',
    groups: [
      {
        title: '함께한 사람들',
        items: [film(G, 'making-group.jpg', 1600, 898, '학교 복도에서 슬레이트와 붐 마이크를 든 필름온 학생들과 지도교사가 브이를 하며 찍은 단체 사진')],
      },
      {
        title: '촬영 현장',
        items: [
          film(G, 'making-01.jpg', 1600, 903, '바닥에 놓인 판다 인형을 초록 모자를 쓴 학생이 삼각대 카메라로 낮게 찍고 있다'),
          gMaking(2, '붉은 벽돌 벽 앞에서 마이크 붐대를 든 학생과 교복 입은 학생이 브이를 하고 서 있다'),
          film(G, 'making-03.jpg', 1600, 903, '판다 인형을 든 학생과 촬영 장비를 든 제작진이 학교 마당을 걸어가는 뒷모습'),
          gMaking(4, '교실에서 삼각대 카메라 곁에 모인 학생들과, 콘티를 들고 웃으며 서 있는 학생'),
          gMaking(5, '교실 책상에 앉아 브이를 하는 출연 학생들'),
          gMaking(6, '삼각대 카메라 옆에서 한 학생이 앉아 있는 배우에게 손을 뻗어 자세를 잡아 주는 장면'),
        ],
      },
    ],
  },
  {
    type: 'gallery',
    label: 'Award · 2026.12.05',
    heading: '제8회 충남학생단편영화제\n우수상',
    layout: 'pairs',
    groups: [
      {
        title: '영화로 수놓은 상상의 별자리',
        note: '2026. 12. 5.(토) · 충청남도교육청',
        items: [film(G, 'award-01.jpg', 1600, 1200, '“제8회 충남학생단편영화제” 포토월 앞에서 우수상 상장을 들고 선 필름온 학생 넷과 지도교사')],
      },
    ],
  },
], {
  type: 'note',
  label: "Director's Note · 기획 의도",
  heading: '그 무심함이\n되돌아오는 이야기',
  paragraphs: [
    '안녕하세요. 천안쌍용중학교 영화창작동아리 필름온 지도교사 이용학입니다. 영화를 직접 제작에 참여해 학생들과 만들어 본 건 이번이 처음이었는데, 의외로 학생들의 솜씨가 좋아서 오히려 아이들에게 혼나 가며 배웠습니다. (특히, 김소율, 이희성)',
    '여름 내내 고생하며 찍던 첫 영화가 무산됐을 때는 정말 속상했습니다. 모두 지도교사인 제 부족함 탓이었습니다.',
    '「경칩」은 그 뒤 영화제 출품을 위해 2주 만에 찍은, 씬 6개의 짧은 영화입니다. 누구나 한 번쯤 아무 이유 없이 작은 생명을 해치고 그냥 지나친 적이 있을 겁니다. 이 영화는 그 무심함이 되돌아오는 이야기입니다. 익숙한 학교와 개구리 울음소리만으로 공포를 담아내고자 했습니다.',
    '새벽 촬영도, 학원 시간을 미루고 남아 준 방과 후도, 친구들과의 주말도 포기하고 와 준 날도 모두 고맙습니다. 사비로 산 것들이 하나도 아깝지 않습니다. 「경칩」은 학생들과 찍은 저의 첫 작품이자 가장 아끼는 작품이 될 것 같습니다.',
    '「경칩」을 함께 만든 희성, 소율, 윤아, 상현, 민성, 채린 그리고 최애캐 지우. 여름에 같이 고생한 솔, 현우, 머루, 함께 찍고 싶었지만 각자의 사정이 있던 은빈, 다연, 지영. 동아리가 잘 운영되도록 도와준 세진, 시후, 하랑, 승아, 서현, 진우, 지후. 정말 고마워 얘들아.',
    '그리고 내년이 기대되는 우리 2학년 원샷원테이크 설아, 민서, 서아, 하율, 세현 그리고 유빈이~ 내년에도 잘 부탁해!',
    '필름온 화이팅! 원샷원테이크도 화이팅!',
  ],
  signature: '2026 천안쌍용중 필름온 지도교사 이용학',
  media: film(G, 'note-lee-yonghak-letter.png', 1400, 2020, '지도교사 이용학의 손글씨 기획 의도와 소감 — 맨 아래 웃는 개구리 그림과 서명'),
}, {
  type: 'credits',
  label: 'Credits · 크레딧',
  heading: '필름온',
  groups: [
    {
      title: 'Cast · 출연',
      rows: [
        { role: '주연', names: ['이윤아'] },
        { role: '조연', names: ['최지우', '박채린'] },
        { role: '단역', names: ['김머루', '김시후', '박진우', '우하랑', '임세진', '정승아', '최민정', '최지후'] },
      ],
    },
    {
      title: 'Crew · 제작',
      rows: [
        { role: '연출 · 각본', names: ['이희성'] },
        { role: '연출팀', names: ['김소율', '최지우'] },
        { role: '조연출', names: ['박솔'] },
        { role: '촬영감독', names: ['김소율'] },
        { role: '촬영팀', names: ['윤은빈', '이다연', '허지영', '임세진'] },
        { role: '조명', names: ['김민성'] },
        { role: '붐 오퍼레이터', names: ['정상현'] },
        { role: '의상 지원', names: ['조서현'] },
        { role: '지도교사', names: ['이용학'] },
      ],
    },
    {
      title: 'Support · 제작 지원',
      rows: [
        { role: '제작 지원', names: ['충청남도교육청 초등특수교육과', '천안쌍용중학교', '천안쌍용중학교 3학년 교무실 동료 선생님', '허상경 (충남영화교육연구회 부회장)'] },
      ],
    },
  ],
})
const AEMAE = pending('aemae', '애매', '덕산고 휴넥트', '제3회 HHSS 연합영화제 초청작',
  film('aemae', 'cover.jpg', 1620, 1080, '카페 유리창 앞 계단에 대본을 들고 나란히 앉아 웃는 세 학생, 유리창 위에 커다란 제목 글씨 〈애매〉'))
const GIMAKHIN = pending('gimakhin-dojeon', '기막힌 도전', '한울초 한울빛', '제3회 HHSS 연합영화제 메인작', posterCover('gimakhin-dojeon', '기막힌 도전'), [], undefined, {
  type: 'credits',
  label: 'Credits · 크레딧',
  heading: '한울빛',
  groups: [
    {
      title: 'Cast · 출연',
      rows: [
        { role: '출연', names: ['차수혁', '심정우', '최정환', '박이솔', '김지원', '공채연'] },
        { role: '명품 조연', names: ['영상제작단 한울빛 일동'] },
      ],
    },
    {
      title: 'Crew · 제작',
      rows: [
        { role: '제작 지도 · 감독', names: ['권오현'] },
        { role: '촬영', names: ['정대원', '최정환'] },
        { role: '조명', names: ['송준호', '허찬경', '박이솔'] },
        { role: '음향', names: ['이루나', '허찬경'] },
        { role: '미술', names: ['이지율'] },
        { role: '분장', names: ['강솔', '김다운'] },
        { role: '연기 지도', names: ['김다운', '김지유'] },
        { role: '메이킹 필름', names: ['공채연', '김지유'] },
        { role: '제작', names: ['영상제작단 한울빛'] },
      ],
    },
  ],
})

export const festival = {
  name: '제3회 HHSS 연합영화제',
  nameEn: '3rd HHSS FILM FESTIVAL',
  /** 영화제 표어 */
  slogan: 'Share Special.',
  sloganKo: '특별함을 공유하다',
  motto: 'Every Year, We Roll Again.',
  /** 오프라인 상영일 */
  days: ['2026-12-18', '2026-12-19'],
  /** 상영 장소. 비워 두면 화면에 나오지 않는다 */
  venue: '메가박스 내포',
  /** 영화제 페이지 제목 아래 소개 글 */
  intro: '한 해 동안 학생들과 함께 만든 영화를 한자리에서 상영합니다.',
  /** 영화제 페이지 맨 위(티켓 앞면 아래)에 하늘색 큰 글씨로 나오는 온라인 상영 안내. 한 줄씩(첫 줄 작게 · 둘째 줄 크게 · 셋째 줄 작은 안내). 비워 두면 나오지 않는다 */
  online: ['오프라인 상영회를 넘어 우리들의 모든 이야기', 'BEYOND THE MOVIE 2027. 1. 19.', '1월 19일까지 이곳에서 온라인 상영'] as string[],

  /** 배너(이벤트창·페이지 머리) */
  /** 이벤트창 맨 위에서 소리 없이 반복 재생하는 티저 영상 (16:9). 비워 두면 배너 그림이 나온다 */
  // H.264(거의 모든 브라우저에서 재생) 1280×720, 첫 화면 바로 재생되게 정리한 파일. codec: 틀 수 있는지 확인할 때 쓰는 형식 · poster: 영상이 뜨기 전 그림
  // 영상을 바꿀 때는 파일 이름도 바꿔야 브라우저에 남은 예전 영상이 안 보인다
  teaser: {
    src: `${DIR}/teaser-h264.mp4`, alt: '제3회 HHSS 연합영화제 티저 영상', ratio: 16 / 9,
    codec: 'video/mp4; codecs="avc1.640028"', poster: `${DIR}/teaser-poster.jpg`,
  } as (MediaRef & { codec?: string; poster?: string }) | null,
  banner: { src: `${DIR}/banner.jpg`, alt: '제3회 HHSS 연합영화제 Share Special. 특별함을 공유하다 — 2026. 12. 18.(금)–19.(토) 메가박스 내포', ratio: 1440 / 672 } as MediaRef,
  /** 아래쪽 '포스터·티켓' 구역에 나오는 인쇄물 */
  prints: [
    { src: `${DIR}/lineup-poster.jpg`, alt: '제3회 HHSS 연합영화제 상영작 포스터 — 상영작 여덟 편과 일정·장소', caption: '상영작 포스터', ratio: 1019 / 1440 },
    { src: `${DIR}/ticket.jpg`, alt: '제3회 HHSS 연합영화제 티켓 뒷면 — 1부·2부 상영 순서와 포스터', caption: '티켓 뒷면', ratio: 1440 / 672 },
  ] as MediaRef[],

  /** 이벤트창·메뉴·홈 단추가 나타나는 기간 (한국 시간). 영화제 페이지 주소(/festival)는 기간과 상관없이 늘 열린다 */
  seasonFrom: '2026-12-11T00:00:00+09:00',
  seasonUntil: '2027-01-20T00:00:00+09:00',

  /** 상영 순서대로 */
  lineup: [
    { title: 'AI 재판 TAG 배틀', role: '개막작 · 초청작', team: '신흥초 SCENE흥스틸러', poster: poster('ai-jaepan-tag-battle', 'AI 재판 TAG 배틀', 900 / 1265),
      page: AI_TAG },
    { slug: 'take-your-mark', title: 'TAKE YOUR MARK', role: '메인작', team: '천안시 체육회 수영단 · 2025 내포스튜디오', poster: poster('take-your-mark', 'TAKE YOUR MARK') },
    { title: '네 번째 사과', role: '메인작', team: '용봉초 Ready, Action!', poster: poster('ne-beonjjae-sagwa-final', '네 번째 사과'), page: NE_BEONJJAE },
    { title: '단잠', role: '메인작', team: '한울초 한울빛', poster: poster('danjam', '단잠'), page: DANJAM },
    { title: '경칩', role: '초청작', team: '쌍용중 필름온', poster: poster('gyeongchip', '경칩'), page: GYEONGCHIP },
    { title: '애매', role: '초청작', team: '덕산고 휴넥트', poster: poster('aemae', '애매', CROP), page: AEMAE },
    { title: '기막힌 도전', role: '메인작', team: '한울초 한울빛', poster: poster('gimakhin-dojeon', '기막힌 도전'), page: GIMAKHIN },
    { slug: 'keuge-sorichimyeo', title: '크게 소리치며', role: '폐막작', team: '내포초 내포스튜디오', poster: poster('keuge-sorichimyeo', '크게 소리치며') },
  ] as FestivalFilm[],

  /** 상영 순서 (티켓 뒷면) */
  program: [
    { label: '1부', opening: '무대 인사', films: 4 },
    { label: '2부', films: 4 },
  ] as FestivalPart[],
  /** 부와 부 사이 */
  intermission: '쉬는 시간',

  timetable: [] as FestivalSlot[],
}
