// Cards used to link between pages in the same group.

import { mailtoHref } from '../lib/site.js'

export const demoLink = (productName) => mailtoHref(`${productName} demo request`)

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

export const linkFor = (href) =>
  [...solutionLinks, ...productLinks].find((link) => link.href === href)

export const othersIn = (links, current) => links.filter((link) => link.href !== current)
