// ===== Neuron Rush core: save, i18n, sound, vibration, XP, achievements, ads, reminder =====
const KEY='hf_save_v1';
const DEF={lang:null,sound:true,vib:true,rem:false,remH:19,remM:0,xp:0,lv:{},plays:{},hist:[],daily:{},best:0,ach:{},pname:'',fb:null,olDates:[],games:0,xp2:0};
let save;try{save=Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){save=Object.assign({},DEF);}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(save));}catch(e){}}
function t(k){const L=I18N[save.lang||'en']||I18N.en;return k in L?L[k]:(k in I18N.en?I18N.en[k]:k);}
const $=(s,r)=>(r||document).querySelector(s);
function h(tag,attrs,...kids){const e=document.createElement(tag);for(const k in(attrs||{})){const v=attrs[k];if(k==='on')for(const ev in v)e.addEventListener(ev,v[ev]);else if(k==='style')e.style.cssText=v;else if(k in e&&k!=='list')e[k]=v;else e.setAttribute(k,v);}
 for(const c of kids.flat())if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(c));return e;}
function toast(m){const e=$('#toast');e.textContent=m;e.style.opacity=1;clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.opacity=0,2400);}
// date helpers (local time)
const dkey=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
function streak(){let n=0,d=new Date();if(!save.daily[dkey(d)])d=addDays(d,-1);while(save.daily[dkey(d)]){n++;d=addDays(d,-1);}return n;}
// seeded RNG
function hashStr(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
let R=Math.random;const ri=(a,b)=>a+Math.floor(R()*(b-a+1));const pick=a=>a[Math.floor(R()*a.length)];
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
// sound (WebAudio beeps) + vibration
let AC=null;function sfx(kind){if(!save.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();
 const f={ok:880,bad:180,tap:620,win:1040,go:740}[kind]||600;o.type=kind==='bad'?'square':'sine';o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(AC.destination);const n=AC.currentTime;
 if(kind==='win'){o.frequency.setValueAtTime(660,n);o.frequency.setValueAtTime(880,n+.1);o.frequency.setValueAtTime(1100,n+.2);}
 g.gain.exponentialRampToValueAtTime(.0001,n+(kind==='win'?.4:.15));o.start(n);o.stop(n+.45);}catch(e){}}
function vib(ms){if(!save.vib)return;try{if(window.HFAndroid&&HFAndroid.vibrate)HFAndroid.vibrate(ms|0);else if(navigator.vibrate)navigator.vibrate(ms);}catch(e){}}
// XP + brain level: level n needs 100*n*(n+1)/2 total XP
const lvlOf=xp=>{let n=1;while(xp>=50*n*(n+1))n++;return n;};
const lvlRange=n=>[50*(n-1)*n,50*n*(n+1)];
// games meta
const GAMES=[{id:'schulte',em:'🔢',cat:'speed'},{id:'stroop',em:'🎨',cat:'focus'},{id:'grid',em:'🟨',cat:'mem'},{id:'math',em:'➗',cat:'calc'},{id:'react',em:'⚡',cat:'speed'},
 {id:'pattern',em:'🧩',cat:'logic'},{id:'anagram',em:'🔤',cat:'logic'},{id:'digits',em:'🔟',cat:'mem'},{id:'compare',em:'⚖️',cat:'calc'},{id:'path',em:'🧭',cat:'mem'}];
const CATS=['mem','speed','logic','calc','focus'];const CATCOL={mem:'#ff8ad8',speed:'#ffb547',logic:'#7ad7ff',calc:'#8cff9e',focus:'#b28cff'};
const gLv=id=>save.lv[id]||1;
// category index 0..100 from the last 10 results (perf weighted with level)
function catIndex(c,until){const hs=save.hist.filter(x=>x.c===c&&(!until||x.d<=until)).slice(-10);if(!hs.length)return 0;return Math.round(hs.reduce((s,x)=>s+Math.min(1,x.p)*(40+6*x.l),0)/hs.length);}
// achievements
const ACH=[['first','🎉',s=>s.games>=1],['daily1','📅',s=>Object.keys(s.daily).length>=1],['s3','🔥',()=>streak()>=3],['s7','🏅',()=>streak()>=7],['s30','👑',()=>streak()>=30],
 ['d60','⏱️',s=>s.best&&s.best<60000],['d40','⚡',s=>s.best&&s.best<40000],['all','🌈',s=>GAMES.every(g=>s.plays[g.id])],['lv5','📈',s=>Object.values(s.lv).some(v=>v>=5)],['lv10','🚀',s=>Object.values(s.lv).some(v=>v>=10)],
 ['b5','🧠',s=>lvlOf(s.xp)>=5],['b10','💎',s=>lvlOf(s.xp)>=10],['g50','🐝',s=>s.games>=50],['perfect','✨',s=>!!s.ach._perfect],['react','🌩️',s=>!!s.ach._react],['online','🌍',s=>!!s.ach._online]];
function checkAch(){for(const[id,em,f]of ACH)if(!save.ach[id]&&f(save)){save.ach[id]=Date.now();setTimeout(()=>{toast(em+' '+t('a_'+id));sfx('win');},400);}persist();}
// ===== Ads (AndroidBridge from MainActivity; web build = simulated ad) =====
let SESSION_START=Date.now();
function showRewarded(slot,cb){
 if(window.AndroidBridge&&AndroidBridge.showRewarded){if(!AndroidBridge.rewardedReady()){toast(t('noAd'));return;}window.__psReward=(s,ok)=>{if(s===slot)cb(!!ok);else cb(false);};AndroidBridge.showRewarded(slot);return;}
 // web / test build: simulated ad
 const m=$('#modal');m.innerHTML='';m.append(h('div',{className:'card',style:'text-align:center'},h('h2',{},'📺 '+t('adSim')),h('p',{className:'mut'},'…')));m.style.display='flex';
 setTimeout(()=>{m.style.display='none';cb(true);},window.__fastAds?50:1500);}
let interCount=0;
function maybeInterstitial(){interCount++;if(interCount%3!==0)return false;if(Date.now()-SESSION_START<120000)return false;
 if(window.AndroidBridge&&AndroidBridge.showInterstitial){AndroidBridge.showInterstitial('every3');return true;}window.__interShown=(window.__interShown||0)+1;return true;}
// ===== reminder (local notification via HFAndroid) =====
function applyReminder(){try{if(window.HFAndroid&&HFAndroid.setReminder)HFAndroid.setReminder(!!save.rem,save.remH,save.remM,t('remTitle'),t('remBody'));}catch(e){}}
