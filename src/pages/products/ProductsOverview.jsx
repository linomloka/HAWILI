import { CardGrid, CtaSection, HubCards, PageHero, SectionHeading, SplitIntro } from '../../components/PageParts.jsx'
import { demoLink, linkFor } from '../../content/links.js'

const products = [
  {
    ...linkFor('/products/hawili-business'),
    text: 'A business platform that brings finance, inventory, sales, purchasing and reporting into one clear workspace.',
    points: ['Finance and accounting', 'Inventory across locations', 'Sales, purchasing and approvals', 'Live reporting'],
  },
  {
    ...linkFor('/products/hawili-saas'),
    text: 'A foundation for software products, with customer workspaces, sign-in, billing and operations already built.',
    points: ['Customer workspaces', 'Identity and permissions', 'Subscriptions and billing', 'Deployment and monitoring'],
  },
]

const shared = [
  ['Configured, not forced', 'Each product is set up around your processes, with room to extend it where your operation is different.'],
  ['One engineering foundation', 'Both products are built and maintained by the same team, with the same standards for security and reliability.'],
  ['Supported by people', 'You work with the HAWILI team that knows the product, from the first demo to ongoing updates.'],
]

const productOrCustom = [
  ['Choose a product when', 'Your needs match common business processes, you want to be running sooner, and you prefer a platform that is maintained for you.'],
  ['Choose a custom build when', 'Your process is what sets you apart, no product covers it well, or you need to own every part of the system.'],
]

export default function ProductsOverview() {
  return (
    <>
      <PageHero
        section="Products"
        title="Useful technology made to fit the operation."
        intro="HAWILI products are considered starting points, not rigid templates: platforms you can configure and extend as your organisation changes."
      />

      <section className="pg-section">
        <SplitIntro label="Our products" title="Two platforms, one foundation.">
          <p>HAWILI Business runs the operation. HAWILI SaaS runs software products. Both share the engineering foundation we use in our own client work.</p>
        </SplitIntro>
        <div className="page-shell">
          <HubCards items={products} />
        </div>
      </section>

      <section className="pg-section pg-section--tint">
        <div className="page-shell">
          <SectionHeading title="What every HAWILI product shares" />
          <CardGrid items={shared} numbered />
        </div>
      </section>

      <section className="pg-section">
        <div className="page-shell">
          <SectionHeading title="Product or custom build?" note="We offer both, so we will recommend whichever genuinely fits." />
          <CardGrid items={productOrCustom} columns={2} />
          <p className="pg-footnote">Not sure? <a href="/solutions">See our solutions</a> or ask us directly.</p>
        </div>
      </section>

      <CtaSection
        title="See a HAWILI product in action."
        text="Tell us which product interests you and we will arrange a walkthrough using your own workflows."
        label="Request a demo"
        href={demoLink('HAWILI product')}
      />
    </>
  )
}
