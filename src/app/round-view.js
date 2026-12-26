/* A round is a row of questions, one per screen: quiz, test or review.
   Quizzes explain every answer at once. Tests are marked at the end. */
const QUIZ_LENGTH = 10;
const TEST_PASS_SHARE = 0.8;
const STAR_LIMITS = [5, 7, 9];

/** `part` is a chapter or a level. */
const testOf = (part) => {
  const isLevel = LEVELS.includes(part);
  const length = isLevel ? 20 : 10;
  return {
    length,
    pass: length * TEST_PASS_SHARE,
    name: isLevel ? `Bài thi phần ${part.letter}` : 'Kiểm tra chương',
    title: isLevel ? part.title : `Chapter ${part.roman}. ${part.title}`,
  };
};

const starsHtml = (stars) =>
  `<span class="stars" role="img" aria-label="${stars} trên ${MAX_STARS} sao">${Array.from({ length: MAX_STARS }, (_, i) => `<svg viewBox="0 0 24 24" class="${i < stars ? 'on' : ''}"><path d="M12 2.500l2.900 6.200 6.800.8-5 4.700 1.300 6.700L12 17.600l-6 3.300 1.300-6.700-5-4.700 6.800-.8Z"/></svg>`).join('')}</span>`;

const dotsHtml = (paper, results, current) =>
  `<div class="dots" aria-hidden="true">${paper.map((_, i) => `<i class="${i === current ? 'now' : ''} ${results[i] === undefined ? '' : results[i] ? 'ok' : 'no'}"></i>`).join('')}</div>`;

const playRound = ({ kicker, title, paper, isTest, onDone }) => {
  const results = [];
  const answers = [];
  const show = (index) => {
    const item = paper[index];
    const isLast = index === paper.length - 1;
    showScreen(`<article class="panel round">${dotsHtml(paper, isTest ? results.map(() => true) : results, index)}
      <p class="kicker">${kicker}</p><h1 tabindex="-1">${title}</h1><p class="count">Câu ${index + 1} / ${paper.length}</p><div id="question"></div>
      <div class="actions end"><button class="button go" id="next" hidden>${isLast ? 'Xem kết quả' : 'Câu tiếp theo'}</button></div></article>`);
    const next = $('#next');
    const forward = () => (isLast ? onDone(results.filter(Boolean).length, answers) : show(index + 1));
    next.onclick = forward;
    const finish = (isRight, chosen) => {
      results[index] = isRight;
      answers[index] = { item, chosen, isRight };
      next.hidden = false;
    };
    if (isTest) askSilently($('#question'), item, finish);
    else {
      askQuestion($('#question'), item, (isRight) => {
        finish(isRight);
        $('.dots').outerHTML = dotsHtml(paper, results, index);
        next.focus({ preventScroll: true });
        next.scrollIntoView({ block: 'nearest' });
      });
    }
  };
  show(0);
};

/** Test question: the choice can be changed until the next question, nothing is revealed. */
const askSilently = (container, item, onChoose) => {
  container.innerHTML = `<p class="question">${item.question}</p><div class="options"></div>`;
  const options = $('.options', container);
  for (const text of shuffle([item.answer, ...item.wrong])) {
    const button = createEl('button', '', text);
    button.setAttribute('aria-pressed', false);
    button.onclick = () => {
      for (const other of options.children) other.setAttribute('aria-pressed', other === button);
      playSound('tap');
      onChoose(text === item.answer, text);
    };
    options.append(button);
  }
};

const showQuiz = (lesson) =>
  playRound({
    kicker: `Bài ${lesson.number}`,
    title: `Quiz: ${lesson.title}`,
    paper: drawQuiz(lesson, QUIZ_LENGTH),
    onDone: (score) => showQuizResult(lesson, score),
  });

const showQuizResult = (lesson, score) => {
  const stars = STAR_LIMITS.filter((limit) => score >= limit).length;
  if (stars) progress.award(lesson.id, stars);
  playSound(stars ? 'win' : 'bad');
  const isLastOfChapter = lesson === lesson.chapter.lessons.at(-1);
  const following = LESSONS[lesson.index + 1];
  const onward = isLastOfChapter
    ? `<a class="button go" href="#test-${lesson.chapter.id}">Làm bài kiểm tra chương</a>`
    : `<a class="button go" href="#${following.id}">Bài tiếp: ${following.title}</a>`;
  showScreen(`<article class="panel result">${stars ? fireworksHtml() : ''}<div class="result-art">${lantern(lesson.number.split('.').pop(), stars)}${blingPicture(stars ? 'proud' : 'happy')}</div>
    <h1 tabindex="-1">${stars ? 'Đèn sáng rồi!' : 'Đèn chưa sáng'}</h1>${starsHtml(stars)}
    <p class="lead">Bạn đúng ${score} / ${QUIZ_LENGTH} câu. ${stars === MAX_STARS ? 'Bạn nắm rất chắc bài này.' : `Đúng ${STAR_LIMITS[stars]} câu trở lên sẽ được ${stars + 1} sao.`}</p>
    <p class="tip"><b>Ghi nhớ:</b> ${lesson.tip}</p>
    <div class="actions">${stars ? onward : `<a class="button go" href="#${lesson.id}">Đọc lại bài</a>`}<button class="button" id="again">Làm lại quiz</button><a class="button" href="#home">Về công viên</a></div></article>`);
  $('#again').onclick = () => showQuiz(lesson);
};

const showTest = (part) => {
  const test = testOf(part);
  playRound({
    kicker: test.name,
    title: test.title,
    paper: drawTest(lessonsOf(part), test.length),
    isTest: true,
    onDone: (score, answers) => showTestResult(part, score, answers),
  });
};

const showTestResult = (part, score, answers) => {
  const { length, pass, name, title } = testOf(part);
  const isPassed = score >= pass;
  progress.recordTest(part.id, score);
  playSound(isPassed ? 'win' : 'bad');
  const mistakes = answers.filter(({ isRight }) => !isRight);
  const lessons = [...new Set(mistakes.map(({ item }) => item.lesson))];
  const { level } = part;
  const isLastChapter = level && part === level.chapters.at(-1);
  const nextLesson = LESSONS[lessonsOf(part).at(-1).index + 1];
  const onward = isLastChapter
    ? `<a class="button go" href="#test-${level.id}">Thi cả phần ${level.letter}</a>`
    : nextLesson
      ? `<a class="button go" href="#${nextLesson.id}">Học tiếp: ${nextLesson.title}</a>`
      : '';
  const review = mistakes.map(
    ({ item, chosen }) =>
      `<li><p class="question">${item.question}</p><p>Bạn chọn: ${chosen}</p>${explanationHtml(item, chosen)}</li>`,
  );
  showScreen(`<article class="panel result">${isPassed ? fireworksHtml() : ''}<div class="result-art">${blingPicture(isPassed ? 'proud' : 'happy')}</div>
    <p class="kicker">${name}</p><h1 tabindex="-1">${isPassed ? 'Đạt rồi!' : 'Chưa đạt'}</h1>
    <p class="lead">${title}: đúng ${score} / ${length} câu. ${isPassed ? '' : `Cần ${pass} câu để đạt.`}</p>
    ${lessons.length ? `<div class="chips"><b>Nên xem lại:</b>${lessons.map((lesson) => `<a href="#${lesson.id}">${lesson.number} ${lesson.title}</a>`).join('')}</div>` : ''}
    <div class="actions">${isPassed ? onward : ''}<button class="button${isPassed ? '' : ' go'}" id="again">Làm đề khác</button><a class="button" href="#home">Về công viên</a></div>
    ${review.length ? `<h2>Các câu sai</h2><ol class="review">${review.join('')}</ol>` : ''}</article>`);
  $('#again').onclick = () => showTest(part);
};

const reviewPool = () => LESSONS.filter(({ id }) => progress.stars(id)).flatMap(standaloneQuestions);
const isMissed = ({ key }) => progress.data.missed[key] || 0;

/** Ten questions from finished lessons. Questions answered wrongly before come first. */
const showReview = () => {
  const paper = shuffle(reviewPool())
    .sort((a, b) => isMissed(b) - isMissed(a))
    .slice(0, QUIZ_LENGTH);
  playRound({
    kicker: 'Sổ ngữ pháp',
    title: 'Ôn tập',
    paper,
    onDone: (score) => {
      playSound('win');
      showScreen(`<article class="panel result"><div class="result-art">${blingPicture('proud')}</div><h1 tabindex="-1">Ôn xong ${paper.length} câu</h1>
        <p class="lead">Bạn đúng ${score} / ${paper.length} câu. Câu nào sai sẽ quay lại ở lần ôn sau.</p>
        <div class="actions"><button class="button go" id="again">Ôn tiếp</button><a class="button" href="#home">Về công viên</a></div></article>`);
      $('#again').onclick = showReview;
    },
  });
};

const fireworksHtml = () =>
  `<svg class="party" viewBox="0 0 800 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${firework(110, 90, 58, 0)}${firework(690, 80, 62, 1)}${firework(230, 40, 32, 2)}${firework(580, 48, 34, 3)}${firework(60, 220, 34, 4)}${firework(745, 215, 36, 2)}</svg>`;
