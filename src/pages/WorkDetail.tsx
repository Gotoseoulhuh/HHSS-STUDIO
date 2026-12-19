import { Link, useParams } from 'react-router-dom'
import { WorkArticle } from '../components/WorkArticle'
import { listAlbums, getWork, listWorks } from '../lib/content'
import { NotFound } from './NotFound'
import { SHOW } from '../lib/nav'
import { isFestivalSeason, nextFestivalFilmForWork } from '../lib/festival'

export function WorkDetail() {
  const { slug = '' } = useParams()
  const work = getWork(slug)
  if (!work) return <NotFound />

  const all = listWorks()
  const idx = all.findIndex((w) => w.slug === work.slug)
  const next = all[(idx + 1) % all.length]
  // 영화제 기간에 상영작이면 '다음 상영작'(상영 순서)으로
  const fest = isFestivalSeason() ? nextFestivalFilmForWork(work.slug) : null
  const album = SHOW.photography ? listAlbums().find((a) => a.workSlug === work.slug) : undefined

  return (
    <WorkArticle
      work={work}
      back={{ to: '/works', label: '작품' }}
      next={fest?.to
        ? { to: fest.to, title: fest.title, summary: [fest.role, fest.team].filter(Boolean).join(' · '), label: '다음 상영작' }
        : next && next.slug !== work.slug ? { to: `/works/${next.slug}`, title: next.title, summary: next.summary } : undefined}
      after={album && (
        <p className="block" data-reveal>
          <Link to={`/photography/${album.slug}`} className="btn" viewTransition>촬영 기록 사진 모아 보기 →</Link>
        </p>
      )}
    />
  )
}
