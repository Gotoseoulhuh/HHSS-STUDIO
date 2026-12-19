import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

/**
 * 목차 한 줄.
 * - 기본(item): 누르면 id로 이동하고, 읽은 만큼 선이 차오른다. 번호는 item끼리 01부터 매기며 no로 바꿀 수 있다.
 * - part: '1부' 같은 묶음 제목 / note: '무대 인사' 같은 구분 줄. 둘 다 누를 수 없고, 다음 item에 닿으면 선이 채워진다.
 */
/** to: 있으면 누를 때 그 페이지로 간다(영화제 상영 순서 → 작품 소개). 없으면 id 위치로 스크롤 */
export interface TocItem { id: string; label: string; no?: string; kind?: 'item' | 'part' | 'note'; to?: string }

/**
 * 오른쪽 세로 목차 + 읽은 만큼 채워지는 선.
 * 각 항목의 --p(0~1) = 그 섹션을 얼마나 읽었는지. 다 읽은 항목은 하늘색, 읽는 중인 항목은 선이 차오른다.
 * 휴대폰에서는 헤더 아래 얇은 진행 막대만 보인다. (스크롤마다 React를 다시 그리지 않도록 DOM에 직접 쓴다)
 */
export function ConceptToc({ items, label = '이 글의 목차' }: { items: TocItem[]; label?: string }) {
  const listRef = useRef<HTMLOListElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.4
      const lis = listRef.current?.querySelectorAll<HTMLLIElement>('li') ?? []
      const ps: number[] = items.map((it) => {
        if ((it.kind ?? 'item') !== 'item') return -1
        const el = document.getElementById(it.id)
        if (!el) return 0
        const r = el.getBoundingClientRect()
        return Math.min(1, Math.max(0, (line - r.top) / r.height))
      })
      // 구분 줄은 바로 다음 item에 닿았으면 채운다
      for (let i = ps.length - 1; i >= 0; i--) {
        if (ps[i] !== -1) continue
        const next = ps.slice(i + 1).find((p) => p !== -1)
        ps[i] = next !== undefined && next > 0 ? 1 : 0
      }
      items.forEach((it, i) => {
        const li = lis[i]
        if (!li) return
        const p = ps[i]
        li.style.setProperty('--p', p.toFixed(3))
        li.dataset.state = p >= 1 ? 'done' : p > 0 ? 'active' : 'todo'
        if ((it.kind ?? 'item') === 'item' && p > 0 && p < 1) li.setAttribute('aria-current', 'step')
        else li.removeAttribute('aria-current')
      })
      const doc = document.documentElement
      const total = doc.scrollHeight - window.innerHeight
      barRef.current?.style.setProperty('--p', total > 0 ? (window.scrollY / total).toFixed(3) : '0')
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
  }, [items])

  const go = (id: string) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  let n = 0
  return (
    <>
      <div className="ctoc-bar" ref={barRef} aria-hidden="true" />
      <nav className="ctoc" aria-label={label}>
        <ol ref={listRef}>
          {items.map((it) => {
            const kind = it.kind ?? 'item'
            if (kind !== 'item') {
              return (
                <li key={it.id} data-state="todo" className={`ctoc__${kind}`}>
                  <span>{it.label}</span>
                </li>
              )
            }
            n += 1
            return (
              <li key={it.id} data-state="todo">
                {it.to ? (
                  <Link to={it.to} viewTransition>
                    <span className="ctoc__no">{it.no ?? String(n).padStart(2, '0')}</span>
                    <span className="ctoc__label">{it.label}</span>
                  </Link>
                ) : (
                  <a href={`#${it.id}`} onClick={(e) => { e.preventDefault(); go(it.id) }}>
                    <span className="ctoc__no">{it.no ?? String(n).padStart(2, '0')}</span>
                    <span className="ctoc__label">{it.label}</span>
                  </a>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
