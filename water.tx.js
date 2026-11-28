// Night sea for Whistle for the Wind. The wave shading is painted into the colour,
// because the game draws flat images with no 3D lighting.
// Two noise fields bend everything, so no crest runs straight across the tile.
const bendX = noise({ scale: 3, octaves: 3, seed: 21 });
const bendY = noise({ scale: 4, octaves: 3, seed: 33 });
const swell = waves({ count: 4, dir: "h", warp: 0.9, scale: 3, seed: 2 }).warp(bendX, 0.22, bendY);
const chop = waves({ count: 9, dir: "h", warp: 1.0, scale: 5, seed: 9 }).warp(bendY, 0.16, bendX);
const lumps = noise({ scale: [5, 9], octaves: 4, seed: 7 });
const breakUp = noise({ scale: [4, 6], octaves: 2, seed: 15 }).smooth(0.35, 0.68).as("breakUp");
const height = swell.mul(0.3).add(chop.mul(breakUp).mul(0.35)).add(lumps.mul(0.55)).normalize().blur(0.006).as("height");

const crest = height.facing("up", 10).mul(height.smooth(0.42, 0.78)).mul(breakUp.mul(0.7).add(0.3)).as("crest");
const trough = height.invert().smooth(0.55, 0.95).as("trough");
material("night_sea", { size: 256, depth: 0.05 }, {
  height,
  color: ramp(height, ["#08151d", "#10232d", "#19343f"])
    .mix("#050d12", trough.mul(0.7))
    .mix("#46656f", crest.mul(0.9)),
});
