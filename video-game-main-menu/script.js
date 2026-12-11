(() => {
  'use strict';
  const screen = document.querySelector('.menu-screen');
  const languageSwitch = document.getElementById('languageSwitch');
  const soundSwitch = document.getElementById('soundSwitch');
  const music = document.getElementById('backgroundMusic');
  const clickSound = document.getElementById('clickSound');
  const video = document.getElementById('backgroundVideo');
  const menuButtons = [...document.querySelectorAll('.menu-button')];
  const overlay = document.getElementById('noticeOverlay');
  const noticeTitle = document.getElementById('notice-title');
  const noticeText = document.getElementById('notice-text');
  const noticeClose = document.getElementById('notice-close');
  const preferences = window.BTSPreferences;
  let isPersian = localStorage.getItem('bts-language') === 'fa';
  let soundEnabled = preferences.isMasterSoundEnabled();

  function playClick() { preferences.playSfx(clickSound); }
  function startMusic() { preferences.tryPlayMusic(music); }
  function setLanguage(persian) {
    isPersian = persian;
    const soundLabel = document.getElementById('soundLabel');
    if (soundLabel) soundLabel.textContent = isPersian ? 'صدا' : 'SOUND';
    localStorage.setItem('bts-language', isPersian ? 'fa' : 'en');
    screen.classList.toggle('is-persian', isPersian);
    screen.lang = isPersian ? 'fa' : 'en';
    screen.dir = 'ltr';
    languageSwitch.classList.toggle('is-on', isPersian);
    languageSwitch.setAttribute('aria-checked', String(isPersian));
    languageSwitch.setAttribute('aria-label', isPersian ? 'Switch to English' : 'Switch to Persian');
    document.querySelectorAll('[data-en][data-fa]').forEach(el => {
      if (el.classList.contains('menu-button')) {
        const label = el.querySelector('.button-label');
        if (label) label.textContent = isPersian ? el.dataset.fa : el.dataset.en;
      } else {
        el.textContent = isPersian ? el.dataset.fa : el.dataset.en;
      }
    });
    document.querySelectorAll('.language-name')[0].textContent = 'ENGLISH';
    document.querySelectorAll('.language-name')[1].textContent = 'فارسی';
    if (!overlay.hidden) updateNoticeLanguage();
  }
  function setMasterSound(on) {
    soundEnabled = on;
    preferences.setMasterSoundEnabled(on);
    soundSwitch.classList.toggle('is-on', on);
    soundSwitch.setAttribute('aria-checked', String(on));
    soundSwitch.setAttribute('aria-label', on ? 'Sound on' : 'Sound off');
    if (on) startMusic();
  }
  function showNotice(titleEn, titleFa, textEn, textFa) {
    noticeTitle.textContent = isPersian ? titleFa : titleEn;
    noticeText.textContent = isPersian ? textFa : textEn;
    noticeClose.textContent = isPersian ? 'بستن' : 'CLOSE';
    overlay.hidden = false;
  }
  function updateNoticeLanguage() {
    if (overlay.dataset.kind === 'continue') {
      showNotice('Before we continue…', 'قبل از ادامه…',
        'You have not reached the chapter-selection screen yet. Select PLAY to start the introduction.',
        'هنوز به صفحهٔ انتخاب فصل‌ها نرسیده‌اید. برای شروع مقدمه، گزینهٔ شروع بازی را انتخاب کنید.');
    }
  }
  function selectButton(button) {
    menuButtons.forEach(item => item.classList.toggle('selected', item === button));
  }
  languageSwitch.addEventListener('click', () => { playClick(); setLanguage(!isPersian); });
  soundSwitch.addEventListener('click', () => { setMasterSound(!soundEnabled); playClick(); });
  noticeClose.addEventListener('click', () => { playClick(); overlay.hidden = true; });
  menuButtons.forEach(button => {
    button.addEventListener('mouseenter', () => selectButton(button));
    button.addEventListener('focus', () => selectButton(button));
    button.addEventListener('click', () => {
      playClick();
      selectButton(button);
      const action = button.dataset.action;
      if (action === 'play') {
        localStorage.removeItem('bts-completed');
        localStorage.removeItem('bts-last-completed');
        localStorage.setItem('bts-unlocked', '1');
        localStorage.setItem('bts-current-chapter', '01');
        localStorage.removeItem('bts-intro-completed');
        localStorage.removeItem('bts-chapter-select-reached');
        window.location.href = '../video_game_intro_starter/index.html';
      } else if (action === 'continue') {
        if (localStorage.getItem('bts-intro-completed') === 'true' && localStorage.getItem('bts-chapter-select-reached') === 'true') {
          window.location.href = '../chapters/index.html';
        } else {
          overlay.dataset.kind = 'continue';
          updateNoticeLanguage();
          overlay.hidden = false;
        }
      } else if (action === 'settings') {
        window.location.href = '../settings/index.html';
      } else if (action === 'credits') {
        window.location.href = '../credits/index.html';
      } else if (action === 'extra-content') {
        window.location.href = '../extra-content/index.html';
      } else if (action === 'references') {
        window.location.href = '../references/index.html';
      }
      startMusic();
    });
  });
  setLanguage(isPersian);
  setMasterSound(soundEnabled);
  video.muted = true;
  video.play().catch(() => {});
  // Attempt audible autoplay immediately. The shared helper retries after the
  // first ordinary gesture only when the browser blocks autoplay.
  startMusic();
  document.addEventListener('pointerdown', startMusic, { once: true, passive: true });
  document.addEventListener('keydown', startMusic, { once: true });
})();
