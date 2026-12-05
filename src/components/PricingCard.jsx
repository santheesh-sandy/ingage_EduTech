import React, { useState } from "react";
import {
  ArrowRight,
  Tag,
  Clock,
  ShieldCheck,
  Award,
  Cloud,
  Flame,
} from "lucide-react";
import "./PricingCard.css";
import { PORTAL_LOGIN_URL } from "../config/site";

import { getCourseBySlug } from "../data/coursesData";

// Dynamic metadata mapping for each course track
const COURSE_ENROLLMENT_DATA = {
  // --- Job Role Based Courses ---
  "network-engineer": {
    eyebrow: "NETWORK INFRASTRUCTURE",
    titleLine1: "Network",
    titleLine2: "Engineering",
    fullTitle: "Network Engineering Program",
    supportingLabel: "Cisco & GNS3 • Guided Labs",
    duration: "6–10 Weeks",
  },
  "game-development": {
    eyebrow: "GAME DEV & 3D",
    titleLine1: "Game",
    titleLine2: "Development",
    fullTitle: "Game Development Program",
    supportingLabel: "Unity & Unreal 5 • Studio Labs",
    duration: "8–12 Weeks",
  },
  "devops-engineer": {
    eyebrow: "DEVOPS & CLOUD",
    titleLine1: "DevOps",
    titleLine2: "Engineering",
    fullTitle: "DevOps Engineering Program",
    supportingLabel: "Docker & Kubernetes • CI/CD Labs",
    duration: "8–12 Weeks",
  },
  "data-scientist": {
    eyebrow: "DATA SCIENCE & AI",
    titleLine1: "Data Science &",
    titleLine2: "Machine Learning",
    fullTitle: "Data Science & Machine Learning Program",
    supportingLabel: "Python & PyTorch • Guided Labs",
    duration: "8–12 Weeks",
  },
  "software-testing-engineer": {
    eyebrow: "QA & AUTOMATION",
    titleLine1: "Software Testing",
    titleLine2: "& QA Automation",
    fullTitle: "Software Testing & QA Automation Program",
    supportingLabel: "Selenium & Playwright • Test Labs",
    duration: "6–10 Weeks",
  },
  "ai-application-developer": {
    eyebrow: "GENAI & LLM APPS",
    titleLine1: "AI Application",
    titleLine2: "Developer",
    fullTitle: "AI Application Developer Program",
    supportingLabel: "LangChain & RAG • AI Sandboxes",
    duration: "8–12 Weeks",
  },
  "master-drive": {
    eyebrow: "CAREER ACCELERATOR",
    titleLine1: "Master Drive",
    titleLine2: "Acceleration",
    fullTitle: "Master Drive Career Acceleration Program",
    supportingLabel: "150+ DSA & System Design • Mock Drives",
    duration: "8–12 Weeks",
  },
  "data-analyst": {
    eyebrow: "DATA ANALYTICS & BI",
    titleLine1: "Data Analyst &",
    titleLine2: "Business Intelligence",
    fullTitle: "Data Analyst & Business Intelligence Program",
    supportingLabel: "SQL & Power BI • Dashboard Labs",
    duration: "6–10 Weeks",
  },
  "db-administrator": {
    eyebrow: "DATABASE ADMIN",
    titleLine1: "Database",
    titleLine2: "Administration",
    fullTitle: "Database Administration (DBA) Program",
    supportingLabel: "PostgreSQL & MySQL • HA Cluster Labs",
    duration: "6–10 Weeks",
  },
  "full-stack-developer": {
    eyebrow: "FULL STACK WEB",
    titleLine1: "Full Stack Web",
    titleLine2: "Development",
    fullTitle: "Full Stack Web Development Program",
    supportingLabel: "React & Node.js • Live SaaS Deployments",
    duration: "8–12 Weeks",
  },
  "iot-embedded-system-developer": {
    eyebrow: "EMBEDDED & IOT",
    titleLine1: "IoT & Embedded",
    titleLine2: "Systems",
    fullTitle: "IoT & Embedded System Development Program",
    supportingLabel: "ESP32 & FreeRTOS • Cloud IoT Labs",
    duration: "8–12 Weeks",
  },

  // --- Google Certified Tracks ---
  "google-cloud-computing-foundation": {
    eyebrow: "GOOGLE CLOUD",
    titleLine1: "Cloud Computing",
    titleLine2: "Foundations",
    fullTitle: "Cloud Computing Foundations",
    supportingLabel: "Beginner Friendly • Guided Labs",
    duration: "6–10 Weeks",
  },
  "generative-ai": {
    eyebrow: "GOOGLE CLOUD",
    titleLine1: "Generative AI",
    titleLine2: "Professional",
    fullTitle: "Generative AI Program",
    supportingLabel: "Vertex AI & LLMs • Guided Labs",
    duration: "6–10 Weeks",
  },
  "google-cyber-security": {
    eyebrow: "GOOGLE CLOUD",
    titleLine1: "Cyber Security",
    titleLine2: "Professional",
    fullTitle: "Google Cyber Security Program",
    supportingLabel: "SOC Defense • Guided Labs",
    duration: "6–10 Weeks",
  },
  "google-data-analytics": {
    eyebrow: "GOOGLE CLOUD",
    titleLine1: "Data Analytics",
    titleLine2: "Professional",
    fullTitle: "Google Data Analytics Program",
    supportingLabel: "BigQuery • Guided Labs",
    duration: "6–10 Weeks",
  },
  "google-cloud-engineering": {
    eyebrow: "GOOGLE CLOUD",
    titleLine1: "Cloud Engineering",
    titleLine2: "(GCE Track)",
    fullTitle: "Google Cloud Engineering Program",
    supportingLabel: "Kubernetes & IaC • Guided Labs",
    duration: "8–12 Weeks",
  },
};

// 3 Key Program Benefits
const PROGRAM_BENEFITS = [
  {
    icon: ShieldCheck,
    theme: "green",
    title: "Full access to program content",
    desc: "All practical course modules, labs & exercises",
  },
  {
    icon: Award,
    theme: "purple",
    title: "Certificate of completion",
    desc: "Verifiable InGage digital credential",
  },
  {
    icon: Cloud,
    theme: "blue",
    title: "Secure checkout",
    desc: "Instant access via UPI, Cards, NetBanking",
  },
];

function resolveCourseConfig(courseSlug) {
  const clean = (courseSlug || "").toLowerCase().replace(/^\/+|\/+$/g, "");
  if (clean && COURSE_ENROLLMENT_DATA[clean]) {
    return COURSE_ENROLLMENT_DATA[clean];
  }

  // Job Role track keyword checks
  if (clean.includes("network")) return COURSE_ENROLLMENT_DATA["network-engineer"];
  if (clean.includes("game") || clean.includes("unity") || clean.includes("unreal")) return COURSE_ENROLLMENT_DATA["game-development"];
  if (clean.includes("devops") || clean.includes("sre")) return COURSE_ENROLLMENT_DATA["devops-engineer"];
  if (clean.includes("scientist") || clean.includes("data-science")) return COURSE_ENROLLMENT_DATA["data-scientist"];
  if (clean.includes("testing") || clean.includes("qa") || clean.includes("sdet")) return COURSE_ENROLLMENT_DATA["software-testing-engineer"];
  if (clean.includes("ai-app") || clean.includes("ai-application") || clean.includes("ai-developer")) return COURSE_ENROLLMENT_DATA["ai-application-developer"];
  if (clean.includes("master-drive") || clean.includes("drive") || clean.includes("placement-drive")) return COURSE_ENROLLMENT_DATA["master-drive"];
  if (clean.includes("db-admin") || clean.includes("dba") || clean.includes("database-admin")) return COURSE_ENROLLMENT_DATA["db-administrator"];
  if (clean.includes("fullstack") || clean.includes("full-stack")) return COURSE_ENROLLMENT_DATA["full-stack-developer"];
  if (clean.includes("iot") || clean.includes("embedded")) return COURSE_ENROLLMENT_DATA["iot-embedded-system-developer"];
  if (clean.includes("analyst") && !clean.includes("google")) return COURSE_ENROLLMENT_DATA["data-analyst"];

  // Google course keyword checks
  if (clean.includes("gccf") || clean.includes("foundation")) {
    return COURSE_ENROLLMENT_DATA["google-cloud-computing-foundation"];
  }
  if (clean.includes("genai") || clean.includes("generative")) {
    return COURSE_ENROLLMENT_DATA["generative-ai"];
  }
  if (clean.includes("cyber")) {
    return COURSE_ENROLLMENT_DATA["google-cyber-security"];
  }
  if (clean.includes("data") || clean.includes("analytics")) {
    return COURSE_ENROLLMENT_DATA["google-data-analytics"];
  }
  if (clean.includes("gce") || clean.includes("cloud-eng")) {
    return COURSE_ENROLLMENT_DATA["google-cloud-engineering"];
  }

  // Dynamic fallback from getCourseBySlug
  const matched = getCourseBySlug(courseSlug);
  if (matched) {
    const words = (matched.title || matched.displayTitle || "Course").split(" ");
    const midpoint = Math.ceil(words.length / 2);
    return {
      eyebrow: matched.badge || matched.categoryLabel || "COURSE TRACK",
      titleLine1: words.slice(0, midpoint).join(" "),
      titleLine2: words.slice(midpoint).join(" "),
      fullTitle: matched.title || matched.displayTitle,
      supportingLabel: "Beginner Friendly • Guided Labs",
      duration: matched.durationDays || matched.duration || "6–10 Weeks",
    };
  }

  // Default fallback
  return COURSE_ENROLLMENT_DATA["google-cloud-computing-foundation"];
}

export default function PricingCard({
  currentPrice = 499,
  originalPrice = 2499,
  couponCode = "",
  setCouponCode = () => {},
  handleApplyCoupon = (e) => e?.preventDefault?.(),
  couponMessage = { text: "", isError: false },
  onEnrollNow,
  courseSlug = "google-cloud-computing-foundation",
}) {
  const [showCouponInput, setShowCouponInput] = useState(false);
  const config = resolveCourseConfig(courseSlug);

  const handleEnrollClick = () => {
    if (onEnrollNow) {
      onEnrollNow();
    } else {
      window.location.assign(PORTAL_LOGIN_URL);
    }
  };

  return (
    <div className="gc-enrollment-card-container">
      {/* Ambient outer blue/cyan glow */}
      <div className="gc-enrollment-ambient-glow" aria-hidden="true" />

      {/* Main vertical card */}
      <div className="gc-enrollment-card">
        {/* Background Network/Cloud Constellation SVG Pattern */}
        <div className="gc-card-bg-network" aria-hidden="true">
          <svg
            className="gc-network-svg"
            viewBox="0 0 400 650"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Soft Ambient Radial Gradients */}
            <circle cx="340" cy="80" r="160" fill="url(#gcRadialGlow1)" opacity="0.3" />
            <circle cx="60" cy="480" r="180" fill="url(#gcRadialGlow2)" opacity="0.2" />

            {/* Cloud & Node Network Grid */}
            <g opacity="0.12" stroke="#4285F4" strokeWidth="0.8" strokeDasharray="3 3">
              <line x1="30" y1="90" x2="160" y2="60" />
              <line x1="160" y1="60" x2="280" y2="130" />
              <line x1="280" y1="130" x2="360" y2="90" />
              <line x1="160" y1="60" x2="190" y2="190" />
              <line x1="190" y1="190" x2="90" y2="260" />
              <line x1="190" y1="190" x2="310" y2="280" />
              <line x1="90" y1="260" x2="210" y2="380" />
              <line x1="310" y1="280" x2="210" y2="380" />
              <line x1="210" y1="380" x2="340" y2="470" />
              <line x1="90" y1="260" x2="50" y2="450" />
              <line x1="50" y1="450" x2="210" y2="530" />
              <line x1="340" y1="470" x2="210" y2="530" />
            </g>

            {/* Glowing Network Nodes */}
            <g opacity="0.35">
              <circle cx="160" cy="60" r="3" fill="#4285F4" />
              <circle cx="280" cy="130" r="2.5" fill="#38BDF8" />
              <circle cx="190" cy="190" r="3.5" fill="#4285F4" />
              <circle cx="90" cy="260" r="2.5" fill="#34A853" />
              <circle cx="310" cy="280" r="3" fill="#FBBC04" />
              <circle cx="210" cy="380" r="4" fill="#4285F4" />
              <circle cx="340" cy="470" r="3" fill="#EA4335" />
              <circle cx="50" cy="450" r="3" fill="#38BDF8" />
            </g>

            {/* Subtle Google Cloud Silhouette */}
            <path
              d="M320 180 C310 180 300 186 295 195 C290 192 284 190 278 190 C264 190 252 201 252 215 C252 217 252 218 253 220 C242 222 234 231 234 243 C234 256 245 267 259 267 L335 267 C347 267 357 257 357 245 C357 234 349 224 338 223 C338 221 338 220 338 218 C338 205 328 195 315 195 C310 195 306 197 302 200"
              stroke="#4285F4"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              opacity="0.08"
              fill="none"
            />

            <defs>
              <radialGradient id="gcRadialGlow1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#4285F4" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#4285F4" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="gcRadialGlow2" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        {/* 1. Diagonal Top-Right Ribbon: "MOST POPULAR" */}
        <div className="gc-ribbon-wrapper" aria-hidden="true">
          <div className="gc-diagonal-ribbon">
            <span>MOST POPULAR</span>
          </div>
        </div>

        {/* 2. Header Section: Eyebrow + Large Course Title */}
        <div className="gc-card-header">
          {/* Eyebrow with Google Brand Accent */}
          <div className="gc-card-eyebrow">
            <span className="gc-eyebrow-text">{config.eyebrow}</span>
          </div>

          {/* Large Bold Course Title with subtle gradient glow */}
          <div className="gc-card-title-lockup">
            <h3 className="gc-card-title-main">
              <span className="gc-title-line-1">{config.titleLine1}</span>
              {config.titleLine2 ? <span className="gc-title-line-2">{config.titleLine2}</span> : null}
            </h3>
            {/* Subtle glow accent behind title */}
            <div className="gc-title-glow-accent" aria-hidden="true" />
          </div>
        </div>

        {/* Subtle separator divider line */}
        <div className="gc-card-divider" />

        {/* 3. Pricing & Duration Section */}
        <div className="gc-pricing-block">
          <div className="gc-price-top-row">
            <div className="gc-price-figures">
              <span className="gc-price-current">₹{currentPrice.toLocaleString("en-IN")}</span>
              <span className="gc-price-original">₹{originalPrice.toLocaleString("en-IN")}</span>
            </div>
            <div className="gc-savings-badge">
              <Flame size={11} className="gc-savings-flame" />
              <span>80% OFF</span>
            </div>
          </div>

          <div className="gc-duration-row">
            <div className="gc-duration-chip">
              <Clock size={12} className="gc-duration-icon" />
              <span>{config.duration}</span>
            </div>
            <span className="gc-duration-sep">•</span>
            <span className="gc-access-text">Lifetime Access &amp; Labs</span>
          </div>
        </div>

        {/* 4. Optional Coupon Code Drawer / Toggle */}
        <div className="gc-coupon-section">
          {!showCouponInput ? (
            <button
              type="button"
              className="gc-coupon-toggle-btn"
              onClick={() => setShowCouponInput(true)}
            >
              <Tag size={12} />
              <span>Have a promo coupon?</span>
            </button>
          ) : (
            <form className="gc-coupon-form" onSubmit={handleApplyCoupon}>
              <div className="gc-coupon-input-wrap">
                <Tag size={13} className="gc-coupon-icon" />
                <input
                  type="text"
                  placeholder="Enter code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="gc-coupon-input"
                  aria-label="Coupon code"
                  autoFocus
                />
                <button type="submit" className="gc-coupon-apply-btn">
                  Apply
                </button>
              </div>
              {couponMessage?.text && (
                <span
                  className={`gc-coupon-msg ${
                    couponMessage.isError ? "error" : "success"
                  }`}
                >
                  {couponMessage.text}
                </span>
              )}
            </form>
          )}
        </div>

        {/* 5. Prominent Animated Bottom CTA: "Start Learning →" */}
        <div className="gc-cta-container">
          {/* Pulsing Aura Behind Button */}
          <div className="gc-cta-pulse-aura" aria-hidden="true" />

          <button
            type="button"
            className="gc-cta-button"
            onClick={handleEnrollClick}
            id="gc-enrollment-cta-btn"
          >
            {/* Continuous Shimmer Light Beam */}
            <span className="gc-cta-shimmer-beam" aria-hidden="true" />

            {/* Glowing Accent Ring */}
            <span className="gc-cta-inner-ring" aria-hidden="true" />

            <span className="gc-cta-content">
              <span className="gc-cta-text">Start Learning</span>
              <span className="gc-cta-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2.5} className="gc-arrow-icon" />
              </span>
            </span>
          </button>
        </div>

        {/* 6. Benefit Rows (Placed below Start Learning CTA) */}
        <div className="gc-benefits-container">
          <div className="gc-benefits-list">
            {PROGRAM_BENEFITS.map((b, index) => {
              const IconComponent = b.icon;
              return (
                <div
                  key={index}
                  className="gc-benefit-item"
                  style={{ "--item-delay": `${index * 0.08 + 0.1}s` }}
                >
                  <div className={`gc-benefit-icon-badge ${b.theme}`}>
                    <IconComponent size={17} strokeWidth={2.2} />
                  </div>
                  <div className="gc-benefit-text-stack">
                    <span className="gc-benefit-title">{b.title}</span>
                    <span className="gc-benefit-desc">{b.desc}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
