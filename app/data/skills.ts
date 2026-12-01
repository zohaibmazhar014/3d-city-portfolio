export interface Skill {
  id: string
  floor: string
  name: string
  layer: string
  expertise: string
  description: string
  purpose: string
}

export const skills: Skill[] = [
  {
    id: 'javascript',
    floor: '01',
    name: 'JavaScript',
    layer: 'Language',
    expertise: 'Core language for every interface and service I ship.',
    description: 'Language of the web — used across client, server and tooling.',
    purpose: 'The shared foundation for frontend, Node services and interactive experiences.'
  },
  {
    id: 'react',
    floor: '02',
    name: 'React',
    layer: 'Frontend',
    expertise: 'Component-driven product interfaces at scale.',
    description: 'Building scalable component-driven interfaces.',
    purpose: 'Structured UI architecture for complex, long-lived applications.'
  },
  {
    id: 'node',
    floor: '03',
    name: 'Node.js',
    layer: 'Runtime',
    expertise: 'Server-side JavaScript for APIs and application logic.',
    description: 'Building server-side JavaScript applications.',
    purpose: 'Run product logic, services and tooling in the same language as the client.'
  },
  {
    id: 'express',
    floor: '04',
    name: 'Express',
    layer: 'API',
    expertise: 'Clear REST surfaces with predictable middleware.',
    description: 'Designing pragmatic HTTP APIs and service layers.',
    purpose: 'Expose application resources with routing, validation and error handling.'
  },
  {
    id: 'mongodb',
    floor: '05',
    name: 'MongoDB',
    layer: 'Data',
    expertise: 'Document models that stay close to the product.',
    description: 'Working with flexible document-based data.',
    purpose: 'Store evolving product data without forcing a rigid relational shape too early.'
  },
  {
    id: 'vue',
    floor: '06',
    name: 'Vue.js',
    layer: 'Frontend',
    expertise: 'Reactive interfaces with a calm, maintainable structure.',
    description: 'Creating reactive and maintainable frontend experiences.',
    purpose: 'Ship approachable component systems with a clear reactivity model.'
  }
]

export const architectureLayers = [
  {
    id: 'client',
    label: 'CLIENT',
    tech: 'Browser',
    purpose: 'The person using the product',
    explanation: 'Where the experience is perceived — layout, motion, accessibility and feedback.'
  },
  {
    id: 'frontend',
    label: 'REACT / VUE',
    tech: 'Interface',
    purpose: 'Component architecture',
    explanation: 'Reusable UI, routing and state shaped around real user tasks.'
  },
  {
    id: 'api',
    label: 'API',
    tech: 'Contract',
    purpose: 'Resources and rules',
    explanation: 'A stable HTTP surface that connects the interface to server logic.'
  },
  {
    id: 'server',
    label: 'NODE / EXPRESS',
    tech: 'Application',
    purpose: 'Business logic',
    explanation: 'Validation, orchestration and the rules the product actually runs on.'
  },
  {
    id: 'database',
    label: 'MONGODB',
    tech: 'Persistence',
    purpose: 'Document data',
    explanation: 'Flexible collections that store the product’s records and relationships.'
  }
]
