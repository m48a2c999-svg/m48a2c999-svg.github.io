import { THREE, stage, box, cyl, group, books, mat, matV, rng } from './lib.js';
import { register } from './scenes_f.js';

export const SCENES = {};

// ---------- helpers ----------
function base(W, H) { return stage({ w: W, h: H }); }
function pl(parent, pts, opts = {}) { const o = new THREE.Object3D(); o.userData.pl = pts; Object.assign(o.userData, opts); parent.add(o); return o; }
function arc(parent, cx, cy, cz, r, a0, a1, n = 40, plane = 'xz', opts = {}) {
  const pts = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; const c = Math.cos(a) * r, s = Math.sin(a) * r; pts.push(plane === 'xz' ? [cx + c, cy, cz + s] : plane === 'xy' ? [cx + c, cy + s, cz] : [cx, cy + s, cz + c]); }
  return pl(parent, pts, opts);
}
function frame(camera, obj, { az = 35, el = 22, fov = 24, pad = 1.08, aspect, dy = 0 } = {}) {
  obj.updateMatrixWorld(true);
  const b = new THREE.Box3(); obj.traverse(o => { if (o.isMesh && !o.userData.noframe) b.expandByObject(o); });
  const c = b.getCenter(new THREE.Vector3()); c.y += dy;
  const s = b.getBoundingSphere(new THREE.Sphere());
  const vf = THREE.MathUtils.degToRad(fov), hf = 2 * Math.atan(Math.tan(vf / 2) * aspect);
  const d = s.radius / Math.sin(Math.min(vf, hf) / 2) * pad;
  const A = THREE.MathUtils.degToRad(az), E = THREE.MathUtils.degToRad(el);
  camera.fov = fov; camera.aspect = aspect;
  camera.position.set(c.x + d * Math.cos(E) * Math.sin(A), c.y + d * Math.sin(E), c.z + d * Math.cos(E) * Math.cos(A));
  camera.near = 0.05; camera.far = 100; camera.lookAt(c); camera.updateProjectionMatrix();
}
function plate(parent, w, d, x = 0, z = 0) { const p = box(w, 0.02, d, mat('floor'), x, -0.01, z, 0, parent); p.userData.thin = 1; p.userData.noframe = 1; return p; }
const S = (g, k, v = 1) => { g.userData[k] = v; return g; };

function vase(parent, x, y, z, s = 1, m = 'ceramic') {
  const pts = [[0, 0], [0.05, 0], [0.07, 0.04], [0.085, 0.12], [0.07, 0.2], [0.035, 0.25], [0.03, 0.29], [0.04, 0.3]].map(p => new THREE.Vector2(p[0] * s, p[1] * s));
  const mesh = new THREE.Mesh(new THREE.LatheGeometry(pts, 20), mat(m)); mesh.userData.thr = 8;
  mesh.position.set(x, y, z); parent.add(mesh); return mesh;
}
function bowl(parent, x, y, z, s = 1) {
  const pts = [[0, 0], [0.04, 0], [0.09, 0.03], [0.11, 0.07], [0.105, 0.07], [0.085, 0.032], [0.0, 0.012]].map(p => new THREE.Vector2(p[0] * s, p[1] * s));
  const mesh = new THREE.Mesh(new THREE.LatheGeometry(pts, 20), mat('lacquer')); mesh.userData.thr = 8;
  mesh.position.set(x, y, z); parent.add(mesh); return mesh;
}
function stack(parent, x, y, z, n = 4, seed = 3) { const r = rng(seed); let yy = y; for (let i = 0; i < n; i++) { const h = 0.025 + r() * 0.02, w = 0.18 + r() * 0.06, d = 0.13 + r() * 0.04; const b = box(w, h, d, mat('leather'), x + (r() - 0.5) * 0.02, yy + h / 2, z, 0, parent); b.rotation.y = (r() - 0.5) * 0.2; yy += h; } return yy; }
function ring(parent, x, y, z, r = 0.022, t = 0.004, rotX = 0) { const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 6, 20), mat('brass')); m.position.set(x, y, z); m.rotation.x = rotX; m.userData.thr = 40; parent.add(m); return m; }
function diamondPlate(parent, x, y, z, s = 0.04) { const m = box(s, s, 0.003, mat('brass'), x, y, z, 0, parent); m.rotation.z = Math.PI / 4; return m; }

function bookcase(parent, w, h, d, seed, { key = false, shelves = 6, wood = 'walnut', fillBooks = true } = {}) {
  const g = group(parent);
  const t = 0.025, plinth = 0.08;
  box(t, h, d, matV(wood), -w / 2 + t / 2, h / 2, 0, 0, g);
  box(t, h, d, matV(wood), w / 2 - t / 2, h / 2, 0, 0, g);
  box(w, t, d, mat(wood), 0, h - t / 2, 0, 0, g);
  box(w, plinth, d, mat(wood), 0, plinth / 2, 0, 0, g);
  box(w - 2 * t, h - plinth - t, 0.012, mat(wood), 0, plinth + (h - plinth - t) / 2, -d / 2 + 0.006, 0, g);
  const inner = h - plinth - t, step = inner / shelves, iw = w - 2 * t;
  for (let i = 0; i <= shelves; i++) {
    const y = plinth + i * step;
    if (i > 0 && i < shelves) { box(iw, 0.022, d - 0.02, mat(wood), 0, y, 0, 0, g); box(iw, 0.006, 0.004, mat('brass'), 0, y, d / 2 - 0.008, 0, g); }
    if (fillBooks && i < shelves) { const bg = group(g); S(bg, 'thin'); books(bg, -iw / 2 + 0.005, y + 0.011, -d / 2 + 0.02, iw - 0.01, d - 0.06, step - 0.05, seed * 13 + i); }
  }
  if (key) {
    const y = plinth + 3 * step + 0.011, kh = step * 0.85;
    const kg = S(group(g), 'sec');
    box(0.04, kh, d - 0.03, mat('leather'), 0.18, y + kh / 2, 0.045, 0, kg);
  }
  return g;
}

// ================= 01 SOGLIA =================
SCENES.soglia = (v, W, H) => {
  const { renderer, scene, camera } = base(W, H);
  const root = group(scene);
  const WD = 0.35, BH = 2.4, BW = 1.0, RH = 2.75, side = 0.55;
  plate(root, BW + 2 * side + 0.3, 2.3, 0, -0.55);
  const wall = group(root);
  box(side, RH, WD, mat('plaster'), -(BW / 2 + side / 2), RH / 2, -WD / 2, 0, wall);
  box(side, RH, WD, mat('plaster'), (BW / 2 + side / 2), RH / 2, -WD / 2, 0, wall);
  box(BW, RH - BH, WD, mat('plaster'), 0, BH + (RH - BH) / 2, -WD / 2, 0, wall);
  const pivot = group(wall, 0, 0, -WD / 2);
  bookcase(pivot, BW - 0.01, BH - 0.005, WD - 0.01, 4, { key: true });
  const st = group(root, 0, 0, -1.25);
  box(1.1, 0.035, 0.55, mat('walnut'), 0.05, 0.74, 0, 0, st);
  for (const [x, z] of [[-0.45, -0.22], [0.55, -0.22], [-0.45, 0.22], [0.55, 0.22]]) box(0.04, 0.72, 0.04, mat('walnut'), x, 0.36, z, 0, st);
  vase(st, 0.35, 0.758, 0, 1.0);
  stack(st, -0.2, 0.758, 0, 3, 5);
  if (v === 'b') {
    pivot.rotation.y = -Math.PI / 2 * 0.9;
    const ax = S(group(root), 'sec');
    pl(ax, [[0, 0, -WD / 2], [0, 2.55, -WD / 2]], { dash: 1 });
    arc(ax, 0, 0.004, -WD / 2, 0.5, Math.PI, Math.PI * 1.45, 30, 'xz');
    arc(ax, 0, 0.004, -WD / 2, 0.5, 0, Math.PI * 0.45, 30, 'xz');
  }
  frame(camera, root, { az: 32, el: 16, fov: 26, aspect: W / H, pad: 0.922, dy: -0.15 });
  return { renderer, scene, camera };
};

// ================= 02 MUNGAP =================
function mungapUnit(parent, x, sec = false) {
  const g = group(parent, x, 0, 0);
  const W = 0.8, D = 0.38, Hh = 0.42, t = 0.022, leg = 0.06;
  for (const [fx, fz] of [[-W / 2 + 0.025, -D / 2 + 0.025], [W / 2 - 0.025, -D / 2 + 0.025], [-W / 2 + 0.025, D / 2 - 0.025], [W / 2 - 0.025, D / 2 - 0.025]]) box(0.035, leg, 0.035, mat('smokedoak'), fx, leg / 2, fz, 0, g);
  const y0 = leg;
  box(W, t, D, mat('smokedoak'), 0, y0 + t / 2, 0, 0, g);
  box(W + 0.02, t, D + 0.02, mat('smokedoak'), 0, Hh - t / 2, 0, 0, g);
  box(t, Hh - y0 - 2 * t, D, matV('smokedoak'), -W / 2 + t / 2, (Hh + y0) / 2, 0, 0, g);
  box(t, Hh - y0 - 2 * t, D, matV('smokedoak'), W / 2 - t / 2, (Hh + y0) / 2, 0, 0, g);
  const fz = D / 2 + 0.001, ih = Hh - y0 - 2 * t, cy = (Hh + y0) / 2;
  box(t, ih, 0.02, matV('smokedoak'), -0.13, cy, fz - 0.01, 0, g);
  box(t, ih, 0.02, matV('smokedoak'), 0.13, cy, fz - 0.01, 0, g);
  box(0.22, ih / 2 - 0.008, 0.018, mat('paulownia'), -0.255, cy + ih / 4, fz - 0.006, 0, g);
  box(0.22, ih / 2 - 0.008, 0.018, mat('paulownia'), -0.255, cy - ih / 4, fz - 0.006, 0, g);
  ring(g, -0.255, cy + ih / 4 - 0.02, fz + 0.006); ring(g, -0.255, cy - ih / 4 - 0.02, fz + 0.006);
  diamondPlate(g, -0.255, cy + ih / 4, fz + 0.004, 0.03); diamondPlate(g, -0.255, cy - ih / 4, fz + 0.004, 0.03);
  box(0.24, 0.012, D - 0.04, mat('smokedoak'), 0, cy, 0, 0, g);
  stack(S(group(g), 'thin'), 0, cy + 0.006, 0, 3, 11);
  box(0.23, ih - 0.012, 0.018, mat('paulownia'), 0.255, cy, fz - 0.006, 0, g);
  for (const yy of [cy + ih / 2 - 0.05, cy - ih / 2 + 0.05]) box(0.05, 0.03, 0.003, mat('brass'), 0.165, yy, fz + 0.004, 0, g);
  ring(g, 0.34, cy, fz + 0.006); diamondPlate(g, 0.34, cy + 0.025, fz + 0.004, 0.03);
  if (sec) {
    const s = S(group(g, 0, 0, -D / 2 - 0.035), 'sec');
    box(W - 0.06, 0.26, 0.05, mat('brass'), 0, Hh - 0.16, 0, 0, s);
    for (let i = 0; i < 5; i++) { const p = box(0.21, 0.28, 0.002, mat('hanji'), -0.28 + i * 0.14, Hh + 0.04, -0.012 + i * 0.006, 0, s); p.rotation.z = (i - 2) * 0.05; }
  }
  return g;
}
SCENES.mungap = (v, W, H) => {
  const { renderer, scene, camera } = base(W, H);
  const root = group(scene);
  if (v === 'a') {
    plate(root, 1.9, 0.65);
    mungapUnit(root, -0.405); mungapUnit(root, 0.405);
    const win = group(root, 0, 0.95, -0.22);
    box(1.5, 0.04, 0.06, mat('walnut'), 0, 0, 0, 0, win); box(1.5, 0.04, 0.06, mat('walnut'), 0, 0.9, 0, 0, win);
    box(0.04, 0.94, 0.06, mat('walnut'), -0.73, 0.45, 0, 0, win); box(0.04, 0.94, 0.06, mat('walnut'), 0.73, 0.45, 0, 0, win);
    const lat = S(group(win), 'thin');
    for (let i = 1; i < 12; i++) box(0.012, 0.86, 0.015, mat('walnut'), -0.71 + i * 1.42 / 12, 0.45, 0, 0, lat);
    for (let j = 1; j < 3; j++) box(1.42, 0.012, 0.015, mat('walnut'), 0, j * 0.3, 0, 0, lat);
    frame(camera, root, { az: 28, el: 14, fov: 24, aspect: W / H, pad: 0.92 });
  } else {
    plate(root, 1.05, 0.7);
    mungapUnit(root, 0, true);
    frame(camera, root, { az: 145, el: 30, fov: 24, aspect: W / H, pad: 0.925 });
  }
  return { renderer, scene, camera };
};

// ================= 03 SEOAN =================
function seoanTop(parent, L, D, t, lift) {
  const s = new THREE.Shape(); const e = 0.09;
  s.moveTo(-L / 2, 0); s.lineTo(L / 2, 0);
  s.quadraticCurveTo(L / 2 + 0.02, 0.0, L / 2 + 0.03, lift);
  s.lineTo(L / 2 + 0.005, lift + 0.004);
  s.quadraticCurveTo(L / 2 - 0.01, t, L / 2 - e, t);
  s.lineTo(-L / 2 + e, t);
  s.quadraticCurveTo(-L / 2 + 0.01, t, -L / 2 - 0.005, lift + 0.004);
  s.lineTo(-L / 2 - 0.03, lift);
  s.quadraticCurveTo(-L / 2 - 0.02, 0.0, -L / 2, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: D, bevelEnabled: false, curveSegments: 10 });
  g.translate(0, 0, -D / 2);
  const m = new THREE.Mesh(g, mat('walnut')); m.userData.thr = 25; parent.add(m); return m;
}
SCENES.seoan = (v, W, H) => {
  const { renderer, scene, camera } = base(W, H);
  const root = group(scene);
  plate(root, 1.85, 0.95);
  const L = 1.44, D = 0.65, HT = 0.75, t = 0.04;
  const top = group(root, 0, HT - t, 0);
  seoanTop(top, L, D, t, 0.075);
  for (const sx of [-1, 1]) {
    const x = sx * (L / 2 - 0.12);
    box(0.045, HT - t - 0.04, 0.05, matV('walnut'), x, (HT - t - 0.04) / 2 + 0.04, -D / 2 + 0.08, 0, root);
    box(0.045, HT - t - 0.04, 0.05, matV('walnut'), x, (HT - t - 0.04) / 2 + 0.04, D / 2 - 0.08, 0, root);
    box(0.06, 0.04, D - 0.05, mat('walnut'), x, 0.02, 0, 0, root);
    box(0.03, 0.05, D - 0.18, mat('walnut'), x, 0.32, 0, 0, root);
  }
  box(L - 0.3, 0.09, 0.02, mat('walnut'), 0, HT - t - 0.045, D / 2 - 0.07, 0, root);
  box(L - 0.3, 0.09, 0.02, mat('walnut'), 0, HT - t - 0.045, -D / 2 + 0.07, 0, root);
  const mar = group(root, 0, HT + 0.002, 0);
  box(1.0, 0.012, 0.46, mat('marble'), 0, 0, 0, 0, mar);
  box(1.0, 0.002, 0.004, mat('brass'), 0, 0.007, 0.232, 0, mar); box(1.0, 0.002, 0.004, mat('brass'), 0, 0.007, -0.232, 0, mar);
  const ob = S(group(root), 'thin');
  if (v === 'a') {
    stack(ob, 0.32, HT + 0.008, -0.05, 3, 9); bowl(ob, -0.3, HT + 0.008, 0.02, 0.8);
    frame(camera, root, { az: 30, el: 20, fov: 24, aspect: W / H, pad: 0.92 });
  } else {
    mar.position.x = 0.3;
    const vlt = S(S(group(root, -0.2, HT - 0.11, 0), 'sec'), 'xray');
    box(0.56, 0.1, 0.4, mat('leather'), 0, 0.05, 0, 0, vlt);
    box(0.16, 0.012, 0.22, mat('hanji'), -0.1, 0.067, 0.02, 0, vlt).rotation.y = 0.15;
    box(0.12, 0.03, 0.12, mat('brass'), 0.14, 0.075, -0.06, 0, vlt);
    const arw = S(group(root), 'sec');
    pl(arw, [[0.62, HT + 0.03, 0.27], [0.86, HT + 0.03, 0.27]]);
    pl(arw, [[0.83, HT + 0.045, 0.27], [0.86, HT + 0.03, 0.27], [0.83, HT + 0.015, 0.27]]);
    frame(camera, root, { az: 22, el: 42, fov: 24, aspect: W / H, pad: 0.92 });
  }
  return { renderer, scene, camera };
};

// ================= 04 GAKGESURI =================
SCENES.gak = (v, W, H) => {
  const { renderer, scene, camera } = base(W, H);
  const root = group(scene);
  plate(root, 0.95, 0.8);
  const Wd = 0.6, D = 0.45, Ht = 0.9, t = 0.025, leg = 0.06;
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(0.045, leg, 0.045, mat('zelkova'), x * (Wd / 2 - 0.03), leg / 2, z * (D / 2 - 0.03), 0, root);
  const body = group(root, 0, leg, 0);
  const ih = Ht - leg;
  box(Wd, t, D, mat('zelkova'), 0, t / 2, 0, 0, body); box(Wd + 0.02, t, D + 0.02, mat('zelkova'), 0, ih - t / 2, 0, 0, body);
  box(t, ih, D, matV('zelkova'), -Wd / 2 + t / 2, ih / 2, 0, 0, body); box(t, ih, D, matV('zelkova'), Wd / 2 - t / 2, ih / 2, 0, 0, body);
  box(Wd - 2 * t, ih - 2 * t, 0.012, mat('zelkova'), 0, ih / 2, -D / 2 + 0.006, 0, body);
  const fz = D / 2;
  for (const sx of [-1, 1]) { box(0.26, 0.11, 0.02, mat('zelkova'), sx * 0.137, ih - t - 0.06, fz - 0.01, 0, body); ring(body, sx * 0.137, ih - t - 0.07, fz + 0.006, 0.016, 0.003); diamondPlate(body, sx * 0.137, ih - t - 0.05, fz + 0.002, 0.024); }
  box(Wd - 2 * t, 0.02, D - 0.02, mat('zelkova'), 0, ih - t - 0.125, 0, 0, body);
  for (const [x, y] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const cx = x * (Wd / 2 - 0.035), cy = y > 0 ? ih - 0.035 : 0.035; box(0.07, 0.012, 0.003, mat('darkbronze'), cx, cy, fz + 0.012, 0, body); box(0.012, 0.07, 0.003, mat('darkbronze'), x * (Wd / 2 - 0.006), cy, fz + 0.012, 0, body); }
  const dh = ih - 0.18, dy = dh / 2 + t + 0.005, dw = Wd - 2 * t - 0.006;
  const hinge = group(body, -dw / 2, 0, fz);
  const door = group(hinge, dw / 2, 0, 0);
  box(dw, dh, 0.02, mat('zelkova'), 0, dy, -0.01, 0, door);
  const plateR = cyl(0.12, 0.12, 0.006, mat('bronze'), 0, dy + 0.01, 0.004, 40, door); plateR.rotation.x = Math.PI / 2; plateR.userData.thr = 30;
  const in1 = cyl(0.085, 0.085, 0.004, mat('bronze'), 0, dy + 0.01, 0.009, 40, door); in1.rotation.x = Math.PI / 2; in1.userData.thr = 30;
  const kn = cyl(0.018, 0.018, 0.02, mat('bronze'), 0, dy + 0.01, 0.018, 16, door); kn.rotation.x = Math.PI / 2;
  for (const yy of [dy + dh / 2 - 0.06, dy - dh / 2 + 0.06]) box(0.06, 0.035, 0.003, mat('bronze'), -dw / 2 + 0.03, yy, 0.002, 0, door);
  if (v === 'b') {
    hinge.rotation.y = -Math.PI * 0.6;
    const inside = S(group(body), 'sec');
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) box(0.245, 0.075, 0.02, mat('zelkova'), (c - 0.5) * 0.26, ih - t - 0.17 - r * 0.085, fz - 0.03, 0, inside);
    const safe = group(inside, 0, 0.215, 0);
    box(0.5, 0.33, D - 0.06, mat('steel'), 0, 0, -0.01, 0, safe);
    const dial = cyl(0.045, 0.045, 0.015, mat('steel'), 0.06, 0.0, (D - 0.06) / 2, 28, safe); dial.rotation.x = Math.PI / 2;
    box(0.012, 0.09, 0.012, mat('steel'), -0.15, 0, (D - 0.06) / 2 + 0.005, 0, safe);
    frame(camera, root, { az: 26, el: 18, fov: 24, aspect: W / H, pad: 0.92 });
  } else frame(camera, root, { az: 30, el: 16, fov: 24, aspect: W / H, pad: 0.92 });
  return { renderer, scene, camera };
};

// ================= 05 SABANG =================
SCENES.sabang = (v, W, H) => {
  const { renderer, scene, camera } = base(W, H);
  const root = group(scene);
  plate(root, 0.75, 0.75);
  const Wd = 0.45, Ht = 1.7, p = 0.028, bh = 0.2;
  const baseG = group(root);
  box(Wd, bh, Wd, mat('blackash'), 0, bh / 2, 0, 0, baseG);
  box(Wd - 0.06, 0.07, 0.02, mat('blackash'), 0, bh / 2, Wd / 2 + 0.003, 0, baseG);
  ring(baseG, 0, bh / 2 - 0.01, Wd / 2 + 0.016, 0.016, 0.003);
  const top = group(root, 0, bh, 0);
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(p, Ht - bh, p, matV('blackash'), x * (Wd / 2 - p / 2), (Ht - bh) / 2, z * (Wd / 2 - p / 2), 0, top);
  const lv = [0.0, 0.42, 0.82, 1.2, Ht - bh - 0.02];
  for (const y of lv) { box(Wd, 0.02, Wd, mat('blackash'), 0, y + 0.01, 0, 0, top); box(Wd, 0.004, 0.004, mat('brass'), 0, y + 0.02, Wd / 2, 0, top); }
  const ob = S(group(top), 'thin');
  vase(ob, 0.05, lv[1] + 0.02, 0, 1.0, 'celadon');
  stack(ob, -0.02, lv[2] + 0.02, 0, 4, 21);
  bowl(ob, 0, lv[3] + 0.02, 0, 0.9);
  books(group(ob), -0.18, lv[0] + 0.02, -0.15, 0.3, 0.25, 0.34, 7);
  if (v === 'b') {
    baseG.rotation.y = Math.PI / 5;
    const c = S(group(root), 'sec');
    const cx = S(group(c), 'xray');
    box(0.3, 0.12, 0.3, mat('brass'), 0, bh / 2 + 0.01, 0, 0, cx);
    box(0.12, 0.04, 0.16, mat('leather'), -0.05, bh / 2 + 0.03, 0.02, 0, cx);
    arc(c, 0, 0.005, 0, 0.42, 0.2, 1.1, 30, 'xz');
    frame(camera, root, { az: 35, el: 30, fov: 24, aspect: W / H, pad: 0.92 });
  } else frame(camera, root, { az: 35, el: 16, fov: 24, aspect: W / H, pad: 0.92 });
  return { renderer, scene, camera };
};

// ================= 06 ELMO (reading chair) =================
function ogive(W, Hh, y0, n = 22) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n; const a = t * Math.PI / 2; pts.push([-W / 2 * Math.pow(Math.cos(a), 0.85), y0 + (Hh - y0) * Math.sin(a)]); }
  return pts;
}
function ogiveShape(W, Hh, y0) {
  const s = new THREE.Shape(); const L = ogive(W, Hh, y0);
  s.moveTo(-W / 2, 0); L.forEach(p => s.lineTo(p[0], p[1])); [...L].reverse().forEach(p => s.lineTo(-p[0], p[1])); s.lineTo(W / 2, 0); s.lineTo(-W / 2, 0);
  return s;
}
SCENES.poltrona = (v, W, H) => {
  const { renderer, scene, camera } = base(W, H);
  const root = group(scene);
  plate(root, 1.1, 1.15);
  const Wc = 0.82, Hc = 1.33, Dc = 0.8, y0 = 0.62, th = 0.045, by = 0.12;
  const shell = group(root, 0, by, 0);
  const outer = ogiveShape(Wc, Hc - by, y0);
  const inner = ogiveShape(Wc - 2 * th, Hc - by - th, y0 - 0.02);
  const ringS = ogiveShape(Wc, Hc - by, y0); ringS.holes.push(new THREE.Path(inner.getPoints()));
  const g = new THREE.ExtrudeGeometry(ringS, { depth: Dc, bevelEnabled: false, curveSegments: 6 }); g.translate(0, 0, -Dc / 2);
  const sm = new THREE.Mesh(g, mat('walnut')); sm.userData.thr = 4; shell.add(sm);
  const bg = new THREE.ExtrudeGeometry(outer, { depth: 0.04, bevelEnabled: false }); bg.translate(0, 0, -Dc / 2);
  const bm = new THREE.Mesh(bg, mat('walnut')); bm.userData.thr = 30; shell.add(bm);
  box(Wc - 2 * th, 0.12, Dc - 0.1, mat('leather'), 0, 0.33, 0.03, 0, shell);
  box(Wc - 2 * th - 0.02, 0.07, Dc - 0.14, mat('felt'), 0, 0.425, 0.04, 0, shell);
  box(Wc - 2 * th - 0.02, 0.6, 0.08, mat('felt'), 0, 0.78, -Dc / 2 + 0.08, 0, shell);
  const d1 = cyl(0.3, 0.32, 0.03, mat('bronze'), 0, 0.015, 0, 40, root); d1.userData.thr = 30;
  cyl(0.06, 0.07, by - 0.03, mat('bronze'), 0, 0.03 + (by - 0.03) / 2, 0, 24, root);
  if (v === 'b') {
    const pk = S(S(group(shell), 'sec'), 'xray');
    box(0.04, 0.24, 0.3, mat('leather'), Wc / 2 - th - 0.03, 0.56, 0.12, 0, pk);
    box(0.012, 0.18, 0.13, mat('hanji'), Wc / 2 - th - 0.03, 0.66, 0.12, 0, pk).rotation.x = 0.12;
    frame(camera, root, { az: 120, el: 16, fov: 24, aspect: W / H, pad: 0.92 });
  } else frame(camera, root, { az: 28, el: 12, fov: 24, aspect: W / H, pad: 0.92 });
  return { renderer, scene, camera };
};

// ================= 07 LUNA =================
SCENES.luna = (v, W, H) => {
  const { renderer, scene, camera } = base(W, H);
  const root = group(scene);
  plate(root, 0.55, 0.55);
  const lift = v === 'b' ? 0.22 : 0;
  const baseG = group(root);
  const d = cyl(0.18, 0.18, 0.035, mat('bronze'), 0, 0.0175, 0, 40, baseG); d.userData.thr = 30;
  const upper = group(root, 0, lift, 0);
  const cap = cyl(0.17, 0.17, 0.02, mat('bronze'), 0, 0.045, 0, 40, upper); cap.userData.thr = 30;
  cyl(0.025, 0.03, 0.06, mat('bronze'), 0, 0.085, 0, 20, upper);
  const bl = group(upper, 0, 0.115, 0);
  box(0.12, 1.32, 0.022, mat('whiteplaster'), 0, 0.66, 0, 0, bl);
  box(0.006, 1.2, 0.006, mat('glow'), -0.066, 0.66, 0, 0, bl);
  box(0.006, 1.2, 0.006, mat('glow'), 0.066, 0.66, 0, 0, bl);
  [0.25, 0.55, 0.85, 1.12].forEach((y, i) => { const r = 0.028 + (i === 2 ? 0.006 : 0); const c = cyl(r, r, 0.004, mat('brass'), 0, y, 0.014, 28, bl); c.rotation.x = Math.PI / 2; c.userData.thr = 30; });
  if (v === 'b') {
    const sec = S(group(root), 'sec');
    const cav = cyl(0.13, 0.13, 0.025, mat('brass'), 0, 0.035, 0, 40, sec); cav.userData.thr = 30;
    box(0.1, 0.012, 0.06, mat('hanji'), 0.02, 0.05, 0, 0, sec).rotation.y = 0.4;
    pl(sec, [[0.2, 0.05, 0], [0.2, 0.25, 0]], { dash: 1 });
    pl(sec, [[-0.2, 0.05, 0], [-0.2, 0.25, 0]], { dash: 1 });
    frame(camera, root, { az: 30, el: 22, fov: 24, aspect: W / H, pad: 0.92 });
  } else frame(camera, root, { az: 30, el: 12, fov: 24, aspect: W / H, pad: 0.92 });
  return { renderer, scene, camera };
};

// ================= 08 SCALA =================
function ladder(parent, Lh, w = 0.42) {
  const g = group(parent);
  box(0.04, Lh, 0.06, matV('walnut'), -w / 2, Lh / 2, 0, 0, g); box(0.04, Lh, 0.06, matV('walnut'), w / 2, Lh / 2, 0, 0, g);
  const n = Math.floor(Lh / 0.27);
  for (let i = 1; i <= n; i++) { box(w, 0.025, 0.07, mat('walnut'), 0, i * Lh / (n + 1), 0.0, 0, g); box(w - 0.04, 0.004, 0.006, mat('brass'), 0, i * Lh / (n + 1) + 0.013, 0.02, 0, g); }
  cyl(0.012, 0.012, 0.1, mat('bronze'), -w / 2, Lh + 0.03, -0.03, 12, g); cyl(0.012, 0.012, 0.1, mat('bronze'), w / 2, Lh + 0.03, -0.03, 12, g);
  return g;
}
SCENES.scala = (v, W, H) => {
  const { renderer, scene, camera } = base(W, H);
  const root = group(scene);
  plate(root, 2.8, 1.5, 0.1, 0.45);
  const D = 0.35;
  bookcase(root, 0.9, 2.7, D, 31, { shelves: 7 }).position.set(-0.46, 0, 0);
  bookcase(root, 0.9, 2.7, D, 32, { shelves: 7 }).position.set(0.46, 0, 0);
  const n = group(root, 1.16, 0, 0);
  box(0.025, 2.7, D, matV('walnut'), 0.24, 1.35, 0, 0, n); box(0.5, 0.025, D, mat('walnut'), 0, 2.69, 0, 0, n); box(0.5, 0.08, D, mat('walnut'), 0, 0.04, 0, 0, n);
  box(0.46, 2.6, 0.012, mat('walnut'), 0, 1.36, -D / 2 + 0.006, 0, n);
  const rail = cyl(0.014, 0.014, 2.6, mat('bronze'), 0.2, 2.52, D / 2 + 0.05, 16, root); rail.rotation.z = Math.PI / 2;
  for (const x of [-0.9, 0.2, 1.3]) box(0.02, 0.02, 0.06, mat('bronze'), x, 2.52, D / 2 + 0.02, 0, root);
  if (v === 'a') {
    const L = ladder(root, 2.55); L.position.set(-0.2, 0, D / 2 + 0.75); L.rotation.x = -0.29;
  } else {
    const L = S(ladder(root, 2.5), 'sec'); L.position.set(1.16, 0.04, 0.02);
    pl(S(group(root), 'sec'), [[0.2, 2.6, D / 2 + 0.05], [0.85, 2.6, D / 2 + 0.05]], { dash: 1 });
  }
  frame(camera, root, { az: 32, el: 12, fov: 24, aspect: W / H, pad: 0.92 });
  return { renderer, scene, camera };
};

// ======================= WALLS =======================
function room(root, Wd = 3.0, Hh = 2.7, depth = 1.4) {
  plate(root, Wd + 0.4, depth, 0, depth / 2 - 0.1);
  const w = group(root);
  box(Wd, Hh, 0.12, mat('plaster'), 0, Hh / 2, -0.06, 0, w);
  box(0.12, Hh, depth, mat('plaster'), -Wd / 2 - 0.06, Hh / 2, depth / 2 - 0.12, 0, w);
  return w;
}
const WCAM = { az: 24, el: 12, fov: 26, pad: 0.92 };

SCENES.chaekgado = (v, W, H) => {
  const { renderer, scene, camera } = base(W, H);
  const root = group(scene); room(root);
  const gw = 2.4, gh = 2.2, n = 4, cw = gw / n, ch = gh / n, y0 = 0.25, d = 0.3;
  const g = group(root, 0, y0, d / 2);
  for (let i = 0; i <= n; i++) { box(0.03, gh + 0.03, d, matV('walnut'), -gw / 2 + i * cw, gh / 2, 0, 0, g); box(gw + 0.03, 0.03, d, mat('walnut'), 0, i * ch, 0, 0, g); }
  box(gw, gh, 0.012, mat('walnut'), 0, gh / 2, -d / 2 + 0.006, 0, g);
  const r = rng(4);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const cx = -gw / 2 + (i + 0.5) * cw, cy = (j + 0.5) * ch, real = (i + j) % 2 === 0;
    if (real) {
      const o = S(group(g), 'thin');
      const k = Math.floor(r() * 3);
      if (k === 0) books(o, cx - cw / 2 + 0.03, j * ch + 0.015, -d / 2 + 0.02, cw * 0.62, d - 0.06, ch - 0.06, i * 7 + j, { gaps: false });
      else if (k === 1) vase(o, cx, j * ch + 0.015, 0, 1.2);
      else { stack(o, cx - 0.08, j * ch + 0.015, 0, 3, i + j * 5); bowl(o, cx + 0.12, j * ch + 0.015, 0, 0.6); }
    } else {
      box(cw - 0.03, ch - 0.03, 0.012, mat('maple'), cx, cy, d / 2 - 0.006, 0, g);
      const z = d / 2 + 0.001, a = cw / 2 - 0.03, b = ch / 2 - 0.03;
      const dr = S(S(group(g), 'thin'), 'sec');
      pl(dr, [[cx - a, cy - b, z], [cx - a * 0.6, cy - b * 0.6, z], [cx + a * 0.6, cy - b * 0.6, z], [cx + a, cy - b, z]]);
      pl(dr, [[cx - a * 0.6, cy - b * 0.6, z], [cx - a * 0.6, cy + b * 0.6, z], [cx + a * 0.6, cy + b * 0.6, z], [cx + a * 0.6, cy - b * 0.6, z]]);
      pl(dr, [[cx - a, cy + b, z], [cx - a * 0.6, cy + b * 0.6, z]]); pl(dr, [[cx + a, cy + b, z], [cx + a * 0.6, cy + b * 0.6, z]]);
      for (let q = 0; q < 4; q++) { const xx = cx - a * 0.5 + q * 0.05, hh = 0.16 + (q % 2) * 0.03; pl(dr, [[xx, cy - b * 0.6, z], [xx, cy - b * 0.6 + hh, z], [xx + 0.035, cy - b * 0.6 + hh, z], [xx + 0.035, cy - b * 0.6, z]]); }
    }
  }
  frame(camera, root, { ...WCAM, aspect: W / H });
  return { renderer, scene, camera };
};

SCENES.marmorino = (v, W, H) => {
  const { renderer, scene, camera } = base(W, H);
  const root = group(scene); room(root);
  const fw = 0.9, fh = 1.85, y0 = 0.55;
  const f = group(root, 0.2, y0, 0.0);
  box(fw + 0.08, 0.04, 0.08, mat('walnut'), 0, 0, 0.02, 0, f); box(fw + 0.08, 0.04, 0.08, mat('walnut'), 0, fh, 0.02, 0, f);
  box(0.04, fh, 0.08, mat('walnut'), -fw / 2 - 0.02, fh / 2, 0.02, 0, f); box(0.04, fh, 0.08, mat('walnut'), fw / 2 + 0.02, fh / 2, 0.02, 0, f);
  const lat = S(group(f), 'sec');
  for (let i = 1; i < 10; i++) box(0.012, fh - 0.04, 0.015, mat('walnut'), -fw / 2 + i * fw / 10, fh / 2, 0.005, 0, lat);
  for (const yy of [0.35, fh / 2, fh - 0.35]) box(fw, 0.012, 0.015, mat('walnut'), 0, yy, 0.005, 0, lat);
  const b = group(root, -0.65, 0, 0.35);
  box(1.0, 0.04, 0.36, mat('walnut'), 0, 0.42, 0, 0, b);
  for (const x of [-0.45, 0.45]) box(0.04, 0.4, 0.32, matV('walnut'), x, 0.2, 0, 0, b);
  vase(S(group(b), 'thin'), 0.2, 0.44, 0, 1.4, 'celadon');
  frame(camera, root, { ...WCAM, aspect: W / H });
  return { renderer, scene, camera };
};

SCENES.meoreum = (v, W, H) => {
  const { renderer, scene, camera } = base(W, H);
  const root = group(scene); room(root);
  const L = 3.0, h = 0.72, d = 0.05;
  const g = group(root, 0, 0, d / 2);
  box(L, 0.08, d + 0.02, mat('walnut'), 0, 0.04, 0, 0, g);
  box(L, 0.07, d + 0.02, mat('walnut'), 0, h - 0.035, 0, 0, g);
  box(L, 0.012, 0.004, mat('brass'), 0, h - 0.072, d / 2 + 0.012, 0, g);
  const n = 10;
  for (let i = 0; i <= n; i++) box(0.05, h - 0.15, d + 0.01, matV('walnut'), -L / 2 + 0.025 + i * (L - 0.05) / n, 0.08 + (h - 0.15) / 2, 0, 0, g);
  for (let i = 0; i < n; i++) {
    const cx = -L / 2 + 0.025 + (i + 0.5) * (L - 0.05) / n, pw = (L - 0.05) / n - 0.06;
    const open = i === 6;
    box(pw, h - 0.17, 0.018, mat('walnut'), cx, 0.08 + (h - 0.15) / 2, open ? 0.16 : 0.0, 0, g);
    if (open) { const s = S(group(g), 'sec'); box(pw, 0.12, 0.16, mat('walnut'), cx, 0.3, 0.07, 0, s); box(pw - 0.04, 0.01, 0.12, mat('hanji'), cx, 0.37, 0.07, 0, s); }
  }
  const w = group(root, 0, h + 0.25, 0.02);
  const ww = 2.0, wh = 1.3;
  box(ww, 0.05, 0.06, mat('walnut'), 0, 0, 0, 0, w); box(ww, 0.05, 0.06, mat('walnut'), 0, wh, 0, 0, w);
  for (const x of [-ww / 2, 0, ww / 2]) box(0.05, wh, 0.06, mat('walnut'), x, wh / 2, 0, 0, w);
  const lat = S(group(w), 'thin');
  for (const side of [-1, 1]) { for (let i = 1; i < 8; i++) box(0.012, wh - 0.05, 0.015, mat('walnut'), side * ww / 4 + (i - 4) * (ww / 2 - 0.05) / 8, wh / 2, 0, 0, lat); for (let j = 1; j < 4; j++) box(ww / 2 - 0.05, 0.012, 0.015, mat('walnut'), side * ww / 4, j * wh / 4, 0, 0, lat); }
  frame(camera, root, { ...WCAM, aspect: W / H });
  return { renderer, scene, camera };
};

SCENES.kkotdam = (v, W, H) => {
  const { renderer, scene, camera } = base(W, H);
  const root = group(scene); room(root);
  const bw = 2.4, bh = 0.7, y0 = 1.15, d = 0.04;
  const g = group(root, 0, y0, 0.0);
  box(bw + 0.12, 0.06, d + 0.03, mat('serena'), 0, -0.03, 0.01, 0, g); box(bw + 0.12, 0.06, d + 0.03, mat('serena'), 0, bh + 0.03, 0.01, 0, g);
  box(0.06, bh, d + 0.03, mat('serena'), -bw / 2 - 0.03, bh / 2, 0.01, 0, g); box(0.06, bh, d + 0.03, mat('serena'), bw / 2 + 0.03, bh / 2, 0.01, 0, g);
  const hx = S(group(g), 'thin'); const r = 0.075, hw = r * Math.sqrt(3);
  for (let row = 0; row < 6; row++) for (let col = -1; col < 16; col++) {
    const cx = -bw / 2 + col * hw + (row % 2 ? hw / 2 : 0), cy = 0.04 + row * r * 1.5;
    if (cx < -bw / 2 + 0.05 || cx > bw / 2 - 0.05 || cy > bh - 0.04) continue;
    if ([-0.8, 0, 0.8].some(m => Math.hypot(cx - m, cy - bh / 2) < 0.24)) continue;
    const sh = new THREE.Shape(); for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; const p = [Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86]; k ? sh.lineTo(...p) : sh.moveTo(...p); }
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false }), mat('cotto')); m.position.set(cx, cy, 0.0); hx.add(m);
  }
  for (const mx of [-0.8, 0, 0.8]) {
    const md = S(group(g, mx, bh / 2, 0.0), 'sec');
    const c1 = cyl(0.2, 0.2, 0.03, mat('cotto'), 0, 0, 0.015, 40, md); c1.rotation.x = Math.PI / 2; c1.userData.thr = 30;
    const c2 = cyl(0.15, 0.15, 0.02, mat('cotto'), 0, 0, 0.04, 40, md); c2.rotation.x = Math.PI / 2; c2.userData.thr = 30;
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; const pt = box(0.07, 0.025, 0.01, mat('cotto'), Math.cos(a) * 0.08, Math.sin(a) * 0.08, 0.055, 0, md); pt.rotation.z = a; }
  }
  frame(camera, root, { ...WCAM, aspect: W / H });
  return { renderer, scene, camera };
};

SCENES.serena = (v, W, H) => {
  const { renderer, scene, camera } = base(W, H);
  const root = group(scene); room(root);
  const g = group(root);
  for (const x of [-0.75, 0.75]) { box(0.22, 2.3, 0.08, mat('serena'), x, 1.15, 0.04, 0, g); box(0.28, 0.06, 0.11, mat('serena'), x, 2.33, 0.05, 0, g); box(0.28, 0.08, 0.11, mat('serena'), x, 0.04, 0.05, 0, g); }
  box(1.8, 0.16, 0.12, mat('serena'), 0, 2.44, 0.06, 0, g);
  box(2.9, 0.05, 0.1, mat('serena'), 0, 2.62, 0.05, 0, g);
  const nw = 0.62, nh = 1.25, ny = 0.75;
  const outer = new THREE.Shape(); const ow = nw / 2 + 0.07;
  outer.moveTo(-ow, 0); outer.lineTo(-ow, nh - nw / 2); outer.absarc(0, nh - nw / 2, ow, Math.PI, 0, true); outer.lineTo(ow, 0); outer.lineTo(-ow, 0);
  const hole = new THREE.Path(); hole.moveTo(-nw / 2, 0); hole.lineTo(-nw / 2, nh - nw / 2); hole.absarc(0, nh - nw / 2, nw / 2, Math.PI, 0, true); hole.lineTo(nw / 2, 0); hole.lineTo(-nw / 2, 0);
  outer.holes.push(hole);
  const sm = new THREE.Mesh(new THREE.ExtrudeGeometry(outer, { depth: 0.06, bevelEnabled: false, curveSegments: 24 }), mat('serena')); sm.position.set(0, ny, 0); sm.userData.thr = 30; g.add(sm);
  box(nw + 0.14, 0.05, 0.22, mat('serena'), 0, ny - 0.025, 0.05, 0, g);
  vase(S(group(g), 'thin'), 0, ny, 0.02, 1.7, 'ceramic');
  const ll = S(group(g), 'sec'); box(0.03, 0.012, 0.03, mat('brass'), 0, ny + nh - 0.02, 0.02, 0, ll);
  pl(ll, [[0, ny + nh - 0.03, 0.02], [-0.2, ny + 0.02, 0.1]], { dash: 1 }); pl(ll, [[0, ny + nh - 0.03, 0.02], [0.2, ny + 0.02, 0.1]], { dash: 1 });
  frame(camera, root, { ...WCAM, aspect: W / H });
  return { renderer, scene, camera };
};

SCENES.byeongpung = (v, W, H) => {
  const { renderer, scene, camera } = base(W, H);
  const root = group(scene); room(root);
  const dr = S(group(root), 'sec');
  box(0.9, 2.1, 0.01, mat('brass'), 0.75, 1.05, 0.005, 0, dr);
  const pw = 0.3, ph = 2.3, zig = 0.35;
  let x = -1.25, z = 0.35; const g = group(root);
  for (let i = 0; i < 8; i++) {
    const open = i >= 6, a = open ? (i === 6 ? -1.0 : 1.0) : (i % 2 ? -1 : 1) * zig;
    const p = group(g, x, 0.03, z); p.rotation.y = a;
    box(0.025, ph, 0.025, matV('walnut'), 0, ph / 2, 0, 0, p); box(0.025, ph, 0.025, matV('walnut'), pw, ph / 2, 0, 0, p);
    box(pw, 0.03, 0.025, mat('walnut'), pw / 2, 0.015, 0, 0, p); box(pw, 0.03, 0.025, mat('walnut'), pw / 2, ph - 0.015, 0, 0, p);
    box(pw - 0.03, ph - 0.06, 0.008, mat('scagliola'), pw / 2, ph / 2, 0, 0, p);
    box(pw - 0.03, 0.03, 0.026, mat('walnut'), pw / 2, 0.35, 0, 0, p);
    for (const yy of [0.4, ph - 0.4]) box(0.03, 0.06, 0.004, mat('brass'), pw, yy, 0.014, 0, p);
    x += Math.cos(a) * pw; z -= Math.sin(a) * pw;
  }
  frame(camera, root, { ...WCAM, aspect: W / H });
  return { renderer, scene, camera };
};

register(SCENES, { frame, plate, S, pl, arc, vase, bowl, stack, base, bookcase });
