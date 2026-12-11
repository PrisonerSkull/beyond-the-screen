(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const selectionView = $('selection-view');
  const readerView = $('reader-view');
  const optionsHost = $('machine-options');
  const languageButton = $('language-button');
  const soundButton = $('sound-button');
  const music = $('music');
  const clickSound = $('click-sound');
  const background = $('arcade-background');
  const backgroundFallback = $('background-fallback');
  const readerEyebrow = $('reader-eyebrow');
  const readerNumber = $('reader-number');
  const readerTitle = $('reader-title');
  const readingCount = $('reading-count');
  const readingProgress = $('reading-progress');
  const readingText = $('reading-text');
  const readingSource = $('reading-source');
  const previousButton = $('previous-button');
  const nextButton = $('next-button');
  const backToArcadeButton = $('back-to-arcade');
  const preferences = window.BTSPreferences;
  let language = localStorage.getItem('bts-language') === 'fa' ? 'fa' : 'en';
  let soundEnabled = preferences.isMasterSoundEnabled();
  let activeSection = null;
  let panelIndex = 0;

  function clickFx() { preferences.playSfx(clickSound); }
  function startMusic() { preferences.tryPlayMusic(music); }
  function applyLanguage() {
    document.documentElement.lang = language;
    document.body.lang = language;
    document.body.dir = language === 'fa' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en][data-fa]').forEach((element) => { element.textContent = element.dataset[language]; });
    languageButton.textContent = language === 'en' ? 'EN' : 'فا';
    languageButton.setAttribute('aria-label', language === 'en' ? 'Switch to Persian' : 'Switch to English');
    soundButton.textContent = soundEnabled ? '♫' : '♪';
    soundButton.setAttribute('aria-label', soundEnabled ? 'Mute all sound' : 'Enable all sound');
    renderOptions();
    if (activeSection) renderReader();
  }
  function renderOptions() {
    const hotspots = (window.EXTRA_CONTENT_CONFIG && window.EXTRA_CONTENT_CONFIG.hotspots) || [];
    optionsHost.replaceChildren();
    window.EXTRA_CONTENT.forEach((section, index) => {
      const area = hotspots.find((item) => item.id === section.id) || {};
      const left = Number.isFinite(area.left) ? area.left : 6 + index * 14;
      const top = Number.isFinite(area.top) ? area.top : 40;
      const width = Number.isFinite(area.width) ? area.width : 14;
      const height = Number.isFinite(area.height) ? area.height : 27;
      const title = language === 'en' ? section.title.replaceAll(' ', '\n') : section.fa;
      const label = language === 'en' ? section.title : section.fa;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `machine-option${index === 0 ? ' is-selected' : ''}`;
      button.dataset.section = section.id;
      button.style.setProperty('--x', `${left}%`);
      button.style.setProperty('--y', `${top}%`);
      button.style.setProperty('--w', `${width}%`);
      button.style.setProperty('--h', `${height}%`);
      button.setAttribute('aria-label', `${section.id} — ${label}`);
      const titleWrap = document.createElement('span');
      titleWrap.className = 'machine-title';
      const number = document.createElement('span');
      number.className = 'machine-number';
      number.textContent = section.id;
      const titleLabel = document.createElement('span');
      titleLabel.className = 'machine-name';
      titleLabel.textContent = title;
      titleWrap.append(number, titleLabel);
      button.append(titleWrap);
      button.addEventListener('mouseenter', () => selectOption(button));
      button.addEventListener('focus', () => selectOption(button));
      button.addEventListener('click', () => { clickFx(); startMusic(); openSection(section.id); });
      optionsHost.append(button);
    });
  }
  function selectOption(button) {
    optionsHost.querySelectorAll('.machine-option').forEach((item) => item.classList.toggle('is-selected', item === button));
  }
  function openSection(id) {
    activeSection = window.EXTRA_CONTENT.find((item) => item.id === id) || null;
    if (!activeSection) return;
    panelIndex = 0;
    selectionView.hidden = true;
    readerView.hidden = false;
    renderReader();
    setTrack('../audio/chapters-song.mp3');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function renderReader() {
    if (!activeSection) return;
    const isPersian = language === 'fa';
    const panel = activeSection.panels[panelIndex];
    readerEyebrow.textContent = isPersian ? `محتوای تکمیلی · ${activeSection.id}` : `EXTRA CONTENT · ${activeSection.id}`;
    readerNumber.textContent = activeSection.id;
    readerTitle.textContent = isPersian ? activeSection.fa : activeSection.title;
    readingCount.textContent = `${String(panelIndex + 1).padStart(2, '0')} / ${String(activeSection.panels.length).padStart(2, '0')}`;
    readingProgress.style.width = `${((panelIndex + 1) / activeSection.panels.length) * 100}%`;
    readingText.textContent = panel[isPersian ? 'fa' : 'en'];
    readingSource.textContent = isPersian ? activeSection.sourceFa : activeSection.source;
    previousButton.disabled = panelIndex === 0;
    previousButton.textContent = isPersian ? 'قبلی ←' : '← PREVIOUS';
    backToArcadeButton.textContent = isPersian ? 'بازگشت به آرکید' : '← BACK TO ARCADE';
    nextButton.textContent = isPersian
      ? (panelIndex === activeSection.panels.length - 1 ? 'بازگشت به انتخاب ←' : 'بعدی ←')
      : (panelIndex === activeSection.panels.length - 1 ? 'RETURN TO ARCADE →' : 'NEXT →');
  }
  function setTrack(path) {
    if (music.getAttribute('src') !== path) {
      music.src = path;
      music.load();
    }
    startMusic();
  }
  function returnToArcade() {
    activeSection = null; panelIndex = 0;
    readerView.hidden = true; selectionView.hidden = false;
    setTrack('../audio/intro-song.mp3');
    renderOptions(); window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  languageButton.addEventListener('click', () => {
    clickFx(); language = language === 'en' ? 'fa' : 'en';
    localStorage.setItem('bts-language', language); applyLanguage();
  });
  soundButton.addEventListener('click', () => {
    soundEnabled = !soundEnabled; preferences.setMasterSoundEnabled(soundEnabled); applyLanguage(); if (soundEnabled) { startMusic(); clickFx(); }
  });
  previousButton.addEventListener('click', () => {
    if (panelIndex <= 0) return; clickFx(); panelIndex -= 1; renderReader();
  });
  nextButton.addEventListener('click', () => {
    clickFx(); if (!activeSection) return;
    if (panelIndex < activeSection.panels.length - 1) { panelIndex += 1; renderReader(); }
    else returnToArcade();
  });
  backToArcadeButton.addEventListener('click', () => { clickFx(); returnToArcade(); });
  background.addEventListener('error', () => {
    background.hidden = true; backgroundFallback.hidden = false;
  });
  background.addEventListener('loadeddata', () => {
    background.hidden = false; backgroundFallback.hidden = true;
    background.play().catch(() => {});
  });
  document.addEventListener('pointerdown', startMusic, { once: true, passive: true });
  document.addEventListener('keydown', (event) => {
    if (readerView.hidden) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault(); if (event.key === 'ArrowRight') nextButton.click(); else previousButton.click();
    }
  });
  applyLanguage();
  background.play().catch(() => {});
  startMusic();
})();
