import React, { useState, useEffect } from "react";
import "./CourseHeroImage.css";

const GRID_COLS = 6;
const GRID_ROWS = 5;

// Generate deterministic 30-fragment layout & trajectory metadata
const FRAGMENTS = Array.from({ length: GRID_ROWS * GRID_COLS }, (_, i) => {
  const row = Math.floor(i / GRID_COLS);
  const col = i % GRID_COLS;

  // Normalized distance from center (-1 to 1)
  const dx = (col - (GRID_COLS - 1) / 2) / ((GRID_COLS - 1) / 2);
  const dy = (row - (GRID_ROWS - 1) / 2) / ((GRID_ROWS - 1) / 2);

  // Deterministic pseudo-random seed offsets based on position
  const seed1 = ((col * 17 + row * 29 + 11) % 31) / 31;
  const seed2 = ((col * 23 + row * 19 + 7) % 29) / 29;

  const tx = Math.round(dx * 95 + (seed1 - 0.5) * 45);
  const ty = Math.round(dy * 80 + (seed2 - 0.5) * 40);
  const rot = Math.round((seed1 - 0.5) * 40 + dx * 15);
  const scale = Number((0.85 + seed2 * 0.3).toFixed(2));
  const delay = Math.round(Math.hypot(dx, dy) * 110 + seed1 * 70);
  const delayBack = Math.round((1 - Math.min(1, Math.hypot(dx, dy) * 0.7)) * 90);

  return {
    id: i,
    row,
    col,
    leftPct: (col * 100) / GRID_COLS,
    topPct: (row * 100) / GRID_ROWS,
    widthPct: 100 / GRID_COLS,
    heightPct: 100 / GRID_ROWS,
    imgLeftPct: -(col * 100),
    imgTopPct: -(row * 100),
    styleVars: {
      "--tx": `${tx}px`,
      "--ty": `${ty}px`,
      "--rot": `${rot}deg`,
      "--scale": scale,
      "--delay": `${delay}ms`,
      "--delay-back": `${delayBack}ms`,
    },
  };
});

/**
 * Reusable Animated Course Hero Image Component
 * Cinematic BURST → PARTICLES → REASSEMBLE → IMAGE REVEAL → LIGHT SWEEP
 */
export default function CourseHeroImage({
  image,
  alt = "Course Preview",
  domainTag = "",
}) {
  // Animation phases: 'burst' | 'pause' | 'reassemble' | 'revealed' | 'idle'
  const [animPhase, setAnimPhase] = useState("burst");

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (prefersReducedMotion) {
      setAnimPhase("idle");
      return;
    }

    // Trigger sequential cinematic reveal sequence
    setAnimPhase("burst");

    const t1 = setTimeout(() => {
      setAnimPhase("pause");
    }, 550);

    const t2 = setTimeout(() => {
      setAnimPhase("reassemble");
    }, 750);

    const t3 = setTimeout(() => {
      setAnimPhase("revealed");
    }, 1350);

    const t4 = setTimeout(() => {
      setAnimPhase("idle");
    }, 2200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [image]);

  return (
    <div className="course-hero-image-wrapper">
      <div className={`image-container anim-${animPhase}`}>
        {/* Real Master Image */}
        <img
          src={image}
          alt={alt}
          className="hero-main-img"
          loading="eager"
          onError={(e) => {
            e.target.src = "/assets/courses/gcp-gce.jpg";
          }}
        />

        {/* Digital Fragment Particles Layer (Active during burst/reassemble) */}
        {(animPhase === "burst" || animPhase === "pause" || animPhase === "reassemble") && (
          <div className="particles-stage" aria-hidden="true">
            {FRAGMENTS.map((frag) => (
              <div
                key={frag.id}
                className="particle-fragment"
                style={{
                  left: `${frag.leftPct}%`,
                  top: `${frag.topPct}%`,
                  width: `${frag.widthPct}%`,
                  height: `${frag.heightPct}%`,
                  ...frag.styleVars,
                }}
              >
                <img
                  src={image}
                  alt=""
                  className="particle-fragment-img"
                  style={{
                    width: `${GRID_COLS * 100}%`,
                    height: `${GRID_ROWS * 100}%`,
                    left: `${frag.imgLeftPct}%`,
                    top: `${frag.imgTopPct}%`,
                  }}
                  onError={(e) => {
                    e.target.src = "/assets/courses/gcp-gce.jpg";
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {/* Domain Tag Badge Overlay */}
        {domainTag && (
          <div className="hero-image-domain-badge">
            <span className="domain-badge-pulse-dot" />
            <span>{domainTag}</span>
          </div>
        )}
      </div>
    </div>
  );
}
