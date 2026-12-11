(() => {
  const dialogues = {
    en: [
      ['smile', 'Hello! Welcome to the video game.'],
      ['smile', "I'm Amyra, and I'll be your guide throughout this experience."],
      ['explain', "Together, we're going to explore the world of video games and discover why they're much more than just entertainment."],
      ['explain', "We'll look at their history, storytelling, visual design, music, sound, and the ways players interact with digital worlds."],
      ['think', 'But have you ever stopped to think about what actually makes a video game a form of media?'],
      ['explain', 'Video games bring together different forms of art, technology, communication, and storytelling in one interactive experience.'],
      ['smile', 'And unlike traditional forms of media, games allow you to become part of the experience itself.'],
      ['think', "From simple pixels on a screen to enormous virtual worlds, there's a lot more to discover than you might expect."],
      ['smile', "So, are you ready to explore what's beyond the screen?"],
      ['smile', "Let's get started!"]
    ],
    fa: [
      ['smile', 'سلام! به این بازی خوش اومدی.'],
      ['smile', 'من آمیرا هستم، و در طول این تجربه قراره راهنماییت کنم.'],
      ['explain', 'قراره باهم وارد دنیای بازی‌های ویدیویی بشیم و کشف کنیم که چرا اونا چیزی خیلی بیشتر از فقط سرگرمی هستن.'],
      ['explain', 'درباره تاریخچه، داستان‌پردازی، طراحی بصری، موسیقی، صدا، و روش تعامل بازیکنا با دنیای دیجیتال صحبت می‌کنیم.'],
      ['think', 'اما تاحالا فکر کردی چی باعث میشه بازی‌های ویدیویی یه نوع رسانه محسوب شن؟'],
      ['explain', 'بازی‌های ویدیویی هنر، فناوری، ارتباطات و داستان‌گویی رو تو تجربه‌ای تعاملی کنار هم قرار می‌دن.'],
      ['smile', 'و برخلاف شکل‌های قدیمی رسانه، بازی‌ها بهتون اجازه می‌دن که بخشی از خود تجربه باشید.'],
      ['think', 'از پیکسل‌های ساده روی صفحه تا یه دنیای مجازی عظیم، خیلی چیزهای بیشتری از چیزی که انتظارشو داری برای کشف وجود داره.'],
      ['smile', 'پس آماده ای که ببینی اون سمت صفحه چیه؟'],
      ['smile', 'بیا شروع کنیم!']
    ]
  };
  const spritePaths = {
    smile: '../amyra-smile.png',
    explain: '../amyra-explain.png',
    think: '../amyra-think.png'
  };
  const intro = document.getElementById('intro-screen');
  const languageButton = document.getElementById('language-button');
  const soundButton = document.getElementById('sound-button');
  const nextButton = document.getElementById('next-button');
  const sprite = document.getElementById('amyra-sprite');
  const speaker = document.getElementById('speaker-name');
  const dialogueText = document.getElementById('dialogue-text');
  const progress = document.getElementById('progress');
  const clickSound = document.getElementById('click-sound');
  const music = document.getElementById('background-music');
  const video = document.getElementById('scene-video');
  let language = localStorage.getItem('bts-language') || 'en';
  let index = 0;
  const preferences = window.BTSPreferences;
  let soundEnabled = preferences.isMasterSoundEnabled();

  function clickFx() {
    preferences.playSfx(clickSound);
  }
  function startMusic() {
    preferences.tryPlayMusic(music);
  }
  function renderDialogue() {
    const [expression, line] = dialogues[language][index];
    sprite.src = spritePaths[expression];
    sprite.alt = language === 'en' ? `Amyra — ${expression}` : `آمیرا — ${expression}`;
    speaker.textContent = language === 'en' ? 'AMYRA' : 'آمیرا';
    dialogueText.textContent = line;
    progress.textContent = `${String(index + 1).padStart(2, '0')} / ${String(dialogues[language].length).padStart(2, '0')}`;
    intro.dir = language === 'fa' ? 'rtl' : 'ltr';
    intro.lang = language;
    languageButton.textContent = language === 'en' ? 'EN' : 'فا';
    languageButton.setAttribute('aria-label', language === 'en' ? 'Switch to Persian' : 'Switch to English');
  }
  function advance() {
    clickFx();
    if (index < dialogues[language].length - 1) {
      index += 1;
      renderDialogue();
      return;
    }
    localStorage.setItem('bts-intro-completed', 'true');
    localStorage.setItem('bts-chapter-select-reached', 'true');
    window.location.href = '../chapters/index.html';
  }
  nextButton.addEventListener('click', advance);
  document.getElementById('dialogue-panel').addEventListener('click', event => { if (event.target !== nextButton) advance(); });
  languageButton.addEventListener('click', () => {
    clickFx();
    language = language === 'en' ? 'fa' : 'en';
    localStorage.setItem('bts-language', language);
    renderDialogue();
  });
  soundButton.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    preferences.setMasterSoundEnabled(soundEnabled);
    soundButton.textContent = soundEnabled ? '♫' : '♪';
    soundButton.setAttribute('aria-label', soundEnabled ? 'Mute all sound' : 'Enable all sound');
    if (soundEnabled) { startMusic(); clickFx(); }
  });
  document.addEventListener('keydown', event => {
    if (event.code === 'Space' || event.code === 'Enter' || event.code === 'ArrowRight' || event.code === 'ArrowLeft') {
      event.preventDefault();
      advance();
    }
    startMusic();
  });
  document.addEventListener('pointerdown', startMusic, { once: true });
  soundButton.textContent = soundEnabled ? '♫' : '♪';
  renderDialogue();
  startMusic();
  video.play().catch(() => {});
})();
