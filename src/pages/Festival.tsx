import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ConceptToc, type TocItem } from '../components/ConceptToc'
import { Gallery } from '../components/Gallery'
import { MediaFrame } from '../components/MediaFrame'
import { festival } from '../data/festival'
import type { MediaRef } from '../data/types'
import { pad2 } from '../lib/format'
import { asset } from '../lib/url'
import { festivalDateLine, festivalPhase, formatFestivalDay, listFestivalFilms, listFestivalParts} from '../lib/festival'

const filmId = (no: number) => `film-${pad2(no)}`

const PHASE_LABEL = { before: '상영 예정', during: '지금 상영 중', after: '상영 종료' } as const

/** 작은 그림 경로: 01.jpg → 01-s.jpg */
const small = (src: string) => src.replace(/\.jpg$/, '-s.jpg')

/**
 * 머리 뒤에 흐릿하게 흐르는 현장 사진 두 줄 (방명록 머리의 후기 카드처럼). 꾸밈용이라 화면 낭독기에는 숨김(같은 사진이 아래 '현장 스케치'에 있음).
 * 사진 한 장당 24~28초로 아주 천천히(어지럽지 않게). 찍은 순서대로 번갈아 두 줄에 나누고, 줄마다 두 번 이어 붙여 끊김 없이 반복. 두 줄은 서로 반대 방향으로 흐른다.
 */
function SketchWall({ photos }: { photos: MediaRef[] }) {
  const rows = [photos.filter((_, i) => i % 2 === 0), photos.filter((_, i) => i % 2 === 1)]
  return (
    <div className="fest-wall" aria-hidden="true">
      {rows.map((row, r) => (
        <div key={r} className="fest-wall__row" style={{ animationDuration: `${row.length * (24 + r * 4)}s` }}>
          {[0, 1].map((copy) => row.map((m, i) => (
            <img key={`${copy}-${i}`} src={asset(small(m.src!))} alt="" loading={copy ? 'lazy' : 'eager'} decoding="async"
              style={{ aspectRatio: String(m.ratio) }} />
          )))}
        </div>
      ))}
    </div>
  )
}

/**
 * 고마운 운영진 영상 (엔딩 크레딧). 처음엔 소리 없이 멈춰 있다가, 스크롤해서 절반 넘게 보이면 재생하고 벗어나면 멈춤.
 * 끝까지 보면 이름이 다 나온 마지막 장면에서 멈춰 있음. '동작 줄이기' 설정이면 저절로 틀지 않음.
 */
function StaffReel({ media }: { media: MediaRef & { poster: string } }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (v.ended) return; v.play().catch(() => {}) } else v.pause()
    }, { threshold: 0.5 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return (
    <video ref={ref} className="fest-staff" data-reveal controls muted playsInline preload="metadata"
      src={asset(media.src!)} poster={asset(media.poster)} aria-label={media.alt} />
  )
}

/** 영화제 페이지: QR로 바로 들어오는 곳. 일정·상영작·상영 순서·포스터 */
export function Festival() {
  const films = listFestivalFilms()
  const parts = listFestivalParts()
  const phase = festivalPhase()
  const days = [...festival.days].sort()

  // 오른쪽 목차: 티켓 뒷면처럼 1부 → 무대 인사 → 01~04 → 쉬는 시간 → 2부 → 05~08. 누르면 그 작품 카드로 이동
  const toc: TocItem[] = parts.flatMap((p, pi): TocItem[] => [
    ...(pi > 0 && festival.intermission ? [{ id: `toc-break-${pi}`, label: festival.intermission, kind: 'note' as const }] : []),
    { id: `toc-part-${pi}`, label: p.label, kind: 'part' as const },
    ...(p.opening ? [{ id: `toc-open-${pi}`, label: p.opening, kind: 'note' as const }] : []),
    ...p.films.map((f) => ({ id: filmId(f.no), label: f.title, no: pad2(f.no), to: f.to })),
  ])

  return (
    <div className="fest-page">
      {toc.length > 0 && <ConceptToc items={toc} label="상영 순서" />}
      <header className="page-head container fest-head">
        {festival.sketch.photos.length > 0 && <SketchWall photos={festival.sketch.photos} />}
        {festival.banner?.src && (
          <div className="fest-banner" data-reveal>
            <MediaFrame media={festival.banner} eager />
          </div>
        )}
        {/* 날짜·장소·표어는 위 티켓 앞면에 다 있으니, 여기에는 온라인 상영 안내만 크게 (A3 포스터 문구) */}
        <h1 className="visually-hidden">{festival.name} — {festivalDateLine()} {festival.venue} ({PHASE_LABEL[phase]})</h1>
        {festival.online.length > 0 && (
          <p className="fest-online" data-reveal>
            {festival.online.map((line, i) => <span key={i}>{line}</span>)}
          </p>
        )}
        <hr className="rule" data-reveal />
      </header>

      <section className="container fest-section" aria-labelledby="fest-lineup">
        <div className="section__head">
          <h2 id="fest-lineup" data-reveal>상영작</h2>
          <span className="meta">{pad2(films.length)} FILMS</span>
        </div>
        {films.length === 0 ? (
          <p className="empty hand">상영작은 곧 공개됩니다.</p>
        ) : (
          <ul className="fest-films">
            {films.map((f, i) => {
              const inner = (
                <>
                  {f.poster && <div className="fest-film__poster"><MediaFrame media={f.poster} eager={i < 4} /></div>}
                  <div className="fest-film__head">
                    <span className="card__no">{pad2(f.no)}</span>
                    <h3 className="fest-film__title">{f.title}</h3>
                  </div>
                  {f.role && <span className="fest-film__role">{f.role}</span>}
                  {f.team && <p className="fest-film__team">{f.team}</p>}
                </>
              )
              return (
                <li key={f.key} id={filmId(f.no)} className="fest-film" data-reveal style={{ ['--i' as string]: i % 4 }}>
                  {f.to ? <Link to={f.to} className="fest-film__link" viewTransition>{inner}</Link> : <div className="fest-film__link">{inner}</div>}
                  {(f.to || f.watchUrl) && (
                    <p className="fest-film__actions">
                      {/* 단추 하나: 소개 페이지로 (영상은 소개 페이지 안 기획 의도 다음에 있음 — 소개부터 보고 영화로 가게) */}
                      {f.to
                        ? <Link to={f.to} className="btn" viewTransition>{f.watchUrl ? '소개 & 영화 보기 →' : '작품 소개 →'}</Link>
                        : <a href={f.watchUrl} className="btn" target="_blank" rel="noopener noreferrer">영화 보기 ↗</a>}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </section>

      {parts.length > 0 && (
        <section className="container fest-section" aria-labelledby="fest-order">
          <hr className="rule" data-reveal />
          <div className="section__head">
            <h2 id="fest-order" data-reveal>상영 순서</h2>
          </div>
          <div className="fest-parts">
            {parts.map((p, pi) => (
              <div key={p.label} className="fest-part" data-reveal style={{ ['--i' as string]: pi }}>
                {pi > 0 && festival.intermission && <span className="fest-part__break">{festival.intermission}</span>}
                <h3 className="fest-part__title">{p.label}</h3>
                {p.opening && <span className="fest-part__break">{p.opening}</span>}
                <ol className="fest-part__list">
                  {p.films.map((f) => (
                    <li key={f.key}>
                      <span className="fest-part__no">{pad2(f.no)}</span>
                      <span className="fest-part__film">{f.to ? <Link to={f.to} viewTransition>{f.title}</Link> : f.title}</span>
                      {f.team && <span className="fest-part__team">{f.team}</span>}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>
      )}

      {festival.timetable.length > 0 && (
        <section className="container fest-section" aria-labelledby="fest-time">
          <hr className="rule" data-reveal />
          <div className="section__head">
            <h2 id="fest-time" data-reveal>상영 시간표</h2>
          </div>
          <div className="fest-days">
            {days.map((day) => {
              const slots = festival.timetable.filter((s) => s.day === day).sort((a, b) => a.time.localeCompare(b.time))
              if (slots.length === 0) return null
              return (
                <div key={day} className="fest-day" data-reveal>
                  <h3 className="fest-day__title">{formatFestivalDay(day)}</h3>
                  <ul className="fest-day__list">
                    {slots.map((s) => (
                      <li key={s.time + s.title}>
                        <span className="fest-day__time">{s.time}</span>
                        <span className="fest-day__film">{s.title}</span>
                        {s.note && <span className="caption">{s.note}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {festival.prints.length > 0 && (
        <section className="container fest-section" aria-labelledby="fest-prints">
          <hr className="rule" data-reveal />
          <div className="section__head">
            <h2 id="fest-prints" data-reveal>포스터 · 티켓</h2>
            <span className="meta">크게 보려면 누르세요</span>
          </div>
          <div className="fest-prints">
            {festival.prints.map((m, i) => (
              <figure key={m.src} className="fest-print" data-reveal style={{ ['--i' as string]: i }}>
                <a href={asset(m.src!)} target="_blank" rel="noopener noreferrer">
                  <MediaFrame media={m} fit="contain" />
                </a>
                {m.caption && <figcaption className="caption">{m.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      {festival.sketch.photos.length > 0 && (
        <section className="container fest-section" aria-labelledby="fest-sketch">
          <hr className="rule" data-reveal />
          <div className="section__head">
            <h2 id="fest-sketch" data-reveal>현장 스케치</h2>
            <span className="meta">{festival.sketch.by}</span>
          </div>
          <Gallery items={festival.sketch.photos} layout="pairs" />
        </section>
      )}

      {festival.staffThanks && (
        <section className="container fest-section" aria-labelledby="fest-staff">
          <hr className="rule" data-reveal />
          <div className="section__head">
            <h2 id="fest-staff" data-reveal>고마운 운영진</h2>
            <span className="meta">STAFF</span>
          </div>
          {/* 엔딩 크레딧처럼: 티저처럼 소리 없이, 스크롤해서 이 영상이 보이면 저절로 재생(소리는 조절 단추로 켤 수 있음) */}
          <StaffReel media={festival.staffThanks} />
        </section>
      )}

      <section className="container fest-section fest-more">
        <hr className="rule" data-reveal />
        {festival.motto && <p className="fest-more__motto" data-reveal>{festival.motto}</p>}
        <p className="hand" data-reveal>영화를 보셨다면 방명록에 한마디 남겨 주세요.</p>
        <p className="fest-more__actions" data-reveal>
          <Link to="/guestbook" className="pill pill--solid" viewTransition>방명록 쓰기 <span aria-hidden="true">→</span></Link>
          <Link to="/works" className="pill" viewTransition>다른 작품 보기 <span aria-hidden="true">→</span></Link>
        </p>
      </section>
    </div>
  )
}
