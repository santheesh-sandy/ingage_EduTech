import { useEffect, useRef } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import "./InternshipImmersive.css";

export default function InternshipImmersive({ onExplorePrograms }) {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!sectionRef.current || !imgRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      if (rect.top < windowHeight && rect.bottom > 0) {
        const progress = Math.min(Math.max((windowHeight - rect.top) / (windowHeight + rect.height), 0), 1);
        imgRef.current.style.transform = `scale(${1.05 - progress * 0.05})`;
      }
    };
    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="intern-immersive-section" ref={sectionRef}>
      <div className="intern-immersive-bg-wrap" aria-hidden="true">
        <img
          ref={imgRef}
          src="/assets/internship/internship-immersive.jpg"
          alt="InGage Immersive Engineering Lab Experience"
          className="intern-immersive-img"
          style={{ transform: "scale(1.05)" }}
          loading="lazy"
          decoding="async"
        />
        <div className="intern-immersive-overlay" />
      </div>

      <div className="container intern-immersive-container">
        <div className="intern-immersive-content">
          <span className="intern-immersive-badge">
            <Sparkles size={13} className="text-green" /> THE TRANSFORMATIONAL SHIFT
          </span>

          <h2 className="intern-immersive-headline">
            FROM CLASSROOM<br />
            TO REAL-WORLD<br />
            <span className="text-green">TECHNOLOGY.</span>
          </h2>

          <p className="intern-immersive-desc">
            Stop waiting for post-graduation to work with multi-sensor telemetry, spatial digital twins, and industrial robotics. Build what matters today.
          </p>

          <button
            type="button"
            className="btn btn-primary intern-immersive-btn"
            onClick={onExplorePrograms}
          >
            Explore Internship Pathways <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
