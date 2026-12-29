import { useEffect, useState } from 'react'

const SESSION_KEY = 'hawili-intro-seen'
const VISIBLE_MS = 800
const FADE_MS = 450

// Show the splash only on a visitor's first home-page view in this session,
// and never for people who prefer reduced motion. If sessionStorage is
// unavailable we cannot guarantee "once per session", so we skip it.
function shouldShowIntro() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return window.sessionStorage.getItem(SESSION_KEY) !== '1'
  } catch {
    return false
  }
}

function rememberIntroSeen() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1')
  } catch {
    // Storage blocked: nothing to remember.
  }
}

// A brief brand splash over the home page. It sits on top of the page
// (position: fixed) rather than taking up scroll space, so it never blocks
// scrolling or hides the header, and it removes itself after ~800ms.
export default function IntroSplash() {
  const [phase, setPhase] = useState(() => (shouldShowIntro() ? 'visible' : 'gone'))

  useEffect(() => {
    if (phase !== 'visible') return undefined
    rememberIntroSeen()
    const timer = window.setTimeout(() => setPhase('leaving'), VISIBLE_MS)
    const skip = () => setPhase('leaving')
    window.addEventListener('keydown', skip)
    window.addEventListener('wheel', skip, { passive: true })
    window.addEventListener('touchmove', skip, { passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', skip)
      window.removeEventListener('wheel', skip)
      window.removeEventListener('touchmove', skip)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'leaving') return undefined
    const timer = window.setTimeout(() => setPhase('gone'), FADE_MS)
    return () => window.clearTimeout(timer)
  }, [phase])

  if (phase === 'gone') return null

  return (
    <div
      className={`intro-splash${phase === 'leaving' ? ' is-leaving' : ''}`}
      aria-hidden="true"
      onClick={() => setPhase('leaving')}
    >
      <div className="intro-splash__content">
        <svg className="intro-splash__mark" viewBox="0 0 322 283">
          <defs>
            <linearGradient id="hawili-mark-left" x1=".1" y1=".05" x2=".8" y2="1">
              <stop offset="0" stopColor="#08dce9" />
              <stop offset=".42" stopColor="#0878ff" />
              <stop offset=".72" stopColor="#1038dc" />
              <stop offset="1" stopColor="#00e7dc" />
            </linearGradient>
            <linearGradient id="hawili-mark-right" x1=".2" y1="0" x2=".76" y2="1">
              <stop offset="0" stopColor="#04f2dc" />
              <stop offset=".44" stopColor="#0797ff" />
              <stop offset=".8" stopColor="#123be8" />
              <stop offset="1" stopColor="#067bff" />
            </linearGradient>
            <linearGradient id="hawili-mark-ribbon" x1="0" y1=".2" x2="1" y2=".8">
              <stop offset="0" stopColor="#02eee0" />
              <stop offset=".48" stopColor="#06b5fa" />
              <stop offset="1" stopColor="#082fe0" />
            </linearGradient>
          </defs>
          <path
            d="M116 9c5-2 9 1 9 6v173c0 32-18 51-47 64l-42 17c-5 2-8-1-8-7V70c0-17 10-31 27-39 18-9 41-18 61-22Z"
            fill="url(#hawili-mark-left)"
          />
          <path
            d="M277 9c7-3 13 0 13 7v177c0 22-9 34-30 45l-59 29c-5 3-9 0-9-6V82c0-25 16-44 40-55 18-9 32-14 45-18Z"
            fill="url(#hawili-mark-right)"
          />
          <path
            d="M29 188c12-37 45-66 78-80 30-13 57-10 89 1 39 14 79 38 104 58 12 9 19 19 19 29 1 11-1 22-3 32-12-17-28-30-49-42-34-20-64-36-94-46-31-10-55-8-82 5-30 15-52 38-62 68Z"
            fill="url(#hawili-mark-ribbon)"
          />
        </svg>
        <p className="intro-splash__name">HAWILI</p>
        <p className="intro-splash__tagline">We change how businesses operate</p>
      </div>
    </div>
  )
}
