/*
 * HHSS 연합영화제 — 시즌 한정 이벤트창·영화제 페이지(/festival)의 내용.
 * 날짜·장소·상영작을 바꾸려면 이 파일만 고치면 된다.
 *
 * 미리 보기: 주소 끝에 ?festival=on 을 붙이면 기간이 아니어도 이벤트창·메뉴가 나온다(그 탭에서만).
 *            ?festival=off 를 붙이면 원래대로 돌아간다.
 */
import type { MediaRef } from './types'

const DIR = 'assets/festival/3rd'

/** 상영작. slug가 있으면 그 작품 소개(/works/slug)로 이어진다 */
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
  /** 지도교사·제작진 소감(손글씨 편지 등). caption = 카드와 편지 위에 나오는 이름 (예: '지도교사 이상환') */
  voices?: MediaRef[]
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

/** ratio: 원본 포스터는 900×1273 안팎, 라인업 포스터에서 잘라낸 것은 230×326 */
/** 소감 이미지 (public/assets/festival/3rd/voices/) */
const voice = (file: string, caption: string, alt: string, ratio = 1400 / 1810): MediaRef => ({
  src: `${DIR}/voices/${file}.jpg`,
  alt,
  caption,
  ratio,
})

const poster = (file: string, title: string, ratio = 900 / 1273): MediaRef => ({
  src: `${DIR}/poster-${file}.jpg`,
  alt: `〈${title}〉 포스터`,
  ratio,
})
/** 원본을 아직 못 받아 라인업 포스터에서 잘라낸 것 */
const CROP = 230 / 326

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
      voices: [
        voice('ai-jaepan-tag-battle-teacher-lee-sanghwan', '지도교사 이상환', '신흥초 SCENE흥스틸러 지도교사 이상환 선생님의 손글씨 소감. 교권과 학생 인권이라는 두 가치가 하나의 딜레마를 마주하는 이야기에, 2050년 AI 판사가 나타난 학교라는 배경을 더해 사람 사이의 배려와 존중이 학교 평화의 핵심임을 전하고 싶었다는 내용'),
        voice('ai-jaepan-tag-battle-kim-yuna', '메이킹 필름 김윤아', '신흥초 SCENE흥스틸러 메이킹 필름 김윤아 학생의 손글씨 소감. 찍던 영화를 다 못 찍게 되어 힘들었지만 부원들과 선생님 덕분에 다시 행복한 동아리 생활을 하게 되었다며 친구들과 상환쌤에게 고마움을 전하는 내용'),
      ] },
    { slug: 'take-your-mark', title: 'TAKE YOUR MARK', role: '메인작', team: '천안시 체육회 수영단 · 2025 내포스튜디오', poster: poster('take-your-mark', 'TAKE YOUR MARK') },
    { title: '네 번째 사과', role: '메인작', team: '용봉초 Ready, Action!', poster: poster('ne-beonjjae-sagwa', '네 번째 사과', CROP) },
    { title: '단잠', role: '메인작', team: '한올초 한올빛', poster: poster('danjam', '단잠') },
    { title: '경칩', role: '초청작', team: '쌍용중 필름온', poster: poster('gyeongchip', '경칩') },
    { title: '애매', role: '초청작', team: '덕산고 휴넥트', poster: poster('aemae', '애매', CROP) },
    { title: '기막힌 도전', role: '메인작', team: '한올초 한올빛', poster: poster('gimakhin-dojeon', '기막힌 도전') },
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
