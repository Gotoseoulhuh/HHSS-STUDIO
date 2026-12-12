export const NAV = [
  { to: '/works', label: '작품' },
  { to: '/photography', label: '사진' },
  { to: '/journal', label: '글' },
  // 자료: 게시물이 생기면 다시 켜기 (주소 /resources 는 그대로 열려 있음). 켤 때 소개·방명록 머리 번호도 05·06으로 되돌리기
  // { to: '/resources', label: '자료' },
  { to: '/about', label: '소개' },
  { to: '/guestbook', label: '방명록' },
] as const
