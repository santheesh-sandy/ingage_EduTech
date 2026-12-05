/* ingage EduTech – student dashboard (My Learning, #learn).
 * Signed-in learners get their own dashboard with four tabs:
 *   My courses  – the courses they paid for / enrolled in, with progress; opening one shows the lesson player
 *   Explore     – InGage courses (by category) and InGage + Google programs (Admin → Career Hub → Courses)
 *   Resume builder, Internships & jobs, Placement preparation, Certification, Alumni community (career tools)
 *   Profile     – name, phone, college, city, student ID, enrolled courses and payment receipts
 * The lesson player itself is unchanged (renderLearn in index.html).
 */
(function (w) {
  'use strict';
  var d = w.document, $ = function (i) { return d.getElementById(i); };
  var esc = function (v) { return w.esc(v); };
  var SD = { tab: 'mine', play: false, force: false, last: '', cat: 'All', stu: undefined };

  function enrolled() { var e = w.myE ? w.myE() : {}; return Object.keys(e).filter(function (k) { return w.cf(k); }); }
  function pct(ci) { var e = w.myE()[ci], t = w.nTot(ci) || 1; return Math.min(100, Math.round(w.dnCnt(e, ci) / t * 100)); }

  function bar() {
    var n = enrolled().length, T = [['LEARNING'], ['mine', '📚 My courses' + (n ? ' (' + n + ')' : '')], ['explore', '🧭 Explore'], ['CAREER'], ['resume', '📄 Resume builder'], ['jobs', '💼 Internships & jobs'], ['prep', '🎯 Placement preparation'], ['cert', '🎓 Certification'], ['alumni', '🤝 Alumni community'], ['ACCOUNT'], ['profile', '👤 Profile']];
    var nm = String((w.US && w.US.name) || '').split(' ')[0] || 'there';
    return '<div class="sdh"><div><h2 style="margin:0">Hi, ' + esc(nm) + ' 👋</h2><p class="meta" style="margin:4px 0 0">Your student dashboard</p></div></div>' +
      '<div class="sdt" role="tablist">' + T.map(function (t) { if (t.length == 1) return '<span class="sdgh" role="presentation">' + t[0] + '</span>'; var on = SD.tab == t[0] && !(t[0] == 'mine' && SD.play && false); return '<button type="button" role="tab" aria-selected="' + on + '" class="' + (on ? 'on' : '') + '" onclick="sdTab(\'' + t[0] + '\')">' + t[1] + '</button>'; }).join('') + '</div>';
  }

  /* ---------- My courses ---------- */
  function mine() {
    var ids = enrolled();
    if (!ids.length) return '<div class="card sde"><div style="font-size:44px">🎓</div><h3>You haven’t enrolled in a course yet</h3><p class="meta">After your payment is confirmed, your courses appear here with your progress.</p><button class="btn" type="button" onclick="sdTab(\'explore\')">Explore courses →</button></div>';
    return '<div class="grid g3 sdg">' + ids.map(function (k) {
      var c = w.cf(k), p = pct(k), st = p >= 100 ? '<span class="cst dn">✓ Completed</span>' : p > 0 ? '<span class="cst ip">In progress</span>' : '<span class="cst en">Enrolled</span>';
      return '<div class="card cc sdc" onclick="sdOpen(' + k + ')" role="button" tabindex="0"><div class="top">' + (c.img ? '<img src="' + c.img + '" alt="" loading="lazy">' : c.e) + '</div><div class="ctag"><span class="pill">' + esc(c.d) + '</span>' + st + '</div><h3>' + esc(c.t) + '</h3>' +
        '<div class="prog" style="margin:10px 0 6px"><i style="width:' + p + '%"></i></div><div class="meta">' + p + '% complete · ' + w.dnCnt(w.myE()[k], k) + ' of ' + w.nTot(k) + ' lessons</div><div class="price st-ip">' + (p >= 100 ? 'Review course →' : p > 0 ? 'Continue learning →' : 'Start learning →') + '</div></div>';
    }).join('') + '</div>';
  }

  /* ---------- Explore ---------- */
  function explore() {
    var V = w.cxVis().filter(function (c) { return !c.hid; }), cats = ['All'].concat(V.map(w.catOf || function (c) { return c.d; }).filter(function (v, i, a) { return a.indexOf(v) == i; }));
    if (cats.indexOf(SD.cat) < 0) SD.cat = 'All';
    var list = V.filter(function (c) { return SD.cat == 'All' || (w.catOf ? w.catOf(c) : c.d) == SD.cat; });
    return '<h3 class="sds">InGage + Google courses</h3><p class="meta" style="margin:-4px 0 12px">Google-certified programs with InGage training and career support.</p><div class="grid g3" id="sdgp"><p class="meta">Loading programs…</p></div>' +
      '<h3 class="sds" style="margin-top:34px">InGage courses</h3><p class="meta" style="margin:-4px 0 12px">Hands-on, project-based courses with internships and placement support.</p>' +
      '<div class="sdcat">' + cats.map(function (c) { return '<span class="chip' + (c == SD.cat ? ' on' : '') + '" onclick="sdCat(this.textContent)">' + esc(c) + '</span>'; }).join('') + '</div>' +
      '<div class="grid g3">' + list.map(function (c) { return w.card(c); }).join('') + '</div>';
  }
  function programs() {
    if (!w.hubPrograms) return;
    w.hubPrograms(function (P) {
      var box = $('sdgp'); if (!box) return;
      var site = /ingageedutech\.com$|^localhost$|^127\./.test(location.hostname) ? '' : 'https://www.ingageedutech.com';
      if (P.length && w.hubCards) { box.innerHTML = w.hubCards(P, 'sdp'); SD.P = P; return; }
      box.innerHTML = P.length ? P.map(function (p, i) {
        var img = w.hubImg ? w.hubImg(p.image) : p.image;
        return '<div class="card sdp">' + (img ? '<img src="' + esc(img) + '" alt="" loading="lazy" onerror="this.remove()">' : '') + '<div class="ctag"><span class="pill">' + esc(p.category || 'Google program') + '</span>' + (function () { var m = w.hubMoney ? w.hubMoney(p.price) : p.price; return m && m != '—' ? '<span class="cst en">' + esc(m) + '</span>' : ''; })() + '</div><h3>' + esc(p.title) + '</h3><p class="meta">' + esc(p.desc || '') + '</p>' +
          '<div class="sdpa">' + (p.slug ? '<a class="btn o" target="_top" href="' + site + '/courses/' + esc(p.slug) + '">View details</a>' : '') + '<button class="btn" type="button" onclick="sdReg(' + i + ')">Register →</button></div></div>';
      }).join('') : '<p class="meta">New programs are coming soon.</p>';
      SD.P = P;
    });
  }
  w.sdReg = function (i) { var p = SD.P && SD.P[i]; w.HUB_PRE = p ? p.title : ''; w.nav('register'); };
  w.sdCat = function (c) { SD.cat = c; draw(); };

  /* ---------- Career tools (reuse the "After the course" tools from index.html inside the dashboard) ---------- */
  var intro = function (t, s) { return '<div class="sdi"><h3>' + t + '</h3><p class="meta">' + s + '</p></div>'; };
  var safe = function (fn) { try { return typeof w[fn] == 'function' ? w[fn]() : ''; } catch (e) { return '<p class="meta">This section could not load. Please refresh the page.</p>'; } };
  // each career tool opens at the same course milestone as the "Career steps" page (learner-journey.js STAGE)
  function gate(tab) {
    if (!enrolled().length) return '<div class="card sde"><div style="font-size:40px">🔒</div><h3>Enroll in a course first</h3><p class="meta">Career tools open as you progress through a course.</p><button class="btn" type="button" onclick="sdTab(\'explore\')">Explore courses →</button></div>';
    var ci = w.ccId(), P = pct(ci), n = w.stageNeed ? w.stageNeed(tab) : 0;
    if (P >= n) return '';
    return '<div class="card sdcr sdlock"><div class="sdcri">🔒</div><div class="sdcrb"><b>Unlocks at ' + n + '% progress</b><span class="meta">You are at <b>' + P + '%</b> in ' + esc(w.cf(ci).t) + '. Keep learning to open this step.</span><div class="prog" style="margin-top:8px"><i style="width:' + Math.round(P / n * 100) + '%"></i></div></div><button class="btn" type="button" onclick="sdOpen(' + ci + ')">Continue learning →</button></div>';
  }
  var sub = function () { if (!enrolled().length) return ''; var ci = w.ccId(); return '<p class="sdfor">Based on <b>' + esc(w.cf(ci).t) + '</b> · ' + pct(ci) + '% complete</p>'; };
  function resume() {
    return intro('Resume builder', 'Build an ATS-friendly resume from your course. The preview updates as you type; download it as a PDF.') + sub() + (gate('resume') || safe('nxResume'));
  }
  function jobs() {
    var ids = enrolled(), roles = ids.map(function (k) { var c = w.cf(k), h = w.careerAside ? w.careerAside(c, { mi: null }) : ''; return h ? '<div class="card"><b class="meta" style="display:block;margin-bottom:4px">' + esc(c.t) + '</b>' + h + '</div>' : ''; }).join('');
    return intro('Internships & jobs', 'Internships and entry-level roles from our hiring partners. Apply, then build a resume for the role.') + sub() +
      '<div class="sdban"><div><b>🎯 Career Readiness Challenge</b><span class="meta">Know where you stand before you apply: score out of 125 and a 90-day plan.</span></div><button class="btn" type="button" onclick="nav(\'career-readiness\')">Take the challenge →</button></div>' +
      (gate('jobs') || safe('nxJobs')) + (roles ? '<h3 class="sds" style="margin-top:30px">Roles your courses prepare you for</h3><div class="grid g2">' + roles + '</div>' : '');
  }
  var APT = [['Quantitative', 'Percentages, ratios, time & work, profit & loss, averages'], ['Logical reasoning', 'Series, coding-decoding, blood relations, puzzles'], ['Verbal ability', 'Reading comprehension, sentence correction, vocabulary'], ['Data interpretation', 'Tables, bar and pie charts, caselets']];
  function prep() {
    var g = gate('prep'), body = '';
    if (!g) { try { body = w.prepHtml ? w.prepHtml(w.ccId()) : ''; } catch (e) { body = '<p class="meta">This section could not load. Please refresh the page.</p>'; } }
    return intro('Placement preparation', 'Checklist, interview questions for your course, a mock interview with a mentor and aptitude practice.') + sub() + (g || body) +
      '<div class="card" style="margin-top:20px"><h3 style="margin-top:0">🧮 Aptitude practice (20 minutes a day)</h3>' + APT.map(function (a) { return '<div class="hbkv"><b>' + a[0] + '</b><span class="meta" style="text-align:right">' + a[1] + '</span></div>'; }).join('') + '</div>';
  }
  function cert() {
    if (SD.cert && w.finOf && w.finOf(SD.cert)) {
      return '<button type="button" class="lk sdback" onclick="sdCert(0)">← All certificates</button>' + intro('Certificate – ' + esc(w.cf(SD.cert).t), 'Download it as a PDF, add it to LinkedIn or share the certificate ID.') + safe('nxCert');
    }
    var ids = enrolled();
    var list = ids.map(function (k) {
      var c = w.cf(k), p = pct(k), fin = w.finOf ? w.finOf(k) : p >= 100, left = Math.max(0, w.nTot(k) - w.dnCnt(w.myE()[k], k));
      return '<div class="card sdcr' + (fin ? ' ok' : '') + '"><div class="sdcri">' + (fin ? '🎓' : '🔒') + '</div><div class="sdcrb"><b>' + esc(c.t) + '</b><span class="meta">' + (fin ? 'Certificate ID ' + esc(w.certIdFor ? w.certIdFor(w.US.email, k) : '') : left + ' lesson' + (left == 1 ? '' : 's') + ' to go · ' + p + '% complete') + '</span>' + (fin ? '' : '<div class="prog" style="margin-top:8px"><i style="width:' + p + '%"></i></div>') + '</div>' +
        (fin ? '<button class="btn" type="button" onclick="sdCert(' + k + ')">View certificate →</button>' : '<button class="btn o" type="button" onclick="sdOpen(' + k + ')">Continue learning →</button>') + '</div>';
    }).join('');
    return intro('Certification', 'Complete every lesson of a course to unlock its professional certificate. Then earn a global certification.') +
      (list || '<div class="card sde"><div style="font-size:40px">🎓</div><h3>No certificates yet</h3><p class="meta">Enroll in a course and complete it to get your certificate.</p><button class="btn" type="button" onclick="sdTab(\'explore\')">Explore courses →</button></div>') +
      '<h3 class="sds" style="margin-top:30px">Global certifications</h3><p class="meta" style="margin:-4px 0 12px">Google-certified programs with InGage training and career support.</p><div class="grid g3" id="sdgp"><p class="meta">Loading programs…</p></div>';
  }
  w.sdCert = function (k) { SD.cert = k || 0; if (k) w.LC = k; draw(); w.scrollTo(0, 0); };
  function alumni() {
    return intro('Alumni community', 'Connect with InGage graduates for referrals, project ideas and career advice. Opens when you complete a course.') + sub() + (gate('alumni') || safe('nxAlumni'));
  }
  var TABMAP = { jobs: 'jobs', cert: 'cert', resume: 'resume', alumni: 'alumni', prep: 'prep' };
  // the tools' own buttons ("Next: …", Apply, Join, Post) refresh the dashboard instead of leaving it
  function wrapTools() {
    var nv = w.nav; if (typeof nv == 'function' && !nv.__sd) { var n2 = function (h) { if (h == 'next' && location.hash == '#learn' && w.US && SD.tab != 'mine') { SD.cert = 0; return w.sdTab(TABMAP[w.NT] || 'jobs'); } return nv.apply(this, arguments); }; n2.__sd = 1; w.nav = n2; }
    var nr = w.nxRender; if (typeof nr == 'function' && !nr.__sd) { var r2 = function () { if (location.hash == '#learn' && w.US && TABMAP[SD.tab]) return draw(); return nr.apply(this, arguments); }; r2.__sd = 1; w.nxRender = r2; }
  }

  /* ---------- Profile ---------- */
  function profile() {
    var us = w.ld('sf_users', {}), u = us[w.US.email] || {}, ids = enrolled(), en = w.myE();
    var inp = function (id, lab, val, type) { return '<label for="' + id + '">' + lab + '</label><input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(val || '') + '">'; };
    var ini = String(w.US.name || '?').split(' ').map(function (x) { return x[0]; }).join('').slice(0, 2).toUpperCase();
    return '<div class="two sdpro"><div class="card"><div style="display:flex;gap:14px;align-items:center;margin-bottom:8px"><div class="sdav">' + esc(ini) + '</div><div><b style="font-size:18px">' + esc(w.US.name || '') + '</b><div class="meta" id="sdcode">' + (SD.stu && SD.stu.code ? 'Student ID: ' + esc(SD.stu.code) : '') + '</div></div></div>' +
      inp('sd_n', 'Full name', w.US.name) + inp('sd_p', 'Phone', u.ph, 'tel') + inp('sd_o', 'College / organisation', u.org || w.US.org) + inp('sd_c', 'City', u.city) +
      '<br><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" type="button" onclick="sdSave()">Save profile</button><button class="btn o" type="button" onclick="logout()">Log out</button></div></div>' +
      '<div class="card"><h3 style="margin-top:0">My enrolments</h3>' + (ids.length ? ids.map(function (k) {
        var c = w.cf(k), e = en[k] || {};
        return '<div class="sdenr"><div><b>' + esc(c.t) + '</b><div class="meta">' + pct(k) + '% complete' + (e.amt ? ' · Paid ' + w.fee(e.amt) : '') + (e.inv ? ' · Invoice ' + esc(e.inv) : '') + '</div></div>' + (e.amt ? '<button class="btn o hbsm" type="button" onclick="rcpt(null,' + k + ')">🧾 Receipt</button>' : '') + '</div>';
      }).join('') : '<p class="meta">No enrolments yet.</p>') + '</div></div>';
  }
  w.sdSave = function () {
    var v = function (i) { return String(($(i) || {}).value || '').trim(); }, us = w.ld('sf_users', {}), u = us[w.US.email] = us[w.US.email] || {};
    if (!v('sd_n')) return w.sw({ icon: 'warning', title: 'Please enter your name', confirmButtonText: 'OK' });
    if (v('sd_p') && !/^[+\d][\d\s-]{7,}$/.test(v('sd_p'))) return w.sw({ icon: 'warning', title: 'Please enter a valid phone number', confirmButtonText: 'OK' });
    u.n = v('sd_n'); u.ph = v('sd_p'); u.org = v('sd_o'); u.city = v('sd_c'); w.sv('sf_users', us);
    w.US.name = u.n; if (u.org) w.US.org = u.org; w.sv('sf_sess', w.US);
    w.sw({ toast: true, position: 'top-end', icon: 'success', title: 'Profile saved', timer: 1600, showConfirmButton: false }); draw();
  };

  /* ---------- drawing ---------- */
  var orig = null;
  function snap() { return [w.LC, w.LS, w.LTAB].join('|'); }
  function draw() { try { draw0(); } finally { SD.snap = snap(); if (w.dashTopBar) w.dashTopBar(); } }
  function side() { return '<aside class="sda">' + (w.dashTop ? w.dashTop('s') : '') + bar() + '<div class="dsp"></div>' + (w.dashBottom ? w.dashBottom() : '') + '</aside>'; }
  function draw0() {
    var lw = $('lw'); if (!lw || !w.US) return;
    if (w.dashSync) w.dashSync();
    if (SD.tab == 'mine' && SD.play && enrolled().length) {
      orig();
      var m = d.createElement('div'); m.className = 'sdm';
      while (lw.firstChild) m.appendChild(lw.firstChild);
      m.insertAdjacentHTML('afterbegin', '<button type="button" class="lk sdback" onclick="sdTab(\'mine\')">← All my courses</button>');
      var g = d.createElement('div'); g.className = 'sdl'; g.innerHTML = side(); g.appendChild(m); lw.appendChild(g);
      return;
    }
    if (w.vpStopAll) w.vpStopAll();
    lw.innerHTML = '<div class="sdl">' + side() + '<div class="sdm"><div class="sdpanel">' + ({ mine: mine, explore: explore, resume: resume, jobs: jobs, prep: prep, cert: cert, alumni: alumni, profile: profile }[SD.tab] || mine)() + '</div></div></div>';
    if (SD.tab == 'explore' || (SD.tab == 'cert' && !SD.cert)) programs();
    if (SD.tab == 'profile' && SD.stu === undefined && w.hubMyStudent) w.hubMyStudent(function (s) { SD.stu = s || null; var e = $('sdcode'); if (e && s && s.code) e.textContent = 'Student ID: ' + s.code; });
  }
  w.sdTab = function (t) { SD.tab = t; SD.play = false; SD.cert = 0; draw(); w.scrollTo(0, 0); };
  w.sdOpen = function (k) { w.LC = k; w.LS = null; SD.tab = 'mine'; SD.play = true; draw(); w.scrollTo(0, 0); };

  function css() {
    if ($('sdcss')) return; var s = d.createElement('style'); s.id = 'sdcss';
    s.textContent = '.sdh{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0 0 14px}.sdt{display:flex;gap:6px;flex-wrap:wrap;border-bottom:1px solid var(--ln,#e3e8ef);margin:0 0 22px}' +
      '.sdt button{border:0;background:none;padding:12px 16px;font:inherit;font-weight:700;color:#55606e;cursor:pointer;border-bottom:3px solid transparent;margin-bottom:-1px}.sdt button.on{color:var(--brt,#3d6b0e);border-bottom-color:var(--br,#7fae2e)}' +
      '.sdback{background:none;border:0;padding:0 0 14px;cursor:pointer;font:inherit;font-weight:700}.sde{text-align:center;padding:36px 20px}.sds{margin:0 0 8px}.sdcat{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px}' +
      '.sdp img{width:100%;border-radius:12px;aspect-ratio:16/9;object-fit:cover;display:block;margin-bottom:10px}.sdpa{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.sdtile h3{margin:8px 0 6px}' +
      '.sdav{width:54px;height:54px;border-radius:50%;background:var(--br,#7fae2e);color:#fff;display:grid;place-items:center;font-weight:800;font-size:20px}.sdenr{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid var(--ln,#eef1f5)}' +
      '.sdl{display:grid;grid-template-columns:240px minmax(0,1fr);gap:26px;align-items:start}.sda{position:sticky;top:84px;background:#fff;border:1px solid var(--ln,#e3e8ef);border-radius:16px;padding:16px 12px}.sda .sdh{flex-direction:column;align-items:flex-start;padding:0 6px 12px;border-bottom:1px solid var(--ln,#eef1f5)}.sda .sdh h2{font-size:19px}' +
      '.sda .sdt{flex-direction:column;flex-wrap:nowrap;border:0;margin:10px 0 0;gap:2px}.sda .sdt button{text-align:left;border:0;border-left:3px solid transparent;border-radius:10px;margin:0;padding:11px 12px}.sda .sdt button:hover{background:#f4f6f9}.sda .sdt button.on{background:#f1f6e8;border-left-color:var(--br,#7fae2e)}.sdm{min-width:0}' +
      '@media(max-width:900px){.sdl{grid-template-columns:1fr;gap:14px}.sda{position:static}.sda .sdt{flex-direction:row;flex-wrap:wrap}.sda .sdh{border:0;padding-bottom:0}}' +
      '.sdfor{margin:-6px 0 16px;font-size:14px;color:#55606e}.sdlock{border-color:#e3e8ef}.sdi{margin:0 0 18px}.sdi h3{margin:0 0 4px;font-size:22px}.sdi .meta{margin:0}.sdban{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin:0 0 20px;padding:16px 20px;border-radius:16px;background:#0f2340;color:#fff}.sdban b{display:block;margin-bottom:2px}.sdban .meta{color:#c9d5e5}.sdpp{padding:22px}.sdpph{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:0 0 10px}.sdpph span{font-weight:700;color:#3d6b0e}.sdck{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:8px}.sdck li{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border:1px solid #e3e8ef;border-radius:12px}.sdck li.on{background:#f3f9ea;border-color:#cfe5b0}.sdck label{display:flex;gap:12px;align-items:flex-start;margin:0;cursor:pointer;text-transform:none;letter-spacing:0;font-weight:400;flex:1}.sdck input{width:18px;height:18px;margin:2px 0 0;flex:none;accent-color:#5f8f1a}.sdck b{display:block;color:#0f1f3d}.sdck small{display:block;color:#6b7686;font-size:13px;margin-top:2px}.sdck li.on b{text-decoration:line-through;text-decoration-color:#7fae2e}.sdq{margin:8px 0 0;padding-left:20px;display:grid;gap:6px;color:#1f2d44}.sdcr{display:flex;align-items:center;gap:16px;margin:0 0 12px;padding:16px 18px}.sdcr.ok{border-color:#cfe5b0;background:#fbfdf7}.sdcri{font-size:28px;width:48px;height:48px;border-radius:12px;display:grid;place-items:center;background:#f1f3f6;flex:none}.sdcr.ok .sdcri{background:#e7f6d6}.sdcrb{flex:1;min-width:0}.sdcrb b{display:block}@media(max-width:640px){.sdcr{flex-wrap:wrap}.sdck li{flex-wrap:wrap}}.sdpro{align-items:start}.hbsm{padding:6px 10px!important;font-size:13px!important}@media(max-width:640px){.sdt button{padding:10px 10px;font-size:14px}}';
    d.head.appendChild(s);
  }

  function hook() {
    if (typeof w.renderLearn != 'function' || w.renderLearn.__sd) return;
    orig = w.renderLearn; wrapTools();
    var nw = function () {
      if (!w.US) return orig.apply(this, arguments);
      css();
      var entering = SD.last != '#learn';
      if (entering) { SD.tab = 'mine'; SD.play = SD.force; SD.force = false; SD.last = '#learn'; }
      else if (snap() !== SD.snap) { SD.tab = 'mine'; SD.play = true; } // a course, lesson or lesson tab was picked: show it
      draw();
    };
    nw.__sd = 1; w.renderLearn = nw;
    // the page may already show My Learning (opened at /courses#learn before this file loaded): show the dashboard
    SD.last = location.hash || '';
    if (SD.last == '#learn' && w.US && $('lw')) { css(); SD.tab = 'mine'; SD.play = false; draw(); }
    // "Continue learning" / "Start learning" on a course opens its lessons directly
    var en = w.enroll;
    if (typeof en == 'function' && !en.__sd) { var e2 = function (i) { if (w.US && w.myE()[i]) { SD.force = true; SD.tab = 'mine'; SD.play = true; } return en.apply(this, arguments); }; e2.__sd = 1; w.enroll = e2; }
    var pd = w.paid;
    if (typeof pd == 'function' && !pd.__sd) { var p2 = function () { SD.force = true; SD.play = true; SD.tab = 'mine'; return pd.apply(this, arguments); }; p2.__sd = 1; w.paid = p2; }
  }
  hook();
  w.addEventListener('load', hook);
  w.addEventListener('hashchange', function () { SD.last = location.hash || ''; });
})(window);
