
/**
 * Shiva Priya Pillalamarri — Portfolio content
 * Update personal content here. Detailed case studies live in content/work.json.
 */

export const profile = {
  name: "Shiva Priya Pillalamarri",
  short: "Shiva Priya",
  role: "AI/ML Engineer · Generative AI · Agentic AI",
  location: "United States",
  timezone: "Eastern Time",
  email: "shivapriyapillalamarri08@gmail.com",
  github: "https://github.com/shiva-priya123",
  githubUser: "shiva-priya123",
  linkedin: "https://www.linkedin.com/in/shiv-priya-3a84373b8/",
  x: "",
  resume: "/resume",
  avatar: "/img/avatar.jpeg",
  region: "",
  country: "US",

  about: [
    "I'm Shiva Priya, an AI/ML Engineer who enjoys turning data, research and emerging technology into useful, real-world solutions.",
    "My experience spans banking, insurance and customer analytics, where I've worked on predictive modeling, fraud detection, claims severity, customer churn, machine learning pipelines and production APIs.",
    "I'm also exploring Generative AI and agentic systems — building with retrieval-augmented generation, embeddings, LangChain, LangGraph, MCP and Azure AI services. I enjoy learning new tools by experimenting, building projects and sharing what I discover.",
    "I believe good engineering comes from curiosity, thoughtful problem-solving and continuous learning. I'm always looking for the next technology to understand and the next useful thing to build."
  ],

  snapshot: [
    "4 years of AI/ML engineering experience",
    "Machine learning for banking and insurance",
    "Building GenAI, RAG and agentic AI projects",
    "Always learning, experimenting and building"
  ]
};

export type Category =
  | "ML & Data"
  | "GenAI & RAG"
  | "Agentic AI"
  | "MLOps"
  | "Developer Tools";

export const projectFilters: ("All" | Category)[] = [
  "All",
  "ML & Data",
  "GenAI & RAG",
  "Agentic AI",
  "MLOps",
  "Developer Tools"
];

export const projects: {
  title: string;
  image: string;
  year: string;
  category: Category;
  featured?: boolean;
  status: "LIVE" | "WIP" | "PRIVATE";
  description: string;
  tags: string[];
  live?: string;
  repo?: string;
  caseStudy?: string;
}[] = [
  {
    title: "Transaction Fraud Detection",
    image: "/img/banner-static.png",
    year: "2026",
    category: "ML & Data",
    featured: true,
    status: "PRIVATE",
    description:
      "Professional banking project focused on transaction-risk modeling, fraud detection and investigation support using XGBoost, PySpark, feature engineering and Azure ML. Includes work on model evaluation, scoring pipelines and operational support.",
    tags: ["Python", "SQL", "PySpark", "XGBoost", "Azure ML", "MLflow"]
  },
  {
    title: "Claims Severity & Review Prioritization",
    image: "/img/banner-static.png",
    year: "2024–2026",
    category: "ML & Data",
    featured: true,
    status: "PRIVATE",
    description:
      "Professional insurance project involving claims severity prediction, risk modeling and review prioritization. Worked with large claims datasets, Scikit-learn, XGBoost, PyTorch and batch-scoring workflows.",
    tags: ["Python", "Scikit-learn", "XGBoost", "PyTorch", "Azure", "FastAPI"]
  },
  {
    title: "Customer Churn & Retention Prioritization",
    image: "/img/banner-static.png",
    year: "2022–2023",
    category: "ML & Data",
    featured: true,
    status: "PRIVATE",
    description:
      "Customer analytics project using approximately 300K customer and transaction records. Developed predictive features and churn models, evaluated performance with ROC-AUC and classification metrics, and explored customer-level retention prioritization.",
    tags: ["Python", "SQL", "Pandas", "NumPy", "Scikit-learn", "XGBoost"]
  },
  {
    title: "Financial Risk Prediction Platform",
    image: "/img/banner-static.png",
    year: "2026",
    category: "ML & Data",
    featured: true,
    status: "WIP",
    description:
      "Independent end-to-end financial risk prediction application combining a machine learning pipeline with a FastAPI backend, authentication and PostgreSQL integration.",
    tags: ["Python", "Random Forest", "FastAPI", "PostgreSQL", "Docker"],
    repo: "https://github.com/shiva-priya123/financial-risk-platform"
  },
  {
    title: "AI-Driven Insurance Claims Platform",
    image: "/img/banner-static.png",
    year: "2026",
    category: "ML & Data",
    status: "WIP",
    description:
      "Independent portfolio implementation of claims severity prediction and prioritization, with a machine learning model, API layer and database integration.",
    tags: ["Python", "Scikit-learn", "FastAPI", "PostgreSQL", "Docker"],
    repo: "https://github.com/shiva-priya123/insurance-claims-platform"
  },
  {
    title: "Azure RAG Knowledge Assistant",
    image: "/img/banner-static.png",
    year: "2026",
    category: "GenAI & RAG",
    featured: true,
    status: "WIP",
    description:
      "A document-grounded question-answering assistant built with a retrieval-augmented generation pipeline, document chunking, embeddings, FAISS and a web interface.",
    tags: ["Python", "RAG", "FAISS", "Embeddings", "Azure", "FastAPI"],
    repo: "https://github.com/shiva-priya123/azure-rag-assistant-25082002-by-priya"
  },
  {
    title: "Agentic Insurance Operations Assistant",
    image: "/img/banner-static.png",
    year: "2026",
    category: "Agentic AI",
    featured: true,
    status: "WIP",
    description:
      "An independent agentic AI project exploring insurance operations workflows, claim lookup tools, policy search and tool-enabled assistance using a local language model and MCP-style tools.",
    tags: ["Python", "FastAPI", "Ollama", "Llama 3.2", "MCP", "PostgreSQL"],
    repo: "https://github.com/shiva-priya123/agentic-insurance-assistant_4solutions"
  },
  {
    title: "Telecom Customer Churn Prediction",
    image: "/img/banner-static.png",
    year: "2026",
    category: "ML & Data",
    featured: true,
    status: "WIP",
    description:
      "A hands-on machine learning project exploring customer churn, exploratory data analysis, feature preparation, model evaluation and threshold-based retention prioritization.",
    tags: ["Python", "Pandas", "EDA", "Scikit-learn", "Classification"],
    repo: "https://github.com/shiva-priya123/telecom-customer-churn-prediction"
  },
  {
    title: "CareerPilot AI",
    image: "/img/banner-static.png",
    year: "2026",
    category: "GenAI & RAG",
    status: "WIP",
    description:
      "An AI-powered career assistance application exploring job description analysis and semantic resume-to-role matching.",
    tags: ["Python", "FastAPI", "Sentence Transformers", "NLP"]
  }
];

export const experience = [
  {
    role: "AI/ML Engineer",
    company: "SouthState Bank",
    period: "Mar 2026 – Present",
    body:
      "Working on transaction fraud detection and investigation support using Python, SQL, PySpark and XGBoost. Experience includes feature engineering, model evaluation, threshold tuning, Azure ML and MLflow workflows, FastAPI services, and retrieval-augmented internal knowledge assistance using Azure OpenAI, LangChain and Azure AI Search."
  },
  {
    role: "Machine Learning Engineer",
    company: "The Hanover Insurance Group",
    period: "Oct 2024 – Feb 2026",
    body:
      "Worked on claims severity modeling and review prioritization using Scikit-learn, XGBoost and PyTorch. Built data preparation and feature engineering workflows across claims and policy data, explored batch scoring, developed API integrations and supported reporting and model monitoring."
  },
  {
    role: "Data Scientist / ML Engineer",
    company: "Anblicks Cloud Data Engineering Pvt. Ltd.",
    period: "May 2022 – Dec 2023",
    body:
      "Worked on customer churn prediction and retention prioritization using approximately 300K customer and transaction records. Performed exploratory data analysis, data validation and feature engineering, developed classification models and evaluated performance using ROC-AUC, precision, recall and F1-score."
  }
];

export const certifications = [
  {
    title: "Apache Kafka Essential Training: Getting Started",
    provider: "LinkedIn Learning",
    date: "October 2024",
    category: "Data Engineering"
  },
  {
    title: "Apache Spark Essential Training: Big Data Engineering",
    provider: "LinkedIn Learning",
    date: "October 2024",
    category: "Data Engineering"
  },
  {
    title: "Data Science Methodologies: Making Business Sense",
    provider: "LinkedIn Learning",
    date: "October 2024",
    category: "Data Science"
  },
  {
    title: "Graph Databases: Neo4j for Complex Data Relationships",
    provider: "LinkedIn Learning",
    date: "October 2024",
    category: "Databases"
  },
  {
    title: "HTML Essential Training",
    provider: "LinkedIn Learning",
    date: "September 2024",
    category: "Web Development"
  },
  {
    title: "Learning SQL Programming",
    provider: "LinkedIn Learning",
    date: "September 2024",
    category: "Databases"
  },
  {
    title: "Python: Working with REST and Web Data",
    provider: "LinkedIn Learning",
    date: "September 2024",
    category: "Python"
  },
  {
    title: "Leadership: Practical Skills",
    provider: "LinkedIn Learning",
    date: "Date not listed",
    category: "Professional Development",
    link: "https://www.linkedin.com/learning/leadership-practical-skills/welcome?u=2359714"
  },
  {
    title: "MLOps Essentials: Model Development and Integration",
    provider: "LinkedIn Learning",
    date: "Date not listed",
    category: "MLOps"
  },
  {
    title: "MLOps Essentials: Model Deployment and Monitoring",
    provider: "LinkedIn Learning",
    date: "Date not listed",
    category: "MLOps"
  }
];

export const workshops = [
  {
    title: "How Governments Are Buying AI Now: Opportunities, Risks, and Leverage",
    organizer: "InnovateUS",
    date: "March 2026",
    category: "AI Governance",
    description:
      "Attended a session exploring public-sector AI procurement, responsible AI adoption, governance, smaller models, security, transparency and implementation opportunities."
  }
];

export const stackGroups: Record<string, string[]> = {
  "Languages & Data": [
    "Python",
    "SQL",
    "Pandas",
    "NumPy",
    "PySpark"
  ],
  "Machine Learning": [
    "Scikit-learn",
    "XGBoost",
    "LightGBM",
    "PyTorch",
    "Feature Engineering",
    "Model Evaluation"
  ],
  "Generative AI": [
    "Azure OpenAI",
    "LangChain",
    "LangGraph",
    "RAG",
    "Embeddings",
    "Vector Search",
    "Prompt Engineering",
    "MCP"
  ],
  "Backend & APIs": [
    "FastAPI",
    "REST APIs",
    "Pydantic",
    "SQLAlchemy"
  ],
  "Cloud & MLOps": [
    "Microsoft Azure",
    "Azure ML",
    "Azure AI Search",
    "Azure Blob Storage",
    "MLflow",
    "Docker",
    "GitHub Actions",
    "CI/CD"
  ],
  "Databases & Visualization": [
    "PostgreSQL",
    "Azure SQL",
    "SQL Server",
    "Power BI",
    "DAX"
  ]
};

export const leadershipActivities = [
  {
    title: "Public Speaker",
    organization: "SouthState Bank",
    category: "Speaking",
    date: "Date to be added",
    description:
      "Public speaking and knowledge sharing in a professional banking environment."
  },
  {
    title: "Volunteer",
    organization: "The Hanover Insurance Group",
    category: "Volunteering",
    date: "Date to be added",
    description:
      "Participating in volunteering and community engagement activities."
  }
];

export const publications = [
  {
    title: "Smart Health Prediction using Machine Learning",
    publisher: "International Conference on Intelligent and Smart Communication",
    date: "June 4, 2023",
    category: "Machine Learning Research",
    description:
      "Research exploring disease prediction using machine learning algorithms including Naive Bayes, Random Forest and Decision Tree."
  },
  {
    title: "Role of Sustainable Teaching Learning Practice for Imparting Skills in Engineering Education",
    publisher: "Journal of Engineering Education Transformations",
    date: "April 2, 2020",
    category: "Engineering Education",
    description:
      "Research on sustainable teaching and learning practices for developing skills in engineering education."
  }
];

export const communities = [
  {
    title: "IoT Scholar",
    organization: "ECE, SR University",
    period: "August 2019 – August 2023",
    category: "Technology Community",
    description:
      "Student community involvement focused on Internet of Things and technology-related activities."
  },
  {
    title: "iScholar – Centre for Design",
    organization: "SR University",
    period: "June 2019 – May 2023",
    category: "Design Community",
    description:
      "Participation in university design initiatives, events and creative activities."
  },
  {
    title: "Student Volunteer",
    organization: "TEDx",
    period: "August 2019",
    category: "Volunteering",
    description:
      "Student volunteering and event support."
  }
];

export const learningPosts = [
  {
    title: "Cloud MLOps Pipeline for Claims Severity",
    category: "MLOps",
    description:
      "Exploring Azure Blob Storage, model training, evaluation metrics, MLflow experiment tracking and model registry, FastAPI and Docker."
  },
  {
    title: "Natural Language Processing Learning Journey",
    category: "NLP",
    description:
      "Hands-on exploration of text preprocessing, tokenization, TF-IDF, sentiment analysis, embeddings, Transformers and BERT."
  },
  {
    title: "Retrieval-Augmented Generation Pipeline",
    category: "GenAI & RAG",
    description:
      "Building a document-grounded RAG workflow using Python, LangChain, embeddings, FAISS, Azure OpenAI and retrieval techniques."
  },
  {
    title: "Claims Severity Prediction Platform",
    category: "Machine Learning",
    description:
      "Exploring an end-to-end claims severity application with Python, Scikit-learn, FastAPI, PostgreSQL and React."
  },
  {
    title: "Financial Risk Prediction Platform",
    category: "Machine Learning",
    description:
      "Developing a financial risk prediction application with Random Forest, FastAPI, authentication and PostgreSQL."
  }
];
