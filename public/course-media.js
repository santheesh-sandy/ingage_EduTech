/* ingage EduTech – admin uploads of course videos and slides, served only inside the site.
 * - Admin → Courses → Edit: "⬆ Upload video" / "⬆ Upload" next to a lesson link or a module explanation video.
 *   The file goes to the PRIVATE Supabase Storage bucket "course-media" under c<course id>/…, and the lesson link
 *   becomes "sbm:c<course id>/<file>". Only staff can upload (supabase/migrations/*_course_media.sql).
 * - In My Learning, an "sbm:" link is turned into a signed link that works for one hour, and only for staff and
 *   learners enrolled in that course. Copying the link elsewhere stops working when it expires.
 * - Without Supabase (demo mode) uploads are not possible; paste a link (YouTube, Vimeo, Drive, .mp4, .pptx) instead.
 */
(function (w) {
  'use strict';
  var BUCKET = 'course-media', TTL = 3600, CACHE = {};
  var MIME = { mp4: 'video/mp4', m4v: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', ogg: 'video/ogg', ogv: 'video/ogg',
    pdf: 'application/pdf', ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' };
  function maxMB() { return (w.CFG && +w.CFG.maxUploadMB) || 50; }
  function sbReady() { return !!(w.sbOn && w.sbOn() && w.sbGet); }
  function staff() { return sbReady() && !!(w.CLOUD && w.CLOUD.staff); }
  function ext(n) { var m = /\.([a-z0-9]+)$/i.exec(String(n || '')); return m ? m[1].toLowerCase() : ''; }
  function safe(n) { return String(n).toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/^-+|-+$/g, '').slice(-80) || 'file'; }
  function mb(n) { return (n / 1048576).toFixed(n < 10485760 ? 1 : 0); }
  w.sbmKey = function (u) { var m = /^sbm:(.+)$/.exec(String(u || '').trim()); return m ? m[1] : null; };

  function failMsg(m) {
    m = String(m || '');
    if (/bucket not found/i.test(m)) return 'File storage is not set up yet. Run supabase/migrations/20261203090000_course_media.sql in Supabase (SQL Editor), then try again.';
    if (/exceed|too large|payload|413|maximum allowed size/i.test(m)) return 'The file is larger than the storage limit (' + maxMB() + ' MB). Compress it or paste a link instead.';
    if (/mime|content type|not supported/i.test(m)) return 'This file type is not allowed. Upload .mp4, .webm or .mov videos, or .pptx / .pdf / .docx / .xlsx files. (Run the latest course_media SQL to allow Word and Excel files.)';
    if (/row-level|policy|unauthori|403|jwt/i.test(m)) return 'Only staff accounts can upload. Log in to Admin with your staff email.';
    return 'Upload failed: ' + m;
  }

  /* ---------- admin: upload a file for a lesson / module ---------- */
  w.cxUp = function (inp, path) {
    var f = inp.files && inp.files[0]; inp.value = ''; if (!f) return;
    var x = ext(f.name), video = /^video\//.test(f.type) || /^(mp4|m4v|webm|mov|ogg|ogv)$/.test(x), deck = /^(pptx?|pdf|docx?|xlsx?)$/.test(x);
    var wantV = /\.ev$|^mv\./.test(path) || (inp.accept || '').indexOf('video') > -1 && (inp.accept || '').indexOf('pdf') < 0;
    if (wantV ? !video : !(video || deck)) { w.sw({ icon: 'warning', title: 'Choose a ' + (wantV ? 'video file' : 'video, slides or document file'), text: wantV ? 'Use .mp4 (best), .webm or .mov.' : 'Use .mp4 / .webm / .mov videos, or .pptx / .pdf / .docx / .xlsx files.', confirmButtonText: 'OK' }); return; }
    if (f.size > maxMB() * 1048576) { w.sw({ icon: 'warning', title: 'File too large (' + mb(f.size) + ' MB)', html: 'The upload limit is <b>' + maxMB() + ' MB</b>. Compress the video (for example HandBrake, 720p), or upload it to YouTube as <b>Unlisted</b> / to S3 and paste the link.', confirmButtonText: 'OK' }); return; }
    if (!staff()) { w.sw({ icon: 'info', title: 'Staff sign-in needed to upload', html: sbReady() ? 'You are using the local admin login. Log out and log in to Admin with your <b>staff email</b> to upload files.<br>You can paste a video link instead.' : 'Uploading needs Supabase (live site) and a staff account. Paste a video or slides link instead.', confirmButtonText: 'OK' }); return; }
    var ci = (w.CED && w.CED.i) || 0, key = 'c' + ci + '/' + Date.now().toString(36) + '-' + safe(f.name);
    w.sw({ title: 'Uploading…', html: '<b>' + w.esc(f.name) + '</b> · ' + mb(f.size) + ' MB<br>Keep this tab open until it finishes.', allowOutsideClick: false, allowEscapeKey: false, showConfirmButton: false,
      didOpen: function () { if (w.Swal && w.Swal.showLoading) w.Swal.showLoading(); } });
    var done = function (err) {
      if (w.Swal && w.Swal.close) w.Swal.close();
      if (err) { w.sw({ icon: 'error', title: 'Upload failed', text: failMsg(err), confirmButtonText: 'OK' }); return; }
      if (w.CED) w.cxSet(path, 'sbm:' + key);
      if (w.adRender) w.adRender();
      w.sw({ icon: 'success', title: 'Uploaded ✓', html: '<b>' + w.esc(f.name) + '</b> is attached.<br>Click <b>Save course</b> to publish it to learners.', confirmButtonText: 'OK' });
    };
    w.sbGet(function (c) {
      c.storage.from(BUCKET).upload(key, f, { contentType: MIME[x] || f.type || 'application/octet-stream', upsert: false, cacheControl: '3600' })
        .then(function (r) { done(r && r.error ? r.error.message || 'error' : null); }, function (e) { done((e && e.message) || 'network error'); });
    });
  };

  /* ---------- learner: private files play through short-lived signed links ---------- */
  function signed(key, cb) {
    var h = CACHE[key]; if (h && h.exp > Date.now()) { cb(h.url); return; }
    if (!sbReady()) { cb(null, 'off'); return; }
    w.sbGet(function (c) {
      c.storage.from(BUCKET).createSignedUrl(key, TTL).then(function (r) {
        var u = r && r.data && (r.data.signedUrl || r.data.signedURL);
        if (!u) { cb(null, (r && r.error && r.error.message) || 'denied'); return; }
        CACHE[key] = { url: u, exp: Date.now() + (TTL - 300) * 1000 }; cb(u);
      }, function (e) { cb(null, (e && e.message) || 'network'); });
    });
  }
  function resolveAll() {
    var els = w.document.querySelectorAll('[data-sbm]');
    Array.prototype.forEach.call(els, function (el) {
      if (el.getAttribute('data-busy')) return; el.setAttribute('data-busy', '1');
      var key = el.getAttribute('data-sbm'), id = el.getAttribute('data-lid');
      signed(key, function (u, err) {
        if (!el.isConnected) return;
        if (!u) { el.outerHTML = '<div class="vm"><b>🔒 This file opens only for enrolled learners</b><br>' + (err == 'off' ? 'It is stored on the live site.' : 'Please log in again. If it still does not open, ask the admin.') + '</div>'; return; }
        var l = PEND[id]; if (!l) return;
        // a signed link keeps the file name (…/c5/abc-intro.mp4?token=…), so the player picks the right viewer
        el.outerHTML = _player(Object.assign({}, l, { cx: Object.assign({}, l.cx, { url: u }) }));
      });
    });
  }
  var PEND = {}, _player = w.cxPlayer;
  if (_player) {
    w.cxPlayer = function (l) {
      var key = l && l.cx && w.sbmKey(l.cx.url);
      if (!key || l.cx.ty == 'read') return _player.apply(this, arguments);
      PEND[l.id] = l; setTimeout(resolveAll, 0);
      return '<div class="vm" data-sbm="' + w.esc(key) + '" data-lid="' + w.esc(l.id) + '">⏳ Loading ' + (l.cx.ty == 'video' ? 'video' : 'slides') + '…</div>';
    };
  }
  w.sbmResolve = resolveAll;
})(window);
