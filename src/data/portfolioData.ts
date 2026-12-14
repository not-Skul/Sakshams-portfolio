export interface MetricItem {
  value: string;
  label: string;
  sublabel: string;
}

export interface FreelanceService {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  stack: string[];
}

export interface FreelanceClientWork {
  name: string;
  domain: string;
  url: string;
  role: string;
  period: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  accentColor: 'cyan' | 'emerald';
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  duration?: string;
  type: 'Internship' | 'Freelance' | 'AI Data';
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  category: 'AI & Backend' | 'Automation' | 'ML & Data' | 'Web & Full-Stack';
  featured?: boolean;
  badge?: string;
  description: string;
  metrics: string[];
  technologies: string[];
  github?: string;
  demo?: string;
}

export interface SkillGroup {
  category: string;
  code: string;
  items: string[];
}

export const PROFILE = {
  name: 'Saksham Kulshrestha',
  handle: 'not-Skul',
  title: 'Data Science & AI Engineer',
  freelanceTagline: 'Applied AI · Process Automation · Full-Stack Freelance Delivery',
  location: 'Noida, Uttar Pradesh, India',
  email: 'sakshamkul224@gmail.com',
  phone: '+91 7618468856',
  linkedin: 'https://www.linkedin.com/in/saksham-kulshrestha-b69339275/',
  github: 'https://github.com/not-Skul',
  summary:
    'B.Tech Computer Science graduate (2022–2026) specialising in applied AI, machine learning, and process automation. I turn operational bottlenecks and raw data into production APIs, LLM workflows, analytics dashboards, and high-converting freelance web platforms.',
  languages: ['English (Fluent)', 'Hindi (Native)'],
  availability: 'Open to Full-Time AI/Data Roles & Freelance Builds',
};

export const IMPACT_METRICS: MetricItem[] = [
  {
    value: '500+',
    label: 'Daily Production Records',
    sublabel: 'Automated shift-wise factory tracking',
  },
  {
    value: '40+',
    label: 'Excel Sheets Retired',
    sublabel: '60% reporting time reduction',
  },
  {
    value: '830+',
    label: 'Schemes Served by API',
    sublabel: '<100 ms response · 70% less research time',
  },
  {
    value: '200K+',
    label: 'Transactions Modelled',
    sublabel: 'XGBoost R² = 0.78 · 18% lower error',
  },
  {
    value: '98%',
    label: 'Trigger Accuracy',
    sublabel: 'Mitra n8n bot · 85% less manual work',
  },
];

export const FREELANCE_SERVICES: FreelanceService[] = [
  {
    id: 'ai-systems',
    title: 'AI Agents, RAG & Backend APIs',
    tagline: 'Production LLM & ML engineering',
    description:
      'Custom LangChain/LangGraph workflows, semantic retrieval pipelines, and sub-100 ms FastAPI + PostgreSQL backends built for real-world scale and security.',
    deliverables: [
      'RAG pipelines & LLM recommendation layers',
      'FastAPI / Flask REST APIs with JWT auth',
      'Predictive ML models (XGBoost, Scikit-learn)',
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'LangGraph', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'automation',
    title: 'Business & Ops Automation',
    tagline: 'Eliminate manual spreadsheets & bots',
    description:
      'End-to-end operational digitization—from Telegram & n8n orchestration bots to Microsoft Power Platform apps and live Power BI KPI dashboards.',
    deliverables: [
      'n8n multi-step workflows & Telegram bots',
      'Power Apps, Power Automate & SharePoint flows',
      'Executive Power BI & DAX analytics dashboards',
    ],
    stack: ['n8n', 'Power BI', 'Power Apps', 'Power Automate', 'Telegram API'],
  },
  {
    id: 'web-growth',
    title: 'Full-Stack Web & Brand Launches',
    tagline: 'High-impact freelance web & digital assets',
    description:
      'Modern, fast, responsive websites and digital launch pipelines tailored for brands, events, and B2B businesses—paired with content & Meta ad execution.',
    deliverables: [
      'Custom React / TypeScript responsive web apps',
      'Brand showcase, event & corporate websites',
      'Web assets, content pipelines & Meta campaigns',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Meta Ads', 'CI/CD'],
  },
];

export const FREELANCE_CLIENTS: FreelanceClientWork[] = [
  {
    name: 'Swarn Shakti',
    domain: 'swarnshaktirise.com',
    url: 'https://swarnshaktirise.com',
    role: 'Freelance Digital Marketer, Web Developer & Social Media Strategist',
    period: 'Jul 2026 – Aug 2026',
    category: 'Event Platform · Web & Growth Delivery',
    summary:
      'Delivered end-to-end digital presence, web assets, content-creation pipelines, and Meta advertising campaigns for Swarn Shakti 2026—a women empowerment and talent/pageant platform.',
    highlights: [
      'Built and managed web assets and event registration presence for Swarn Shakti 2026 across Miss, Mrs, and Junior categories.',
      'Engineered structured content-creation pipelines to drive participant outreach and brand visibility.',
      'Planned and executed Meta advertising campaigns for audience acquisition and engagement.',
    ],
    stack: ['Web Development', 'Digital Assets', 'Content Pipelines', 'Meta Ads', 'Social Strategy'],
    accentColor: 'cyan',
  },
  {
    name: 'The Magicorn',
    domain: 'themagicorn.com',
    url: 'https://themagicorn.com',
    role: 'Freelance Web Developer & Digital Solutions Consultant',
    period: 'Freelance Engagement',
    category: 'B2B Corporate Gifting & Events · Web Showcase',
    summary:
      'Crafted a modern corporate web platform for The Magicorn—a Noida-based corporate gifting, institutional & government procurement, and brand event management company.',
    highlights: [
      'Designed and shipped a clean, conversion-focused B2B showcase highlighting executive gifting sets, bulk procurement, and corporate events.',
      'Structured service discovery and client inquiry touchpoints tailored for enterprise and institutional buyers.',
      'Delivered responsive UI, fast-loading frontend architecture, and live domain deployment.',
    ],
    stack: ['Frontend Architecture', 'Responsive UI', 'B2B Showcase', 'Web Deployment'],
    accentColor: 'emerald',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Data Science & Automation Intern (Trainee)',
    company: 'Lotus Wireless Technologies India Pvt. Ltd.',
    location: 'Visakhapatnam, Andhra Pradesh',
    period: 'May 2026 – Aug 2026',
    duration: '4 months',
    type: 'Internship',
    summary:
      'Digitized factory production tracking and built supply-chain analytics for manufacturing planning.',
    highlights: [
      'Replaced manual paper and Excel workflows across factory activity and operational tracking with Power Apps, SharePoint, Power Automate, and Power BI—retiring 40+ Excel sheets and cutting reporting time by 60%.',
      'Implemented role-based workflows, automated shift-wise data generation/aggregation, alerts, and KPI dashboards handling 500+ production records daily.',
      'Built supply-chain and inventory analytics in Power BI, DAX, and Power Query (stock balance, material coverage, BOM readiness, assembly feasibility) and contributed to procurement automation workflows.',
    ],
    stack: ['Power BI', 'DAX', 'Power Query', 'Power Apps', 'Power Automate', 'SharePoint'],
  },
  {
    role: 'Freelance Digital Marketer, Web Developer & Social Media Strategist',
    company: 'Swarna Shakti 2026 (swarnshaktirise.com)',
    location: 'Remote / Noida',
    period: 'Jul 2026 – Aug 2026',
    duration: 'Freelance',
    type: 'Freelance',
    summary:
      'Owned end-to-end digital presence, web assets, content-creation pipelines, and Meta advertising campaigns.',
    highlights: [
      'Delivered web assets and digital landing experiences supporting Swarn Shakti 2026 outreach and participant onboarding.',
      'Built repeatable content pipelines and managed targeted Meta ad campaigns for event visibility.',
    ],
    stack: ['Web Development', 'Meta Ads', 'Content Pipelines', 'Digital Strategy'],
  },
  {
    role: 'Applied Machine Learning Intern',
    company: 'Aimerz.ai (Uber Mentorship Program)',
    location: 'Remote',
    period: 'Aug 2025 – Sep 2025',
    duration: '2 months',
    type: 'Internship',
    summary:
      'Predictive modelling and feature engineering on large-scale ride-sharing transaction data.',
    highlights: [
      'Led development of an XGBoost ride-sharing fare-prediction model achieving R² = 0.78 on held-out data.',
      'Engineered 15+ features from 200,000+ records through EDA and preprocessing; improved data quality by 25% and cut missing values from 12% to 2%.',
      'Tuned hyperparameters with GridSearchCV and Bayesian optimization, reducing prediction error by 18%; validated with MAE, RMSE, and k-fold cross-validation.',
    ],
    stack: ['Python', 'XGBoost', 'Scikit-learn', 'Pandas', 'EDA', 'Bayesian Optimization'],
  },
  {
    role: 'AI Data Contributor (Speech & LLM Pipelines)',
    company: 'Appen CrowdGen / Upwork (Project Lupin) & Outlier Community',
    location: 'Remote',
    period: 'Contract / Freelance',
    type: 'AI Data',
    summary:
      'Hindi speech transcription, audio segmentation, and conversational evaluation for LLM training pipelines.',
    highlights: [
      'Performed verbatim Hindi transcription and audio segmentation for speech/AI datasets (Appen CrowdGen / Upwork, Project Lupin).',
      'Contributed structured Hindi conversational data and evaluation tasks for LLM training pipelines (Outlier: Xylophone Conversation / Grassland Project).',
    ],
    stack: ['LLM Evaluation', 'Hindi NLP', 'Speech Segmentation', 'Data Quality'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'FoundersFirst',
    subtitle: 'AI-Assisted Entrepreneur Guidance Platform',
    category: 'AI & Backend',
    featured: true,
    badge: 'Applied for Copyright',
    description:
      'Full-stack AI guidance platform serving 830+ government schemes with sub-100 ms API latency, LangChain/LangGraph startup roadmaps, RAG-ready scheme matching, and automated Azure CI/CD.',
    metrics: ['830+ schemes served', '<100 ms API latency', '70% faster research'],
    technologies: [
      'Python',
      'FastAPI',
      'Flask',
      'PostgreSQL',
      'LangChain',
      'LangGraph',
      'Azure',
      'GitHub Actions',
    ],
    github: 'https://github.com/not-Skul/FoundersFirst',
  },
  {
    title: 'Mitra',
    subtitle: 'Intelligent Telegram Automation Assistant',
    category: 'Automation',
    featured: true,
    badge: '98% Accuracy',
    description:
      'Modular n8n and Telegram Bot orchestration engine handling 50+ message types daily with custom JavaScript integrations, dynamic API routing, and automated error-escalation flows.',
    metrics: ['98% trigger accuracy', '85% less manual work', '+40% engagement'],
    technologies: ['n8n', 'JavaScript', 'Telegram Bot API', 'REST Integrations'],
  },
  {
    title: 'Ride-Sharing Fare Predictor',
    subtitle: 'XGBoost Model · Uber Mentorship (Aimerz.ai)',
    category: 'ML & Data',
    badge: '200K+ Records',
    description:
      'End-to-end machine learning pipeline on 200,000+ transaction records with 15+ engineered features, Bayesian hyperparameter optimization, and k-fold validation.',
    metrics: ['R² = 0.78', '18% lower error', 'Missing data 12% → 2%'],
    technologies: ['Python', 'XGBoost', 'Scikit-learn', 'GridSearchCV', 'Bayesian Opt', 'Pandas'],
  },
  {
    title: 'Object Classifier (CIFAR-10)',
    subtitle: 'Deep Learning Image Classification Web App',
    category: 'ML & Data',
    description:
      'Computer vision model trained on the CIFAR-10 dataset and deployed via Streamlit for real-time image object prediction.',
    metrics: ['CIFAR-10 Dataset', 'Live Streamlit App'],
    technologies: ['Python', 'Machine Learning', 'Streamlit', 'Kaggle'],
    github: 'https://github.com/not-Skul/ObjectClassifier',
    demo: 'https://cifar10class.streamlit.app/',
  },
  {
    title: 'Amazon-Scraper',
    subtitle: 'Automated E-Commerce Data Pipeline',
    category: 'Automation',
    description:
      'Automated multi-page Amazon product scraper built with Python and Selenium using stealth techniques to extract structured product datasets for analysis.',
    metrics: ['Multi-Page Extraction', 'Structured Pandas Export'],
    technologies: ['Python', 'Selenium', 'Pandas', 'Web Scraping'],
    github: 'https://github.com/not-Skul/Amazon-Scraper',
  },
  {
    title: 'QuizFluence',
    subtitle: 'AI-Powered Interactive Quiz Web App',
    category: 'Web & Full-Stack',
    description:
      'Full-stack web application built with React, Node.js, and MongoDB allowing users to generate, customize, and take quizzes powered by AI.',
    metrics: ['Full-Stack MERN', 'AI Quiz Generation'],
    technologies: ['React', 'Node.js', 'MongoDB', 'AI'],
    github: 'https://github.com/not-Skul/QuizFluence',
  },
  {
    title: 'Dtox',
    subtitle: 'Digital Calm & Wellness Web Experience',
    category: 'Web & Full-Stack',
    description:
      'Minimalist, responsive wellness web application built with React, shadcn/ui, and Tailwind CSS designed to help users unplug and find focus.',
    metrics: ['Live on Vercel', 'Modern Component UI'],
    technologies: ['React', 'shadcn/ui', 'Tailwind CSS'],
    github: 'https://github.com/not-Skul/Dtox',
    demo: 'https://dtox.vercel.app/',
  },
  {
    title: 'Blogify',
    subtitle: 'Full-Stack Blogging & User Management Platform',
    category: 'Web & Full-Stack',
    description:
      'Full-featured blog web application with user authentication, post management, and relational SQL persistence built with Python and Flask.',
    metrics: ['User Auth & CRUD', 'Flask + SQL'],
    technologies: ['Python', 'Flask', 'SQL'],
    github: 'https://github.com/not-Skul/Blog_website',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'AI / ML & LLMs',
    code: '01_AI_ML',
    items: [
      'XGBoost',
      'Scikit-learn',
      'TensorFlow',
      'PyTorch',
      'OpenCV',
      'Deep Learning',
      'NLP',
      'LangChain',
      'LangGraph',
      'Ollama',
      'Feature Engineering',
      'Hyperparameter Tuning',
      'Cross-validation',
    ],
  },
  {
    category: 'Data & Backend Engineering',
    code: '02_BACKEND',
    items: [
      'Python',
      'FastAPI',
      'Flask',
      'React',
      'Streamlit',
      'PostgreSQL (Indexing)',
      'MongoDB',
      'REST APIs',
      'JWT Authentication',
    ],
  },
  {
    category: 'Automation & Low-Code',
    code: '03_AUTOMATION',
    items: [
      'Power Automate',
      'Power Apps',
      'SharePoint',
      'n8n',
      'Telegram Bot API',
      'Python Scripting',
    ],
  },
  {
    category: 'Industrial & BI Analytics',
    code: '04_ANALYTICS',
    items: [
      'Power BI',
      'DAX',
      'Power Query',
      'SQL',
      'Pandas',
      'NumPy',
      'Production Tracking',
      'BOM & Stock Readiness',
      'KPI Dashboards',
    ],
  },
  {
    category: 'Cloud & DevOps',
    code: '05_DEVOPS',
    items: [
      'Docker',
      'Git',
      'GitHub Actions (CI/CD)',
      'Microsoft Azure (Web App)',
      'Conda / Anaconda',
    ],
  },
  {
    category: 'Embedded & IoT',
    code: '06_HARDWARE',
    items: ['Arduino Uno', 'ESP32 DevKitC', 'Raspberry Pi Zero 2 W', 'DHT11 Sensors', 'Servo Motors'],
  },
  {
    category: 'Programming Languages',
    code: '07_LANGUAGES',
    items: ['Python', 'C++', 'C', 'Java', 'SQL', 'JavaScript', 'HTML', 'CSS'],
  },
];

export const EDUCATION = [
  {
    institution: 'Hindustan College of Science & Technology, Mathura (AKTU, Lucknow)',
    degree: 'B.Tech in Computer Science & Engineering',
    detail: 'CGPA 7.5/10 · Minor degree in Project Management',
    period: '2022 – 2026',
  },
  {
    institution: 'Air Force School, Agra',
    degree: 'Class XII (80%) & Class X (90%)',
    detail: 'CBSE · Agra, Uttar Pradesh',
    period: '2019 – 2021',
  },
];

export const CERTIFICATIONS = [
  'Machine Learning Specialization — DeepLearning.AI / Coursera',
  'Introduction to Containers with Docker, Kubernetes & OpenShift',
  'Data Science Skill-Up — Aimerz.ai',
  'C with Data Structures',
];

export const ACHIEVEMENTS = [
  '2× Smart India Hackathon Internal Winner within college',
  'Technical Head, Ethnoso Cultural Club — led technical coordination',
  'Chief of Team, Gyaan Jyoti — coordinated cross-functional teams of 8+',
];
