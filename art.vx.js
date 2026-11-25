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

// ---- Ship, bow up. The deck stays clear so water and leaks can show. ----
const HULL = [32, 4, 46, 22, 53, 52, 52, 86, 46, 106, 32, 109, 18, 106, 12, 86, 11, 52, 18, 22];
const DECK = [32, 12, 42, 28, 47, 54, 46, 85, 41, 100, 23, 100, 18, 85, 17, 54, 22, 28];

sprite("ship", { w: 64, h: 114 },
  blob(HULL, { fill: "m", ink: ink(2.2), shade: { light: LIGHT, brush: 0.5 } }),
  blob(DECK, { fill: "n", ink: ink(0.7) }),
  clip(blob(DECK, "k"),
    Array.from({ length: 7 }, (_, i) => line([20 + i * 4, 10, 20 + i * 4, 104], { stroke: "d", sw: 0.6 })),
    Array.from({ length: 12 }, (_, i) => line([20 + (i % 7) * 4, 24 + (i * 31) % 70, 24 + (i % 7) * 4, 24 + (i * 31) % 70], { stroke: "d", sw: 0.7 }))),
  sym(32, Array.from({ length: 6 }, (_, i) => line([13, 34 + i * 11, 18, 34 + i * 11], { stroke: "l", sw: 1.4 }))),
  // small torn sail furled near the stern
  blob([15, 88, 24, 86, 32, 89, 41, 85, 49, 88, 45, 92, 40, 90, 37, 95, 33, 91, 25, 93, 22, 90, 18, 93], { fill: "s", ink: ink(0.8), shade: { light: LIGHT } }),
  line([12, 88, 52, 88], { stroke: "d", sw: 2.2 }),
  circle(32, 88, 3, { fill: "m", ink: ink(1) }),
  line([32, 12, 32, 1], { stroke: "d", sw: 2.2 }),
  circle(32, 19, 4.5, { fill: "y", ink: ink(1), glow: { r: 5, color: "y" } }),
  circle(32, 19, 1.8, "Y"))

// ---- Serpent: head snout down, coils drawn separately so they can writhe ----
const HEAD = [50, 94, 35, 82, 26, 62, 16, 42, 27, 36, 20, 14, 37, 29, 50, 24, 63, 29, 80, 14, 73, 36, 84, 42, 74, 62, 65, 82];

sprite("serpent", { w: 100, h: 100 },
  blob(HEAD, { fill: "b", ink: ink(2.2), shade: { light: LIGHT, rim: "e", brush: 0.6 }, smooth: 0.5 }),
  sym(50, blob([24, 43, 36, 41, 46, 52, 40, 56, 29, 50], { fill: "c", ink: ink(1) })),
  blob([45, 42, 50, 32, 55, 42, 53, 70, 50, 80, 47, 70], { fill: "c", ink: ink(0.7) }),
  poly([46, 29, 50, 8, 54, 29], { fill: "a", ink: ink(1) }),
  sym(50, [[31, 62], [35, 70], [40, 63], [44, 73], [32, 54], [40, 33], [33, 34]].map(([x, y]) =>
    curve([x - 3, y, x, y + 3, x + 3, y], { stroke: "a", sw: 0.9 }))),
  sym(50, blob([28, 46, 36, 48, 42, 54, 34, 53], { fill: "g", glow: { r: 4, color: "g" } }),
    ellipse(36, 51, 0.8, 2.2, "k")),
  sym(50, ellipse(45, 80, 1.4, 2.4, "k")),
  sym(50, [[31, 74], [35, 79], [40, 85]].map(([x, y]) => poly([x, y, x - 6, y + 9, x + 3, y + 3], { fill: "S", ink: ink(0.5) }))))

sprite("coil", { w: 52, h: 52 },
  poly([21, 12, 26, 0, 31, 12], { fill: "a", ink: ink(1) }),
  circle(26, 28, 20, { fill: "b", ink: ink(1.8), shade: { light: LIGHT, rim: "e", brush: 0.6 } }),
  [[18, 24], [34, 24], [26, 32], [18, 38], [34, 38]].map(([x, y]) => curve([x - 5, y, x, y + 5, x + 5, y], { stroke: "a", sw: 1.1 })))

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

const rock = (name, outer, inner) => sprite(name, { w: 80, h: 72 },
  blob(outer, { fill: "none", stroke: "F", sw: 5, opacity: 0.45, smooth: 0.4 }),
  blob(outer, { fill: "r", ink: ink(1.8), shade: { light: LIGHT, brush: 0.8 }, smooth: 0.15 }),
  poly(inner, { fill: "t", ink: ink(0.8) }),
  line([inner[0], inner[1], 40, 44, inner[6], inner[7]], { stroke: "q", sw: 1.6 }))

rock("rock_a", [10, 34, 18, 14, 36, 8, 52, 16, 70, 24, 68, 46, 54, 62, 32, 64, 14, 52], [24, 22, 42, 16, 56, 28, 48, 42, 28, 38])
rock("rock_b", [8, 40, 22, 26, 26, 8, 44, 18, 62, 12, 72, 34, 60, 48, 62, 62, 38, 60, 18, 62], [28, 24, 44, 28, 58, 22, 54, 44, 30, 44])

// The lamp itself is drawn by the game so it can blink.
sprite("lighthouse", { w: 110, h: 100 },
  blob([8, 52, 22, 22, 52, 12, 84, 18, 104, 46, 96, 78, 66, 92, 34, 90, 14, 76], { fill: "none", stroke: "F", sw: 6, opacity: 0.4 }),
  blob([8, 52, 22, 22, 52, 12, 84, 18, 104, 46, 96, 78, 66, 92, 34, 90, 14, 76], { fill: "r", ink: ink(2), shade: { light: LIGHT, brush: 0.8 }, smooth: 0.2 }),
  circle(55, 50, 23, { fill: "s", ink: ink(1.8), shade: { light: LIGHT } }),
  circle(55, 50, 16, { fill: "t", ink: ink(1) }),
  circle(55, 50, 10, { fill: "q", ink: ink(1.2) }),
  radial(8, 55, 50, line([55, 36, 55, 27], { stroke: "q", sw: 1.4 })))

// ---- Water ----
// A tile that repeats: everything stays inside the edges.
const swell = (x, y, len) => [
  curve([x, y + 5, x + len * 0.3, y - 1, x + len * 0.6, y, x + len, y + 7], { stroke: "x", sw: 7, opacity: 0.85 }),
  curve([x + 2, y + 1, x + len * 0.3, y - 5, x + len * 0.6, y - 4, x + len - 2, y + 2], { stroke: "z", sw: 3 }),
];
const whitecap = (x, y) => [
  blob([x, y, x + 6, y - 4, x + 12, y - 2, x + 19, y - 5, x + 24, y, x + 16, y + 1, x + 11, y + 4, x + 6, y + 1], { fill: "f", opacity: 0.55 }),
  curve([x + 2, y - 1, x + 9, y - 4, x + 15, y - 3, x + 22, y - 2], { stroke: "F", sw: 1.4, opacity: 0.75 }),
  circle(x + 27, y + 3, 1, { fill: "F", opacity: 0.5 }), circle(x - 3, y + 2, 0.8, { fill: "F", opacity: 0.5 }),
];

sprite("water", { w: 192, h: 192 },
  [[14, 20, 56], [110, 38, 62], [40, 70, 66], [128, 94, 50], [10, 118, 58], [86, 138, 70], [34, 172, 54], [126, 176, 52]]
    .map(([x, y, len]) => swell(x, y, len)),
  whitecap(48, 62), whitecap(136, 30), whitecap(100, 130))

// The big wave: a heavy crest rolling toward the ship.
sprite("bigwave", { w: 200, h: 60 },
  blob([4, 28, 30, 12, 70, 6, 110, 4, 150, 8, 180, 16, 196, 30, 160, 28, 100, 24, 40, 28], { fill: "z", opacity: 0.95 }),
  blob([6, 30, 40, 24, 100, 20, 160, 24, 194, 32, 170, 46, 150, 38, 128, 52, 108, 40, 84, 54, 62, 40, 40, 50, 24, 38], { fill: "f", opacity: 0.85 }),
  blob([14, 30, 50, 21, 100, 17, 150, 21, 186, 31, 152, 34, 132, 42, 110, 31, 86, 41, 66, 30, 44, 38, 30, 31], { fill: "F" }),
  curve([8, 26, 50, 14, 100, 10, 150, 14, 192, 28], { stroke: "S", sw: 2.5 }),
  [[36, 54], [74, 58], [98, 52], [122, 57], [156, 50], [60, 52], [172, 44]].map(([x, y]) => circle(x, y, 1.8, { fill: "F", opacity: 0.8 })))

sheet("art", ["ship", "serpent", "coil", "plank", "log", "rock_a", "rock_b", "lighthouse", "bigwave"], { pad: 8, scale: 3 })
scene("sea_preview", { w: 384, h: 192, bg: "w" }, stamp("water", 0, 0), stamp("water", 192, 0))
