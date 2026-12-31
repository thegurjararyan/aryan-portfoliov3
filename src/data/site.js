import { assetUrl } from '../lib/assetUrl';

export const site = {
  name: 'Aryan Chaudhary',
  email: 'thegurjararyan@gmail.com',
  location: 'Gurugram, IN',
  timezone: 'Asia/Kolkata',
  resume: assetUrl('resume.pdf'),
  archives: 'https://aryanarchives.vercel.app',
};

export const socials = [
  { name: 'GitHub', href: 'https://github.com/thegurjararyan' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/thegurjararyan' },
  { name: 'X', href: 'https://x.com/thegurjararyan' },
  { name: 'Instagram', href: 'https://instagram.com/thegurjararyan' },
  { name: 'Telegram', href: 'https://t.me/thegurjararyan' },
];

export const navLinks = [
  { label: 'Index', href: '#top', image: assetUrl('hero-portrait.jpg') },
  { label: 'Triad', href: '#triad', image: assetUrl('avatar-large.png') },
  { label: 'Work', href: '#work', image: assetUrl('project-job-tracker.jpg') },
  { label: 'Practice', href: '#practice', image: assetUrl('project-trust.png') },
  { label: 'Mind Garden', href: '#garden', image: assetUrl('archives-preview.jpg') },
  { label: 'Contact', href: '#contact', image: assetUrl('springer-cover.jpg') },
];

export const triad = [
  {
    word: 'Poet',
    color: 'var(--color-ember)',
    index: '01',
    line: 'Words first, then code.',
    body: 'I write — poems in Hindi and English, essays on consciousness and AI. Writing is how I debug my own thinking before I touch a keyboard.',
    tags: ['Poetry', 'Essays', 'Philosophy'],
  },
  {
    word: 'Builder',
    color: 'var(--color-saffron)',
    index: '02',
    line: 'Production systems, not demos.',
    body: 'Flask APIs in Docker on AWS, a festival platform for 5,000+ concurrent users, LLM automations that save hours every week. I ship things people actually lean on.',
    tags: ['Python', 'APIs', 'Cloud', 'LLMs'],
  },
  {
    word: 'Observer',
    color: 'var(--color-glacier)',
    index: '03',
    line: 'I study the AI inside the systems.',
    body: 'At Accenture I trace production failures to their root cause. With models, I evaluate, probe and write clear post-mortems. Watching closely is a craft.',
    tags: ['RCA', 'Evaluation', 'Observability'],
  },
];

export const experience = [
  {
    role: 'Associate Software Engineer',
    org: 'Accenture',
    client: 'Global financial services client',
    period: 'Aug 2026 — Now',
    place: 'Gurugram',
    points: [
      'Debug production failures with Splunk, Grafana, Dremio and job logs — traced to root cause.',
      'Write RCAs that help developers ship fixes faster; document recurring issues for the team.',
      'Monitor and rerun pipelines across Autosys, Maestro and Airflow within SLA.',
    ],
  },
  {
    role: 'Backend, Security & Deployment',
    org: 'Gurjar Art & Culture Trust',
    client: 'Team of 3',
    period: '2025',
    place: 'Remote',
    points: [
      'Engineered a backend for 5,000+ concurrent users and 2,000+ pass registrations with zero downtime.',
      'Led incident response on a phishing breach — found the vulnerability, restored, hardened.',
    ],
  },
  {
    role: 'Researcher (Co-author)',
    org: 'Springer Nature · ICRIC',
    client: 'CCIS Vol. 2267',
    period: '2023 — 24',
    place: 'Dehradun',
    points: ['Deep learning for plant-disease diagnosis — 99.8% accuracy, deployed as a REST API.'],
  },
];

export const skills = [
  ['Python', 'SQL', 'JavaScript', 'C++', 'Flask', 'REST APIs', 'PostgreSQL', 'MySQL', 'MongoDB', 'Oracle SQL'],
  ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Helm', 'GitHub Actions', 'Argo CD', 'Linux'],
  ['LangChain', 'RAG', 'FAISS', 'HuggingFace', 'TensorFlow', 'LLM APIs', 'Incident Response', 'Root Cause Analysis'],
];
