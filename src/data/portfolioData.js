export const PERSONAL_INFO = {
  name: "Krishna Shethna",
  brand: "KRISHNA SHETHNA.",
  title: "AI/ML Engineer | Data Science | Intelligent Systems",
  heroLabel: "AI & MACHINE LEARNING DEVELOPER",
  headline: "Building Intelligent Solutions Through AI & Data.",
  heroDescription:
    "I am Krishna Shethna, a B.Tech student specializing in Artificial Intelligence and Data Science. I explore the intersection of Machine Learning, Generative AI, and Data Science to build intelligent solutions for real-world challenges.",
  aboutParagraphs: [
    "Hello, I'm Krishna Shethna, currently pursuing a Bachelor of Technology (B.Tech) in Artificial Intelligence and Data Science (AI&DS). I am passionate about developing practical applications using Machine Learning, Computer Vision, Generative AI, and intelligent automation.",
    "I enjoy transforming technical concepts into meaningful solutions through experimentation, problem-solving, and hands-on development.",
  ],
  location: "Surat, Gujarat, India",
  phone: "+91 9662713322",
  email: "krishnashethna02@gmail.com",
  linkedin: "https://www.linkedin.com/in/krishna-shethna-864a0131a/",
  github: "https://github.com/SKrishna-28005",
  photoPath: "./profile.jpg?v=2",
  resumePath: "./assets/resume.pdf",
  resumeFilename: "Krishna_Shethna_Resume.pdf",
};

export const ABOUT_CARDS = [
  {
    id: "focus",
    label: "PRIMARY FOCUS",
    title: "AI/ML Engineering",
    description: "Machine Learning, Generative AI, Deep Learning , Data Science and Intelligent Applications.",
  },
  {
    id: "development",
    label: "DEVELOPMENT",
    title: "Practical Implementation",
    description: "Building AI-powered applications, automation workflows, and data-driven solutions.",
  },
  {
    id: "interests",
    label: "INTERESTS",
    title: "Emerging Technologies",
    description: "LLMs, Computer Vision, NLP, and Deep Learning.",
  },
];

export const EXPERIENCES = [
  {
    company: "Param Tech",
    role: "AI Assistant Developer Intern",
    program: "Project: LeadX Pro AI",
    duration: "Six-week internship",
    responsibilities: [
      "AI integration and prompt engineering.",
      "Background workers, web scraping, and automation.",
      "NLP functionality and API development.",
      "Sales research workflow automation.",
    ],
  },
  {
    company: "BharatCares",
    role: "AI Automation and Intelligent Solutions Intern",
    program: "IBM SkillsBuild Internship (AICTE)",
    duration: "22 June 2026 – 31 July 2026",
    responsibilities: [
      "Six-week internship focused on AI Automation and Intelligent Solutions.",
      "Practical exposure to AI applications and automation workflows.",
    ],
  },
  {
    company: "AI Club",
    role: "Technical Head",
    program: "Student Technical Community",
    duration: "Leadership Role",
    responsibilities: [
      "Technical leadership and event coordination.",
      "Organizing AI-related activities and student community involvement.",
    ],
  },
];

export const PROJECTS = [
  {
    id: "ai-digital-twin",
    number: "01",
    title: "AI Digital Twin for Small Businesses",
    category: "AI & Predictive Analytics",
    description:
      "An AI-powered business simulation framework combining synthetic retail data, exploratory data analysis, feature engineering, and XGBoost-based sales forecasting.",
    highlights: [
      "50 stores and 365 days of synthetic data",
      "Data preprocessing & rolling averages",
      "Feature engineering & XGBoost forecasting",
      "MAPE and WMAPE evaluation & business simulation",
    ],
    technologies: ["Python", "Pandas", "NumPy", "XGBoost"],
    githubUrl: null,
    liveUrl: null,
    pattern: "forecast",
    details: {
      problem:
        "Small businesses often lack structured forecasting tools to simulate how inventory, pricing, and operational decisions impact sales.",
      solution:
        "Built an AI-powered business simulation framework combining synthetic retail data across 50 stores and 365 days, exploratory data analysis, rolling-average feature engineering, and XGBoost forecasting.",
      workflow:
        "Synthetic Data Generation → Preprocessing & EDA → Feature Engineering (Rolling Averages) → XGBoost Forecasting → MAPE/WMAPE Evaluation.",
    },
  },
  {
    id: "automl-web-app",
    number: "02",
    title: "AutoML Web Application",
    category: "Machine Learning Platform",
    description:
      "An automated machine learning platform simplifying preprocessing, classification, regression, model evaluation, and downloadable trained models.",
    highlights: [
      "Dataset upload & preprocessing",
      "Feature selection",
      "Classification and regression",
      "F1-score and RMSE evaluation & model export",
    ],
    technologies: ["Python", "Scikit-learn", "React"],
    githubUrl: null,
    liveUrl: null,
    pattern: "pipeline",
    details: {
      problem:
        "Building and evaluating baseline machine learning models requires repetitive boilerplate for preprocessing, splitting, and metric comparison.",
      solution:
        "Developed an automated machine learning web application supporting dataset upload, preprocessing, feature selection, classification/regression training, F1-score & RMSE evaluation, and model export.",
      workflow:
        "Dataset Upload → Automated Preprocessing → Feature Selection → Model Training → F1 / RMSE Evaluation → Export Trained Model.",
    },
  },
  {
    id: "forest-fire-prediction",
    number: "03",
    title: "Forest Fire Prediction",
    category: "Computer Vision / Environmental AI",
    description:
      "A machine learning and computer vision project focused on forest fire prediction and detection.",
    highlights: [
      "Image-based fire detection",
      "Computer vision & ML classification",
      "Early warning environmental monitoring",
    ],
    technologies: ["Python", "Computer Vision", "Machine Learning"],
    githubUrl: null,
    liveUrl: null,
    pattern: "vision",
    details: {
      problem:
        "Forest fires spread rapidly when undetected, making early visual identification critical for environmental protection.",
      solution:
        "Built an image-based computer vision and machine learning model to analyze visual inputs and detect potential forest fire events early.",
      workflow:
        "Image Input → Preprocessing & Feature Extraction → ML/CV Classification → Fire Detection Alert.",
    },
  },
  {
    id: "rag-student-assistant",
    number: "04",
    title: "RAG-Based Student Assistant",
    category: "Generative AI / RAG",
    description:
      "An AI-powered educational assistant using retrieval-augmented generation to provide context-aware answers from relevant academic information.",
    highlights: [
      "Document retrieval pipeline",
      "Context-aware LLM responses",
      "Academic exam & study support",
    ],
    technologies: ["Python", "RAG", "LLMs", "NLP"],
    githubUrl: null,
    liveUrl: null,
    pattern: "rag",
    details: {
      problem:
        "Students need fast, accurate, and grounded answers from large volumes of academic reference material.",
      solution:
        "Designed a Retrieval-Augmented Generation (RAG) assistant that pairs semantic document retrieval with LLM response generation.",
      workflow:
        "Academic Documents → Chunking & Indexing → Semantic Retrieval → Context-Aware LLM Answer.",
    },
  },
  {
    id: "swachh-campus-360",
    number: "05",
    title: "Swachh Campus 360",
    category: "Smart Campus / Hackathon",
    description:
      "A smart campus cleanliness and sustainability project developed as part of the Swachh Campus 360 24-hour hackathon.",
    highlights: [
      "24-hour hackathon initiative",
      "Smart campus cleanliness & sustainability focus",
    ],
    technologies: ["Smart Campus", "24-Hour Hackathon"],
    githubUrl: null,
    liveUrl: null,
    pattern: "campus",
    details: {
      problem:
        "Maintaining campus cleanliness and sustainability requires coordinated reporting and smart monitoring.",
      solution:
        "Participated in the Swachh Campus 360 24-Hour Hackathon to design a smart-campus cleanliness and sustainability initiative.",
      workflow:
        "Campus Issue Identification → Smart Reporting Concept → Sustainability Workflow.",
    },
  },
  {
    id: "ai-product-intelligence",
    number: "06",
    title: "AI Product Intelligence",
    category: "Multimodal AI / Vision-Language",
    description:
      "An AI-based product intelligence project exploring image and text understanding using CLIP and BLIP.",
    highlights: [
      "Multimodal image & text understanding",
      "Semantic product matching",
    ],
    technologies: ["Python", "CLIP", "BLIP", "Computer Vision"],
    githubUrl: null,
    liveUrl: null,
    pattern: "multimodal",
    details: {
      problem:
        "Simple keyword search often misses relevant products when users search with natural descriptions or visual references.",
      solution:
        "Explored multimodal product intelligence using CLIP and BLIP for joint image and text understanding.",
      workflow:
        "Image / Text Query → CLIP & BLIP Embeddings → Semantic Similarity Matching.",
    },
  },
];

export const SKILL_CATEGORIES = [
  {
    category: "Programming",
    skills: ["Python", "JavaScript"],
  },
  {
    category: "Machine Learning",
    skills: ["Scikit-learn", "XGBoost", "Feature Engineering", "Model Evaluation"],
  },
  {
    category: "Deep Learning",
    skills: ["CNN", "Neural Networks"],
  },
  {
    category: "Generative AI",
    skills: ["LLMs", "RAG", "Prompt Engineering"],
  },
  {
    category: "NLP",
    skills: ["Natural Language Processing", "Transformers"],
  },
  {
    category: "Data Science",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI"],
  },
  {
    category: "Development",
    skills: ["Flask", "FastAPI", "REST APIs", "Git", "GitHub", "Web Scraping", "Automation"],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Technology (B.Tech)",
  specialization: "Artificial Intelligence and Data Science (AI&DS)",
  institution: "Sarvajanik College of Engineering and Technology (SCET)",
  location: "Surat, Gujarat, India",
  batch: "Batch 2023 - 2027",
};

export const CERTIFICATIONS = [
  {
    title: "NPTEL — Introduction to Internet of Things (86%)",
    issuer: "NPTEL",
  },
  {
    title: "AI Automation and Intelligent Solutions Internship",
    issuer: "IBM SkillsBuild, BharatCares & AICTE",
  },
  {
    title: "Generative AI & Large Language Models (LLMs)",
    issuer: "IBM SkillsBuild",
  },
  {
    title: "AI Skills Fest 2026",
    issuer: "Technical Event Participation",
  },
  {
    title: "AI Club — Technical Head",
    issuer: "Sarvajanik College of Engineering and Technology",
  },
  {
    title: "Swachh Campus 360 — 24-Hour Hackathon",
    issuer: "Hackathon Participation",
  },
];
