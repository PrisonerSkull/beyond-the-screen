(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const list = $('references-list');
  const languageButton = $('language-button');
  const soundButton = $('sound-button');
  const music = $('music');
  const clickSound = $('click-sound');
  const preferences = window.BTSPreferences;
  let language = localStorage.getItem('bts-language') === 'fa' ? 'fa' : 'en';
  let soundEnabled = preferences.isMasterSoundEnabled();

  function clickFx() { preferences.playSfx(clickSound); }
  function startMusic() { preferences.tryPlayMusic(music); }
  function renderReferences() {
    list.replaceChildren();
    window.BTS_REFERENCES.forEach(([categoryEn, categoryFa, sources]) => {
      const section = document.createElement('section');
      section.className = 'reference-group';
      const heading = document.createElement('h2');
      heading.className = 'reference-category';
      heading.textContent = language === 'en' ? categoryEn : categoryFa;
      section.append(heading);
      const cards = document.createElement('div');
      cards.className = 'reference-cards';
      sources.forEach(([title, detail, url, titleFa]) => {
        const card = document.createElement('article');
        card.className = 'reference-card';
        const sourceTitle = document.createElement('h3');
        sourceTitle.className = 'reference-title';
        sourceTitle.textContent = title;
        sourceTitle.lang = 'en';
        sourceTitle.dir = 'ltr';
        const sourceDetail = document.createElement('p');
        sourceDetail.className = 'reference-detail';
        sourceDetail.textContent = detail;
        sourceDetail.lang = 'en';
        sourceDetail.dir = 'ltr';
        const link = document.createElement('a');
        link.className = 'source-link';
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = language === 'en' ? 'OPEN SOURCE ↗' : 'مشاهدهٔ منبع ↗';
        link.setAttribute('aria-label', `${language === 'en' ? 'Open source' : 'مشاهدهٔ منبع'}: ${title}`);
        card.append(sourceTitle, sourceDetail, link);
        cards.append(card);
      });
      section.append(cards);
      list.append(section);
    });
  }
  function render() {
    document.documentElement.lang = language;
    document.body.lang = language;
    document.body.dir = language === 'fa' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en][data-fa]').forEach((el) => { el.textContent = el.dataset[language]; });
    languageButton.textContent = language === 'en' ? 'EN' : 'فا';
    languageButton.setAttribute('aria-label', language === 'en' ? 'Switch to Persian' : 'Switch to English');
    soundButton.textContent = soundEnabled ? '♫' : '♪';
    soundButton.setAttribute('aria-label', soundEnabled ? 'Mute all sound' : 'Enable all sound');
    renderReferences();
  }
  languageButton.addEventListener('click', () => {
    clickFx(); language = language === 'en' ? 'fa' : 'en';
    localStorage.setItem('bts-language', language); render();
  });
  soundButton.addEventListener('click', () => {
    soundEnabled = !soundEnabled; preferences.setMasterSoundEnabled(soundEnabled); render(); if (soundEnabled) { startMusic(); clickFx(); }
  });
  render(); startMusic();
  document.addEventListener('pointerdown', startMusic, { once: true, passive: true });
  document.addEventListener('keydown', startMusic, { once: true });
})();
