(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const languageButton = $('language-button');
  const soundButton = $('sound-button');
  const list = $('credits-list');
  const music = $('music');
  const clickSound = $('click-sound');
  const preferences = window.BTSPreferences;
  let language = localStorage.getItem('bts-language') === 'fa' ? 'fa' : 'en';
  let soundEnabled = preferences.isMasterSoundEnabled();

  function clickFx() { preferences.playSfx(clickSound); }
  function startMusic() { preferences.tryPlayMusic(music); }
  function renderCredits() {
    list.replaceChildren();
    window.BTS_CREDITS.forEach((credit) => {
      const card = document.createElement('article');
      card.className = 'credit-card';
      const role = document.createElement('p');
      role.className = 'credit-role';
      role.textContent = language === 'en' ? credit.role : credit.roleFa;
      card.append(role);
      if (credit.name || credit.nameFa) {
        const name = document.createElement('h2');
        name.className = 'credit-name';
        name.textContent = language === 'en' ? credit.name : credit.nameFa;
        card.append(name);
      }
      if (Array.isArray(credit.people)) {
        const people = document.createElement('div');
        people.className = 'credit-people';
        credit.people.forEach((person) => {
          const personLine = document.createElement('p');
          personLine.className = 'credit-person';
          personLine.textContent = language === 'en' ? person.name : person.nameFa;
          people.append(personLine);
        });
        card.append(people);
      }
      if (Array.isArray(credit.items)) {
        const items = document.createElement('div');
        items.className = 'credit-items';
        credit.items.forEach((item) => {
          const line = document.createElement('p');
          line.className = 'credit-item';
          line.textContent = item;
          items.append(line);
        });
        card.append(items);
      }
      if (credit.detail || credit.detailFa) {
        const detail = document.createElement('p');
        detail.className = 'credit-detail';
        detail.textContent = language === 'en' ? credit.detail : credit.detailFa;
        card.append(detail);
      }
      list.append(card);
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
    renderCredits();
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
