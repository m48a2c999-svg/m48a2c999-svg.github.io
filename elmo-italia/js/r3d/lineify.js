import * as THREE from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
const ACC = new Set(['brass', 'gold', 'bronze', 'darkbronze', 'mop', 'glow', 'hanjilit']);
function flag(o, k) { let p = o; while (p) { if (p.userData && p.userData[k]) return p.userData[k]; p = p.parent; } return null; }
export function lineify(scene, W, H, { ink = '#121211', acc = '#9a7a45', lw = 1.6, thin = 0.9 } = {}) {
  const lights = []; scene.traverse(o => { if (o.isLight) lights.push(o); }); lights.forEach(l => l.parent.remove(l));
  scene.background = null; scene.environment = null;
  const fill = new THREE.MeshBasicMaterial({ colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const hide = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  const mats = {};
  const lm = (c, w, xr) => { const k = c + w + xr; if (!mats[k]) { const m = new LineMaterial({ color: new THREE.Color(c), linewidth: w, worldUnits: false, dashed: !!xr, dashSize: 0.025, gapSize: 0.018 }); if (xr) { m.depthTest = false; m.transparent = true; m.opacity = 0.9; } m.resolution.set(W, H); mats[k] = m; } return mats[k]; };
  const items = []; scene.traverse(o => { if ((o.isMesh && !o.userData.skip) || o.userData.pl) items.push(o); });
  for (const m of items) {
    const sec = flag(m, 'sec'), xr = flag(m, 'xray'), th = flag(m, 'thin');
    const isAcc = sec || xr || m.userData.acc || ACC.has(m.material?.userData?.name);
    const col = isAcc ? acc : ink, w = th ? thin : (xr ? 1.1 : lw);
    if (m.userData.pl) {
      const pts = m.userData.pl, arr = [];
      for (let i = 0; i < pts.length - 1; i++) arr.push(...pts[i], ...pts[i + 1]);
      const g = new LineSegmentsGeometry(); g.setPositions(arr);
      const ls = new LineSegments2(g, lm(col, w, xr || m.userData.dash)); ls.computeLineDistances(); m.add(ls); continue;
    }
    const thr = m.userData.thr ?? flag(m, 'thr') ?? (m.geometry.type.includes('Lathe') || m.geometry.type.includes('Cylinder') || m.geometry.type.includes('Torus') ? 14 : 20);
    const e = new THREE.EdgesGeometry(m.geometry, thr);
    const lg = new LineSegmentsGeometry().fromEdgesGeometry(e);
    const ls = new LineSegments2(lg, lm(col, w, xr)); if (xr) ls.computeLineDistances();
    m.add(ls);
    m.material = xr ? hide : fill; m.castShadow = m.receiveShadow = false;
  }
}
