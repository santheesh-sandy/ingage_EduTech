// InGage Courses Portal - Master Data (Source of Truth)
import { JOB_ROLE_COURSES_LIST } from "./jobRoleCoursesData";
import { getProjectBasedCourseBySlug } from "./projectBasedCourses";

export const coursesHeroData = {
  badge: "CAREER & CERTIFICATION TRACKS",
  headline: "BUILD INDUSTRY & CLOUD SKILLS.\nACCELERATE YOUR CAREER.",
  description:
    "Explore practical, industry-focused technology tracks featuring live instructor-led sessions, hands-on labs, real-world portfolio projects, and structured career pathways.",
  stats: {
    count: "16",
    label: "CAREER TRACKS",
  },
};

export const GOOGLE_COURSES_LIST = [
  {
    id: "google-cloud-engineering",
    slug: "google-cloud-engineering",
    slugAliases: ["gce", "cloud-engineering", "gcp-cloud"],
    number: "01",
    badge: "GOOGLE CLOUD",
    demand: "High Demand",
    isHighDemand: true,
    originalPrice: "₹2499",
    offerPrice: "₹499",
    savings: "₹2,000",
    isSpecialOffer: true,
    title: "Google Cloud Engineering (GCE)",
    displayTitle: "Google Cloud Engineering Program",
    heroMainTitle: "Google Cloud Engineering",
    heroAccentTitle: "Program",
    badgeCode: "GCE",
    badgeSub: "CLOUD",
    badgeIcon: "star",
    domainLabel: "Google Cloud Engineering",
    durationDays: "5 days",
    badgeType: "certification",
    heroTitleParts: {
      navy: "Google Cloud",
      blue: "Engineering",
      green: "(GCE)",
    },
    category: "CLOUD",
    categoryLabel: "CLOUD INFRASTRUCTURE",
    duration: "45 Hours",
    level: "Beginner / Intermediate",
    mode: "Live Instructor-Led + Cloud Labs",
    certification: "InGage Course Certificate & Google Certification Preparation",
    accentColor: "blue",
    image: "/assets/courses/gcp-gce.jpg",
    detailImage: "/assets/courses/detail-gce.jpg",
    shortDescription:
      "Build practical cloud engineering skills with Google Cloud Platform, including cloud architecture, networking, Compute Engine, storage, security, and scalable cloud infrastructure.",
    description:
      "Build practical cloud engineering skills with Google Cloud Platform, including cloud architecture, networking, Compute Engine, storage, security, and scalable cloud infrastructure.",
    projectsSummary: "Compute Engine, VPC Peering & Cloud Storage Architectures",
    technologies: [
      "Google Cloud Platform",
      "Compute Engine",
      "Cloud Storage",
      "VPC",
      "IAM",
      "Cloud Monitoring",
      "Cloud Infrastructure",
    ],
    skills: [
      "Google Cloud Platform",
      "Compute Engine",
      "Cloud Storage",
      "VPC",
      "IAM",
      "Cloud Monitoring",
      "Cloud Infrastructure",
    ],
    overviewContent: {
      lead: "Google Cloud Engineering (GCE) is an intensive, practice-driven technical program that equips students and engineers with the foundational and intermediate skills required to architect and administer scalable infrastructure on Google Cloud Platform.",
      paragraphs: [
        "Through structured instructor-led labs, learners gain hands-on proficiency in provisioning Compute Engine virtual machines, configuring VPC network topologies, managing Cloud Storage lifecycle rules, and applying enterprise Identity & Access Management (IAM) policies.",
        "By working on real-world architecture scenarios and troubleshooting live configurations in cloud sandboxes, participants transition theoretical knowledge into production-ready engineering capability aligned with industry expectations.",
      ],
      highlights: [
        "Hands-on Google Cloud console & CLI experience with real infrastructure sandboxes",
        "Comprehensive coverage of compute, storage, networking, security, and operations",
        "Direct guidance from certified cloud practitioners and mentor-reviewed labs",
        "Capstone projects designed to showcase tangible infrastructure architecture depth",
      ],
    },
    learningPoints: [
      {
        number: "01",
        title: "Cloud Architecture Fundamentals",
        desc: "Understand the core principles of resilient, fault-tolerant, and scalable cloud systems architecture on GCP.",
      },
      {
        number: "02",
        title: "Google Cloud Infrastructure",
        desc: "Work directly with global regions, availability zones, resource hierarchies, and organization policies.",
      },
      {
        number: "03",
        title: "VPC Networking & Routing",
        desc: "Configure custom VPC subnets, firewall rules, Cloud NAT, and secure private cloud connectivity.",
      },
      {
        number: "04",
        title: "Compute Engine & Workloads",
        desc: "Provision, manage, and autoscale Compute Engine VM instances, machine images, and container workloads.",
      },
      {
        number: "05",
        title: "Cloud Storage & Data Layers",
        desc: "Implement Multi-Regional, Regional, and Nearline Cloud Storage tiers with lifecycle automation.",
      },
      {
        number: "06",
        title: "Security, IAM & Operations",
        desc: "Enforce least-privilege IAM roles, audit logging, and continuous monitoring via Cloud Monitoring.",
      },
    ],
    curriculum: [
      {
        moduleNumber: "MODULE 01",
        title: "GCP Foundations & Resource Hierarchy",
        description:
          "Understand Google Cloud's global infrastructure footprint, identity model, and project resource organization.",
        topics: [
          "Google Cloud Global Infrastructure (Regions, Zones & PoPs)",
          "Resource Hierarchy: Organizations, Folders, Projects & Resources",
          "Google Cloud Console & Cloud Shell CLI Environment",
          "Billing Accounts, Budgets & Cost Management Baselines",
        ],
        practicalActivity:
          "Initialize a multi-tier project environment, create service accounts, and configure gcloud CLI tooling.",
      },
      {
        moduleNumber: "MODULE 02",
        title: "Virtual Private Cloud (VPC) Networking",
        description:
          "Master software-defined networking, subnet topology, firewall rule configurations, and internal routing.",
        topics: [
          "Auto-mode vs. Custom-mode VPC Networks",
          "Subnetting, IP Addressing & CIDR Block Planning",
          "Firewall Rules, Network Tags & Target Filtering",
          "Cloud Router, Cloud NAT & Private Google Access",
        ],
        practicalActivity:
          "Build a secure two-tier VPC network with public web subnets and isolated backend database subnets.",
      },
      {
        moduleNumber: "MODULE 03",
        title: "Compute Engine & Workload Management",
        description:
          "Deploy and manage scalable virtual machines, custom OS images, and instance templates.",
        topics: [
          "Compute Engine VM Instance Provisioning & Sizing",
          "Custom Machine Types, Persistent Disks & Local SSDs",
          "Instance Templates & Managed Instance Groups (MIGs)",
          "Autoscaling Policies & Health Check Configurations",
        ],
        practicalActivity:
          "Deploy an autoscaling web server pool across multiple zones with automated health check recovery.",
      },
      {
        moduleNumber: "MODULE 04",
        title: "Storage Solutions & Data Persistence",
        description:
          "Implement unified object, block, and relational storage layers on Google Cloud.",
        topics: [
          "Cloud Storage Bucket Classes: Standard, Nearline, Coldline & Archive",
          "Bucket Lifecycle Management & Retention Policies",
          "Cloud SQL (PostgreSQL/MySQL) Setup & Automated Backups",
          "Cloud Filestore & Persistent Disk Snapshots",
        ],
        practicalActivity:
          "Configure an automated media storage bucket with lifecycle archiving and cross-region replication.",
      },
      {
        moduleNumber: "MODULE 05",
        title: "Identity, Access & Security Governance",
        description:
          "Protect cloud resources using fine-grained permissions, encryption, and audit controls.",
        topics: [
          "Cloud IAM Roles: Primitive, Predefined & Custom Roles",
          "Service Accounts, Key Management & Delegation",
          "Cloud Key Management Service (KMS) & Encryption at Rest",
          "Cloud Audit Logs & VPC Service Controls",
        ],
        practicalActivity:
          "Implement principle of least privilege access across cross-functional engineering teams.",
      },
      {
        moduleNumber: "MODULE 06",
        title: "Observability, Automation & Capstone Deployment",
        description:
          "Monitor infrastructure health, configure alerting policies, and execute the final capstone architecture.",
        topics: [
          "Google Cloud Monitoring (Metrics, Dashboards & Alerting)",
          "Cloud Logging (Log Routing, Log Sinks & Metric Filters)",
          "Infrastructure as Code overview with Terraform on GCP",
          "Final Capstone Review & Architecture Assessment",
        ],
        practicalActivity:
          "Deploy the complete end-to-end multi-tier infrastructure capstone project with live monitoring dashboards.",
      },
    ],
    technologies: [
      "Google Cloud Platform",
      "Compute Engine",
      "Cloud Storage",
      "VPC Networking",
      "Cloud IAM",
      "Cloud Monitoring",
      "Cloud SQL",
      "Cloud Shell",
    ],
    practicalActivities: [
      {
        title: "Build and Deploy Cloud Workloads",
        desc: "Provision production-ready Compute Engine instances with automated startup scripts and load balancers.",
        icon: "Server",
      },
      {
        title: "Configure VPC Networking",
        desc: "Architect isolated subnets, firewall routing tables, and Cloud NAT for private workloads.",
        icon: "Network",
      },
      {
        title: "Create Scalable Compute Environments",
        desc: "Implement Managed Instance Groups (MIGs) with autoscaling policies for traffic surges.",
        icon: "Layers",
      },
      {
        title: "Monitor Cloud Infrastructure",
        desc: "Track CPU, memory metrics, uptime checks, and log sinks using Google Cloud Monitoring.",
        icon: "Activity",
      },
    ],
    projects: [
      {
        title: "Multi-Zone High-Availability Web Application",
        subtitle: "Enterprise Compute & Load Balancing",
        description:
          "Architect and deploy an enterprise web application architecture spanning two GCP availability zones, complete with HTTP(S) Load Balancer and health-checking autoscaling groups.",
        tools: ["Compute Engine", "VPC", "Cloud Load Balancing", "Cloud Storage"],
        deliverables: "Working multi-zone deployment with zero-downtime rolling updates and SSL termination.",
      },
      {
        title: "Secure Enterprise VPC & Hybrid Network Hub",
        subtitle: "Network Isolation & Traffic Routing",
        description:
          "Design a private multi-tier VPC environment featuring bastion hosts, Cloud NAT, private Google API access, and granular ingress/egress firewall rules.",
        tools: ["VPC Peering", "Cloud NAT", "Cloud Router", "Firewall Rules"],
        deliverables: "Fully tested network isolation blueprint simulating corporate enterprise compliance.",
      },
      {
        title: "Automated Data Tier & Disaster Recovery Pipeline",
        subtitle: "Resilient Storage Architecture",
        description:
          "Implement automated snapshot schedules for persistent disks, multi-region Cloud Storage lifecycle rules, and point-in-time recovery for Cloud SQL databases.",
        tools: ["Cloud SQL", "Cloud Storage", "Persistent Disks", "Cloud Functions"],
        deliverables: "Disaster recovery failover plan and automated daily snapshot retention scripts.",
      },
    ],
    outcomes: [
      "Architect resilient, production-grade cloud environments on Google Cloud Platform.",
      "Configure secure VPC networks, subnets, firewall rules, and hybrid cloud connectivity.",
      "Deploy, auto-scale, and manage virtual machine clusters with load balancers.",
      "Implement enterprise-grade Cloud IAM access policies and encryption baselines.",
      "Monitor cloud resource utilization, track telemetry, and configure incident alerting.",
    ],
    audience: [
      {
        role: "Final-Year Students",
        desc: "Build industry-relevant cloud engineering skills and portfolio projects before campus recruitment drives.",
      },
      {
        role: "Freshers & Graduates",
        desc: "Develop hands-on technical capabilities with enterprise cloud platforms to stand out in tech hiring.",
      },
      {
        role: "Working Professionals",
        desc: "Upgrade existing IT administration and systems skills to modern cloud engineering and DevOps.",
      },
      {
        role: "Career Switchers",
        desc: "Establish structured, practical fundamentals in cloud infrastructure and enterprise operations.",
      },
    ],
    careerApplications: [
      "Cloud Engineer",
      "Cloud Support Associate",
      "Infrastructure Engineer",
      "Cloud Operations Specialist",
      "Systems & Cloud Administrator",
    ],
    certificationDetails: {
      title: "InGage Course Certificate of Completion",
      badgeLabel: "VERIFIED CREDENTIAL",
      description:
        "Earn a verifiable InGage Certificate of Completion upon finishing all practical labs, milestones, and capstone project submissions.",
      points: [
        "Verifiable digital credential suitable for LinkedIn and resume showcasing",
        "Demonstrated hands-on laboratory milestones in Google Cloud Platform",
        "50% certification exam fee discount voucher for official Google Associate Cloud Engineer exam",
        "Direct integration with InGage campus hiring and corporate placement pipelines",
      ],
    },
    faqs: [
      {
        q: "Who can join this Google Cloud Engineering course?",
        a: "This course is open to engineering students, computer science graduates, working professionals, and anyone passionate about building practical cloud skills.",
      },
      {
        q: "What are the prerequisites for this track?",
        a: "Basic understanding of operating systems, networking fundamentals (IP addresses, subnets), and comfort using command-line terminals are helpful.",
      },
      {
        q: "How long is the course and what is the schedule?",
        a: "The course is 45 hours of structured learning, combining instructor-guided live sessions with hands-on cloud lab exercises.",
      },
      {
        q: "Is the training completely practical and lab-focused?",
        a: "Yes. Every concept is accompanied by real cloud console exercises, terminal commands, and capstone project milestones.",
      },
      {
        q: "Will I receive a course certificate?",
        a: "Yes, you will receive a verified InGage Course Certificate of Completion highlighting the skills, labs, and capstone projects completed.",
      },
      {
        q: "How can I request the detailed syllabus?",
        a: "Click 'Request Syllabus' on this page to submit your details. Our academic team will immediately email you the comprehensive track syllabus.",
      },
    ],
    featured: true,
  },
  {
    id: "google-cloud-computing-foundation",
    slug: "google-cloud-computing-foundation",
    slugAliases: ["gccf", "cloud-foundations", "cloud-computing-foundations"],
    number: "02",
    badge: "GOOGLE CLOUD",
    demand: "High Demand",
    isHighDemand: true,
    originalPrice: "₹2499",
    offerPrice: "₹499",
    savings: "₹2,000",
    isSpecialOffer: true,
    title: "Google Cloud Computing Foundation (GCCF)",
    displayTitle: "Google Cloud Computing Foundations",
    heroMainTitle: "Google Cloud Computing",
    heroAccentTitle: "Foundations",
    badgeCode: "GCCF",
    badgeSub: "CLOUD",
    badgeIcon: "star",
    domainLabel: "Cloud Computing Foundations",
    durationDays: "5 days",
    badgeType: "certification",
    heroTitleParts: {
      navy: "Google Cloud Computing",
      blue: "Foundation",
      green: "(GCCF)",
    },
    category: "CLOUD",
    categoryLabel: "CLOUD FOUNDATION",
    duration: "45 Hours",
    level: "Beginner",
    mode: "Live Instructor-Led + Interactive Labs",
    certification: "InGage Course Certificate & Google Certification Preparation",
    accentColor: "blue",
    image: "/assets/courses/gcp-gccf.jpg",
    detailImage: "/assets/courses/detail-gccf.jpg",
    shortDescription:
      "Build a strong foundation in cloud computing concepts, Google Cloud services, virtualization, storage, networking, security, and core cloud architecture.",
    description:
      "Build a strong foundation in cloud computing concepts, Google Cloud services, virtualization, storage, networking, security, and core cloud architecture.",
    projectsSummary: "Virtualization, Cloud Storage & Network Management",
    technologies: [
      "Cloud Computing",
      "Google Cloud",
      "Virtualization",
      "Cloud Storage",
      "Cloud Networking",
      "Cloud Security",
    ],
    skills: [
      "Cloud Computing",
      "Google Cloud",
      "Virtualization",
      "Cloud Storage",
      "Cloud Networking",
      "Cloud Security",
    ],
    overviewContent: {
      lead: "Google Cloud Computing Foundation (GCCF) provides an accessible, structured pathway into modern cloud computing, demystifying core concepts for learners beginning their cloud journey.",
      paragraphs: [
        "The program covers fundamental cloud models, virtualization technologies, infrastructure as a service, and introductory Google Cloud architecture components.",
        "Learners gain hands-on confidence by navigating the Google Cloud Console, creating virtual machines, storing files in cloud buckets, and understanding basic security and networking principles.",
      ],
      highlights: [
        "Zero prior cloud experience required — starts with fundamental concepts",
        "Interactive guided walkthroughs of the Google Cloud Platform console",
        "Essential foundations across compute, storage, databases, and network fundamentals",
        "Step-by-step practical mini-projects reinforcing each core concept",
      ],
    },
    learningPoints: [
      {
        number: "01",
        title: "Cloud Computing Basics",
        desc: "Understand IaaS, PaaS, SaaS delivery models and cloud economics advantages.",
      },
      {
        number: "02",
        title: "GCP Ecosystem Overview",
        desc: "Learn key Google Cloud services, project hierarchies, and the web console interface.",
      },
      {
        number: "03",
        title: "Virtualization & Compute",
        desc: "Understand hypervisors, virtual machine provisioning, and basic instance lifecycle.",
      },
      {
        number: "04",
        title: "Cloud Storage Concepts",
        desc: "Explore object storage buckets, block storage disks, and relational database fundamentals.",
      },
      {
        number: "05",
        title: "Networking & Connectivity",
        desc: "Learn IP addressing, default VPC networks, basic firewall rules, and DNS resolution.",
      },
      {
        number: "06",
        title: "Security & Governance",
        desc: "Understand IAM users, basic access controls, resource sharing, and billing controls.",
      },
    ],
    curriculum: [
      {
        moduleNumber: "MODULE 01",
        title: "Introduction to Cloud Computing & Digital Transformation",
        description:
          "Core concepts of on-premise vs. cloud computing, elasticity, shared responsibility model, and cloud economics.",
        topics: [
          "What is Cloud Computing? (IaaS, PaaS, SaaS)",
          "On-Premises Infrastructure vs. Public Cloud Benefits",
          "The Shared Responsibility Model in Cloud Security",
          "Total Cost of Ownership (TCO) & Pay-as-You-Go Billing",
        ],
        practicalActivity:
          "Create and configure a Google Cloud account, navigate project dashboards, and set billing alerts.",
      },
      {
        moduleNumber: "MODULE 02",
        title: "Exploring Google Cloud Platform Services",
        description:
          "Tour of Google Cloud core services, geography regions, zones, and console navigation tools.",
        topics: [
          "Google Cloud Global Footprint (Regions & Zones)",
          "Resource Hierarchy & Project Isolation",
          "Cloud Shell, SDK & Cloud Console Interfaces",
          "Introduction to Google Cloud Marketplace Solutions",
        ],
        practicalActivity:
          "Launch Cloud Shell, execute initial gcloud commands, and deploy a template solution from Marketplace.",
      },
      {
        moduleNumber: "MODULE 03",
        title: "Compute & Virtualization Fundamentals",
        description:
          "Understand virtual machines, compute power sizing, and running software workloads on the cloud.",
        topics: [
          "Virtualization Principles & Virtual Machines",
          "Compute Engine VM Creation & Machine Configurations",
          "SSH Access & Web Server Installation (Nginx/Apache)",
          "Introduction to Container Concepts & Microservices",
        ],
        practicalActivity:
          "Spin up a Linux VM instance, install a web server via SSH, and serve a live web page.",
      },
      {
        moduleNumber: "MODULE 04",
        title: "Storage & Database Foundations",
        description:
          "Learn how data is stored, backed up, and queried across object, block, and relational stores.",
        topics: [
          "Object Storage with Google Cloud Storage",
          "Persistent Disks & Snapshots for Compute Engine",
          "Relational Databases vs. NoSQL Database Concepts",
          "Cloud SQL Overview & Sample Database Creation",
        ],
        practicalActivity:
          "Create a Cloud Storage bucket, upload static assets, and configure public read permissions for a web gallery.",
      },
      {
        moduleNumber: "MODULE 05",
        title: "Cloud Networking & Security Basics",
        description:
          "Grasp how cloud resources communicate securely over internal and external networks.",
        topics: [
          "IP Addresses, Subnets & Default VPC Networks",
          "Basic Ingress and Egress Firewall Rules",
          "IAM Fundamentals: Users, Groups & Basic Roles",
          "Cloud Security Best Practices for Beginners",
        ],
        practicalActivity:
          "Configure firewall rules to allow HTTP/HTTPS traffic to a VM and test connectivity.",
      },
      {
        moduleNumber: "MODULE 06",
        title: "Cloud Management, Monitoring & Foundation Project",
        description:
          "Monitor resource health, understand cloud billing reports, and complete the foundational capstone.",
        topics: [
          "Cloud Monitoring Basics & Dashboard Customization",
          "Cost Management, Quotas & Resource Optimization",
          "Review of Cloud Certification Pathways & Next Steps",
          "Foundational Capstone Showcase & Peer Review",
        ],
        practicalActivity:
          "Assemble a multi-component cloud foundation project featuring VM hosting, Cloud Storage media, and monitoring.",
      },
    ],
    technologies: [
      "Google Cloud",
      "Cloud Computing",
      "Virtualization",
      "Cloud Storage",
      "Cloud Networking",
      "Cloud IAM",
      "Cloud SQL",
      "Cloud Shell",
    ],
    practicalActivities: [
      {
        title: "Launch Cloud Virtual Machines",
        desc: "Create Linux and Windows virtual machines in the cloud with tailored CPU, memory, and disk settings.",
        icon: "Cpu",
      },
      {
        title: "Host Static Web Content",
        desc: "Configure Google Cloud Storage buckets to host web assets, images, and public download portals.",
        icon: "Folder",
      },
      {
        title: "Manage Access Policies",
        desc: "Assign role-based access permissions to team members while enforcing least-privilege principles.",
        icon: "Shield",
      },
      {
        title: "Configure Cloud Firewalls",
        desc: "Create network security rules to control inbound and outbound traffic to running cloud services.",
        icon: "Lock",
      },
    ],
    projects: [
      {
        title: "Static Website Hosting on Cloud Storage",
        subtitle: "Object Storage & Web Distribution",
        description:
          "Deploy a static portfolio website on Google Cloud Storage with custom index pages, error handlers, and public access configuration.",
        tools: ["Cloud Storage", "Cloud Shell", "IAM"],
        deliverables: "Live published web portfolio accessible over public URL.",
      },
      {
        title: "Cloud Web Server with Automated Backup",
        subtitle: "Compute & Persistent Disk Management",
        description:
          "Provision a Compute Engine instance running a CMS web server, configure persistent disk snapshot schedules, and test server restoration.",
        tools: ["Compute Engine", "Persistent Disks", "Firewall Rules"],
        deliverables: "Operational web server with automated daily snapshot backups.",
      },
    ],
    outcomes: [
      "Explain core cloud computing paradigms, service models, and economic benefits.",
      "Navigate the Google Cloud Console and run essential Cloud Shell CLI commands.",
      "Provision and configure Compute Engine virtual machines for basic applications.",
      "Create, manage, and secure Google Cloud Storage buckets and data objects.",
      "Apply fundamental identity access controls and network firewall rules.",
    ],
    audience: [
      {
        role: "First & Second Year Students",
        desc: "Gain early exposure to cloud technologies and establish strong technical foundations.",
      },
      {
        role: "IT Beginners & Freshers",
        desc: "Build essential cloud literacy and hands-on confidence with real cloud platforms.",
      },
      {
        role: "Non-Cloud Engineers",
        desc: "Expand software and hardware skills into cloud-native operational paradigms.",
      },
      {
        role: "Academic Faculty",
        desc: "Update curriculum understanding with vendor-aligned cloud computing fundamentals.",
      },
    ],
    careerApplications: [
      "Junior Cloud Associate",
      "Technical Support Engineer",
      "Cloud Operations Trainee",
      "IT Systems Assistant",
      "Cloud Solutions Associate",
    ],
    certificationDetails: {
      title: "InGage Course Certificate of Completion",
      badgeLabel: "FOUNDATIONAL CREDENTIAL",
      description:
        "Receive an InGage Course Certificate of Completion upon successfully completing all modular quizzes and lab exercises.",
      points: [
        "Verifiable digital badge validating foundational cloud computing competency",
        "Hands-on lab experience with Google Cloud Console and command line",
        "Preparation foundation for associate and professional cloud tracks",
        "Campus-to-corporate career readiness credit",
      ],
    },
    faqs: [
      {
        q: "Is prior coding experience required for GCCF?",
        a: "No prior coding or cloud experience is required. The curriculum begins with fundamental concepts and introduces tools step-by-step.",
      },
      {
        q: "What will I be able to build after completing this course?",
        a: "You will be able to launch virtual servers, host websites, configure cloud storage, and set up basic secure networking.",
      },
      {
        q: "How is GCCF different from Google Cloud Engineering (GCE)?",
        a: "GCCF is the foundational entry-level track focused on cloud literacy and core service navigation. GCE is intermediate-level, covering advanced VPC networking, Kubernetes, and enterprise architecture.",
      },
      {
        q: "Will I get hands-on access to Google Cloud?",
        a: "Yes, you will work directly inside real Google Cloud environments during guided lab sessions.",
      },
      {
        q: "How do I request the syllabus and schedule?",
        a: "Click 'Request Syllabus' on this page and our academic team will provide complete batch details.",
      },
    ],
    featured: false,
  },
  {
    id: "generative-ai",
    slug: "generative-ai",
    slugAliases: ["gen-ai", "generative-ai-foundations"],
    number: "03",
    badge: "AI & MACHINE LEARNING",
    demand: "High Demand",
    isHighDemand: true,
    originalPrice: "₹2499",
    offerPrice: "₹499",
    savings: "₹2,000",
    isSpecialOffer: true,
    title: "Generative AI (GEN AI)",
    displayTitle: "Google Generative AI Program",
    heroMainTitle: "Google Generative AI",
    heroAccentTitle: "Program",
    badgeCode: "AI",
    badgeSub: "GEN-AI",
    badgeIcon: "star",
    domainLabel: "Generative AI",
    durationDays: "5 days",
    badgeType: "certification",
    heroTitleParts: {
      navy: "Generative AI",
      blue: "& Prompt Engineering",
      green: "(GEN AI)",
    },
    category: "AI & ML",
    categoryLabel: "GENERATIVE AI",
    duration: "45 Hours",
    level: "Beginner / Intermediate",
    mode: "Live Instructor-Led + AI Coding Labs",
    certification: "InGage Course Certificate & Google AI Certification Preparation",
    accentColor: "purple",
    image: "/assets/courses/gcp-genai.jpg",
    detailImage: "/assets/courses/detail-genai.jpg",
    shortDescription:
      "Learn the foundations of generative AI and explore how modern AI models can generate text, images, code, and intelligent solutions for real-world applications.",
    description:
      "Learn the foundations of generative AI and explore how modern AI models can generate text, images, code, and intelligent solutions for real-world applications.",
    projectsSummary: "Prompt Engineering, LLM Fine-Tuning & Multi-Modal Apps",
    technologies: [
      "Generative AI",
      "Large Language Models",
      "Prompt Engineering",
      "AI Applications",
      "Machine Learning",
      "Model Evaluation",
    ],
    skills: [
      "Generative AI",
      "Large Language Models",
      "Prompt Engineering",
      "AI Applications",
      "Machine Learning",
      "Model Evaluation",
    ],
    overviewContent: {
      lead: "Generative AI (GEN AI) is a transformative program designed to empower learners with the conceptual understanding and practical engineering skills needed to build modern generative AI applications.",
      paragraphs: [
        "From Transformer architectures and Large Language Models (LLMs) to advanced prompt engineering, multi-modal generation, and Retrieval-Augmented Generation (RAG) pipelines, this course bridges theory with hands-on application development.",
        "Learners will build functional intelligent chatbots, automated code/text generation agents, and custom AI workflows using Python and state-of-the-art AI APIs.",
      ],
      highlights: [
        "Master modern LLM architectures, attention mechanisms, and tokenization",
        "Hands-on prompt engineering frameworks (few-shot, chain-of-thought, system design)",
        "Build real-world Retrieval-Augmented Generation (RAG) knowledge assistants",
        "Explore responsible AI governance, safety guardrails, and model evaluation metrics",
      ],
    },
    learningPoints: [
      {
        number: "01",
        title: "Generative AI Foundations",
        desc: "Understand deep learning foundations, transformer models, and how generative models differ from discriminative models.",
      },
      {
        number: "02",
        title: "Large Language Models (LLMs)",
        desc: "Explore pre-training, instruction fine-tuning, context windows, and token prediction mechanisms.",
      },
      {
        number: "03",
        title: "Prompt Engineering Mastery",
        desc: "Apply zero-shot, few-shot, chain-of-thought, and structured schema prompting techniques.",
      },
      {
        number: "04",
        title: "Vector Embeddings & Search",
        desc: "Generate semantic embeddings and utilize vector databases for intelligent similarity search.",
      },
      {
        number: "05",
        title: "RAG & Application Workflows",
        desc: "Build Retrieval-Augmented Generation systems connecting LLMs to private enterprise data.",
      },
      {
        number: "06",
        title: "Responsible AI & Evaluation",
        desc: "Implement safety filters, mitigate hallucination, and evaluate output accuracy with benchmarks.",
      },
    ],
    curriculum: [
      {
        moduleNumber: "MODULE 01",
        title: "Foundations of Generative AI & Deep Learning",
        description:
          "Introduction to generative modeling paradigms, neural networks, and the evolution of modern AI.",
        topics: [
          "Discriminative AI vs. Generative AI",
          "Transformer Architecture Overview (Self-Attention & Encoders/Decoders)",
          "The Evolution of GPT, PaLM, and Gemini Model Families",
          "Setting Up the Python AI Development Environment",
        ],
        practicalActivity:
          "Set up Python AI notebook environment and run initial text generation inference calls.",
      },
      {
        moduleNumber: "MODULE 02",
        title: "Large Language Models & API Integration",
        description:
          "Deep dive into model capabilities, parameters (temperature, top-k, top-p), and API interaction.",
        topics: [
          "Model Parameters: Temperature, Top-P, Top-K & Max Tokens",
          "Making API Calls to Modern Foundation Models via Python",
          "Tokenization, Context Windows & Cost Optimization",
          "Streaming Responses & Asynchronous Generation",
        ],
        practicalActivity:
          "Build an interactive CLI tool that generates contextual content with tunable creativity parameters.",
      },
      {
        moduleNumber: "MODULE 03",
        title: "Advanced Prompt Engineering Frameworks",
        description:
          "Techniques for crafting robust, deterministic, and structured outputs from foundation models.",
        topics: [
          "System Prompts, User Prompts & Few-Shot In-Context Learning",
          "Chain-of-Thought & Tree-of-Thought Reasoning Strategies",
          "Enforcing JSON, YAML & Structured Schema Outputs",
          "Prompt Injection Defense & Guardrail Design",
        ],
        practicalActivity:
          "Create a structured data extractor prompt pipeline that converts unstructured emails into validated JSON records.",
      },
      {
        moduleNumber: "MODULE 04",
        title: "Vector Embeddings & Semantic Search",
        description:
          "Translate text and multimodal data into mathematical vectors for intelligent retrieval.",
        topics: [
          "What are Vector Embeddings & How Do They Work?",
          "Cosine Similarity & Distance Metrics for Semantic Search",
          "Introduction to Vector Stores (Chroma, FAISS, Pinecone)",
          "Document Chunking Strategies for Long-Form Content",
        ],
        practicalActivity:
          "Build a semantic document search engine that retrieves relevant passages based on natural language intent.",
      },
      {
        moduleNumber: "MODULE 05",
        title: "Retrieval-Augmented Generation (RAG) Architecture",
        description:
          "Connect foundation models to external documents and enterprise knowledge bases.",
        topics: [
          "The RAG Pipeline: Ingestion, Chunking, Retrieval & Synthesis",
          "Building RAG Applications using Python & Orchestration Frameworks",
          "Handling Hallucinations with Grounded Verification",
          "Conversational Memory in RAG Systems",
        ],
        practicalActivity:
          "Build an enterprise document Q&A assistant that answers questions strictly from uploaded PDF files.",
      },
      {
        moduleNumber: "MODULE 06",
        title: "Multimodal Generation, Responsible AI & Capstone",
        description:
          "Explore image/code generation, model evaluation metrics, safety guardrails, and final capstone.",
        topics: [
          "Multimodal AI: Text-to-Image & Image-to-Text Workflows",
          "Evaluating Generative Outputs (BLEU, ROUGE, LLM-as-a-Judge)",
          "Responsible AI: Bias, Safety Filters & Privacy Safeguards",
          "Final Generative AI Capstone Presentation",
        ],
        practicalActivity:
          "Develop and deploy a complete AI Assistant capstone application with RAG and conversational interface.",
      },
    ],
    technologies: [
      "Generative AI",
      "Large Language Models",
      "Prompt Engineering",
      "Vector Embeddings",
      "Python",
      "RAG Architecture",
      "Transformer Models",
      "AI Safety & Governance",
    ],
    practicalActivities: [
      {
        title: "Engineer Complex Prompts",
        desc: "Design multi-step Chain-of-Thought prompts that produce reliable, structured JSON responses.",
        icon: "Terminal",
      },
      {
        title: "Build Semantic Search Engines",
        desc: "Convert text corpora into vector embeddings and index them for rapid similarity querying.",
        icon: "Search",
      },
      {
        title: "Deploy RAG Q&A Agents",
        desc: "Connect LLMs to custom knowledge bases so the AI provides grounded answers with source citations.",
        icon: "Bot",
      },
      {
        title: "Evaluate Model Performance",
        desc: "Benchmark generative outputs against ground truth data to quantify accuracy and reduce hallucinations.",
        icon: "CheckCircle",
      },
    ],
    projects: [
      {
        title: "Enterprise Knowledge Base RAG Assistant",
        subtitle: "Grounded Document Q&A System",
        description:
          "Develop a complete RAG-powered web assistant that ingests technical documentation PDFs, chunks them into vector indexes, and answers user queries with cited page numbers.",
        tools: ["Python", "Vector Embeddings", "LLM APIs", "Streamlit/Gradio"],
        deliverables: "Working interactive web app with grounded document Q&A and zero hallucination guardrails.",
      },
      {
        title: "Automated Code Review & Refactoring Agent",
        subtitle: "Developer Productivity Tooling",
        description:
          "Create an intelligent coding assistant that analyzes source code repositories, detects potential bugs, generates optimized refactorings, and writes automated unit tests.",
        tools: ["Python", "Prompt Engineering", "Structured Schemas", "Git Integration"],
        deliverables: "Automated CLI tool providing detailed code audit reports and unit test generation.",
      },
      {
        title: "Multimodal Customer Insight Synthesizer",
        subtitle: "Intelligent Text & Media Analytics",
        description:
          "Build an AI pipeline that processes multimodal customer reviews, extracts sentiment trends, generates executive summaries, and visualizes insights.",
        tools: ["Multimodal APIs", "Data Visualization", "Python", "Few-Shot Prompting"],
        deliverables: "Automated report generator summarizing complex feedback datasets.",
      },
    ],
    outcomes: [
      "Understand transformer architectures, self-attention mechanisms, and LLM foundations.",
      "Master advanced prompt engineering techniques to elicit deterministic, structured outputs.",
      "Build and deploy Retrieval-Augmented Generation (RAG) applications on private data.",
      "Generate and utilize vector embeddings for semantic search and knowledge retrieval.",
      "Apply responsible AI principles, safety filters, and hallucination reduction methods.",
    ],
    audience: [
      {
        role: "Software Developers",
        desc: "Learn to integrate intelligent generative AI capabilities into modern web, mobile, and backend apps.",
      },
      {
        role: "Data Science Students",
        desc: "Expand from classical machine learning into foundation models, LLMs, and prompt architectures.",
      },
      {
        role: "Tech Enthusiasts & Freshers",
        desc: "Build in-demand practical AI skills that differentiate your resume in technical job applications.",
      },
      {
        role: "Product & Engineering Leads",
        desc: "Understand real-world generative AI feasibility, architecture patterns, and deployment workflows.",
      },
    ],
    careerApplications: [
      "Generative AI Engineer",
      "AI Application Developer",
      "Prompt Engineer",
      "Machine Learning Associate",
      "AI Solutions Specialist",
    ],
    certificationDetails: {
      title: "InGage Course Certificate of Completion",
      badgeLabel: "ADVANCED AI CREDENTIAL",
      description:
        "Receive an official InGage Course Certificate of Completion validating your practical generative AI application builds and RAG system architectures.",
      points: [
        "Verifiable digital badge showcasing hands-on generative AI competency",
        "GitHub repository portfolio proof with working RAG capstone applications",
        "Discounts on Google certification exam vouchers",
        "Direct connection to InGage AI hiring network and project accelerators",
      ],
    },
    faqs: [
      {
        q: "Do I need deep mathematical knowledge for this Generative AI course?",
        a: "No advanced math is required. Basic programming logic in Python is sufficient, as the course focuses on practical engineering, APIs, prompt design, and application architectures.",
      },
      {
        q: "What AI models and frameworks will we use?",
        a: "You will work with modern Large Language Model APIs, Python libraries, vector embeddings, and RAG architectures.",
      },
      {
        q: "Will I build real projects for my portfolio?",
        a: "Yes, you will build 3 tangible projects including a complete RAG document assistant and an automated AI tool.",
      },
      {
        q: "How long is the course?",
        a: "The course is 45 hours combining hands-on coding labs, conceptual lectures, and capstone milestones.",
      },
      {
        q: "How can I request the full syllabus?",
        a: "Click 'Request Syllabus' to submit your contact information and our academic counselors will send you the detailed module breakdown.",
      },
    ],
    featured: false,
  },
  {
    id: "google-cyber-security",
    slug: "google-cyber-security",
    slugAliases: ["cyber-security", "cybersecurity", "gcp-cyber"],
    number: "04",
    badge: "CYBERSECURITY",
    demand: "Normal",
    isHighDemand: false,
    originalPrice: "₹2499",
    offerPrice: "₹499",
    savings: "₹2,000",
    isSpecialOffer: true,
    title: "Google Cyber Security",
    displayTitle: "Google Cyber Security Program",
    heroMainTitle: "Google Cyber Security",
    heroAccentTitle: "Program",
    badgeCode: "CY",
    badgeSub: "SECURITY",
    badgeIcon: "shield",
    domainLabel: "Cyber Security",
    durationDays: "5 days",
    badgeType: "complimentary",
    heroTitleParts: {
      navy: "Google",
      blue: "Cyber Security",
      green: "Professional",
    },
    category: "CYBERSECURITY",
    categoryLabel: "CYBER DEFENSE",
    duration: "45 Hours",
    level: "Beginner / Intermediate",
    mode: "Live Instructor-Led + SOC Defense Labs",
    certification: "InGage Course Certificate & Google Cybersecurity Preparation",
    accentColor: "purple",
    image: "/assets/courses/gcp-cyber.jpg",
    detailImage: "/assets/courses/detail-cyber.jpg",
    shortDescription:
      "Develop practical cybersecurity skills covering threat detection, network security, vulnerability assessment, security monitoring, incident response, and protecting modern digital infrastructure.",
    description:
      "Develop practical cybersecurity skills covering threat detection, network security, vulnerability assessment, security monitoring, incident response, and protecting modern digital infrastructure.",
    projectsSummary: "SIEM Threat Analysis, Security Monitoring & Incident Response",
    technologies: [
      "Cybersecurity",
      "Network Security",
      "Threat Detection",
      "SIEM",
      "Security Operations",
      "Incident Response",
    ],
    skills: [
      "Cybersecurity",
      "Network Security",
      "Threat Detection",
      "SIEM",
      "Security Operations",
      "Incident Response",
    ],
    overviewContent: {
      lead: "Google Cyber Security prepares students and aspiring security analysts to defend networks, analyze digital telemetry, detect vulnerabilities, and respond to real-world cyber incidents.",
      paragraphs: [
        "Through immersive hands-on lab environments, participants learn how modern Security Operations Centers (SOC) function, utilizing Security Information and Event Management (SIEM) tools, packet sniffers, and automated security scripts.",
        "Learners master Linux OS hardening, network protocol analysis, threat intelligence evaluation, and incident response playbooks to protect modern enterprise digital assets.",
      ],
      highlights: [
        "Simulated SOC defense environments with real security telemetry",
        "Hands-on packet analysis with Wireshark and network security tools",
        "SIEM log triage, correlation rule analysis, and incident response drills",
        "Linux security hardening and Python automation for security operations",
      ],
    },
    learningPoints: [
      {
        number: "01",
        title: "Cybersecurity Fundamentals",
        desc: "Understand the CIA triad, security architecture frameworks, and common threat attack vectors.",
      },
      {
        number: "02",
        title: "Network Security & Protocols",
        desc: "Analyze TCP/IP headers, packet captures, and configure network defense perimeter controls.",
      },
      {
        number: "03",
        title: "Linux & Operating System Hardening",
        desc: "Secure operating systems, manage user permissions, and configure audit logging.",
      },
      {
        number: "04",
        title: "SIEM & Threat Detection",
        desc: "Query and correlate security logs across distributed systems to identify intrusion indicators.",
      },
      {
        number: "05",
        title: "Vulnerability Assessment",
        desc: "Conduct structured vulnerability scans, assess risk levels, and implement remediation steps.",
      },
      {
        number: "06",
        title: "Incident Response Playbooks",
        desc: "Execute triage, containment, eradication, and post-incident reporting protocols.",
      },
    ],
    curriculum: [
      {
        moduleNumber: "MODULE 01",
        title: "Security Principles & Modern Threat Landscape",
        description:
          "Explore the foundations of cybersecurity defense, attacker methodologies, and risk frameworks.",
        topics: [
          "The CIA Triad (Confidentiality, Integrity, Availability)",
          "Common Attack Vectors: Phishing, Malware, Ransomware & SQLi",
          "NIST Cybersecurity Framework & MITRE ATT&CK Matrix",
          "Security Governance, Compliance & Ethical Responsibilities",
        ],
        practicalActivity:
          "Analyze a simulated corporate breach timeline and map attacker techniques to the MITRE ATT&CK matrix.",
      },
      {
        moduleNumber: "MODULE 02",
        title: "Network Security & Packet Analysis",
        description:
          "Inspect network traffic, troubleshoot protocols, and detect anomalous transmissions.",
        topics: [
          "TCP/IP Stack, OSI Model & Port Protocols",
          "Packet Sniffing & Protocol Triage with Wireshark",
          "Network Firewalls, IDS/IPS & DMZ Configurations",
          "Detecting Port Scans, ARP Spoofing & DoS Traffic",
        ],
        practicalActivity:
          "Capture and analyze live network traffic to identify unencrypted credentials and suspicious payload patterns.",
      },
      {
        moduleNumber: "MODULE 03",
        title: "Linux Security & System Hardening",
        description:
          "Master essential command-line tools for security investigation and server protection.",
        topics: [
          "Linux File System Permissions, ACLs & Sudo Governance",
          "Process Monitoring, Crontab Audits & Suspicious File Discovery",
          "SSH Hardening, Key Authentication & UFW Firewall Setup",
          "Automating Security Checks with Bash Scripting",
        ],
        practicalActivity:
          "Perform a security audit on a misconfigured Linux server, patch vulnerabilities, and lock down ports.",
      },
      {
        moduleNumber: "MODULE 04",
        title: "SIEM Tools & Security Event Monitoring",
        description:
          "Aggregate, query, and analyze telemetry across distributed IT environments.",
        topics: [
          "Role of Security Information & Event Management (SIEM)",
          "Log Ingestion: System Logs, Web Logs & Authentication Logs",
          "Writing Search Queries & Correlation Rules for Detection",
          "Alert Triage & Differentiating False Positives from True Threats",
        ],
        practicalActivity:
          "Query SIEM event logs to identify brute-force login attempts and lateral movement activities.",
      },
      {
        moduleNumber: "MODULE 05",
        title: "Vulnerability Assessment & Python for Security",
        description:
          "Identify infrastructure weaknesses and automate repetitive investigative tasks.",
        topics: [
          "Vulnerability Scanning Methodologies & CVSS Scoring",
          "Web Application Vulnerabilities (OWASP Top 10)",
          "Python Scripting for Log Parsing & IP Reputation Lookups",
          "Automated Threat Intelligence Feeds Integration",
        ],
        practicalActivity:
          "Write a Python script that parses web server access logs and flags malicious IP addresses automatically.",
      },
      {
        moduleNumber: "MODULE 06",
        title: "Incident Response, Forensics & Capstone",
        description:
          "Handle active security incidents systematically from detection through post-mortem.",
        topics: [
          "Incident Response Lifecycle: Preparation to Lessons Learned",
          "Containment Strategies: Network Isolation & Credential Revocation",
          "Basic Digital Forensics & Artifact Preservation",
          "Final Cybersecurity Defense Capstone Exercise",
        ],
        practicalActivity:
          "Execute an end-to-end simulated incident response investigation and produce an executive post-mortem report.",
      },
    ],
    technologies: [
      "Cybersecurity",
      "Network Security",
      "Threat Detection",
      "SIEM Operations",
      "Wireshark",
      "Linux Security",
      "Python for Security",
      "Incident Response",
    ],
    practicalActivities: [
      {
        title: "Analyze Live Network Packets",
        desc: "Use Wireshark to dissect packet headers, trace TCP streams, and isolate anomalous communication patterns.",
        icon: "Activity",
      },
      {
        title: "Query SIEM Telemetry Logs",
        desc: "Write search queries to correlate authentication failures, privilege escalations, and data exfiltration events.",
        icon: "Search",
      },
      {
        title: "Harden Server Environments",
        desc: "Configure firewall tables, disable insecure services, and enforce strict identity policies on operating systems.",
        icon: "Shield",
      },
      {
        title: "Execute Incident Response Drills",
        desc: "Follow structured containment workflows to isolate compromised nodes and document root causes.",
        icon: "AlertTriangle",
      },
    ],
    projects: [
      {
        title: "SOC Threat Detection & SIEM Analysis",
        subtitle: "Multi-Source Log Investigation",
        description:
          "Ingest server and firewall logs into a SIEM dashboard, create custom alerting correlation rules, and triage simulated cyber attack waves.",
        tools: ["SIEM Platform", "Linux Logs", "Regex", "Threat Feeds"],
        deliverables: "Comprehensive incident triage dashboard with validated correlation rules.",
      },
      {
        title: "Network Packet Analysis & Intrusion Triage",
        subtitle: "Forensic Traffic Dissection",
        description:
          "Analyze PCAP packet captures from a simulated malware outbreak to identify infected hosts, C2 server IP addresses, and exfiltrated payloads.",
        tools: ["Wireshark", "Network Protocols", "Packet Filters"],
        deliverables: "Detailed forensic packet analysis report documenting the attack pathway.",
      },
      {
        title: "Automated Security Log Parser in Python",
        subtitle: "Security Operations Automation",
        description:
          "Develop a Python security tool that scans Apache/Nginx web logs, flags SQL injection and cross-site scripting attempts, and triggers automated alerts.",
        tools: ["Python", "Log Analysis", "Threat APIs"],
        deliverables: "Modular Python utility for automated threat detection and reporting.",
      },
    ],
    outcomes: [
      "Analyze security telemetry and identify indicators of compromise (IoCs) across network traffic.",
      "Perform packet capture analysis using Wireshark to detect protocol anomalies.",
      "Harden Linux operating systems and manage granular permission policies.",
      "Query and configure SIEM dashboards to monitor enterprise security events.",
      "Execute structured incident response workflows and formulate detailed incident reports.",
    ],
    audience: [
      {
        role: "Computer Science & IT Students",
        desc: "Gain competitive hands-on cybersecurity skills for SOC and cybersecurity entry roles.",
      },
      {
        role: "Aspiring Security Analysts",
        desc: "Learn real-world tools, protocols, and playbooks used in corporate security operations.",
      },
      {
        role: "Systems Administrators",
        desc: "Bolster existing infrastructure knowledge with defensive security and threat hunting skills.",
      },
      {
        role: "Career Changers",
        desc: "Step into the fast-growing cybersecurity field with practical, vendor-aligned foundations.",
      },
    ],
    careerApplications: [
      "Cybersecurity Analyst",
      "SOC Analyst (Tier 1)",
      "Security Operations Associate",
      "Information Security Specialist",
      "Junior Penetration Tester / Assessor",
    ],
    certificationDetails: {
      title: "InGage Course Certificate of Completion",
      badgeLabel: "CYBER DEFENSE CREDENTIAL",
      description:
        "Earn an InGage Course Certificate of Completion demonstrating verified hands-on capability across defensive security operations and incident triage.",
      points: [
        "Verifiable digital badge validating practical SOC and threat detection capability",
        "Documented PCAP packet triage and SIEM correlation lab milestone proof",
        "Discount voucher on official Google Cybersecurity certificate exam",
        "Priority eligibility for InGage SOC internship and hiring partner drives",
      ],
    },
    faqs: [
      {
        q: "Is prior cybersecurity experience necessary?",
        a: "No prior security experience is required. Basic computer literacy and fundamental networking concepts are introduced during the course.",
      },
      {
        q: "What tools will I gain hands-on experience with?",
        a: "You will work with Wireshark, SIEM log analysis tools, Linux terminal utilities, Python security scripts, and vulnerability scanners.",
      },
      {
        q: "Does this course cover defensive or offensive security?",
        a: "The course primary focus is defensive security, threat detection, SIEM monitoring, system hardening, and incident response—the core skills required for SOC roles.",
      },
      {
        q: "Will I receive a course certificate upon completion?",
        a: "Yes, you will receive a verified InGage Course Certificate of Completion documenting the security skills and labs accomplished.",
      },
      {
        q: "How do I enroll or request the syllabus?",
        a: "Click 'Request Syllabus' to submit your details and receive the full track breakdown and start dates.",
      },
    ],
    featured: false,
  },
  {
    id: "google-data-analytics",
    slug: "google-data-analytics",
    slugAliases: ["data-analytics", "google-data-science", "gcp-data"],
    number: "05",
    badge: "DATA ANALYTICS",
    demand: "Normal",
    isHighDemand: false,
    originalPrice: "₹2499",
    offerPrice: "₹499",
    savings: "₹2,000",
    isSpecialOffer: true,
    title: "Google Data Analytics",
    displayTitle: "Google Data Analytics Program",
    heroMainTitle: "Google Data Analytics",
    heroAccentTitle: "Program",
    badgeCode: "DA",
    badgeSub: "ANALYTICS",
    badgeIcon: "bar-chart",
    domainLabel: "Data Analytics",
    durationDays: "5 days",
    badgeType: "complimentary",
    heroTitleParts: {
      navy: "Google",
      blue: "Data Analytics",
      green: "Professional",
    },
    category: "DATA",
    categoryLabel: "DATA SCIENCE",
    duration: "45 Hours",
    level: "Beginner / Intermediate",
    mode: "Live Instructor-Led + Interactive Data Labs",
    certification: "InGage Course Certificate & Google Data Analytics Preparation",
    accentColor: "green",
    image: "/assets/courses/gcp-data.jpg",
    detailImage: "/assets/courses/detail-data.jpg",
    shortDescription:
      "Learn how to collect, clean, analyze, visualize, and interpret data to turn raw information into meaningful business insights and data-driven decisions.",
    description:
      "Learn how to collect, clean, analyze, visualize, and interpret data to turn raw information into meaningful business insights and data-driven decisions.",
    projectsSummary: "Data Cleansing, SQL Queries & Executive Dashboards",
    technologies: [
      "SQL",
      "Python",
      "BigQuery",
      "Data Visualization",
      "Statistics",
      "Data Analytics",
    ],
    skills: [
      "SQL",
      "Python",
      "BigQuery",
      "Data Visualization",
      "Statistics",
      "Data Analytics",
    ],
    overviewContent: {
      lead: "Google Data Analytics empowers learners to transform complex, unstructured enterprise data into compelling visual stories and actionable business intelligence.",
      paragraphs: [
        "Participants master the complete data analysis lifecycle: data asking, data preparation, data cleaning, exploratory data analysis with SQL and Python, and executive data visualization using Looker Studio and interactive dashboards.",
        "Through real-world case studies across finance, e-commerce, and operations, students develop the analytical mindset and technical toolkit required by modern data teams.",
      ],
      highlights: [
        "Master advanced SQL querying (multi-table joins, subqueries, window functions)",
        "Hands-on data cleaning and exploratory analysis with Python and Pandas",
        "Design executive-ready business dashboards in Google Looker Studio",
        "Complete portfolio-ready data analytics case studies based on enterprise datasets",
      ],
    },
    learningPoints: [
      {
        number: "01",
        title: "The Data Analysis Lifecycle",
        desc: "Understand asking the right questions, data collection methodologies, and data integrity.",
      },
      {
        number: "02",
        title: "Spreadsheets & Data Preparation",
        desc: "Master advanced formulas, pivot tables, lookup functions, and data validation rules.",
      },
      {
        number: "03",
        title: "SQL for Data Analysis",
        desc: "Write complex queries, joins, aggregations, window functions, and subqueries on relational data.",
      },
      {
        number: "04",
        title: "Python for Data Analytics",
        desc: "Leverage Python, Pandas, and NumPy for data manipulation, missing value treatment, and stats.",
      },
      {
        number: "05",
        title: "Data Visualization & Dashboards",
        desc: "Build interactive visual reports, chart storytelling, and Looker Studio dashboards.",
      },
      {
        number: "06",
        title: "Translating Data into Insights",
        desc: "Synthesize findings into executive summaries and data-driven strategic recommendations.",
      },
    ],
    curriculum: [
      {
        moduleNumber: "MODULE 01",
        title: "Foundations of Data Analysis & Problem Solving",
        description:
          "Introduction to data-driven decision making, analytical frameworks, and data types.",
        topics: [
          "The Six Phases of Data Analysis: Ask, Prepare, Process, Analyze, Share, Act",
          "Quantitative vs. Qualitative Data & Structured vs. Unstructured Formats",
          "Data Ethics, Privacy (GDPR/PII) & Avoiding Sampling Bias",
          "Defining Measurable Business Metrics and KPIs",
        ],
        practicalActivity:
          "Define an analytical project scope, formulate SMART questions, and draft a business analysis plan.",
      },
      {
        moduleNumber: "MODULE 02",
        title: "Data Preparation, Cleansing & Spreadsheets",
        description:
          "Cleanse raw data, handle anomalies, and structure datasets for downstream querying.",
        topics: [
          "Detecting and Removing Duplicate Records & Missing Values",
          "Data Transformation, String Manipulation & Date Formatting",
          "Advanced Spreadsheet Functions (INDEX/MATCH, XLOOKUP, Nested IFs)",
          "Pivot Tables, Conditional Formatting & Summary Aggregations",
        ],
        practicalActivity:
          "Clean a messy real-world transaction dataset with missing dates, inconsistent strings, and outliers.",
      },
      {
        moduleNumber: "MODULE 03",
        title: "SQL Querying & Relational Database Analysis",
        description:
          "Query multi-table relational databases to answer complex business questions.",
        topics: [
          "SELECT, WHERE, ORDER BY, GROUP BY & HAVING Clauses",
          "INNER JOIN, LEFT JOIN, FULL OUTER JOIN & Cross Joins",
          "Aggregate Functions, Mathematical Operators & String Parsing",
          "Subqueries, Common Table Expressions (CTEs) & Window Functions",
        ],
        practicalActivity:
          "Write multi-table SQL joins and window partition queries to calculate customer retention cohorts.",
      },
      {
        moduleNumber: "MODULE 04",
        title: "Python for Data Wrangling & Exploration",
        description:
          "Use Python libraries to automate data cleaning, aggregation, and statistical exploration.",
        topics: [
          "Python Fundamentals: Data Structures, Lists, Dictionaries & Functions",
          "DataFrames with Pandas: Indexing, Filtering & Merging",
          "NumPy for Numerical Computing & Descriptive Statistics",
          "Handling Null Values, Outlier Detection & Data Type Conversions",
        ],
        practicalActivity:
          "Perform exploratory data analysis (EDA) in Python to identify sales seasonality patterns and correlations.",
      },
      {
        moduleNumber: "MODULE 05",
        title: "Data Visualization & Dashboard Design",
        description:
          "Communicate insights clearly using visual design principles and interactive charts.",
        topics: [
          "Principles of Visual Perception & Chart Selection (Bar, Line, Scatter, Heatmap)",
          "Building Interactive Dashboards in Google Looker Studio",
          "Adding Filter Controls, Date Range Pickers & Drill-Downs",
          "Python Visualization with Matplotlib and Seaborn",
        ],
        practicalActivity:
          "Design an interactive executive sales performance dashboard with real-time KPI scorecards in Looker Studio.",
      },
      {
        moduleNumber: "MODULE 06",
        title: "Data Storytelling, Case Study & Capstone Presentation",
        description:
          "Synthesize analytical findings into high-impact presentations for decision makers.",
        topics: [
          "Structuring a Compelling Data Story for Stakeholders",
          "Creating Executive Briefs & Actionable Recommendations",
          "Portfolio Building & GitHub/Kaggle Documentation",
          "Final Data Analytics Capstone Project Presentation",
        ],
        practicalActivity:
          "Present an end-to-end data analytics capstone study with dataset cleaning, SQL analysis, and dashboard insights.",
      },
    ],
    technologies: [
      "Data Analytics",
      "SQL (PostgreSQL/BigQuery)",
      "Python",
      "Pandas & NumPy",
      "Google Looker Studio",
      "Data Visualization",
      "Statistical Cleansing",
      "Business Intelligence",
    ],
    practicalActivities: [
      {
        title: "Clean Real-World Datasets",
        desc: "Identify corrupted records, fix inconsistent formats, and impute missing values across multi-gigabyte datasets.",
        icon: "CheckCircle",
      },
      {
        title: "Execute Complex SQL Queries",
        desc: "Write multi-table joins, subqueries, and window partition functions to calculate customer metrics.",
        icon: "Database",
      },
      {
        title: "Build Executive Dashboards",
        desc: "Create interactive visual reports with drill-down filters and KPI scorecards in Looker Studio.",
        icon: "BarChart",
      },
      {
        title: "Translate Data to Business Actions",
        desc: "Formulate strategic business recommendations backed by statistically sound exploratory data analysis.",
        icon: "TrendingUp",
      },
    ],
    projects: [
      {
        title: "E-Commerce Customer Behavior & Cohort Analysis",
        subtitle: "SQL & Python Exploratory Study",
        description:
          "Analyze 500,000+ transaction records using SQL and Python to identify high-value customer cohorts, churn factors, and seasonal purchase trends.",
        tools: ["SQL", "Python", "Pandas", "Matplotlib"],
        deliverables: "Comprehensive Jupyter notebook with cohort retention heatmaps and actionable marketing recommendations.",
      },
      {
        title: "Executive Business Intelligence Dashboard",
        subtitle: "Looker Studio Interactive Dashboard",
        description:
          "Design an interactive, multi-page business intelligence dashboard visualizing regional sales performance, inventory turnover, and profitability KPIs.",
        tools: ["Google Looker Studio", "BigQuery SQL", "Data Modeling"],
        deliverables: "Published interactive dashboard with cross-filtering and drill-down capabilities.",
      },
      {
        title: "Operational Efficiency & Supply Chain Optimization",
        subtitle: "Statistical Data Cleansing & Modeling",
        description:
          "Perform root-cause analysis on delivery delays across logistics networks using statistical anomaly detection and correlation matrices.",
        tools: ["Python", "NumPy", "Seaborn", "Spreadsheets"],
        deliverables: "Executive report detailing supply chain bottlenecks and cost-saving optimizations.",
      },
    ],
    outcomes: [
      "Collect, clean, and validate complex datasets using structured data analysis workflows.",
      "Write advanced SQL queries with joins, CTEs, and window functions to extract business insights.",
      "Manipulate and explore datasets programmatically using Python and the Pandas library.",
      "Design interactive, intuitive executive dashboards in Google Looker Studio.",
      "Communicate analytical findings and strategic recommendations effectively to stakeholders.",
    ],
    audience: [
      {
        role: "Students & Graduates",
        desc: "Build in-demand quantitative and visual analytics skills to qualify for junior data analyst roles.",
      },
      {
        role: "Business & Marketing Professionals",
        desc: "Transition from manual spreadsheets to powerful SQL and automated Python analytics.",
      },
      {
        role: "Finance & Operations Associates",
        desc: "Leverage automated reporting and data storytelling to drive strategic company decisions.",
      },
      {
        role: "Career Switchers",
        desc: "Enter the booming data analytics industry with a complete hands-on project portfolio.",
      },
    ],
    careerApplications: [
      "Data Analyst",
      "Business Intelligence Analyst",
      "Junior Data Scientist",
      "Operations Analyst",
      "Marketing Analytics Associate",
    ],
    certificationDetails: {
      title: "InGage Course Certificate of Completion",
      badgeLabel: "DATA ANALYTICS CREDENTIAL",
      description:
        "Earn a verifiable InGage Course Certificate of Completion upon finishing all practical SQL querying milestones, Python data projects, and Looker Studio dashboards.",
      points: [
        "Verifiable digital badge validating practical data analysis and visualization skills",
        "Portfolio proof with GitHub and Looker Studio dashboard project submissions",
        "Discount voucher on official Google Data Analytics certificate exam",
        "Direct connection to InGage corporate data analytics placement drives",
      ],
    },
    faqs: [
      {
        q: "Do I need a mathematics or statistics degree to take this course?",
        a: "No. The course teaches all necessary statistical concepts and formulas practically from the ground up.",
      },
      {
        q: "What software and tools will I learn?",
        a: "You will master SQL, Python (Pandas, NumPy, Matplotlib), Google Looker Studio, and advanced spreadsheet techniques.",
      },
      {
        q: "Will I create real projects to showcase on my resume and LinkedIn?",
        a: "Yes, you will complete 3 full-scale data analytics case studies with clean code, dashboards, and executive insights.",
      },
      {
        q: "What is the duration and format of the course?",
        a: "The course spans 45 hours with live instructor-led sessions, mentor code reviews, and hands-on laboratory exercises.",
      },
      {
        q: "How do I request the syllabus and schedule?",
        a: "Click 'Request Syllabus' to get the full course syllabus and upcoming batch options sent directly to your email.",
      },
    ],
    featured: false,
  },
];

export const coursesList = [...JOB_ROLE_COURSES_LIST, ...GOOGLE_COURSES_LIST];

export function getCourseBySlug(slug) {
  if (!slug) return null;
  const cleanSlug = String(slug).toLowerCase().trim().replace(/^\/+|\/+$/g, "");
  const found = coursesList.find((course) => {
    if (course.id.toLowerCase() === cleanSlug) return true;
    if (course.slug && course.slug.toLowerCase() === cleanSlug) return true;
    if (
      course.slugAliases &&
      course.slugAliases.some((alias) => alias.toLowerCase() === cleanSlug)
    ) {
      return true;
    }
    return false;
  });

  if (found) return found;

  const projectCourse = getProjectBasedCourseBySlug(cleanSlug);
  if (projectCourse) {
    return {
      ...projectCourse,
      name: projectCourse.title,
    };
  }

  return null;
}

export const courseCategories = [
  { key: "ALL", label: "ALL" },
  { key: "CLOUD", label: "CLOUD" },
  { key: "AI & ML", label: "AI & ML" },
  { key: "CYBERSECURITY", label: "CYBERSECURITY" },
  { key: "DATA", label: "DATA" },
];

export const learningPillars = [
  {
    number: "01",
    pillar: "LEARN",
    title: "Vendor-Certified Curriculum",
    description:
      "Access authorized learning pathways and rigorous syllabi calibrated by Google, Oracle, and IBM engineers to teach production-ready skills.",
    points: [
      "Direct alignment with industry certification standards",
      "Instructor-led and self-paced modular formats",
      "Structured concept progressions from foundation to advanced",
    ],
  },
  {
    number: "02",
    pillar: "BUILD",
    title: "Real-World Sandboxes & Labs",
    description:
      "Apply theoretical knowledge immediately in live cloud sandboxes, physical CoE hardware benches, and real industrial simulation environments.",
    points: [
      "5+ hands-on capstone projects per certification track",
      "Zero local setup required with browser-based cloud labs",
      "Guided troubleshooting with senior industry mentors",
    ],
  },
  {
    number: "03",
    pillar: "CERTIFY",
    title: "Globally Recognized Credentials",
    description:
      "Validate your engineering depth with verifiable digital credentials and career certifications that hiring managers actively seek.",
    points: [
      "Official digital badges with verifiable cryptographic links",
      "Up to 50% certification exam fee vouchers for students",
      "Direct integration with InGage campus placement pipelines",
    ],
  },
];

export const enterprisePartnersData = {
  heading: "ENTERPRISE PARTNERS",
  subtitle:
    "Access globally recognized learning programs backed by leading technology organizations.",
  partners: [
    {
      id: "oracle",
      name: "Oracle",
      brand: "ORACLE",
      logo: "/assets/brand/oracle-logo.svg",
      logoText: "ORACLE",
      programCount: "Official Partner",
      description:
        "Comprehensive enterprise curriculum covering Oracle Cloud Infrastructure (OCI), Autonomous Database architecture, and enterprise AI workflows.",
      specializations: [
        "Cloud Infrastructure",
        "Autonomous Database",
        "Enterprise AI",
        "DevOps & Security",
      ],
      accentColor: "red",
    },
    {
      id: "ibm",
      name: "IBM",
      brand: "IBM",
      logo: "/assets/brand/ibm-logo.png",
      logoText: "IBM",
      programCount: "Official Partner",
      description:
        "IBM SkillsBuild digital credentials empowering learners across cloud fundamentals, enterprise cybersecurity defense, and artificial intelligence.",
      specializations: [
        "Cloud & AI",
        "Cybersecurity Defense",
        "Data Fundamentals",
        "Enterprise Systems",
      ],
      accentColor: "blue",
    },
    {
      id: "google",
      name: "Google",
      brand: "GOOGLE",
      logo: "/assets/brand/google-cloud-logo.svg",
      logoText: "Google Cloud",
      programCount: "Authorized Partner",
      description:
        "Official Google Career Certificate programs delivering industry-recognized credentials across Cloud Engineering, Data Analytics, AI, and Cybersecurity.",
      specializations: [
        "Cloud Engineering (GCE)",
        "Generative AI",
        "Data Analytics",
        "AI & Machine Learning",
        "Cybersecurity",
      ],
      accentColor: "green",
    },
    {
      id: "nvidia",
      name: "NVIDIA",
      brand: "NVIDIA",
      logo: "/assets/brand/nvidia-logo.svg",
      logoText: "NVIDIA",
      programCount: "AI & GPU Partner",
      description:
        "Hands-on AI and GPU-accelerated computing curricula focused on deep learning model architecture, computer vision, and industrial simulation.",
      specializations: [
        "Deep Learning",
        "GPU Acceleration",
        "Computer Vision",
        "Industrial Omniverse",
      ],
      accentColor: "emerald",
    },
  ],
};

export const certificationBenefits = [
  {
    id: "credibility",
    title: "Industry Credibility",
    description:
      "Curriculum calibrated and endorsed by premier technology leaders, providing verified proof of production readiness.",
  },
  {
    id: "hands-on",
    title: "Demonstrated Practical Ability",
    description:
      "Complete hands-on lab milestones and build functional capstone projects that demonstrate real engineering capability.",
  },
  {
    id: "shareable",
    title: "Verifiable Digital Badges",
    description:
      "Receive cryptographically signed credentials easy to showcase on your LinkedIn profile, resume, and portfolio.",
  },
  {
    id: "placement",
    title: "Placement Advantage",
    description:
      "Certified students stand out in campus-to-corporate hiring drives with direct validation of technical proficiency.",
  },
];
