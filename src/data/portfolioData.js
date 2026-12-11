export const PERSONAL_INFO = {
  name: "Krishna Shethna",
  wordmark: "KRISHNA SHETHNA",
  designation: "AI & Machine Learning Developer | Data Science",
  location: "Surat, Gujarat, India",
  phone: "+91 9662713322",
  phoneHref: "tel:+919662713322",
  email: "krishnashethna02@gmail.com",
  emailHref: "mailto:krishnashethna02@gmail.com",
  linkedin: "https://www.linkedin.com/in/krishna-shethna-864a0131a/",
  github: "https://github.com/SKrishna-28005",
  cgpa: "9.68/10",
  availability: "Available for AI/ML & Data Science Internships",
  resumePath: `${import.meta.env.BASE_URL}Krishna_Shethna_Resume.pdf`,
  resumeFilename: "Krishna_Shethna_Resume.pdf",
  photoPath: `${import.meta.env.BASE_URL}profile.jpg`,
};

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const PROJECTS = [
  {
    id: "automl-web-app",
    title: "AutoML Web Application",
    category: "Machine Learning",
    summary:
      "Automated machine learning web application supporting data preprocessing, classification, regression, model evaluation, and model export.",
    details:
      "The application simplifies the machine learning workflow by bringing essential model-building capabilities into one platform, allowing users to preprocess tabular datasets, run classification and regression pipelines, evaluate models, and export trained artifacts.",
    highlights: [
      "End-to-end preprocessing, training, and evaluation workflow",
      "Supports both classification and regression tasks",
      "Includes trained model export for downstream use",
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "Machine Learning",
      "Data Preprocessing",
      "Classification",
      "Regression",
    ],
  },
  {
    id: "ai-digital-twin",
    title: "AI Digital Twin for Small Businesses",
    category: "Predictive Analytics and AI",
    summary:
      "Business simulation and forecasting solution built on synthetic business data, feature engineering, and XGBoost sales forecasting.",
    details:
      "Developed a simulation-based business analysis pipeline encompassing synthetic data generation, data preprocessing, exploratory data analysis, feature engineering, and XGBoost-based sales forecasting.",
    highlights: [
      "Synthetic business data generation and exploratory analysis",
      "Structured feature engineering for tabular forecasting",
      "Sales forecasting with XGBoost and scenario simulation",
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "XGBoost",
      "Feature Engineering",
      "Data Analysis",
    ],
  },
  {
    id: "student-exam-assistant",
    title: "Student Exam Assistant",
    category: "Generative AI and RAG",
    summary:
      "Retrieval-Augmented Generation assistant designed to provide context-aware answers grounded in educational reference material.",
    details:
      "Combines document retrieval and language-model response generation to connect relevant study material with student questions for focused exam preparation and knowledge lookup.",
    highlights: [
      "Document retrieval over educational reference content",
      "Context-aware LLM response generation",
      "Structured for exam preparation and rapid study lookup",
    ],
    technologies: ["Python", "RAG", "LLMs", "NLP", "Document Retrieval"],
  },
  {
    id: "forest-fire-prediction",
    title: "Forest Fire Prediction",
    category: "Computer Vision and Environmental AI",
    summary:
      "Image-based forest-fire detection system applying computer vision and machine learning for environmental monitoring.",
    details:
      "Applies image analysis and machine learning concepts to identify potential fire events from imagery, translating an environmental safety problem into an automated detection workflow.",
    highlights: [
      "Image-based detection of potential fire events",
      "Applies computer vision and machine learning pipelines",
      "Built for early environmental safety monitoring",
    ],
    technologies: [
      "Python",
      "Computer Vision",
      "Machine Learning",
      "Image Analysis",
    ],
  },
  {
    id: "swachh-campus-360",
    title: "Swachh Campus 360",
    category: "Smart Campus Innovation and Hackathon",
    summary:
      "24-hour hackathon initiative centered on smart campus innovation.",
    details:
      "Participated in the Swachh Campus 360 24-hour hackathon as a campus-focused innovation initiative. Technical scope and deliverables remain intentionally editable until verified documentation is added.",
    highlights: [
      "24-hour hackathon participation",
      "Campus-focused innovation initiative",
    ],
    technologies: ["24-Hour Hackathon", "Smart Campus Innovation"],
  },
];

export const EXPERIENCES = [
  {
    role: "AI Automation and Intelligent Solutions Intern",
    organization: "BharatCares — IBM SkillsBuild Internship",
    period: "22 June 2026 – 31 July 2026",
    points: [
      "Completed a six-week internship focused on AI Automation and Intelligent Solutions.",
      "Gained practical exposure to applying AI concepts to automation and intelligent-solution use cases.",
      "Completed in association with AICTE and IBM SkillsBuild (Certificate ID: BHIBMAC11031).",
    ],
  },
  {
    role: "AI Engineer Intern",
    organization: "Param Tech",
    period: "Six-week internship",
    points: [
      "Built and maintained Python-based AI modules.",
      "Contributed to AI LeadScraper, an AI-based lead-generation and data-extraction workflow.",
      "Supported a defined component of Cubicasa, a live project, gaining real-world software delivery experience.",
      "Applied problem-solving and software-development skills to support scalable AI solutions.",
    ],
  },
  {
    role: "AI Instructor",
    organization: "College Outreach Initiative — C. C. Shah School",
    period: "Outreach Initiative",
    points: [
      "Delivered instruction in Introduction to AI as part of a subject offered through Sarvajanik College of Engineering and Technology.",
      "Explained foundational artificial intelligence concepts and practical applications to learners.",
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "Programming Languages",
    items: ["Python", "Java", "C", "R (Basic)"],
  },
  {
    title: "Machine Learning",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Model Development",
      "Scikit-learn",
    ],
  },
  {
    title: "Generative AI",
    items: [
      "Generative AI",
      "Transformers",
      "Hugging Face",
      "LangChain",
      "AI Agents",
      "RAG",
      "LLMs",
    ],
  },
  {
    title: "Frameworks & Libraries",
    items: ["TensorFlow", "PyTorch", "OpenCV", "MediaPipe", "NumPy", "Pandas"],
  },
  {
    title: "Tools & Platforms",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
      "Google Colab",
      "Kaggle",
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Engineering in Artificial Intelligence and Data Science",
  institution: "Sarvajanik College of Engineering and Technology, Surat",
  duration: "2023–2027",
  cgpa: "9.68/10",
};

export const CERTIFICATIONS = [
  {
    name: "AI Automation and Intelligent Solutions Internship (ID: BHIBMAC11031)",
    issuer: "IBM SkillsBuild · BharatCares · AICTE",
  },
  {
    name: "Generative AI",
    issuer: "IBM SkillsBuild",
  },
  {
    name: "Large Language Models",
    issuer: "IBM SkillsBuild",
  },
  {
    name: "Introduction to Internet of Things (86%)",
    issuer: "NPTEL",
  },
  {
    name: "AI Skills Fest 2026",
    issuer: "AI Skills Fest",
  },
];

export const ACHIEVEMENTS = [
  "Maintained a CGPA of 9.68/10 in B.Tech Artificial Intelligence and Data Science.",
  "Participated in Swachh Campus 360 — 24-Hour Hackathon.",
  "Developed multiple AI, machine learning, generative AI, and computer vision projects.",
];
