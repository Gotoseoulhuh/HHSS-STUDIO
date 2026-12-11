/**
 * 영상 주소 → 페이지 안에 넣을 재생 주소.
 * 유튜브(일부 공개 포함)는 youtube-nocookie 임베드로 바꾼다. 지원: watch?v= · youtu.be/ · /shorts/ · /embed/ · /live/
 * 유튜브가 아니면 null (그때는 '새 창에서 보기' 링크만 보여 준다)
 */
export function toEmbedUrl(url: string | undefined): string | null {
  if (!url) return null
  let u: URL
  try { u = new URL(url) } catch { return null }
  const host = u.hostname.replace(/^www\.|^m\./, '')
  let id = ''
  if (host === 'youtu.be') id = u.pathname.slice(1)
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (u.pathname === '/watch') id = u.searchParams.get('v') ?? ''
    else {
      const m = u.pathname.match(/^\/(?:shorts|embed|live)\/([^/?#]+)/)
      if (m) id = m[1]
    }
  }
  id = id.split(/[/?#&]/)[0]
  if (!/^[\w-]{6,}$/.test(id)) return null
  const t = u.searchParams.get('t') ?? u.searchParams.get('start')
  const start = t ? parseInt(t, 10) : 0
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1${start > 0 ? `&start=${start}` : ''}`
}
