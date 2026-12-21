import { THREE, box, cyl, group, mat, matV } from './lib.js';
// ---- curved / turned / bent helpers for detailed line models ----
// bent flat bar along a 2D polyline (in local XY), extruded by depth along Z
export function bar(parent, pts, t, depth, material, { x = 0, y = 0, z = 0, ry = 0, rx = 0, thr = 28 } = {}) {
  const L = [], R = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    L.push([pts[i][0] - dy * t / 2, pts[i][1] + dx * t / 2]); R.push([pts[i][0] + dy * t / 2, pts[i][1] - dx * t / 2]);
  }
  const s = new THREE.Shape(); s.moveTo(...L[0]); L.slice(1).forEach(p => s.lineTo(...p)); R.reverse().forEach(p => s.lineTo(...p)); s.lineTo(...L[0]);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2);
  const m = new THREE.Mesh(g, material); m.position.set(x, y, z); m.rotation.y = ry; m.rotation.x = rx; m.userData.thr = thr; parent.add(m); return m;
}
// spiral scroll points (C or S scroll)
export function scroll(r0, turns = 1.25, grow = 0.6, n = 40, flip = 1) {
  const p = []; for (let i = 0; i <= n; i++) { const a = i / n * turns * Math.PI * 2; const r = r0 * (1 - grow * i / n); p.push([Math.cos(a) * r * flip, Math.sin(a) * r]); } return p;
}
export function arcPts(cx, cy, r, a0, a1, n = 24) { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return p; }
export function bez(p0, p1, p2, p3, n = 24) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]); } return o; }
// turned leg from radius profile [[r,y],...]
export function turned(parent, prof, material, x = 0, y = 0, z = 0, seg = 16) { seg = Math.min(seg, 10);
  const m = new THREE.Mesh(new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), seg), material);
  m.position.set(x, y, z); m.userData.thr = 9; parent.add(m); return m;
}
// extruded profile shape (moulding) along X, profile in YZ
export function moulding(parent, prof, length, material, { x = 0, y = 0, z = 0, ry = 0 } = {}) {
  const s = new THREE.Shape(); s.moveTo(...prof[0]); prof.slice(1).forEach(p => s.lineTo(...p));
  const g = new THREE.ExtrudeGeometry(s, { depth: length, bevelEnabled: false, curveSegments: 8 });
  g.rotateY(Math.PI / 2); g.translate(-length / 2, 0, 0);
  const m = new THREE.Mesh(g, material); m.position.set(x, y, z); m.rotation.y = ry; m.userData.thr = 22; parent.add(m); return m;
}
// flat panel shape (outline points) with optional holes, extruded along Z
export function panel(parent, outline, depth, material, { holes = [], x = 0, y = 0, z = 0, ry = 0, thr = 24 } = {}) {
  const s = new THREE.Shape(); s.moveTo(...outline[0]); outline.slice(1).forEach(p => s.lineTo(...p));
  for (const h of holes) { const p = new THREE.Path(); p.moveTo(...h[0]); h.slice(1).forEach(q => p.lineTo(...q)); s.holes.push(p); }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 12 }); g.translate(0, 0, -depth / 2);
  const m = new THREE.Mesh(g, material); m.position.set(x, y, z); m.rotation.y = ry; m.userData.thr = thr; parent.add(m); return m;
}
export function ringH(parent, x, y, z, r = 0.025, t = 0.004, rx = 0, ry = 0, m = 'brass') { const o = new THREE.Mesh(new THREE.TorusGeometry(r, t, 6, 28), mat(m)); o.position.set(x, y, z); o.rotation.set(rx, ry, 0); o.userData.thr = 45; parent.add(o); return o; }
export function rod(parent, a, b, r, material, seg = 10) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const L = A.distanceTo(B);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, seg), material); m.position.copy(A).add(B).multiplyScalar(.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); m.userData.thr = 40; parent.add(m); return m;
}
export function disc(parent, r, t, material, x, y, z, rx = Math.PI / 2, seg = 40) { const m = cyl(r, r, t, material, x, y, z, seg, parent); m.rotation.x = rx; m.userData.thr = 30; return m; }
// butterfly hinge plate (Korean jangseok)
export function butterfly(parent, x, y, z, s = 0.05, m = 'brass') {
  const w = s, h = s * 0.62; const o = [];
  for (const sg of [-1, 1]) {} 
  const pts = [[0, h * .15], ...bez([0, h * .15], [w * .2, h * .9], [w * .55, h * .7], [w * .5, h * .2], 8).slice(1), ...bez([w * .5, h * .2], [w * .6, -h * .4], [w * .2, -h * .7], [0, -h * .15], 8).slice(1),
    ...bez([0, -h * .15], [-w * .2, -h * .7], [-w * .6, -h * .4], [-w * .5, h * .2], 8).slice(1), ...bez([-w * .5, h * .2], [-w * .55, h * .7], [-w * .2, h * .9], [0, h * .15], 8).slice(1)];
  return panel(parent, pts, 0.003, mat(m), { x, y, z, thr: 35 });
}
