/**
 * EDIT THIS FILE with your personal information.
 * Do not leave placeholders in production.
 */
export const site = {
  name: '[YOUR NAME]',
  shortName: '[NAME]',
  role: 'Full-Stack / Frontend Developer',
  location: '[YOUR LOCATION]',
  email: '[YOUR EMAIL]',
  github: '[YOUR GITHUB URL]',
  linkedin: '[YOUR LINKEDIN URL]',
  yearsExperience: '[YEARS]',
  projectCount: '[PROJECT COUNT]',
  clientCount: '[CLIENT COUNT]',
  status: 'OPEN TO SELECTED PROJECTS',
  siteUrl: 'https://example.com',
  ogImage: '/og-image.png',
  tagline: 'I BUILD THE WEB FROM THE GROUND UP.',
  summary:
    'I design and develop modern web applications with JavaScript, MERN, Vue and a strong focus on performance and user experience.',
  seoTitle: '[YOUR NAME] — Full-Stack & Frontend Developer',
  seoDescription:
    'Full-stack and frontend developer specializing in MERN, Vue and modern JavaScript applications.'
} as const

export type SiteConfig = typeof site
