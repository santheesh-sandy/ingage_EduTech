/* InGage API client (browser): talks to the InGage backend (Node.js + MongoDB, folder backend/).
 * It offers the calls the site already used, so the rest of the code did not change:
 *   c.auth.signUp / signInWithPassword / signInWithIdToken / signInWithOAuth (Google) / signInWithOtp /
 *          resetPasswordForEmail / updateUser / setSession / getSession / getUser / onAuthStateChange / signOut
 *   c.from('table').select(cols).eq(col, v).neq().in().is().gt().gte().lt().lte().order(col, {ascending}).limit(n)
 *          .range(a, b).single().maybeSingle(),  .insert(rows), .update(values), .upsert(rows), .delete()
 *   c.rpc('name', args)
 *   c.storage.from('bucket').upload(path, file, { contentType, upsert }), .createSignedUrl(path, seconds)
 * Every call resolves to { data, error } (never throws), like before.
 * Created with window.ingageApi.createClient(CFG.api.url, …);
 * CFG.api.url is the address of the InGage backend (backend/ folder). */
(function (w) {
  'use strict';
  var EVT = 'ingage-auth-change';

  function createClient(url, key, opts) {
    var base = String(url || '').replace(/\/+$/, '');
    var ao = (opts && opts.auth) || {};
    var persist = ao.persistSession !== false, autoRefresh = ao.autoRefreshToken !== false;
    var SKEY = ao.storageKey || 'ingage-auth';
    var session = null, listeners = [], timer = null, refreshing = null, settings = null;

    function read() { if (!persist) return null; try { return JSON.parse(w.localStorage.getItem(SKEY) || 'null'); } catch (e) { return null; } }
    function write(s) { if (!persist) return; try { if (s) w.localStorage.setItem(SKEY, JSON.stringify(s)); else w.localStorage.removeItem(SKEY); } catch (e) { /* storage blocked */ } }
    function emit(ev, s) {
      listeners.slice().forEach(function (fn) { try { fn(ev, s); } catch (e) { if (w.console) console.error(e); } });
    }
    function setSessionLocal(s, ev) {
      session = s || null; write(session); schedule();
      if (ev) emit(ev, session);
    }
    function schedule() {
      if (timer) { clearTimeout(timer); timer = null; }
      if (!autoRefresh || !session || !session.expires_at) return;
      var ms = Math.max(5000, session.expires_at * 1000 - Date.now() - 60000);
      timer = setTimeout(function () { refresh(); }, Math.min(ms, 2147483000));
    }
    function errOf(status, j) {
      var m = (j && (j.message || j.error_description || j.error)) || ('HTTP ' + status);
      return { message: String(m), status: status, code: (j && j.code) || null };
    }
    function http(method, path, body, o) {
      o = o || {};
      var h = { apikey: key || '' };
      var tok = o.token !== undefined ? o.token : session && session.access_token;
      if (tok) h.Authorization = 'Bearer ' + tok;
      var init = { method: method, headers: h };
      if (o.raw) { init.body = body; if (o.type) h['Content-Type'] = o.type; if (o.upsert !== undefined) h['x-upsert'] = String(!!o.upsert); }
      else if (body !== undefined) { h['Content-Type'] = 'application/json'; init.body = JSON.stringify(body); }
      return w.fetch(base + path, init).then(function (r) {
        return r.text().then(function (t) {
          var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
          if (!r.ok) return { data: null, error: errOf(r.status, j), status: r.status };
          return { data: j, error: null, status: r.status };
        });
      }, function (e) { return { data: null, error: { message: 'Network error: ' + ((e && e.message) || 'offline'), status: 0 } }; });
    }
    // an expired access token is renewed once before a request
    function fresh() {
      if (session && session.expires_at && session.expires_at * 1000 < Date.now() + 30000) return refresh();
      return Promise.resolve();
    }
    function refresh() {
      if (!session || !session.refresh_token) return Promise.resolve();
      if (refreshing) return refreshing;
      var rt = session.refresh_token;
      refreshing = http('POST', '/auth/v1/token?grant_type=refresh_token', { refresh_token: rt }, { token: '' }).then(function (r) {
        refreshing = null;
        if (r.error) { if (r.status === 401 || r.status === 400) setSessionLocal(null, 'SIGNED_OUT'); return; }
        setSessionLocal(r.data, 'TOKEN_REFRESHED');
      });
      return refreshing;
    }
    function api(method, path, body, o) { return fresh().then(function () { return http(method, path, body, o); }); }

    function signedIn(r) {
      if (r.error) return { data: { user: null, session: null }, error: r.error };
      setSessionLocal(r.data, 'SIGNED_IN');
      return { data: { user: r.data.user, session: r.data }, error: null };
    }

    var auth = {
      getSession: function () {
        return fresh().then(function () { return { data: { session: session }, error: null }; });
      },
      getUser: function () {
        return api('GET', '/auth/v1/user').then(function (r) { return { data: { user: r.data }, error: r.error }; });
      },
      onAuthStateChange: function (fn) {
        listeners.push(fn);
        setTimeout(function () { try { fn('INITIAL_SESSION', session); } catch (e) { /* listener error */ } }, 0);
        return { data: { subscription: { unsubscribe: function () { listeners = listeners.filter(function (x) { return x !== fn; }); } } } };
      },
      signUp: function (o) {
        o = o || {};
        return http('POST', '/auth/v1/signup', { email: o.email, password: o.password, data: (o.options && o.options.data) || {}, redirect_to: o.options && o.options.emailRedirectTo }, { token: '' }).then(function (r) {
          if (r.error) return { data: { user: null, session: null }, error: r.error };
          if (r.data.session) setSessionLocal(r.data.session, 'SIGNED_IN');
          return { data: { user: r.data.user, session: r.data.session }, error: null };
        });
      },
      signInWithPassword: function (o) {
        return http('POST', '/auth/v1/token?grant_type=password', { email: o.email, password: o.password }, { token: '' }).then(signedIn);
      },
      signInWithIdToken: function (o) {
        return http('POST', '/auth/v1/token?grant_type=id_token', { provider: o.provider, id_token: o.token }, { token: '' }).then(signedIn);
      },
      // Google opens Google's own pop-up (no page reload); other providers are not offered
      signInWithOAuth: function (o) {
        var provider = o && o.provider;
        if (provider !== 'google') return Promise.resolve({ data: null, error: { message: 'Provider is not enabled' } });
        return loadSettings().then(function (s) {
          if (!s || !s.google_client_id) return { data: null, error: { message: 'Google sign-in is not enabled' } };
          return new Promise(function (done) {
            loadScript('https://accounts.google.com/gsi/client', function () {
              try {
                w.google.accounts.oauth2.initTokenClient({
                  client_id: s.google_client_id, scope: 'openid email profile', prompt: 'select_account',
                  error_callback: function (e) { done({ data: null, error: { message: e && e.type == 'popup_closed' ? 'Google sign-in was cancelled.' : 'Google sign-in could not start. Allow pop-ups and try again.' } }); },
                  callback: function (t) {
                    if (!t || !t.access_token) return done({ data: null, error: { message: 'Google sign-in was cancelled.' } });
                    http('POST', '/auth/v1/token?grant_type=id_token', { provider: 'google', access_token: t.access_token }, { token: '' }).then(function (r) {
                      var x = signedIn(r); done({ data: x.data, error: x.error });
                    });
                  },
                }).requestAccessToken();
              } catch (e) { done({ data: null, error: { message: 'Google sign-in could not start.' } }); }
            }, function () { done({ data: null, error: { message: 'Could not load Google sign-in.' } }); });
          });
        });
      },
      signInWithOtp: function (o) {
        var op = (o && o.options) || {};
        return http('POST', '/auth/v1/otp', { email: o.email, create_user: op.shouldCreateUser !== false, data: op.data, redirect_to: op.emailRedirectTo }, { token: '' })
          .then(function (r) { return { data: {}, error: r.error }; });
      },
      resetPasswordForEmail: function (email, o) {
        return http('POST', '/auth/v1/recover', { email: email, redirect_to: o && o.redirectTo }, { token: '' })
          .then(function (r) { return { data: {}, error: r.error }; });
      },
      updateUser: function (o) {
        return api('PUT', '/auth/v1/user', { password: o.password, data: o.data }).then(function (r) {
          if (r.error) return { data: { user: null }, error: r.error };
          if (session) { session.user = r.data; write(session); }
          emit('USER_UPDATED', session);
          return { data: { user: r.data }, error: null };
        });
      },
      setSession: function (t) {
        return http('GET', '/auth/v1/user', undefined, { token: t.access_token }).then(function (r) {
          if (r.error) return { data: { session: null, user: null }, error: r.error };
          var p = payload(t.access_token) || {};
          var s = { access_token: t.access_token, refresh_token: t.refresh_token, token_type: 'bearer', expires_at: p.exp, expires_in: p.exp ? p.exp - Math.floor(Date.now() / 1000) : 3600, user: r.data };
          setSessionLocal(s, 'SIGNED_IN');
          return { data: { session: s, user: r.data }, error: null };
        });
      },
      refreshSession: function () { return refresh().then(function () { return { data: { session: session, user: session && session.user }, error: null }; }); },
      signOut: function () {
        var s = session;
        setSessionLocal(null, 'SIGNED_OUT');
        if (s && s.refresh_token) http('POST', '/auth/v1/logout', { refresh_token: s.refresh_token }, { token: s.access_token }).then(function () {});
        return Promise.resolve({ error: null });
      },
    };

    function loadSettings() {
      if (settings) return Promise.resolve(settings);
      return http('GET', '/auth/v1/settings', undefined, { token: '' }).then(function (r) { settings = r.data; return settings; });
    }

    /* ---- data: from('table') ---- */
    function Query(table) { this.t = table; this.b = { action: 'select', filters: [] }; }
    Query.prototype = {
      select: function (cols) { if (this.b.action === 'select') this.b.columns = cols || '*'; else { this.b.returning = true; this.b.columns = cols || '*'; } return this; },
      insert: function (v) { this.b.action = 'insert'; this.b.values = v; return this; },
      upsert: function (v) { this.b.action = 'upsert'; this.b.values = v; return this; },
      update: function (v) { this.b.action = 'update'; this.b.values = v; return this; },
      delete: function () { this.b.action = 'delete'; return this; },
      eq: function (c, v) { this.b.filters.push([c, 'eq', v]); return this; },
      neq: function (c, v) { this.b.filters.push([c, 'neq', v]); return this; },
      gt: function (c, v) { this.b.filters.push([c, 'gt', v]); return this; },
      gte: function (c, v) { this.b.filters.push([c, 'gte', v]); return this; },
      lt: function (c, v) { this.b.filters.push([c, 'lt', v]); return this; },
      lte: function (c, v) { this.b.filters.push([c, 'lte', v]); return this; },
      in: function (c, v) { this.b.filters.push([c, 'in', v]); return this; },
      is: function (c, v) { this.b.filters.push([c, 'is', v]); return this; },
      order: function (c, o) { (this.b.order = this.b.order || []).push([c, !(o && o.ascending === false)]); return this; },
      limit: function (n) { this.b.limit = n; return this; },
      range: function (a, z) { this.b.offset = a; this.b.limit = z - a + 1; return this; },
      single: function () { this.b.single = 'one'; return this; },
      maybeSingle: function () { this.b.single = 'maybe'; return this; },
      then: function (ok, bad) {
        return api('POST', '/rest/v1/' + encodeURIComponent(this.t), this.b).then(function (r) {
          return r.error ? { data: null, error: r.error, status: r.status } : { data: r.data.data, error: null, status: r.status };
        }).then(ok, bad);
      },
    };

    var client = {
      auth: auth,
      from: function (t) { return new Query(t); },
      rpc: function (fn, args) {
        var p = api('POST', '/rest/v1/rpc/' + encodeURIComponent(fn), args || {}).then(function (r) {
          return r.error ? { data: null, error: r.error } : { data: r.data.data, error: null };
        });
        return p;
      },
      storage: {
        from: function (b) {
          var enc = function (p) { return String(p).split('/').map(encodeURIComponent).join('/'); };
          return {
            upload: function (path, file, o) {
              o = o || {};
              return api('POST', '/storage/v1/object/' + encodeURIComponent(b) + '/' + enc(path), file, { raw: true, type: o.contentType || (file && file.type) || 'application/octet-stream', upsert: !!o.upsert })
                .then(function (r) { return r.error ? { data: null, error: r.error } : { data: { path: path, fullPath: b + '/' + path }, error: null }; });
            },
            createSignedUrl: function (path, seconds) {
              return api('POST', '/storage/v1/object/sign/' + encodeURIComponent(b) + '/' + enc(path), { expiresIn: seconds || 3600 })
                .then(function (r) { return r.error ? { data: null, error: r.error } : { data: { signedUrl: r.data.signedUrl }, error: null }; });
            },
          };
        },
      },
    };

    // start: the saved session, or one handed over in the address (#access_token=… from an email link)
    session = read();
    if (session && session.expires_at && session.refresh_token && session.expires_at * 1000 < Date.now()) setTimeout(refresh, 0);
    schedule();
    // password-reset and sign-up confirmation links are handled here; invite / sign-in links (type=magiclink) are left
    // for the Create-your-password page (student-invite.js), which reads them itself
    if (ao.detectSessionInUrl !== false) {
      var hp = new URLSearchParams(String(w.location.hash || '').replace(/^#/, ''));
      var type = hp.get('type');
      if (hp.get('access_token') && hp.get('refresh_token') && (type === 'recovery' || type === 'signup')) {
        auth.setSession({ access_token: hp.get('access_token'), refresh_token: hp.get('refresh_token') }).then(function (r) {
          if (!r.error && type === 'recovery') emit('PASSWORD_RECOVERY', session);
        });
        try { w.history.replaceState(w.history.state, '', w.location.pathname + w.location.search); } catch (e) { /* keep the address */ }
      }
    }
    // another tab signed in or out
    w.addEventListener('storage', function (e) {
      if (e.key !== SKEY || !persist) return;
      var s = read();
      if ((s && s.access_token) === (session && session.access_token)) return;
      session = s; schedule();
      emit(s ? 'SIGNED_IN' : 'SIGNED_OUT', s);
    });
    return client;
  }

  function payload(t) {
    try { var b = String(t).split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); while (b.length % 4) b += '='; return JSON.parse(decodeURIComponent(escape(w.atob(b)))); } catch (e) { return null; }
  }
  function loadScript(src, ok, bad) {
    if (w.lsd) return w.lsd(src, ok, bad);
    var s = w.document.createElement('script'); s.src = src; s.async = true; s.onload = ok; s.onerror = bad; w.document.head.appendChild(s);
  }

  w.ingageApi = { createClient: createClient, event: EVT };
})(window);
