/* Screens and URL hash: #home, #<lesson id>, #test-<level or chapter id>, #review. */
const TEST_HASH = 'test-';

const focusTitle = () => {
  scrollTo(0, 0);
  $('#stage h1')?.focus({ preventScroll: true });
};

const showScreen = (html) => {
  speech.stop();
  $('#home').hidden = true;
  $('#play').hidden = false;
  $('#stage').innerHTML = html;
  focusTitle();
};

const openRoute = () => {
  const hash = decodeURIComponent(location.hash.slice(1));
  const lesson = LESSONS.find(({ id }) => id === hash);
  const part = LEVELS.flatMap((level) => [level, ...level.chapters]).find(
    ({ id }) => TEST_HASH + id === hash,
  );
  speech.stop();
  const level = lesson?.level || part?.level || part;
  $('#stage').className = `wrap ${level?.id || ''}`;
  if (lesson || part) {
    home.tab = level.id;
    home.chapters[level.id] = lesson?.chapter.id || (part === level ? home.chapters[level.id] : part.id);
  }
  if (lesson) showLesson(lesson);
  else if (part) showTest(part);
  else if (hash === 'review' && countLit(LESSONS)) showReview();
  else {
    showHome();
    scrollTo(0, 0);
  }
};

const updateSoundButtons = () => {
  for (const button of document.querySelectorAll('.sound')) {
    button.textContent = progress.data.sound ? 'Âm thanh: bật' : 'Âm thanh: tắt';
    button.setAttribute('aria-pressed', progress.data.sound);
  }
};

const handleClick = (event) => {
  const speaker = event.target.closest('[data-say]');
  const tab = event.target.closest('[role="tab"]');
  const link = event.target.closest('a[href^="#"]');
  if (speaker) speech.say(speaker.dataset.say);
  if (tab) selectTab({ group: tab.dataset.group, tab: tab.dataset.tab });
  if (link && link.getAttribute('href') === location.hash) openRoute(); // same page again
  if (event.target.closest('.sound')) {
    progress.toggleSound();
    updateSoundButtons();
    playSound('tap');
  }
};

/** Arrow keys, Home and End move between the tabs of one row. */
const handleKeys = (event) => {
  const tab = event.target.closest('[role="tab"]');
  if (!tab) return;
  const tabs = [...tab.parentElement.children];
  const index = tabs.indexOf(tab);
  const target = {
    ArrowRight: tabs[(index + 1) % tabs.length],
    ArrowLeft: tabs.at(index - 1),
    Home: tabs[0],
    End: tabs.at(-1),
  }[event.key];
  if (!target) return;
  event.preventDefault();
  selectTab({ group: target.dataset.group, tab: target.dataset.tab });
};

progress.load();
speech.init();
$('#hero-scene').innerHTML = heroScene();
updateSoundButtons();
document.addEventListener('click', handleClick);
document.addEventListener('keydown', handleKeys);
addEventListener('hashchange', openRoute);
openRoute();
