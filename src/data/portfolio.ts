export type ProjectCategory = 'all' | 'fullstack' | 'algorithms' | 'agritech';

export interface ProjectItem {
  id: string;
  index: string;
  badge: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  tags: string[];
  category: Exclude<ProjectCategory, 'all'>;
  image: string;
  liveUrl: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface ProofStat {
  value: string;
  label: string;
  detail: string;
}

export type CapabilityGroup = 'all' | 'ai' | 'web' | 'systems';

export interface CapabilityItem {
  index: string;
  title: string;
  summary: string;
  group: Exclude<CapabilityGroup, 'all'>;
  skills: string[];
}

export interface EducationItem {
  code: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
  note: string;
  image: string;
}

export interface BeyondCodeItem {
  title: string;
  description: string;
}

export interface MilestoneItem {
  id: string;
  issuer: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  takeaways: string[];
  image?: string;
}

export interface SocialChannel {
  label: string;
  handle: string;
  href: string;
  copyValue: string;
}

export const HERO_PROFILE_IMAGE = '/src/assets/images/ayan_cutout_green.png';

export const PROOF_STATS: ProofStat[] = [
  {
    value: '8 hrs',
    label: 'Winning product sprint',
    detail: 'Shipped NodeLeaf from concept to podium',
  },
  {
    value: '100k',
    label: 'Random-surfer moves',
    detail: 'Live PageRank vs. keyword-frequency engine',
  },
  {
    value: '2nd Place',
    label: 'Clone & Conquer',
    detail: 'Damru Fest ’26 hackathon finish',
  },
  {
    value: '01',
    label: 'Year of active building',
    detail: 'CS & AI ’30 · Newton School of Technology',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nodeleaf',
    index: '01',
    badge: '2nd Place · Clone and Conquer Hackathon',
    title: 'NodeLeaf',
    tagline: 'Your reading life, in one thoughtful space.',
    description:
      'Built in an 8-hour sprint with Team KITKAT at Rishihood University. An interactive book discovery and reading-journey app featuring an orbital book showcase, genre filtering, a personal shelf, and passage saving.',
    highlights: [
      'Designed and shipped full interactive UI flow under an 8-hour hackathon deadline',
      'Built an orbital book showcase paired with instant genre filtering and personal shelf tracking',
      'Added passage capture so readers can archive memorable quotes alongside each title',
    ],
    tags: ['React', 'Full-stack', 'UI/UX', 'Interaction Design'],
    category: 'fullstack',
    image: '/assets/aistudio/image_27d2ed41.png',
    liveUrl: 'https://folio-room.onrender.com/',
    featured: true,
  },
  {
    id: 'kisan-setu',
    index: '02',
    badge: 'SIH 2026 Prototype · Team Byte Force',
    title: 'Kisan Setu',
    tagline: 'Fairer crop markets, powered by useful data.',
    description:
      'Helps farmers and FPOs sell crops quickly and profitably through real-time APMC market intelligence, standardized quality grading, verified buyer matching, and automated logistics.',
    highlights: [
      'Aggregates APMC mandi price signals to eliminate blind spot pricing for smallholders',
      'Standardizes lot quality grading workflows before matching directly with verified buyers',
      'Coordinates dispatch and transport logistics into a single farmer-first dashboard',
    ],
    tags: ['Agritech', 'Market Linkage', 'Product Design'],
    category: 'agritech',
    image: '/src/assets/images/kisan-setu.webp',
    liveUrl: 'https://kisansetu-bice.vercel.app/',
  },
  {
    id: 'mini-google-1998',
    index: '03',
    badge: 'Algorithms & AI Lab',
    title: 'Mini Google 1998!',
    tagline: 'A search engine you can think through.',
    description:
      'A side-by-side search simulation comparing pre-1998 keyword-frequency ranking with PageRank, powered by 100,000 random-surfer moves and live query testing.',
    highlights: [
      'Visualizes link-graph authority versus naive keyword stuffing on identical document sets',
      'Simulates 100,000 Markov random-surfer transitions with damping factor tuning',
      'Supports real-time custom query entry to inspect rank shifts step by step',
    ],
    tags: ['Python', 'PageRank', 'Algorithms', 'Simulation'],
    category: 'algorithms',
    image: '/src/assets/images/mini-google.webp',
    liveUrl: 'https://minigoogle1998com-five.vercel.app/',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'AI & Machine Learning',
    summary: 'Turning emerging AI capabilities into useful, human-centered tools.',
    group: 'ai',
    skills: [
      'AI solutions development',
      'Machine learning & deep learning',
      'RAG pipelines & vector search',
      'RTF prompt engineering',
      'Workflow automation',
    ],
  },
  {
    index: '02',
    title: 'Web & UI/UX',
    summary: 'Clean interfaces backed by complete, thoughtful product flows.',
    group: 'web',
    skills: [
      'Frontend UI/UX design',
      'End-to-end web development',
      'HTML, CSS & JavaScript',
      'React & TypeScript',
    ],
  },
  {
    index: '03',
    title: 'Languages & CS',
    summary: 'Building strong fundamentals through code and problem solving.',
    group: 'systems',
    skills: [
      'Python development',
      'C++ · currently learning',
      'Data structures',
      'Competitive programming',
    ],
  },
  {
    index: '04',
    title: 'Cloud & Dev Tools',
    summary: 'The tools and systems that take an idea beyond localhost.',
    group: 'systems',
    skills: [
      'AWS cloud · researching',
      'Cloud systems',
      'Git & GitHub',
      'Linux & CLI operations',
    ],
  },
  {
    index: '05',
    title: 'Product Thinking',
    summary: 'Looking past features to understand people, workflows, and value.',
    group: 'web',
    skills: [
      'User workflows',
      'Product criteria',
      'Product lifecycle',
      'Market fit',
    ],
  },
  {
    index: '06',
    title: 'Currently Exploring',
    summary: 'A growing mix of technical depth, communication, and curiosity.',
    group: 'ai',
    skills: [
      'AI & ML architectures',
      'Algorithmic problem solving',
      'Stock market & crypto fundamentals',
      'Executive presentation & social communication',
      'Building a tight-knit builder community',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    code: 'RU',
    period: '2026 — Present',
    degree: 'B.Tech in Computer Science & Artificial Intelligence',
    institution: 'Newton School of Technology · Rishihood University',
    location: 'Sonipat, Haryana · Delhi NCR',
    note: 'First year · Building, learning, and finding my people.',
    image: '/src/assets/images/rishihood-university.png',
  },
  {
    code: 'BGA',
    period: 'Higher Secondary',
    degree: 'Higher Secondary Education',
    institution: 'Belda Gangadhar Academy',
    location: 'West Bengal, India',
    note: 'Where curiosity grew into a habit of making and participating.',
    image: '/src/assets/images/gangadhar-academy.png',
  },
];

export const BEYOND_CODE: BeyondCodeItem[] = [
  {
    title: 'Music & Vocals',
    description:
      'Singing and playing the guitar — a different way to create and connect.',
  },
  {
    title: 'Badminton',
    description:
      'On the court, staying active, competitive, and always ready for another rally.',
  },
  {
    title: 'Stories & Soundtracks',
    description:
      'Listening to music and compelling stories that make familiar things feel new.',
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    id: 'clone-and-conquer',
    issuer: 'Clone and Conquer Hackathon · Damru Fest ’26',
    title: '2nd Place Winner',
    date: 'November 29, 2026',
    category: 'Hackathon Podium',
    summary:
      'Designed, built, and pitched NodeLeaf in an intensive 8-hour product sprint with Team KITKAT at Rishihood University.',
    takeaways: [
      'Rapid scoping of a complete reading-journey product within an 8-hour constraint',
      'Interactive orbital book discovery interface paired with personal shelf persistence',
      'Live product demo and storytelling in front of hackathon judges',
    ],
  },
  {
    id: 'be10x-accelerator',
    issuer: 'AI Career Accelerator Program · be10X',
    title: 'Certified AI Solutions Builder',
    date: 'December 3, 2026',
    category: 'AI Engineering Certification',
    summary:
      'Completed intensive applied training on building AI-powered workflows, prompt architectures, and practical automation systems.',
    takeaways: [
      'Structured RTF prompt frameworks for reliable, repeatable outputs',
      'End-to-end automation patterns combining LLMs with everyday productivity tools',
      'Evaluated use-case feasibility and human-in-the-loop review workflows',
    ],
    image: '/src/assets/images/ai-solutions-builder.jpg',
  },
  {
    id: 'be10x-workshop',
    issuer: 'be10X Verified',
    title: 'AI Tools & ChatGPT Workshop',
    date: 'November 22, 2026',
    category: 'Applied AI Workshop',
    summary:
      'Hands-on workshop exploring rapid prototyping, technical research synthesis, and AI-assisted development practices.',
    takeaways: [
      'Accelerating ideation and research synthesis using structured LLM prompts',
      'Integrating AI tooling into coding, documentation, and presentation workflows',
    ],
    image: '/src/assets/images/ai-tools-workshop.jpg',
  },
  {
    id: 'xlri-brainstorm',
    issuer: 'XLRI · via Unstop',
    title: 'Brainstorm 5.0',
    date: '2026',
    category: 'Case & Strategy Competition',
    summary:
      'Participated in XLRI’s flagship strategy and product thinking challenge, analyzing real-world problem statements under competitive timelines.',
    takeaways: [
      'Framed structured market, user, and feasibility trade-offs',
      'Collaborated on crisp executive-ready case reasoning',
    ],
    image: '/src/assets/images/brainstorm-participation.jpg',
  },
  {
    id: 'blood-donation-camp',
    issuer: 'Blood Donation Camp · Belda Gangadhar Academy',
    title: 'Community Volunteering',
    date: '2026',
    category: 'Civic & Community Service',
    summary:
      'Volunteered in organizing and supporting campus community health and blood donation outreach at Belda Gangadhar Academy.',
    takeaways: [
      'Coordinated donor registration, orientation, and on-ground logistics',
      'Reinforced commitment to service beyond technical work',
    ],
  },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    label: 'GitHub',
    handle: '@ayanmondal8098134-sketch',
    href: 'https://github.com/ayanmondal8098134-sketch',
    copyValue: 'https://github.com/ayanmondal8098134-sketch',
  },
  {
    label: 'LinkedIn',
    handle: 'Ayan Mondal',
    href: 'https://www.linkedin.com/in/ayanmondal1723',
    copyValue: 'https://www.linkedin.com/in/ayanmondal1723',
  },
  {
    label: 'Email',
    handle: 'ayanmondal8098134@gmail.com',
    href: 'mailto:ayanmondal8098134@gmail.com',
    copyValue: 'ayanmondal8098134@gmail.com',
  },
  {
    label: 'WhatsApp',
    handle: '+91 70293 90951',
    href: 'https://wa.me/917029390951',
    copyValue: '+91 70293 90951',
  },
  {
    label: 'Discord',
    handle: '@ayan_1723_81012',
    href: 'https://discord.com/channels/@ayan_1723_81012',
    copyValue: '@ayan_1723_81012',
  },
  {
    label: 'Instagram',
    handle: '@moon_._drift_55',
    href: 'https://www.instagram.com/moon_._drift_55/',
    copyValue: '@moon_._drift_55',
  },
];
