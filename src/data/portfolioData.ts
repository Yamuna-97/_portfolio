import type { EducationItem, ExperienceItem, PersonalInfo, Project, SkillCategory } from '../types';

export const personalInfo: PersonalInfo = {
  name: "Yamuna K",
  handle: "YAMUNA.K",
  title: "AI & ML Enthusiast | Machine Learning | Computer Vision | Full-Stack Development",
  tagline: "I build intelligent systems.",
  location: "Tamil Nadu, India",
  degree: "B.Tech Artificial Intelligence and Data Science",
  profileImage: "/profile.jpg",
  aboutText: [
    "An aspiring AI & Software Engineer hailing from Tamil Nadu, India. Currently pursuing my B.Tech in Artificial Intelligence and Data Science.",
    "I thrive at the intersection of raw data and interactive experiences. Whether it's training machine learning models, deploying computer vision pipelines, or architecting full-stack applications, I enjoy building systems that are both highly functional and brutally efficient."
  ],
  internship: {
    role: "Software Development Intern",
    company: "CopterCode",
    description: "Worked as an intern at CopterCode, gaining practical experience in software development and working with real-world application development workflows. The internship provided hands-on exposure to development practices, problem solving, collaboration, and applying technical knowledge to practical software projects."
  },
  terminalData: {
    name: "Yamuna K",
    role: "AI & ML Enthusiast",
    focus: "[ AI, ML, CV, Full-Stack ]",
    status: "BUILDING",
  }
};

export const educationTimeline: EducationItem[] = [
  {
    id: "10th",
    degree: "Secondary School — 10th Standard",
    period: "2022",
    gradeLabel: "Percentage",
    gradeValue: "93%",
    isCurrent: false,
    tag: "SECONDARY"
  },
  {
    id: "12th",
    degree: "Higher Secondary — 12th Standard",
    period: "2024",
    gradeLabel: "Percentage",
    gradeValue: "93.3%",
    isCurrent: false,
    tag: "HIGHER SECONDARY"
  },
  {
    id: "btech",
    degree: "B.Tech — Artificial Intelligence and Data Science",
    institution: "Kongu Engineering College",
    period: "2024 – 2028",
    gradeLabel: "CGPA",
    gradeValue: "8.65",
    isCurrent: true,
    tag: "UNDERGRADUATE"
  }
];

export const experienceList: ExperienceItem[] = [
  {
    id: "coptercode",
    role: "Software Development Intern",
    company: "CopterCode",
    period: "July 2026",
    description: "Worked as an intern at CopterCode, gaining practical experience in software development and working with real-world application development workflows. The internship provided hands-on exposure to development practices, problem solving, collaboration, and applying technical knowledge to practical software projects.",
    type: "INTERNSHIP"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    blockId: "01",
    title: "Programming Languages",
    icon: "terminal",
    type: "chips",
    skills: [
      { name: "Python", highlight: true },
      { name: "Java" },
      { name: "C" },
      { name: "JavaScript" },
    ]
  },
  {
    id: "databases",
    blockId: "02",
    title: "Databases",
    icon: "database",
    type: "list",
    skills: [
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "Supabase" },
    ]
  },
  {
    id: "aiml",
    blockId: "03",
    title: "Machine Learning & AI Core",
    icon: "psychology",
    type: "grid",
    skills: [
      { name: "Machine Learning", icon: "psychology", highlight: true },
      { name: "Deep Learning", icon: "neurology", highlight: true },
      { name: "Computer Vision", icon: "visibility" },
      { name: "Natural Language Processing", icon: "translate" },
      { name: "Generative AI", icon: "auto_awesome" },
    ]
  },
  {
    id: "frameworks",
    blockId: "04",
    title: "AI / ML Libraries & Frameworks",
    icon: "hub",
    type: "chips",
    skills: [
      { name: "PyTorch", highlight: true },
      { name: "TensorFlow", highlight: true },
      { name: "Scikit-learn" },
      { name: "OpenCV" },
      { name: "YOLO" },
      { name: "NumPy" },
      { name: "Pandas" },
    ]
  },
  {
    id: "web",
    blockId: "05",
    title: "Web Development",
    icon: "code",
    type: "list",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "React" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "Tailwind CSS" },
    ]
  },
  {
    id: "tools",
    blockId: "06",
    title: "Developer Tools & Platforms",
    icon: "construction",
    type: "chips",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Anaconda" },
      { name: "Google Colab" },
      { name: "Streamlit" },
    ]
  }
];

export const projects: Project[] = [
  {
    id: "teamfinder",
    number: "01",
    title: "TeamFinder",
    category: "Web",
    categoryLabel: "Full-Stack Development",
    description: "A platform designed to help students find suitable project teammates based on their interests, skills, and project requirements.",
    role: "Full-Stack Developer",
    year: "2024",
    tags: [
      { name: "Full-Stack Development", variant: "primary" },
      { name: "Web Application", variant: "neutral" }
    ],
    techStack: [
      { name: "React", variant: "primary" },
      { name: "Node.js", variant: "neutral" },
      { name: "Express.js", variant: "neutral" },
      { name: "MongoDB", variant: "secondary" },
      { name: "Tailwind CSS", variant: "neutral" }
    ],
    githubUrl: "https://github.com/Yamuna-97",
    demoUrl: "#",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMdvzTCgzczKOh3aaqrd7qC0Lm_UrJVM9gAxFJ5KV7v-hdmx9PTnBGc4gsDtwYP4jW8B56ACMlhN7J1W3sMP9f6tgOFNRYG6wYFya8Dl7-ZtDsaixiRuYDuKiSu-_jXaWTIWfFysipLLTTN2XyxGot1BIdndsW0SqfTMI6zdriJTrD_9Manw2URkgYggU9P-K9g87boRY_TCVtkmM9-i7a2N3hIehoEqOIMx4z2423767p8-N3-hM",
    altText: "A neo-brutalist web application interface showcasing user profiles and team matching logic with stark black borders and high contrast layout."
  },
  {
    id: "bird-detection",
    number: "02",
    title: "Bird & Transmission Line Detection",
    category: "AI/ML",
    categoryLabel: "Computer Vision",
    description: "A computer vision system for detecting birds and transmission lines using deep learning-based object detection via YOLO.",
    role: "Computer Vision Engineer",
    year: "2024",
    tags: [
      { name: "Computer Vision", variant: "primary" },
      { name: "Deep Learning", variant: "neutral" }
    ],
    techStack: [
      { name: "Python", variant: "primary" },
      { name: "YOLO", variant: "secondary" },
      { name: "OpenCV", variant: "neutral" },
      { name: "PyTorch", variant: "primary" }
    ],
    githubUrl: "https://github.com/Yamuna-97",
    demoUrl: "#",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAy7h_KvnrWRFuSlT91EP-lfOMaVwOp2Wk0tNA6W4YlilR1AThTaHp2JUy-swz7zPIM4dnO3Y9bwIybQIvlsZN8RI_v_NcYVaix2LljCK0kLymJnZRuIuy8xJ2G2DEhikQE6_d1tAs1BzeUO-KurfBRnRwvI0pZn3GuvXx4ojJ4Eh64TDLPqsvvMoMTCV9OL7xHjLu3b5neEezS4oJ2hgphvbdLjSzjLSV3NdBsQTMGgkGtV-MuIgY",
    altText: "Computer vision analysis overlay showing bounding boxes detecting birds near electrical transmission lines with terminal overlay aesthetic."
  },
  {
    id: "expense-tracker",
    number: "03",
    title: "Expense Tracker",
    category: "Web",
    categoryLabel: "Web Dev & Data",
    description: "A web application designed to help users record, organize, and monitor their personal expenses with robust data management.",
    role: "Full-Stack Developer",
    year: "2024",
    tags: [
      { name: "Web Dev", variant: "neutral" },
      { name: "Data Mgt", variant: "neutral" }
    ],
    techStack: [
      { name: "JavaScript", variant: "primary" },
      { name: "React", variant: "neutral" },
      { name: "Node.js", variant: "neutral" },
      { name: "MySQL", variant: "secondary" },
      { name: "Tailwind CSS", variant: "neutral" }
    ],
    githubUrl: "https://github.com/Yamuna-97",
    demoUrl: "#",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAViHqIlRVeyHyJN3hhVOjoku879y-OuJ43FK0R9kOtzAhtCBKk3TuOSGrvhdNqqKyM1YowrerfULl88_ykW3nbS67ceajk8XQozptVWvd1hNRM-0q6DMtPD_HpOHE_QY1zBXSF1V64H9WZr2sp3d77r8MGFN-b_6ksSwIOwWvYCq8ZUCW9M7t_q4dQhA5WAQQhkfW8kfRApO3dYcWu89-Fs8FdHJG9Vu_ALn42D5IytqeLaVWTFVY",
    altText: "A financial dashboard interface designed in a neo-brutalist style with data visualization charts and bold monospaced typography."
  },
  {
    id: "farmer-buyer-marketplace",
    number: "04",
    title: "Farmer-Buyer Direct Marketplace Portal",
    category: "Web",
    categoryLabel: "Marketplace",
    description: "A web platform designed to connect farmers directly with buyers, helping simplify the agricultural selling process and improve accessibility.",
    role: "Full-Stack Developer",
    year: "2024",
    tags: [
      { name: "Marketplace", variant: "primary" },
      { name: "Database", variant: "neutral" }
    ],
    techStack: [
      { name: "React", variant: "primary" },
      { name: "Node.js", variant: "neutral" },
      { name: "Express.js", variant: "neutral" },
      { name: "MongoDB", variant: "secondary" },
      { name: "Supabase", variant: "neutral" }
    ],
    githubUrl: "https://github.com/Yamuna-97",
    demoUrl: "#",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbOHLpd4JkOU45_e_ygaDLggpjd45plkFqmC20KZCsgOscf16EmcXI9hwP8j1G_EdXTe82terJluUDFWy0HwoT1U8TgvY0PQvxGcFRifJU-xsReXEfnKUTGjSPYiBeVhMw3p167RBMx6XxIZWJH7-z2BQaG7lcZyWmTFoBoarQ_KBOBOyb0WPGUOmqmtgs3c_708NZ7C80Ujob39Qvb2M9MTLUZVNQKUgTjbxPgka9JHPI6fo0Cjk",
    altText: "An agricultural marketplace web interface with neo-brutalist aesthetic displaying crop listings and transaction data."
  },
  {
    id: "sentiment-analysis",
    number: "05",
    title: "Product Review Sentiment Analysis",
    category: "AI/ML",
    categoryLabel: "NLP / ML",
    description: "A machine learning project that analyzes product reviews and determines their sentiment from textual data using NLP techniques.",
    role: "ML Engineer",
    year: "2024",
    tags: [
      { name: "Machine Learning", variant: "primary" },
      { name: "NLP", variant: "neutral" }
    ],
    techStack: [
      { name: "Python", variant: "primary" },
      { name: "Scikit-learn", variant: "secondary" },
      { name: "NLP", variant: "neutral" },
      { name: "Pandas", variant: "neutral" }
    ],
    githubUrl: "https://github.com/Yamuna-97",
    demoUrl: "#",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcqp2HMDc37v8cK6MqTqXM7YDpfPz3QS-U2c76-BEppVCdbZk0pxQP0aiNc8LvQbvtP408ZzQhb2yA9Hn3ug2HVZddfARiDYENhFarpBcUOh5Dyx8_MPFUz3ooWt852PUkB897ecaQwH2JErGUcbQEbCzj5gtL_fNFijwgGXItH05P7foKERk3-v7-6O7_ZvvTz2NfMWiOGm2j-ywFGZlUZl_eFoFekzQWk2TMw1uGIf-Zoe0kwO73Iw",
    altText: "Product Review Sentiment Analysis natural language processing workflow and text classification."
  },
  {
    id: "fraud-detection",
    number: "06",
    title: "UPI Fraud Detection Using Machine Learning",
    category: "AI/ML",
    categoryLabel: "Security & ML",
    description: "A machine learning system developed to identify potentially fraudulent UPI transactions by analyzing transaction patterns and classifying suspicious activity.",
    role: "ML Security Engineer",
    year: "2024",
    tags: [
      { name: "Classification", variant: "secondary" },
      { name: "Data Analysis", variant: "neutral" }
    ],
    techStack: [
      { name: "Python", variant: "primary" },
      { name: "Scikit-learn", variant: "secondary" },
      { name: "TensorFlow", variant: "neutral" },
      { name: "NumPy", variant: "neutral" },
      { name: "Pandas", variant: "neutral" }
    ],
    githubUrl: "https://github.com/Yamuna-97",
    demoUrl: "#",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0ZHiZFAIhelHGQ6UnIj8MkGYPJy2XC4oHkZRyIl5R3me8U7XQNT08eDPvWwb519foon9V9heZfSfk8tl83Xpl7-Q6L1RXg1utaAM3BDufhU-7Y04teR7TzG--IICF9q-aLU4H4YIXVUWmcOgLvu6d9vncBFmVPtnnEVK0Ke3pnAdPSKun_1PP9cx-1h-o9dnE7hNso8taIXXtlsn86omomRt5fHj-UPHF83mdlgGwBuMFNM_7i-w3AA",
    altText: "UPI Fraud Detection system interface with anomaly classification telemetry and high-contrast styling."
  }
];

export const socialLinks = [
  {
    id: "github",
    logTag: "SYS_LOG://01",
    title: "GITHUB",
    subtitle: "Review the code.",
    icon: "code",
    href: "https://github.com/Yamuna-97",
    variant: "primary"
  },
  {
    id: "linkedin",
    logTag: "NET_MAP://02",
    title: "LINKEDIN",
    subtitle: "Professional History.",
    icon: "work",
    href: "https://linkedin.com",
    variant: "secondary"
  },
  {
    id: "email",
    logTag: "DIR_MSG://03",
    title: "EMAIL",
    subtitle: "Direct Communication.",
    icon: "mail",
    href: "mailto:yamunak.dev@gmail.com",
    variant: "tertiary"
  }
];
