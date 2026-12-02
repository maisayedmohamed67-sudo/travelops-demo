// Builds site/egypt-map.js: a dotted map of Egypt with the Nile and the destinations, used behind the home page hero.
// The outline is a simplified trace of Egypt's borders and coasts (longitude, latitude); run again after changing it.
const fs = require('fs'), path = require('path');
const EGYPT = [[25, 31.6], [27.3, 31.35], [29, 30.9], [29.9, 31.25], [30.4, 31.5], [31.8, 31.55], [32.3, 31.3], [34.2, 31.3], [34.9, 29.5], [34.6, 28.6], [34.25, 27.75],
  [33.6, 28.3], [32.55, 29.95], [32.7, 29.4], [33.2, 28.3], [33.9, 27.0], [34.6, 25.8], [35.5, 23.9], [36.9, 22.0], [31.4, 22.0], [25, 22.0]];
const K = 40, X = lon => (lon - 24.4) * K, Y = lat => (32 - lat) * K, W = Math.round(X(37.3)), H = Math.round(Y(21.4)), STEP = 11;
const inside = (x, y) => { let c = false; for (let i = 0, j = EGYPT.length - 1; i < EGYPT.length; j = i++) { const [xi, yi] = [X(EGYPT[i][0]), Y(EGYPT[i][1])], [xj, yj] = [X(EGYPT[j][0]), Y(EGYPT[j][1])]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
const dots = [];
for (let y = STEP / 2; y < H; y += STEP) for (let x = STEP / 2; x < W; x += STEP) if (inside(x, y)) dots.push(`M${x.toFixed(1)} ${y.toFixed(1)}h.01`);
const NILE = [[31.6, 22.35], [32.4, 23.3], [32.9, 24.09], [32.93, 24.48], [32.87, 25.3], [32.64, 25.7], [32.72, 26.15], [32.2, 26.6], [31.75, 26.9], [31.18, 27.18], [30.75, 28.1], [31.1, 29.1], [31.24, 30.04]];
const DELTA = [[[31.24, 30.04], [30.9, 30.6], [30.45, 31.45]], [[31.24, 30.04], [31.4, 30.8], [31.8, 31.5]]];
const line = pts => 'M' + pts.map(([a, b]) => `${X(a).toFixed(1)} ${Y(b).toFixed(1)}`).join('L');
const PINS = [['cairo', 31.24, 30.04], ['alexandria', 29.92, 31.2], ['luxor', 32.64, 25.7], ['aswan', 32.9, 24.09], ['abusimbel', 31.6, 22.35], ['redsea', 33.81, 27.26]];
const svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="${dots.join('')}" stroke="#14181b" stroke-opacity=".16" stroke-width="4.2" stroke-linecap="round"/>`
  + `<path class="nile" d="${line(NILE)}${DELTA.map(line).join('')}" fill="none" stroke="#0f9b8e" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75"/>`
  + PINS.map(([k, a, b]) => `<g class="pin" data-k="${k}" transform="translate(${X(a).toFixed(1)} ${Y(b).toFixed(1)})"><circle r="11" fill="#d8a640" fill-opacity=".25"/><circle r="5" fill="#d8a640"/></g>`).join('') + '</svg>';
fs.writeFileSync(path.join(__dirname, '../site/egypt-map.js'), `// Made by tools/egypt-map.js: a dotted map of Egypt with the Nile and the destinations.\nmodule.exports = ${JSON.stringify({ svg, pins: PINS.map(([k, a, b]) => ({ k, x: +(X(a) / W * 100).toFixed(2), y: +(Y(b) / H * 100).toFixed(2) })) })};\n`);
console.log(dots.length, 'dots', W + 'x' + H);
