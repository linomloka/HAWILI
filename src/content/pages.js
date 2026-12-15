// Content for pages that use the shared detail template (see DetailPage in App.jsx).
// Pages with their own component are listed in src/routes.js instead.
import { solutionLinks } from './links.js'

export const pageDefinitions = {
  '/what-we-do': {
    section: 'What we do', title: 'Five capabilities. One operating foundation.',
    intro: 'We work across the full stack of a modern business: application software, systems of record and connected operations.',
    position: 'Our work begins with how the organisation operates today. We then assemble the right capability around that reality, keeping architecture, delivery and long-term stewardship connected from first conversation onward.',
  },
  '/company/about': {
    section: 'Company', title: 'Better business starts with better thinking.',
    intro: 'We are a team of builders, problem-solvers and curious minds working across Africa and around the world.',
    position: 'HAWILI exists to close the gap between how a business needs to operate and how its software allows it to operate. We listen first, work closely with users and stay accountable beyond launch.',
  },
}

const defaultContent = {
  coverageNote: 'The specific work we take responsibility for.',
  coverage: [
    ['Discovery and scoping', 'Operating-model analysis, agreed scope, and a delivery plan you can hold us to.'],
    ['Platform engineering', 'Web and mobile applications, service APIs and internal tools on a stable foundation.'],
    ['Systems integration', 'Connecting finance, commerce, logistics and identity systems through documented interfaces.'],
    ['Long-term stewardship', 'Maintenance, performance work and incremental modernisation after launch.'],
  ],
  principles: [
    'One source of truth for your operating data.',
    'Interfaces your own team can extend with confidence.',
    'Delivery you can plan around, quarter by quarter.',
  ],
  steps: [
    ['Understand the operation', 'We map how the business runs today: decisions, handoffs and the data behind them.'],
    ['Architect before building', 'We agree system boundaries, the data model and the interfaces in writing.'],
    ['Deliver in increments', 'Working software in review on a fixed cadence, with progress you can measure.'],
  ],
  faqs: [],
}

export function getPage(route) {
  const key = route.length > 1 ? route.replace(/\/+$/, '') : route
  const page = pageDefinitions[key]
  if (!page) return null
  return {
    ...defaultContent,
    ...page,
    related: page.related || solutionLinks.filter((link) => link.href !== key),
  }
}
