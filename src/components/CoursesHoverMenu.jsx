import { useEffect, useRef, useState } from "react";
import { ChevronDown, ArrowRight, GraduationCap, Cloud } from "lucide-react";
import { GOOGLE_COURSES, readLmsCourses } from "../data/lmsCourses";
import "./CoursesHoverMenu.css";

// COURSES in the header: a click opens the Courses page (learning portal landing); hovering shows two lists —
// InGage courses (from the learning portal, by category) and InGage + Google programs.
function useLmsCourses() {
  const [list, setList] = useState(readLmsCourses);
  useEffect(() => {
    const on = () => setList(readLmsCourses());
    window.addEventListener("lms-courses", on);
    window.addEventListener("storage", on);
    return () => {
      window.removeEventListener("lms-courses", on);
      window.removeEventListener("storage", on);
    };
  }, []);
  return list;
}

const groupBy = (list) => {
  const g = [];
  list.forEach((c) => {
    let x = g.find((y) => y.c === c.c);
    if (!x) g.push((x = { c: c.c, items: [] }));
    x.items.push(c);
  });
  return g;
};

// Open one InGage course: on /courses tell the portal, elsewhere go to /courses and open it there
export function openLmsCourse(id, onPortal, onNavigate) {
  if (onPortal) {
    window.dispatchEvent(new CustomEvent("lms-cmd", { detail: { show: id } }));
    return;
  }
  try {
    sessionStorage.setItem("lms-show", String(id));
  } catch {
    /* storage blocked */
  }
  if (onNavigate) onNavigate("/courses");
}

export function CoursesHoverMenu({ label, active, onPortal, onNavigate, onCoursesClick }) {
  const [open, setOpen] = useState(false);
  const timer = useRef(null);
  const list = useLmsCourses();
  const groups = groupBy(list.filter((c) => !c.soon));
  const soon = list.filter((c) => c.soon);

  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 160);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  const pick = (e, fn) => {
    e.preventDefault();
    setOpen(false);
    fn();
  };

  return (
    <div className="chm-wrap" onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
      <a
        href="/courses"
        className={`nav-pill-link nav-dropdown-trigger ${active ? "nav-pill-active" : ""} ${open ? "dropdown-open" : ""}`}
        onClick={(e) => {
          setOpen(false);
          onCoursesClick(e);
        }}
        aria-haspopup="true"
        aria-expanded={open}
      >
        <span className="nav-link-dropdown-label">
          <span>{label}</span>
          <ChevronDown size={13} className={`nav-dropdown-chevron ${open ? "chevron-rotated" : ""}`} aria-hidden="true" />
        </span>
        {active && <span className="nav-active-bar" aria-hidden="true" />}
      </a>

      <div className={`chm-panel ${open ? "chm-open" : ""}`} role="menu" aria-label="Courses">
        <div className="chm-col chm-lms">
          <div className="chm-head">
            <GraduationCap size={18} aria-hidden="true" />
            <b>InGage courses</b>
            <span>{list.length}</span>
          </div>
          <div className="chm-scroll">
            {groups.map((g) => (
              <div key={g.c} className="chm-group">
                <div className="chm-cat">{g.c}</div>
                {g.items.map((c) => (
                  <a
                    key={c.i}
                    href="/courses#course"
                    role="menuitem"
                    className="chm-item"
                    onClick={(e) => pick(e, () => openLmsCourse(c.i, onPortal, onNavigate))}
                  >
                    {c.t}
                  </a>
                ))}
              </div>
            ))}
            {soon.length > 0 && (
              <div className="chm-group">
                <div className="chm-cat">Coming soon</div>
                {soon.map((c) => (
                  <a key={c.i} href="/courses#course" role="menuitem" className="chm-item chm-soon" onClick={(e) => pick(e, () => openLmsCourse(c.i, onPortal, onNavigate))}>
                    {c.t}
                  </a>
                ))}
              </div>
            )}
          </div>
          <a href="/courses#courses" className="chm-all" onClick={(e) => pick(e, () => (onPortal ? window.dispatchEvent(new CustomEvent("lms-cmd", { detail: { go: "#courses" } })) : onNavigate && onNavigate("/courses#courses")))}>
            All InGage courses <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
        <div className="chm-col chm-google">
          <div className="chm-head">
            <Cloud size={18} aria-hidden="true" />
            <b>InGage + Google courses</b>
            <span>{GOOGLE_COURSES.length}</span>
          </div>
          <div className="chm-group">
            <div className="chm-cat">Google Cloud &amp; AI</div>
            {GOOGLE_COURSES.map((g) => (
              <a key={g.slug} href={`/courses/${g.slug}`} role="menuitem" className="chm-item" onClick={(e) => pick(e, () => onNavigate && onNavigate(`/courses/${g.slug}`))}>
                {g.t}
              </a>
            ))}
          </div>
          <a href="/google-courses" className="chm-all" onClick={(e) => pick(e, () => onNavigate && onNavigate("/google-courses"))}>
            All Google courses <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

// Phone menu: two short lists under COURSES
export function CoursesMobileList({ onPortal, onNavigate, onDone }) {
  const [open, setOpen] = useState("");
  const list = useLmsCourses();
  const go = (e, fn) => {
    e.preventDefault();
    onDone();
    fn();
  };
  return (
    <div className="chm-mobile">
      <button type="button" className="chm-mbtn" onClick={() => setOpen(open === "lms" ? "" : "lms")} aria-expanded={open === "lms"}>
        InGage courses <ChevronDown size={14} className={open === "lms" ? "chm-rot" : ""} />
      </button>
      {open === "lms" &&
        list.map((c) => (
          <a key={c.i} href="/courses#course" className={`chm-mitem ${c.soon ? "chm-soon" : ""}`} onClick={(e) => go(e, () => openLmsCourse(c.i, onPortal, onNavigate))}>
            {c.t}
          </a>
        ))}
      <button type="button" className="chm-mbtn" onClick={() => setOpen(open === "g" ? "" : "g")} aria-expanded={open === "g"}>
        InGage + Google courses <ChevronDown size={14} className={open === "g" ? "chm-rot" : ""} />
      </button>
      {open === "g" && (
        <a href="/google-courses" className="chm-mitem chm-mall" onClick={(e) => go(e, () => onNavigate && onNavigate("/google-courses"))}>
          All Google courses →
        </a>
      )}
      {open === "g" &&
        GOOGLE_COURSES.map((g) => (
          <a key={g.slug} href={`/courses/${g.slug}`} className="chm-mitem" onClick={(e) => go(e, () => onNavigate && onNavigate(`/courses/${g.slug}`))}>
            {g.t}
          </a>
        ))}
    </div>
  );
}
