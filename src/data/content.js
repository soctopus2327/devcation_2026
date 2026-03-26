import { color } from "framer-motion"

export const EVENT = {
  name: 'Devcation Delhi',
  year: '2026',
  tagline: 'Code. Create. Conquer.',
  subtitle: 'The ultimate tech festival by GDG on Campus IGDTUW',
  date: 'April 12, 2026',
  venue: 'Indira Gandhi Delhi Technical University for Women, Delhi',
  prizePool: '₹1,50,000',
  participants: '2000+',
  mentors: '10+',
  sponsors: '10+',
  registrationLink: 'https://unstop.com/hackathons/devcation-hack-n-solve-iit-delhi-1659241',
}

export const TRACKS = [
  {
    id: 1,
    icon: '🚀',
    title: 'TigerGraph Track (Premium Track)',
    color: '#FBBC05',
    description: 'A track where participants build solutions using TigerGraph Database, and related technologies, competing for exclusive cash prizes.',
    tags: ['MCP', 'AI', 'GraphDB'],
  },
   {
    id: 2,
    icon: '👩‍💻',
    title: 'Hack\'n\'Solve (Open Innovation)',
    color: '#EA4335',
    description: 'Solve real-world challenges across domains like FinTech, HealthTech, AI, Web3, and more, with three winning teams (1st, 2nd, and 3rd place). Invites all types of projects including hardware!',
    tags: ['Web3', 'FinTech', 'HealthTech'],
  },
  {
    id: 3,
    icon: '🌱',
    title: 'Sustainable Development',
    color: '#34A853',
    description: 'Powered by Rotaract Club IGDTUW, focusing on technology-driven solutions for environmental and social impact.',
    tags: ['CleanTech', 'GreenAI', 'Sustainability'],
  },
  {
    id: 4,
    icon: '🧠',
    title: 'Duality Track',
    color: '#4285F4',
    description: 'Participants will train a model using annotated images of a desert environment, then test that model on a novel, but still desert, environment. All the data is generated from Duality AI’s digital twin simulation platform, Falcon.',
    tags: ['Interdisciplinary', 'AI/ML', 'Innovative'],
  },
]

export const PRIZES = [
  {
    place: '1st',
    label: 'Winner - Hack\'n\'Solve',
    amount: '20,000',
    perks: ['Certificate', 'Swag Kit', 'Goodies'],
    color: '#FBBC05',
    glow: 'rgba(251, 188, 5, 0.3)',
    size: 'large',
  },
  {
    place: '2nd',
    label: 'Runner Up - Hack\'n\'Solve',
    amount: '12,000',
    perks: ['Certificate', 'Swag Kit', 'Goodies'],
    color: '#C0C0C0',
    glow: 'rgba(192, 192, 192, 0.3)',
    size: 'medium',
  },
  {
    place: '3rd',
    label: '2nd Runner Up - Hack\'n\'Solve',
    amount: '8,000',
    perks: ['Certificate', 'Swag Kit', 'Goodies'],
    color: '#CD7F32',
    glow: 'rgba(205, 127, 50, 0.3)',
    size: 'medium',
  },
  {
    place: '1st',
    label: 'Best TigerGraph Track Prize',
    amount: '24,000',
    perks: ['Certificate', 'Swag Kit', 'Goodies'],
    color: '#f48642',
    glow: 'rgba(66, 133, 244, 0.3)',
    size: 'small',
  },
  {
    place: '2nd',
    label: 'Runner Up TigerGraph Track Prize',
    amount: '12,000',
    perks: ['Certificate', 'Swag Kit', 'Goodies'],
    color: '#f48642',
    glow: 'rgba(66, 133, 244, 0.3)',
    size: 'small',
  },
  {
    place: '1st',
    label: 'Best Sustainable Development Track Prize',
    amount: '6,000',
    perks: ['Certificate', 'Swag Kit', 'Goodies'],
    color: '#42f44e',
    glow: 'rgba(66, 133, 244, 0.3)',
    size: 'small',
  },
  {
    place: '1st',
    label: 'Best Duality Track Prize',
    amount: '10,000',
    perks: ['Certificate', 'Swag Kit', 'Goodies'],
    color: '#c742f4',
    glow: 'rgba(66, 133, 244, 0.3)',
    size: 'small',
  },
]

export const TIMELINE = [
  { month: 'MAR', days: '23-30', event: 'Talks, workshops, networking, team formation', status: 'upcoming' },
  { month: 'APR', days: '1-4', event: 'Building Period\nSelection for mentorship round', status: 'upcoming' },
  { month: 'APR', days: '5-7', event: 'Mentorship & Feedback\n(Elimination Round)', status: 'upcoming' },
  { month: 'APR', days: '10', event: 'Finalists Announced', status: 'upcoming' },
  { month: 'APR', days: '12', event: 'Grand Finale at IITD', status: 'upcoming' },
]

export const SPONSORS = {
  Track_Sponsors: [
    { name: 'TigerGraph', logo: '/tigergraph-logo.jpg', color: '#f4a142' },
    { name: 'Duality', logo: '/duality-logo.jpg', color: '#6e40c9' },
  ],
  Organising_Partner: [
    {name: 'GDG IIT Delhi', logo: './iitd-logo.png', color:'#ff378a'},
    { name: 'Rotaract', logo: '/rotaract-logo.png', color: '#ff378a' },
    {name: 'Genesis', logo: './genesis-logo.png', color:'#ff378a'},
  ],
  Platform_Partner: [
    { name: 'Unstop', logo: '/unstop-logo.jpg', color: '#ffffff' },
  ],
  Beverage_Partner: [
    {name: 'RedBull', logo: '/redbull-logo.jpg', color: '#ffffff'}
  ]
}

export const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'SDE @ Google',
    year: 'Devcation \'24 Winner',
    quote: 'Devcation was the launchpad for my career. The mentors were incredible and the energy was unmatched. Built my first production-grade app here.',
    avatar: 'PS',
    color: '#4285F4',
  },
  {
    name: 'Ananya Gupta',
    role: 'Founder, HealthAI',
    year: 'Devcation \'23 Winner',
    quote: 'The connections I made at Devcation led to my startup getting its first seed funding. This hackathon is genuinely life-changing.',
    avatar: 'AG',
    color: '#34A853',
  },
  {
    name: 'Riya Verma',
    role: 'ML Engineer @ Microsoft',
    year: 'Devcation \'24 Finalist',
    quote: 'Best hackathon experience in Delhi. The problem statements were real, the judges were fair, and the vibe was electric.',
    avatar: 'RV',
    color: '#EA4335',
  },
]

export const FAQS = [
  {
    q: 'Who can participate in Devcation Delhi 2026?',
    a: 'Any student currently enrolled in an undergraduate or postgraduate program can participate. Teams of 2–4 members are encouraged, but solo participation is also allowed.',
  },
  {
    q: 'Is there a registration fee?',
    a: 'No! Devcation is completely free to participate in. We believe in making tech accessible to everyone.',
  },
  {
    q: 'What should I bring to the hackathon?',
    a: 'Bring your laptop, charger, student ID, and your best ideas. We\'ll provide food, beverages, swag, and a high-speed internet connection.',
  },
  {
    q: 'Can I start working on my project before the hackathon?',
    a: 'All code must be written during the hackathon. You can brainstorm ideas and form teams beforehand, but no pre-built code is allowed.',
  },
  {
    q: 'Will there be mentors available?',
    a: 'Yes! We have 10+ mentors with amazing tech experience who will be available throughout the event.',
  },
  {
    q: 'How are projects judged?',
    a: 'Projects are evaluated on Innovation, Technical Complexity, Impact, Design/UX, and Presentation. Each track has dedicated mentors and judges.',
  },
]
