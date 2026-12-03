/* ingage EduTech – Admin → Courses → Edit: the full course editor (every course, course 1 included).
 * - Modules (open by default; click a title to fold): title, module explanation, explanation video (title, link or
 *   upload, duration), lessons (type, title, duration, link or upload / reading text) and an MCQ test with settings
 *   (pass mark %, shuffle questions, shuffle options, 2–6 options per question).
 * - Course materials: PPT / PDF / Word / Excel files for the whole course (learners: My Learning → Resources, view only).
 * - Jobs & internships: tick the listings this course leads to, edit their details, or add a new one.
 * - IT Network System Administrator (course 1) can be switched from its course files to this editor; lesson and test
 *   ids stay the same, so learners keep their progress and scores.
 * Saving works as before (cxSave): learners get the change from Supabase (public.site_courses, see course-sync.js).
 */
(function (w) {
  'use strict';
  var esc = function (v) { return w.esc(v); };
  var FOLD = {}; // modules the admin folded in this visit (open by default)
  var DOCS = '.ppt,.pptx,.pdf,.doc,.docx,.xls,.xlsx';

  function up(path, acc, lbl) {
    return '<label class="btn o cxup" title="Upload a file from this computer">⬆ ' + lbl + '<input type="file" accept="' + acc + '" hidden onchange="cxUp(this,\'' + path + '\')"></label>';
  }
  function inp(path, v, ph, ex) { return '<input value="' + esc(v == null ? '' : v) + '" oninput="cxSet(\'' + path + '\',this.value)"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + (ex || '') + '>'; }
  function btn(a, args, txt, title, cls) { return '<button type="button" class="btn ' + (cls || 'o') + '"' + (title ? ' title="' + title + '" aria-label="' + title + '"' : '') + ' onclick="cxAct2(\'' + a + '\'' + (args.length ? ',' + args.join(',') : '') + ')">' + txt + '</button>'; }
  function pmOf(m, n) { var p = +m.pmk || 60; return Math.max(1, Math.min(n, Math.ceil(n * p / 100))); }

  /* ---------- curriculum ---------- */
  function lessonRow(m, mi, x, li) {
    var Q = 'cur.' + mi + '.ls.' + li;
    var link = x.ty == 'video' ? 'Video link * (YouTube, Vimeo, Google Drive or .mp4) or upload' : 'File link * (PPT, PDF, Word, Excel, Google Slides/Docs or Drive) or upload';
    return '<div class="cxl"><div class="cxlr" style="display:grid;grid-template-columns:200px 1fr 110px auto;gap:8px;align-items:end">' +
      '<div><label>Lesson type</label><select onchange="cxSet(\'' + Q + '.ty\',this.value);adRender()">' +
      [['video', '🎬 Video'], ['doc', '📑 Slides / docs'], ['read', '📄 Reading']].map(function (o) { return '<option value="' + o[0] + '"' + (x.ty == o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
      '<div><label>Lesson title *</label>' + inp(Q + '.t', x.t, 'e.g. Installing the tools') + '</div>' +
      '<div><label>Duration</label>' + inp(Q + '.du', x.du, '20 min') + '</div>' +
      '<div style="display:flex;gap:4px">' + btn('upl', [mi, li], '↑', 'Move lesson up') + btn('dnl', [mi, li], '↓', 'Move lesson down') + btn('dell', [mi, li], '✕', 'Remove lesson') + '</div></div>' +
      (x.ty == 'read'
        ? '<label>Lesson text *</label><textarea rows="4" oninput="cxSet(\'' + Q + '.tx\',this.value)" placeholder="Write the lesson. Leave an empty line between paragraphs.">' + esc(x.tx) + '</textarea>'
        : '<label>' + link + '</label><div class="cxrow">' + inp(Q + '.url', x.url, 'https://… or upload') + up(Q + '.url', x.ty == 'video' ? 'video/*' : DOCS, 'Upload') + '</div>') + '</div>';
  }
  function mcqBlock(m, mi) {
    var P = 'cur.' + mi, n = m.qs.length;
    var h = '<div class="cxq"><b class="cxh">📝 MCQ test</b>' +
      '<div class="cxq-set"><label>Pass mark (%)<input type="number" min="1" max="100" value="' + (+m.pmk || 60) + '" oninput="cxSet(\'' + P + '.pmk\',+this.value)"></label>' +
      '<label class="cxck"><input type="checkbox"' + (m.shq ? ' checked' : '') + ' onchange="cxSet(\'' + P + '.shq\',this.checked?1:0)"> Shuffle questions</label>' +
      '<label class="cxck"><input type="checkbox"' + (m.sho ? ' checked' : '') + ' onchange="cxSet(\'' + P + '.sho\',this.checked?1:0)"> Shuffle options</label></div>' +
      (n ? '<p class="meta" style="margin:0 0 6px">Learners need <b>' + pmOf(m, n) + ' of ' + n + '</b> to pass and unlock the next module. Tick the correct answer of each question.</p>' : '<p class="meta" style="margin:0">No questions: learners move on after the lessons.</p>');
    h += m.qs.map(function (q, qi) {
      var R = P + '.qs.' + qi;
      return '<div class="cxl"><div class="jb"><b>Question ' + (qi + 1) + '</b>' + btn('delq', [mi, qi], '✕ Remove', '') + '</div>' + inp(R + '.q', q.q, 'Question text *') +
        '<div class="cxopts">' + q.o.map(function (o, oi) {
          return '<div class="cxo"><input type="radio" name="cxq_' + mi + '_' + qi + '"' + (q.a == oi ? ' checked' : '') + ' onchange="cxSet(\'' + R + '.a\',' + oi + ')" title="Correct answer" aria-label="Option ' + 'ABCDEF'[oi] + ' is correct">' +
            inp(R + '.o.' + oi, o, 'Option ' + 'ABCDEF'[oi] + ' *') + (q.o.length > 2 ? btn('delo', [mi, qi, oi], '✕', 'Remove option') : '') + '</div>';
        }).join('') + '</div>' + (q.o.length < 6 ? btn('addo', [mi, qi], '+ Option', '') : '') + '</div>';
    }).join('');
    return h + btn('addq', [mi], '+ Add question', '') + '</div>';
  }
  function modCard(m, mi) {
    var P = 'cur.' + mi, open = !FOLD[m.u];
    return '<details class="card cxm"' + (open ? ' open' : '') + ' ontoggle="cxFoldOne(\'' + esc(m.u) + '\',this.open)">' +
      '<summary><span class="cxm-t"><b>Module ' + (mi + 1) + ':</b> ' + esc(m.t || '(add a title)') + '</span><span class="meta cxm-n">' + m.ls.length + ' lessons · ' + m.qs.length + ' MCQs' + (String(m.ev || '').trim() ? ' · 🎬 explanation video' : '') + '</span></summary>' +
      '<div class="cxm-b"><div class="cxm-act">' + btn('upm', [mi], '↑', 'Move module up') + btn('dnm', [mi], '↓', 'Move module down') + btn('delm', [mi], 'Remove module', '') + '</div>' +
      '<label>Module title *</label>' + inp(P + '.t', m.t, 'e.g. Getting started') +
      '<label>Module explanation <span class="meta cxsm">(learners see it at the start of the module)</span></label><textarea rows="3" oninput="cxSet(\'' + P + '.ex\',this.value)" placeholder="What this module covers and what learners will be able to do">' + esc(m.ex || '') + '</textarea>' +
      '<div class="cxev"><b class="cxh">🎬 Module explanation video</b> <span class="meta cxsm">optional · learners watch it first; this module’s slides become view-only attachments</span>' +
      '<div class="two"><div><label>Video title</label>' + inp(P + '.evt', m.evt, 'e.g. Module ' + (mi + 1) + ' explained') + '</div><div><label>Duration</label>' + inp(P + '.evd', m.evd, '12 min') + '</div></div>' +
      '<label>Video link or upload</label><div class="cxrow">' + inp(P + '.ev', m.ev, 'YouTube, Vimeo, Drive, .mp4 or upload') + up(P + '.ev', 'video/*', 'Upload video') + '</div></div>' +
      '<b class="cxh" style="display:block;margin:16px 0 4px">Lessons</b>' + (m.ls.length ? '' : '<p class="meta" style="margin:0">No lessons yet.</p>') +
      m.ls.map(function (x, li) { return lessonRow(m, mi, x, li); }).join('') + btn('addl', [mi], '+ Add lesson', '') +
      mcqBlock(m, mi) + '</div></details>';
  }
  w.cxCurEd = function (c) {
    (c.cur || []).forEach(function (m) { if (!m.u) m.u = w.cxUid(); m.ls = m.ls || []; m.qs = m.qs || []; });
    return '<p class="meta" style="margin:0 0 10px">Add modules, then lessons inside each. Lessons unlock in order; a module’s MCQ test must be passed before the next module. Click a module title to fold or open it.</p>' +
      (c.cur.length > 1 ? '<div class="cxtools"><button type="button" class="btn o" onclick="cxFoldAll(0)">Open all modules</button><button type="button" class="btn o" onclick="cxFoldAll(1)">Fold all modules</button></div>' : '') +
      c.cur.map(modCard).join('') + '<button type="button" class="btn" onclick="cxAct(\'addm\')">+ Add module</button>';
  };
  w.cxFoldOne = function (u, open) { if (open) delete FOLD[u]; else FOLD[u] = 1; };
  w.cxFoldAll = function (fold) { (w.CED.cur || []).forEach(function (m) { if (fold) FOLD[m.u] = 1; else delete FOLD[m.u]; }); w.adRender(); };

  /* ---------- extra editor actions ---------- */
  w.cxAct2 = function (a, mi, x, y) {
    var c = w.CED, cur = c.cur, m = cur && cur[mi];
    if (a == 'addo') { var q = m.qs[x]; if (q.o.length < 6) q.o.push(''); }
    else if (a == 'delo') { var q2 = m.qs[x]; if (q2.o.length > 2) { q2.o.splice(y, 1); if (q2.a == y) q2.a = 0; else if (q2.a > y) q2.a--; } }
    else if (a == 'addmat') { (c.mat = c.mat || []).push({ u: w.cxUid(), t: '', url: '' }); }
    else if (a == 'delmat') { if (!w.confirmDel('material')) return; c.mat.splice(mi, 1); }
    else if (a == 'upmat' && mi > 0) c.mat.splice(mi - 1, 0, c.mat.splice(mi, 1)[0]);
    else if (a == 'dnmat' && mi < c.mat.length - 1) c.mat.splice(mi + 1, 0, c.mat.splice(mi, 1)[0]);
    else { w.cxAct(a, mi, x); return; } // module / lesson / question actions
    w.adRender();
  };

  /* ---------- course materials ---------- */
  w.cxMatEd = function (c) {
    var L = c.mat || [];
    return '<h3 style="margin:24px 0 4px">4. Course materials</h3><p class="meta" style="margin:0 0 8px">PPT, PDF, Word or Excel files for the whole course. Learners open them in <b>My Learning → Resources</b>, view only (no download).</p>' +
      L.map(function (x, k) {
        var P = 'mat.' + k;
        return '<div class="cxl"><div class="cxlr" style="display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end"><div><label>Title *</label>' + inp(P + '.t', x.t, 'e.g. Lab manual') + '</div>' +
          '<div style="display:flex;gap:4px">' + btn('upmat', [k], '↑', 'Move up') + btn('dnmat', [k], '↓', 'Move down') + btn('delmat', [k], '✕', 'Remove material') + '</div></div>' +
          '<label>File link or upload *</label><div class="cxrow">' + inp(P + '.url', x.url, 'https://… or upload') + up(P + '.url', DOCS, 'Upload') + '</div></div>';
      }).join('') + btn('addmat', [], '+ Add material', '');
  };

  /* ---------- jobs & internships ---------- */
  // CEJ / CEJR: working copies of JOBS / JR while a course is open in the editor; written back when the course is saved
  function jobRow(ji) {
    var j = w.CEJ[ji];
    return '<div class="cxl"><div class="two"><div><label>Title *</label><input value="' + esc(j[0]) + '" oninput="CEJ[' + ji + '][0]=this.value"></div>' +
      '<div><label>Type &amp; details *</label><input value="' + esc(j[1]) + '" oninput="CEJ[' + ji + '][1]=this.value" placeholder="Internship · 3 months · Stipend"></div></div>' +
      '<label>Description</label><input value="' + esc(j[2] || '') + '" oninput="CEJ[' + ji + '][2]=this.value" placeholder="What the role does"></div>';
  }
  w.cxJobsEd = function (c) {
    if (!w.CEJ || !w.CEJR) startJobs();
    var one = w.CE == 1, J = w.CEJ, mine;
    var h = '<h3 style="margin:24px 0 4px">5. Jobs &amp; internships</h3>';
    if (one) {
      var R = w.CEJR, set = {};
      Object.keys(R).forEach(function (k) { (R[k] || []).forEach(function (i) { set[i] = 1; }); });
      mine = Object.keys(set).map(Number).filter(function (i) { return J[i]; });
      h += '<p class="meta" style="margin:0 0 8px">Each listing unlocks when a learner completes its module (change the module links in the <b>Jobs &amp; internships</b> tab). Edit the details here or add a new listing.</p>';
    } else {
      mine = (c.jobs || []).filter(function (i) { return J[i]; });
      h += '<p class="meta" style="margin:0 0 8px">Tick the roles this course prepares for. Learners see them on the Career page and get an eligibility popup after each module.</p>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:6px">' + J.map(function (j, ji) {
          return j[3] ? '' : '<label class="cxck" style="font-size:14px"><input type="checkbox"' + (c.jobs.indexOf(ji) > -1 ? ' checked' : '') + ' onchange="cxJobTick(' + ji + ',this.checked)">' + esc(j[0]) + '</label>';
        }).join('') + '</div>';
    }
    h += (mine.length ? '<details class="cxjd" open><summary><b>Edit details of this course’s listings (' + mine.length + ')</b></summary>' + mine.map(jobRow).join('') + '</details>' : '');
    var mods = one ? (w.CED.cur && w.CED.cur.length ? w.CED.cur.map(function (m) { return m.t; }) : w.MD.map(function (m) { return m.t; })) : null;
    h += '<div class="cxl cxjadd"><b>+ Add a new job or internship</b><div class="two"><div><label for="cxj_t">Title *</label><input id="cxj_t" placeholder="e.g. Junior QA Tester"></div>' +
      '<div><label for="cxj_k">Type *</label><select id="cxj_k"><option>Internship</option><option>Full-time</option><option>Part-time</option><option>Traineeship</option><option>Contract</option></select></div></div>' +
      '<div class="two"><div><label for="cxj_x">Details</label><input id="cxj_x" placeholder="3 months · Chennai / Remote · Stipend"></div><div><label for="cxj_d">Description</label><input id="cxj_d" placeholder="What the role does"></div></div>' +
      (one ? '<label for="cxj_m">Unlocks after module</label><select id="cxj_m">' + mods.map(function (t, n) { return '<option value="' + (n + 1) + '">Module ' + (n + 1) + ': ' + esc(t) + '</option>'; }).join('') + '</select>' : '') +
      '<button type="button" class="btn" style="margin-top:10px" onclick="cxJobAdd()">Add to this course</button></div>';
    return h;
  };
  w.cxJobTick = function (ji, on) { var a = w.CED.jobs, p = a.indexOf(ji); if (on && p < 0) a.push(ji); if (!on && p > -1) a.splice(p, 1); };
  w.cxJobAdd = function () {
    var g = function (id) { var e = w.$(id); return e ? String(e.value || '').trim() : ''; };
    var t = g('cxj_t'), k = g('cxj_k'), x = g('cxj_x'), d = g('cxj_d');
    if (!t) { w.sw({ icon: 'warning', title: 'Add a job title', confirmButtonText: 'OK' }); return; }
    var i = w.CEJ.push([t, k + (x ? ' · ' + x : ''), d]) - 1;
    if (w.CE == 1) { var m = +g('cxj_m') || 1, R = w.CEJR; (R[m] = R[m] || []).push(i); }
    else w.CED.jobs.push(i);
    w.adRender();
    w.sw({ toast: true, position: 'top-end', icon: 'success', title: 'Added. Save the course to publish it.', timer: 2200, showConfirmButton: false });
  };

  /* ---------- course 1: switch to the editable curriculum ---------- */
  w.cx1Convert = function () {
    var DM = w.DRIVE_MEDIA, mv = (w.CED && w.CED.mv) || {};
    var slide = function (f) { var k = String(f).replace(/\.pptx?$/i, ''); return DM && DM.s3Slide ? DM.s3Slide(k) : 'slides/' + f; };
    var vid = function (p) { return DM && DM.s3Video ? DM.s3Video(p) : p + '.mp4'; };
    w.CED.cur = w.MD.map(function (x, n) {
      var k = n + 1, ls = [];
      x.p.forEach(function (p, j) {
        var id = 'm' + k + 'p' + (j + 1);
        ls.push({ u: id, id: id, ty: 'doc', t: p[2], du: p[1] + ' slides', url: slide(p[0]), tx: '' });
        var parts = p[3] ? [].concat(p[3]) : [];
        parts.forEach(function (v, q) {
          var vid0 = 'm' + k + 'v' + (j + 1), vid1 = q ? vid0 + '-' + (q + 1) : vid0;
          ls.push({ u: vid1, id: vid1, ty: 'video', t: p[2] + (parts.length > 1 ? ' (part ' + (q + 1) + ')' : ''), du: q ? '' : (p[4] || ''), url: vid(v), tx: '' });
        });
      });
      var qs = ((w.NQ && w.NQ[k]) || w.QSET['m' + k + 'q'] || []).map(function (q) { return { q: q[0], o: q[1].slice(), a: q[2] }; });
      return { u: 'm' + k, t: x.t, ls: ls, qs: qs, qid: 'm' + k + 'q', evid: 'm' + k + 'ev', ev: mv[n] || '', pmk: 60 };
    });
    w.adRender();
    w.sw({ icon: 'success', title: 'Curriculum is now editable', html: 'All ' + w.CED.cur.length + ' modules, their slides, videos and MCQ tests are loaded into the editor.<br>Learners keep their progress. Click <b>Save course</b> to publish your changes.', confirmButtonText: 'OK' });
  };

  /* ---------- editor state: materials and job copies ---------- */
  function wrap(n, after) { var f = w[n]; if (typeof f != 'function') return; w[n] = function () { var r = f.apply(this, arguments); after.apply(this, arguments); return r; }; }
  function startJobs() { w.CEJ = JSON.parse(JSON.stringify(w.JOBS)); w.CEJR = JSON.parse(JSON.stringify(w.JR || {})); }
  wrap('cxEdit', function (i) {
    var c = w.cf(i); if (!w.CED || !c) return;
    w.CED.mat = JSON.parse(JSON.stringify(c.mat || []));
    (w.CED.cur || []).forEach(function (m) { if (!m.u) m.u = w.cxUid(); });
    startJobs(); w.adRender();
  });
  wrap('cxNew', function () { if (w.CED) { w.CED.mat = []; startJobs(); w.adRender(); } });
  var _save = w.cxSave;
  if (_save) w.cxSave = function () {
    var cej = w.CEJ, cejr = w.CEJR, ced = w.CED;
    var r = _save.apply(this, arguments);
    if (w.CED == null && ced && cej) { // saved: publish the edited job listings too
      var chJ = JSON.stringify(cej) != JSON.stringify(w.JOBS), chR = JSON.stringify(cejr) != JSON.stringify(w.JR || {});
      if (chJ) { w.JOBS = cej; w.sv('sf_jobs', cej); }
      if (chR) { w.JR = cejr; w.sv('sf_jr', cejr); }
      w.CEJ = null; w.CEJR = null;
      if ((chJ || chR) && w.courseSyncPush) setTimeout(function () { w.courseSyncPush(true); }, 120);
    }
    return r;
  };

  /* ---------- learner side ---------- */
  // module explanation text above the first step of the module
  var _player = w.cxPlayer;
  if (_player) w.cxPlayer = function (l) {
    var h = _player.apply(this, arguments);
    return l && l.ex ? '<div class="card mex"><b>📘 About this module</b><p>' + esc(l.ex).replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br>') + '</p></div>' + h : h;
  };
  // course materials in My Learning → Resources
  function mats(c) { return (c && c.mat || []).filter(function (x) { return x && String(x.url || '').trim(); }); }
  w.matHtml = function (c) {
    var L = mats(c); if (!L.length) return '';
    return '<h4 style="margin:16px 0 8px">📎 Course materials</h4><p class="meta" style="margin:0 0 8px">Open a file to read it here. View only.</p>' +
      L.map(function (x, k) { return '<details class="matd" ontoggle="matOpen(this,' + c.i + ',' + k + ')"><summary>' + esc(x.t || 'Material ' + (k + 1)) + '</summary><div class="matb"></div></details>'; }).join('');
  };
  w.matOpen = function (el, ci, k) {
    if (!el.open) return;
    var b = el.querySelector('.matb'); if (!b || b.getAttribute('data-on')) return; b.setAttribute('data-on', '1');
    var x = mats(w.cf(ci))[k]; if (!x) return;
    var v = /\.(mp4|m4v|webm|mov|ogg)(\?|#|$)/i.test(x.url) || /youtu|vimeo/i.test(x.url);
    b.innerHTML = w.cxPlayer({ id: 'mat_' + ci + '_' + k, t: x.t, cx: { ty: v ? 'video' : 'doc', url: String(x.url).trim() } });
  };

  var css = '.cxm{margin:12px 0;background:var(--sf2);padding:0}.cxm>summary{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:14px 16px;cursor:pointer;list-style:none}' +
    '.cxm>summary::-webkit-details-marker{display:none}.cxm>summary:before{content:"▸";margin-right:6px;transition:transform .2s;display:inline-block}.cxm[open]>summary:before{transform:rotate(90deg)}' +
    '.cxm-t{flex:1;min-width:200px}.cxm-n{font-size:12.5px}.cxm-b{padding:0 16px 16px}.cxm-act{display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap}' +
    '.cxl{border:1px solid var(--ln);border-radius:12px;padding:12px;margin:8px 0;background:var(--sf)}.cxh{font-size:15px}.cxsm{text-transform:none;letter-spacing:0;font-weight:500;font-size:12.5px}' +
    '.cxev{border:1px dashed var(--ln2,var(--ln));border-radius:12px;padding:12px;margin:14px 0 4px}.cxq{margin-top:18px}' +
    '.cxq-set{display:flex;gap:14px;flex-wrap:wrap;align-items:flex-end;margin:6px 0 8px}.cxq-set label{margin:0}.cxq-set input[type=number]{width:110px;display:block;margin-top:4px}' +
    '.cxck{display:flex;gap:8px;align-items:center;text-transform:none;letter-spacing:0;font-weight:500;margin:0}.cxck input{width:auto;margin:0}' +
    '.cxopts{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;margin:8px 0}.cxo{display:flex;gap:6px;align-items:center}.cxo input[type=radio]{width:auto;flex:none}.cxo input:not([type]){flex:1;min-width:0}.cxo .btn{padding:6px 10px}' +
    '.cxup{text-transform:none;letter-spacing:0}.cxtools{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 6px}.cxjd{margin:12px 0}.cxjd>summary{cursor:pointer;margin-bottom:4px}.cxjadd{margin-top:14px;background:var(--sf2)}' +
    '.mex{background:var(--soft);margin:0 0 12px;line-height:1.65}.mex p{margin:6px 0 0}' +
    '.matd{border:1px solid var(--ln);border-radius:12px;margin:8px 0;background:var(--sf)}.matd>summary{cursor:pointer;padding:12px 14px;font-weight:600}.matb{padding:0 12px 12px}' +
    '@media(max-width:600px){.cxm>summary{padding:12px 10px}.cxm-b{padding:0 10px 12px}.cxl{padding:10px}.cxev{padding:10px}}';
  try { var st = w.document.createElement('style'); st.textContent = css; w.document.head.appendChild(st); } catch (e) { /* no head */ }
})(window);
