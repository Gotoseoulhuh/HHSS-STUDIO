import { useRef, useState } from 'react'
import type { MediaRef } from '../data/types'
import { pad2 } from '../lib/format'
import { Lightbox } from './Lightbox'
import { MediaFrame } from './MediaFrame'

interface Props {
  items: MediaRef[]
  /** photo: 2~3열 사진 / storyboard: 촘촘한 번호 칸 / pairs: 두 장씩 한 줄, 한 줄 안의 사진 높이를 맞춰 잘리지 않게 */
  layout?: 'photo' | 'storyboard' | 'pairs'
}

/** pairs: 두 장씩 한 줄에서 이 사진이 차지할 너비 비율 (비율대로 나누면 두 사진 높이가 같아진다) */
function pairShare(items: MediaRef[], i: number) {
  const r = (m?: MediaRef) => m?.ratio ?? 1
  const mate = items[i % 2 ? i - 1 : i + 1]
  return mate ? r(items[i]) / (r(items[i]) + r(mate)) : 1
}

/** 사진 묶음 + 확대 보기(Esc·←/→·밀기, 닫으면 누른 사진으로 초점 복귀) */
export function Gallery({ items, layout = 'photo' }: Props) {
  const [open, setOpen] = useState<number | null>(null)
  const triggers = useRef<(HTMLButtonElement | null)[]>([])

  const close = () => {
    const i = open
    setOpen(null)
    if (i !== null) requestAnimationFrame(() => triggers.current[i]?.focus())
  }

  return (
    <>
      <ul className={`photo-grid${layout === 'storyboard' ? ' photo-grid--storyboard' : layout === 'pairs' ? ' photo-grid--pairs' : ''}`}>
        {items.map((p, i) => (
          <li key={`${p.src}-${i}`} data-reveal style={{ ['--i' as string]: i % 4, ...(layout === 'pairs' ? { ['--w' as string]: pairShare(items, i) } : {}) }}>
            <button ref={(el) => { triggers.current[i] = el }} onClick={() => setOpen(i)} aria-label={`${p.alt} 크게 보기`}>
              <MediaFrame media={p} fit={layout === 'storyboard' ? 'contain' : 'cover'} />
              {layout === 'storyboard' ? <span className="meta">{pad2(i + 1)}</span> : p.caption && <span className="caption">{p.caption}</span>}
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={items} index={open} onChange={setOpen} onClose={close} />}
    </>
  )
}
