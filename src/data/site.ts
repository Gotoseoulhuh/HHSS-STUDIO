/*
 * 사이트 콘텐츠 — 'HHSS 영화 소개서'(2026)의 원문을 옮긴 것.
 * Supabase 연결 후에는 관리자 화면에서 편집하고, 이 파일은 초기 데이터(시드)로만 쓴다.
 */
import { ONLINE_NOTE } from './festival'
import type { Album, MediaRef, Post, Profile, Resource, SiteSettings, Work } from './types'

const img = (dir: string, file: string, w: number, h: number, alt: string, caption?: string): MediaRef => ({
  src: `assets/works/${dir}/${file}`,
  alt,
  caption,
  ratio: w / h,
})

/* ───────────── 작품 ───────────── */

const K = 'keuge-sorichimyeo'
const T = 'take-your-mark'
const G = 'geu-yeoreume-meomuneun-neoege'
const U = 'uriga-chatgo-itdeon-byeol'
const S = 'sigan-sogui-geu-ai'
const N = 'geu-narui-geu-bam'
const L = 'susanghan-doseogwan'
const H = 'namgyeojin-hakgyo'

const lCover = img(L, 'cover.jpg', 2000, 1500, '불 꺼진 도서관에서 고양이 가면을 쓰고 책 한 권을 든 배우들과 연출 (삽화)')
const nCover = img(N, 'cover.jpg', 1636, 923, '해 질 무렵 학교 앞길에서 슬레이트를 들고 선 아이, 아래에 그 날의 그 밤 제목 (삽화)')

const kCover = img(K, 'cover.jpg', 1920, 1080, '대숲에서 서로의 손을 붙잡은 세 낭자')

const kMaking = {
  spring: [
    img(K, 'making-spring-01.jpg', 960, 643, '문 앞에 선 세 낭자와 연출', '4월 · 홍성 거북이마을 — 문 앞에 선 세 낭자와 연출'),
    img(K, 'making-spring-02.jpg', 1076, 720, '마당에서 부채춤 장면 촬영', '마당에서 부채춤 장면 촬영'),
    img(K, 'making-spring-03.jpg', 1076, 720, '촬영 출발 전 단체 사진', '촬영 출발 전 단체 사진'),
    img(K, 'making-spring-04.jpg', 1076, 720, '대문 틈으로 얼굴을 내민 조연들', '대문 틈으로 얼굴을 내민 조연들'),
    img(K, 'making-spring-05.jpg', 1076, 720, '붐 마이크를 든 음향팀과 하연', '붐 마이크를 든 음향팀과 하연'),
  ],
  july: [
    img(K, 'making-july-01.jpg', 1600, 1071, '장비를 든 제작진 단체 사진', '장비를 든 제작진 단체 사진'),
    img(K, 'making-july-02.jpg', 1600, 1071, '버드나무 아래 제작진 단체 사진', '버드나무 아래 제작진 단체 사진'),
    img(K, 'making-july-03.jpg', 1600, 1071, '정자 아래 제작진', '정자 아래 제작진'),
    img(K, 'making-july-04.jpg', 1600, 1071, '산책로의 두 사람', '산책로의 두 사람'),
  ],
  bamboo: [
    img(K, 'making-bamboo-01.jpg', 1076, 720, '대본을 확인하는 스크립터와 배우', '대본을 확인하는 스크립터와 배우'),
    img(K, 'making-bamboo-02.jpg', 1076, 720, '바닥에 엎드려 촬영하는 연출', '바닥에 엎드려 촬영하는 연출'),
    img(K, 'making-bamboo-03.jpg', 1076, 720, '연못 돌다리 위의 두 낭자', '연못 돌다리 위의 두 낭자'),
    img(K, 'making-bamboo-04.jpg', 1076, 720, '돌다리를 건너는 조연들', '돌다리를 건너는 조연들'),
    img(K, 'making-bamboo-05.jpg', 1076, 720, '쉬는 시간의 스크립터', '쉬는 시간의 스크립터'),
    img(K, 'making-bamboo-06.jpg', 1076, 720, '한복을 입은 배우들', '한복을 입은 배우들'),
  ],
  september: [
    img(K, 'making-september-01.jpg', 1600, 1071, '촬영 사이 서로를 안아 주는 배우들', '촬영 사이 서로를 안아 주는 배우들'),
    img(K, 'making-september-02.jpg', 1540, 1031, '대본을 맞춰 보는 세 낭자', '대본을 맞춰 보는 세 낭자'),
    img(K, 'making-september-03.jpg', 1540, 1031, '밤 촬영, 카메라 뒤의 촬영팀', '밤 촬영, 카메라 뒤의 촬영팀'),
  ],
}

const sb = (n: number, scene: string, w: number, h: number, caption?: string) =>
  img(G, `storyboard-${String(n).padStart(2, '0')}.jpg`, w, h, `스토리보드 스케치 — ${scene}`, caption)

export const works: Work[] = [
  {
    kind: 'work',
    slug: K,
    title: '크게 소리치며',
    titleLines: ['크게', '소리치며'],
    summary: '서로의 인연을 약속한 세 낭자의 이야기.',
    featured: true,
    order: 1,
    publishedAt: '2026-09-01T00:00:00Z',
    cover: kCover,
    workType: '학생단편영화',
    year: 2026,
    release: '2026년 가을 공개',
    genre: '퓨전 사극',
    runtime: '16분 14초',
    videoUrl: 'https://youtu.be/wdmHnLYehTU',
    credits: ['연출 허상경', '제작 내포스튜디오'],
    roles: ['연출'],
    blocks: [
      {
        type: 'story',
        label: 'Story · 줄거리',
        heading: '봄의 약속,\n여름의 기척',
        paragraphs: [
          '꽃이 피던 봄, 하연과 유하, 연화는 서로를 오래 기억하자며 옥반지를 나눈다. 계절이 흘러 여름이 찾아온 어느 날, 평소와 다름없이 산책길에 나선 세 사람은 대나무숲 너머에서 낯선 기척을 감지하게 되는데...',
        ],
        quote: { text: '바람이 먼저 여름을 알고,\n물빛은 늦게 따라온다.', cite: '연화의 시 · S#6 여름 대숲' },
        media: [
          img(K, 'story-hanok.jpg', 1040, 1214, '한옥 대문 틈으로 하연의 춤을 엿보는 조연들', 'S#3 봄 · 한옥 — 예산 추사고택'),
          { ...kCover, caption: 'S#7 여름 · 대숲 — 낯선 기척' },
        ],
      },
      {
        type: 'cast',
        enter: { type: 'clip', src: `assets/works/${K}/scene-ring-pouch.mp4`, poster: `assets/works/${K}/scene-ring-pouch.jpg`, label: '옥반지가 든 주머니를 만지작거리는 손', caption: '〈크게 소리치며〉 중에서 — 반지를 꺼내며 인연을 약속하는 세 낭자' },
        label: 'Cast · 등장인물',
        heading: '인연을 약속한 세 낭자',
        credit: '촬영 ｜ 포스터 디자인 · 황찬범 작가',
        members: [
          {
            role: '주하연',
            actor: '배우 주하은 · 하연 역',
            quote: '사계절을 마치 한 계절처럼\n같이 보내게 되었다.',
            lines: [
              '봄날, 한옥 마루에서 부채춤을 추며 처음 등장한다.',
              '세 사람 중 가장 단정하고 차분한 사람.',
              '지켜야 할 것 앞에서는 누구보다 물러서지 않는다.',
            ],
            poster: img(K, 'poster-hayeon.jpg', 1123, 1584, '주하연 캐릭터 포스터'),
          },
          {
            role: '이유하',
            actor: '배우 이유민 · 유하 역',
            quote: '어떤 말을 해도\n날 이해할 수 없겠지…',
            lines: [
              '툭툭 던지듯 말하지만 현실적이고 행동이 빠르다.',
              '연화를 놀리며 웃게 만드는, 가장 먼저 움직이는 사람.',
              '그리고 세 사람의 이야기를 끝까지 기억하게 된다.',
            ],
            poster: img(K, 'poster-yuha.jpg', 1123, 1584, '이유하 캐릭터 포스터'),
          },
          {
            role: '조연화',
            actor: '배우 조민지 · 연화 역',
            quote: '당신의 목소리를 타고\n꽃이 피고, 웃음꽃이 피어난다.',
            lines: [
              '글과 시를 좋아하는 밝고 다정한 사람.',
              '한지에 시를 쓰고, 영화의 나레이션을 이끈다.',
              '서로 다른 유하와 하연 사이를 조율하며 함께 가려 한다.',
            ],
            poster: img(K, 'poster-yeonhwa.jpg', 1123, 1584, '조연화 캐릭터 포스터'),
          },
        ],
      },
      {
        type: 'note',
        label: "Director's Note · 기획 의도",
        heading: '함께한 시간이 끝난 뒤,\n관계는 어디에 남을까',
        paragraphs: [
          '이 영화는 해마다 아이들을 만나고 또 떠나보내면서, 함께한 시간이 끝난 뒤 우리들의 관계는 어디에 남는지 묻게 되면서 기획하게 되었습니다.',
          '이야기를 사극으로 풀어낸 것은 우리 충청남도 지역의 아름다움을 아이들과 함께 담고 싶었기 때문입니다.',
          '예산 추사고택, 부여 궁남지, 홍성 거북이마을, 공주 공산성, 당진 대숲바람길 등 충남의 명소와 문화재를 배경으로 삼아, 학생들이 교과서에서만 보던 문화재를 촬영 현장에서 직접 만나도록 했습니다.',
          '제작진과 배우로 참여한 학생들은 고택의 마루와 연못의 정자, 대숲길을 오가며 문화재를 이야기의 무대로 경험했습니다.',
          '충남의 풍경 속에서 세 낭자의 인연을 따라가는 이 영화가, 관객들에게도 우리 곁의 문화재와 지금 곁에 있는 사람들을 다시 바라보는 계기가 되었으면 좋겠습니다.',
        ],
        signature: '연출 허상경',
        media: img(K, 'note-gungnamji.jpg', 1920, 1080, '부여 궁남지, 연못 가운데 정자', '부여 궁남지, 연못 가운데 정자'),
      },
      {
        type: 'video',
        label: 'Film · 영화 보기',
        heading: '크게 소리치며',
        note: ONLINE_NOTE,
      },
      {
        type: 'gallery',
        label: 'Making · 2026.04 – 09',
        heading: '6개월간의 대장정',
        layout: 'photo',
        groups: [
          { title: '봄, 거북이마을과 추사고택', note: '2026.04 – 06 · 홍성 거북이마을 · 예산 추사고택', items: kMaking.spring },
          { title: '여름, 궁남지와 홍예공원', note: '2026.07 · 부여 궁남지 · 내포 홍예공원', items: kMaking.july },
          { title: '여름, 당진 대숲바람길', note: '2026.07 · 당진 대숲바람길', items: kMaking.bamboo },
          { title: '9월, 다시 대숲으로', note: '2026.09 · 당진 대숲바람길', items: kMaking.september },
        ],
      },
      {
        type: 'note',
        label: "Director's Letter · 부모님께",
        heading: '주인공 부모님들께\n드리는 말씀',
        paragraphs: [
          '민지, 하은이, 유민이는 3~4학년일 때부터 민지와 유민이는 〈우리가 찾고 있던 별〉 제작진으로, 하은이의 경우는 오케스트라를 통해 이미 알고 지내던 제자들입니다.',
          '평소에 밝게 인사하고 학교 생활에 열심인 모습을 예전부터 지켜봐 왔기에, 여러 주인공 후보 중에서 기쁜 마음으로 이 아이들을 〈크게 소리치며〉의 주인공으로 뽑을 수 있었습니다.',
          '이번 영화는 차량 이동이 매우 많아 걱정도 많았고, 도움도 많이 받은 프로젝트였습니다.',
          '제작진도 힘들었겠지만, 무엇보다 주인공들과 주인공 가족분들이 가장 마음고생도, 부담감도 컸으리라 생각합니다. 이 장기간의 학생단편영화제작 프로젝트 경험이 아이들이 훗날 자랐을 때에도 크게 힘이 되어 주는 자양분이 되었으면 합니다.',
          '기획부터 촬영 마무리까지 시간과 노력을 들여 도와주신 부모님들께 깊은 감사의 말씀을 드립니다.',
        ],
        signature: '허상경 · 크게 소리치며 감독 · 내포초등학교 교사',
        media: img(K, 'letter-dancheong.jpg', 1071, 1600, '단청 아래 선 세 낭자', '단청 아래 선 세 낭자'),
      },
      {
        type: 'gallery',
        label: 'Award · 2026.12.05',
        heading: '제8회 충남학생단편영화제\n최우수상',
        layout: 'pairs',
        groups: [
          {
            title: '영화로 수놓은 상상의 별자리',
            note: '2026. 12. 5.(토) · 충청남도교육청 대강당',
            items: [
              img(K, 'award-01.jpg', 1080, 1440, '별이 새겨진 유리 트로피들 — 맨 앞 받침에 “최우수상 내포초등학교”, 옆에 충청남도교육청 상장 표지가 쌓여 있다'),
              img(K, 'award-03.jpg', 1440, 960, '“제8회 충남학생단편영화제” 화면 앞에서 상장과 꽃다발을 든 수상 학생들의 단체 사진'),
              img(K, 'award-04.jpg', 1440, 1080, '수상 소감 무대에서 마이크를 들고 소감을 말하는 주인공 학생 (다른 학생들의 얼굴은 흐리게 처리)'),
              img(K, 'award-02.jpg', 810, 1440, '영화제 무대 앞에서 펼쳐 든 안내 책자의 〈크게 소리치며〉 쪽 — 한복 입은 세 낭자 사진과 작품 내용·기획 의도'),
            ],
          },
        ],
      },
    ],
  },
  {
    kind: 'work',
    slug: T,
    title: 'TAKE YOUR MARK',
    titleLines: ['TAKE', 'YOUR MARK'],
    summary: '열세 살, 처음 마주한 진로의 고민',
    featured: true,
    order: 2,
    publishedAt: '2026-09-01T00:00:00Z',
    cover: img(T, 'cover.jpg', 1920, 1080, '물보라를 일으키며 헤엄치는 준영의 뒷모습'),
    workType: '학생단편영화',
    year: 2026,
    release: '2026년 가을 공개',
    genre: '성장 · 스포츠 드라마',
    runtime: '12분 9초',
    videoUrl: 'https://youtu.be/9-x7DRGqeYc',
    credits: ['연출 허상경', '제작 내포스튜디오(HHSS 졸업 제자)', '천안시 체육회 수영단'],
    roles: ['연출'],
    blocks: [
      {
        type: 'note',
        label: "Director's Note · 기획 의도",
        heading: '이때가 아니면,\n수영장에서 영화를 찍을 수 없겠다',
        paragraphs: [
          '지난해 내포스튜디오는 학생단편영화를 쉬고 〈그 여름에 머무는 너에게〉 뮤직비디오 프로젝트에만 매달려 있었습니다. 그해 10월 카자흐스탄 국외 연수에서 만난 안서영 선생님께 친동생 준영이가 실제 학생 선수로 수영을 하고 있다는 이야기를 들었고, 함께 영화를 만들어 보자는 말이 오갔습니다. 연말 HHSS 연합영화제에 준영이네 가족이 모두 찾아와 영화제를 즐긴 뒤, 제작이 결정되었습니다.',
          '미술, 음악, 체육을 하는 학생들의 이야기를 몇 해 전부터 담고 싶었습니다. 이때가 아니면 수영장에서 영화를 찍을 기회가 없겠다는 생각에, 무리한 일정인 줄 알면서도 밀고 나갔습니다.',
          '시작부터 쉽지 않았습니다. 첫 촬영지였던 논산 충남체육고등학교는 홍성에서 왕복 네 시간 거리였고, 겨울방학 전지훈련 틈틈이 시간을 얻어 찍어야 했습니다. 훈련장에서 찍을 수 있었던 날은 처음 이야기된 것의 3분의 1에 그쳤고, 결국 천안의 수영장을 하루 통째로 빌려 추가 촬영을 했습니다. 낮은 층고에 드론이 물에 빠져 그날의 항공 촬영분은 모두 쓰지 못했고, 봄이 되어 학교 장면과 나레이션 녹음을 마치며 촬영이 끝났습니다.',
          '그래도 여기까지 올 수 있었던 건 사람들 덕분입니다. 매번 먼 길을 함께 와 준 준영이네 가족, 카메라 앞에서도 해맑았던 선수 친구들, 하루를 통째로 내어 준 동료 선생님들, 서울에서 논산까지 내려와 준 포스터 작가님, 그리고 추운 수영장에서 끝까지 버텨 준 우리 반 제작진. 개연성이나 더 담고 싶었던 장면 등 아쉬운 점이 많지만, 개인 프로덕션이 받을 수 있는 가장 큰 선물을 받았다고 생각합니다.',
          '이 영화를 보는 같은 또래의 학생들이 "이런 세계의 아이들도 있구나, 이렇게 열정을 쏟아붓는 아이들도 있구나" 하고 느껴 주었으면 합니다. 그것이 준영이와 친구들에게, 그리고 지금 저마다의 출발선에 선 모든 아이들에게 보내는 이 영화의 인사입니다.',
        ],
        signature: '연출 허상경',
        media: img(T, 'note-pool.jpg', 1920, 1080, '저녁이 되기 직전의 잔잔한 수영장', '저녁이 되기 직전의 잔잔한 수영장'),
      },
      {
        type: 'video',
        label: 'Film · 영화 보기',
        heading: 'TAKE YOUR MARK',
        note: ONLINE_NOTE,
      },
      {
        type: 'list',
        label: "Director's Note · 감사",
        heading: '끝까지 올 수 있었던 여섯 가지',
        signature: '연출 허상경',
        items: [
          '준영이와 가족들의 아낌없는 헌신',
          '조연 친구 배우들의 해맑은 마음과 자세',
          '하루를 통째로 내어 촬영을 도와주신 권오현 선생님 · 박진호 선생님',
          '서울에서 논산까지 내려와 주신 황찬범 포스터 작가님',
          '사랑하는 우리 반 제작진들',
          '처음부터 끝까지 부담감을 즐기며, 늘 예의 바르고 열정 많았던 준영이',
        ],
        media: [
          img(T, 'thanks-friends.jpg', 1081, 608, '촬영장에서 웃고 있는 준영과 친구들', '촬영장에서 웃고 있는 준영과 친구들'),
          img(T, 'thanks-swim.jpg', 1480, 608, '액션캠으로 담은 준영의 수영 옆모습', '액션캠으로 담은 준영의 수영 옆모습'),
        ],
      },
      {
        type: 'behind',
        label: 'Behind the Frame · 프레임 뒤에서',
        heading: '이 영화가\n시작된 자리',
        people: [
          {
            name: '안서영',
            role: '주인공 안준영의 누나 · 교사',
            intro: '〈TAKE YOUR MARK〉를 시작하게 한 장본인. 주인공 안준영의 친누나이자 동료 교사다. 2025년 10월 카자흐스탄 국외 연수에서 들려준 동생의 이야기가 이 영화의 출발점이 되었다.',
            letter: img(
              T, 'behind-seoyeong-letter.png', 1800, 1658,
              '안서영 선생님의 손글씨 소감 — 교단에서 수많은 아이의 꿈을 응원하면서도 정작 늦둥이 동생 준영이의 고민을 들어주지 못해 누나로서 늘 미안함이 컸습니다. 학업과 수영 사이에서 치열하게 흔들리던 초등학교의 마지막 시절, 동생의 빛나는 도전과 성장을 영화 〈TAKE YOUR MARK〉에 고스란히 담을 수 있어 가슴이 벅찹니다. 카메라 앞에 선 그 겨울은 천안시 체육회 친구들, 그리고 저희 가족들까지 우리 모두에게 평생 잊지 못할 선물이 되었습니다. 아이들의 진심을 섬세하게 담아내며 귀한 성장의 기록을 선물해 주신 허상경 선생님께 동료 교사로서 깊은 존경과 감사를 전합니다. 무더운 수영장에서 함께 고민하고 땀 흘려준 촬영팀 친구들에게도 진심으로 고맙습니다. 이 영화가 진로의 기로에서 망설이는 수많은 아이들의 가슴을 뛰게 할 힘찬 출발 신호가 되기를 바랍니다. 바로 지금, 꿈을 향해 "TAKE YOUR MARK"!!!',
            ),
            sign: img(T, 'behind-seoyeong-sign.png', 720, 471, '안서영 선생님의 사인 — 동그란 웃는 얼굴 안에 쓴 ‘안’과 그 옆의 ‘서영’'),
          },
        ],
      },
      {
        type: 'behind',
        label: 'Behind the Frame · 프레임 뒤에서',
        heading: '모든 장면을\n먼저 그린 사람',
        people: [
          {
            name: '강보라',
            role: 'Storyboard · 스토리보드',
            intro: '2026년 1월과 2월, 정신없이 그렸다. 영화의 모든 장면을 스토리보드로 옮기고 채색까지 마친 60장 안팎의 그림을 건네주었다. 지금까지의 HHSS 영화 프로젝트 가운데 스토리보드가 처음부터 끝까지 완성된 형태로 나온 것은 이 작품이 유일하다. 지금은 중학교 1학년이다.',
            still: img(T, 'behind-bora-still.jpg', 1920, 1080, '스토리보드 — 수경을 이마에 올리고 웃는 준영의 얼굴 위에 놓인 제목 TAKE YOUR MARK', '스토리보드 · 타이틀 컷'),
            letter: img(
              T, 'behind-bora-letter.png', 1800, 1067,
              '강보라의 손글씨 소감 — 작품 활동 중에서 여러가지 일이 있어요. 기쁜 날도 혼나는 날이 있어도 지난날이라는 사실과 좋은 경험이었다는 날들이라는 건 바뀌지 않아요. 다양한 구도를 그려볼 수 있어서 기뻤어요. 일에 집중하도록 도움을 주시는 분들 덕분에 오히려 힘든 것이 없는 듯 했죠. 그래도 제대로 일을 하지 못할 때 돌아오는 선생님의 말씀이 가장 무섭고도 감사했어요. 언제나 잘 되는 일만 있는 것이 아닌 걸 알아서 참 값진 경험이었어요. 히히. (+ 내가 좋아하는 것에 이토록 집중해서 얻는 성취감이란 언제나 즐거워요!!)',
            ),
            sign: img(T, 'behind-bora-sign.png', 720, 376, '강보라의 사인'),
          },
        ],
      },
    ],
  },
  {
    kind: 'work',
    slug: G,
    title: '그 여름에 머무는 너에게',
    titleLines: ['그 여름에', '머무는 너에게'],
    summary: '그 여름을 잃어버리지 말아줘',
    featured: true,
    order: 3,
    publishedAt: '2025-09-01T00:00:00Z',
    cover: img(G, 'cover.jpg', 1920, 1080, '꽃잎이 흩날리는 강당에서 하늘을 올려다보는 상경과 손을 내민 진영'),
    workType: '뮤직비디오',
    year: 2025,
    release: '2025년 9월 공개',
    genre: '드라마 · 그리움',
    runtime: '4분 14초',
    credits: ['연출 허상경', '제작 내포스튜디오', '2025 6학년 8반'],
    roles: ['연출'],
    blocks: [
      {
        type: 'gallery',
        label: 'Storyboard · 스토리보드',
        heading: '연출의 말을 그림으로 옮기다',
        sub: 'Visual Director 정서윤 — 연출팀이 사전에 제시한 구도를 듣고 스토리보드를 그린 뒤 촬영에 들어갔다. 포스터에 들어갈 요소, 주인공들의 머리 스타일까지 여러 방면에서 의견을 냈다. 그 인연으로 제2회 HHSS 연합영화제(2nd HHSS FILM FESTIVAL)의 로고 작업까지 맡게 되었다.',
        layout: 'storyboard',
        groups: [
          {
            title: 'S#1 · 개학식 날, 끝 겨울',
            items: [
              sb(1, 'S#1 컷 1', 1080, 720), sb(2, 'S#1 컷 2', 561, 374), sb(3, 'S#1 컷 3', 1080, 720),
              sb(4, 'S#1 컷 4', 1080, 720), sb(5, 'S#1 컷 5', 1080, 720), sb(6, 'S#1 컷 6', 1084, 720),
              sb(7, 'S#1 컷 7', 561, 374), sb(8, 'S#1 컷 8', 1080, 720), sb(9, 'S#1 컷 9', 1080, 720),
              sb(10, 'S#1 컷 10', 1080, 720),
            ],
          },
        ],
      },
      {
        type: 'gallery',
        label: 'Storyboard · 스토리보드',
        heading: '여름이 끝나기 전에',
        sub: '비주얼 디렉터 정서윤',
        layout: 'storyboard',
        groups: [
          {
            title: 'S#4 · 전학 소식 듣는 날, 7월 종례 후',
            items: [
              sb(11, 'S#4 컷 1', 629, 418), sb(12, 'S#4 컷 2', 629, 418), sb(13, 'S#4 컷 3', 1080, 720),
              sb(14, 'S#4 컷 4', 627, 418), sb(15, 'S#4 컷 5', 627, 418),
            ],
          },
          {
            title: 'S#5 · 사물함에 편지를 넣는 진엽, 편지를 발견한 아라 — 여름방학 전날',
            items: [
              sb(16, 'S#5 컷 1', 1080, 720), sb(17, 'S#5 컷 2', 1080, 720), sb(18, 'S#5 컷 3', 1080, 720),
              sb(19, 'S#5 컷 4', 1080, 720), sb(20, 'S#5 컷 5', 514, 343), sb(21, 'S#5 컷 6', 1080, 720),
            ],
          },
        ],
      },
      {
        type: 'gallery',
        label: 'Storyboard · 인서트샷',
        heading: '말 대신 장면으로',
        sub: '비주얼 디렉터 정서윤',
        layout: 'photo',
        groups: [
          {
            title: '인서트샷',
            items: [
              sb(22, '진엽의 발걸음', 1080, 720, '진엽의 발걸음'),
              sb(23, '아라의 발걸음', 1080, 720, '아라의 발걸음'),
              sb(24, '반 아이들이 남긴 문구', 796, 531, '반 아이들이 남긴 문구 — 전학 가는 진엽에게 남긴 말들. 실제로는 제작진이 방학을 맞아 쓴 글들을 담았다.'),
              sb(25, '천 마리 종이학', 1080, 720, '천 마리 종이학 — 아라의 사물함에 놓인 종이학 상자. 전학을 가지 않길 바라는 마음.'),
            ],
          },
        ],
      },
      {
        type: 'behind',
        label: 'Behind the Frame · 프레임 뒤에서',
        heading: '한 해를 통째로\n쏟아부은 사람',
        people: [
          {
            name: '정서윤',
            role: 'Visual Director · 비주얼 디렉터',
            intro: '2025년 한 해 동안 이 프로젝트에 모든 것을 쏟아부었다. 스토리보드와 포스터에 들어갈 요소, 굿즈 디자인까지 그림과 디자인이 필요한 곳마다 참여했다. 2020년에 제자가 만들어 준 로고를 줄곧 쓰던 HHSS는 2025년에 처음으로 로고를 바꾸었는데, 지금의 HHSS 로고가 서윤이의 작품이다. 지금은 중학교 1학년이다.',
            still: img(G, 'behind-seoyun-still.jpg', 1920, 1080, '공개 안내 그림 — 흰 티셔츠를 입은 아라와 진엽 사이에 손글씨로 쓴 제목 그 여름에 머무는 너에게, 2025.9.15. 6PM', '공개 안내 그림 · 2025.9.15. 6PM'),
            letter: img(
              G, 'behind-seoyun-letter.png', 1800, 620,
              '정서윤의 손글씨 소감 — 스토리보드를 그리며 여러 아이디어가 그림으로 만들어지는 과정을 보는 게 즐거웠다. 또 그림이 영상으로 만들어지고 배우들이 화면을 채우는 걸 보니 신기하고 뿌듯했다. 처음은 어려웠지만 완성하고 나니 보람있었고 이런 경험을 할 수 있는 사람이 많아졌으면 좋겠다.',
            ),
            sign: img(G, 'behind-seoyun-sign.png', 720, 314, '정서윤의 사인'),
          },
        ],
      },
    ],
  },
  {
    kind: 'work',
    slug: U,
    title: '우리가 찾고 있던 별',
    titleLines: ['우리가 찾고 있던', '별'],
    summary: '별자리를 건넨 의문의 소년, 그 별을 찾아 떠나는 소녀.',
    featured: true,
    order: 4,
    publishedAt: '2024-12-07T00:00:00Z',
    cover: img(U, 'cover.jpg', 1920, 1080, '어두운 방에서 망원경을 들여다보는 로와'),
    workType: '학생단편영화',
    year: 2024,
    release: '2024년 12월 7일 개봉',
    genre: '미스터리 · 성장 드라마',
    runtime: '22분 58초',
    credits: ['연출 허상경', '제작 내포스튜디오'],
    roles: ['연출'],
    blocks: [
      {
        type: 'note',
        label: "Director's Note · 기획 의도",
        heading: '홍성의 밤하늘을\n영화에 담다',
        paragraphs: [
          '충남 홍성의 밤하늘을 직접 찍어 영화에 담아보고 싶어 별이라는 주제를 정했습니다. 이 영화를 통해 어렸을 때 자주 올려다보았던 별, 어렸을 때 꾸었던 순수한 꿈들을 생각해 보는 시간이 되었으면 좋겠습니다.',
        ],
        signature: '연출 허상경',
        media: img(U, 'still-railing.jpg', 2000, 1124, '학교 앞 난간에 기대어 웃으며 이야기하는 두 아이 (삽화)'),
      },
      {
        type: 'gallery',
        label: 'Making · 촬영 기록',
        heading: '별을 찾던 날들',
        sub: '출연자와 제작진의 초상권을 지키기 위해 사진 속 인물을 삽화로 옮겼다.',
        layout: 'photo',
        groups: [
          {
            title: '촬영과 녹음',
            items: [
              img(U, 'making-night.jpg', 1440, 1081, '밤, 아파트 불빛을 뒤로하고 팔로 하트를 만든 두 아이 (삽화)', '밤 촬영 날의 두 배우'),
              img(U, 'making-recording.jpg', 2000, 1500, '파란 배경 앞, 마이크와 녹음기가 놓인 책상에 앉은 두 아이와 연출 (삽화)', '녹음하는 날'),
              img(U, 'making-monitor.jpg', 1636, 923, '녹음실 안을 비추는 화면 속에서 마주 보고 선 두 아이 (삽화)', '화면으로 보이는 녹음실'),
            ],
          },
        ],
      },
    ],
  },
  {
    kind: 'work',
    slug: H,
    title: '남겨진 학교',
    titleLines: ['남겨진', '학교'],
    summary: '실제 폐교에 남은 오래된 학교의 흔적.',
    featured: false,
    order: 5,
    publishedAt: '2024-12-07T00:00:00Z',
    cover: img(H, 'cover.jpg', 2000, 1125, '해 질 무렵 학교 앞에서 뒤를 돌아보는 두 아이 (삽화)'),
    workType: '학생단편영화',
    year: 2024,
    release: '2024년 12월 7일 개봉',
    genre: '공포',
    runtime: '15분 43초',
    credits: ['연출·각본 허상경', '제작 덕명학습장'],
    roles: ['연출'],
    blocks: [
      {
        type: 'note',
        label: "Director's Note · 기획 의도",
        heading: '폐교에 남은\n학교의 흔적',
        paragraphs: [
          '덕명학습장은 실제 폐교를 새롭게 개관한 곳입니다. 오래된 학교의 흔적들을 영화 곳곳에 활용하였습니다. 이 영화를 보면서 폐교들의 새로운 활용에 대해 생각해 보시면 좋겠습니다.',
        ],
        signature: '연출 허상경',
        media: img(H, 'still-two.jpg', 2000, 2667, '해 질 무렵 불 켜진 학교 앞에서 손을 잡고 뒤를 돌아보는 두 아이 (삽화)'),
      },
      {
        type: 'gallery',
        label: 'Making · 촬영 기록',
        heading: '덕명학습장에서',
        sub: '출연자와 제작진의 초상권을 지키기 위해 사진 속 인물을 삽화로 옮겼다.',
        layout: 'photo',
        groups: [
          {
            title: '촬영 현장',
            items: [
              img(H, 'making-entrance.jpg', 2000, 2667, '위험 안내 띠가 둘러진 옛 학교 현관 앞, 둥근 지붕 아래 모여 선 배우와 제작진 (삽화)', '옛 학교 현관 앞에 모인 배우와 제작진'),
            ],
          },
        ],
      },
    ],
  },
  {
    kind: 'work',
    slug: L,
    title: '수상한 도서관',
    titleLines: ['수상한', '도서관'],
    summary: '도서관에 숨겨진 막대기, 그리고 푸르스름한 묘한 책 한 권.',
    featured: false,
    order: 6,
    publishedAt: '2023-11-19T00:00:00Z',
    cover: lCover,
    workType: '학생단편영화',
    year: 2023,
    release: '2023년 11월 19일 개봉',
    runtime: '21분 45초',
    credits: ['연출·각본 허상경', '제작 내포스튜디오'],
    roles: ['연출'],
    blocks: [
      {
        type: 'story',
        label: 'Story · 줄거리',
        heading: '도서관에 내려오는\n수상한 이야기',
        paragraphs: [
          '도서관에 내려오는 수상한 이야기가 있었다. 그 수상한 이야기는 바로 ‘어떤 소녀가 귀신을 봉인하기 위해 특별한 막대기를 사용했고, 그 막대기를 도서관에 숨겨두었다.’는 것이다.',
          '2023년 홍성에 있는 한 학교의 여학생, 서윤은 꿈 속의 귀신들이 보여주었던 푸르스름한 묘한 책을 도서관에서 발견하게 되고 그 책의 페이지를 넘기게 되는데...',
        ],
        media: [
          img(L, 'still-floor.jpg', 1636, 790, '어두운 도서관 바닥에 밧줄에 묶여 누운 아이와 그 옆에 놓인 고양이 가면. 흑백으로 그린 영화 속 장면 (삽화)', '영화 속 장면'),
        ],
      },
      {
        type: 'gallery',
        label: 'Making · 촬영 기록',
        heading: '불 꺼진 도서관에서',
        sub: 'HHSS의 세 번째 학생단편영화 〈수상한 도서관(A Suspicious Library)〉 감독판. 출연자와 제작진의 초상권을 지키기 위해 사진 속 인물을 삽화로 옮겼다.',
        layout: 'photo',
        groups: [
          {
            title: '촬영 현장',
            items: [
              img(L, 'making-briefing.jpg', 2000, 1500, '도서관에서 연출이 가리키는 화면을 함께 올려다보는 제작진 (삽화)', '연출의 설명을 듣는 제작진'),
              img(L, 'making-light.jpg', 1170, 644, '커다란 조명 갓을 들어 올리고 조명 받침대를 붙잡은 아이들 (삽화)', '조명을 설치하는 조명팀'),
              { ...lCover, caption: '고양이 가면을 쓴 배우들과 연출' },
            ],
          },
        ],
      },
    ],
  },
  {
    kind: 'work',
    slug: N,
    title: '그 날의 그 밤',
    titleLines: ['그 날의', '그 밤'],
    summary: '익숙한 학교의 낯선 저녁.',
    featured: false,
    order: 7,
    publishedAt: '2022-01-24T00:00:00Z',
    cover: nCover,
    workType: '학생단편영화',
    year: 2022,
    release: '2022년 1월 24일 개봉',
    runtime: '11분 6초',
    credits: ['연출 허상경', '제작 갈산스튜디오'],
    roles: ['연출'],
    blocks: [
      {
        type: 'note',
        label: 'About · 작품 소개',
        heading: '익숙한 학교의\n낯선 저녁',
        paragraphs: [
          '작년 가을 〈시간 속의 그 아이(The Time With You, 2021)〉로 본격 데뷔한 HHSS 감독의 신작으로, 〈시간 속의 그 아이〉를 공동 제작한 ‘갈산 스튜디오’와 다시 한 번 손을 잡게 되었다.',
          '〈그 날의 그 밤〉에서는 학생들에게 익숙한 학교의 풍경을 ‘시간’이라는 환경을 바꾸어 저녁 시간 학교의 낯선 모습들을 담고자 하였다.',
          '이번 영화에서는 다시 한 번 손잡은 ‘갈산 스튜디오’ 제작진들의 역할 변화가 큰 화제가 될 것으로 예상된다. 단역으로 나왔던 아이들이 주조연을 맡거나 배우를 맡았던 아이들이 조명팀을 맡는 등 대변신이 표현되는 부분들을 영화 뒷부분 HHSS 감독 특유의 메이킹 필름을 통해 바라보는 것도 이 영화의 관전 포인트가 될 것이다.',
          '〈시간 속의 그 아이(The Time With You, 2021)〉를 본 관객이라면 이번 신작 또한 즐겁게 볼 것이다.',
        ],
        media: img(N, 'still-girl.jpg', 1636, 923, '어두운 복도에서 고개를 들어 위를 올려다보는 아이 (삽화)'),
      },
      {
        type: 'gallery',
        label: 'Making · 촬영 기록',
        heading: '하루 동안의\n야간 촬영',
        sub: '학생들과 함께 하루 동안 찍은 단편영화 〈그 날의 그 밤(That Night of That Day)〉. 출연자와 제작진의 초상권을 지키기 위해 사진 속 인물을 삽화로 옮겼다.',
        layout: 'photo',
        groups: [
          {
            title: '메이킹 필름',
            items: [
              { ...nCover, caption: '해 질 무렵, 슬레이트를 든 제작진' },
              img(N, 'making-title.jpg', 950, 533, '저녁 교실 책상에 앉은 배우와 슬레이트를 든 제작진, 그 날의 그 밤 메이킹필름이라는 제목 (삽화)', '메이킹 필름의 첫 화면'),
            ],
          },
        ],
      },
    ],
  },
  {
    kind: 'work',
    slug: S,
    title: '시간 속의 그 아이',
    titleLines: ['시간 속의', '그 아이'],
    summary: '선명해지는 초등학생 때의 꿈, 그리고 의문의 할머니가 건넨 열쇠.',
    featured: false,
    order: 8,
    publishedAt: '2021-11-18T00:00:00Z',
    cover: img(S, 'cover.jpg', 2000, 1500, '시간 속의 그 아이 대개봉 현수막 앞에 모여 손가락으로 브이를 그리는 제작진 (삽화)'),
    workType: '학생단편영화',
    year: 2021,
    release: '2021년 11월 18일 개봉',
    genre: '미스터리',
    runtime: '21분 48초',
    credits: ['연출 허상경', '제작 갈산스튜디오'],
    roles: ['연출'],
    blocks: [
      {
        type: 'story',
        label: 'Story · 줄거리',
        heading: '꿈이었는지,\n진짜였는지',
        paragraphs: [
          '나는 요즘 초등학생 때의 꿈이 종종 나오곤 한다. 이 꿈에 나온 일들이 꿈이었는지 진짜였는지는 제대로 기억나지 않는다.',
          '어느 날 꿈이 선명해지기 시작했고, 의문의 할머니가 열쇠를 준 후로 겪게 되는 미스터리한 이야기.',
        ],
        media: [
          img(S, 'still-entrance.jpg', 1636, 673, '학교 현관을 나서는 두 아이. 흑백으로 그린 영화 속 장면 (삽화)', '영화 속 장면 — 학교 현관'),
        ],
      },
      {
        type: 'gallery',
        label: 'Making · 촬영 기록',
        heading: '4학년 동아리의\n100일',
        sub: '학생들이 직접 참여해 100일 동안 만든 단편영화. 출연자와 제작진의 초상권을 지키기 위해 사진 속 인물을 삽화로 옮겼다.',
        layout: 'photo',
        groups: [
          {
            title: '촬영 현장',
            items: [
              img(S, 'making-set.jpg', 2000, 1500, '숲속에 세운 작은 집 세트와 카메라 옆에 모인 제작진 (삽화)', '숲속 세트 옆에 모인 제작진'),
              img(S, 'making-park.jpg', 1636, 908, '공원에서 삼각대에 올린 화면을 함께 들여다보는 제작진 (삽화)', '촬영한 화면을 함께 확인하는 제작진'),
            ],
          },
          {
            title: '개봉 · 2021.11.18.',
            items: [
              { ...img(S, 'cover.jpg', 2000, 1500, '시간 속의 그 아이 대개봉 현수막 앞에 모여 손가락으로 브이를 그리는 제작진 (삽화)'), caption: '개봉 현수막 앞에 선 제작진' },
            ],
          },
        ],
      },
    ],
  },
]

/* ───────────── 사진 ───────────── */

export const albums: Album[] = [
  {
    kind: 'album',
    slug: 'keuge-sorichimyeo-making',
    title: '크게 소리치며 — 촬영 기록',
    summary: '6개월간의 대장정. 홍성 거북이마을, 예산 추사고택, 부여 궁남지, 내포 홍예공원, 당진 대숲바람길.',
    featured: false,
    order: 1,
    publishedAt: '2026-09-01T00:00:00Z',
    shotAt: '2026.04 – 09',
    workSlug: K,
    cover: kMaking.july[1],
    photos: [...kMaking.spring, ...kMaking.july, ...kMaking.bamboo, ...kMaking.september],
  },
]

/* ───────────── 글·자료 (아직 없음) ───────────── */

export const posts: Post[] = []
export const resources: Resource[] = []

/* ───────────── 소개·설정 ───────────── */

export const profile: Profile = {
  name: '허상경',
  shortBio: '초등학교 교사 · HHSS PRODUCTION 연출',
  longBio: [],
  teachingSince: '2016-03', // 병휴직은 빼지 않고 계산

  /*
   * ── 아래 세 묶음(생각 · 이야기 나눌 것들 · 영향을 준 사람들)은 '틀'만 있는 상태 ──
   * draft: true 인 항목은 개발 화면(npm run dev)에서만 보이고 공개 사이트에는 나오지 않음.
   * 글을 채운 뒤 draft 줄을 지우면 공개됨. 항목은 늘리거나 줄여도 됨.
   */
  thoughts: [
    { draft: true, title: '여기에 한 줄 제목.\n두 줄까지 괜찮아요.', lead: '제목 바로 아래, 밝은 글씨로 나오는 한두 문장.', body: ['풀어 쓰는 글 첫 문단. 왜 그렇게 생각하게 되었는지, 어떤 경험에서 나온 생각인지.', '둘째 문단(없어도 됨).'] },
    { draft: true, title: '둘째 생각의 제목.', lead: '한두 문장.', body: ['풀어 쓰는 글.'] },
    { draft: true, title: '셋째 생각의 제목.', lead: '한두 문장.', body: ['풀어 쓰는 글.'] },
  ],
  topics: {
    draft: true,
    heading: '이런 이야기로 시작해도 좋습니다.',
    intro: '직접 해 본 일, 공부해 온 것, 더 알아보고 싶은 것을 한데 모으는 자리. 설명 문장은 두세 줄.',
    items: ['키워드 1', '키워드 2', '키워드 3', '키워드 4', '키워드 5', '키워드 6'],
  },
  people: [
    { draft: true, tag: '관계 한 줄 (예: 영화 동료)', name: 'OSNS.studio', url: 'https://osns.studio', intro: '홈페이지가 있는 사람의 예. 카드 전체가 링크가 되고 이름 옆에 ↗가 붙어요. 소개는 두세 줄.' },
    { draft: true, tag: '관계 한 줄', name: '이름 2', intro: '홈페이지가 없는 사람의 예. url 줄을 빼면 링크 없이 소개만 나와요. 소개는 두세 줄.' },
    { draft: true, tag: '관계 한 줄', name: '이름 3', intro: '두세 줄 소개.' },
    { draft: true, tag: '관계 한 줄', name: '이름 4', intro: '두세 줄 소개.' },
    { draft: true, tag: '관계 한 줄', name: '이름 5', intro: '두세 줄 소개.' },
  ],
  // 연혁: 작품·수상·표창·행사·현재 경력은 필모그래피에서 자동으로 들어감. 그 밖의 일(발령·전입·연수 등)만 여기에
  history: [
    { year: 2016, title: '초등학교 교사 첫 발령', sub: '3월' },
  ],
  fields: ['학생단편영화', '뮤직비디오', '홍보영상', '공모전 영상 제작'],
  // 경력·작품·수상·상영은 필모그래피 원본(assets/hhss-filmography)에서 → src/data/filmography.json
  eventExtras: {
    'ev2024-01': {
      // 출연자의 초상권을 지키기 위해 사진 속 인물을 삽화로 옮긴 그림
      photos: [
        { src: 'assets/files/festival/1st-hhss-film-festival-pretest.jpg', alt: '빈 상영관 스크린에 영화 속 장면이 비치고 있는 모습 (삽화)', caption: '영화제 전 사전 방문 — 화질·음향 테스트', ratio: 2000 / 1500 },
        { src: 'assets/files/festival/1st-hhss-film-festival-stage.jpg', alt: '상영관 스크린 앞에 나란히 서서 무대인사를 하는 연출과 출연진 (삽화)', caption: '출연진과 함께한 무대인사', ratio: 1182 / 886 },
      ],
    },
    'ev2025-01': {
      detail: '총괄 · 로고 디자인 정서윤 — 영화관 메인 화면에 띄운 워드마크, 영화제 이후 HHSS 채널 로고로 사용 중',
      media: { src: 'assets/files/festival/2nd-hhss-film-festival-logo.webp', alt: '2nd HHSS Film Festival 로고', ratio: 3331 / 464 },
    },
  },
  links: [
    { label: 'YouTube · HHSS', url: 'https://www.youtube.com/@hhss329' },
    { label: 'Instagram · @go_to_seoul.huh', url: 'https://www.instagram.com/go_to_seoul.huh/' },
  ],
  email: 'hsk4173@gmail.com',
}

export const settings: SiteSettings = {
  siteName: 'HHSS',
  tagline: 'HHSS Filmography',
  heroIntro: '학생들과 함께 만든 단편영화와 뮤직비디오, 그리고 나의 이야기.',
  heroEmphasis: '특별한 것을 공유하다.',
  // 주소를 넣으면 하단·첫 화면에 자동으로 나타남
  social: {
    youtube: 'https://www.youtube.com/@hhss329',
    youtubeName: 'HHSS',
    instagram: 'https://www.instagram.com/go_to_seoul.huh/',
    instagramId: 'go_to_seoul.huh',
    email: 'hsk4173@gmail.com',
  },
  footerName: 'HHSS STUDIO',
  slogan: '특별한 것을 공유하다',
}
