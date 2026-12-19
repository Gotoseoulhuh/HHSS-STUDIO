import { Fragment, useRef, useState, type ReactNode } from 'react'
import type { BehindBlock, CastBlock, CreditsBlock, GalleryBlock, ListBlock, MediaRef, NoteBlock, StoryBlock, VideoBlock, WorkBlock } from '../data/types'
import { toEmbedUrl } from '../lib/video'
import { pad2 } from '../lib/format'
import { asset } from '../lib/url'
import { ClipScene } from './ClipScene'
import { Gallery } from './Gallery'
import { Lightbox } from './Lightbox'
import { MediaFrame } from './MediaFrame'

/** 손글씨(기획 의도·소감): 누르면 화면 가득 크게 펴서 읽는다 */
function Zoomable({ media, children }: { media: MediaRef; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  return (
    <>
      <button ref={btn} type="button" className="zoomable" onClick={() => setOpen(true)}>
        {children}
        <span className="zoomable__hint">크게 보기 ⤢</span>
      </button>
      {open && (
        <Lightbox
          items={[media]} index={0} onChange={() => {}} read
          onClose={() => { setOpen(false); requestAnimationFrame(() => btn.current?.focus()) }}
        />
      )}
    </>
  )
}

/** 블록 공통 머리: 작은 라벨 + 큰 제목(줄바꿈 유지) */
function BlockHead({ label, heading, id }: { label: string; heading: string; id: string }) {
  return (
    <header className="block__head">
      <hr className="rule" data-reveal />
      <span className="page-head__index" data-reveal>{label}</span>
      <h2 id={id} className="block__title" data-reveal style={{ ['--i' as string]: 1 }}>{heading}</h2>
    </header>
  )
}

function Story({ b, id }: { b: StoryBlock; id: string }) {
  return (
    <>
      <BlockHead label={b.label} heading={b.heading} id={id} />
      <div className="editorial">
        <div className="editorial__aside prose" data-reveal>
          {b.paragraphs.map((p, i) => <p key={i} className="hand">{p}</p>)}
          {b.quote && (
            <blockquote className="pull-quote">
              <p>“{b.quote.text}”</p>
              <cite className="meta">{b.quote.cite}</cite>
            </blockquote>
          )}
        </div>
        {b.media && (
          <div className="story-media">
            {b.media.map((m, i) => (
              <figure key={i} data-reveal style={{ ['--i' as string]: i }}>
                <MediaFrame media={m} />
                {m.caption && <figcaption className="caption">{m.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

function Cast({ b, id }: { b: CastBlock; id: string }) {
  return (
    <>
      <BlockHead label={b.label} heading={b.heading} id={id} />
      {b.credit && <p className="meta" data-reveal>{b.credit}</p>}
      <ul className="cast-list">
        {b.members.map((m, i) => (
          <li key={m.role} className="cast" data-reveal style={{ ['--i' as string]: i }}>
            <MediaFrame media={m.poster} />
            <div className="cast__body">
              <h3 className="cast__name">{m.role}</h3>
              <p className="meta">{m.actor}</p>
              <p className="cast__quote">“{m.quote}”</p>
              <div className="hand">{m.lines.map((l, j) => <p key={j}>{l}</p>)}</div>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

function GalleryB({ b, id }: { b: GalleryBlock; id: string }) {
  return (
    <>
      <BlockHead label={b.label} heading={b.heading} id={id} />
      {b.sub && <p className="hand prose block__sub" data-reveal>{b.sub}</p>}
      {b.groups.map((g) => (
        <div key={g.title} className="gallery-group">
          {(b.groups.length > 1 || g.note || b.layout === 'storyboard') && (
            <div className="gallery-group__head" data-reveal>
              <h3>{g.title}</h3>
              {g.note && <span className="meta">{g.note}</span>}
            </div>
          )}
          <Gallery items={g.items} layout={b.layout} />
        </div>
      ))}
    </>
  )
}

function Note({ b, id }: { b: NoteBlock; id: string }) {
  return (
    <>
      <BlockHead label={b.label} heading={b.heading} id={id} />
      {b.media && (
        <figure className="note__media" data-reveal>
          <Zoomable media={b.media}><MediaFrame media={b.media} /></Zoomable>
          {b.media.caption && <figcaption className="caption">{b.media.caption}</figcaption>}
        </figure>
      )}
      {/* 손글씨 그림이 없으면 그 자리까지 글이 넓게 (넓은 화면은 두 단) */}
      <div className={`prose prose--note hand${b.media ? '' : ' prose--note-wide'}`}>
        {b.paragraphs.map((p, i) => <p key={i} data-reveal>{p}</p>)}
        {b.signature && <p className="signature meta" data-reveal>{b.signature}</p>}
      </div>
    </>
  )
}

function List({ b, id }: { b: ListBlock; id: string }) {
  return (
    <>
      <BlockHead label={b.label} heading={b.heading} id={id} />
      <ol className="thanks-list">
        {b.items.map((t, i) => (
          <li key={i} data-reveal style={{ ['--i' as string]: i }}>
            <span className="card__no">{pad2(i + 1)}</span>
            <p className="hand">{t}</p>
          </li>
        ))}
      </ol>
      {b.signature && <p className="signature meta" data-reveal>{b.signature}</p>}
      {b.media && (
        <div className="story-media story-media--row">
          {b.media.map((m, i) => (
            <figure key={i} data-reveal style={{ ['--i' as string]: i }}>
              <MediaFrame media={m} />
              {m.caption && <figcaption className="caption">{m.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </>
  )
}

/** 프레임 뒤에서: 대표 스틸컷 + 소개 + 손글씨 소감 + 사인 */
function Behind({ b, id }: { b: BehindBlock; id: string }) {
  return (
    <>
      <BlockHead label={b.label} heading={b.heading} id={id} />
      {b.people.map((p) => {
        const who = (
          <>
            <div className="behind__who" data-reveal>
              <span className="meta">{p.role}</span>
              <h3 className="behind__name">{p.name}</h3>
            </div>
            {p.intro && <p className="hand prose" data-reveal>{p.intro}</p>}
          </>
        )
        return (
        <div key={p.name} className="behind">
          {/* 스틸컷이 없으면 그 자리에 이름·소개가 온다 */}
          {p.still ? (
            <figure className="behind__still" data-reveal>
              <MediaFrame media={p.still} />
              {p.still.caption && <figcaption className="caption">{p.still.caption}</figcaption>}
            </figure>
          ) : (
            <div className="behind__aside">{who}</div>
          )}
          <div className="behind__body">
            {p.still && who}
            {/* 가로로 긴 손글씨는 좁은 화면에서 글자가 작아지지 않게 옆으로 밀어 본다. 세로로 긴 편지는 화면 폭에 맞춰 전부 보인다 */}
            <div className={`behind__letter${p.letter.ratio < 1 ? ' behind__letter--tall' : ''}${/\.jpe?g$/i.test(p.letter.src ?? '') ? ' behind__letter--page' : ''}`} data-reveal tabIndex={0} role="group" aria-label={`${p.name}의 손글씨 소감`}>
              <Zoomable media={p.letter}>
                <img src={asset(p.letter.src ?? '')} alt={p.letter.alt} loading="lazy" decoding="async" style={{ aspectRatio: String(p.letter.ratio) }} />
              </Zoomable>
            </div>
            {p.sign && <img className="behind__sign" data-reveal src={asset(p.sign.src ?? '')} alt={p.sign.alt} loading="lazy" decoding="async" style={{ aspectRatio: String(p.sign.ratio) }} />}
          </div>
        </div>
        )
      })}
    </>
  )
}

/** 영화 보기: 유튜브면 페이지 안에서 재생, 아니면 새 창 링크, 주소가 없으면 '곧 공개' */
function Video({ b, id, title, fallback }: { b: VideoBlock; id: string; title: string; fallback?: MediaRef }) {
  const embed = toEmbedUrl(b.url)
  const poster = b.poster ?? fallback
  return (
    <>
      <BlockHead label={b.label} heading={b.heading} id={id} />
      <div className="video-embed" data-reveal>
        {embed ? (
          <iframe
            src={embed}
            title={`〈${title}〉 영상`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <div className="video-embed__soon">
            {poster?.src && <img src={asset(poster.src)} alt="" loading="lazy" decoding="async" />}
            <p>
              {b.url ? (
                <a href={b.url} className="btn" target="_blank" rel="noopener noreferrer">새 창에서 영화 보기 ↗</a>
              ) : (
                <>
                  영상은 곧 이곳에서 공개됩니다
                  {b.note && <span className="video-embed__note">{b.note}</span>}
                </>
              )}
            </p>
          </div>
        )}
      </div>
    </>
  )
}

/** 크레딧: 출연·제작 두 칸, 줄마다 맡은 일 — 이름 */
function Credits({ b, id }: { b: CreditsBlock; id: string }) {
  return (
    <>
      <BlockHead label={b.label} heading={b.heading} id={id} />
      <div className="credits">
        {b.groups.map((g, gi) => (
          <div key={g.title} className="credits__group" data-reveal style={{ ['--i' as string]: gi }}>
            <h3 className="credits__title">{g.title}</h3>
            <dl className="credits__list">
              {g.rows.map((r) => (
                <div key={r.role} className="credits__row">
                  <dt>{r.role}</dt>
                  {/* 기관처럼 긴 이름이 여럿이면 한 곳씩 줄을 나누고 앞에 – (오른쪽 엔딩 크레딧과 같게) */}
                  {r.names.length > 1 && r.names.some((n) => n.length > 8)
                    ? <dd><ul className="credits__items">{r.names.map((n) => <li key={n}>{n}</li>)}</ul></dd>
                    : <dd>{r.names.join(' · ')}</dd>}
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </>
  )
}

/** title·cover: 영화 보기 블록의 제목(iframe 이름)과 '곧 공개' 그림 */
export function WorkBlocks({ blocks, title = '', cover }: { blocks: WorkBlock[]; title?: string; cover?: MediaRef }) {
  return (
    <>
      {blocks.map((b, i) => {
        const id = `block-${i}`
        return (
          <Fragment key={i}>
          {b.enter?.type === 'clip' && <ClipScene src={b.enter.src} poster={b.enter.poster} label={b.enter.label} caption={b.enter.caption} />}
          <section className={`block block--${b.type}`} aria-labelledby={id} id={b.type === 'video' ? 'watch' : undefined}>
            {b.type === 'story' && <Story b={b} id={id} />}
            {b.type === 'cast' && <Cast b={b} id={id} />}
            {b.type === 'gallery' && <GalleryB b={b} id={id} />}
            {b.type === 'note' && <Note b={b} id={id} />}
            {b.type === 'list' && <List b={b} id={id} />}
            {b.type === 'behind' && <Behind b={b} id={id} />}
            {b.type === 'credits' && <Credits b={b} id={id} />}
            {b.type === 'video' && <Video b={b} id={id} title={title} fallback={cover} />}
          </section>
          </Fragment>
        )
      })}
    </>
  )
}
