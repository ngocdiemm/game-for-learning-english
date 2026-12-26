/* Every task is multiple choice: { question, answer, wrong: [three options], why }. */
const ask = (question, answer, wrong, why) => ({ question, answer, wrong, why });

/** All questions of a lesson. The key is saved when an answer is wrong, so new questions go at the end. */
const questionPool = (lesson) =>
  [...lesson.cards.map(({ check }) => check), ...lesson.story.checks, ...lesson.practice].map((item, i) => ({
    ...item,
    lesson,
    key: `${lesson.id}:${i}`,
  }));

/** Questions that make sense on their own: those about the text need the text beside them. */
const standaloneQuestions = (lesson) =>
  questionPool(lesson).filter(
    (item) => !lesson.story.checks.some(({ question }) => question === item.question),
  );

/** Practice questions shown inside the lesson; the others wait for the quiz. */
const PRACTICE_SHOWN = 5;
const practiceOf = (lesson) => questionPool(lesson).slice(-lesson.practice.length).slice(0, PRACTICE_SHOWN);

/** Quiz: first the practice questions the learner has not seen, then others. */
const drawQuiz = (lesson, count) => {
  const pool = standaloneQuestions(lesson);
  const fresh = pool.slice(PRACTICE_SHOWN - lesson.practice.length);
  const seen = pool.slice(0, pool.length - fresh.length);
  return shuffle([...shuffle(fresh), ...shuffle(seen)].slice(0, count));
};

/** Test: spread evenly over the lessons, in the order of the course. */
const drawTest = (lessons, count) => {
  const pools = shuffle(lessons).map((lesson) => shuffle(standaloneQuestions(lesson)));
  const paper = [];
  for (let round = 0; paper.length < count; round++) {
    for (const pool of pools) if (paper.length < count && pool[round]) paper.push(pool[round]);
  }
  return paper.sort((a, b) => a.lesson.index - b.lesson.index);
};

const explanationHtml = ({ answer, why }, chosen) =>
  `<p><b>${chosen === answer ? 'Đúng rồi.' : `Chưa đúng. Đáp án: ${answer}.`}</b> ${why}</p>`;

/** Shows one question. `onAnswer(isRight)` runs once, after the answer. */
const askQuestion = (container, item, onAnswer) => {
  container.innerHTML = `<p class="question">${item.question}</p><div class="options"></div><div class="solution" aria-live="polite"></div>`;
  const options = $('.options', container);
  for (const text of shuffle([item.answer, ...item.wrong])) {
    const isRight = text === item.answer;
    const button = createEl('button', '', text);
    if (isRight) button.dataset.right = '';
    button.onclick = () => {
      for (const other of options.children) other.disabled = true;
      $('[data-right]', options).classList.add('right');
      if (!isRight) button.classList.add('wrong');
      $('.solution', container).innerHTML = explanationHtml(item, text);
      playSound(isRight ? 'good' : 'bad');
      progress.setMissed(item.key, !isRight);
      onAnswer?.(isRight);
    };
    options.append(button);
  }
};
