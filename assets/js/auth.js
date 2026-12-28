/* LearnHarness Unofficial Fan Edition — website account panel.
 *
 * Talks ONLY to the public Supabase client endpoints configured in config.js:
 *   POST /auth/v1/signup                         (email, password, data.display_name)
 *   POST /auth/v1/token?grant_type=password      (email, password)
 *   POST /auth/v1/token?grant_type=refresh_token (refresh_token)
 *   GET  /auth/v1/user                           (Authorization: Bearer access_token)
 *   GET  /rest/v1/profiles?id=eq.<id>&select=id,email,display_name
 *   POST /auth/v1/logout                         (best effort; local session always cleared)
 *
 * Security boundaries:
 *  - Only the publishable/anon public client key is used, as the `apikey` header.
 *    No privileged key, no server code, no cookies.
 *  - Passwords are typed directly into the form and sent only to Supabase Auth;
 *    they are never stored, logged or written to localStorage by this script.
 *  - localStorage holds only the session tokens (access/refresh/expiry) and a
 *    small cached user profile used for display/fallback.
 *  - Server-supplied strings (nickname, email) are always written with textContent.
 *  - The site never asks for API keys, sync passphrases or phone numbers.
 */
(function () {
  'use strict';

  var SESSION_KEY = 'lh.unofficial.session.v1';
  var AUTH_TIMEOUT = 12000;
  var PROFILE_TIMEOUT = 8000;
  var LOGOUT_TIMEOUT = 8000;
  var REFRESH_MARGIN_SECONDS = 60;
  var REFRESH_DELAY_MS = 90000;

  var rawConfig = window.LH_SITE_CONFIG || {};
  var CFG = (function () {
    var url = typeof rawConfig.supabaseUrl === 'string' ? rawConfig.supabaseUrl.trim().replace(/\/+$/, '') : '';
    var key = typeof rawConfig.supabasePublishableKey === 'string' ? rawConfig.supabasePublishableKey.trim() : '';
    var valid = false;
    try {
      var parsed = new URL(url);
      valid = (parsed.protocol === 'https:' || parsed.protocol === 'http:') && !!parsed.host;
    } catch (e) {
      valid = false;
    }
    return { url: url, key: key, valid: valid && key.length > 0 };
  })();

  var LOGIN_FIELDS = ['login-email', 'login-password'];
  var SIGNUP_FIELDS = ['signup-nickname', 'signup-email', 'signup-password', 'signup-confirm', 'signup-consent'];

  var state = {
    phase: 'loading', // loading | auth | user
    tab: 'login',
    busy: null, // 'login' | 'signup' | 'logout' | null
    errors: {},
    alert: null,
    notice: null,
    userNotice: null,
    user: null,
    session: null
  };

  var els = {};
  var initialized = false;
  var refreshTimer = null;

  function byId(id) {
    return document.getElementById(id);
  }

  function t(key) {
    if (window.LHSite && typeof window.LHSite.t === 'function') return window.LHSite.t(key);
    return key;
  }

  function isConfigured() {
    return CFG.valid;
  }

  function AuthError(kind, status, key) {
    this.name = 'AuthError';
    this.kind = kind || 'transient';
    this.status = status || 0;
    this.key = key || 'err.generic';
  }
  AuthError.prototype = Object.create(Error.prototype);
  AuthError.prototype.constructor = AuthError;

  function isAuthError(err) {
    return !!err && err.name === 'AuthError' && typeof err.key === 'string';
  }

  /* ------------------------------------------------------------------------
   * Session storage (never stores passwords)
   * ---------------------------------------------------------------------- */

  function sanitizeUser(user) {
    if (!user || typeof user !== 'object') return null;
    return {
      id: typeof user.id === 'string' ? user.id : '',
      email: typeof user.email === 'string' ? user.email : '',
      display_name: typeof user.display_name === 'string' ? user.display_name : ''
    };
  }

  function readStoredSession() {
    var raw;
    try {
      raw = window.localStorage.getItem(SESSION_KEY);
    } catch (e) {
      return null;
    }
    if (!raw) return null;
    try {
      var s = JSON.parse(raw);
      if (!s || typeof s !== 'object') return null;
      if (typeof s.access_token !== 'string' || !s.access_token) return null;
      if (typeof s.refresh_token !== 'string' || !s.refresh_token) return null;
      var expiresAt = Number(s.expires_at);
      if (!isFinite(expiresAt) || expiresAt < 0) expiresAt = 0;
      var user = sanitizeUser(s.user);
      return { access_token: s.access_token, refresh_token: s.refresh_token, expires_at: expiresAt, user: user };
    } catch (e) {
      return null;
    }
  }

  function storeSession(session) {
    try {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify({
        access_token: session.access_token,
        refresh_token: session.refresh_token,
        expires_at: session.expires_at,
        user: session.user || null
      }));
    } catch (e) { /* storage unavailable — keep the session in memory only */ }
  }

  function removeStoredSession() {
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch (e) { /* ignore */ }
  }

  function cacheUser(rawUser) {
    if (!rawUser || typeof rawUser !== 'object') return null;
    var meta = rawUser.user_metadata && typeof rawUser.user_metadata === 'object' ? rawUser.user_metadata : {};
    return {
      id: typeof rawUser.id === 'string' ? rawUser.id : '',
      email: typeof rawUser.email === 'string' ? rawUser.email : '',
      display_name: pickText(meta.display_name, rawUser.display_name)
    };
  }

  function sessionFromPayload(payload, previous) {
    if (!payload || typeof payload !== 'object') return null;
    var raw = payload.session && typeof payload.session === 'object' && payload.session.access_token ? payload.session : payload;
    if (!raw || typeof raw.access_token !== 'string' || !raw.access_token) return null;
    var expiresAt = Number(raw.expires_at);
    if (!isFinite(expiresAt) || expiresAt <= 0) {
      var expiresIn = Number(raw.expires_in);
      expiresAt = Math.floor(Date.now() / 1000) + (isFinite(expiresIn) && expiresIn > 0 ? expiresIn : 3600);
    }
    var rawUser = raw.user || payload.user || (previous ? previous.user : null) || null;
    var refresh = (typeof raw.refresh_token === 'string' && raw.refresh_token) ? raw.refresh_token : (previous ? previous.refresh_token : '');
    return {
      access_token: raw.access_token,
      refresh_token: typeof refresh === 'string' ? refresh : '',
      expires_at: expiresAt,
      user: cacheUser(rawUser)
    };
  }

  function needsRefresh(session) {
    if (!session || !session.expires_at) return true;
    return session.expires_at <= Math.floor(Date.now() / 1000) + REFRESH_MARGIN_SECONDS;
  }

  /* ------------------------------------------------------------------------
   * Network helpers
   * ---------------------------------------------------------------------- */

  function authHeaders(extra) {
    var headers = { apikey: CFG.key, Accept: 'application/json' };
    if (extra) {
      for (var name in extra) {
        if (Object.prototype.hasOwnProperty.call(extra, name)) headers[name] = extra[name];
      }
    }
    return headers;
  }

  function jsonHeaders() {
    return authHeaders({ 'Content-Type': 'application/json' });
  }

  function errorKeyFor(status, data) {
    var code = '';
    var msg = '';
    if (data && typeof data === 'object') {
      code = String(data.error_code || data.code || '').toLowerCase();
      msg = String(data.msg || data.message || data.error_description || data.error || '').toLowerCase();
    }
    var all = code + ' ' + msg;
    if (status === 429 || /rate[_\s-]?limit|too many requests|over_[a-z_]*rate_limit/.test(all)) return 'err.rateLimited';
    if (/invalid login credentials|invalid_credentials|invalid_grant/.test(all)) return 'err.invalidCredentials';
    if (/user already registered|already registered|email_exists|user_already_exists|already been registered/.test(all)) return 'err.emailInUse';
    if (/email not confirmed|email_not_confirmed/.test(all)) return 'err.emailNotConfirmed';
    if (/weak[_\s-]?password|password should be at least|password.*(too short|at least)/.test(all)) return 'err.weakPassword';
    if (/signups? not allowed|signup_disabled|signups_disabled|signup is disabled/.test(all)) return 'err.signupDisabled';
    if (/invalid email|email_address_invalid|unable to validate email|invalid format/.test(all)) return 'err.emailInvalid';
    if (status === 401) return 'err.invalidCredentials';
    if (status >= 500) return 'err.unavailable';
    if (status >= 400) return 'err.badRequest';
    return 'err.generic';
  }

  async function authRequest(path, options) {
    options = options || {};
    if (!isConfigured()) throw new AuthError('config', 0, 'err.notConfigured');
    var controller = new AbortController();
    var timer = window.setTimeout(function () { controller.abort(); }, AUTH_TIMEOUT);
    var res;
    try {
      var init = {
        method: options.method || 'GET',
        headers: options.headers || authHeaders(),
        signal: controller.signal,
        cache: 'no-store',
        credentials: 'omit'
      };
      if (options.body !== undefined) init.body = JSON.stringify(options.body);
      res = await window.fetch(CFG.url + path, init);
    } catch (e) {
      throw new AuthError('network', 0, 'err.network');
    } finally {
      window.clearTimeout(timer);
    }
    var data = null;
    try {
      data = await res.json();
    } catch (e) {
      data = null;
    }
    if (!res.ok) {
      var invalid = res.status >= 400 && res.status < 500 && res.status !== 429;
      throw new AuthError(invalid ? 'invalid' : 'transient', res.status, errorKeyFor(res.status, data));
    }
    return data;
  }

  async function fetchProfile(accessToken, userId) {
    if (!isConfigured() || !accessToken || !userId) return null;
    var controller = new AbortController();
    var timer = window.setTimeout(function () { controller.abort(); }, PROFILE_TIMEOUT);
    try {
      var res = await window.fetch(
        CFG.url + '/rest/v1/profiles?id=eq.' + encodeURIComponent(userId) + '&select=id,email,display_name',
        {
          method: 'GET',
          headers: authHeaders({ Authorization: 'Bearer ' + accessToken }),
          signal: controller.signal,
          cache: 'no-store',
          credentials: 'omit'
        }
      );
      if (!res.ok) return null;
      var data = await res.json();
      if (Array.isArray(data)) return data.length ? data[0] : null;
      return data && typeof data === 'object' ? data : null;
    } catch (e) {
      return null;
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function fetchAuthUser(accessToken) {
    var data = await authRequest('/auth/v1/user', {
      method: 'GET',
      headers: authHeaders({ Authorization: 'Bearer ' + accessToken })
    });
    return data && data.user ? data.user : data;
  }

  async function refreshSession(session) {
    if (!session || !session.refresh_token) {
      throw new AuthError('invalid', 401, 'err.invalidCredentials');
    }
    var data = await authRequest('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: jsonHeaders(),
      body: { refresh_token: session.refresh_token }
    });
    var next = sessionFromPayload(data, session);
    if (!next || !next.access_token) throw new AuthError('transient', 0, 'err.generic');
    var rawUser = (data && (data.user || (data.session && data.session.user))) || null;
    return { session: next, user: rawUser };
  }

  async function logoutRequest(accessToken) {
    if (!isConfigured() || !accessToken) return;
    var controller = new AbortController();
    var timer = window.setTimeout(function () { controller.abort(); }, LOGOUT_TIMEOUT);
    try {
      await window.fetch(CFG.url + '/auth/v1/logout', {
        method: 'POST',
        headers: authHeaders({ Authorization: 'Bearer ' + accessToken }),
        signal: controller.signal,
        cache: 'no-store',
        credentials: 'omit'
      });
    } catch (e) {
      // Best effort only: the local session is always cleared by the caller.
    } finally {
      window.clearTimeout(timer);
    }
  }

  /* ------------------------------------------------------------------------
   * Small utilities
   * ---------------------------------------------------------------------- */

  function pickText() {
    for (var i = 0; i < arguments.length; i++) {
      var value = arguments[i];
      if (typeof value === 'string' && value.trim() !== '') return value.trim();
    }
    return '';
  }

  function resolveIdentity(rawUser, profile, cached) {
    var meta = rawUser && rawUser.user_metadata && typeof rawUser.user_metadata === 'object' ? rawUser.user_metadata : {};
    var email = pickText(
      profile && profile.email,
      rawUser && rawUser.email,
      cached && cached.email,
      meta.email
    ) || '—';
    var name = pickText(
      profile && profile.display_name,
      meta.display_name,
      rawUser && rawUser.display_name,
      cached && cached.display_name
    ) || email;
    return {
      id: pickText(
        profile && profile.id,
        rawUser && rawUser.id,
        cached && cached.id
      ),
      name: String(name),
      email: String(email)
    };
  }

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function charCount(value) {
    return Array.from ? Array.from(value).length : value.length;
  }

  function avatarInitial(name) {
    var chars = Array.from(String(name || '').trim());
    if (!chars.length) return '?';
    return chars[0].toLocaleUpperCase ? chars[0].toLocaleUpperCase() : chars[0];
  }

  /* ------------------------------------------------------------------------
   * Rendering
   * ---------------------------------------------------------------------- */

  function fieldParts(id) {
    return {
      wrap: document.querySelector('[data-field="' + id + '"]'),
      input: byId(id),
      error: byId(id + '-error')
    };
  }

  function applyTabUI() {
    if (!els.tabLogin || !els.tabSignup) return;
    var disabled = state.busy ? 'true' : 'false';
    var loginSelected = state.tab === 'login';
    els.tabLogin.setAttribute('aria-selected', loginSelected ? 'true' : 'false');
    els.tabLogin.tabIndex = loginSelected ? 0 : -1;
    els.tabLogin.setAttribute('aria-disabled', disabled);
    els.tabSignup.setAttribute('aria-selected', loginSelected ? 'false' : 'true');
    els.tabSignup.tabIndex = loginSelected ? -1 : 0;
    els.tabSignup.setAttribute('aria-disabled', disabled);
    if (els.panelLogin) els.panelLogin.hidden = !loginSelected;
    if (els.panelSignup) els.panelSignup.hidden = loginSelected;
  }

  function refreshPasswordToggles() {
    if (!els.passwordToggles) return;
    for (var i = 0; i < els.passwordToggles.length; i++) {
      var btn = els.passwordToggles[i];
      var target = byId(btn.getAttribute('data-pw-toggle'));
      if (!target) continue;
      var visible = target.type === 'text';
      btn.setAttribute('aria-pressed', visible ? 'true' : 'false');
      btn.setAttribute('aria-label', t(visible ? 'auth.hidePassword' : 'auth.showPassword'));
    }
  }

  function syncBusyUI() {
    var busy = state.busy;
    var anyBusy = !!busy;

    if (els.loginSubmit) {
      var loginBusy = busy === 'login';
      els.loginSubmit.disabled = anyBusy;
      els.loginSubmit.setAttribute('data-loading', loginBusy ? 'true' : 'false');
      els.loginSubmit.setAttribute('aria-busy', loginBusy ? 'true' : 'false');
      var loginLabel = els.loginSubmit.querySelector('.btn-text');
      if (loginLabel) loginLabel.textContent = t(loginBusy ? 'auth.login.busy' : 'auth.login.submit');
    }
    if (els.signupSubmit) {
      var signupBusy = busy === 'signup';
      els.signupSubmit.disabled = anyBusy;
      els.signupSubmit.setAttribute('data-loading', signupBusy ? 'true' : 'false');
      els.signupSubmit.setAttribute('aria-busy', signupBusy ? 'true' : 'false');
      var signupLabel = els.signupSubmit.querySelector('.btn-text');
      if (signupLabel) signupLabel.textContent = t(signupBusy ? 'auth.signup.busy' : 'auth.signup.submit');
    }
    if (els.logoutBtn) {
      var logoutBusy = busy === 'logout';
      els.logoutBtn.disabled = anyBusy;
      els.logoutBtn.setAttribute('data-loading', logoutBusy ? 'true' : 'false');
      els.logoutBtn.setAttribute('aria-busy', logoutBusy ? 'true' : 'false');
      var logoutLabel = els.logoutBtn.querySelector('.btn-text');
      if (logoutLabel) logoutLabel.textContent = t(logoutBusy ? 'auth.user.loggingOut' : 'auth.user.logout');
    }
    if (els.loginForm) els.loginForm.setAttribute('aria-busy', busy === 'login' ? 'true' : 'false');
    if (els.signupForm) els.signupForm.setAttribute('aria-busy', busy === 'signup' ? 'true' : 'false');
  }

  function renderMessages() {
    if (els.alert) {
      if (state.alert) {
        els.alert.textContent = t(state.alert);
        els.alert.hidden = false;
      } else {
        els.alert.textContent = '';
        els.alert.hidden = true;
      }
    }
    if (els.notice) {
      if (state.notice) {
        els.notice.textContent = t(state.notice);
        els.notice.hidden = false;
        els.notice.classList.toggle('is-success', state.notice === 'notice.signupEmailSent');
      } else {
        els.notice.textContent = '';
        els.notice.hidden = true;
        els.notice.classList.remove('is-success');
      }
    }
    if (els.userNotice) {
      if (state.phase === 'user' && state.userNotice) {
        els.userNotice.textContent = t(state.userNotice);
        els.userNotice.hidden = false;
      } else {
        els.userNotice.textContent = '';
        els.userNotice.hidden = true;
      }
    }

    var allFields = LOGIN_FIELDS.concat(SIGNUP_FIELDS);
    for (var i = 0; i < allFields.length; i++) {
      var id = allFields[i];
      var key = state.errors[id] || null;
      var parts = fieldParts(id);
      if (parts.error) {
        if (key) {
          parts.error.textContent = t(key);
          parts.error.hidden = false;
        } else {
          parts.error.textContent = '';
          parts.error.hidden = true;
        }
      }
      if (parts.input) {
        if (key) parts.input.setAttribute('aria-invalid', 'true');
        else parts.input.removeAttribute('aria-invalid');
      }
      if (parts.wrap) parts.wrap.classList.toggle('is-invalid', !!key);
    }

    refreshPasswordToggles();
  }

  function renderUser() {
    if (state.phase !== 'user' || !state.user) return;
    if (els.avatar) els.avatar.textContent = avatarInitial(state.user.name);
    if (els.userName) els.userName.textContent = state.user.name;
    if (els.userEmail) els.userEmail.textContent = state.user.email;
  }

  function render() {
    if (!els.loading) return;
    els.loading.hidden = state.phase !== 'loading';
    if (els.view) els.view.hidden = state.phase !== 'auth';
    if (els.user) els.user.hidden = state.phase !== 'user';
    applyTabUI();
    renderUser();
    renderMessages();
    syncBusyUI();
  }

  function resetForms() {
    if (els.loginForm) els.loginForm.reset();
    if (els.signupForm) els.signupForm.reset();
  }

  function focusUserHeading() {
    if (!els.userName) return;
    try {
      els.userName.focus({ preventScroll: false });
    } catch (e) {
      try { els.userName.focus(); } catch (e2) { /* ignore */ }
    }
  }

  function focusFirstInvalid(fieldIds) {
    for (var i = 0; i < fieldIds.length; i++) {
      if (state.errors[fieldIds[i]]) {
        var input = byId(fieldIds[i]);
        if (input) {
          try { input.focus(); } catch (e) { /* ignore */ }
        }
        return;
      }
    }
  }

  function focusSubmit(mode) {
    var btn = mode === 'signup' ? els.signupSubmit : els.loginSubmit;
    if (btn && !btn.disabled) {
      try { btn.focus(); } catch (e) { /* ignore */ }
    }
  }

  function handleFailure(err, mode) {
    var key = isAuthError(err) ? err.key : 'err.generic';
    state.busy = null;
    state.errors = {};
    state.alert = key;
    state.notice = null;
    render();
    focusSubmit(mode);
  }

  /* ------------------------------------------------------------------------
   * Tabs
   * ---------------------------------------------------------------------- */

  function selectTab(tab, moveFocus) {
    if (state.phase !== 'auth' || state.busy) return;
    var target = tab === 'signup' ? 'signup' : 'login';
    if (state.tab === target) {
      if (moveFocus) {
        var current = target === 'signup' ? els.tabSignup : els.tabLogin;
        if (current) current.focus();
      }
      return;
    }
    state.tab = target;
    state.errors = {};
    state.alert = null;
    state.notice = null;
    render();
    if (moveFocus) {
      var btn = target === 'signup' ? els.tabSignup : els.tabLogin;
      if (btn) btn.focus();
    }
  }

  function bindTabs() {
    if (!els.tabLogin || !els.tabSignup) return;
    els.tabLogin.addEventListener('click', function () { selectTab('login', false); });
    els.tabSignup.addEventListener('click', function () { selectTab('signup', false); });

    function handleKey(event, currentTab) {
      if (state.busy) return;
      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = currentTab === 'login' ? els.tabSignup : els.tabLogin;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = currentTab === 'login' ? els.tabSignup : els.tabLogin;
      else if (event.key === 'Home') next = els.tabLogin;
      else if (event.key === 'End') next = els.tabSignup;
      if (!next) return;
      event.preventDefault();
      var target = next === els.tabSignup ? 'signup' : 'login';
      selectTab(target, true);
      if (state.tab === target) next.focus();
    }

    els.tabLogin.addEventListener('keydown', function (event) { handleKey(event, 'login'); });
    els.tabSignup.addEventListener('keydown', function (event) { handleKey(event, 'signup'); });
  }

  /* ------------------------------------------------------------------------
   * Forms
   * ---------------------------------------------------------------------- */

  function validateLogin() {
    var email = els.loginEmail.value.trim();
    var password = els.loginPassword.value;
    var errors = {};
    if (!email) errors['login-email'] = 'err.emailRequired';
    else if (!isEmail(email)) errors['login-email'] = 'err.emailInvalid';
    if (!password) errors['login-password'] = 'err.passwordRequired';
    else if (charCount(password) < 6) errors['login-password'] = 'err.passwordShort';
    return { email: email, password: password, errors: errors };
  }

  function validateSignup() {
    var nickname = els.signupNickname.value.trim();
    var email = els.signupEmail.value.trim();
    var password = els.signupPassword.value;
    var confirm = els.signupConfirm.value;
    var consent = !!els.signupConsent.checked;
    var errors = {};
    if (!nickname) errors['signup-nickname'] = 'err.nicknameRequired';
    else if (charCount(nickname) > 60) errors['signup-nickname'] = 'err.nicknameLength';
    if (!email) errors['signup-email'] = 'err.emailRequired';
    else if (!isEmail(email)) errors['signup-email'] = 'err.emailInvalid';
    if (!password) errors['signup-password'] = 'err.passwordRequired';
    else if (charCount(password) < 6) errors['signup-password'] = 'err.passwordShort';
    if (!confirm) errors['signup-confirm'] = 'err.confirmRequired';
    else if (confirm !== password) errors['signup-confirm'] = 'err.passwordMismatch';
    if (!consent) errors['signup-consent'] = 'err.consentRequired';
    return {
      nickname: nickname,
      email: email,
      password: password,
      confirm: confirm,
      errors: errors
    };
  }

  function submitValidationFailure(errors, fieldIds, mode) {
    state.busy = null;
    state.errors = errors;
    state.alert = 'err.formInvalid';
    state.notice = null;
    render();
    focusFirstInvalid(fieldIds);
  }

  async function handleLogin() {
    if (state.busy || state.phase !== 'auth') return;
    var v = validateLogin();
    state.busy = null;
    state.errors = v.errors;
    state.alert = null;
    state.notice = null;
    if (Object.keys(v.errors).length) {
      submitValidationFailure(v.errors, LOGIN_FIELDS, 'login');
      return;
    }

    state.busy = 'login';
    render();
    try {
      var data = await authRequest('/auth/v1/token?grant_type=password', {
        method: 'POST',
        headers: jsonHeaders(),
        body: { email: v.email, password: v.password }
      });
      var session = sessionFromPayload(data, null);
      if (!session || !session.access_token) throw new AuthError('transient', 0, 'err.generic');
      var rawUser = (data && (data.user || (data.session && data.session.user))) || null;
      var profile = await fetchProfile(session.access_token, session.user && session.user.id);
      var identity = resolveIdentity(rawUser, profile, session.user);

      state.session = session;
      storeSession(session);
      state.user = identity;
      state.phase = 'user';
      state.tab = 'login';
      state.busy = null;
      state.errors = {};
      state.alert = null;
      state.notice = null;
      state.userNotice = 'notice.loginSuccess';
      resetForms();
      render();
      focusUserHeading();
      scheduleRefresh(session);
    } catch (err) {
      handleFailure(err, 'login');
    }
  }

  async function handleSignup() {
    if (state.busy || state.phase !== 'auth') return;
    var v = validateSignup();
    state.busy = null;
    state.errors = v.errors;
    state.alert = null;
    state.notice = null;
    if (Object.keys(v.errors).length) {
      submitValidationFailure(v.errors, SIGNUP_FIELDS, 'signup');
      return;
    }

    // Hidden honeypot: bots that fill every field are stopped without creating an account.
    if (els.signupWebsite && els.signupWebsite.value.trim() !== '') {
      state.errors = {};
      state.alert = 'err.generic';
      state.notice = null;
      render();
      focusSubmit('signup');
      return;
    }

    state.busy = 'signup';
    render();
    try {
      var data = await authRequest('/auth/v1/signup', {
        method: 'POST',
        headers: jsonHeaders(),
        body: {
          email: v.email,
          password: v.password,
          data: { display_name: v.nickname }
        }
      });
      var session = sessionFromPayload(data, null);
      if (session && session.access_token) {
        var rawUser = (data && (data.user || (data.session && data.session.user))) || null;
        var profile = await fetchProfile(session.access_token, session.user && session.user.id);
        var identity = resolveIdentity(rawUser, profile, session.user);

        state.session = session;
        storeSession(session);
        state.user = identity;
        state.phase = 'user';
        state.tab = 'login';
        state.busy = null;
        state.errors = {};
        state.alert = null;
        state.notice = null;
        state.userNotice = 'notice.signupSuccess';
        resetForms();
        render();
        focusUserHeading();
        scheduleRefresh(session);
      } else {
        // Email confirmation may be enabled on the project in the future. That is
        // not an error: show the verification instruction and ask the user to sign in.
        state.busy = null;
        state.errors = {};
        state.alert = null;
        state.notice = 'notice.signupEmailSent';
        state.tab = 'login';
        resetForms();
        if (els.loginEmail) els.loginEmail.value = v.email;
        render();
        if (els.loginEmail) {
          try { els.loginEmail.focus(); } catch (e) { /* ignore */ }
        }
      }
    } catch (err) {
      handleFailure(err, 'signup');
    }
  }

  async function handleLogout() {
    if (state.busy) return;
    if (!state.session) {
      clearRefreshTimer();
      removeStoredSession();
      state.phase = 'auth';
      state.user = null;
      state.tab = 'login';
      state.errors = {};
      state.alert = null;
      state.userNotice = null;
      state.notice = 'notice.loggedOut';
      render();
      if (els.tabLogin) els.tabLogin.focus();
      return;
    }
    var session = state.session;
    state.busy = 'logout';
    render();
    // Best effort: if this request fails or times out, we still clear local state.
    try {
      await logoutRequest(session.access_token);
    } catch (e) { /* ignore: local cleanup below is unconditional */ }
    clearRefreshTimer();
    removeStoredSession();
    state.session = null;
    state.user = null;
    state.phase = 'auth';
    state.tab = 'login';
    state.busy = null;
    state.errors = {};
    state.alert = null;
    state.userNotice = null;
    state.notice = 'notice.loggedOut';
    resetForms();
    render();
    if (els.tabLogin) {
      try { els.tabLogin.focus(); } catch (e) { /* ignore */ }
    }
  }

  /* ------------------------------------------------------------------------
   * Refresh scheduling
   * ---------------------------------------------------------------------- */

  function clearRefreshTimer() {
    if (refreshTimer) {
      window.clearTimeout(refreshTimer);
      refreshTimer = null;
    }
  }

  function scheduleRefresh(session) {
    clearRefreshTimer();
    if (!session || !session.expires_at) return;
    var wait = session.expires_at * 1000 - Date.now() - REFRESH_DELAY_MS;
    if (!isFinite(wait)) return;
    if (wait < 5000) wait = 5000;
    if (wait > 2147483000) wait = 2147483000;
    refreshTimer = window.setTimeout(function () {
      refreshTimer = null;
      if (!state.session || state.phase !== 'user') return;
      if (state.busy) {
        refreshTimer = window.setTimeout(function () {
          refreshTimer = null;
          if (state.session && state.phase === 'user') scheduleRefresh(state.session);
        }, 30000);
        return;
      }
      refreshSession(state.session).then(function (fresh) {
        if (!state.session || state.phase !== 'user') return;
        state.session = fresh.session;
        storeSession(fresh.session);
        scheduleRefresh(fresh.session);
      }).catch(function (err) {
        if (!state.session || state.phase !== 'user') return;
        if (isAuthError(err) && err.kind === 'invalid') {
          clearRefreshTimer();
          removeStoredSession();
          state.session = null;
          state.user = null;
          state.busy = null;
          state.errors = {};
          state.alert = null;
          state.userNotice = null;
          state.notice = 'notice.sessionExpired';
          state.tab = 'login';
          state.phase = 'auth';
          resetForms();
          render();
        } else {
          refreshTimer = window.setTimeout(function () {
            refreshTimer = null;
            if (state.session && state.phase === 'user') scheduleRefresh(state.session);
          }, 60000);
        }
      });
    }, wait);
  }

  /* ------------------------------------------------------------------------
   * Restore on page load
   * ---------------------------------------------------------------------- */

  async function restore() {
    var stored = readStoredSession();
    if (!stored) {
      state.phase = 'auth';
      state.tab = 'login';
      state.busy = null;
      render();
      return;
    }

    state.session = stored;
    try {
      var session = stored;
      var rawUser = null;

      if (needsRefresh(session)) {
        var refreshed = await refreshSession(session);
        session = refreshed.session;
        rawUser = refreshed.user;
        storeSession(session);
      }

      if (!session.user || !session.user.id) {
        var fetched = await fetchAuthUser(session.access_token);
        rawUser = fetched;
        session.user = cacheUser(fetched);
        storeSession(session);
      }

      var profile = await fetchProfile(session.access_token, session.user && session.user.id);
      var identity = resolveIdentity(rawUser, profile, session.user);

      state.session = session;
      state.user = identity;
      state.phase = 'user';
      state.busy = null;
      state.errors = {};
      state.alert = null;
      state.notice = null;
      state.userNotice = null;
      render();
      scheduleRefresh(session);
    } catch (err) {
      state.session = null;
      state.phase = 'auth';
      state.tab = 'login';
      state.busy = null;
      state.errors = {};
      state.alert = null;
      state.userNotice = null;
      if (isAuthError(err) && err.kind === 'invalid') {
        removeStoredSession();
        state.notice = 'notice.sessionExpired';
      } else {
        // Transient failure (offline, 5xx, timeout, rate limit): keep the stored
        // tokens so a later reload can retry; show the sign-in form for now.
        state.notice = 'notice.sessionCheckFailed';
      }
      render();
    }
  }

  /* ------------------------------------------------------------------------
   * Language changes
   * ---------------------------------------------------------------------- */

  function refreshLanguage() {
    if (!initialized) return;
    render();
  }

  /* ------------------------------------------------------------------------
   * Init
   * ---------------------------------------------------------------------- */

  function collectEls() {
    els = {
      loading: byId('auth-loading'),
      view: byId('auth-view'),
      user: byId('auth-user'),
      tabLogin: byId('auth-tab-login'),
      tabSignup: byId('auth-tab-signup'),
      panelLogin: byId('auth-panel-login'),
      panelSignup: byId('auth-panel-signup'),
      alert: byId('auth-alert'),
      notice: byId('auth-notice'),
      loginForm: byId('login-form'),
      signupForm: byId('signup-form'),
      loginEmail: byId('login-email'),
      loginPassword: byId('login-password'),
      signupNickname: byId('signup-nickname'),
      signupEmail: byId('signup-email'),
      signupPassword: byId('signup-password'),
      signupConfirm: byId('signup-confirm'),
      signupConsent: byId('signup-consent'),
      signupWebsite: byId('signup-website'),
      loginSubmit: byId('login-submit'),
      signupSubmit: byId('signup-submit'),
      logoutBtn: byId('logout-btn'),
      userName: byId('auth-user-name'),
      userEmail: byId('auth-user-email'),
      avatar: byId('auth-avatar'),
      userNotice: byId('auth-user-notice'),
      passwordToggles: Array.prototype.slice.call(document.querySelectorAll('.pw-toggle'))
    };
  }

  function bindEvents() {
    bindTabs();

    if (els.loginForm) {
      els.loginForm.addEventListener('submit', function (event) {
        event.preventDefault();
        handleLogin();
      });
    }
    if (els.signupForm) {
      els.signupForm.addEventListener('submit', function (event) {
        event.preventDefault();
        handleSignup();
      });
    }
    if (els.logoutBtn) {
      els.logoutBtn.addEventListener('click', function () {
        handleLogout();
      });
    }

    var allFields = LOGIN_FIELDS.concat(SIGNUP_FIELDS);
    allFields.forEach(function (id) {
      var input = byId(id);
      if (!input) return;
      var eventName = input.type === 'checkbox' ? 'change' : 'input';
      input.addEventListener(eventName, function () {
        var changed = false;
        if (state.errors[id]) {
          delete state.errors[id];
          changed = true;
        }
        if (state.alert) {
          state.alert = null;
          changed = true;
        }
        if (changed) render();
      });
    });

    els.passwordToggles.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var input = byId(btn.getAttribute('data-pw-toggle'));
        if (!input) return;
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        refreshPasswordToggles();
      });
    });
  }

  function init() {
    if (initialized) return;
    collectEls();
    if (!els.loading || !els.view || !els.user) return;
    initialized = true;
    bindEvents();
    if (!isConfigured()) {
      state.phase = 'auth';
      state.tab = 'login';
      state.alert = 'err.notConfigured';
      render();
      return;
    }
    render(); // stay in the loading phase until the session check resolves
    restore();
  }

  window.LHAuth = {
    refreshLanguage: refreshLanguage,
    // Exposed for the acceptance tests and future maintenance; no credentials.
    storageKey: SESSION_KEY
  };

  function safeInit() {
    try {
      init();
    } catch (e) {
      // Never leave the account card stuck on the loading spinner.
      if (els.loading) {
        state.phase = 'auth';
        state.tab = 'login';
        state.busy = null;
        state.alert = 'err.generic';
        render();
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', safeInit);
  } else {
    safeInit();
  }
})();
