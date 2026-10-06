import React, { useRef, useState, useEffect } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, ExternalLink } from "lucide-react";
import { ALL_JOB_ROLE_TRACKS } from "../../pages/courseDetailTracks";

// The 5 Official Google-Certified Career Tracks
const GOOGLE_TRACKS = [
  {
    id: "google-cloud-computing-foundation",
    slug: "google-cloud-computing-foundation",
    category: "Cloud Foundation",
    title: "Google Cloud Computing Foundation",
    image: "/assets/courses/gcp-gccf.jpg",
  },
  {
    id: "generative-ai",
    slug: "generative-ai",
    category: "Generative AI",
    title: "Generative AI (GEN AI)",
    image: "/assets/courses/gcp-genai.jpg",
  },
  {
    id: "google-cyber-security",
    slug: "google-cyber-security",
    category: "Cyber Defense",
    title: "Google Cyber Security",
    image: "/assets/courses/gcp-cyber.jpg",
  },
  {
    id: "google-data-analytics",
    slug: "google-data-analytics",
    category: "Data Science",
    title: "Google Data Analytics",
    image: "/assets/courses/gcp-data.jpg",
  },
  {
    id: "google-cloud-engineering",
    slug: "google-cloud-engineering",
    category: "Cloud Engineering",
    title: "Google Cloud Engineering",
    image: "/assets/courses/gcp-gce.jpg",
  },
];

export default function RecommendedCourses({ data, onCourseNavigate }) {
  const carouselRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const currentSlug = data?.slug || data?.id || "";
  const isJobRole = ALL_JOB_ROLE_TRACKS.some(
    (t) => t.slug === currentSlug || t.id === currentSlug
  );
  const tracksList = isJobRole ? ALL_JOB_ROLE_TRACKS : GOOGLE_TRACKS;

  // Check scroll state for buttons & progress indicator
  const updateScrollState = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll > 0) {
      setScrollProgress(Math.min(100, Math.max(0, (scrollLeft / maxScroll) * 100)));
    }
  };

  useEffect(() => {
    updateScrollState();
    const el = carouselRef.current;
    if (el) {
      el.addEventListener("scroll", updateScrollState, { passive: true });
      window.addEventListener("resize", updateScrollState);
    }
    return () => {
      if (el) el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const handleScroll = (direction) => {
    if (!carouselRef.current) return;
    const cardWidth = 340;
    const scrollAmount = direction === "left" ? -cardWidth * 1.5 : cardWidth * 1.5;
    carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const handleCardClick = (slug) => {
    if (onCourseNavigate) {
      onCourseNavigate(`/courses/${slug}`);
    } else {
      window.location.href = `/courses/${slug}`;
    }
  };

  const handleViewAllClick = () => {
    if (onCourseNavigate) {
      onCourseNavigate("/courses");
    } else {
      window.location.href = "/courses";
    }
  };

  return (
    <section className="cdf-section cdf-tracks-carousel-section" id="recommended-courses">
      <div className="cdf-container">
        {/* Top Header Row with Clear CTA */}
        <div className="cdf-tracks-header-row">
          <div className="cdf-tracks-title-group">
            <span className="cdf-section-eyebrow">CONTINUE YOUR LEARNING</span>
            <h2 className="cdf-tracks-main-heading">
              Explore Other{" "}
              <span className="cdf-tracks-accent">
                {isJobRole ? "Job Role Based Tracks" : "Google-Certified Tracks"}
              </span>
            </h2>
            <p className="cdf-tracks-subtitle">
              {isJobRole
                ? "Elevate your professional career with comprehensive, industry-designed job role specializations."
                : "Expand your cloud capabilities with specialized, industry-recognized Google career certifications."}
            </p>
          </div>

          <button
            type="button"
            className="cdf-tracks-view-all-btn"
            onClick={handleViewAllClick}
            aria-label={isJobRole ? "View all 11 job role tracks" : "View all 5 Google career tracks"}
          >
            <span>View All {isJobRole ? "11" : "5"} Tracks</span>
            <ArrowRight size={16} className="cdf-tracks-btn-arrow" />
          </button>
        </div>

        {/* Carousel Container with Overlaid Nav Buttons */}
        <div className="cdf-carousel-wrapper">
          {/* Previous Button */}
          <button
            type="button"
            className={`cdf-carousel-nav-btn cdf-nav-prev ${!canScrollLeft ? "disabled" : ""}`}
            onClick={() => handleScroll("left")}
            disabled={!canScrollLeft}
            aria-label="Previous Tracks"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Horizontal Track Slider */}
          <div className="cdf-carousel-track" ref={carouselRef} tabIndex={0} aria-label="Course Tracks Carousel">
            {tracksList.map((track, idx) => {
              const isActive = currentSlug && track.slug === currentSlug;

              return (
                <div
                  key={track.id || idx}
                  className={`cdf-track-card ${isActive ? "is-active-track" : ""}`}
                  onClick={() => handleCardClick(track.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleCardClick(track.slug);
                    }
                  }}
                  aria-label={`${track.title} - ${track.category}`}
                  style={{
                    "--track-index": idx,
                  }}
                >
                  {/* Rounded Thumbnail Image (72-90px) */}
                  <div className="cdf-track-thumb-box">
                    <img
                      src={track.image}
                      alt={track.title}
                      className="cdf-track-thumb-img"
                      loading="lazy"
                      onError={(e) => {
                        e.target.src = "/assets/courses/gcp-gce.jpg";
                      }}
                    />
                    {isActive && (
                      <div className="cdf-track-active-badge">
                        <span>Current</span>
                      </div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="cdf-track-info">
                    <span className="cdf-track-category-label">{track.category}</span>
                    <h3 className="cdf-track-card-title">{track.title}</h3>

                    {/* Explore link on hover */}
                    <div className="cdf-track-explore-row">
                      <span className="cdf-track-explore-text">Explore Track</span>
                      <ArrowRight size={14} className="cdf-track-explore-arrow" />
                    </div>
                  </div>

                  {/* Right Arrow Action Emblem */}
                  <div className={`cdf-track-action-circle ${isActive ? "active-gradient" : ""}`} aria-hidden="true">
                    <ArrowRight size={16} className="cdf-track-action-icon" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Next Button */}
          <button
            type="button"
            className={`cdf-carousel-nav-btn cdf-nav-next ${!canScrollRight ? "disabled" : ""}`}
            onClick={() => handleScroll("right")}
            disabled={!canScrollRight}
            aria-label="Next Tracks"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Cleaner Position Progress Indicator */}
        <div className="cdf-carousel-progress-container" aria-hidden="true">
          <div className="cdf-carousel-progress-bar">
            <div
              className="cdf-carousel-progress-fill"
              style={{
                width: `${Math.max(20, scrollProgress)}%`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
