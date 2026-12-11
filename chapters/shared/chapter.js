
const d=window.CHAPTER_DATA, body=document.body, langBtn=document.getElementById('lang'), soundBtn=document.getElementById('sound');
const music=document.getElementById('music'), click=document.getElementById('click');
const prefs=window.BTSPreferences; let lang=localStorage.getItem('bts-language')||'en', panel=0, sound=prefs.isMasterSoundEnabled();
function audioTry(){prefs.tryPlayMusic(music);}
function clickFx(){prefs.playSfx(click);}
function syncAudio(){soundBtn.textContent=sound?'♫':'♪';soundBtn.setAttribute('aria-label',sound?'Mute all sound':'Enable all sound');audioTry();}
function localizeStatic(){body.dir=lang==='fa'?'rtl':'ltr';body.lang=lang;document.querySelectorAll('[data-en][data-fa]').forEach(el=>{el.textContent=el.dataset[lang];});langBtn.textContent=lang==='en'?'EN':'فا';}
function renderChapterNav(){
 const nav=document.getElementById('chapter-nav'); if(!nav)return;
 const unlocked=Number(localStorage.getItem('bts-unlocked')||1), completed=JSON.parse(localStorage.getItem('bts-completed')||'[]');
 nav.innerHTML=(window.CHAPTERS||[]).map(c=>{const open=Number(c.id)<=unlocked,active=c.id===d.id,done=completed.includes(c.id),label=lang==='en'?c.title:c.fa;
 return `<a class="chapter-nav-item ${active?'active':''} ${open?'':'locked'}" ${open?`href="../${c.slug}/index.html"`:'aria-disabled="true"'}><span>${c.id}</span><span>${label}</span><b>${done?'✓':(open?'':'🔒')}</b></a>`;}).join('');
}
function renderPanels(){const list=lang==='en'?d.blocks:d.fa_blocks;document.getElementById('reading-blocks').innerHTML=list.map((b,i)=>`<article class="reading-block"><h2>${b.heading}</h2><p>${b.text}</p></article>`).join('');document.getElementById('page-count').textContent=`${String(panel+1).padStart(2,'0')} / ${String(list.length).padStart(2,'0')}`;document.getElementById('next-block').textContent=lang==='en'?(panel===list.length-1?'FINISH CHAPTER ✓':'CONTINUE →'):(panel===list.length-1?'پایان فصل ✓':'ادامه ←');}
function complete(){clickFx();let done=JSON.parse(localStorage.getItem('bts-completed')||'[]');if(!done.includes(d.id))done.push(d.id);localStorage.setItem('bts-completed',JSON.stringify(done));localStorage.setItem('bts-unlocked',String(Math.min(6,Math.max(Number(localStorage.getItem('bts-unlocked')||1),Number(d.id)+1))));document.getElementById('amyra-line').textContent=lang==='en'?d.celebrate_en:d.celebrate_fa;document.getElementById('celebration').hidden=false;document.getElementById('next-destination').textContent=lang==='en'?(d.id==='06'?'RETURN TO MAIN MENU →':'BACK TO CHAPTERS →'):(d.id==='06'?'بازگشت به منوی اصلی ←':'بازگشت به فصل‌ها ←');}
document.getElementById('next-block').addEventListener('click',()=>{clickFx();const list=lang==='en'?d.blocks:d.fa_blocks;if(panel<list.length-1){panel++;renderPanels();}else complete();});
document.getElementById('next-destination').addEventListener('click',()=>{clickFx();location.href=d.id==='06'?'../../video-game-main-menu/index.html':'../index.html';});
langBtn.addEventListener('click',()=>{clickFx();lang=lang==='en'?'fa':'en';localStorage.setItem('bts-language',lang);localizeStatic();renderChapterNav();renderPanels();document.getElementById('amyra-line').textContent=lang==='en'?d.celebrate_en:d.celebrate_fa;});
soundBtn.addEventListener('click',()=>{sound=!sound;prefs.setMasterSoundEnabled(sound);syncAudio();if(sound){audioTry();clickFx();}});
document.addEventListener('pointerdown',audioTry,{once:true});document.addEventListener('keydown',audioTry,{once:true});
localizeStatic();renderChapterNav();renderPanels();syncAudio();
