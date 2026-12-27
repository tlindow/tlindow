// Draws the header's picture: loose strokes, like lines of code, streaming past
// orbs, people and what they say, and bending round them. Random from a fixed
// seed, so every build draws the same one. Decorative, with no text in it.
const WIDTH = 816;
const COLOURS = ['#2D5A3D', '#3D7350', '#CFDDF1', '#8F93D6', '#F0B999', '#F8F0E3'];
const RINGS = [
  { r: 182, strokes: 14, full: 0.72, colour: '#CFDDF1', turn: 12 },
  { r: 146, strokes: 9, full: 0.6, colour: '#F0B999', turn: 40 },
  { r: 110, strokes: 8, full: 0.78, colour: '#E4DAF1', turn: 75 },
  { r: 74, strokes: 5, full: 0.55, colour: '#FFFDF7', turn: 20 },
  { r: 38, strokes: 3, full: 0.62, colour: '#8F93D6', turn: 100 },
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

function orb({ x, y, scale, rings = RINGS }) {
  const wide = 26;
  return `<g transform="translate(${x} ${y}) scale(${scale})" stroke-width="${wide}">${rings.map(({ r, strokes, full, colour, turn }) => {
    const each = (2 * Math.PI * r) / strokes;
    const gap = wide + (each * (1 - full)) / 2; // round ends lengthen each stroke
    return `<circle r="${r}" stroke="${colour}" stroke-dasharray="${(each - gap).toFixed(2)} ${gap.toFixed(2)}" transform="rotate(${turn})"/>`;
  }).join('')}</g>`;
}

const person = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#234731" stroke-width="2.6"/>`;
const say = (x, y, wide, fill) => `<path d="M${x + 2} ${y}h${wide - 9.5}a7.5 7.5 0 0 1 0 15h-${wide - 15}a7.5 7.5 0 0 1 -7.5 -7.5v-5.5a2 2 0 0 1 2 -2Z" fill="${fill}" stroke="#234731" stroke-width="2.6"/>`;
const send = (x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="#F0B999"/><path d="M${x - 4.6} ${y}l4.6 -4.6l4.6 4.6M${x} ${y - 4.6}v9.6" stroke="#234731" stroke-width="2"/>`;

const svg = (height, body) => `<svg viewBox="0 0 ${WIDTH} ${height}" width="${WIDTH}" height="${height}" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

exports.header = height => svg(height,
  stream({
    stones: [{ x: 610, y: 62, r: 59 }, { x: 772, y: 94, r: 34 }, { x: 703, y: 102, r: 17 }],
    from: 440, top: -8, step: 7.6, lines: Math.ceil(height / 7.6) + 3, weight: 4.2, seed: 1214,
  })
  + orb({ x: 610, y: 62, scale: 0.28 })
  + orb({ x: 772, y: 94, scale: 0.24, rings: RINGS.slice(2) })
  + send(703, 102)
  + say(506, 22, 50, '#F5D9C8') + say(716, 58, 62, '#CFDDF1')
  + person(682, 34, 11, '#F5D9C8') + person(700, 45, 15, '#CFDDF1') + person(721, 33, 9.5, '#E4DAF1'));

exports.strip = height => svg(height, stream({ stones: [], from: -30, top: 6.2, step: 7.6, lines: 2, weight: 4.2, seed: 77 }));
