/* Whole pictures made of lights and rides. */
const ground = (
  width,
  y,
  height,
) => `<path class="hill" d="M0 ${y - 26}Q${width * 0.25} ${y - 64} ${width * 0.5} ${y - 30}T${width} ${y - 40}V${height}H0Z"/>
  <path class="ground" d="M0 ${y}Q${width / 2} ${y - 16} ${width} ${y}V${height}H0Z"/>`;

const heroScene =
  () => `<svg class="scene" viewBox="0 0 1400 430" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
  ${starField(1400, 250, 90)}${moon(640, 70, 26)}${firework(1130, 74, 44, 1)}${firework(560, 176, 27, 3)}${firework(1010, 52, 24, 2)}
  ${ground(1400, 398, 430)}
  ${place(castle(), 1000, 392, 0.96)}${place(ferrisWheel(), 795, 398, 1.02)}${place(coaster(), 1262, 398, 0.8)}
  ${place(carousel(), 1085, 412, 0.56)}${place(tent(2), 610, 402, 0.95)}${place(tent(1), 925, 414, 0.6)}
  ${place(balloons(), 690, 408, 0.8)}${lightString(520, 0, 960, 0, 26, 14)}${lightString(960, 0, 1400, 0, 26, 14)}
  <ellipse class="puddle" cx="800" cy="416" rx="170" ry="7"/><ellipse class="puddle" cx="1085" cy="421" rx="100" ry="5"/></svg>`;

const RIDE_VIEW = { wheel: 0.56, carousel: 0.74, coaster: 0.72, castle: 0.72 };

/** The ride of a level, for the head of its page. */
const rideScene = (
  ride,
) => `<svg class="scene" viewBox="0 0 420 220" aria-hidden="true">${starField(420, 130, 26)}
  ${place(RIDES[ride](), 210, ride === 'carousel' ? 194 : 210, RIDE_VIEW[ride])}<path class="ground" d="M20 208Q210 198 400 208V216Q210 210 20 216Z"/></svg>`;

/** Wide banner of a lesson: Bling in front of the ride. */
const lessonScene = (
  ride,
) => `<svg class="scene" viewBox="0 0 800 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  ${starField(800, 120, 44)}${moon(90, 48, 17)}${ground(800, 186, 200)}
  ${place(tent(2), 640, 186, 0.7)}${place(RIDES[ride](), 440, 188, 0.54)}${place(balloons(), 730, 188, 0.7)}${place(tent(1), 80, 188, 0.6)}
  ${place(bling(), 225, 182, 0.86)}${lightString(0, 0, 400, 0, 16, 11, 4)}${lightString(400, 0, 800, 0, 16, 11, 4)}</svg>`;

const blingPicture = (mood) =>
  `<svg class="bling-picture" viewBox="-62 -148 124 154" aria-hidden="true">${bling(mood)}</svg>`;
