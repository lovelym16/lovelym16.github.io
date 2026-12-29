import type { LucideIcon } from 'lucide-react'
import { CalendarHeart, ClipboardList, ConciergeBell, Palette, Users } from 'lucide-react'

/* ───────────── Static profile data (edit here, everything updates) ───────────── */

export const profile = {
  name: 'Lovely Merciales',
  first: 'LOVELY',
  last: 'MERCIALES',
  phone: '09502407996',
  email: 'lovelymerciales016@gmail.com',
  location: 'Brgy. Baguio, Tayabas City',
  origin: 'Quezon Province',
  originDetail: 'Brgy. Baguio, Tayabas City, Quezon',
  presentCity: 'Zamboanga City',
  presentAddress: 'Zambowood, Zamboanga City',
  cv: './Lovely_Merciales_CV.pdf',
  rotating: ['HR Management', 'Administrative Support', 'Front Office', 'Event Coordination', 'Graphic Design'],
  about: [
    'To acquire a position that will utilize my theoretical knowledge learned in school into actual practice and to enhance my ability.',
    'To secure employment with a reputable company where I can utilize my skills and business studies background to the maximum.',
  ],
  languages: ['English', 'Filipino'],
  expertise: [
    'Management Skills',
    'Leadership',
    'Flexible in doing tasks — works well with others',
    'Organizing paper works',
    'Critical Thinking',
    'Ability to work in a fast-paced environment',
  ],
  skillBars: [
    { label: 'Basic Computer Literacy', value: 83 },
    { label: 'Verbal & Written Communication', value: 86 },
  ],
}

export const stats = [
  { value: '5', label: 'Work Experiences' },
  { value: '5', label: 'Certifications' },
  { value: 'Cum Laude', label: 'BS Hospitality Mgmt' },
  { value: '86%', label: 'Communication Skills' },
]

export const education = [
  { school: 'Southern Luzon State University — Tayabas City Campus', detail: 'Bachelor of Science in Hospitality Management', years: '2019 – 2023' },
  { school: 'Luis Palad Integrated High School, Tayabas City', detail: 'Senior High 2017–2019 · Junior High 2013–2017', years: '2013 – 2019' },
  { school: 'Ipilan Alitao Elementary School, Tayabas City', detail: 'Elementary', years: '2007 – 2013' },
]

export const achievements = [
  'Food and Beverages Services NCII — Passer',
  'Housekeeping NC II — Passer',
  'Front Office NC II — Passer',
  'Bread and Pastry NCII — Passer',
  'Honor Graduate Eligibility (HGE) — Civil Service Commission (2023)',
  'Leadership Awardee with Honors (2009–2019)',
  'Cum Laude',
]

export type RoleId = 'hr' | 'admin' | 'front' | 'events' | 'creative'

export interface Experience {
  id: string
  org: string
  title: string
  period: string
  roles: RoleId[]
  points: string[]
}

export const experience: Experience[] = [
  {
    id: 'stanne',
    org: 'St. Anne College Lucena Inc.',
    title: 'Laboratory Assistant',
    period: 'Aug 2025 – Dec 2026',
    roles: ['admin', 'hr'],
    points: ['Supports daily laboratory operations and keeps records and inventory in order', 'Assists students and faculty and follows set procedures'],
  },
  {
    id: 'deped',
    org: 'DepEd',
    title: 'Administrative Support Staff',
    period: 'Aug – Dec 2024',
    roles: ['admin', 'hr'],
    points: ['Handled office paper works, filing and documentation', 'Assisted staff with day-to-day administrative tasks'],
  },
  {
    id: 'wonder',
    org: 'Wonder Wedding and Events',
    title: 'Event Coordinator',
    period: 'Jun – Aug 2023',
    roles: ['events', 'creative'],
    points: ['Coordinated event flow, suppliers and guests', 'Helped shape the look and set-up of each event'],
  },
  {
    id: 'summit',
    org: 'Summit Ridge Hotel, Tagaytay (OJT)',
    title: 'Housekeeper & Waitress',
    period: 'Mar – May 2023',
    roles: ['front'],
    points: ['Housekeeping and food-and-beverage service in a hotel setting', 'Guest-facing service in a fast-paced environment'],
  },
  {
    id: 'atlas',
    org: 'Atlas Internet Cafe',
    title: 'Computer Assistant',
    period: 'Jun 2013 – Dec 2014',
    roles: ['admin'],
    points: ['Assisted customers with computers and printing', 'Handled the counter and basic daily records'],
  },
]

export interface Role {
  id: RoleId
  icon: LucideIcon
  title: string
  short: string
  summary: string
  duties: string[]
  strengths: string[]
}

export const roles: Role[] = [
  {
    id: 'hr',
    icon: Users,
    title: 'HR Management',
    short: 'People, records & placement',
    summary: 'A fast learner with an administrative background — ready to support hiring, onboarding, 201 files and assigning the right person to the right position.',
    duties: [
      'Maintain employee 201 files and HR records',
      'Support recruitment: screening, scheduling interviews, onboarding',
      'Assign and track positions, schedules and attendance',
      'Prepare memos, certificates and HR documents',
      'Be the friendly first point of contact for staff concerns',
    ],
    strengths: ['Leadership', 'Organizing paper works', 'Verbal & written communication'],
  },
  {
    id: 'admin',
    icon: ClipboardList,
    title: 'Administrative Support',
    short: 'Office operations',
    summary: 'Hands-on office experience from DepEd and St. Anne College — filing, documentation and keeping the office running smoothly.',
    duties: [
      'Document handling, filing and records management',
      'Encode and prepare reports, letters and forms',
      'Schedule keeping, inventory and supplies',
      'Assist walk-in clients and answer inquiries',
      'Coordinate with departments and follow up tasks',
    ],
    strengths: ['Basic computer literacy 83%', 'Critical thinking', 'Fast-paced work'],
  },
  {
    id: 'front',
    icon: ConciergeBell,
    title: 'Front Office & Hospitality',
    short: 'Guest service',
    summary: 'Front Office NC II, Housekeeping NC II and Food & Beverages Services NCII holder with real hotel OJT experience.',
    duties: [
      'Greet, check-in and assist guests and visitors',
      'Handle reservations, calls and inquiries politely',
      'Coordinate with housekeeping and F&B teams',
      'Maintain a clean, welcoming front area',
      'Resolve concerns calmly and professionally',
    ],
    strengths: ['Front Office NC II', 'Housekeeping NC II', 'Food & Beverages NCII'],
  },
  {
    id: 'events',
    icon: CalendarHeart,
    title: 'Event Coordination',
    short: 'Weddings & events',
    summary: 'Worked as an Event Coordinator at Wonder Wedding and Events — planning, scheduling and running the day smoothly.',
    duties: [
      'Plan timelines and program flows',
      'Coordinate suppliers, staff and guests on the day',
      'Prepare checklists and event documents',
      'Manage set-up, food service and clean-up',
      'Keep the client informed and calm',
    ],
    strengths: ['Organization', 'Flexible team player', 'Leadership'],
  },
  {
    id: 'creative',
    icon: Palette,
    title: 'Creative Designer',
    short: 'Visuals & presentation',
    summary: 'A hospitality-trained eye for presentation — event styling, clean documents, posters and social content that look polished.',
    duties: [
      'Design posters, invitations and social media posts',
      'Build clean, branded presentations and documents',
      'Event styling and visual themes',
      'Keep layouts consistent and on-brand',
      'Turn rough ideas into finished visuals',
    ],
    strengths: ['Simple & modern style', 'Eager to learn new skills', 'Attention to detail', 'Event styling'],
  },
]

export const process = [
  { n: '01', title: 'Understand', text: 'Listen first — know the task, the people and the goal.' },
  { n: '02', title: 'Organize', text: 'Plan the paper works, schedule and who does what.' },
  { n: '03', title: 'Execute', text: 'Work accurately and calmly, even in a fast-paced setting.' },
  { n: '04', title: 'Deliver', text: 'Hand over on time, review, and keep learning.' },
]

/* ───────────── Creative Design gallery (sample work — replace with real pieces) ───────────── */

export type DesignCategory = 'Invitations' | 'Posters' | 'Social Media' | 'Event Styling' | 'Certificates' | 'Menus & Print'

export const designCategories: DesignCategory[] = ['Invitations', 'Posters', 'Social Media', 'Event Styling', 'Certificates', 'Menus & Print']

export interface DesignTheme {
  id: string
  name: string
  mood: string
  colors: [string, string, string]
  ink: string
}

export const designThemes: DesignTheme[] = [
  { id: 'lavender', name: 'Lavender Dream', mood: 'Soft, elegant, feminine', colors: ['#f3edfc', '#c6b0ee', '#7452bd'], ink: '#3b2a6b' },
  { id: 'blush', name: 'Blush Wedding', mood: 'Romantic, warm, classic', colors: ['#fff1f0', '#f6b9b3', '#c4585b'], ink: '#6b2a2d' },
  { id: 'navy', name: 'Navy Professional', mood: 'Corporate, clean, trusted', colors: ['#eef2fa', '#8fa3c9', '#1f2a44'], ink: '#1f2a44' },
  { id: 'tropical', name: 'Tropical Fiesta', mood: 'Fresh, lively, summery', colors: ['#e9fbf1', '#7dd3a8', '#14805a'], ink: '#0b4a35' },
  { id: 'gold', name: 'Golden Gala', mood: 'Luxe, formal, celebratory', colors: ['#fff8e6', '#e8c46a', '#8a5a0a'], ink: '#4a3004' },
]

export interface Design {
  id: string
  title: string
  category: DesignCategory
  theme: string
  blurb: string
  lines: [string, string]
}

export const designs: Design[] = [
  { id: 'd1', title: 'Garden Wedding Invitation', category: 'Invitations', theme: 'blush', blurb: 'Floral-framed invitation with script heading.', lines: ['You are invited', 'Save the date'] },
  { id: 'd2', title: 'Debut Invitation Card', category: 'Invitations', theme: 'lavender', blurb: 'Soft purple card for an 18th birthday.', lines: ['Eighteen', 'Join the celebration'] },
  { id: 'd3', title: 'Job Fair Poster', category: 'Posters', theme: 'navy', blurb: 'Bold, readable poster for a hiring event.', lines: ['WE ARE HIRING', 'Apply today'] },
  { id: 'd4', title: 'Hospitality Week Poster', category: 'Posters', theme: 'tropical', blurb: 'Colorful announcement for a school event.', lines: ['HOSPITALITY WEEK', 'Join the fun'] },
  { id: 'd5', title: 'Welcome New Employee Post', category: 'Social Media', theme: 'lavender', blurb: 'Square announcement for a team update.', lines: ['Welcome aboard', 'Meet the team'] },
  { id: 'd6', title: 'Event Promo Post', category: 'Social Media', theme: 'gold', blurb: 'Teaser post for a gala night.', lines: ['Gala Night', 'Reserve your seat'] },
  { id: 'd7', title: 'Reception Table Styling', category: 'Event Styling', theme: 'blush', blurb: 'Table setting, flowers and color scheme board.', lines: ['Table setting', 'Color scheme'] },
  { id: 'd8', title: 'Stage Backdrop Concept', category: 'Event Styling', theme: 'gold', blurb: 'Backdrop and entrance styling concept.', lines: ['Backdrop', 'Entrance'] },
  { id: 'd9', title: 'Certificate of Recognition', category: 'Certificates', theme: 'navy', blurb: 'Formal certificate layout for awards.', lines: ['CERTIFICATE', 'of Recognition'] },
  { id: 'd10', title: 'Certificate of Appreciation', category: 'Certificates', theme: 'gold', blurb: 'Elegant gold-border certificate.', lines: ['CERTIFICATE', 'of Appreciation'] },
  { id: 'd11', title: 'Cafe Menu Card', category: 'Menus & Print', theme: 'tropical', blurb: 'Printable one-page menu with clean sections.', lines: ['MENU', 'Fresh daily'] },
  { id: 'd12', title: 'Name Tag & ID Layout', category: 'Menus & Print', theme: 'navy', blurb: 'Office ID and name tag template.', lines: ['STAFF ID', 'Official'] },
]

/* ───────────── Graphic design section ───────────── */

export const designPrinciples = [
  { title: 'Simple', text: 'Clean layouts with room to breathe — nothing the client has to decode.' },
  { title: 'Modern', text: 'Fresh typography, soft color palettes and current layout trends.' },
  { title: 'Pleasing', text: 'Balanced colors and spacing so the design feels good at first glance.' },
  { title: 'Client-first', text: 'Every piece is built around what the client needs and who will see it.' },
]

export const learnCycle = [
  { step: 'Learn', text: 'Study new tools, styles and trends' },
  { step: 'Try', text: 'Practice on small real designs' },
  { step: 'Improve', text: 'Get feedback and refine every version' },
  { step: 'Adopt', text: 'Use it confidently on client work' },
]

// Goals, not claims — shown as "eager to learn". Edit to match her real tools.
export const learningGoals = ['Canva', 'Photoshop', 'Illustrator', 'Figma', 'Brand & logo basics', 'Typography', 'Color theory', 'Social media layouts']

export const clientIdeas = [
  { title: 'Social media kit', text: 'Matching posts and stories for a business page.', theme: 'lavender', kind: 'social' },
  { title: 'Event invitations', text: 'Weddings, debuts and company events.', theme: 'blush', kind: 'invite' },
  { title: 'Menu & price list', text: 'Printable, easy-to-read menus for cafes and resorts.', theme: 'tropical', kind: 'menu' },
  { title: 'Posters & flyers', text: 'Announcements that get noticed.', theme: 'navy', kind: 'poster' },
  { title: 'Certificates & IDs', text: 'Formal documents with a polished look.', theme: 'gold', kind: 'cert' },
  { title: 'Simple branding', text: 'Name, colors and fonts that fit together.', theme: 'lavender', kind: 'brand' },
] as const
