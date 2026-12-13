/**
 * Centralized portfolio configuration for Therdie Genesis Zapanta.
 * Edit personal details, bio, tech stack, social links, avatar paths,
 * projects, achievements, and beyondCode here without touching any component code.
 *
 * Tip: Once deployed to GitHub Pages, editing this file (even directly on
 * github.com) and committing to `main` automatically rebuilds and updates your live site.
 */

const BASE = import.meta.env.BASE_URL || './';

export const AVATAR_DIRECTIONS = [
  'center',
  'up',
  'up-right',
  'right',
  'down-right',
  'down',
  'down-left',
  'left',
  'up-left',
];

export const portfolio = {
  profile: {
    name: 'Therdie Genesis Zapanta',
    shortName: 'Therdie Zapanta',
    initials: 'Buterd',
    headline: 'AI Engineer & Software Developer',
    eyebrow: 'Computer Science · AI & Systems',
    bio: 'Computer science developer focused on building reliable AI systems and high-performance software. I work across Python, Rust, Java, and Node.js to turn research ideas into crisp, production-ready tools.',
    email: 'zapantatherdiegenesis@gmail.com',
    availability: 'Available for collaborations & opportunities',
    socials: {
      github: 'https://github.com/butteredscallops',
      linkedin: 'https://linkedin.com/in/therdiezapanta',
    },
  },

  avatar: {
    alt: 'Portrait of Therdie Genesis Zapanta',
    images: {
      center: `${BASE}avatar/center.jpeg`,
      up: `${BASE}avatar/up.jpeg`,
      down: `${BASE}avatar/down.jpeg`,
      left: `${BASE}avatar/left.jpeg`,
      right: `${BASE}avatar/right.jpeg`,
      'up-left': `${BASE}avatar/up-left.jpeg`,
      'up-right': `${BASE}avatar/up-right.jpeg`,
      'down-left': `${BASE}avatar/down-left.jpeg`,
      'down-right': `${BASE}avatar/down-right.jpeg`,
    },
  },

  about: {
    heading: 'Engineering intelligent systems with clarity and precision.',
    paragraphs: [
      'Grounded in computer science fundamentals, I focus on the intersection of applied AI engineering and systems-oriented software development. From designing retrieval pipelines and inference tooling to writing clean backend services, I care deeply about correctness, latency, and maintainability.',
      'Whether prototyping models in Python, squeezing out deterministic performance in Rust, structuring resilient services in Java, or shipping full-stack interfaces with Node.js, I aim for software that feels effortless to read, run, and extend.',
    ],
    focusAreas: [
      { label: 'Focus', value: 'AI Engineering & Applied ML' },
      { label: 'Core Craft', value: 'Systems & Backend Development' },
      { label: 'Background', value: 'Computer Science' },
    ],
    techStack: [
      { name: 'Python', role: 'AI / Scripting' },
      { name: 'Rust', role: 'Systems' },
      { name: 'Java', role: 'Backend' },
      { name: 'Node.js', role: 'Runtime / APIs' },
      { name: 'Git', role: 'Version Control' },
      { name: 'HTML/JS', role: 'Web' },
    ],
  },

  projects: [
    {
      id: 'vectorforge',
      index: '01',
      year: '2026',
      title: 'VectorForge',
      description:
        'A lightweight hybrid semantic search engine in Rust with Python bindings for local embedding indexing and low-latency retrieval.',
      tags: ['Rust', 'Python', 'AI / Search'],
      githubUrl: 'https://github.com/butteredscallops/vectorforge',
      demoUrl: 'https://vectorforge.demo.dev',
    },
    {
      id: 'agenttrace',
      index: '02',
      year: '2026',
      title: 'AgentTrace',
      description:
        'Minimalist evaluation and tracing toolkit for multi-step LLM workflows, tracking latency, token budgets, and prompt regressions.',
      tags: ['Python', 'Node.js', 'HTML/JS'],
      githubUrl: 'https://github.com/butteredscallops/agenttrace',
      demoUrl: 'https://agenttrace.demo.dev',
    },
    {
      id: 'chronicle-kv',
      index: '03',
      year: '2025',
      title: 'ChronicleKV',
      description:
        'Concurrent log-structured key-value storage engine built in Java with write-ahead logging, compaction, and crash recovery.',
      tags: ['Java', 'Systems', 'Git'],
      githubUrl: 'https://github.com/butteredscallops/chronicle-kv',
      demoUrl: 'https://chronicle-kv.demo.dev',
    },
    {
      id: 'pulseflow-gateway',
      index: '04',
      year: '2025',
      title: 'PulseFlow Gateway',
      description:
        'Event-driven inference gateway in Node.js that streams batched AI completions with adaptive rate limiting and circuit breaking.',
      tags: ['Node.js', 'Python', 'HTML/JS'],
      githubUrl: 'https://github.com/butteredscallops/pulseflow-gateway',
      demoUrl: 'https://pulseflow.demo.dev',
    },
  ],

  /**
   * Edit, add, or remove achievements here.
   * Each item supports: id, year, title, organization, summary, optional image/imageAlt, and optional link.
   * Place your photos inside public/achievements/ and reference them as `${BASE}achievements/your-photo.jpg`
   * (or leave image: '' for a text-only entry).
   */
  achievements: [
    {
      id: 'ai-hackathon-finalist',
      year: '2026',
      title: 'AI Systems Hackathon — Top Finalist',
      organization: 'National Collegiate Computing Challenge',
      summary:
        'Built a real-time local retrieval and reasoning prototype combining a Rust indexing core with a Python inference pipeline.',
      image: `${BASE}achievements/hackathon.jpg`,
      imageAlt: 'AI Systems Hackathon finalist photo',
      link: '',
    },
    {
      id: 'deans-lister',
      year: '2025',
      title: "Dean's List Honors in Computer Science",
      organization: 'Department of Computer Science',
      summary:
        'Recognized for consistent academic excellence across algorithms, systems programming, and artificial intelligence coursework.',
      image: `${BASE}achievements/deans-list.jpg`,
      imageAlt: "Dean's List Honors recognition certificate",
      link: '',
    },
    {
      id: 'open-source-contributor',
      year: '2025',
      title: 'Open-Source Developer Tooling Contributor',
      organization: 'GitHub Community',
      summary:
        'Contributed performance improvements, test coverage, and documentation to Python and Rust developer utilities.',
      image: `${BASE}achievements/open-source.jpg`,
      imageAlt: 'Open-source developer tooling contributions',
      link: '',
    },
  ],

  /**
   * "Beyond Code" — non-computer-science achievements, jobs, and life skills.
   * Each item supports: id, period, title, organization, summary, skills (tags),
   * optional image/imageAlt (place photos in public/beyond/), and optional link.
   * Remove all items (items: []) to hide this section automatically.
   */
  beyondCode: {
    heading: 'Beyond Code',
    intro:
      'Real-world work and experiences outside computer science that shaped how I solve problems, manage time, and work with people.',
    items: [
      {
        id: 'maxim-rider',
        period: '2024 — Present',
        title: 'Delivery Rider',
        organization: 'Maxim',
        summary:
          'Handle on-demand deliveries across the city with a strong record of on-time drop-offs, safe riding, and friendly service — balancing route planning, time pressure, and customer communication every day.',
        skills: ['Time Management', 'Route Planning', 'Customer Service', 'Reliability', 'Road Safety'],
        image: `${BASE}beyond/maxim-rider.jpg`,
        imageAlt: 'Working as a Maxim delivery rider',
        link: '',
      },
      {
        id: 'example-leadership',
        period: '2023',
        title: 'Community Volunteer (Example — edit me)',
        organization: 'Local Community Organization',
        summary:
          'Replace this with any non-tech achievement — volunteering, sports, music, part-time jobs, awards, or certifications.',
        skills: ['Teamwork', 'Leadership', 'Communication'],
        image: '',
        imageAlt: '',
        link: '',
      },
    ],
  },

  /**
   * Set `mobile: false` to hide a link on small screens (keeps the navbar clean on phones).
   */
  navigation: [
    { label: 'About', href: '#about', mobile: true },
    { label: 'Projects', href: '#projects', mobile: true },
    { label: 'Achievements', href: '#achievements', mobile: false },
    { label: 'Beyond', href: '#beyond-code', mobile: false },
    { label: 'Contact', href: '#contact', mobile: true },
  ],
};

export const { profile, avatar, about, projects, achievements, beyondCode, navigation } = portfolio;
