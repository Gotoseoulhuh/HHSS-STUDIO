import { useEffect, useRef } from 'react'
import type { MediaRef } from '../data/types'
import { asset } from '../lib/url'

interface Props {
  title: string
  team?: string
  voices: MediaRef[]
  onClose: () => void
}

/**
 * 소감 읽기 창: 손글씨 편지를 화면 폭에 맞춰 크게 세로로 이어 보여 준다(스크롤해서 읽음).
 * 사진 확대 보기(Lightbox)는 화면 높이에 맞춰 줄이기 때문에 긴 편지는 글자가 너무 작아져서 따로 둔다.
 * Esc·바깥 누르기·닫기 단추로 닫히고, 닫히면 원래 단추로 초점이 돌아간다(호출부).
 */
export function FestivalVoices({ title, team, voices, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!el.open) el.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      if (el.open) el.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className="fest-voices"
      aria-labelledby="fest-voices-title"
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="fest-voices__panel">
        <header className="fest-voices__head">
          <div>
            <h2 id="fest-voices-title" className="fest-voices__title">〈{title}〉 소감</h2>
            {team && <p className="fest-voices__team">{team}</p>}
          </div>
          <button type="button" className="icon-btn" onClick={onClose}>닫기 ✕</button>
        </header>
        {voices.map((v) => (
          <figure key={v.src} className="fest-voice">
            {v.caption && <figcaption className="fest-voice__name">{v.caption}</figcaption>}
            {v.src && <img src={asset(v.src)} alt={v.alt} loading="lazy" decoding="async" style={{ aspectRatio: String(v.ratio) }} />}
          </figure>
        ))}
      </div>
    </dialog>
  )
}
