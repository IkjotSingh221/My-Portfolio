// Single source of truth for resume/profile content.
// Later agents (hero, experience, projects, skills, contact sections) should
// import from here rather than hardcoding copy.

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  resumeUrl: string;
  /** TODO: user to fill profile URL */
  leetcode: string;
  /** TODO: user to fill profile URL */
  kaggle: string;
}

export interface Education {
  institution: string;
  location: string;
  degree: string;
  detail: string;
  cgpa: string;
  startYear: string;
  endYear: string;
}

export interface ExperienceProject {
  name: string;
  stack: string[];
  bullets: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  projects?: ExperienceProject[];
  bullets?: string[];
}

export interface Project {
  name: string;
  stack: string[];
  bullets: string[];
  url: string;
  /** True when `url` is a fallback (e.g. profile link) rather than a direct repo link. */
  urlIsFallback?: boolean;
}

export interface Achievement {
  title: string;
  detail: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Resume {
  name: string;
  title: string;
  company: string;
  location: string;
  heroTagline: string;
  email: string;
  links: SocialLinks;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  achievements: Achievement[];
  certifications: string[];
  skills: SkillGroup[];
}

export const resume: Resume = {
  name: "Ikjot Singh",
  title: "AI Engineer",
  company: "Shorthills AI",
  location: "Gurugram, India",
  heroTagline:
    "I build production multi-agent AI systems — agentic RAG, text-to-SQL engines, and document intelligence platforms that ship.",
  email: "ikjotsingh2004@gmail.com",
  links: {
    github: "https://github.com/ikjotsingh221",
    linkedin: "https://www.linkedin.com/in/ikjot",
    email: "mailto:ikjotsingh2004@gmail.com",
    resumeUrl: "/resume.pdf",
    // TODO: user to fill profile URL
    leetcode: "",
    // TODO: user to fill profile URL
    kaggle: "",
  },
  education: [
    {
      institution: "Thapar Institute of Engineering and Technology",
      location: "Patiala, India",
      degree: "B.E. Computer Science (Data Science elective)",
      detail: "CGPA 8.68",
      cgpa: "8.68",
      startYear: "2021",
      endYear: "2025",
    },
  ],
  experience: [
    {
      role: "AI Engineer",
      company: "Shorthills AI",
      location: "Gurugram, India",
      startDate: "Feb 2025",
      endDate: "Present",
      projects: [
        {
          name: "Investor Intelligence Copilot",
          stack: [
            "Python",
            "FastAPI",
            "Google ADK",
            "SQL",
            "FAISS",
            "React",
            "Azure",
          ],
          bullets: [
            "Built a hierarchical 7-agent GenAI assistant for natural-language analysis across communications, investments, assets, and operations, with agent orchestration and delegated task routing.",
            "Developed an agentic RAG text-to-SQL engine with a dedicated ETL pipeline, structured tool-calling, validation, and retry loops with async tool invocation, reaching 94% query accuracy with reduced latency.",
            "Shipped a production multi-agent system powering dashboards, communication insights, asset gap analysis, and market research, cutting analyst turnaround to ~5 minutes.",
          ],
        },
        {
          name: "Insurance Claim Validation & Fraud Detection Platform",
          stack: ["Python", "Google ADK", "FastAPI", "React", "Azure"],
          bullets: [
            "Built a 9-agent claims system with 30 tools and 5 API integrations handling structured and unstructured medical documents (UB-04, CMS-1500, prescriptions, logs), auto-reviewing ~25 documents per case.",
            "Implemented async tool-calling, schema validation, retry mechanisms, and dynamic model routing (Gemini 3 Flash / 3.1 Pro by task complexity).",
            "Integrated WHO, NLM, and CMS APIs for ICD validation, eligibility checks, and fraud detection.",
            "Designed stateful multi-agent execution with session-level context and parallel auditor agents validating financials, ICD codes, and NPIs/EDIs, reducing claim processing time by ~67%.",
          ],
        },
      ],
    },
    {
      role: "AI/ML Intern",
      company: "Costacloud",
      location: "New Delhi, India",
      startDate: "June 2023",
      endDate: "July 2023",
      bullets: [
        "Customised RAG chatbots with Azure OpenAI, LangChain, and prompt engineering.",
        "Built ChromaDB + Elasticsearch pipelines that cut retrieval latency by 30%.",
        "Built ChatGPT-integrated document automation that reduced manual effort by 60%.",
      ],
    },
  ],
  projects: [
    {
      name: "Dental X-Ray Denoising & Augmentation",
      stack: ["Python", "TensorFlow", "PyTorch"],
      bullets: [
        "Built an autoencoder denoising pipeline on synthetically noised dental X-rays, achieving PSNR 37 and SSIM 0.95.",
        "Used a DCGAN to augment the dataset from 120 to 240 images.",
      ],
      // TODO: user to fill exact repo URL; falling back to profile link
      url: "https://github.com/ikjotsingh221",
      urlIsFallback: true,
    },
    {
      name: "LittLabs",
      stack: ["React", "Python", "FastAPI", "LangChain", "Firebase"],
      bullets: [
        "AI-powered learning platform with a dashboard, SnapSolver, flashcard generator, summarizer, interview analyzer, resume scorer, and personalized deadline manager with skill roadmaps.",
      ],
      url: "https://github.com/IkjotSingh221/LittLabs",
    },
    {
      name: "Diabetic Retinopathy Detection",
      stack: ["HTML", "CSS", "JavaScript", "FastAPI", "TensorFlow", "MongoDB"],
      bullets: [
        "ML web app that detects diabetic retinopathy from retinal images.",
      ],
      url: "https://github.com/IkjotSingh221/Diabetic-Retinopathy",
    },
  ],
  achievements: [
    {
      title: "3rd Place — Google GenAI Exchange Hackathon 2024",
      detail: "Among 38,000+ participants nationwide.",
    },
    {
      title: "Kaggle Datasets Grandmaster & Notebooks Master",
      detail: "",
    },
  ],
  certifications: [
    "Microsoft Certified: Azure AI Engineer Associate",
    "AWS Academy Cloud Foundations",
    "Coursera — Generative Deep Learning with TensorFlow",
    "Coursera — Advanced Computer Vision with TensorFlow",
    "Coursera — R Programming",
    "Coursera — The Data Scientist's Toolbox",
  ],
  skills: [
    {
      category: "Languages",
      items: ["Python", "C/C++", "SQL"],
    },
    {
      category: "ML & GenAI",
      items: [
        "Google ADK",
        "TensorFlow",
        "PyTorch",
        "Scikit-learn",
        "LangChain",
        "RAGAS",
        "PyCaret",
        "AutoGluon",
      ],
    },
    {
      category: "Backend",
      items: ["FastAPI", "Django REST Framework", "pytest"],
    },
    {
      category: "Databases & Vector Stores",
      items: [
        "MySQL",
        "ChromaDB",
        "Pinecone",
        "Weaviate",
        "FAISS",
        "Firebase",
        "MongoDB",
      ],
    },
    {
      category: "Data",
      items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Streamlit"],
    },
    {
      category: "Automation & Scraping",
      items: ["Selenium", "BeautifulSoup", "Playwright", "BrowserUse"],
    },
    {
      category: "Tools",
      items: ["Git", "Docker", "Linux", "Vercel", "Postman"],
    },
  ],
};
