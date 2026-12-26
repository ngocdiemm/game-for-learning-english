/* The rides of the park. Each is drawn around (0, 0) = middle of its base on the ground. */
const place = (art, x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`;

const ferrisWheel = () => {
  const [hub, radius, cabins] = [-190, 145, 10];
  const angles = Array.from({ length: cabins }, (_, i) => (i / cabins) * Math.PI * 2);
  const spot = (angle, r) => [round(Math.cos(angle) * r), round(Math.sin(angle) * r)];
  const spokes = angles.map((a) => `<path d="M0 0L${spot(a, radius).join(' ')}"/>`).join('');
  const gondolas = angles.map((a, i) => {
    const [x, y] = spot(a, radius);
    return `<g transform="translate(${x} ${y})"><g class="gondola"><path class="wire" d="M0 0V8"/>
      <path class="c${i % LIGHT_COLORS}" d="M-15 20Q0 -2 15 20Z"/><path class="cabin" d="M-15 20h30v5q0 11-15 11T-15 25Z"/>
      <path class="c${i % LIGHT_COLORS} trim" d="M-15 25h30"/></g></g>`;
  });
  return `<path class="frame" d="M0 ${hub}L-78 0M0 ${hub}L78 0M-46 -78H46"/>
    <g transform="translate(0 ${hub})"><g class="wheel"><g class="spokes">${spokes}<circle r="${radius}"/><circle r="${radius * 0.62}"/></g>
    ${lightRing(0, 0, radius, 30, 3.6)}${lightRing(0, 0, radius * 0.62, 16, 3)}${gondolas.join('')}</g>
    <circle class="hub" r="19"/>${lightRing(0, 0, 12, 6, 2.6)}</g>
    <path class="frame" d="M-100 0H100"/>`;
};

const carouselHorse = (x, y, n) => `<g transform="translate(${x} ${y})"><path class="pole" d="M0 -62V46"/>
  <g class="horse h${n % 2}"><path class="mane c${n % LIGHT_COLORS}" d="M10 -24q-12 5-10 20l-6 2q-4-20 10-27ZM-25 -4q-15 5-11 21 8-2 13-14Z"/>
  <path class="pony" d="M-26 0Q-24 -11 -10 -9L2 -10Q5 -26 18 -30L20 -36 24 -29Q33 -22 34 -14L28 -10 20 -15Q17 -2 16 4L24 15 17 25 13 22 16 15 7 9H-14L-21 14 -19 25 -25 26 -28 13Z"/>
  <path class="c${(n + 2) % LIGHT_COLORS}" d="M-12 -10H4L2 1H-9Z"/><circle class="ink" cx="23" cy="-22" r="1.9"/></g></g>`;

const carousel = () => {
  const stripes = Array.from({ length: 8 }, (_, i) => {
    const [a, b] = [-128 + i * 32, -96 + i * 32];
    return `<path class="${i % 2 ? 'cream' : 'c1'}" d="M0 -222L${a} -146Q${a + 16} -130 ${b} -146Z"/>`;
  });
  return `<path class="floor-glow" d="M-122 -148H122V-28H-122Z"/><path class="mast" d="M-9 -146H9V-26H-9Z"/>
    ${[-84, -30, 30, 84].map((x, i) => carouselHorse(x, -74 + (i % 2) * 8, i)).join('')}
    ${stripes.join('')}<path class="wire" d="M0 -222V-246"/><path class="c0" d="M0 -247L26 -239 0 -231Z"/>
    ${Array.from({ length: 13 }, (_, i) => bulb(-120 + i * 20, -139, 4, i)).join('')}
    <ellipse class="deck" cx="0" cy="-20" rx="142" ry="17"/><path class="deck" d="M-142 -20V-6Q0 22 142 -6V-20Q0 6-142 -20Z"/>
    ${Array.from({ length: 11 }, (_, i) => bulb(-125 + i * 25, round(3 - ((i - 5) * 0.55) ** 2 * 1.6), 3.4, i + 2)).join('')}`;
};

const COASTER_TRACK =
  'M-230 -30C-190 -30-180 -190-130 -190S-80 -40-34 -40S20 -150 66 -150S120 -30 170 -30H235';
const coaster = () => {
  const pillars = [
    [-168, -120],
    [-130, -190],
    [-92, -122],
    [-34, -40],
    [26, -98],
    [66, -150],
    [108, -88],
    [170, -30],
  ];
  const lights = [
    [-204, -44],
    [-181, -88],
    [-163, -138],
    [-130, -190],
    [-98, -140],
    [-78, -86],
    [-34, -40],
    [6, -66],
    [34, -118],
    [66, -150],
    [96, -118],
    [122, -62],
    [170, -30],
    [212, -30],
  ];
  const cart = (
    n,
  ) => `<g class="cart cart${n}"><path class="c${n + 1}" d="M-17 -7V-20Q-17 -25-11 -25H-7V-15H17V-7Q0 -2-17 -7Z"/>
    <circle class="face" cx="2" cy="-23" r="7.500"/><path class="smile" d="M-1 -22q3 3 6 0"/><circle class="ink" cx="-9" cy="-4" r="3"/><circle class="ink" cx="10" cy="-4" r="3"/></g>`;
  return `<g class="frame thin">${pillars.map(([x, y]) => `<path d="M${x} ${y}V0M${x} ${round(y / 2)}L${x + 14} 0"/>`).join('')}</g>
    <path class="track under" d="${COASTER_TRACK}"/><path class="track" d="${COASTER_TRACK}"/>
    ${lights.map(([x, y], i) => bulb(x, y + 9, 3.4, i)).join('')}${[0, 1, 2].map(cart).join('')}`;
};

const castle = () => {
  const tower = (x, width, height, n) => `<path class="wall" d="M${x - width / 2} 0V${-height}h${width}V0Z"/>
    <path class="c${n}" d="M${x - width / 2 - 8} ${-height}L${x} ${-height - width * 1.5}L${x + width / 2 + 8} ${-height}Z"/>
    <path class="wire" d="M${x} ${-height - width * 1.5}v-16"/>${bulb(x, -height - width * 1.5 - 18, 4, n)}
    <path class="window" d="M${x - 6} ${-height + 36}V${-height + 22}a6 6 0 0 1 12 0V${-height + 36}Z"/>`;
  const teeth = Array.from({ length: 6 }, (_, i) => `M${-75 + i * 27} -92v-13h15v13`).join('');
  return `${tower(-52, 38, 150, 3)}${tower(52, 38, 150, 2)}${tower(0, 52, 176, 1)}
    <path class="wall front" d="M-82 0V-92H82V0Z"/><path class="wall front" d="${teeth}Z"/>${tower(-96, 42, 112, 1)}${tower(96, 42, 112, 1)}
    <path class="gate" d="M-24 0V-36a24 24 0 0 1 48 0V0Z"/>${Array.from({ length: 7 }, (_, i) => {
      const angle = Math.PI + (i / 6) * Math.PI;
      return bulb(round(Math.cos(angle) * 32), round(-36 + Math.sin(angle) * 32), 3.4, i);
    }).join('')}
    ${lightString(-74, -84, 74, -84, 12, 9, 3.4)}`;
};

const tent = (n = 1) => `<path class="cream" d="M-62 0L-52 -56H52L62 0Z"/>
  <path class="c${n}" d="M-52 -56h21l-6 56h-25ZM-10 -56h20l3 56h-26ZM31 -56h21l10 56H37Z"/><path class="tent-door" d="M-15 0Q-10 -30 0 -40 10 -30 15 0Z"/>
  <path class="c${n}" d="M0 -106L64 -56q-11 13-21 0-11 13-21 0-11 13-22 0-11 13-22 0-10 13-21 0-10 13-21 0Z"/>
  <path class="wire" d="M0 -106v-14"/>${bulb(0, -122, 4, n + 1)}${[-43, -21, 0, 21, 43].map((x, i) => bulb(x, -48, 3, i)).join('')}`;

const balloons = () =>
  [
    [-24, -100, 0],
    [0, -122, 2],
    [24, -98, 1],
  ]
    .map(
      ([x, y, n]) =>
        `<path class="wire" d="M${x} ${y + 24}Q${x / 3} -40 0 0"/><g class="c${n}"><ellipse cx="${x}" cy="${y}" rx="18" ry="22"/><path d="M${x} ${y + 20}l5 7h-10Z"/></g><ellipse class="shine" cx="${x - 6}" cy="${y - 8}" rx="4" ry="6.500"/>`,
    )
    .join('');

/** Bling the firefly, the guide of the park. `mood`: 'happy' or 'proud'. */
const bling = (mood = 'happy') => `<g class="bling"><circle class="belly-halo" cx="0" cy="-30" r="58"/>
  <g class="wings"><ellipse cx="-36" cy="-68" rx="27" ry="15" transform="rotate(24 -36 -68)"/><ellipse cx="36" cy="-68" rx="27" ry="15" transform="rotate(-24 36 -68)"/></g>
  <path class="feeler" d="M-11 -112q-5 -20-19 -22M11 -112q5 -20 19 -22"/>${bulb(-31, -135, 5, 1)}${bulb(31, -135, 5, 2)}
  <path class="belly" d="M-25 -54Q-30 0 0 0T25 -54Z"/><path class="belly-line" d="M-26 -36Q0 -26 26 -36M-23 -18Q0 -9 23 -18"/>
  <path class="feeler" d="${mood === 'proud' ? 'M-24 -50L-44 -72M24 -50L44 -72' : 'M-24 -50L-40 -34M24 -50L44 -66'}"/>
  <ellipse class="head" cx="0" cy="-84" rx="37" ry="32"/><g class="eyes"><ellipse cx="-14" cy="-84" rx="9" ry="11"/><ellipse cx="14" cy="-84" rx="9" ry="11"/></g>
  <circle class="ink" cx="-12" cy="-83" r="5"/><circle class="ink" cx="12" cy="-83" r="5"/><circle class="shine" cx="-10" cy="-86" r="1.800"/><circle class="shine" cx="14" cy="-86" r="1.800"/>
  <circle class="cheek" cx="-25" cy="-71" r="5"/><circle class="cheek" cx="25" cy="-71" r="5"/><path class="smile light" d="M-7 -69q7 8 14 0"/></g>`;

const RIDES = { wheel: ferrisWheel, carousel, coaster, castle };
