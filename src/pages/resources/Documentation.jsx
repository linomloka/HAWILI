import { Checklist, ComingSoon, CtaSection, PageHero, RelatedLinks } from '../../components/PageParts.jsx'
import { othersIn, resourceLinks } from '../../content/links.js'

const upcoming = [
  'Getting started with HAWILI Business',
  'HAWILI SaaS platform overview',
  'API reference',
  'Security and data handling',
]

const clientDocs = [
  'Architecture overview and decision records',
  'Interface and API references',
  'Deployment and environment guides',
  'Operational runbooks',
  'User guides for each team',
]

export default function Documentation() {
  return (
    <>
      <PageHero
        section="Resources"
        title="Clear guidance for building with confidence."
        intro="Technical references, implementation notes and platform guidance for teams working with HAWILI systems."
      />

      <ComingSoon
        title="Public documentation is in preparation."
        text="Until it is published, clients receive the documentation for their own systems directly from their HAWILI team."
        upcoming={upcoming}
      />

      <section className="pg-section pg-section--tint">
        <Checklist
          title="What clients receive today"
          note="Every system we deliver comes with documentation your own team can use."
          items={clientDocs}
        />
      </section>

      <RelatedLinks title="More resources" links={othersIn(resourceLinks, '/resources/documentation')} />
      <CtaSection title="Need documentation for your system?" text="Existing clients can request documentation from their HAWILI team at any time." label="Contact us" />
    </>
  )
}
