// ============================================================================
//  RISHI'S JOURNEY — game content
//  Each station is a checkpoint in the village with an NPC who tells a chapter
//  of Rishi Dwivedi's story. Stations are ordered chronologically along the road.
// ============================================================================

export const hero = {
  name: 'Rishi Dwivedi',
  title: 'AI Automation Consultant',
  phone: '+91 9109807577',
  email: 'rishidwivedi.work@gmail.com',
  tagline: 'From a CS-AI graduate to building AI-driven automation that cuts manual work and accelerates revenue.',
}

// World is 4200 x 2200. Stations placed along a snaking road, left → right = time.
export const WORLD = { w: 4200, h: 2200 }

export const stations = [
  {
    id: 'home',
    chapter: 0,
    pos: { x: 360, y: 1600 },
    icon: '🏠',
    color: '#ff6b9d',
    title: 'The Beginning',
    place: "Rishi's Home",
    npc: 'Rishi',
    npcRole: 'Your Guide',
    coins: 150,
    dialogue: [
      "Hey, welcome! I'm Rishi 👋 Hop in the car and let's take a drive through my journey.",
      'Every person you meet on this road tells a chapter — college, certificates, jobs and the things I built.',
      'Visit everyone to collect all the coins and complete the story. Let’s go!',
    ],
    details: {
      kind: 'about',
      summary:
        'AI Automation Consultant & workflow strategist building AI-driven, no-code automation systems that streamline operations, reduce manual work and accelerate revenue workflows.',
      specialties: ['n8n & Make.com', 'OpenAI API & AI Agents', 'CRM automation', 'LinkedIn outreach', 'AI voice agents', 'Codex / MCP skills'],
      stats: [
        { label: 'Manual work cut', value: '70%' },
        { label: 'Domains automated', value: '4' },
        { label: 'Years in motion', value: '2024→' },
      ],
    },
  },
  {
    id: 'university',
    chapter: 1,
    pos: { x: 920, y: 1130 },
    icon: '🎓',
    color: '#6fc3ff',
    title: 'College Days',
    place: 'Medi-Caps University, Indore',
    npc: 'Prof. Verma',
    npcRole: 'Professor',
    coins: 200,
    dialogue: [
      'Ah, Rishi! One of our sharp Computer Science minds.',
      'He specialised in Artificial Intelligence and graduated in 2024 with a strong 8.1 CGPA.',
      'This is where the foundation was laid — algorithms, data, and a curiosity for automation.',
    ],
    details: {
      kind: 'education',
      degree: 'B.Tech — Computer Science & Engineering (AI)',
      org: 'Medi-Caps University, Indore',
      period: '2024',
      stats: [
        { label: 'CGPA', value: '8.1 / 10' },
        { label: 'Specialisation', value: 'AI' },
        { label: 'Graduated', value: '2024' },
      ],
      bullets: [
        'Computer Science & Engineering with an Artificial Intelligence focus.',
        'Built the groundwork for automation, ML concepts and software engineering.',
      ],
    },
  },
  {
    id: 'certs',
    chapter: 2,
    pos: { x: 1480, y: 1640 },
    icon: '📜',
    color: '#36e0b0',
    title: 'Leveling Up',
    place: 'Certification Center',
    npc: 'Examiner Rao',
    npcRole: 'Certification Mentor',
    coins: 200,
    dialogue: [
      'Welcome to the Certification Center! Rishi earned his badges right here.',
      'Cloud foundations from AWS Academy — both Foundation and Intermediate.',
      'And an Advanced certification in Make.com to master no-code automation.',
    ],
    details: {
      kind: 'certs',
      summary: 'Professional certifications that sharpened his cloud and automation toolkit.',
      certList: [
        { name: 'AWS Academy — Foundation', tag: 'Cloud' },
        { name: 'AWS Academy — Intermediate', tag: 'Cloud' },
        { name: 'Make.com — Advanced Certification', tag: 'Automation' },
      ],
    },
  },
  {
    id: 'chitlangia',
    chapter: 3,
    pos: { x: 2030, y: 1150 },
    icon: '⚙️',
    color: '#ff9f43',
    title: 'First Job',
    place: 'Chitlangia Infotech Pvt. Ltd.',
    npc: 'Manager Sahu',
    npcRole: 'Operations Manager',
    coins: 250,
    dialogue: [
      'Rishi joined us as an Automation Engineer — remote, June to November 2024.',
      'He built lead-generation pipelines with Make.com, n8n and Python/Selenium that boosted campaign throughput.',
      'He also automated our payment and reporting workflows. Reconciliation errors? Way down.',
    ],
    details: {
      kind: 'job',
      role: 'Automation Engineer',
      org: 'Chitlangia Infotech Pvt. Ltd.',
      period: 'Jun 2024 – Nov 2024 · Remote',
      bullets: [
        'Designed Make.com, n8n & Python/Selenium lead-gen pipelines — higher throughput, less manual research.',
        'Integrated CRM, analytics, communication, content & payment workflows into unified marketing ops.',
        'Introduced web scraping & AI-assisted content workflows for outbound marketing.',
        'Automated payment & reporting workflows — less manual reconciliation, better visibility.',
      ],
      tags: ['Make.com', 'n8n', 'Python', 'Selenium', 'Web Scraping'],
    },
  },
  {
    id: 'techorva',
    chapter: 4,
    pos: { x: 2380, y: 600 },
    icon: '💻',
    color: '#a78bfa',
    title: 'Going Pro',
    place: 'Techorva LLP, Zirakpur',
    npc: 'Lead Kapoor',
    npcRole: 'Tech Lead',
    coins: 250,
    dialogue: [
      'Here Rishi grew as a Junior Software Developer, Dec 2024 to Aug 2025.',
      'He led Angular/TypeScript delivery for Datanyx and built a hospital tracking UI for Configural AI.',
      'Solid, accessible, cross-browser production modules — that was his standard.',
    ],
    details: {
      kind: 'job',
      role: 'Junior Software Developer',
      org: 'Techorva LLP, Zirakpur',
      period: 'Dec 2024 – Aug 2025',
      bullets: [
        'Led Angular/TypeScript delivery for Datanyx — improved stability, UI performance & component velocity.',
        'Built Configural AI hospital appointment & treatment tracking UI with REST API integration.',
        'Shipped production React/Angular modules with accessibility & cross-browser reliability.',
      ],
      tags: ['Angular', 'TypeScript', 'React', 'REST APIs', 'Design Systems'],
    },
  },
  {
    id: 'tayana',
    chapter: 5,
    pos: { x: 2880, y: 1100 },
    icon: '🤖',
    color: '#ffcf3f',
    title: 'Present Day',
    place: 'Tayana Solutions, Bhopal',
    npc: 'Director Mehra',
    npcRole: 'AI Strategy Director',
    coins: 350,
    current: true,
    dialogue: [
      'And here he is now — our AI Automation Consultant since Feb 2026. Current role!',
      'He architected lead-intelligence systems that cut manual prospecting effort by 70%.',
      'AI voice calling agents, LinkedIn automation, Codex/MCP chat-triggered workflows — Rishi builds it all.',
    ],
    details: {
      kind: 'job',
      role: 'AI Automation Consultant',
      org: 'Tayana Solutions, Bhopal',
      period: 'Feb 2026 – Present',
      badge: 'CURRENT',
      bullets: [
        'Architected lead-intelligence systems (scraping + AI validation + n8n + OpenAI + CRM) — cut manual prospecting 70%.',
        'Designed LinkedIn automation with AI-personalized messaging, response triggers & follow-up logic.',
        'Built AI voice calling agents for human-like sales & academy outreach.',
        'Engineered Codex/MCP skills so non-technical users trigger multi-step workflows via chat.',
        'Manages CRM automation, data hygiene, lead tracking & no-code training.',
      ],
      tags: ['n8n', 'OpenAI API', 'AI Agents', 'Voice AI', 'MCP', 'CRM'],
    },
  },
  {
    id: 'projects',
    chapter: 6,
    pos: { x: 3380, y: 640 },
    icon: '🚀',
    color: '#ff6b9d',
    title: 'The Build Garage',
    place: 'Project Garage',
    npc: 'Builder Tara',
    npcRole: 'Project Showrunner',
    coins: 300,
    dialogue: [
      'Welcome to the garage where Rishi’s flagship builds live!',
      'An AI LinkedIn outreach platform, a Codex/MCP skill builder, and a full lead-intelligence system.',
      'Each one turns hours of manual work into automated, reliable flows.',
    ],
    details: {
      kind: 'projects',
      projectList: [
        {
          name: 'AI-Powered LinkedIn Outreach Platform',
          desc: 'n8n/OpenAI engine generating contextual replies, qualification logic, follow-up scheduling & response-triggered workflows. Tuned brand voice, SDR handoffs & lead scoring.',
          tags: ['n8n', 'OpenAI', 'CRM'],
        },
        {
          name: 'Codex / MCP AI Skill Builder',
          desc: 'Reusable Codex/MCP skills for outreach, CRM updates & follow-up — letting non-technical teams run complex automations through chat.',
          tags: ['Codex', 'MCP', 'OpenAI'],
        },
        {
          name: 'Lead Intelligence System',
          desc: 'Scraping → AI validation → enrichment → automated CRM injection. Reduced manual prospecting by 70%.',
          tags: ['Python', 'Selenium', 'n8n'],
        },
      ],
    },
  },
  {
    id: 'skills',
    chapter: 7,
    pos: { x: 3560, y: 1500 },
    icon: '🧠',
    color: '#36e0b0',
    title: 'The Toolsmith',
    place: 'Skills Workshop',
    npc: 'Smith Iyer',
    npcRole: 'Master Toolsmith',
    coins: 300,
    dialogue: [
      'Every hero needs a toolkit — and Rishi’s is stacked.',
      'Automation, AI/LLMs, systems and full web/cloud — he wields them all.',
      'Take a look at the arsenal below.',
    ],
    details: {
      kind: 'skills',
      groups: [
        { label: 'Automation', items: ['n8n', 'Make.com', 'Zapier', 'No-Code', 'Workflow Orchestration', 'BPA'] },
        { label: 'AI / LLMs', items: ['OpenAI API', 'AI Agents', 'AI Voice Agents', 'Prompt Engineering', 'LangChain', 'MCP'] },
        { label: 'Systems & Data', items: ['Process Mapping', 'Data Hygiene', 'Web Scraping', 'REST APIs', 'Python', 'Selenium'] },
        { label: 'Web & Cloud', items: ['React', 'Angular', 'TypeScript', 'SQL', 'MongoDB', 'AWS', 'GCP', 'Cloudflare'] },
      ],
    },
  },
  {
    id: 'contact',
    chapter: 8,
    pos: { x: 3960, y: 1050 },
    icon: '📬',
    color: '#6fc3ff',
    title: 'Journey’s End',
    place: 'Contact Hub',
    npc: 'Riya',
    npcRole: 'Connect Desk',
    coins: 400,
    dialogue: [
      'You made it to the end of the road — nice driving! 🏁',
      'Loved Rishi’s journey? Let’s build something together.',
      'Reach out any time — he replies within 24 hours.',
    ],
    details: {
      kind: 'contact',
      summary: 'Open to consulting & full-time AI automation roles.',
      contacts: [
        { type: 'tel', label: 'Call', value: hero.phone },
        { type: 'mailto', label: 'Email', value: hero.email },
        { type: 'link', label: 'LinkedIn', value: 'https://www.linkedin.com/' },
      ],
    },
  },
]

export const TOTAL_STATIONS = stations.length
export const getStation = (id) => stations.find((s) => s.id === id)
