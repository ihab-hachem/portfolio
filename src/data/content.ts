// All site copy lives here so content can be updated without touching
// component/layout code. Every claim below is drawn directly from
// Ihab's CV / brief. Nothing here is invented (no fabricated metrics,
// teams, clients, or production claims).

export const personal = {
  name: "Ihab Hachem",
  role: "Senior Backend & Software Engineer",
  tagline: "Java & Spring Boot · Microservices · Distributed Systems",
  location: "Zahle, Lebanon",
  email: "ihab-hachem@outlook.com",
  phone: "+961 70 871 687",
  linkedin: "https://www.linkedin.com/in/ihab-hachem",
  github: "https://github.com/ihab-hachem",
  // Place the exported CV PDF at this exact path, see /public/resume/README.txt
  // Uses Vite's BASE_URL so this resolves correctly whether the site is
  // deployed at a domain root or under a GitHub Pages project path like
  // /portfolio/ — a hardcoded absolute path would 404 on project pages.
  resumePath: `${import.meta.env.BASE_URL}resume/Ihab-Hachem-CV.pdf`,
};

export const hero = {
  eyebrow: "Backend Engineering & System Design",
  heading: "Ihab Hachem",
  role: "Senior Backend & Software Engineer",
  sub: "Java · Spring Boot · Microservices · Distributed Systems",
  description:
    "I design, build, and own production backend systems, from requirements and API and database architecture to deployment and monitoring. I lead an end-to-end Spring Boot annuity platform project through Moobitek and lead backend and infrastructure on Bepro, a multi-tenant retail platform, coordinating frontend, QA, and clients along the way. AI/LLM engineering and delivery automation are added capabilities.",
  facts: [
    { label: "Based in", value: "Zahle, Lebanon" },
    { label: "Currently", value: "Backend Engineer @ Moobitek" },
    { label: "Leading", value: "Annuity platform (Spring Boot 4 / Java 21) · Bepro retail platform" },
    { label: "Core stack", value: "Java · Spring Boot · Redis · MySQL" },
  ],
};

export const about = {
  eyebrow: "About",
  title: "Backend-first, systems-minded",
  paragraphs: [
    "I design, build, and own production-grade backend systems: REST APIs, microservices, and the databases and infrastructure underneath them. At Moobitek I run an annuity platform project end to end, from planning and client communication to backend architecture, frontend direction, code reviews, and production deployment, and I contribute to the migration of a legacy Laravel codebase to Spring Boot.",
    "As a freelancer I lead backend and infrastructure on Bepro, a multi-tenant retail platform that is production-ready, working with a front-end developer through API contracts and hand-off notes. I automate delivery with CI/CD, test scripts, and Jira workflows.",
    "Alongside that, I apply the same engineering discipline to AI: self-hosted RAG assistants and MCP-based tooling built as backend infrastructure, not research experiments.",
  ],
  tags: ["Technical Ownership", "Backend Architecture", "Microservices", "Distributed Systems", "DevOps & Delivery", "AI Engineering"],
};

export const expertise = [
  {
    category: "Backend Engineering",
    items: ["Java", "Spring Boot", "Python", "FastAPI", "Laravel", "REST APIs", "Microservices", "API Design"],
  },
  {
    category: "Distributed Systems",
    items: ["Redis", "RabbitMQ", "Kafka", "Solr", "WebSocket", "Async Processing"],
  },
  {
    category: "Data",
    items: ["MySQL", "MariaDB", "SQL Server", "MyBatis", "Schema Design", "Stored Procedures"],
  },
  {
    category: "Integrations",
    items: ["Payment APIs", "External APIs", "Twilio", "SMS / Email / Push", "Drools"],
  },
  {
    category: "DevOps & Infrastructure",
    items: ["Docker", "Docker Compose", "Nginx", "Linux", "CI/CD", "systemd"],
  },
  {
    category: "Observability",
    items: ["Prometheus", "Grafana", "Elasticsearch", "Kibana", "Logstash"],
  },
  {
    category: "Security",
    items: ["Spring Security", "JWT", "Laravel Sanctum", "RBAC", "TOTP 2FA"],
  },
  {
    category: "AI & Automation",
    items: ["LLMs", "RAG", "MCP", "AI Agents", "Vector Search", "LangChain", "Jira Automation"],
  },
  {
    category: "Engineering Practices",
    items: ["Unit Testing", "Smoke Tests", "Code Review", "API Documentation", "Agile / Jira"],
  },
];

export const experience = [
  {
    company: "Moobitek",
    role: "Backend Engineer",
    location: "Beirut, Lebanon",
    period: "April 2024 – Present",
    featured: true,
    summary:
      "Run the annuity platform project end to end through Moobitek, while contributing to the migration of a legacy Laravel codebase to Spring Boot.",
    points: [
      "Own the annuity platform from planning and client communication to backend architecture, frontend direction, code reviews, and production deployment (Spring Boot 4, Java 21, MySQL, Redis, RabbitMQ, Docker, Nginx).",
      "Contribute to the migration of legacy Laravel modules to Spring Boot, restructuring business logic into a maintainable service layer and documenting the legacy schema and API flows.",
      "Design relational database schemas and use MyBatis alongside views and stored procedures to keep heavy operations out of the application layer.",
      "Deploy the services I build to production on Linux with Docker and Nginx, coordinating releases with frontend and QA.",
      "Built the internal MCP Gateway in Spring Boot 4 / Java 21: a modular service with per-developer API keys and systemd-managed deployment.",
      "Automate delivery with CI/CD deployment, automated test scripts, and Jira workflows; write API documentation for backend, frontend, and integration handoff.",
    ],
    tech: ["Java", "Spring Boot", "PHP", "Laravel", "MySQL", "Redis", "RabbitMQ", "Docker", "MCP"],
  },
  {
    company: "Bepro (Freelance)",
    role: "Freelance Backend Engineer",
    location: "",
    period: "October 2026 – Present",
    featured: false,
    summary:
      "Lead backend and infrastructure for a multi-tenant retail platform connecting a SQL Server POS/ERP to a customer mobile app and admin CMS. Production-ready; launch in preparation.",
    points: [
      "Designed and built the multi-tenant backend and database (60+ numbered migrations): store onboarding, dynamic role-based access control, audit trails, and TOTP two-factor authentication.",
      "Built the POS integration: a secure WebSocket agent gateway and the .NET 7 agent that runs beside SQL Server, with the POS kept as the system of record.",
      "Delivered the order flow with POS order creation and retry, 21 live-query reports, and a multi-channel notification engine (e-mail, SMS, push).",
      "Built the infrastructure: Docker environments behind nginx, Prometheus and Grafana monitoring with alerting, and auto-deploy on push.",
      "Established the engineering process: about 2,500 automated tests, an end-to-end smoke suite, per-feature docs, and hand-off notes for the front-end developer building the mobile app and CMS.",
    ],
    tech: ["Java", "Spring Boot", "MySQL", "Redis", "Docker", "Nginx", "WebSocket", ".NET 7", "Prometheus", "Grafana"],
  },
  {
    company: "Freelance: E-Commerce & Multi-Service Platforms",
    role: "Freelance Backend Engineer",
    location: "",
    period: "January 2023 – June 2024",
    featured: false,
    summary:
      "Led several client projects alongside full-time work, owning the backend and production deployment of a multi-service marketplace and two e-commerce platforms.",
    points: [
      "Built REST APIs for mobile and admin clients covering users, products, inventory, and orders.",
      "Integrated Sanctum authentication, payment gateways, and SMS/email services.",
      "Handled server configuration, SSL, and subdomain deployment for production.",
    ],
    tech: ["PHP", "Laravel", "MySQL", "REST APIs"],
  },
  {
    company: "Auto4Utos",
    role: "Python Backend Developer",
    location: "United Kingdom (Remote)",
    period: "November 2021 – August 2023",
    featured: false,
    summary:
      "Built and maintained REST APIs for a new application using FastAPI, with responsibility for testing, deployment, and supporting infrastructure.",
    points: [
      "Built and maintained REST APIs using FastAPI, validating each endpoint with Postman and covering API behavior with automated unit tests.",
      "Integrated Docker microservices and deployed them to a Linux server for the wider team.",
      "Set up Elasticsearch, Kibana, and Logstash for centralized application logging and monitoring.",
      "Used a Machine Learning Kit for automated document validation, working in an Agile/Jira workflow.",
    ],
    tech: ["Python", "FastAPI", "Docker", "Elasticsearch"],
  },
];

export const teaching = {
  label: "Also teaches & mentors",
  items: [
    { org: "CIS College", role: "Full Stack Instructor", period: "2022" },
    { org: "AUB", role: "Full Stack Instructor", period: "2021" },
    { org: "Private Instruction", role: "Advanced Java Instructor", period: "2018" },
  ],
};

// Selected projects — the core of the portfolio. Kept to a small, strong
// set rather than a full project history; otherProjects below covers
// the rest in a single compact list.
export type Project = {
  title: string;
  tag: string;
  period: string;
  proprietary: boolean;
  description: string;
  role: string;
  tech: string[];
  points: string[];
  /** Optional compact architecture flow, shown only for projects that have one. */
  flow?: string[];
  /** Optional public repo link, shown only for open-source projects. */
  github?: string;
};

export const projects: Project[] = [
  {
    title: "Annuity Platform",
    tag: "Production Platform · Owned End to End",
    period: "2025 – Present",
    proprietary: true,
    description:
      "Backend platform for annuity processing, delivered through Moobitek as a standalone project that I own from planning to production, handling business-rule–driven calculations and workflows.",
    role: "Technical Lead (project delivered through Moobitek)",
    tech: ["Java 21", "Spring Boot 4", "Redis", "MySQL", "RabbitMQ", "Docker", "Nginx", "Drools"],
    points: [
      "Own planning, requirements, and direct client communication, and direct the frontend work against the APIs.",
      "Own backend architecture and API design end-to-end, from schema to deployment, including code reviews.",
      "Implemented Redis caching and asynchronous RabbitMQ workflows for high-volume processing.",
      "Integrated Drools for business-rule processing on top of Spring Boot services.",
      "Containerized the platform with Docker and Nginx for repeatable deployment.",
    ],
    flow: ["Client", "API", "Spring Boot", "Redis / MySQL", "RabbitMQ", "External Services"],
  },
  {
    title: "Bepro: Multi-Tenant Retail Platform",
    tag: "Freelance Platform · Backend & Infrastructure Lead",
    period: "Oct 2026 – Present",
    proprietary: true,
    description:
      "Multi-tenant platform that extends an existing SQL Server POS/ERP into a commerce ecosystem: customer mobile app, store staff access, admin CMS, and a POS-side agent. The POS stays the master of every transaction. Production-ready; launch in preparation.",
    role: "Backend & Infrastructure Lead (mobile app and CMS built by a teammate against my APIs)",
    tech: ["Java", "Spring Boot", "MySQL", "Redis", "Docker", "Nginx", "WebSocket", ".NET 7", "Prometheus", "Grafana"],
    points: [
      "Designed the backend, database (60+ migrations), dynamic RBAC, audit trails, and TOTP two-factor authentication.",
      "Built the POS integration channel: a WebSocket agent gateway with retries, plus the .NET 7 agent beside SQL Server.",
      "Delivered the order flow, 21 live-query reports, and a multi-channel notification engine (e-mail, SMS, push).",
      "Built the infrastructure, Prometheus and Grafana monitoring, and auto-deploy pipeline; about 2,500 automated tests and an end-to-end smoke suite.",
    ],
    flow: ["Mobile App / CMS", "Spring Boot API", "Redis / MySQL", "Agent Gateway", ".NET 7 Agent", "SQL Server POS"],
  },
  {
    title: "MCP Gateway & AI Tooling",
    tag: "Professional Project · Moobitek",
    period: "2024 – Present",
    proprietary: true,
    description:
      "A modular MCP Gateway in Spring Boot that hosts multiple independent MCP modules under shared infrastructure, exposing internal tools to AI clients like Claude Desktop.",
    role: "Backend Engineer (designed and built)",
    tech: ["Java 21", "Spring Boot 4", "MCP"],
    points: [
      "Designed a shared-infrastructure gateway so new MCP modules can be added without touching the core.",
      "Implemented per-developer API keys and systemd-managed deployment.",
      "Connected retrieval, database access, and Jira integration into a single AI-tool surface.",
    ],
  },
  {
    title: "RAG AI Assistant",
    tag: "Personal Project · Open Source",
    period: "Dec 2025 – May 2026",
    proprietary: false,
    github: "https://github.com/ihab-hachem/rag_ai_agent",
    description:
      "A self-hosted retrieval-augmented generation assistant that brings document-based question answering to business applications without a third-party AI platform.",
    role: "Backend Engineer (designed and built)",
    tech: ["Java", "Spring Boot 3", "LangChain", "Vector Database", "MySQL", "Docker"],
    points: [
      "Built document ingestion, embeddings, and vector search behind a REST API.",
      "Used MCP to let the assistant retrieve context from documents, a codebase, and databases.",
      "Fully self-hosted and containerized with Docker Compose and Nginx.",
    ],
  },
  {
    title: "Multi-Service & E-Commerce Platforms",
    tag: "Freelance",
    period: "Jan 2023 – Jun 2024",
    proprietary: false,
    description:
      "Mobile-first backends for a multi-service marketplace, a multivendor e-commerce app, and a standalone e-commerce backend, each with admin tooling.",
    role: "Led the projects; owned backend and deployment",
    tech: ["PHP", "Laravel", "MySQL", "REST APIs"],
    points: [
      "Built REST APIs for mobile and admin clients covering users, products, inventory, and orders.",
      "Integrated Sanctum authentication, payment gateways, and SMS/email services.",
      "Handled server configuration, SSL, and subdomain deployment for production.",
    ],
  },
];

export const otherProjects = [
  {
    title: "Multivendor E-Commerce Admin Dashboard",
    description: "React/TypeScript admin panel for categories, vendors, users, and homepage banners.",
  },
  {
    title: "Restaurant Delivery App",
    description: "React Native client and driver apps with live order tracking.",
  },
  {
    title: "Digital Menu",
    description: "QR-based restaurant menu with an admin side for items and pricing.",
  },
  {
    title: "Car Management System",
    description: "Inventory system with a full API layer, built in C#/.NET.",
  },
  {
    title: "Tulip POS",
    description: "Point-of-sale system covering stock, sales, and transactions.",
  },
  {
    title: "Library Management System",
    description: "Library inventory and ordering system with a companion Android app.",
  },
];

export const education = {
  degree: "M.S. Computer & Communication Engineering",
  school: "AUL",
  period: "Oct 2021 – Feb 2023",
};

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "French", level: "Fluent" },
];

export const nav = [
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];
