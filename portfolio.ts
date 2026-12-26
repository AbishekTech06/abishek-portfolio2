// Single source of truth for all portfolio content.
// Edit this file to update the site. Only facts supplied by Abishek are included.
import profile900 from "./profile-900.webp";
import profile450 from "./profile-450.webp";

export const profile = {
  name: "ABISHEK K",
  shortName: "Abishek K",
  title: "Artificial Intelligence & Data Science Student | Aspiring AI/ML Engineer | Data Scientist",
  headline: "Building Intelligent Solutions Through AI, Data & Technology.",
  intro:
    "I am an Artificial Intelligence and Data Science undergraduate passionate about building practical technology solutions, exploring machine learning, analyzing data and developing innovative applications.",
  college: "VSB Engineering College, Karur",
  department: "Artificial Intelligence and Data Science",
  degree: "B.Tech",
  period: "2024–2028",
  cgpa: "8.5/10",
  location: "Tamil Nadu, India",
  email: "abishek.k.officl@gmail.com",
  phone: "+91 6380404055",
  phoneHref: "tel:+916380404055",
  github: "https://github.com/AbishekTech06",
  linkedin: "https://linkedin.com/in/abishek-k-9b0bb5382",
  // Put your resume PDF at public/Abishek_K_Resume.pdf and the Download Resume button will serve it.
  resumePath: "/Abishek_K_Resume.pdf",
  resumeFileName: "Abishek_K_Resume.pdf",
  photo: { src900: profile900, src450: profile450 },
};

export const typingRoles = ["AI/ML Enthusiast", "Data Science Learner", "Data Analyst", "Full Stack Developer"];

export const navItems = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Internships" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const aboutParagraphs = [
  "I am pursuing B.Tech in Artificial Intelligence and Data Science at VSB Engineering College.",
  "I am interested in Artificial Intelligence, Machine Learning, Data Science, Data Analytics and Full Stack Development.",
  "I enjoy transforming ideas into practical projects and continuously improving my technical skills through hands-on learning.",
];

export const interests = [
  "Artificial Intelligence",
  "Machine Learning",
  "Data Science",
  "Data Analytics",
  "Full Stack Development",
];

export type SkillCategory = {
  title: string;
  icon: "code" | "chart" | "globe" | "wrench";
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  { title: "Programming", icon: "code", items: ["Python", "Java", "C", "SQL"] },
  { title: "Data Science", icon: "chart", items: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn"] },
  { title: "Web Development", icon: "globe", items: ["HTML", "CSS"] },
  { title: "Tools", icon: "wrench", items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Microsoft Excel"] },
];

export const currentlyLearning = ["Power BI", "Data Analysis with Python"];

export type Project = {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  tags: string[];
  tagsLabel: string;
  github?: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "landtrace-ai",
    index: "01",
    name: "LandTrace AI",
    subtitle: "AI + GIS Land Intelligence Platform",
    category: "AI + GIS",
    description:
      "An AI-powered land intelligence platform designed to support land information analysis, GIS operations, document processing, duplicate detection and intelligent assistance.",
    tags: ["Land Analysis", "GIS Operations", "Document Processing", "Duplicate Detection", "Intelligent Assistance"],
    tagsLabel: "Focus areas",
    github: "https://github.com/AbishekTech06/-LANDTRACE-AI.git",
    demo: "https://landtrace-ai.vercel.app",
    featured: true,
  },
  {
    id: "nirbhaya-ai",
    index: "02",
    name: "Nirbhaya AI",
    subtitle: "Women Safety Intelligence Prototype",
    category: "Web Prototype",
    description:
      "An individual women-safety prototype designed around monitoring potential risk indicators and initiating an SOS alert flow when risk levels increase.",
    tags: ["HTML", "CSS"],
    tagsLabel: "Tech stack",
    demo: "https://nirbhaya-ai-server.vercel.app/",
  },
  {
    id: "iris-flower-classification",
    index: "03",
    name: "Iris Flower Classification",
    subtitle: "Machine Learning Classification Project",
    category: "Machine Learning",
    description:
      "A machine learning project that classifies Iris flower species using dataset preprocessing, feature scaling and a trained classification model.",
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    tagsLabel: "Tech stack",
    github: "https://github.com/AbishekTech06/CodeAlpha_IrisFlowerClassification",
  },
  {
    id: "unemployment-analysis",
    index: "04",
    name: "Unemployment Analysis",
    subtitle: "Data Science and Exploratory Data Analysis",
    category: "Data Science · EDA",
    description:
      "Analyzed Indian unemployment data to explore trends and patterns across states and union territories using Python data analysis and visualization techniques.",
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    tagsLabel: "Tech stack",
    github: "https://github.com/AbishekTech06/CodeAlpha_UnemploymentAnalysis",
  },
  {
    id: "edbytes-analytics",
    index: "05",
    name: "Data Analytics Internship Projects",
    subtitle: "EdBytes Data Analytics",
    category: "Data Analytics",
    description:
      "Hands-on data analytics tasks involving data cleaning, Excel analysis, pivot tables, charts and Python-based exploratory analysis.",
    tags: ["Python", "SQL", "Excel", "Data Visualization"],
    tagsLabel: "Tech stack",
  },
];

export const internships = [
  {
    company: "CodeAlpha",
    role: "Data Science Internship",
    work: "Iris Flower Classification and Unemployment Analysis projects.",
    projectIds: ["iris-flower-classification", "unemployment-analysis"],
  },
  {
    company: "EdBytes",
    role: "Data Analytics Intern",
    work: "Practical data analytics tasks using Python, Excel and data visualization.",
    projectIds: ["edbytes-analytics"],
  },
];

export const education = [
  {
    title: "B.Tech – Artificial Intelligence and Data Science",
    place: "VSB Engineering College, Karur",
    period: "2024–2028",
    score: "CGPA: 8.5/10",
    current: true,
  },
  { title: "Higher Secondary (12th)", place: "", period: "", score: "90%", current: false },
  { title: "Secondary (10th)", place: "", period: "", score: "72%", current: false },
];

export const certifications = [
  { title: "Java", issuer: "Infosys Springboard", status: "Completed" },
  { title: "Python Programming Fundamentals", issuer: "Online Certification", status: "Certified" },
  { title: "Data Analysis with Python", issuer: "", status: "In Progress" },
];
