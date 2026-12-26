/* The course: levels hold chapters, chapters hold lessons.
   Every file in src/lessons calls defineChapter once. The order of the <script> tags
   in index.html is the order of the course. */
const LEVELS = [];
const LESSONS = [];
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV'];

/** @param {{id, letter, title, ride, blurb}} level */
const defineLevel = (level) => LEVELS.push({ ...level, chapters: [] });

/**
 * @param {string} levelId
 * @param {{id, title, blurb, lessons: object[]}} chapter
 * Ids are saved with the stars: never change them once the game is online.
 */
const defineChapter = (levelId, { lessons, ...info }) => {
  const level = LEVELS.find(({ id }) => id === levelId);
  const chapter = { ...info, level, roman: ROMAN[level.chapters.length], lessons: [] };
  chapter.number = `${level.letter}.${chapter.roman}`;
  level.chapters.push(chapter);
  for (const lesson of lessons) {
    if (LESSONS.some(({ id }) => id === lesson.id)) throw new Error(`Lesson "${lesson.id}" is defined twice`);
    const number = `${chapter.number}.${chapter.lessons.length + 1}`;
    const complete = { ...lesson, chapter, level, number, index: LESSONS.length };
    chapter.lessons.push(complete);
    LESSONS.push(complete);
  }
};

const lessonsOf = (part) => LESSONS.filter(({ level, chapter }) => level === part || chapter === part);
