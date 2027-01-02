// ============================================================
// Portfolio Data — Zelalem Belay (WordPress & Full-Stack Dev)
// ============================================================

export const PROFILE_IMAGE = "/images/Zelalem_Belay.png";

export const PERSONAL = {
  name: "Zelalem Belay",
  role: "AI-Powered Full-Stack Application Developer & WordPress Developer",
  tagline: "Building intelligent applications and professional WordPress websites.",
  subtitle:
    "I'm Zelalem Belay, an AI-powered full-stack developer and WordPress specialist building modern, user-focused web experiences.",
  email: "zelalembelay932@gmail.com",
  phone: "0994942373",
  whatsapp: "https://wa.me/+251994942373",
  linkedin: "https://linkedin.com/in/zelalem-belay-8a32212b0",
  github: "https://github.com/zelalembelay932",
  telegram: "https://t.me/Zelsh14",
  upwork: "https://www.upwork.com/freelancers/~01b9d4689d4da6461e?mp_source=share",
  location: "Adama, Oromia, Ethiopia",
  available: true,
  roles: ["AI-Powered Full-Stack Developer", "WordPress Developer", "Web Developer", "Database & Systems Developer"],
};

export const STATS = [
  { value: "5+", label: "Projects Delivered" },
  { value: "5+", label: "WordPress Sites Live" },
  { value: "2+", label: "Systems Built" },
  { value: "4", label: "Tech Stacks" },
];

// ---- SKILLS ----
export interface SkillGroup {
  category: string;
  icon: string;
  color: string;
  skills: { name: string; level: number }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend Development",
    icon: "🎨",
    color: "purple",
    skills: [
      { name: "HTML5", level: 99 },
      { name: "CSS3", level: 98 },
      { name: "JavaScript ES6+", level: 85 },
      { name: "React", level: 95 },
      { name: "Vite", level: 95 },
      { name: "Bootstrap", level: 99 },
      { name: "React Hooks", level: 96 },
      { name: "React Router", level: 94 },
      { name: "Responsive Design", level: 99 },
      { name: "UI/UX Design", level: 98 },
    ],
  },
  {
    category: "Backend Development",
    icon: "⚙️",
    color: "blue",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 96 },
      { name: "REST API Development", level: 95 },
      { name: "Authentication", level: 90 },
      { name: "JWT", level: 92 },
      { name: "Middleware", level: 94 },
      { name: "API Integration", level: 94 },
      { name: "Python", level: 90 },
      { name: "Flask Framework", level: 95 },
      { name: "PHP", level: 90 },
      { name: "Web Application Development", level: 95 },
    ],
  },
  {
    category: "Database",
    icon: "🗄️",
    color: "emerald",
    skills: [
      { name: "MySQL", level: 95 },
      { name: "SQL", level: 95 },
      { name: "Relational Database Design", level: 94 },
      { name: "Schema Optimization", level: 92 },
      { name: "Data Integration", level: 90 },
    ],
  },
  {
    category: "AI Application Development",
    icon: "🤖",
    color: "amber",
    skills: [
      { name: "Google Gemini API", level: 95 },
      { name: "AI Application Integration", level: 96 },
      { name: "RAG", level: 92 },
      { name: "Vector Embeddings", level: 90 },
      { name: "Semantic Search", level: 94 },
      { name: "Cosine Similarity", level: 95 },
      { name: "Face Recognition", level: 90 },
      { name: "OpenCV", level: 90 },
      { name: "Attendance Systems", level: 95 },
    ],
  },
  {
    category: "WordPress Development",
    icon: "WordPress",
    color: "cyan",
    skills: [
      { name: "WordPress Development", level: 95 },
      { name: "Theme Development", level: 90 },
      { name: "WordPress Plugins & Customization", level: 95 },
      { name: "WooCommerce", level: 92 },
      { name: "Elementor / Page Builders", level: 90 },
      { name: "Website Maintenance", level: 92 },
      { name: "Custom HTML/CSS/JavaScript", level: 98 },
    ],
  },
  {
    category: "Development Tools",
    icon: "🛠️",
    color: "slate",
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 90 },
      { name: "Postman", level: 96 },
      { name: "Trello", level: 90 },
      { name: "npm", level: 98 },
      { name: "ESLint", level: 90 },
      { name: "Vitest", level: 90 },
      { name: "Problem Solving", level: 92 },
      { name: "DevOps Basics", level: 92 },
      { name: "Technical Documentation", level: 95 },
      { name: "cPanel / Hosting", level: 90 },
    ],
  },
];

// ---- PROJECTS ----
export interface Project {
  id: number;
  title: string;
  client: string;
  category: string;
  color: string;
  badge: string;
  summary: string;
  description: string;
  techs: string[];
  features: string[];
  outcome: string;
  liveUrl?: string;
  githubUrl?: string;
  icon: string;
}

export const PROJECTS: Project[] = [
  {
    id: 8,
    title: "AI-Powered Evangadi Forum",
    client: "AI-Powered Educational Q&A Platform",
    category: "AI-Powered Educational Q&A",
    color: "amber",
    badge: "AI / Full-Stack",
    icon: "💬",
    summary:
      "An AI-powered educational question-and-answer platform combining full-stack development with intelligent assistance and document-based knowledge retrieval.",
    description:
      "A full-stack educational Q&A platform with AI-assisted question and answer workflows, semantic question discovery, and document-grounded question answering.",
    techs: [
      "React",
      "Vite",
      "JavaScript",
      "Node.js",
      "Express",
      "MySQL",
      "Google Gemini API",
    ],
    features: [
      "User authentication",
      "Question and answer management",
      "Semantic search and similar question discovery",
      "AI question draft coaching",
      "AI answer relevance evaluation",
      "PDF uploads and processing",
      "Vector embeddings",
      "RAG-based document question answering",
    ],
    outcome:
      "Brings community Q&A, semantic discovery, AI assistance, and document-grounded answers together in one platform.",
    githubUrl:
      "https://github.com/zelalembelay932/Evangadi-Forum",
    liveUrl: "https://aipoweredevangadiforum.zelalem.tech/",
  },
  {
    id: 9,
    title: "ChatGPT-Inspired AI Assistant",
    client: "Conversational AI Application",
    category: "AI Assistant",
    color: "purple",
    badge: "Gemini AI",
    icon: "✨",
    summary:
      "A full-stack conversational AI application using Google Gemini to generate responses and maintain conversation history.",
    description:
      "A ChatGPT-inspired conversational assistant powered by Google Gemini, with persistent chat history and context from recent conversations.",
    techs: [
      "React",
      "Vite",
      "JavaScript",
      "Node.js",
      "Express",
      "MySQL",
      "Google Gemini API",
    ],
    features: [
      "Conversational user interface",
      "Persistent chat history",
      "Contextual conversation handling",
      "Markdown-rendered AI responses",
      "Loading indicators",
      "Token usage tracking",
    ],
    outcome:
      "Provides a Gemini-powered conversation experience with saved history, recent context, and token usage tracking.",
    githubUrl:
      "https://github.com/zelalembelay932/chatgpt-clone",
    liveUrl: "https://chat.zelalem.tech",
  },
  {
    id: 10,
    title: "Netflix-Inspired Movie Browsing Application",
    client: "Movie Browsing Frontend",
    category: "Movie Browsing Frontend",
    color: "blue",
    badge: "Movie Frontend",
    icon: "🎬",
    summary:
      "A responsive movie and television catalogue interface that integrates the TMDB API to display dynamically loaded entertainment content.",
    description:
      "A Netflix-inspired movie browsing frontend for exploring dynamically loaded movie and television content, without video streaming functionality.",
    techs: [
      "React",
      "Vite",
      "JavaScript",
      "Axios",
      "TMDB API",
      "Swiper",
      "CSS Modules",
    ],
    features: [
      "Featured movie banner",
      "Dynamic movie and television categories",
      "Movie posters",
      "Interactive horizontal carousels",
      "TMDB API integration",
      "Responsive browsing interface",
    ],
    outcome:
      "Enables responsive browsing of movie and television catalogues through dynamically loaded categories and carousels.",
    githubUrl: "https://github.com/zelalembelay932/Netflix",
    liveUrl: "https://netmovies.zelalem.tech",
  },
  {
    id: 1,
    title: "Website Development for Pharma/Biotech Company",
    client: "Advanced Cellular Solutions Cellsys Biosciences",
    category: "WordPress Corporate",
    color: "cyan",
    badge: "WordPress",
    icon: "🔬",
    summary:
      "Full professional WordPress website for a biotech company specializing in human cell biology and research solutions.",
    description:
      "Designed and developed a comprehensive corporate website for Cellsys Biosciences — a biotech company providing high-quality human biological materials and advanced research solutions to pharmaceutical and academic organizations.",
    techs: [
      "WordPress",
      "PHP",
      "CSS3",
      "JavaScript",
      "WooCommerce",
      "Elementor",
    ],
    features: [
      "Multi-section product catalog (primary cells, organoids, bioservices)",
      "Quality pipeline showcase with visual steps",
      "Research sector pages and use-case landing areas",
      "Contact & feasibility request form",
      "Fully responsive and SEO-optimized",
    ],
    outcome:
      "Delivered a polished, trust-building corporate web presence that positions Cellsys as a premium scientific solutions provider.",
    liveUrl: "https://cellsysbiosciences.com",
  },
  {
    id: 2,
    title: "Yeti Fashion Design",
    client: "Yeti Fashion Design Training & Production PLC",
    category: "WooCommerce Store",
    color: "purple",
    badge: "WooCommerce",
    icon: "👗",
    summary:
      "Full WooCommerce e-commerce platform for an Ethiopian fashion design company offering traditional and modern clothing.",
    description:
      "Built a complete e-commerce website with WooCommerce for Yeti Fashion Design Training and Production PLC. The store features traditional Ethiopian garments including Habesha clothes, Oromo traditional wear, and modern chiffon dresses.",
    techs: [
      "WordPress",
      "WooCommerce",
      "PHP",
      "CSS3",
      "JavaScript",
      "Payment Gateway",
    ],
    features: [
      "Full e-commerce product catalog with multiple categories",
      "Shopping cart, checkout, and order management",
      "Product gallery with detailed listings",
      "Fashion design training service pages",
      "Multiple branch locations displayed",
      "Mobile-first responsive design",
    ],
    outcome:
      "Enabled the business to sell fashion products online, reach customers across Ethiopia, and showcase their training services.",
    liveUrl: "https://yetifashiondesign.zelalem.tech",
  },
  {
    id: 3,
    title: "SAfire Collection",
    client: "SAfire Collection – Cape Town Premium Fireplace Retailer",
    category: "WordPress E-Commerce",
    color: "orange",
    badge: "WordPress",
    icon: "🔥",
    summary:
      "Premium product catalog website for a South African fireplace and braai brand, featuring 87+ products across 11 categories, an interactive Room Calculator, and a Steel Grade education guide.",
    description:
      "Designed and developed a sophisticated WordPress product showcase website for SAfire Collection — Cape Town's premier fireplace, firepit, and braai grill brand with 20+ years of craftsmanship. The site blends luxury aesthetics with practical utility, giving homeowners and agents the tools to choose and enquire about the right product for their space.",
    techs: [
      "WordPress",
      "Elementor",
      "PHP",
      "CSS3",
      "JavaScript",
      "WooCommerce / Custom Post Types",
      "Contact Forms",
    ],
    features: [
      "87-product catalog organized across 11 curated collections (Wood, Gas, Suspended, Braai, Pizza Ovens, etc.)",
      "Interactive Room Volume Calculator to match fireplace size to room dimensions",
      "Steel Grade Suitability Guide — educational content for coastal vs. inland environments",
      "Featured Products section with filterable category tabs",
      "Dedicated Agents page for trade and distributor network",
      "Quote enquiry form with 24-hour response workflow",
      "Animated stats section (20+ years, 87 products, 7-day support)",
      "Fully responsive premium design with brand-consistent dark/fire-tone palette",
    ],
    outcome:
      "A visually premium, content-rich product website that educates buyers, showcases the full collection, and channels qualified leads to the sales team through structured enquiry flows.",
    liveUrl: "https://safirecollection.zelalem.tech/",
  },
  {
    id: 4,
    title: "Excelinwork",
    client: "Ankush Agrawal – Business Efficiency & Automation Consultant",
    category: "WordPress Business",
    color: "blue",
    badge: "WordPress",
    icon: "⚡",
    summary:
      "Professional consulting website for a Fiverr Level-2 automation expert, showcasing Excel, VBA, Google Sheets, and AI automation services with live case studies and a product store.",
    description:
      "Built a full-featured WordPress business website for Excelinwork — a business efficiency and automation consultancy with 12+ years of expertise and 513+ Fiverr reviews. The site positions the client as a premium consultant, presenting services, verified case studies, downloadable product templates, and a structured lead-capture system.",
    techs: [
      "WordPress",
      "Elementor",
      "PHP",
      "CSS3",
      "JavaScript",
      "Contact Forms",
    ],
    features: [
      "8 clearly defined service sections with outcome-focused copywriting",
      "Case study portfolio with problem/solution/impact structure",
      "Ready-made product store with pricing cards and WhatsApp CTA",
      "Animated KPI counters (hours saved, error rate, efficiency)",
      "Verified client testimonials section with star ratings",
      "Multi-field lead capture form with service area and budget selectors",
      "Sticky navigation with WhatsApp quick-contact integration",
      "Fully responsive, conversion-optimized layout",
    ],
    outcome:
      "A high-converting consulting website that communicates credibility and drives client inquiries through structured social proof, outcome-focused service pages, and direct WhatsApp lead generation.",
    liveUrl: "https://excelinwork.zelalem.tech/",
  },

  {
    id: 5,
    title: "Jora Defense Club",
    client: "Jora Taekwondo & Martial Arts Club",
    category: "WordPress Business",
    color: "emerald",
    badge: "WordPress",
    icon: "🥋",
    summary:
      "Modern WordPress website for a Taekwondo club featuring training programs, instructors, and membership enrollment.",
    description:
      "Created a fully functional, visually engaging WordPress website for Jora Defense Club — a martial arts organization offering Taekwondo training programs for all age groups.",
    techs: [
      "WordPress",
      "PHP",
      "CSS3",
      "JavaScript",
      "Elementor",
      "Contact Forms",
    ],
    features: [
      "Training programs by age group (Little Tigers, Youth, Adult, Elite)",
      "Instructor profile pages with credentials",
      "Testimonials and social proof section",
      "Free trial session sign-up form",
      "Philosophy and mission sections",
      "Responsive, modern design",
    ],
    outcome:
      "Professional online presence that communicates the club's quality and credibility, helping attract new students.",
    liveUrl: "http://joradefenescclub.zelalem.tech",
  },
  {
    id: 6,
    title: "Complaint Management System",
    client: "Web Application Project",
    category: "Python / Flask System",
    color: "blue",
    badge: "Python Flask",
    icon: "📋",
    summary:
      "Full-stack complaint tracking system where users submit complaints and admins manage, track, and resolve them.",
    description:
      "Developed a web-based Complaint Management System using Python Flask, MySQL, and Bootstrap. The system allows users to submit, track, and follow up on complaints, while administrators have a dashboard to manage and resolve all submissions.",
    techs: [
      "Python",
      "Flask",
      "MySQL",
      "Bootstrap",
      "HTML5",
      "JavaScript",
      "SMTP",
    ],
    features: [
      "User complaint submission with categorization",
      "Admin dashboard for complaint management",
      "Status tracking: Pending, In Progress, Resolved",
      "Email notification system for status updates",
      "Role-based access (User vs Admin)",
      "Responsive mobile-first interface",
    ],
    outcome:
      "Delivered a functional, clean complaint workflow system with real-time status tracking and full admin control.",
    githubUrl: "https://github.com/zelalembelay932/Complaint-Management-System",
  },
  {
    id: 7,
    title: "Face Recognition Attendance System",
    client: "Adama Polytechnic College",
    category: "AI / Computer Vision",
    color: "amber",
    badge: "AI System",
    icon: "👁️",
    summary:
      "Automated face recognition attendance system built for Adama Polytechnic College using OpenCV and Python.",
    description:
      "Designed and developed a Face Recognition Attendance System for Adama Polytechnic College. The system uses real-time camera input, face detection, and recognition to automatically log attendance in a MySQL database, eliminating manual roll-calling.",
    techs: [
      "Python",
      "OpenCV",
      "MySQL",
      "Flask",
      "HTML5",
      "JavaScript",
      "Bootstrap",
    ],
    features: [
      "Real-time face detection and recognition via webcam",
      "Automatic attendance recording to MySQL database",
      "Student enrollment and facial data management",
      "Attendance reports with date filtering",
      "Admin web interface for management",
      "Built for Adama Polytechnic College",
    ],
    outcome:
      "Automated the attendance process for the college, reducing errors and saving significant manual effort daily.",
    githubUrl: "https://github.com/zelalembelay932",
  },
];

// ---- SERVICES ----
export interface Service {
  id: number;
  title: string;
  desc: string;
  icon: string;
  color: string;
  capabilities: string[];
  technologies: string[];
}

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "AI-Powered Full-Stack Application Development",
    desc: "Building intelligent, scalable, and modern web applications using React, Node.js, Express.js, and MySQL, integrated with AI technologies to create smarter digital experiences and solve real-world business problems.",
    icon: "BrainCircuit",
    color: "amber",
    capabilities: [
      "Full-stack web application development using React and Node.js.",
      "Modern frontend development using React and Vite.",
      "Backend development using Node.js and Express.js.",
      "REST API development and integration.",
      "MySQL database design and integration.",
      "Authentication and authorization.",
      "AI integration using Google Gemini API and other compatible AI APIs.",
      "AI-powered chatbots and conversational applications.",
      "Retrieval-Augmented Generation (RAG).",
      "AI-powered information retrieval.",
      "AI-based question answering.",
      "Secure communication between frontend, backend, and AI providers.",
    ],
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MySQL",
      "REST APIs",
      "Google Gemini API",
      "RAG",
      "AI Integration",
    ],
  },
  {
    id: 2,
    title: "Web Application Development",
    desc: "Custom web-based systems built with Python Flask, MySQL, and Bootstrap for real business processes.",
    icon: "Code2",
    color: "emerald",
    capabilities: [
      "Custom web application development using Python and Flask.",
      "Backend business logic and application workflows.",
      "MySQL database integration.",
      "Database-driven CRUD operations.",
      "Form handling and server-side validation.",
      "Responsive web interfaces using Bootstrap.",
      "Custom business and management systems.",
    ],
    technologies: ["Python", "Flask", "MySQL", "SQL", "Bootstrap", "HTML5", "CSS3", "JavaScript"],
  },
  {
    id: 3,
    title: "WordPress Website Development",
    desc: "Custom WordPress websites tailored to your brand from business portfolios to complex multi-page platforms.",
    icon: "Globe",
    color: "cyan",
    capabilities: [
      "Custom WordPress website development.",
      "Professional multi-page business websites.",
      "Elementor page design and customization.",
      "WordPress theme customization.",
      "Plugin installation and configuration.",
      "Custom HTML, CSS, and JavaScript enhancements.",
      "Responsive website development.",
      "Contact forms and functional website sections.",
      "Website structure and basic on-page SEO setup.",
    ],
    technologies: ["WordPress", "Elementor", "PHP", "HTML5", "CSS3", "JavaScript", "WordPress Plugins", "Responsive Design"],
  },
  {
    id: 4,
    title: "WooCommerce E-Commerce",
    desc: "Full-featured online stores with product management, payments, cart, and order management.",
    icon: "ShoppingCart",
    color: "purple",
    capabilities: [
      "WooCommerce online store setup.",
      "Product and category management.",
      "Product variations and attributes.",
      "Shopping cart and checkout configuration.",
      "Payment gateway integration.",
      "Order and customer management.",
      "Storefront customization.",
      "Responsive e-commerce design.",
      "Checkout and payment flow testing.",
    ],
    technologies: ["WordPress", "WooCommerce", "Elementor", "PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "Payment Gateway Integration"],
  },

  {
    id: 5,
    title: "Complaint & Management Systems",
    desc: "Custom workflow systems for tracking, managing, and resolving complaints or operational tasks.",
    icon: "ClipboardList",
    color: "amber",
    capabilities: [
      "Custom complaint submission systems.",
      "Complaint tracking and status management.",
      "Database-driven management workflows.",
      "Administrative management interfaces.",
      "Record creation, editing, and deletion.",
      "Search and filtering functionality.",
      "Data management and reporting.",
      "Responsive management interfaces.",
    ],
    technologies: ["Python", "Flask", "MySQL", "SQL", "Bootstrap", "HTML5", "CSS3", "JavaScript"],
  },
  {
    id: 6,
    title: "Face Recognition Systems",
    desc: "AI-powered attendance and access systems using OpenCV and machine learning.",
    icon: "ScanFace",
    color: "pink",
    capabilities: [
      "Computer vision application development.",
      "Webcam-based image capture.",
      "Face detection and recognition using OpenCV.",
      "Face enrollment and identity management.",
      "Automated attendance recording.",
      "MySQL attendance data storage.",
      "Attendance history and reporting.",
      "Web-based administration interface.",
    ],
    technologies: ["Python", "OpenCV", "MySQL", "Flask", "Computer Vision", "HTML5", "CSS3", "JavaScript", "Bootstrap"],
  },
  {
    id: 7,
    title: "Database Design & Integration",
    desc: "Proper MySQL schema design, relational modeling, and seamless integration with web applications.",
    icon: "Database",
    color: "teal",
    capabilities: [
      "MySQL database design.",
      "Relational database modeling.",
      "Table and relationship design.",
      "Primary and foreign key implementation.",
      "SQL query development.",
      "Database integration with Flask applications.",
      "Database integration with Node.js and Express.",
      "CRUD operations and data management.",
      "Database query troubleshooting and optimization where appropriate.",
    ],
    technologies: ["MySQL", "SQL", "Python", "Flask", "Node.js", "Express.js", "Relational Database Design"],
  },
  {
    id: 8,
    title: "Responsive UI Development",
    desc: "Pixel-perfect, mobile-first UI/UX with Bootstrap, CSS3, and JavaScript.",
    icon: "Layout",
    color: "violet",
    capabilities: [
      "Responsive frontend development.",
      "Mobile-first interface design.",
      "Semantic HTML structure.",
      "CSS layouts using Flexbox and Grid.",
      "Bootstrap responsive components.",
      "JavaScript interactive elements.",
      "React component-based interfaces.",
      "Cross-device layout testing.",
      "Consistent typography and visual hierarchy.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript ES6+", "Bootstrap", "React", "Vite"],
  },
  {
    id: 9,
    title: "Website Maintenance & Improvement",
    desc: "Ongoing updates, security patches, speed optimization, and feature additions for existing sites.",
    icon: "Wrench",
    color: "slate",
    capabilities: [
      "WordPress content updates.",
      "WordPress theme and plugin updates.",
      "Website bug fixing.",
      "Layout and responsive issue correction.",
      "Plugin configuration and compatibility checks.",
      "Performance improvement.",
      "Existing website customization.",
      "New feature implementation.",
      "Website functionality testing.",
    ],
    technologies: ["WordPress", "Elementor", "WordPress Plugins", "HTML5", "CSS3", "JavaScript", "PHP"],
  },
  {
    id: 10,
    title: "Dashboard & Admin Panels",
    desc: "Clean, functional admin panels with data tables, charts, and user management.",
    icon: "LayoutDashboard",
    color: "orange",
    capabilities: [
      "Custom dashboard development.",
      "Administrative management interfaces.",
      "Data tables and structured data presentation.",
      "CRUD operations.",
      "User and record management.",
      "Search, filtering, and pagination.",
      "Charts and data visualization.",
      "REST API integration.",
      "MySQL database integration.",
      "Responsive dashboard interfaces.",
    ],
    technologies: ["React", "JavaScript", "Node.js", "Express.js", "Python", "Flask", "MySQL", "Bootstrap", "REST APIs"],
  },
  {
    id: 11,
    title: "Business Website Design",
    desc: "Professional, modern business websites that build credibility and generate leads.",
    icon: "Building2",
    color: "blue",
    capabilities: [
      "Professional business website design.",
      "Homepage and landing page development.",
      "About, Services, and Contact pages.",
      "Brand-consistent layouts.",
      "Lead-generation sections.",
      "Contact form integration.",
      "Responsive business website design.",
      "Clear navigation and call-to-action sections.",
      "Basic on-page SEO structure.",
    ],
    technologies: ["WordPress", "Elementor", "HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design"],
  },
];

// ---- EDUCATION ----
export const EDUCATION = {
  institution: "Adama Polytechnic College",
  degree: "Diploma in Web Development and Database Administration",
  period: "2022 — 2024",
  location: "Adama, Oromia, Ethiopia",
  highlights: [
    "Web Development (HTML, CSS, JavaScript, PHP)",
    "Database Administration (MySQL, SQL, Database Design)",
    "Network Fundamentals and System Administration",
    "Software Engineering Principles",
    "Practical project-based curriculum",
  ],
  description:
    "Completed a comprehensive technical program focused on modern web development and database administration. Applied learning through real-world projects including management systems, websites, and AI-powered tools.",
};

export const EVANGADI_EDUCATION = {
  institution: "Evangadi Tech Academy",
  program: "AI-Powered Full-Stack Application Development",
  duration: "Six months",
  status: "Completed",
  description:
    "Completed a six-month professional training program focused on modern full-stack application development, frontend development, backend engineering, database management, API integration, and AI-powered application development.",
  repository:
    "https://github.com/zelalembelay932/AI-Powered-Fullstack-Application-Development",
  learningAreas: [
    {
      category: "Frontend",
      skills: ["HTML5", "CSS3", "JavaScript ES6+", "React", "Vite", "Bootstrap", "React Hooks", "React Router"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express.js", "REST APIs", "Authentication", "Authorization", "Middleware"],
    },
    {
      category: "Database",
      skills: ["MySQL", "SQL", "Relational Database Design"],
    },
    {
      category: "AI Application Development",
      skills: ["Google Gemini API", "AI Integration", "Retrieval-Augmented Generation (RAG)", "Vector Embeddings", "Semantic Search", "Cosine Similarity", "PDF Processing"],
    },
    {
      category: "Development Tools",
      skills: ["Git", "GitHub", "Postman", "Trello", "npm", "Vitest", "ESLint"],
    },
  ],
};

export interface EducationCertificate {
  id: number;
  institution: string;
  title: string;
  issuer?: string;
  period?: string;
  credentialUrl: string;
  summary?: string;
  skills?: string[];
  image?: string;
}

export const EDUCATION_CERTIFICATES: EducationCertificate[] = [
  {
    id: 1,
    institution: "Simplilearn",
    title: "Full-Stack Development 101",
    issuer: "Professional Development Certificate",
    period: "Completed",
    credentialUrl:
      "https://drive.google.com/file/d/1qNCfvBrKuiiFiWRrwFfWaEf-aPwXlMkf/view?usp=drive_link",
    summary:
      "Portfolio-ready certificate showing continued training in full-stack web development foundations, including frontend interfaces, backend logic, databases, and project workflow.",
    skills: [
      "Full-stack development fundamentals",
      "Frontend and backend workflow",
      "Database-driven applications",
      "Web application structure",
      "Project-based learning",
    ],
    image: "/images/simpleilearn.png",
  },
  {
    id: 2,
    institution: "Evangadi Academy",
    title: "AI-Powered Full-Stack Application Development",
    issuer: "Evangadi Tech Academy",
    period: "Completed",
    credentialUrl:
      "https://drive.google.com/file/d/16e1bs_JOXTSKrEs241WJUiXuoxNv9Yb1/view?usp=sharing",
    summary:
      "Completed a six-month professional training program focused on modern full-stack application development, frontend development, backend engineering, database management, API integration, and AI-powered application development.",
    skills: [
      "Full-Stack Application Development",
      "Node.js and Express.js Backend Development",
      "MySQL and Relational Database Management",
      "Google Gemini API Integration",
      "AI-Powered Application Development",
      "Retrieval-Augmented Generation (RAG)",
      "Agile Project Management with Trello",
    ],
    image: "/images/Zelalem-evangadi-Certificates.jpg",
  },
];












// ---- TESTIMONIALS ----
export interface Testimonial {
  id: number;
  clientName: string;
  role?: string;
  company?: string;
  platform: "Upwork" | "LinkedIn" | "Direct Client";
  project: string;
  review: string;
  projectStatus?: string;
  rating?: number;
  date?: string;
  sourceUrl?: string;
  screenshot?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    clientName: "Upwork Client",
    platform: "Upwork",
    project: "Website Development for Pharma/Biotech Company",
    review: "Very Committed and helpful. Patiently handled the project. Thanks",
    projectStatus: "Completed successfully",
    rating: 5,
    screenshot: "/images/testimonials/upwork-pharma-biotech-review.webp",
    
  },
  {
    id: 2,
    clientName: "Oliyad Desalegn",
    platform: "LinkedIn",
    project: "Jora Defense Club Website Development",
    review: "He demonstrated professionalism, commitment, and a good understanding of our website requirements. I appreciate his work and would recommend him for WordPress website development projects.",
    date: "December 28, 2026",
    screenshot: "/images/testimonials/linkedin-jora-defense-recommendation.webp",
  },
];

// ---- TRUST METRICS ----
export const TRUST_METRICS = [
  { value: "5+", label: "Projects Delivered", sub: "Real-world web & systems projects" },
  { value: "5+", label: "Live WordPress Sites", sub: "Production sites running today" },
  { value: "2", label: "Custom Systems Built", sub: "Flask-based web applications" },
  { value: "1", label: "AI System Deployed", sub: "Face recognition at a college" },
  { value: "6+", label: "Technologies Mastered", sub: "Across full stack and AI" },
  { value: "100%", label: "Client-First Approach", sub: "Focused on quality and delivery" },
];

// ---- BLOG POSTS ----
export const BLOG_POSTS = [
  {
    id: 1,
    title: "How I Built a Production-Ready WordPress E-Commerce Site for a Fashion Brand",
    excerpt: "A behind-the-scenes walkthrough of the Yeti Fashion WooCommerce project — from requirements to deployment.",
    date: "March 2026",
    readTime: "8 min read",
    category: "WordPress",
    color: "cyan",
    tags: ["WordPress", "WooCommerce", "E-Commerce"],
  },
  {
    id: 2,
    title: "Building a Flask + MySQL Complaint Management System from Scratch",
    excerpt: "Step-by-step guide on designing the data model, building the Flask backend, and deploying the complaint system.",
    date: "February 2026",
    readTime: "10 min read",
    category: "Python / Flask",
    color: "purple",
    tags: ["Python", "Flask", "MySQL"],
  },
  {
    id: 3,
    title: "Face Recognition with OpenCV: Building an Attendance System",
    excerpt: "How I built a real-time face recognition attendance system for a polytechnic college using Python and OpenCV.",
    date: "January 2026",
    readTime: "12 min read",
    category: "AI / Computer Vision",
    color: "emerald",
    tags: ["Python", "OpenCV", "AI"],
  },
];
