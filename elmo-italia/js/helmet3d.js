// ELMO — the hero barbuta as a slowly turning 3D object (procedural, matched to the Met photograph's silhouette).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function mountHelmet(host, { onReady, photo } = {}) {
  const canvas = document.createElement('canvas'); canvas.className = 'h3d'; canvas.setAttribute('aria-hidden', 'true');
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  const small = matchMedia('(max-width: 760px)').matches;
  R.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 2));
  R.setClearColor(0x000000, 0); R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.NoToneMapping;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.7;
  const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 50);

  // ---- silhouette (front half-width, from the photograph) : yn 0 = lower rim, 1 = apex
  const W = [[0.0, 0.31], [0.027, 0.316], [0.064, 0.325], [0.1, 0.314], [0.136, 0.308], [0.209, 0.307], [0.282, 0.309], [0.355, 0.31], [0.427, 0.315], [0.5, 0.321], [0.573, 0.323], [0.609, 0.322], [0.645, 0.319], [0.682, 0.309], [0.718, 0.295], [0.755, 0.274], [0.791, 0.248], [0.827, 0.217], [0.864, 0.179], [0.9, 0.133], [0.936, 0.082], [0.973, 0.034], [1.0, 0.0]];
  const lerpT = (T, y) => { for (let i = 1; i < T.length; i++) if (y <= T[i][0]) { const [a, va] = T[i - 1], [b, vb] = T[i]; return va + (vb - va) * (y - a) / (b - a); } return T[T.length - 1][1]; };
  const halfW = y => lerpT(W, y);
  const depthK = y => 1.1 - 0.08 * y;                    // front–back radius relative to width
  const zc = y => -0.06 * Math.pow(1 - y, 1.6);          // the neck flares to the back
  const YO = 0.575;                                       // top of the face opening
  const HO = [[0, 0.152], [0.1, 0.162], [0.25, 0.19], [0.4, 0.212], [0.5, 0.22], [YO, 0.226]];
  const halfOpen = y => lerpT(HO, y);                     // T-opening narrows towards the chin

  function P(y, th) { // th: 0 = front (+z)
    const w = halfW(y), d = w * depthK(y);
    let x = w * Math.sin(th), z = zc(y) + d * Math.cos(th);
    // the medial keel: a sharp ridge front (above the opening) and back
    const k = Math.pow(Math.max(0, Math.cos(th)), 60) * (y > YO ? Math.min(1, (y - YO) / 0.08) : 0) + Math.pow(Math.max(0, -Math.cos(th)), 60) * Math.min(1, y / 0.3);
    const ridge = 0.022 * k * (1 - Math.pow(y, 6));
    const n = new THREE.Vector2(x, z - zc(y)).normalize();
    return new THREE.Vector3(x + n.x * ridge, y, z + n.y * ridge);
  }
  const inOpen = (y, th) => Math.cos(th) > 0 && y < YO && Math.abs(halfW(y) * Math.sin(th)) < halfOpen(y);

  const NU = small ? 300 : 420, NV = small ? 210 : 300, pos = [], uv = [], idx = [];
  for (let j = 0; j <= NV; j++) { const y = j / NV; for (let i = 0; i <= NU; i++) { const th = i / NU * Math.PI * 2; const p = P(y, th); pos.push(p.x, p.y, p.z); uv.push(i / NU, y); } }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) {
    const yc = (j + 0.5) / NV, tc = (i + 0.5) / NU * Math.PI * 2; if (inOpen(yc, tc)) continue;
    const a = j * (NU + 1) + i, b = a + 1, c = a + NU + 1, d = c + 1; idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();

  // ---- surface: the photograph projected on the front, its own corroded steel (high-passed, mirror-tiled) elsewhere
  function bake(img) {
    const PW = img.naturalWidth, PH = img.naturalHeight, sc = PH / 1119;   // measured on the 745 × 1119 original
    const pc = document.createElement('canvas'); pc.width = PW; pc.height = PH; const px = pc.getContext('2d', { willReadFrequently: true }); px.drawImage(img, 0, 0);
    const P0 = px.getImageData(0, 0, PW, PH).data;
    // high-pass copy of the photograph (keeps the pitting, drops the studio shading)
    const sm = document.createElement('canvas'); sm.width = Math.ceil(PW / 24); sm.height = Math.ceil(PH / 24); const smx = sm.getContext('2d'); smx.imageSmoothingEnabled = true; smx.drawImage(pc, 0, 0, sm.width, sm.height);
    const up = document.createElement('canvas'); up.width = PW; up.height = PH; const upx = up.getContext('2d', { willReadFrequently: true }); upx.imageSmoothingEnabled = true; upx.drawImage(sm, 0, 0, PW, PH);
    const BL = upx.getImageData(0, 0, PW, PH).data;
    const hp = document.createElement('canvas'); hp.width = PW; hp.height = PH; const hpx = hp.getContext('2d'); const HD = hpx.createImageData(PW, PH);
    let base = 0, nb = 0;
    for (let k = 0; k < P0.length; k += 4) { const v = 128 + (P0[k] - BL[k]) * 1.25; HD.data[k] = HD.data[k + 1] = HD.data[k + 2] = v; HD.data[k + 3] = 255; }
    for (let yy = 150; yy < 330; yy += 3) for (let xx = 160; xx < 600; xx += 3) { if (Math.abs(xx - 376) < 30) continue; base += BL[((yy * sc | 0) * PW + (xx * sc | 0)) * 4]; nb++; } base /= nb;
    hpx.putImageData(HD, 0, 0);
    // texture synthesis: scatter soft round patches of real surface from safe areas of the helmet
    const SAFE = [[170, 150, 335, 345], [418, 150, 590, 345], [250, 95, 340, 150], [412, 95, 500, 150]];
    const W2 = 2048, H2 = 1024, out = document.createElement('canvas'); out.width = W2; out.height = H2; const ox = out.getContext('2d', { willReadFrequently: true });
    ox.fillStyle = 'rgb(128,128,128)'; ox.fillRect(0, 0, W2, H2);
    let sd = 11; const rnd = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296);
    const ST = 96, st = document.createElement('canvas'); st.width = st.height = ST; const stx = st.getContext('2d');
    const mk = stx.createRadialGradient(ST / 2, ST / 2, ST * 0.15, ST / 2, ST / 2, ST / 2); mk.addColorStop(0, 'rgba(0,0,0,1)'); mk.addColorStop(1, 'rgba(0,0,0,0)');
    for (let i = 0; i < 9000; i++) {
      const R0 = SAFE[Math.floor(rnd() * SAFE.length)], pw = 34 + rnd() * 18, ps = pw * sc;
      const sx = (R0[0] + rnd() * Math.max(1, R0[2] - R0[0] - pw)) * sc, sy = (R0[1] + rnd() * Math.max(1, R0[3] - R0[1] - pw)) * sc;
      stx.globalCompositeOperation = 'copy'; stx.drawImage(hp, sx, sy, ps, ps, 0, 0, ST, ST); stx.globalCompositeOperation = 'destination-in'; stx.fillStyle = mk; stx.fillRect(0, 0, ST, ST);
      const dx = rnd() * W2, dy = rnd() * H2, sz = pw * 1.05;
      ox.save(); ox.translate(dx, dy); ox.rotate(rnd() * 6.283); ox.drawImage(st, -sz / 2, -sz / 2, sz, sz); ox.restore();
      if (dx < sz) { ox.save(); ox.translate(dx + W2, dy); ox.rotate(0); ox.drawImage(st, -sz / 2, -sz / 2, sz, sz); ox.restore(); }
    }
    const SY = ox.getImageData(0, 0, W2, H2).data;
    const D = ox.createImageData(W2, H2); const cx = 376 * sc, S = 1100 * sc, y0 = 1110 * sc;
    for (let r = 0; r < H2; r++) { const y = 1 - (r + 0.5) / H2, hw = halfW(y);
      for (let c = 0; c < W2; c++) { const t = (c + 0.5) / W2 * Math.PI * 2, ct = Math.cos(t);
        const o0 = (r * W2 + c) * 4; let v = base * 0.84 + (SY[o0] - 128) * 0.8;
        const f = Math.min(1, Math.max(0, (ct - 0.42) / 0.25));
        if (f > 0) { const X = Math.round(cx + hw * Math.sin(t) * S), Y = Math.round(y0 - y * S); if (X >= 0 && X < PW && Y >= 0 && Y < PH) { const k = (Y * PW + X) * 4; if (P0[k + 3] > 200) v = v * (1 - f) + P0[k] * f; } }
        v = Math.max(0, Math.min(255, v)); const o = (r * W2 + c) * 4; D.data[o] = D.data[o + 1] = D.data[o + 2] = v; D.data[o + 3] = 255; } }
    ox.putImageData(D, 0, 0);
    const tx2 = new THREE.CanvasTexture(out); tx2.colorSpace = THREE.SRGBColorSpace; tx2.anisotropy = 8; tx2.wrapS = THREE.RepeatWrapping; return tx2;
  }
  const map = bake(photo);
  const steel = new THREE.MeshStandardMaterial({ map, metalness: 0.55, roughness: 0.48 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x4a4a49, metalness: 0.6, roughness: 0.55 });
  const inner = new THREE.MeshBasicMaterial({ color: 0x040404, side: THREE.BackSide });
  const helm = new THREE.Group();
  helm.add(new THREE.Mesh(g, steel), new THREE.Mesh(g, inner));

  // ---- turned edges: the lower rim and the face opening
  const edge = (pts, r) => { const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); helm.add(new THREE.Mesh(new THREE.TubeGeometry(c, Math.max(40, pts.length * 2), r, 10, false), rimMat)); };
  const thO = y => Math.asin(Math.min(0.999, halfOpen(y) / halfW(y)));
  { const L = [], Rr = [], top = []; for (let k = 0; k <= 60; k++) { const y = k / 60 * YO; L.push(P(y, -thO(y)).multiplyScalar(1)); Rr.push(P(y, thO(y))); }
    for (let k = 0; k <= 40; k++) { const th = -thO(YO) + 2 * thO(YO) * k / 40; top.push(P(YO, th)); }
    edge([...L.slice().reverse(), ...top.slice(1, -1), ...Rr], 0.0032);
    const rim = []; for (let k = 0; k <= 140; k++) { const th = thO(0) + (Math.PI * 2 - 2 * thO(0)) * k / 140; const p = P(0, th); const n = new THREE.Vector3(p.x, 0, p.z - zc(0)).normalize(); rim.push(p.add(n.multiplyScalar(0.004))); }
    edge(rim, 0.0075); }
  helm.position.y = -0.47; scene.add(helm);

  // ---- light: gallery key from above-left, soft fill, cool rim
  scene.add(new THREE.HemisphereLight(0xffffff, 0x1a1a1a, 0.75));
  const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(-0.8, 1.6, 2.6); scene.add(key);
  const rimL = new THREE.DirectionalLight(0xffffff, 1.1); rimL.position.set(2.5, 1.2, -2.5); scene.add(rimL);

  host.appendChild(canvas);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || !!window.__H3D_STATIC;
  let raf = 0, vis = true, a0 = performance.now(), ang = 0;
  function size() { const r = canvas.getBoundingClientRect(); const w = Math.max(1, r.width), h = Math.max(1, r.height); R.setSize(w, h, false); camera.aspect = w / h; const vh = Math.max(1.36, 1.0 / camera.aspect); camera.position.set(0, 0.03, (vh / 2) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix(); }
  function frame(now) { raf = 0; ang = reduce ? 0 : (now - a0) / 1000 * (Math.PI * 2 / 48); helm.rotation.y = ang; R.render(scene, camera); if (vis && !reduce) raf = requestAnimationFrame(frame); }
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(frame); }).observe(canvas);
  addEventListener('resize', () => { size(); if (!raf) raf = requestAnimationFrame(frame); });
  size(); R.render(scene, camera); onReady && onReady();
  if (!reduce) raf = requestAnimationFrame(frame);
  return { helm, scene, camera, R, set(a) { helm.rotation.y = a; R.render(scene, camera); } };
}
