import type { PersonalInfo, Project, SkillCategory } from '../types';

export const personalInfo: PersonalInfo = {
  name: "Yamuna K",
  handle: "YAMUNA.K",
  title: "AI / Machine Learning Engineer + Full-Stack Developer",
  tagline: "I build intelligent systems.",
  location: "Tamil Nadu, India",
  degree: "B.Tech in Artificial Intelligence & Data Science",
  aboutText: [
    "An aspiring AI & Software Engineer hailing from Tamil Nadu, India. Currently pursuing my B.Tech in Artificial Intelligence and Data Science.",
    "I thrive at the intersection of raw data and interactive experiences. Whether it's training machine learning models, deploying computer vision pipelines, or architecting full-stack applications, I enjoy building systems that are both highly functional and brutally efficient."
  ],
  terminalData: {
    name: "Yamuna K",
    role: "AI & Software Eng.",
    focus: "[ AI, ML, CV, Full-Stack ]",
    status: "BUILDING",
  }
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    blockId: "BLK_01",
    title: "LANGUAGES",
    icon: "terminal",
    type: "chips",
    skills: [
      { name: "PYTHON", highlight: true },
      { name: "C/C++", highlight: true },
      { name: "JAVA", highlight: true },
      { name: "JAVASCRIPT", highlight: true },
      { name: "SQL", highlight: true },
    ]
  },
  {
    id: "aiml",
    blockId: "BLK_02",
    title: "AI & MACHINE LEARNING",
    icon: "neurology",
    type: "meters",
    skills: [
      { name: "PYTORCH", level: 90 },
      { name: "TENSORFLOW", level: 85 },
      { name: "OPENCV", level: 80 },
      { name: "YOLO", level: 95 },
    ]
  },
  {
    id: "web",
    blockId: "BLK_03",
    title: "WEB STACK",
    icon: "language",
    type: "chips",
    skills: [
      { name: "REACT" },
      { name: "NODE.JS" },
      { name: "HTML/CSS" },
      { name: "TAILWIND" },
      { name: "EXPRESS" },
    ]
  },
  {
    id: "tools",
    blockId: "BLK_04",
    title: "TOOLS & ENV",
    icon: "construction",
    type: "list",
    skills: [
      { name: "GIT & GITHUB" },
      { name: "DOCKER" },
      { name: "VS CODE" },
      { name: "LINUX/BASH" },
    ]
  }
];

export const projects: Project[] = [
  {
    id: "object-detection",
    number: "01",
    title: "AI Object Detection System",
    category: "AI/ML",
    categoryLabel: "Computer Vision",
    description: "Real-time object detection pipeline optimized for edge devices, achieving 60fps inference on constrained hardware with custom YOLOv8 backbone pruning.",
    role: "Lead Engineer",
    year: "2024",
    techStack: [
      { name: "Python", variant: "primary" },
      { name: "YOLOv8", variant: "secondary" },
      { name: "OpenCV", variant: "neutral" }
    ],
    githubUrl: "https://github.com/Yamuna-97",
    demoUrl: "#",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0ZHiZFAIhelHGQ6UnIj8MkGYPJy2XC4oHkZRyIl5R3me8U7XQNT08eDPvWwb519foon9V9heZfSfk8tl83Xpl7-Q6L1RXg1utaAM3BDufhU-7Y04teR7TzG--IICF9q-aLU4H4YIXVUWmcOgLvu6d9vncBFmVPtnnEVK0Ke3pnAdPSKun_1PP9cx-1h-o9dnE7hNso8taIXXtlsn86omomRt5fHj-UPHF83mdlgGwBuMFNM_7i-w3AA",
    altText: "Neo-brutalist tech illustration showing abstract object detection bounding boxes on high contrast off-white background with electric indigo neon outlines."
  },
  {
    id: "ecommerce-platform",
    number: "02",
    title: "E-Commerce Platform Architecture",
    category: "Web",
    categoryLabel: "Full-Stack Web",
    description: "Highly scalable modular full-stack architecture handling concurrent transactions with sub-100ms latency, featuring reactive caching and robust cart state management.",
    role: "Full Stack Dev",
    year: "2024",
    techStack: [
      { name: "React", variant: "neutral" },
      { name: "Node.js", variant: "neutral" },
      { name: "Express", variant: "neutral" },
      { name: "MongoDB", variant: "neutral" },
      { name: "Redis", variant: "primary" }
    ],
    githubUrl: "https://github.com/Yamuna-97",
    demoUrl: "#",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAaehHS_6k2i8O1jLrUPmeU0SSUr9jFjfqK8d_UzveDGAhPWj3Hb4tydhG40gdyedIFAqG0x7tHyEVtu5SQXJmeiXtFa2BnUMlpByFnDwWQCJtLg51E36zHyXYjytnif4A-4EQALk7erhF_BuxhqDzwv9pdIdRsv3oxNw90-DkrNGaTiI4Xg_54rpd9dyHXXesCKilr1i7Y91qivYC0JS9qnhr3sKj3TpfmkqpdBqrEOxzIHpAUSoo54g",
    altText: "Neo-brutalist tech illustration showing 3D isometric server rack and network nodes with electric indigo and soft yellow accents."
  },
  {
    id: "sentiment-analyzer",
    number: "03",
    title: "ML Sentiment Analyzer",
    category: "AI/ML",
    categoryLabel: "NLP / ML",
    description: "A deep learning model fine-tuned on unstructured financial text and headlines to predict market sentiment and trends from real-time news streams.",
    role: "ML Engineer",
    year: "2024",
    techStack: [
      { name: "PyTorch", variant: "primary" },
      { name: "HuggingFace", variant: "secondary" },
      { name: "FastAPI", variant: "neutral" }
    ],
    githubUrl: "https://github.com/Yamuna-97",
    demoUrl: "#",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcqp2HMDc37v8cK6MqTqXM7YDpfPz3QS-U2c76-BEppVCdbZk0pxQP0aiNc8LvQbvtP408ZzQhb2yA9Hn3ug2HVZddfARiDYENhFarpBcUOh5Dyx8_MPFUz3ooWt852PUkB897ecaQwH2JErGUcbQEbCzj5gtL_fNFijwgGXItH05P7foKERk3-v7-6O7_ZvvTz2NfMWiOGm2j-ywFGZlUZl_eFoFekzQWk2TMw1uGIf-Zoe0kwO73Iw",
    altText: "Neo-brutalist visualization of natural language processing and abstract text blocks in high contrast black, white, and electric indigo."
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
