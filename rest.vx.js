// The still picture shown while resting at the island, seen through your own eyes. Built with vex.
// Two things are left out on purpose and painted by the game:
//   the sea (its own water tile, so it matches), through the clear band from y 238 to 440
//   the fire, at x 200, y 524
pal({
  k: "#05090c", sky: "#0a131b", cloud: "#121e27", cloud2: "#1a2832", glimmer: "#33454f",
  foam: "#bcc6c3", mist: "#66767c",
  wet: "#2c2a25", sand: "#4a4336", sand2: "#5c5342", sand3: "#383229",
  amb: "#d9922e", amb2: "#f2c466", amb3: "#a8541f",
  wood: "#4a3a2c", wood2: "#6e563e", wood3: "#2a1f17",
  steel: "#8b9294", steel2: "#555e62", rust: "#5a3027", rust2: "#7a4630",
  coat: "#141b20", coat2: "#222c33", trou: "#1b2022", boot: "#0f1316", glove: "#3a2d22", glove2: "#4d3b2b",
  grass: "#3d4130", skin: "#8a5f45", skin2: "#6a4533", nail: "#a87d66",
})

const K = (fill, sw = 2) => ({ fill, stroke: "k", sw })
const S = (stroke, sw, o = 1) => ({ stroke, sw, opacity: o })
const rnd = (seed) => { let n = seed * 9301 + 49297; return () => ((n = (n * 9301 + 49297) % 233280) / 233280) }
// A weathered stone: lumpy outline, lit top, shadowed foot, speckle, a crack, firelight on the near side.
const pebble = (x, y, r, c = "steel2") => {
  const q = rnd(Math.round(x * 7 + y * 13)), n = 9
  const edge = Array.from({ length: n }, (_, i) => {
    const a = i / n * Math.PI * 2, w = 0.82 + q() * 0.34
    return [x + Math.cos(a) * r * w, y + Math.sin(a) * r * 0.7 * w]
  }).flat()
  const toFire = Math.atan2(552 - y, 200 - x) * 180 / Math.PI
  const near = Math.hypot(200 - x, 552 - y) < 120
  return [
    ellipse(x + 2, y + r * 0.45, r * 1.08, r * 0.5, { fill: "k", opacity: 0.5 }),
    blob(edge, { fill: c, stroke: "k", sw: 1.8, smooth: 0.5 }),
    clip(blob(edge, { fill: "k", smooth: 0.5 }),
      ellipse(x, y + r * 0.55, r * 1.2, r * 0.55, { fill: "k", opacity: 0.38 }),
      poly([x - r * 0.7, y - r * 0.2, x - r * 0.25, y - r * 0.62, x + r * 0.45, y - r * 0.5, x + r * 0.2, y - r * 0.12], { fill: "mist", opacity: 0.4 }),
      Array.from({ length: Math.round(r * 2.4) }, () => circle(x + (q() - 0.5) * r * 1.9, y + (q() - 0.5) * r * 1.3, 0.4 + q() * 1.1,
        { fill: q() < 0.55 ? "k" : "foam", opacity: 0.2 + q() * 0.3 })),
      line([x - r * 0.1, y - r * 0.7, x + (q() - 0.5) * r * 0.5, y - r * 0.1, x + (q() - 0.2) * r * 0.6, y + r * 0.3], S("k", 1.2, 0.75))),
    near ? arc(x, y, r * 0.66, toFire - 50, toFire + 50, S("amb", 2.2, 0.55)) : [],
  ]
}
// A length of driftwood: ridged bark, a knot, charred scales where the fire has had it, end grain.
const log = (a, b, c, d, seed) => {
  const q = rnd(seed), len = Math.hypot(c - a, d - b), rot = Math.atan2(d - b, c - a) * 180 / Math.PI
  return tf({ x: (a + c) / 2, y: (b + d) / 2, rot },
    rect(-len / 2, -8, len, 16, { fill: "wood3", stroke: "k", sw: 2.2, r: 6 }),
    Array.from({ length: 5 }, (_, i) => curve([-len / 2 + 4, -5 + i * 2.6, -len * 0.15, -6 + i * 3 + q() * 2, len * 0.15, -5 + i * 2.6 - q() * 2, len / 2 - 6, -5 + i * 2.6],
      S(i % 2 ? "wood2" : "k", 1.1, 0.75))),
    ellipse(-len * 0.28, -1, 4.5, 2.8, K("k", 1)), ellipse(-len * 0.28, -1, 2, 1.1, "wood"),
    Array.from({ length: 9 }, (_, i) => {
      const x = -len * 0.12 + i * len * 0.042, y = -6 + (i % 3) * 4
      return [rect(x, y, 4 + q() * 3, 3.4, "k"), rect(x + 1, y + 3.6, 2 + q() * 3, 1, { fill: "amb3", opacity: 0.85 })]
    }),
    Array.from({ length: 14 }, () => circle((q() - 0.5) * len * 0.5, -6 + q() * 4, 0.6 + q(), { fill: "mist", opacity: 0.6 })),
    ellipse(-len / 2 + 3, 0, 5, 7.6, K("wood2", 1.6)), ellipse(-len / 2 + 3, 0, 3, 4.8, { fill: "none", stroke: "wood3", sw: 1 }),
    ellipse(-len / 2 + 3, 0, 1.2, 2, "wood3"), line([-len / 2 + 3, 0, -len / 2 + 4, -7], S("k", 1)))
}
const tuft = (x, y, s = 1) => [[-12, -12], [-6, -19], [2, -17], [10, -11], [-15, -4], [14, -3]]
  .map(([dx, dy]) => curve([x, y, x + dx * 0.4 * s, y + dy * 0.8 * s, x + dx * s, y + dy * s], S("grass", 2.4)))

const GLYPH = {
  B: ["M0 0 V13", "M0 0 Q8 0 6 4 Q5 6 0 6 Q9 6 7.5 10 Q6 13 0 13"],
  I: ["M2 0 V13"],
  D: ["M0 0 V13", "M0 0 Q8 1 8 6.5 Q8 12 0 13"],
  E: ["M7 0 H0 V13 H7", "M0 6.5 H5.5"],
}
const word = (x, y) => [["B", 0], ["I", 11], ["D", 18.5], ["E", 30]].map(([ch, dx]) =>
  GLYPH[ch].map((d) => tf({ x: x + dx, y }, path(d, { fill: "none", stroke: "foam", sw: 2.2 }))))

// A left boot seen from above and behind, toe pointing up.
sprite("_boot", { w: 60, h: 84 },
  path("M12 80 C6 66 8 52 10 40 C6 24 12 6 30 4 C46 5 52 20 49 36 C48 52 54 66 48 80 Z", K("k", 2)),
  path("M15 76 C11 64 13 52 14 40 C11 25 16 10 30 8 C43 9 47 22 45 35 C44 52 49 66 44 76 Z", K("wood3", 1.6)),
  curve([16, 28, 30, 21, 44, 28], S("k", 2.4)),
  curve([19, 20, 28, 13, 40, 18], S("wood2", 2.4, 0.8)),
  [34, 43, 52].map((y) => [line([22, y, 38, y + 5], S("mist", 1.8, 0.8)), line([38, y, 22, y + 5], S("mist", 1.8, 0.8)),
    circle(22, y, 1.6, "steel2"), circle(38, y, 1.6, "steel2")]),
  rect(13, 62, 34, 18, { fill: "boot", stroke: "k", sw: 2, r: 7 }),
  curve([15, 66, 30, 70, 45, 66], S("wood2", 1.6, 0.7)),
  curve([20, 10, 30, 7, 40, 11, 44, 20], S("amb", 2.4, 0.8)))

// A left hand in a fingerless glove: back up, fingers pointing up, thumb to the right.
const seg = (pts, w, c) => line(pts, { stroke: c, sw: w, cap: "round", join: "round" })
// bare finger first, then the glove stall over its lower part, ending in a frayed hem
const finger = ([x0, y0, x1, y1, x2, y2], w) => {
  const cut = 0.15, mx = x1 + (x2 - x1) * cut, my = y1 + (y2 - y1) * cut
  const len = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / len, ny = (x2 - x1) / len
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  return [
    seg([x0, y0, x1, y1, x2, y2], w + 3, "k"), seg([x0, y0, x1, y1, x2, y2], w, "skin"),
    seg([x1 + nx * w * 0.18, y1 + ny * w * 0.18, x2 + nx * w * 0.18, y2 + ny * w * 0.18], w * 0.34, "skin2"),
    ellipse(x2 - ux * 0.6, y2 - uy * 0.6, w * 0.24, w * 0.3, { fill: "nail", stroke: "skin2", sw: 0.7 }),
    curve([mx + ux * 4 - nx * w * 0.3, my + uy * 4 - ny * w * 0.3, mx + ux * 5, my + uy * 5, mx + ux * 4 + nx * w * 0.3, my + uy * 4 + ny * w * 0.3], S("skin2", 0.9)),
    seg([x0, y0, x1, y1, mx, my], w + 0.8, "glove"),
    line([mx - nx * (w * 0.62), my - ny * (w * 0.62), mx + nx * (w * 0.62), my + ny * (w * 0.62)], S("k", 2.2)),
    line([mx - nx * (w * 0.5) - ux * 1.6, my - ny * (w * 0.5) - uy * 1.6, mx + nx * (w * 0.5) - ux * 1.6, my + ny * (w * 0.5) - uy * 1.6], S("glove2", 1.2)),
  ]
}
sprite("_hand", { w: 64, h: 70 },
  finger([42, 50, 53, 41, 56, 25], 8.8),
  finger([19, 42, 13, 28, 12, 13], 7.2),
  finger([26, 38, 22, 22, 23, 4], 8),
  finger([33, 37, 33, 20, 35, 2], 8.2),
  finger([40, 39, 43, 24, 45, 8], 7.8),
  path("M15 36 C22 31 38 31 46 37 C52 46 46 62 40 68 L20 68 C14 60 11 46 15 36 Z", K("glove", 2)),
  [[20, 39], [27, 35], [34, 34], [41, 37]].map(([x, y]) => arc(x, y + 2, 3.2, 270, 450, S("k", 1.3))),
  curve([22, 44, 26, 56, 26, 66], S("glove2", 1.6)), curve([32, 42, 34, 56, 33, 66], S("glove2", 1.6)),
  curve([17, 60, 30, 64, 43, 60], { stroke: "glove2", sw: 1.4, dash: [2.5, 2.5] }))

sprite("rest", { w: 400, h: 720 },
  // storm sky, ending at the horizon
  rect(0, 0, 400, 238, "sky"),
  blob([-20, 40, 60, 10, 150, 46, 230, 20, 330, 52, 420, 24, 420, 96, 320, 112, 220, 88, 120, 116, -20, 92], { fill: "cloud" }),
  blob([-20, 100, 70, 84, 130, 124, 250, 100, 340, 136, 420, 112, 420, 170, 300, 182, 190, 154, 80, 184, -20, 160], { fill: "cloud2", opacity: 0.8 }),
  blob([-20, 170, 90, 158, 180, 190, 300, 164, 420, 192, 420, 226, -20, 226], { fill: "cloud" }),
  ellipse(112, 232, 120, 8, { fill: "glimmer", opacity: 0.5 }),
  line([318, 148, 309, 176, 318, 179, 304, 212, 310, 214, 301, 236], S("glimmer", 1.6, 0.9)),
  line([0, 238, 400, 238], S("mist", 1, 0.45)),

  // surf running up the beach, then wet and dry sand
  blob([-20, 428, 60, 412, 140, 434, 230, 416, 310, 438, 420, 418, 420, 470, -20, 470], { fill: "foam", opacity: 0.45 }),
  blob([-20, 436, 70, 424, 150, 446, 236, 430, 316, 450, 420, 432, 420, 740, -20, 740], { fill: "wet" }),
  curve([-10, 444, 60, 436, 150, 456, 240, 440, 320, 460, 410, 444], S("foam", 1.4, 0.4)),
  blob([-20, 470, 90, 456, 190, 478, 300, 464, 420, 478, 420, 740, -20, 740], { fill: "sand3" }),
  blob([-20, 506, 110, 488, 250, 502, 420, 492, 420, 740, -20, 740], { fill: "sand" }),
  // grain and shingle
  (f) => {
    const r = f.rng(3)
    return Array.from({ length: 240 }, () => {
      const y = 480 + r() * 240, near = (y - 480) / 240
      return circle(r() * 400, y, 0.5 + near * 1.8 * r(), { fill: r() < 0.5 ? "sand2" : "wet", opacity: 0.8 })
    })
  },

  // your boat, hauled up and off to the left
  ellipse(64, 480, 62, 11, { fill: "k", opacity: 0.45 }),
  tf({ x: 62, y: 460, rot: -9, scale: 0.85 },
    path("M-72 -4 C-40 -22 30 -22 74 -8 C56 20 -30 28 -62 14 Z", K("wood3", 2.4)),
    path("M-60 -4 C-32 -15 26 -15 58 -7 C30 4 -30 6 -60 -4 Z", K("k", 1.6)),
    curve([-70, 4, -20, 16, 66, 0], S("wood2", 2, 0.7)),
    rect(-22, -12, 7, 14, "wood"), rect(18, -12, 7, 14, "wood"),
    line([-6, -10, 40, -44], S("k", 5)), line([-6, -10, 40, -44], S("wood2", 2.4))),

  // weathered sign
  ellipse(340, 512, 28, 5, { fill: "k", opacity: 0.4 }),
  tf({ x: 338, y: 510, rot: 4 }, rect(-5, -52, 10, 54, K("wood3", 2))),
  tf({ x: 334, y: 448, rot: -6, scale: 1.35 },
    poly([-27, -12, -8, -13, -6, -10, -3, -13, 27, -12, 25, -4, 28, 1, 26, 12, -25, 13, -28, 5, -25, 1], K("wood", 1.6)),
    line([-25, -9, -10, -10], S("wood2", 1)), line([4, 10, 23, 9], S("wood3", 1)),
    word(-19, -6.5),
    circle(-23, -3, 1.4, "rust2"), circle(23, -7, 1.4, "rust2")),

  tf({ y: -28 },
  // warm light spreading over the sand
  ellipse(200, 580, 196, 108, { fill: "amb", opacity: 0.07 }),
  ellipse(200, 570, 138, 70, { fill: "amb", opacity: 0.1 }),
  ellipse(200, 562, 86, 42, { fill: "amb", opacity: 0.14 })),

  pebble(30, 540, 14), pebble(54, 532, 8, "wet"), pebble(372, 548, 10), pebble(30, 622, 9, "wet"),
  tuft(30, 522, 1.2), tuft(376, 530, 1.1), tuft(386, 600, 1.4),

  // cutlass, point buried, leaning, firelight down one edge
  ellipse(322, 586, 18, 6, { fill: "k", opacity: 0.5 }),
  tf({ x: 318, y: 584, rot: 15, scale: 2.4 },
    path("M-4 0 C-6 -12 -5 -22 -2 -31 L4 -30 C3 -20 3 -10 4 0 Z", K("steel2", 0.9)),
    line([-3.6, -2, -2, -29], S("amb2", 0.9, 0.85)),
    line([2, -29, 1.5, -2], S("steel", 0.7, 0.6)),
    circle(1, -9, 1.5, "rust2"), circle(1, -19, 1, "rust2"),
    rect(-2.6, -44, 5.6, 12, K("wood3", 0.9)),
    line([-2, -41, 3, -39.5], S("wood2", 0.7)), line([-2, -36.5, 3, -35], S("wood2", 0.7)),
    rect(-8, -33, 17, 4, K("rust2", 0.9)),
    curve([8, -31, 12, -39, 8, -46, 2, -46], S("k", 2.8)), curve([8, -31, 12, -39, 8, -46, 2, -46], S("rust2", 1.3)),
    circle(0.2, -46.5, 3.2, K("rust2", 0.9))),
  path("M298 590 Q316 575 340 588 Q320 598 298 590 Z", { fill: "sand2", stroke: "k", sw: 1.2 }),

  tf({ y: -28 },
  // fire pit: back stones, charred driftwood, ash, front stones
  ellipse(200, 556, 60, 28, { fill: "k", opacity: 0.65 }),
  [[146, 548, 11], [160, 534, 10], [182, 526, 11], [208, 524, 10], [232, 530, 11], [252, 542, 10]].map(([x, y, r]) => pebble(x, y, r)),
  ellipse(200, 554, 44, 18, "wood3"),
  log(154, 570, 238, 536, 3), log(158, 536, 242, 566, 11), log(192, 580, 218, 526, 23), log(150, 554, 232, 576, 31),
  [[148, 566, 11], [162, 578, 12], [186, 585, 13], [214, 585, 12], [238, 577, 12], [254, 564, 10]].map(([x, y, r]) => pebble(x, y, r))),

  // mug set down on the sand
  tf({ x: -202, y: -56 },
  ellipse(300, 626, 20, 7, { fill: "k", opacity: 0.5 }),
  rect(286, 596, 26, 30, { fill: "steel2", stroke: "k", sw: 2, r: 4 }),
  ellipse(299, 597, 13, 4.6, K("steel", 1.8)), ellipse(299, 597.5, 10, 3.2, "wood3"),
  rect(288, 601, 3, 22, { fill: "amb2", opacity: 0.45 }),
  arc(312, 610, 7, 0, 180, S("k", 5)), arc(312, 610, 7, 0, 180, S("steel2", 2.4)),
  curve([298, 590, 293, 580, 301, 570], S("mist", 1.8, 0.4))),

  tf({ y: -40 },
  // your own legs: knees drawn up, boots planted flat, toes to the fire
  stamp("_boot", 160, 642, { anchor: "center", rot: 18, scale: 0.88 }),
  stamp("_boot", 240, 642, { anchor: "center", rot: -18, flip: "x", scale: 0.88 }),
  // shins dropping from the knees into the boot tops
  path("M60 668 C90 642 118 646 140 656 L168 668 C160 690 130 696 104 704 Z", K("trou", 2.8)),
  path("M340 668 C310 642 282 646 260 656 L232 668 C240 690 270 696 296 704 Z", K("trou", 2.8)),
  curve([142, 660, 154, 668, 163, 668], S("k", 2.4)), curve([258, 660, 246, 668, 237, 668], S("k", 2.4)),
  // thighs and knees
  path("M-40 740 C-6 700 40 652 90 650 C128 652 142 682 128 706 C108 722 96 750 92 800 L-40 800 Z", K("trou", 3)),
  path("M440 740 C406 700 360 652 310 650 C272 652 258 682 272 706 C292 722 304 750 308 800 L440 800 Z", K("trou", 3)),
  curve([52, 678, 88, 662, 118, 674], S("coat2", 3.5)), curve([348, 678, 312, 662, 282, 674], S("coat2", 3.5)),
  curve([78, 706, 100, 698, 122, 700], S("k", 2.2, 0.8)), curve([322, 706, 300, 698, 278, 700], S("k", 2.2, 0.8)),
  curve([86, 652, 112, 656, 128, 672], S("amb", 2.4, 0.55)), curve([314, 652, 288, 656, 272, 672], S("amb", 2.4, 0.55)),

  // forearms along the thighs, wrists over the knees, hands hanging loose
  path("M-30 700 C6 686 48 662 85 650 L105 680 C74 700 50 740 36 800 L-30 800 Z", K("coat", 3)),
  path("M430 700 C394 686 352 662 315 650 L295 680 C326 700 350 740 364 800 L430 800 Z", K("coat", 3)),
  curve([-8, 698, 40, 674, 88, 656], S("coat2", 3.5)), curve([408, 698, 360, 674, 312, 656], S("coat2", 3.5)),
  curve([22, 706, 34, 712, 44, 710], S("k", 2.2)), curve([378, 706, 366, 712, 356, 710], S("k", 2.2)),
  stamp("_hand", 120, 648, { anchor: "center", rot: 56, scale: 1.14 }),
  stamp("_hand", 280, 650, { anchor: "center", rot: -49, flip: "x", scale: 1.1 }),
  // cuffs over the glove wrists
  line([85, 650, 105, 680], { stroke: "k", sw: 15, cap: "round" }), line([85, 650, 105, 680], { stroke: "coat2", sw: 10.5, cap: "round" }),
  line([315, 650, 295, 680], { stroke: "k", sw: 15, cap: "round" }), line([315, 650, 295, 680], { stroke: "coat2", sw: 10.5, cap: "round" })),

  // rain, driven slantwise; warmer where the fire catches it
  (f) => {
    const r = f.rng(19), out = []
    for (let i = 0; i < 330; i++) {
      const x = r() * 440 - 20, y = r() * 740 - 20, len = 8 + r() * 16
      const warm = Math.hypot(x - 200, (y - 520) * 1.1) < 110
      out.push(line([x, y, x - len * 0.32, y + len], S(warm ? "amb2" : "foam", 0.8, warm ? 0.24 : 0.07 + r() * 0.12)))
    }
    return out
  },

  // the dark closing in at the edges
  rect(0, 0, 400, 720, { fill: rad(["#05090c00", "#05090c00", "#05090cd0"], { cx: 0.5, cy: 0.74, r: 0.85 }) }))
