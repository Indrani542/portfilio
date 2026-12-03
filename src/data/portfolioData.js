export const personalInfo = {
  firstName: 'Indra',
  shortName: 'Venkata Indra Reddy',
  fullName: 'Gangi Reddy Gari Venkata Indra Reddy',
  resumeName: 'G VENKATA INDRA REDDY',
  roleHeading: 'AIML & Web Developer',
  dynamicRoles: [
    'AIML & Web Developer',
    'Python & Flask Developer',
    'Front-End & UI Designer',
    'B.Tech CSE (AI & ML) Student',
  ],
  roleBadge: 'Final-Year B.Tech CSE (AI & ML) Student • Python, SQL & Front-End Developer',
  heroSummary:
    'Enthusiastic AIML engineering student at CMR University passionate about Artificial Intelligence, Machine Learning, Python programming, and building responsive, interactive web applications.',
  objective:
    'I am an enthusiastic and dedicated AIML engineering student with a profound interest in Artificial Intelligence, Machine Learning, and Python Programming. Committed to continuous learning and the practical application of technical knowledge to develop innovative, efficient, and scalable solutions. Aspires to contribute meaningfully to research and development in AI-driven technologies while upholding the values of teamwork, integrity, and professional excellence.',
  location: 'Anantapur, Andhra Pradesh',
  phone: '+91 9390672798',
  email: 'indrareddy.gangireddy@gmail.com',
  linkedin: 'https://www.linkedin.com/in/indrani-reddy-01a791326',
  linkedinLabel: 'linkedin.com/in/indrani-reddy-01a791326',
  github: 'https://github.com/Indrani542',
  githubLabel: 'github.com/Indrani542',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
];

export const focusAreas = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    description:
      'Developing predictive models, performing data preprocessing, and evaluating ML workflows using Python, Pandas, NumPy, and Scikit-learn.',
    tags: ['Scikit-learn', 'Pandas', 'NumPy'],
    filterKey: 'ai-ml',
  },
  {
    id: 'web-frontend',
    title: 'Web & Front-End Design',
    description:
      'Designing interactive web applications and responsive user interfaces backed by hands-on internship training and modern UI practices.',
    tags: ['Front-End UI', 'Responsive Design', 'Flask'],
    filterKey: 'web',
  },
  {
    id: 'python-dev',
    title: 'Python Application Development',
    description:
      'Building practical Python applications and AI-powered tools with clean logic, problem-solving discipline, and software development fundamentals.',
    tags: ['Python', 'Flask', 'Problem Solving'],
    filterKey: 'ai-ml',
  },
  {
    id: 'data-tools',
    title: 'Data, SQL & Workflow Tools',
    description:
      'Querying structured data with SQL, analyzing datasets in Excel, and collaborating smoothly using GitHub and VS Code.',
    tags: ['SQL', 'Excel', 'GitHub'],
    filterKey: 'tools',
  },
];

export const skillFilterTabs = [
  { id: 'all', label: 'All Skills' },
  { id: 'ai-ml', label: 'Python & AI/ML' },
  { id: 'web', label: 'Web & Front-End' },
  { id: 'tools', label: 'Data, Tools & Soft Skills' },
];

export const skillProficiencies = [
  {
    name: 'Python',
    category: 'Programming Language',
    group: 'ai-ml',
    level: 90,
  },
  {
    name: 'SQL',
    category: 'Database Querying & Data Handling',
    group: 'tools',
    level: 85,
  },
  {
    name: 'Machine Learning',
    category: 'AI & Predictive Modeling',
    group: 'ai-ml',
    level: 85,
  },
  {
    name: 'Front-End & Responsive UI',
    category: 'Web Development',
    group: 'web',
    level: 86,
  },
  {
    name: 'Python Flask',
    category: 'Web Application Framework',
    group: 'web',
    level: 82,
  },
  {
    name: 'Pandas & NumPy',
    category: 'Data Preprocessing',
    group: 'ai-ml',
    level: 84,
  },
  {
    name: 'Scikit-learn',
    category: 'Model Training & Evaluation',
    group: 'ai-ml',
    level: 82,
  },
  {
    name: 'Interactive Web Applications',
    category: 'UI Design & Implementation',
    group: 'web',
    level: 84,
  },
  {
    name: 'Excel',
    category: 'Data Analysis & Spreadsheets',
    group: 'tools',
    level: 82,
  },
  {
    name: 'GitHub & VS Code',
    category: 'Developer Workflow Tools',
    group: 'tools',
    level: 88,
  },
  {
    name: 'Problem Solving & Leadership',
    category: 'Core Strengths',
    group: 'tools',
    level: 88,
  },
  {
    name: 'Presentation',
    category: 'Communication & Collaboration',
    group: 'tools',
    level: 85,
  },
];

export const experiences = [
  {
    id: 'skill-craft',
    company: 'Skill Craft',
    role: 'Web Development & Front-End Design Intern',
    period: 'JUL 2025 - AUG 2025',
    type: 'Internship',
    summary:
      'Focused on web development and front-end application design through real-world project implementation and collaborative learning.',
    highlights: [
      'Gained hands-on experience in developing interactive web applications and responsive user interfaces.',
      'Strengthened practical skills in web technologies, structured problem-solving, and application development.',
      'Collaborated on real-world front-end project implementations with a focus on usability and clean layout.',
    ],
  },
  {
    id: 'oasis-infobyte',
    company: 'Oasis Infobyte',
    role: 'Python Programming Intern',
    period: 'JUL 2025 - AUG 2025',
    type: 'Internship',
    summary:
      'Completed a Python programming internship focused on developing practical applications and sharpening coding skills.',
    highlights: [
      'Built practical Python applications while strengthening core software development concepts.',
      'Applied Python programming and algorithmic problem-solving to real-world project tasks.',
      'Improved code clarity, debugging efficiency, and structured software development habits.',
    ],
  },
];

export const projects = [
  {
    id: 'smart-food-waste-agent',
    title: 'Smart Food Waste Agent',
    category: 'AI & Web Application',
    description:
      'Developed a Smart Food Waste Agent using Python Flask to predict food wastage risk based on expiry analysis, paired with an interactive modern UI and AI-based recommendations.',
    features: [
      'Food category analysis & storage condition tracking',
      'Expiry-based wastage risk prediction dashboard',
      'AI-based recommendations and actionable waste reduction tips',
    ],
    technologies: ['Python', 'Flask', 'Modern UI', 'AI Recommendations', 'Dashboard'],
    liveUrl: 'https://food-waste-agent.onrender.com/',
    githubUrl: 'https://github.com/Indrani542',
  },
  {
    id: 'wine-quality-prediction',
    title: 'Wine Quality Prediction using Machine Learning',
    category: 'Machine Learning',
    description:
      'Developed a machine learning model to predict wine quality from chemical features, covering end-to-end data preprocessing and model evaluation.',
    features: [
      'Chemical feature analysis and structured data preprocessing',
      'Model training and evaluation pipeline in Python',
      'Quantitative performance validation using Scikit-learn',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'ML Evaluation'],
    liveUrl: 'https://wine-quality-prediction-ochre.vercel.app/',
    githubUrl: 'https://github.com/Indrani542',
  },
];

export const certifications = [
  {
    id: 'hp-ai',
    title: 'AI for Beginners',
    issuer: 'HP Foundation',
    description:
      'Completed foundational certification covering core Artificial Intelligence concepts and real-world applications.',
  },
  {
    id: 'udemy-ml',
    title: 'Machine Learning using Python',
    issuer: 'Udemy',
    description:
      'Completed comprehensive course certification focused on implementing Machine Learning techniques with Python.',
  },
  {
    id: 'anthropic-claude',
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    description:
      'Completed certification on modern AI-assisted software engineering workflows with Claude Code.',
  },
];

export const education = [
  {
    id: 'btech',
    degree: 'Bachelor of Computer Science [AIML]',
    institution: 'CMR University',
    period: '2023 - 2027',
    status: 'Final Year (Undergraduate)',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate',
    institution: 'Narayana Junior College',
    period: '2020 - 2022',
    status: 'Higher Secondary Education',
  },
  {
    id: 'class-10',
    degree: 'Class 10th',
    institution: 'Lakshmi E-M High School',
    period: '2020',
    status: 'Secondary School Education',
  },
];
