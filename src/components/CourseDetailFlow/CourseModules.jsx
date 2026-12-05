import React, { useState } from "react";
import { ChevronDown, Clock, Layers } from "lucide-react";

export default function CourseModules({ data }) {
  const [expandedIndex, setExpandedIndex] = useState(0);
  if (!data?.modulesSection) return null;
  const { heading, subtitle, modules = [] } = data.modulesSection;

  const toggleModule = (index) => {
    setExpandedIndex(expandedIndex === index ? -1 : index);
  };

  return (
    <section className="cdf-section cdf-modules-section" id="curriculum-flow">
      <div className="cdf-container">
        <div className="cdf-section-header">
          <span className="cdf-section-eyebrow">CURRICULUM ROADMAP</span>
          <h2 className="cdf-section-title">{heading || "Programs & Learning Paths"}</h2>
          <p className="cdf-section-subtitle">
            {subtitle || "Follow a structured learning journey from fundamentals to practical industry skills."}
          </p>
        </div>

        <div className="cdf-modules-list" role="list">
          {modules.map((mod, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div
                key={mod.number || idx}
                className={`cdf-module-row ${isExpanded ? "is-expanded" : ""}`}
                role="listitem"
              >
                <button
                  type="button"
                  className="cdf-module-summary-btn"
                  onClick={() => toggleModule(idx)}
                  aria-expanded={isExpanded}
                  aria-controls={`cdf-module-content-${idx}`}
                >
                  <div className="cdf-module-num-badge">
                    <span>Module {mod.number}</span>
                  </div>

                  <div className="cdf-module-summary-text">
                    <h3 className="cdf-module-title">{mod.title}</h3>
                    {mod.duration && (
                      <span className="cdf-module-duration">
                        <Clock size={13} aria-hidden="true" />
                        <span>{mod.duration}</span>
                      </span>
                    )}
                  </div>

                  <div className="cdf-module-arrow-col" aria-hidden="true">
                    <ChevronDown size={18} className="cdf-chevron-icon" />
                  </div>
                </button>

                {isExpanded && (
                  <div
                    id={`cdf-module-content-${idx}`}
                    className="cdf-module-details"
                  >
                    <p className="cdf-module-desc">{mod.description}</p>

                    {mod.topics && mod.topics.length > 0 && (
                      <div className="cdf-module-topics-wrapper">
                        <span className="cdf-module-topics-label">
                          <Layers size={13} aria-hidden="true" />
                          <span>Core Topics:</span>
                        </span>
                        <div className="cdf-module-topics-pills">
                          {mod.topics.map((topic, tIdx) => (
                            <span key={tIdx} className="cdf-topic-pill">
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
