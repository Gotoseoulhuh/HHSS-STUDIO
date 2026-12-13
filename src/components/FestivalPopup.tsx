import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { festival } from '../data/festival'
import { festivalDateLine, hidePopup, isFestivalSeason, isPopupHidden, listFestivalFilms } from '../lib/festival'
import { asset } from '../lib/url'

/**
 * 시즌 한정 이벤트창: 영화제 기간에 사이트에 들어오면 한 번 뜬다.
 * - 인트로 영상이 끝난 뒤에 나타남
 * - 영화제 페이지(/festival)로 바로 들어온 사람에게는 띄우지 않음 (QR로 들어온 경우)
 * - '닫기'는 이번 방문 동안, '오늘 하루 보지 않기'는 오늘 하루 다시 뜨지 않음
 */
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
/** 티저 영상(HEVC)을 이 브라우저가 틀 수 있는지. 못 틀면 배너 그림을 보여 준다 */
const canPlayTeaser = () => {
  const t = festival.teaser
  if (!t?.src) return false
  const v = document.createElement('video')
  return v.canPlayType(t.codec ?? 'video/mp4') !== ''
}

export function FestivalPopup() {
  const { pathname } = useLocation()
  const onFestivalPage = pathname.startsWith('/festival')
  const [open, setOpen] = useState(false)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)
  const ref = useRef<HTMLDialogElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // 띄울 조건이 되면, 인트로가 끝나기를 기다렸다가 연다
  useEffect(() => {
    if (onFestivalPage || !isFestivalSeason() || isPopupHidden()) return
    const root = document.documentElement
    let timer = 0
    const show = (delay: number) => { timer = window.setTimeout(() => setOpen(true), delay) }
    if (!root.classList.contains('is-intro')) {
      show(700)
      return () => window.clearTimeout(timer)
    }
    const mo = new MutationObserver(() => {
      if (root.classList.contains('is-intro')) return
      mo.disconnect()
      show(1600) // 인트로가 걷히는 동안은 기다림
    })
    mo.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => { mo.disconnect(); window.clearTimeout(timer) }
  }, [onFestivalPage])

  // 다른 페이지로 넘어가면(영화제 페이지 포함) 닫는다
  useEffect(() => {
    if (onFestivalPage) setOpen(false)
  }, [onFestivalPage])

  useEffect(() => {
    const el = ref.current
    if (!open || !el) return
    if (!el.open) el.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      if (el.open) el.close()
    }
  }, [open])

  // 티저: 소리 끈 채로 직접 재생을 건다(autoPlay 속성만으로는 크롬 등에서 막히는 경우가 있음).
  // 막히거나 '동작 줄이기' 설정이면 가운데 재생 단추가 남는다
  useEffect(() => {
    const v = videoRef.current
    if (!open || !v) return
    v.muted = true
    v.defaultMuted = true
    if (!reduceMotion()) v.play().catch(() => setPlaying(false))
  }, [open])
  useEffect(() => {
    const v = videoRef.current
    if (v) v.muted = muted
  }, [muted])
  const playTeaser = () => { videoRef.current?.play().catch(() => {}) }

  if (!open) return null

  const films = listFestivalFilms()
  const cover = festival.banner?.src ? festival.banner : films.find((f) => f.poster?.src)?.poster
  const close = (scope: 'session' | 'today') => {
    hidePopup(scope)
    setOpen(false)
  }

  return (
    <dialog
      ref={ref}
      className="fest-pop"
      aria-labelledby="fest-pop-title"
      onCancel={(e) => { e.preventDefault(); close('session') }}
      onClick={(e) => { if (e.target === e.currentTarget) close('session') }}
    >
      <div className="fest-pop__panel">
        {festival.teaser?.src && canPlayTeaser() ? (
          <div className="fest-pop__cover fest-pop__cover--video">
            <video
              ref={videoRef}
              src={asset(festival.teaser.src)}
              poster={festival.teaser.poster ? asset(festival.teaser.poster) : cover?.src ? asset(cover.src) : undefined}
              aria-label={festival.teaser.alt}
              muted
              loop
              playsInline
              preload="auto"
              onPlaying={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            />
            {playing ? (
              <button type="button" className="fest-pop__sound" aria-pressed={!muted} onClick={() => setMuted(!muted)}>
                {muted ? '소리 켜기' : '소리 끄기'}
              </button>
            ) : (
              <button type="button" className="fest-pop__play" onClick={playTeaser}>▶ 티저 보기</button>
            )}
          </div>
        ) : cover?.src && (
          <div className="fest-pop__cover">
            <img src={asset(cover.src)} alt={cover.alt} />
          </div>
        )}
        <div className="fest-pop__body">
          <span className="fest-pop__label">{festival.nameEn}</span>
          <h2 id="fest-pop-title" className="fest-pop__title">{festival.name}</h2>
          <p className="fest-pop__when">
            {festivalDateLine()}
            {festival.venue && <><br />{festival.venue}</>}
          </p>
          {festival.slogan && <p className="fest-pop__slogan">{festival.slogan} {festival.sloganKo}</p>}
          {films.length > 0 && (
            <p className="fest-pop__films">상영작 {films.length}편 · {films.map((f) => `〈${f.title}〉`).join(' ')}</p>
          )}
          <Link to="/festival" className="pill pill--solid fest-pop__go" autoFocus viewTransition onClick={() => hidePopup('session')}>
            상영작 보기 <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="fest-pop__foot">
          <button type="button" onClick={() => close('today')}>오늘 하루 보지 않기</button>
          <button type="button" onClick={() => close('session')}>닫기 ✕</button>
        </div>
      </div>
    </dialog>
  )
}
