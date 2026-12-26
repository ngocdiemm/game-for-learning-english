/* Small glowing things. Colours are CSS classes c0 to c4, see styles/theme.css. */
const LIGHT_COLORS = 5;

/** A light bulb with a halo. The number `n` picks colour and blinking rhythm. */
const bulb = (x, y, r = 4, n = 0) =>
  `<g class="bulb c${n % LIGHT_COLORS} t${n % 4}"><circle class="halo" cx="${x}" cy="${y}" r="${r * 4}"/><circle cx="${x}" cy="${y}" r="${r}"/></g>`;

const round = (value) => Math.round(value * 10) / 10;

/** A cable of lights that hangs between two points. */
const lightString = (x1, y1, x2, y2, sag, count, r = 5) => {
  const [cx, cy] = [(x1 + x2) / 2, (y1 + y2) / 2 + sag * 2];
  const at = (t, a, c, b) => round((1 - t) ** 2 * a + 2 * t * (1 - t) * c + t * t * b);
  const bulbs = Array.from({ length: count }, (_, i) => {
    const t = (i + 0.5) / count;
    return bulb(at(t, x1, cx, x2), at(t, y1, cy, y2) + r + 1, r, i);
  });
  return `<path class="wire" d="M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}"/>${bulbs.join('')}`;
};

/** Lights around a circle. */
const lightRing = (cx, cy, radius, count, r = 4) =>
  Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    return bulb(round(cx + Math.cos(angle) * radius), round(cy + Math.sin(angle) * radius), r, i);
  }).join('');

/** Fixed star field: same sky every time. */
const starField = (width, height, count) =>
  Array.from({ length: count }, (_, i) => {
    const x = (i * 197.3) % width;
    const y = (i * i * 31.7 + i * 53) % height;
    return `<circle class="star t${i % 4}" cx="${round(x)}" cy="${round(y)}" r="${i % 7 ? 1.3 : 2.4}"/>`;
  }).join('');

const moon = (x, y, r) =>
  `<circle cx="${x}" cy="${y}" r="${r * 2.6}" class="moon-halo"/><path class="moon" d="M${x + r * 0.3} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y + r * 0.35}A${r * 0.85} ${r * 0.85} 0 0 1 ${x + r * 0.3} ${y - r}Z"/>`;

/** Firework: rays with a light at each end. */
const firework = (x, y, size, n = 0) => {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    const point = (k) => `${round(Math.cos(angle) * size * k)} ${round(Math.sin(angle) * size * k)}`;
    const end = point(1).split(' ');
    return `<path d="M${point(0.35)}L${point(0.85)}"/><circle cx="${end[0]}" cy="${end[1]}" r="${size / 16}"/>`;
  });
  return `<g transform="translate(${x} ${y})"><g class="firework c${n % LIGHT_COLORS} t${n % 4}">${rays.join('')}</g></g>`;
};

/** The lantern of a lesson: dark until its quiz is passed. */
const lantern = (
  label,
  stars,
) => `<svg class="lantern${stars ? ' lit' : ''}" viewBox="0 0 120 150" aria-hidden="true">
  <path class="wire" d="M60 0V22"/><circle class="lantern-glow" cx="60" cy="80" r="58"/>
  <path class="lantern-cap" d="M42 22h36l6 14H36Z"/>
  <path class="lantern-body" d="M36 36h48q26 44 0 88H36Q10 80 36 36Z"/>
  <path class="lantern-rib" d="M60 36v88M47 36q-17 44 0 88M73 36q17 44 0 88"/>
  <path class="lantern-cap" d="M40 124h40l-5 11H45Z"/><path class="lantern-tail" d="M52 135v11M60 135v14M68 135v11"/>
  <circle class="lantern-plate" cx="60" cy="80" r="25"/><text x="60" y="91" text-anchor="middle">${label}</text></svg>`;
