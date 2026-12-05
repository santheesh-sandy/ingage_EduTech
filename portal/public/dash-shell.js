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
  function sync() { d.body.classList.toggle('dash-on', on()); topBar(); }
  // top bar of the dashboard: the open page's name, a link back to the website and who is signed in
  function topBar() {
    if (!on()) return;
    var adm = location.hash == '#admin', host = d.querySelector(adm ? '#admin>.w' : '#learn>.w'); if (!host) return;
    var bar = host.querySelector(':scope>.dtop');
    if (!bar) { bar = d.createElement('div'); bar.className = 'dtop'; host.insertBefore(bar, host.firstChild); }
    var cur = d.querySelector(adm ? '.ads .chip.on' : '.sda .sdt button.on'), t = cur ? cur.textContent.replace(/\(\d+\)/g, '').replace(/^[^A-Za-z0-9]+/, '').trim() : '';
    var u = w.US || {}, nm = String(u.name || u.email || '').trim(), ini = nm.split(/\s+/).map(function (p) { return p.charAt(0); }).join('').slice(0, 2).toUpperCase();
    var html = '<h1>' + esc(t || (adm ? 'Overview' : 'My courses')) + '<small>' + (adm ? 'InGage Admin Console' : 'InGage Student dashboard') + '</small></h1>' +
      '<a class="dtw" href="#home">View website ↗</a><span class="dtu"><i>' + esc(ini || '🙂') + '</i><span>' + esc(nm.split(/\s+/)[0] || 'Me') + '</span></span>';
    if (bar.innerHTML != html) bar.innerHTML = html;
  }
  d.addEventListener('click', function () { if (on()) setTimeout(topBar, 0); }, true);
  w.dashSync = sync;

  // top of the sidebar: logo + who is signed in
  w.dashTop = function (role) {
    var u = w.US || {}, nm = String(u.name || u.email || '').trim(), ini = nm.split(/\s+/).map(function (p) { return p.charAt(0); }).join('').slice(0, 2).toUpperCase() || '🙂';
    return '<div class="dsb"><span class="dsb1">ingage</span><span class="dsb2">EduTech</span><small>' + (role == 'a' ? 'Career Hub · Admin' : 'Student dashboard') + '</small></div>' +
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
    '.dsb{flex-direction:row;gap:6px;align-items:baseline;padding-bottom:10px}.dsb1{font-size:24px}.dsb2{font-size:18px}.dso{margin-top:12px;width:auto;align-self:flex-start;position:static;box-shadow:none;padding:9px 18px}}' +
    /* dark navy sidebar with a lime active item, a top bar and cleaner tables (Career Hub / Admin Console look) */
    'body.dash-on .sda,body.dash-on .ads{background:#0f2340;border-right:0;color:#dbe4f0;scrollbar-color:#2a4166 transparent}' +
    'body.dash-on .dsb1{color:#a3e635}body.dash-on .dsb2{color:#fff}body.dash-on .dsb small{display:block;margin-top:6px;font:700 11px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#8ea3c0}' +
    'body.dash-on .dsu{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}body.dash-on .dsu b{color:#fff}body.dash-on .dsu small{color:#9fb1c9}body.dash-on .dsav{background:#a3e635;color:#0f2340}' +
    'body.dash-on .ads .adsh,body.dash-on .ads .hbrow>b{color:#7f93b0}' +
    'body.dash-on .ads .chip,body.dash-on .sda .sdt button{color:#c9d5e5;background:none;border-left:0}' +
    'body.dash-on .ads .chip:hover,body.dash-on .sda .sdt button:hover{background:rgba(255,255,255,.07);color:#fff}' +
    'body.dash-on .ads .chip.on,body.dash-on .sda .sdt button.on{background:#a3e635;color:#0f2340;font-weight:800;box-shadow:0 4px 14px rgba(163,230,53,.25)}' +
    'body.dash-on .ads .chip .cn,body.dash-on .ads .chip b{color:inherit}' +
    /* compact, even sizes on every dashboard page (filters, buttons, inputs, tables, notices) */
    'body.dash-on .adm,body.dash-on .sdm{font-size:14px;line-height:1.5}' +
    'body.dash-on .adm h2,body.dash-on .sdm h2{font-size:20px;line-height:1.25;margin:0 0 6px}body.dash-on .adm h3,body.dash-on .sdm h3{font-size:16.5px;line-height:1.3}body.dash-on .adm .meta,body.dash-on .adm .sub,body.dash-on .sdm .meta{font-size:13px}' +
    'body.dash-on .adm .card{padding:20px}body.dash-on .adm>.card,body.dash-on .adm>div>.card{border-radius:16px}' +
    'body.dash-on .adm .chip,body.dash-on .sdm .chip{font:600 12.5px/1.2 Inter,sans-serif;padding:6px 12px;border:1px solid #dfe5ec;border-radius:999px;background:#fff;color:#3d4a5c;min-height:0;letter-spacing:0;text-transform:none;box-shadow:none}' +
    'body.dash-on .adm .chip:hover,body.dash-on .sdm .chip:hover{border-color:#9fb1c9;color:#0f1f3d;transform:none}' +
    'body.dash-on .adm .chip.on,body.dash-on .sdm .chip.on{background:#0f2340;border-color:#0f2340;color:#fff}' +
    'body.dash-on .adm .xo,body.dash-on .adm .hbf{gap:6px!important}body.dash-on .adm .hbf>b{font-size:11px;min-width:58px;color:#6b7686}' +
    'body.dash-on .adm .btn,body.dash-on .sdm .btn{font-size:13.5px;padding:8px 16px;min-height:0;line-height:1.3}body.dash-on .adm .hba .btn,body.dash-on .adm .hba label.btn{height:36px;padding:0 14px!important;font-size:13px!important}' +
    'body.dash-on .adm .hbt h2,body.dash-on .adm .hbt h3{margin:0 0 2px}' +
    'body.dash-on .adm input:not([type=checkbox]):not([type=radio]),body.dash-on .adm select,body.dash-on .adm textarea{font-size:14px;padding:8px 12px;border-radius:10px;min-height:38px}' +
    'body.dash-on .adm label{font-size:12px}' +
    'body.dash-on .adm td{font-size:13.5px;padding:10px}body.dash-on .adm th{padding:9px 10px;font-size:11.5px}' +
    'body.dash-on .adm .hbbulk,body.dash-on .adm .ok,body.dash-on .adm .warn{font-size:13px;line-height:1.5;padding:10px 14px;border-radius:12px}body.dash-on .adm .hbbulk code{display:inline;font-size:12px;padding:1px 6px;border-radius:6px;background:rgba(15,35,64,.08);white-space:normal;word-break:break-all}' +
    /* KPI tiles (Overview): small, four across */
    'body.dash-on .adm .grid:has(>.card>.stat){grid-template-columns:repeat(auto-fill,minmax(170px,1fr))!important;gap:12px!important}' +
    'body.dash-on .adm .card:has(>.stat){padding:14px 16px;font-size:12.5px;font-weight:600;color:#55606e;transition:border-color .2s,box-shadow .2s}body.dash-on .adm .card:has(>.stat):hover{border-color:#a3e635;box-shadow:0 6px 16px rgba(15,35,64,.08)}' +
    'body.dash-on .adm .stat{font-size:24px;line-height:1.1;margin:0 0 4px;color:#0f2340}' +
    'body.dash-on .adm .hbp{font-size:11.5px;padding:3px 9px}body.dash-on .adm .hbn{font-size:12px;padding:4px 10px}' +
    /* collapsible menu groups (Admin: Learning / Career Hub) and group headings (student) */
    'body.dash-on .adg{color:#8ea3c0}body.dash-on .adg:hover{background:rgba(255,255,255,.06);color:#fff}body.dash-on .adgp.act>.adg{color:#fff}body.dash-on .adgn{background:rgba(255,255,255,.1);color:#c9d5e5}' +
    'body.dash-on .ads .adgb{border-left-color:rgba(255,255,255,.12)!important}' +
    'body.dash-on .ads .chip,body.dash-on .sda .sdt button{font:600 14px/1.3 Inter,sans-serif;padding:9px 12px;border-radius:9px}' +
    '.sdgh{display:block;margin:14px 10px 6px;font:800 11px Inter,sans-serif;letter-spacing:.12em;color:#8ea3c0}.sdgh:first-child{margin-top:4px}' +
    '@media(max-width:900px){body.dash-on .ads .adgb{flex-direction:row!important;flex-wrap:wrap!important;gap:6px!important;margin-left:0!important;padding-left:0!important;border-left:0!important}body.dash-on .ads .chip{width:auto;background:rgba(255,255,255,.06)}.sdgh{width:100%;margin:8px 2px 2px}}' +
    'body.dash-on .dso{background:#1d3557;border:1px solid #2c4a73;box-shadow:0 0 0 16px #0f2340}body.dash-on #admin>.w>h2{display:none}body.dash-on .dso:hover{background:#e5484d;border-color:#e5484d}' +
    '.dtop{display:none}body.dash-on .dtop{display:flex;position:sticky;top:0;z-index:40;align-items:center;gap:14px;margin:-28px -32px 24px;padding:14px 32px;background:rgba(244,246,249,.92);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid #e3e8ef}' +
    '.dtop h1{margin:0;font-size:20px;font-weight:800;color:#0f1f3d;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dtop small{display:block;font:600 12px Inter,sans-serif;color:#6b7686;margin-top:2px}' +
    '.dtop .dtw{color:#15428f;font-weight:700;font-size:14px;text-decoration:none;white-space:nowrap}.dtop .dtw:hover{text-decoration:underline}' +
    '.dtop .dtu{display:flex;align-items:center;gap:8px;padding:5px 12px 5px 5px;background:#fff;border:1px solid #e3e8ef;border-radius:999px;font-size:13.5px;font-weight:700;color:#0f1f3d;white-space:nowrap}.dtop .dtu i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#0f2340;color:#a3e635;font-style:normal;font-size:12px;font-weight:800}' +
    'body.dash-on .hbtbl,body.dash-on #admin table{background:#fff;border-radius:14px;overflow:hidden}body.dash-on #admin th{background:#f6f8fb;color:#55606e;font-size:12px;letter-spacing:.06em;text-transform:uppercase}' +
    'body.dash-on #admin .card,body.dash-on #learn .card{border-radius:16px;border-color:#e3e8ef;box-shadow:0 1px 3px rgba(15,23,42,.04)}' +
    /* alignment: card headers (title left, tools right, centred on one line), filter pills, checkbox lists, toolbars */
    'body.dash-on #admin .jb{align-items:center;gap:10px 14px}body.dash-on #admin .jb>div{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}' +
    'body.dash-on #admin .jb>div>input,body.dash-on #admin .jb>div>select{width:260px;max-width:100%;margin:0!important;flex:0 1 260px}' +
    'body.dash-on #admin .xo .chip{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;line-height:1.2}' +
    'body.dash-on #admin label:has(>input[type=checkbox]),body.dash-on #admin label:has(>input[type=radio]){display:flex!important;align-items:flex-start!important;gap:10px!important;line-height:1.4}' +
    'body.dash-on #admin label>input[type=checkbox],body.dash-on #admin label>input[type=radio]{flex:none;width:16px!important;height:16px;margin:2px 0 0!important;padding:0;accent-color:#0f2340}' +
    'body.dash-on #admin .btn{white-space:nowrap;flex-shrink:0}body.dash-on #admin .hba{margin-left:auto;justify-content:flex-end}' +
    'body.dash-on #admin .row,body.dash-on #admin .jb{min-width:0}' +
    '@media(max-width:640px){body.dash-on #admin .jb>div{margin-left:0;width:100%}body.dash-on #admin .jb>div>input{flex:1 1 180px}body.dash-on #admin .hba{margin-left:0;justify-content:flex-start}}' +
    '@media(max-width:900px){body.dash-on .dtop{margin:0 -14px 14px;padding:12px 14px}.dtop .dtw,.dtop .dtu span{display:none}body.dash-on .dso{box-shadow:none}}';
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
    '.gcard{color:inherit;text-decoration:none}.gsec{margin-top:44px;padding-top:30px;border-top:1px solid #e3e8ef}.gsh{margin:0 0 18px}.gsh h3{margin:0 0 4px;font-size:24px;color:#0f1f3d}.gsh h3 em{font-style:normal;color:#4285F4}' +
    '.cc.lxc{padding:14px;border:1.5px solid #e2e8f0;border-radius:24px;background:#fff;display:flex;flex-direction:column;gap:0;box-shadow:0 4px 20px rgba(15,23,42,.05);cursor:pointer}.cc.lxc:hover{transform:translateY(-4px);border-color:#9ccc5c;box-shadow:0 14px 30px rgba(15,23,42,.09)}.cc.lxc .top.lxm{position:relative;height:auto;aspect-ratio:16/8;margin:0 0 14px;padding:0;border-radius:18px;overflow:hidden;background:#0b1329;display:block}.cc.lxc:hover .top{transform:none}.lxm img{width:100%;height:100%;object-fit:cover;display:block;border-radius:0;transition:transform .5s cubic-bezier(.16,1,.3,1)}.lxc:hover .lxm img{transform:scale(1.05)}.lxe{display:grid;place-items:center;height:100%;font-size:54px}.lxb{position:absolute;top:12px;left:12px;display:inline-flex;align-items:center;gap:6px;padding:5px 12px;background:rgba(10,15,29,.85);color:#fff;font:800 11px Inter,sans-serif;letter-spacing:.04em;text-transform:uppercase;border:1px solid rgba(255,255,255,.22);border-radius:999px;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:0 4px 10px rgba(0,0,0,.25)}.lxb svg{width:14px;height:14px;stroke:#fbbf24;stroke-width:2.4}.lxb.soon{background:rgba(71,85,105,.9)}.lxc .ctag.lxt{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 8px}.lxt .pill{background:#e3f3d0;color:#2f6a0c;border:0;border-radius:999px;padding:5px 14px;font:700 13px Inter,sans-serif;margin:0;text-transform:none;letter-spacing:0}.lxlv{margin-left:auto;display:inline-flex;align-items:center;gap:6px;color:#55606e;font-size:13px;font-weight:500}.lxlv svg{width:18px;height:18px}.cc.lxc h3{margin:2px 0 6px;font-size:19px;font-weight:800;color:#0f1f3d;line-height:1.25;letter-spacing:-.01em}.lxs{margin:0 0 12px;color:#55606e;font-size:14px;line-height:1.5;min-height:4.5em}.lxf{display:flex;gap:5px;margin:0 0 12px}.lxf span{flex:1 1 auto;justify-content:center;white-space:nowrap;display:inline-flex;align-items:center;gap:5px;background:#f1f3f6;border-radius:999px;padding:6px 8px;font-size:12px;color:#1f2d44}.lxf b{font-weight:700}.lxf svg{width:16px;height:16px}.lxg{display:grid;grid-template-columns:repeat(4,1fr);background:#eef7e4;border-radius:16px;padding:12px 4px;margin:0 0 12px}.lxg span{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:0 4px;border-left:1px solid #d3e6bd}.lxg span:first-child{border-left:0}.lxg svg{width:24px;height:24px;stroke:#2f8a12}.lxg b{font-size:11.5px;line-height:1.25;color:#1f2d44;font-weight:700}.lxp{display:flex;align-items:center;gap:14px;padding:12px 2px 0;border-top:1px solid #eef1f5;margin-bottom:auto}.lxc .cfee{display:flex;flex-direction:column;flex:none;padding-right:14px;border-right:1px solid #e3e8ef;font-size:13px;color:#55606e}.lxc .cfee>b{font-size:26px;font-weight:900;color:#2f7a0c;line-height:1.05;letter-spacing:-.02em}.lxc .cfee>span{text-transform:capitalize}.lxp ul{list-style:none;margin:0;padding:0;display:grid;gap:4px;font-size:12.5px;color:#1f2d44;font-weight:600}.lxp li{display:flex;align-items:center;gap:7px}.lxp li svg{width:16px;height:16px;flex:none}.lxp svg .f{fill:#2f9a12;stroke:none}.lxp svg .w{stroke:#fff;stroke-width:2.6}.lxc svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.cc.lxc .price{margin-top:14px;padding:13px 18px;border:0;border-radius:14px;background:#3d7a0e;color:#fff;font:800 15px Inter,sans-serif;text-align:center;transition:background .25s}.cc.lxc:hover .price{background:#2f6a0c}.cc.lxc .price.st-soon{background:#e2e8f0;color:#475569}.lxc .ctag .cst{border-radius:999px;font-size:12px;padding:4px 10px}@media(max-width:420px){.lxg{grid-template-columns:repeat(2,1fr);row-gap:10px}.lxg span:nth-child(3){border-left:0}.lxp{flex-direction:column;align-items:flex-start}.lxc .cfee{border-right:0}}' +
    '.cc.kc{padding:0;overflow:hidden;border-radius:20px;border:1.5px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;box-shadow:0 4px 20px rgba(15,23,42,.05);cursor:pointer}.cc.kc:hover{transform:translateY(-4px);border-color:#cbd5e1;box-shadow:0 14px 30px rgba(15,23,42,.09)}.cc.kc .top.kcm{position:relative;height:auto;aspect-ratio:16/9.5;margin:0;padding:0;border-radius:0;background:#0b1329;display:block;overflow:hidden}.cc.kc:hover .top{transform:none}.kc .kci{position:absolute;inset:0}.kc .kci img{width:100%;height:100%;object-fit:cover;border-radius:0;display:block;transition:transform .5s cubic-bezier(.16,1,.3,1)}.kc:hover .kci img{transform:scale(1.05)}.kc .kce{display:grid;place-items:center;height:100%;font-size:54px}.kc .kco{position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,23,42,.5),rgba(15,23,42,.05) 40%,rgba(15,23,42,.35));pointer-events:none}.kc .kcb{position:absolute;top:12px;left:12px;z-index:2;display:inline-flex;align-items:center;gap:5px;background:rgba(10,15,29,.85);border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:4px 11px;color:#fff;font:600 12.5px Inter,sans-serif;box-shadow:0 4px 10px rgba(0,0,0,.25)}.kc .kcb b{color:#4ade80;font-weight:800;margin-left:-5px}.kc .kcb>i{font-style:normal;font-weight:500;opacity:.75}.kc .kcb em{font-style:normal;color:rgba(255,255,255,.4)}.kc .kcg{font-weight:700;letter-spacing:-.02em}.kc .kcg i{font-style:normal}.kc .ctag.kcx{position:absolute;top:12px;right:12px;z-index:2;display:flex;flex-direction:column;align-items:flex-end;gap:5px;margin:0}.kc .kcx .pill,.kc .kcp,.kc .kcx .cst{display:inline-flex;align-items:center;background:#f59e0b;color:#111827;font:800 10px Inter,sans-serif;letter-spacing:.03em;text-transform:uppercase;padding:4px 9px;border-radius:6px;border:0;margin:0;box-shadow:0 2px 8px rgba(0,0,0,.2)}.kc .kcx .pill{background:rgba(255,255,255,.94)}.kc .kcp.soon{background:#e2e8f0}.kc .kcx .cst{background:#4ade80}.kc .kcy{padding:18px 18px 20px;display:flex;flex-direction:column;flex:1}.kc .kcr{display:flex;justify-content:space-between;gap:14px;align-items:flex-start;flex:1}.kc .kcl{flex:1;min-width:0}.cc.kc h3{margin:0 0 6px;font-size:17.5px;font-weight:800;color:#10182b;line-height:1.3;letter-spacing:-.015em;transition:color .2s}.cc.kc:hover h3{color:#1e4f9a}.kc .kcs{margin:0;font-size:12.5px;color:#64748b;line-height:1.45;font-weight:500}.kc .kct{display:flex;flex-direction:column;align-items:flex-end;text-align:right;flex:none}.kc .kcd{font-size:12.5px;font-weight:700;color:#475569;margin-bottom:5px;white-space:nowrap}.kc .cfee{font-size:11px;color:#94a3b8;font-weight:600;display:flex;flex-direction:column;align-items:flex-end;white-space:nowrap}.kc .cfee.free b{font-size:12px;font-weight:800;color:#3d6b0e;background:#eef6e2;border-radius:999px;padding:4px 10px;letter-spacing:0}.kc .cfee b{font-size:21px;font-weight:900;color:#10182b;line-height:1.05;letter-spacing:-.02em}.cc.kc .price{margin-top:14px;padding:10px 18px;border:0;border-top:0;border-radius:12px;background:#10182b;color:#fff;font:700 13.5px Inter,sans-serif;text-align:center;box-shadow:0 2px 8px rgba(16,24,43,.12);transition:background .25s,transform .25s}.cc.kc:hover .price{background:#1e4f9a}.cc.kc .price.st-soon{background:#e2e8f0;color:#475569;box-shadow:none}@media(max-width:600px){.kc .kcy{padding:16px 14px}.cc.kc h3{font-size:16px}.kc .cfee b{font-size:19px}}#chips{background:#eef2f7;border:1px solid #e2e8f0;border-radius:18px;padding:5px;gap:4px!important}#chips .chip{flex:none;border:0;background:transparent;font:700 12px Inter,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#64748b;padding:9px 14px;border-radius:13px}#chips .chip:hover{color:#0f1f3d;transform:none;background:rgba(255,255,255,.6)}#chips .chip.on{background:#fff;color:#0f1f3d;box-shadow:0 2px 8px rgba(15,23,42,.12)}#chips .cn{margin-left:6px;background:#dde3ec;color:#475569;border-radius:6px;padding:1px 6px;font-size:10.5px}#chips .chip.on .cn{background:#15428f;color:#fff}body{overflow-x:clip}.pt.marquee-wrapper{display:block;overflow:hidden;width:100vw;margin-left:calc(50% - 50vw);padding:20px 0;background:#fff;border-top:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}.mq-track{display:flex;gap:14px;width:max-content;animation:mqx 32s linear infinite}.pt.marquee-wrapper:hover .mq-track{animation-play-state:paused}.mq-track>span{flex:none}.mq-track span{opacity:1!important;transform:none!important}.mq-track span:hover{transform:translateY(-3px)!important}@keyframes mqx{to{transform:translateX(calc(-50% - 7px))}}@media(prefers-reduced-motion:reduce){.mq-track{animation:none;flex-wrap:wrap;width:auto;justify-content:center}}';
  try { var tt = d.createElement('style'); tt.id = 'sitetheme'; tt.textContent = theme; d.head.appendChild(tt); } catch (e) { /* no head */ }

  // Our Partners: an endless scrolling strip across the full page width
  function marquee() {
    var p = d.querySelector('.pt'); if (!p || p.getAttribute('data-mq')) return;
    p.setAttribute('data-mq', '1'); p.classList.add('marquee-wrapper'); p.setAttribute('aria-label', 'Our partners');
    var items = p.innerHTML; p.innerHTML = '<div class="mq-track">' + items + '<span aria-hidden="true" style="display:contents">' + items + '</span></div>';
  }
  marquee(); w.addEventListener('load', marquee);

  w.addEventListener('hashchange', function () { sync(); setTimeout(topBar, 60); });
  w.dashTopBar = topBar;
  w.addEventListener('load', sync);
  sync();
})(window);
