// Draws the header's picture: a few loose strokes, like lines of code, in greens
// close to the band's. Random from a fixed seed, so every build draws the same
// one. Decorative, with no text in it.
const WIDTH = 816;
const COLOURS = ['#294F37', '#2B5439', '#2D5A3D'];

function seeded(n) {
  return () => (n = (n * 16807) % 2147483647) / 2147483647;
}

function strokes({ height, from, top, step, seed }) {
  const random = seeded(seed);
  let out = '';
  for (let y = top; y < height - 3; y += step) {
    // Lines start at uneven places, with wide gaps between strokes.
    let x = from + random() * 110;
    while (x < WIDTH) {
      const long = 4 + random() ** 2 * 40;
      const colour = COLOURS[Math.floor(random() * COLOURS.length)];
      out += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}h${long.toFixed(1)}" stroke="${colour}"/>`;
      x += long + 10 + random() ** 2 * 70;
    }
  }
  return `<svg viewBox="0 0 ${WIDTH} ${height}" width="${WIDTH}" height="${height}" aria-hidden="true" fill="none" stroke-width="4" stroke-linecap="round">${out}</svg>`;
}

exports.header = height => strokes({ height, from: 470, top: 9, step: 12, seed: 1214 });
