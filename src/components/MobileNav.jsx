import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import { productLinks, solutionLinks } from '../content/links.js'
import { mailtoHref, site } from '../lib/site.js'
import { ArrowIcon, BrandLogo } from './Brand.jsx'

const sections = [
  { title: 'What we do', href: '/what-we-do' },
  { title: 'Solutions', href: '/solutions', children: solutionLinks },
  { title: 'Products', href: '/products', children: productLinks },
  { title: 'About', href: '/company/about' },
]

const CLOSE_ANIMATION_MS = 260

// The section containing the current page, so its sub-pages show when the menu opens.
const sectionFor = (path) => sections.find((section) => section.children && (path === section.href || path.startsWith(`${section.href}/`)))?.href || ''

// Full-screen navigation for small screens. Shown below 700px (see .mnav-* in App.css).
export default function MobileNav({ onNavigate, theme, onToggleTheme, language = 'en' }) {
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const [expanded, setExpanded] = useState('')
  const toggleRef = useRef(null)
  const panelRef = useRef(null)
  const closeTimer = useRef(null)
  const currentPath = window.location.pathname
  const translatedSections = sections.map((section) => {
    if (language !== 'sw') return section
    const swahiliTitles = {
      '/what-we-do': 'Tunachofanya',
      '/solutions': 'Suluhu',
      '/products': 'Bidhaa',
      '/company/about': 'Kutuhusu',
    }
    return { ...section, title: swahiliTitles[section.href] || section.title }
  })

  const close = useCallback(() => {
    setClosing(true)
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => {
      setOpen(false)
      setClosing(false)
      toggleRef.current?.focus()
    }, CLOSE_ANIMATION_MS)
  }, [])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  // While open: lock page scroll, close on Escape, keep Tab inside the menu,
  // and close if the screen grows past the mobile breakpoint.
  useEffect(() => {
    if (!open) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector('.mnav__close')?.focus()

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        close()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll('a[href], button:not([disabled])')
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 701px)')
    const handleResize = () => {
      if (desktop.matches) {
        setOpen(false)
        setClosing(false)
      }
    }

    document.addEventListener('keydown', handleKey)
    desktop.addEventListener('change', handleResize)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKey)
      desktop.removeEventListener('change', handleResize)
    }
  }, [open, close])

  const go = (event, href) => {
    onNavigate(event, href)
    close()
  }

  const panel = (open || closing) && (
    <div
      ref={panelRef}
      id="mobile-navigation"
      className={`mnav${closing ? ' is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <div className="mnav__grid" aria-hidden="true" />
      <div className="mnav__bar">
        <a className="brand" href="/" aria-label="HAWILI home" onClick={(event) => go(event, '/')}>
          <BrandLogo />
        </a>
        <button type="button" className="mnav__close" aria-label="Close menu" onClick={close}>
          <span /><span />
        </button>
      </div>

      <nav className="mnav__body" aria-label="Main navigation">
        <ul className="mnav__list">
          {translatedSections.map((section, index) => {
            const isExpanded = expanded === section.href
            const isCurrent = currentPath === section.href || currentPath.startsWith(`${section.href}/`)
            return (
              <li key={section.href} className="mnav__item" style={{ '--i': index }}>
                <div className="mnav__row">
                  <a
                    href={section.href}
                    className={`mnav__link${isCurrent ? ' is-current' : ''}`}
                    aria-current={currentPath === section.href ? 'page' : undefined}
                    onClick={(event) => go(event, section.href)}
                  >
                    {section.title}
                  </a>
                  {section.children && (
                    <button
                      type="button"
                      className={`mnav__expand${isExpanded ? ' is-expanded' : ''}`}
                      aria-expanded={isExpanded}
                      aria-controls={`mnav-${section.title}`}
                      aria-label={`${isExpanded ? 'Hide' : 'Show'} ${section.title} pages`}
                      onClick={() => setExpanded(isExpanded ? '' : section.href)}
                    >
                      <span /><span />
                    </button>
                  )}
                </div>
                {section.children && (
                  <div className={`mnav__children${isExpanded ? ' is-expanded' : ''}`} id={`mnav-${section.title}`} inert={!isExpanded}>
                    <ul>
                      {section.children.map((child) => (
                        <li key={child.href}>
                          <a
                            href={child.href}
                            className={currentPath === child.href ? 'is-current' : ''}
                            aria-current={currentPath === child.href ? 'page' : undefined}
                            onClick={(event) => go(event, child.href)}
                          >
                            {child.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="mnav__footer" style={{ '--i': sections.length }}>
        <a className="mnav__cta" href="/#contact" onClick={(event) => go(event, '/#contact')}>
          {language === 'sw' ? 'Tuongee' : 'Let\'s talk'} <ArrowIcon />
        </a>
        <div className="mnav__meta">
          <button type="button" className="mnav__theme" onClick={onToggleTheme}>
            {theme === 'dark' ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
          <a className="mnav__email" href={mailtoHref()}>{site.email}</a>
        </div>
      </div>
    </div>
  )

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className="mnav-toggle"
        aria-label="Open menu"
        aria-expanded={open && !closing}
        aria-controls="mobile-navigation"
        onClick={() => {
          setExpanded(sectionFor(window.location.pathname))
          setOpen(true)
        }}
      >
        <span /><span />
      </button>
      {panel && createPortal(panel, document.body)}
    </>
  )
}
