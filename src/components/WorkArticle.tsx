import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { CreditsBlock, Work } from '../data/types'
import { CreditsRoll } from './CreditsRoll'
import { MediaFrame } from './MediaFrame'
import { WorkBlocks } from './WorkBlocks'

interface Props {
  work: Work
  /** 첫 화면 왼쪽 위 '← 작품' 같은 돌아가기 */
  back: { to: string; label: string }
  /** 맨 아래 '다음 작품' */
  next?: { to: string; title: string; summary?: string; label?: string }
  /** 블록 뒤에 덧붙일 것 (예: 촬영 기록 사진 단추) */
  after?: React.ReactNode
  /** 첫 화면 제목 위 작은 줄 끝에 덧붙일 말 (예: '개막작 · 초청작') */
  kicker?: string
  /** 공개·장르·러닝타임·크레딧 줄을 보일지 (영화제 작품은 크레딧을 오른쪽 엔딩 크레딧으로 보여 주므로 감춤) */
  showMeta?: boolean
  /** 정보 줄에 크레딧 칸을 넣을지 (영화제 작품은 오른쪽 엔딩 크레딧이 따로 있어 뺀다) */
  metaCredits?: boolean
}

const goWatch = () => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('watch')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

/**
 * 작품 소개 한 편: 대표 이미지 위 제목 → 공개·장르·러닝타임·크레딧 → 블록들 → 다음 작품.
 * HHSS 작품(/works/:slug)과 영화제 상영작(/festival/:slug)이 같은 틀을 쓴다.
 */
export function WorkArticle({ work, back, next, after, kicker, showMeta = true, metaCredits = true }: Props) {
  const { hash } = useLocation()
  // 입력한 항목만 표시
  const meta: [string, string | undefined][] = [
    ['공개', work.release],
    ['장르', work.genre],
    ['러닝타임', work.runtime],
    ['크레딧', metaCredits ? work.credits.join(' · ') : undefined],
  ]

  // 크레딧 블록이 있으면 넓은 화면에서 오른쪽 엔딩 크레딧으로 (아래 블록은 좁은 화면에서만)
  const credits = work.blocks.find((b): b is CreditsBlock & { enter?: undefined } => b.type === 'credits')

  // 영화 보기 블록: 영상 주소가 있으면 첫 화면에 '▶ 영화 보기' 단추. 주소 끝 #watch로 들어오면 바로 그 자리로
  // 블록에 주소가 없으면 작품의 videoUrl로 채운다 (영상 주소는 한 곳에만 넣으면 됨)
  const blocks = work.blocks.map((b) => (b.type === 'video' && !b.url && work.videoUrl ? { ...b, url: work.videoUrl } : b))
  const video = blocks.find((b) => b.type === 'video')
  const canWatch = !!(video && video.type === 'video' && video.url)
  useEffect(() => {
    if (hash !== '#watch' || !video) return
    const t = window.setTimeout(goWatch, 400)
    return () => window.clearTimeout(t)
  }, [hash, video])

  return (
    <article className={credits ? 'has-credits-roll' : undefined}>
      {credits && <CreditsRoll block={credits} />}
      {/* 첫 화면: 대표 이미지 위에 제목 */}
      <header className="work-hero" style={{ ['--hero-r' as string]: String(work.cover.ratio) }}>
        <MediaFrame media={work.cover} className="work-hero__media hero-zoom" eager />
        <div className="work-hero__text container">
          <Link to={back.to} className="page-head__index" viewTransition>← {back.label}</Link>
          <span className="meta hero-line" style={{ ['--i' as string]: 0 }}>{[work.workType, work.year, kicker].filter(Boolean).join(' · ')}</span>
          <h1 className="work-hero__title">
            {(work.titleLines ?? [work.title]).map((l, i) => (
              <span key={i} className="hero-line" style={{ ['--i' as string]: i + 1 }}>{l}</span>
            ))}
          </h1>
          <p className="hand hero-line" style={{ ['--i' as string]: 3 }}>{work.summary}</p>
          {canWatch && (
            <p className="hero-line work-hero__watch" style={{ ['--i' as string]: 4 }}>
              <a href="#watch" className="pill pill--solid" onClick={(e) => { e.preventDefault(); goWatch() }}>▶ 영화 보기</a>
            </p>
          )}
        </div>
      </header>

      <div className="container work-body">
        {showMeta && (
          <dl className="detail-meta work-meta" data-reveal>
            {meta.filter(([, v]) => v).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd className="hand">{v}</dd>
              </div>
            ))}
          </dl>
        )}

        <WorkBlocks blocks={blocks} title={work.title} cover={work.cover} />

        {after}

        {next && (
          <nav className="next-work card" aria-label={next.label ?? '다음 작품'}>
            <hr className="rule" data-reveal />
            <Link to={next.to} viewTransition>
              <span className="page-head__index">{next.label ?? '다음 작품'}</span>
              <span className="card__head">
                <span className="card__title next-work__title">{next.title}</span>
                <span className="card__arrow" aria-hidden="true">→</span>
              </span>
              {next.summary && <span className="caption">{next.summary}</span>}
            </Link>
          </nav>
        )}
      </div>
    </article>
  )
}
