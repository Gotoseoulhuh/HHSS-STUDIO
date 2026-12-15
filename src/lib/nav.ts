/**
 * 잠시 숨겨 둔 메뉴. true로 바꾸면 메뉴와 홈·작품·방명록 곳곳의 연결이 함께 다시 나온다 (주소는 숨겨도 그대로 열려 있음).
 * 다시 켤 때 페이지 머리 번호도 되돌리기: 작품 01 · 사진 02 · 글 03 · (자료 04) · 소개 04(자료 켜면 05) · 방명록 05(06)
 *  - 사진·글: 2026-12-16 숨김 (책에 쓸 내용이고 아직 적어서 영화제 방문객에게 오히려 불편)
 *  - 자료: 2026-12-12 숨김 (게시물 없음)
 */
export const SHOW = { photography: false, journal: false, resources: false } as const

const ALL = [
  { to: '/works', label: '작품', show: true },
  { to: '/photography', label: '사진', show: SHOW.photography },
  { to: '/journal', label: '글', show: SHOW.journal },
  { to: '/resources', label: '자료', show: SHOW.resources },
  { to: '/about', label: '소개', show: true },
  { to: '/guestbook', label: '방명록', show: true },
]

export const NAV = ALL.filter((n) => n.show).map(({ to, label }) => ({ to, label }))
