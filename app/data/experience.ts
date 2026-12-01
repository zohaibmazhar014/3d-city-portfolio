export interface Station {
  id: string
  code: string
  title: string
  period: string
  place: string
  summary: string
}

export const experience: Station[] = [
  {
    id: 'start',
    code: 'ST',
    title: 'START',
    period: '[YEAR]',
    place: '[PLACE]',
    summary: 'Where the route began. Replace with the first serious step into making software.'
  },
  {
    id: 'learning',
    code: 'LN',
    title: 'LEARNING',
    period: '[YEAR]',
    place: '[PLACE]',
    summary: 'Foundations in JavaScript, the web platform, and how interfaces are actually built.'
  },
  {
    id: 'first-project',
    code: 'FP',
    title: 'FIRST PROJECT',
    period: '[YEAR]',
    place: '[PLACE]',
    summary: 'The first complete product — not a tutorial, a thing someone could use.'
  },
  {
    id: 'freelance',
    code: 'FL',
    title: 'FREELANCE',
    period: '[YEAR]',
    place: '[PLACE]',
    summary: 'Working directly with clients: scope, communication, delivery and iteration.'
  },
  {
    id: 'professional',
    code: 'PW',
    title: 'PROFESSIONAL WORK',
    period: '[YEAR]',
    place: '[PLACE]',
    summary: 'Collaborative product work — architecture, reviews, and shipping in a team.'
  },
  {
    id: 'current',
    code: 'CR',
    title: 'CURRENT',
    period: '[YEAR]',
    place: '[PLACE]',
    summary: 'What you are building now. Keep this honest and specific.'
  },
  {
    id: 'next',
    code: 'NX',
    title: 'NEXT',
    period: 'AHEAD',
    place: 'OPEN',
    summary: 'Selected projects, stronger systems, and more intentional digital experiences.'
  }
]
