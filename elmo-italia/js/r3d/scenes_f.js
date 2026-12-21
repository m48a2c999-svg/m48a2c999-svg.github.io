import { THREE, box, cyl, group, books, mat, matV, rng } from './lib.js';
import { bar, scroll, arcPts, bez, turned, moulding, panel, ringH, rod, disc, butterfly } from './detail.js';

// Detailed furniture: wood + blackened iron + bronze/brass, with curves.
export function register(SCENES, H) {
  const { frame, plate, S, pl, arc, vase, bowl, stack } = H;
  const IRON = () => mat('steel'), BR = () => mat('brass'), BZ = () => mat('bronze');
  const sh = (pts, dx = 0, dy = 0) => pts.map(p => [p[0] + dx, p[1] + dy]);
  const mirrorX = pts => pts.map(p => [-p[0], p[1]]);

  // ============ 01 SOGLIA ============
  function sogliaCase(g, W, Hh, D) {
    const t = 0.028;
    box(t, Hh - 0.16, D, matV('walnut'), -W / 2 + t / 2, 0.12 + (Hh - 0.16) / 2, 0, 0, g);
    box(t, Hh - 0.16, D, matV('walnut'), W / 2 - t / 2, 0.12 + (Hh - 0.16) / 2, 0, 0, g);
    box(W - 2 * t, Hh - 0.2, 0.012, mat('walnut'), 0, 0.12 + (Hh - 0.2) / 2, -D / 2 + 0.006, 0, g);
    // plinth with curved bracket feet
    box(W, 0.06, D - 0.02, mat('walnut'), 0, 0.09, 0, 0, g);
    const foot = [[0, 0], [0.13, 0], ...bez([0.13, 0], [0.13, 0.03], [0.05, 0.03], [0.04, 0.06], 10).slice(1), [0, 0.06]];
    for (const sx of [-1, 1]) panel(g, sx < 0 ? foot.map(p => [-W / 2 + p[0], p[1]]) : foot.map(p => [W / 2 - p[0], p[1]]), 0.03, mat('walnut'), { z: D / 2 - 0.02 });
    // crown: cove + ogee moulding on three sides
    const prof = [[0, 0], [0, 0.03], ...bez([0, 0.03], [0.02, 0.035], [0.04, 0.06], [0.06, 0.07], 10).slice(1), [0.06, 0.095], [-0.01, 0.095], [-0.01, 0]];
    const top = group(g, 0, Hh - 0.1, 0);
    moulding(top, prof, W + 0.12, mat('walnut'), { z: D / 2 - 0.04 });
    // arched frieze with bronze keystone
    panel(g, [[-W / 2 + t, Hh - 0.1], [W / 2 - t, Hh - 0.1], [W / 2 - t, Hh - 0.24], ...bez([W / 2 - t, Hh - 0.24], [0.25, Hh - 0.12], [-0.25, Hh - 0.12], [-W / 2 + t, Hh - 0.24], 24).slice(1)], 0.02, mat('walnut'), { z: D / 2 - 0.03 });
    panel(g, [[-0.04, Hh - 0.1], [0.04, Hh - 0.1], [0.025, Hh - 0.16], [-0.025, Hh - 0.16]], 0.025, BZ(), { z: D / 2 - 0.015 });
    // iron face stiles + shelves with scroll brackets
    for (const sx of [-1, 1]) box(0.012, Hh - 0.3, 0.008, IRON(), sx * (W / 2 - 0.01), 0.12 + (Hh - 0.3) / 2, D / 2 + 0.004, 0, g);
    const shelves = 6, y0 = 0.12, inner = Hh - 0.36, step = inner / shelves, iw = W - 2 * t;
    for (let i = 0; i < shelves; i++) {
      const y = y0 + i * step;
      if (i > 0) {
        box(iw, 0.022, D - 0.03, mat('walnut'), 0, y, 0, 0, g);
        box(iw, 0.008, 0.004, BR(), 0, y + 0.007, D / 2 - 0.016, 0, g);
        for (const sx of [-1, 1]) bar(g, scroll(0.035, 1.1, 0.65, 26, sx).map(p => [p[0] + sx * (-iw / 2 + 0.04), p[1] + y - 0.045]), 0.006, 0.012, IRON(), { z: D / 2 - 0.03 });
      }
      const bg = S(group(g), 'thin'); books(bg, -iw / 2 + 0.01, y + 0.011, -D / 2 + 0.02, iw - 0.02, D - 0.07, step - 0.05, 40 + i, { gaps: true });
    }
    // bronze pivot cups
    disc(g, 0.04, 0.02, BZ(), 0, 0.01, 0, 0); disc(g, 0.04, 0.02, BZ(), 0, Hh - 0.005, 0, 0);
    // key book
    const kg = S(group(g), 'sec'); const ky = y0 + 3 * step + 0.011, kh = step * 0.85;
    box(0.042, kh, D - 0.05, mat('leather'), 0.2, ky + kh / 2, 0.05, 0, kg);
    ringH(kg, 0.2, ky + kh * 0.7, D / 2 + 0.03, 0.012, 0.002, 0, Math.PI / 2);
  }
  SCENES.soglia = (v, W, Hh) => {
    const { renderer, scene, camera } = H.base(W, Hh);
    const root = group(scene);
    const WD = 0.35, BH = 2.45, BW = 1.0, RH = 2.8, side = 0.5;
    plate(root, BW + 2 * side + 0.3, 2.2, 0, -0.5);
    const wall = group(root);
    box(side, RH, WD, mat('plaster'), -(BW / 2 + side / 2), RH / 2, -WD / 2, 0, wall);
    box(side, RH, WD, mat('plaster'), (BW / 2 + side / 2), RH / 2, -WD / 2, 0, wall);
    box(BW, RH - BH, WD, mat('plaster'), 0, BH + (RH - BH) / 2, -WD / 2, 0, wall);
    // walnut architrave around the opening
    const arch = [[-BW / 2 - 0.09, 0], [-BW / 2 - 0.09, BH + 0.06], [BW / 2 + 0.09, BH + 0.06], [BW / 2 + 0.09, 0], [BW / 2 + 0.01, 0], [BW / 2 + 0.01, BH - 0.01], [-BW / 2 - 0.01, BH - 0.01], [-BW / 2 - 0.01, 0]];
    panel(wall, arch, 0.03, mat('walnut'), { z: 0.015 });
    const pivot = group(wall, 0, 0, -WD / 2);
    sogliaCase(pivot, BW - 0.02, BH - 0.01, WD - 0.02);
    // study behind: turned-leg table, lamp
    const st = group(root, 0.1, 0, -1.25);
    box(1.0, 0.035, 0.5, mat('walnut'), 0, 0.74, 0, 0, st);
    for (const [x, z] of [[-0.44, -0.2], [0.44, -0.2], [-0.44, 0.2], [0.44, 0.2]]) turned(st, [[0, 0], [0.018, 0], [0.022, 0.03], [0.014, 0.08], [0.02, 0.32], [0.026, 0.36], [0.016, 0.4], [0.022, 0.66], [0.03, 0.7], [0, 0.72]], mat('walnut'), x, 0, z, 12);
    vase(st, 0.3, 0.758, 0, 1.0); stack(st, -0.2, 0.758, 0, 3, 5);
    let ax = null;
    if (v !== 'a') {
      ax = S(group(root), 'sec');
      pl(ax, [[0, 0, -WD / 2], [0, 2.6, -WD / 2]], { dash: 1 });
      arc(ax, 0, 0.004, -WD / 2, 0.5, Math.PI, Math.PI * 1.45, 30, 'xz');
      arc(ax, 0, 0.004, -WD / 2, 0.5, 0, Math.PI * 0.45, 30, 'xz');
    }
    const anim = t => { pivot.rotation.y = -Math.PI / 2 * 0.88 * t; if (ax) ax.visible = t > 0.02; };
    frame(camera, root, { az: 32, el: 14, fov: 26, aspect: W / Hh, pad: 0.92 });
    anim(v === 'b' ? 1 : 0);
    return { renderer, scene, camera, root, anim, reveal: { az: 40, el: 22 } };
  };

  // ============ 02 MUNGAP ============
  function mungapUnit(parent, x, sec = false) {
    const g = group(parent, x, 0, 0);
    const W = 0.8, D = 0.38, Hh = 0.42, t = 0.022, leg = 0.075;
    // top with rounded ends (plan outline), slightly lifted ends
    const tp = [[-W / 2 - 0.02, -D / 2 - 0.01], [W / 2 + 0.02, -D / 2 - 0.01], ...arcPts(W / 2 + 0.02, 0, D / 2 + 0.01, -Math.PI / 2, Math.PI / 2, 14).map(p => [W / 2 + 0.02 + (p[0] - W / 2 - 0.02) * 0.18, p[1]]).slice(1), [-W / 2 - 0.02, D / 2 + 0.01], ...arcPts(-W / 2 - 0.02, 0, D / 2 + 0.01, Math.PI / 2, Math.PI * 1.5, 14).map(p => [-W / 2 - 0.02 + (p[0] + W / 2 + 0.02) * 0.18, p[1]]).slice(1)];
    const top = panel(g, tp, 0.024, mat('smokedoak'), { y: Hh - 0.012 }); top.rotation.x = -Math.PI / 2; top.position.y = Hh - 0.012;
    // carcass
    box(W, t, D, mat('smokedoak'), 0, leg + t / 2, 0, 0, g);
    box(t, Hh - leg - 0.024, D, matV('smokedoak'), -W / 2 + t / 2, leg + (Hh - leg - 0.024) / 2, 0, 0, g);
    box(t, Hh - leg - 0.024, D, matV('smokedoak'), W / 2 - t / 2, leg + (Hh - leg - 0.024) / 2, 0, 0, g);
    box(W - 2 * t, Hh - leg - 0.03, 0.01, mat('smokedoak'), 0, leg + (Hh - leg) / 2, -D / 2 + 0.005, 0, g);
    // front apron with "wind-hole" cloud cut (pungyeol)
    const ap = [[-W / 2, leg + 0.005], [-W / 2, 0], [-W / 2 + 0.05, 0], ...bez([-W / 2 + 0.05, 0], [-W / 2 + 0.06, 0.045], [-0.12, 0.03], [-0.06, 0.05], 12).slice(1), ...bez([-0.06, 0.05], [-0.03, 0.065], [0.03, 0.065], [0.06, 0.05], 10).slice(1), ...bez([0.06, 0.05], [0.12, 0.03], [W / 2 - 0.06, 0.045], [W / 2 - 0.05, 0], 12).slice(1), [W / 2, 0], [W / 2, leg + 0.005]];
    panel(g, ap, 0.022, mat('smokedoak'), { z: D / 2 - 0.011 });
    panel(g, ap, 0.022, mat('smokedoak'), { z: -D / 2 + 0.011 });
    const fz = D / 2 + 0.001, ih = Hh - leg - 0.05, cy = leg + 0.022 + ih / 2;
    for (const sx of [-1, 1]) box(t, ih, 0.02, matV('smokedoak'), sx * 0.13, cy, fz - 0.01, 0, g);
    // left: two drawers, ring pulls on round plates
    for (const dy of [ih / 4, -ih / 4]) {
      box(0.226, ih / 2 - 0.01, 0.018, mat('paulownia'), -0.255, cy + dy, fz - 0.006, 0, g);
      disc(g, 0.016, 0.003, BR(), -0.255, cy + dy + 0.012, fz + 0.004);
      ringH(g, -0.255, cy + dy - 0.006, fz + 0.008, 0.018, 0.0028);
    }
    // centre: a-ja lattice panel
    box(0.234, ih, 0.012, mat('paulownia'), 0, cy, fz - 0.012, 0, g);
    const lat = S(group(g), 'thin');
    for (const xx of [-0.07, 0, 0.07]) box(0.008, ih - 0.02, 0.01, mat('smokedoak'), xx, cy, fz - 0.004, 0, lat);
    for (const yy of [-0.08, -0.02, 0.04, 0.1]) box(0.22, 0.008, 0.01, mat('smokedoak'), 0, cy + yy * ih / 0.28, fz - 0.004, 0, lat);
    // right door: butterfly hinges, lock plate, ring
    box(0.232, ih - 0.006, 0.018, mat('paulownia'), 0.255, cy, fz - 0.006, 0, g);
    for (const yy of [cy + ih / 2 - 0.045, cy - ih / 2 + 0.045]) butterfly(g, 0.158, yy, fz + 0.004, 0.052);
    panel(g, [[-0.018, 0.03], [0.018, 0.03], [0.024, 0], [0.018, -0.03], [-0.018, -0.03], [-0.024, 0]], 0.003, BR(), { x: 0.345, y: cy + 0.01, z: fz + 0.004, thr: 30 });
    ringH(g, 0.345, cy - 0.02, fz + 0.009, 0.02, 0.003);
    // bent iron corner caps
    for (const sx of [-1, 1]) {
      bar(g, [[sx * (W / 2 - 0.06), Hh - 0.03], [sx * (W / 2 + 0.002), Hh - 0.03], [sx * (W / 2 + 0.002), Hh - 0.09]], 0.012, 0.004, IRON(), { z: fz + 0.003 });
      bar(g, [[sx * (W / 2 - 0.05), leg + 0.02], [sx * (W / 2 + 0.002), leg + 0.02], [sx * (W / 2 + 0.002), leg + 0.07]], 0.012, 0.004, IRON(), { z: fz + 0.003 });
    }
    let s = null;
    if (sec) {
      s = S(group(g, 0, 0, -D / 2 - 0.035), 'sec');
      box(W - 0.06, 0.24, 0.05, BR(), 0, Hh - 0.15, 0, 0, s);
      for (let i = 0; i < 5; i++) { const p = box(0.21, 0.28, 0.002, mat('hanji'), -0.28 + i * 0.14, Hh + 0.05, -0.012 + i * 0.006, 0, s); p.rotation.z = (i - 2) * 0.05; }
    }
    g.userData.slot = s; g.userData.top = top;
    return g;
  }
  SCENES.mungap = (v, W, Hh) => {
    const { renderer, scene, camera } = H.base(W, Hh);
    const root = group(scene);
    if (v === 'i') {
      plate(root, 1.9, 0.65);
      mungapUnit(root, -0.41); const u = mungapUnit(root, 0.41, true);
      const ob = S(group(root), 'thin'); vase(ob, -0.55, 0.432, 0, 0.9, 'celadon'); stack(ob, -0.25, 0.432, 0, 3, 13);
      const sl = u.userData.slot, tp = u.userData.top, ty = tp.position.y;
      const anim = t => { const a = Math.min(1, t * 4), b = Math.max(0, (t - 0.2) / 0.8); tp.position.y = ty - 0.005 * a; sl.visible = t > 0.02; sl.position.y = -0.34 * (1 - b); };
      frame(camera, root, { az: 24, el: 12, fov: 22, aspect: W / Hh, pad: 0.9 }); anim(0);
      return { renderer, scene, camera, root, anim, reveal: { az: 150, el: 26 } };
    }
    if (v === 'a') {
      plate(root, 1.9, 0.65);
      mungapUnit(root, -0.41); mungapUnit(root, 0.41);
      // ceramic and a book stack on top
      const ob = S(group(root), 'thin'); vase(ob, -0.55, 0.432, 0, 0.9, 'celadon'); stack(ob, 0.45, 0.432, 0, 3, 13);
      frame(camera, root, { az: 24, el: 12, fov: 22, aspect: W / Hh, pad: 0.9 });
    } else {
      plate(root, 1.05, 0.7);
      mungapUnit(root, 0, true);
      frame(camera, root, { az: 145, el: 30, fov: 24, aspect: W / Hh, pad: 0.92 });
    }
    return { renderer, scene, camera };
  };

  // ============ 03 SEOAN ============
  SCENES.seoan = (v, W, Hh) => {
    const { renderer, scene, camera } = H.base(W, Hh);
    const root = group(scene);
    plate(root, 1.85, 0.95);
    const L = 1.44, D = 0.65, HT = 0.75, t = 0.04;
    // top with upturned ends (side profile extruded through depth)
    const s = [[-L / 2, 0], [L / 2, 0], ...bez([L / 2, 0], [L / 2 + 0.03, 0], [L / 2 + 0.04, 0.04], [L / 2 + 0.035, 0.085], 10).slice(1), ...bez([L / 2 + 0.035, 0.085], [L / 2 + 0.02, 0.09], [L / 2 - 0.02, t], [L / 2 - 0.1, t], 10).slice(1), [-L / 2 + 0.1, t], ...bez([-L / 2 + 0.1, t], [-L / 2 + 0.02, t], [-L / 2 - 0.02, 0.09], [-L / 2 - 0.035, 0.085], 10).slice(1), ...bez([-L / 2 - 0.035, 0.085], [-L / 2 - 0.04, 0.04], [-L / 2 - 0.03, 0], [-L / 2, 0], 10).slice(1)];
    const tg = group(root, 0, HT - t, 0); const tm = panel(tg, s, D, mat('walnut'), { thr: 22 });
    // bronze end caps on the scrolls
    for (const sx of [-1, 1]) { bar(tg, bez([sx * (L / 2 - 0.02), t + 0.002], [sx * (L / 2 + 0.02), t + 0.01], [sx * (L / 2 + 0.035), 0.06], [sx * (L / 2 + 0.036), 0.087], 10), 0.006, D * 0.9, BZ(), { thr: 25 }); }
    // board legs with cloud cut-outs (in YZ plane)
    const leg = [[-D / 2 + 0.03, 0], [-D / 2 + 0.03, HT - t], [D / 2 - 0.03, HT - t], [D / 2 - 0.03, 0], [D / 2 - 0.1, 0], ...bez([D / 2 - 0.1, 0], [D / 2 - 0.1, 0.06], [0.12, 0.1], [0, 0.09], 12).slice(1), ...bez([0, 0.09], [-0.12, 0.1], [-D / 2 + 0.1, 0.06], [-D / 2 + 0.1, 0], 12).slice(1)];
    const hole = [...bez([-0.16, 0.3], [-0.2, 0.42], [-0.08, 0.52], [0, 0.46], 12), ...bez([0, 0.46], [0.08, 0.52], [0.2, 0.42], [0.16, 0.3], 12).slice(1), ...bez([0.16, 0.3], [0.1, 0.22], [-0.1, 0.22], [-0.16, 0.3], 12).slice(1)];
    for (const sx of [-1, 1]) { const m = panel(root, leg, 0.035, mat('walnut'), { holes: [hole], x: sx * (L / 2 - 0.14), ry: Math.PI / 2, thr: 22 }); }
    // drawer apron with ring, and bent iron stretcher with scroll ends
    box(L - 0.34, 0.09, 0.02, mat('walnut'), 0, HT - t - 0.045, D / 2 - 0.05, 0, root);
    box(0.36, 0.07, 0.006, mat('walnut'), 0, HT - t - 0.045, D / 2 - 0.037, 0, root);
    disc(root, 0.018, 0.003, BR(), 0, HT - t - 0.035, D / 2 - 0.032); ringH(root, 0, HT - t - 0.055, D / 2 - 0.028, 0.02, 0.003);
    const sL = L - 0.34;
    const str = [...scroll(0.05, 1.1, 0.6, 22, -1).reverse().map(p => [p[0] - sL / 2 + 0.06, p[1] + 0.26]), [-sL / 2 + 0.11, 0.21], ...bez([-sL / 2 + 0.11, 0.21], [-0.2, 0.17], [0.2, 0.17], [sL / 2 - 0.11, 0.21], 16).slice(1), ...scroll(0.05, 1.1, 0.6, 22, 1).map(p => [p[0] + sL / 2 - 0.06, p[1] + 0.26])];
    bar(root, str, 0.012, 0.02, IRON(), { z: 0 });
    // marble inlay with brass border
    const mar = group(root, 0, HT + 0.002, 0);
    box(1.0, 0.012, 0.46, mat('marble'), 0, 0, 0, 0, mar);
    box(1.02, 0.004, 0.006, BR(), 0, 0.007, 0.233, 0, mar); box(1.02, 0.004, 0.006, BR(), 0, 0.007, -0.233, 0, mar);
    box(0.006, 0.004, 0.47, BR(), 0.51, 0.007, 0, 0, mar); box(0.006, 0.004, 0.47, BR(), -0.51, 0.007, 0, 0, mar);
    const ob = S(group(root), 'thin');
    if (v === 'i') {
      bowl(ob, -0.62, HT + 0.03, 0.2, 0.6);
      const vlt = S(S(group(root, -0.2, HT - 0.11, 0), 'sec'), 'xray');
      box(0.56, 0.1, 0.4, mat('leather'), 0, 0.05, 0, 0, vlt);
      box(0.16, 0.012, 0.22, mat('hanji'), -0.1, 0.067, 0.02, 0, vlt).rotation.y = 0.15;
      box(0.12, 0.03, 0.12, BR(), 0.14, 0.075, -0.06, 0, vlt);
      const ms = group(mar); stack(ms, 0.1, 0.006, -0.05, 3, 9);
      const anim = t => { mar.position.x = 0.3 * t; vlt.visible = t > 0.03; };
      frame(camera, root, { az: 30, el: 18, fov: 24, aspect: W / Hh, pad: 0.9 }); anim(0);
      return { renderer, scene, camera, root, anim, reveal: { az: 22, el: 42 } };
    }
    if (v === 'a') {
      stack(ob, 0.32, HT + 0.008, -0.05, 3, 9); bowl(ob, -0.3, HT + 0.008, 0.02, 0.8);
      frame(camera, root, { az: 30, el: 18, fov: 24, aspect: W / Hh, pad: 0.9 });
    } else {
      mar.position.x = 0.3;
      const vlt = S(S(group(root, -0.2, HT - 0.11, 0), 'sec'), 'xray');
      box(0.56, 0.1, 0.4, mat('leather'), 0, 0.05, 0, 0, vlt);
      box(0.16, 0.012, 0.22, mat('hanji'), -0.1, 0.067, 0.02, 0, vlt).rotation.y = 0.15;
      box(0.12, 0.03, 0.12, BR(), 0.14, 0.075, -0.06, 0, vlt);
      const arw = S(group(root), 'sec');
      pl(arw, [[0.62, HT + 0.03, 0.27], [0.86, HT + 0.03, 0.27]]); pl(arw, [[0.83, HT + 0.045, 0.27], [0.86, HT + 0.03, 0.27], [0.83, HT + 0.015, 0.27]]);
      frame(camera, root, { az: 22, el: 40, fov: 24, aspect: W / Hh, pad: 0.9 });
    }
    return { renderer, scene, camera };
  };

  // ============ 04 GAKGESURI ============
  SCENES.gak = (v, W, Hh) => {
    const { renderer, scene, camera } = H.base(W, Hh);
    const root = group(scene);
    plate(root, 0.95, 0.8);
    const Wd = 0.6, D = 0.45, Ht = 0.9, t = 0.025, leg = 0.08;
    // bracket feet (curved), front and sides
    const bf = [[0, 0], [0, leg], [0.11, leg], ...bez([0.11, leg], [0.1, 0.05], [0.05, 0.05], [0.04, 0], 10).slice(1)];
    for (const sx of [-1, 1]) { panel(root, bf.map(p => [sx * (Wd / 2 - p[0]), p[1]]), 0.025, mat('zelkova'), { z: D / 2 - 0.012 }); panel(root, bf.map(p => [sx * (D / 2 - p[0]), p[1]]), 0.025, mat('zelkova'), { x: Wd / 2 - 0.012, ry: Math.PI / 2 }); panel(root, bf.map(p => [sx * (D / 2 - p[0]), p[1]]), 0.025, mat('zelkova'), { x: -Wd / 2 + 0.012, ry: Math.PI / 2 }); }
    const body = group(root, 0, leg, 0); const ih = Ht - leg;
    box(Wd, t, D, mat('zelkova'), 0, t / 2, 0, 0, body);
    box(t, ih, D, matV('zelkova'), -Wd / 2 + t / 2, ih / 2, 0, 0, body); box(t, ih, D, matV('zelkova'), Wd / 2 - t / 2, ih / 2, 0, 0, body);
    box(Wd - 2 * t, ih - 2 * t, 0.012, mat('zelkova'), 0, ih / 2, -D / 2 + 0.006, 0, body);
    // top with rounded nosing moulding
    moulding(body, [[0, 0], [0, 0.03], [0.02, 0.03], ...bez([0.02, 0.03], [0.035, 0.03], [0.04, 0.015], [0.03, 0.0], 8).slice(1)], Wd + 0.06, mat('zelkova'), { y: ih - 0.005, z: D / 2 - 0.01 });
    box(Wd + 0.04, 0.03, D, mat('zelkova'), 0, ih + 0.01, -0.01, 0, body);
    const fz = D / 2;
    for (const sx of [-1, 1]) { box(0.26, 0.11, 0.02, mat('zelkova'), sx * 0.137, ih - t - 0.06, fz - 0.01, 0, body); disc(body, 0.016, 0.003, BR(), sx * 0.137, ih - t - 0.05, fz + 0.002); ringH(body, sx * 0.137, ih - t - 0.07, fz + 0.006, 0.017, 0.0028); }
    box(Wd - 2 * t, 0.02, D - 0.02, mat('zelkova'), 0, ih - t - 0.125, 0, 0, body);
    // iron straps around the body with rivets
    for (const yy of [0.16, ih - 0.2]) { box(Wd + 0.004, 0.022, 0.004, IRON(), 0, yy, fz + 0.012, 0, body); box(0.004, 0.022, D, IRON(), Wd / 2 + 0.002, yy, 0, 0, body); box(0.004, 0.022, D, IRON(), -Wd / 2 - 0.002, yy, 0, 0, body); }
    // shaped iron corner brackets
    const cb = [[0, 0], [0.09, 0], ...bez([0.09, 0], [0.07, 0.02], [0.04, 0.02], [0.03, 0.04], 6).slice(1), ...bez([0.03, 0.04], [0.02, 0.05], [0.02, 0.07], [0, 0.09], 6).slice(1)];
    for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) panel(body, cb.map(p => [sx * (Wd / 2 - p[0]), sy > 0 ? ih - p[1] : p[1] + 0.0]), 0.004, IRON(), { z: fz + 0.014, thr: 30 });
    // door
    const dh = ih - 0.2, dy = dh / 2 + t + 0.005, dw = Wd - 2 * t - 0.006;
    const hinge = group(body, -dw / 2, 0, fz); const door = group(hinge, dw / 2, 0, 0);
    box(dw, dh, 0.02, mat('zelkova'), 0, dy, -0.01, 0, door);
    // round bronze plate: rings + eight petals + knob
    disc(door, 0.13, 0.006, BZ(), 0, dy + 0.01, 0.004); disc(door, 0.1, 0.004, BZ(), 0, dy + 0.01, 0.009); disc(door, 0.045, 0.004, BZ(), 0, dy + 0.01, 0.013);
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; const pet = [...bez([0, 0], [0.012, 0.02], [0.012, 0.035], [0, 0.05], 8), ...bez([0, 0.05], [-0.012, 0.035], [-0.012, 0.02], [0, 0], 8).slice(1)]; const m = panel(door, pet, 0.003, BZ(), { x: 0, y: dy + 0.01, z: 0.013, thr: 35 }); m.rotation.z = a; m.position.x = 0; }
    const kn = turned(door, [[0, 0], [0.015, 0], [0.018, 0.01], [0.01, 0.02], [0.016, 0.03], [0, 0.034]], BZ(), 0, dy + 0.01, 0.014, 14); kn.rotation.x = Math.PI / 2;
    for (const yy of [dy + dh / 2 - 0.07, dy - dh / 2 + 0.07]) butterfly(door, -dw / 2 + 0.03, yy, 0.002, 0.06, 'darkbronze');
    if (v !== 'a') {
      const inside = S(group(body), 'sec');
      for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { box(0.245, 0.075, 0.02, mat('zelkova'), (c - 0.5) * 0.26, ih - t - 0.17 - r * 0.085, fz - 0.03, 0, inside); ringH(inside, (c - 0.5) * 0.26, ih - t - 0.17 - r * 0.085, fz - 0.015, 0.01, 0.002); }
      const safe = group(inside, 0, 0.215, 0);
      box(0.5, 0.33, D - 0.06, IRON(), 0, 0, -0.01, 0, safe);
      disc(safe, 0.045, 0.015, IRON(), 0.06, 0.0, (D - 0.06) / 2);
      for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; box(0.004, 0.01, 0.003, IRON(), 0.06 + Math.cos(a) * 0.055, Math.sin(a) * 0.055, (D - 0.06) / 2 + 0.002, 0, safe).rotation.z = a; }
      bar(safe, [[-0.17, -0.06], [-0.15, 0.0], [-0.17, 0.06]], 0.012, 0.012, IRON(), { z: (D - 0.06) / 2 + 0.01 });
    }
    const anim = t => { hinge.rotation.y = -Math.PI * 0.6 * t; };
    if (v === 'b') { anim(1); frame(camera, root, { az: 26, el: 16, fov: 24, aspect: W / Hh, pad: 0.92 }); }
    else { anim(0); frame(camera, root, { az: 30, el: 14, fov: 24, aspect: W / Hh, pad: 0.92 }); }
    return { renderer, scene, camera, root, anim, reveal: { az: 18, el: 16 } };
  };

  // ============ 05 SABANG ============
  SCENES.sabang = (v, W, Hh) => {
    const { renderer, scene, camera } = H.base(W, Hh);
    const root = group(scene);
    plate(root, 0.75, 0.75);
    const Wd = 0.45, Ht = 1.7, bh = 0.2;
    const baseG = group(root);
    box(Wd, bh - 0.06, Wd, mat('blackash'), 0, 0.06 + (bh - 0.06) / 2, 0, 0, baseG);
    const ap = [[-Wd / 2, 0.065], [-Wd / 2, 0], [-Wd / 2 + 0.04, 0], ...bez([-Wd / 2 + 0.04, 0], [-0.1, 0.05], [0.1, 0.05], [Wd / 2 - 0.04, 0], 16).slice(1), [Wd / 2, 0], [Wd / 2, 0.065]];
    for (const r of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) { const m = panel(baseG, ap, 0.02, mat('blackash'), { thr: 24 }); m.rotation.y = r; m.position.set(Math.sin(r) * (Wd / 2 - 0.01), 0, Math.cos(r) * (Wd / 2 - 0.01)); }
    box(Wd - 0.08, 0.07, 0.02, mat('blackash'), 0, 0.135, Wd / 2 + 0.003, 0, baseG);
    disc(baseG, 0.014, 0.003, BR(), 0, 0.142, Wd / 2 + 0.014); ringH(baseG, 0, 0.125, Wd / 2 + 0.018, 0.016, 0.0028);
    const top = group(root, 0, bh, 0);
    const postProf = [[0, 0], [0.02, 0], [0.024, 0.02], [0.016, 0.04], [0.017, 0.38], [0.022, 0.41], [0.016, 0.44], [0.017, 0.79], [0.022, 0.82], [0.016, 0.85], [0.017, 1.17], [0.022, 1.2], [0.016, 1.23], [0.017, 1.44], [0.024, 1.48], [0.018, 1.5], [0.012, 1.52], [0.02, 1.55], [0, 1.58]];
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) turned(top, postProf, matV('blackash'), x * (Wd / 2 - 0.02), 0, z * (Wd / 2 - 0.02), 14);
    const lv = [0.0, 0.42, 0.82, 1.2, 1.47];
    for (const y of lv) {
      box(Wd - 0.01, 0.02, Wd - 0.01, mat('blackash'), 0, y + 0.01, 0, 0, top);
      box(Wd - 0.06, 0.004, 0.004, BR(), 0, y + 0.02, Wd / 2 - 0.005, 0, top);
      if (y > 0.1) for (const r of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) { const cl = [[-Wd / 2 + 0.04, 0], [Wd / 2 - 0.04, 0], [Wd / 2 - 0.04, -0.02], ...bez([Wd / 2 - 0.04, -0.02], [0.12, -0.02], [0.08, -0.05], [0, -0.035], 10).slice(1), ...bez([0, -0.035], [-0.08, -0.05], [-0.12, -0.02], [-Wd / 2 + 0.04, -0.02], 10).slice(1)]; const m = panel(top, cl, 0.012, mat('blackash'), { thr: 24 }); m.rotation.y = r; m.position.set(Math.sin(r) * (Wd / 2 - 0.02), y, Math.cos(r) * (Wd / 2 - 0.02)); }
      // iron scroll brackets on the front corners
      if (y > 0.1 && y < 1.4) for (const sx of [-1, 1]) bar(top, scroll(0.03, 1.0, 0.6, 20, -sx).map(p => [p[0] + sx * (Wd / 2 - 0.06), p[1] + y - 0.06]), 0.005, 0.01, IRON(), { z: Wd / 2 - 0.02 });
    }
    const ob = S(group(top), 'thin');
    vase(ob, 0.05, lv[1] + 0.02, 0, 1.0, 'celadon'); stack(ob, -0.02, lv[2] + 0.02, 0, 4, 21); bowl(ob, 0, lv[3] + 0.02, 0, 0.9);
    books(group(ob), -0.18, lv[0] + 0.02, -0.15, 0.3, 0.25, 0.34, 7);
    let c = null;
    if (v !== 'a') {
      c = S(group(root), 'sec'); const cx = S(group(c), 'xray');
      box(0.3, 0.1, 0.3, BR(), 0, 0.12, 0, 0, cx); box(0.12, 0.04, 0.16, mat('leather'), -0.05, 0.14, 0.02, 0, cx);
      arc(c, 0, 0.005, 0, 0.42, 0.2, 1.1, 30, 'xz');
    }
    const anim = t => { baseG.rotation.y = Math.PI / 5 * t; if (c) c.visible = t > 0.03; };
    anim(v === 'b' ? 1 : 0);
    frame(camera, root, { az: 35, el: v === 'b' ? 28 : 14, fov: 24, aspect: W / Hh, pad: 0.92 });
    return { renderer, scene, camera, root, anim, reveal: { az: 35, el: 30 } };
  };

  // ============ 06 ELMO reading chair ============
  function ogive(Wc, Hc, y0, n = 26) { const pts = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI / 2; pts.push([-Wc / 2 * Math.pow(Math.cos(a), 0.8), y0 + (Hc - y0) * Math.sin(a)]); } return pts; }
  function ogiveOutline(Wc, Hc, y0) { const L = ogive(Wc, Hc, y0); return [[-Wc / 2, 0], ...L, ...[...L].reverse().slice(1).map(p => [-p[0], p[1]]), [Wc / 2, 0]]; }
  SCENES.poltrona = (v, W, Hh) => {
    const { renderer, scene, camera } = H.base(W, Hh);
    const root = group(scene);
    plate(root, 1.1, 1.15);
    const Wc = 0.82, Hc = 1.33, Dc = 0.8, y0 = 0.6, th = 0.045, by = 0.16;
    const shell = group(root, 0, by, 0);
    const out = ogiveOutline(Wc, Hc - by, y0), inn = ogiveOutline(Wc - 2 * th, Hc - by - th, y0 - 0.02);
    const sm = panel(shell, out, Dc, mat('walnut'), { holes: [inn.slice().reverse()], thr: 4 });
    panel(shell, out, 0.04, mat('walnut'), { z: -Dc / 2 + 0.02, thr: 30 });
    // bronze lip on the front edge of the shell
    const lipO = ogiveOutline(Wc + 0.012, Hc - by + 0.008, y0), lipI = ogiveOutline(Wc - 2 * th + 0.01, Hc - by - th + 0.004, y0 - 0.02);
    panel(shell, lipO, 0.012, BZ(), { holes: [lipI.slice().reverse()], z: Dc / 2 + 0.006, thr: 30 });
    // felt lining ribs inside (vertical channels on the back)
    for (let i = -3; i <= 3; i++) box(0.004, 0.62, 0.012, mat('felt'), i * 0.09, 0.5 + 0.31, -Dc / 2 + 0.05, 0, shell);
    // seat, tufted cushion
    box(Wc - 2 * th, 0.13, Dc - 0.08, mat('leather'), 0, 0.27, 0.02, 0, shell);
    const cu = box(Wc - 2 * th - 0.02, 0.07, Dc - 0.14, mat('felt'), 0, 0.37, 0.04, 0, shell);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) disc(shell, 0.008, 0.004, mat('leather'), i * 0.2, 0.407, 0.04 + j * 0.2, 0);
    // curved arm pads inside the shell
    for (const sx of [-1, 1]) { const arm = [[-0.32, 0], [0.34, 0], ...bez([0.34, 0], [0.38, 0], [0.38, 0.05], [0.33, 0.055], 8).slice(1), [-0.32, 0.055]]; panel(shell, arm, 0.06, mat('leather'), { x: sx * (Wc / 2 - th - 0.03), y: 0.52, ry: Math.PI / 2, thr: 25 }); }
    // swivel base: turned bronze column + four curved iron legs
    turned(root, [[0, 0.04], [0.05, 0.04], [0.06, 0.06], [0.04, 0.08], [0.035, 0.13], [0.06, 0.15], [0.07, by], [0, by]], BZ(), 0, 0, 0, 20);
    for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2; const lg = bar(root, bez([0.03, 0.07], [0.15, 0.07], [0.28, 0.04], [0.33, 0.0], 18), 0.022, 0.03, IRON(), { ry: -a }); }
    for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2; disc(root, 0.02, 0.012, BZ(), Math.cos(a) * 0.33, 0.006, Math.sin(a) * 0.33, 0); }
    let pk = null;
    if (v !== 'a') {
      pk = S(S(group(shell), 'sec'), 'xray');
      box(0.04, 0.22, 0.3, mat('leather'), Wc / 2 - th - 0.03, 0.42, 0.12, 0, pk);
      const lt = box(0.012, 0.18, 0.13, mat('hanji'), Wc / 2 - th - 0.03, 0.5, 0.12, 0, pk); lt.rotation.x = 0.12; pk.userData.letter = lt;
    }
    const anim = t => { if (v === 'i') shell.rotation.y = -0.6 * t; if (pk) { pk.visible = t > 0.03; pk.userData.letter.position.y = 0.5 + 0.16 * Math.max(0, (t - 0.4) / 0.6); } };
    anim(v === 'b' ? 0.4 : 0);
    if (v === 'b') frame(camera, root, { az: 120, el: 14, fov: 24, aspect: W / Hh, pad: 0.92 });
    else frame(camera, root, { az: 28, el: 10, fov: 24, aspect: W / Hh, pad: 0.92 });
    return { renderer, scene, camera, root, anim, reveal: { az: 80, el: 16 } };
  };

  // ============ 07 LUNA ============
  SCENES.luna = (v, W, Hh) => {
    const { renderer, scene, camera } = H.base(W, Hh);
    const root = group(scene);
    plate(root, 0.6, 0.6);
    const lift = v === 'b' ? 0.2 : 0; let lsec = null, thr = null;
    // tripod of curved iron legs into a bronze ring
    for (let k = 0; k < 3; k++) { const a = k * Math.PI * 2 / 3 + Math.PI / 6; bar(root, bez([0.04, 0.09], [0.12, 0.09], [0.2, 0.05], [0.22, 0.0], 18), 0.016, 0.022, IRON(), { ry: -a }); disc(root, 0.018, 0.01, BZ(), Math.cos(a) * 0.22, 0.005, Math.sin(a) * 0.22, 0); }
    const hub = turned(root, [[0, 0.06], [0.06, 0.06], [0.075, 0.075], [0.06, 0.09], [0.055, 0.12], [0, 0.12]], BZ(), 0, 0, 0, 24);
    const upper = group(root, 0, lift, 0);
    turned(upper, [[0, 0.12], [0.05, 0.12], [0.052, 0.13], [0.03, 0.14], [0.02, 0.18], [0.026, 0.2], [0.018, 0.22], [0, 0.22]], BZ(), 0, 0, 0, 20);
    const bl = group(upper, 0, 0.22, 0);
    // plaster blade with arched top, framed by a thin bronze edge
    const bw = 0.13, bh2 = 1.2; const blade = [[-bw / 2, 0], [bw / 2, 0], [bw / 2, bh2], ...arcPts(0, bh2, bw / 2, 0, Math.PI, 20).slice(1)];
    panel(bl, blade, 0.024, mat('whiteplaster'), { thr: 30 });
    bar(bl, [[-bw / 2 - 0.006, 0], [-bw / 2 - 0.006, bh2], ...arcPts(0, bh2, bw / 2 + 0.006, Math.PI, 0, 20).slice(1), [bw / 2 + 0.006, 0]], 0.006, 0.03, BR(), { thr: 30 });
    // moon phases as brass crescents → full disc
    const ph = [0.22, 0.47, 0.72, 0.97];
    ph.forEach((y, i) => { const r = 0.032; if (i === 3) { disc(bl, r, 0.004, BR(), 0, y, 0.014); return; } const off = [0.022, 0.0, -0.022][i]; const o = arcPts(0, 0, r, -Math.PI / 2, Math.PI / 2, 16); const inner = arcPts(off * 0.5, 0, r, Math.PI / 2, -Math.PI / 2, 16).map(p => [p[0] * (i === 1 ? 0.02 : 0.55), p[1]]); panel(bl, [...o, ...inner], 0.004, BR(), { x: 0, y, z: 0.014, thr: 30 }); });
    box(0.006, bh2 - 0.04, 0.006, mat('glow'), -bw / 2 + 0.01, bh2 / 2, 0.014, 0, bl);
    if (v !== 'a') {
      const sec = S(group(root), 'sec'); lsec = sec;
      disc(sec, 0.045, 0.02, BR(), 0, 0.13, 0, 0);
      box(0.05, 0.01, 0.03, mat('hanji'), 0.0, 0.142, 0, 0, sec).rotation.y = 0.4;
      // screw thread on the column
      thr = S(group(upper), 'sec'); for (let k = 0; k < 6; k++) disc(thr, 0.022, 0.002, BZ(), 0, 0.125 + k * 0.006, 0, 0);
      pl(sec, [[0.13, 0.13, 0], [0.13, 0.33, 0]], { dash: 1 }); pl(sec, [[-0.13, 0.13, 0], [-0.13, 0.33, 0]], { dash: 1 });
    }
    const anim = t => { if (v === 'i') { upper.position.y = 0.12 * t; upper.rotation.y = t * Math.PI * 3; } if (lsec) { lsec.visible = t > 0.03; thr.visible = t > 0.03; } };
    anim(v === 'b' ? 1 : 0);
    frame(camera, root, { az: 30, el: v === 'b' ? 20 : 10, fov: 24, aspect: W / Hh, pad: 0.92 });
    return { renderer, scene, camera, root, anim, reveal: { az: 40, el: 12 } };
  };

  // ============ 08 SCALA ============
  function ladder(parent, Lh, w = 0.44) {
    const g = group(parent);
    for (const sx of [-1, 1]) {
      // tapered rail with a curved hook at the top
      panel(g, [[-0.025, 0], [0.025, 0], [0.02, Lh], [-0.02, Lh]], 0.05, matV('walnut'), { x: sx * w / 2, ry: Math.PI / 2 });
      bar(g, [[0, Lh - 0.02], [0, Lh + 0.03], ...arcPts(-0.045, Lh + 0.03, 0.045, 0, Math.PI, 14).slice(1), [-0.09, Lh - 0.0]], 0.012, 0.016, BZ(), { x: sx * w / 2, ry: Math.PI / 2 });
      // bronze wheel and fork at the foot
      disc(g, 0.03, 0.012, BZ(), sx * w / 2, 0.03, 0.0, 0).rotation.z = Math.PI / 2;
      bar(g, [[-0.035, 0.03], [-0.02, 0.07], [0.02, 0.07], [0.035, 0.03]], 0.008, 0.03, IRON(), { x: sx * w / 2, ry: Math.PI / 2 });
    }
    const n = Math.floor(Lh / 0.27);
    for (let i = 1; i <= n; i++) { const y = i * Lh / (n + 1); const r = turned(g, [[0, 0], [0.016, 0], [0.02, 0.02], [0.014, 0.05], [0.018, w / 2], [0.014, w - 0.05], [0.02, w - 0.02], [0.016, w], [0, w]], mat('walnut'), -w / 2, y, 0, 10); r.rotation.z = -Math.PI / 2; box(w - 0.1, 0.004, 0.006, BR(), 0, y + 0.018, 0.0, 0, g); }
    return g;
  }
  SCENES.scala = (v, W, Hh) => {
    const { renderer, scene, camera } = H.base(W, Hh);
    const root = group(scene);
    plate(root, 2.8, 1.5, 0.1, 0.45);
    const D = 0.35;
    H.bookcase(root, 0.9, 2.7, D, 31, { shelves: 7 }).position.set(-0.46, 0, 0);
    H.bookcase(root, 0.9, 2.7, D, 32, { shelves: 7 }).position.set(0.46, 0, 0);
    // crown moulding across
    moulding(root, [[0, 0], [0, 0.03], ...bez([0, 0.03], [0.02, 0.035], [0.04, 0.06], [0.06, 0.07], 10).slice(1), [0.06, 0.095], [-0.01, 0.095], [-0.01, 0]], 2.42, mat('walnut'), { x: 0.24, y: 2.7, z: D / 2 - 0.04 });
    const n = group(root, 1.16, 0, 0);
    box(0.025, 2.7, D, matV('walnut'), 0.24, 1.35, 0, 0, n); box(0.5, 0.08, D, mat('walnut'), 0, 0.04, 0, 0, n);
    box(0.46, 2.6, 0.012, mat('walnut'), 0, 1.36, -D / 2 + 0.006, 0, n);
    panel(n, [[-0.24, 2.7], [0.24, 2.7], [0.24, 2.45], ...arcPts(0, 2.45, 0.24, 0, Math.PI, 20).slice(1)].map(p => p), 0.02, mat('walnut'), { z: D / 2 - 0.01, thr: 30 });
    // bronze rail with scroll brackets
    const rail = cyl(0.014, 0.014, 2.6, BZ(), 0.2, 2.52, D / 2 + 0.07, 16, root); rail.rotation.z = Math.PI / 2;
    for (const x of [-0.9, 0.2, 1.3]) bar(root, [[0, 0], [0.04, 0.0], ...scroll(0.025, 0.9, 0.5, 16, 1).map(p => [p[0] + 0.07, p[1] - 0.025])], 0.008, 0.016, IRON(), { x, y: 2.52, z: D / 2, ry: -Math.PI / 2 });
    for (const sx of [-1, 1]) turned(root, [[0, 0], [0.02, 0], [0.026, 0.02], [0.012, 0.04], [0, 0.05]], BZ(), 0.2 + sx * 1.3, 2.52, D / 2 + 0.07, 12).rotation.z = sx * -Math.PI / 2;
    let anim = () => {};
    if (v === 'a') { const L = ladder(root, 2.55); L.position.set(-0.2, 0, D / 2 + 0.78); L.rotation.x = -0.29; }
    else if (v === 'b') { const L = S(ladder(root, 2.5), 'sec'); L.position.set(1.16, 0.0, 0.02); pl(S(group(root), 'sec'), [[0.2, 2.62, D / 2 + 0.07], [0.85, 2.62, D / 2 + 0.07]], { dash: 1 }); }
    else {
      const L = ladder(root, 2.5); const ar = S(group(root), 'sec'); pl(ar, [[0.2, 2.62, D / 2 + 0.07], [0.85, 2.62, D / 2 + 0.07]], { dash: 1 });
      anim = t => { const a = Math.min(1, t / 0.6), b = Math.max(0, (t - 0.6) / 0.4), ea = a * a * (3 - 2 * a), eb = b * b * (3 - 2 * b);
        L.position.set(-0.2 + 1.36 * ea, 0, D / 2 + 0.78 - (D / 2 + 0.76) * eb); L.rotation.x = -0.29 * (1 - eb); ar.visible = t > 0.02 && t < 0.98; };
      anim(0);
    }
    frame(camera, root, { az: 32, el: 12, fov: 24, aspect: W / Hh, pad: 0.92 });
    return { renderer, scene, camera, root, anim, reveal: { az: 20, el: 10 } };
  };
}
