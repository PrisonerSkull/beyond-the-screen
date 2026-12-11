/* Shared preferences and audio behavior for Beyond the Screen. */
(() => {
  'use strict';
  const MASTER_KEY = 'bts-master-sound';
  const SFX_KEY = 'bts-sfx';
  const VOLUME_KEY = 'bts-music-volume';
  const LEGACY_SOUND_KEY = 'bts-sound';

  // Preserve settings created by older versions of the project.
  if (localStorage.getItem(SFX_KEY) === null) {
    const legacy = localStorage.getItem(LEGACY_SOUND_KEY);
    localStorage.setItem(SFX_KEY, legacy === 'off' ? 'off' : 'on');
  }
  if (localStorage.getItem(MASTER_KEY) === null) {
    const legacy = localStorage.getItem(LEGACY_SOUND_KEY);
    localStorage.setItem(MASTER_KEY, legacy === 'off' ? 'off' : 'on');
  }
  if (localStorage.getItem(VOLUME_KEY) === null) {
    const legacy = localStorage.getItem(LEGACY_SOUND_KEY);
    localStorage.setItem(VOLUME_KEY, legacy === 'off' ? '0' : '42');
  }

  const clampVolume = (value) => Math.max(0, Math.min(100, Number.isFinite(Number(value)) ? Number(value) : 42));
  const getMusicVolume = () => clampVolume(localStorage.getItem(VOLUME_KEY));
  const setMusicVolume = (value) => {
    const volume = clampVolume(value);
    localStorage.setItem(VOLUME_KEY, String(volume));
    return volume;
  };

  const isMasterSoundEnabled = () => localStorage.getItem(MASTER_KEY) !== 'off';
  const setMasterSoundEnabled = (enabled) => {
    localStorage.setItem(MASTER_KEY, enabled ? 'on' : 'off');
    if (!enabled) {
      document.querySelectorAll('audio').forEach((audio) => audio.pause());
    }
  };
  const isSfxEnabled = () => localStorage.getItem(SFX_KEY) !== 'off';
  const setSfxEnabled = (enabled) => localStorage.setItem(SFX_KEY, enabled ? 'on' : 'off');

  function applyMusicSettings(audio) {
    if (!audio) return 0;
    const canPlay = isMasterSoundEnabled();
    const volume = canPlay ? getMusicVolume() / 100 : 0;
    audio.volume = volume;
    audio.muted = volume === 0;
    return volume;
  }

  const resumeHooks = new WeakMap();
  function tryPlayMusic(audio) {
    const volume = applyMusicSettings(audio);
    if (!audio || volume <= 0) {
      if (audio) audio.pause();
      return Promise.resolve(false);
    }
    let attempt;
    try {
      attempt = audio.play();
    } catch (error) {
      attempt = Promise.reject(error);
    }
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(() => {
        if (resumeHooks.has(audio)) return;
        const resume = () => {
          document.removeEventListener('pointerdown', resume);
          document.removeEventListener('keydown', resume);
          resumeHooks.delete(audio);
          if (applyMusicSettings(audio) > 0) audio.play().catch(() => {});
        };
        resumeHooks.set(audio, resume);
        document.addEventListener('pointerdown', resume, { once: true, passive: true });
        document.addEventListener('keydown', resume, { once: true });
      });
    }
    return attempt || Promise.resolve(true);
  }

  function playSfx(audio) {
    if (!audio || !isMasterSoundEnabled() || !isSfxEnabled()) return;
    audio.volume = 0.75;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }

  window.BTSPreferences = Object.freeze({
    getMusicVolume,
    setMusicVolume,
    isMasterSoundEnabled,
    setMasterSoundEnabled,
    isSfxEnabled,
    setSfxEnabled,
    applyMusicSettings,
    tryPlayMusic,
    playSfx
  });
})();
