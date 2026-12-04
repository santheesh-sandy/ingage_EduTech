/* ingage EduTech – student dashboard (My Learning, #learn).
 * Signed-in learners get their own dashboard with four tabs:
 *   My courses  – the courses they paid for / enrolled in, with progress; opening one shows the lesson player
 *   Explore     – InGage courses (by category) and InGage + Google programs (Admin → Career Hub → Courses)
 *   Career Hub  – jobs & internships for their courses, Career Readiness Challenge, Career Hub
 *   Profile     – name, phone, college, city, student ID, enrolled courses and payment receipts
 * The lesson player itself is unchanged (renderLearn in index.html).
 */
(function (w) {
  'use strict';
  var d = w.document, $ = function (i) { return d.getElementById(i); };
  var esc = function (v) { return w.esc(v); };
  var SD = { tab: 'mine', play: false, force: false, last: '', cat: 'All', stu: undefined };
  var HUB = 'https://portal.ingageedutech.com';

  function enrolled() { var e = w.myE ? w.myE() : {}; return Object.keys(e).filter(function (k) { return w.cf(k); }); }
  function pct(ci) { var e = w.myE()[ci], t = w.nTot(ci) || 1; return Math.min(100, Math.round(w.dnCnt(e, ci) / t * 100)); }

  function bar() {
    var n = enrolled().length, T = [['mine', '📚 My courses' + (n ? ' (' + n + ')' : '')], ['explore', '🧭 Explore'], ['hub', '💼 Career Hub'], ['profile', '👤 Profile']];
    var nm = String((w.US && w.US.name) || '').split(' ')[0] || 'there';
    return '<div class="sdh"><div><h2 style="margin:0">Hi, ' + esc(nm) + ' 👋</h2><p class="meta" style="margin:4px 0 0">Your student dashboard</p></div></div>' +
      '<div class="sdt" role="tablist">' + T.map(function (t) { var on = SD.tab == t[0] && !(t[0] == 'mine' && SD.play && false); return '<button type="button" role="tab" aria-selected="' + on + '" class="' + (on ? 'on' : '') + '" onclick="sdTab(\'' + t[0] + '\')">' + t[1] + '</button>'; }).join('') + '</div>';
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

  /* ---------- Career Hub ---------- */
  function hub() {
    var ids = enrolled(), jobs = ids.map(function (k) { var c = w.cf(k), h = w.careerAside ? w.careerAside(c, { mi: null }) : ''; return h ? '<div class="card"><b class="meta" style="display:block;margin-bottom:4px">' + esc(c.t) + '</b>' + h + '</div>' : ''; }).join('');
    var tile = function (e, t, s, act) { return '<div class="card sdtile">' + '<div style="font-size:30px">' + e + '</div><h3>' + t + '</h3><p class="meta">' + s + '</p>' + act + '</div>'; };
    return '<div class="grid g3">' +
      tile('💼', 'Internships & jobs', 'Openings from our hiring partners. Apply with one click.', $('internship') ? '<button class="btn" type="button" onclick="nav(\'internship\')">See openings →</button>' : '<a class="btn" target="_blank" rel="noopener" href="' + HUB + '">See openings ↗</a>') +
      tile('🎯', 'Career Readiness Challenge', 'Check how job-ready you are and get your score out of 125.', '<a class="btn o" target="_blank" rel="noopener" href="' + HUB + '/career-readiness">Take the challenge ↗</a>') +
      tile('🚀', 'Career Hub', 'Hackathons, live sessions, announcements and more.', '<a class="btn o" target="_blank" rel="noopener" href="' + HUB + '">Open Career Hub ↗</a>') + '</div>' +
      (jobs ? '<h3 class="sds" style="margin-top:30px">Roles your courses prepare you for</h3><div class="grid g2">' + jobs + '</div>' : '<p class="meta" style="margin-top:20px">Enroll in a course to see the roles it prepares you for.</p>');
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
  function draw() { try { draw0(); } finally { SD.snap = snap(); } }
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
    lw.innerHTML = '<div class="sdl">' + side() + '<div class="sdm"><div class="sdpanel">' + ({ mine: mine, explore: explore, hub: hub, profile: profile }[SD.tab] || mine)() + '</div></div></div>';
    if (SD.tab == 'explore') programs();
    if (SD.tab == 'profile' && SD.stu === undefined && w.hubMyStudent) w.hubMyStudent(function (s) { SD.stu = s || null; var e = $('sdcode'); if (e && s && s.code) e.textContent = 'Student ID: ' + s.code; });
  }
  w.sdTab = function (t) { SD.tab = t; SD.play = false; draw(); w.scrollTo(0, 0); };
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
      '.sdpro{align-items:start}.hbsm{padding:6px 10px!important;font-size:13px!important}@media(max-width:640px){.sdt button{padding:10px 10px;font-size:14px}}';
    d.head.appendChild(s);
  }

  function hook() {
    if (typeof w.renderLearn != 'function' || w.renderLearn.__sd) return;
    orig = w.renderLearn;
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
