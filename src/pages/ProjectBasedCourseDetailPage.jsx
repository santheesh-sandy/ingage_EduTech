import React, { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Award,
  Layers,
  CheckCircle2,
  Cpu,
  Boxes,
  Sparkles,
  Compass,
  Briefcase,
  ShieldCheck,
  Building2,
  Hammer,
  Zap,
  Radio,
} from "lucide-react";
import {
  PROJECT_BASED_COURSES,
  getProjectBasedCourseBySlug,
} from "../data/projectBasedCourses";
import CourseHeroLanding from "../components/CourseHeroLanding";
import CourseDetailFlow from "../components/CourseDetailFlow/CourseDetailFlow";
import PricingCard from "../components/PricingCard";
import { PORTAL_LOGIN_URL } from "../config/site";
import CourseInquiryModal from "../components/Courses/CourseInquiryModal";
import "./CourseDetailPage.css";
import "./ProjectBasedCourseDetailPage.css";

export default function ProjectBasedCourseDetailPage({ slug, onNavigate }) {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  // Pricing & Coupon State
  const BASE_PRICE = 499;
  const ORIGINAL_PRICE = 2499;
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState({ text: "", isError: false });

  const currentPrice = appliedDiscount > 0
    ? Math.max(0, BASE_PRICE - appliedDiscount)
    : BASE_PRICE;

  const tracksScrollRef = useRef(null);

  const scrollTracks = (direction) => {
    if (tracksScrollRef.current) {
      const scrollAmount = direction === "left" ? -340 : 340;
      tracksScrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Look up course data
  const course = getProjectBasedCourseBySlug(slug) || PROJECT_BASED_COURSES[0];

  // Scroll to top on slug change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    setAppliedDiscount(0);
    setCouponCode("");
    setCouponMessage({ text: "", isError: false });
  }, [slug]);

  const handleOpenInquiry = () => {
    setIsInquiryOpen(true);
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
    if (onNavigate) {
      onNavigate("/apply");
    } else {
      window.location.pathname = "/apply";
    }
  };

  const handleLoginRedirect = () => {
    if (onNavigate) {
      onNavigate(PORTAL_LOGIN_URL);
    } else {
      window.location.assign(PORTAL_LOGIN_URL);
    }
  };

  const navigateTo = (path) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.pathname = path;
    }
  };

  const handleScrollToCurriculum = () => {
    const el = document.getElementById("curriculum-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Hero Data for CourseHeroLanding
  const heroData = {
    id: course.id,
    slug: course.slug,
    badges: [
      course.level?.toUpperCase() || "INTERMEDIATE",
      course.categoryBadge || "PROJECT-BASED LEARNING",
      "FEATURED",
    ],
    title: `${course.title} Program`,
    titleParts: {
      primary: course.title,
      accent: "Program",
    },
    category: course.categoryBadge || "Project-Based Learning",
    level: course.level,
    duration: course.duration,
    description: course.description,
    infoItems: [
      { icon: "Clock", label: course.duration },
      { icon: "Layers", label: course.skills?.[0] || "Hands-on Labs" },
      { icon: "CheckCircle2", label: course.projectsCount },
      { icon: "Award", label: course.certificateType },
    ],
    image: course.heroImage,
    stats: {
      rating: "4.8",
      students: "12K+",
      placement: "95%",
    },
    themeColor: "#15428f",
  };

  // Course Detail Flow Data for CourseDetailFlow
  const activeCourseDetailData = {
    id: course.id,
    slug: course.slug,
    title: course.title,
    shortName: course.shortTitle || course.title,
    category: course.categoryBadge || "Project-Based Learning",
    badgeCode: course.shortTitle?.slice(0, 4)?.toUpperCase() || "PBL",
    themeColor: "#15428f",
    bgTint: "rgba(21, 66, 143, 0.08)",
    description: course.description,
    skills: course.skills,
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle: `What you will practice and deliver as a working ${course.title} practitioner:`,
      items: course.outcomes,
    },
    outcomes: course.outcomes,
    projects: course.portfolioProjects.map((p) => ({
      title: p.title,
      difficulty: p.level,
      type: "Portfolio Project",
      description: p.description,
      tools: p.technologies,
      outcome: p.outcome,
    })),
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle: `Explore high-demand career pathways and engineering positions aligned with ${course.title} competencies.`,
      roles: (course.careerRoles || []).map((r) => ({
        title: r.title,
        description: r.focus || r.description || "Lead critical engineering workflows, design validation, and hands-on deliverables.",
        type: "In-Demand Industry Role",
      })),
    },
    hiringCompanies: {
      heading: "Companies Hiring for Related Skills",
      subtitle: `Explore top global organizations and industry leaders actively recruiting for ${course.title} skillsets.`,
      companies: [
        { name: "Siemens", industry: "Industrial Automation & Engineering" },
        { name: "Bosch", industry: "Mobility & Embedded Solutions" },
        { name: "Google Cloud Ecosystem", industry: "Cloud & Smart IoT Infrastructure" },
        { name: "Tata Elxsi", industry: "Engineering R&D & Product Design" },
        { name: "L&T Technology Services", industry: "Enterprise Smart Manufacturing" },
        { name: "Schneider Electric", industry: "Industrial Automation & Power" },
        { name: "Qualcomm", industry: "Connected Hardware & Silicon" },
        { name: "Intel", industry: "Microarchitecture & Systems" },
        { name: "Texas Instruments", industry: "Analog & Embedded Processing" },
        { name: "ABB", industry: "Robotics & Motion Controls" },
        { name: "Cognizant", industry: "Digital Transformation & Systems" },
        { name: "Infosys", industry: "Next-Gen Engineering Services" },
      ],
    },
    hiring: [
      { name: "Siemens", tier: "Global Leader", hiringFocus: "Industrial Automation" },
      { name: "Bosch", tier: "Tier-1 Leader", hiringFocus: "Embedded & Robotics" },
      { name: "Google Cloud Ecosystem", tier: "Primary Tier", hiringFocus: "Cloud & IoT Systems" },
      { name: "Tata Elxsi", tier: "Engineering R&D", hiringFocus: "Design & Validation" },
      { name: "L&T Technology Services", tier: "Enterprise Partner", hiringFocus: "Smart Manufacturing" },
      { name: "Schneider Electric", tier: "Industrial Leader", hiringFocus: "Automation & Controls" },
    ],
  };

  // 4 Feature Chips for Marquee
  const spotlightChips = [
    {
      icon: <CheckCircle2 size={15} />,
      iconClass: "icon-blue",
      chipClass: "chip-modules",
      title: `${course.modules.length} Structured Modules`,
      subtitle: "Step-by-step roadmap",
    },
    {
      icon: <Zap size={15} />,
      iconClass: "icon-emerald",
      chipClass: "chip-labs",
      title: "100% Practical Labs",
      subtitle: "Industry toolchains",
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
  ];

  return (
    <div className="course-landing-page pbl-detail-page">
      {/* =====================================================================
          1. BREADCRUMB NAVIGATION BAR
          ===================================================================== */}
      <div className="course-landing-breadcrumb-bar">
        <div className="course-landing-container">
          <div className="breadcrumb-nav-wrapper">
            <button
              type="button"
              className="breadcrumb-back-btn"
              onClick={() => navigateTo("/courses")}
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
              <span
                className="breadcrumb-link"
                onClick={() => navigateTo("/courses")}
                role="button"
                tabIndex={0}
              >
                Project-Based Learning
              </span>
              <span className="breadcrumb-divider">/</span>
              <span className="breadcrumb-current-page" aria-current="page">
                {course.title}
              </span>
            </nav>
          </div>
        </div>
      </div>

      {/* =====================================================================
          2. COURSE HERO / LANDING SECTION (MATCHING GOOGLE & JOB READY FLOW)
          ===================================================================== */}
      <CourseHeroLanding
        courseData={heroData}
        onSignUp={handleLoginRedirect}
        onPreviewCurriculum={handleScrollToCurriculum}
      />

      {/* =====================================================================
          3. MAIN 2-COLUMN SECTION (LEFT CURRICULUM + RIGHT STICKY PRICING)
          ===================================================================== */}
      <div className="course-landing-main-section">
        <div className="course-landing-container">
          <div className="course-landing-grid page-layout">
            {/* LEFT COLUMN: Main Program Content & Learning Modules */}
            <main className="course-landing-left-col main-content">
              <div className="programs-curriculum-section" id="curriculum-section">
                <div className="program-detail-dedicated-container">
                  
                  {/* Top Header Bar */}
                  <div className="program-detail-header-bar">
                    <div className="program-detail-pills-row">
                      <span
                        className="module-badge-pill"
                        style={{
                          color: "#15428f",
                          backgroundColor: "rgba(21, 66, 143, 0.08)",
                          borderColor: "rgba(21, 66, 143, 0.25)",
                        }}
                      >
                        {course.shortTitle?.slice(0, 4)?.toUpperCase() || "PBL"}
                      </span>
                      <span className="module-category-pill">
                        {course.categoryBadge}
                      </span>
                      <span className="program-total-modules-pill">
                        {course.modules.length} Modules
                      </span>
                    </div>
                  </div>

                  {/* Continuous Infinite Feature Chips Marquee Strip */}
                  <div className="spotlight-highlights-marquee-wrapper modules-top-marquee" aria-label="Program Highlights">
                    <div className="spotlight-highlights-marquee-track">
                      {[...spotlightChips, ...spotlightChips, ...spotlightChips].map((chip, idx) => (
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

                  {/* Dedicated Course-Specific Modules List */}
                  <div className="dedicated-modules-grid">
                    {course.modules.map((mod, mIdx) => {
                      const isLast = mIdx === course.modules.length - 1;
                      return (
                        <div
                          key={mIdx}
                          className={`dedicated-module-card ${isLast ? "capstone-card" : ""}`}
                          style={{
                            "--card-theme-color": "#15428f",
                          }}
                        >
                          {/* Left Number Pillar */}
                          <div
                            className="dedicated-module-pillar"
                            style={{
                              backgroundColor: "rgba(21, 66, 143, 0.08)",
                              borderColor: "rgba(21, 66, 143, 0.25)",
                            }}
                          >
                            <span className="module-pillar-label" style={{ color: "#15428f" }}>
                              MODULE
                            </span>
                            <span className="module-pillar-num" style={{ color: "#15428f" }}>
                              {mod.number}
                            </span>
                          </div>

                          {/* Right Content */}
                          <div className="dedicated-module-content">
                            <div className="dedicated-module-header">
                              <h3 className="dedicated-module-title">
                                {mod.title}
                              </h3>

                              {isLast ? (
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

                            <p className="dedicated-module-desc">{mod.description || mod.desc}</p>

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
                      );
                    })}
                  </div>

                </div>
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
                courseSlug={course.slug || slug}
              />
            </aside>
          </div>
        </div>
      </div>

      {/* =====================================================================
          4. INFORMATIVE COURSE DETAIL CONTENT FLOW (SHARED 6-STAGE ENGINE)
          (Skills, Outcomes, Projects, Career Flow, Roles, Hiring)
          ===================================================================== */}
      <CourseDetailFlow
        courseData={activeCourseDetailData}
        onEnrollClick={handleEnrollNow}
        onCourseNavigate={(path) => navigateTo(path)}
      />

      {/* =====================================================================
          5. EXPLORE OTHER PROJECT-BASED TRACKS HORIZONTAL STRIP
          ===================================================================== */}
      <section className="explore-other-tracks-section">
        <div className="course-landing-container">
          <div className="explore-tracks-header">
            <h2 className="explore-tracks-title">
              Explore Other <span className="highlight-blue">Project-Based Learning Tracks</span>
            </h2>
            <button
              type="button"
              className="explore-tracks-view-all"
              onClick={() => navigateTo("/courses")}
              aria-label="View all 19 project-based courses"
            >
              <span>View All 19 Tracks</span>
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

            {/* Scrollable Tracks Cards Strip */}
            <div className="explore-tracks-strip" ref={tracksScrollRef}>
              {PROJECT_BASED_COURSES.map((track) => {
                const isCurrent = track.id === course.id || track.slug === course.slug;
                const cleanDuration = (track.duration || "45 Hours").replace(" Practical", "");

                return (
                  <div
                    key={track.id}
                    className={`explore-track-card ${isCurrent ? "active-track-card" : ""}`}
                    onClick={() => navigateTo(track.fullPath)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        navigateTo(track.fullPath);
                      }
                    }}
                  >
                    {/* Card Thumbnail Box */}
                    <div className="explore-track-thumb-wrapper">
                      <img
                        src={track.heroImage}
                        alt={track.title}
                        className="explore-track-thumb-img"
                        decoding="async"
                        width="320"
                        height="160"
                        onError={(e) => {
                          e.currentTarget.src = "/assets/coe/coe-flagship-hero.jpg";
                        }}
                      />
                      <div className="explore-track-thumb-overlay" />
                      <div className="explore-track-thumb-top">
                        <span className="explore-track-category-pill">
                          <Sparkles size={11} className="track-sparkle-icon" />
                          <span>Hands-On Project</span>
                        </span>
                        {isCurrent ? (
                          <span className="explore-track-active-pill">CURRENT</span>
                        ) : (
                          <span className="explore-track-duration-pill">
                            <Clock size={11} className="track-clock-icon" />
                            <span>{cleanDuration}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Body Content */}
                    <div className="explore-track-info-content">
                      <div className="explore-track-meta-row">
                        <div className="explore-track-tag-group">
                          <span className="explore-track-verified-chip">
                            <ShieldCheck size={13} className="track-shield-icon" />
                            <span>Project-Based</span>
                          </span>
                          <span className="explore-track-level-chip">{track.level}</span>
                        </div>
                      </div>

                      <h4 className="explore-track-heading" title={track.title}>
                        {track.title}
                      </h4>

                      {/* Course Skills Micro-Tags */}
                      {track.skills && track.skills.length > 0 && (
                        <div className="explore-track-skills-preview">
                          {track.skills.slice(0, 3).map((s, idx) => (
                            <span key={idx} className="explore-track-skill-pill">
                              {s}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Card Footer */}
                      <div className="explore-track-footer">
                        <div className="explore-track-footer-pricing">
                          <span className="explore-track-price-text">
                            ₹499 <span className="explore-track-original-price">₹2,499</span>
                          </span>
                        </div>
                        <div className="explore-track-footer-cta">
                          <span className="explore-track-cta-link">
                            {isCurrent ? "Viewing Track" : "Explore Track"}
                          </span>
                          <div className="explore-track-action-circle" aria-hidden="true">
                            <ArrowRight size={14} />
                          </div>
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

      {/* Course Inquiry Modal Integration */}
      <CourseInquiryModal
        course={{
          title: `${course.title} (Project-Based Learning)`,
          id: course.id,
          badge: course.categoryBadge,
        }}
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
      />
    </div>
  );
}
