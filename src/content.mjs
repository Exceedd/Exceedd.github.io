// All site copy lives here. Edit this file, then run `npm run build`.
// Wrap a word in *asterisks* to set it in italic serif.

export const site = {
  name: 'Kaustubh Phaltankar',
  url: 'https://exceedd.github.io/',
  title: 'Kaustubh Phaltankar',
  description:
    'Kaustubh Phaltankar builds AI systems and researches markets. AI Engineer Intern at Showpad, Mechanical Engineering with a Finance minor at BITS Pilani, Goa, and author of The Money Trail.',
  email: 'f20231085@goa.bits-pilani.ac.in',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kaustubh-phaltankar-3123ab146/' },
    { label: 'GitHub', href: 'https://github.com/Exceedd' },
  ],
};

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'interests', label: 'Interests' },
  { id: 'writing', label: 'Writing' },
  { id: 'now', label: 'Now' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  kicker: 'Kaustubh Phaltankar',
  headline: 'A curious builder, working where *AI* meets *markets*.',
  aside:
    'I study Mechanical Engineering with a minor in Finance at BITS Pilani, Goa. I build AI systems, research trading signals, and write about money every Thursday.',
  facts: [
    { k: 'Now', v: 'AI Engineer Intern, Showpad' },
    { k: 'Studying', v: 'BITS Pilani, Goa · 2027' },
    { k: 'Writing', v: 'The Money Trail, weekly' },
  ],
};

export const about = {
  title: 'Engineering by training. *AI and markets* by practice.',
  paragraphs: [
    'I’m studying for a B.E. in Mechanical Engineering with a minor in Finance at BITS Pilani’s Goa campus, and expect to graduate in 2027.',
    'Since July 2026 I’ve been an AI Engineer Intern at *Showpad* in Pune. I built the backend for a WhatsApp voice debrief: a seller talks through a meeting, and the system turns it into a structured summary that is saved only after they confirm it.',
    'Before that I co-founded *Exceedd*, a financial-markets startup, ran the ₹2 Cr+ budget for Quark, BITS Pilani’s tech fest, and began researching alpha signals with *WorldQuant*.',
  ],
  record: [
    { when: '2026 — now', role: 'AI Engineer Intern', org: 'Showpad, Pune' },
    { when: '2026 — now', role: 'Volunteer Developer', org: 'Exit International' },
    { when: '2025 — 2026', role: 'Finance Head', org: 'Quark’26, BITS Pilani' },
    { when: '2025', role: 'Data & Outreach Volunteer', org: 'Kotak Education Foundation' },
    { when: '2024 — now', role: 'Research Consultant', org: 'WorldQuant' },
    { when: '2023 — 2024', role: 'Co-founder', org: 'Exceedd' },
  ],
};

export const projects = {
  title: 'Two things I’ve *made*.',
  shelf: {
    kind: 'Personal product · Founder & product manager',
    name: 'Shelf',
    summary:
      'An AI-powered knowledge base for the things you save. Share a reel, post or video and Shelf returns a transcript, summary, entities, topics and insights, then makes all of it searchable and askable.',
    details: [
      'Keyword and semantic search, merged with reciprocal rank fusion',
      'One structured model call per item for summary, entities and topics',
      'Captures only the link you share. No scraping.',
    ],
    stages: ['Extracting', 'Transcribing', 'Analysing', 'Embedding', 'Done'],
    stack: ['Next.js', 'SQLite', 'Gemini', 'yt-dlp'],
  },
  moneyTrail: {
    kind: 'Newsletter · Author',
    name: 'The Money Trail',
    summary: 'A weekly deep dive into one finance topic, published every Thursday.',
    stats: [
      { n: '30+', l: 'articles' },
      { n: '1,000+', l: 'monthly readers' },
    ],
  },
};

export const interests = {
  title: 'What keeps me *curious*.',
  items: [
    { name: 'Why prices move', text: 'I’ve traded markets, run operations for a live ₹80L fund, and ranked Top 20 regionally in WorldQuant’s alpha competition.' },
    { name: 'Machines that listen', text: 'Real-time voice pipelines at Showpad, and an interview agent at Exit International designed around consent and human review.' },
    { name: 'Finding things again', text: 'Shelf turns saved reels and videos into a library you can search and question.' },
    { name: 'Numbers that hold up', text: 'A state silver medal at the International Mathematics Olympiad, and backtests that include trading costs.' },
    { name: 'Running things', text: 'A 150-person team, 30+ sponsors and 6,000+ participants as Finance Head of Quark’26.' },
  ],
};

export const writing = {
  title: 'I write about money, *every Thursday*.',
  intro: 'The Money Trail is where I work through one finance topic each week, in plain language.',
  issues: 30,
  caption: 'Each mark is one Thursday issue. 30 and counting.',
};

export const now = {
  title: 'What I’m doing *now*.',
  updated: 'December 2026',
  items: [
    { k: 'Work', v: 'Wrapping up my AI engineering internship at Showpad (July to December 2026).' },
    { k: 'Volunteering', v: 'Building a conversational interview agent with Exit International.' },
    { k: 'Research', v: 'Developing alpha signals as a WorldQuant Research Consultant.' },
    { k: 'Study', v: 'B.E. at BITS Pilani, Goa, expected 2027.' },
    { k: 'Writing', v: 'The Money Trail, every Thursday.' },
  ],
};

export const contact = {
  title: 'Say *hello*.',
  text: 'Reach me by email, or find me on LinkedIn and GitHub.',
};
