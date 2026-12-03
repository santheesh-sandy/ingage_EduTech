import { useEffect, useRef, useState } from "react";
import "./LearningPortal.css";

// The InGage learning portal (same app as skillingwithingage.com): landing, courses, course details, student log in /
// sign up, My Learning, Admin, internships & jobs and the AI chatbot. It lives in public/lms/ (`npm run sync-lms`)
// and keeps its own data and Supabase sync, so changes made in its Admin reach every learner.
// Portal pages in the address bar (/courses#learn, /courses#course …) open that page directly.
export const PORTAL_HASH = /^#(landing|course|courses|learn|admin|portal|internships?)$/;

const startHash = () => {
  if (typeof window === "undefined") return "";
  const h = window.location.hash;
  return PORTAL_HASH.test(h) ? h : "";
};

export default function LearningPortal() {
  const frame = useRef(null);
  const [src] = useState(() => `/lms/index.html${startHash()}`);
  const [loaded, setLoaded] = useState(false);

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
    <section className="learning-portal" id="learning-portal" aria-label="InGage courses and learning portal">
      {!loaded && (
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
        onLoad={() => setLoaded(true)}
      />
    </section>
  );
}
