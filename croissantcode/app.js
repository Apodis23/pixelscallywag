const $=s=>document.querySelector(s),A=window.CCAndroid;
const S=Object.assign({ui:(navigator.language||'de').startsWith('de')?'de':'en',dec:'de',rate:0.85,done:{},mins:0,days:[]},JSON.parse(localStorage.cc||'{}'));
const save=()=>localStorage.cc=JSON.stringify(S);
const T={de:{sub:'Französisch nach Birkenbihl: erst verstehen, dann sprechen.',lessons:'Lektionen',settings:'Einstellungen',stats:'Statistik',
 s1:'1 Dekodieren',s2:'2 Aktiv hören',s3:'3 Passiv hören',s4:'4 Sprechen',back:'‹ Zurück',
 h1:'Lies jedes Wort mit seiner Wort-für-Wort-Übersetzung. Tipp ein Wort an, um es zu hören. Probier selbst zu dekodieren, dann aufdecken.',
 yours:'Deine Wort-für-Wort-Übersetzung …',reveal:'Aufdecken',hideAll:'Verstecken',play:'▶ Abspielen',playAll:'▶ Ganze Lektion',stop:'■ Stopp',done:'✓ Schritt erledigt',
 h2:'Hör zu und lies nur die Übersetzung mit. Der französische Text bleibt versteckt, bis du ihn einblendest.',showFr:'Französisch zeigen',
 h3:'Lass die Lektion im Hintergrund laufen, während du etwas anderes machst. Nicht aktiv zuhören nötig. Läuft weiter, solange die App offen ist (auch im Hintergrund).',
 min:'Minuten',start:'▶ Starten',running:'Läuft …',left:'Restzeit',
 h4:'Satz anhören, dann in der Pause laut nachsprechen. Danach gemeinsam mit der Stimme (Chor).',repeat:'▶ Hören + Nachsprechen',chorus:'▶ Chor (mitsprechen)',
 sayNow:'Jetzt du!',ui:'Sprache der App',decl:'Übersetzung unter den Wörtern',speed:'Sprechtempo',tts:'Französische Stimme',ttsOk:'bereit',ttsNo:'fehlt – in den Android-Einstellungen Französisch für Sprachausgabe laden',ttsSet:'Sprachausgabe-Einstellungen',
 reset:'Fortschritt löschen',sure:'Wirklich alles löschen?',stDone:'Erledigte Schritte',stMin:'Minuten gehört',stStreak:'Tage in Folge',
 hint:'Ehrlich: Das ist ein Werkzeug zum Verstehen und Hören – kein Wundermittel. Regelmäßig 10–15 Minuten bringen mehr als selten viel.',
 complete:'Lektion komplett!'},
en:{sub:'French the Birkenbihl way: understand first, then speak.',lessons:'Lessons',settings:'Settings',stats:'Stats',
 s1:'1 Decode',s2:'2 Active listen',s3:'3 Passive listen',s4:'4 Speak',back:'‹ Back',
 h1:'Read each word with its word-for-word translation. Tap a word to hear it. Try decoding yourself first, then reveal.',
 yours:'Your word-for-word translation …',reveal:'Reveal',hideAll:'Hide',play:'▶ Play',playAll:'▶ Whole lesson',stop:'■ Stop',done:'✓ Step done',
 h2:'Listen and read only the translation. The French text stays hidden until you show it.',showFr:'Show French',
 h3:'Let the lesson play in the background while you do something else. No need to listen actively. Keeps running while the app is open (also in background).',
 min:'minutes',start:'▶ Start',running:'Running …',left:'Time left',
 h4:'Listen to a sentence, then repeat it out loud in the pause. Then speak along with the voice (chorus).',repeat:'▶ Listen + repeat',chorus:'▶ Chorus (speak along)',
 sayNow:'Your turn!',ui:'App language',decl:'Translation under words',speed:'Speech speed',tts:'French voice',ttsOk:'ready',ttsNo:'missing – install French in Android text-to-speech settings',ttsSet:'Text-to-speech settings',
 reset:'Reset progress',sure:'Really delete everything?',stDone:'Steps done',stMin:'Minutes listened',stStreak:'Day streak',
 hint:'Honestly: this is a tool for understanding and listening – not a miracle. 10–15 minutes regularly beats a lot rarely.',
 complete:'Lesson complete!'}};
const t=k=>T[S.ui][k];const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1800);}
function mark(){const d=new Date().toISOString().slice(0,10);if(!S.days.includes(d)){S.days.push(d);S.days=S.days.slice(-400);}save();}
function streak(){let n=0,d=new Date();for(;;){const k=d.toISOString().slice(0,10);if(S.days.includes(k)){n++;d.setDate(d.getDate()-1);}else if(n===0&&k===new Date().toISOString().slice(0,10)){d.setDate(d.getDate()-1);}else break;}return n;}
// ---- speech: Android TTS bridge, else Web Speech API ----
let ttsOk=!!(A&&A.ttsReady&&A.ttsReady());const waits={};let uid=0;
window.__ttsInit=ok=>{ttsOk=ok;if(cur==='settings')render();};
window.__ttsDone=id=>{const f=waits[id];if(f){delete waits[id];f();}};
const frText=s=>s.w.map(w=>w[0]).join(' ').replace(/ ([,?!])/g,'$1').replace(/ -/g,'-');
function say(text,rate){return new Promise(res=>{const id=String(++uid);
 if(A){if(!ttsOk){toast(t('ttsNo'));return res();}waits['S'+id]=res;A.speak(text,rate||S.rate,id);setTimeout(()=>{if(waits['S'+id]){delete waits['S'+id];res();}},text.length*200+4000);return;}
 if(!window.speechSynthesis)return res();const u=new SpeechSynthesisUtterance(text);u.lang='fr-FR';u.rate=rate||S.rate;const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('fr'));if(v)u.voice=v;u.onend=u.onerror=()=>res();speechSynthesis.cancel();speechSynthesis.speak(u);});}
let playing=false;function stopAll(){playing=false;if(A)A.stop();else if(window.speechSynthesis)speechSynthesis.cancel();for(const k in waits){const f=waits[k];delete waits[k];f();}}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// ---- views ----
let cur='home',les=null,step=1,opts={};
window.__back=()=>{stopAll();loopStop();if(cur==='home')return false;cur=cur==='lesson'||cur==='settings'||cur==='stats'?'home':'home';render();return true;};
function dots(l){return '<span class="dots">'+[1,2,3,4].map(i=>`<span class="${S.done[l.id+i]?'on':''}"></span>`).join('')+'</span>';}
function home(){return `<h1>🥐 Croissant Code</h1><div class="sub">${t('sub')}</div>
 <div class="row"><button class="sec" onclick="go('stats')">📊 ${t('stats')}</button><button class="sec" onclick="go('settings')">⚙️ ${t('settings')}</button></div>
 <h2>${t('lessons')}</h2>`+LESSONS.map((l,i)=>`<div class="card lesson" onclick="openL(${i})"><div class="grow"><b>${i+1}. ${esc(l.t[S.ui])}</b></div>${dots(l)}</div>`).join('')+`<p class="note">${t('hint')}</p>`;}
function go(v){cur=v;render();}function openL(i){les=LESSONS[i];step=[1,2,3,4].find(n=>!S.done[les.id+n])||1;opts={};cur='lesson';render();}
function sentHtml(s,si,showFr,showDec){return `<div class="card" id="s${si}"><div class="sent">`+s.w.map((w,wi)=>`<div class="tok" onclick="say('${esc(w[0]).replace(/'/g,"\\'")}')"><span class="fr ${showFr?'':'hid'}">${esc(w[0])}</span><span class="dec ${showDec?'':'hid'}">${esc(w[S.dec==='de'?1:2].replace(/-/g,' '))}</span></div>`).join('')+`</div><div class="nat ${showDec?'':'hid'}">${esc(s[S.dec])}</div></div>`;}
function lesson(){const l=les;let h=`<div class="row"><button class="sec" onclick="__back()">${t('back')}</button><h2 class="grow">${esc(l.t[S.ui])}</h2>${dots(l)}</div>
 <div class="steps">${[1,2,3,4].map(n=>`<button class="${n===step?'act':'sec'}" onclick="setStep(${n})">${S.done[l.id+n]?'✓ ':''}${t('s'+n).slice(2)}</button>`).join('')}</div>`;
 if(step===1){h+=`<p class="note">${t('h1')}</p>`+l.s.map((s,i)=>{const r=opts['r'+i];return sentHtml(s,i,true,r)+`<div class="row">${r?'':`<input class="try" placeholder="${t('yours')}" value="${esc(opts['y'+i]||'')}" oninput="opts['y${i}']=this.value">`}<button class="sec" onclick="opts['r${i}']=!opts['r${i}'];render()">${r?t('hideAll'):t('reveal')}</button><button onclick="say(frText(les.s[${i}]))">${t('play')}</button></div>`;}).join('');}
 if(step===2){h+=`<p class="note">${t('h2')}</p><div class="row"><button onclick="playLesson()">${t('playAll')}</button><button class="sec" onclick="stopAll()">${t('stop')}</button><button class="sec" onclick="opts.fr=!opts.fr;render()">${t('showFr')}</button></div>`+l.s.map((s,i)=>sentHtml(s,i,opts.fr,true)).join('');}
 if(step===3){h+=`<p class="note">${t('h3')}</p><div class="card"><div class="row">${[5,10,20,30].map(m=>`<button class="${(opts.m||10)===m?'':'sec'}" onclick="opts.m=${m};render()">${m} ${t('min')}</button>`).join('')}</div>
  <div class="big" id="timer">${loopEnd?'':'🎧'}</div><div class="row"><button onclick="loopStart()">${t('start')}</button><button class="sec" onclick="loopStop()">${t('stop')}</button></div></div>`;}
 if(step===4){h+=`<p class="note">${t('h4')}</p><div class="row"><button onclick="repeatMode(false)">${t('repeat')}</button><button onclick="repeatMode(true)">${t('chorus')}</button><button class="sec" onclick="stopAll()">${t('stop')}</button></div><div class="big" id="cue"></div>`+l.s.map((s,i)=>sentHtml(s,i,true,true)).join('');}
 h+=`<button class="ok" onclick="doneStep()">${t('done')}</button>`;return h;}
function setStep(n){stopAll();loopStop();step=n;opts={};render();}
function doneStep(){S.done[les.id+step]=1;mark();if([1,2,3,4].every(n=>S.done[les.id+n]))toast(t('complete'));if(step<4)step++;opts={};render();scrollTo(0,0);}
function hl(i){document.querySelectorAll('.cur').forEach(e=>e.classList.remove('cur'));const e=$('#s'+i);if(e){e.classList.add('cur');e.scrollIntoView({block:'center',behavior:'smooth'});}}
async function playLesson(){stopAll();playing=true;const t0=Date.now();for(let i=0;i<les.s.length&&playing;i++){hl(i);await say(frText(les.s[i]));await sleep(900);}hl(-1);addMin(t0);playing=false;}
async function repeatMode(ch){stopAll();playing=true;const t0=Date.now();for(let i=0;i<les.s.length&&playing;i++){hl(i);const c=$('#cue');const s=frText(les.s[i]);
 if(ch){if(c)c.textContent='🗣️ + 🔊';await say(s,S.rate*0.85);await sleep(600);} else{if(c)c.textContent='🔊';const a=Date.now();await say(s);if(!playing)break;if(c)c.textContent=t('sayNow');await sleep(Math.max(1500,(Date.now()-a)*1.3));}}
 const c=$('#cue');if(c)c.textContent='';hl(-1);addMin(t0);playing=false;}
function addMin(t0){S.mins+=(Date.now()-t0)/60000;mark();}
// passive loop
let loopEnd=0,loopT=null,loopStartT=0;
async function loopStart(){stopAll();loopStop();const m=opts.m||10;loopEnd=Date.now()+m*60000;loopStartT=Date.now();
 const lines=les.s.map(frText);if(A)A.startLoop(lines.join('\n'),S.rate,1500,m);else{playing=true;(async()=>{let i=0;while(playing&&Date.now()<loopEnd){await say(lines[i++%lines.length]);await sleep(1500);}})();}
 loopT=setInterval(tick,1000);tick();}
function tick(){const e=$('#timer');const r=Math.max(0,loopEnd-Date.now());if(e)e.textContent=`${t('left')} ${Math.floor(r/60000)}:${String(Math.floor(r/1000)%60).padStart(2,'0')}`;if(r<=0)loopStop();}
function loopStop(){if(!loopEnd)return;clearInterval(loopT);S.mins+=(Math.min(Date.now(),loopEnd)-loopStartT)/60000;mark();loopEnd=0;stopAll();const e=$('#timer');if(e)e.textContent='🎧';}
window.__loopEnd=()=>loopStop();
function settings(){const b=(k,v,l)=>`<button class="${S[k]===v?'':'sec'}" onclick="S.${k}=${JSON.stringify(v)};save();render()">${l}</button>`;
 return `<div class="row"><button class="sec" onclick="__back()">${t('back')}</button><h2>${t('settings')}</h2></div>
 <div class="card"><b>${t('ui')}</b><div class="row">${b('ui','de','Deutsch')}${b('ui','en','English')}</div></div>
 <div class="card"><b>${t('decl')}</b><div class="row">${b('dec','de','Deutsch')}${b('dec','en','English')}</div></div>
 <div class="card"><b>${t('speed')}</b><div class="row">${b('rate',0.6,'🐢 0.6')}${b('rate',0.85,'0.85')}${b('rate',1,'1.0')}</div><button class="sec" onclick="say('Bonjour, je m\\'appelle Paul.')">${t('play')}</button></div>
 <div class="card"><b>${t('tts')}:</b> ${A?(ttsOk?t('ttsOk'):t('ttsNo')):'Browser'} ${A?`<br><button class="sec" onclick="CCAndroid.openTtsSettings()">${t('ttsSet')}</button>`:''}</div>
 <div class="card"><button class="warn" onclick="if(confirm(t('sure'))){S.done={};S.mins=0;S.days=[];save();render()}">${t('reset')}</button></div><p class="note">Croissant Code 1.0 · Pixel Scallywag</p>`;}
function stats(){const n=Object.keys(S.done).length;return `<div class="row"><button class="sec" onclick="__back()">${t('back')}</button><h2>${t('stats')}</h2></div>
 <div class="card"><div class="big">${n} / ${LESSONS.length*4}</div><div style="text-align:center">${t('stDone')}</div></div>
 <div class="card"><div class="big">${Math.round(S.mins)}</div><div style="text-align:center">${t('stMin')}</div></div>
 <div class="card"><div class="big">🔥 ${streak()}</div><div style="text-align:center">${t('stStreak')}</div></div>`;}
function render(){$('#app').innerHTML=cur==='home'?home():cur==='lesson'?lesson():cur==='settings'?settings():stats();if(cur==='lesson'&&step===3&&loopEnd)tick();}
// splash
(function(){const c=$('#splash');ctx=c.getContext('2d');const dpr=devicePixelRatio||1;c.width=innerWidth*dpr;c.height=innerHeight*dpr;const s0=performance.now();
 function f(now){const tt=(now-s0)/1000;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#1a1030';ctx.fillRect(0,0,innerWidth,innerHeight);drawLogo(innerWidth/2,innerHeight/2,Math.min(innerWidth,innerHeight)/300,tt);
  if(tt<2.2)requestAnimationFrame(f);else{c.style.opacity=0;setTimeout(()=>c.remove(),450);}}requestAnimationFrame(f);c.onclick=()=>{c.style.opacity=0;setTimeout(()=>c.remove(),450);};})();
render();
