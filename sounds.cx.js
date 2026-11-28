// Sound source for Whistle for the Wind. Grim, wet, wooden. Built with chirp.

// Plank hauled aboard: two hollow knocks.
sfx("wood", { vol: 0.5 },
  tone({ wave: "triangle", freq: 230, to: 150, dur: 0.07, env: [0.001, 0.04, 0.2, 0.05] }),
  noise({ color: "brown", dur: 0.04, env: [0.001, 0.02, 0.2, 0.03], filter: { type: "bp", cutoff: 900, q: 2 } }),
  at(0.08, tone({ wave: "triangle", freq: 180, to: 120, dur: 0.08, env: [0.001, 0.05, 0.2, 0.06] })))

// Patching: three hammer blows.
const blow = (t, f) => at(t,
  tone({ wave: "triangle", freq: f, to: f * 0.6, dur: 0.05, env: [0.001, 0.03, 0.1, 0.05] }),
  noise({ color: "white", dur: 0.015, vol: 0.5, env: [0.001, 0.01, 0, 0.01], filter: { type: "bp", cutoff: 2400, q: 3 } }))
sfx("patch", { vol: 0.5, fx: [reverb({ size: 0.3, mix: 0.15 })] }, blow(0, 300), blow(0.14, 280), blow(0.3, 340))

// Hull struck: a deep crunch with splintering.
sfx("hit", { vol: 0.55, fx: [drive({ amount: 1.8 }), reverb({ size: 0.4, mix: 0.15 })] },
  tone({ wave: "sine", freq: 130, to: 38, dur: 0.28, env: [0.001, 0.12, 0.4, 0.2] }),
  noise({ color: "brown", dur: 0.22, env: [0.001, 0.1, 0.3, 0.2], filter: { type: "lp", from: 3200, to: 250 } }),
  [0.03, 0.09, 0.13].map((t) => at(t, noise({ color: "white", dur: 0.02, vol: 0.35, env: [0.001, 0.012, 0, 0.012], filter: { type: "bp", cutoff: 1700, q: 4 } }))))

// Lantern turned up: a soft whoosh of flame.
sfx("lantern", { vol: 1 },
  noise({ color: "pink", dur: 0.28, env: [0.07, 0.1, 0.4, 0.15], filter: { type: "bp", from: 300, to: 1600, q: 1.2 } }),
  at(0.05, tone({ wave: "sine", freq: 300, to: 460, dur: 0.12, vol: 0.25, env: [0.02, 0.05, 0.3, 0.1] })))

// The big wave: a rising rush, then the crash.
sfx("wave", { vol: 0.5, fx: [reverb({ size: 0.6, mix: 0.2 })] },
  noise({ color: "pink", dur: 0.5, env: [0.4, 0.1, 0.8, 0.2], filter: { type: "lp", from: 300, to: 2500 } }),
  at(0.45, noise({ color: "white", dur: 0.5, env: [0.005, 0.25, 0.35, 0.5], filter: { type: "lp", from: 6000, to: 500 } }),
    tone({ wave: "sine", freq: 80, to: 30, dur: 0.5 })))

// Serpent: a breathy, rattling hiss from under the hull. No sung note.
sfx("serpent", { vol: 0.6, fx: [drive({ amount: 1.4 }), reverb({ size: 0.45, mix: 0.18 })] },
  noise({ color: "pink", dur: 0.65, vol: 1, env: [0.2, 0.15, 0.6, 0.3], filter: { type: "bp", from: 1100, to: 450, q: 2.2 }, tremolo: { rate: 24, depth: 0.8 } }),
  noise({ color: "white", dur: 0.6, vol: 0.05, env: [0.25, 0.15, 0.4, 0.25], filter: { type: "bp", from: 3600, to: 2200, q: 1.5 } }),
  noise({ color: "brown", dur: 0.65, vol: 0.55, env: [0.25, 0.2, 0.6, 0.3], filter: { type: "lp", cutoff: 300 }, tremolo: { rate: 12, depth: 0.7 } }))

// Going under: the hull groans and the water closes.
sfx("sunk", { vol: 0.45, fx: [reverb({ size: 0.9, mix: 0.4 })] },
  tone({ wave: "triangle", freq: "D3", to: "D2", slide: 1.4, dur: 1.4, env: [0.02, 0.4, 0.6, 0.6] }),
  at(0.25, tone({ wave: "triangle", freq: "G#2", to: "G#1", slide: 1.2, dur: 1.2, env: [0.05, 0.4, 0.6, 0.6] })),
  noise({ color: "brown", dur: 1.6, env: [0.1, 0.5, 0.6, 0.8], filter: { type: "lp", from: 1400, to: 90 } }),
  [0.9, 1.15, 1.32, 1.46].map((t, i) => at(t, tone({ wave: "sine", freq: 180 + i * 40, to: 520 + i * 60, dur: 0.07, vol: 0.18 }))))

// Open sea at night: slow swell and thin wind, repeating.
sfx("sea", { dur: 6, loop: true, vol: 0.45 },
  noise({ color: "brown", dur: 6.5, vol: 0.55, env: [0.01, 0.1, 1, 0.1], filter: { type: "lp", cutoff: 420 }, tremolo: { rate: 0.333, depth: 0.55 } }),
  noise({ color: "pink", dur: 6.5, vol: 0.16, env: [0.01, 0.1, 1, 0.1], filter: { type: "bp", cutoff: 750, q: 3 }, tremolo: { rate: 0.1667, depth: 0.8 } }))

// One file to audition everything in order.
bank("audition", ["wood", "patch", "lantern", "hit", "wave", "serpent", "sunk", "sea"], { gap: 0.7 })

// Bell buoy: two slow, clanging strikes.
const toll = (t) => at(t,
  tone({ wave: "fm", fm: { ratio: 3.5, index: 3, decay: 0.5 }, freq: "E4", dur: 0.35, env: [0.002, 0.2, 0.3, 0.5], vol: 0.6 }),
  tone({ wave: "sine", freq: "B4", dur: 0.25, env: [0.002, 0.1, 0.2, 0.4], vol: 0.2 }))
sfx("bell", { vol: 0.5, fx: [reverb({ size: 0.6, mix: 0.2 })] }, toll(0), toll(0.55))

// Thunder: a crack, then a long roll.
sfx("thunder", { vol: 0.55, dur: 2.4 },
  noise({ color: "white", dur: 0.08, env: [0.002, 0.05, 0.3, 0.1], filter: { type: "lp", from: 5000, to: 800 }, vol: 0.6 }),
  at(0.08, noise({ color: "brown", dur: 1.7, env: [0.05, 0.5, 0.5, 0.6], filter: { type: "lp", from: 500, to: 90 }, tremolo: { rate: 7, depth: 0.5 } })))

// Chemical spill: a corroding hiss with a few bubbles.
sfx("hiss", { vol: 0.5 },
  noise({ color: "white", dur: 0.7, env: [0.03, 0.2, 0.5, 0.2], filter: { type: "hp", cutoff: 3500 }, vol: 0.4, tremolo: { rate: 18, depth: 0.6 } }),
  [0.1, 0.28, 0.47].map((t, i) => at(t, tone({ wave: "sine", freq: 260 + i * 60, to: 520 + i * 80, dur: 0.06, vol: 0.2 }))))

// Leak alarm: a fire bell ringing, kept soft.
const clang = (i) => at(i * 0.045,
  tone({ wave: "fm", fm: { ratio: 2.76, index: 1.6, decay: 0.1 }, freq: i % 2 ? 480 : 460, dur: 0.02, vol: 0.45, env: [0.002, 0.04, 0.3, 0.1] }),
  noise({ color: "white", dur: 0.005, vol: 0.05, env: [0.001, 0.004, 0, 0.004], filter: { type: "bp", cutoff: 1600, q: 3 } }))
sfx("alarm", { vol: 0.32, fx: [filter({ type: "lp", cutoff: 1800 })] }, Array.from({ length: 26 }, (_, i) => clang(i)))

// Campfire: a low breathing roar with uneven snaps and pops. Loops while ashore.
const snaps = Array.from({ length: 58 }, (_, i) => {
  const a = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1, b = Math.abs(Math.sin(i * 78.233) * 24634.6345) % 1;
  const big = i % 9 === 0;
  return at((i * 0.069 + a * 0.09) % 3.9, noise({ color: big ? "pink" : "white", dur: big ? 0.03 : 0.004 + b * 0.008,
    vol: big ? 0.9 : 0.12 + a * a * 0.5, env: [0.001, big ? 0.025 : 0.006, 0, 0.01],
    filter: { type: "bp", cutoff: big ? 700 + b * 600 : 1500 + b * 3500, q: 1.5 } }));
});
sfx("fire", { dur: 4, loop: true, vol: 0.55 },
  noise({ color: "brown", dur: 4.4, vol: 0.28, env: [0.01, 0.1, 1, 0.1], filter: { type: "lp", cutoff: 600 }, tremolo: { rate: 1.75, depth: 0.45 } }),
  noise({ color: "pink", dur: 4.4, vol: 0.05, env: [0.01, 0.1, 1, 0.1], filter: { type: "bp", cutoff: 1200, q: 1 }, tremolo: { rate: 3.25, depth: 0.7 } }),
  snaps)
