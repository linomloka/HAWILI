// Building blocks shared by the individual pages in src/pages.
// Each page decides which of these it uses and in what order.
import { CONTACT_EMAIL } from '../content/links.js'
import { ArrowIcon, BrandMark } from './Brand.jsx'

export function PageHero({ section, title, intro }) {
  return (
    <section className="detail-hero">
      <div className="detail-hero__grid" aria-hidden="true" />
      <div className="page-shell detail-hero__inner">
        <div>
          <div className="eyebrow eyebrow--light"><span className="eyebrow-line" /> {section}</div>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        <a className="detail-hero__mark" href="/" aria-label="HAWILI home"><BrandMark /></a>
      </div>
    </section>
  )
}

// A label on the left, a heading and paragraph on the right.
export function SplitIntro({ label, title, children }) {
  return (
    <div className="page-shell pg-split">
      <p className="pg-label">{label}</p>
      <div>
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  )
}

export function SectionHeading({ title, note }) {
  return (
    <div className="pg-heading">
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  )
}

// Cards with a title, text and an optional tag line. `numbered` adds 01, 02...
export function CardGrid({ items, columns = 3, numbered = false }) {
  return (
    <div className={`pg-cards pg-cards--${columns}`}>
      {items.map(([title, text, tag], index) => (
        <article key={title}>
          {numbered && <span className="pg-cards__number">{String(index + 1).padStart(2, '0')}</span>}
          <h3>{title}</h3>
          <p>{text}</p>
          {tag && <span className="pg-cards__tag">{tag}</span>}
        </article>
      ))}
    </div>
  )
}

// Ordered phases, each with an optional outcome line. Sits best on a dark section.
export function Timeline({ steps }) {
  return (
    <ol className="pg-timeline">
      {steps.map(([title, text, outcome], index) => (
        <li key={title}>
          <span className="pg-timeline__index">{String(index + 1).padStart(2, '0')}</span>
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
            {outcome && <small>Outcome: {outcome}</small>}
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Checklist({ title, note, items }) {
  return (
    <div className="page-shell pg-checklist">
      <div>
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </div>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  )
}

export function FaqSection({ faqs }) {
  return (
    <section className="detail-faq">
      <div className="page-shell detail-faq__layout">
        <h2>Common questions</h2>
        <div className="detail-faq__list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function RelatedLinks({ title = 'Often engaged alongside', links }) {
  const columns = links.length === 2 || links.length === 4 ? 2 : 3
  return (
    <section className="detail-related">
      <div className="page-shell">
        <h2>{title}</h2>
        <div className={`detail-related__grid detail-related__grid--${columns}`}>
          {links.map((link, index) => (
            <a key={link.href} href={link.href}><span>0{index + 1}</span><h3>{link.title}</h3><p>{link.text}</p><ArrowIcon diagonal /></a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CtaSection({
  title,
  text = 'Bring the specifics of your operation. We will tell you what is realistic, in what order, and what it depends on.',
  label = 'Get started',
  href = '/#contact',
}) {
  return (
    <section className="detail-cta">
      <div className="page-shell detail-cta__inner">
        <div><h2>{title}</h2><p>{text}</p></div>
        <div className="detail-cta__actions">
          <a className="button button--primary" href={href}>{label} <ArrowIcon /></a>
          <a className="text-link text-link--light" href={`mailto:${CONTACT_EMAIL}`}>Talk to us <ArrowIcon diagonal /></a>
        </div>
      </div>
    </section>
  )
}

// Large linked cards for overview pages. Each item: { href, title, text, points?, status? }
export function HubCards({ items }) {
  return (
    <div className={`pg-hub pg-hub--${items.length === 2 || items.length === 4 ? 2 : 3}`}>
      {items.map((item, index) => (
        <a key={item.href} href={item.href} className="pg-hub__card">
          <div className="pg-hub__top">
            <span>{String(index + 1).padStart(2, '0')}</span>
            {item.status && <span className={`pg-hub__status${item.status === 'Available' ? ' is-live' : ''}`}>{item.status}</span>}
          </div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          {item.points && <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>}
          <span className="pg-hub__more">Explore {item.title} <ArrowIcon /></span>
        </a>
      ))}
    </div>
  )
}

// "If you need X, start with Y" rows linking to a page.
export function Chooser({ rows }) {
  return (
    <div className="pg-chooser">
      {rows.map(([need, title, href]) => (
        <a key={need} href={href}>
          <p>{need}</p>
          <span>{title} <ArrowIcon diagonal /></span>
        </a>
      ))}
    </div>
  )
}

// Resource pages that do not have published entries yet.
export function ComingSoon({ title, text, upcoming }) {
  return (
    <section className="pg-section">
      <div className="page-shell pg-coming-soon">
        <div>
          <span className="pg-badge">In preparation</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="pg-coming-soon__list">
          <p>Coming up</p>
          <ul>{upcoming.map((topic) => <li key={topic}>{topic}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
