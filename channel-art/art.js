// Shared helpers for drawing horror scenery into SVG.
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

// Recursive dead tree, returns path string of tapered branches as polygons.
function deadTree(x, y, len, angle, width, depth, r, out) {
  if (depth === 0 || len < 4) return;
  const x2 = x + Math.cos(angle) * len;
  const y2 = y + Math.sin(angle) * len;
  const w2 = width * 0.68;
  const nx = Math.cos(angle + Math.PI / 2), ny = Math.sin(angle + Math.PI / 2);
  // slight bend
  const mx = (x + x2) / 2 + (r() - 0.5) * len * 0.25;
  const my = (y + y2) / 2 + (r() - 0.5) * len * 0.25;
  out.push(`M${x + nx * width},${y + ny * width} Q${mx + nx * (width + w2) / 2},${my + ny * (width + w2) / 2} ${x2 + nx * w2},${y2 + ny * w2} L${x2 - nx * w2},${y2 - ny * w2} Q${mx - nx * (width + w2) / 2},${my - ny * (width + w2) / 2} ${x - nx * width},${y - ny * width}Z`);
  const n = depth > 6 ? 2 : (r() < 0.35 ? 3 : 2);
  for (let i = 0; i < n; i++) {
    const spread = 0.35 + r() * 0.55;
    const a = angle + (i - (n - 1) / 2) * spread + (r() - 0.5) * 0.4;
    deadTree(x2, y2, len * (0.62 + r() * 0.2), a, w2, depth - 1, r, out);
  }
}

function treeSVG(x, y, len, width, depth, seed, fill, lean = 0) {
  const out = [];
  deadTree(x, y, len, -Math.PI / 2 + lean, width, depth, rng(seed), out);
  return `<path d="${out.join(' ')}" fill="${fill}"/>`;
}

function bird(x, y, s, fill) {
  return `<path transform="translate(${x},${y}) scale(${s})" fill="${fill}" d="M0,0 C-8,-10 -20,-12 -32,-6 C-20,-8 -10,-4 0,6 C10,-4 20,-8 32,-6 C20,-12 8,-10 0,0Z"/>`;
}

function bat(x, y, s, fill) {
  return `<path transform="translate(${x},${y}) scale(${s})" fill="${fill}" d="M0,-4 L3,-9 L4,-3 C10,-6 18,-8 30,-2 C24,0 22,4 22,8 C18,4 14,4 10,8 C8,4 5,4 2,7 L0,10 L-2,7 C-5,4 -8,4 -10,8 C-14,4 -18,4 -22,8 C-22,4 -24,0 -30,-2 C-18,-8 -10,-6 -4,-3 L-3,-9Z"/>`;
}
