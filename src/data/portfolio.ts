export interface ProjectItem {
  id: string;
  folder: string;
  title: string;
  context?: string;
  highlights: string[];
  tags: string[];
  githubUrl: string;
  githubLabel: string;
}

export interface SkillGroup {
  folder: string;
  category: string;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  project: string;
  period: string;
  workMode?: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  badge?: string;
}

export interface ActivityItem {
  role: string;
  description: string;
}

export const PROFILE = {
  fullName: 'Kancharla Lakshmi Vyshnavi',
  shortName: 'Vyshnavi',
  roleHeadline: 'B.Tech (AI) Student | Aspiring Data Analyst',
  heroSummary:
    'I enjoy turning data into meaningful insights and building intelligent solutions with Python, analytics and AI.',
  degreeShort: 'B.Tech AI',
  degreeFull: 'B.Tech – Computer Science & Engineering (Artificial Intelligence)',
  institution: 'Narayana Engineering College',
  graduationYear: '2028',
  graduationDate: 'July 2028',
  cgpa: '8.8',
  profileImagePath: '/images/vyshnavi-original.jpg',
  email: 'vyshuv474@gmail.com',
  phoneDisplay: '+91 99123 24198',
  phoneHref: 'tel:+919912324198',
  linkedinUrl:
    'https://www.linkedin.com/in/kancharla-lakshmi-vyshnavi-37445833a',
  githubUrl: 'https://github.com/kancharla-vyshnavi',
  resumePath: '/resume/Vyshnavi_Resume.pdf',
  resumeFilename: 'Kancharla_Lakshmi_Vyshnavi_Resume.pdf',
  languages: [
    'English (Professional Working Proficiency)',
    'Telugu (Professional Working Proficiency)',
  ],
};

export const FOLDER_TREE_ITEMS = [
  { id: 'about', label: 'about/', href: '#about' },
  { id: 'skills', label: 'skills/', href: '#skills' },
  { id: 'projects', label: 'projects/', href: '#projects' },
  { id: 'experience', label: 'experience/', href: '#experience' },
  { id: 'education', label: 'education/', href: '#education' },
  { id: 'certifications', label: 'certifications/', href: '#certifications' },
  { id: 'contact', label: 'contact/', href: '#contact' },
] as const;

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'hinglisheval',
    folder: 'hinglish-eval/',
    title:
      'HinglishEval – Multi-Dimensional Benchmark for Hindi-English Code-Mixed Generation',
    highlights: [
      'Preprocessed and deduplicated the L3Cube-HingCorpus dataset for model evaluation.',
      'Benchmarked 4 LLMs (HingGPT, Phi-3.5-mini, Qwen2.5-3B/7B) on 34 prompts, generating 136 responses.',
      'Evaluated fluency, code-mixing naturalness, Hindi grammar, prompt adherence, and spelling consistency.',
      'Used statistical analysis to compare model performance and judge reliability.',
    ],
    tags: ['Python', 'NLP', 'Machine Learning', 'LLM Evaluation'],
    githubUrl:
      'https://github.com/kancharla-vyshnavi/HinglishEval-A-Multi-Dimensional-Benchmark-for-Hindi-English-Code-Mixed-Generation',
    githubLabel: 'GitHub Repo',
  },
  {
    id: 'smart-energy',
    folder: 'smart-energy-forecasting/',
    title: 'Smart Energy Forecasting and Analytics',
    highlights: [
      'Performed preprocessing, EDA, and feature engineering on household power consumption and weather data.',
      'Implemented Random Forest and XGBoost models for energy forecasting and model evaluation.',
      'Built a Streamlit dashboard for consumption trends, peak usage, forecasts, and energy-saving recommendations.',
    ],
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit', 'Machine Learning'],
    githubUrl:
      'https://github.com/kancharla-vyshnavi/Smart-Energy-Consumption-Forecasting-Using-Machine-Learning',
    githubLabel: 'GitHub Repo',
  },
  {
    id: 'shopsurvival',
    folder: 'shop-survival/',
    title: 'ShopSurvival – Business Survival Prediction',
    context: 'Datavalley India Pvt. Ltd. Internship',
    highlights: [
      'Developed an end-to-end business-survival prediction pipeline in Python with 4 engineered features.',
      'Trained and compared 6 scikit-learn classifiers using stratified splits, confusion matrices, and feature importance.',
      'Built a 5-page Streamlit app for live survival prediction, cluster exploration, and review sentiment scoring.',
    ],
    tags: ['Python', 'Machine Learning', 'Scikit-learn', 'Streamlit'],
    // Update with the dedicated ShopSurvival repository URL once published
    githubUrl: 'https://github.com/kancharla-vyshnavi',
    githubLabel: 'GitHub Profile',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    folder: 'programming/',
    category: 'Programming',
    items: ['Python', 'C', 'SQL'],
  },
  {
    folder: 'languages-frameworks/',
    category: 'Languages and Frameworks',
    items: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'Power BI'],
  },
  {
    folder: 'tools/',
    category: 'Tools',
    items: ['VS Code', 'Git', 'GitHub', 'Excel', 'Pandas', 'Matplotlib'],
  },
  {
    folder: 'domain-knowledge/',
    category: 'Domain Knowledge',
    items: [
      'Machine Learning',
      'Data Analysis',
      'OOP',
      'DSA Fundamentals',
      'SDLC',
    ],
  },
  {
    folder: 'ai-ml-research/',
    category: 'AI/ML and Research',
    items: [
      'NLP',
      'Hinglish Text Processing',
      'Model Evaluation',
      'Data Preprocessing',
    ],
  },
];

export const INTERNSHIPS: ExperienceItem[] = [
  {
    company: 'Datavalley India Pvt. Ltd.',
    role: 'Data Science with AI (ML & DL) Intern',
    project: 'ShopSurvival',
    period: 'May 2026 – July 2026',
    workMode: 'Remote',
    bullets: [
      'Developed an end-to-end business-survival prediction pipeline in Python with 4 engineered features.',
      'Trained and compared 6 scikit-learn classifiers using stratified splits, confusion matrices, and feature importance.',
      'Built a 5-page Streamlit app for live survival prediction, cluster exploration, and review sentiment scoring.',
    ],
  },
  {
    company: 'Soft Nexis Technology',
    role: 'Data Science Intern (Python)',
    project: 'Diwali Sales Analysis',
    period: 'May 2026 – August 2026',
    bullets: [
      'Cleaned and profiled 11,251 retail transactions (15 attributes) in Pandas into an 11,239-record dataset.',
      'Analyzed revenue and orders across 6 customer and product dimensions using GroupBy and Seaborn.',
    ],
  },
  {
    company: 'Innoknowvex Edutech Pvt. Ltd.',
    role: 'Data Science Intern',
    project: 'House Prediction',
    period: 'January 2026 – February 2026',
    workMode: 'Remote',
    bullets: ['Applied data science concepts to a house prediction project.'],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'B.Tech – Computer Science & Engineering (Artificial Intelligence)',
    institution: 'Narayana Engineering College',
    period: 'August 2024 – July 2028',
    score: 'CGPA: 8.8',
  },
  {
    degree: 'Class XII – MPC, State Board',
    institution: 'Narayana Junior College',
    period: 'June 2022 – May 2024',
    score: '82%',
  },
  {
    degree: 'Class X – State Board',
    institution: 'Narayana Concept School',
    period: '2020',
    score: '76%',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Machine Learning Specialization',
    issuer: 'Stanford University & DeepLearning.AI (Coursera)',
  },
  {
    title: 'Oracle Certified Foundations Associate – Agentic AI',
    issuer: 'Oracle University',
  },
  {
    title: 'Database Management Essentials',
    issuer: 'University of Colorado System (Coursera)',
  },
  {
    title: 'Sustainable Materials and Green Buildings',
    issuer: 'NPTEL Elite, IIT Madras, 2026',
    badge: 'Score: 79%',
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    role: 'Google Student Ambassador',
    description:
      'Promoted technology awareness and learning opportunities among peers.',
  },
  {
    role: 'GFG Campus Mantri (GeeksforGeeks)',
    description:
      'Promoted coding, problem-solving, and technical learning on campus.',
  },
];
