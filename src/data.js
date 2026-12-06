// All resume content lives here. Edit this file to update the site.
export const profile = {
  name: 'Sonal Sabu Thattil',
  first: 'Sonal',
  last: 'Sabu Thattil',
  role: 'Junior AI/ML Engineer',
  company: 'Tata Consultancy Services',
  location: 'Angamaly, Kerala, India',
  email: 'sonalsabu245@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sonal-sabu-thattil-99a71921b/',
  github: 'https://github.com/PK240601',
  status: 'Open to LLM engineering & agentic AI roles',
  credential: 'Claude Certified Architect – Professional',
  rotating: ['agentic workflows', 'tool-calling agents', 'RAG pipelines', 'prompt evals', 'production LLM apps'],
  summary:
    "Junior AI/ML Engineer at Tata Consultancy Services building agentic AI solutions. I focus on LLM engineering: agentic workflows, prompt design and getting models into production. I hold 6 cloud and AI certifications across AWS, Microsoft Azure and Anthropic, including Claude Certified Architect – Professional.",
}

export const stats = [
  { value: 6, label: 'Cloud & AI certifications' },
  { value: 3, label: 'Platforms: AWS, Azure, Anthropic' },
  { value: 2, label: 'LLM projects shipped' },
  { value: 2026, label: 'Joined TCS, February', plain: true },
]

export const experience = [
  {
    title: 'Junior AI/ML Engineer',
    org: 'Tata Consultancy Services',
    when: 'Feb 2026 – Present',
    points: [
      "Build agentic AI solutions on TCS's internal AI/LLM engineering track, using LLM APIs with tool-calling workflows.",
      'Write and test prompts and evaluation sets to make LLM outputs more reliable for enterprise use cases.',
      'Work with senior engineers to integrate LLM services into existing client applications on AWS.',
    ],
    tags: ['LLM APIs', 'Tool calling', 'Prompt evals', 'AWS'],
  },
]

export const projects = [
  {
    name: 'Agentic Research Assistant',
    blurb: 'An agent that plans search queries, reads sources and writes cited summaries for a research question.',
    stack: ['Python', 'Claude API · tool use', 'Web search'],
    points: [
      'Plans search queries, reads sources and writes cited summaries for a research question.',
      'Tool-calling loop with retries and structured JSON output for downstream use.',
    ],
    flow: ['Question', 'Plan', 'Search', 'Read', 'Cite'],
    href: 'https://github.com/PK240601',
    hue: 'violet',
  },
  {
    name: 'RAG Document Q&A',
    blurb: 'Ask questions over uploaded PDFs and get answers that cite the page they came from.',
    stack: ['Python', 'OpenAI embeddings + chat', 'FAISS', 'Streamlit'],
    points: [
      'Answers questions over uploaded PDFs, citing the page each answer came from.',
      'Chunking and retrieval tuned for long technical documents, with a simple web UI.',
    ],
    flow: ['PDF', 'Chunk', 'Embed', 'FAISS', 'Answer'],
    href: 'https://github.com/PK240601',
    hue: 'cyan',
  },
]

export const skills = [
  { group: 'LLM APIs', icon: 'sparkles', items: ['Claude API', 'OpenAI API'] },
  { group: 'Cloud & AI platforms', icon: 'cloud', items: ['AWS', 'Microsoft Azure AI'] },
  { group: 'Languages & frameworks', icon: 'code', items: ['Python', 'LangChain', 'FastAPI', 'FAISS', 'Streamlit'] },
  { group: 'Dev tools', icon: 'wrench', items: ['Google Antigravity', 'Git', 'VS Code'] },
]

export const certifications = [
  { name: 'Claude Certified Architect – Professional', issuer: 'Anthropic', level: 'Professional', done: true, featured: true },
  { name: 'Claude Certified Developer – Foundations', issuer: 'Anthropic', code: 'CCDV-F', done: true },
  { name: 'Claude Certified Associate – Foundations', issuer: 'Anthropic', done: true },
  { name: 'AWS Certified AI Practitioner', issuer: 'AWS', done: true },
  { name: 'AWS Certified Cloud Practitioner', issuer: 'AWS', done: true },
  { name: 'AI-901: Azure AI Fundamentals', issuer: 'Microsoft', done: true },
]

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  school: 'Federal Institute of Science and Technology (FISAT), Angamaly',
  year: '2025',
  grade: 'CGPA 7.19 / 10',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certs' },
  { id: 'contact', label: 'Contact' },
]
