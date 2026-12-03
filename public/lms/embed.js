/* InGage EduTech – learning portal shown inside the Courses page (/courses).
 * The portal (public/lms/index.html, copied by `npm run sync-lms`) is the same app as skillingwithingage.com.
 * This file only adapts it to the Courses page; the portal's data, Supabase sync and admin features are unchanged.
 *  1. Only the course parts are shown: landing, courses, course details, log in / sign up, My Learning, Admin,
 *     internships & jobs and the AI chatbot. About, Contact, Why Us and Career links are hidden and their pages
 *     open the landing page instead. The site's own header and footer (React) stay around it.
 *  2. Learners do not see email IDs, dates or timestamps (staff in Admin still do). The view-only watermark on
 *     videos and slides shows the learner's name instead of their email and the date.
 *  3. Google / social sign-in cannot run inside a frame: it opens in the full window and comes back to /courses.
 *  4. The address bar follows the portal: /courses#learn, /courses#course-3 … can be bookmarked and shared.
 */
(function (w) {
  'use strict';
  var d = w.document;
  var framed = (function () { try { return w.self !== w.top; } catch (e) { return true; } })();
  var HOME = '/courses';
  var OFF = { home: 1, about: 1, contact: 1, next: 1 }; // Why Us, About, Contact, Career

  /* ---------- opened on its own (not inside /courses) ---------- */
  if (!framed) {
    var q = w.location.search, back = /[?&](code|error)=/.test(q) || /access_token=/.test(w.location.hash) || /[?&]embedReturn=1/.test(q);
    if (!back) { w.location.replace(HOME + (w.location.hash || '')); return; }
    // back from Google / social sign-in: let the portal finish signing in here, then return to the Courses page
    var t0 = Date.now();
    (function wait() {
      var done = w.US && w.US.email, late = Date.now() - t0 > 9000;
      if (done || late) w.location.replace(HOME + (done ? '#learn' : ''));
      else setTimeout(wait, 250);
    })();
    return;
  }
  d.documentElement.classList.add('emb');

  /* ---------- 1. course parts only ---------- */
  function offHash(h) { return OFF[String(h || '').replace(/^#/, '')]; }
  // hidden pages, and unknown hashes (the portal would show "Why Us" for those), open the landing page
  function guard() {
    var h = String(w.location.hash || '').replace(/^#/, '');
    if (h && (offHash(h) || !d.getElementById(h))) w.location.replace('#landing');
  }
  w.addEventListener('hashchange', guard);
  guard();
  // links to hidden pages anywhere (nav, landing buttons, chatbot answers) are hidden by embed.css; clicks on any that
  // slip through go to the landing page
  d.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href^="#"]');
    if (a && offHash(a.getAttribute('href'))) { e.preventDefault(); w.location.hash = '#landing'; }
  }, true);

  /* ---------- 3. social sign-in in the full window ---------- */
  var _sbGet = w.sbGet;
  if (typeof _sbGet == 'function') w.sbGet = function (cb) {
    return _sbGet.call(this, function (c) {
      if (c && c.auth && !c.__emb) {
        c.__emb = 1;
        var f = c.auth.signInWithOAuth.bind(c.auth);
        c.auth.signInWithOAuth = function (o) {
          o = o || {};
          o.options = Object.assign({}, o.options, { skipBrowserRedirect: true, redirectTo: w.location.origin + '/lms/index.html?embedReturn=1' });
          return f(o).then(function (r) { if (r && r.data && r.data.url) w.top.location.href = r.data.url; return r; });
        };
      }
      return cb(c);
    });
  };

  /* ---------- 4. address bar follows the portal ---------- */
  function syncUrl() {
    try {
      var p = w.parent, h = w.location.hash;
      if (p.location.pathname.replace(/\/$/, '') != HOME) return;
      if (p.location.hash != h) p.history.replaceState(p.history.state, '', p.location.pathname + p.location.search + (h && h != '#landing' ? h : ''));
    } catch (e) { /* other origin: leave it */ }
  }
  w.addEventListener('hashchange', syncUrl);
  syncUrl();

  /* ---------- 2. no email IDs, dates or timestamps for learners ---------- */
  var EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g;
  var DATES = [
    /\b\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?\b/g, // 2026-12-03, 2026-12-03T10:42:00Z
    /\b\d{1,2}[\/-]\d{1,2}[\/-]\d{4}\b(?:,?\s*\d{1,2}:\d{2}(?::\d{2})?\s*(?:am|pm)?)?/gi,   // 3/12/2026, 03-12-2026, 3/12/2026, 10:42 am
    /\b\d{1,2}(?:st|nd|rd|th)? (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*,? \d{4}\b/gi, // 3 Dec 2026
    /\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]* \d{1,2}(?:st|nd|rd|th)?,? \d{4}\b/gi, // Dec 3, 2026
    /\b\d{1,2}:\d{2}(?::\d{2})?\s?(?:am|pm)\b/gi,                                            // 10:42 am
    /\b\d{1,2}:\d{2}:\d{2}\b/g,                                                              // 10:42:13
  ];
  var SKIP = 'script,style,noscript,textarea,input,select,#admin,.rsm,.rsf,[contenteditable],[data-keep]';
  function student() { var u = w.US; return !(u && (u.role == 'a' || u.role == 'm')); }
  function clean(s) {
    var o = s.replace(EMAIL, '');
    DATES.forEach(function (r) { o = o.replace(r, ''); });
    if (o === s) return s;
    return o.replace(/\(\s*\)/g, '').replace(/(\s*[·|•]\s*){2,}/g, ' · ').replace(/^\s*[·|•,:]\s*|\s*[·|•,:]\s*$/g, '').replace(/\s{2,}/g, ' ');
  }
  function skip(n) { var e = n.nodeType == 1 ? n : n.parentElement; return !e || !!(e.closest && e.closest(SKIP)); }
  function scrub(root) {
    if (!root || !student() || skip(root)) return;
    if (root.nodeType == 3) { var v = clean(root.nodeValue); if (v !== root.nodeValue) root.nodeValue = v; return; }
    if (root.nodeType != 1) return;
    var it = d.createTreeWalker(root, 4, null), n, list = [];
    while ((n = it.nextNode())) list.push(n);
    list.forEach(function (t) { if (!skip(t)) { var v = clean(t.nodeValue); if (v !== t.nodeValue) t.nodeValue = v; } });
    // read-only fields that only repeat the learner's email (e.g. the profile form)
    Array.prototype.forEach.call(root.querySelectorAll ? root.querySelectorAll('input[readonly]') : [], function (i) {
      if (i.closest('#admin,.rsf') || !EMAIL.test(i.value)) { EMAIL.lastIndex = 0; return; }
      EMAIL.lastIndex = 0; i.style.display = 'none';
      var l = i.previousElementSibling; if (l && l.tagName == 'LABEL') l.style.display = 'none';
    });
    // view-only watermark: learner's name, no email or date
    Array.prototype.forEach.call(root.querySelectorAll ? root.querySelectorAll('.wm span') : [], function (s) {
      var nm = (w.US && String(w.US.name || '').trim()) || 'InGage learner';
      if (s.textContent != nm) s.textContent = nm;
    });
    // tooltips
    Array.prototype.forEach.call(root.querySelectorAll ? root.querySelectorAll('[title]') : [], function (e) {
      if (!skip(e)) { var v = clean(e.getAttribute('title')); if (v !== e.getAttribute('title')) e.setAttribute('title', v); }
    });
  }
  w.embScrub = scrub;
  var busy = false;
  function run() { busy = false; scrub(d.body); }
  try {
    new MutationObserver(function (ms) {
      if (!student()) return;
      ms.forEach(function (m) {
        if (m.type == 'characterData') scrub(m.target);
        else Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType == 1 && n.classList && n.classList.contains('wm')) scrub(n.parentNode); else scrub(n); });
      });
      if (!busy) { busy = true; setTimeout(run, 400); } // late text set by timers (counters, etc.)
    }).observe(d.body, { childList: true, subtree: true, characterData: true });
  } catch (e) { /* very old browser: initial pass only */ }
  run();
})(window);
