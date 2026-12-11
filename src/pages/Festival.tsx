import { Link } from 'react-router-dom'
import { ConceptToc, type TocItem } from '../components/ConceptToc'
import { MediaFrame } from '../components/MediaFrame'
import { festival } from '../data/festival'
import { pad2 } from '../lib/format'
import { asset } from '../lib/url'
import { festivalDateLine, festivalPhase, formatFestivalDay, listFestivalFilms, listFestivalParts } from '../lib/festival'

const filmId = (no: number) => `film-${pad2(no)}`

const PHASE_LABEL = { before: '상영 예정', during: '지금 상영 중', after: '상영 종료' } as const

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
    ...p.films.map((f) => ({ id: filmId(f.no), label: f.title, no: pad2(f.no) })),
  ])

  return (
    <div className="fest-page">
      {toc.length > 0 && <ConceptToc items={toc} label="상영 순서" />}
      <header className="page-head container fest-head">
        {festival.banner?.src && (
          <div className="fest-banner" data-reveal>
            <MediaFrame media={festival.banner} eager />
          </div>
        )}
        <span className="page-head__index" data-reveal>{festival.nameEn}</span>
        <h1 data-reveal style={{ ['--i' as string]: 1 }}>{festival.name}</h1>
        {festival.slogan && (
          <p className="fest-head__slogan" data-reveal style={{ ['--i' as string]: 2 }}>
            {festival.slogan} <span>{festival.sloganKo}</span>
          </p>
        )}
        <p className="fest-head__when" data-reveal style={{ ['--i' as string]: 2 }}>
          <span className={`fest-badge fest-badge--${phase}`}>{PHASE_LABEL[phase]}</span>
          <span>{festivalDateLine()}</span>
          {festival.venue && <span>{festival.venue}</span>}
        </p>
        <p className="hand prose" data-reveal style={{ ['--i' as string]: 3 }}>{festival.intro}</p>
        {festival.online && <p className="fest-head__online" data-reveal style={{ ['--i' as string]: 3 }}>{festival.online}</p>}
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
                      {f.to && <Link to={f.to} className="btn" viewTransition>작품 소개 →</Link>}
                      {f.watchUrl && <a href={f.watchUrl} className="btn" target="_blank" rel="noopener noreferrer">영화 보기 ↗</a>}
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
