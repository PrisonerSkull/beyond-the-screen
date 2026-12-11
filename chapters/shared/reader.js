(() => {
  'use strict';
  const chapterId = document.body.dataset.chapter;
  const chapter = window.CHAPTER_CONTENT.find(item => item.id === chapterId);
  const langButton = document.getElementById('language-button');
  const soundButton = document.getElementById('sound-button');
  const music = document.getElementById('music');
  const clickSound = document.getElementById('click-sound');
  const textBox = document.getElementById('dialogue-text');
  const nextButton = document.getElementById('next-button');
  const pageCount = document.getElementById('page-count');
  const chapterTitle = document.getElementById('chapter-title');
  const chapterEyebrow = document.getElementById('chapter-eyebrow');
  const number = document.getElementById('chapter-number');
  const overlay = document.getElementById('completion-overlay');
  const completionEyebrow = document.getElementById('completion-eyebrow');
  const completionTitle = document.getElementById('completion-title');
  const completionText = document.getElementById('completion-text');
  const nextChapterButton = document.getElementById('next-chapter-button');
  const extraContentButton = document.getElementById('extra-content-button');
  const preferences = window.BTSPreferences;
  let language = localStorage.getItem('bts-language') || 'en';
  let soundEnabled = preferences.isMasterSoundEnabled();
  let panelIndex = 0;

  function clickFx() { preferences.playSfx(clickSound); }
  function startMusic() { preferences.tryPlayMusic(music); }
  function render() {
    const title = language === 'en' ? chapter.title : chapter.fa;
    document.body.lang = language;
    document.body.dir = language === 'fa' ? 'rtl' : 'ltr';
    chapterTitle.textContent = title;
    chapterEyebrow.textContent = language === 'en' ? `BEYOND THE SCREEN  ·  CHAPTER ${chapter.id}` : `آن‌سوی صفحه  ·  فصل ${chapter.id}`;
    number.textContent = chapter.id;
    textBox.textContent = chapter.blocks[panelIndex][language === 'en' ? 0 : 1];
    pageCount.textContent = `${String(panelIndex + 1).padStart(2, '0')} / ${String(chapter.blocks.length).padStart(2, '0')}`;
    nextButton.textContent = language === 'en'
      ? (panelIndex === chapter.blocks.length - 1 ? 'FINISH CHAPTER  ✓' : 'CONTINUE  →')
      : (panelIndex === chapter.blocks.length - 1 ? 'پایان فصل  ✓' : 'ادامه  ←');
    langButton.textContent = language === 'en' ? 'EN' : 'فا';
    langButton.setAttribute('aria-label', language === 'en' ? 'Switch to Persian' : 'Switch to English');
    soundButton.textContent = soundEnabled ? '♫' : '♪';
    soundButton.setAttribute('aria-label', soundEnabled ? 'Mute all sound' : 'Enable all sound');
  }
  function renderCompletion() {
    const isLast = chapter.id === '06';
    completionEyebrow.textContent = language === 'en' ? 'CHAPTER COMPLETE' : 'پایان فصل';
    completionTitle.textContent = language === 'en' ? 'Good Job!' : 'آفرین!';
    completionText.textContent = language === 'en'
      ? (isLast
          ? 'you’ve completed all six chapter. you can check out the arcade (extra content) for more about video games or return to the chapter screen.'
          : `You completed Chapter ${chapter.id} — ${chapter.title}. The next chapter is now unlocked.`)
      : (isLast
          ? 'هر شیش تا فصل رو تموم کردی. اگه دوست داشتی تا با بازی هایی ویدیویی بیشتر آشنا بشی میتونی یه سر به آرکید (محتوا تکمیلی) هم بزنی یا اینکه به صفحه اصلی برگردی.'
          : `فصل ${chapter.id} ${chapter.fa} رو تموم کردی، تبریک میگم! فصل بعدی الان باز شده.`);
    nextChapterButton.textContent = language === 'en' ? (isLast ? 'BACK TO CHAPTERS  →' : 'NEXT CHAPTER  →') : (isLast ? 'بازگشت به فصل‌ها  ←' : 'فصل بعدی  ←');
    if (extraContentButton) {
      extraContentButton.hidden = !isLast;
      extraContentButton.textContent = language === 'en' ? 'EXPLORE EXTRA CONTENT  →' : 'مشاهدهٔ محتوای تکمیلی  ←';
    }
  }
  function completeChapter() {
    const done = JSON.parse(localStorage.getItem('bts-completed') || '[]');
    if (!done.includes(chapter.id)) done.push(chapter.id);
    done.sort();
    localStorage.setItem('bts-completed', JSON.stringify(done));
    localStorage.setItem('bts-last-completed', chapter.id);
    localStorage.setItem('bts-unlocked', String(Math.min(6, Math.max(Number(localStorage.getItem('bts-unlocked') || 1), Number(chapter.id) + 1))));
    renderCompletion();
    overlay.hidden = false;
  }
  nextButton.addEventListener('click', () => {
    clickFx();
    if (panelIndex < chapter.blocks.length - 1) { panelIndex += 1; render(); }
    else completeChapter();
  });
  nextChapterButton.addEventListener('click', () => { clickFx(); window.location.href = '../index.html'; });
  if (extraContentButton) extraContentButton.addEventListener('click', clickFx);
  langButton.addEventListener('click', () => {
    clickFx(); language = language === 'en' ? 'fa' : 'en';
    localStorage.setItem('bts-language', language); render();
    if (!overlay.hidden) renderCompletion();
  });
  soundButton.addEventListener('click', () => {
    soundEnabled = !soundEnabled; preferences.setMasterSoundEnabled(soundEnabled); render(); if (soundEnabled) { startMusic(); clickFx(); }
  });
  document.addEventListener('pointerdown', startMusic, { once: true, passive: true });
  document.addEventListener('keydown', event => {
    if (!overlay.hidden) return;
    if (event.code === 'Space' || event.code === 'Enter' || event.code === 'ArrowRight' || event.code === 'ArrowLeft') {
      event.preventDefault(); nextButton.click();
    }
  });
  render();
  if (extraContentButton) extraContentButton.hidden = true;
  startMusic();
})();
