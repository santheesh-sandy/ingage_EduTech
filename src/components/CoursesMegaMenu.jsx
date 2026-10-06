import React from "react";
import { ArrowRight } from "lucide-react";
import { coursesMegaMenuData } from "../data/coursesMegaMenuData";
import "./CoursesMegaMenu.css";

// 1. Official Job Role Based Career Track Logo (Professional Behind Laptop + 7 Multi-Colored Skill Badges)
export function JobReadyTrainingLogo({ size = 26, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Job Role Based Courses Official Logo"
    >
      {/* Central Blue Halo Arc Over Professional */}
      <path
        d="M 26 66 C 24.5 40 38.5 28.5 50 28.5 C 61.5 28.5 75.5 40 74 66"
        stroke="#0080FF"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Professional Figure & Laptop */}
      {/* Professional Head */}
      <circle cx="50" cy="45.5" r="9.5" fill="#003366" />

      {/* Professional Shoulders & Suit Torso */}
      <path
        d="M 33 67 C 33 55 40 54 50 54 C 60 54 67 55 67 67 H 33 Z"
        fill="#003366"
      />

      {/* White Shirt Collar */}
      <path d="M 46.2 54 L 50 67 L 53.8 54 H 46.2 Z" fill="#FFFFFF" />

      {/* Navy Necktie */}
      <path d="M 48.8 56 H 51.2 L 51.8 64.5 L 50 68.5 L 48.2 64.5 Z" fill="#003366" />

      {/* Open Laptop Lid Back */}
      <path
        d="M 30 69 H 70 L 67 92 H 33 L 30 69 Z"
        fill="#003366"
      />

      {/* Laptop Center Logo / Dot */}
      <circle cx="50" cy="80.5" r="2.8" fill="#E2E8F0" />

      {/* Laptop Base Lip */}
      <path
        d="M 28 92 H 72 C 74 92 75 94.5 73.5 95.5 H 26.5 C 25 94.5 26 92 28 92 Z"
        fill="#003366"
      />

      {/* ==================== 7 SURROUNDING MULTI-COLORED SKILL CIRCLES ==================== */}

      {/* 1. TOP-CENTER: BLUE (Coding Brackets < / >) */}
      <g transform="translate(50, 13)">
        <circle cx="0" cy="0" r="11.5" fill="#1E88E5" />
        <path d="M -3 -4.5 L -7 0 L -3 4.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="1.5" y1="-6" x2="-1.5" y2="6" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 3 -4.5 L 7 0 L 3 4.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* 2. TOP-LEFT: GREEN (Cloud & Sync Arrows) */}
      <g transform="translate(26, 24)">
        <circle cx="0" cy="0" r="11" fill="#43A047" />
        <path
          d="M -5 3 C -6.8 3 -7.5 1.5 -7.5 0 C -7.5 -1.8 -5.8 -2.8 -4 -2.8 C -3.5 -4.8 -1.5 -6 0.5 -6 C 3 -6 4.8 -4.2 4.8 -2 C 6.5 -1.8 7.5 -0.5 7.5 1 C 7.5 2.5 6.2 3 4.8 3 H -5 Z"
          fill="#FFFFFF"
        />
        <path d="M -1.8 1.5 V -2 M -1.8 -2 L -3.2 -0.6 M -1.8 -2 L -0.4 -0.6" stroke="#43A047" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 1.8 -1.5 V 2 M 1.8 2 L 0.4 0.6 M 1.8 2 L 3.2 0.6" stroke="#43A047" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* 3. TOP-RIGHT: ORANGE (Growth Bar Chart with Upward Trend Arrow) */}
      <g transform="translate(74, 24)">
        <circle cx="0" cy="0" r="11" fill="#FB8C00" />
        <rect x="-6" y="1" width="2.6" height="4.5" rx="0.5" fill="#FFFFFF" />
        <rect x="-1.8" y="-1.5" width="2.6" height="7" rx="0.5" fill="#FFFFFF" />
        <rect x="2.4" y="-4" width="2.6" height="9.5" rx="0.5" fill="#FFFFFF" />
        <path d="M -6.5 0 C -2.5 -0.5 1.5 -3 5.5 -6" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M 2.5 -6 H 5.5 V -3" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* 4. MID-LEFT: PURPLE (Gear / Mechanical Settings Cog) */}
      <g transform="translate(14, 47)">
        <circle cx="0" cy="0" r="11" fill="#8E24AA" />
        <path
          d="M -2 -6 H 2 L 2.8 -4.2 L 4.8 -3.4 L 6.5 -4.5 L 8.5 -2.5 L 7.4 -0.8 L 7.8 1.2 L 9.6 2 V 4 L 7.8 4.8 L 7.4 6.8 L 8.5 8.5 L 6.5 10.5 L 4.8 9.4 L 2.8 9.8 L 2 11.6 H -2 L -2.8 9.8 L -4.8 9.4 L -6.5 10.5 L -8.5 8.5 L -7.4 6.8 L -7.8 4.8 L -9.6 4 V 2 L -7.8 1.2 L -7.4 -0.8 L -8.5 -2.5 L -6.5 -4.5 L -4.8 -3.4 L -2.8 -4.2 Z"
          fill="#FFFFFF"
          transform="scale(0.6) translate(0, -3)"
        />
        <circle cx="0" cy="-0.2" r="2.4" fill="#8E24AA" />
      </g>

      {/* 5. MID-RIGHT: TEAL/CYAN (Stethoscope / Healthcare) */}
      <g transform="translate(86, 47)">
        <circle cx="0" cy="0" r="11" fill="#00ACC1" />
        <path
          d="M -4.5 -5.5 V -2 C -4.5 1.5 -1.8 4 1 4 C 3.8 4 6 1.8 6 -1 V -5.5"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="-4.5" cy="-5.5" r="1.1" fill="#FFFFFF" />
        <circle cx="6" cy="-5.5" r="1.1" fill="#FFFFFF" />
        <path d="M 0.8 4 V 6 C 0.8 7 2.2 7.5 3.5 6.5 C 4.5 5.5 5.5 5.5 5.5 6.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        <circle cx="5.5" cy="6.5" r="1.6" fill="#FFFFFF" />
      </g>

      {/* 6. BOTTOM-LEFT: YELLOW/GOLD (Paintbrush / Creativity) */}
      <g transform="translate(14, 74.5)">
        <circle cx="0" cy="0" r="11" fill="#FBC02D" />
        <path
          d="M 5.5 -6 C 5.5 -6 3 -3 -0.5 0.5 C -2.5 2.5 -4.5 4 -6.2 5.5 C -6.8 6 -7 6.8 -5.8 7 C -4.5 7.2 -3.5 6.5 -2 5 C 1 2 4.5 -1.8 6.5 -5 C 7.2 -6.2 6.5 -6.8 5.5 -6 Z"
          fill="#FFFFFF"
        />
      </g>

      {/* 7. BOTTOM-RIGHT: RED (Construction Helmet / Hard Hat) */}
      <g transform="translate(86, 74.5)">
        <circle cx="0" cy="0" r="11" fill="#E53935" />
        <path
          d="M -6.5 2.5 C -6.5 -2 -3.5 -5.5 0 -5.5 C 3.5 -5.5 6.5 -2 6.5 2.5 H -6.5 Z"
          fill="#FFFFFF"
        />
        <rect x="-1" y="-5.5" width="2" height="8" rx="0.5" fill="#E53935" />
        <rect x="-8" y="2.5" width="16" height="2.2" rx="1.1" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

// 2. Official Project-Based Learning Track Logo (Golden Mechanical Gear + Idea Lightbulb Emblem)
export function ProjectBasedLearningLogo({ size = 26, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Project-Based Learning Official Logo"
    >
      {/* Mechanical Gear Cogwheel Contour (Solid Rich Gold) */}
      <path
        d="M26 73
           L22 71 L19 75 L15 72 L17 67 L14 65
           L9 68 L6 64 L10 60 L8 56
           L3 57 L3 52 L8 51 L8 46
           L3 45 L3 40 L8 40 L10 35
           L6 31 L9 27 L14 30 L17 26
           L15 22 L19 18 L22 22 L26 20
           L25 15 L30 13 L33 18 L38 17
           L39 12 L44 12 L45 17 L50 17
           L51 12 L56 12 L57 17 L62 18
           L65 13 L70 15 L69 20 L74 22
           L77 18 L81 22 L79 26 L83 30
           L88 27 L91 31 L87 35 L89 40
           L94 40 L94 45 L89 46 L89 51
           L94 52 L94 57 L89 56 L87 60
           L91 64 L88 68 L83 65 L79 67
           L81 72 L77 75 L74 71 L70 73"
        stroke="#D97706"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Central Lightbulb Contour */}
      <path
        d="M40 66 C34 62 29 54 29 44 C29 32.5 38.5 23 50 23 C62 23 71 32.5 71 44 C71 54 66 62 60 66 Z"
        stroke="#D97706"
        strokeWidth="3.6"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Filament Element (Y-Branching Wire) */}
      <g stroke="#D97706" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M43 48 C44.5 52 46.5 53.5 50 53.5 C53.5 53.5 55.5 52 57 48" />
        <path d="M50 53.5 V65" />
      </g>

      {/* Lightbulb Screw Base Threads */}
      <g stroke="#D97706" strokeWidth="3.2" strokeLinecap="round" fill="none">
        <line x1="40" y1="71" x2="60" y2="71" />
        <line x1="41.5" y1="76.5" x2="58.5" y2="76.5" />
        <line x1="44" y1="82" x2="56" y2="82" />
      </g>

      {/* Base Terminal Contact Point */}
      <path
        d="M46 85.5 C46 88 47.8 90 50 90 C52.2 90 54 88 54 85.5 H46 Z"
        fill="#D97706"
      />
    </svg>
  );
}

// 3. Official Google 4-Color Logo Mark
export function GoogleOfficialLogo({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Google Official Logo"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        fill="#EA4335"
      />
    </svg>
  );
}

export default function CoursesMegaMenu({ isOpen, onClose, onNavigate }) {
  const { jobReadyTraining, projectBasedLearning, googleCertifiedCourses } = coursesMegaMenuData;

  const handleItemClick = (e, path) => {
    e.preventDefault();
    if (onClose) onClose();
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.pathname = path;
    }
  };

  return (
    <div
      className={`courses-mega-menu-root ${isOpen ? "mega-menu-visible" : ""}`}
      role="menu"
      aria-label="Courses Mega Menu"
      aria-hidden={!isOpen}
    >
      <div className="mega-menu-columns-grid">
        {/* COLUMN 1: Job-Ready Training */}
        <div className="mega-menu-column col-job-ready">
          <div className="mega-col-header">
            <div className="mega-col-title-row">
              <div className="mega-col-icon-box icon-box-job">
                <JobReadyTrainingLogo size={30} />
              </div>
              <h3 className="mega-col-heading">{jobReadyTraining.heading}</h3>
            </div>
            <p className="mega-col-subheading">{jobReadyTraining.subheading}</p>
          </div>

          <div className="mega-col-scrollable-list" tabIndex={0} aria-label="Job-Ready roles list">
            {jobReadyTraining.items.map((item) => (
              <a
                key={item.id}
                href={item.path}
                className="mega-menu-list-item"
                onClick={(e) => handleItemClick(e, item.path)}
                role="menuitem"
              >
                <div className="mega-item-left">
                  <span className="mega-item-dot dot-green" />
                  <span className="mega-item-title">{item.title}</span>
                </div>
                <ArrowRight size={13} className="mega-item-arrow" />
              </a>
            ))}
          </div>

          <div className="mega-col-footer">
            <a
              href={jobReadyTraining.cta.path}
              className="mega-column-cta-btn cta-btn-green"
              onClick={(e) => handleItemClick(e, jobReadyTraining.cta.path)}
            >
              <span>{jobReadyTraining.cta.label}</span>
              <ArrowRight size={14} className="mega-cta-arrow" />
            </a>
          </div>
        </div>

        {/* COLUMN 2: Project-Based Learning */}
        <div className="mega-menu-column col-project-based">
          <div className="mega-col-header">
            <div className="mega-col-title-row">
              <div className="mega-col-icon-box icon-box-project">
                <ProjectBasedLearningLogo size={30} />
              </div>
              <h3 className="mega-col-heading">{projectBasedLearning.heading}</h3>
            </div>
            <p className="mega-col-subheading">{projectBasedLearning.subheading}</p>
          </div>

          <div className="mega-col-scrollable-list" tabIndex={0} aria-label="Project-based learning list">
            {projectBasedLearning.items.map((item) => (
              <a
                key={item.id}
                href={item.path}
                className="mega-menu-list-item"
                onClick={(e) => handleItemClick(e, item.path)}
                role="menuitem"
              >
                <div className="mega-item-left">
                  <span className="mega-item-dot dot-blue" />
                  <span className="mega-item-title">{item.title}</span>
                </div>
                <ArrowRight size={13} className="mega-item-arrow" />
              </a>
            ))}
          </div>

          <div className="mega-col-footer">
            <a
              href={projectBasedLearning.cta.path}
              className="mega-column-cta-btn cta-btn-navy"
              onClick={(e) => handleItemClick(e, projectBasedLearning.cta.path)}
            >
              <span>{projectBasedLearning.cta.label}</span>
              <ArrowRight size={14} className="mega-cta-arrow" />
            </a>
          </div>
        </div>

        {/* COLUMN 3: Google Certified Courses (ONLY 6 approved tracks) */}
        <div className="mega-menu-column col-google-courses">
          <div className="mega-col-header">
            <div className="mega-col-title-row">
              <div className="mega-col-icon-box icon-box-google">
                <GoogleOfficialLogo size={24} />
              </div>
              <h3 className="mega-col-heading">{googleCertifiedCourses.heading}</h3>
              <span className="mega-col-badge badge-google-courses">
                {googleCertifiedCourses.badgeLabel}
              </span>
            </div>
            <p className="mega-col-subheading">{googleCertifiedCourses.subheading}</p>
          </div>

          <div className="mega-col-scrollable-list" tabIndex={0} aria-label="Google Certified Courses list">
            {googleCertifiedCourses.items.map((course) => (
              <a
                key={course.id}
                href={course.path}
                className="mega-menu-list-item"
                onClick={(e) => handleItemClick(e, course.path)}
                role="menuitem"
              >
                <div className="mega-item-left">
                  <span className="mega-item-dot dot-google" />
                  <span className="mega-item-title">{course.title}</span>
                </div>
                <ArrowRight size={13} className="mega-item-arrow" />
              </a>
            ))}
          </div>

          <div className="mega-col-footer">
            <a
              href={googleCertifiedCourses.cta.path}
              className="mega-column-cta-btn cta-btn-blue"
              onClick={(e) => handleItemClick(e, googleCertifiedCourses.cta.path)}
            >
              <span>{googleCertifiedCourses.cta.label}</span>
              <ArrowRight size={14} className="mega-cta-arrow" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
