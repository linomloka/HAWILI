import { useEffect, useRef, useState } from 'react'
import { Box, Chip, Typography } from '@mui/material'

const insightStories = [
  {
    id: 'simpler-business-systems',
    number: '01',
    category: 'PERSPECTIVES',
    title: 'The case for simpler business systems',
    description:
      'When the tools behind everyday work are easier to understand, teams spend less time joining the dots and more time moving the business forward.',
    date: 'May 14, 2025',
    tone: 'insight-card--blue',
    backgroundColor: '#e5eff3',
  },
  {
    id: 'effortless-everyday-work',
    number: '02',
    category: 'CASE STUDIES',
    title: 'Making everyday work feel effortless',
    description:
      'A closer look at how connected workflows can remove repeated steps, make information easier to find, and give people more room to do their best work.',
    date: 'April 28, 2025',
    tone: 'insight-card--mint',
    backgroundColor: '#def1ed',
  },
  {
    id: 'new-chapter-for-hawili',
    number: '03',
    category: 'COMPANY NEWS',
    title: 'A new chapter for HAWILI',
    description:
      'We are growing our team and capabilities with one clear purpose: helping ambitious organisations make technology work better for their business.',
    date: 'March 06, 2025',
    tone: 'insight-card--sand',
    backgroundColor: '#f2eade',
  },
]

function InsightArtwork({ story, mobile = false }) {
  return (
    <Box
      className={`insight-card__art ${story.tone}`}
      aria-hidden="true"
      sx={{
        width: '100%',
        height: '100%',
        minHeight: 0,
        aspectRatio: mobile ? '16 / 10' : 'auto',
        p: { xs: 2, md: 4 },
        backgroundColor: story.backgroundColor,
        '& .insight-card__shape': {
          transform: 'translate(-50%, -50%) scale(1.5)',
        },
        '&.insight-card--mint .insight-card__shape': {
          transform: 'translate(-50%, -50%) rotate(-35deg) scale(1.5)',
        },
        '&.insight-card--sand .insight-card__shape': {
          transform: 'translate(-50%, -50%) rotate(45deg) scale(1.5)',
        },
      }}
    >
      <span className="insight-card__mark">{story.number}</span>
      <span className="insight-card__shape" />
    </Box>
  )
}

export default function InsightShowcase() {
  const storyListRef = useRef(null)
  // The active story selects the desktop canvas and keeps the mobile story state in sync.
  const [activeSectionId, setActiveSectionId] = useState(insightStories[0].id)

  useEffect(() => {
    const storyElements = storyListRef.current?.querySelectorAll('[data-insight-section]')
    if (!storyElements?.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0]

        if (mostVisible) setActiveSectionId(mostVisible.target.dataset.sectionId)
      },
      { rootMargin: '-20% 0px -20% 0px', threshold: 0.55 },
    )

    storyElements.forEach((story) => observer.observe(story))
    return () => observer.disconnect()
  }, [])

  return (
    <Box
      component="div"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
        alignItems: 'stretch',
        color: 'text.primary',
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: { xs: 'static', md: 'sticky' },
          top: 0,
          height: { xs: 'auto', md: '100vh' },
          overflow: 'hidden',
          display: { xs: 'none', md: 'block' },
          bgcolor: '#e5eff3',
        }}
      >
        {insightStories.map((story) => (
          <Box
            key={story.id}
            className="insight-showcase__layer"
            sx={{
              position: 'absolute',
              inset: 0,
              opacity: activeSectionId === story.id ? 1 : 0,
              transition: 'opacity 550ms ease-in-out',
              pointerEvents: 'none',
            }}
          >
            <InsightArtwork story={story} />
          </Box>
        ))}
        <Box
          sx={{
            position: 'absolute',
            right: 24,
            bottom: 24,
            zIndex: 1,
            display: 'flex',
            gap: 1,
          }}
        >
          {insightStories.map((story) => (
            <Box
              key={story.id}
              sx={{
                width: activeSectionId === story.id ? 28 : 7,
                height: 7,
                borderRadius: 4,
                bgcolor: '#102747',
                opacity: activeSectionId === story.id ? 0.85 : 0.28,
                transition: 'width 300ms ease, opacity 300ms ease',
              }}
            />
          ))}
        </Box>
      </Box>

      <Box ref={storyListRef}>
        {insightStories.map((story) => (
          <Box
            component="article"
            key={story.id}
            id={story.id}
            data-insight-section
            data-section-id={story.id}
            sx={{
              display: 'flex',
              minHeight: { xs: 'auto', md: '100vh' },
              flexDirection: 'column',
              justifyContent: 'center',
              px: { xs: 0, sm: 3, md: 7 },
              py: { xs: 0, md: 7 },
              pb: { xs: 5, md: 7 },
              borderBottom: '1px solid rgba(16, 39, 71, .12)',
            }}
          >
            <Box sx={{ display: { xs: 'block', md: 'none' }, height: 230, mb: 3 }}>
              <InsightArtwork story={story} mobile />
            </Box>
            <Box sx={{ px: { xs: 0, sm: 0 }, textAlign: { xs: 'center', md: 'left' } }}>
              <Chip
                label={`${story.number} / ${story.category}`}
                size="small"
                sx={{
                  height: 26,
                  mb: 2.5,
                  border: '1px solid rgba(16, 39, 71, .18)',
                  borderRadius: 1,
                  bgcolor: 'transparent',
                  color: 'inherit',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '.08em',
                }}
              />
              <Typography
                component="h3"
                sx={{
                  maxWidth: 500,
                  mx: { xs: 'auto', md: 0 },
                  mb: 2,
                  fontFamily: 'var(--heading)',
                  fontSize: { xs: 28, sm: 34, md: 42 },
                  fontWeight: 600,
                  lineHeight: 1.15,
                }}
              >
                {story.title}
              </Typography>
              <Typography sx={{ maxWidth: 470, mx: { xs: 'auto', md: 0 }, color: 'text.secondary', fontSize: { xs: 15, md: 16 }, lineHeight: 1.8 }}>
                {story.description}
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: { xs: 'center', md: 'space-between' },
                  gap: 2,
                  mt: 3,
                }}
              >
                <Typography component="time" sx={{ color: 'text.secondary', fontSize: 12 }}>
                  {story.date}
                </Typography>
                <Typography
                  component="a"
                  href="#contact"
                  sx={{
                    display: { xs: 'none', md: 'inline-flex' },
                    alignItems: 'center',
                    color: 'text.primary',
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '.12em',
                    textDecoration: 'none',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  READ STORY&nbsp; ↗
                </Typography>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}