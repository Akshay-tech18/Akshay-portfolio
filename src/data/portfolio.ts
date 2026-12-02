export type AccentTone = "spider-red" | "armor-red" | "stark-gold";

export interface NavItem {
  id: string;
  label: string;
}

export interface SkillCluster {
  id: string;
  title: string;
  category: string;
  tone: AccentTone;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  tone: AccentTone;
  githubUrl: string;
}

export interface CredentialItem {
  id: string;
  kind: "Certification" | "Achievement";
  title: string;
  issuer: string;
  year?: string;
  description: string;
  tone: AccentTone;
}

export const SITE_CONFIG = {
  name: "Akshay Paradeshi",
  shortHandle: "Akshay Paradeshi",
  role: "Backend & AI Systems Developer",
  location: "Bengaluru, Karnataka",
  email: "akshayrp04@gmail.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://akshayparadeshi.vercel.app",
  tagline:
    "Building scalable Node.js backends, real-time APIs, and production RAG systems with LangChain and LangGraph.",
  education: {
    degree: "B.E. Computer Science and Engineering (Data Science)",
    institution: "New Horizon College of Engineering",
    period: "2023–Present",
    cgpa: "9.2/10",
  },
  social: {
    github: "https://github.com/Akshay-tech18",
    linkedin: "https://www.linkedin.com/in/akshay-ravindra-paradeshi-419b94302/",
    leetcode: "https://leetcode.com/u/Akshay_7001/",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

export const SKILL_CLUSTERS: SkillCluster[] = [
  {
    id: "backend",
    category: "Core Server",
    title: "Backend & Real-Time",
    tone: "spider-red",
    skills: ["Node.js", "Express", "Socket.IO", "REST APIs"],
  },
  {
    id: "ai-rag",
    category: "Applied AI",
    title: "RAG & Agentic Pipelines",
    tone: "spider-red",
    skills: [
      "LangGraph",
      "LangChain",
      "RAG Systems",
      "Groq",
      "Ollama",
      "Llama 3.2",
      "ChromaDB",
    ],
  },
  {
    id: "data",
    category: "Persistence",
    title: "Databases & ORM",
    tone: "spider-red",
    skills: ["PostgreSQL", "MySQL", "Prisma"],
  },
  {
    id: "platforms",
    category: "Languages & Client",
    title: "Languages & Mobile",
    tone: "spider-red",
    skills: ["Python", "JavaScript", "TypeScript", "React Native"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "devpilot",
    index: "01",
    title: "DevPilot",
    subtitle: "AI Project Management & Git Intelligence System",
    description:
      "Real-time project management and Git intelligence system pairing Socket.IO streaming with LangGraph and Groq LLM workflows.",
    stack: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Socket.IO",
      "LangGraph",
      "Groq",
    ],
    tone: "armor-red",
    githubUrl: "https://github.com/Akshay-tech18/MP1",
  },
  {
    id: "campus-assistant",
    index: "02",
    title: "Campus Assistant",
    subtitle: "Voice-to-Voice RAG Pipeline for Campus Robot",
    description:
      "Local voice-to-voice RAG pipeline built for a campus robot using LangChain, ChromaDB vector search, and Llama 3.2 via Ollama.",
    stack: ["Python", "LangChain", "ChromaDB", "Ollama", "Llama 3.2", "RAG Systems"],
    tone: "stark-gold",
    githubUrl: "https://github.com/Akshay-tech18/campusAssi",
  },
  {
    id: "fleet-management",
    index: "03",
    title: "Fleet Management System",
    subtitle: "Relational Backend & Fleet Operations API",
    description:
      "Structured Node.js and Express backend for vehicle tracking and fleet operations backed by PostgreSQL and Prisma ORM.",
    stack: ["Node.js", "Express", "PostgreSQL", "Prisma", "REST APIs"],
    tone: "armor-red",
    githubUrl: "https://github.com/harshaa77j/Fleet-Management-System-2.0",
  },
  {
    id: "central-nhce",
    index: "04",
    title: "Central NHCE",
    subtitle: "Campus Announcement Mobile Application",
    description:
      "Cross-platform campus announcement app built with React Native and a dedicated Node.js backend for centralized updates.",
    stack: ["React Native", "Node.js", "JavaScript"],
    tone: "stark-gold",
    githubUrl: "https://github.com/Gowtz439/Announcement-App",
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: "sap-genai",
    kind: "Certification",
    title: "SAP Certified – SAP Generative AI Developer",
    issuer: "SAP",
    description:
      "Validated proficiency in enterprise Generative AI development, prompt engineering, and grounded LLM workflows.",
    tone: "stark-gold",
  },
  {
    id: "3lc-hackathon",
    kind: "Achievement",
    title: "2nd Place – 3LC Data-Centric AI Challenge",
    issuer: "3LC Hack[AI]thon 2.0",
    year: "2026",
    description:
      "Secured 2nd place in the 3LC Data-Centric AI Challenge at 3LC Hack[AI]thon 2.0 for data-centric iteration and model optimization.",
    tone: "stark-gold",
  },
];
