// Draws the header's picture: loose strokes, like lines of code, streaming past
// an orb and bending round it, in greens close to the band's. Random from a fixed
// seed, so every build draws the same one. Decorative, with no text in it.
const WIDTH = 816;
const COLOURS = ['#2B5439', '#2D5A3D', '#33633F', '#3D7350'];
const RINGS = [
  { r: 182, strokes: 14, full: 0.72, colour: '#4A7D5B', turn: 12 },
  { r: 146, strokes: 9, full: 0.6, colour: '#6E9A7A', turn: 40 },
  { r: 110, strokes: 8, full: 0.78, colour: '#4A7D5B', turn: 75 },
  { r: 74, strokes: 5, full: 0.55, colour: '#C5D6C1', turn: 20 },
  { r: 38, strokes: 3, full: 0.62, colour: '#F0B999', turn: 100 },
];

function seeded(n) {
  return () => (n = (n * 16807) % 2147483647) / 2147483647;
}

// The stream line through a point. Each stone pushes the lines apart.
const level = (stones, x, y) => stones.reduce(
  (sum, s) => sum - ((y - s.y) * s.r ** 2) / Math.max((x - s.x) ** 2 + (y - s.y) ** 2, 1), y);

// One line's height at each x, stepped to from the last so it never jumps a stone.
function follow(stones, line) {
  const points = [];
  let y = line;
  for (let x = -40; x <= WIDTH + 40; x += 1) {
    for (let i = 0; i < 12; i++) {
      const slope = Math.max((level(stones, x, y + 0.2) - level(stones, x, y - 0.2)) / 0.4, 0.35);
      y -= Math.max(-2, Math.min(2, (level(stones, x, y) - line) / slope));
    }
    points.push([x, y]);
  }
  return points;
}

function stream({ stones, from, top, step, lines, weight, seed }) {
  const random = seeded(seed);
  let out = '';
  for (let i = 0; i < lines; i++) {
    const points = follow(stones, top + i * step);
    // Lines start at uneven places, with fewer strokes near the start.
    let x = from + random() * 70;
    while (x < WIDTH + 20) {
      const long = 2 + random() ** 2 * 34;
      const colour = COLOURS[Math.floor(random() * COLOURS.length)];
      const run = points.filter(([px]) => px >= x && px <= x + long);
      const clear = run.length > 1 && run.every(([px, py], n) =>
        stones.every(s => Math.hypot(px - s.x, py - s.y) > s.r * 0.97)
        && (n === 0 || Math.abs(py - run[n - 1][1]) < 1.6));
      if (clear) {
        const d = run.filter((_, n) => n % 4 === 0 || n === run.length - 1)
          .map(([px, py]) => `${px} ${py.toFixed(1)}`).join('L');
        out += `<path d="M${d}" stroke="${colour}"/>`;
      }
      x += long + weight + 3 + random() ** 3 * (x < from + 110 ? 60 : 30);
    }
  }
  return `<g stroke-width="${weight}">${out}</g>`;
}

function orb({ x, y, scale }) {
  const wide = 26;
  return `<g transform="translate(${x} ${y}) scale(${scale})" stroke-width="${wide}">${RINGS.map(({ r, strokes, full, colour, turn }) => {
    const each = (2 * Math.PI * r) / strokes;
    const gap = wide + (each * (1 - full)) / 2; // round ends lengthen each stroke
    return `<circle r="${r}" stroke="${colour}" stroke-dasharray="${(each - gap).toFixed(2)} ${gap.toFixed(2)}" transform="rotate(${turn})"/>`;
  }).join('')}</g>`;
}

const svg = (height, body) => `<svg viewBox="0 0 ${WIDTH} ${height}" width="${WIDTH}" height="${height}" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

exports.header = height => svg(height,
  stream({
    stones: [{ x: 690, y: 63, r: 55 }],
    from: 440, top: -8, step: 7.6, lines: Math.ceil(height / 7.6) + 3, weight: 4.2, seed: 1214,
  })
  + orb({ x: 690, y: 63, scale: 0.26 }));

exports.strip = height => svg(height, stream({ stones: [], from: -30, top: 6.2, step: 7.6, lines: 2, weight: 4.2, seed: 77 }));
