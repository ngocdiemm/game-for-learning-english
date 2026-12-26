/* Reading English aloud with the voice that is built into the browser or the computer. */
const PREFERRED_VOICES = [
  'Samantha',
  'Google US English',
  'Microsoft Aria',
  'Microsoft Jenny',
  'Ava',
  'Allison',
];

const speech = {
  voice: null,

  findVoice() {
    const english = speechSynthesis.getVoices().filter(({ lang }) => /^en[-_]/i.test(lang));
    const byName = PREFERRED_VOICES.map((name) => english.find((voice) => voice.name.startsWith(name)));
    this.voice = byName.find(Boolean) || english.find(({ lang }) => /us/i.test(lang)) || english[0] || null;
  },
  init() {
    if (!('speechSynthesis' in window)) return;
    this.findVoice();
    speechSynthesis.addEventListener?.('voiceschanged', () => this.findVoice());
  },
  stop() {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  },
  /** Reads one text or a list of texts, one after the other. */
  say(texts, rate = 0.92) {
    this.stop();
    if (!this.voice) return false;
    for (const text of [texts].flat()) {
      const utterance = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, '').replace(/’/g, "'"));
      utterance.voice = this.voice;
      utterance.lang = this.voice.lang;
      utterance.rate = rate;
      speechSynthesis.speak(utterance);
    }
    return true;
  },
};
const attribute = (text) =>
  text
    .replace(/<[^>]+>/g, '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;');

/** Round button that reads `text`. Clicks are handled in one place, in app/main.js. */
const speakButton = (text) =>
  `<button class="speak" data-say="${attribute(text)}" aria-label="Nghe câu tiếng Anh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L13 19V5L7.500 9.500Z"/><path class="wave" d="M16 9q2 3 0 6M18.800 6.500q3.800 5.500 0 11"/></svg></button>`;
