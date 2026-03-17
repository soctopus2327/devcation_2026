export const EVENT = {
  name: 'Devcation Delhi',
  year: '2026',
  tagline: 'Code. Create. Conquer.',
  subtitle: 'The ultimate tech festival by GDG on Campus IGDTUW',
  date: 'April 4–6, 2026',
  venue: 'Indira Gandhi Delhi Technical University for Women, Delhi',
  prizePool: '₹1,00,000+',
  participants: '500+',
  mentors: '30+',
  sponsors: '20+',
  registrationLink: 'https://devfolio.co',
}

export const TRACKS = [
  {
    id: 1,
    icon: '🌱',
    title: 'Sustainable Development',
    color: '#34A853',
    description: 'Build tech solutions addressing climate change, clean energy, waste management, and environmental sustainability.',
    tags: ['CleanTech', 'GreenAI', 'IoT'],
  },
  {
    id: 2,
    icon: '🧠',
    title: 'Mental Health & Wellness',
    color: '#4285F4',
    description: 'Create platforms, apps, or tools that support mental well-being, therapy access, and emotional health.',
    tags: ['HealthTech', 'AI/ML', 'Mobile'],
  },
  {
    id: 3,
    icon: '👩‍💻',
    title: 'Women Empowerment',
    color: '#EA4335',
    description: 'Develop solutions that bridge gender gaps in education, employment, safety, and financial inclusion.',
    tags: ['EdTech', 'FinTech', 'Safety'],
  },
  {
    id: 4,
    icon: '🚀',
    title: 'Open Innovation',
    color: '#FBBC05',
    description: 'Got a wild idea that doesn\'t fit a box? Build anything that pushes the boundaries of technology.',
    tags: ['Web3', 'GenAI', 'Anything'],
  },
]

export const PRIZES = [
  {
    place: '1st',
    label: 'Winner',
    amount: '₹40,000',
    perks: ['Trophy + Certificate', 'Internship Opportunities', 'Swag Kit', 'Mentorship Sessions'],
    color: '#FBBC05',
    glow: 'rgba(251, 188, 5, 0.3)',
    size: 'large',
  },
  {
    place: '2nd',
    label: 'Runner Up',
    amount: '₹25,000',
    perks: ['Trophy + Certificate', 'Swag Kit', 'Cloud Credits'],
    color: '#C0C0C0',
    glow: 'rgba(192, 192, 192, 0.3)',
    size: 'medium',
  },
  {
    place: '3rd',
    label: '2nd Runner Up',
    amount: '₹15,000',
    perks: ['Certificate', 'Swag Kit', 'Cloud Credits'],
    color: '#CD7F32',
    glow: 'rgba(205, 127, 50, 0.3)',
    size: 'medium',
  },
  {
    place: '★',
    label: 'Best Track Prize',
    amount: '₹5,000 each',
    perks: ['Per Track Winner', 'Special Certificate', 'Sponsor Goodies'],
    color: '#4285F4',
    glow: 'rgba(66, 133, 244, 0.3)',
    size: 'small',
  },
]

export const TIMELINE = [
  { month: 'MAR', days: '23-30', event: 'Talks, workshops, networking, team formation', status: 'upcoming' },
  { month: 'APR', days: '1-4', event: 'Building Period\nSelection for mentorship round', status: 'upcoming' },
  { month: 'APR', days: '5-7', event: 'Mentorship & Feedback\n(Elimination Round)', status: 'upcoming' },
  { month: 'APR', days: '09', event: 'Finalists Announced', status: 'upcoming' },
  { month: 'APR', days: '12', event: 'Grand Finale at IITD', status: 'upcoming' },
]

export const SPONSORS = {
  platinum: [
    { name: 'Google', logo: 'G', color: '#4285F4' },
    { name: 'GitHub', logo: 'GH', color: '#6e40c9' },
  ],
  gold: [
    { name: 'Devfolio', logo: 'D', color: '#3770FF' },
    { name: 'Replit', logo: 'R', color: '#F26207' },
    { name: 'Postman', logo: 'P', color: '#FF6C37' },
  ],
  silver: [
    { name: 'Vercel', logo: 'V', color: '#ffffff' },
    { name: 'Netlify', logo: 'N', color: '#00C7B7' },
    { name: 'MongoDB', logo: 'M', color: '#00ED64' },
    { name: 'Polygon', logo: 'PG', color: '#8247E5' },
  ],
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
    a: 'Yes! We have 30+ mentors from top tech companies including Google, Microsoft, and various startups who will be available throughout the event.',
  },
  {
    q: 'How are projects judged?',
    a: 'Projects are evaluated on Innovation, Technical Complexity, Impact, Design/UX, and Presentation. Each track has dedicated judges from the industry.',
  },
]
