import { useEffect, useRef, useState } from 'react'
import { Box, Typography } from '@mui/material'

const FADE_DISTANCE = 340
const SCALE_DISTANCE = 420
const MIN_LOGO_SCALE = 0.16
const HERO_SCROLL_RUNWAY = 360

export default function ScrollScalingHero() {
  const heroTrackRef = useRef(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const heroTrack = heroTrackRef.current
    if (!heroTrack) return undefined

    const heroStart = heroTrack.getBoundingClientRect().top + window.scrollY
    let animationFrame = 0

    const updateScrollProgress = () => {
      cancelAnimationFrame(animationFrame)
      animationFrame = requestAnimationFrame(() => {
        // Measure scrolling relative to this hero so the effect starts when it enters the viewport.
        setScrollProgress(Math.max(0, window.scrollY - heroStart))
        animationFrame = 0
      })
    }

    window.addEventListener('scroll', updateScrollProgress, { passive: true })
    updateScrollProgress()

    return () => {
      window.removeEventListener('scroll', updateScrollProgress)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  const scale = Math.max(MIN_LOGO_SCALE, 1 - scrollProgress / SCALE_DISTANCE)
  const opacity = Math.max(0, 1 - scrollProgress / FADE_DISTANCE)

  return (
    <Box
      ref={heroTrackRef}
      component="section"
      id="home"
      aria-label="HAWILI introduction"
      sx={{
        position: 'relative',
        height: `calc(100vh + ${HERO_SCROLL_RUNWAY}px)`,
        bgcolor: '#08090b',
      }}
    >
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          display: 'grid',
          width: '100%',
          height: '100vh',
          placeItems: 'center',
          overflow: 'hidden',
          background: 'radial-gradient(ellipse at 50% 43%, #11171d 0%, #08090b 58%, #050608 100%)',
          color: '#fff',
        }}
      >
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column',
            px: 2,
            opacity,
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
            transition: 'transform 100ms ease-out, opacity 100ms ease-out',
            willChange: 'transform, opacity',
            '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
          }}
        >
          <Box
            component="img"
            src="/hawili-hero-mark.png"
            alt="HAWILI blue gradient H logo"
            draggable="false"
            sx={{
              display: 'block',
              width: { xs: 'min(76vw, 330px)', sm: 'min(62vw, 520px)', md: 'min(60vw, 640px)' },
              height: 'auto',
              aspectRatio: '1 / 1',
              objectFit: 'contain',
              filter: 'drop-shadow(0 24px 64px rgba(0, 184, 255, .18))',
              userSelect: 'none',
            }}
          />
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
            We change how businesses operate
          </Typography>
        </Box>

        <Typography
          component="a"
          href="#what-we-do"
          sx={{
            position: 'absolute',
            right: 0,
            bottom: { xs: 24, md: 32 },
            left: 0,
            zIndex: 1,
            color: 'rgba(217, 234, 250, .7)',
            fontSize: 9,
            fontWeight: 600,
            letterSpacing: '.16em',
            textAlign: 'center',
            textDecoration: 'none',
            textTransform: 'uppercase',
            '&:hover': { color: '#fff' },
          }}
        >
          Scroll to explore
        </Typography>
      </Box>
    </Box>
  )
}