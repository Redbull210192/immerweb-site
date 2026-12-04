/* Immerweb : film au scroll à coller dans un site existant (Squarespace, Wix, WordPress…).
   Bloc de code :  <div id="immerweb-film"></div><script src="https://immerweb.com/apercu/mecha/embed.js" defer></script> */
(function () {
  'use strict';
  var BASE = 'https://immerweb.com/apercu/mecha/';
  var host = document.getElementById('immerweb-film');
  if (!host) { host = document.createElement('div'); document.currentScript.parentNode.insertBefore(host, document.currentScript); }
  if (host.dataset.ok) return; host.dataset.ok = '1';

  var font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=swap';
  document.head.appendChild(font);

  var css = '' +
    '.iwf{--red:#c62f26;--red2:#e0453b;--gut:clamp(16px,5vw,64px);--sans:"Archivo",system-ui,sans-serif;position:relative;width:100vw;max-width:none;height:850vh;background:#0e0e0e;font-family:var(--sans);text-align:left}' +
    '.iwf *{box-sizing:border-box}' +
    '.iwf-stage{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}' +
    '.iwf-stage canvas,.iwf-poster{position:absolute;inset:0;width:100%;height:100%}' +
    '.iwf-poster{background:url(' + BASE + 'hero/poster.jpg) center/cover no-repeat;transition:opacity .6s}' +
    '.iwf-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,.15) 50%,rgba(0,0,0,0) 75%),linear-gradient(180deg,rgba(0,0,0,.45) 0%,rgba(0,0,0,0) 25%,rgba(0,0,0,0) 50%,rgba(0,0,0,.65) 100%);pointer-events:none}' +
    '.iwf-chap{position:absolute;left:var(--gut);right:var(--gut);top:50%;transform:translateY(-50%);color:#fff;visibility:hidden;opacity:0;text-shadow:0 2px 30px rgba(0,0,0,.4);max-width:960px;margin:0}' +
    '.iwf-chap p,.iwf-chap h2,.iwf-chap h1{color:#fff;margin:0;padding:0}' +
    '.iwf-over{font:600 13px/1.3 var(--sans);letter-spacing:.12em;text-transform:uppercase}' +
    '.iwf-chap h1,.iwf-chap h2{font-family:var(--sans);font-weight:800;font-stretch:75%;text-transform:uppercase;letter-spacing:-.005em;line-height:.95}' +
    '.iwf-chap h2{font-size:clamp(44px,7vw,112px);margin-top:10px}' +
    '.iwf-chap h1{font-size:clamp(80px,15vw,230px);font-stretch:125%;letter-spacing:.02em;margin-top:8px;line-height:.85}' +
    '.iwf-low{top:auto;bottom:14vh;transform:none}' +
    '.iwf-lead{font:500 clamp(18px,2vw,26px)/1.35 var(--sans);margin-top:18px}' +
    '.iwf-btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}' +
    '.iwf-btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 26px;border-radius:2px;font:700 15px/1 var(--sans);letter-spacing:.04em;text-transform:uppercase;text-decoration:none!important;border:1px solid transparent;transition:background .2s,transform .15s}' +
    '.iwf-btn:hover{transform:translateY(-1px)}.iwf-btn:active{transform:translateY(1px)}' +
    '.iwf-red{background:var(--red);color:#fff!important}.iwf-red:hover{background:var(--red2)}' +
    '.iwf-ui{position:absolute;left:var(--gut);right:var(--gut);bottom:24px;display:flex;align-items:center;gap:18px;color:#fff;font:600 12px/1 var(--sans);letter-spacing:.1em;text-transform:uppercase}' +
    '.iwf-bar{flex:1;height:1px;background:rgba(255,255,255,.3);position:relative}.iwf-bar i{position:absolute;left:0;top:-1px;height:3px;width:0;background:var(--red)}' +
    '.iwf-hint{transition:opacity .5s}' +
    '@media (max-width:767px){.iwf-btn{width:100%}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var BOOK = 'https://clients.mindbodyonline.com/classic/ws?studioid=40845&amp;stype=43&amp;prodid=10556';
  host.innerHTML =
    '<section class="iwf" aria-label="Walk into MECHA Central Boulder"><div class="iwf-stage">' +
    '<div class="iwf-poster" role="img" aria-label="MECHA Central Boulder on Spruce Street, mountains behind"></div><div class="iwf-shade"></div>' +
    '<div class="iwf-chap" data-s="0,0,.08,.14"><p class="iwf-over">Boulder &amp; Louisville, Colorado · since 2016</p><h1>MECHA</h1><p class="iwf-lead">Resistance. Strength. Cardio. One community.</p></div>' +
    '<div class="iwf-chap iwf-low" data-s=".18,.22,.32,.37"><p class="iwf-over">2546 Spruce St · Central Boulder</p><h2>The Boulder original.</h2></div>' +
    '<div class="iwf-chap iwf-low" data-s=".44,.48,.58,.63"><p class="iwf-over">Nearly 200 classes every week</p><h2>Come on in.</h2></div>' +
    '<div class="iwf-chap iwf-low" data-s=".7,.74,.84,.88"><p class="iwf-over">Resistance · strength-based Pilates</p><h2>50 minutes. Slow, controlled, serious strength.</h2></div>' +
    '<div class="iwf-chap" data-s=".92,.95,2,2"><p class="iwf-over">New to MECHA?</p><h2>Your first 3 classes: $40.</h2><div class="iwf-btns"><a class="iwf-btn iwf-red" href="' + BOOK + '" target="_blank" rel="noopener">Get my 3 classes</a></div></div>' +
    '<div class="iwf-ui" aria-hidden="true"><span class="iwf-hint">Scroll to walk in</span><span class="iwf-bar"><i></i></span></div>' +
    '</div></section>';

  var film = host.querySelector('.iwf'), stage = host.querySelector('.iwf-stage'), poster = host.querySelector('.iwf-poster');
  var bar = host.querySelector('.iwf-bar i'), hint = host.querySelector('.iwf-hint');

  /* Le site hôte coupe souvent le débordement de ses blocs (overflow:hidden), ce qui empêche l'image de rester fixe pendant le défilement. */
  function freeAncestors() {
    for (var el = film.parentElement; el && el !== document.documentElement; el = el.parentElement) {
      var cs = getComputedStyle(el);
      if (el === document.body) { if (cs.overflowX !== 'visible') el.style.overflowX = 'clip'; if (cs.overflowY === 'hidden') el.style.overflowY = 'visible'; continue; }
      if (cs.overflow !== 'visible' || cs.overflowX !== 'visible' || cs.overflowY !== 'visible') { el.style.overflow = 'visible'; }
      if (cs.contain && cs.contain !== 'none') el.style.contain = 'none';
    }
    var root = getComputedStyle(document.documentElement);
    if (root.overflowX === 'hidden') document.documentElement.style.overflowX = 'clip';
  }
  /* Pleine largeur quelle que soit la colonne où le bloc est posé */
  function place() { film.style.marginLeft = '0px'; var l = film.getBoundingClientRect().left; film.style.marginLeft = (-l) + 'px'; film.style.width = document.documentElement.clientWidth + 'px'; }
  function fit() { freeAncestors(); place(); }
  fit(); setTimeout(fit, 1500); addEventListener('resize', place); addEventListener('load', fit);

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var chaps = [].slice.call(host.querySelectorAll('.iwf-chap')).map(function (el) { return { el: el, s: el.dataset.s.split(',').map(Number) }; });

  function progress() {
    var r = film.getBoundingClientRect(), total = film.offsetHeight - innerHeight;
    return Math.min(1, Math.max(0, -r.top / (total || 1)));
  }
  function chapters(p) {
    chaps.forEach(function (c) {
      var a = c.s[0], b = c.s[1], cc = c.s[2], d = c.s[3], o;
      if (p < a) o = 0; else if (p < b) o = (p - a) / (b - a || 1); else if (p < cc) o = 1; else if (p < d) o = 1 - (p - cc) / (d - cc); else o = 0;
      if (a === 0 && b === 0 && p < cc) o = 1;
      var y = p < b ? (1 - o) * 36 : -(1 - o) * 36;
      c.el.style.opacity = o.toFixed(3);
      c.el.style.visibility = o > 0.01 ? 'visible' : 'hidden';
      var base = c.el.classList.contains('iwf-low') ? '' : 'translateY(-50%) ';
      c.el.style.transform = base + 'translateY(' + y.toFixed(1) + 'px)';
    });
    bar.style.width = (p * 100).toFixed(1) + '%';
    hint.style.opacity = p > 0.02 ? 0 : 1;
  }

  function player(m) {
    var mobile = innerWidth < 768 && m.mobile;
    var count = mobile ? m.mobile.count : m.count, path = BASE + (mobile ? m.mobile.path : m.path);
    function url(i) { var s = String(i + 1); while (s.length < 4) s = '0' + s; return path.replace('%04d', s); }
    var cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    var imgs = new Array(count), ok = new Uint8Array(count), cur = 0, shown = -1, ready = false;
    function size() { var dpr = Math.min(devicePixelRatio || 1, 2); cv.width = stage.clientWidth * dpr; cv.height = stage.clientHeight * dpr; shown = -1; }
    function draw(i) {
      var im = imgs[i]; if (!im) return;
      var cw = cv.width, ch = cv.height, ir = im.naturalWidth / im.naturalHeight, w, h;
      if (cw / ch > ir) { w = cw; h = cw / ir; } else { h = ch; w = ch * ir; }
      ctx.drawImage(im, (cw - w) / 2, (ch - h) / 2, w, h);
    }
    function near(t) { for (var d = 0; d < count; d++) { if (t - d >= 0 && ok[t - d]) return t - d; if (t + d < count && ok[t + d]) return t + d; } return -1; }
    var order = [], seen = new Uint8Array(count);
    for (var s = 32; s >= 1; s /= 2) for (var i = 0; i < count; i += s) if (!seen[i]) { seen[i] = 1; order.push(i); }
    var q = 0, active = 0;
    (function next() {
      while (active < 6 && q < order.length) (function (i) {
        active++; var im = new Image(); im.decoding = 'async';
        im.onload = function () { imgs[i] = im; ok[i] = 1; active--; if (!ready) { ready = true; size(); stage.insertBefore(cv, stage.firstChild); poster.style.opacity = 0; } next(); };
        im.onerror = function () { active--; next(); };
        im.src = url(i);
      })(order[q++]);
    })();
    addEventListener('resize', size);
    return function (p) {
      if (!ready) return;
      cur += (p * (count - 1) - cur) * (reduce ? 1 : 0.18);
      var f = near(Math.round(cur)); if (f >= 0 && f !== shown) { draw(f); shown = f; }
    };
  }

  var upd = null;
  fetch(BASE + 'hero/manifest.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (m) { upd = player(m); }).catch(function () {});
  (function loop() { var p = progress(); chapters(p); if (upd) upd(p); requestAnimationFrame(loop); })();
})();
