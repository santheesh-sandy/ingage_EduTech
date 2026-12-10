import React, { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Award,
  ShieldCheck,
  Cloud,
  Layers,
  Bot,
  BarChart3,
  CheckCircle2,
  Tag,
  Check,
  Zap,
  Flame,
  MonitorPlay,
} from "lucide-react";
import { getCourseBySlug } from "../data/coursesData";
import { getCourseDetailsData } from "../data/courseDetails";
import PricingCard from "../components/PricingCard";
import CourseHeroLanding from "../components/CourseHeroLanding";
import CourseDetailFlow from "../components/CourseDetailFlow/CourseDetailFlow";
import { JOB_ROLE_HERO_DATA, JOB_ROLE_PROGRAM_PATHS, ALL_JOB_ROLE_TRACKS } from "./courseDetailTracks";
import "./CourseDetailPage.css";

const FEE_PAYMENT_URL = "/fee-payment";

// Official Google-Branded Multi-Color SVG Course Logos
export const GoogleCloudOfficialLogo = ({ size = 32, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Google Cloud Official Logo"
  >
    <g transform="translate(3, 4) scale(1.1)">
      <path
        d="M29.5 15.6c-.8-4.4-4.7-7.6-9.3-7.6-3.7 0-6.9 2.1-8.5 5.1-3.9.4-6.8 3.7-6.8 7.6 0 4.2 3.5 7.6 7.6 7.6h16.5c3.5 0 6.4-2.8 6.4-6.4 0-3.3-2.6-6-5.9-6.3z"
        fill="#4285F4"
      />
      <path
        d="M29.5 15.6c-.8-4.4-4.7-7.6-9.3-7.6-2 0-3.9.6-5.3 1.8l5.4 5.4c.4-.1.8-.1 1.3-.1 2.4 0 4.4 2 4.4 4.4 0 .4 0 .8-.1 1.3l3.7 3.7c1.5-1.1 2.4-2.9 2.4-5 0-3.3-2.6-6-5.9-6.3z"
        fill="#EA4335"
      />
      <path
        d="M11.7 13.1c-1.6 3-1.6 6.6 0 9.6l5.6-5.6c-.6-.7-1.1-1.7-1.5-2.7l-4.1-1.3z"
        fill="#FBBC05"
      />
      <path
        d="M11.7 22.7c.9 1.9 2.6 3.2 4.6 3.9l4.5-4.5c-.6-.2-1.3-.5-1.8-1l-7.3 1.6z"
        fill="#34A853"
      />
    </g>
  </svg>
);

export const GoogleCloudFoundationsOfficialLogo = ({ size = 32, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Google Cloud Foundations Official Logo"
  >
    <g transform="translate(6, 1) scale(0.92)">
      <path
        d="M29.5 15.6c-.8-4.4-4.7-7.6-9.3-7.6-3.7 0-6.9 2.1-8.5 5.1-3.9.4-6.8 3.7-6.8 7.6 0 4.2 3.5 7.6 7.6 7.6h16.5c3.5 0 6.4-2.8 6.4-6.4 0-3.3-2.6-6-5.9-6.3z"
        fill="#4285F4"
      />
      <path
        d="M29.5 15.6c-.8-4.4-4.7-7.6-9.3-7.6-2 0-3.9.6-5.3 1.8l5.4 5.4c.4-.1.8-.1 1.3-.1 2.4 0 4.4 2 4.4 4.4 0 .4 0 .8-.1 1.3l3.7 3.7c1.5-1.1 2.4-2.9 2.4-5 0-3.3-2.6-6-5.9-6.3z"
        fill="#EA4335"
      />
      <path
        d="M11.7 13.1c-1.6 3-1.6 6.6 0 9.6l5.6-5.6c-.6-.7-1.1-1.7-1.5-2.7l-4.1-1.3z"
        fill="#FBBC05"
      />
      <path
        d="M11.7 22.7c.9 1.9 2.6 3.2 4.6 3.9l4.5-4.5c-.6-.2-1.3-.5-1.8-1l-7.3 1.6z"
        fill="#34A853"
      />
    </g>
    <rect x="7" y="32" width="34" height="4.5" rx="2.25" fill="#0284C7" />
    <rect x="13" y="38.5" width="22" height="3.5" rx="1.75" fill="#38BDF8" />
  </svg>
);

export const GoogleGeminiOfficialLogo = ({ size = 32, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Google Gemini Official Logo"
  >
    <defs>
      <linearGradient id="geminiGradHero" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E88E5" />
        <stop offset="32%" stopColor="#7C3AED" />
        <stop offset="68%" stopColor="#C026D3" />
        <stop offset="100%" stopColor="#F43F5E" />
      </linearGradient>
      <linearGradient id="geminiAccentGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#818CF8" />
      </linearGradient>
    </defs>
    <path
      d="M24 3C24 14.598 14.598 24 3 24C14.598 24 24 33.402 24 45C24 33.402 33.402 24 45 24C33.402 24 24 14.598 24 3Z"
      fill="url(#geminiGradHero)"
    />
    <path
      d="M37 6C37 10.418 33.418 14 29 14C33.418 14 37 17.582 37 22C37 17.582 40.582 14 45 14C40.582 14 37 10.418 37 6Z"
      fill="url(#geminiAccentGrad)"
      opacity="0.95"
    />
    <circle cx="11" cy="37" r="2.2" fill="#FDE047" />
  </svg>
);

export const GoogleCybersecurityOfficialLogo = ({ size = 32, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Google Cybersecurity Official Logo"
  >
    <path
      d="M24 3L6 10V22.5C6 34.2 13.7 44.8 24 47C34.3 44.8 42 34.2 42 22.5V10L24 3Z"
      fill="#FFFFFF"
      stroke="#10B981"
      strokeWidth="2.5"
    />
    <path d="M24 11V23H35C34.7 18.1 30.7 13.2 24 11Z" fill="#4285F4" />
    <path d="M24 11V23H13C13.3 18.1 17.3 13.2 24 11Z" fill="#EA4335" />
    <path d="M24 23V37.5C29.6 35.8 33.8 30.5 35 23H24Z" fill="#34A853" />
    <path d="M24 23V37.5C18.4 35.8 14.2 30.5 13 23H24Z" fill="#FBBC05" />
    <circle cx="24" cy="23" r="5" fill="#FFFFFF" />
    <path
      d="M21.5 23L23.2 24.7L26.5 21.4"
      stroke="#059669"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const GoogleDataAnalyticsOfficialLogo = ({ size = 32, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Google Data Analytics Official Logo"
  >
    <rect x="5" y="27" width="7" height="15" rx="3.5" fill="#EA4335" />
    <rect x="15" y="19" width="7" height="23" rx="3.5" fill="#FBBC05" />
    <rect x="25" y="12" width="7" height="30" rx="3.5" fill="#34A853" />
    <rect x="35" y="5" width="7" height="37" rx="3.5" fill="#4285F4" />
    <path
      d="M8.5 24L18.5 16L28.5 9L38.5 4"
      stroke="#1E293B"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="38.5" cy="4" r="3.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
  </svg>
);

export const GoogleAIMLOfficialLogo = ({ size = 32, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Google AI Machine Learning Official Logo"
  >
    <circle cx="24" cy="24" r="7" fill="#10B981" />
    <circle cx="10" cy="12" r="4.5" fill="#4285F4" />
    <circle cx="38" cy="12" r="4.5" fill="#EA4335" />
    <circle cx="10" cy="36" r="4.5" fill="#FBBC05" />
    <circle cx="38" cy="36" r="4.5" fill="#34A853" />
    <line x1="13" y1="15" x2="20" y2="21" stroke="#94A3B8" strokeWidth="2" strokeDasharray="2 2" />
    <line x1="35" y1="15" x2="28" y2="21" stroke="#94A3B8" strokeWidth="2" strokeDasharray="2 2" />
    <line x1="13" y1="33" x2="20" y2="27" stroke="#94A3B8" strokeWidth="2" strokeDasharray="2 2" />
    <line x1="35" y1="33" x2="28" y2="27" stroke="#94A3B8" strokeWidth="2" strokeDasharray="2 2" />
  </svg>
);

// 5 Approved Google-Certified Tracks for Horizontal Exploration Strip
export const ALL_GOOGLE_TRACKS = [
  {
    id: "google-cloud-computing-foundation",
    slug: "google-cloud-computing-foundation",
    category: "CLOUD FOUNDATION",
    title: "Google Cloud Computing Foundation (GCCF)",
    highlight: "Core Cloud Concepts • IAM • Storage",
    duration: "6–10 Weeks",
    level: "Beginner",
    image: "/assets/courses/gcp-gccf.jpg",
    accentColor: "#15428f",
  },
  {
    id: "generative-ai",
    slug: "generative-ai",
    category: "GENERATIVE AI",
    title: "Generative AI (GEN AI)",
    highlight: "Gemini APIs • Prompt Chains • RAG",
    duration: "8–12 Weeks",
    level: "Intermediate",
    image: "/assets/courses/gcp-genai.jpg",
    accentColor: "#76b82a",
  },
  {
    id: "google-cyber-security",
    slug: "google-cyber-security",
    category: "CYBER DEFENSE",
    title: "Google Cyber Security",
    highlight: "SOC Operations • SIEM • Threat Labs",
    duration: "8–12 Weeks",
    level: "Intermediate",
    image: "/assets/courses/gcp-cyber.jpg",
    accentColor: "#76b82a",
  },
  {
    id: "google-data-analytics",
    slug: "google-data-analytics",
    category: "DATA SCIENCE",
    title: "Google Data Analytics",
    highlight: "BigQuery • Looker Studio • SQL",
    duration: "8–12 Weeks",
    level: "Beginner / Intermediate",
    image: "/assets/courses/gcp-data.jpg",
    accentColor: "#15428f",
  },
  {
    id: "google-cloud-engineering",
    slug: "google-cloud-engineering",
    category: "CLOUD INFRASTRUCTURE",
    title: "Google Cloud Engineering (GCE)",
    highlight: "GKE • Terraform • VPC Architecture",
    duration: "8–12 Weeks",
    level: "Intermediate / Advanced",
    image: "/assets/courses/gcp-gce.jpg",
    accentColor: "#15428f",
  },
];

// Rich course-specific Hero Data configuration
export const COURSE_HERO_DATA = {
  ...JOB_ROLE_HERO_DATA,
  "google-cloud-engineering": {
    id: "google-cloud-engineering",
    slug: "google-cloud-engineering",
    badges: ["BEGINNER LEVEL", "CLOUD & DEVOPS", "FEATURED"],
    title: "Google Cloud Engineering Program",
    titleParts: {
      primary: "Google Cloud",
      accent: "Engineering Program",
    },
    category: "Cloud & DevOps",
    level: "Beginner",
    duration: "8–12 Weeks",
    description:
      "Build practical cloud engineering skills with Google Cloud, infrastructure, networking, deployment, security, and DevOps.",
    infoItems: [
      { icon: "Clock", label: "8–12 Weeks" },
      { icon: "Cloud", label: "Cloud & DevOps" },
      { icon: "CheckCircle2", label: "Google Cloud Skills" },
      { icon: "Award", label: "Career Ready" },
    ],
    image: "/assets/courses/gcp-gce.jpg",
    stats: {
      rating: "4.8",
      students: "12K+",
      placement: "95%",
    },
    themeColor: "#15428f",
  },
  "google-cloud-computing-foundation": {
    id: "google-cloud-computing-foundation",
    slug: "google-cloud-computing-foundation",
    badges: ["BEGINNER LEVEL", "CLOUD COMPUTING", "HIGH DEMAND"],
    title: "Google Cloud Computing Foundations",
    titleParts: {
      primary: "Google Cloud Computing",
      accent: "Foundations",
    },
    category: "Cloud Computing",
    level: "Beginner",
    duration: "6–10 Weeks",
    description:
      "Learn the fundamentals of cloud computing, Google Cloud services, storage, networking, security, and cloud architecture.",
    infoItems: [
      { icon: "Clock", label: "6–10 Weeks" },
      { icon: "Layers", label: "Cloud Computing" },
      { icon: "CheckCircle2", label: "Guided Cloud Labs" },
      { icon: "Award", label: "Verified Credential" },
    ],
    image: "/assets/courses/gcp-gccf.jpg",
    stats: {
      rating: "4.8",
      students: "16K+",
      placement: "94%",
    },
    themeColor: "#15428f",
  },
  "generative-ai": {
    id: "generative-ai",
    slug: "generative-ai",
    badges: ["INTERMEDIATE", "GENERATIVE AI", "TOP TRENDING"],
    title: "Google Generative AI Program",
    titleParts: {
      primary: "Google Generative",
      accent: "AI Program",
    },
    category: "Generative AI",
    level: "Beginner / Intermediate",
    duration: "6–10 Weeks",
    description:
      "Learn generative AI concepts, prompt engineering, foundation models, AI applications, and practical Google AI tools.",
    infoItems: [
      { icon: "Clock", label: "6–10 Weeks" },
      { icon: "Bot", label: "GenAI & LLMs" },
      { icon: "Cpu", label: "Vertex AI Labs" },
      { icon: "Award", label: "Industry Ready" },
    ],
    image: "/assets/courses/gcp-genai.jpg",
    stats: {
      rating: "4.9",
      students: "22K+",
      placement: "97%",
    },
    themeColor: "#76b82a",
  },
  "google-cyber-security": {
    id: "google-cyber-security",
    slug: "google-cyber-security",
    badges: ["BEGINNER LEVEL", "CYBER SECURITY", "HIGH DEMAND"],
    title: "Google Cyber Security Program",
    titleParts: {
      primary: "Google Cyber",
      accent: "Security Program",
    },
    category: "Cyber Security",
    level: "Beginner",
    duration: "6–10 Weeks",
    description:
      "Build practical cybersecurity skills across security fundamentals, threat detection, cloud security, network protection, and risk management.",
    infoItems: [
      { icon: "Clock", label: "6–10 Weeks" },
      { icon: "ShieldCheck", label: "Cyber Defense" },
      { icon: "CheckCircle2", label: "SOC Simulations" },
      { icon: "Award", label: "Career Ready" },
    ],
    image: "/assets/courses/gcp-cyber.jpg",
    stats: {
      rating: "4.8",
      students: "14K+",
      placement: "95%",
    },
    themeColor: "#76b82a",
  },
  "google-data-analytics": {
    id: "google-data-analytics",
    slug: "google-data-analytics",
    badges: ["BEGINNER LEVEL", "DATA & ANALYTICS", "POPULAR"],
    title: "Google Data Analytics Program",
    titleParts: {
      primary: "Google Data",
      accent: "Analytics Program",
    },
    category: "Data & Analytics",
    level: "Beginner",
    duration: "6–10 Weeks",
    description:
      "Develop practical data analytics skills using data visualization, SQL, spreadsheets, dashboards, and modern analytics tools.",
    infoItems: [
      { icon: "Clock", label: "6–10 Weeks" },
      { icon: "BarChart3", label: "Data & Analytics" },
      { icon: "CheckCircle2", label: "Industry Projects" },
      { icon: "Award", label: "Career Ready" },
    ],
    image: "/assets/courses/gcp-data.jpg",
    stats: {
      rating: "4.9",
      students: "25K+",
      placement: "96%",
    },
    themeColor: "#15428f",
  },
};

function getHeroData(slug, matchedCourse) {
  const cleanSlug = (slug || "").toLowerCase().replace(/^\/+|\/+$/g, "");
  if (cleanSlug && COURSE_HERO_DATA[cleanSlug]) {
    return COURSE_HERO_DATA[cleanSlug];
  }
  // Job Role Based track aliases
  if (cleanSlug.includes("network")) return COURSE_HERO_DATA["network-engineer"];
  if (cleanSlug.includes("game") || cleanSlug.includes("unity") || cleanSlug.includes("unreal")) return COURSE_HERO_DATA["game-development"];
  if (cleanSlug.includes("devops") || cleanSlug.includes("sre")) return COURSE_HERO_DATA["devops-engineer"];
  if (cleanSlug.includes("scientist") || cleanSlug.includes("data-science")) return COURSE_HERO_DATA["data-scientist"];
  if (cleanSlug.includes("testing") || cleanSlug.includes("qa") || cleanSlug.includes("sdet")) return COURSE_HERO_DATA["software-testing-engineer"];
  if (cleanSlug.includes("ai-app") || cleanSlug.includes("ai-application") || cleanSlug.includes("ai-developer")) return COURSE_HERO_DATA["ai-application-developer"];
  if (cleanSlug.includes("master-drive") || cleanSlug.includes("drive") || cleanSlug.includes("placement-drive")) return COURSE_HERO_DATA["master-drive"];
  if (cleanSlug.includes("db-admin") || cleanSlug.includes("dba") || cleanSlug.includes("database-admin")) return COURSE_HERO_DATA["db-administrator"];
  if (cleanSlug.includes("fullstack") || cleanSlug.includes("full-stack")) return COURSE_HERO_DATA["full-stack-developer"];
  if (cleanSlug.includes("iot") || cleanSlug.includes("embedded")) return COURSE_HERO_DATA["iot-embedded-system-developer"];
  if (cleanSlug.includes("analyst") && !cleanSlug.includes("google")) return COURSE_HERO_DATA["data-analyst"];

  // Google Track aliases
  if (cleanSlug.includes("gccf") || cleanSlug.includes("cloud-foundation")) {
    return COURSE_HERO_DATA["google-cloud-computing-foundation"];
  }
  if (cleanSlug.includes("gce") || cleanSlug.includes("cloud-eng")) {
    return COURSE_HERO_DATA["google-cloud-engineering"];
  }
  if (cleanSlug.includes("genai") || cleanSlug.includes("gen-ai") || cleanSlug.includes("generative")) {
    return COURSE_HERO_DATA["generative-ai"];
  }
  if (cleanSlug.includes("cyber")) {
    return COURSE_HERO_DATA["google-cyber-security"];
  }
  if (cleanSlug.includes("data") || cleanSlug.includes("analytics")) {
    return COURSE_HERO_DATA["google-data-analytics"];
  }
  if (matchedCourse?.id && COURSE_HERO_DATA[matchedCourse.id]) {
    return COURSE_HERO_DATA[matchedCourse.id];
  }
  return COURSE_HERO_DATA["google-cloud-engineering"];
}

// Google-specific Programs structured with comprehensive curriculums
export const GOOGLE_PROGRAM_PATHS = [
  {
    id: "google-cloud-engineering",
    slug: "google-cloud-engineering",
    moduleNumber: "PROGRAM 01",
    category: "Cloud Infrastructure",
    name: "Google Cloud Engineering",
    badgeCode: "GCE",
    duration: "8–12 Weeks",
    level: "Beginner / Intermediate",
    icon: GoogleCloudOfficialLogo,
    color: "#15428f",
    bgTint: "rgba(21, 66, 143, 0.08)",
    shortDescription:
      "Master cloud infrastructure, compute, networking, storage, IAM security, Kubernetes, Terraform IaC, and scalable cloud architectures.",
    modules: [
      {
        number: "01",
        title: "Google Cloud Infrastructure",
        desc: "Overview of Google Cloud core services, global network, regions, zones, and enterprise cloud architecture foundations.",
        topics: ["GCP Architecture", "Global Regions", "Resource Hierarchy"],
      },
      {
        number: "02",
        title: "Compute & Virtual Machines",
        desc: "Deploying and managing Compute Engine VMs, custom machine types, autoscaling, load balancing, and instance templates.",
        topics: ["Compute Engine", "Autoscaling VMs", "Instance Groups"],
      },
      {
        number: "03",
        title: "Cloud Networking",
        desc: "Virtual Private Cloud (VPC), subnets, firewall rules, Cloud Router, Cloud NAT, and hybrid interconnectivity.",
        topics: ["VPC & Subnets", "Firewall Rules", "Cloud NAT"],
      },
      {
        number: "04",
        title: "Cloud Storage & Databases",
        desc: "Cloud Storage bucket architectures, Cloud SQL, Cloud Spanner, Firestore, and Bigtable data storage management.",
        topics: ["Cloud Storage", "Cloud SQL", "Spanner & Bigtable"],
      },
      {
        number: "05",
        title: "Identity & Access Management",
        desc: "IAM roles, service accounts, least privilege access policies, resource hierarchy, and Cloud Identity security.",
        topics: ["IAM Roles", "Service Accounts", "Zero Trust"],
      },
      {
        number: "06",
        title: "Kubernetes & Containers",
        desc: "Google Kubernetes Engine (GKE), containerization with Docker, pod lifecycle management, and cluster autoscaling.",
        topics: ["GKE Clusters", "Docker Containers", "Pod Autoscaling"],
      },
      {
        number: "07",
        title: "Serverless & Cloud Run",
        desc: "Cloud Functions, Cloud Run containerized deployments, Eventarc triggers, and serverless application architectures.",
        topics: ["Cloud Functions", "Cloud Run", "Eventarc"],
      },
      {
        number: "08",
        title: "Infrastructure as Code with Terraform",
        desc: "Automating Google Cloud provisioning using Terraform scripts, reusable modules, and state management pipelines.",
        topics: ["Terraform IaC", "Reusable Modules", "State Files"],
      },
      {
        number: "09",
        title: "Monitoring, Logging & Observability",
        desc: "Google Cloud Operations Suite, Cloud Logging, Cloud Monitoring, custom metrics, uptime alerts, and dashboards.",
        topics: ["Operations Suite", "Cloud Monitoring", "Uptime Alerts"],
      },
      {
        number: "10",
        title: "Cloud Architecture & Deployment",
        desc: "Architecting highly available, fault-tolerant, scalable, and cost-optimized enterprise cloud solutions.",
        topics: ["High Availability", "Fault Tolerance", "Cost Control"],
      },
      {
        number: "11",
        title: "Security & Reliability",
        desc: "Implementing encryption, Cloud KMS, security health analytics, backup strategies, and disaster recovery plans.",
        topics: ["Cloud KMS", "Security Health", "Disaster Recovery"],
      },
      {
        number: "12",
        title: "Google Cloud Engineering Capstone",
        desc: "Comprehensive real-world capstone project designing, securing, and deploying an end-to-end cloud infrastructure system.",
        topics: ["End-to-End Project", "Production Deploy", "Capstone Defense"],
        isCapstone: true,
      },
    ],
  },
  {
    id: "google-cloud-computing-foundation",
    slug: "google-cloud-computing-foundation",
    moduleNumber: "PROGRAM 02",
    category: "Cloud Foundations",
    name: "Google Cloud Computing Foundations",
    badgeCode: "GCCF",
    duration: "6–10 Weeks",
    level: "Beginner Level",
    icon: GoogleCloudFoundationsOfficialLogo,
    color: "#15428f",
    bgTint: "rgba(21, 66, 143, 0.08)",
    shortDescription:
      "Understand fundamental cloud concepts, Google Cloud services, resource management, compute, storage, networking, security, and cloud APIs.",
    modules: [
      {
        number: "01",
        title: "Introduction to Cloud Computing",
        desc: "Foundational concepts of cloud computing, deployment models, IaaS, PaaS, SaaS, and total cost of ownership.",
        topics: ["Cloud Models", "IaaS / PaaS / SaaS", "TCO Analysis"],
      },
      {
        number: "02",
        title: "Google Cloud Fundamentals",
        desc: "Overview of Google Cloud console, Cloud Shell, Cloud SDK, and key cloud platform capabilities.",
        topics: ["Cloud Console", "Cloud Shell", "SDK CLI"],
      },
      {
        number: "03",
        title: "Google Cloud Projects & Resource Management",
        desc: "Hierarchy of organizations, folders, projects, resource quotas, and cloud billing management.",
        topics: ["Org Hierarchy", "Project Setup", "Billing Quotas"],
      },
      {
        number: "04",
        title: "Compute Services",
        desc: "Understanding Compute Engine, App Engine, Cloud Run, and selecting the optimal compute model.",
        topics: ["Compute Engine", "App Engine", "Compute Selection"],
      },
      {
        number: "05",
        title: "Storage & Databases",
        desc: "Selecting appropriate storage classes, persistent disks, relational and non-relational database services.",
        topics: ["Storage Classes", "Persistent Disks", "Databases"],
      },
      {
        number: "06",
        title: "Networking Fundamentals",
        desc: "Basics of IP addressing, VPC networks, routes, firewalls, and cloud load balancing principles.",
        topics: ["IP Addressing", "VPC Networks", "Load Balancing"],
      },
      {
        number: "07",
        title: "Security & IAM",
        desc: "Identity and Access Management fundamentals, role assignments, authentication, and security baselines.",
        topics: ["IAM Roles", "Authentication", "Security Baselines"],
      },
      {
        number: "08",
        title: "APIs & Cloud Services",
        desc: "Enabling and integrating Google Cloud APIs, client libraries, and service-to-service communication.",
        topics: ["Cloud APIs", "Client Libraries", "API Gateways"],
      },
      {
        number: "09",
        title: "Monitoring & Logging",
        desc: "Basics of tracking system health, checking logs, and understanding cloud performance metrics.",
        topics: ["Health Tracking", "Cloud Audit Logs", "Metrics"],
      },
      {
        number: "10",
        title: "Data & Analytics Fundamentals",
        desc: "Introduction to BigQuery, Dataflow, Looker Studio, and processing large datasets in the cloud.",
        topics: ["BigQuery Intro", "Dataflow", "Looker Studio"],
      },
      {
        number: "11",
        title: "AI & Machine Learning on Google Cloud",
        desc: "Foundations of AI/ML tools, pre-trained AI APIs, and Google Cloud Vertex AI ecosystem overview.",
        topics: ["Pre-trained APIs", "Vertex AI", "Vision & NLP"],
      },
      {
        number: "12",
        title: "Cloud Computing Foundations Assessment",
        desc: "Comprehensive knowledge check, hands-on lab assessment, and foundational cloud certification prep.",
        topics: ["Final Evaluation", "Hands-on Lab", "Certification Prep"],
        isCapstone: true,
      },
    ],
  },
  {
    id: "generative-ai",
    slug: "generative-ai",
    moduleNumber: "PROGRAM 03",
    category: "Generative AI",
    name: "Generative AI",
    badgeCode: "GEN AI",
    duration: "6–10 Weeks",
    level: "All Levels Welcome",
    icon: GoogleGeminiOfficialLogo,
    color: "#76b82a",
    bgTint: "rgba(118, 184, 42, 0.08)",
    shortDescription:
      "Master large language models, prompt engineering, Gemini APIs, retrieval-augmented generation (RAG), multimodal AI, and AI agent architectures.",
    modules: [
      {
        number: "01",
        title: "Introduction to Generative AI",
        desc: "Core concepts of Gen AI, transformer architectures, diffusion models, and AI landscape evolution.",
        topics: ["Transformer Models", "Diffusion Architectures", "Gen AI Intro"],
      },
      {
        number: "02",
        title: "Large Language Models",
        desc: "Understanding LLM architectures, tokenization, context windows, parameters, and foundational models like Gemini.",
        topics: ["LLM Architectures", "Gemini Models", "Context Windows"],
      },
      {
        number: "03",
        title: "Prompt Engineering",
        desc: "Techniques for few-shot prompting, chain-of-thought, system prompts, delimiters, and hallucination reduction.",
        topics: ["Few-Shot Prompts", "Chain-of-Thought", "Delimiters"],
      },
      {
        number: "04",
        title: "Generative AI APIs",
        desc: "Accessing Google Gemini API, Vertex AI Gen AI Studio, SDKs, parameters, and endpoint integrations.",
        topics: ["Gemini API", "Vertex AI Studio", "SDK Integrations"],
      },
      {
        number: "05",
        title: "Google Cloud AI & Generative AI Services",
        desc: "Exploring Vertex AI Model Garden, fine-tuning options, Model Armor, and enterprise AI infra.",
        topics: ["Model Garden", "Model Armor", "Enterprise Infra"],
      },
      {
        number: "06",
        title: "Responsible AI",
        desc: "Safety filters, bias mitigation, toxicity detection, content watermarking, and ethical AI deployment.",
        topics: ["Safety Filters", "Bias Mitigation", "AI Ethics"],
      },
      {
        number: "07",
        title: "Text Generation & Summarization",
        desc: "Building automated workflows for document summarization, rewriting, translation, and code generation.",
        topics: ["Document Summarization", "Translation", "Code Gen"],
      },
      {
        number: "08",
        title: "Image, Audio & Multimodal AI",
        desc: "Generating and understanding multimodal content with Imagen, speech-to-text, and vision reasoning.",
        topics: ["Imagen Generation", "Speech-to-Text", "Vision Reasoning"],
      },
      {
        number: "09",
        title: "Retrieval-Augmented Generation",
        desc: "Building RAG pipelines with vector databases, embeddings, and grounding with enterprise knowledge.",
        topics: ["Vector DBs", "Embeddings", "Grounding Data"],
      },
      {
        number: "10",
        title: "AI Agents & Tool Use",
        desc: "Creating autonomous AI agents with function calling, tool execution, reasoning loops, and external API hooks.",
        topics: ["Autonomous Agents", "Function Calling", "Tool Use"],
      },
      {
        number: "11",
        title: "Building Generative AI Applications",
        desc: "End-to-end application development using frameworks, memory stores, and full-stack integration.",
        topics: ["Full-Stack AI", "Framework Integration", "Memory Stores"],
      },
      {
        number: "12",
        title: "Generative AI Capstone Project",
        desc: "Building and deploying a production-ready multimodal generative AI agent application.",
        topics: ["Multimodal Agent", "Production Deploy", "Live Portfolio"],
        isCapstone: true,
      },
    ],
  },
  {
    id: "google-cyber-security",
    slug: "google-cyber-security",
    moduleNumber: "PROGRAM 04",
    category: "Cyber Security",
    name: "Google Cyber Security",
    badgeCode: "CYBER",
    duration: "6–10 Weeks",
    level: "Beginner / Intermediate",
    icon: GoogleCybersecurityOfficialLogo,
    color: "#76b82a",
    bgTint: "rgba(118, 184, 42, 0.08)",
    shortDescription:
      "Build practical cybersecurity skills in threat landscape analysis, IAM, network security, cloud security, incident response, and SOC operations.",
    modules: [
      {
        number: "01",
        title: "Cybersecurity Fundamentals",
        desc: "Core principles of confidentiality, integrity, availability, and modern cybersecurity frameworks.",
        topics: ["CIA Triad", "Security Frameworks", "Cyber Foundations"],
      },
      {
        number: "02",
        title: "Security Principles & Threat Landscape",
        desc: "Understanding malware, phishing, ransomware, zero-day exploits, and threat actors.",
        topics: ["Malware Analysis", "Phishing & Ransomware", "Threat Actors"],
      },
      {
        number: "03",
        title: "Identity & Access Management",
        desc: "Zero Trust architecture, multi-factor authentication (MFA), role-based access, and privilege escalation defense.",
        topics: ["Zero Trust", "MFA Authentication", "RBAC Policies"],
      },
      {
        number: "04",
        title: "Network Security",
        desc: "Firewalls, intrusion detection/prevention systems (IDS/IPS), packet analysis, and secure protocols.",
        topics: ["Firewall Rules", "IDS / IPS Systems", "Packet Capture"],
      },
      {
        number: "05",
        title: "Cloud Security",
        desc: "Google Cloud security model, Shared Responsibility Model, VPC Service Controls, and Cloud Armor.",
        topics: ["GCP Security", "Shared Responsibility", "Cloud Armor"],
      },
      {
        number: "06",
        title: "Security Monitoring & Logging",
        desc: "Configuring SIEM solutions, Cloud Audit Logs, aggregating events, and log retention policies.",
        topics: ["SIEM Setup", "Cloud Audit Logs", "Event Aggregation"],
      },
      {
        number: "07",
        title: "Threat Detection & Incident Response",
        desc: "Security Operations Center (SOC) workflows, triage, playbooks, containment, and forensic analysis.",
        topics: ["SOC Workflows", "Incident Response", "Digital Forensics"],
      },
      {
        number: "08",
        title: "Vulnerability Management",
        desc: "Vulnerability scanning, CVE assessment, patch management, and automated remediation pipelines.",
        topics: ["Vulnerability Scans", "CVE Management", "Patch Automation"],
      },
      {
        number: "09",
        title: "Data Protection & Encryption",
        desc: "Data at rest and in transit encryption, Cloud KMS, DLP (Data Loss Prevention), and privacy standards.",
        topics: ["Data Encryption", "Cloud KMS", "DLP Policies"],
      },
      {
        number: "10",
        title: "Security Operations",
        desc: "Operating in a Security Operations Center, alert prioritization, investigation, and threat hunting.",
        topics: ["SOC Tier 1/2 Ops", "Alert Triage", "Threat Hunting"],
      },
      {
        number: "11",
        title: "Security Automation",
        desc: "Automating incident response workflows with SOAR, security scripts, and automated alerts.",
        topics: ["SOAR Automation", "Security Scripting", "Alert Bots"],
      },
      {
        number: "12",
        title: "Cybersecurity Capstone",
        desc: "Hands-on SOC simulation defending enterprise cloud infrastructure against multi-vector cyber attacks.",
        topics: ["SOC Defense Simulation", "Incident Report", "Capstone Project"],
        isCapstone: true,
      },
    ],
  },
  {
    id: "google-data-analytics",
    slug: "google-data-analytics",
    moduleNumber: "PROGRAM 05",
    category: "Data Analytics",
    name: "Google Data Analytics",
    badgeCode: "ANALYTICS",
    duration: "6–10 Weeks",
    level: "Beginner / Intermediate",
    icon: GoogleDataAnalyticsOfficialLogo,
    color: "#15428f",
    bgTint: "rgba(21, 66, 143, 0.08)",
    shortDescription:
      "Develop data analytics mastery across spreadsheets, SQL querying, data cleaning, exploratory analysis, Looker dashboards, and BigQuery analytics.",
    modules: [
      {
        number: "01",
        title: "Introduction to Data Analytics",
        desc: "Understanding the data analysis lifecycle: ask, prepare, process, analyze, share, and act.",
        topics: ["Data Lifecycle", "Ask / Prepare / Analyze", "Business Scenarios"],
      },
      {
        number: "02",
        title: "Data Collection & Data Types",
        desc: "Primary and secondary data sources, data formats, structured vs. unstructured data, and data ethics.",
        topics: ["Data Collection", "Structured / Unstructured", "Data Ethics"],
      },
      {
        number: "03",
        title: "Spreadsheets for Data Analysis",
        desc: "Advanced Google Sheets/Excel formulas, pivot tables, VLOOKUP/XLOOKUP, and conditional formatting.",
        topics: ["Google Sheets", "Pivot Tables", "Advanced VLOOKUP"],
      },
      {
        number: "04",
        title: "SQL Fundamentals",
        desc: "Querying relational databases with SQL: SELECT, WHERE, JOIN, GROUP BY, aggregates, and subqueries.",
        topics: ["SQL Queries", "JOINs & Aggregates", "Subqueries"],
      },
      {
        number: "05",
        title: "Data Cleaning & Preparation",
        desc: "Identifying nulls, removing duplicates, transforming data types, and standardizing raw datasets.",
        topics: ["Null Handling", "Deduplication", "Data Formatting"],
      },
      {
        number: "06",
        title: "Exploratory Data Analysis",
        desc: "Identifying patterns, correlations, trends, outliers, and deriving preliminary business hypotheses.",
        topics: ["Correlation & Trends", "Outlier Detection", "Hypotheses"],
      },
      {
        number: "07",
        title: "Statistics for Data Analytics",
        desc: "Descriptive and inferential statistics, mean, median, standard deviation, probability, and hypothesis testing.",
        topics: ["Descriptive Stats", "Standard Deviation", "Probability"],
      },
      {
        number: "08",
        title: "Data Visualization",
        desc: "Principles of effective chart design, color theory, chart selection, and visual storytelling.",
        topics: ["Chart Selection", "Color Theory", "Visual Storytelling"],
      },
      {
        number: "09",
        title: "Dashboards & Reporting",
        desc: "Building interactive dashboards in Looker Studio and Power BI with filters and live metrics.",
        topics: ["Looker Studio", "Interactive Filters", "Executive KPIs"],
      },
      {
        number: "10",
        title: "BigQuery & Cloud Data Analytics",
        desc: "Managing petabyte-scale datasets in Google BigQuery, partitioning, clustering, and cloud SQL analysis.",
        topics: ["Google BigQuery", "Partitioning & Clustering", "Cloud SQL"],
      },
      {
        number: "11",
        title: "Data Storytelling & Business Insights",
        desc: "Translating complex data insights into actionable business recommendations and executive presentations.",
        topics: ["Insights Presentation", "Executive Briefing", "Data Storytelling"],
      },
      {
        number: "12",
        title: "Data Analytics Capstone Project",
        desc: "End-to-end data analysis portfolio project from raw dataset cleansing to executive dashboard and presentation.",
        topics: ["Complete Case Study", "Dashboard Deploy", "Portfolio Review"],
        isCapstone: true,
      },
    ],
  },
];

// All Programs combined for dynamic routing & lookup
export const PROGRAM_PATHS = [
  ...JOB_ROLE_PROGRAM_PATHS,
  ...GOOGLE_PROGRAM_PATHS,
];

export default function CourseDetailPage({ slug, onNavigate }) {
  // Identify the selected course if any matches slug, default to Google Cloud Engineering Program
  const matchedCourse = slug ? getCourseBySlug(slug) : null;
  const isJobRoleTrack = JOB_ROLE_PROGRAM_PATHS.some(
    (p) => p.slug === slug || (matchedCourse && p.id === matchedCourse.id)
  );
  const activeProgramList = isJobRoleTrack ? JOB_ROLE_PROGRAM_PATHS : GOOGLE_PROGRAM_PATHS;

  const currentProgram =
    PROGRAM_PATHS.find((p) => p.slug === slug || (matchedCourse && p.id === matchedCourse.id)) ||
    activeProgramList[0];

  const heroData = getHeroData(slug, matchedCourse);

  // Dedicated interactive program detail view state
  const [activeProgramView, setActiveProgramView] = useState(() => {
    const found = PROGRAM_PATHS.find(
      (p) => p.slug === slug || (matchedCourse && p.id === matchedCourse.id)
    );
    return found ? found.id : null;
  });

  // Keep activeProgramView synced if slug changes
  useEffect(() => {
    const found = PROGRAM_PATHS.find(
      (p) => p.slug === slug || (matchedCourse && p.id === matchedCourse.id)
    );
    if (found) {
      setActiveProgramView(found.id);
    }
  }, [slug]);

  // Pricing setup: Original ₹2,499 -> Discounted Offer ₹499
  const BASE_PRICE = 499;
  const ORIGINAL_PRICE = 2499;

  const tracksScrollRef = useRef(null);

  const scrollTracks = (direction) => {
    if (tracksScrollRef.current) {
      const scrollAmount = direction === "left" ? -340 : 340;
      tracksScrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Coupon state
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState({ text: "", isError: false });

  const currentPrice = appliedDiscount > 0
    ? Math.max(0, BASE_PRICE - appliedDiscount)
    : BASE_PRICE;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [slug]);

  const navigateTo = (path) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.pathname = path;
    }
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const cleanCode = couponCode.trim().toUpperCase();
    if (!cleanCode) {
      setAppliedDiscount(0);
      setCouponMessage({ text: "Please enter a coupon code", isError: true });
      return;
    }

    if (cleanCode === "INGAGEEDUTECH") {
      setAppliedDiscount(100);
      setCouponMessage({
        text: "Coupon applied: ₹100 instant discount active!",
        isError: false,
      });
    } else {
      setAppliedDiscount(0);
      setCouponMessage({
        text: "Invalid coupon code. Please try again.",
        isError: true,
      });
    }
  };

  const handleEnrollNow = () => {
    navigateTo("/apply");
  };

  // "Sign Up to Continue": sign up / log in, then Registration & payment (QR) with this course picked
  const handleLoginRedirect = () => {
    const title = (PROGRAM_PATHS.find((p) => p.id === activeProgramView) || {}).name || heroData?.title || "";
    try {
      sessionStorage.setItem("lms-regn", title);
    } catch {
      /* storage blocked */
    }
    if (onNavigate) {
      onNavigate(FEE_PAYMENT_URL);
    } else {
      window.location.assign(FEE_PAYMENT_URL);
    }
  };

  const handleExploreProgram = (prog) => {
    setActiveProgramView(prog.id);
    const el = document.getElementById("curriculum-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const selectedProgramDetail = PROGRAM_PATHS.find((p) => p.id === activeProgramView);

  const activeCourseDetailData = getCourseDetailsData(
    activeProgramView || slug,
    matchedCourse
  );

  return (
    <div className="course-landing-page">
      {/* 1. Breadcrumb Bar */}
      <div className="course-landing-breadcrumb-bar">
        <div className="course-landing-container">
          <div className="breadcrumb-nav-wrapper">
            <button
              type="button"
              className="breadcrumb-back-btn"
              onClick={() => navigateTo("/google-courses")}
              aria-label="Back to all courses"
            >
              <ArrowLeft size={16} />
              <span>Back to All Courses</span>
            </button>

            <nav aria-label="Breadcrumb" className="breadcrumb-trail">
              <span
                className="breadcrumb-link"
                onClick={() => navigateTo("/")}
                role="button"
                tabIndex={0}
              >
                Home
              </span>
              <span className="breadcrumb-divider">/</span>
              <span
                className="breadcrumb-link"
                onClick={() => navigateTo("/courses")}
                role="button"
                tabIndex={0}
              >
                Courses
              </span>
              <span className="breadcrumb-divider">/</span>
              <span className="breadcrumb-current-page" aria-current="page">
                {selectedProgramDetail ? selectedProgramDetail.name : heroData.title}
              </span>
            </nav>
          </div>
        </div>
      </div>

      {/* 2. Full-Width Course Landing Hero Section (Two-Column Desktop: Left Info + Right Image with Stats) */}
      <CourseHeroLanding
        courseData={heroData}
        onSignUp={handleLoginRedirect}
        onPreviewCurriculum={() => {
          const el = document.getElementById("curriculum-section");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      />

      {/* 3. Main Page Layout (Curriculum Modules & Sticky Pricing Card) */}
      <div className="course-landing-main-section">
        <div className="course-landing-container">
          <div className="course-landing-grid page-layout">
            {/* LEFT COLUMN: Main Program Content & Learning Paths */}
            <main className="course-landing-left-col main-content">
              {/* Programs & Learning Paths Section */}
              <div className="programs-curriculum-section" id="curriculum-section">
                
                {selectedProgramDetail ? (
                  /* ==========================================================
                     DEDICATED PROGRAM DETAIL VIEW (12 COURSE-SPECIFIC MODULES)
                     ========================================================== */
                  <div className="program-detail-dedicated-container">
                    {/* Top Detail Navigation Header */}
                    <div className="program-detail-header-bar">
                      <div className="program-detail-pills-row">
                        <span
                          className="module-badge-pill"
                          style={{
                            color: selectedProgramDetail.color,
                            backgroundColor: selectedProgramDetail.bgTint,
                            borderColor: selectedProgramDetail.color + "33",
                          }}
                        >
                          {selectedProgramDetail.badgeCode}
                        </span>
                        <span className="module-category-pill">
                          {selectedProgramDetail.category}
                        </span>
                        <span className="program-total-modules-pill">
                          12 Modules
                        </span>
                      </div>
                    </div>

                    {/* Continuous Infinite Feature Chips Marquee Strip Above Modules */}
                    <div className="spotlight-highlights-marquee-wrapper modules-top-marquee" aria-label="Program Highlights">
                      <div className="spotlight-highlights-marquee-track">
                        {[
                          {
                            icon: <CheckCircle2 size={15} />,
                            iconClass: "icon-blue",
                            chipClass: "chip-modules",
                            title: "12 Structured Modules",
                            subtitle: "Step-by-step roadmap",
                          },
                          {
                            icon: <Zap size={15} />,
                            iconClass: "icon-emerald",
                            chipClass: "chip-labs",
                            title: "100% Practical Labs",
                            subtitle: "Real cloud console",
                          },
                          {
                            icon: <Award size={15} />,
                            iconClass: "icon-purple",
                            chipClass: "chip-cert",
                            title: "Verifiable Certificate",
                            subtitle: "Career recognition",
                          },
                          {
                            icon: <Layers size={15} />,
                            iconClass: "icon-amber",
                            chipClass: "chip-capstone",
                            title: "Capstone Included",
                            subtitle: "Real-world project",
                          },
                          // Duplicate for seamless infinite loop
                          {
                            icon: <CheckCircle2 size={15} />,
                            iconClass: "icon-blue",
                            chipClass: "chip-modules",
                            title: "12 Structured Modules",
                            subtitle: "Step-by-step roadmap",
                          },
                          {
                            icon: <Zap size={15} />,
                            iconClass: "icon-emerald",
                            chipClass: "chip-labs",
                            title: "100% Practical Labs",
                            subtitle: "Real cloud console",
                          },
                          {
                            icon: <Award size={15} />,
                            iconClass: "icon-purple",
                            chipClass: "chip-cert",
                            title: "Verifiable Certificate",
                            subtitle: "Career recognition",
                          },
                          {
                            icon: <Layers size={15} />,
                            iconClass: "icon-amber",
                            chipClass: "chip-capstone",
                            title: "Capstone Included",
                            subtitle: "Real-world project",
                          },
                          // Triplicate for wider screens
                          {
                            icon: <CheckCircle2 size={15} />,
                            iconClass: "icon-blue",
                            chipClass: "chip-modules",
                            title: "12 Structured Modules",
                            subtitle: "Step-by-step roadmap",
                          },
                          {
                            icon: <Zap size={15} />,
                            iconClass: "icon-emerald",
                            chipClass: "chip-labs",
                            title: "100% Practical Labs",
                            subtitle: "Real cloud console",
                          },
                          {
                            icon: <Award size={15} />,
                            iconClass: "icon-purple",
                            chipClass: "chip-cert",
                            title: "Verifiable Certificate",
                            subtitle: "Career recognition",
                          },
                          {
                            icon: <Layers size={15} />,
                            iconClass: "icon-amber",
                            chipClass: "chip-capstone",
                            title: "Capstone Included",
                            subtitle: "Real-world project",
                          },
                        ].map((chip, idx) => (
                          <div key={idx} className={`spotlight-feature-chip ${chip.chipClass}`}>
                            <div className={`feature-chip-icon-box ${chip.iconClass}`}>
                              {chip.icon}
                            </div>
                            <div className="feature-chip-text-col">
                              <span className="feature-chip-title">{chip.title}</span>
                              <span className="feature-chip-subtitle">{chip.subtitle}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 12 Dedicated Course-Specific Modules List */}
                    <div className="dedicated-modules-grid">
                      {selectedProgramDetail.modules.map((mod) => (
                        <div
                          key={mod.number}
                          className={`dedicated-module-card ${mod.isCapstone ? "capstone-card" : ""}`}
                          style={{
                            "--card-theme-color": selectedProgramDetail.color,
                          }}
                        >
                          {/* Left Number Pillar */}
                          <div
                            className="dedicated-module-pillar"
                            style={{
                              backgroundColor: selectedProgramDetail.bgTint,
                              borderColor: `${selectedProgramDetail.color}25`,
                            }}
                          >
                            <span className="module-pillar-label" style={{ color: selectedProgramDetail.color }}>
                              MODULE
                            </span>
                            <span className="module-pillar-num" style={{ color: selectedProgramDetail.color }}>
                              {mod.number}
                            </span>
                          </div>

                          {/* Right Content */}
                          <div className="dedicated-module-content">
                            <div className="dedicated-module-header">
                              <h3 className="dedicated-module-title">
                                {mod.title}
                              </h3>

                              {mod.isCapstone ? (
                                <span className="module-capstone-tag">
                                  <Award size={13} />
                                  Capstone Project &amp; Assessment
                                </span>
                              ) : (
                                <span className="module-hands-on-tag">
                                  <CheckCircle2 size={13} className="tag-check-icon" />
                                  Hands-on Labs &amp; Exercises
                                </span>
                              )}
                            </div>

                            <p className="dedicated-module-desc">{mod.desc}</p>

                            {/* Topic Chips */}
                            {mod.topics && (
                              <div className="module-topic-pills-row">
                                {mod.topics.map((t, idx) => (
                                  <span key={idx} className="module-topic-pill">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* ==========================================================
                     5 PROGRAMS OVERVIEW CARDS LIST
                     ========================================================== */
                  <>
                    <div className="curriculum-header">
                      <div className="curriculum-title-row">
                        <h2 className="curriculum-title">Programs &amp; Learning Paths</h2>
                        <span className="programs-count-badge">
                          {isJobRoleTrack ? "11 Tracks" : "5 Programs"}
                        </span>
                      </div>
                      <p className="curriculum-subtitle">
                        {isJobRoleTrack
                          ? "Explore our industry-aligned Job Role learning paths designed to build job-ready professional engineering capabilities."
                          : "Explore the complete Google-focused learning journey designed to build practical technology skills."}
                      </p>
                    </div>

                    <div className="program-cards-list">
                      {activeProgramList.map((prog) => {
                        const IconComponent = prog.icon;
                        const isCurrent = currentProgram.id === prog.id;

                        return (
                          <div
                            key={prog.id}
                            className={`program-module-card ${isCurrent ? "active-program" : ""}`}
                            onClick={() => handleExploreProgram(prog)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                handleExploreProgram(prog);
                              }
                            }}
                          >
                            {/* Left: Icon Cluster */}
                            <div
                              className="program-icon-wrapper"
                              style={{
                                borderColor: `${prog.color}30`,
                              }}
                            >
                              <IconComponent size={26} />
                            </div>

                            {/* Center: Logical Text Alignment Stack */}
                            <div className="program-header-center">
                              {/* Module Eyebrow Row */}
                              <div className="program-eyebrow-row">
                                <span className="module-badge-pill" style={{ color: prog.color }}>
                                  {prog.moduleNumber}
                                </span>
                                <span className="module-category-pill">{prog.category}</span>
                                {isCurrent && (
                                  <span className="current-track-badge">
                                    <span className="live-pulse-dot" />
                                    CURRENT TRACK
                                  </span>
                                )}
                              </div>

                              {/* Program Title */}
                              <h3 className="program-name">{prog.name}</h3>

                              {/* Program Short Description */}
                              <p className="program-short-desc">{prog.shortDescription}</p>
                            </div>

                            {/* Right: Clean Action Button */}
                            <div className="program-header-actions">
                              <button
                                type="button"
                                className="btn-explore-program"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleExploreProgram(prog);
                                }}
                              >
                                <span>Explore Program</span>
                                <ArrowRight size={14} className="explore-arrow" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </main>

            {/* RIGHT COLUMN: Sticky Pricing & Enrollment Sidebar */}
            <aside className="course-landing-right-col pricing-sidebar">
              <PricingCard
                currentPrice={currentPrice}
                originalPrice={ORIGINAL_PRICE}
                couponCode={couponCode}
                setCouponCode={setCouponCode}
                handleApplyCoupon={handleApplyCoupon}
                couponMessage={couponMessage}
                onEnrollNow={handleLoginRedirect}
                courseSlug={slug || matchedCourse?.id || currentProgram?.slug}
              />
            </aside>
          </div>
        </div>
      </div>

      {/* =====================================================================
          NEW 8-STAGE INFORMATIVE COURSE DETAIL CONTENT FLOW
          (Modules, Skills, Outcomes, Projects, Career Flow, Roles, Hiring, Recs)
          ===================================================================== */}
      <CourseDetailFlow
        courseData={activeCourseDetailData}
        onEnrollClick={handleEnrollNow}
        onCourseNavigate={(path) => navigateTo(path)}
      />

      {/* 3. Explore Other Tracks Horizontal Strip (Job Role Tracks or Google Certified Tracks) */}
      <section className="explore-other-tracks-section">
        <div className="course-landing-container">
          <div className="explore-tracks-header">
            <h2 className="explore-tracks-title">
              {isJobRoleTrack ? (
                <>
                  Explore Other <span className="highlight-blue">Job Role Based Tracks</span>
                </>
              ) : (
                <>
                  Explore Other <span className="highlight-blue">Google–Certified Tracks</span>
                </>
              )}
            </h2>
            <button
              type="button"
              className="explore-tracks-view-all"
              onClick={() => navigateTo("/courses")}
              aria-label={isJobRoleTrack ? "View all 11 job role tracks" : "View all 5 Google tracks"}
            >
              <span>{isJobRoleTrack ? "View All 11 Tracks" : "View All 5 Tracks"}</span>
              <ArrowRight size={15} className="view-all-arrow" />
            </button>
          </div>

          <div className="explore-tracks-carousel-container">
            {/* Left Nav Button */}
            <button
              type="button"
              className="explore-tracks-nav-btn prev-btn"
              onClick={() => scrollTracks("left")}
              aria-label="Previous track"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Scrollable Tracks Cards List */}
            <div className="explore-tracks-strip" ref={tracksScrollRef}>
              {(isJobRoleTrack ? ALL_JOB_ROLE_TRACKS : ALL_GOOGLE_TRACKS).map((track) => {
                const isCurrent =
                  currentProgram.id === track.id ||
                  currentProgram.slug === track.slug ||
                  slug === track.slug ||
                  matchedCourse?.id === track.id;

                return (
                  <div
                    key={track.id}
                    className={`explore-track-card ${isCurrent ? "active-track-card" : ""}`}
                    onClick={() => navigateTo(`/courses/${track.slug}`)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        navigateTo(`/courses/${track.slug}`);
                      }
                    }}
                  >
                    {/* Card Media Header Thumbnail Banner with Overlay & Badges */}
                    <div className="explore-track-thumb-wrapper">
                      <img
                        src={track.image}
                        alt={track.title}
                        className="explore-track-thumb-img"
                        decoding="async"
                        width="320"
                        height="160"
                        onError={(e) => {
                          e.target.src = "/assets/courses/gcp-gce.jpg";
                        }}
                      />
                      <div className="explore-track-thumb-overlay" />

                      {/* Overlaid Category & Status Badges */}
                      <div className="explore-track-thumb-top">
                        <span className="explore-track-category-pill">{track.category}</span>
                        {isCurrent ? (
                          <span className="explore-track-active-pill">CURRENT</span>
                        ) : (
                          <span className="explore-track-duration-pill">{track.duration || "8–12 Weeks"}</span>
                        )}
                      </div>
                    </div>

                    {/* Card Content Info Body */}
                    <div className="explore-track-info-content">
                      <div className="explore-track-meta-row">
                        <span className="explore-track-verified-chip">
                          <ShieldCheck size={12} aria-hidden="true" />
                          <span>{isJobRoleTrack ? "Job Role Aligned" : "Google Certified"}</span>
                        </span>
                        <span className="explore-track-level-chip">{track.level || "Beginner"}</span>
                      </div>

                      <h4 className="explore-track-heading" title={track.title}>
                        {track.title}
                      </h4>

                      {/* Footer Link / Action Button */}
                      <div className="explore-track-footer">
                        <span className="explore-track-cta-link">
                          {isCurrent ? "Viewing Track" : "Explore Track"}
                        </span>
                        <div className="explore-track-action-circle" aria-hidden="true">
                          <ArrowRight size={14} className="explore-track-arrow-icon" />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Nav Button */}
            <button
              type="button"
              className="explore-tracks-nav-btn next-btn"
              onClick={() => scrollTracks("right")}
              aria-label="Next track"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
