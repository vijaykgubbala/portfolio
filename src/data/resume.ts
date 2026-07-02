export const profile = {
  name: "Vijaya Krishna Gubbala",
  title: "Application Architect · AI Engineer",
  tagline:
    "22 years modernizing .NET enterprise systems, now building production GenAI platforms. Creator of the AI-Driven Development Life Cycle (AIDLC).",
  location: "Irving, TX, USA",
  phone: "+1 470 404 4848",
  email: "happyvijay@gmail.com",
  linkedin: "https://www.linkedin.com/in/gvk1977",
};

export const summary =
  "Application Architect with 22 years in .NET enterprise systems and hands-on GenAI platform delivery — rare combination of legacy modernization leadership (Strangler Fig at scale) and production AI engineering (RAG, FAISS, LLM pipelines with 97% efficiency gains). Certified Azure Solutions Architect Expert (AZ-305) and TOGAF 9 practitioner with deep Okta IAM and DevOps/IaC ownership. Creator of the AI-Driven Development Life Cycle (AIDLC) — a human-directed, AI-accelerated engineering methodology proven in production across 16-application enterprise estates. Targeting Senior Architect, Staff Engineer, or AI-enabled .NET Lead roles in enterprise or product environments.";

export const highlights = [
  { value: "22", label: "Years in Enterprise .NET" },
  { value: "97%", label: "AI-Driven Efficiency Gain" },
  { value: "16", label: "App Estate Modernized" },
  { value: "40–60%", label: "Engineering Effort Cut via AIDLC" },
];

export const skillGroups = [
  {
    title: "AI / GenAI",
    items: [
      "Generative AI",
      "ML Pipelines",
      "LLM Orchestration",
      "RAG",
      "FAISS",
      "Milvus",
      "Vector Databases",
      "Semantic Search",
      "Embeddings",
      "Prompt Engineering",
      "OpenAI API (GPT-4o, Vision, GPT-4.1-mini)",
      "Fine-tuning",
      "NLP",
      "Streamlit",
    ],
  },
  {
    title: "AI-Assisted Engineering (AIDLC)",
    items: ["Claude Code", "Cursor", "GitHub Copilot", "ChatGPT", "Dependency Mapping", "Migration Planning"],
  },
  {
    title: ".NET & Backend",
    items: [
      "C#",
      ".NET 8/6/Core",
      "ASP.NET Core",
      "ASP.NET MVC",
      "ASP.NET Web API",
      ".NET Framework 4.8/4.7/4.5",
      "Entity Framework Core",
      "EF6",
      "LINQ",
      "Dapper",
      "ADO.NET",
      "REST APIs",
      "Python",
    ],
  },
  {
    title: "Frontend",
    items: ["Angular (7, 12+)", "React", "Vue.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Razor", "Streamlit"],
  },
  {
    title: "Cloud, DevOps & Quality",
    items: [
      "Microsoft Azure (AKS, Functions, Data Factory, Synapse, Data Lake, Service Bus, Key Vault)",
      "Docker",
      "Kubernetes",
      "Helm",
      "Terraform",
      "IaC",
      "Azure DevOps",
      "GitHub Actions",
      "Jenkins",
      "Octopus Deploy",
      "CI/CD",
      "App Insights",
      "Datadog",
      "xUnit / NUnit / MSTest",
      "SonarQube",
    ],
  },
  {
    title: "Architecture, Leadership & Security",
    items: [
      "Microservices",
      "Strangler Fig",
      "DDD",
      "Clean Architecture",
      "CQRS",
      "SOLID",
      "Event-Driven Architecture",
      "Okta IAM",
      "OAuth2 / OIDC / JWT",
      "SAML 2.0",
      "RBAC",
      "Azure AD",
      "Auth0",
      "Agile / Scrum",
    ],
  },
  {
    title: "Databases & Data",
    items: [
      "SQL Server",
      "Azure SQL",
      "PostgreSQL",
      "Azure Data Lake (Parquet)",
      "Azure Synapse Serverless SQL",
      "BigQuery (GCP)",
      "Power BI",
      "SSIS",
      "T-SQL",
    ],
  },
];

export const certifications = [
  { name: "Claude Code in Action", issuer: "Anthropic", date: "Apr 2026" },
  { name: "IBM AI Developer Professional Certificate", issuer: "Coursera", date: "" },
  { name: "Azure Solutions Architect Expert", issuer: "Microsoft Certified", date: "" },
  { name: "TOGAF 9", issuer: "The Open Group", date: "Jul 2022" },
  { name: "Okta Certified Professional", issuer: "Okta", date: "Dec 2023 – Dec 2025" },
];

export type Project = {
  title: string;
  role: string;
  bullets: string[];
  technologies: string[];
};

export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  context?: string;
  projects: Project[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "Campminder LLC",
    role: "Application Architect",
    period: "Aug 2025 – Present",
    projects: [
      {
        title: "AI-Driven Modernization of 16-Application Enterprise Estate",
        role: "Application Architect",
        bullets: [
          "Established an AI-Driven Development Life Cycle (AIDLC) — a human-directed, AI-accelerated engineering workflow where engineers own intent, architecture decisions, and verification gates while Claude Code, Cursor, GitHub Copilot, and ChatGPT accelerate code generation, test scaffolding, dependency analysis, and documentation — reducing per-task engineering effort by 40–60% across the migration estate.",
          "Directed AI-assisted codebase analysis using Claude Code and Cursor — delivering dependency graph generation, dead-code identification, and migration sequencing artifacts across 16 applications within the first 2 weeks of engagement, enabling structured architecture planning from day one.",
          "Migrated 6 applications and 91 shared libraries from .NET Framework to .NET 8 using the Strangler Fig pattern — achieving 40% faster build times (40 min → 15 min), 60% improvement in runtime CPU/memory, and 40% performance gain, with zero business disruption through parallel-run deployment.",
          "Owned infrastructure architecture decisions — defined AKS cluster topology, Helm chart structure, and Terraform IaC module boundaries in collaboration with DevOps, governing multi-environment deployment architecture across dev/staging/prod via Azure DevOps pipelines.",
          "Designed .NET Standard 2.0 bridge library strategy to decouple legacy ASP.NET Framework components during phased migration, preserving business continuity and enabling incremental cutover.",
          "Created service boundary documentation, migration sequencing plans, and dependency transition maps governing the full 16-application modernization roadmap — reviewed across cross-functional stakeholder teams.",
        ],
        technologies: [
          ".NET 8",
          "ASP.NET Core",
          ".NET Standard 2.0",
          "Azure App Services",
          "Azure DevOps",
          "AKS",
          "Docker",
          "Kubernetes",
          "Helm",
          "Terraform",
          "SQL Server",
          "Entity Framework Core",
          "Claude Code",
          "Cursor",
          "GitHub Copilot",
          "ChatGPT",
        ],
      },
    ],
  },
  {
    company: "Advanced Energy LLC",
    role: "Sr. AI Engineer",
    period: "Jul 2024 – Aug 2025",
    projects: [
      {
        title: "Production AI Platform — LLM-Orchestrated Product Recommendation & Visual Cross-Reference",
        role: "Sr. AI Engineer",
        bullets: [
          "Architected a multi-pipeline production AI platform combining LLM orchestration, ML ranking, FAISS + Milvus vector search, and GPT-4o computer vision — enabling natural-language and photo-based product discovery across thousands of SKUs; deployed to production and adopted org-wide by field engineering teams.",
          "Built a 6-stage ML recommendation pipeline (LLM parsing → 3-gate filtering → cross-encoder scoring → 45+ engineered features → LightGBM LambdaMART ranking → LLM evaluation) — cutting product selection time from 2–4 hours to 90–150 seconds (97% reduction).",
          "Implemented GPT-4o Vision-powered image search combining OCR, fuzzy text matching, FAISS spec search, and visual embedding similarity — enabling field engineers to identify competitor products from photos in 15–30 seconds vs. 30 minutes to 2 hours previously.",
          "Implemented FAISS vector similarity search with 26-tier confidence ranking and OpenAI Vision API form-factor validation for competitor cross-referencing — reducing cross-reference lookup from hours to under a minute.",
          "Built a feedback-driven AI quality loop with database-versioned prompt management, GPT-4.1-mini fine-tuning pipeline, human-in-the-loop evaluation console, and step-level execution logging (45-day retention) — enabling continuous model improvement and full observability in production.",
          "Designed Streamlit-based conversational UI for semantic product querying, iterative refinement, and natural-language lookup by non-technical field engineers.",
          "Secured platform with Okta OAuth2/JWT role-based access controls protecting internal product intelligence and AI workflow endpoints.",
          "Integrated PostgreSQL-backed retrieval layer with derivation logic and threshold-based match scoring to improve recommendation relevance and suppress low-confidence outputs.",
        ],
        technologies: [
          "Python",
          "OpenAI API (GPT-4o, Vision)",
          "FAISS",
          "Milvus",
          "LightGBM",
          "LambdaMART",
          "Streamlit",
          "Okta IAM",
          "OAuth2/JWT",
          "PostgreSQL",
          "Docker",
          "Azure",
          "Bitbucket",
        ],
      },
    ],
  },
  {
    company: "Littelfuse Pvt Ltd",
    role: "Application Architect",
    period: "Jul 2021 – Jun 2024",
    context: "Global electronics manufacturer (~$2B revenue); engaged as Application Architect across three concurrent enterprise initiatives",
    projects: [
      {
        title: "Centralized Enterprise Document Management & Discovery Platform",
        role: "Application Architect",
        bullets: [
          "Architected a unified document management portal integrating Webdam and SharePoint — defining integration patterns, metadata schema, and service boundaries — enabling metadata-driven discovery and seamless document access for 500+ enterprise users across business units.",
          "Designed scalable .NET Core 6 backend services and enforced architectural standards through structured code reviews; improved testability by introducing test seams, unit tests, and regression coverage across critical paths — reducing defect exposure in production deployments.",
          "Standardized application configuration and deployment using Azure App Configuration and Azure DevOps CI/CD pipelines across dev/staging/prod environments — eliminating environment-specific configuration drift.",
          "Owned Azure App Services topology and authentication architecture — implemented Okta SSO with OAuth2/OIDC securing access across applications and user groups, delivering a secure, SOX-compliant, modular cloud-native solution.",
        ],
        technologies: [
          "ASP.NET Core 6",
          "C#",
          "Angular",
          "Azure SQL",
          "Azure App Services",
          "Azure App Configuration",
          "Okta IAM",
          "SharePoint",
          "Webdam",
          "Azure DevOps",
          "GitLab",
        ],
      },
      {
        title: "Google Analytics Data Pipeline — BigQuery (GCP) to Power BI via Azure",
        role: "Software Developer",
        bullets: [
          "Designed and implemented an end-to-end cross-cloud data pipeline extracting Google Analytics data from BigQuery and storing it in Azure Data Lake in Parquet format — processing approximately 4GB of data daily across scheduled integration runs.",
          "Built secure, scheduled data integration flows using Azure Data Factory with transformation logic for reliable daily cross-cloud data movement between GCP and Azure — ensuring consistent data availability for downstream reporting.",
          "Developed Synapse serverless SQL external tables and optimized views for low-latency, on-demand Power BI analytics via DirectQuery — powering 16 Power BI dashboards without data movement overhead.",
        ],
        technologies: ["BigQuery (GCP)", "Azure Data Factory", "Azure Data Lake (Parquet)", "Azure Synapse Serverless SQL", "Power BI"],
      },
      {
        title: "LFBC — Centralized Business Interaction Platform for RFQs, NBOs & Document Access",
        role: "Application Architect",
        bullets: [
          "Served as technical owner of the LFBC platform — leading a 20-member cross-functional development and support team to ensure operational stability, scalability, and continuous modernization across cloud-native and legacy components.",
          "Designed and implemented core platform modules including RFQ workflow engine, NBO processing, and document access — alongside SAP ERP integration via APIs — maintaining overall application architecture through structured architectural gate reviews.",
          "Restructured Visual Studio solution and project architecture to enforce clean dependency boundaries, reduce build overhead, and improve long-term maintainability — establishing modular project conventions adopted org-wide.",
          "Ensured SOX compliance through rigorous audit controls, structured change management processes, and architectural documentation with clear trade-off justifications.",
        ],
        technologies: [
          "ASP.NET",
          "C#",
          ".NET Framework 3.5–4.7.2",
          "Angular 7",
          "Vue.js",
          "Azure SQL",
          "Okta",
          "Azure Data Factory",
          "Azure DevOps",
          "Jenkins",
          "Artifactory",
          "SonarQube",
          "Octopus",
          "GitLab",
        ],
      },
    ],
  },
  {
    company: "Yash Technologies Pvt Ltd",
    role: "Application Architect",
    period: "Jul 2013 – Jul 2021",
    context: "IT consulting engagement; embedded architect at Littelfuse for the duration, subsequently absorbed directly by client upon project success.",
    projects: [
      {
        title: "LFBC — Centralized Web Application for RFQs, NBOs & Product Document Access",
        role: "Application Architect",
        bullets: [
          "Led end-to-end modernization of the LFBC platform — migrating from on-premises to Azure using cloud-native principles and the Strangler Fig pattern to incrementally modernize legacy modules with zero business disruption.",
          "Applied Domain-Driven Design (DDD) to extract bounded contexts and decompose anti-patterns, achieving a hybrid outcome where independently deployable services were extracted for high-change domains while the stable core remained a well-structured monolith.",
          "Drove .NET modernization by identifying anti-patterns, defining service boundaries, and aligning refactoring decisions to business value delivery milestones in collaboration with cross-functional stakeholders.",
          "Strengthened platform security with Okta SSO integration and optimized SQL Server stored procedures for improved query performance and reliability.",
          "Enhanced performance, reliability, and observability through async programming, lazy loading, and SQL tuning, using Application Insights for Azure-native telemetry and Datadog for infrastructure-level monitoring.",
          "Implemented layered automated testing strategies integrated with Azure DevOps CI/CD pipelines, enforcing quality gates at each modernization phase.",
          "Led and mentored the development team through modernization delivery — conducting code reviews, enforcing architectural standards, and aligning technical execution with business delivery milestones.",
          "Maintained SOX compliance through structured change management, audit trail controls, and architectural documentation with trade-off justifications reviewed by compliance stakeholders.",
        ],
        technologies: [
          "ASP.NET",
          "C#",
          ".NET Framework 3.5–4.7.2",
          "Angular 7",
          "Vue.js",
          "Azure SQL Server",
          "Okta",
          "Azure DevOps",
          "Jenkins",
          "GitLab",
          "Artifactory",
          "SonarQube",
          "Octopus",
        ],
      },
      {
        title: "PG Forecast — Sales Forecasting Application for Data-Driven Business Planning",
        role: "Sr. Software Developer",
        bullets: [
          "Designed data pipeline architecture and core forecasting system components — aggregating historical and transactional sales data into a consistent model to deliver predictive insights and trend analysis for business planning teams.",
          "Developed core forecasting logic and interactive user interfaces — enabling trend analysis, scenario modeling, and data-driven planning capabilities for the sales department.",
          "Integrated multi-source sales data into a unified model and optimized SQL queries and ETL processes to ensure reliable, high-performance reporting with consistent data quality.",
        ],
        technologies: ["ASP.NET MVC", "C#", ".NET Framework 4.5", "MS SQL Server", "SSRS", "Razor", "GitLab"],
      },
    ],
  },
  {
    company: "Zavata Pvt Ltd · Coretree Pvt Ltd · I&A International · Symphony Software",
    role: "Tech Lead & Software Developer",
    period: "2002 – 2010",
    projects: [
      {
        title: "Earlier Career",
        role: "Tech Lead & Software Developer",
        bullets: [
          "Led development teams of 5–10 across healthcare, insurance, legal, and productivity domains — delivering HIPAA-compliant EDI healthcare claims conversion (X12 837, 5,000+ daily claims), expatriate insurance enrollment with banking integration, chronic care management and employee wellness platforms (eCare, CCM), legal email archival systems, and enterprise timesheet tooling.",
        ],
        technologies: ["ASP.NET", ".NET", "C#", "VB6", "SQL Server"],
      },
    ],
  },
];

export const education = {
  degree: "Master of Science, Data Science",
  school: "Manipal Academy of Higher Education, Karnataka, India",
};
