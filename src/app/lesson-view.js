/* A lesson, one small screen at a time: overview, cards, text, practice, then the quiz. */
const checkBox = (container, item, title = 'Thử ngay') => {
  const box = container.appendChild(createEl('section', 'check', `<h2>${title}</h2><div></div>`));
  askQuestion(box.lastChild, item);
};

const overviewScreen = (lesson) => (container) => {
  container.innerHTML = `<div class="banner">${lessonScene(lesson.level.ride)}</div>
    <p class="kicker">Bài ${lesson.number}, Chapter ${lesson.chapter.roman}: ${lesson.chapter.title}</p>
    <h1 tabindex="-1">${lesson.title} <small lang="en">${lesson.english}</small></h1><p class="lead">${lesson.goal}</p>
    <ol class="plan">${lesson.cards.map(({ title }) => `<li>${title}</li>`).join('')}<li>Đọc trong ngữ cảnh: ${lesson.story.title}</li></ol>`;
};

const cardHead = ({ cards }, index) =>
  `<p class="kicker">Phần ${index + 1} / ${cards.length}</p><h1 tabindex="-1">${cards[index].title}</h1>`;

const cardText = (lesson, index) => `<div class="text">${renderText(lesson.cards[index].text)}</div>`;

/** Wide screens show a card and its question side by side, phones one after the other. */
const isPhone = () => innerWidth < 900;
const cardScreens = (lesson, index) => {
  const check = (container) => checkBox(container, questionPool(lesson)[index]);
  if (!isPhone()) {
    return [
      (container) => {
        container.innerHTML = `${cardHead(lesson, index)}<div class="split">${cardText(lesson, index)}<div></div></div>`;
        check($('.split', container).lastChild);
      },
    ];
  }
  return [
    (container) => {
      container.innerHTML = cardHead(lesson, index) + cardText(lesson, index);
    },
    (container) => {
      container.innerHTML = cardHead(lesson, index);
      check(container);
    },
  ];
};

const storyLines = (lines) =>
  `<ul class="talk">${lines
    .map(
      ([english, vietnamese]) =>
        `<li>${speakButton(english)}<span><span lang="en">${english}</span><small>${vietnamese}</small></span></li>`,
    )
    .join('')}</ul>`;

const storyScreen =
  ({ story }) =>
  (container) => {
    container.innerHTML = `<p class="kicker">Đọc trong ngữ cảnh</p><h1 tabindex="-1">${story.title}</h1>
    <div class="talk-tools"><button class="speak wide" id="play-all">Nghe cả đoạn</button><button class="speak wide" id="toggle-vi">Ẩn tiếng Việt</button></div>
    ${storyLines(story.lines)}`;
    $('#play-all').hidden = !speech.voice;
    $('#play-all').onclick = () =>
      speech.say(story.lines.map(([english]) => english.replace(/<[^>]+>/g, '')));
    $('#toggle-vi').onclick = ({ currentTarget }) => {
      const isHidden = $('.talk', container).classList.toggle('english-only');
      currentTarget.textContent = isHidden ? 'Hiện tiếng Việt' : 'Ẩn tiếng Việt';
    };
  };

const storyCheckScreen = (lesson, index) => (container) => {
  container.innerHTML = `<p class="kicker">Đọc trong ngữ cảnh, câu ${index + 1} / ${lesson.story.checks.length}</p><h1 tabindex="-1">${lesson.story.title}</h1>
    <details class="again"><summary>Xem lại đoạn văn</summary>${storyLines(lesson.story.lines)}</details>`;
  checkBox(container, questionPool(lesson)[lesson.cards.length + index], 'Vì sao dùng như vậy?');
};

const practiceScreen = (item, index, total) => (container) => {
  container.innerHTML = `<p class="kicker">Luyện tập ${index + 1} / ${total}</p><h1 tabindex="-1">Chọn câu trả lời đúng</h1><div class="check"></div>`;
  askQuestion(container.lastChild, item);
};

const lessonScreens = (lesson) => {
  const practice = practiceOf(lesson);
  return [
    overviewScreen(lesson),
    ...lesson.cards.flatMap((_, i) => cardScreens(lesson, i)),
    storyScreen(lesson),
    ...lesson.story.checks.map((_, i) => storyCheckScreen(lesson, i)),
    ...practice.map((item, i) => practiceScreen(item, i, practice.length)),
  ];
};

const showLesson = (lesson) => {
  const screens = lessonScreens(lesson);
  const last = screens.length - 1;
  const show = (step) => {
    progress.setStep(lesson.id, step === last ? 0 : step);
    showScreen(`<article class="panel lesson"><div class="meter" role="img" aria-label="Màn ${step + 1} trên ${last + 1}"><i style="width:${(step / last) * 100}%"></i></div><div id="screen"></div>
      <div class="actions between">${step ? '<button class="button" id="back">Quay lại</button>' : '<a class="button" href="#home">Về công viên</a>'}
        <button class="button go" id="next">${step === last ? 'Làm quiz' : step ? 'Tiếp' : 'Bắt đầu'}</button></div></article>`);
    screens[step]($('#screen'));
    if (step) $('#back').onclick = () => show(step - 1);
    $('#next').onclick = () => (step === last ? showQuiz(lesson) : show(step + 1));
    focusTitle();
  };
  show(Math.min(progress.step(lesson.id), last));
};
