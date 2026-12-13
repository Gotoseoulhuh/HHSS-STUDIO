import { useEffect, useRef } from 'react'
import type { CreditsBlock } from '../data/types'

/**
 * 오른쪽 엔딩 크레딧 (가로 1280px 이상에서만 — 좁은 화면은 본문 맨 아래 크레딧 블록이 대신 나온다).
 * 첫 화면(대표 이미지)을 지나면 나타나고, 스크롤을 내리는 만큼 위로 올라가 페이지 끝에서 마지막 이름이 보인다.
 * 화면 안에 다 들어가면 움직이지 않는다. (스크롤마다 React를 다시 그리지 않도록 DOM에 직접 쓴다)
 */
export function CreditsRoll({ block }: { block: CreditsBlock }) {
  const railRef = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const rail = railRef.current, list = listRef.current
      if (!rail || !list) return
      const hero = document.querySelector<HTMLElement>('.work-hero')
      const start = hero ? hero.offsetHeight * 0.55 : 0
      const doc = document.documentElement
      const end = doc.scrollHeight - window.innerHeight
      rail.dataset.show = window.scrollY > start ? 'on' : 'off'
      const travel = Math.max(0, list.scrollHeight - rail.clientHeight)
      const p = end > start ? Math.min(1, Math.max(0, (window.scrollY - start) / (end - start))) : 1
      list.style.setProperty('--y', `${(-travel * p).toFixed(1)}px`)
      // 올라간 만큼 위쪽 가장자리를 흐리게 (처음 0px → 48px 이상 올라가면 48px)
      rail.style.setProperty('--fade-top', `${Math.min(48, travel * p).toFixed(1)}px`)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [block])

  return (
    <aside ref={railRef} className="credits-roll" data-show="off" aria-label="크레딧">
      <div ref={listRef} className="credits-roll__list">
        <p className="credits-roll__head">{block.label.split('·')[0].trim() || 'Credits'}</p>
        {block.heading && <p className="credits-roll__team">{block.heading}</p>}
        {block.groups.map((g) => (
          <section key={g.title} className="credits-roll__group">
            <h2 className="credits-roll__title">{g.title}</h2>
            <dl>
              {g.rows.map((r) => (
                // 기관처럼 긴 이름이 여럿이면 줄이 넘어가도 어디까지가 한 곳인지 보이게 앞에 – 를 붙인다
                <div key={r.role} className={`credits-roll__row${r.names.length > 1 && r.names.some((n) => n.length > 8) ? ' credits-roll__row--list' : ''}`}>
                  <dt>{r.role}</dt>
                  {r.names.map((n) => <dd key={n}>{n}</dd>)}
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </aside>
  )
}
