import { Link } from 'react-router-dom'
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
}

/**
 * 작품 소개 한 편: 대표 이미지 위 제목 → 공개·장르·러닝타임·크레딧 → 블록들 → 다음 작품.
 * HHSS 작품(/works/:slug)과 영화제 상영작(/festival/:slug)이 같은 틀을 쓴다.
 */
export function WorkArticle({ work, back, next, after }: Props) {
  // 입력한 항목만 표시
  const meta: [string, string | undefined][] = [
    ['공개', work.release],
    ['장르', work.genre],
    ['러닝타임', work.runtime],
    ['크레딧', work.credits.join(' · ')],
  ]

  // 크레딧 블록이 있으면 넓은 화면에서 오른쪽 엔딩 크레딧으로 (아래 블록은 좁은 화면에서만)
  const credits = work.blocks.find((b): b is CreditsBlock & { enter?: undefined } => b.type === 'credits')

  return (
    <article className={credits ? 'has-credits-roll' : undefined}>
      {credits && <CreditsRoll block={credits} />}
      {/* 첫 화면: 대표 이미지 위에 제목 */}
      <header className="work-hero">
        <MediaFrame media={work.cover} className="work-hero__media hero-zoom" eager />
        <div className="work-hero__text container">
          <Link to={back.to} className="page-head__index" viewTransition>← {back.label}</Link>
          <span className="meta hero-line" style={{ ['--i' as string]: 0 }}>{work.workType} · {work.year}</span>
          <h1 className="work-hero__title">
            {(work.titleLines ?? [work.title]).map((l, i) => (
              <span key={i} className="hero-line" style={{ ['--i' as string]: i + 1 }}>{l}</span>
            ))}
          </h1>
          <p className="hand hero-line" style={{ ['--i' as string]: 3 }}>{work.summary}</p>
        </div>
      </header>

      <div className="container work-body">
        <dl className="detail-meta work-meta" data-reveal>
          {meta.filter(([, v]) => v).map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd className="hand">{v}</dd>
            </div>
          ))}
        </dl>

        <WorkBlocks blocks={work.blocks} />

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
