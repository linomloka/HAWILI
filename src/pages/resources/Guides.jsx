import { CardGrid, ComingSoon, CtaSection, PageHero, RelatedLinks, SectionHeading } from '../../components/PageParts.jsx'
import { othersIn, resourceLinks } from '../../content/links.js'

const upcoming = [
  'How to write a software brief',
  'Preparing your data for a system migration',
  'Choosing between building and buying',
]

const themes = [
  ['Planning', 'Scoping projects, writing briefs and building a case for change.'],
  ['Systems', 'Choosing, designing and connecting the systems that run the business.'],
  ['Delivery', 'Running projects, migrations and launches with less risk.'],
]

export default function Guides() {
  return (
    <>
      <PageHero
        section="Resources"
        title="Practical guides for modern operations."
        intro="Step-by-step playbooks for planning, building and improving business technology."
      />

      <ComingSoon
        title="Our first guides are on the way."
        text="Practical frameworks for discovery, system design and delivery, drawn from the projects we run."
        upcoming={upcoming}
      />

      <section className="pg-section pg-section--tint">
        <div className="page-shell">
          <SectionHeading title="What the guides will cover" />
          <CardGrid items={themes} numbered />
        </div>
      </section>

      <RelatedLinks title="More resources" links={othersIn(resourceLinks, '/resources/guides')} />
      <CtaSection title="Planning something now?" text="You do not have to wait for the guide. Tell us what you are working on and we will help you think it through." label="Talk it through" />
    </>
  )
}
