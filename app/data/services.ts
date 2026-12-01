export interface Service {
  id: string
  number: string
  title: string
  description: string
}

export const services: Service[] = [
  {
    id: 'frontend',
    number: '01',
    title: 'FRONTEND DEVELOPMENT',
    description:
      'Interfaces that are structured, responsive and calm under real use — component architecture, accessibility and motion with intent.'
  },
  {
    id: 'fullstack',
    number: '02',
    title: 'FULL-STACK DEVELOPMENT',
    description:
      'Products that connect UI, API, server and data as one system, not four disconnected layers.'
  },
  {
    id: 'react',
    number: '03',
    title: 'REACT DEVELOPMENT',
    description:
      'Scalable React applications: reusable components, predictable state and production-ready structure.'
  },
  {
    id: 'vue',
    number: '04',
    title: 'VUE DEVELOPMENT',
    description:
      'Vue applications with a clear reactivity model, maintainable components and a readable codebase.'
  },
  {
    id: 'api',
    number: '05',
    title: 'API DEVELOPMENT',
    description:
      'REST APIs with explicit contracts, validation and error handling — designed for the product, not the framework.'
  },
  {
    id: 'webapps',
    number: '06',
    title: 'WEB APPLICATIONS',
    description:
      'Modern web applications from first layout to deployment, with performance treated as a design constraint.'
  }
]
