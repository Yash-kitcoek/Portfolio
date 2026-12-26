// ALL THE TEXT ON THE SITE IS IN THIS FILE.
// To change words, or to add or remove an item, edit it here.

export const profile = {
  name: "Yash Gaikwad",
  photo: "https://github.com/Yash-kitcoek.png",
  status: "Open to SDE / Full-Stack / AI-ML internships",
  typingTitles: ["Full-Stack Developer", "AI/ML Engineer", "Software Developer", "Problem Solver"],
  intro:
    "B.Tech CSE (AI & ML) student and former Full Stack Developer Intern at Ricoz Innovation. I design, build, and ship full-stack and AI-powered systems end-to-end — RAG, LLM and computer-vision apps included — with 200+ LeetCode problems solved.",
  email: "yashgaikwad5516@gmail.com",
  location: "Kolhapur, India",
};

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/Yash-kitcoek" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/yash-gaikwad06/" },
  { name: "LeetCode", url: "https://leetcode.com/u/Yash__12345/" },
];

// Each id must match the id of a <Section>.
export const menuLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "approach", label: "Approach" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: "200+", label: "LeetCode Problems Solved" },
  { value: "4", label: "Full-Stack & AI Projects Built" },
  { value: "4", label: "Hackathon & Competition Awards" },
  { value: "1", label: "Full-Stack Internship" },
];

export const about = [
  "I'm Yash Gaikwad, a B.Tech Computer Science & Engineering student specialising in Artificial Intelligence & Machine Learning at Kolhapur Institute of Technology (CGPA 8.2, graduating 2028). I design, build, and deploy full-stack and AI-powered systems end-to-end — from database schema through production deployment.",
  "As a Full Stack Developer Intern at Ricoz Innovation I built SolarFlow OS — a role-based solar installation workflow platform on Next.js, Express and MongoDB. My own projects include NutriVision (YOLO food detection, Whisper voice logging and RAG diet coaching), Thinkly (a RAG study assistant) and Lumora (an AI productivity platform), all live and deployed.",
  "I've solved 200+ problems on LeetCode, won and placed at several hackathons, and I'm looking for an SDE, Full-Stack or AI/ML internship where I can ship real features from day one.",
];

export const steps = [
  {
    title: "Design end-to-end",
    description:
      "Every project starts with the data model — schemas, relationships, and API contracts — before a single UI component gets built.",
  },
  {
    title: "Own it solo, or lead the frontend",
    description:
      "Projects built independently start to finish, and team work where I took the frontend end-to-end while integrating teammates' services cleanly.",
  },
  {
    title: "Ship to production",
    description:
      "Live deployments on Netlify, Render, Vercel and Streamlit Cloud, with Docker setups and CI configuration — not left as local-only demos.",
  },
];

export const education = {
  degree: "B.Tech in Computer Science & Engineering (AI & ML)",
  college: "Kolhapur Institute of Technology (Autonomous)",
  period: "2024 — 2028",
  location: "Kolhapur, India",
  marks: "CGPA 8.2 / 10 · HSC: 73.17% · SSC: 90.40%",
  languages: "English, Hindi, Marathi",
  subjects: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks", "Linux Internals", "AI / ML", "Full Stack"],
};

export const experiences = [
  {
    role: "Full Stack Developer Intern",
    company: "Ricoz Innovation",
    type: "Internship",
    period: "Jul 2026 — Dec 2026",
    duration: "6 mos",
    location: "India",
    repo: "https://github.com/Yash-kitcoek/Ricoz_inn_solarflow_internship",
    bullets: [
      "Built SolarFlow OS, a MERN-style full-stack solar installation workflow platform: Next.js (App Router) frontend and Express.js REST API on MongoDB.",
      "Implemented JWT authentication (httpOnly cookies) and role-based access control (RBAC) for five user roles, with server-enforced authorization and an admin approval workflow.",
      "Delivered project tracking, permit checklists with overdue flags, net-metering tracking and a contractor milestone flow with photo and invoice uploads.",
      "Secured the API with zod validation, rate limiting, helmet and validated uploads; added automated backend tests and a Docker Compose MongoDB setup.",
    ],
    skills: ["Next.js", "Express.js", "MongoDB", "JWT", "RBAC", "REST APIs", "Docker"],
  },
];

export const skills = [
  { title: "Languages", items: ["Python", "JavaScript", "TypeScript", "Java", "C++", "C", "SQL"] },
  { title: "Frontend", items: ["React", "Next.js", "Vite", "Tailwind CSS", "Context API", "HTML5", "CSS3", "Bootstrap 5", "EJS"] },
  { title: "Backend & APIs", items: ["Node.js", "Express.js", "FastAPI", "Flask", "REST API Design", "JWT Auth", "RBAC", "MVC Architecture"] },
  { title: "Databases", items: ["MongoDB (Atlas)", "Mongoose", "Firebase", "MySQL", "SQLite", "ChromaDB (Vector DB)"] },
  { title: "Auth / Cloud / DevOps", items: ["Passport.js", "Cloudinary", "Docker", "Docker Compose", "Git & GitHub", "GitHub Actions (CI)", "Jenkins (CI/CD)", "Postman", "Vercel", "Netlify", "Render", "Streamlit Cloud", "Oracle Cloud"] },
  { title: "Applied AI/ML", items: ["RAG", "LangChain", "LLMs (Groq, Llama, Ollama)", "Sentence Transformers", "Hugging Face", "YOLO", "OpenCV", "Whisper (Speech-to-Text)", "NLP", "PyTorch", "TensorFlow", "Tesseract OCR", "FFmpeg", "ElevenLabs API (TTS)"] },
];

export const projects = [
  {
    title: "Test Project",
    tag: "t",
    status: "s",
    description: "d",
    tech: ["React"],
    features: ["f"],
    demo: null,
    github: "https://github.com",
  },
  {
    title: "NutriVision",
    tag: "AI-Driven Nutrition & Fitness Coach for Indian Meals",
    status: "Live Deployment",
    description:
      "An AI nutrition assistant that detects multi-item Indian meals from a photo, estimates portions and calories, logs meals by voice, and gives RAG-powered diet guidance with allergen and health guardrails — served through a FastAPI REST backend and a React frontend.",
    tech: ["React", "Vite", "FastAPI", "Python", "YOLO", "Whisper", "ChromaDB", "Hugging Face", "Docker"],
    features: [
      "YOLO food detection + portion estimation",
      "Whisper voice meal logging",
      "RAG diet coaching (ChromaDB)",
      "Allergen / health guardrails",
      "JWT-secured accounts, FastAPI REST API",
      "Deployed on Render",
    ],
    demo: "https://nutrivision-complete-fitness-and-diet-0mv9.onrender.com/",
    github: "https://github.com/Yash-kitcoek/NutriVision-Complete-fitness-and-Diet-coach",
  },
  {
    title: "Thinkly",
    tag: "AI-Powered Study Assistant (RAG)",
    status: "Live Deployment",
    description:
      "A RAG study assistant: upload PDF, DOCX or TXT notes and get answers in five exam modes, backed by ChromaDB vector search and a Llama model on Groq, with an MCQ generator, chat history and an admin dashboard.",
    tech: ["Python", "Streamlit", "LangChain", "ChromaDB", "Sentence Transformers", "Groq (Llama)", "SQLite", "Docker"],
    features: [
      "5 modes: Viva, Short, Long, Revision, MCQ",
      "PDF / DOCX / TXT ingestion + chunking",
      "ChromaDB vector search",
      "MCQ generator with scoring",
      "Admin dashboard + chat history",
      "Docker & Jenkins deployment config",
    ],
    demo: "https://thinkly-bq48yufpgvamuyy3fpwxzs.streamlit.app/",
    github: "https://github.com/Yash-kitcoek/Thinkly",
  },
  {
    title: "Lumora",
    tag: "AI Productivity Platform",
    status: "Live Deployment",
    description:
      "An AI-powered productivity platform with smart task management, analytics dashboards, and real-time progress tracking.",
    tech: ["React", "Node.js", "Python", "Firebase"],
    features: [
      "Smart task management",
      "Analytics dashboard",
      "Real-time progress tracking",
      "React + Node.js + Firebase",
      "Deployed on Netlify",
    ],
    demo: "https://lumoraaaa.netlify.app/",
    github: "https://github.com/Yash-kitcoek/Lumora",
  },
  {
    title: "SolarFlow OS",
    tag: "Solar Installation Workflow Platform",
    status: "Internship Project · Ricoz",
    description:
      "A MERN-style workflow platform for solar installers: project tracking, permit checklists, net-metering applications and contractor milestone payouts, with role-based access for five user roles.",
    tech: ["Next.js", "Express.js", "MongoDB", "JWT", "RBAC", "zod", "Docker Compose"],
    features: [
      "JWT in httpOnly cookies + RBAC",
      "Permit checklists with overdue flags",
      "Net-metering tracking + authority scorecard",
      "Contractor milestone → payout flow",
      "zod validation, helmet, rate limiting",
      "Automated backend tests",
    ],
    demo: null,
    github: "https://github.com/Yash-kitcoek/Ricoz_inn_solarflow_internship",
  },
];

export const achievements = [
  { title: "1st Place", event: "HACKHIVE-2K26 National Hackathon" },
  { title: "Runner-Up", event: "Technovation 1.0 Hackathon" },
  { title: "Finalist", event: "KLE Hackathon" },
  { title: "1st Runner-Up", event: "KIT PBL Competition" },
];

export const certificates = [
  { title: "Full Stack Web Development", platform: "Apna College" },
  { title: "DSA in C++", platform: "Apna College" },
  { title: "Python Bootcamp Certificate", platform: "Code with Harry" },
];

export const extracurricular = "Member, Rotaract Club — KIT Sunshine (events, coordination, community service)";
