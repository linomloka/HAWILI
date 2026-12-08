import { useEffect, useRef } from 'react'
import { Box, Typography } from '@mui/material'

const MIN_LOGO_SCALE = 0.62

export default function ScrollScalingHero() {
  const heroTrackRef = useRef(null)
  const logoGroupRef = useRef(null)

  useEffect(() => {
    const heroTrack = heroTrackRef.current
    const logoGroup = logoGroupRef.current
    if (!heroTrack || !logoGroup) return undefined

    const heroStart = heroTrack.getBoundingClientRect().top + window.scrollY
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frameId = 0

    const updateOnScroll = () => {
      if (frameId) return

      frameId = requestAnimationFrame(() => {
        // Tie the mark's scale and fade to the full pinned scroll distance.
        const distance = Math.max(1, window.innerHeight)
        const progress = reduceMotion.matches
          ? 0
          : Math.min(1, Math.max(0, (window.scrollY - heroStart) / distance))
        const scale = 1 - progress * (1 - MIN_LOGO_SCALE)

        logoGroup.style.transform = `translateY(${-progress * 5}vh) scale(${scale})`
        logoGroup.style.opacity = String(1 - progress)
        frameId = 0
      })
    }

    window.addEventListener('scroll', updateOnScroll, { passive: true })
    window.addEventListener('resize', updateOnScroll)
    updateOnScroll()

    return () => {
      window.removeEventListener('scroll', updateOnScroll)
      window.removeEventListener('resize', updateOnScroll)
      cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <Box
      ref={heroTrackRef}
      component="section"
      id="home"
      aria-label="HAWILI introduction"
      sx={{
        position: 'relative',
        height: '200vh',
        bgcolor: '#071a3d',
      }}
    >
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 1,
          display: 'grid',
          width: '100%',
          height: '100vh',
          placeItems: 'center',
          overflow: 'hidden',
          background: 'radial-gradient(ellipse at 50% 43%, #0c2b50 0%, #071a3d 58%, #061631 100%)',
          color: '#fff',
        }}
      >
        <Box
          ref={logoGroupRef}
          sx={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column',
            px: 2,
            opacity: 1,
            transform: 'translateY(0) scale(1)',
            transformOrigin: 'center center',
            willChange: 'transform, opacity',
          }}
        >
          <Box
            component="svg"
            viewBox="0 0 322 283"
            role="img"
            aria-label="HAWILI H mark"
            sx={{
              display: 'block',
              width: {
                xs: 'min(78vw, 330px, 66vh)',
                sm: 'min(64vw, 520px, 66vh)',
                md: 'min(58vw, 670px, 66vh)',
              },
              height: 'auto',
              overflow: 'visible',
              filter: 'drop-shadow(0 0 16px rgba(0, 210, 255, .45)) drop-shadow(0 0 42px rgba(0, 116, 255, .28))',
            }}
          >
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
          </Box>
          <Typography
            component="h1"
            sx={{
              mt: { xs: 1, md: 1.5 },
              color: '#fff',
              fontFamily: 'var(--heading)',
              fontSize: { xs: 26, md: 36 },
              fontWeight: 700,
              letterSpacing: '.08em',
              lineHeight: 1.2,
            }}
          >
            HAWILI
          </Typography>
          <Typography
            sx={{
              mt: 1,
              color: 'rgba(217, 234, 250, .76)',
              fontSize: { xs: 9, md: 10 },
              fontWeight: 600,
              letterSpacing: '.16em',
              textAlign: 'center',
              textTransform: 'uppercase',
            }}
          >
              WE CHANGE HOW BUSINESSES OPERATES
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}