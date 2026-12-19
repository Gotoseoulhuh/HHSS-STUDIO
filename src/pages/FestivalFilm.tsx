import { useParams } from 'react-router-dom'
import { WorkArticle } from '../components/WorkArticle'
import { getFestivalFilmPage } from '../lib/festival'
import { NotFound } from './NotFound'

/** 영화제 상영작 소개(/festival/:slug): 다른 학교·팀 작품을 HHSS 작품 소개와 같은 틀로 보여 준다 */
export function FestivalFilm() {
  const { slug = '' } = useParams()
  const found = getFestivalFilmPage(slug)
  if (!found) return <NotFound />
  const { work, film, next } = found

  return (
    <WorkArticle
      work={work}
      back={{ to: '/festival', label: '영화제' }}
      kicker={film.role}
      showMeta={!!(work.genre || work.runtime)}
      metaCredits={false}
      next={next?.to && next.key !== film.key ? { to: next.to, title: next.title, summary: [next.role, next.team].filter(Boolean).join(' · '), label: '다음 상영작' } : undefined}
    />
  )
}
