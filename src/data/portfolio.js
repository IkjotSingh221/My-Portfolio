// Central content for the portfolio. Edit here to update the site.

export const RESUME_URL = "/IkjotSinghResume.pdf";

export const PROFILE = {
  name: "Ikjot Singh",
  role: "AI Engineer · ML Engineer · Data Scientist",
  tagline:
    "I design multi-agent GenAI systems — orchestrating LLMs, RAG pipelines and tool-calling into production software that thinks in steps.",
  location: "Gurugram, India",
  email: "ikjotsingh2004@gmail.com",
};

export const SOCIALS = [
  {
    label: "Email",
    handle: "ikjotsingh2004@gmail.com",
    href: "mailto:ikjotsingh2004@gmail.com",
    id: "email",
    desc: "Fastest way to reach me.",
  },
  {
    label: "LinkedIn",
    handle: "/in/ikjot",
    href: "https://www.linkedin.com/in/ikjot-singh-415089311/",
    id: "linkedin",
    desc: "Experience & professional network.",
  },
  {
    label: "GitHub",
    handle: "@IkjotSingh221",
    href: "https://github.com/IkjotSingh221",
    id: "github",
    desc: "Repos, commits & open-source work.",
  },
  {
    label: "LeetCode",
    handle: "@ikjotsingh2214",
    href: "https://leetcode.com/u/ikjotsingh2214/",
    id: "leetcode",
    desc: "Problem solving & contest history.",
  },
  {
    label: "Kaggle",
    handle: "@ikjotsingh221",
    href: "https://www.kaggle.com/ikjotsingh221",
    id: "kaggle",
    desc: "Datasets Grandmaster · Notebooks Master.",
  },
];

export const MANIFESTO = [
  {
    n: "01",
    title: "Agents over answers",
    body: "A model that replies is a toy. A model that reasons, delegates and verifies across tools is a system. I build hierarchical agents that route work, not chatbots that guess.",
  },
  {
    n: "02",
    title: "Ground everything",
    body: "Hallucination is a design failure. Retrieval, schema validation, retry loops and auditor agents keep outputs tethered to truth — 94% query accuracy is a target, not a hope.",
  },
  {
    n: "03",
    title: "Latency is a feature",
    body: "Dynamic model routing, async tool invocation and parallel execution. The right model for the right task — cheap and fast where it can be, deep where it must be.",
  },
  {
    n: "04",
    title: "Ship to production",
    body: "Notebooks don't help analysts. I take research to deployment — dashboards, pipelines and APIs that cut turnaround from hours to minutes.",
  },
];

export const EXPERIENCE = [
  {
    company: "Shorthills AI",
    location: "Gurugram",
    role: "AI Engineer",
    period: "Feb 2025 — Present",
    current: true,
    projects: [
      {
        name: "Investor Intelligence Copilot",
        stack: ["Python", "FastAPI", "Google ADK", "SQL", "FAISS", "React", "Azure"],
        points: [
          "Hierarchical 7-agent GenAI assistant for natural-language analysis across communications, investments, assets, and operations, with agent orchestration and delegated task routing.",
          "Agentic RAG text-to-SQL engine with dedicated ETL pipeline: structured tool-calling, validation, retry loops, async tool invocation — 94% query accuracy with reduced response latency.",
          "Production multi-agent system powering custom dashboarding, communication insights, asset gap analysis, and market research — analyst turnaround reduced to ~5 minutes.",
        ],
      },
      {
        name: "Insurance Claim Validation & Fraud Detection Platform",
        stack: ["Python", "Google ADK", "FastAPI", "React", "Azure"],
        points: [
          "9-agent claims-processing system with 30 tools and 5 API integrations handling structured and unstructured medical documents (UB-04, CMS-1500, prescriptions, logs) — automated review of ~25 documents per case.",
          "Async tool-calling, schema validation, retry mechanisms, and dynamic model routing (Gemini 3 Flash / 3.1 Pro by task complexity); WHO, NLM, and CMS API integrations for ICD validation, eligibility checks, and fraud detection.",
          "Stateful multi-agent execution with session-level context management and parallel auditor agents validating financials, ICD codes, NPIs/EDIs — claim processing time reduced by ~67%.",
        ],
      },
    ],
  },
  {
    company: "Costacloud",
    location: "New Delhi",
    role: "AI/ML Intern",
    period: "Jun 2023 — Jul 2023",
    current: false,
    projects: [
      {
        name: "RAG Chatbots & Workflow Automation",
        stack: ["Azure OpenAI", "LangChain", "ChromaDB", "Elasticsearch"],
        points: [
          "Customised RAG chatbots using Azure OpenAI, LangChain, and prompt engineering; integrated ChromaDB and Elasticsearch pipelines — 30% lower retrieval latency.",
          "Automated document-heavy workflows with RAG and summarization chains — 60% less manual effort, turnaround from hours to minutes.",
        ],
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: "dental-xray",
    index: "P/01",
    title: "Denoising & Augmenting Dental X-Ray Images",
    stack: ["Python", "TensorFlow", "PyTorch"],
    blurb:
      "Denoising pipeline using autoencoders trained on synthetically noised dental X-rays. Augmented the dataset from 120 to 240 images using a DCGAN to address data scarcity for downstream dental imaging tasks.",
    metrics: [
      { k: "PSNR", v: "37" },
      { k: "SSIM", v: "0.95" },
      { k: "Dataset", v: "120→240" },
    ],
    href: "https://github.com/IkjotSingh221/Denoising-and-Augmenting-Dental-X-Ray-Images",
    real: true,
  },
  // TODO: re-enable each of these as it's brought up to standard.
  /*
  {
    id: "diabetic-retinopathy",
    index: "P/02",
    title: "Diabetic Retinopathy Detection",
    stack: ["Python", "FastAPI", "TensorFlow/Keras", "MongoDB", "HTML/CSS/JS"],
    blurb:
      "Full-stack web app for detecting diabetic retinopathy from retinal fundus images: upload an eye scan, a CNN classifier (Keras) returns the diagnosis. FastAPI backend with a Jinja2-templated frontend, user signup/login backed by MongoDB Atlas.",
    href: "https://github.com/IkjotSingh221/Diabetic-Retinopathy",
    real: true,
  },
  {
    id: "swiftdraft",
    index: "P/03",
    title: "SwiftDraft",
    stack: ["Python", "Google ADK (Agent Development Kit)"],
    blurb:
      "AI-powered research-paper drafting tool for STEM students. Multi-agent pipeline (Researcher, Outliner, Writer agents) collaborating through research → outline → writing stages, served through a web UI (adk web).",
    href: "https://github.com/IkjotSingh221/SwiftDraft",
    real: true,
  },
  {
    id: "gemma-python-programming",
    index: "P/04",
    title: "Gemma Python Programming",
    stack: ["Python", "Transformers", "PEFT/LoRA", "TRL", "bitsandbytes", "LangChain", "ChromaDB"],
    blurb:
      "Fine-tuned Gemma-2B to answer Python programming questions (Kaggle notebook). Benchmarked four approaches — base model, RAG chain, few-shot prompting, and LoRA fine-tuning — then applied TOPSIS to evaluate robustness of base vs fine-tuned models.",
    href: "https://github.com/IkjotSingh221/Gemma-Python-Programming",
    real: true,
  },
  */
];

export const SKILLS = [
  { cat: "Languages", items: ["Python", "C/C++", "SQL"] },
  { cat: "ML / GenAI", items: ["Google ADK", "TensorFlow", "PyTorch", "Scikit-learn", "LangChain", "RAGAS", "PyCaret", "Autogluon"] },
  { cat: "Backend", items: ["FastAPI", "pytest"] },
  { cat: "Databases & Vector", items: ["MySQL", "ChromaDB", "Pinecone", "Weaviate", "FAISS", "Firebase", "MongoDB"] },
  { cat: "Data & Viz", items: ["Pandas", "NumPy", "Matplotlib", "Streamlit", "Seaborn"] },
  { cat: "Scraping & Automation", items: ["Selenium", "BeautifulSoup", "Playwright", "BrowserUse"] },
  { cat: "Dev Tools", items: ["Git", "GitHub", "VS Code", "Linux", "Docker", "Vercel", "Render", "Postman"] },
  { cat: "AI Dev Tools", items: ["Claude Code", "Cursor", "Codex", "Copilot"] },
];

export const CERTIFICATIONS = [
  { label: "Claude Certified Architect - Foundations", href: "https://www.credly.com/badges/e469ad00-b0ae-48ef-86f3-689b8c4d9796/public_url" },
  { label: "Microsoft Certified: Azure AI Engineer Associate", href: "https://learn.microsoft.com/api/credentials/share/en-us/IkjotSingh-9725/1B16BC191430031E?sharingId=F6CEC2FAABD629AA" },
  { label: "AWS Academy Cloud Foundations", href: "https://www.credly.com/badges/465f4820-117c-4297-859d-3bb42ac2516b/public_url" },
  { label: "Generative Deep Learning with TensorFlow — Coursera", href: "https://coursera.org/share/1baa9b262698b14422fc9408b7367327" },
  { label: "Advanced Computer Vision using TensorFlow — Coursera", href: "https://coursera.org/share/3009e3fe64ae2b6ac3017c8f1ac87444" },
  { label: "R Programming — Coursera", href: "https://coursera.org/share/437fb82daeec5a1445a0d9a46c42b646" },
  { label: "The Data Scientist's Toolbox — Coursera", href: "https://coursera.org/share/b6e3f4f2291ac005926087b7d86047ff" },
];

export const ACHIEVEMENTS = [
  { k: "3rd", v: "Google GenAI Exchange Hackathon 2024", sub: "38,000+ participants nationwide" },
  { k: "GM", v: "Kaggle Datasets Grandmaster", sub: "Notebooks Master" },
];

export const EDUCATION = [
  {
    school: "Thapar Institute of Engineering & Technology",
    place: "Patiala, Punjab",
    detail: "B.E. Computer Science (Data Science elective)",
    score: "CGPA 8.68",
    period: "2021 — 2025",
  },
  {
    school: "ITL Public School",
    place: "New Delhi",
    detail: "CBSE Class XII",
    score: "97.4%",
    period: "2021",
  },
];
