// Centralized Course Detail Data for all Tracks (Google & Job Role Tracks)
// Powers the modular, high-informative Course Detail Flow
import { JOB_ROLE_COURSE_DETAILS } from "./jobRoleCourseDetails";

export const COURSE_DETAILS_DATA = {
  ...JOB_ROLE_COURSE_DETAILS,
  "google-cloud-engineering": {
    id: "google-cloud-engineering",
    slug: "google-cloud-engineering",
    title: "Google Cloud Engineering",
    shortName: "GCE",
    category: "Cloud Infrastructure",
    badgeCode: "GCE",
    themeColor: "#2563eb",
    bgTint: "rgba(37, 99, 235, 0.08)",
    description:
      "Master cloud infrastructure, compute, networking, storage, IAM security, Kubernetes, Terraform IaC, and scalable cloud architectures.",

    // 1. Programs & Learning Paths
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle:
        "Follow a structured learning journey from fundamentals to practical industry skills.",
      modules: [
        {
          number: "01",
          title: "Cloud Computing Fundamentals",
          description:
            "Overview of Google Cloud core services, global network, regions, zones, and enterprise cloud architecture foundations.",
          duration: "1.5 Weeks",
          topics: [
            "GCP Architecture & Global Network",
            "Resource Hierarchy & Organizations",
            "Cloud Console & SDK Setup",
          ],
        },
        {
          number: "02",
          title: "Google Cloud Platform Essentials",
          description:
            "Deploying and managing Compute Engine VMs, custom machine types, autoscaling, load balancing, and instance templates.",
          duration: "2 Weeks",
          topics: [
            "Compute Engine & Custom Instances",
            "Instance Templates & Groups",
            "Cloud Load Balancing & Scaling",
          ],
        },
        {
          number: "03",
          title: "Compute, Storage & Networking",
          description:
            "Virtual Private Cloud (VPC), subnets, firewall rules, Cloud Storage buckets, Cloud SQL, and hybrid interconnectivity.",
          duration: "2.5 Weeks",
          topics: [
            "VPC Subnets & Firewall Rules",
            "Cloud Storage & Persistent Disks",
            "Cloud SQL & Managed Databases",
          ],
        },
        {
          number: "04",
          title: "Security, IAM & Cloud Architecture",
          description:
            "IAM roles, service accounts, least privilege access policies, Cloud KMS encryption, and reliable enterprise architecture.",
          duration: "2 Weeks",
          topics: [
            "IAM Roles & Service Accounts",
            "Zero Trust & KMS Encryption",
            "High Availability & Fault Tolerance",
          ],
        },
        {
          number: "05",
          title: "Real-World Cloud Engineering Project",
          description:
            "Production-ready deployment integrating GKE Kubernetes clusters, Terraform automation, and Cloud Operations monitoring.",
          duration: "2 Weeks",
          topics: [
            "Google Kubernetes Engine (GKE)",
            "Terraform Infrastructure as Code",
            "Cloud Operations Suite & Alerting",
          ],
        },
      ],
    },

    // 2. Skills You'll Gain
    skills: [
      "Google Cloud Platform",
      "Compute Engine",
      "Cloud Storage",
      "VPC Networking",
      "IAM",
      "Cloud Architecture",
      "Load Balancing",
      "Monitoring",
      "Cloud Security",
      "Terraform IaC",
      "Kubernetes (GKE)",
      "Cloud SQL",
    ],

    // 3. Key Responsibilities & Outcomes
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle: "What you will practice and deliver as a working Cloud Engineer:",
      items: [
        "Provision and manage Google Cloud compute and storage resources",
        "Configure enterprise VPC networking and granular IAM policies",
        "Deploy scalable, fault-tolerant cloud workloads and container clusters",
        "Monitor cloud infrastructure health with Google Cloud Operations Suite",
        "Automate multi-tier cloud resource provisioning using Terraform IaC",
        "Troubleshoot and optimize production-style cloud environments",
      ],
    },

    // 4. Portfolio Projects
    projects: [
      {
        title: "Enterprise Cloud Infrastructure Setup",
        difficulty: "Intermediate",
        type: "Architecture Lab",
        description:
          "Design and provision a multi-region Google Cloud VPC architecture with secure bastion hosts, managed NAT gateways, and private database subnets.",
        tools: ["Google Cloud VPC", "Compute Engine", "Cloud NAT", "IAM"],
      },
      {
        title: "Scalable Web Application Deployment",
        difficulty: "Advanced",
        type: "Production Deployment",
        description:
          "Deploy an autoscaling web application on Google Kubernetes Engine with Cloud Load Balancing, SSL termination, and Cloud CDN caching.",
        tools: ["GKE", "Cloud Load Balancing", "Cloud Armor", "Docker"],
      },
      {
        title: "Secure VPC Network Architecture",
        difficulty: "Intermediate",
        type: "Security Project",
        description:
          "Implement zero-trust security controls, firewall priority rules, Cloud KMS data encryption, and VPC Service Controls for sensitive workloads.",
        tools: ["VPC Service Controls", "Cloud KMS", "Cloud Armor", "Firewalls"],
      },
      {
        title: "Cloud Monitoring & Cost Optimization",
        difficulty: "Intermediate",
        type: "DevOps & SRE",
        description:
          "Build an observability suite using Cloud Logging, custom metric alert policies, uptime health checks, and billing budget notifications.",
        tools: ["Cloud Operations", "Cloud Logging", "Cloud Monitoring", "Budget API"],
      },
    ],

    // 5. Complete Your Career Flow
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle:
        "Move from learning to practical skills, portfolio projects, credentials, and career opportunities.",
      steps: [
        {
          number: "01",
          label: "Choose Your Career Goal",
          title: "Cloud Engineer",
          description:
            "Define your technical career target and cloud specialization track.",
        },
        {
          number: "02",
          label: "Build Practical Skills",
          title: "GCE Learning Path",
          description:
            "Complete hands-on labs on live Google Cloud console environments.",
        },
        {
          number: "03",
          label: "Build Your Portfolio",
          title: "Real-World Cloud Projects",
          description:
            "Deploy verifiable infrastructure architectures to showcase to recruiters.",
        },
        {
          number: "04",
          label: "Earn Your Credential",
          title: "InGage / Course Credential",
          description:
            "Receive an industry-recognized verifiable credential upon completion.",
        },
      ],
      ctaText: "Continue Your Journey",
      ctaLink: "#pricing-section",
    },

    // 6. Target Career Opportunities
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle:
        "Explore career roles aligned with the skills developed through this learning path.",
      roles: [
        {
          title: "Cloud Engineer",
          type: "Full-Time / Hybrid",
          description:
            "Designs, provisions, and maintains core cloud infrastructure and services on Google Cloud Platform.",
        },
        {
          title: "Cloud Infrastructure Engineer",
          type: "Full-Time",
          description:
            "Specializes in virtual networks, storage configurations, and hybrid connectivity solutions.",
        },
        {
          title: "Cloud Support Engineer",
          type: "Full-Time / Remote",
          description:
            "Resolves technical architecture issues, assists deployments, and ensures high uptime for cloud services.",
        },
        {
          title: "DevOps Engineer",
          type: "Full-Time",
          description:
            "Implements CI/CD pipelines, container orchestration with Kubernetes, and infrastructure-as-code.",
        },
      ],
    },

    // 7. Top Hiring Companies
    hiringCompanies: {
      heading: "Companies Hiring for Related Skills",
      subtitle:
        "Explore organizations and industry environments where these skills are commonly applied.",
      companies: [
        { name: "Google Cloud Ecosystem", industry: "Cloud & AI", logo: "/assets/brand/google-cloud-logo.svg" },
        { name: "IBM Skills & Cloud", industry: "Enterprise IT", logo: "/assets/brand/ibm-logo.svg" },
        { name: "Cognizant", industry: "Digital Transformation", initials: "CTS" },
        { name: "Tata Consultancy Services", industry: "Global Tech Services", initials: "TCS" },
        { name: "Infosys", industry: "Cloud Solutions", initials: "INFY" },
        { name: "Accenture", industry: "Strategy & Cloud", initials: "ACN" },
        { name: "Wipro", industry: "Technology Services", initials: "WIT" },
        { name: "Capgemini", industry: "Consulting & Cloud", initials: "CAP" },
      ],
    },

    // 8. Recommended Courses
    recommendedCourses: [
      {
        id: "google-cloud-computing-foundation",
        slug: "google-cloud-computing-foundation",
        title: "Google Cloud Computing Foundations",
        category: "CLOUD FOUNDATION",
        level: "Beginner Level",
        image: "/assets/courses/gcp-gccf.jpg",
        price: 499,
      },
      {
        id: "google-cyber-security",
        slug: "google-cyber-security",
        title: "Google Cyber Security",
        category: "CYBER DEFENSE",
        level: "Beginner / Intermediate",
        image: "/assets/courses/gcp-cyber.jpg",
        price: 499,
      },
      {
        id: "generative-ai",
        slug: "generative-ai",
        title: "Google Generative AI Program",
        category: "GENERATIVE AI",
        level: "All Levels Welcome",
        image: "/assets/courses/gcp-genai.jpg",
        price: 499,
      },
    ],
  },

  "google-cloud-computing-foundation": {
    id: "google-cloud-computing-foundation",
    slug: "google-cloud-computing-foundation",
    title: "Google Cloud Computing Foundations",
    shortName: "GCCF",
    category: "Cloud Foundations",
    badgeCode: "GCCF",
    themeColor: "#0284c7",
    bgTint: "rgba(2, 132, 199, 0.08)",
    description:
      "Understand fundamental cloud concepts, Google Cloud services, resource management, compute, storage, networking, security, and cloud APIs.",

    // 1. Programs & Learning Paths
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle:
        "Follow a structured learning journey from fundamentals to practical industry skills.",
      modules: [
        {
          number: "01",
          title: "Introduction to Cloud Computing",
          description:
            "Foundational concepts of cloud computing, deployment models, IaaS, PaaS, SaaS, and total cost of ownership.",
          duration: "1.5 Weeks",
          topics: [
            "Cloud Models & Cloud Characteristics",
            "IaaS, PaaS, & SaaS Distinctions",
            "Total Cost of Ownership (TCO)",
          ],
        },
        {
          number: "02",
          title: "Google Cloud Platform Fundamentals",
          description:
            "Overview of Google Cloud console, Cloud Shell, Cloud SDK, and key cloud platform capabilities.",
          duration: "2 Weeks",
          topics: [
            "Cloud Console Navigation",
            "Cloud Shell & SDK CLI Setup",
            "Resource Hierarchy & Project Isolation",
          ],
        },
        {
          number: "03",
          title: "Compute & Storage Services",
          description:
            "Understanding Compute Engine, App Engine, Cloud Run, and selecting appropriate storage classes and databases.",
          duration: "2 Weeks",
          topics: [
            "Compute Engine Virtual Machines",
            "Cloud Storage Classes & Buckets",
            "Cloud SQL Relational Storage",
          ],
        },
        {
          number: "04",
          title: "Networking & Security Essentials",
          description:
            "Virtual Private Clouds (VPC), routes, firewalls, and Identity and Access Management fundamentals.",
          duration: "2 Weeks",
          topics: [
            "IP Addressing & Subnet Basics",
            "Firewall Security Rules",
            "IAM Role Assignments & Policies",
          ],
        },
        {
          number: "05",
          title: "Cloud Computing Foundations Assessment",
          description:
            "Comprehensive knowledge check, hands-on lab assessment, and foundational cloud certification prep.",
          duration: "1.5 Weeks",
          topics: [
            "Hands-on Lab Evaluation",
            "Cloud Architecture Synthesis",
            "Credential Verification Readiness",
          ],
        },
      ],
    },

    // 2. Skills You'll Gain
    skills: [
      "Cloud Computing Fundamentals",
      "Google Cloud Services",
      "Storage",
      "Networking",
      "Security",
      "Cloud Architecture",
      "Virtual Machines",
      "Cloud Console",
      "Cloud IAM",
      "Resource Management",
      "Cloud Monitoring",
      "Cloud Databases",
    ],

    // 3. Key Responsibilities & Outcomes
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle:
        "What you will practice and deliver as a foundational Cloud Specialist:",
      items: [
        "Understand and explain cloud service models (IaaS, PaaS, SaaS)",
        "Navigate and configure projects within the Google Cloud Console",
        "Deploy and configure basic virtual machine instances on Compute Engine",
        "Select and configure cloud storage buckets and relational databases",
        "Implement baseline IAM security access controls and billing quotas",
        "Complete foundational cloud lab assessments and practical evaluations",
      ],
    },

    // 4. Portfolio Projects
    projects: [
      {
        title: "Cloud Storage Management System",
        difficulty: "Beginner",
        type: "Storage Architecture",
        description:
          "Configure resilient cloud storage buckets with lifecycle management rules, versioning policies, and access controls for multi-format assets.",
        tools: ["Google Cloud Storage", "IAM Policies", "Lifecycle Rules"],
      },
      {
        title: "Virtual Machine Deployment Lab",
        difficulty: "Beginner",
        type: "Compute Lab",
        description:
          "Provision Linux and Windows Compute Engine virtual machine instances with custom startup scripts and firewall rules.",
        tools: ["Compute Engine", "VPC Firewalls", "Cloud Shell"],
      },
      {
        title: "Cloud Network Configuration",
        difficulty: "Beginner",
        type: "Networking Project",
        description:
          "Build a custom dual-subnet VPC network and establish secure intra-subnet communication and external HTTP firewall ingress.",
        tools: ["VPC Networks", "Subnets", "Firewall Rules"],
      },
      {
        title: "Basic Cloud Architecture Project",
        difficulty: "Intermediate",
        type: "Foundational Capstone",
        description:
          "Assemble an end-to-end foundational cloud architecture combining virtual compute, cloud storage, and database persistence.",
        tools: ["Compute Engine", "Cloud SQL", "Cloud Storage", "Cloud Console"],
      },
    ],

    // 5. Complete Your Career Flow
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle:
        "Move from learning to practical skills, portfolio projects, credentials, and career opportunities.",
      steps: [
        {
          number: "01",
          label: "Choose Your Career Goal",
          title: "Cloud Specialist",
          description:
            "Build strong foundational cloud skills to enter modern technology tracks.",
        },
        {
          number: "02",
          label: "Build Practical Skills",
          title: "GCCF Learning Path",
          description:
            "Learn core cloud concepts through structured Google Cloud lessons.",
        },
        {
          number: "03",
          label: "Build Your Portfolio",
          title: "Foundational Projects",
          description:
            "Complete guided labs demonstrating compute, storage, and networking mastery.",
        },
        {
          number: "04",
          label: "Earn Your Credential",
          title: "InGage / Course Credential",
          description:
            "Earn a verified credential that certifies your cloud readiness.",
        },
      ],
      ctaText: "Continue Your Journey",
      ctaLink: "#pricing-section",
    },

    // 6. Target Career Opportunities
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle:
        "Explore career roles aligned with the skills developed through this learning path.",
      roles: [
        {
          title: "Cloud Support Associate",
          type: "Full-Time",
          description:
            "Assists IT teams with cloud resource management, configuration issues, and basic service operations.",
        },
        {
          title: "Junior Cloud Engineer",
          type: "Full-Time",
          description:
            "Supports senior engineers in provisioning virtual machines, monitoring health, and configuring storage.",
        },
        {
          title: "Cloud Operations Associate",
          type: "Full-Time / Hybrid",
          description:
            "Monitors cloud infrastructure uptime, manages billing quotas, and implements baseline security rules.",
        },
        {
          title: "IT Infrastructure Associate",
          type: "Full-Time",
          description:
            "Maintains hybrid network systems and assists organizational migration to modern cloud services.",
        },
      ],
    },

    // 7. Top Hiring Companies
    hiringCompanies: {
      heading: "Companies Hiring for Related Skills",
      subtitle:
        "Explore organizations and industry environments where these skills are commonly applied.",
      companies: [
        { name: "Google Cloud Ecosystem", industry: "Cloud & AI", logo: "/assets/brand/google-cloud-logo.svg" },
        { name: "IBM Skills & Cloud", industry: "Enterprise IT", logo: "/assets/brand/ibm-logo.svg" },
        { name: "Tata Consultancy Services", industry: "Global Tech Services", initials: "TCS" },
        { name: "Infosys", industry: "Cloud Solutions", initials: "INFY" },
        { name: "Cognizant", industry: "Digital Transformation", initials: "CTS" },
        { name: "Wipro", industry: "Technology Services", initials: "WIT" },
        { name: "Accenture", industry: "Strategy & Cloud", initials: "ACN" },
        { name: "Capgemini", industry: "Consulting & Cloud", initials: "CAP" },
      ],
    },

    // 8. Recommended Courses
    recommendedCourses: [
      {
        id: "google-cloud-engineering",
        slug: "google-cloud-engineering",
        title: "Google Cloud Engineering (GCE)",
        category: "CLOUD INFRASTRUCTURE",
        level: "Beginner / Intermediate",
        image: "/assets/courses/gcp-gce.jpg",
        price: 499,
      },
      {
        id: "google-cyber-security",
        slug: "google-cyber-security",
        title: "Google Cyber Security",
        category: "CYBER DEFENSE",
        level: "Beginner / Intermediate",
        image: "/assets/courses/gcp-cyber.jpg",
        price: 499,
      },
      {
        id: "google-data-analytics",
        slug: "google-data-analytics",
        title: "Google Data Analytics",
        category: "DATA SCIENCE",
        level: "Beginner / Intermediate",
        image: "/assets/courses/gcp-data.jpg",
        price: 499,
      },
    ],
  },

  "generative-ai": {
    id: "generative-ai",
    slug: "generative-ai",
    title: "Google Generative AI Program",
    shortName: "GEN AI",
    category: "Generative AI",
    badgeCode: "GEN AI",
    themeColor: "#7c3aed",
    bgTint: "rgba(124, 58, 237, 0.08)",
    description:
      "Master large language models, prompt engineering, Gemini APIs, retrieval-augmented generation (RAG), multimodal AI, and AI agent architectures.",

    // 1. Programs & Learning Paths
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle:
        "Follow a structured learning journey from fundamentals to practical industry skills.",
      modules: [
        {
          number: "01",
          title: "Introduction to Generative AI & Transformer Models",
          description:
            "Core concepts of generative AI, self-attention mechanisms, foundation models, and the evolution of LLMs.",
          duration: "1.5 Weeks",
          topics: [
            "Transformer & Attention Mechanisms",
            "Diffusion & Autoregressive Models",
            "Generative AI Lifecycle",
          ],
        },
        {
          number: "02",
          title: "Prompt Engineering & In-Context Learning",
          description:
            "Techniques for few-shot prompting, chain-of-thought, system instructions, structured output parsing, and hallucination reduction.",
          duration: "2 Weeks",
          topics: [
            "Few-Shot & Zero-Shot Strategies",
            "Chain-of-Thought Reasoning",
            "Delimiters & Structured JSON Outputs",
          ],
        },
        {
          number: "03",
          title: "Large Language Models & Gemini APIs",
          description:
            "Integrating Google Gemini APIs, Vertex AI Gen AI Studio, Python SDKs, multimodal inputs, and temperature tuning.",
          duration: "2 Weeks",
          topics: [
            "Google Gemini API Integration",
            "Vertex AI Studio Workflows",
            "Multimodal Vision & Audio Inputs",
          ],
        },
        {
          number: "04",
          title: "Retrieval-Augmented Generation (RAG) & Vector DBs",
          description:
            "Building enterprise RAG pipelines with text embeddings, vector databases, semantic search, and document grounding.",
          duration: "2.5 Weeks",
          topics: [
            "Vector Embeddings & Semantic Search",
            "ChromaDB / Pinecone Integration",
            "Document Chunking & Grounding",
          ],
        },
        {
          number: "05",
          title: "Production AI Agents & Capstone Project",
          description:
            "Designing autonomous AI agents with function calling, external tool use, memory stores, and ethical AI safeguards.",
          duration: "2 Weeks",
          topics: [
            "Function Calling & Tool Execution",
            "Autonomous Agent Loops",
            "Responsible AI & Safety Filters",
          ],
        },
      ],
    },

    // 2. Skills You'll Gain
    skills: [
      "Generative AI",
      "Prompt Engineering",
      "Large Language Models",
      "AI APIs",
      "AI Application Development",
      "Model Evaluation",
      "Responsible AI",
      "AI Automation",
      "Gemini API",
      "RAG Pipelines",
      "Vector Databases",
      "Multimodal AI",
    ],

    // 3. Key Responsibilities & Outcomes
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle:
        "What you will practice and deliver as a working Generative AI Developer:",
      items: [
        "Formulate advanced few-shot and chain-of-thought prompt templates",
        "Integrate Google Gemini APIs and Vertex AI SDKs into applications",
        "Build Retrieval-Augmented Generation (RAG) pipelines with vector search",
        "Develop autonomous AI agents with function calling and tool use",
        "Apply responsible AI safety filters, bias mitigation, and content validation",
        "Evaluate model outputs for accuracy, latency, and hallucination reduction",
      ],
    },

    // 4. Portfolio Projects
    projects: [
      {
        title: "AI Career & Resume Assistant",
        difficulty: "Intermediate",
        type: "Full-Stack AI",
        description:
          "Build an intelligent resume analysis and career coaching assistant that critiques portfolio alignment and generates personalized interview prep.",
        tools: ["Google Gemini API", "Python", "Streamlit", "Prompt Chains"],
      },
      {
        title: "Document Summarization Assistant",
        difficulty: "Intermediate",
        type: "NLP Pipeline",
        description:
          "Create a document summarizer capable of digesting multi-page PDFs, extracting action items, and producing executive briefings.",
        tools: ["Vertex AI", "LangChain", "Vector Embeddings", "PDF Parser"],
      },
      {
        title: "Generative AI Chatbot with RAG",
        difficulty: "Advanced",
        type: "RAG System",
        description:
          "Develop a domain-specific knowledge base chatbot grounded in private enterprise documentation using vector embeddings and semantic search.",
        tools: ["ChromaDB", "Gemini 1.5 Pro", "RAG Pipeline", "FastAPI"],
      },
      {
        title: "AI Content Automation Tool",
        difficulty: "Advanced",
        type: "Autonomous Agent",
        description:
          "Engineer an autonomous multi-modal agent that transforms source topics into validated articles, social threads, and visual summaries.",
        tools: ["Agentic Frameworks", "Tool Calling", "Multimodal Vision", "Python"],
      },
    ],

    // 5. Complete Your Career Flow
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle:
        "Move from learning to practical skills, portfolio projects, credentials, and career opportunities.",
      steps: [
        {
          number: "01",
          label: "Choose Your Career Goal",
          title: "Generative AI Developer",
          description:
            "Target high-demand roles building next-generation AI-powered products.",
        },
        {
          number: "02",
          label: "Build Practical Skills",
          title: "GEN AI Learning Path",
          description:
            "Master prompt engineering, Gemini APIs, RAG, and autonomous agent loops.",
        },
        {
          number: "03",
          label: "Build Your Portfolio",
          title: "Production AI Projects",
          description:
            "Deploy functional AI apps, conversational agents, and RAG architectures.",
        },
        {
          number: "04",
          label: "Earn Your Credential",
          title: "InGage / Course Credential",
          description:
            "Validate your generative AI engineering mastery with a verifiable certificate.",
        },
      ],
      ctaText: "Continue Your Journey",
      ctaLink: "#pricing-section",
    },

    // 6. Target Career Opportunities
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle:
        "Explore career roles aligned with the skills developed through this learning path.",
      roles: [
        {
          title: "Generative AI Developer",
          type: "Full-Time / Remote",
          description:
            "Builds applications powered by large language models, Gemini APIs, and multi-modal models.",
        },
        {
          title: "AI Application Developer",
          type: "Full-Time",
          description:
            "Integrates AI features, search pipelines, and RAG capabilities into existing software products.",
        },
        {
          title: "AI Automation Specialist",
          type: "Full-Time / Hybrid",
          description:
            "Automates business workflows, document processing, and customer interactions using LLMs.",
        },
        {
          title: "Junior Machine Learning Engineer",
          type: "Full-Time",
          description:
            "Evaluates model performance, manages embedding pipelines, and assists model fine-tuning.",
        },
      ],
    },

    // 7. Top Hiring Companies
    hiringCompanies: {
      heading: "Companies Hiring for Related Skills",
      subtitle:
        "Explore organizations and industry environments where these skills are commonly applied.",
      companies: [
        { name: "Google Cloud Ecosystem", industry: "Cloud & AI", logo: "/assets/brand/google-cloud-logo.svg" },
        { name: "IBM Skills & Cloud", industry: "Enterprise IT", logo: "/assets/brand/ibm-logo.svg" },
        { name: "Cognizant", industry: "Digital Transformation", initials: "CTS" },
        { name: "Accenture", industry: "Strategy & Cloud", initials: "ACN" },
        { name: "Tata Consultancy Services", industry: "Global Tech Services", initials: "TCS" },
        { name: "Infosys", industry: "Cloud Solutions", initials: "INFY" },
        { name: "Wipro", industry: "Technology Services", initials: "WIT" },
        { name: "Capgemini", industry: "Consulting & Cloud", initials: "CAP" },
      ],
    },

    // 8. Recommended Courses
    recommendedCourses: [
      {
        id: "google-cloud-engineering",
        slug: "google-cloud-engineering",
        title: "Google Cloud Engineering (GCE)",
        category: "CLOUD INFRASTRUCTURE",
        level: "Beginner / Intermediate",
        image: "/assets/courses/gcp-gce.jpg",
        price: 499,
      },
      {
        id: "google-data-analytics",
        slug: "google-data-analytics",
        title: "Google Data Analytics",
        category: "DATA SCIENCE",
        level: "Beginner / Intermediate",
        image: "/assets/courses/gcp-data.jpg",
        price: 499,
      },
      {
        id: "google-cyber-security",
        slug: "google-cyber-security",
        title: "Google Cyber Security",
        category: "CYBER DEFENSE",
        level: "Beginner / Intermediate",
        image: "/assets/courses/gcp-cyber.jpg",
        price: 499,
      },
    ],
  },

  "google-cyber-security": {
    id: "google-cyber-security",
    slug: "google-cyber-security",
    title: "Google Cyber Security",
    shortName: "CYBER",
    category: "Cyber Security",
    badgeCode: "CYBER",
    themeColor: "#059669",
    bgTint: "rgba(5, 150, 105, 0.08)",
    description:
      "Build practical cybersecurity skills in threat landscape analysis, IAM, network security, cloud security, incident response, and SOC operations.",

    // 1. Programs & Learning Paths
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle:
        "Follow a structured learning journey from fundamentals to practical industry skills.",
      modules: [
        {
          number: "01",
          title: "Cybersecurity Fundamentals & Security Frameworks",
          description:
            "Core principles of confidentiality, integrity, availability, CIA triad, NIST framework, and modern threat landscapes.",
          duration: "1.5 Weeks",
          topics: [
            "CIA Triad & Defense-in-Depth",
            "NIST Cybersecurity Framework",
            "Threat Actors & Attack Vectors",
          ],
        },
        {
          number: "02",
          title: "Threat Landscape & Vulnerability Analysis",
          description:
            "Understanding malware classifications, phishing schemes, ransomware, zero-day vulnerabilities, and CVSS scoring.",
          duration: "2 Weeks",
          topics: [
            "Malware & Ransomware Analysis",
            "Phishing Attack Vector Defense",
            "Vulnerability Scanning & CVE Tracking",
          ],
        },
        {
          number: "03",
          title: "Network Security & Intrusion Detection",
          description:
            "Configuring firewall rules, intrusion detection systems (IDS/IPS), packet capture analysis, and secure protocols.",
          duration: "2.5 Weeks",
          topics: [
            "Firewall Rules & Packet Filtering",
            "Wireshark Packet Analysis",
            "IDS/IPS Configuration (Suricata/Snort)",
          ],
        },
        {
          number: "04",
          title: "Cloud Security, IAM & Zero Trust Architecture",
          description:
            "Google Cloud security model, Shared Responsibility Model, VPC Service Controls, Cloud Armor, and Zero Trust access.",
          duration: "2 Weeks",
          topics: [
            "Zero Trust & MFA Enforcement",
            "Cloud Armor DDoS Protection",
            "Google Cloud Audit Logs & SIEM",
          ],
        },
        {
          number: "05",
          title: "Security Operations Center (SOC) Capstone Lab",
          description:
            "Live SOC simulation investigating alerts, triaging security events, executing incident containment, and authoring post-incident reports.",
          duration: "2 Weeks",
          topics: [
            "SOC Alert Triage & SIEM Dashboards",
            "Incident Containment Playbooks",
            "Forensic Post-Mortem Documentation",
          ],
        },
      ],
    },

    // 2. Skills You'll Gain
    skills: [
      "Network Security",
      "Threat Detection",
      "SIEM",
      "Vulnerability Assessment",
      "Incident Response",
      "Security Monitoring",
      "Linux Security",
      "Cloud Security",
      "IAM & Zero Trust",
      "Firewall Rules",
      "Packet Analysis",
      "Cryptography",
    ],

    // 3. Key Responsibilities & Outcomes
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle:
        "What you will practice and deliver as a working Cyber Security Analyst:",
      items: [
        "Analyze security alerts and monitor system events using SIEM tools",
        "Identify attack vectors including malware, phishing, and ransomware",
        "Configure firewall rules, intrusion detection systems (IDS/IPS), and subnets",
        "Implement Zero Trust access control models and multi-factor authentication",
        "Execute incident response playbooks to contain and mitigate security breaches",
        "Perform vulnerability assessments and security compliance auditing",
      ],
    },

    // 4. Portfolio Projects
    projects: [
      {
        title: "SOC Monitoring & Alerting Dashboard",
        difficulty: "Intermediate",
        type: "SIEM & SOC Lab",
        description:
          "Configure a Security Operations Center SIEM dashboard aggregating security logs, visualizing threat anomalies, and setting alert triggers.",
        tools: ["SIEM Tools", "Log Ingestion", "Alerting Rules", "Linux Logs"],
      },
      {
        title: "Network Threat Detection Lab",
        difficulty: "Intermediate",
        type: "Network Defense",
        description:
          "Analyze network traffic captures using Wireshark to identify suspicious port scans, brute-force SSH attacks, and unauthorized data exfiltration.",
        tools: ["Wireshark", "IDS/IPS", "Packet Capture", "TCP/IP Analysis"],
      },
      {
        title: "Vulnerability Assessment & Hardening",
        difficulty: "Intermediate",
        type: "System Auditing",
        description:
          "Conduct automated vulnerability scans against target environments, prioritize CVE risks, and implement system hardening configurations.",
        tools: ["Vulnerability Scanners", "CVE Metrics", "Linux Hardening", "SSH Keys"],
      },
      {
        title: "Incident Response & Containment Simulation",
        difficulty: "Advanced",
        type: "Live Simulation",
        description:
          "Simulate an active ransomware infection scenario, execute containment isolation protocols, preserve forensic evidence, and draft a response briefing.",
        tools: ["Incident Playbooks", "Forensic Tools", "Containment Scripts", "Reporting"],
      },
    ],

    // 5. Complete Your Career Flow
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle:
        "Move from learning to practical skills, portfolio projects, credentials, and career opportunities.",
      steps: [
        {
          number: "01",
          label: "Choose Your Career Goal",
          title: "Cybersecurity Analyst",
          description:
            "Set your career focus on defending digital infrastructure and threat mitigation.",
        },
        {
          number: "02",
          label: "Build Practical Skills",
          title: "Cyber Security Path",
          description:
            "Master network defense, SIEM monitoring, vulnerability analysis, and incident triage.",
        },
        {
          number: "03",
          label: "Build Your Portfolio",
          title: "Hands-on SOC Projects",
          description:
            "Complete realistic security simulations and demonstrate incident containment readiness.",
        },
        {
          number: "04",
          label: "Earn Your Credential",
          title: "InGage / Course Credential",
          description:
            "Obtain a verified cybersecurity credential recognized by enterprise hiring partners.",
        },
      ],
      ctaText: "Continue Your Journey",
      ctaLink: "#pricing-section",
    },

    // 6. Target Career Opportunities
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle:
        "Explore career roles aligned with the skills developed through this learning path.",
      roles: [
        {
          title: "Cybersecurity Analyst",
          type: "Full-Time / Hybrid",
          description:
            "Monitors, detects, and defends organizations against cybersecurity threats and system vulnerabilities.",
        },
        {
          title: "SOC Analyst",
          type: "Full-Time / Shift",
          description:
            "Works within Security Operations Centers investigating real-time alerts and executing containment procedures.",
        },
        {
          title: "Security Operations Associate",
          type: "Full-Time",
          description:
            "Maintains security monitoring tools, reviews audit logs, and coordinates routine vulnerability scans.",
        },
        {
          title: "Cloud Security Associate",
          type: "Full-Time",
          description:
            "Implements cloud IAM security policies, VPC firewalls, and data encryption protocols on cloud platforms.",
        },
      ],
    },

    // 7. Top Hiring Companies
    hiringCompanies: {
      heading: "Companies Hiring for Related Skills",
      subtitle:
        "Explore organizations and industry environments where these skills are commonly applied.",
      companies: [
        { name: "Google Cloud Ecosystem", industry: "Cloud & AI", logo: "/assets/brand/google-cloud-logo.svg" },
        { name: "IBM Skills & Cloud", industry: "Enterprise IT", logo: "/assets/brand/ibm-logo.svg" },
        { name: "Tata Consultancy Services", industry: "Global Tech Services", initials: "TCS" },
        { name: "Cognizant", industry: "Digital Transformation", initials: "CTS" },
        { name: "Infosys", industry: "Cloud Solutions", initials: "INFY" },
        { name: "Accenture", industry: "Strategy & Cloud", initials: "ACN" },
        { name: "Wipro", industry: "Technology Services", initials: "WIT" },
        { name: "Capgemini", industry: "Consulting & Cloud", initials: "CAP" },
      ],
    },

    // 8. Recommended Courses
    recommendedCourses: [
      {
        id: "google-cloud-engineering",
        slug: "google-cloud-engineering",
        title: "Google Cloud Engineering (GCE)",
        category: "CLOUD INFRASTRUCTURE",
        level: "Beginner / Intermediate",
        image: "/assets/courses/gcp-gce.jpg",
        price: 499,
      },
      {
        id: "google-cloud-computing-foundation",
        slug: "google-cloud-computing-foundation",
        title: "Google Cloud Computing Foundations",
        category: "CLOUD FOUNDATION",
        level: "Beginner Level",
        image: "/assets/courses/gcp-gccf.jpg",
        price: 499,
      },
      {
        id: "generative-ai",
        slug: "generative-ai",
        title: "Google Generative AI Program",
        category: "GENERATIVE AI",
        level: "All Levels Welcome",
        image: "/assets/courses/gcp-genai.jpg",
        price: 499,
      },
    ],
  },

  "google-data-analytics": {
    id: "google-data-analytics",
    slug: "google-data-analytics",
    title: "Google Data Analytics",
    shortName: "ANALYTICS",
    category: "Data Analytics",
    badgeCode: "ANALYTICS",
    themeColor: "#ea580c",
    bgTint: "rgba(234, 88, 12, 0.08)",
    description:
      "Develop data analytics mastery across spreadsheets, SQL querying, data cleaning, exploratory analysis, Looker dashboards, and BigQuery analytics.",

    // 1. Programs & Learning Paths
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle:
        "Follow a structured learning journey from fundamentals to practical industry skills.",
      modules: [
        {
          number: "01",
          title: "Introduction to Data Analytics & the Data Lifecycle",
          description:
            "Understanding the data analysis lifecycle: ask, prepare, process, analyze, share, and act with real business case studies.",
          duration: "1.5 Weeks",
          topics: [
            "Data Lifecycle Stages",
            "Structured vs. Unstructured Data",
            "Business Problem Formulation",
          ],
        },
        {
          number: "02",
          title: "Data Cleaning, Preparation & Validation",
          description:
            "Mastering spreadsheets, handling missing values, standardizing formats, conditional formulas, and data hygiene.",
          duration: "2 Weeks",
          topics: [
            "Data Hygiene & Deduplication",
            "Spreadsheet Formulas & VLOOKUP/XLOOKUP",
            "Data Validation Rules",
          ],
        },
        {
          number: "03",
          title: "SQL Querying & Relational Database Analysis",
          description:
            "Writing complex SQL queries, multi-table JOINs, subqueries, GROUP BY aggregations, and BigQuery cloud data analysis.",
          duration: "2.5 Weeks",
          topics: [
            "SQL Joins & Filtering",
            "Aggregate Functions & Window Calculations",
            "Google BigQuery Cloud Datasets",
          ],
        },
        {
          number: "04",
          title: "Interactive Data Visualization with Looker Studio",
          description:
            "Designing executive dashboards, calculated fields, chart selection principles, interactive filters, and storytelling.",
          duration: "2 Weeks",
          topics: [
            "Looker Studio Dashboard Architecture",
            "Chart Selection & Color Theory",
            "Calculated Fields & Dynamic Filter Controls",
          ],
        },
        {
          number: "05",
          title: "End-to-End Business Intelligence Capstone Project",
          description:
            "Completing a comprehensive data analytics case study from raw dataset ingestion to executive stakeholder presentation.",
          duration: "2 Weeks",
          topics: [
            "End-to-End Analysis Pipeline",
            "Executive Summary Presentation",
            "Portfolio Artifact Finalization",
          ],
        },
      ],
    },

    // 2. Skills You'll Gain
    skills: [
      "SQL",
      "Python",
      "Data Cleaning",
      "Data Visualization",
      "Tableau / Looker",
      "Excel Analytics",
      "Statistical Analysis",
      "Business Intelligence",
      "BigQuery",
      "Exploratory Data Analysis",
      "Dashboard Design",
      "Data Storytelling",
    ],

    // 3. Key Responsibilities & Outcomes
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle:
        "What you will practice and deliver as a working Data Analyst:",
      items: [
        "Clean, transform, and validate messy raw datasets for reliable analysis",
        "Write complex SQL queries with joins, window functions, and aggregations",
        "Build dynamic executive dashboards in Looker Studio and Tableau",
        "Perform exploratory data analysis to uncover trends, anomalies, and patterns",
        "Synthesize data findings into clear, actionable business recommendations",
        "Present data visualizations and strategic insights to stakeholders",
      ],
    },

    // 4. Portfolio Projects
    projects: [
      {
        title: "Executive Sales Intelligence Dashboard",
        difficulty: "Intermediate",
        type: "Business Intelligence",
        description:
          "Build an interactive executive sales dashboard tracking revenue KPIs, regional sales distribution, and customer segment growth.",
        tools: ["Looker Studio", "SQL", "BigQuery", "Calculated Fields"],
      },
      {
        title: "Customer Analytics & Churn Prediction",
        difficulty: "Intermediate",
        type: "Customer Intelligence",
        description:
          "Analyze customer behavior metrics to detect churn patterns, lifetime value cohorts, and retention intervention opportunities.",
        tools: ["SQL Window Functions", "Data Modeling", "Cohort Analysis"],
      },
      {
        title: "Business Performance Analysis",
        difficulty: "Intermediate",
        type: "Operational Analytics",
        description:
          "Perform statistical analysis on product pricing and inventory turnaround, identifying cost savings and demand forecasts.",
        tools: ["Spreadsheet Analytics", "Statistical Modeling", "Visual Reports"],
      },
      {
        title: "Data-Driven Decision Making Dashboard",
        difficulty: "Advanced",
        type: "Capstone Project",
        description:
          "End-to-end data pipeline transforming multi-source operational data into a strategic business intelligence command center.",
        tools: ["Google BigQuery", "Looker Studio", "Advanced SQL", "Data Storytelling"],
      },
    ],

    // 5. Complete Your Career Flow
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle:
        "Move from learning to practical skills, portfolio projects, credentials, and career opportunities.",
      steps: [
        {
          number: "01",
          label: "Choose Your Career Goal",
          title: "Data Analyst",
          description:
            "Set your trajectory toward transforming raw data into actionable business value.",
        },
        {
          number: "02",
          label: "Build Practical Skills",
          title: "Data Analytics Path",
          description:
            "Master spreadsheets, SQL databases, BigQuery, and Looker Studio dashboards.",
        },
        {
          number: "03",
          label: "Build Your Portfolio",
          title: "Real Analytics Dashboards",
          description:
            "Create interactive dashboards and insightful case studies that prove your value.",
        },
        {
          number: "04",
          label: "Earn Your Credential",
          title: "InGage / Course Credential",
          description:
            "Receive an industry-recognized credential validating your data analytics competence.",
        },
      ],
      ctaText: "Continue Your Journey",
      ctaLink: "#pricing-section",
    },

    // 6. Target Career Opportunities
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle:
        "Explore career roles aligned with the skills developed through this learning path.",
      roles: [
        {
          title: "Data Analyst",
          type: "Full-Time / Hybrid",
          description:
            "Extracts, analyzes, and models business data to support decision-making across departments.",
        },
        {
          title: "Associate Data Analyst",
          type: "Full-Time",
          description:
            "Assists senior analysts in data preparation, running SQL queries, and maintaining routine reports.",
        },
        {
          title: "Business Intelligence Analyst",
          type: "Full-Time",
          description:
            "Builds and optimizes automated reporting pipelines, KPI dashboards, and enterprise data models.",
        },
        {
          title: "Reporting Analyst",
          type: "Full-Time / Remote",
          description:
            "Tracks operational metrics, designs regular performance summaries, and audits data accuracy.",
        },
      ],
    },

    // 7. Top Hiring Companies
    hiringCompanies: {
      heading: "Companies Hiring for Related Skills",
      subtitle:
        "Explore organizations and industry environments where these skills are commonly applied.",
      companies: [
        { name: "Google Cloud Ecosystem", industry: "Cloud & AI", logo: "/assets/brand/google-cloud-logo.svg" },
        { name: "IBM Skills & Cloud", industry: "Enterprise IT", logo: "/assets/brand/ibm-logo.svg" },
        { name: "Cognizant", industry: "Digital Transformation", initials: "CTS" },
        { name: "Tata Consultancy Services", industry: "Global Tech Services", initials: "TCS" },
        { name: "Infosys", industry: "Cloud Solutions", initials: "INFY" },
        { name: "Accenture", industry: "Strategy & Cloud", initials: "ACN" },
        { name: "Wipro", industry: "Technology Services", initials: "WIT" },
        { name: "Capgemini", industry: "Consulting & Cloud", initials: "CAP" },
      ],
    },

    // 8. Recommended Courses
    recommendedCourses: [
      {
        id: "generative-ai",
        slug: "generative-ai",
        title: "Google Generative AI Program",
        category: "GENERATIVE AI",
        level: "All Levels Welcome",
        image: "/assets/courses/gcp-genai.jpg",
        price: 499,
      },
      {
        id: "google-cloud-computing-foundation",
        slug: "google-cloud-computing-foundation",
        title: "Google Cloud Computing Foundations",
        category: "CLOUD FOUNDATION",
        level: "Beginner Level",
        image: "/assets/courses/gcp-gccf.jpg",
        price: 499,
      },
      {
        id: "google-cloud-engineering",
        slug: "google-cloud-engineering",
        title: "Google Cloud Engineering (GCE)",
        category: "CLOUD INFRASTRUCTURE",
        level: "Beginner / Intermediate",
        image: "/assets/courses/gcp-gce.jpg",
        price: 499,
      },
    ],
  },
};

export function getCourseDetailsData(slug, matchedCourse) {
  const cleanSlug = (slug || "").toLowerCase().replace(/^\/+|\/+$/g, "");
  if (cleanSlug && COURSE_DETAILS_DATA[cleanSlug]) {
    return COURSE_DETAILS_DATA[cleanSlug];
  }
  // Job Role Based Course Aliases
  if (cleanSlug.includes("network")) {
    return COURSE_DETAILS_DATA["network-engineer"];
  }
  if (cleanSlug.includes("game") || cleanSlug.includes("unity") || cleanSlug.includes("unreal")) {
    return COURSE_DETAILS_DATA["game-development"];
  }
  if (cleanSlug.includes("devops") || cleanSlug.includes("sre")) {
    return COURSE_DETAILS_DATA["devops-engineer"];
  }
  if (cleanSlug.includes("scientist") || cleanSlug.includes("data-science")) {
    return COURSE_DETAILS_DATA["data-scientist"];
  }
  if (cleanSlug.includes("testing") || cleanSlug.includes("qa") || cleanSlug.includes("sdet")) {
    return COURSE_DETAILS_DATA["software-testing-engineer"];
  }
  if (cleanSlug.includes("ai-app") || cleanSlug.includes("ai-application") || cleanSlug.includes("ai-developer")) {
    return COURSE_DETAILS_DATA["ai-application-developer"];
  }
  if (cleanSlug.includes("master-drive") || cleanSlug.includes("drive") || cleanSlug.includes("placement-drive")) {
    return COURSE_DETAILS_DATA["master-drive"];
  }
  if (cleanSlug.includes("db-admin") || cleanSlug.includes("dba") || cleanSlug.includes("database-admin")) {
    return COURSE_DETAILS_DATA["db-administrator"];
  }
  if (cleanSlug.includes("fullstack") || cleanSlug.includes("full-stack")) {
    return COURSE_DETAILS_DATA["full-stack-developer"];
  }
  if (cleanSlug.includes("iot") || cleanSlug.includes("embedded")) {
    return COURSE_DETAILS_DATA["iot-embedded-system-developer"];
  }
  if (cleanSlug.includes("analyst") && !cleanSlug.includes("google")) {
    return COURSE_DETAILS_DATA["data-analyst"];
  }

  // Google Track Aliases
  if (cleanSlug.includes("gccf") || cleanSlug.includes("cloud-foundation")) {
    return COURSE_DETAILS_DATA["google-cloud-computing-foundation"];
  }
  if (cleanSlug.includes("gce") || cleanSlug.includes("cloud-eng")) {
    return COURSE_DETAILS_DATA["google-cloud-engineering"];
  }
  if (
    cleanSlug.includes("genai") ||
    cleanSlug.includes("gen-ai") ||
    cleanSlug.includes("generative")
  ) {
    return COURSE_DETAILS_DATA["generative-ai"];
  }
  if (cleanSlug.includes("cyber")) {
    return COURSE_DETAILS_DATA["google-cyber-security"];
  }
  if (cleanSlug.includes("data") || cleanSlug.includes("analytics")) {
    return COURSE_DETAILS_DATA["google-data-analytics"];
  }
  if (matchedCourse?.id && COURSE_DETAILS_DATA[matchedCourse.id]) {
    return COURSE_DETAILS_DATA[matchedCourse.id];
  }
  return COURSE_DETAILS_DATA["google-cloud-engineering"];
}
