// Cards used to link between pages in the same group.

export const CONTACT_EMAIL = 'linoxmlokadc@gmail.com'

export const demoLink = (productName) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${productName} demo request`)}`

export const solutionLinks = [
  {
    href: '/solutions/software-development',
    title: 'Software development',
    text: 'Purpose-built platforms that turn complex workflows into clear, dependable experiences.',
  },
  {
    href: '/solutions/business-systems',
    title: 'Business systems',
    text: 'Finance, inventory, procurement, sales and reporting implemented as one coherent system.',
  },
  {
    href: '/solutions/saas',
    title: 'SaaS',
    text: 'Multi-tenant products with billing, tenancy, reliability and support treated as first-class concerns.',
  },
]

export const productLinks = [
  {
    href: '/products/hawili-business',
    title: 'HAWILI Business',
    text: 'Finance, inventory, sales and teams in one clear workspace.',
  },
  {
    href: '/products/hawili-saas',
    title: 'HAWILI SaaS',
    text: 'Workspaces, identity, billing and operations for software products.',
  },
]

export const resourceLinks = [
  {
    href: '/resources/insights',
    title: 'Insights',
    text: 'Ideas, trends and perspectives from the HAWILI team.',
  },
  {
    href: '/resources/case-studies',
    title: 'Case Studies',
    text: 'How teams changed the way they work, and what it took.',
  },
  {
    href: '/resources/documentation',
    title: 'Documentation',
    text: 'Technical guides and references for HAWILI systems.',
  },
  {
    href: '/resources/guides',
    title: 'Guides',
    text: 'Practical playbooks for planning and delivering technology.',
  },
]

export const linkFor = (href) =>
  [...solutionLinks, ...productLinks, ...resourceLinks].find((link) => link.href === href)

export const othersIn = (links, current) => links.filter((link) => link.href !== current)
