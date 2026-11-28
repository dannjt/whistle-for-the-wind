// Set pieces for Whistle for the Wind: the wrecked liner and the resting island.
// The island's flame is drawn by the game, so the picture here has none.
pal({
  k: "#05090c", sea: "#0b1f29", deep: "#123039", shoal: "#0f252f", foam: "#bcc6c3",
  hull: "#1a2024", hull2: "#2a3238", rust: "#5a3027", rust2: "#7a4630",
  deck: "#584c3f", deck2: "#40372f", white: "#8d9593", white2: "#a9b0ac", white3: "#626c6d",
  buff: "#9a784a", buff2: "#6f5436", hold: "#0c0f11",
  ice1: "#b4c4c6", ice2: "#7f9aa2", ice3: "#547480", ice4: "#37545f",
  amb: "#d9922e", amb2: "#f2c466", amb3: "#a8541f",
  wet: "#3b372f", sand: "#6e644f", sand2: "#857a60", sand3: "#574f40",
  wood: "#5b4634", wood2: "#7c6248", wood3: "#33261d",
  steel: "#8b9294", steel2: "#555e62", grass: "#4d5138",
})

const K = (fill, sw = 2) => ({ fill, stroke: "k", sw })
const S = (stroke, sw, o = 1) => ({ stroke, sw, opacity: o })

// ---------- giant ----------
// Fittings are cut on 0 / 45 / 90 degree lines with whole-number corners: that keeps the PNG small.
// Only the silhouettes that carry the read (hull, ice, wake) get free curves and slopes.
const oct8 = (pts, closed = true) => {
  const out = []
  const n = pts.length / 2
  for (let i = 0; i < n; i++) {
    const x = pts[i * 2], y = pts[i * 2 + 1]
    out.push(x, y)
    if (!closed && i === n - 1) break
    const dx = pts[((i + 1) % n) * 2] - x, dy = pts[((i + 1) % n) * 2 + 1] - y
    const m = Math.min(Math.abs(dx), Math.abs(dy))
    if (m && Math.abs(dx) !== Math.abs(dy)) out.push(x + Math.sign(dx) * m, y + Math.sign(dy) * m)
  }
  return out
}
const P = (pts, style) => poly(oct8(pts), style)
const L = (pts, style) => line(oct8(pts, false), style)
const oct = (x, y, r, style, ry = r) => {
  const a = Math.round(r * 0.45), b = Math.round(ry * 0.45)
  return P([x - a, y - ry, x + a, y - ry, x + r, y - b, x + r, y + b, x + a, y + ry, x - a, y + ry, x - r, y + b, x - r, y - b], style)
}
const wake = (pts, o = 0.5) => curve(pts, { stroke: "foam", sw: 2, opacity: o, dash: [14, 6, 4, 6] })

// ice: dark shelf under water, facets lit from the upper left, meeting at an off-centre ridge
const berg = (outer, [cx, cy]) => {
  const n = outer.length / 2
  const shelf = outer.map((v, i) => Math.round((i % 2 ? cy : cx) + (v - (i % 2 ? cy : cx)) * (1.12 + 0.08 * (i % 3 === 0))))
    .map((v, i) => Math.max(2, Math.min(i % 2 ? 478 : 198, v)))
  return [
    P(shelf, { fill: "shoal" }),
    poly(outer, K("ice3", 2.4)),
    Array.from({ length: n }, (_, i) => {
      const j = (i + 1) % n
      const ex = (outer[i * 2] + outer[j * 2]) / 2 - cx, ey = (outer[i * 2 + 1] + outer[j * 2 + 1]) / 2 - cy
      const lit = (-ex - ey) / (Math.hypot(ex, ey) * 1.42 || 1)
      const c = lit > 0.6 ? "ice1" : lit > 0 ? "ice2" : lit > -0.65 ? "ice3" : "ice4"
      return poly([cx, cy, outer[i * 2], outer[i * 2 + 1], outer[j * 2], outer[j * 2 + 1]], c)
    }),
    poly(outer, { fill: "none", stroke: "k", sw: 1.8 }),
  ]
}

// funnel: leaning aft, so one side shows below the mouth
const funnel = (x, y) => [
  P([x - 17, y, x + 17, y, x + 17, y + 18, x + 8, y + 27, x - 8, y + 27, x - 17, y + 18], K("buff2")),
  rect(x - 10, y + 12, 6, 14, "buff"),
  oct(x, y, 17, K("hull2"), 13),
  oct(x, y + 1, 11, "hold", 8),
]
const boat = (x, y) => P([x, y - 11, x + 5, y - 6, x + 5, y + 9, x - 5, y + 9, x - 5, y - 6], K("white2", 1.4))
const davits = (xs, ys) => ys.map((y) => xs.map((x) => rect(x, y, 6, 2, "steel2")))
const windows = (xs, y0, n) => Array.from({ length: n }, (_, i) => xs.map((x) => rect(x, y0 + i * 11, 3, 5, "hold")))
const girders = (list) => list.map(([x, y0, y1, dx]) => {
  const pts = [x, y0, x, y1, x + dx, y1 + Math.abs(dx)]
  return [line(pts, S("k", 4)), line(pts, S("rust2", 2))]
})

// bow section, centred on x = 0
const BOW_HULL = "M0 0 C18 18 45 52 45 96 L45 232 L33 244 L27 230 L15 256 L5 237 L-8 249 L-17 233 L-30 252 L-36 236 L-45 240 L-45 96 C-45 52 -18 18 0 0 Z"
const BOW_DECK = [0, 10, 10, 20, 18, 28, 30, 52, 38, 82, 38, 228, 31, 236, 25, 223, 15, 244, 5, 229, -7, 240, -17, 224, -29, 240, -34, 228, -38, 231, -38, 82, -30, 52, -18, 28, -10, 20]
const bow = [
  // listing: red bottom shows on the starboard side
  tf({ x: 7, y: 3 }, path(BOW_HULL, K("rust"))),
  path(BOW_HULL, K("hull", 2.4)),
  poly(BOW_DECK, K("deck", 1.4)),
  [-28, -14, 0, 14, 28].map((x) => rect(x, 56, 1, 62, "deck2")),
  P([14, 24, 38, 82, 38, 112, 24, 112], { fill: "k", opacity: 0.25 }),
  // forecastle: anchor chains, capstans, hatch, rail
  [-8, 6].map((x) => [Array.from({ length: 7 }, (_, i) => rect(x, 22 + i * 4, 2, 3, "steel2")), oct(x + 1, 52, 5, K("hull2", 1.4))]),
  rect(-12, 64, 24, 22, K("deck2", 1.6)), rect(-12, 74, 24, 2, "k"), rect(-1, 64, 2, 22, "k"),
  rect(-34, 95, 68, 3, K("white3", 1)),
  // superstructure and bridge
  P([-32, 116, -18, 106, 18, 106, 32, 116, 32, 221, 22, 211, 12, 221, 2, 211, -10, 223, -20, 213, -32, 222], K("white3")),
  P([-24, 128, 24, 128, 24, 205, 14, 205, 8, 211, -2, 201, -14, 213, -24, 203], "white"),
  rect(-45, 118, 90, 10, K("white2", 1.6)),
  [-18, -10, -2, 6, 14].map((x) => rect(x, 121, 4, 4, "hold")),
  windows([-30, 27], 134, 6),
  davits([-39, 33], [140, 167, 194]),
  boat(-40, 143), boat(-40, 196), boat(40, 168),
  funnel(0, 144), funnel(0, 186),
  // fallen foremast, crow's nest, slack stay
  line([-6, 90, 46, 142], S("k", 6)), line([-6, 90, 46, 142], S("wood2", 3)),
  oct(20, 116, 6, K("wood", 1.6)),
  L([-6, 90, -34, 118, -34, 138], S("k", 1)),
  // broken end: open hold, deck edge, snapped frames
  P([-38, 237, -31, 244, -21, 234, -11, 244, 1, 232, 11, 242, 22, 231, 28, 237, 38, 227, 38, 214, 22, 211, 12, 221, 2, 211, -10, 223, -20, 213, -38, 222], "hold"),
  L([-34, 228, -20, 228, -12, 234, 4, 220, 16, 232, 34, 224], S("rust", 2)),
  girders([[-27, 232, 254, -5], [-7, 232, 258, 5], [17, 234, 250, 8], [31, 228, 246, -4]]),
  // rust streaks and the last lit portholes
  [[-43, 108, 22], [-43, 170, 32], [41, 134, 26], [41, 192, 20]].map(([x, y, h]) => rect(x, y, 2, h, "rust2")),
  [96, 106, 134, 144, 182, 206].map((y) => rect(-43, y, 3, 3, "hold")),
  rect(-44, 154, 4, 4, "amb"), rect(-44, 214, 3, 3, "amb"),
]

// stern section, centred on x = 0, y = 0 at the break
const STERN_HULL = "M-45 14 L-33 2 L-25 19 L-12 -2 L-2 16 L12 4 L20 22 L34 0 L45 14 L45 122 C43 156 24 173 0 175 C-24 173 -43 156 -45 122 Z"
const STERN_DECK = [-38, 21, -32, 14, -24, 29, -12, 11, -1, 28, 11, 18, 21, 32, 33, 13, 38, 20, 38, 126, 32, 144, 20, 156, 8, 166, -8, 166, -20, 156, -32, 144, -38, 126]
const stern = [
  tf({ x: -7, y: 4 }, path(STERN_HULL, K("rust"))),
  path(STERN_HULL, K("hull", 2.4)),
  poly(STERN_DECK, K("deck", 1.4)),
  P([-38, 21, -33, 16, -22, 27, -12, 17, 0, 29, 10, 19, 20, 29, 33, 16, 38, 21, 38, 40, 22, 40, 14, 48, -4, 30, -18, 44, -38, 44], "hold"),
  L([-34, 32, -18, 32, -10, 40, 6, 24, 20, 38, 34, 28], S("rust", 2)),
  girders([[-33, 16, -4, -5], [-12, 17, -12, 6], [10, 19, -2, 8], [33, 16, -4, 3]]),
  P([-31, 48, -18, 48, -8, 58, 6, 44, 18, 56, 31, 44, 31, 116, 20, 126, -20, 126, -31, 116], K("white3")),
  P([-23, 58, -14, 58, -6, 66, 8, 52, 18, 62, 23, 58, 23, 114, -23, 114], "white"),
  windows([-29, 26], 62, 5),
  davits([-39, 33], [70, 100]),
  boat(38, 76),
  funnel(0, 74),
  rect(-11, 130, 22, 16, K("deck2", 1.6)), rect(-1, 130, 2, 16, "k"),
  line([4, 150, -26, 120], S("k", 5)), line([4, 150, -26, 120], S("wood2", 2.4)),
  rect(40, 56, 3, 3, "amb"),
]

sprite("giant", { w: 200, h: 480 },
  tf({ x: 95, y: 12 }, bow),

  // torn-off funnel lying in the gap
  tf({ x: 118, y: 282, rot: 45 },
    P([-13, -20, 13, -20, 13, 18, 7, 24, 0, 17, -7, 24, -13, 18], K("buff2")),
    rect(-8, -18, 6, 34, "buff"),
    oct(0, -21, 14, K("hull2"), 8),
    oct(0, -21, 9, "hold", 4)),
  wake([94, 290, 110, 304, 134, 306, 156, 288]),

  tf({ x: 111, y: 298 }, stern),
  // water closing over the tail
  P([46, 414, 60, 404, 72, 416, 90, 406, 108, 418, 126, 406, 142, 418, 158, 406, 154, 452, 128, 478, 80, 478, 54, 452], { fill: "sea", opacity: 0.55 }),
  P([56, 446, 70, 436, 86, 448, 104, 438, 122, 450, 140, 440, 152, 448, 124, 476, 84, 476], { fill: "sea", opacity: 0.7 }),
  wake([52, 404, 70, 412, 90, 404, 110, 416, 132, 408, 152, 418], 0.7),
  wake([72, 442, 90, 448, 106, 440, 122, 448], 0.35),

  // ice, pressing in on the wreck
  berg([4, 192, 21, 178, 31, 198, 55, 214, 48, 238, 59, 260, 40, 292, 15, 295, 5, 263, 13, 232], [27, 224]),
  berg([150, 24, 168, 8, 178, 30, 193, 42, 186, 76, 166, 90, 147, 70, 156, 50], [168, 42]),
  berg([160, 352, 179, 340, 183, 360, 195, 368, 189, 402, 172, 422, 150, 408, 158, 384], [171, 373]),
  berg([7, 399, 30, 390, 35, 406, 49, 414, 40, 444, 17, 454, 5, 428], [22, 415]),
  [[28, 60, 8], [182, 160, 6], [66, 312, 5], [182, 462, 6]].map(([x, y, r]) =>
    P([x - r, y, x, y - r, x + r, y, x + r, y + r / 2, x, y + r, x - r, y + r / 2], K("ice2", 1.4))),
  // debris in the break
  P([54, 262, 58, 258, 76, 276, 72, 280], K("wood2", 1.4)),
  P([72, 300, 84, 288, 88, 292, 76, 304], K("wood", 1.4)),
  rect(160, 238, 13, 13, K("wood", 1.6)), line([160, 238, 173, 251], S("wood3", 1.6)),
  oct(54, 326, 7, K("white2", 1.4)), oct(54, 326, 3, K("sea", 1.2)),
  wake([6, 298, 30, 304, 54, 284], 0.45),
  wake([146, 94, 168, 98, 192, 80], 0.45),
  wake([144, 422, 166, 430, 188, 414], 0.4))

// ---------- island ----------
const SHORE = [40, 24, 72, 15, 104, 22, 134, 31, 149, 58, 156, 92, 145, 124, 120, 148, 86, 153, 52, 146, 26, 128, 15, 96, 22, 56]
const grow = (s) => SHORE.map((v) => 85 + (v - 85) * s)
const tuft = (x, y) => [[-7, -6], [-3, -10], [2, -9], [6, -5], [-9, -1]].map(([dx, dy]) => curve([x, y, x + dx * 0.4, y + dy * 0.8, x + dx, y + dy], S("grass", 1.8)))
const pebble = (x, y, r, c = "steel2") => [ellipse(x + 1.5, y + 2, r, r * 0.75, { fill: "k", opacity: 0.4 }), ellipse(x, y, r, r * 0.75, K(c, 1.4))]

// letters of the sign, hand painted
const GLYPH = {
  B: ["M0 0 V13", "M0 0 Q8 0 6 4 Q5 6 0 6 Q9 6 7.5 10 Q6 13 0 13"],
  I: ["M2 0 V13"],
  D: ["M0 0 V13", "M0 0 Q8 1 8 6.5 Q8 12 0 13"],
  E: ["M7 0 H0 V13 H7", "M0 6.5 H5.5"],
}
const word = (x, y) => [["B", 0], ["I", 11], ["D", 18.5], ["E", 30]].map(([ch, dx]) =>
  GLYPH[ch].map((d) => tf({ x: x + dx, y }, path(d, { fill: "none", stroke: "foam", sw: 2.2 }))))

sprite("island", { w: 170, h: 170 },
  // shallows, surf, wet and dry sand
  P(grow(1.11).map(Math.round), { fill: "shoal" }),
  blob(grow(1.015), { fill: "foam", opacity: 0.75 }),
  blob(grow(0.97), K("wet", 2)),
  blob(grow(0.87), "sand3"),
  blob([42, 40, 74, 30, 112, 38, 134, 64, 138, 100, 118, 130, 80, 138, 46, 126, 32, 94, 34, 62], "sand"),
  P([50, 46, 78, 38, 96, 50, 66, 62, 46, 76, 40, 62], "sand2"),
  // warm light on the sand
  oct(80, 98, 46, { fill: "amb", opacity: 0.1 }, 40),
  oct(80, 99, 31, { fill: "amb", opacity: 0.14 }, 26),
  oct(80, 100, 20, { fill: "amb", opacity: 0.16 }, 16),
  // footprints up from the water
  [[119, 140, -38], [109, 136, -50], [110, 126, -40], [101, 123, -52]].map(([x, y, r]) =>
    tf({ x, y, rot: r }, ellipse(0, 0, 2.4, 4, { fill: "sand3" }))),
  // rocks, grass, shell
  pebble(44, 42, 10), pebble(56, 36, 6, "wet"), pebble(134, 104, 7), pebble(35, 108, 4, "wet"),
  tuft(61, 48), tuft(36, 62), tuft(130, 122), tuft(126, 54),
  path("M52 128 Q58 119 64 128 Z", K("white2", 1.2)), line([58, 127, 58, 123], S("white3", 1)),

  // weathered sign
  ellipse(101, 68, 24, 5, { fill: "k", opacity: 0.35 }),
  rect(92, 52, 7, 18, K("wood3", 1.8)),
  tf({ x: 96, y: 47, rot: -5 },
    poly([-27, -12, -8, -13, -6, -10, -3, -13, 27, -12, 25, -4, 28, 1, 26, 12, -25, 13, -28, 5, -25, 1], K("wood", 2.2)),
    line([-25, -9, -10, -10], S("wood2", 1.4)), line([4, 10, 23, 9], S("wood3", 1.2)), line([-24, 9, -14, 10], S("wood3", 1.2)),
    word(-19, -6.5),
    circle(-23, -3, 1.4, "rust2"), circle(23, -7, 1.4, "rust2")),

  // cutlass, point buried, leaning
  ellipse(128, 91, 9, 3.5, { fill: "k", opacity: 0.4 }),
  line([128, 88, 146, 80], S("k", 3, 0.35)),
  tf({ x: 125, y: 90, rot: 17 },
    path("M-4 0 C-6 -12 -5 -22 -2 -31 L4 -30 C3 -20 3 -10 4 0 Z", K("steel", 1.8)),
    line([2, -29, 1.5, -2], S("steel2", 1.8)),
    circle(-2, -9, 2, "rust2"), circle(1, -18, 1.4, "rust2"), ellipse(0, -3, 3, 2.2, "rust"),
    rect(-2.6, -44, 5.6, 12, K("wood3", 1.6)),
    line([-2, -41, 3, -39.5], S("wood2", 1)), line([-2, -36.5, 3, -35], S("wood2", 1)),
    rect(-8, -33, 17, 4, K("rust2", 1.6)),
    curve([8, -31, 12, -39, 8, -46, 2, -46], S("k", 4.6)), curve([8, -31, 12, -39, 8, -46, 2, -46], S("rust2", 2.2)),
    circle(0.2, -46.5, 3.2, K("rust2", 1.6))),
  path("M116 92 Q123 85 133 91 Q126 95 116 92 Z", { fill: "sand2", stroke: "k", sw: 1.2 }),

  // sitting log and tin mug
  tf({ x: 57, y: 118, rot: 34 },
    ellipse(1, 6, 22, 6, { fill: "k", opacity: 0.35 }),
    rect(-21, -6.5, 42, 13, { fill: "wood", stroke: "k", sw: 2, r: 5 }),
    line([-14, -2, 6, -2.5], S("wood2", 1.6)), line([-6, 3, 15, 2.5], S("wood3", 1.4)),
    ellipse(18, 0, 3.4, 5.6, K("wood2", 1.2))),
  circle(48, 99, 4.6, K("steel2", 1.8)), circle(48, 99, 2.4, "hold"), arc(43, 99, 3, 180, 360, S("k", 1.8)),

  // fire: stones, driftwood, embers
  ellipse(80, 101, 17, 11, { fill: "k", opacity: 0.5 }),
  [[64, 100], [68, 92], [92, 93], [96, 102], [89, 111], [72, 111]].map(([x, y]) => pebble(x, y, 4)),
  [[67, 108, 93, 95], [68, 94, 92, 109], [80, 112, 82, 98]].map(([a, b, c, d]) => [
    line([a, b, c, d], S("k", 8)), line([a, b, c, d], S("wood", 5)), line([a, b - 1, c, d - 1], S("wood2", 1.4))]),
  ellipse(80, 101, 8, 5, "amb3"))
