/* ──────────────────────────────────────────────────────────────────────────
   All portfolio content lives here. Edit this file to update the site.
   A project link left as undefined simply hides that button.
   ────────────────────────────────────────────────────────────────────────── */

export const CV_URL = '/images/U.T.A Perera CV.pdf';

export const profile = {
  name: 'Tharindu Perera',
  shortName: 'Tharindu',
  initials: 'TP',
  roles: ['Software Engineer', 'Data Scientist', 'Full-Stack Developer', 'ML Engineer'],
  headline: 'I build intelligent, production-ready web applications.',
  summary:
    'Computer Science undergraduate specialising in Data Science at the University of Kelaniya, with six months of industry experience as a software engineering intern. I work across full-stack web development, machine learning, time-series forecasting and data analytics.',
  location: 'Rathmalana, Colombo, Sri Lanka',
  email: 'akashperera820@gmail.com',
  phone: '+94 71 778 7530',
  available: true,
};

export const socials = {
  github: 'https://github.com/Tharinduakash',
  linkedin: 'https://www.linkedin.com/in/tharinduakash/',
  email: `mailto:${profile.email}`,
  whatsapp: 'https://wa.me/94717787530',
  youtube: 'https://www.youtube.com/@Tra_vel_Buddies_Adventure_LK',
  fiverr: 'https://www.fiverr.com/akashperera820/portfolio',
};

export const stats = [
  { value: 6, suffix: '', label: 'Months industry experience' },
  { value: 10, suffix: '+', label: 'Projects shipped' },
  { value: 3, suffix: '', label: 'Live client websites' },
  { value: 1, suffix: '', label: 'IEEE-published research paper' },
];

/* ─── Projects ──────────────────────────────────────────────────────────── */

export type ProjectCategory = 'Web' | 'AI & Research' | 'Data';

export interface Project {
  id: string;
  title: string;
  kicker: string; // short label above the title
  description: string;
  highlights: string[];
  tech: string[];
  category: ProjectCategory;
  status: 'Live' | 'Research' | 'Published' | 'Completed' | 'In progress';
  client?: boolean;
  demo?: string;
  repo?: string;
  /** Two colours used for the generated project cover. */
  palette: [string, string];
  /** Glyph shown on the generated cover. */
  glyph: 'hotel' | 'villa' | 'book' | 'compass' | 'chart' | 'pill' | 'database' | 'plane';
}

export const projects: Project[] = [
  {
    id: 'hybrid-ai-stock',
    title: 'Hybrid AI Framework for Global Stock Market Prediction',
    kicker: 'Final-year research',
    description:
      'A hybrid framework that combines time-series forecasting with Large Language Models and NLP sentiment analysis of financial news and social media to predict global stock market trends.',
    highlights: [
      'ARIMA / SARIMAX baselines fused with LLM-driven sentiment signals',
      'NLP pipeline over financial news and social media',
      'Interactive Streamlit dashboard with live predictions and model metrics',
    ],
    tech: ['Python', 'ARIMA', 'SARIMAX', 'XGBoost', 'Random Forest', 'LLMs', 'NLP', 'Streamlit'],
    category: 'AI & Research',
    status: 'Research',
    repo: 'https://github.com/Tharinduakash/Final-Year-Research-Project',
    palette: ['#7c6cff', '#22d3ee'],
    glyph: 'chart',
  },
  {
    id: 'villa-i-beach-hotel',
    title: 'Villa I Beach Hotel',
    kicker: 'Client project · Hospitality',
    description:
      'A full production website for a beachfront hotel in Mount Lavinia, Colombo — dynamic room showcases, a booking-inquiry system and an admin panel the owners use to manage content.',
    highlights: [
      'Dynamic room showcase with galleries',
      'Booking inquiry flow',
      'Admin management panel',
    ],
    tech: ['Next.js', 'React', 'Tailwind CSS', 'PostgreSQL'],
    category: 'Web',
    status: 'Live',
    client: true,
    demo: 'https://www.villaibeachhotel.com/',
    repo: undefined, // TODO: add GitHub URL
    palette: ['#0ea5e9', '#f59e0b'],
    glyph: 'hotel',
  },
  {
    id: 'villa-i',
    title: 'Villa I Website',
    kicker: 'Client project · Hospitality',
    description:
      'A modern, responsive website for Villa I presenting the property, its rooms and amenities, with an enquiry flow that turns visitors into direct bookings.',
    highlights: [
      'Responsive, image-led property showcase',
      'Direct enquiry and contact flow',
      'SEO-friendly, fast-loading pages',
    ],
    tech: ['Next.js', 'React', 'Tailwind CSS'],
    category: 'Web',
    status: 'Live',
    client: true,
    demo: 'https://www.villaimountlavinia.com/',
    repo: undefined, // TODO: add GitHub URL
    palette: ['#10b981', '#0ea5e9'],
    glyph: 'villa',
  },
  {
    id: 'travel-buddies',
    title: 'Travel Buddies Adventure.lk',
    kicker: 'Full-stack business platform',
    description:
      'The official platform for Travel Buddies Adventure — tour packages, travel gear, blogs, booking inquiries and destination showcases promoting Sri Lankan tourism.',
    highlights: [
      'Server-side rendering and dynamic routing for SEO',
      'Neon (serverless Postgres) data layer',
      'Tour packages, gear store and travel blog',
    ],
    tech: ['Next.js', 'React', 'Neon Postgres', 'Tailwind CSS', 'shadcn/ui'],
    category: 'Web',
    status: 'Live',
    demo: 'https://www.travelbuddiesadventure.lk/',
    repo: undefined, // TODO: add GitHub URL
    palette: ['#f97316', '#ec4899'],
    glyph: 'compass',
  },
  {
    id: 'study-help',
    title: 'Study Help',
    kicker: 'Business website · Services',
    description:
      'The website for Study Help — a team that brings academic support, technology and creative production under one roof. Presents their services and portfolio, and turns visitors into enquiries with a quote request flow.',
    highlights: [
      'Service catalogue across academic, technical and creative work',
      'Portfolio showcase and "Get a Quote" lead capture',
      'Responsive, conversion-focused landing page',
    ],
    tech: ['Next.js', 'React', 'Tailwind CSS'],
    category: 'Web',
    status: 'Live',
    client: true,
    demo: 'https://www.studyhelp.lk/',
    repo: undefined, // TODO: add GitHub URL
    palette: ['#8b5cf6', '#ec4899'],
    glyph: 'book',
  },
];

export const otherProjects: Project[] = [
  {
    id: 'drug-sales',
    title: 'Medical Drug Sales Prediction',
    kicker: 'Group research · IEEE',
    description:
      'Group research project forecasting drug sales for regions of Sri Lanka with ARIMA and SARIMAX on real-world data, deployed as a public website. Presented at the International Research Conference (SCSE) 2025 and published by IEEE.',
    highlights: [],
    tech: ['Python', 'ARIMA', 'SARIMAX', 'Flask'],
    category: 'AI & Research',
    status: 'Published',
    repo: 'https://github.com/Tharinduakash/Pharamsectual_sales_prediction',
    palette: ['#22d3ee', '#7c6cff'],
    glyph: 'pill',
  },
  {
    id: 'warehouse-powerbi',
    title: 'Warehouse & Power BI Analytics',
    kicker: 'Data engineering',
    description:
      'Snowflake and Databricks pipelines over historical sales data feeding ML forecasts, visualised in an interactive Power BI dashboard.',
    highlights: [],
    tech: ['Snowflake', 'Databricks', 'Power BI', 'Python'],
    category: 'Data',
    status: 'Completed',
    repo: 'https://github.com/Tharinduakash/Snowflake-warehouse-Predictions',
    palette: ['#0ea5e9', '#22d3ee'],
    glyph: 'database',
  },
  {
    id: 'travel-lunatics',
    title: 'Travel Lunatics',
    kicker: 'Client project · Travel',
    description:
      'A travel platform showcasing destinations, hotels and experiences with an interactive, responsive UI built to drive tourism discovery.',
    highlights: [],
    tech: ['Next.js', 'React', 'Tailwind CSS'],
    category: 'Web',
    status: 'Live',
    client: true,
    repo: 'https://github.com/Tharinduakash/Travel-Lunatics-Web-Application',
    palette: ['#f59e0b', '#ef4444'],
    glyph: 'plane',
  },
];

/* ─── Experience & education ───────────────────────────────────────────── */

export const experience = [
  {
    role: 'Intern Software Engineer — Frontend',
    org: 'Un4cus (Pvt) Ltd',
    period: '6 months',
    type: 'Internship',
    summary:
      'Frontend engineer on an AI-integrated Point of Sale system built with modern web technologies.',
    points: [
      'Built responsive, dynamic UI components with Next.js and React',
      'Integrated the frontend with backend APIs for real-time POS operations',
      'Collaborated on a scalable system architecture for business use',
      'Improved UX and performance through optimised frontend logic',
      'Contributed to AI-integrated features for smart business operations',
    ],
    tech: ['Next.js', 'React', 'REST APIs'],
  },
  {
    role: 'Undergraduate Researcher',
    org: 'University of Kelaniya',
    period: '2025 — 2026',
    type: 'Research',
    summary:
      'Research in predictive analytics and time-series forecasting, from a published group paper to the final-year thesis.',
    points: [
      'Medical Drug Sales Prediction (group research) — presented at SCSE 2025 and published by IEEE',
      'Hybrid AI framework combining ARIMA/SARIMAX with LLM sentiment analysis',
      'Built public web apps to present model predictions',
    ],
    tech: ['Python', 'ARIMA', 'SARIMAX', 'LLMs', 'NLP'],
  },
  {
    role: 'Freelance Web Developer',
    org: 'Client projects',
    period: '2024 — Present',
    type: 'Freelance',
    summary:
      'Designing and delivering production websites for hospitality and travel businesses in Sri Lanka.',
    points: [
      'Villa I Beach Hotel, Villa I, Travel Buddies and Travel Lunatics',
      'Booking-inquiry systems and admin panels for non-technical owners',
      'SEO-focused, server-rendered Next.js builds',
    ],
    tech: ['Next.js', 'React', 'Postgres', 'Tailwind CSS'],
  },
];

export const education = [
  {
    title: 'B.Sc. (Hons) in Computer Science — Data Science',
    org: 'University of Kelaniya, Sri Lanka',
    period: '2022 — 2026',
  },
  {
    title: 'G.C.E. Advanced Level — Physical Science',
    org: 'Mahanama College, Colombo 3',
    period: '2020',
    note: 'Combined Mathematics, Physics, Chemistry',
  },
];

export const certifications = [
  { title: 'AWS Certified Data Engineer — Associate', issuer: 'Amazon Web Services', status: 'In progress' },
  { title: 'Guide to Power BI for Data Analysts', issuer: 'Microsoft Press', status: 'Completed' },
  { title: 'Sri Lanka Computer Competency Licence (SLCCL)', issuer: 'NAITA', status: 'July 2020' },
];

/* ─── Skills ───────────────────────────────────────────────────────────── */

export const skillGroups = [
  {
    id: 'web',
    label: 'Web Development',
    blurb: 'Fast, accessible, SEO-friendly interfaces and APIs.',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', '.NET', 'Flask'],
  },
  {
    id: 'ai',
    label: 'Data Science & AI',
    blurb: 'From baseline statistics to LLM-powered pipelines.',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'ARIMA / SARIMAX',
      'Predictive Modeling',
      'Feature Engineering',
      'LangChain',
      'LLMs',
      'Data Mining',
    ],
  },
  {
    id: 'libs',
    label: 'Libraries & Frameworks',
    blurb: 'The Python data stack I use day to day.',
    skills: ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'Keras', 'PyTorch', 'Seaborn'],
  },
  {
    id: 'data',
    label: 'Databases & Data Engineering',
    blurb: 'Relational, document and cloud warehouses.',
    skills: ['PostgreSQL', 'MySQL', 'Oracle', 'MongoDB', 'Neon', 'Supabase', 'Snowflake', 'Databricks'],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    blurb: 'Shipping, testing and visualising.',
    skills: ['Git & GitHub', 'Docker', 'Power BI', 'Postman', 'Swagger', 'Jupyter', 'Google Colab', 'Streamlit', 'VS Code'],
  },
  {
    id: 'lang',
    label: 'Languages & Foundations',
    blurb: 'Solid CS and statistics fundamentals.',
    skills: ['Python', 'Java', 'C', 'C#', 'R', 'OOP', 'Data Structures & Algorithms', 'Statistics', 'Time Series'],
  },
];

export const marqueeTech = [
  'Python',
  'Next.js',
  'React',
  'TypeScript',
  'PostgreSQL',
  'TensorFlow',
  'PyTorch',
  'LangChain',
  'Snowflake',
  'Power BI',
  'Docker',
  'Scikit-learn',
  'Tailwind CSS',
  'Flask',
];
