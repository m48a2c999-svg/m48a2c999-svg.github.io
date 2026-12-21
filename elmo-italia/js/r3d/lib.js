import * as THREE from 'three';

export { THREE };

// ---------- seeded random ----------
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// ---------- canvas textures ----------
function canvasTex(w, h, draw, repeat = [1, 1], srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function woodDraw(base, dark, light, seed, fine = 1) {
  return (g, w, h) => {
    const r = rng(seed);
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    // long grain lines along x (u)
    for (let i = 0; i < 260 * fine; i++) {
      const y0 = r() * h, amp = 2 + r() * 10, fr = 0.002 + r() * 0.006, ph = r() * 6.28;
      g.strokeStyle = r() < 0.55 ? dark : light;
      g.globalAlpha = 0.04 + r() * 0.16; g.lineWidth = 0.5 + r() * 2.2;
      g.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const y = y0 + Math.sin(x * fr + ph) * amp + Math.sin(x * fr * 3.1 + ph * 2) * amp * 0.3;
        x === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.stroke();
    }
    // a few cathedral flames
    for (let k = 0; k < 6; k++) {
      const cx = r() * w, cy = r() * h, len = 200 + r() * 500;
      g.strokeStyle = dark; g.globalAlpha = 0.08; g.lineWidth = 1.2;
      for (let j = 0; j < 10; j++) {
        g.beginPath(); g.ellipse(cx, cy, len * (1 - j * 0.08), 8 + j * 5, 0, 0, Math.PI * 2); g.stroke();
      }
    }
    g.globalAlpha = 1;
  };
}

const texCache = {};
export function woodTex(kind) {
  if (texCache[kind]) return texCache[kind];
  const P = {
    walnut: ['#3f2b1e', '#1d130c', '#5c4231', 11],
    darkwalnut: ['#2a1c13', '#120b06', '#3d2a1c', 12],
    oak: ['#6f5a45', '#3a2d22', '#8d785f', 13],
    smokedoak: ['#3b3029', '#1c1511', '#54463b', 14],
    paulownia: ['#b59e80', '#8a7458', '#cdb896', 15],
    zelkova: ['#5e3c25', '#2e1b0e', '#7a5436', 16],
    blackash: ['#1d1b19', '#0b0a09', '#34302b', 17],
    maple: ['#c9ab7f', '#9c7f57', '#ddc29a', 18],
  }[kind];
  texCache[kind] = canvasTex(1024, 1024, woodDraw(P[0], P[1], P[2], P[3]));
  return texCache[kind];
}

export function marbleTex(seed = 5, base = '#ece9e2', vein = '#8f8f8c') {
  return canvasTex(1024, 1024, (g, w, h) => {
    const r = rng(seed);
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(150,150,145,${r() * 0.05})`; g.beginPath(); g.arc(r() * w, r() * h, 10 + r() * 60, 0, 7); g.fill(); }
    for (let i = 0; i < 22; i++) {
      let x = r() * w, y = r() * h, a = r() * 6.28;
      g.strokeStyle = vein; g.globalAlpha = 0.15 + r() * 0.35; g.lineWidth = 0.6 + r() * 2.5;
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 80; k++) { a += (r() - 0.5) * 0.6; x += Math.cos(a) * 9; y += Math.sin(a) * 9; g.lineTo(x, y); }
      g.stroke();
    }
    g.globalAlpha = 1;
  });
}

export function noiseTex(base, spread = 12, seed = 3, dots = 30000, size = 1.5) {
  return canvasTex(512, 512, (g, w, h) => {
    const r = rng(seed);
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    const c = new THREE.Color(base);
    for (let i = 0; i < dots; i++) {
      const d = (r() - 0.5) * spread / 255;
      g.fillStyle = `rgb(${Math.round((c.r + d) * 255)},${Math.round((c.g + d) * 255)},${Math.round((c.b + d) * 255)})`;
      g.fillRect(r() * w, r() * h, size, size);
    }
  });
}

export function plasterTex(base = '#e4ddd0', seed = 9) {
  return canvasTex(1024, 1024, (g, w, h) => {
    const r = rng(seed);
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1400; i++) {
      g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.035)';
      g.beginPath(); g.ellipse(r() * w, r() * h, 20 + r() * 90, 6 + r() * 30, r() * 3, 0, 7); g.fill();
    }
  });
}

export function paperTex(seed = 21) {
  return canvasTex(512, 512, (g, w, h) => {
    const r = rng(seed);
    g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { g.strokeStyle = `rgba(160,140,110,${0.05 + r() * 0.1})`; g.lineWidth = 0.6; g.beginPath(); const x = r() * w, y = r() * h, a = r() * 6.3, l = 8 + r() * 40; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  });
}

// ---------- materials ----------
const M = {};
export function mat(name) {
  if (M[name]) return M[name];
  { const m0 = new THREE.MeshBasicMaterial(); m0.userData.name = name; M[name] = m0; return m0; }
  let m;
  switch (name) {
    case 'walnut': case 'darkwalnut': case 'oak': case 'smokedoak': case 'paulownia': case 'zelkova': case 'blackash': case 'maple':
      m = new THREE.MeshPhysicalMaterial({ map: woodTex(name), roughness: name === 'blackash' ? 0.42 : 0.52, clearcoat: 0.18, clearcoatRoughness: 0.4 }); break;
    case 'brass': m = new THREE.MeshStandardMaterial({ color: 0xc9a25a, metalness: 1, roughness: 0.28 }); break;
    case 'gold': m = new THREE.MeshStandardMaterial({ color: 0xd8b35c, metalness: 1, roughness: 0.22 }); break;
    case 'bronze': m = new THREE.MeshStandardMaterial({ color: 0x6e4c30, metalness: 1, roughness: 0.42 }); break;
    case 'darkbronze': m = new THREE.MeshStandardMaterial({ color: 0x3d2c1f, metalness: 1, roughness: 0.38 }); break;
    case 'steel': m = new THREE.MeshStandardMaterial({ color: 0x4a4d50, metalness: 1, roughness: 0.32 }); break;
    case 'marble': m = new THREE.MeshPhysicalMaterial({ map: marbleTex(), roughness: 0.18, clearcoat: 0.6, clearcoatRoughness: 0.15 }); break;
    case 'leather': m = new THREE.MeshStandardMaterial({ map: noiseTex('#3a2419', 18, 4), roughness: 0.62 }); break;
    case 'felt': m = new THREE.MeshStandardMaterial({ map: noiseTex('#3b3934', 16, 6), roughness: 0.95 }); break;
    case 'plaster': m = new THREE.MeshStandardMaterial({ map: plasterTex('#e7e1d6'), roughness: 0.9 }); break;
    case 'marmorino': m = new THREE.MeshPhysicalMaterial({ map: marbleTex(8, '#d9d4ca', '#b5afa4'), roughness: 0.3, clearcoat: 0.35, clearcoatRoughness: 0.35 }); break;
    case 'inkplaster': m = new THREE.MeshStandardMaterial({ map: plasterTex('#2a2926', 31), roughness: 0.85 }); break;
    case 'paperplaster': m = new THREE.MeshStandardMaterial({ map: plasterTex('#ddd3c2', 33), roughness: 0.92 }); break;
    case 'serena': m = new THREE.MeshStandardMaterial({ map: noiseTex('#8a8d88', 26, 8, 60000, 1.2), roughness: 0.88 }); break;
    case 'cotto': m = new THREE.MeshStandardMaterial({ map: noiseTex('#a5583a', 30, 12, 50000, 1.4), roughness: 0.86 }); break;
    case 'hanji': m = new THREE.MeshStandardMaterial({ map: paperTex(), emissive: 0xffd9a0, emissiveIntensity: 0.0, roughness: 0.95 }); break;
    case 'hanjilit': m = new THREE.MeshStandardMaterial({ map: paperTex(), emissiveMap: paperTex(22), emissive: 0xffc988, emissiveIntensity: 1.25, roughness: 0.95 }); break;
    case 'whiteplaster': m = new THREE.MeshStandardMaterial({ color: 0xf2efe8, roughness: 0.85 }); break;
    case 'glow': m = new THREE.MeshStandardMaterial({ color: 0xfff1d6, emissive: 0xffd9a0, emissiveIntensity: 2.2 }); break;
    case 'scagliola': m = new THREE.MeshPhysicalMaterial({ map: marbleTex(41, '#2a2b2c', '#5c5a55'), roughness: 0.15, clearcoat: 0.8, clearcoatRoughness: 0.1 }); break;
    case 'mop': m = new THREE.MeshPhysicalMaterial({ color: 0xe9eef0, roughness: 0.15, metalness: 0.2, iridescence: 1, iridescenceIOR: 1.6, clearcoat: 1 }); break;
    case 'floor': m = new THREE.MeshStandardMaterial({ map: noiseTex('#1a1917', 10, 2, 40000, 1.2), roughness: 0.55 }); break;
    case 'backdrop': m = new THREE.MeshStandardMaterial({ color: 0x151513, roughness: 0.95 }); break;
    case 'void': m = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 1 }); break;
    case 'lacquer': m = new THREE.MeshPhysicalMaterial({ color: 0x120d0a, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08 }); break;
    case 'ceramic': m = new THREE.MeshPhysicalMaterial({ color: 0xe8e2d4, roughness: 0.25, clearcoat: 0.8 }); break;
    case 'celadon': m = new THREE.MeshPhysicalMaterial({ color: 0x9fb2a3, roughness: 0.2, clearcoat: 0.9 }); break;
    default: m = new THREE.MeshStandardMaterial({ color: 0x888888 });
  }
  m.userData.name = name; M[name] = m; return m;
}

// rotated-grain variant (grain vertical)
export function matV(name) {
  const key = name + '_v';
  if (M[key]) return M[key];
  const base = mat(name).clone();
  if (base.map) { base.map = base.map.clone(); base.map.rotation = Math.PI / 2; base.map.center.set(0.5, 0.5); base.map.needsUpdate = true; }
  base.userData.name = name; M[key] = base; return base;
}

// ---------- geometry helpers (meters) ----------
export function box(w, h, d, material, x = 0, y = 0, z = 0, r = 0.004, parent) {
  const g = new THREE.BoxGeometry(w, h, d);
  // scale UVs to world size for consistent texture density
  const uv = g.attributes.uv, pos = g.attributes.position, nor = g.attributes.normal;
  for (let i = 0; i < uv.count; i++) {
    const nx = Math.abs(nor.getX(i)), ny = Math.abs(nor.getY(i)), nz = Math.abs(nor.getZ(i));
    const px = pos.getX(i), py = pos.getY(i), pz = pos.getZ(i);
    let u, v;
    if (nx >= ny && nx >= nz) { u = pz; v = py; } else if (ny >= nx && ny >= nz) { u = px; v = pz; } else { u = px; v = py; }
    uv.setXY(i, u * 0.9 + x * 0.37, v * 0.9 + y * 0.29);
  }
  const m = new THREE.Mesh(g, material);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}
export function cyl(rt, rb, h, material, x = 0, y = 0, z = 0, seg = 48, parent) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, window.LINE ? Math.min(seg, 28) : seg), material);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  if (parent) parent.add(m); return m;
}
export function group(parent, x = 0, y = 0, z = 0) { const g = new THREE.Group(); g.position.set(x, y, z); if (parent) parent.add(g); return g; }

const BOOKC = ['#2e1a15', '#25241f', '#1a1d21', '#3a2f22', '#121110', '#4a3f30', '#261c15', '#383430', '#55493a', '#1d1a16', '#6d6253', '#8a7d68'];
export function books(parent, x0, y0, z0, width, depth, maxH, seed = 1, opts = {}) {
  const r = rng(seed); let x = x0; const out = [];
  while (x < x0 + width - 0.02) {
    const t = 0.018 + r() * 0.03; if (x + t > x0 + width) break;
    const h = maxH * (0.72 + r() * 0.26), d = depth * (0.78 + r() * 0.2);
    const col = BOOKC[Math.floor(r() * BOOKC.length)];
    const m = mat('book');
    const b = box(t - 0.002, h, d, m, x + t / 2, y0 + h / 2, z0 + depth / 2 - d / 2, 0.003, parent);
    if (r() < 0.6 && !window.LINE) { box(t * 0.9, 0.004, 0.002, mat('gold'), x + t / 2, y0 + h * 0.82, z0 + depth / 2 + 0.0015, 0, parent); box(t * 0.9, 0.004, 0.002, mat('gold'), x + t / 2, y0 + h * 0.2, z0 + depth / 2 + 0.0015, 0, parent); }
    out.push(b); x += t;
    if (r() < 0.06 && opts.gaps !== false) x += 0.04 + r() * 0.08;
  }
  return out;
}

// ---------- stage ----------
export function stage({ w = 1200, h = 1500 } = {}) {
  const renderer = window.__F3D_R; const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, w / h, 0.05, 60);
  return { renderer, scene, camera };
}

export function gallery(scene, { floor = true, backdrop = true, size = 14, wallZ = -2.2 } = {}) {
  if (floor) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat('floor'));
    f.rotation.x = -Math.PI / 2; f.receiveShadow = true; scene.add(f);
  }
  if (backdrop) {
    const b = new THREE.Mesh(new THREE.PlaneGeometry(size, 8), mat('backdrop'));
    b.position.set(0, 4, wallZ); b.receiveShadow = true; scene.add(b);
  }
}

export function spot(scene, { pos = [2.5, 5, 3.5], target = [0, 0.8, 0], intensity = 140, angle = 0.42, pen = 0.55, color = 0xfff3e2, shadow = true, map = 2048 } = {}) {
  const s = new THREE.SpotLight(color, intensity, 0, angle, pen, 2);
  s.position.set(...pos); s.target.position.set(...target);
  if (shadow) { s.castShadow = true; s.shadow.mapSize.set(map, map); s.shadow.bias = -0.0002; s.shadow.normalBias = 0.02; s.shadow.radius = 4; }
  scene.add(s); scene.add(s.target); return s;
}
export function fill(scene, { pos = [-3, 2.5, 2], intensity = 1.2, color = 0xcfd8ff } = {}) {
  const d = new THREE.DirectionalLight(color, intensity); d.position.set(...pos); scene.add(d); return d;
}
export function point(scene, pos, intensity = 3, color = 0xffc98a, dist = 0, shadow = false) {
  const p = new THREE.PointLight(color, intensity, dist, 2); p.position.set(...pos);
  if (shadow) { p.castShadow = true; p.shadow.mapSize.set(1024, 1024); p.shadow.bias = -0.0005; }
  scene.add(p); return p;
}

export function look(camera, pos, target, fov) {
  if (fov) camera.fov = fov;
  camera.position.set(...pos); camera.lookAt(new THREE.Vector3(...target)); camera.updateProjectionMatrix();
}
