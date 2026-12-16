// ===== Neuron Rush UI: splash, language, home, game runner, results, stats, calendar, achievements, leaderboard, settings =====
const app=$('#app');let screen='home',curGame=null,stack=[];
function go(fn,...a){if(curGame){curGame.stop();curGame=null;}screen=fn.name;app.scrollTop=0;app.innerHTML='';fn(...a);}
function modal(title,body,btns){const m=$('#modal');m.innerHTML='';const c=h('div',{className:'card'},h('h2',{},title),body?(body.nodeType?body:h('p',{className:'mut'},body)):null);
 btns.forEach(([lab,f,cls])=>c.append(h('button',{className:'btn '+(cls||''),on:{click:()=>{m.style.display='none';f&&f();}}},lab)));m.append(c);m.style.display='flex';}
function topbar(title,backTo){return h('div',{className:'top'},h('button',{className:'ibtn',on:{click:()=>go(backTo||home)}},'←'),h('h1',{style:'flex:1;margin:0 6px'},title));}
// ---------- splash ----------
function splash(next){const c=$('#splash');const dpr=window.devicePixelRatio||1;c.width=innerWidth*dpr;c.height=innerHeight*dpr;ctx=c.getContext('2d');const t0=performance.now();
 const dur=window.__fastSplash?0:2200;
 (function fr(){const t=(performance.now()-t0)/1000;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#1a1030';ctx.fillRect(0,0,c.width,c.height);ctx.setTransform(dpr,0,0,dpr,0,0);
  drawLogo(innerWidth/2,innerHeight/2,Math.min(innerWidth,innerHeight)/420,t);
  if(t*1000<dur)requestAnimationFrame(fr);else{c.style.opacity=0;setTimeout(()=>c.style.display='none',400);next();}})();}
// ---------- language ----------
function langPick(first){app.append(first?h('div',{style:'text-align:center;margin-top:30px'},h('div',{style:'font-size:64px'},'🧠⚡'),h('h1',{},'Neuron Rush'),h('p',{className:'mut'},'Willkommen! · Welcome! · ¡Bienvenido! · Bienvenue !')):topbar(t('lang'),settings));
 for(const l in I18N)app.append(h('button',{className:'btn '+(save.lang===l?'':'alt'),on:{click:()=>{save.lang=l;persist();applyReminder();go(first?home:settings);}}},I18N[l].lname));}
// ---------- home ----------
function home(){const day=dkey(),dd=save.daily[day],st=streak(),xp=save.xp,L=lvlOf(xp),[a,b]=lvlRange(L);
 app.append(h('div',{className:'top'},h('div',{className:'logo'},'Hirn',h('b',{},'flitzer'),' ⚡'),h('div',{className:'row',style:'flex:0;gap:8px'},h('button',{className:'ibtn',on:{click:()=>go(achievements)}},'🏆'),h('button',{className:'ibtn',on:{click:()=>go(settings)}},'⚙️'))));
 app.append(h('div',{className:'card hero'},h('div',{className:'row',style:'justify-content:space-between'},h('b',{style:'font-size:20px;flex:2'},'📅 '+t('daily')),h('span',{className:'pill',style:'flex:0;white-space:nowrap'},'🔥 '+st+' '+t('days'))),
  h('p',{style:'margin:6px 0 10px;opacity:.9'},t('dailyDesc')),
  dd?h('div',{},h('span',{className:'pill'},'✅ '+t('today')+': '+(dd.ms/1000).toFixed(1)+'s'),save.best?h('span',{className:'pill'},'🏁 '+t('best')+': '+(save.best/1000).toFixed(1)+'s'):null):(save.best?h('span',{className:'pill'},'🏁 '+t('best')+': '+(save.best/1000).toFixed(1)+'s'):null),
  h('div',{className:'row'},h('button',{className:'btn white',on:{click:()=>dd?modal(t('daily'),t('dailyAgain'),[[t('practice'),()=>startGame('schulte',{daily:true,practice:true})],[t('cancel'),null,'alt']]):startGame('schulte',{daily:true})}},dd?'↻ '+t('practice'):'▶ '+t('play')),
   h('button',{className:'btn alt',style:'flex:0;min-width:64px',on:{click:()=>go(board)}},'🌍'))));
 app.append(h('div',{className:'card'},h('div',{className:'row',style:'justify-content:space-between'},h('b',{},'🧠 '+t('level')+' '+L),h('small',{style:'text-align:right'},(xp-a)+' / '+(b-a)+' XP')),h('div',{className:'bar',style:'margin-top:8px'},h('i',{style:`width:${Math.round((xp-a)/(b-a)*100)}%`}))));
 app.append(h('div',{className:'row',style:'margin:4px 0'},h('h2',{},t('games')),h('button',{className:'btn alt',style:'flex:0;min-width:140px;min-height:48px;margin:0',on:{click:()=>go(stats)}},'📊 '+t('stats'))));
 const g=h('div',{className:'grid2'});for(const G of GAMES)g.append(h('button',{className:'tile',id:'tile-'+G.id,on:{click:()=>intro(G.id)}},h('span',{className:'em'},G.em),h('b',{},t('g_'+G.id)),h('small',{},t('c_'+G.cat)+' · '+t('lvl')+' '+gLv(G.id))));
 app.append(g,h('p',{className:'mut',style:'font-size:12px;text-align:center;margin-top:18px'},t('disclaimer')));}
function intro(id){const G=GAMES.find(x=>x.id===id);modal(G.em+' '+t('g_'+id),h('div',{},h('p',{},t('h_'+id)),h('p',{className:'mut'},t('c_'+G.cat)+' · '+t('lvl')+' '+gLv(id)+' / 10')),[[t('play'),()=>startGame(id)],[t('cancel'),null,'alt']]);}
// ---------- game runner ----------
function startGame(id,opt){opt=opt||{};go(function game(){});screen='game';const G=GAMES.find(x=>x.id===id);const L=opt.daily?5:gLv(id);
 const info=h('span',{}),sc=h('span',{}),bar=h('i',{style:'width:100%'});
 const head={info:v=>info.textContent=v,score:v=>sc.textContent=v,bar:f=>bar.style.width=(f*100)+'%'};
 const wrap=h('div',{className:'gwrap'},h('div',{className:'ghead'},h('button',{className:'ibtn',on:{click:()=>window.__back()}},'✕'),h('span',{style:'flex:1;text-align:center'},opt.daily?'📅 '+t('daily'):G.em+' '+t('g_'+id)+' · '+t('lvl')+' '+L),sc),
  h('div',{className:'ghead',style:'font-size:14px;color:var(--mut);margin-top:6px'},info,h('span',{},'')),h('div',{className:'timer'},bar),h('div',{className:'garea'}));
 app.append(wrap);const area=$('.garea',wrap);
 curGame=mkCtx(r=>finish(id,L,r,opt),head);
 // short "ready" overlay
 const rd=h('div',{className:'big',style:'font-size:44px'},t('ready'));area.append(rd);
 curGame.after(window.__fastStart?10:700,()=>{rd.remove();R=Math.random;GAME_IMPL[id](area,L,curGame,Object.assign({day:dkey()},opt));});}
function finish(id,L,r,opt){const G=GAMES.find(x=>x.id===id);const day=dkey();let xp=Math.min(60,Math.round(10+r.score/40));let msg=[],lvMsg='';
 if(!opt.practice){save.games++;save.plays[id]=(save.plays[id]||0)+1;
  if(opt.daily){const prev=save.daily[day];if(!prev||r.ms<prev.ms)save.daily[day]={ms:r.ms,bad:r.bad};if(!save.best||r.ms<save.best){save.best=r.ms;msg.push('🏁 '+t('newBest'));}xp+=30;save.hist.push({d:day,c:'focus',g:'daily',p:Math.min(1.5,r.perf),l:5,s:r.score});}
  else{let nl=L;if(r.perf>=0.8)nl=Math.min(10,L+1);else if(r.perf<0.45)nl=Math.max(1,L-1);save.lv[id]=nl;if(nl>L)lvMsg='📈 '+t('up');else if(nl<L)lvMsg='🌱 '+t('down');
   save.hist.push({d:day,c:G.cat,g:id,p:Math.min(1.5,Math.max(0,r.perf)),l:L,s:r.score});}
  if(r.bad===0&&r.ok>=10)save.ach._perfect=1;
  save.hist=save.hist.slice(-1500);save.xp+=xp;}else xp=0;
 persist();checkAch();
 const shownInter=!opt.practice&&maybeInterstitial();
 go(function result(){
  const xpEl=h('b',{},'+'+xp+' XP');
  app.append(h('div',{style:'text-align:center;margin-top:20px'},h('div',{style:'font-size:64px'},opt.daily?'📅':G.em),h('h1',{},opt.daily?t('daily'):t('g_'+id)),
   opt.daily?h('div',{className:'big'},(r.ms/1000).toFixed(2)+'s'):h('div',{className:'big'},String(r.score)),h('p',{className:'mut'},opt.daily?t('time'):t('score')),
   h('div',{},h('span',{className:'pill'},'✅ '+t('correct')+': '+r.ok),h('span',{className:'pill'},'❌ '+t('wrong')+': '+r.bad),r.ms&&!opt.daily?h('span',{className:'pill'},'⏱ '+r.ms+' ms'):null),
   ...msg.map(m=>h('p',{style:'color:var(--acc2);font-weight:700'},m)),lvMsg?h('p',{style:'font-weight:700'},lvMsg):null,
   opt.practice?h('p',{className:'mut'},t('practice')):h('p',{style:'font-size:20px'},xpEl),h('div',{id:'olbox',className:'mut'})));
  if(!opt.practice&&xp>0){const b2=h('button',{className:'btn gold',on:{click:()=>showRewarded('xp2',ok=>{if(!ok)return;save.xp+=xp;save.xp2++;persist();checkAch();xpEl.textContent='+'+(xp*2)+' XP ✨';b2.remove();})}},t('x2'));app.append(b2);}
  // second try: replays this game WITHOUT the level dropping (and for the daily: one more counted attempt)
  if(!opt.second&&!opt.practice&&(opt.daily||r.perf<0.8)){app.append(h('button',{className:'btn alt',on:{click:()=>showRewarded('retry',ok=>{if(!ok)return;if(!opt.daily)save.lv[id]=L;persist();startGame(id,Object.assign({},opt,{second:true}));})}},t('retry')));}
  app.append(h('div',{className:'row'},h('button',{className:'btn',on:{click:()=>opt.daily?startGame('schulte',{daily:true,practice:true}):startGame(id)}},'↻ '+t('again')),h('button',{className:'btn alt',on:{click:()=>go(home)}},t('home'))));
  if(opt.daily&&!opt.practice)postDaily(day,save.daily[day].ms);});
 window.__lastResult=Object.assign({id,L,xp,inter:shownInter},r);}
async function postDaily(day,ms){const box=$('#olbox');if(!OL.ready())return;
 if(!OL.okName(save.pname)){if(box)box.append(h('button',{className:'btn alt',on:{click:()=>askName(()=>postDaily(day,ms))}},'🌍 '+t('board')+' – '+t('name')));return;}
 const r=await OL.submit(day,ms);const b=$('#olbox');if(!b)return;b.textContent=r==='sent'||r==='kept'?'🌍 '+t('olSent'):r==='norules'?t('olSoon'):'⚠ '+t('olErr');checkAch();}
function askName(cb){const inp=h('input',{type:'text',maxLength:16,value:save.pname||''});const err=h('p',{style:'color:var(--bad)'});
 modal(t('name'),h('div',{},h('p',{className:'mut'},t('nameAsk')),inp,err),[[t('ok'),()=>{const v=inp.value.trim();if(!OL.okName(v)){toast(t('badName'));return;}save.pname=v;persist();cb&&cb();}],[t('cancel'),null,'alt']]);setTimeout(()=>inp.focus(),50);}
// ---------- leaderboard ----------
async function board(){const day=dkey();app.append(topbar('🌍 '+t('board')),h('p',{className:'mut'},t('daily')+' · '+day));const list=h('div',{className:'card'},'…');app.append(list);
 if(!OL.ready()){list.textContent=t('olSoon');return;}
 const rows=await OL.top(day);if(screen!=='board')return;list.innerHTML='';
 if(!rows){list.textContent=OL.O.state==='norules'?t('olSoon'):t('olErr');return;}
 if(!rows.length)list.textContent=t('olEmpty');
 rows.forEach((r,i)=>list.append(h('div',{className:'lb'+(r.id===OL.uid()?' me':'')},h('span',{},(i<3?['🥇','🥈','🥉'][i]:(i+1)+'.')+' '+r.name),h('span',{},(r.ms/1000).toFixed(2)+'s'))));
 const my=save.daily[day];if(my&&!rows.some(r=>r.id===OL.uid())&&OL.uid()){const rk=await OL.rankOf(day,my.ms);if(rk&&screen==='board')list.append(h('div',{className:'lb me'},h('span',{},t('yourRank')+': '+rk),h('span',{},(my.ms/1000).toFixed(2)+'s')));}
 app.append(h('button',{className:'btn alt',on:{click:()=>askName(()=>go(board))}},'✏️ '+t('name')+': '+(save.pname||'–')));}
// ---------- stats ----------
function stats(){app.append(topbar('📊 '+t('stats')));const L=lvlOf(save.xp);
 app.append(h('div',{className:'row'},h('div',{className:'card'},h('small',{},t('level')),h('h1',{},'🧠 '+L)),h('div',{className:'card'},h('small',{},t('played')),h('h1',{},String(save.games))),h('div',{className:'card'},h('small',{},t('streak')),h('h1',{},'🔥'+streak()))));
 if(!save.hist.length){app.append(h('div',{className:'card mut'},t('noData')));}
 // bar chart: current index per category
 const c1=h('canvas',{id:'chart1',style:'width:100%;height:220px'});app.append(h('h2',{},t('catNow')),h('div',{className:'card'},c1));
 const c2=h('canvas',{id:'chart2',style:'width:100%;height:240px'});app.append(h('h2',{},t('hist')),h('div',{className:'card'},c2),h('div',{className:'row',style:'flex-wrap:wrap;gap:6px'},...CATS.map(c=>h('span',{className:'pill',style:'flex:0;white-space:nowrap;color:'+CATCOL[c]},'● '+t('c_'+c)))));
 app.append(h('h2',{},'📅 '+t('cal')),calendar());
 requestAnimationFrame(()=>{drawBars(c1);drawLines(c2);});}
function cv(c){const dpr=devicePixelRatio||1;const w=c.clientWidth,hh=c.clientHeight;c.width=w*dpr;c.height=hh*dpr;const x=c.getContext('2d');x.scale(dpr,dpr);return[x,w,hh];}
function drawBars(c){const[x,w,H]=cv(c);const bw=w/CATS.length;x.font='12px system-ui';x.textAlign='center';
 CATS.forEach((k,i)=>{const v=catIndex(k);const bh=(H-50)*v/100;x.fillStyle='#ffffff10';x.fillRect(i*bw+bw*.2,10,bw*.6,H-50);x.fillStyle=CATCOL[k];x.fillRect(i*bw+bw*.2,10+(H-50)-bh,bw*.6,bh);
  x.fillStyle='#eef0ff';x.fillText(String(v),i*bw+bw/2,H-26);x.fillStyle='#9aa3d0';x.fillText(t('c_'+k),i*bw+bw/2,H-8);});}
function drawLines(c){const[x,w,H]=cv(c);const days=[];for(let i=13;i>=0;i--)days.push(dkey(addDays(new Date(),-i)));const pl=28,pb=22;
 x.strokeStyle='#ffffff14';for(let g=0;g<=4;g++){const y=8+(H-pb-8)*g/4;x.beginPath();x.moveTo(pl,y);x.lineTo(w,y);x.stroke();x.fillStyle='#9aa3d0';x.font='10px system-ui';x.fillText(String(100-g*25),2,y+3);}
 days.forEach((d,i)=>{if(i%3===1){x.fillStyle='#9aa3d0';x.fillText(d.slice(8)+'.',pl+(w-pl-10)*i/13-6,H-6);}});
 CATS.forEach(k=>{x.strokeStyle=CATCOL[k];x.lineWidth=2.5;x.beginPath();let st=false;days.forEach((d,i)=>{if(!save.hist.some(hh=>hh.c===k&&hh.d<=d))return;const v=catIndex(k,d);const px=pl+(w-pl-10)*i/13,py=8+(H-pb-8)*(1-v/100);if(!st){x.moveTo(px,py);st=true;}else x.lineTo(px,py);});x.stroke();});}
function calendar(){const now=new Date();const y=now.getFullYear(),m=now.getMonth();const first=new Date(y,m,1);const off=(first.getDay()+6)%7;const n=new Date(y,m+1,0).getDate();
 const g=h('div',{className:'calg'});const wd=save.lang==='de'?['Mo','Di','Mi','Do','Fr','Sa','So']:save.lang==='fr'?['L','M','M','J','V','S','D']:save.lang==='es'?['L','M','X','J','V','S','D']:['Mo','Tu','We','Th','Fr','Sa','Su'];
 wd.forEach(d=>g.append(h('div',{className:'mut'},d)));for(let i=0;i<off;i++)g.append(h('div'));
 for(let d=1;d<=n;d++){const k=dkey(new Date(y,m,d));g.append(h('div',{className:(save.daily[k]?'d':'')+(d===now.getDate()?' t':'')},String(d)));}
 return h('div',{className:'card'},h('b',{},now.toLocaleDateString(save.lang||'en',{month:'long',year:'numeric'})),h('div',{style:'height:8px'}),g);}
// ---------- achievements ----------
function achievements(){app.append(topbar('🏆 '+t('ach')));const c=h('div',{className:'card'});
 ACH.forEach(([id,em])=>c.append(h('div',{className:'ach'+(save.ach[id]?'':' off')},h('span',{className:'em'},save.ach[id]?em:'🔒'),h('div',{},h('b',{},t('a_'+id)),h('br'),h('small',{},t('a_'+id+'_d'))))));
 app.append(h('p',{className:'mut'},Object.keys(save.ach).filter(k=>k[0]!=='_').length+' / '+ACH.length),c);}
// ---------- settings ----------
function sw(on,f){const b=h('button',{className:'sw'+(on?' on':''),on:{click:()=>{on=!on;b.classList.toggle('on',on);f(on);}}});return b;}
function settings(){app.append(topbar('⚙️ '+t('settings')));const c=h('div',{className:'card'});
 c.append(h('div',{className:'set'},h('span',{},'🔊 '+t('sound')),sw(save.sound,v=>{save.sound=v;persist();sfx('ok');})));
 c.append(h('div',{className:'set'},h('span',{},'📳 '+t('vib')),sw(save.vib,v=>{save.vib=v;persist();vib(30);})));
 const tm=h('input',{type:'time',style:'width:130px',value:String(save.remH).padStart(2,'0')+':'+String(save.remM).padStart(2,'0'),on:{change:e=>{const[a,b]=e.target.value.split(':');save.remH=+a||0;save.remM=+b||0;persist();applyReminder();}}});
 c.append(h('div',{className:'set'},h('span',{},'🔔 '+t('rem')),sw(save.rem,v=>{save.rem=v;persist();applyReminder();if(v&&window.HFAndroid&&HFAndroid.notificationsAllowed&&!HFAndroid.notificationsAllowed())toast(t('notifOff'));})));
 c.append(h('div',{className:'set'},h('span',{},'⏰ '+t('remAt')),tm));
 c.append(h('div',{className:'set',on:{click:()=>go(langPick,false)}},h('span',{},'🌐 '+t('lang')),h('b',{},I18N[save.lang].lname+' ›')));
 c.append(h('div',{className:'set',on:{click:()=>askName(()=>go(settings))}},h('span',{},'✏️ '+t('name')),h('b',{},(save.pname||'–')+' ›')));
 app.append(c);
 if(window.AndroidBridge&&AndroidBridge.privacyOptionsRequired&&AndroidBridge.privacyOptionsRequired())app.append(h('button',{className:'btn alt',on:{click:()=>AndroidBridge.showPrivacyOptions()}},'🛡️ '+t('privacy')));
 else app.append(h('button',{className:'btn alt',on:{click:()=>{if(window.AndroidBridge&&AndroidBridge.showPrivacyOptions)AndroidBridge.showPrivacyOptions();else toast(t('privacy')+' ✓');}}},'🛡️ '+t('privacy')));
 app.append(h('button',{className:'btn alt',on:{click:()=>modal(t('delOnline'),t('delAsk'),[[t('yes'),async()=>{const ok=await OL.deleteAll();toast(ok?t('delDone'):t('olErr'));},'gold'],[t('no'),null,'alt']])}},'🗑️ '+t('delOnline')));
 app.append(h('button',{className:'btn alt',style:'color:var(--bad)',on:{click:()=>modal(t('reset'),t('resetAsk'),[[t('yes'),async()=>{await OL.deleteAll();const l=save.lang;save=Object.assign({},DEF,{lang:l,lv:{},plays:{},hist:[],daily:{},ach:{},olDates:[]});persist();applyReminder();go(home);}],[t('no'),null,'alt']])}},'↺ '+t('reset')));
 app.append(h('p',{className:'mut',style:'font-size:12px;text-align:center'},t('disclaimer')),h('p',{className:'mut',style:'font-size:12px;text-align:center'},'Neuron Rush 1.1 · © Pixel Scallywag'));}
// ---------- Android back ----------
window.__back=function(){const m=$('#modal');if(m.style.display==='flex'){m.style.display='none';return true;}
 if(screen==='game'){modal('✕',null,[[t('home'),()=>go(home)],[t('cancel'),null,'alt']]);return true;}
 if(screen==='langPick'&&!save.lang)return false;if(screen!=='home'){go(home);return true;}return false;};
// ---------- boot ----------
window.__go=go;window.__screens={home,stats,achievements,settings,board,langPick};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&curGame&&screen==='game'){}});
splash(()=>{if(!save.lang)go(langPick,true);else go(home);applyReminder();});
