import { CardGrid, CtaSection, FaqSection, PageHero, RelatedLinks, SectionHeading, SplitIntro, Timeline } from '../../components/PageParts.jsx'
import { demoLink, linkFor } from '../../content/links.js'

const builtIn = [
  ['Customer workspaces', 'Isolated tenants for each customer, with their own users, data and settings.'],
  ['Identity and permissions', 'Sign-in, single sign-on, roles and fine-grained permissions out of the box.'],
  ['Subscriptions and billing', 'Plans, trials, upgrades and invoices connected to your payment provider.'],
  ['Admin console', 'An internal console to manage customers, plans, support requests and feature access.'],
  ['Usage and audit logs', 'Records of who did what and how the product is used, for support and compliance.'],
  ['Deployment and monitoring', 'Release pipelines, backups and monitoring set up from the first deploy.'],
]

// Who is responsible for each layer when you build on HAWILI SaaS.
const stack = [
  ['Your product', 'Built by you, by us, or together', 'The features, screens and workflows that make the product yours.', 'yours'],
  ['HAWILI SaaS platform', 'Maintained by HAWILI', 'Workspaces, identity, billing, admin console and logs, updated and secured for you.', 'platform'],
  ['Infrastructure', 'Set up and monitored by HAWILI', 'Hosting, databases, backups and release pipelines.', 'infra'],
]

const audiences = [
  ['Founders launching a product', 'Teams that want to spend their time on the product itself, not rebuilding sign-in and billing.'],
  ['Businesses productising a tool', 'Organisations turning an internal system into a product other companies can buy.'],
  ['Teams outgrowing an MVP', 'Products whose first version now needs proper tenancy, security and operations to grow.'],
]

const steps = [
  ['Product conversation', 'We learn what you are building, who it is for and how you plan to charge for it.'],
  ['Platform setup', 'Workspaces, identity, billing and environments are configured for your product.'],
  ['Build your product', 'Your team, ours or both build the features that make the product yours.'],
  ['Launch and operate', 'We help you launch, then keep the platform updated, monitored and secure.'],
]

const faqs = [
  ['Do we need our own engineering team?', 'No. We can build the product with you, or your engineers can build on the platform with our support.'],
  ['Can we move an existing product onto HAWILI SaaS?', 'Often, yes. We review the current product first and plan a staged migration.'],
  ['Which payment providers are supported?', 'We connect to the provider that suits your markets, and the billing layer allows providers to be changed later.'],
]

export default function HawiliSaas() {
  return (
    <>
      <PageHero
        section="Products"
        title="HAWILI SaaS, a reliable product platform."
        intro="A considered foundation for launching, operating and growing multi-tenant software products."
      />

      <section className="pg-section">
        <SplitIntro label="The product" title="Start with the hard parts already done.">
          <p>Every software product needs workspaces, sign-in, billing and operations before it needs its first real feature. HAWILI SaaS provides that foundation, so your team can focus on what makes the product worth buying.</p>
        </SplitIntro>
      </section>

      <section className="pg-section pg-section--tint">
        <div className="page-shell">
          <SectionHeading title="Built into the platform" note="Ready from the first deploy." />
          <CardGrid items={builtIn} numbered />
        </div>
      </section>

      <section className="pg-section">
        <div className="page-shell">
          <SectionHeading title="How you build on it" note="Clear responsibility for every layer." />
          <div className="pg-stack">
            {stack.map(([name, owner, text, tone]) => (
              <div className={`pg-stack__layer pg-stack__layer--${tone}`} key={name}>
                <h3>{name}</h3>
                <span>{owner}</span>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--tint">
        <div className="page-shell">
          <SectionHeading title="Who it is for" />
          <CardGrid items={audiences} />
        </div>
      </section>

      <section className="pg-section pg-section--dark">
        <div className="page-shell">
          <SectionHeading title="Getting started" />
          <Timeline steps={steps} />
        </div>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedLinks title="Related" links={[linkFor('/products/hawili-business'), linkFor('/solutions/saas')]} />
      <CtaSection
        title="See HAWILI SaaS in action."
        text="We will show you the platform and talk through how your product would be built on it."
        label="Request a demo"
        href={demoLink('HAWILI SaaS')}
      />
    </>
  )
}
