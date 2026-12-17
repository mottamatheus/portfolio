/** Single place for copy and links that appear across the page. */
export const site = {
  name: { first: 'Matheus', last: 'Motta' },
  title: 'Matheus Motta — Senior Frontend Engineer',
  description:
    "Senior Frontend Engineer building AI-native products with React, TypeScript and Next.js. 7 years shipping interfaces for a bank, Brazil's biggest newsroom and an AI sales platform.",
  issue: 'Vol. 06 — Index 2026',
  status: 'Open to senior roles',
  role: 'Senior Frontend Engineer · AI products',
  facts: [
    { label: 'Experience', value: '7 years' },
    { label: 'Based in', value: 'Porto Alegre · Remote' },
    { label: 'Stack', value: 'React · TS · Next.js · LLMs' },
    { label: 'Languages', value: 'PT · EN · ES' },
  ],
  // TODO(open question): confirm the public email before launch.
  email: 'matheusmottaq@gmail.com',
  links: {
    linkedin: 'https://linkedin.com/in/motta-matheus',
    github: 'https://github.com/mottamatheus',
    cv: '/cv.pdf',
  },
  skills: [
    'LLM features',
    'AI agents',
    'Voice & TTS',
    'State machines',
    'Design systems',
    'Analytics',
    'Billing',
    'Micro-frontends',
    'Accessibility',
    'A/B tests',
    'Claude Code',
  ],
} as const;

export type Role = { company: string; title: string; period: string; summary: string };

// TODO(Matheus): confirm titles and dates; add your years at Agi.
export const experience: Role[] = [
  {
    company: 'Aura',
    title: 'Senior Software Engineer',
    period: '2026 — now',
    summary: 'Building an AI-native sales platform. Shipped LLM-powered onboarding with AI profile extraction, AI call analysis across the sales funnel, and an AI assistant grounded in company analytics — plus state machines, Stripe checkout and A/B experiments. Remote.',
  },
  {
    company: 'Globo',
    title: 'Frontend Engineer',
    period: '2022 — 2026',
    summary: 'Built the multi-tenant CMS/CMA platform used by 80+ teams to run 400+ apps, plus micro-frontends serving 1,000+ daily clients.',
  },
  {
    company: 'Agi',
    title: 'Frontend Engineer',
    period: 'Before 2022',
    summary: 'Interfaces for a Brazilian digital bank.',
  },
];

export type AiItem = { eyebrow: string; title: string; summary: string; stack: string };

// TODO(Matheus): confirm both side projects are ready to show.
export const aiWork: AiItem[] = [
  {
    eyebrow: 'Aura · In production',
    title: 'AI-native sales platform',
    summary: 'LLM features shipped to real customers: AI profile extraction in onboarding, AI analysis of sales calls, and an assistant that answers questions from live funnel data.',
    stack: 'LLMs · React · TypeScript',
  },
  {
    eyebrow: 'Side project · Voice',
    title: 'PT-BR audiobook generator',
    summary: 'Narrated Brazilian Portuguese audiobooks with cloned voices. Benchmarked Chatterbox and XTTS-v2 for PT-BR quality.',
    stack: 'TTS · Voice cloning · Next.js · FastAPI · Docker',
  },
  {
    eyebrow: 'Side project · Video',
    title: 'Generative video pipeline',
    summary: 'Voice cloning plus animated video from open-source models: image and voice run locally, video renders on cloud GPUs.',
    stack: 'Open-source models · RunPod',
  },
  {
    eyebrow: 'How I work',
    title: 'Agentic engineering',
    summary: 'I ship with Claude Code: AGENTS.md steering files, test-first feedback loops and background agents. This site was built that way.',
    stack: 'Claude Code · TDD',
  },
];

export type Stat = { value: string; label: string; filled?: boolean };

// TODO(open question): verify each number before launch.
export const stats: Stat[] = [
  { value: '400+', label: 'apps on the CMS I built at Globo' },
  { value: '80+', label: 'teams using it every day' },
  { value: '66%', label: 'faster CI', filled: true },
  { value: '42', label: 'failed payments recovered' },
];
