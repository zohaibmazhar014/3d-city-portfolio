export interface SectionDef {
  id: string
  label: string
  district: string
  index: string
  nav: boolean
  compass?: 'N' | 'E' | 'S' | 'W' | 'C'
}

export const sections: SectionDef[] = [
  { id: 'home', label: 'HOME', district: 'CITY CENTER', index: '01', nav: true, compass: 'C' },
  { id: 'about', label: 'ABOUT', district: 'ARCHITECTURE', index: '02', nav: true, compass: 'E' },
  { id: 'skills', label: 'SKILLS', district: 'TECH TOWER', index: '03', nav: true, compass: 'N' },
  { id: 'work', label: 'WORK', district: 'APPLICATIONS', index: '04', nav: true, compass: 'W' },
  { id: 'experience', label: 'EXPERIENCE', district: 'JOURNEY STATION', index: '05', nav: true },
  { id: 'services', label: 'SERVICES', district: 'BUILDING SERVICES', index: '06', nav: false },
  { id: 'lab', label: 'LAB', district: 'THE CODE LAB', index: '07', nav: true },
  { id: 'experiments', label: 'EXPERIMENTS', district: 'ATELIER', index: '08', nav: false },
  { id: 'garden', label: 'GARDEN', district: 'DIGITAL GARDEN', index: '09', nav: false },
  { id: 'contact', label: 'CONTACT', district: 'COMMUNICATION HUB', index: '10', nav: true, compass: 'S' }
]

export const navItems = sections.filter(section => section.nav)

export const MAIN_SECTION_COUNT = navItems.length
