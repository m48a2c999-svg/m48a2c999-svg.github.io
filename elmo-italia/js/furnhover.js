// ELMO — hover a piece of the collection: its line model comes alive and plays the secret mechanism.
import * as THREE from 'three';

window.LINE = true;
const { SCENES } = await import('./r3d/scenes.js');
const { lineify } = await import('./r3d/lineify.js');

const DPR = Math.min(window.devicePixelRatio || 1, 2);
const cv = document.createElement('canvas'); cv.className = 'hv3d'; cv.setAttribute('aria-hidden', 'true');
const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
R.setPixelRatio(DPR); R.setClearColor(0x000000, 0);

const cache = new Map();
let cur = null, stage = null, t = 0, tTo = 0, raf = 0, sway = 0, last = 0;
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

function build(id, w, h) {
  const key = id + ':' + w + 'x' + h; if (cache.has(key)) return cache.get(key);
  const res = SCENES[id]('i', w, h);
  lineify(res.scene, w * DPR, h * DPR, { ink: window.__ELMO_LIGHT ? '#1a1a19' : '#e9e5dd', acc: window.__ELMO_LIGHT ? '#8a6a32' : '#c9a86e', lw: 0.95 * DPR, thin: 0.55 * DPR });
  const bb = new THREE.Box3(); res.root.updateMatrixWorld(true); res.root.traverse(o => { if (o.isMesh && !o.userData.noframe) bb.expandByObject(o); });
  const s = bb.getBoundingSphere(new THREE.Sphere()); const c = s.center;
  // recover the orbit the static drawing was made from
  const v = res.camera.position.clone().sub(c), d = v.length();
  const o = { ...res, c, d, az0: Math.atan2(v.x, v.z), el0: Math.asin(v.y / d) };
  o.az1 = res.reveal ? THREE.MathUtils.degToRad(res.reveal.az) : o.az0; o.el1 = res.reveal ? THREE.MathUtils.degToRad(res.reveal.el) : o.el0;
  // shortest way round
  while (o.az1 - o.az0 > Math.PI) o.az1 -= 2 * Math.PI; while (o.az1 - o.az0 < -Math.PI) o.az1 += 2 * Math.PI;
  cache.set(key, o); return o;
}
function place() {
  const r = stage.getBoundingClientRect(), cs = getComputedStyle(stage);
  const pl = parseFloat(cs.paddingLeft), pr = parseFloat(cs.paddingRight), pt = parseFloat(cs.paddingTop), pb = parseFloat(cs.paddingBottom);
  const cw = r.width - pl - pr, ch = r.height - pt - pb;   // the drawings are 4:5, shown "contain" in the stage
  let h = ch, w = h * 0.8; if (w > cw) { w = cw; h = w / 0.8; }
  Object.assign(cv.style, { width: w + 'px', height: h + 'px', left: (pl + (cw - w) / 2) + 'px', top: (pt + (ch - h) / 2) + 'px' });
  return [Math.round(w), Math.round(h)];
}
function frame(now) {
  raf = 0; if (!cur) return;
  const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
  const sp = tTo > t ? 0.75 : 1.1; // seconds-ish per full travel
  t += Math.sign(tTo - t) * Math.min(Math.abs(tTo - t), dt / sp);
  const e = ease(t); cur.anim(e);
  sway += dt * (tTo > 0 ? 1 : 0);
  const az = cur.az0 + (cur.az1 - cur.az0) * e + Math.sin(sway * 0.6) * 0.07 * e;
  const el = cur.el0 + (cur.el1 - cur.el0) * e;
  cur.camera.position.set(cur.c.x + cur.d * Math.cos(el) * Math.sin(az), cur.c.y + cur.d * Math.sin(el), cur.c.z + cur.d * Math.cos(el) * Math.cos(az));
  cur.camera.lookAt(cur.c);
  R.render(cur.scene, cur.camera);
  if (tTo === 0 && t <= 0) { stage.classList.remove('hv-on'); const s = stage; setTimeout(() => { if (!s.classList.contains('hv-on') && cv.parentNode === s) cv.remove(); }, 500); cur = null; return; }
  raf = requestAnimationFrame(frame);
}
function enter(st, id) {
  if (stage && stage !== st) { stage.classList.remove('hv-on'); cur = null; t = 0; }
  stage = st; const [w, h] = place();
  R.setSize(w, h, false);
  cur = build(id, w, h); cur.camera.aspect = w / h; cur.camera.updateProjectionMatrix();
  if (cv.parentNode !== st) st.appendChild(cv);
  tTo = 1; last = 0; if (t === 0) sway = 0;
  if (!raf) raf = requestAnimationFrame(frame);
  requestAnimationFrame(() => stage && stage.classList.add('hv-on'));
}
function leave(st) { if (st !== stage) return; tTo = 0; if (!raf && cur) raf = requestAnimationFrame(frame); }
window.__FH = { enter, leave };
