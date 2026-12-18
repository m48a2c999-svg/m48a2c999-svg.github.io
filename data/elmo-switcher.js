/* ELMO NETWORK — 오른쪽 브랜드 버튼. tools/links_sync.py 가 data/links.json 으로 만듦. 직접 고치지 마세요. */
(function () {
  if (window.__elmoNet) return; window.__elmoNet = 1;
  var D = {"hub": {"url": "https://m48a2c999-svg.github.io/elmo/", "hosts": ["m48a2c999-svg.github.io"]}, "nodes": [{"id": "elmocompany", "ko": "엘모컴퍼니", "en": "ELMO COMPANY", "dko": "공간 디자인·설계·시공", "den": "Space design & build", "planet": "elmo", "hosts": ["elmocompany.com", "www.elmocompany.com"], "url": "https://elmocompany.com"}, {"id": "scalebuild", "ko": "스케일빌드", "en": "SCALE BUILD", "dko": "주소만으로 보는 외관 리모델링", "den": "Facade remodel preview", "planet": "scale", "hosts": ["build.scale.kr"], "url": "https://build.scale.kr"}, {"id": "myvrs", "ko": "마이버스", "en": "MYVRS", "dko": "헤드셋 없는 XR 스튜디오", "den": "Headset-free XR studio", "planet": "myvrs", "hosts": ["myvrs.io", "www.myvrs.io"], "url": "https://myvrs.io/kr"}, {"id": "bombata", "ko": "봄바타", "en": "BOMBATA", "dko": "이탈리아 노트북 가방", "den": "Italian laptop bags", "planet": "bombata", "hosts": ["www.bombata.kr", "bombata.kr", "bombatakorea.blogspot.com"], "url": "https://www.bombata.kr"}, {"id": "yeonlink", "ko": "연링크", "en": "YEONLINK", "dko": "답이 먼저인 만남 앱", "den": "Question-first dating app", "planet": "yeon", "hosts": ["yeonlink.com", "www.yeonlink.com", "yeonlinkmagazine.blogspot.com"], "url": "https://yeonlink.com"}, {"id": "ria", "ko": "리아 메노르카", "en": "RIA MENORCA", "dko": "스페인 메노르카 샌들", "den": "Menorcan sandals", "planet": "ria", "hosts": ["www.riamenorca.kr", "riamenorca.kr"], "url": "https://www.riamenorca.kr"}], "footer": [{"url": "https://m48a2c999-svg.github.io/elmo/", "label": "ELMO · 모든 링크 · All links"}, {"url": "https://m48a2c999-svg.github.io/brands/", "label": "브랜드 모음 · All brands"}]};
  var host = location.hostname, path = location.pathname;
  var here = null;
  D.nodes.forEach(function (n) { if (n.hosts.indexOf(host) > -1) here = n.id; });
  if (!here && D.hub.hosts.indexOf(host) > -1 && /^\/(elmo|brands)\b/.test(path)) here = 'hub';

  // 폰트 (사령탑과 같은 Jost + Noto Sans KR 가는 굵기)
  if (!document.getElementById('elmo-net-font')) {
    var lk = document.createElement('link'); lk.id = 'elmo-net-font'; lk.rel = 'stylesheet';
    lk.href = 'https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&family=Noto+Sans+KR:wght@300;400;500&display=swap';
    document.head.appendChild(lk);
  }

  var css = ''
  + ':host{all:initial}'
  + '*{box-sizing:border-box;margin:0;padding:0}'
  + '.f{font-family:Jost,"Noto Sans KR",Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif;color:#111317;-webkit-font-smoothing:antialiased}'
  + '.tab{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:90;width:48px;padding:12px 0 14px;display:flex;flex-direction:column;align-items:center;gap:10px;'
  + 'background:rgba(255,255,255,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid #e1e4e8;border-right:0;border-radius:16px 0 0 16px;'
  + 'box-shadow:0 10px 28px rgba(20,24,30,.10);cursor:pointer;transition:width .25s,box-shadow .25s}'
  + '.tab:hover{width:54px;box-shadow:0 14px 34px rgba(20,24,30,.16)}'
  + '.tab:focus-visible,.x:focus-visible,a:focus-visible{outline:2px solid #111;outline-offset:3px}'
  + '.tab svg{width:30px;height:30px;overflow:visible}'
  + '.tab b{writing-mode:vertical-rl;font:400 10px/1 Jost,sans-serif;letter-spacing:.26em;color:#4b5058}'
  + '.bg{position:fixed;inset:0;z-index:2147482990;background:rgba(17,19,23,.18);opacity:0;pointer-events:none;transition:opacity .3s}'
  + '.pn{position:fixed;top:0;right:0;z-index:2147483000;height:100%;width:min(392px,94vw);background:radial-gradient(ellipse at 50% 22%,#fff 0,#f6f7f9 55%,#eceef1 100%);'
  + 'box-shadow:-20px 0 60px rgba(20,24,30,.16);transform:translateX(calc(100% + 90px));transition:transform .4s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;overflow:hidden}'
  + '.on .bg{opacity:1;pointer-events:auto}.on .pn{transform:none}'
  + '.hd{display:flex;align-items:flex-start;justify-content:space-between;padding:22px 20px 4px}'
  + '.hd h2{font:300 13px/1.2 Jost,sans-serif;letter-spacing:.32em}'
  + '.hd p{margin-top:6px;font:300 12px/1.4 "Noto Sans KR",Jost,sans-serif;color:#7b818a}'
  + '.x{border:0;background:none;width:40px;height:40px;border-radius:10px;font:300 22px/1 Jost,sans-serif;color:#7b818a;cursor:pointer}'
  + '.x:hover{background:#eef0f3;color:#111}'
  + '.net{display:block;width:100%;height:auto;flex:none}'
  + '.net text{font:400 9px Jost,sans-serif;letter-spacing:.14em;fill:#4b5058}'
  + '.net .nd{cursor:pointer}.net .nd:hover circle.o{stroke:#111}'
  + '.ls{flex:1;overflow:auto;padding:4px 14px 10px}'
  + '.it{display:grid;grid-template-columns:34px minmax(0,1fr) auto;align-items:center;gap:12px;padding:11px 8px;border-radius:12px;text-decoration:none;color:#111317;transition:background .2s}'
  + '.it:hover{background:rgba(255,255,255,.9)}'
  + '.it .k{font:400 15px/1.25 "Noto Sans KR",Jost,sans-serif}'
  + '.it .e{font:300 10.5px/1 Jost,sans-serif;letter-spacing:.18em;color:#7b818a;margin-left:6px}'
  + '.it .d{font:300 12.5px/1.4 "Noto Sans KR",Jost,sans-serif;color:#5b6068;margin-top:2px}'
  + '.it .ar{font:300 16px Jost,sans-serif;color:#9aa0a8}'
  + '.it.me{background:#fff;border:1px solid #111}'
  + '.it.me .ar{font-size:9.5px;letter-spacing:.16em;color:#111}'
  + '.pl{width:28px;height:28px;border-radius:50%;position:relative}'
  + '.p-elmo{background:radial-gradient(circle at 34% 30%,#fff 0,#eef0f3 45%,#c3c8cf 100%);box-shadow:0 4px 10px rgba(20,24,30,.16)}'
  + '.p-scale{background:radial-gradient(circle at 34% 30%,#fff 0,#e9ebef 50%,#b7bcc4 100%);box-shadow:0 4px 10px rgba(20,24,30,.16)}'
  + '.p-scale::after{content:"";position:absolute;left:50%;top:50%;width:40px;height:11px;transform:translate(-50%,-50%) rotate(-16deg);border:1px solid #111;border-radius:50%}'
  + '.p-myvrs{background:radial-gradient(circle at 36% 32%,#4a4d52 0,#16181b 55%,#000 100%)}'
  + '.p-myvrs::before,.p-myvrs::after{content:"";position:absolute;inset:-30%;border-radius:50%;border:1px solid rgba(17,19,23,.35);animation:rip 3.2s ease-out infinite}'
  + '.p-myvrs::after{animation-delay:1.6s}@keyframes rip{from{transform:scale(.55);opacity:.9}to{transform:scale(1.3);opacity:0}}'
  + '.p-bombata{background:repeating-linear-gradient(180deg,rgba(17,19,23,.55) 0 1px,transparent 1px 4px),radial-gradient(circle at 34% 30%,#fff 0,#eceef1 55%,#bfc4cb 100%)}'
  + '.p-yeon{background:radial-gradient(circle at 34% 30%,#fff 0,#f1f2f4 55%,#cfd3d9 100%);box-shadow:inset 0 0 0 1px rgba(17,19,23,.18)}'
  + '.p-ria{background:radial-gradient(rgba(17,19,23,.55) 0.8px,transparent 1.2px) 0 0/5px 5px,radial-gradient(circle at 34% 30%,#fff 0,#eef0f3 55%,#c9cdd3 100%)}'
  + '.ft{display:flex;gap:16px;justify-content:space-between;padding:12px 22px 18px;border-top:1px solid #e1e4e8;font:300 11px/1.4 Jost,"Noto Sans KR",sans-serif;letter-spacing:.06em}'
  + '.ft a{color:#4b5058;text-decoration:none}.ft a:hover{color:#111;text-decoration:underline}'
  + '@media(max-width:600px){.tab{width:40px;padding:10px 0 12px}.tab svg{width:24px;height:24px}.tab b{font-size:9px}}'
  + '@media(prefers-reduced-motion:reduce){.pn,.bg,.tab{transition:none}.p-myvrs::before,.p-myvrs::after{animation:none}}'
  + '@media print{.tab,.pn,.bg{display:none}}';

  var root = document.createElement('div'); root.id = 'elmo-network';
  var sh = root.attachShadow ? root.attachShadow({ mode: 'open' }) : root;
  var NS = 'http://www.w3.org/2000/svg';
  function el(t, a, p) { var e = document.createElement(t); for (var k in a || {}) { if (k === 'text') e.textContent = a[k]; else e.setAttribute(k, a[k]); } if (p) p.appendChild(e); return e; }
  function sv(t, a, p) { var e = document.createElementNS(NS, t); for (var k in a || {}) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }

  var st = el('style', { text: css }, sh);
  var w = el('div', { 'class': 'f' }, sh);

  // 오른쪽 탭 버튼 — 작은 네트워크 아이콘
  var tab = el('button', { 'class': 'tab', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'elmo-net-panel', 'aria-label': 'ELMO 브랜드 네트워크 열기 · Open ELMO brand network', title: 'ELMO NETWORK' }, w);
  var ic = sv('svg', { viewBox: '-15 -15 30 30', 'aria-hidden': 'true' }, tab);
  var icG = sv('g', {}, ic), icDots = [];
  for (var i = 0; i < 6; i++) { sv('line', { x1: 0, y1: 0, x2: 0, y2: 0, stroke: '#9aa0a8', 'stroke-width': .7 }, icG); }
  for (i = 0; i < 6; i++) { icDots.push(sv('circle', { r: 1.9, fill: i === 2 ? '#111' : '#fff', stroke: '#111', 'stroke-width': .7 }, icG)); }
  sv('circle', { r: 3.4, fill: '#111' }, icG);
  el('b', { text: 'BRANDS' }, tab);

  var bg = el('div', { 'class': 'bg' }, w);
  var pn = el('aside', { 'class': 'pn', id: 'elmo-net-panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'ELMO NETWORK' }, w);
  var hd = el('div', { 'class': 'hd' }, pn);
  var hl = el('div', {}, hd);
  el('h2', { text: 'ELMO NETWORK' }, hl);
  el('p', { text: '엘모컴퍼니가 만들고 운영하는 브랜드 · Brands by ELMO COMPANY' }, hl);
  var x = el('button', { 'class': 'x', type: 'button', 'aria-label': '닫기 · Close', text: '×' }, hd);

  // 네트워크 그림
  var W = 392, H = 270, cx = W / 2, cy = H / 2 + 4;
  var net = sv('svg', { 'class': 'net', viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'ELMO와 6개 브랜드 네트워크 · ELMO and six brands' }, pn);
  for (i = 1; i <= 3; i++) sv('ellipse', { cx: cx, cy: cy, rx: 40 * i + 20, ry: 30 * i + 12, fill: 'none', stroke: 'rgba(17,19,23,.08)', 'stroke-dasharray': i === 2 ? '2 4' : '' }, net);
  var gL = sv('g', {}, net), gP = sv('g', {}, net), gN = sv('g', {}, net);
  var N = D.nodes.length, nodes = [];
  D.nodes.forEach(function (n, k) {
    var a = -Math.PI / 2 + k * 2 * Math.PI / N;
    var o = { n: n, a: a, rx: 138, ry: 92, ph: k * 1.7 };
    o.line = sv('line', { stroke: 'rgba(17,19,23,.28)', 'stroke-width': .8 }, gL);
    o.pulse = sv('circle', { r: 2, fill: '#111' }, gP);
    var g = sv('a', { href: n.url, 'class': 'nd', target: '_top', 'aria-label': n.ko + ' ' + n.en }, gN);
    o.g = g;
    o.outer = sv('circle', { 'class': 'o', r: n.id === here ? 17 : 14, fill: n.id === here ? '#111' : '#fff', stroke: n.id === here ? '#111' : 'rgba(17,19,23,.35)', 'stroke-width': 1 }, g);
    sv('circle', { r: 4, fill: n.id === here ? '#fff' : (n.planet === 'myvrs' ? '#111' : '#c3c8cf') }, g);
    o.label = sv('text', { 'text-anchor': 'middle', dy: 30 }, g); o.label.textContent = n.en;
    nodes.push(o);
  });
  // 이웃끼리 잇는 바깥 선
  var ring = [];
  for (i = 0; i < N; i++) ring.push(sv('line', { stroke: 'rgba(17,19,23,.12)', 'stroke-width': .7 }, gL));
  var hubG = sv('a', { href: D.hub.url, target: '_top', 'class': 'nd', 'aria-label': 'ELMO | Space Director' }, gN);
  var hubR1 = sv('circle', { cx: cx, cy: cy, r: 31, fill: 'none', stroke: 'rgba(17,19,23,.3)', 'stroke-dasharray': '3 3' }, hubG);
  sv('circle', { cx: cx, cy: cy, r: 24, fill: here === 'hub' ? '#111' : '#fff', stroke: '#111', 'stroke-width': 1 }, hubG);
  var ht = sv('text', { x: cx, y: cy + 3.5, 'text-anchor': 'middle', style: 'font:500 10px Jost,sans-serif;letter-spacing:.22em;fill:' + (here === 'hub' ? '#fff' : '#111') }, hubG); ht.textContent = 'ELMO';

  // 목록
  var ls = el('nav', { 'class': 'ls', 'aria-label': '브랜드 · Brands' }, pn);
  D.nodes.forEach(function (n) {
    var a = el('a', { 'class': 'it' + (n.id === here ? ' me' : ''), href: n.url, target: '_top' }, ls);
    if (n.id === here) a.setAttribute('aria-current', 'page');
    el('span', { 'class': 'pl p-' + n.planet, 'aria-hidden': 'true' }, a);
    var t = el('span', {}, a);
    var k = el('span', { 'class': 'k', text: n.ko }, t); el('span', { 'class': 'e', text: n.en }, k);
    el('span', { 'class': 'd', text: n.dko + ' · ' + n.den, style: 'display:block' }, t);
    el('span', { 'class': 'ar', text: n.id === here ? 'HERE' : '↗', 'aria-hidden': 'true' }, a);
  });
  var ft = el('div', { 'class': 'ft' }, pn);
  D.footer.forEach(function (f) { el('a', { href: f.url, target: '_top', text: f.label }, ft); });

  // 움직임
  var raf = 0, open = false, t0 = performance.now();
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pos(o, t) {
    var a = o.a + Math.sin(t * .00025 + o.ph) * .09;
    var r = 1 + Math.sin(t * .0007 + o.ph) * .035;
    return [cx + Math.cos(a) * o.rx * r, cy + Math.sin(a) * o.ry * r];
  }
  function draw(t) {
    var P = nodes.map(function (o) { return pos(o, t); });
    nodes.forEach(function (o, k) {
      var p = P[k];
      o.line.setAttribute('x1', cx); o.line.setAttribute('y1', cy); o.line.setAttribute('x2', p[0]); o.line.setAttribute('y2', p[1]);
      var q = ((t * .00032) + k / N) % 1, out = k % 2;
      var f = out ? q : 1 - q;
      o.pulse.setAttribute('cx', cx + (p[0] - cx) * f); o.pulse.setAttribute('cy', cy + (p[1] - cy) * f);
      o.pulse.setAttribute('opacity', Math.sin(q * Math.PI).toFixed(2));
      o.g.setAttribute('transform', 'translate(' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ')');
      var nx = P[(k + 1) % N];
      ring[k].setAttribute('x1', p[0]); ring[k].setAttribute('y1', p[1]); ring[k].setAttribute('x2', nx[0]); ring[k].setAttribute('y2', nx[1]);
    });
    hubR1.setAttribute('transform', 'rotate(' + (t * .012 % 360).toFixed(1) + ' ' + cx + ' ' + cy + ')');
  }
  function loop(t) { draw(t - t0); if (open && !still) raf = requestAnimationFrame(loop); }
  // 탭 아이콘도 천천히 돎
  var iconT = 0;
  function icon(t) {
    var R = 10.5;
    for (var k = 0; k < 6; k++) {
      var a = -Math.PI / 2 + k * Math.PI / 3 + t * .0004 + Math.sin(t * .001 + k) * .08;
      var px = Math.cos(a) * R, py = Math.sin(a) * R;
      icDots[k].setAttribute('cx', px.toFixed(2)); icDots[k].setAttribute('cy', py.toFixed(2));
      icG.children[k].setAttribute('x2', px.toFixed(2)); icG.children[k].setAttribute('y2', py.toFixed(2));
    }
    if (!still && !document.hidden) iconT = requestAnimationFrame(icon); else iconT = 0;
  }
  icon(0);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && !iconT && !still) iconT = requestAnimationFrame(icon); });

  var last = null;
  function setOpen(v) {
    open = v; w.classList.toggle('on', v); tab.setAttribute('aria-expanded', v ? 'true' : 'false');
    if (v) { last = document.activeElement; t0 = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); setTimeout(function () { x.focus(); }, 60); }
    else { cancelAnimationFrame(raf); if (last && last.focus) last.focus(); else tab.focus(); }
  }
  draw(0);
  tab.addEventListener('click', function () { setOpen(true); });
  x.addEventListener('click', function () { setOpen(false); });
  bg.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) { if (open && e.key === 'Escape') setOpen(false); });
  sh.addEventListener && sh.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

  function mount() { (document.body || document.documentElement).appendChild(root); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
