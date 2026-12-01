export interface Project {
  id: string
  slug: string
  number: string
  title: string
  category: string
  technologies: string[]
  description: string
  overview: string
  problem: string
  solution: string
  architecture: string[]
  features: string[]
  process: string[]
  year: string
  image: string
  screenshots: string[]
  liveUrl: string
  githubUrl: string
  results: string[]
  accent: string
  identity: 'commerce' | 'saas' | 'dashboard' | 'creative' | 'fullstack'
}

export const projects: Project[] = [
  {
    id: '01',
    slug: 'ecommerce-platform',
    number: '01',
    title: 'E-Commerce Platform',
    category: 'Full-Stack',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    description: 'A product-driven storefront and admin experience built as a complete MERN application.',
    overview:
      'An editable case study for a commerce platform covering catalog, cart, checkout and operations. Replace this copy with the real product story.',
    problem:
      'Describe the business or product problem this project solved — catalog complexity, conversion, inventory, or operational friction.',
    solution:
      'Describe how the interface, API and data model worked together. Keep this specific to the real architecture you shipped.',
    architecture: ['USER', 'REACT', 'API', 'NODE', 'EXPRESS', 'MONGODB'],
    features: [
      'Responsive storefront and product detail views',
      'Component-driven catalog and cart UI',
      'REST API for products, carts and orders',
      'Document-based product and order data'
    ],
    process: [
      'Information architecture and storefront flows',
      'Reusable UI components and responsive layouts',
      'API contracts and server-side validation',
      'Data modeling and performance passes'
    ],
    year: '2026',
    image: '',
    screenshots: [],
    liveUrl: '',
    githubUrl: '',
    results: [],
    accent: '#4D9FFF',
    identity: 'commerce'
  },
  {
    id: '02',
    slug: 'saas-application',
    number: '02',
    title: 'SaaS Application',
    category: 'Web Application',
    technologies: ['Vue.js', 'Node.js', 'Express', 'MongoDB'],
    description: 'A multi-view product interface with a clear application shell and API-backed workflows.',
    overview:
      'Placeholder for a SaaS product: navigation, workspace views, and a backend that serves structured application data.',
    problem:
      'Describe the workflow or operational gap the product needed to close.',
    solution:
      'Describe the Vue application structure, API surface and how state stayed predictable as the product grew.',
    architecture: ['USER', 'VUE', 'API', 'NODE', 'EXPRESS', 'MONGODB'],
    features: [
      'Application shell with persistent navigation',
      'Reactive views for core product workflows',
      'Authenticated REST endpoints',
      'Flexible document storage for product records'
    ],
    process: [
      'Product IA and view hierarchy',
      'Vue component architecture',
      'API design and resource modeling',
      'Performance and empty-state design'
    ],
    year: '2026',
    image: '',
    screenshots: [],
    liveUrl: '',
    githubUrl: '',
    results: [],
    accent: '#34D399',
    identity: 'saas'
  },
  {
    id: '03',
    slug: 'operations-dashboard',
    number: '03',
    title: 'Operations Dashboard',
    category: 'Frontend',
    technologies: ['React', 'JavaScript', 'REST APIs'],
    description: 'A dense, readable operations interface designed for scanning status, not decoration.',
    overview:
      'Editable dashboard case study. Replace with the real metrics, modules and data sources this interface consumed.',
    problem:
      'Describe why the previous view of the data was hard to act on.',
    solution:
      'Describe layout, hierarchy, and how API data was composed into a calm operational surface.',
    architecture: ['USER', 'REACT', 'API'],
    features: [
      'Hierarchical layout for scanning and comparison',
      'Reusable cards, tables and status components',
      'API-driven panels with loading and empty states',
      'Responsive breakpoints for laptop and desktop ops'
    ],
    process: [
      'Content hierarchy and density studies',
      'Component system for repeated operational patterns',
      'API integration and state handling',
      'Accessibility and keyboard paths'
    ],
    year: '2026',
    image: '',
    screenshots: [],
    liveUrl: '',
    githubUrl: '',
    results: [],
    accent: '#F59E0B',
    identity: 'dashboard'
  },
  {
    id: '04',
    slug: 'creative-web-experience',
    number: '04',
    title: 'Creative Web Experience',
    category: 'Creative / 3D',
    technologies: ['JavaScript', 'Vue.js', 'WebGL'],
    description: 'An immersive marketing or portfolio experience where motion, type and 3D carry the narrative.',
    overview:
      'Placeholder for a cinematic site. Document the story, interaction model and performance budget you actually used.',
    problem:
      'Describe why a conventional page layout could not carry this particular story.',
    solution:
      'Describe how scroll, camera, typography and performance constraints were designed as one system.',
    architecture: ['USER', 'VUE', 'WEBGL'],
    features: [
      'Scroll-linked cinematic camera',
      'Editorial typography overlaying 3D',
      'Reduced-motion and mobile alternatives',
      'Lazy-loaded WebGL with a CSS fallback'
    ],
    process: [
      'Narrative boards and camera path',
      'Prototype interaction in isolation',
      'Performance budget and device tiers',
      'Accessible HTML content layer'
    ],
    year: '2026',
    image: '',
    screenshots: [],
    liveUrl: '',
    githubUrl: '',
    results: [],
    accent: '#A78BFA',
    identity: 'creative'
  },
  {
    id: '05',
    slug: 'fullstack-application',
    number: '05',
    title: 'Full-Stack Application',
    category: 'Full-Stack',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    description: 'An end-to-end application showing client, API, server and database as one coherent system.',
    overview:
      'Use this case study to show how you design a product across the stack. Replace every field with the real system.',
    problem:
      'Describe the product requirement that needed a real backend, not only a static interface.',
    solution:
      'Describe the React client, Express API, MongoDB collections and how data moved through the system.',
    architecture: ['USER', 'REACT', 'API', 'NODE', 'EXPRESS', 'MONGODB'],
    features: [
      'Client application with reusable components',
      'REST API with clear resource boundaries',
      'Server-side validation and error handling',
      'MongoDB collections mapped to product entities'
    ],
    process: [
      'Domain modeling and API contracts',
      'Frontend architecture and routing',
      'Server implementation and data layer',
      'Integration, performance and handoff'
    ],
    year: '2026',
    image: '',
    screenshots: [],
    liveUrl: '',
    githubUrl: '',
    results: [],
    accent: '#4D9FFF',
    identity: 'fullstack'
  }
]

export function getProject(slug: string) {
  return projects.find(project => project.slug === slug)
}
