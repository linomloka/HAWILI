import { CardGrid, CtaSection, FaqSection, PageHero, RelatedLinks, SectionHeading, SplitIntro, Timeline } from '../../components/PageParts.jsx'
import { othersIn, solutionLinks } from '../../content/links.js'

// The layers of a SaaS product, from what customers see down to what keeps it running.
const layers = [
  ['Product', 'What your customers use', ['Onboarding', 'Core features', 'Customer settings', 'Notifications']],
  ['Tenancy and access', 'Who can see what', ['Isolated workspaces', 'Roles and permissions', 'Single sign-on', 'Audit trail']],
  ['Billing', 'How the product earns', ['Plans and trials', 'Usage metering', 'Invoices', 'Payment providers']],
  ['Operations', 'What keeps it running', ['Release pipeline', 'Monitoring', 'Backups', 'Incident response']],
]

const roadmap = [
  ['Shape the product', 'We define the first customers, the problem the product solves for them and the smallest version worth selling.', 'A product brief and first-release scope'],
  ['Build the foundation', 'Tenancy, identity, billing and deployment are set up first, so every feature sits on solid ground.', 'A secure, billable platform'],
  ['First customers', 'We release early to a small group, measure how the product is used and iterate on what we learn.', 'Paying customers and real usage data'],
  ['Grow', 'We build the roadmap, add self-service onboarding and tune pricing as the customer base widens.', 'A product that sells without hand-holding'],
  ['Scale', 'Performance, cost and reliability are tuned as customer numbers and data volumes grow.', 'Stable service at a sustainable cost'],
]

const afterLaunch = [
  ['Monitoring and incidents', 'We watch uptime, errors and performance, and respond to incidents with a clear process and written follow-up.'],
  ['Releases and updates', 'Small, frequent releases through an automated pipeline, with the ability to roll back quickly.'],
  ['Security and backups', 'Dependency updates, access reviews and tested backups, so customer data stays protected.'],
]

const faqs = [
  ['Can you take over an existing SaaS product?', 'Yes. We start with a technical review of architecture, security and operations, then agree a plan to stabilise and extend it.'],
  ['Which payment providers do you work with?', 'We choose based on your markets and plans. The billing layer is designed so providers can be added or changed later.'],
  ['Do you run the product after launch?', 'We can operate it for you, including monitoring and incident response, or set up your team to run it themselves.'],
  ['How is customer data kept separate?', 'Tenant isolation is part of the data model and access layer from day one, and is covered by automated tests.'],
]

export default function Saas() {
  return (
    <>
      <PageHero
        section="Solutions"
        title="Software products built to run, scale and earn trust."
        intro="HAWILI designs, builds and operates multi-tenant products, with billing, tenancy, reliability and support designed in from the start."
      />

      <section className="pg-section">
        <SplitIntro label="How HAWILI provides it" title="Product and platform engineering, together.">
          <p>A SaaS product is more than its interface. We build the product your customers see and the platform underneath it with one team, so decisions about features, security and cost are made together.</p>
        </SplitIntro>
      </section>

      <section className="pg-section pg-section--tint">
        <div className="page-shell">
          <SectionHeading title="Everything a SaaS product needs" note="Four layers, designed together from the first release." />
          <div className="pg-layers">
            {layers.map(([name, purpose, parts]) => (
              <div className="pg-layers__band" key={name}>
                <div>
                  <h3>{name}</h3>
                  <p>{purpose}</p>
                </div>
                <ul>{parts.map((part) => <li key={part}>{part}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--dark">
        <div className="page-shell">
          <SectionHeading title="From first version to growth" />
          <Timeline steps={roadmap} />
        </div>
      </section>

      <section className="pg-section">
        <div className="page-shell">
          <SectionHeading title="After launch, we run it with you" note="Operating a product is ongoing work. We can carry it, share it or hand it over." />
          <CardGrid items={afterLaunch} numbered />
        </div>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedLinks links={othersIn(solutionLinks, '/solutions/saas')} />
      <CtaSection title="Talk to us about your product." label="Start the conversation" />
    </>
  )
}
