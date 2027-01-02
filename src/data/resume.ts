export const profile = {
  name: "Chirag V Meghani",
  title: "Technical Architect",
  location: "Ahmedabad, Gujarat, India",
  email: "chirag.meghani@gmail.com",
  github: "https://github.com/chiragmeghani",
  // Add your profile URL to show the LinkedIn links
  linkedin: "",
  headline: "An AI and software architect who builds production-grade, cloud-connected, API-first platforms and leads the teams that ship them.",
  summary:
    "Technical Architect with 19+ years of experience designing and building robust .NET, SQL Server and cloud solutions across healthcare, cloud security, connected buildings and finance. I have worked as an architect for 9+ years, leading teams while staying hands-on.",
  currentRole: "Advisor Application Architect at Gainwell Technologies",
};

export const stats = [
  { value: "19+", label: "Years in software engineering" },
  { value: "9+", label: "Years as an architect" },
  { value: "20+", label: "Developers guided across 4 teams" },
  { value: "50%", label: "Faster delivery via shared WPF modules" },
];

export const strengths = [
  {
    title: "Architecture & distributed systems",
    body: "API microservices, CQRS and event-driven design, with business logic kept independent of the database.",
  },
  {
    title: "Cloud & modernization",
    body: "Moving legacy and on-premise systems to .NET Core APIs and cloud platforms on Azure and AWS.",
  },
  {
    title: "Technical leadership",
    body: "Architectural guidance, code review standards, mentoring and end-to-end delivery with customer stakeholders.",
  },
  {
    title: "AI-assisted engineering",
    body: "Experience with Agentic AI, LLMs, RAG and MCP, and driving adoption of tools such as GitHub Copilot.",
  },
];

export interface Role {
  company: string;
  title: string;
  period: string;
  project: string;
  highlights: string[];
  stack: string[];
}

export const experience: Role[] = [
  {
    company: "Gainwell Technologies",
    title: "Advisor Application Architect",
    period: "Dec 2023 – Present",
    project: "Pharmacy Benefit Manager (PBM)",
    highlights: [
      "Led migration of legacy web applications to modern .NET Core Web APIs, improving maintainability and reducing team overhead by an estimated 20%.",
      "Architected API microservices that improve code reuse across products and keep business logic database-agnostic.",
      "Led development of Agadia Prior Auth integrations, crosswalk and VUE360Rx application APIs.",
      "Implemented the FastEndpoints framework, contributing to a 15% improvement in API development speed.",
      "Provided technical leadership to 4 teams (20+ developers), shortening development cycles through AI-driven tools such as GitHub Copilot.",
      "Established AI-assisted code review processes, reducing review time by 10%.",
    ],
    stack: ["C#", ".NET Core 8/10", "Web API", "Python", "EF Core", "CQRS", "MediatR", "FastEndpoints", "Docker", "EKS", "SQL Server", "PostgreSQL"],
  },
  {
    company: "Oak9",
    title: "Software Architect",
    period: "Mar 2023 – Oct 2023",
    project: "Oak9 Console — cloud infrastructure security",
    highlights: [
      "Enhanced infrastructure security for developers by integrating Azure services and running proofs of concept for Google Cloud.",
      "Expanded the product to multi-cloud environments (Azure, AWS, GCP), improving visibility and security analysis for infrastructure-as-code.",
    ],
    stack: ["C#", ".NET Core", "Web API", "Python", "Azure", "AWS Lambda"],
  },
  {
    company: "Harman Connected Services",
    title: "Architect – Product Development",
    period: "Feb 2018 – Mar 2023",
    project: "Honeywell Onyxworks Workstation — fire systems & smoke control",
    highlights: [
      "Worked as a Forward Deployed Architect at Honeywell, partnering with customer stakeholders and engineering teams to shape architecture and guide end-to-end delivery.",
      "Spearheaded the architecture that added cloud connectivity for real-time event reporting and remote monitoring.",
      "Migrated a critical fire safety system from on-premise LAN to cloud-based access, so users can monitor systems globally.",
      "Designed Azure solutions with SignalR, Service Bus and Functions for real-time streaming and event-driven processing.",
      "Built shared WPF core modules and custom controls, leading to 50% faster delivery and easier maintenance.",
      "Set architectural guidelines that sped up feature delivery by 25%, and resolved issues that improved system stability by 20%.",
    ],
    stack: ["C#", ".NET Core", "Web API", "WPF", "MVVM", "Azure SignalR", "Service Bus", "Azure Functions"],
  },
  {
    company: "Synechron Technologies",
    title: "Associate Specialist – Technology",
    period: "Mar 2016 – Sep 2017",
    project: "Asset Back Finance System",
    highlights: [
      "Led migration of WinForms and web applications to WPF and modern web technologies, improving user experience and maintainability.",
      "Designed and developed technical solutions, including proofs of concept for new functionality.",
    ],
    stack: ["C#", "WPF", "MVVM", "ASP.NET MVC"],
  },
  {
    company: "Probe Equity Research",
    title: "Technical Lead",
    period: "Sep 2015 – Jan 2016",
    project: "Force & Probe42 — financial data automation",
    highlights: [
      "Automated data collection from government and financial websites using NLP, HTML parsing and regular expressions.",
      "Integrated Stanford CoreNLP to extract critical data points from financial PDFs, improving data accuracy by 30%.",
      "Designed database schemas and stored procedures, and managed a team of 4 developers.",
    ],
    stack: ["ASP.NET MVC", "Entity Framework", "SQL Server", "Angular", "Stanford CoreNLP"],
  },
  {
    company: "Tech Mahindra",
    title: "Technical Lead",
    period: "Jul 2013 – May 2015",
    project: "Fundamentals — Thomson Reuters",
    highlights: [
      "Led design and development of a product suite for financial data collection, correction and automation.",
      "Architected automation solutions using the Factory pattern, reducing development time by 15%.",
      "Optimized SQL Server stored procedures for a 20% improvement in query performance.",
      "Managed and mentored a team of 15 developers, with code reviews and architectural standards.",
    ],
    stack: ["C#", "WPF", "MVVM", "WCF", "LINQ", "Entity Framework", "SQL Server"],
  },
  {
    company: "First Advantage Offshore Services",
    title: "Senior Software Engineer",
    period: "Feb 2011 – Jun 2013",
    project: "Tax Credits platform (US)",
    highlights: [
      "Planned, designed and coded applications for screening and processing employer tax credit applicants.",
      "Wrote technical specifications and test cases, handled onsite requirement discussions and peer code reviews.",
      "Built SSRS reports and migrated DTS packages to SSIS.",
    ],
    stack: ["ASP.NET MVC", "C#", "jQuery", "SQL Server", "SSRS", "SSIS"],
  },
  {
    company: "MindTree",
    title: "Associate Manager",
    period: "Aug 2007 – Feb 2011",
    project: "Intranet portals — transport, e-greetings, compliance",
    highlights: [
      "Planned, designed and built the MindTree Transport System, Send a Smile and a legal compliance management application.",
      "Enhanced internal applications and migrated ASP applications and SQL Server databases from 2000/2005 to 2008.",
    ],
    stack: ["ASP.NET", "C#", "VB.NET", "Ajax", "SQL Server"],
  },
  {
    company: "Winner InfoTech",
    title: "Software Engineer",
    period: "Aug 2006 – Aug 2007",
    project: "Real estate and consumer web applications",
    highlights: ["Planned, designed, developed and integrated websites including BuyerRaja.com and real estate portals."],
    stack: ["ASP.NET", "VB.NET", "SQL Server"],
  },
];

export const projects = [
  {
    name: "Onyxworks Workstation",
    domain: "Connected buildings · Honeywell",
    problem: "Fire and smoke-control monitoring was limited to the on-premise LAN.",
    solution: "Architected cloud connectivity with real-time event streaming, enabling remote monitoring from anywhere.",
    stack: ["Azure SignalR", "Service Bus", "Functions", ".NET Core", "WPF"],
  },
  {
    name: "Pharmacy Benefit Manager",
    domain: "Healthcare · Gainwell",
    problem: "Legacy web applications behind US Medicare and Medicaid pharmacy programs needed to be easier to maintain.",
    solution: "Led the move to database-agnostic .NET API microservices that can be reused across products.",
    stack: [".NET Core 8/10", "CQRS", "PostgreSQL", "Docker", "EKS"],
  },
  {
    name: "Oak9 Console",
    domain: "Cloud security · Oak9",
    problem: "Developers need an easy way to find and fix security risks in infrastructure-as-code.",
    solution: "Integrated Azure services and helped extend security analysis across Azure, AWS and GCP.",
    stack: ["C#", "Python", "Azure", "AWS Lambda"],
  },
  {
    name: "Probe42 & Force",
    domain: "Financial data · Probe Equity Research",
    problem: "Company data was collected manually from government and financial sources.",
    solution: "Automated extraction with NLP and HTML parsing, improving data accuracy by 30%.",
    stack: ["Stanford CoreNLP", "ASP.NET MVC", "Angular", "SQL Server"],
  },
];

export const skills = [
  { group: "Languages", items: ["C#", "Python", "SQL"] },
  { group: "Backend & APIs", items: [".NET Core", "Web API", "REST", "ASP.NET MVC", "FastEndpoints", "EF Core", "Entity Framework", "LINQ", "WCF"] },
  { group: "Architecture", items: ["Microservices", "CQRS", "Event-driven design", "MVVM", "Design patterns"] },
  { group: "Cloud & DevOps", items: ["Azure Web Apps", "Azure Functions", "Service Bus", "Event Hubs", "SignalR", "Stream Analytics", "AWS Lambda", "AWS SNS", "EKS", "Docker"] },
  { group: "Data & Reporting", items: ["MS SQL Server", "PostgreSQL", "SSRS", "SSIS"] },
  { group: "AI Engineering", items: ["Agentic AI", "LLMs", "RAG", "MCP", "LangChain", "LangGraph", "GitHub Copilot", "Codex"] },
  { group: "Frontend & Desktop", items: ["WPF", "Angular", "jQuery"] },
  { group: "Source Control", items: ["Git", "Bitbucket", "TFS", "SVN"] },
];

export const awards = [
  { title: "‘Take a Bow’ Award — Harman", detail: "For successfully delivering a cloud-connected product, among other recognitions." },
  { title: "Executive Chairman’s recognition — MindTree", detail: "For exceptional performance building intranet portals during the 10th anniversary." },
  { title: "Best Programmer of the Year — Winner InfoTech", detail: "" },
];

export const education = {
  degree: "Bachelor of Engineering, Computer Science",
  school: "Nirma Institute, Gujarat University",
};

export const spokenLanguages = ["English", "Hindi", "Gujarati"];
