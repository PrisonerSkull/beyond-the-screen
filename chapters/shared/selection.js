(() => {
  'use strict';
  const list = document.getElementById('chapter-list');
  const langButton = document.getElementById('language-button');
  const soundButton = document.getElementById('sound-button');
  const music = document.getElementById('music');
  const clickSound = document.getElementById('click-sound');
  const progressMessage = document.getElementById('progress-message');
  const preferences = window.BTSPreferences;
  let language = localStorage.getItem('bts-language') || 'en';
  let soundEnabled = preferences.isMasterSoundEnabled();
  const completed = () => JSON.parse(localStorage.getItem('bts-completed') || '[]');
  const unlocked = () => Math.max(1, Number(localStorage.getItem('bts-unlocked') || 1));
  function clickFx() { preferences.playSfx(clickSound); }
  function startMusic() { preferences.tryPlayMusic(music); }
  function render() {
    document.body.lang = language;
    document.body.dir = language === 'fa' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en][data-fa]').forEach(el => { el.textContent = el.dataset[language]; });
    langButton.textContent = language === 'en' ? 'EN' : 'فا';
    langButton.setAttribute('aria-label', language === 'en' ? 'Switch to Persian' : 'Switch to English');
    soundButton.textContent = soundEnabled ? '♫' : '♪';
    soundButton.setAttribute('aria-label', soundEnabled ? 'Mute all sound' : 'Enable all sound');
    const done = completed();
    const next = window.CHAPTERS.find(c => !done.includes(c.id));
    if (next) progressMessage.textContent = language === 'en'
      ? (done.length ? `NEXT UP  ·  CHAPTER ${next.id}` : 'YOUR FIRST CHAPTER IS READY')
      : (done.length ? `فصل بعدی  ·  ${next.id}` : 'فصل اول آماده است');
    else progressMessage.textContent = language === 'en' ? 'ALL SIX CHAPTERS COMPLETED' : 'هر شش فصل را به پایان رسانده‌اید';
    list.innerHTML = window.CHAPTERS.map(chapter => {
      const isOpen = Number(chapter.id) <= unlocked();
      const isDone = done.includes(chapter.id);
      const isNext = next && chapter.id === next.id;
      const chapterLabel = language === 'en' ? `CHAPTER ${chapter.id}:` : `فصل ${chapter.id}:`;
      const title = language === 'en' ? chapter.title : chapter.fa;
      const state = isDone ? (language === 'en' ? 'COMPLETED' : 'تکمیل‌شده') : isOpen ? (language === 'en' ? 'AVAILABLE' : 'در دسترس') : (language === 'en' ? 'LOCKED' : 'قفل‌شده');
      const status = isDone ? '✓' : isOpen ? '›' : '<span class="lock-icon" aria-hidden="true"></span>';
      return `<button class="chapter-card ${isNext ? 'is-next' : ''}" type="button" data-chapter="${chapter.id}" ${isOpen ? '' : 'disabled'} aria-label="${chapterLabel} — ${title} ${state}"><span class="chapter-copy"><span class="chapter-label">${chapterLabel}</span><span class="chapter-title">${title}</span></span><span class="chapter-status">${status}</span></button>`;
    }).join('');
    list.querySelectorAll('.chapter-card:not(:disabled)').forEach(button => {
      button.addEventListener('click', () => {
        clickFx(); localStorage.setItem('bts-current-chapter', button.dataset.chapter);
        window.location.href = `${window.CHAPTERS.find(c => c.id === button.dataset.chapter).slug}/index.html`;
      });
    });
    startMusic();
  }
  langButton.addEventListener('click', () => { clickFx(); language = language === 'en' ? 'fa' : 'en'; localStorage.setItem('bts-language', language); render(); });
  soundButton.addEventListener('click', () => { soundEnabled = !soundEnabled; preferences.setMasterSoundEnabled(soundEnabled); render(); if (soundEnabled) { startMusic(); clickFx(); } });
  document.addEventListener('pointerdown', startMusic, { once: true, passive: true });
  document.addEventListener('keydown', startMusic, { once: true });
  render();
})();
