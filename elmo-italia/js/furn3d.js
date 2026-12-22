// ELMO — interactive 3D line models of the Invisible Collection (rotate, zoom, play the secret mechanism).
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

window.LINE = true;
const box = document.getElementById('f3d');
const canvas = box.querySelector('canvas');
const R = new THREE.WebGLRenderer({ canvas, antialias: true });
const DPR = Math.min(window.devicePixelRatio || 1, matchMedia('(max-width: 760px)').matches ? 1.5 : 2);
R.setPixelRatio(DPR); R.setClearColor(window.__ELMO_LIGHT ? 0xffffff : 0x0b0b0a, 1); R.toneMapping = THREE.NoToneMapping;
window.__F3D_R = R;
const { SCENES } = await import('./r3d/scenes.js');
const { lineify } = await import('./r3d/lineify.js');

const ORDER = ['soglia', 'mungap', 'seoan', 'gak', 'sabang', 'poltrona', 'luna', 'scala'];
const ui = {
  slider: box.querySelector('.f3d-t'), play: box.querySelector('.f3d-play'), close: box.querySelector('.f3d-x'),
  prev: box.querySelector('.f3d-prev'), next: box.querySelector('.f3d-next'), dots: [...box.querySelectorAll('.f3d-dots button')],
  heads: [...box.querySelectorAll('.f3d-h')], mechs: [...box.querySelectorAll('.f3d-m')], stage: box.querySelector('.f3d-stage'), load: box.querySelector('.f3d-load')
};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

let cur = null, idx = 0, t = 0, tTo = 0, raf = 0, camAnim = null, controls = null, camera = null, lineMats = [];

function size() { const r = ui.stage.getBoundingClientRect(); return [Math.max(1, r.width), Math.max(1, r.height)]; }
function dispose(sc) { sc.traverse(o => { o.geometry && o.geometry.dispose(); const m = o.material; if (m && m.isLineMaterial) m.dispose(); }); }

function build(i) {
  idx = (i + ORDER.length) % ORDER.length; const id = ORDER[idx];
  if (cur) { dispose(cur.scene); controls && controls.dispose(); }
  const [w, h] = size();
  const res = SCENES[id]('i', w, h);
  lineify(res.scene, w * DPR, h * DPR, { ink: window.__ELMO_LIGHT ? '#1a1a19' : '#e9e5dd', acc: window.__ELMO_LIGHT ? '#8a6a32' : '#c9a86e', lw: 1.25 * DPR, thin: 0.7 * DPR });
  lineMats = []; res.scene.traverse(o => { if (o.material && o.material.isLineMaterial && !lineMats.includes(o.material)) lineMats.push(o.material); });
  camera = res.camera; camera.aspect = w / h; camera.updateProjectionMatrix();
  const bb = new THREE.Box3(); res.root.updateMatrixWorld(true); res.root.traverse(o => { if (o.isMesh && !o.userData.noframe) bb.expandByObject(o); });
  const c = bb.getCenter(new THREE.Vector3()); const bs = bb.getSize(new THREE.Vector3());
  { const dir = camera.position.clone().sub(c); camera.position.copy(c).add(dir.multiplyScalar(w / h < 1 ? 1.28 : 1.3)); }
  c.y -= bs.y * (w / h < 1 ? 0.12 : 0.08); camera.lookAt(c);
  controls = new OrbitControls(camera, canvas); controls.target.copy(c); controls.enableDamping = true; controls.dampingFactor = 0.08;
  controls.enablePan = false; controls.minPolarAngle = 0.15; controls.maxPolarAngle = Math.PI / 2 + 0.05;
  const d = camera.position.distanceTo(c); controls.minDistance = d * 0.45; controls.maxDistance = d * 1.8;
  controls.autoRotate = !reduce; controls.autoRotateSpeed = 0.55;
  controls.addEventListener('start', () => { controls.autoRotate = false; camAnim = null; });
  controls.update();
  cur = res; t = tTo = 0; res.anim(0); ui.slider.value = 0;
  ui.heads.forEach((e, k) => e.hidden = k !== idx); ui.mechs.forEach((e, k) => e.hidden = k !== idx);
  ui.dots.forEach((e, k) => e.setAttribute('aria-current', k === idx ? 'true' : 'false'));
  ui.play.setAttribute('aria-pressed', 'false');
  box.classList.remove('f3d-open-state');
  kick();
}

function sph(az, el) { // same convention as the static renders: az from +z towards +x
  const tg = controls.target, d = camera.position.distanceTo(tg), A = THREE.MathUtils.degToRad(az), E = THREE.MathUtils.degToRad(el);
  return new THREE.Vector3(tg.x + d * Math.cos(E) * Math.sin(A), tg.y + d * Math.sin(E), tg.z + d * Math.cos(E) * Math.cos(A));
}
function setT(v, withCam) {
  tTo = v; ui.slider.value = Math.round(v * 100);
  const open = v > 0.5; ui.play.setAttribute('aria-pressed', open ? 'true' : 'false'); box.classList.toggle('f3d-open-state', open);
  if (withCam && cur.reveal && !reduce) { controls.autoRotate = false; camAnim = { from: camera.position.clone(), to: open ? sph(cur.reveal.az, cur.reveal.el) : sph(28, 14), k: 0 }; }
  if (reduce) t = tTo;
  kick();
}

function resize() {
  if (!cur) return; const [w, h] = size();
  R.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  for (const m of lineMats) m.resolution.set(w * DPR, h * DPR);
}
function frame() {
  raf = 0; if (box.hidden) return;
  if (Math.abs(tTo - t) > 0.0005) { t += Math.sign(tTo - t) * Math.min(Math.abs(tTo - t), 0.018); cur.anim(t); }
  if (camAnim) { camAnim.k = Math.min(1, camAnim.k + 0.012); const e = camAnim.k < .5 ? 2 * camAnim.k * camAnim.k : 1 - Math.pow(-2 * camAnim.k + 2, 2) / 2; camera.position.lerpVectors(camAnim.from, camAnim.to, e); if (camAnim.k >= 1) camAnim = null; }
  controls.update(); R.render(cur.scene, camera);
  raf = requestAnimationFrame(frame);
}
function kick() { if (!raf && !box.hidden) raf = requestAnimationFrame(frame); }

let lastFocus = null;
function open(id) {
  lastFocus = document.activeElement;
  box.hidden = false; document.documentElement.classList.add('f3d-lock');
  const [w, h] = size(); R.setSize(w, h, false);
  requestAnimationFrame(() => { build(Math.max(0, ORDER.indexOf(id))); resize(); ui.load.hidden = true; box.querySelector('.f3d-x').focus(); });
}
function close() { box.hidden = true; document.documentElement.classList.remove('f3d-lock'); cancelAnimationFrame(raf); raf = 0; lastFocus && lastFocus.focus && lastFocus.focus(); }

ui.slider.addEventListener('input', () => { tTo = ui.slider.value / 100; if (reduce) t = tTo; controls.autoRotate = false; box.classList.toggle('f3d-open-state', tTo > 0.5); ui.play.setAttribute('aria-pressed', tTo > 0.5 ? 'true' : 'false'); kick(); });
ui.play.addEventListener('click', () => setT(tTo > 0.5 ? 0 : 1, true));
ui.close.addEventListener('click', close);
ui.prev.addEventListener('click', () => build(idx - 1));
ui.next.addEventListener('click', () => build(idx + 1));
ui.dots.forEach((b, k) => b.addEventListener('click', () => build(k)));
box.addEventListener('keydown', e => {
  if (e.key === 'Escape') close();
  else if (e.key === 'ArrowRight' && e.target.type !== 'range') build(idx + 1);
  else if (e.key === 'ArrowLeft' && e.target.type !== 'range') build(idx - 1);
  else if (e.key === 'Tab') { const f = [...box.querySelectorAll('button,input')].filter(x => !x.closest('[hidden]')); const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
});
addEventListener('resize', () => { resize(); kick(); });
window.__F3D = { open, close, setT: v => setT(v, true), get t() { return t; }, set tNow(v) { t = tTo = v; cur.anim(v); ui.slider.value = Math.round(v * 100); } };
