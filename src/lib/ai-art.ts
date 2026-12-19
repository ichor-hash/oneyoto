// Deterministic "neural network" background art, seeded by a string (the post slug), so every
// post gets its own AI-themed background with no image files to manage. Returns an SVG string,
// used both as a CSS background on the post banner and inside the 1200x630 social image.

function rng(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

const PALETTES = [
  ["#1E1B4B", "#6D28D9", "#DB2777"],
  ["#0F172A", "#4338CA", "#0891B2"],
  ["#1E1B4B", "#7C3AED", "#F59E0B"],
  ["#111827", "#BE185D", "#7C3AED"],
  ["#0B1120", "#2563EB", "#10B981"],
];

export function aiArtSvg(seed: string, w = 1200, h = 630) {
  const r = rng(seed);
  const [c0, c1, c2] = PALETTES[Math.floor(r() * PALETTES.length)];

  // Layered network: columns of nodes like a neural net, drifting across the right side.
  const cols = 5 + Math.floor(r() * 3);
  const layers: { x: number; y: number; s: number }[][] = [];
  for (let c = 0; c < cols; c++) {
    const n = 3 + Math.floor(r() * 4);
    const x = w * (0.42 + (0.55 * c) / (cols - 1)) + (r() - 0.5) * 30;
    layers.push(Array.from({ length: n }, (_, i) => ({ x: x + (r() - 0.5) * 24, y: (h * (i + 1)) / (n + 1) + (r() - 0.5) * 50, s: 3 + r() * 6 })));
  }
  const edges: string[] = [];
  for (let c = 0; c < cols - 1; c++)
    for (const a of layers[c])
      for (const b of layers[c + 1])
        if (r() < 0.55)
          edges.push(`<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="#fff" stroke-opacity="${(0.08 + r() * 0.22).toFixed(2)}" stroke-width="${(0.6 + r() * 1.2).toFixed(1)}"/>`);
  const nodes = layers
    .flat()
    .map(
      (p) =>
        `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(p.s * 3).toFixed(1)}" fill="${c2}" fill-opacity="0.18"/><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.s.toFixed(1)}" fill="#fff" fill-opacity="0.85"/>`,
    )
    .join("");

  // Scattered "data" particles and a faint grid.
  const dots = Array.from({ length: 70 }, () => `<circle cx="${(r() * w).toFixed(0)}" cy="${(r() * h).toFixed(0)}" r="${(0.6 + r() * 1.8).toFixed(1)}" fill="#fff" fill-opacity="${(0.1 + r() * 0.35).toFixed(2)}"/>`).join("");
  const grid = Array.from({ length: Math.ceil(w / 60) }, (_, i) => `<line x1="${i * 60}" y1="0" x2="${i * 60}" y2="${h}" stroke="#fff" stroke-opacity="0.04"/>`).join("") +
    Array.from({ length: Math.ceil(h / 60) }, (_, i) => `<line x1="0" y1="${i * 60}" x2="${w}" y2="${i * 60}" stroke="#fff" stroke-opacity="0.04"/>`).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset="0.6" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
<radialGradient id="glow" cx="0.75" cy="0.45" r="0.6"><stop offset="0" stop-color="${c2}" stop-opacity="0.45"/><stop offset="1" stop-color="${c2}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="${w}" height="${h}" fill="url(#g)"/><rect width="${w}" height="${h}" fill="url(#glow)"/>
${grid}${dots}${edges.join("")}${nodes}
</svg>`;
}

export const aiArtDataUrl = (seed: string, w?: number, h?: number) =>
  `data:image/svg+xml;base64,${Buffer.from(aiArtSvg(seed, w, h)).toString("base64")}`;
