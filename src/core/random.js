const randomInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));

/** Fisher-Yates shuffle that leaves the input untouched. */
const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
