(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const languageToggle = $('language-toggle');
  const masterToggle = $('master-toggle');
  const sfxToggle = $('sfx-toggle');
  const music = $('music');
  const clickSound = $('click-sound');
  const volumeSlider = $('music-volume');
  const volumeValue = $('volume-value');
  const preferences = window.BTSPreferences;
  let language = localStorage.getItem('bts-language') === 'fa' ? 'fa' : 'en';
  let masterOn = preferences.isMasterSoundEnabled();
  let sfxOn = preferences.isSfxEnabled();

  function clickFx() { preferences.playSfx(clickSound); }
  function startMusic() { preferences.tryPlayMusic(music); }
  function render() {
    document.documentElement.lang = language;
    document.body.lang = language;
    document.body.dir = language === 'fa' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en][data-fa]').forEach((el) => { el.textContent = el.dataset[language]; });

    languageToggle.classList.toggle('is-on', language === 'fa');
    languageToggle.setAttribute('aria-checked', String(language === 'fa'));
    languageToggle.setAttribute('aria-label', language === 'en' ? 'Switch to Persian' : 'Switch to English');

    masterToggle.classList.toggle('is-on', masterOn);
    masterToggle.setAttribute('aria-checked', String(masterOn));
    masterToggle.setAttribute('aria-label', masterOn ? 'Master sound on' : 'Master sound off');
    $('master-off-label').textContent = language === 'en' ? 'OFF' : 'خاموش';
    $('master-on-label').textContent = language === 'en' ? 'ON' : 'روشن';

    sfxToggle.classList.toggle('is-on', sfxOn);
    sfxToggle.setAttribute('aria-checked', String(sfxOn));
    sfxToggle.setAttribute('aria-label', sfxOn ? 'Sound effects on' : 'Sound effects off');
    $('sfx-off-label').textContent = language === 'en' ? 'OFF' : 'خاموش';
    $('sfx-on-label').textContent = language === 'en' ? 'ON' : 'روشن';

    const value = preferences.getMusicVolume();
    volumeSlider.value = String(value);
    volumeValue.value = `${value}%`;
    volumeValue.textContent = `${value}%`;
  }

  languageToggle.addEventListener('click', () => {
    clickFx();
    language = language === 'en' ? 'fa' : 'en';
    localStorage.setItem('bts-language', language);
    render();
  });
  masterToggle.addEventListener('click', () => {
    masterOn = !masterOn;
    preferences.setMasterSoundEnabled(masterOn);
    render();
    if (masterOn) startMusic(); else music.pause();
    clickFx();
  });
  sfxToggle.addEventListener('click', () => {
    sfxOn = !sfxOn;
    preferences.setSfxEnabled(sfxOn);
    render();
    clickFx();
  });
  volumeSlider.addEventListener('input', () => {
    const value = preferences.setMusicVolume(volumeSlider.value);
    volumeValue.value = `${value}%`;
    volumeValue.textContent = `${value}%`;
    preferences.applyMusicSettings(music);
    if (value > 0 && masterOn) startMusic(); else music.pause();
  });
  render();
  startMusic();
  document.addEventListener('pointerdown', startMusic, { once: true, passive: true });
  document.addEventListener('keydown', startMusic, { once: true });
})();
