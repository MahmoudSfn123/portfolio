import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa'
import { SiCodewars } from 'react-icons/si';


// Skill categories with proper typing
export const skillCategories = {
  
  backend: [
    { name: 'PHP', icon: 'FaPhp', level: 80, color: 'from-indigo-500 to-indigo-700', iconColor: 'text-indigo-500', nameHoverColor: 'group-hover:text-indigo-500' },
    { name: 'Laravel', icon: 'SiLaravel', level: 81, color: 'from-red-500 to-red-700', iconColor: 'text-red-500', nameHoverColor: 'group-hover:text-red-500' },
    { name: 'Node.js', icon: 'FaNodeJs', level: 72, color: 'from-green-500 to-green-700', iconColor: 'text-green-500', nameHoverColor: 'group-hover:text-green-500' },
    { name: 'Express.js', icon: 'SiExpress', level: 74, color: 'from-gray-500 to-gray-700', iconColor: 'text-gray-500', nameHoverColor: 'group-hover:text-gray-500' },
    { name: 'ASP.NET', icon: 'SiDotnet', level: 64, color: 'from-purple-500 to-purple-700', iconColor: 'text-purple-500', nameHoverColor: 'group-hover:text-purple-500' },
    { name: 'C#', icon: 'TbBrandCSharp', level: 61, color: 'from-purple-600 to-purple-800', iconColor: 'text-purple-600', nameHoverColor: 'group-hover:text-purple-600' },
  ],
  frontend: [
    { name: 'React.js', icon: 'FaReact', level: 75, color: 'from-cyan-400 to-blue-500', iconColor: 'text-cyan-400', nameHoverColor: 'group-hover:text-cyan-400' },
    { name: 'JavaScript', icon: 'SiJavascript', level: 79, color: 'from-yellow-400 to-yellow-600', iconColor: 'text-yellow-400', nameHoverColor: 'group-hover:text-yellow-400' },
    { name: 'TypeScript', icon: 'SiTypescript', level: 76, color: 'from-blue-500 to-blue-700', iconColor: 'text-blue-500', nameHoverColor: 'group-hover:text-blue-500' },
    { name: 'HTML5', icon: 'FaHtml5', level: 98, color: 'from-orange-500 to-orange-700', iconColor: 'text-orange-500', nameHoverColor: 'group-hover:text-orange-500' },
    { name: 'CSS3', icon: 'FaCss3Alt', level: 95, color: 'from-blue-400 to-blue-600', iconColor: 'text-blue-400', nameHoverColor: 'group-hover:text-blue-400' },
    { name: 'SCSS', icon: 'BsFiletypeScss', level: 69, color: 'from-rose-400 to-rose-600', iconColor: 'text-rose-400', nameHoverColor: 'group-hover:text-rose-400' },
  ],
  database: [
    { name: 'MySQL', icon: 'SiMysql', level: 90, color: 'from-blue-500 to-blue-500', iconColor: 'text-blue-500', nameHoverColor: 'group-hover:text-blue-500' },
    { name: 'MongoDB', icon: 'SiMongodb', level: 73, color: 'from-green-500 to-green-700', iconColor: 'text-green-500', nameHoverColor: 'group-hover:text-green-500' },
    
  ],
  tools: [
    { name: 'Git', icon: 'FaGitAlt', level: 71, color: 'from-orange-500 to-orange-700', iconColor: 'text-orange-500', nameHoverColor: 'group-hover:text-orange-500' },
    { name: 'GitHub', icon: 'SiGithub', level: 76, color: 'from-gray-600 to-gray-800', iconColor: 'text-gray-600', nameHoverColor: 'group-hover:text-gray-600' },
    { name: 'VS Code', icon: 'VscVscode', level: 95, color: 'from-blue-500 to-blue-700', iconColor: 'text-blue-500', nameHoverColor: 'group-hover:text-blue-500' },
    { name: 'Postman', icon: 'SiPostman', level: 88, color: 'from-orange-400 to-orange-600', iconColor: 'text-orange-400', nameHoverColor: 'group-hover:text-orange-400' },
    { name: 'Docker', icon: 'FaDocker', level: 64, color: 'from-blue-500 to-blue-700', iconColor: 'text-blue-500', nameHoverColor: 'group-hover:text-blue-500' },
    { name: 'XAMPP', icon: 'SiXampp', level: 90, color: 'from-orange-500 to-orange-700', iconColor: 'text-orange-500', nameHoverColor: 'group-hover:text-orange-500' },
    { name: 'JSON Server', icon: 'VscJson', level: 90, color: 'from-yellow-400 to-yellow-600', iconColor: 'text-yellow-400', nameHoverColor: 'group-hover:text-yellow-400' },
    { name: 'Tesseract.js', icon: 'FaFileImage', level: 85, color: 'from-blue-400 to-blue-600', iconColor: 'text-blue-400', nameHoverColor: 'group-hover:text-blue-400' },
    { name: 'Ngrok', icon: 'SiNgrok', level: 75, color: 'from-pink-500 to-purple-600', iconColor: 'text-pink-500', nameHoverColor: 'group-hover:text-pink-500' },
    { name: 'Kali Linux', icon: 'SiKalilinux', level: 84, color: 'from-sky-500 to-blue-600', iconColor: 'text-sky-500', nameHoverColor: 'group-hover:text-sky-500' },
  ],
  ai: [
    { name: 'n8n', icon: 'SiN8N', level: 82, color: 'from-red-400 to-red-600', iconColor: 'text-red-400', nameHoverColor: 'group-hover:text-red-400' },
    { name: 'Ollama', icon: 'SiOllama', level: 82, color: 'from-gray-600 to-gray-800', iconColor: 'text-gray-600', nameHoverColor: 'group-hover:text-gray-600' },
    { name: 'PrismPHP', icon: 'TbBrandPrisma', level: 80, color: 'from-purple-400 to-purple-600', iconColor: 'text-purple-400', nameHoverColor: 'group-hover:text-purple-400' },
  ]
} as const;

// Export the type derived from skillCategories
export type SkillCategory = keyof typeof skillCategories;

// Skill tabs with proper typing
export const skillTabs: Array<{ id: SkillCategory; label: string; icon: string }> = [
  { id: 'frontend', label: 'Frontend', icon: '🎨' },
  { id: 'backend', label: 'Backend', icon: '⚙️' },
  { id: 'database', label: 'Database', icon: '💾' },
  { id: 'tools', label: 'Tools & DevOps', icon: '🛠️' },
  { id: 'ai', label: 'AI & Automation', icon: '🤖' },
]

export const additionalCompetencies = [
  'RESTful APIs',
  'MVC Architecture',
  'Responsive Design',
  'OCR Integration',
  'CRUD Operations',
  'Authentication Systems',
  'Admin Dashboards',
  'Price Comparison Systems',
  'Workflow Automation',
  'Code Reviews',
  'Problem Solving',
  'Team Collaboration',
  
] as const;

// Project filters
export const projectFilters = [
  { id: 'web', label: 'Web Projects' },
  { id: 'ai', label: 'AI Workflows' },
] as const;

// Project list
export const projectsData = [
  {
    id: 1,
    title: "PriceFinder",
    category: "web",
    type: "Senior Project",
    date: "Mar 2025 – Jul 2025",
    supervisor: "Dr.Abdel Salam El Hajjar",
    image: "/images/pricefinder.png",
    description: "AI-powered platform that enables users to compare product prices by uploading invoices. Uses OCR and AI to extract structured data.",
    technologies: ["Laravel", "PHP", "MySQL", "Ollama AI","Tesseract.js", "PrismPHP", "HTML5", "CSS3", "JavaScript"],
    features: [
      "OCR + AI automatic data extraction from invoices",
      "Product review and rating system",
      "Real-time price comparison across stores",
      "Community discussion forums",
      "Comprehensive admin dashboard"
    ],
    githubLink: "https://github.com/MahmoudSfn123/PriceFinder.git",
    videoLink: "https://youtu.be/ZY9LKq0jPu4"
  },
  {
    id: 2,
    title: "OGERO Admin Dashboard",
    category: "web",
    type: "Training Project",
    date: "Apr 2025 – Jun 2025",
    supervisor: "Mr.Mostafa Fares",
    image: "/images/admin.png",
    description: "Secure admin dashboard with role-based access control and hierarchical employee management system.",
    technologies: ["React.js", "Context API", "JSON Server", "SCSS"],
    features: [
      "Protected routes with authentication",
      "Role-based access control",
      "Dynamic user CRUD operations",
      "Hierarchical department structure",
      "Responsive mobile-first design"
    ],
    githubLink: "https://github.com/MahmoudSfn123/admin-console",
    videoLink: "https://youtu.be/bTQAPsaQ3YI"
  },
  {
    id: 3,
    title: "Activity Club Portal",
    category: "web",
    type: "Internship Project",
    date: "Aug 2024 – Dec 2024",
    supervisor: "Ms.Suha Mneimneh",
    image: "/images/acp.png",
    description: "Online system designed to streamline club management and enhance user engagement with dynamic admin and public sections.",
    technologies: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    features: [
      "Secure admin authentication system",
      "Dynamic user and event management",
      "Public event registration interface",
      "Real-time participation tracking",
      "Content management system"
    ],
    githubLink: "https://github.com/MahmoudSfn123/ACP-internship",
    videoLink: "https://youtu.be/KRdmw6idp3E"
  },
  
  {
  id: 5,
  title: "AI-Powered HR Automation",
  category: "ai",
  type: "Personal project",
  date: "Aug 2025 – Oct 2025",
  supervisor: "—",
  image: "/images/hr.png",
  description:
    "Smart recruitment workflow built with n8n, integrating AI, Google tools, and Airtable.",
  technologies: [
    "n8n",
    "Google Gemini AI",
    "Airtable",
    "Google Drive",
    "Google Calendar",
    "Gmail API",
    "JavaScript"
  ],
  features: [
    "Automated resume parsing and data extraction from PDF files",
    "AI-based candidate evaluation using Gemini Chat Model",
    "Dynamic questionnaire generation for shortlisted candidates",
    "Automated interview scheduling via Google Calendar",
    "Personalized email communication for interview and rejection",
    "Centralized record management in Airtable"
  ],
  githubLink: "#",
  workflowJsonLink: "/workflows/HR workflow.json",
  videoLink: "https://youtu.be/DCTunTC4488"
},
{
  id: 6,
  title: "Telegram Data Extractor",
  category: "ai",
  type: "Personal Project",
  date: "Sep 2025 – Oct 2025",
  supervisor: "—",
  image: "/images/telegram.png",
  description:
    "AI-powered Telegram bot that automates file processing, data extraction, and synchronization with Google Sheets through smart chat interactions.",
  technologies: [
    "Telegram API",
    "Google Sheets API",
    "Grok",
    "Gemini AI",
    "JavaScript"
  ],
  features: [
    "Automated message and file handling via Telegram bot",
    "Text and data extraction from uploaded documents",
    "AI-powered responses and structured data formatting",
    "Automatic updates to Google Sheets records",
    "Smart branching logic for user decisions",
    "Seamless integration with Google services"
  ],
  githubLink: "#",
  workflowJsonLink: "/workflows/Invoice Extractor.json",
  videoLink: "https://youtu.be/UoNubkCsRKw"
},
{
  id: 7,
  title: "Google AI CRUD App",
  category: "ai",
  type: "Personal Project",
  date: "Oct 2025",
  supervisor: "—",
  image: "/images/crud.png",
  description:
    "AI-powered Telegram assistant that transcribes voice messages, understands user intent, and manages Google Calendar events — including creating, updating, and deleting meetings directly through chat.",
  technologies: [
    "Telegram API",
    "Google Calendar API",
    "Google Gemini AI",
    "Speech-to-Text",
    "JavaScript"
  ],
  features: [
    "Transcribes and processes voice messages",
    "Understands and executes text or audio commands",
    "Creates, updates, and deletes Google Calendar events",
    "Provides AI-driven responses through chat",
    "Combines natural language understanding with calendar automation"
  ],
  githubLink: "#",
  workflowJsonLink: "/workflows/CRUD calendar with telegram.json",
  videoLink: "https://youtu.be/8JZRrvAG5W0"
}



  
] as const;


// Add this to your constant/constant.ts file

export const experiences = [
  {
    id: 1,
    type: "work",
    title: "Training: OGERO",
    role: "React.js Developer",
    date: "Apr 2025 - Jun 2025",
    location: "Online",
    supervisor: "Mr.Mostafa Fares",
    description: [
      "Built a secure admin dashboard using React.js with authentication system and protected routes",
      "Implemented role-based access control for hierarchical employee structure management",
      "Created dynamic user management interface with full CRUD operations",
      "Used JSON Server as mock REST API for data storage and testing",
      "Applied React Hooks and Context API for state management and access control",
      "Ensured responsive design for both desktop and mobile views"
    ],
    technologies: ["React.js", "Context API", "JSON Server", "Responsive Design"]
  },
  {
    id: 2,
    type: "work",
    title: "Training: Integrated Digital System (IDS)",
    role: "Full Stack PHP Developer",
    date: "Aug 2024 - Dec 2024",
    duration: "240 hours",
    location: "Online",
    supervisor: "Ms.Suha Mneimneh",
    description: [
      "Gained foundational skills in PHP programming including variables, data types, loops, and functions",
      "Designed and managed databases using MySQL with efficient CRUD operations",
      "Developed dynamic web applications using PHP and integrated front-end technologies",
      "Applied PHP-OOP principles such as inheritance, encapsulation, and polymorphism",
      "Collaborated with team through code reviews and project management tools",
      "Enhanced teamwork and communication skills in professional development environment"
    ],
    technologies: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "OOP"]
  }
]

export const education = [
  {
    id: 1,
    degree: "Software Engineering",
    institution: "CNAM (Conservatoire National des Arts et Métiers)",
    date: "2025 - Present",
    status: "In Progress",
    location: "Lebanon",
    description: "Advanced studies in software engineering principles, system architecture, and enterprise application development with emphasis on scalable solutions."
  },
  {
    id: 2,
    degree: "Bachelor's in Computer and Communications Network Engineering",
    institution: "Lebanese University, Faculty of Technology",
    date: "2022 - 2025",
    status: "Graduated",
    location: "Lebanon",
    description: "Specialized in network engineering, software development, and modern web technologies with focus on full-stack development and AI integration."
  },
  
]


export const contactInfo = [
  {
    id: 1,
    icon: FaEnvelope, // Use the actual component, not a string
    title: 'Email',
    value: 'Mahmoud.Saifan@hotmail.com',
    link: 'mailto:Mahmoud.Saifan@hotmail.com'
  },
  {
    id: 2,
    icon: FaPhone,
    title: 'Phone',
    value: '+961 76734127',
    link: 'tel:+96176734127'
  },
  {
    id: 3,
    icon: FaMapMarkerAlt,
    title: 'Location',
    value: 'Barja, Lebanon',
    link: null
  }
] as const;

export const socialLinks = [
  { id: 1, name: 'LinkedIn', icon: FaLinkedin, url: 'https://linkedin.com/in/mahmoud-saifan', color: 'hover:text-blue-500' },
  { id: 2, name: 'GitHub', icon: FaGithub, url: 'https://github.com/MahmoudSfn123', color: 'hover:text-slate-300' },
  { id: 3, name: 'CodeWars', icon: SiCodewars, url: 'https://www.codewars.com/users/MahmoudSfn123', color: 'hover:text-red-400' }
] as const;

export const quickLinks = [
  { id:1, name: 'Home', href: '#home' },
  { id:2, name: 'About', href: '#about' },
  { id:3, name: 'Services', href: '#services' },
  { id:4, name: 'Skills', href: '#skills' },
  { id:5, name: 'Projects', href: '#projects' },
  { id:6, name: 'Experience', href: '#experiences' },
  { id:7, name: 'Contact', href: '#contact' },
];
