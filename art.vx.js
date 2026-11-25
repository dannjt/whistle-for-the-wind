// Art source for Whistle for the Wind. Built with vex, then embedded in index.html.
// Light comes from the bow (top).
const LIGHT = 0;
pal({
  k: "#05090c",
  d: "#1c120b", m: "#3b2a1c", n: "#5c452e", l: "#826545", p: "#a88a5e",
  q: "#262f33", r: "#3a4549", t: "#566267",
  s: "#8d8f87", S: "#bcc6c3",
  a: "#0d1f1d", b: "#1f3a35", c: "#34564c", e: "#55776a",
  y: "#d9922e", Y: "#ffd48a", g: "#c9dcc0",
  w: "#10222c", x: "#0a171f", z: "#1c3540", f: "#7f979c", F: "#c3d0d0",
});
ramps("dmnlp");
ramps("qrt");
ramps("abce");
ramps("xwzfF");

const ink = (w) => ({ c: "k", w, light: LIGHT, wobble: 0.4 });

// ---- Boat and serpent: look A ----
pal({
  k: "#05090c",                                                   // outline
  s0: "#081015", s1: "#0e1a21", s2: "#172830", s3: "#2a414a",     // sea
  foam: "#a9bdbd",
  w0: "#1c1613", w1: "#33271f", w2: "#574536", w3: "#8a755c",     // drowned timber
  rail: "#b6a489",
  c0: "#5d6260", c1: "#92958c", c2: "#c3c2b2",                    // old canvas
  g0: "#16302c", g1: "#2c544a", g2: "#47796a", g3: "#79a592",     // serpent hide
  b0: "#8d8a72", b1: "#d6d1b4",                                   // bone
  amber: "#ffb547", red: "#ff4a32",
})

const BOAT_HULL = "M24 3 C31 10 40 22 41 40 C42 56 39 70 34 80 Q24 84 14 80 C9 70 6 56 7 40 C8 22 17 10 24 3 Z"
const BOAT_DECK = "M24 10 C29 16 36 27 36.5 41 C37 55 35 67 31 76 Q24 78.5 17 76 C13 67 11 55 11.5 41 C12 27 19 16 24 10 Z"

sprite("ship", { w: 48, h: 86 },
  // broken water hugging the hull
  curve([24, 1, 14, 11, 6, 27, 4, 46, 6, 64], { stroke: "foam", sw: 1.4, opacity: 0.45 }),
  curve([24, 1, 34, 11, 42, 27, 44, 46, 42, 64], { stroke: "foam", sw: 1.4, opacity: 0.3 }),
  tf({ x: 0, y: 0, },
    path(BOAT_HULL, { fill: "rail", stroke: "k", sw: 2 }),
    clip(path(BOAT_HULL, "k"), rect(27, 0, 24, 86, { fill: "w3" })),
    path(BOAT_DECK, { fill: "w1", stroke: "k", sw: 1 }),
    clip(path(BOAT_DECK, "k"),
      [15, 19.5, 24, 28.5, 33].map((x) => line([x, 8, x, 80], { stroke: "w0", sw: 0.9 })),
      rect(30, 8, 10, 72, { fill: "k", opacity: 0.35 }),
      // thwarts
      [27, 58].map((y) => rect(9, y, 30, 3.6, { fill: "w2", stroke: "k", sw: 0.7 })),
      // stove-in planking
      poly([12, 49, 17, 51, 15, 53, 19, 56, 12, 56], "k")),
    // iron-shod stem and harpoon
    line([24, 17, 24, 3], { stroke: "k", sw: 2.6 }),
    line([24, 17, 24, 3], { stroke: "c2", sw: 1 }),
    poly([24, 0.5, 26.6, 6.5, 24, 5, 21.4, 6.5], { fill: "b1", stroke: "k", sw: 0.8 })),
  tf({ x: 7.2, y: 26, scale: 0.7, origin: [0, 0] },
  // sail shadow, then the torn square sail bellied toward the bow
  path("M4 49 Q24 36 46 49 L42 50 L36 46 L31 49 L24 44 L17 49 L10 47 Z", { fill: "k", opacity: 0.45 }),
  path("M2 44 C5 32 13 25 24 25 C35 25 43 32 46 44 L42 42 L40.5 46 L38 39.5 C34 36 30 35 27 35.5 L26 39 L23 35.5 C18 35.5 14 37 11 40 L9 47 L6.5 42 L4 45 Z",
    { fill: "c1", stroke: "k", sw: 1.2 }),
  path("M5 39.5 C9 31 15 27 23 26.8 C16 30 12 34 10 39 L7.5 40 Z", { fill: "c2" }),
  path("M33 28 C39 31 43 37 45 42.5 L42 41 L40.8 43.5 C39 37 37 32 33 28 Z", { fill: "c0" }),
  [14, 34].map((x) => curve([x, 37, x + (x < 24 ? 1 : -1), 31, 24 + (x - 24) * 0.5, 26.5], { stroke: "c0", sw: 0.9 })),
  curve([8, 37, 15, 31.5, 24, 30, 33, 31.5, 40, 37], { stroke: "c0", sw: 0.7, dash: [2, 1.6] }),
  poly([27, 27.5, 32, 29.5, 30, 31, 33, 34.5, 29, 33.5, 27.5, 35, 27, 31], { fill: "w0", stroke: "k", sw: 0.5 }),   // rips
  poly([12, 33, 15.5, 34, 13, 36.5], "w0"),
  // yard and mast
  line([3, 43, 24, 40.5, 45, 43], { stroke: "k", sw: 3.6 }),
  line([3, 43, 24, 40.5, 45, 43], { stroke: "w2", sw: 1.8 }),
  circle(24, 40.5, 3, { fill: "w3", stroke: "k", sw: 1.2 })),
  // hooded helmsman on the tiller
  line([24, 70, 24, 84], { stroke: "k", sw: 3 }),
  line([24, 70, 24, 84], { stroke: "w3", sw: 1.4 }),
  path("M16.5 71 C17 65 20 63.5 24 63.5 C28 63.5 31 65 31.5 71 L28 69.5 L27 74.5 L24 72.5 L21 75 L20 69.5 Z", { fill: "s3", stroke: "k", sw: 1.1 }),
  path("M24 61.5 C28 64 28 69 24 70 C20 69 20 64 24 61.5 Z", { fill: "s2", stroke: "k", sw: 0.9 }),
  line([18.5, 68, 21, 65.5], { stroke: "c0", sw: 0.9 }),
  // bow lantern: the only warm thing out here
  circle(24, 15, 8, { fill: rad([["#ffb54799", 0], ["#ffb54700", 1]]) }),
  rect(21.8, 12.8, 4.4, 4.4, { fill: "amber", stroke: "k", sw: 1, r: 1 }),
  circle(24, 15, 1, "#fff2c8"))

// ---------------- SERPENT (80 x 160, head down) ----------------
// spine of the animal: u = 0 tail tip, u = 1 neck
const spineX = (u) => 40 + Math.sin(u * Math.PI * 2.6 + 0.55 * Math.PI) * 19 * (1 - Math.pow(u, 4))
const spineY = (u) => 5 + u * 117
const girth = (u) => u < 0.6 ? 0.6 + 9.4 * Math.pow(u / 0.6, 0.8) : 10 - 2.2 * Math.sin((u - 0.6) / 0.4 * Math.PI / 2)
const SEGMENTS = 48
const spineFrame = (u) => {
  const e = 0.002
  const dx = spineX(u + e) - spineX(u - e), dy = spineY(u + e) - spineY(u - e)
  const l = Math.hypot(dx, dy)
  return { x: spineX(u), y: spineY(u), tx: dx / l, ty: dy / l, nx: dy / l, ny: -dx / l }   // n points to +x
}
// a ribbon along the spine between offsets a and b (fractions of girth, -1 left .. 1 right)
const ribbon = (a, b) => {
  const L = [], R = []
  for (let i = 0; i <= SEGMENTS; i++) {
    const u = i / SEGMENTS, f = spineFrame(u), r = girth(u)
    L.push([f.x + f.nx * r * a, f.y + f.ny * r * a])
    R.push([f.x + f.nx * r * b, f.y + f.ny * r * b])
  }
  return L.concat(R.reverse()).flat()
}
const along = (u, side, out = 0) => {
  const f = spineFrame(u), r = girth(u)
  return [f.x + f.nx * (r * side + out), f.y + f.ny * (r * side + out)]
}

// side fins: ragged webbing that sweeps back toward the tail
const fin = (u, s, len) => {
  const p0 = along(u + 0.045, s * 0.8), p1 = along(u - 0.01, s, s * len), p2 = along(u - 0.045, s, s * len * 0.45),
    p3 = along(u - 0.085, s, s * len * 0.75), p4 = along(u - 0.05, s * 0.8)
  return [
    poly([...p0, ...p1, ...p2, ...p3, ...p4], { fill: "g0", stroke: "k", sw: 1.2 }),
    line([...p0, ...p1], { stroke: "g2", sw: 1 }),
    line([...p4, ...p3], { stroke: "g2", sw: 0.8 }),
  ]
}

// dorsal spines, tips raked toward the tail
const spikes = Array.from({ length: 14 }, (_, i) => {
  const u = 0.12 + i * 0.062, f = spineFrame(u), r = girth(u)
  const h = r * 0.95, w = r * 0.3
  const bx = f.x + f.tx * h * 0.35, by = f.y + f.ty * h * 0.35
  const tip = [f.x - f.tx * h * 0.75, f.y - f.ty * h * 0.75]
  return [
    poly([bx, by, f.x + f.nx * w, f.y + f.ny * w, ...tip], { fill: "b0", stroke: "k", sw: 0.8 }),
    poly([bx, by, f.x - f.nx * w, f.y - f.ny * w, ...tip], { fill: "b1", stroke: "k", sw: 0.8 }),
  ]
})

const SERPENT_HEAD = "M31 118 C25 121 23 128 27 133 C31 138 32 146 35 153 Q40 159 45 153 C48 146 49 138 53 133 C57 128 55 121 49 118 Q40 114 31 118 Z"

sprite("serpent", { w: 96, h: 160 },
  tf({ x: 8, y: 0 },
  // the shape of it under the surface, and the water it tears up
  tf({ x: 4, y: 3 }, poly(ribbon(-1.5, 1.5), { fill: "k", opacity: 0.4, blur: 2.5 })),
  [[0.42, -1], [0.62, 1], [0.8, -1], [0.24, 1]].map(([u, s]) =>
    curve([...along(u + 0.07, s, s * 3), ...along(u, s, s * 6), ...along(u - 0.08, s, s * 5)], { stroke: "foam", sw: 1.3, opacity: 0.5 })),
  fin(0.69, -1, 15), fin(0.76, 1, 17), fin(0.43, -1, 12), fin(0.43, 1, 12),
  // tail fluke
  poly([...along(0.09, 0), spineX(0) - 8, 3, spineX(0) - 1, 7, spineX(0) + 3, 0, spineX(0) + 3, 9], { fill: "g1", stroke: "k", sw: 1.2 }),
  // body
  poly(ribbon(-1, 1), { fill: "g1", stroke: "k", sw: 2.4, join: "round" }),
  poly(ribbon(-1, 1), { fill: "g1" }),
  poly(ribbon(-0.82, -0.2), { fill: "g2" }),
  poly(ribbon(0.38, 1), { fill: "g0" }),
  poly(ribbon(-0.84, -0.64), { fill: "g3", opacity: 0.8 }),
  // scale bands
  Array.from({ length: 19 }, (_, i) => {
    const u = 0.14 + i * 0.045
    return curve([...along(u, -0.85), ...along(u + 0.022, 0), ...along(u, 0.85)], { stroke: "k", sw: 0.8, opacity: 0.45 })
  }),
  spikes,
  // frill and horns swept back from the skull
  sym(40,
    poly([31, 121, 12, 112, 20, 122, 11, 124, 21, 128, 15, 134, 28, 132], { fill: "g0", stroke: "k", sw: 1.2 }),
    line([29, 123, 13, 113], { stroke: "g3", sw: 0.9 }),
    line([29, 127, 13, 124], { stroke: "g3", sw: 0.9 }),
    line([29, 130, 17, 133], { stroke: "g3", sw: 0.9 })),
  sym(40, path("M33 125 C28 119 23 112 24 102 C28 111 33 115 38 121 Z", { fill: "b1", stroke: "k", sw: 1.1 })),
  // teeth overhanging the jaw line
  sym(40,
    [[28, 134.5, 21.5, 137], [31, 140, 25.5, 144], [33, 146, 28.5, 151], [35.5, 152, 33, 159]].map(([x, y, tx, ty]) =>
      poly([x + 1, y - 2.5, tx, ty, x + 2, y + 2], { fill: "b1", stroke: "k", sw: 0.8 }))),
  // skull
  path(SERPENT_HEAD, { fill: "g1", stroke: "k", sw: 1.6 }),
  clip(path(SERPENT_HEAD, "k"),
    rect(20, 110, 18, 55, { fill: "g2" }),
    rect(46, 110, 14, 55, { fill: "g0" }),
    // ridge down the snout
    poly([40, 118, 44, 130, 41.5, 150, 40, 154, 38.5, 150, 36, 130], { fill: "g3", opacity: 0.55 }),
    sym(40, curve([30, 119, 34, 128, 33, 134], { stroke: "k", sw: 0.9, opacity: 0.6 }))),
  // brows and eyes
  sym(40,
    circle(32.5, 134, 6, { fill: rad([["#ff4a3288", 0], ["#ff4a3200", 1]]) }),
    poly([29, 132.5, 36.5, 137, 34, 138, 30, 136], { fill: "red", stroke: "k", sw: 0.9 }),
    line([32.5, 134.8, 33, 136.8], { stroke: "#ffe0a0", sw: 0.9 }),
    path("M27 127 L37.5 134.5 L37 137 L28 131.5 Z", { fill: "g0", stroke: "k", sw: 0.8 }),
    ellipse(37.3, 150.5, 1.1, 1.7, { fill: "k" })),
  [124, 131].map((y) => poly([40, y - 5, 42.2, y + 2, 40, y + 4, 37.8, y + 2], { fill: "b1", stroke: "k", sw: 0.8 }))))

// ---- Flotsam and rocks ----
sprite("plank", { w: 40, h: 14 },
  poly([2, 3, 31, 1, 38, 6, 34, 12, 4, 11, 7, 7], { fill: "l", ink: ink(1.2), shade: { light: LIGHT, brush: 0.7 } }),
  line([9, 5, 29, 4], { stroke: "m", sw: 0.8 }),
  line([12, 9, 31, 8], { stroke: "m", sw: 0.8 }),
  circle(11, 7, 1, "k"), circle(29, 6, 1, "k"))

sprite("log", { w: 112, h: 32 },
  rect(6, 5, 96, 22, { fill: "m", r: 8, ink: ink(1.8), shade: { light: LIGHT, brush: 0.8 } }),
  Array.from({ length: 7 }, (_, i) => curve([12 + i * 13, 10 + (i % 3) * 2, 18 + i * 13, 13 + (i % 2) * 3, 24 + i * 13, 11], { stroke: "d", sw: 1.2 })),
  ellipse(101, 16, 7, 11, { fill: "l", ink: ink(1.2) }),
  ellipse(101, 16, 3.5, 6, { fill: "none", stroke: "m", sw: 1 }),
  poly([30, 6, 34, 0, 41, 6], { fill: "m", ink: ink(1) }),
  curve([4, 28, 30, 30, 58, 28, 92, 30, 108, 26], { stroke: "F", sw: 1.4, opacity: 0.7 }))

// The lamp itself is drawn by the game so it can blink.
sprite("lighthouse", { w: 110, h: 100 },
  blob([8, 52, 22, 22, 52, 12, 84, 18, 104, 46, 96, 78, 66, 92, 34, 90, 14, 76], { fill: "none", stroke: "F", sw: 6, opacity: 0.4 }),
  blob([8, 52, 22, 22, 52, 12, 84, 18, 104, 46, 96, 78, 66, 92, 34, 90, 14, 76], { fill: "r", ink: ink(2), shade: { light: LIGHT, brush: 0.8 }, smooth: 0.2 }),
  circle(55, 50, 23, { fill: "s", ink: ink(1.8), shade: { light: LIGHT } }),
  circle(55, 50, 16, { fill: "t", ink: ink(1) }),
  circle(55, 50, 10, { fill: "q", ink: ink(1.2) }),
  radial(8, 55, 50, line([55, 36, 55, 27], { stroke: "q", sw: 1.4 })))

// Three rocks that read differently at a glance: a spire, a split slab, a set of teeth.
// Broken water around a rock.
const surf = (cx, cy, rx, ry, seed) => (f) => {
  const r = f.rng(seed);
  return Array.from({ length: 46 }, (_, i) => {
    const a = i / 46 * Math.PI * 2, k = 0.9 + r() * 0.22;
    return ellipse(cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k, 1 + r() * 3.2, 0.8 + r() * 2,
      { fill: "#c3d0d0", opacity: 0.25 + r() * 0.55 });
  });
};
// A lit face, a shadow face and a pale ridge make each peak stand up.
const peak = (base, tip, split) => {
  const n = base.length / 2, pts = (i) => [base[(i % n) * 2], base[(i % n) * 2 + 1]];
  const lit = [...tip], dim = [...tip];
  for (let i = 0; i <= split; i++) lit.push(...pts(i));
  for (let i = split; i <= n; i++) dim.push(...pts(i));
  return [
    poly(base, { fill: "#3d494e", stroke: "#05090c", sw: 2.2 }),
    poly(lit, { fill: "#8b989a", stroke: "#05090c", sw: 0.8 }),
    poly(dim, { fill: "#232c30", stroke: "#05090c", sw: 0.8 }),
    line([...pts(0), ...tip, ...pts(split)], { stroke: "#d5dedd", sw: 1.2 }),
  ];
};

sprite("rock_a", { w: 80, h: 72 },
  surf(40, 40, 31, 25, 3),
  peak([14, 46, 24, 20, 44, 12, 60, 26, 68, 48, 50, 62, 28, 60], [38, 28], 2),
  peak([46, 50, 56, 36, 68, 44, 66, 58, 52, 60], [58, 46], 2))

sprite("rock_b", { w: 80, h: 72 },
  surf(40, 37, 33, 24, 7),
  peak([8, 36, 18, 18, 36, 14, 38, 32, 34, 54, 16, 52], [22, 30], 2),
  peak([42, 16, 62, 20, 72, 38, 64, 56, 40, 56, 44, 34], [56, 32], 2),
  curve([36, 18, 42, 30, 36, 42, 40, 56], { stroke: "#c3d0d0", sw: 2.6, opacity: 0.7 }),
  [[14, 50], [66, 54], [58, 58]].map(([x, y]) => curve([x, y, x + 3, y + 6, x - 1, y + 11], { stroke: "#2c4a3c", sw: 2.4 })))

sprite("rock_c", { w: 80, h: 72 },
  surf(24, 28, 17, 14, 11), surf(53, 24, 16, 13, 13), surf(42, 52, 22, 15, 17),
  peak([12, 32, 20, 14, 34, 20, 36, 36, 22, 40], [23, 22], 2),
  peak([42, 28, 52, 10, 66, 22, 62, 36, 48, 36], [53, 19], 2),
  peak([24, 56, 34, 38, 48, 40, 62, 56, 46, 66, 32, 66], [41, 47], 2))

// ---- Water ----
// Everything is drawn again on all sides, so the tile repeats with no seam.
const wrapped = (fn) => [-192, 0, 192].flatMap((dx) => [-192, 0, 192].map((dy) => tf({ x: dx, y: dy }, fn())));

const sea = (f) => {
  const r = f.rng(29), deep = [], swells = [], foam = [];
  for (let i = 0; i < 14; i++)
    deep.push(ellipse(r() * 192, r() * 192, 18 + r() * 30, 7 + r() * 10, { fill: i % 3 ? "#0a171f" : "#173039", opacity: 0.35 }));
  // Rows of crescent swells, jittered so no line or column shows.
  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 4; col++) {
      const x = col * 48 + (row % 2) * 24 + r() * 26, y = row * 19.2 + r() * 12;
      const len = 18 + r() * 34, h = 3 + r() * 5;
      swells.push(path(`M${x} ${y + h} Q${x + len * 0.55} ${y - h} ${x + len} ${y + h * 0.7} Q${x + len * 0.55} ${y + h * 0.7} ${x} ${y + h} Z`,
        { fill: "#06121a", opacity: 0.55 + r() * 0.4 }));
      swells.push(curve([x + len * 0.08, y + h * 0.75, x + len * 0.5, y - h * 0.15, x + len * 0.92, y + h * 0.55],
        { stroke: r() < 0.3 ? "#4a6a73" : "#2a4752", sw: 0.7 + r() * 0.9, opacity: 0.55 + r() * 0.4 }));
    }
  }
  // A few ragged whitecaps with spray trailing off them.
  for (const [x, y, len] of [[22, 34, 30], [128, 66, 22], [66, 118, 36], [150, 158, 26]]) {
    foam.push(curve([x, y + 5, x + len * 0.3, y, x + len * 0.65, y + 1, x + len, y + 6], { stroke: "#9fb2b5", sw: 2.2, opacity: 0.75 }));
    for (let j = 0; j < 22; j++) {
      const t = r();
      foam.push(ellipse(x + t * len, y + 2 + Math.abs(t - 0.5) * 6 + r() * 7, 0.5 + r() * 2.1, 0.4 + r() * 1.1,
        { fill: j % 4 ? "#7f979c" : "#c3d0d0", opacity: 0.25 + r() * 0.5 }));
    }
  }
  for (let i = 0; i < 40; i++) foam.push(circle(r() * 192, r() * 192, 0.3 + r() * 0.6, { fill: "#9fb2b5", opacity: 0.2 + r() * 0.35 }));
  return [...deep, ...swells, ...foam];
};

// The random generator restarts for each copy, so all nine copies match.
sprite("water", { w: 192, h: 192 }, (f) => wrapped(() => sea(f)))

// The big wave: a heavy crest rolling toward the ship.
sprite("bigwave", { w: 200, h: 60 },
  blob([4, 28, 30, 12, 70, 6, 110, 4, 150, 8, 180, 16, 196, 30, 160, 28, 100, 24, 40, 28], { fill: "z", opacity: 0.95 }),
  blob([6, 30, 40, 24, 100, 20, 160, 24, 194, 32, 170, 46, 150, 38, 128, 52, 108, 40, 84, 54, 62, 40, 40, 50, 24, 38], { fill: "f", opacity: 0.85 }),
  blob([14, 30, 50, 21, 100, 17, 150, 21, 186, 31, 152, 34, 132, 42, 110, 31, 86, 41, 66, 30, 44, 38, 30, 31], { fill: "F" }),
  curve([8, 26, 50, 14, 100, 10, 150, 14, 192, 28], { stroke: "S", sw: 2.5 }),
  [[36, 54], [74, 58], [98, 52], [122, 57], [156, 50], [60, 52], [172, 44]].map(([x, y]) => circle(x, y, 1.8, { fill: "F", opacity: 0.8 })))

sheet("art", ["ship", "serpent", "plank", "log", "rock_a", "rock_b", "rock_c", "lighthouse", "bigwave"], { pad: 8, scale: 3 })
scene("sea_preview", { w: 384, h: 192, bg: "w" }, stamp("water", 0, 0), stamp("water", 192, 0))
