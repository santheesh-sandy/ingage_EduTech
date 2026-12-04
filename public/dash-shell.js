/* ingage EduTech – dashboard shell for the student dashboard (#learn, student-dash.js) and Admin (#admin, career-hub.js).
 * When a signed-in user is on their dashboard, only the dashboard shows: no site header, footer or chatbot.
 * A fixed left sidebar holds the logo, the user, the menu and Log out (Log out goes back to the website).
 * In the website (Edutech, /courses) the site header is hidden too while body.lms-dash is set (Navbar.jsx).
 */
(function (w) {
  'use strict';
  var d = w.document;
  function $(i) { return d.getElementById(i); }
  function esc(s) { return w.esc ? w.esc(s) : String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }

  function on() { var h = location.hash || ''; return !!w.US && ((h == '#learn' && w.US.role != 'a') || (h == '#admin' && w.US.role == 'a')); }
  function sync() { d.body.classList.toggle('dash-on', on()); }
  w.dashSync = sync;

  // top of the sidebar: logo + who is signed in
  w.dashTop = function (role) {
    var u = w.US || {}, nm = String(u.name || u.email || '').trim(), ini = nm.split(/\s+/).map(function (p) { return p.charAt(0); }).join('').slice(0, 2).toUpperCase() || '🙂';
    return '<div class="dsb"><span class="dsb1">ingage</span><span class="dsb2">EduTech</span></div>' +
      '<div class="dsu"><span class="dsav">' + esc(ini) + '</span><span><b>' + esc(nm || 'Signed in') + '</b><small>' + (role == 'a' ? 'Admin dashboard' : 'Student dashboard') + '</small></span></div>';
  };
  // bottom of the sidebar
  w.dashBottom = function () { return '<button type="button" class="dso" onclick="logout()">⎋ Log out</button>'; };

  var css = 'body.dash-on>header,body.dash-on>footer,body.dash-on .aiw,body.dash-on .ai-fab{display:none!important}' +
    'body.dash-on{background:#f4f6f9}body.dash-on .v.on{padding:0;animation:none}' +
    'body.dash-on #learn>.w,body.dash-on #admin>.w{max-width:none;margin:0;padding:28px 32px 48px 312px}' +
    'body.dash-on #learn .fbar{display:none}body.dash-on #admin>.w>p.sub{display:none}body.dash-on #admin>.w>h2{font-size:26px;margin:0 0 18px}' +
    'body.dash-on .sdl,body.dash-on .adl{display:block}' +
    'body.dash-on .sda,body.dash-on .ads{position:fixed;left:0;top:0;bottom:0;width:280px;max-height:none;margin:0;border:0;border-right:1px solid #e3e8ef;border-radius:0;background:#fff;padding:20px 16px;overflow-y:auto;display:flex;flex-direction:column;z-index:50;box-shadow:none}' +
    '.dsb{display:flex;flex-direction:column;line-height:1;padding:2px 8px 18px}.dsb1{font-size:30px;font-weight:800;color:#7fae2e;letter-spacing:-.02em}.dsb2{font-size:21px;font-weight:800;color:#15428f}' +
    '.dsu{display:flex;align-items:center;gap:10px;padding:12px 10px;margin:0 0 12px;border-radius:14px;background:#f4f6f9}.dsu b{display:block;font-size:14.5px;line-height:1.25;word-break:break-word}.dsu small{display:block;color:#6b7686;font-size:12px;margin-top:2px}' +
    '.dsav{width:40px;height:40px;flex:none;border-radius:50%;background:var(--br,#7fae2e);color:#fff;display:grid;place-items:center;font-weight:800;font-size:15px}' +
    '.dso{margin-top:auto;position:sticky;bottom:0;box-shadow:0 -12px 14px #fff;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;border:0;background:#0b3272;color:#fff;border-radius:999px;padding:11px 18px;font:700 14px Inter,sans-serif;cursor:pointer;transition:background .2s,transform .2s}.dso:hover{background:#082657;transform:translateY(-1px)}' +
    '.dsp{flex:1}' +
    'body.dash-on .sda .sdh{display:none}' +
    '@media(max-width:900px){body.dash-on #learn>.w,body.dash-on #admin>.w{padding:0 14px 40px}' +
    'body.dash-on .sda,body.dash-on .ads{position:static;width:auto;border-right:0;border-bottom:1px solid #e3e8ef;margin:0 -14px 16px;padding:14px}' +
    '.dsb{flex-direction:row;gap:6px;align-items:baseline;padding-bottom:10px}.dsb1{font-size:24px}.dsb2{font-size:18px}.dso{margin-top:12px;width:auto;align-self:flex-start;position:static;box-shadow:none;padding:9px 18px}}';
  try { var st = d.createElement('style'); st.id = 'dashcss'; st.textContent = css; d.head.appendChild(st); } catch (e) { /* no head */ }

  /* one theme for the whole site: alerts (SweetAlert) and the Log in / Log out buttons look like the website's */
  var theme = '.swal2-popup{border-radius:20px!important;font-family:Inter,system-ui,sans-serif!important;padding:26px 24px 22px!important}' +
    '.swal2-title{color:#0f1f3d!important;font-weight:800!important;font-size:21px!important;line-height:1.3!important}' +
    '.swal2-html-container{color:#3d4a5c!important;font-size:15px!important;line-height:1.55!important}' +
    '.swal2-actions{gap:10px!important;margin-top:18px!important}' +
    '.swal2-styled{border-radius:999px!important;font:700 14px Inter,system-ui,sans-serif!important;padding:11px 24px!important;margin:0!important;box-shadow:none!important;transition:background .2s,transform .2s!important}' +
    '.swal2-styled:hover{transform:translateY(-1px)}' +
    '.swal2-styled.swal2-confirm{background:#0b3272!important;color:#fff!important;border:0!important}.swal2-styled.swal2-confirm:hover{background:#082657!important}' +
    '.swal2-styled.swal2-cancel{background:#fff!important;color:#0f1f3d!important;border:1.5px solid #d5dce6!important}.swal2-styled.swal2-cancel:hover{background:#f4f6f9!important}' +
    '.swal2-styled.swal2-deny{background:#fde3e3!important;color:#a12626!important;border:0!important}' +
    '.swal2-input,.swal2-select,.swal2-textarea{border-radius:12px!important;font-family:inherit!important}' +
    '.swal2-popup.swal2-toast{border-radius:14px!important;padding:10px 14px!important}.swal2-toast .swal2-title{font-size:14px!important;font-weight:700!important}' +
    '#hb,#lo .btn:not(.o){background:#0b3272!important;color:#fff!important}#hb:hover,#lo .btn:not(.o):hover{background:#082657!important;box-shadow:0 4px 14px rgba(11,50,114,.35)!important}' +
    '.gcard{color:inherit;text-decoration:none}' +
    '.cc.kc{padding:0;overflow:hidden;border-radius:20px;border:1.5px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;box-shadow:0 4px 20px rgba(15,23,42,.05);cursor:pointer}.cc.kc:hover{transform:translateY(-4px);border-color:#cbd5e1;box-shadow:0 14px 30px rgba(15,23,42,.09)}.cc.kc .top.kcm{position:relative;height:auto;aspect-ratio:16/9.5;margin:0;padding:0;border-radius:0;background:#0b1329;display:block;overflow:hidden}.cc.kc:hover .top{transform:none}.kc .kci{position:absolute;inset:0}.kc .kci img{width:100%;height:100%;object-fit:cover;border-radius:0;display:block;transition:transform .5s cubic-bezier(.16,1,.3,1)}.kc:hover .kci img{transform:scale(1.05)}.kc .kce{display:grid;place-items:center;height:100%;font-size:54px}.kc .kco{position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,23,42,.5),rgba(15,23,42,.05) 40%,rgba(15,23,42,.35));pointer-events:none}.kc .kcb{position:absolute;top:12px;left:12px;z-index:2;display:inline-flex;align-items:center;gap:5px;background:rgba(10,15,29,.85);border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:4px 11px;color:#fff;font:600 12.5px Inter,sans-serif;box-shadow:0 4px 10px rgba(0,0,0,.25)}.kc .kcb b{color:#4ade80;font-weight:800;margin-left:-5px}.kc .kcb>i{font-style:normal;font-weight:500;opacity:.75}.kc .kcb em{font-style:normal;color:rgba(255,255,255,.4)}.kc .kcg{font-weight:700;letter-spacing:-.02em}.kc .kcg i{font-style:normal}.kc .ctag.kcx{position:absolute;top:12px;right:12px;z-index:2;display:flex;flex-direction:column;align-items:flex-end;gap:5px;margin:0}.kc .kcx .pill,.kc .kcp,.kc .kcx .cst{display:inline-flex;align-items:center;background:#f59e0b;color:#111827;font:800 10px Inter,sans-serif;letter-spacing:.03em;text-transform:uppercase;padding:4px 9px;border-radius:6px;border:0;margin:0;box-shadow:0 2px 8px rgba(0,0,0,.2)}.kc .kcx .pill{background:rgba(255,255,255,.94)}.kc .kcp.soon{background:#e2e8f0}.kc .kcx .cst{background:#4ade80}.kc .kcy{padding:18px 18px 20px;display:flex;flex-direction:column;flex:1}.kc .kcr{display:flex;justify-content:space-between;gap:14px;align-items:flex-start;flex:1}.kc .kcl{flex:1;min-width:0}.cc.kc h3{margin:0 0 6px;font-size:17.5px;font-weight:800;color:#10182b;line-height:1.3;letter-spacing:-.015em;transition:color .2s}.cc.kc:hover h3{color:#1e4f9a}.kc .kcs{margin:0;font-size:12.5px;color:#64748b;line-height:1.45;font-weight:500}.kc .kct{display:flex;flex-direction:column;align-items:flex-end;text-align:right;flex:none}.kc .kcd{font-size:12.5px;font-weight:700;color:#475569;margin-bottom:5px;white-space:nowrap}.kc .cfee{font-size:11px;color:#94a3b8;font-weight:600;display:flex;flex-direction:column;align-items:flex-end;white-space:nowrap}.kc .cfee.free b{font-size:12px;font-weight:800;color:#3d6b0e;background:#eef6e2;border-radius:999px;padding:4px 10px;letter-spacing:0}.kc .cfee b{font-size:21px;font-weight:900;color:#10182b;line-height:1.05;letter-spacing:-.02em}.cc.kc .price{margin-top:14px;padding:10px 18px;border:0;border-top:0;border-radius:12px;background:#10182b;color:#fff;font:700 13.5px Inter,sans-serif;text-align:center;box-shadow:0 2px 8px rgba(16,24,43,.12);transition:background .25s,transform .25s}.cc.kc:hover .price{background:#1e4f9a}.cc.kc .price.st-soon{background:#e2e8f0;color:#475569;box-shadow:none}@media(max-width:600px){.kc .kcy{padding:16px 14px}.cc.kc h3{font-size:16px}.kc .cfee b{font-size:19px}}#chips{background:#eef2f7;border:1px solid #e2e8f0;border-radius:18px;padding:5px;gap:4px!important}#chips .chip{flex:none;border:0;background:transparent;font:700 12px Inter,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#64748b;padding:9px 14px;border-radius:13px}#chips .chip:hover{color:#0f1f3d;transform:none;background:rgba(255,255,255,.6)}#chips .chip.on{background:#fff;color:#0f1f3d;box-shadow:0 2px 8px rgba(15,23,42,.12)}#chips .cn{margin-left:6px;background:#dde3ec;color:#475569;border-radius:6px;padding:1px 6px;font-size:10.5px}#chips .chip.on .cn{background:#15428f;color:#fff}body{overflow-x:clip}.pt.marquee-wrapper{display:block;overflow:hidden;width:100vw;margin-left:calc(50% - 50vw);padding:20px 0;background:#fff;border-top:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}.mq-track{display:flex;gap:14px;width:max-content;animation:mqx 32s linear infinite}.pt.marquee-wrapper:hover .mq-track{animation-play-state:paused}.mq-track>span{flex:none}.mq-track span{opacity:1!important;transform:none!important}.mq-track span:hover{transform:translateY(-3px)!important}@keyframes mqx{to{transform:translateX(calc(-50% - 7px))}}@media(prefers-reduced-motion:reduce){.mq-track{animation:none;flex-wrap:wrap;width:auto;justify-content:center}}';
  try { var tt = d.createElement('style'); tt.id = 'sitetheme'; tt.textContent = theme; d.head.appendChild(tt); } catch (e) { /* no head */ }

  // Our Partners: an endless scrolling strip across the full page width
  function marquee() {
    var p = d.querySelector('.pt'); if (!p || p.getAttribute('data-mq')) return;
    p.setAttribute('data-mq', '1'); p.classList.add('marquee-wrapper'); p.setAttribute('aria-label', 'Our partners');
    var items = p.innerHTML; p.innerHTML = '<div class="mq-track">' + items + '<span aria-hidden="true" style="display:contents">' + items + '</span></div>';
  }
  marquee(); w.addEventListener('load', marquee);

  w.addEventListener('hashchange', sync);
  w.addEventListener('load', sync);
  sync();
})(window);
