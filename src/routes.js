// Every page on the site except the home page. Unknown routes render NotFound (see App.jsx).
import WhatWeDo from './pages/company/WhatWeDo.jsx'
import About from './pages/company/About.jsx'
import SolutionsOverview from './pages/solutions/SolutionsOverview.jsx'
import ProductsOverview from './pages/products/ProductsOverview.jsx'
import ResourcesOverview from './pages/resources/ResourcesOverview.jsx'
import SoftwareDevelopment from './pages/solutions/SoftwareDevelopment.jsx'
import BusinessSystems from './pages/solutions/BusinessSystems.jsx'
import Saas from './pages/solutions/Saas.jsx'
import HawiliBusiness from './pages/products/HawiliBusiness.jsx'
import HawiliSaas from './pages/products/HawiliSaas.jsx'
import Insights from './pages/resources/Insights.jsx'
import CaseStudies from './pages/resources/CaseStudies.jsx'
import Documentation from './pages/resources/Documentation.jsx'
import Guides from './pages/resources/Guides.jsx'

export const pageRoutes = {
  '/what-we-do': { title: 'What we do', component: WhatWeDo },
  '/company/about': { title: 'About', component: About },
  '/solutions': { title: 'Solutions', component: SolutionsOverview },
  '/products': { title: 'Products', component: ProductsOverview },
  '/resources': { title: 'Resources', component: ResourcesOverview },
  '/solutions/software-development': { title: 'Software development', component: SoftwareDevelopment },
  '/solutions/business-systems': { title: 'Business systems', component: BusinessSystems },
  '/solutions/saas': { title: 'SaaS', component: Saas },
  '/products/hawili-business': { title: 'HAWILI Business', component: HawiliBusiness },
  '/products/hawili-saas': { title: 'HAWILI SaaS', component: HawiliSaas },
  '/resources/insights': { title: 'Insights', component: Insights },
  '/resources/case-studies': { title: 'Case Studies', component: CaseStudies },
  '/resources/documentation': { title: 'Documentation', component: Documentation },
  '/resources/guides': { title: 'Guides', component: Guides },
}

export const normaliseRoute = (route) => (route.length > 1 ? route.replace(/\/+$/, '') : route)
