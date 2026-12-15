import { CardGrid, ComingSoon, CtaSection, PageHero, RelatedLinks, SectionHeading } from '../../components/PageParts.jsx'
import { othersIn, resourceLinks } from '../../content/links.js'

// When the first case study is published, replace the ComingSoon section with its cards.
const upcoming = [
  'Connecting finance and inventory for a multi-branch business',
  'Launching a multi-tenant SaaS product',
  'Replacing a legacy system without stopping operations',
]

const structure = [
  ['The challenge', 'How the organisation operated before, and what was getting in the way.'],
  ['The decisions', 'The options considered, what was chosen, and why.'],
  ['The delivery', 'How the work was staged, and what changed along the way.'],
  ['The outcome', 'What is measurably different for the people who use the system.'],
]

export default function CaseStudies() {
  return (
    <>
      <PageHero
        section="Resources"
        title="Proof from real operating environments."
        intro="Stories from teams that reshaped how they work with clearer systems, stronger software and practical delivery."
      />

      <ComingSoon
        title="Our first case studies are being written."
        text="In the meantime, we are happy to talk through work that is relevant to your situation directly."
        upcoming={upcoming}
      />

      <section className="pg-section pg-section--tint">
        <div className="page-shell">
          <SectionHeading title="What every case study covers" note="Outcomes alone do not tell you much. We show how we got there." />
          <CardGrid items={structure} columns={4} numbered />
        </div>
      </section>

      <RelatedLinks title="More resources" links={othersIn(resourceLinks, '/resources/case-studies')} />
      <CtaSection title="Ask about work like yours." label="Get in touch" />
    </>
  )
}
