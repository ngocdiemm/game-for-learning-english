/* Saved progress. Never change the key, the prefix or the field names once the game is online. */
const STORAGE_KEY = 'bling-park-1';
const BACKUP_PREFIX = 'BLING1.';
const MAX_STARS = 3;

const emptyProgress = () => ({ stars: {}, step: {}, tests: {}, missed: {} });

const progress = {
  /* stars: per lesson, step: open card per lesson, tests: best score per chapter or level,
     missed: keys of questions answered wrongly, waiting for a review */
  data: { ...emptyProgress(), sound: true },

  load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
      for (const field of Object.keys(this.data)) this.data[field] = saved[field] ?? this.data[field];
    } catch (error) {
      /* storage blocked or damaged: start fresh */
    }
  },
  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (error) {
      /* private mode: the game still works, stars just do not persist */
    }
  },

  stars(id) {
    return this.data.stars[id] || 0;
  },
  /** Stars only ever go up. */
  award(id, stars) {
    this.data.stars[id] = Math.max(this.stars(id), stars);
    this.save();
  },

  step(id) {
    return this.data.step[id] || 0;
  },
  setStep(id, step) {
    this.data.step[id] = step;
    this.save();
  },

  testScore(id) {
    return this.data.tests[id] || 0;
  },
  recordTest(id, score) {
    this.data.tests[id] = Math.max(this.testScore(id), score);
    this.save();
  },

  setMissed(key, isMissed) {
    if (isMissed) this.data.missed[key] = 1;
    else delete this.data.missed[key];
    this.save();
  },

  toggleSound() {
    this.data.sound = !this.data.sound;
    this.save();
  },
  reset() {
    Object.assign(this.data, emptyProgress());
    this.save();
  },

  toBackupCode() {
    const { stars, tests } = this.data;
    return BACKUP_PREFIX + btoa(JSON.stringify({ stars, tests }));
  },
  /** Merges a backup code, so no star is ever lost. Returns false if the code is damaged. */
  restore(code) {
    let saved;
    try {
      saved = JSON.parse(atob(code.trim().replace(BACKUP_PREFIX, '').replace(/\s/g, '')));
    } catch (error) {
      return false;
    }
    if (!saved || typeof saved.stars !== 'object' || !saved.stars) return false;
    const read = (value, max) => Math.min(max, Math.max(0, Math.floor(Number(value) || 0)));
    for (const { id } of LESSONS) {
      const stars = read(saved.stars[id], MAX_STARS);
      if (stars) this.award(id, stars);
    }
    for (const part of LEVELS.flatMap((level) => [level, ...level.chapters])) {
      const score = read(saved.tests?.[part.id], testOf(part).length);
      if (score) this.recordTest(part.id, score);
    }
    return true;
  },
};
