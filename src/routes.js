// Every page on the site except the home page. Unknown routes render NotFound (see App.jsx).
import WhatWeDo from './pages/company/WhatWeDo.jsx'
import About from './pages/company/About.jsx'
import SolutionsOverview from './pages/solutions/SolutionsOverview.jsx'
import ProductsOverview from './pages/products/ProductsOverview.jsx'
import SoftwareDevelopment from './pages/solutions/SoftwareDevelopment.jsx'
import BusinessSystems from './pages/solutions/BusinessSystems.jsx'
import Saas from './pages/solutions/Saas.jsx'
import HawiliBusiness from './pages/products/HawiliBusiness.jsx'
import HawiliSaas from './pages/products/HawiliSaas.jsx'

export const pageRoutes = {
  '/what-we-do': { title: 'What we do', component: WhatWeDo },
  '/company/about': { title: 'About', component: About },
  '/solutions': { title: 'Solutions', component: SolutionsOverview },
  '/products': { title: 'Products', component: ProductsOverview },
  '/solutions/software-development': { title: 'Software development', component: SoftwareDevelopment },
  '/solutions/business-systems': { title: 'Business systems', component: BusinessSystems },
  '/solutions/saas': { title: 'SaaS', component: Saas },
  '/products/hawili-business': { title: 'HAWILI Business', component: HawiliBusiness },
  '/products/hawili-saas': { title: 'HAWILI SaaS', component: HawiliSaas },
}

export const normaliseRoute = (route) => (route.length > 1 ? route.replace(/\/+$/, '') : route)
