import { ArrowIcon } from '../../components/Brand.jsx'
import { CardGrid, Checklist, CtaSection, PageHero, SectionHeading, SplitIntro } from '../../components/PageParts.jsx'

// Each capability links to the page that explains it, where one exists.
const capabilities = [
  ['Software engineering', 'Custom web and mobile applications, APIs and internal tools for the work no packaged product covers.', '/solutions/software-development'],
  ['Business systems', 'Finance, inventory, procurement, sales and reporting connected into one operational system.', '/solutions/business-systems'],
  ['SaaS products', 'Multi-tenant software products, with tenancy, billing and operations designed in from the start.', '/solutions/saas'],
  ['HAWILI platforms', 'HAWILI Business and HAWILI SaaS: configurable starting points that shorten the path to a working system.', '/products'],
  ['Stewardship', 'Maintenance, security, performance work and steady improvement for the systems we deliver.', null],
]

const combinations = [
  ['Modernising operations', 'Replacing spreadsheets and disconnected tools with one system, then extending it where the business is different.', 'Business systems + HAWILI Business + Stewardship'],
  ['Launching a product', 'Taking a software product from idea to paying customers, and keeping it running as it grows.', 'SaaS products + HAWILI SaaS + Stewardship'],
  ['Replacing a legacy system', 'Moving off an old, fragile system step by step without stopping the operation that depends on it.', 'Software engineering + Business systems'],
]

const principles = [
  'We understand how you operate before we propose anything',
  'Architecture is agreed in writing before the build starts',
  'Working software is reviewed with you every two weeks',
  'You own the code, the data and the documentation',
  'We stay accountable after launch',
]

export default function WhatWeDo() {
  return (
    <>
      <PageHero
        section="What we do"
        title="Five capabilities. One operating foundation."
        intro="We work across the full stack of a modern business: application software, systems of record, software products and the care that keeps them running."
      />

      <section className="pg-section">
        <SplitIntro label="Our approach" title="We start with how your organisation works.">
          <p>Our work begins with how the organisation operates today. We then assemble the right capabilities around that reality, keeping architecture, delivery and long-term stewardship connected from the first conversation onward.</p>
        </SplitIntro>
      </section>

      <section className="pg-section pg-section--tint">
        <div className="page-shell">
          <SectionHeading title="Our capabilities" note="Used on their own or combined, depending on what the work needs." />
          <div className="pg-capabilities">
            {capabilities.map(([title, text, href], index) => {
              const content = (
                <>
                  <span className="pg-capabilities__index">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {href && <span className="pg-capabilities__link">Learn more <ArrowIcon diagonal /></span>}
                </>
              )
              return href
                ? <a key={title} href={href} className="pg-capabilities__row">{content}</a>
                : <div key={title} className="pg-capabilities__row">{content}</div>
            })}
          </div>
        </div>
      </section>

      <section className="pg-section">
        <div className="page-shell">
          <SectionHeading title="How they combine" note="Most engagements draw on more than one capability." />
          <CardGrid items={combinations} />
        </div>
      </section>

      <section className="pg-section pg-section--tint">
        <Checklist title="How we work, whatever the work" note="The commitments that stay the same across every engagement." items={principles} />
      </section>

      <CtaSection title="Tell us what you need to change." text="We will tell you which capabilities fit, what it would take, and what it depends on." />
    </>
  )
}
