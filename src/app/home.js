/* Home page: the open level or the grammar notebook. */
const NOTEBOOK = 'notes';
const home = { tab: null, chapters: {} };

const countLit = (lessons) => lessons.filter(({ id }) => progress.stars(id)).length;
const nextLesson = () => LESSONS.find(({ id }) => !progress.stars(id));

const tabHtml = (group, id, isOpen, content) =>
  `<button role="tab" id="tab-${id}" data-group="${group}" data-tab="${id}" aria-selected="${isOpen}" tabindex="${isOpen ? 0 : -1}">${content}</button>`;

const levelTabs = () =>
  LEVELS.map((level) => {
    const lessons = lessonsOf(level);
    return tabHtml(
      'level',
      level.id,
      home.tab === level.id,
      `<span class="letter ${level.id}">${level.letter}</span><span><b>${level.title}</b><small>${countLit(lessons)}/${lessons.length} đèn</small></span>`,
    );
  }).join('') +
  tabHtml(
    'level',
    NOTEBOOK,
    home.tab === NOTEBOOK,
    '<span class="letter notes"><svg viewBox="0 0 24 24"><path d="M4 5q4-2 8 0 4-2 8 0v14q-4-2-8 0-4-2-8 0ZM12 5v14"/></svg></span><span><b>Sổ ngữ pháp</b><small>Tra và ôn lại</small></span>',
  );

const testCard = (part) => {
  const { length, pass, name, title } = testOf(part);
  const best = progress.testScore(part.id);
  const status = !best
    ? `${length} câu trắc nghiệm, đúng ${pass} câu là đạt.`
    : `Điểm cao nhất: ${best}/${length}. ${best >= pass ? 'Đã đạt.' : `Cần ${pass} câu để đạt.`}`;
  return `<div class="ticket${best >= pass ? ' passed' : ''}"><div><b>${name}: ${title}</b><p>${status}</p></div><a class="button go" href="#test-${part.id}">${best ? 'Làm lại' : 'Vào thi'}</a></div>`;
};

const lanternLink = (lesson, i) => {
  const stars = progress.stars(lesson.id);
  return `<li><a class="lantern-link${lesson === nextLesson() ? ' now' : ''}" href="#${lesson.id}" aria-label="Bài ${lesson.number}: ${lesson.title}, ${stars} trên ${MAX_STARS} sao">${lantern(i + 1, stars)}
    <small>${lesson.number}</small><b>${lesson.title}</b><span lang="en">${lesson.english}</span>${starsHtml(stars)}</a></li>`;
};

const chapterHtml = (
  chapter,
) => `<section class="chapter" role="tabpanel" aria-labelledby="tab-${chapter.id}">
  <h2>Chapter ${chapter.roman}. ${chapter.title}</h2><p>${chapter.blurb}</p>
  <ol class="lanterns">${chapter.lessons.map(lanternLink).join('')}</ol>${testCard(chapter)}</section>`;

const levelHtml = (level) => {
  const lessons = lessonsOf(level);
  const open = level.chapters.find(({ id }) => id === home.chapters[level.id]) || level.chapters[0];
  const tabs = level.chapters.map((chapter) =>
    tabHtml(
      'chapter',
      chapter.id,
      chapter === open,
      `<small>Chapter ${chapter.roman}</small><b>${chapter.title}</b><small>${countLit(chapter.lessons)}/${chapter.lessons.length} đèn</small>`,
    ),
  );
  return `<header class="level-head"><div><h1>${level.letter}. ${level.title}</h1><p class="lead">${level.blurb}</p>
      <div class="meter"><i style="width:${(countLit(lessons) / lessons.length) * 100}%"></i></div><p class="meter-text">Đã thắp ${countLit(lessons)} trên ${lessons.length} đèn</p></div>${rideScene(level.ride)}</header>
    <div class="chapter-tabs" role="tablist" aria-label="Các chương">${tabs.join('')}</div>${chapterHtml(open)}${testCard(level)}`;
};

/** Formulas and tables of a lesson, for looking things up. */
const lessonNotes = (lesson) =>
  lesson.cards
    .map(({ title, text }) => [title, text.split('\n').filter((line) => /^[=#] /.test(line))])
    .filter(([, lines]) => lines.length)
    .map(([title, lines]) => `<h3>${title}</h3><div class="text">${renderText(lines.join('\n'))}</div>`)
    .join('');

const noteHtml = (lesson) =>
  `<details><summary>${lesson.number} ${lesson.title}</summary>${lessonNotes(lesson)}<p class="tip"><b>Ghi nhớ:</b> ${lesson.tip}</p><a class="button" href="#${lesson.id}">Học lại bài này</a></details>`;

const notebookHtml = () => {
  const done = countLit(LESSONS);
  const missed = reviewPool().filter(isMissed).length;
  const groups = LEVELS.map(
    (level) =>
      `<section class="book"><h2>${level.letter}. ${level.title}</h2>${lessonsOf(level).map(noteHtml).join('')}</section>`,
  );
  return `<header class="book-head">${blingPicture('happy')}<div><h1>Sổ ngữ pháp</h1><p class="lead">Mở một bài để xem nhanh công thức và bảng. ${
    done
      ? missed
        ? `Bạn có ${missed} câu từng làm sai đang chờ ôn lại.`
        : 'Không có câu sai nào đang chờ ôn lại.'
      : 'Thắp đèn bài đầu tiên để mở phần ôn tập.'
  }</p>${done ? '<a class="button go" href="#review">Ôn 10 câu</a>' : ''}</div></header>
    ${groups.join('')}
    <section class="save"><h2>Giữ đèn khi đổi máy</h2><p>Đèn và sao chỉ lưu trong trình duyệt này. Sao chép mã rồi dán vào máy mới để mang theo.</p>
      <textarea id="backup-code" rows="3" aria-label="Mã lưu"></textarea><div class="actions"><button class="button" id="backup-copy">Sao chép mã</button><button class="button" id="backup-restore">Khôi phục từ mã</button><button class="button quiet" id="reset">Xóa tiến độ</button></div><p id="backup-status" role="status"></p></section>`;
};

const initNotebook = () => {
  const field = $('#backup-code');
  const status = $('#backup-status');
  $('#backup-copy').onclick = () => {
    field.value = progress.toBackupCode();
    field.select();
    let isCopied = false;
    try {
      isCopied = document.execCommand('copy'); // also works when the page is opened from disk
    } catch (error) {
      /* the code stays selected, so it can be copied by hand */
    }
    status.textContent = isCopied
      ? 'Đã sao chép. Bạn cất mã này ở nơi an toàn nhé.'
      : 'Mã đã được chọn, bạn sao chép bằng tay nhé.';
  };
  $('#backup-restore').onclick = () => {
    if (!progress.restore(field.value)) {
      status.textContent = `Mã chưa đúng. Bạn dán cả mã, bắt đầu bằng ${BACKUP_PREFIX}`;
      return;
    }
    showHome();
    $('#backup-status').textContent = 'Đã khôi phục các đèn của bạn.';
  };
  const reset = $('#reset');
  reset.onclick = () => {
    if (!reset.dataset.sure) {
      reset.dataset.sure = '1';
      reset.textContent = 'Bấm lần nữa để xóa hết';
      return;
    }
    progress.reset();
    showHome();
  };
};

const renderTabs = () => {
  const level = LEVELS.find(({ id }) => id === home.tab);
  $('#level-tabs').innerHTML = levelTabs();
  const panel = $('#panel');
  panel.className = `wrap ${home.tab}`;
  panel.innerHTML = level ? levelHtml(level) : notebookHtml();
  if (!level) initNotebook();
};

const selectTab = ({ group, tab }) => {
  if (group === 'level') home.tab = tab;
  else home.chapters[home.tab] = tab;
  renderTabs();
  const top = $('#level-tabs').parentElement.offsetTop;
  if (scrollY > top) scrollTo(0, top);
  $(`#tab-${tab}`).focus({ preventScroll: true });
};

const showHome = () => {
  const lesson = nextLesson() || LESSONS[0];
  const done = countLit(LESSONS);
  if (!home.tab) {
    home.tab = lesson.level.id;
    home.chapters[lesson.level.id] = lesson.chapter.id;
  }
  $('#continue').textContent = `${done ? 'Học tiếp' : 'Bắt đầu'}: ${lesson.title}`;
  $('#continue').href = `#${lesson.id}`;
  $('#lit-count').textContent = done
    ? `${done} trên ${LESSONS.length} đèn đã sáng`
    : `${LESSONS.length} chiếc đèn đang chờ bạn thắp`;
  $('#home').hidden = false;
  $('#play').hidden = true;
  renderTabs();
};
