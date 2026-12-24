// cay_thong_cho_quynh.js  ·  cây thông Noel ASCII gửi bé Quỳnh
const TAU = Math.PI * 2, Y0 = 0.3, Y1 = 2.62;

function build(q, win, rng) {
  // --- trunk
  let [a0, a1] = win('trunk');
  for (let i = 0; i < 3400; i++) {
    const h = rng() * 1.9, a = rng() * TAU, rad = 0.16 - 0.08 * h / 1.9;
    const bark = 0.7 + 0.3 * Math.sin(h * 90 + a * 3);
    const p = [rad * Math.cos(a), h, rad * Math.sin(a)];
    q.add(p, [Math.cos(a), 0, Math.sin(a)], [0.66 * bark, 0.4 * bark, 0.2 * bark],
      'trunk', a0 + (a1 - a0) * h / 1.9, [p[0], 0, p[2]]);
  }

  // --- needles: whorls of drooping branches, dense at the tips
  [a0, a1] = win('needles');
  const tips = [];
  for (let i = 0; i < 24; i++) {
    const y = Y0 + (Y1 - Y0 - 0.05) * i / 24, R = envelope(y);
    const nb = Math.round(7 + 12 * R), t0 = a0 + (a1 - a0) * i / 24;
    for (let b = 0; b < nb; b++) {
      const a = TAU * b / nb + i * 0.618 * TAU + 0.12 * rng.normal();
      const L = R * (0.82 + 0.24 * rng()), n = Math.round(90 + 360 * L);
      const d = [Math.cos(a), 0, Math.sin(a)], side = [-d[2], 0, d[0]];
      for (let k = 0; k < n; k++) {
        const s = rng() ** 0.65, spread = (0.035 + 0.11 * s) * rng.normal();
        const yy = y + 0.07 * s * L - 0.22 * (s * L) ** 2 + 0.03 * rng.normal();
        const p = [d[0] * s * L + side[0] * spread, yy, d[2] * s * L + side[2] * spread];
        const nrm = [d[0] * 0.75 + 0.3 * rng.normal(), 0.55 + 0.3 * rng.normal(), d[2] * 0.75 + 0.3 * rng.normal()];
        const tone = (0.35 + 0.65 * s ** 1.3) * (0.75 + 0.35 * rng());
        const col = [0.12 + 0.1 * tone + 0.04 * rng(), 0.3 + 0.42 * tone, 0.14 + 0.12 * tone];
        q.add(p, nrm, col, 'needle', t0 + 0.3 * s, [0, y, 0]);
      }
      tips.push([d[0], d[2], y, L]);
    }
  }

  // --- snow settles on the branches
  [a0, a1] = win('snow');
  for (const [dx, dz, y, L] of tips) {
    for (let k = 0; k < 7; k++) {
      const f = 0.5 + 0.5 * rng(), j = () => 0.03 * rng.normal();
      const yy = y + 0.07 * f * L - 0.22 * (f * L) ** 2 + 0.035;
      q.add([dx * f * L + j(), yy + j(), dz * f * L + j()], [0, 1, 0],
        [0.9, 0.94, 1], 'snow', a0 + (a1 - a0) * rng());
    }
  }

  // --- garland: a gold spiral that swags between the turns
  [a0, a1] = win('garland');
  for (let i = 0; i < 3000; i++) {
    const u = i / 3000, a = TAU * 3.6 * u;
    const y = Y0 + 0.1 + (Y1 - Y0 - 0.45) * u - 0.07 * Math.abs(Math.sin(a * 2.5));
    const r = envelope(y) * 0.98 + 0.03, w = 0.012 * rng.normal();
    q.add([r * Math.cos(a), y + w, r * Math.sin(a)], [Math.cos(a), 0.4, Math.sin(a)],
      [1, 0.76, 0.28], 'garland', a0 + (a1 - a0) * u);
  }

  // --- ornaments: shiny balls in red, gold and silver
  [a0, a1] = win('ornaments');
  const ball = fib(110);
  const paint = [[0.86, 0.1, 0.1], [0.95, 0.7, 0.22], [0.8, 0.07, 0.09], [0.9, 0.14, 0.12]];
  for (let i = 0; i < 26; i++) {
    const y = Y0 + 0.08 + (Y1 - Y0 - 0.5) * (1 - Math.sqrt(1 - (i + rng()) / 26));
    const a = i * 2.4 + rng(), r = envelope(y) * 0.95, size = 0.075 + 0.035 * rng();
    const c = [r * Math.cos(a), y - 0.05, r * Math.sin(a)], t0 = a0 + (a1 - a0) * i / 26;
    for (const v of ball) {
      q.add(c.map((x, j) => x + v[j] * size), v, paint[i % 4], 'ball', t0, c);
    }
  }

  // --- lights: 170 warm bulbs that twinkle
  [a0, a1] = win('lights');
  const bulb = [[1, 0.8, 0.38], [1, 0.88, 0.55], [1, 0.7, 0.3], [1, 0.94, 0.7]];
  for (let i = 0; i < 170; i++) {
    const y = Y0 + 0.04 + (Y1 - Y0 - 0.2) * (1 - Math.sqrt(1 - (i + rng()) / 170));
    const a = i * 2.39996 + 0.6 * rng(), r = envelope(y) * (0.9 + 0.12 * rng()) + 0.02;
    const k = i % 4;
    q.add([r * Math.cos(a), y, r * Math.sin(a)], [Math.cos(a), 0.3, Math.sin(a)],
      bulb[k], 'light', a0 + (a1 - a0) * i / 170);
  }

  // --- star on top: a faceted 3D star with light rays
  [a0, a1] = win('star');
  const top = [0, Y1 + 0.12, 0], ro = 0.16, ri = 0.066, apex = [0, top[1], 0.05];
  const vtx = k => {
    const a = Math.PI / 2 + k * TAU / 10, r = k % 2 ? ri : ro;
    return [r * Math.cos(a), top[1] + r * Math.sin(a), 0];
  };
  for (let k = 0; k < 10; k++) {
    const e1 = vtx(k).map((v, j) => v - apex[j]), e2 = vtx(k + 1).map((v, j) => v - apex[j]);
    const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    if (n[2] < 0) n.forEach((v, j) => { n[j] = -v; });
    for (let i = 0; i < 260; i++) {
      let u = rng(), v = rng();
      if (u + v > 1) { u = 1 - u; v = 1 - v; }
      q.add(apex.map((c, j) => c + e1[j] * u + e2[j] * v), n, [1, 0.8, 0.3], 'star', a0, top);
    }
  }
  for (let j = 0; j < 8; j++) {
    const a = j * TAU / 8, len = j % 2 ? 0.16 : j === 2 ? 0.44 : j === 6 ? 0.1 : 0.32;
    for (let i = 0; i < 80; i++) {
      const r = 0.12 + len * i / 80;
      q.add([r * Math.cos(a), top[1] + r * Math.sin(a), 0.06], [0, 0, 1], [1, 0.88, 0.5],
        'ray' + '-/|\\'[j % 4], a0 + (a1 - a0) * i / 80);
    }
  }

  // --- gifts under the tree
  [a0, a1] = win('gifts');
  const red = [0.78, 0.07, 0.1], gold = [0.95, 0.78, 0.3], blue = [0.12, 0.25, 0.8];
  const boxes = [[0.62, 0.78, 0.3, 0.26, red, gold], [-0.82, 0.6, 0.26, 0.32, blue, gold],
    [1.0, -0.25, 0.24, 0.22, gold, red], [-0.18, 1.02, 0.22, 0.18, [0.9, 0.9, 0.95], red],
    [-0.98, -0.42, 0.28, 0.26, red, [0.95, 0.95, 1]], [0.2, -1.0, 0.26, 0.22, [0.1, 0.5, 0.3], gold]];
  boxes.forEach(([x, z, w, h, col, rib], i) => {
    const t0 = a0 + (a1 - a0) * i / boxes.length;
    for (let k = 0; k < 3200; k++) {
      const f = Math.floor(rng() * 5), u = rng() - 0.5, v = rng();
      const c = Math.cos(f * TAU / 4), s = Math.sin(f * TAU / 4);
      const p = f === 4 ? [x + u * w, h, z + (v - 0.5) * w]
        : [x + c * w / 2 - s * u * w, v * h, z + s * w / 2 + c * u * w];
      const tie = Math.abs(p[0] - x) < w * 0.09 || Math.abs(p[2] - z) < w * 0.09;
      q.add(p, f === 4 ? [0, 1, 0] : [c, 0, s], tie ? rib : col, 'gift', t0, [x, 0, z]);
    }
  });
}

function envelope(y) {
  const f = Math.min(1, Math.max(0, (y - Y0) / (Y1 - Y0)));
  return 0.03 + 0.86 * (1 - f) ** 1.08;
}

function fib(n) {
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y);
    const th = Math.PI * (3 - Math.sqrt(5)) * i;
    return [r * Math.cos(th), y, r * Math.sin(th)];
  });
}

class Parts {
  constructor() { this.all = []; }
  add(p, n, col, kind, t0, anchor = p) {
    const l = Math.hypot(...n) || 1;
    this.all.push({ p, n: n.map(v => v / l), col, kind, t0, anchor });
  }
}

function makeRng(seed) {
  let s = seed;
  const rng = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  rng.normal = () => Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(TAU * rng());
  return rng;
}

window.TREE_SOURCE = "// cay_thong_cho_quynh.js  ·  cây thông Noel ASCII gửi bé Quỳnh\nconst TAU = Math.PI * 2, Y0 = 0.3, Y1 = 2.62;\n\nfunction build(q, win, rng) {\n  // --- trunk\n  let [a0, a1] = win('trunk');\n  for (let i = 0; i < 3400; i++) {\n    const h = rng() * 1.9, a = rng() * TAU, rad = 0.16 - 0.08 * h / 1.9;\n    const bark = 0.7 + 0.3 * Math.sin(h * 90 + a * 3);\n    const p = [rad * Math.cos(a), h, rad * Math.sin(a)];\n    q.add(p, [Math.cos(a), 0, Math.sin(a)], [0.66 * bark, 0.4 * bark, 0.2 * bark],\n      'trunk', a0 + (a1 - a0) * h / 1.9, [p[0], 0, p[2]]);\n  }\n\n  // --- needles: whorls of drooping branches, dense at the tips\n  [a0, a1] = win('needles');\n  const tips = [];\n  for (let i = 0; i < 24; i++) {\n    const y = Y0 + (Y1 - Y0 - 0.05) * i / 24, R = envelope(y);\n    const nb = Math.round(7 + 12 * R), t0 = a0 + (a1 - a0) * i / 24;\n    for (let b = 0; b < nb; b++) {\n      const a = TAU * b / nb + i * 0.618 * TAU + 0.12 * rng.normal();\n      const L = R * (0.82 + 0.24 * rng()), n = Math.round(90 + 360 * L);\n      const d = [Math.cos(a), 0, Math.sin(a)], side = [-d[2], 0, d[0]];\n      for (let k = 0; k < n; k++) {\n        const s = rng() ** 0.65, spread = (0.035 + 0.11 * s) * rng.normal();\n        const yy = y + 0.07 * s * L - 0.22 * (s * L) ** 2 + 0.03 * rng.normal();\n        const p = [d[0] * s * L + side[0] * spread, yy, d[2] * s * L + side[2] * spread];\n        const nrm = [d[0] * 0.75 + 0.3 * rng.normal(), 0.55 + 0.3 * rng.normal(), d[2] * 0.75 + 0.3 * rng.normal()];\n        const tone = (0.35 + 0.65 * s ** 1.3) * (0.75 + 0.35 * rng());\n        const col = [0.12 + 0.1 * tone + 0.04 * rng(), 0.3 + 0.42 * tone, 0.14 + 0.12 * tone];\n        q.add(p, nrm, col, 'needle', t0 + 0.3 * s, [0, y, 0]);\n      }\n      tips.push([d[0], d[2], y, L]);\n    }\n  }\n\n  // --- snow settles on the branches\n  [a0, a1] = win('snow');\n  for (const [dx, dz, y, L] of tips) {\n    for (let k = 0; k < 7; k++) {\n      const f = 0.5 + 0.5 * rng(), j = () => 0.03 * rng.normal();\n      const yy = y + 0.07 * f * L - 0.22 * (f * L) ** 2 + 0.035;\n      q.add([dx * f * L + j(), yy + j(), dz * f * L + j()], [0, 1, 0],\n        [0.9, 0.94, 1], 'snow', a0 + (a1 - a0) * rng());\n    }\n  }\n\n  // --- garland: a gold spiral that swags between the turns\n  [a0, a1] = win('garland');\n  for (let i = 0; i < 3000; i++) {\n    const u = i / 3000, a = TAU * 3.6 * u;\n    const y = Y0 + 0.1 + (Y1 - Y0 - 0.45) * u - 0.07 * Math.abs(Math.sin(a * 2.5));\n    const r = envelope(y) * 0.98 + 0.03, w = 0.012 * rng.normal();\n    q.add([r * Math.cos(a), y + w, r * Math.sin(a)], [Math.cos(a), 0.4, Math.sin(a)],\n      [1, 0.76, 0.28], 'garland', a0 + (a1 - a0) * u);\n  }\n\n  // --- ornaments: shiny balls in red, gold and silver\n  [a0, a1] = win('ornaments');\n  const ball = fib(110);\n  const paint = [[0.86, 0.1, 0.1], [0.95, 0.7, 0.22], [0.8, 0.07, 0.09], [0.9, 0.14, 0.12]];\n  for (let i = 0; i < 26; i++) {\n    const y = Y0 + 0.08 + (Y1 - Y0 - 0.5) * (1 - Math.sqrt(1 - (i + rng()) / 26));\n    const a = i * 2.4 + rng(), r = envelope(y) * 0.95, size = 0.075 + 0.035 * rng();\n    const c = [r * Math.cos(a), y - 0.05, r * Math.sin(a)], t0 = a0 + (a1 - a0) * i / 26;\n    for (const v of ball) {\n      q.add(c.map((x, j) => x + v[j] * size), v, paint[i % 4], 'ball', t0, c);\n    }\n  }\n\n  // --- lights: 170 warm bulbs that twinkle\n  [a0, a1] = win('lights');\n  const bulb = [[1, 0.8, 0.38], [1, 0.88, 0.55], [1, 0.7, 0.3], [1, 0.94, 0.7]];\n  for (let i = 0; i < 170; i++) {\n    const y = Y0 + 0.04 + (Y1 - Y0 - 0.2) * (1 - Math.sqrt(1 - (i + rng()) / 170));\n    const a = i * 2.39996 + 0.6 * rng(), r = envelope(y) * (0.9 + 0.12 * rng()) + 0.02;\n    const k = i % 4;\n    q.add([r * Math.cos(a), y, r * Math.sin(a)], [Math.cos(a), 0.3, Math.sin(a)],\n      bulb[k], 'light', a0 + (a1 - a0) * i / 170);\n  }\n\n  // --- star on top: a faceted 3D star with light rays\n  [a0, a1] = win('star');\n  const top = [0, Y1 + 0.12, 0], ro = 0.16, ri = 0.066, apex = [0, top[1], 0.05];\n  const vtx = k => {\n    const a = Math.PI / 2 + k * TAU / 10, r = k % 2 ? ri : ro;\n    return [r * Math.cos(a), top[1] + r * Math.sin(a), 0];\n  };\n  for (let k = 0; k < 10; k++) {\n    const e1 = vtx(k).map((v, j) => v - apex[j]), e2 = vtx(k + 1).map((v, j) => v - apex[j]);\n    const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];\n    if (n[2] < 0) n.forEach((v, j) => { n[j] = -v; });\n    for (let i = 0; i < 260; i++) {\n      let u = rng(), v = rng();\n      if (u + v > 1) { u = 1 - u; v = 1 - v; }\n      q.add(apex.map((c, j) => c + e1[j] * u + e2[j] * v), n, [1, 0.8, 0.3], 'star', a0, top);\n    }\n  }\n  for (let j = 0; j < 8; j++) {\n    const a = j * TAU / 8, len = j % 2 ? 0.16 : j === 2 ? 0.44 : j === 6 ? 0.1 : 0.32;\n    for (let i = 0; i < 80; i++) {\n      const r = 0.12 + len * i / 80;\n      q.add([r * Math.cos(a), top[1] + r * Math.sin(a), 0.06], [0, 0, 1], [1, 0.88, 0.5],\n        'ray' + '-/|\\\\'[j % 4], a0 + (a1 - a0) * i / 80);\n    }\n  }\n\n  // --- gifts under the tree\n  [a0, a1] = win('gifts');\n  const red = [0.78, 0.07, 0.1], gold = [0.95, 0.78, 0.3], blue = [0.12, 0.25, 0.8];\n  const boxes = [[0.62, 0.78, 0.3, 0.26, red, gold], [-0.82, 0.6, 0.26, 0.32, blue, gold],\n    [1.0, -0.25, 0.24, 0.22, gold, red], [-0.18, 1.02, 0.22, 0.18, [0.9, 0.9, 0.95], red],\n    [-0.98, -0.42, 0.28, 0.26, red, [0.95, 0.95, 1]], [0.2, -1.0, 0.26, 0.22, [0.1, 0.5, 0.3], gold]];\n  boxes.forEach(([x, z, w, h, col, rib], i) => {\n    const t0 = a0 + (a1 - a0) * i / boxes.length;\n    for (let k = 0; k < 3200; k++) {\n      const f = Math.floor(rng() * 5), u = rng() - 0.5, v = rng();\n      const c = Math.cos(f * TAU / 4), s = Math.sin(f * TAU / 4);\n      const p = f === 4 ? [x + u * w, h, z + (v - 0.5) * w]\n        : [x + c * w / 2 - s * u * w, v * h, z + s * w / 2 + c * u * w];\n      const tie = Math.abs(p[0] - x) < w * 0.09 || Math.abs(p[2] - z) < w * 0.09;\n      q.add(p, f === 4 ? [0, 1, 0] : [c, 0, s], tie ? rib : col, 'gift', t0, [x, 0, z]);\n    }\n  });\n}\n\nfunction envelope(y) {\n  const f = Math.min(1, Math.max(0, (y - Y0) / (Y1 - Y0)));\n  return 0.03 + 0.86 * (1 - f) ** 1.08;\n}\n\nfunction fib(n) {\n  return Array.from({ length: n }, (_, i) => {\n    const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y);\n    const th = Math.PI * (3 - Math.sqrt(5)) * i;\n    return [r * Math.cos(th), y, r * Math.sin(th)];\n  });\n}\n\nclass Parts {\n  constructor() { this.all = []; }\n  add(p, n, col, kind, t0, anchor = p) {\n    const l = Math.hypot(...n) || 1;\n    this.all.push({ p, n: n.map(v => v / l), col, kind, t0, anchor });\n  }\n}\n\nfunction makeRng(seed) {\n  let s = seed;\n  const rng = () => {\n    s = (s + 0x6d2b79f5) | 0;\n    let t = Math.imul(s ^ (s >>> 15), 1 | s);\n    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;\n    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;\n  };\n  rng.normal = () => Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(TAU * rng());\n  return rng;\n}";
