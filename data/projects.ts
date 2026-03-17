export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  tech: string[];
  category: 'ai' | 'web' | 'data' | 'research';
  image: string;
  github?: string;
  demo?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'hybrid-ai-stock',
    title: 'Hybrid AI Stock Market Prediction',
    shortDescription: 'ML + LLM framework for stock price prediction',
    description: 'Advanced hybrid framework combining ARIMA time series models with LLM sentiment analysis for accurate stock market predictions.',
    tech: ['Python', 'ARIMA', 'XGBoost', 'NLP', 'Machine Learning'],
    category: 'ai',
    image: '/images/stock-prediction.jpg',
    github: 'https://github.com',
    demo: 'https://demo.com',
    featured: true,
  },
  {
    id: 'fake-news-detection',
    title: 'Fake News Detection System',
    shortDescription: 'NLP-powered misinformation classifier',
    description: 'Deep learning system using BERT and transformer models to detect and classify fake news with 94% accuracy.',
    tech: ['Python', 'BERT', 'Scikit-learn', 'TensorFlow', 'NLP'],
    category: 'ai',
    image: '/images/fake-news.jpg',
    github: 'https://github.com',
    featured: true,
  },
  {
    id: 'ecommerce-platform',
    title: 'Full-Stack E-commerce Platform',
    shortDescription: 'Modern React + Node.js shopping experience',
    description: 'Production-ready e-commerce platform with real-time inventory, payment integration, and advanced search capabilities.',
    tech: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Stripe'],
    category: 'web',
    image: '/images/ecommerce.jpg',
    github: 'https://github.com',
    demo: 'https://demo.com',
    featured: true,
  },
  {
    id: 'time-series-analysis',
    title: 'Advanced Time Series Analysis',
    shortDescription: 'Statistical forecasting with SARIMAX',
    description: 'Comprehensive time series analysis toolkit using SARIMAX, Prophet, and ensemble methods for demand forecasting.',
    tech: ['Python', 'Statsmodels', 'Prophet', 'Pandas', 'Matplotlib'],
    category: 'data',
    image: '/images/time-series.jpg',
    github: 'https://github.com',
    featured: false,
  },
  {
    id: 'nlp-sentiment',
    title: 'Real-time Sentiment Analysis',
    shortDescription: 'Social media sentiment tracking dashboard',
    description: 'Real-time sentiment analysis dashboard tracking social media conversations with live updates and trend visualization.',
    tech: ['Python', 'TextBlob', 'VADER', 'React', 'WebSocket'],
    category: 'web',
    image: '/images/sentiment.jpg',
    github: 'https://github.com',
    demo: 'https://demo.com',
    featured: false,
  },
  {
    id: 'ml-research',
    title: 'Global Stock Market Prediction Research',
    shortDescription: 'Published research on hybrid AI frameworks',
    description: 'Peer-reviewed research combining traditional econometric models with modern deep learning for improved financial forecasting.',
    tech: ['Python', 'TensorFlow', 'PyTorch', 'Research'],
    category: 'research',
    image: '/images/research.jpg',
    github: 'https://github.com',
    featured: false,
  },
];

export const skills = {
  'Programming Languages': [
    'Python',
    'JavaScript',
    'TypeScript',
    'SQL',
  ],
  'AI & Machine Learning': [
    'TensorFlow',
    'PyTorch',
    'Scikit-learn',
    'XGBoost',
    'ARIMA/SARIMAX',
  ],
  'Deep Learning': [
    'BERT',
    'Transformers',
    'NLP',
    'Computer Vision',
    'Time Series',
  ],
  'Web Development': [
    'React',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Node.js',
  ],
  'Data Science': [
    'Pandas',
    'NumPy',
    'Matplotlib',
    'Seaborn',
    'Jupyter',
  ],
  'Tools & Platforms': [
    'Docker',
    'Git',
    'PostgreSQL',
    'MongoDB',
    'AWS',
    'Vercel',
  ],
};

export const experience = [
  {
    role: 'AI/ML Engineer',
    company: 'Tech Company',
    period: '2023 - Present',
    description: 'Developing machine learning models and deploying AI solutions for financial forecasting.',
  },
  {
    role: 'Full Stack Developer',
    company: 'Startup Inc',
    period: '2022 - 2023',
    description: 'Built scalable web applications with React, Node.js, and cloud technologies.',
  },
  {
    role: 'Data Science Intern',
    company: 'Analytics Firm',
    period: '2021 - 2022',
    description: 'Analyzed large datasets and created predictive models for business intelligence.',
  },
];
