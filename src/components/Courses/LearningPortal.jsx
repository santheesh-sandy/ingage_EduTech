import { useEffect, useRef, useState } from "react";
import "./LearningPortal.css";

// The InGage learning portal (same app as skillingwithingage.com): landing, courses, course details, student log in /
// sign up, My Learning, Admin, internships & jobs and the AI chatbot. It lives in public/lms/ (`npm run sync-lms`)
// and keeps its own data and server sync, so changes made in its Admin reach every learner.
// Portal pages in the address bar (/courses#learn, /courses#course …) open that page directly.
export const PORTAL_HASH = /^#(landing|course|courses|learn|admin|portal|register|college-registration|career-readiness|set-password|internships?)$/;

// Website paths that open a portal page directly
const PATH_HASH = { "/college-registration": "#college-registration", "/career-readiness": "#career-readiness", "/fee-payment": "#register", "/set-password": "#set-password", "/admin": "#admin", "/internships": "#internship", "/internship": "#internship" };

// Site search ("/courses?search=python", from the home page search bar) opens All courses filtered by that text.
const searchTerm = () => {
  if (typeof window === "undefined") return "";
  return (new URLSearchParams(window.location.search).get("search") || "").trim();
};

const startHash = () => {
  if (typeof window === "undefined") return "";
  const h = window.location.hash;
  if (PORTAL_HASH.test(h)) return h;
  const p = PATH_HASH[window.location.pathname.replace(/\/+$/, "")];
  if (p) return p;
  return searchTerm() ? "#courses" : "";
};

// Log in / Log out pressed in the header on another page: run it once the portal is ready
function applyPendingAuth(el) {
  let pending = false;
  try {
    pending = sessionStorage.getItem("lms-auth-pending") === "1";
    sessionStorage.removeItem("lms-auth-pending");
  } catch {
    /* storage blocked */
  }
  if (!pending || !el) return;
  let tries = 0;
  const run = () => {
    try {
      const b = el.contentWindow.document.getElementById("hb");
      if (b && b.textContent.trim()) return b.click();
    } catch {
      /* not ready */
    }
    if (++tries < 40) setTimeout(run, 150);
  };
  run();
}

// a course picked in the header's COURSES menu on another page: open it once the portal is ready
function applyPendingShow(el) {
  let id = "";
  try {
    id = sessionStorage.getItem("lms-show") || "";
    sessionStorage.removeItem("lms-show");
  } catch {
    /* storage blocked */
  }
  if (!id || !el) return;
  let tries = 0;
  const run = () => {
    try {
      const win = el.contentWindow;
      if (typeof win.show === "function" && win.cf && win.cf(+id)) {
        win.show(+id);
        return;
      }
    } catch {
      /* not ready */
    }
    if (++tries < 40) setTimeout(run, 150);
  };
  run();
}

// "Sign Up to Continue" on a course page: open the sign-up, then Registration & payment for that course
function applyPendingRegister(el) {
  let title = null;
  try {
    title = sessionStorage.getItem("lms-regn");
    sessionStorage.removeItem("lms-regn");
  } catch {
    /* storage blocked */
  }
  if (title === null || !el) return;
  let tries = 0;
  const run = () => {
    try {
      const win = el.contentWindow;
      if (typeof win.hubSignupFor === "function" && typeof win.nav === "function") {
        win.hubSignupFor(title);
        return;
      }
    } catch {
      /* not ready */
    }
    if (++tries < 40) setTimeout(run, 150);
  };
  run();
}

// Nothing asked for on load (plain /courses): a signed-in learner goes straight to their dashboard (staff: Admin)
// instead of the public landing page with a "Log out" button, which looked like they had to log in a second time.
const plainStart = () => {
  if (typeof window === "undefined" || startHash()) return false;
  try {
    return !["lms-auth-pending", "lms-show", "lms-regn"].some((k) => sessionStorage.getItem(k) !== null);
  } catch {
    return true;
  }
};
function applySignedInHome(el) {
  let tries = 0;
  const run = () => {
    try {
      const win = el.contentWindow;
      const h = win.location.hash;
      if (h && h !== "#landing") return; // the learner already moved on
      const u = win.US;
      if (u && u.email && typeof win.nav === "function") {
        win.nav(u.role === "a" || u.role === "m" ? "admin" : "learn");
        return;
      }
    } catch {
      /* not ready */
    }
    if (++tries < 20) setTimeout(run, 150); // a server session can take a moment to restore
  };
  if (el) run();
}

function applySearch(el) {
  const term = searchTerm();
  if (!term || !el) return;
  try {
    const box = el.contentWindow.document.getElementById("q");
    if (!box) return;
    box.value = term;
    box.dispatchEvent(new Event("input", { bubbles: true }));
  } catch {
    /* portal not ready */
  }
}

export default function LearningPortal() {
  const frame = useRef(null);
  const [src] = useState(() => `/lms/index.html${startHash()}`);
  const [plain] = useState(plainStart);
  const [ready, setReady] = useState(false);

  // never leave the loader up if a message is missed (very old browser, blocked script)
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 8000);
    return () => clearTimeout(t);
  }, []);

  // One header: the portal reports its menu (links, Log in / Log out, current page) and the site header (Navbar.jsx)
  // shows it; header clicks come back here as "lms-cmd" events.
  useEffect(() => {
    const publish = (state) => {
      window.__lmsState = state;
      // the header on other pages shows the same menu (Navbar.jsx)
      if (state) {
        try {
          localStorage.setItem("lms-menu", JSON.stringify({ links: state.links, auth: state.auth }));
          // the header's COURSES menu lists the portal's courses (CoursesHoverMenu.jsx)
          if (Array.isArray(state.courses) && state.courses.length) {
            const k = JSON.stringify(state.courses);
            if (localStorage.getItem("lms-courses") !== k) {
              localStorage.setItem("lms-courses", k);
              window.dispatchEvent(new Event("lms-courses"));
            }
          }
        } catch {
          /* storage blocked */
        }
      }
      window.dispatchEvent(new CustomEvent("lms-state", { detail: state }));
    };
    const onMessage = (e) => {
      if (e.origin !== window.location.origin || !e.data) return;
      if (frame.current && e.source !== frame.current.contentWindow) return;
      // the portal's HTML is parsed (embed-early.js): show it now instead of waiting for every image and CDN file
      if (e.data.type === "lms-ready") return setReady(true);
      if (e.data.type !== "lms-state") return;
      setReady(true);
      publish(e.data);
    };
    const onCmd = (e) => {
      const win = frame.current && frame.current.contentWindow;
      const c = e.detail || {};
      if (!win) return;
      try {
        if (c.go) {
          if (win.location.hash === c.go && typeof win.route === "function") win.route();
          else win.location.hash = c.go;
          win.scrollTo(0, 0);
        }
        if (c.show && typeof win.show === "function") {
          win.show(+c.show);
          win.scrollTo(0, 0);
        }
        if (c.auth) {
          const b = win.document.getElementById("hb");
          if (b) b.click();
        }
      } catch {
        /* portal not ready yet */
      }
    };
    window.addEventListener("message", onMessage);
    window.addEventListener("lms-cmd", onCmd);
    return () => {
      window.removeEventListener("message", onMessage);
      window.removeEventListener("lms-cmd", onCmd);
      publish(null);
    };
  }, []);

  // back / forward between portal pages
  useEffect(() => {
    const onPop = () => {
      const h = window.location.hash;
      const win = frame.current && frame.current.contentWindow;
      if (win && PORTAL_HASH.test(h) && win.location.hash !== h) win.location.hash = h;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return (
    <section
      className={`learning-portal ${ready ? "is-ready" : ""}`}
      id="learning-portal"
      aria-label="InGage courses and learning portal"
      aria-busy={!ready}
    >
      {!ready && (
        <div className="learning-portal__loading" role="status">
          <span className="learning-portal__spinner" aria-hidden="true" />
          Loading courses…
        </div>
      )}
      <iframe
        ref={frame}
        className="learning-portal__frame"
        src={src}
        title="InGage courses, student login and learning dashboard"
        allow="fullscreen; autoplay"
        allowFullScreen
        onLoad={() => {
          setReady(true);
          applySearch(frame.current);
          applyPendingAuth(frame.current);
          applyPendingShow(frame.current);
          applyPendingRegister(frame.current);
          if (plain) applySignedInHome(frame.current);
        }}
      />
    </section>
  );
}
