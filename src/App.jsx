import { useState } from 'react'
import './App.css'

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

function Dropdown({ label, open, onToggle, children }) {
  return (
    <div className={`nav-dropdown${open ? ' is-open' : ''}`}>
      <button
        className="nav-link nav-dropdown__trigger"
        type="button"
        aria-expanded={open}
        onClick={onToggle}
      >
        {label}
        <span className="chevron" aria-hidden="true" />
      </button>
      <div className="nav-dropdown__menu">{children}</div>
    </div>
  )
}

function App() {
  const [activeMenu, setActiveMenu] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const closeMenus = () => {
    setActiveMenu('')
    setMobileMenuOpen(false)
  }

  const sendMessage = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = `Website enquiry from ${formData.get('name')}`
    const body = [
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      '',
      formData.get('message'),
    ].join('\n')
    window.location.href = `mailto:linoxmlokadc@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="HAWILI home" onClick={closeMenus}>
            <BrandLogo />
          </a>
          <button
            className={`mobile-menu-toggle${mobileMenuOpen ? ' is-open' : ''}`}
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
          >
            <span />
            <span />
          </button>
          <nav className={`main-nav${mobileMenuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            <a className="nav-link" href="#what-we-do" onClick={closeMenus}>What we do</a>
            <Dropdown
              label="Solutions"
              open={activeMenu === 'solutions'}
              onToggle={() => setActiveMenu(activeMenu === 'solutions' ? '' : 'solutions')}
            >
              <a href="#solutions" onClick={closeMenus}>Software engineering</a>
              <a href="#solutions" onClick={closeMenus}>Business systems</a>
              <a href="#solutions" onClick={closeMenus}>Digital transformation</a>
            </Dropdown>
            <Dropdown
              label="Products"
              open={activeMenu === 'products'}
              onToggle={() => setActiveMenu(activeMenu === 'products' ? '' : 'products')}
            >
              <a href="#products" onClick={closeMenus}>HAWILI Core</a>
              <a href="#products" onClick={closeMenus}>HAWILI Operations</a>
            </Dropdown>
            <a className="nav-link" href="#insights" onClick={closeMenus}>Insights</a>
            <a className="nav-link" href="#about" onClick={closeMenus}>About</a>
            <a className="header-contact" href="#contact" onClick={closeMenus}>
              Let&apos;s talk <ArrowIcon diagonal />
            </a>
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
                  <a href="#contact" aria-label={`Learn about ${service.title}`}>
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
                <a className="solution-row" href="#contact" key={solution.label}>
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
              <p>Tell us what you&apos;re working through. We&apos;ll bring a fresh perspective and a clear next step.</p>
              <a className="contact-email" href="mailto:linoxmlokadc@gmail.com">
                linoxmlokadc@gmail.com <ArrowIcon diagonal />
              </a>
            </div>
            <form className="contact-form" onSubmit={sendMessage}>
              <div className="form-row">
                <label>
                  <span>Your name</span>
                  <input name="name" type="text" placeholder="Jane Smith" required />
                </label>
                <label>
                  <span>Email address</span>
                  <input name="email" type="email" placeholder="jane@company.com" required />
                </label>
              </div>
              <label>
                <span>How can we help?</span>
                <textarea name="message" rows="3" placeholder="A little about what you have in mind..." required />
              </label>
              <button className="button button--primary form-submit" type="submit">
                Send your message <ArrowIcon />
              </button>
              <small className="form-note">Your message opens in your email app so you can send it directly.</small>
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
              <a href="#what-we-do">What we do</a>
              <a href="#solutions">Solutions</a>
              <a href="#products">Products</a>
              <a href="#insights">Insights</a>
            </div>
            <div className="footer-column">
              <h3>Solutions</h3>
              <a href="#solutions">Software engineering</a>
              <a href="#solutions">Business systems</a>
              <a href="#solutions">Digital transformation</a>
            </div>
            <div className="footer-column">
              <h3>Products</h3>
              <a href="#products">HAWILI Core</a>
              <a href="#products">HAWILI Operations</a>
              <a href="#about">About HAWILI</a>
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
  )
}

export default App
