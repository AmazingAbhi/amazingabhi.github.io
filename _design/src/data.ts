/**
 * All site content in one place. Edit here, not in the sections.
 */

export const identity = {
  name: 'Abhishek Gupta',
  role: 'Quantitative Trading & Analytics Consultant',
  summary:
    'I build the systems behind systematic trading — options and volatility strategies, automated execution, and the machine learning that keeps them honest.',
  location: 'New Delhi, India',
  timezone: 'IST · UTC+05:30',
};

export const credentials = {
  sebi: {
    label: 'SEBI Investment Adviser',
    number: 'INA000022002',
    body: 'Securities and Exchange Board of India',
  },
};

export const links = {
  mailto: 'mailto:abhi555shek@gmail.com',
  email: 'abhi555shek@gmail.com',
  calendly: 'https://calendly.com/abhi555shek',
  github: 'https://github.com/AmazingAbhi',
  linkedin: 'https://www.linkedin.com/in/abhishek-gupta-89102656/',
  medium: 'https://medium.com/@abhi555shek',
  resume: '/static/documents/resume/Abhishek%20Gupta%20Resume.pdf',
  site: 'https://amazingabhi.github.io/',
};

export type Fact = {label: string; value: string};

export const facts: Fact[] = [
  {label: 'Focus', value: 'Options, volatility, systematic execution'},
  {label: 'Methods', value: 'Greeks, Monte Carlo, time series, ML'},
  {label: 'Stack', value: 'Python, SQL, NumPy, pandas, scikit-learn'},
  {label: 'Registration', value: 'SEBI Investment Adviser · INA000022002'},
  {label: 'Based', value: 'New Delhi, India'},
];

export type Role = {
  period: string;
  title: string;
  company: string;
  place: string;
  summary: string;
  points?: string[];
};

export const roles: Role[] = [
  {
    period: 'Aug 2019 — Present',
    title: 'Independent Consultant',
    company: 'Quantitative Trading & Analytics',
    place: 'New Delhi, India',
    summary:
      'Strategy research, production systems and model deployment for trading and analytics teams.',
    points: [
      'Developed and deployed a high-frequency options strategy built on greeks and implied volatility.',
      'Built a fully automated trading system with broker integration, from market data ingestion to order decisions.',
      'Advise clients on ML and deep learning deployment for time-series prediction, and train their teams to run it.',
    ],
  },
  {
    period: 'Jan 2018 — Aug 2019',
    title: 'Senior Research Analyst',
    company: 'CRISIL Global Research & Analytics',
    place: 'Wroclaw, Poland',
    summary:
      'Counterparty credit risk: Strategic Expected Positive Exposure for the Internal Model Method.',
    points: [
      'Advised a client on ML model implementation and validation for the move from historical valuation to forward-looking models.',
      'Modelled CVA exposure using PD, LGD and exposure models, with Monte Carlo simulation tooling.',
      'Verified data and model integrity with statistical techniques across FX forwards and interest rate swaps.',
    ],
  },
  {
    period: 'Apr 2014 — Jan 2018',
    title: 'Senior Analyst',
    company: 'The Royal Bank of Scotland',
    place: 'Gurgaon, India',
    summary: 'Wholesale credit risk modelling under Basel II — PD, LGD and the RWA that follows.',
    points: [
      'Credit risk modelling and statistical validation for RWA calculation across the wholesale book.',
      'Model fit assessment, documentation review and data quality verification.',
    ],
  },
  {
    period: 'Jul 2010 — Jul 2012',
    title: 'Software Engineer',
    company: 'Infosys Technologies',
    place: 'Pune, India',
    summary: 'C++ and Perl engineering, before the move into quantitative finance.',
  },
];

export type Study = {
  period: string;
  qualification: string;
  school: string;
  detail: string;
};

export const education: Study[] = [
  {
    period: '2016 — 2019',
    qualification: 'Master of Financial Engineering',
    school: 'WorldQuant University',
    detail: 'Los Angeles, USA',
  },
  {
    period: '2012 — 2014',
    qualification: 'MBA, Finance',
    school: 'Indian Institute of Technology, Delhi',
    detail: 'CGPA 8.1 · CAT 99.4 percentile',
  },
  {
    period: '2006 — 2010',
    qualification: 'B.Tech',
    school: 'Guru Gobind Singh Indraprastha University',
    detail: 'Delhi, India',
  },
  {
    period: 'Certification',
    qualification: 'SEBI Registered Investment Adviser',
    school: 'Securities and Exchange Board of India',
    detail: 'Registration no. INA000022002',
  },
  {
    period: 'Certification',
    qualification: 'FLIP — Financial & Capital Markets',
    school: 'Certified',
    detail: 'All India Rank 17',
  },
];

export type ProjectKind = 'options' | 'trading' | 'ml';
export type ProjectTrack = 'all' | ProjectKind;

export type Project = {
  id: string;
  year: string;
  kind: ProjectKind;
  track: string;
  title: string;
  summary: string;
  tech: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    id: 'osd',
    year: '2021',
    kind: 'options',
    track: 'Options & volatility',
    title: 'Option Strategy Development',
    summary:
      'A high-frequency options strategy developed, validated and deployed to production, with signals drawn from the greeks and the implied volatility surface.',
    tech: ['Python', 'SQL', 'PyCharm', 'Git'],
  },
  {
    id: 'bot',
    year: '2020',
    kind: 'trading',
    track: 'Trading systems',
    title: 'Algorithmic AI Trading Bot',
    summary:
      'A fully automated trading system with broker integration: market data pulled from APIs, analysed and sized in-process, then executed without a human in the loop.',
    tech: ['Python', 'pandas', 'NumPy', 'scikit-learn'],
    href: links.github,
  },
  {
    id: 'ml',
    year: '2020',
    kind: 'ml',
    track: 'Machine learning',
    title: 'ML Model Development & Deployment',
    summary:
      'An end-to-end model pipeline on statistical features, shipped through CI and DevOps, with scheduled retraining so predictions never drift far from the market.',
    tech: ['Python', 'SQL', 'scikit-learn', 'Power BI', 'Git'],
  },
];

export const projectTracks: {value: ProjectTrack; label: string}[] = [
  {value: 'all', label: 'All work'},
  {value: 'options', label: 'Options'},
  {value: 'trading', label: 'Trading systems'},
  {value: 'ml', label: 'Machine learning'},
];

export type Review = {
  client: string;
  month: string;
  year: string;
  project: string;
  quote: string;
};

/** Verbatim client reviews. Source of truth: docs/ClientReviews.docx (not published). */
export const reviews: Review[] = [
  {
    client: 'Aniruddha',
    month: 'October',
    year: '2026',
    project: 'Use of AI in trading',
    quote:
      'Abhishek provided an excellent consultation. He communicated clearly, explained everything in detail, and offered practical, solution-oriented guidance. The session was very helpful, and I had a great experience working with him. I highly recommend his consultation services to other clients!',
  },
  {
    client: 'Kevin',
    month: 'February',
    year: '2024',
    project: 'Deployment of AI Agent Swarm',
    quote:
      'Abi is just amazing. Works hard, tries to understand you root issue, makes adjustments when things need improvement. What can I say? It\u2019s been wonderful to work with you. Thank you sir!',
  },
  {
    client: 'Pedro',
    month: 'December',
    year: '2022',
    project: 'Development and Deployment of Machine learning model',
    quote:
      'abhishek is awesome! i initially hired him to build an ml model for predicting btc prices. he delivered great quality code and was always on time with his deliverables. i would gladly hire him again.',
  },
  {
    client: 'Pedro',
    month: 'October',
    year: '2021',
    project: 'Trading Methodologies Upgradation',
    quote:
      "Excellent Work, Great communication, 5-star perfect work like every time. He somehow finds ways to provide even better solutions than initially planned and that's the best part of availing his services",
  },
];
