import { useEffect, useState } from 'react'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import ArrowDropDownRoundedIcon from '@mui/icons-material/ArrowDropDownRounded'
import { Button, CssBaseline, IconButton, Menu as MuiMenu, MenuItem, TextField, ThemeProvider, createTheme } from '@mui/material'
import './App.css'

const pageDefinitions = {
  '/solutions/software-development': {
    section: 'Solutions', title: 'Custom software, engineered like a product.',
    intro: 'Dedicated engineering teams that design, build and maintain the systems your business cannot buy off the shelf.',
    position: 'Some of the most important work inside a business has no packaged product behind it - pricing logic, logistics rules, approvals, and field operations. We build the platforms that carry them: stable architecture, owned source code, documented interfaces, and software you can extend rather than inspect as a dependency.',
  },
  '/solutions/business-systems': {
    section: 'Solutions', title: 'One system for how the business actually works.',
    intro: 'Finance, inventory, procurement, sales and reporting implemented as one coherent operational system.',
    position: 'Disconnected tools create disconnected decisions. We connect the records, workflows and responsibilities that run a business, replacing fragmented processes with a system that reflects the operation and gives teams a reliable source of truth.',
  },
  '/solutions/saas': {
    section: 'Solutions', title: 'Software products built to run, scale and earn trust.',
    intro: 'We design, build and operate multi-tenant products with billing, tenancy, reliability and support designed in from the start.',
    position: 'A SaaS product is more than its interface. It needs resilient architecture, secure access, clear commercial models and an operational path from the first customer to the next hundred. We bring product and platform engineering together.',
  },
  '/what-we-do': {
    section: 'What we do', title: 'Five capabilities. One operating foundation.',
    intro: 'We work across the full stack of a modern business: application software, systems of record and connected operations.',
    position: 'Our work begins with how the organisation operates today. We then assemble the right capability around that reality, keeping architecture, delivery and long-term stewardship connected from first conversation onward.',
  },
  '/solutions': {
    section: 'Solutions', title: 'Solutions built for real business change.',
    intro: 'From custom software to connected business systems, we bring the right capabilities together to solve the challenge in front of you.',
    position: 'Every organisation has a different starting point. Our solutions combine engineering, systems thinking and delivery discipline to modernise operations, launch products and create technology that fits how your business actually works.',
  },
  '/products': {
    section: 'Products', title: 'Useful technology made to fit the operation.',
    intro: 'A growing suite of platforms for finance, operations and everyday business workflows.',
    position: 'HAWILI products provide considered starting points rather than rigid templates. They share a deliberate engineering foundation and can be configured or extended as the organisation changes.',
  },
  '/products/hawili-business': {
    section: 'Products', title: 'HAWILI Business, built around how you operate.',
    intro: 'A practical business platform that brings finance, operations, sales and teams into one clear workspace.',
    position: 'HAWILI Business gives organisations a dependable foundation for everyday work. It connects core processes, reduces manual handoffs, and gives leaders visibility across the operation while staying flexible enough to adapt as the business grows.',
  },
  '/products/hawili-saas': {
    section: 'Products', title: 'HAWILI SaaS, a reliable product platform.',
    intro: 'A considered foundation for launching, operating and growing multi-tenant software products.',
    position: 'HAWILI SaaS helps product teams bring subscriptions, customer workspaces, permissions and operational tooling together in a dependable product platform designed for sustainable growth.',
  },
  '/resources': {
    section: 'Resources', title: 'Resources for teams building what\'s next.',
    intro: 'Insights, case studies, documentation and practical guides to help you plan and deliver better technology.',
    position: 'We share what we learn from building real systems. Explore perspectives, proven delivery stories and practical guidance designed to help leaders and teams make confident technology decisions.',
  },
  '/resources/insights': {
    section: 'Resources', title: 'Ideas for what is possible next.',
    intro: 'Perspectives on business systems, software architecture, automation and the practical side of transformation.',
    position: 'Good decisions need clear context. These are working ideas from the HAWILI team, grounded in delivery experience and written for leaders responsible for making technology useful.',
  },
  '/resources/case-studies': {
    section: 'Resources', title: 'Proof from real operating environments.',
    intro: 'Stories from teams that reshaped how they work with clearer systems, stronger software and practical delivery.',
    position: 'Case studies should show more than outcomes. We document the operating challenge, the decisions behind the solution, and the measurable change that followed so leaders can assess what is possible in their own context.',
  },
  '/resources/documentation': {
    section: 'Resources', title: 'Clear guidance for building with confidence.',
    intro: 'Technical references, implementation notes and platform guidance for teams working with HAWILI systems.',
    position: 'Good documentation reduces friction long after launch. We make architecture, interfaces and workflows understandable so your teams can operate, extend and maintain systems with confidence.',
  },
  '/resources/guides': {
    section: 'Resources', title: 'Practical guides for modern operations.',
    intro: 'Step-by-step playbooks for planning, building and improving business technology.',
    position: 'Guides turn complex initiatives into manageable decisions. We share practical frameworks for discovery, system design and software delivery grounded in real experience.',
  },
  '/company/about': {
    section: 'Company', title: 'Better business starts with better thinking.',
    intro: 'We are a team of builders, problem-solvers and curious minds working across Africa and around the world.',
    position: 'HAWILI exists to close the gap between how a business needs to operate and how its software allows it to operate. We listen first, work closely with users and stay accountable beyond launch.',
  },
}

const detailCoverage = [
  ['Discovery and scoping', 'Operating-model analysis, agreed scope, and a delivery plan you can hold us to.'],
  ['Platform engineering', 'Web and mobile applications, service APIs and internal tools on a stable foundation.'],
  ['Systems integration', 'Connecting finance, commerce, logistics and identity systems through documented interfaces.'],
  ['Long-term stewardship', 'Maintenance, performance work and incremental modernisation after launch.'],
]

const detailSteps = [
  ['Understand the operation', 'We map how the business runs today: decisions, handoffs and the data behind them.'],
  ['Architect before building', 'We agree system boundaries, the data model and the interfaces in writing.'],
  ['Deliver in increments', 'Working software in review on a fixed cadence, with progress you can measure.'],
]

const serviceCards = [
  {
    number: '01',
    title: 'Software engineering',
    description:
      'Purpose-built software that turns complex workflows into clear, dependable experiences.',
    icon: '◇',
  },
  {
    number: '02',
    title: 'Business systems',
    description:
      'Connected tools and processes that help your teams work with more clarity and control.',
    icon: '▦',
  },
  {
    number: '03',
    title: 'Digital transformation',
    description:
      'A thoughtful path from today’s challenges to a more capable, future-ready business.',
    icon: '↗',
  },
]

const solutionCards = [
  {
    label: '01 / BUILD',
    title: 'Software made for the way you work.',
    text: 'Design and build the digital products, platforms, and internal tools your business actually needs.',
  },
  {
    label: '02 / CONNECT',
    title: 'Better systems. Better decisions.',
    text: 'Bring people, processes, and information together in a more useful, joined-up way.',
  },
  {
    label: '03 / EVOLVE',
    title: 'Progress that keeps moving.',
    text: 'Modernise at a pace that makes sense, with a partner invested in the long-term outcome.',
  },
]

const insights = [
  {
    category: 'PERSPECTIVES',
    title: 'The case for simpler business systems',
    date: 'May 14, 2025',
    tone: 'insight-card--blue',
    mark: '01',
  },
  {
    category: 'CASE STUDIES',
    title: 'Making everyday work feel effortless',
    date: 'April 28, 2025',
    tone: 'insight-card--mint',
    mark: '02',
  },
  {
    category: 'COMPANY NEWS',
    title: 'A new chapter for HAWILI',
    date: 'March 06, 2025',
    tone: 'insight-card--sand',
    mark: '03',
  },
]

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function BrandMark() {
  return <img className="brand-mark" src="/hawili-mark.svg" alt="" aria-hidden="true" />
}

function BrandLogo() {
  return <img className="brand-logo" src="/hawili-logo.svg" alt="HAWILI" />
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem('hawili-theme')
    if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    window.localStorage.setItem('hawili-theme', theme)
  }, [theme])

  return [theme, () => setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark')]
}

function MuiTheme({ theme, children }) {
  const muiTheme = createTheme({
    palette: {
      mode: theme,
      primary: { main: '#087e91' },
      background: {
        default: theme === 'dark' ? '#091426' : '#ffffff',
        paper: theme === 'dark' ? '#14243a' : '#ffffff',
      },
    },
  })

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}

function MobileNavMenu({ onNavigate }) {
  const [anchorElement, setAnchorElement] = useState(null)
  const open = Boolean(anchorElement)

  const closeMenu = () => setAnchorElement(null)
  const chooseOption = (event, path) => {
    closeMenu()
    onNavigate(event, path)
  }

  return (
    <>
      <Button
        className="mobile-nav-trigger"
        variant="outlined"
        onClick={(event) => setAnchorElement(event.currentTarget)}
        endIcon={<ArrowDropDownRoundedIcon />}
        aria-controls={open ? 'mobile-navigation-menu' : undefined}
        aria-haspopup="menu"
        aria-expanded={open ? 'true' : undefined}
      >
        Menu
      </Button>
      <MuiMenu
        id="mobile-navigation-menu"
        anchorEl={anchorElement}
        open={open}
        onClose={closeMenu}
        slotProps={{ paper: { className: 'mobile-navigation-menu' } }}
      >
        <MenuItem component="a" href="/what-we-do" onClick={(event) => chooseOption(event, '/what-we-do')}>What we do</MenuItem>
        <MenuItem component="a" href="/solutions" onClick={(event) => chooseOption(event, '/solutions')}>Solutions</MenuItem>
        <MenuItem component="a" href="/products" onClick={(event) => chooseOption(event, '/products')}>Products</MenuItem>
        <MenuItem component="a" href="/resources" onClick={(event) => chooseOption(event, '/resources')}>Resources</MenuItem>
        <MenuItem component="a" href="/company/about" onClick={(event) => chooseOption(event, '/company/about')}>About</MenuItem>
        <MenuItem component="a" href="/#contact" onClick={(event) => chooseOption(event, '/#contact')}>Let&apos;s talk</MenuItem>
      </MuiMenu>
    </>
  )
}

function ThemeToggle({ theme, onToggle }) {
  return (
    <IconButton
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      onClick={onToggle}
    >
      {theme === 'dark' ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
    </IconButton>
  )
}

function Dropdown({ label, href, open, onToggle, onNavigate, children, variant = 'resources' }) {
  return (
    <div className={`nav-dropdown${open ? ' is-open' : ''}`}>
      <div className="nav-dropdown__trigger-wrap">
        <a className="nav-link nav-dropdown__link" href={href} onClick={onNavigate}>
          {label}
        </a>
        <button
          className="nav-link nav-dropdown__trigger"
          type="button"
          aria-expanded={open}
          aria-label={`${label} menu`}
          onClick={onToggle}
        >
          <span className="chevron" aria-hidden="true" />
        </button>
      </div>
      <div className={`nav-dropdown__menu nav-dropdown__menu--${variant}`}>{children}</div>
    </div>
  )
}

function DetailPage({ route, onNavigate }) {
  const [activeMenu, setActiveMenu] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [theme, toggleTheme] = useTheme()
  const page = pageDefinitions[route] || pageDefinitions['/what-we-do']
  const closeMenus = () => {
    setActiveMenu('')
    setMobileMenuOpen(false)
  }
  const handleNavigation = (event, path) => {
    closeMenus()
    onNavigate(event, path)
  }

  return (
    <MuiTheme theme={theme}>
      <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="/" aria-label="HAWILI home" onClick={(event) => handleNavigation(event, '/')}>
            <BrandLogo />
          </a>
          <div className="mobile-header-actions">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <MobileNavMenu onNavigate={handleNavigation} />
          </div>
                    <nav className={`main-nav${mobileMenuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            <a className="nav-link" href="/what-we-do" onClick={(event) => handleNavigation(event, '/what-we-do')}>What we do</a>
            <Dropdown label="Solutions" open={activeMenu === 'solutions'} href="/solutions" onToggle={() => setActiveMenu(activeMenu === 'solutions' ? '' : 'solutions')} onNavigate={(event) => handleNavigation(event, '/solutions')}>
              <a className="resource-menu-item" href="/solutions/software-development" onClick={(event) => handleNavigation(event, '/solutions/software-development')}>
                <span className="resource-menu-item__icon">◇</span>
                <span className="resource-menu-item__content"><strong>Software development</strong><small>Custom platforms built for your workflows</small></span>
              </a>
              <a className="resource-menu-item" href="/solutions/business-systems" onClick={(event) => handleNavigation(event, '/solutions/business-systems')}>
                <span className="resource-menu-item__icon">▦</span>
                <span className="resource-menu-item__content"><strong>Business systems</strong><small>Connected operations and data</small></span>
              </a>
              <a className="resource-menu-item" href="/solutions/saas" onClick={(event) => handleNavigation(event, '/solutions/saas')}>
                <span className="resource-menu-item__icon">▣</span>
                <span className="resource-menu-item__content"><strong>SaaS</strong><small>Scalable products ready to grow</small></span>
              </a>
            </Dropdown>
            <Dropdown label="Products" open={activeMenu === 'products'} href="/products" onToggle={() => setActiveMenu(activeMenu === 'products' ? '' : 'products')} onNavigate={(event) => handleNavigation(event, '/products')}>
              <a className="resource-menu-item" href="/products/hawili-business" onClick={(event) => handleNavigation(event, '/products/hawili-business')}>
                <span className="resource-menu-item__icon">H</span>
                <span className="resource-menu-item__content"><strong>HAWILI Business</strong><small>Core tools for everyday operations</small></span>
              </a>
              <a className="resource-menu-item" href="/products/hawili-saas" onClick={(event) => handleNavigation(event, '/products/hawili-saas')}>
                <span className="resource-menu-item__icon">S</span>
                <span className="resource-menu-item__content"><strong>HAWILI SaaS</strong><small>Platforms for growing digital products</small></span>
              </a>
            </Dropdown>
            <Dropdown label="Resources" open={activeMenu === 'resources'} href="/resources" onToggle={() => setActiveMenu(activeMenu === 'resources' ? '' : 'resources')} onNavigate={(event) => handleNavigation(event, '/resources')}>
              <a className="resource-menu-item" href="/resources/insights" onClick={(event) => handleNavigation(event, '/resources/insights')}>
                <span className="resource-menu-item__icon">✦</span>
                <span className="resource-menu-item__content"><strong>Insights</strong><small>Ideas, trends and perspectives</small></span>
              </a>
              <a className="resource-menu-item" href="/resources/case-studies" onClick={(event) => handleNavigation(event, '/resources/case-studies')}>
                <span className="resource-menu-item__icon">◈</span>
                <span className="resource-menu-item__content"><strong>Case Studies</strong><small>Real outcomes from real teams</small></span>
              </a>
              <a className="resource-menu-item" href="/resources/documentation" onClick={(event) => handleNavigation(event, '/resources/documentation')}>
                <span className="resource-menu-item__icon">▤</span>
                <span className="resource-menu-item__content"><strong>Documentation</strong><small>Technical guides and references</small></span>
              </a>
              <a className="resource-menu-item" href="/resources/guides" onClick={(event) => handleNavigation(event, '/resources/guides')}>
                <span className="resource-menu-item__icon">↗</span>
                <span className="resource-menu-item__content"><strong>Guides</strong><small>Practical playbooks for delivery</small></span>
              </a>
            </Dropdown>
            <a className="nav-link" href="/company/about" onClick={(event) => handleNavigation(event, '/company/about')}>About</a>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <a className="header-contact" href="/#contact" onClick={(event) => handleNavigation(event, '/#contact')}>Let&apos;s talk <ArrowIcon diagonal /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="detail-hero">
          <div className="detail-hero__grid" aria-hidden="true" />
          <div className="page-shell detail-hero__inner">
            <div>
              <div className="eyebrow eyebrow--light"><span className="eyebrow-line" /> {page.section}</div>
              <h1>{page.title}</h1>
              <p>{page.intro}</p>
            </div>
            <a className="detail-hero__mark" href="/" aria-label="HAWILI home"><BrandMark /></a>
          </div>
        </section>

        <section className="detail-position">
          <div className="page-shell detail-position__inner">
            <p>The position</p>
            <div><p>{page.position}</p></div>
          </div>
        </section>

        <section className="detail-coverage">
          <div className="page-shell">
            <div className="detail-section-heading">
              <h2>What this covers</h2>
              <p>The specific work we take responsibility for.</p>
            </div>
            <div className="detail-coverage__grid">
              {detailCoverage.map(([title, text], index) => (
                <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="detail-process">
          <div className="page-shell detail-process__layout">
            <div className="detail-process__intro">
              <h2>How the work runs</h2>
              <p>One source of truth for your operating data.</p>
              <p>Interfaces your own team can extend with confidence.</p>
              <p>Delivery you can plan around, quarter by quarter.</p>
            </div>
            <div className="detail-process__steps">
              {detailSteps.map(([title, text], index) => (
                <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>
              ))}
            </div>
          </div>
        </section>

        <section className="detail-related">
          <div className="page-shell">
            <h2>Often engaged alongside</h2>
            <div className="detail-related__grid">
              <a href="/solutions/business-systems"><span>01</span><h3>Business systems</h3><p>Finance, inventory, procurement, sales and reporting implemented as one coherent system.</p><ArrowIcon diagonal /></a>
              <a href="/solutions/saas"><span>02</span><h3>SaaS</h3><p>Multi-tenant products with billing, tenancy, reliability and support treated as first-class concerns.</p><ArrowIcon diagonal /></a>
              <a href="/solutions/software-development"><span>03</span><h3>Software development</h3><p>Purpose-built platforms that turn complex workflows into clear, dependable experiences.</p><ArrowIcon diagonal /></a>
            </div>
          </div>
        </section>

        <section className="detail-cta">
          <div className="page-shell detail-cta__inner">
            <div><h2>Discuss {page.section === 'Solutions' ? 'this capability' : 'the work'} with us.</h2><p>Bring the specifics of your operation. We will tell you what is realistic, in what order, and what it depends on.</p></div>
            <div className="detail-cta__actions"><a className="button button--primary" href="/#contact">Get started <ArrowIcon /></a><a className="text-link text-link--light" href="mailto:linoxmlokadc@gmail.com">Talk to us <ArrowIcon diagonal /></a></div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="page-shell"><div className="footer-main">
        <div className="footer-brand"><a className="brand brand--footer" href="/"><BrandLogo /></a><p>HAWILI is a technology company. We change how businesses operate.</p><a className="footer-email" href="mailto:linoxmlokadc@gmail.com">linoxmlokadc@gmail.com</a></div>
        <div className="footer-column"><h3>Solutions</h3><a href="/solutions/software-development">Software development</a><a href="/solutions/business-systems">Business systems</a><a href="/solutions/saas">SaaS</a></div>
        <div className="footer-column"><h3>Company</h3><a href="/what-we-do">What we do</a><a href="/company/about">About</a></div>
        <div className="footer-column"><h3>Resources</h3><a href="/resources/insights">Insights</a><a href="/resources/case-studies">Case Studies</a><a href="/resources/documentation">Documentation</a><a href="/resources/guides">Guides</a></div>
        <div className="footer-column"><h3>Products</h3><a href="/products/hawili-business">HAWILI Business</a><a href="/products/hawili-saas">HAWILI SaaS</a></div>
      </div><div className="footer-bottom"><span>© {new Date().getFullYear()} HAWILI. All rights reserved.</span><span>Designed for better business.</span><a href="#">Back to top <ArrowIcon diagonal /></a></div></div></footer>
      </>
    </MuiTheme>
  )
}

function App() {
  const [activeMenu, setActiveMenu] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [theme, toggleTheme] = useTheme()

  const closeMenus = () => {
    setActiveMenu('')
    setMobileMenuOpen(false)
  }

  const [route, setRoute] = useState(window.location.pathname)
  const [hash, setHash] = useState(window.location.hash)
  const handleNavigate = (event, path) => {
    event.preventDefault()
    const destination = new URL(path, window.location.origin)
    window.history.pushState({}, '', `${destination.pathname}${destination.search}${destination.hash}`)
    setRoute(destination.pathname)
    setHash(destination.hash)
    closeMenus()
  }

  useEffect(() => {
    const handlePopState = () => {
      setRoute(window.location.pathname)
      setHash(window.location.hash)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [route, hash])

  if (route !== '/' && route !== '') {
    return <DetailPage route={route} onNavigate={handleNavigate} />
  }

  const sendMessage = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = `Website enquiry: ${formData.get('topic')} - ${formData.get('name')}`
    const body = [
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      `Area of interest: ${formData.get('topic')}`,
      '',
      formData.get('message'),
    ].join('\n')
    window.location.href = `mailto:linoxmlokadc@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <MuiTheme theme={theme}>
      <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="HAWILI home" onClick={(event) => handleNavigate(event, '/#home')}>
            <BrandLogo />
          </a>
          <div className="mobile-header-actions">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <MobileNavMenu onNavigate={handleNavigate} />
          </div>
                    <nav className={`main-nav${mobileMenuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            <a className="nav-link" href="/what-we-do" onClick={(event) => handleNavigate(event, '/what-we-do')}>What we do</a>
            <Dropdown label="Solutions" open={activeMenu === 'solutions'} href="/solutions" onToggle={() => setActiveMenu(activeMenu === 'solutions' ? '' : 'solutions')} onNavigate={(event) => handleNavigate(event, '/solutions')}>
              <a className="resource-menu-item" href="/solutions/software-development" onClick={(event) => handleNavigate(event, '/solutions/software-development')}>
                <span className="resource-menu-item__icon">◇</span>
                <span className="resource-menu-item__content"><strong>Software development</strong><small>Custom platforms built for your workflows</small></span>
              </a>
              <a className="resource-menu-item" href="/solutions/business-systems" onClick={(event) => handleNavigate(event, '/solutions/business-systems')}>
                <span className="resource-menu-item__icon">▦</span>
                <span className="resource-menu-item__content"><strong>Business systems</strong><small>Connected operations and data</small></span>
              </a>
              <a className="resource-menu-item" href="/solutions/saas" onClick={(event) => handleNavigate(event, '/solutions/saas')}>
                <span className="resource-menu-item__icon">▣</span>
                <span className="resource-menu-item__content"><strong>SaaS</strong><small>Scalable products ready to grow</small></span>
              </a>
            </Dropdown>
            <Dropdown label="Products" open={activeMenu === 'products'} href="/products" onToggle={() => setActiveMenu(activeMenu === 'products' ? '' : 'products')} onNavigate={(event) => handleNavigate(event, '/products')}>
              <a className="resource-menu-item" href="/products/hawili-business" onClick={(event) => handleNavigate(event, '/products/hawili-business')}>
                <span className="resource-menu-item__icon">H</span>
                <span className="resource-menu-item__content"><strong>HAWILI Business</strong><small>Core tools for everyday operations</small></span>
              </a>
              <a className="resource-menu-item" href="/products/hawili-saas" onClick={(event) => handleNavigate(event, '/products/hawili-saas')}>
                <span className="resource-menu-item__icon">S</span>
                <span className="resource-menu-item__content"><strong>HAWILI SaaS</strong><small>Platforms for growing digital products</small></span>
              </a>
            </Dropdown>
            <Dropdown label="Resources" open={activeMenu === 'resources'} href="/resources" onToggle={() => setActiveMenu(activeMenu === 'resources' ? '' : 'resources')} onNavigate={(event) => handleNavigate(event, '/resources')}>
              <a className="resource-menu-item" href="/resources/insights" onClick={(event) => handleNavigate(event, '/resources/insights')}>
                <span className="resource-menu-item__icon">✦</span>
                <span className="resource-menu-item__content"><strong>Insights</strong><small>Ideas, trends and perspectives</small></span>
              </a>
              <a className="resource-menu-item" href="/resources/case-studies" onClick={(event) => handleNavigate(event, '/resources/case-studies')}>
                <span className="resource-menu-item__icon">◈</span>
                <span className="resource-menu-item__content"><strong>Case Studies</strong><small>Real outcomes from real teams</small></span>
              </a>
              <a className="resource-menu-item" href="/resources/documentation" onClick={(event) => handleNavigate(event, '/resources/documentation')}>
                <span className="resource-menu-item__icon">▤</span>
                <span className="resource-menu-item__content"><strong>Documentation</strong><small>Technical guides and references</small></span>
              </a>
              <a className="resource-menu-item" href="/resources/guides" onClick={(event) => handleNavigate(event, '/resources/guides')}>
                <span className="resource-menu-item__icon">↗</span>
                <span className="resource-menu-item__content"><strong>Guides</strong><small>Practical playbooks for delivery</small></span>
              </a>
            </Dropdown>
            <a className="nav-link" href="/company/about" onClick={(event) => handleNavigate(event, '/company/about')}>About</a>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <a className="header-contact" href="#contact" onClick={(event) => handleNavigate(event, '/#contact')}>Let&apos;s talk <ArrowIcon diagonal /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-inner page-shell">
            <div className="hero-copy">
              <div className="eyebrow eyebrow--light">
                <span className="status-dot" />
                TECHNOLOGY, WITH PURPOSE
              </div>
              <h1>We change how<br />businesses <span>operate.</span></h1>
              <p className="hero-intro">
                We bring software, business systems, and people together to
                make better work possible.
              </p>
              <div className="hero-actions">
                <a className="button button--primary" href="#contact">
                  Start a conversation <ArrowIcon />
                </a>
                <a className="text-link text-link--light" href="#what-we-do">
                  Explore what we do <span className="text-link__line" />
                </a>
              </div>
              <div className="hero-proof">
                <div className="proof-avatars" aria-hidden="true">
                  <span>H</span><span>W</span><span>+</span>
                </div>
                <span>Thoughtful technology. Real business impact.</span>
              </div>
            </div>

            <div className="hero-art" aria-label="Illustration of connected business systems">
              <div className="orbit orbit--one" />
              <div className="orbit orbit--two" />
              <div className="orbit orbit--three" />
              <div className="orbit-node orbit-node--top"><span>01</span></div>
              <div className="orbit-node orbit-node--right"><span>02</span></div>
              <div className="orbit-node orbit-node--bottom"><span>03</span></div>
              <div className="hero-core">
                <BrandMark />
                <strong>HAWILI</strong>
                <span>CONNECTED BY A DESIGN</span>
              </div>
              <div className="floating-note floating-note--top">
                <span className="note-icon note-icon--a">↗</span>
                <span><strong>Move forward</strong><small>One clear direction</small></span>
              </div>
              <div className="floating-note floating-note--bottom">
                <span className="note-icon note-icon--b">◈</span>
                <span><strong>Work in sync</strong><small>Built around your team</small></span>
                <span className="note-check">✓</span>
              </div>
            </div>
          </div>
          <div className="hero-bottom page-shell">
            <span>INDEPENDENT TECHNOLOGY PARTNER</span>
            <span className="hero-bottom__rule" />
            <span>BUILT AROUND YOUR BUSINESS</span>
            <a href="#what-we-do" aria-label="Scroll to what we do"><span className="scroll-cue" /></a>
          </div>
        </section>

        <section className="intro-strip" aria-label="Our approach">
          <div className="page-shell intro-strip__inner">
            <p>Good technology should make business feel <em>simpler.</em></p>
            <span>That&apos;s where we begin.</span>
          </div>
        </section>

        <section className="section what-section" id="what-we-do">
          <div className="page-shell">
            <div className="section-heading">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> WHAT WE DO</div>
                <h2>Make the complex<br /><span>work beautifully.</span></h2>
              </div>
              <div className="section-heading__aside">
                <p>
                  We help ambitious organisations make technology a genuine
                  advantage — with clear thinking, considered design, and
                  dependable delivery.
                </p>
                <a className="text-link" href="#solutions">Discover our approach <ArrowIcon /></a>
              </div>
            </div>
            <div className="service-grid">
              {serviceCards.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-card__top">
                    <span className="service-icon" aria-hidden="true">{service.icon}</span>
                    <span className="card-number">{service.number}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href={service.number === '01' ? '/solutions/software-development' : service.number === '02' ? '/solutions/business-systems' : '/what-we-do'} aria-label={`Learn about ${service.title}`}>
                    <ArrowIcon diagonal />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section solutions-section" id="solutions">
          <div className="page-shell">
            <div className="section-heading section-heading--light">
              <div>
                <div className="eyebrow eyebrow--light"><span className="eyebrow-line" /> SOLUTIONS</div>
                <h2>Built for your<br /><span>next chapter.</span></h2>
              </div>
              <div className="section-heading__aside">
                <p>
                  Every business is different. We bring the right people and
                  expertise together to solve the challenge in front of you.
                </p>
              </div>
            </div>
            <div className="solutions-list">
              {solutionCards.map((solution) => (
                <a className="solution-row" href={solution.label.startsWith('01') ? '/solutions/software-development' : solution.label.startsWith('02') ? '/solutions/business-systems' : '/what-we-do'} key={solution.label}>
                  <span className="solution-label">{solution.label}</span>
                  <span className="solution-content">
                    <strong>{solution.title}</strong>
                    <small>{solution.text}</small>
                  </span>
                  <span className="solution-arrow"><ArrowIcon diagonal /></span>
                </a>
              ))}
            </div>
            <div className="solutions-footer">
              <span>From first conversation to lasting change.</span>
              <a className="text-link text-link--light" href="#contact">Find your way forward <ArrowIcon /></a>
            </div>
          </div>
        </section>

        <section className="section products-section" id="products">
          <div className="page-shell">
            <div className="section-heading">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> OUR PRODUCTS</div>
                <h2>Useful tools.<br /><span>Made to fit.</span></h2>
              </div>
              <div className="section-heading__aside">
                <p>
                  Our growing suite of business products brings clarity to
                  everyday operations and gives teams more room to do their best work.
                </p>
              </div>
            </div>
            <div className="product-showcase">
              <article className="product-card product-card--core">
                <div className="product-card__top">
                  <span className="product-tag">BUSINESS PLATFORM</span>
                  <span className="product-symbol">H<span>.</span></span>
                </div>
                <div className="product-card__content">
                  <span className="product-name">HAWILI <b>Core</b></span>
                  <h3>A stronger foundation<br />for better business.</h3>
                  <p>Bring your essential business processes into one considered, easy-to-use workspace.</p>
                  <a className="product-link" href="#contact">Explore HAWILI Core <ArrowIcon /></a>
                </div>
                <div className="product-visual product-visual--core" aria-hidden="true">
                  <span className="product-visual__ring" />
                  <span className="product-visual__tile product-visual__tile--one">01</span>
                  <span className="product-visual__tile product-visual__tile--two">02</span>
                  <span className="product-visual__tile product-visual__tile--three">03</span>
                  <span className="product-visual__center"><BrandMark /></span>
                </div>
              </article>
              <article className="product-card product-card--ops">
                <div className="product-card__top">
                  <span className="product-tag">WORK MANAGEMENT</span>
                  <span className="product-symbol product-symbol--ops">↗</span>
                </div>
                <div className="product-card__content">
                  <span className="product-name">HAWILI <b>Operations</b></span>
                  <h3>Make good work<br />flow naturally.</h3>
                  <p>A practical way to organise projects, align teams, and keep the important things moving.</p>
                  <a className="product-link" href="#contact">Explore HAWILI Operations <ArrowIcon /></a>
                </div>
                <div className="ops-preview" aria-hidden="true">
                  <div className="ops-preview__header"><span /><span /><span /><b>Team workspace</b></div>
                  <div className="ops-preview__body">
                    <span className="ops-sidebar" />
                    <div className="ops-board">
                      <span /><span /><span />
                      <i /><i /><i /><i /><i />
                    </div>
                  </div>
                </div>
              </article>
              <article className="product-card product-card--saas">
                <div className="product-card__top">
                  <span className="product-tag">SOFTWARE PLATFORM</span>
                  <span className="product-symbol product-symbol--saas">S</span>
                </div>
                <div className="product-card__content">
                  <span className="product-name">HAWILI <b>SaaS</b></span>
                  <h3>Grow digital products<br />with confidence.</h3>
                  <p>A dependable foundation for subscriptions, customer workspaces, access and product operations.</p>
                  <a className="product-link" href="/products/hawili-saas">Explore HAWILI SaaS <ArrowIcon /></a>
                </div>
                <div className="saas-preview" aria-hidden="true">
                  <span>01</span><span>02</span><span>03</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section insights-section" id="insights">
          <div className="page-shell">
            <div className="section-heading section-heading--insights">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> INSIGHTS</div>
                <h2>Ideas for what&apos;s<br /><span>possible next.</span></h2>
              </div>
              <a className="text-link" href="#insights">View all insights <ArrowIcon /></a>
            </div>
            <div className="insights-grid">
              {insights.map((item) => (
                <article className="insight-card" key={item.mark}>
                  <a href="#contact" className={`insight-card__art ${item.tone}`} aria-label={`Read: ${item.title}`}>
                    <span className="insight-card__mark">{item.mark}</span>
                    <span className="insight-card__shape" />
                    <span className="insight-card__read">READ STORY <ArrowIcon diagonal /></span>
                  </a>
                  <div className="insight-card__meta"><span>{item.category}</span><time>{item.date}</time></div>
                  <h3><a href="#contact">{item.title}</a></h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="page-shell about-layout">
            <div className="about-stamp" aria-hidden="true">
              <span className="about-stamp__orbit" />
              <span className="about-stamp__text">BETTER<br />BY DESIGN</span>
              <span className="about-stamp__spark">✳</span>
            </div>
            <div className="about-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> ABOUT HAWILI</div>
              <h2>We believe better<br />business starts with<br /><span>better thinking.</span></h2>
              <p>
                We&apos;re a team of builders, problem-solvers, and curious minds.
                We listen first, make the complicated feel clear, and stay close
                to the people who use what we create.
              </p>
              <a className="text-link" href="#contact">Get to know us <ArrowIcon /></a>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-pattern" aria-hidden="true" />
          <div className="page-shell contact-layout">
            <div className="contact-copy">
              <div className="eyebrow eyebrow--light"><span className="eyebrow-line" /> YOUR NEXT MOVE</div>
              <h2>Let&apos;s make<br /><span>something better.</span></h2>
              <p>Tell us what you&apos;re trying to improve. We&apos;ll bring a fresh perspective and help you find a clear next step.</p>
              <div className="contact-email-label">Prefer email?</div>
              <a className="contact-email" href="mailto:linoxmlokadc@gmail.com">
                linoxmlokadc@gmail.com <ArrowIcon diagonal />
              </a>
            </div>
            
            <form className="contact-form" aria-label="Contact HAWILI" onSubmit={sendMessage}>
              <div className="contact-form-heading">
                <h3>Start with a few details</h3>
                <p>A short note is enough to get the conversation started.</p>
              </div>
              <div className="form-row">
                <TextField
                  name="name"
                  label="Your name"
                  type="text"
                  placeholder="Jane Smith"
                  autoComplete="name"
                  required
                  fullWidth
                  variant="outlined"
                />
                <TextField
                  name="email"
                  label="Email address"
                  type="email"
                  placeholder="jane@company.com"
                  autoComplete="email"
                  required
                  fullWidth
                  variant="outlined"
                />
              </div>
              <TextField
                name="topic"
                label="What do you need help with?"
                select
                required
                fullWidth
                variant="outlined"
                defaultValue=""
              >
                <MenuItem value="" disabled>Choose an area</MenuItem>
                <MenuItem value="Custom software">Custom software</MenuItem>
                <MenuItem value="Business systems">Business systems</MenuItem>
                <MenuItem value="SaaS or digital products">SaaS or digital products</MenuItem>
                <MenuItem value="Something else">Something else</MenuItem>
              </TextField>
              <TextField
                name="message"
                label="How can we help?"
                placeholder="What are you trying to improve?"
                required
                fullWidth
                multiline
                minRows={4}
                variant="outlined"
              />
              <Button className="mui-contact-submit form-submit" type="submit" variant="contained" endIcon={<ArrowIcon /> }>
                Send your message
              </Button>
              <small className="form-note">This opens a draft in your email app. Nothing is sent or stored on this site.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell">
          <div className="footer-main">
            <div className="footer-brand">
              <a className="brand brand--footer" href="#home">
                <BrandLogo />
              </a>
              <p>We change how businesses operate.<br />Thoughtful technology, made useful.</p>
              <a className="footer-email" href="mailto:linoxmlokadc@gmail.com">linoxmlokadc@gmail.com</a>
            </div>
            <div className="footer-column">
              <h3>Explore</h3>
              <a href="/what-we-do">What we do</a>
              <a href="/solutions/software-development">Solutions</a>
              <a href="/products">Products</a>
              <a href="/company/about">About</a>
            </div>
            <div className="footer-column">
              <h3>Resources</h3>
              <a href="/resources/insights">Insights</a>
              <a href="/resources/case-studies">Case Studies</a>
              <a href="/resources/documentation">Documentation</a>
              <a href="/resources/guides">Guides</a>
            </div>
            <div className="footer-column">
              <h3>Solutions</h3>
              <a href="/solutions/software-development">Software development</a>
              <a href="/solutions/business-systems">Business systems</a>
              <a href="/solutions/saas">SaaS</a>
            </div>
            <div className="footer-column">
              <h3>Products</h3>
              <a href="/products/hawili-business">HAWILI Business</a>
              <a href="/products/hawili-saas">HAWILI SaaS</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} HAWILI. All rights reserved.</span>
            <span>Designed for better business.</span>
            <a href="#home">Back to top <ArrowIcon diagonal /></a>
          </div>
        </div>
      </footer>
      </>
    </MuiTheme>
  )
}

export default App
