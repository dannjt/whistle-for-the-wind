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

// Solid, warm grey and tall, with a hard shadow. No foam, so they cannot pass for whitecaps.
const stone = (base, tip, split) => {
  const n = base.length / 2, pt = (i) => [base[(i % n) * 2], base[(i % n) * 2 + 1]];
  const lit = [...tip], dim = [...tip];
  for (let i = 0; i <= split; i++) lit.push(...pt(i));
  for (let i = split; i <= n; i++) dim.push(...pt(i));
  return [
    tf({ x: 7, y: 8 }, poly(base, { fill: "#03070a", opacity: 0.85 })),
    poly(base, { fill: "#6a6259", stroke: "#05090c", sw: 2.6 }),
    poly(lit, { fill: "#b0a492", stroke: "#05090c", sw: 0.9 }),
    poly(dim, { fill: "#4a423a", stroke: "#05090c", sw: 0.9 }),
    line([...pt(0), ...tip, ...pt(split)], { stroke: "#e2d8c6", sw: 1.4 }),
  ];
};

sprite("rock_a", { w: 80, h: 72 },
  stone([10, 46, 20, 18, 42, 8, 60, 24, 70, 50, 48, 64, 24, 60], [36, 26], 2),
  stone([48, 52, 58, 40, 70, 46, 66, 60, 52, 62], [58, 49], 2))

sprite("rock_b", { w: 80, h: 72 },
  stone([6, 36, 16, 18, 34, 14, 38, 34, 32, 56, 14, 52], [22, 30], 2),
  stone([42, 18, 60, 16, 72, 36, 66, 56, 40, 58, 44, 38], [56, 32], 2))

sprite("rock_c", { w: 80, h: 72 },
  stone([8, 34, 18, 10, 32, 20, 36, 38, 20, 42], [21, 20], 2),
  stone([40, 28, 50, 6, 68, 20, 62, 38, 46, 36], [52, 18], 2),
  stone([22, 56, 34, 36, 48, 40, 62, 56, 46, 68, 30, 66], [40, 47], 2))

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
  for (const [x, y, len] of [[22, 34, 22], [112, 128, 24]]) {
    foam.push(curve([x, y + 5, x + len * 0.3, y, x + len * 0.65, y + 1, x + len, y + 6], { stroke: "#5f7c84", sw: 1.4, opacity: 0.6 }));
    for (let j = 0; j < 22; j++) {
      const t = r();
      foam.push(ellipse(x + t * len, y + 2 + Math.abs(t - 0.5) * 6 + r() * 7, 0.5 + r() * 2.1, 0.4 + r() * 1.1,
        { fill: j % 4 ? "#7f979c" : "#c3d0d0", opacity: 0.15 + r() * 0.25 }));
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

// ---- Version 2 ----
const K = "#05090c";
const edge = (fill, sw = 1.8) => ({ fill, stroke: K, sw });
const drop = (pts, dx = 6, dy = 7) => tf({ x: dx, y: dy }, poly(pts, { fill: K, opacity: 0.7 }));
const board = (x, y, len, rot, fill = "#6a4c2f") => tf({ x, y, rot, origin: [0, 0] },
  poly([0, 0, len - 4, -1, len, 3, len - 3, 7, 2, 6, 4, 3], edge(fill, 1.2)),
  line([5, 3, len - 7, 3], { stroke: "#2a1a0e", sw: 0.8 }));

// The big wave: a tall lit face with claws of foam curling over its front edge.
anim("roller", { w: 200, h: 96, frames: 6, fps: 10 }, (f) => {
  const p = f.i / f.n * Math.PI * 2, r = f.rng(5);
  const lipY = (x) => 46 + Math.sin((x - 4) / 192 * Math.PI) * 20 + Math.sin(p + x * 0.05) * 3;
  const taper = (x) => 0.08 + 0.92 * Math.pow(Math.sin((x - 4) / 192 * Math.PI), 0.45);
  const edgeAt = (dy) => Array.from({ length: 13 }, (_, i) => { const x = 4 + i * 16; return [x, lipY(x) + dy * (i === 0 || i === 12 ? 0.08 : taper(x))]; });
  const band = (top, bottom) => [...edgeAt(top), ...edgeAt(bottom).reverse()].flat();
  return [
    // shadow thrown ahead of the wall
    blob(band(4, 22), { fill: K, opacity: 0.6, smooth: 0.5 }),
    // back of the swell, then the lit face rising to the lip
    blob([4, 46, 34, 14, 100, 2, 166, 14, 196, 46, 150, 48, 100, 44, 50, 48], { fill: "#143a43", smooth: 0.8 }),
    blob(band(-28, 0), { fill: "#2e6b70", smooth: 0.6 }),
    blob(band(-16, 0), { fill: "#5d9d9c", smooth: 0.6 }),
    Array.from({ length: 11 }, (_, i) => {
      const x = 22 + i * 15.6;
      return curve([x, lipY(x) - 24, x + 3, lipY(x) - 12, x + 1, lipY(x) - 3], { stroke: "#a9d6d2", sw: 1.3, opacity: 0.7 });
    }),
    // thick white lip
    blob(band(-6, 5), { fill: "#f2f9f8", stroke: K, sw: 1.4, smooth: 0.6 }),
    // claws of foam hooking down and back
    Array.from({ length: 9 }, (_, i) => {
      const x = 20 + i * 20, y = lipY(x) + 2 * taper(x), curl = Math.sin(p + i * 1.4);
      const len = (12 + curl * 4) * taper(x);
      return blob([x - 8, y, x + 7, y - 1, x + 9, y + len * 0.7, x + 3, y + len, x - 2, y + len * 0.8, x + 3, y + len * 0.55, x - 1, y + len * 0.3],
        { fill: "#f2f9f8", stroke: K, sw: 1, smooth: 0.8 });
    }),
    Array.from({ length: 60 }, () => {
      const x = 12 + r() * 176, y = lipY(x) - 7 + r() * 10;
      return circle(x + Math.sin(p + x) * 2, y, 0.8 + r() * 2.2, { fill: "#ffffff", opacity: 0.5 + r() * 0.5 });
    }),
    // spray
    Array.from({ length: 26 }, () => {
      const x = 14 + r() * 172, t = (r() + f.i / f.n) % 1;
      return circle(x, lipY(x) + 12 + t * 18, 2 * (1 - t) + 0.4, { fill: "#d7e4e2", opacity: 1 - t });
    }),
  ];
})

// Half a ship, ribs showing, mast snapped across it.
const HULL_V2 = [10, 52, 26, 20, 62, 10, 104, 16, 128, 34, 116, 46, 130, 58, 112, 72, 70, 80, 32, 74];
sprite("wreck", { w: 140, h: 92 },
  drop(HULL_V2),
  poly(HULL_V2, edge("#4a3320", 2.6)),
  clip(poly(HULL_V2, K),
    ellipse(66, 46, 48, 24, { fill: "#150d07" }),
    Array.from({ length: 7 }, (_, i) => curve([26 + i * 15, 16, 34 + i * 15, 46, 26 + i * 15, 78], { stroke: "#8a6a45", sw: 3.5 })),
    line([14, 52, 124, 40], { stroke: "#6f5234", sw: 4 })),
  line([20, 70, 108, 8], { stroke: K, sw: 8 }),
  line([20, 70, 108, 8], { stroke: "#9a7a52", sw: 4.5 }),
  blob([70, 30, 96, 14, 122, 12, 112, 24, 120, 30, 100, 34, 104, 46, 84, 38], { fill: "#a9a795", stroke: K, sw: 1.2, smooth: 0.3 }),
  board(4, 20, 30, 25), board(96, 74, 34, -14))

sprite("wreckage", { w: 92, h: 56 },
  drop([8, 16, 50, 6, 82, 22, 72, 46, 30, 50, 6, 36]),
  board(8, 14, 54, 14), board(22, 40, 60, -22, "#7d5a38"), board(6, 30, 40, -8), board(46, 12, 42, 38, "#57402a"),
  rect(30, 18, 24, 22, edge("#8a6a45", 2)),
  line([30, 18, 54, 40], { stroke: "#3b2a18", sw: 2.4 }), line([54, 18, 30, 40], { stroke: "#3b2a18", sw: 2.4 }))

// A torn, buckled sheet with a bent girder through it.
const PLATE = [4, 30, 12, 26, 10, 14, 24, 12, 28, 4, 38, 14, 56, 8, 54, 20, 66, 24, 56, 34, 64, 48, 50, 46, 48, 58, 36, 48, 22, 56, 20, 44, 6, 44, 14, 36];
sprite("scrap", { w: 76, h: 70 },
  tf({ x: 6, y: 8 }, poly(PLATE, { fill: K, opacity: 0.7 })),
  poly(PLATE, { fill: "#7c4128", stroke: K, sw: 2.2 }),
  clip(poly(PLATE, K),
    // buckled corrugations: a light and a dark line side by side
    Array.from({ length: 7 }, (_, i) => [
      curve([2 + i * 11, 4, 8 + i * 11, 26, 0 + i * 11, 44, 8 + i * 11, 62], { stroke: "#b8704a", sw: 3 }),
      curve([6 + i * 11, 4, 12 + i * 11, 26, 4 + i * 11, 44, 12 + i * 11, 62], { stroke: "#40201a", sw: 2.4 }),
    ]),
    (f) => { const r = f.rng(9); return Array.from({ length: 46 }, () =>
      circle(4 + r() * 62, 4 + r() * 56, 0.6 + r() * 3, { fill: r() < 0.5 ? "#c8875a" : "#2f1712", opacity: 0.35 + r() * 0.4 })); }),
  // a hole ripped through
  blob([28, 26, 36, 22, 40, 30, 46, 32, 36, 38, 32, 34, 24, 34], { fill: "#0a0605", stroke: "#d9a577", sw: 1, smooth: 0.3 }),
  // bent girder
  line([2, 60, 30, 40, 44, 24, 72, 14], { stroke: K, sw: 7 }),
  line([2, 60, 30, 40, 44, 24, 72, 14], { stroke: "#69706c", sw: 4 }),
  line([3, 59, 30, 39, 44, 23, 71, 13], { stroke: "#b9c0ba", sw: 1.2 }),
  [[10, 54], [22, 46], [52, 21], [64, 17]].map(([x, y]) => circle(x, y, 1.5, { fill: "#23282a" })),
  curve([54, 40, 66, 50, 62, 62, 70, 66], { stroke: "#8b918c", sw: 1.4 }))

// A drum on its side, banded, with a painted warning stripe.
sprite("drum", { w: 48, h: 52 },
  drop([10, 6, 36, 6, 36, 44, 10, 44]),
  rect(9, 6, 28, 40, { fill: "#5f6b6a", stroke: K, sw: 2.4, r: 7 }),
  rect(13, 8, 7, 36, { fill: "#95a19d", r: 3 }),
  rect(9, 20, 28, 12, { fill: "#8d9440", stroke: K, sw: 1 }),
  [0, 1, 2].map((i) => poly([12 + i * 9, 32, 17 + i * 9, 20, 21 + i * 9, 20, 16 + i * 9, 32], K)),
  [13, 39].map((y) => line([8, y, 38, y], { stroke: "#252b2b", sw: 3 })),
  circle(23, 10, 2.4, edge("#2f3635", 1)))

sprite("spill", { w: 130, h: 96 },
  blob([10, 48, 24, 20, 56, 14, 84, 6, 112, 24, 122, 52, 100, 62, 108, 84, 70, 88, 44, 76, 18, 82], { fill: "#6f7a2c", opacity: 0.55 }),
  blob([26, 48, 40, 30, 70, 28, 100, 38, 96, 58, 74, 70, 46, 62], { fill: "#929c3c", opacity: 0.5 }),
  curve([32, 46, 52, 36, 74, 46, 90, 40], { stroke: "#c3cb6a", sw: 2, opacity: 0.8 }),
  curve([40, 62, 60, 56, 78, 62], { stroke: "#c3cb6a", sw: 1.6, opacity: 0.6 }),
  [[34, 34, 3], [88, 52, 4], [64, 74, 2.5], [20, 60, 2], [106, 40, 2.5]].map(([x, y, r]) =>
    circle(x, y, r, { fill: "none", stroke: "#c3cb6a", sw: 1.2 })))

const ICE = [8, 66, 12, 50, 8, 38, 22, 32, 28, 18, 40, 24, 50, 6, 60, 18, 66, 16, 72, 32, 88, 22, 96, 40, 108, 54, 100, 66, 106, 76, 88, 86, 74, 84, 60, 96, 42, 88, 24, 90, 20, 76];
const ice = (pts, fill) => poly(pts, { fill, stroke: "#5f8794", sw: 0.8 });
sprite("iceberg", { w: 124, h: 112 },
  // the bulk under the water, wider than what shows
  tf({ x: 6, y: 6 }, blob([-2, 62, 14, 24, 52, -2, 94, 16, 116, 56, 102, 92, 62, 106, 16, 96], { fill: "#2f6270", opacity: 0.5, smooth: 0.8 })),
  tf({ x: 6, y: 6 },
    poly(ICE, { fill: "#9dbdc6", stroke: K, sw: 2.2 }),
    clip(poly(ICE, K),
      ice([8, 38, 28, 18, 40, 40, 30, 58, 12, 50], "#dfecef"),
      ice([28, 18, 50, 6, 56, 30, 40, 40], "#f6fbfc"),
      ice([50, 6, 72, 32, 66, 48, 56, 30], "#b9d3da"),
      ice([40, 40, 56, 30, 66, 48, 58, 62, 44, 58], "#ecf5f6"),
      ice([72, 32, 88, 22, 96, 40, 82, 52, 66, 48], "#e3eff2"),
      ice([96, 40, 108, 54, 100, 66, 82, 52], "#7ea1ad"),
      ice([30, 58, 44, 58, 48, 76, 30, 80, 20, 76], "#c4dbe1"),
      ice([58, 62, 82, 52, 100, 66, 88, 86, 68, 74], "#8cadb8"),
      ice([48, 76, 58, 62, 68, 74, 60, 96, 42, 88], "#6a909d"),
      curve([44, 24, 52, 40, 46, 52, 56, 66, 52, 80], { stroke: "#4f7886", sw: 1.4 }),
      curve([72, 40, 80, 56, 76, 70], { stroke: "#4f7886", sw: 1 }),
      (f) => { const r = f.rng(21); return Array.from({ length: 70 }, () =>
        circle(8 + r() * 100, 8 + r() * 86, 0.4 + r() * 1.3, { fill: r() < 0.6 ? "#ffffff" : "#5f8794", opacity: 0.3 + r() * 0.5 })); })),
  // broken bits drifting off
  poly([6, 96, 14, 92, 18, 100, 9, 104], { fill: "#cfe2e7", stroke: K, sw: 1.2 }),
  poly([110, 94, 118, 90, 121, 99, 113, 101], { fill: "#b5cfd6", stroke: K, sw: 1.2 }))

// Bell buoy: an iron cage with the bell hung inside.
sprite("buoy", { w: 48, h: 56 },
  ellipse(26, 38, 20, 15, { fill: K, opacity: 0.7 }),
  ellipse(23, 34, 19, 15, edge("#7a3b2a", 2.4)),
  ellipse(23, 31, 13, 9, edge("#9c5038", 1)),
  [8, 38, 23].map((x) => line([x, 32, 23, 6], { stroke: "#2b3133", sw: 2.6 })),
  circle(23, 20, 7, edge("#a99a62", 1.8)), circle(21, 18, 2, "#e4d79a"), circle(23, 26, 2.2, "#3d3722"),
  circle(23, 6, 3, edge("#566063", 1.2)))

// A soft halo, so it reads as a light in the water.
sprite("jelly", { w: 72, h: 80 },
  circle(36, 28, 34, { fill: rad([["#9ff0d866", 0], ["#9ff0d822", 0.55], ["#9ff0d800", 1]]) }),
  tf({ x: 14, y: 12 },
    blob([6, 20, 12, 6, 22, 2, 32, 6, 38, 20, 30, 26, 22, 23, 14, 26], { fill: "#a9ead8", opacity: 0.7 }),
    ellipse(22, 13, 8, 6, { fill: "#f0fff9", opacity: 0.85 }),
    [12, 17, 22, 27, 32].map((x, i) => curve([x, 24, x + (i % 2 ? 5 : -5), 34, x + (i % 2 ? -4 : 4), 44, x, 53],
      { stroke: "#a9ead8", sw: 1.4, opacity: 0.6 }))))

// The serpent seen through the water, before it surfaces.
const shadowSpine = [44, 6, 62, 24, 48, 46, 28, 68, 40, 92, 58, 112, 48, 134];
sprite("shadow", { w: 96, h: 160 },
  [[26, 0.22], [18, 0.3], [11, 0.4]].map(([w, o]) =>
    curve(shadowSpine, { stroke: K, sw: w, opacity: o })),
  blob([34, 122, 48, 116, 62, 122, 64, 138, 54, 156, 42, 156, 32, 138], { fill: K, opacity: 0.6 }),
  [[40, 40], [34, 84]].map(([x, y]) => poly([x, y, x - 22, y + 4, x - 4, y + 14], { fill: K, opacity: 0.35 })))

// The wave breaking over the boat: a wall of water that rolls down it and tears apart.
anim("crash", { w: 200, h: 160, frames: 6, fps: 10 }, (f) => {
  const u = f.i / (f.n - 1), r = f.rng(31);
  const front = 62 + 66 * Math.sqrt(u), fade = 1 - u * 0.72;
  const arch = (x) => Math.sin((x - 14) / 172 * Math.PI);          // middle leads the edges
  const lip = (x) => front + arch(x) * 14 + Math.sin(x * 0.19 + u * 5) * 4;
  const xs = Array.from({ length: 12 }, (_, i) => 14 + i * 15.6);
  const sheet = (top, bottom) => [...xs.map((x) => [x, lip(x) - top * (0.25 + arch(x))]),
    ...[...xs].reverse().map((x) => [x, lip(x) + bottom])].flat();
  return [
    blob(sheet(42 - u * 16, 0), { fill: "#2e6b70", opacity: 0.8 * fade, smooth: 0.7 }),
    blob(sheet(24 - u * 8, 2), { fill: "#6faaa8", opacity: 0.75 * fade, smooth: 0.7 }),
    // fingers of water running on ahead
    Array.from({ length: 12 }, (_, i) => {
      const x = 24 + i * 14 + r() * 8, y = lip(x) - 3, len = (12 + r() * 24) * (0.5 + arch(x) * 0.6) * (1 - u * 0.35);
      const lean = (x - 100) * 0.12, wide = 4 + r() * 4;
      return blob([x - wide, y, x + wide, y, x + lean * 0.5 + 3, y + len * 0.6, x + lean, y + len, x + lean * 0.5 - 3, y + len * 0.55],
        { fill: "#eef7f6", opacity: 0.9 * fade, smooth: 1 });
    }),
    // churning foam along and behind the lip, thinning as it spreads
    Array.from({ length: Math.round(150 * (1 - u * 0.5)) }, () => {
      const x = 20 + r() * 160, back = Math.pow(r(), 2) * (34 + u * 30);
      return ellipse(x, lip(x) - back + r() * 5, (1.5 + r() * 5.5) * (1 - u * 0.5), (1.2 + r() * 3.5) * (1 - u * 0.5),
        { fill: r() < 0.7 ? "#f2f9f8" : "#bcd6d6", opacity: (0.5 + r() * 0.5) * fade });
    }),
    // spray thrown off the ends and ahead
    Array.from({ length: 44 }, () => {
      const x = 100 + (r() - 0.5) * (150 + u * 46);
      return circle(x, lip(Math.max(14, Math.min(186, x))) - 30 + r() * 52 + u * r() * 20, (0.7 + r() * 2) * (1 - u * 0.4),
        { fill: "#e6f1f0", opacity: fade });
    }),
  ];
})
