/* ELMO BRANDS 버튼 — 오른쪽에 붙는 링크 버튼 하나(누르면 브랜드 모음 페이지로 이동). tools/links_sync.py 가 만듦. 직접 고치지 마세요. */
(function () {
  if (window.__elmoNet) return; window.__elmoNet = 1;
  var D = {"url": "https://m48a2c999-svg.github.io/brands/"};
  // 브랜드 모음 페이지 자체에서는 버튼을 띄우지 않음
  if (location.href.split('#')[0].split('?')[0].replace(/\/$/, '') === D.url.replace(/\/$/, '')) return;

  if (!document.getElementById('elmo-net-font')) {
    var lk = document.createElement('link'); lk.id = 'elmo-net-font'; lk.rel = 'stylesheet';
    lk.href = 'https://fonts.googleapis.com/css2?family=Jost:wght@400&display=swap';
    document.head.appendChild(lk);
  }
  var css = ':host{all:initial}'
  + 'a{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:90;width:46px;padding:12px 0 14px;display:flex;flex-direction:column;align-items:center;gap:10px;'
  + 'background:#fff;border:1px solid #e1e4e8;border-right:0;border-radius:16px 0 0 16px;box-shadow:0 6px 18px rgba(20,24,30,.08);text-decoration:none;color:#111317;transition:width .25s}'
  + 'a:hover{width:52px}a:focus-visible{outline:2px solid #111;outline-offset:3px}'
  + 'svg{width:28px;height:28px;overflow:visible}'
  + 'b{writing-mode:vertical-rl;font:400 10px/1 Jost,-apple-system,sans-serif;letter-spacing:.26em;color:#4b5058}'
  + '@media(max-width:600px){a{width:38px;padding:10px 0 12px}svg{width:22px;height:22px}b{font-size:9px}}'
  + '@media print{a{display:none}}';

  var root = document.createElement('div'); root.id = 'elmo-network';
  var sh = root.attachShadow ? root.attachShadow({ mode: 'open' }) : root;
  var st = document.createElement('style'); st.textContent = css; sh.appendChild(st);
  var a = document.createElement('a');
  a.href = D.url;
  a.setAttribute('aria-label', 'ELMO 브랜드 모음으로 가기 · All ELMO brands');
  a.title = 'ELMO 브랜드 모음 · All brands';
  sh.appendChild(a);

  // 작은 네트워크 아이콘 (천천히 돎)
  var NS = 'http://www.w3.org/2000/svg';
  var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '-15 -15 30 30'); svg.setAttribute('aria-hidden', 'true');
  var lines = [], dots = [], i;
  for (i = 0; i < 6; i++) { var l = document.createElementNS(NS, 'line'); l.setAttribute('stroke', '#9aa0a8'); l.setAttribute('stroke-width', '.7'); svg.appendChild(l); lines.push(l); }
  for (i = 0; i < 6; i++) { var c = document.createElementNS(NS, 'circle'); c.setAttribute('r', '1.9'); c.setAttribute('fill', '#fff'); c.setAttribute('stroke', '#111'); c.setAttribute('stroke-width', '.7'); svg.appendChild(c); dots.push(c); }
  var hub = document.createElementNS(NS, 'circle'); hub.setAttribute('r', '3.4'); hub.setAttribute('fill', '#111'); svg.appendChild(hub);
  a.appendChild(svg);
  var b = document.createElement('b'); b.textContent = 'BRANDS'; a.appendChild(b);

  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, raf = 0;
  function draw(t) {
    for (var k = 0; k < 6; k++) {
      var ang = -Math.PI / 2 + k * Math.PI / 3 + t * .0004 + Math.sin(t * .001 + k) * .08;
      var x = (Math.cos(ang) * 10.5).toFixed(2), y = (Math.sin(ang) * 10.5).toFixed(2);
      dots[k].setAttribute('cx', x); dots[k].setAttribute('cy', y);
      lines[k].setAttribute('x2', x); lines[k].setAttribute('y2', y);
    }
    if (!still && !document.hidden) raf = requestAnimationFrame(draw); else raf = 0;
  }
  draw(0);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && !raf && !still) raf = requestAnimationFrame(draw); });

  function mount() { (document.body || document.documentElement).appendChild(root); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
