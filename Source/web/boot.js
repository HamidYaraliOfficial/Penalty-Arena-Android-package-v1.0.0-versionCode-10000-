/* boot.js - ES5 only. Polyfills + staged loading + on-screen diagnostics (old WebView safety). */
(function () {
  var w = window, d = document;
  w.__stage = 'boot';
  // ---- polyfills ----
  if (!w.globalThis) { w.globalThis = w; }
  if (!w.WeakRef) { w.WeakRef = function (o) { this._o = o; }; w.WeakRef.prototype.deref = function () { return this._o; }; }
  if (!w.FinalizationRegistry) { w.FinalizationRegistry = function () {}; w.FinalizationRegistry.prototype.register = function () {}; w.FinalizationRegistry.prototype.unregister = function () {}; }
  if (!Element.prototype.replaceChildren) {
    Element.prototype.replaceChildren = function () {
      while (this.firstChild) { this.removeChild(this.firstChild); }
      for (var i = 0; i < arguments.length; i++) { var a = arguments[i]; this.appendChild(typeof a === 'string' ? d.createTextNode(a) : a); }
    };
  }
  function def(o, k, f) { if (!o[k]) { Object.defineProperty(o, k, { value: f, writable: true, configurable: true }); } }
  def(Array.prototype, 'flat', function (depth) {
    depth = depth === undefined ? 1 : depth;
    var out = [];
    (function rec(a, dp) { for (var i = 0; i < a.length; i++) { if (Array.isArray(a[i]) && dp > 0) { rec(a[i], dp - 1); } else { out.push(a[i]); } } })(this, depth);
    return out;
  });
  def(Array.prototype, 'flatMap', function (f, t) { return Array.prototype.map.call(this, f, t).flat(1); });
  def(Array.prototype, 'at', function (n) { n = Math.trunc(n) || 0; if (n < 0) { n += this.length; } return this[n]; });
  def(String.prototype, 'at', function (n) { n = Math.trunc(n) || 0; if (n < 0) { n += this.length; } return this.charAt(n); });
  def(String.prototype, 'replaceAll', function (a, b) {
    if (a instanceof RegExp) { return this.replace(a, b); }
    return this.split(a).join(b);
  });
  if (!Object.fromEntries) {
    Object.fromEntries = function (it) { var o = {}; var arr = Array.from(it); for (var i = 0; i < arr.length; i++) { o[arr[i][0]] = arr[i][1]; } return o; };
  }
  if (w.Promise && !Promise.allSettled) {
    Promise.allSettled = function (ps) {
      return Promise.all(Array.from(ps).map(function (p) {
        return Promise.resolve(p).then(function (v) { return { status: 'fulfilled', value: v }; }, function (e) { return { status: 'rejected', reason: e }; });
      }));
    };
  }
  // flex-gap support check (old WebView < 84)
  try {
    var f = d.createElement('div');
    f.style.cssText = 'display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden';
    f.appendChild(d.createElement('div')); f.appendChild(d.createElement('div'));
    d.body.appendChild(f);
    if (f.scrollHeight !== 1) { d.documentElement.className += ' nogap'; }
    d.body.removeChild(f);
  } catch (e0) { d.documentElement.className += ' nogap'; }

  // ---- diagnostics ----
  var done = false, err = '', timer;
  function info() {
    var m = /Chrome\/([\d.]+)/.exec(navigator.userAgent);
    var gl1 = false, gl2 = false;
    try { var c = d.createElement('canvas'); gl2 = !!c.getContext('webgl2'); gl1 = !!(d.createElement('canvas').getContext('webgl') || d.createElement('canvas').getContext('experimental-webgl')); } catch (e1) {}
    return 'stage: ' + w.__stage + '\nerror: ' + (err || '-') + '\nChrome/WebView: ' + (m ? m[1] : 'unknown') + '\nWebGL1: ' + gl1 + '  WebGL2: ' + gl2 + '\nscreen: ' + w.innerWidth + 'x' + w.innerHeight + ' @' + (w.devicePixelRatio || 1);
  }
  function show(title) {
    if (done) { return; }
    var b = d.getElementById('boot'); if (!b) { return; }
    var sp = b.getElementsByClassName('sp')[0]; if (sp) { sp.style.display = 'none'; }
    d.getElementById('bt').textContent = title;
    var bi = d.getElementById('bi'); bi.style.display = 'block'; bi.textContent = info();
  }
  function fail(msg) { err = String(msg); show('خطا در بارگذاری — لطفاً از این صفحه اسکرین‌شات بفرستید'); }
  w.addEventListener('error', function (e) { err = (e && e.message ? e.message : 'error') + (e && e.filename ? ' @' + e.filename + ':' + e.lineno : ''); show('خطا در بارگذاری — لطفاً از این صفحه اسکرین‌شات بفرستید'); });
  w.addEventListener('unhandledrejection', function (e) { fail('promise: ' + (e && e.reason)); });
  w.__bootReady = function () { done = true; clearTimeout(timer); var b = d.getElementById('boot'); if (b) { b.style.display = 'none'; } };
  timer = setTimeout(function () { show('بارگذاری طولانی شد'); }, 12000);

  // ---- staged script loading (yield between stages so the spinner can paint) ----
  var queue = [['lib/three.min.js', 'three'], ['game.js', 'game']];
  function next() {
    if (!queue.length) { return; }
    var q = queue.shift();
    w.__stage = 'loading ' + q[1];
    setTimeout(function () {
      var s = d.createElement('script');
      s.src = q[0];
      s.onload = function () { w.__stage = 'loaded ' + q[1]; setTimeout(next, 30); };
      s.onerror = function () { fail('cannot load ' + q[0]); };
      d.body.appendChild(s);
    }, 60);
  }
  if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', next); } else { next(); }
})();
