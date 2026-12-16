// ===== Neuron Rush mini games. Each: GAME_IMPL[id](area, level, ctx) ; ctx.end({score,ok,bad,perf,ms})
// perf ~ 0..1+ : >=0.8 -> level up, <0.45 -> level down. window.__cur.solve() = one correct move (headless tests).
function mkCtx(onEnd,head){const tm=[];const c={over:false,
 after(ms,f){const id=setTimeout(()=>{if(!c.over)f();},ms);tm.push(id);return id;},
 every(ms,f){const id=setInterval(()=>{if(!c.over)f();},ms);tm.push(id);return id;},
 stop(){c.over=true;tm.forEach(x=>{clearTimeout(x);clearInterval(x);});window.__cur=null;},
 end(r){if(c.over)return;c.stop();onEnd(r);},
 head,
 countdown(sec,onDone){sec*=window.__tscale||1;const t0=Date.now();const upd=()=>{const left=Math.max(0,sec*1000-(Date.now()-t0));head.bar(left/(sec*1000));head.info(Math.ceil(left/1000)+'s');if(left<=0)onDone();};upd();c.every(100,upd);}};
 return c;}
function fb(el,good){el.classList.add(good?'ok':'no');sfx(good?'ok':'bad');vib(good?12:60);}
const GAME_IMPL={
// --- Number hunt (Schulte table) / daily scatter 1..40 ---
schulte(area,L,ctx,opt){opt=opt||{};const scatter=!!opt.daily;const n=scatter?40:[9,9,16,16,25,25,25,36,36,36][L-1];const side=Math.sqrt(n)|0;
 let next=1,bad=0;const t0=Date.now();const nums=shuffle(Array.from({length:n},(_,i)=>i+1));
 const info=()=>ctx.head.info((scatter?'':'')+next+' / '+n);info();
 const tick=ctx.every(100,()=>ctx.head.score(((Date.now()-t0)/1000).toFixed(1)+'s'));
 const tap=(el,v)=>{if(v===next){el.classList.add('hit');el.disabled=true;sfx('tap');vib(8);next++;info();if(next>n){const ms=Date.now()-t0;const par=n*(scatter?1100:900);ctx.end({score:Math.min(2000,Math.max(10,Math.round(par*1000/ms))),ok:n,bad,perf:par/ms*(bad>3?.85:1),ms});}}
  else{bad++;el.classList.add('bad');setTimeout(()=>el.classList.remove('bad'),250);sfx('bad');vib(50);}};
 let els={};
 if(scatter){const f=h('div',{className:'field'});area.append(f);
  // non-overlapping random positions (seeded by date -> same board for everyone)
  const W=f.clientWidth||360,H=f.clientHeight||560;const pts=[];const rr=rng(hashStr('hf-daily-'+opt.day));
  const sz=Math.max(40,Math.min(58,Math.sqrt(W*H/40)*0.62));
  for(let i=0;i<n;i++){let p,tries=0;do{p=[sz/2+4+rr()*(W-sz-8),sz/2+4+rr()*(H-sz-8)];tries++;}while(tries<400&&pts.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<sz*1.02));pts.push(p);}
  const order=Array.from({length:n},(_,i)=>i+1);for(let i=n-1;i>0;i--){const j=Math.floor(rr()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
  order.forEach((v,i)=>{const fs=Math.round(sz*(0.45+rr()*0.3));const b=h('button',{className:'num',style:`left:${pts[i][0]}px;top:${pts[i][1]}px;width:${sz}px;height:${sz}px;font-size:${fs}px`},String(v));b.onpointerdown=()=>tap(b,v);f.append(b);els[v]=b;});}
 else{const g=h('div',{className:'cells',style:`grid-template-columns:repeat(${side},1fr)`});nums.forEach(v=>{const b=h('button',{className:'cell'},String(v));b.onpointerdown=()=>tap(b,v);g.append(b);els[v]=b;});area.append(g);}
 window.__cur={solve(){tap(els[next],next);},wrong(){const v=next===n?1:n;tap(els[v],v);}};},
// --- Colour & word (Stroop) ---
stroop(area,L,ctx){const cols=['#ff4d4d','#4d8bff','#3ddc84','#ffd23a'];const names=t('colors');let ok=0,bad=0,cur;const per=Math.max(1100,3200-L*220);let itemT;
 const word=h('div',{className:'big'});const hint=h('div',{className:'mut'},t('h_stroop'));const ch=h('div',{className:'choices'});
 const btns=names.map((nm,i)=>{const b=h('button',{className:'choice',style:`background:${cols[i]};color:#111;font-size:20px`},nm);b.onpointerdown=()=>ans(i,b);ch.append(b);return b;});
 area.append(hint,word,ch);
 function nxt(){const w=ri(0,3);let ink=w;if(R()<Math.min(.9,.5+L*.05))while(ink===w)ink=ri(0,3);cur=ink;word.textContent=names[w];word.style.color=cols[ink];
  if(L>=6){shuffle(btns).forEach(b=>ch.append(b));}clearTimeout(itemT);itemT=ctx.after(per,()=>{bad++;sfx('bad');nxt();});}
 function ans(i,b){if(i===cur){ok++;sfx('ok');vib(10);}else{bad++;sfx('bad');vib(60);}ctx.head.score(ok);nxt();}
 nxt();ctx.countdown(40,()=>ctx.end({score:ok*(8+L*2),ok,bad,perf:(ok-bad*1.5)/(40000/per*0.55)}));
 window.__cur={solve(){ans(cur);},wrong(){ans((cur+1)%4);}};},
// --- Memory grid ---
grid(area,L,ctx){const side=L<=2?3:L<=5?4:L<=8?5:6;const k=Math.min(side*side-2,2+L);let round=0,okR=0,bad=0,score=0,targets,found,phase;const ROUNDS=6;
 const msg=h('div',{className:'mut'});const g=h('div',{className:'cells',style:`grid-template-columns:repeat(${side},1fr)`});area.append(msg,g);
 const cells=Array.from({length:side*side},(_,i)=>{const b=h('button',{className:'cell'});b.onpointerdown=()=>tap(i);g.append(b);return b;});
 function start(){round++;ctx.head.info(t('round')+' '+round+'/'+ROUNDS);cells.forEach(c=>c.className='cell');targets=new Set(shuffle([...cells.keys()]).slice(0,k));found=new Set();let errs=0;phase='show';msg.textContent=t('memorize');
  targets.forEach(i=>cells[i].classList.add('lit'));ctx.after(900+k*180,()=>{cells.forEach(c=>c.className='cell');phase='input';msg.textContent=t('yourTurn');});start.errs=0;}
 function tap(i){if(phase!=='input'||found.has(i))return;if(targets.has(i)){found.add(i);fb(cells[i],true);score+=5*L;if(found.size===k){phase='wait';okR++;ctx.after(500,nextR);}}
  else{start.errs++;bad++;fb(cells[i],false);if(start.errs>=2){phase='wait';targets.forEach(j=>cells[j].classList.add('lit'));ctx.after(900,nextR);}}ctx.head.score(score);}
 function nextR(){if(round>=ROUNDS)return ctx.end({score,ok:okR,bad,perf:okR/ROUNDS});start();}
 start();window.__cur={solve(){if(phase!=='input')return false;for(const i of targets)if(!found.has(i)){tap(i);return true;}},get phase(){return phase;}};},
// --- Mental math (4 choices) ---
math(area,L,ctx){let ok=0,bad=0,ans;const q=h('div',{className:'big'});const ch=h('div',{className:'choices'});area.append(q,ch);
 function gen(){const ops=L<=2?['+']:L<=4?['+','-']:L<=6?['+','-','×']:['+','-','×','÷'];const op=pick(ops);const m=L<=3?10:L<=6?30:L<=8?60:120;let a,b,r;
  if(op==='+'){a=ri(1,m);b=ri(1,m);r=a+b;}else if(op==='-'){a=ri(2,m);b=ri(1,a);r=a-b;}else if(op==='×'){a=ri(2,L<=7?9:15);b=ri(2,L<=7?9:12);r=a*b;}else{b=ri(2,12);r=ri(2,12);a=b*r;}
  let s=a+' '+op+' '+b;if(L>=9&&R()<.5){const c=ri(1,20);s='('+s+') + '+c;r+=c;}return[s,r];}
 function nxt(){const[s,r]=gen();ans=r;q.textContent=s+' = ?';const opts=new Set([r]);while(opts.size<4){const d=r+pick([-10,-2,-1,1,2,10,ri(-6,6)]);if(d>=0&&d!==r)opts.add(d);}
  ch.innerHTML='';shuffle([...opts]).forEach(v=>{const b=h('button',{className:'choice'},String(v));b.onpointerdown=()=>{if(v===ans){ok++;sfx('ok');vib(10);}else{bad++;sfx('bad');vib(60);}ctx.head.score(ok);nxt();};ch.append(b);});}
 nxt();ctx.countdown(45,()=>ctx.end({score:ok*(6+L*3),ok,bad,perf:(ok-bad)/(10+L*0.6)}));
 window.__cur={solve(){[...ch.children].find(b=>+b.textContent===ans).dispatchEvent(new Event('pointerdown'));},wrong(){[...ch.children].find(b=>+b.textContent!==ans).dispatchEvent(new Event('pointerdown'));}};},
// --- Reaction (green = tap, red decoys from level 4) ---
react(area,L,ctx){const N=6;let i=0,times=[],bad=0,state='wait',t0=0;const pad=h('button',{className:'react'});area.append(pad);
 function arm(){state='wait';pad.style.background='#232a52';pad.textContent=t('wait');ctx.head.info(t('round')+' '+(i+1)+'/'+N);
  ctx.after(900+R()*2000,()=>{if(L>=4&&R()<Math.min(.45,.1+L*.04)){state='red';pad.style.background='#f04545';pad.textContent=t('dontTap');ctx.after(900-L*30,arm);return;}
   state='go';pad.style.background='#22c55e';pad.textContent=t('tap');t0=performance.now();sfx('go');ctx.after(1500,()=>{if(state==='go'){bad++;times.push(1500);next();}});});}
 function next(){i++;if(i>=N){const avg=times.reduce((a,b)=>a+b,0)/times.length;if(avg<300&&bad===0){save.ach._react=1;}return ctx.end({score:Math.max(5,Math.round((800-avg)*(1+L*.1)-bad*40)),ok:N-bad,bad,perf:(420-L*12)/avg*(bad?0.8:1),ms:Math.round(avg)});}arm();}
 pad.onpointerdown=()=>{if(state==='go'){const d=performance.now()-t0;times.push(d);ctx.head.score(Math.round(d)+' ms');state='x';sfx('ok');vib(10);pad.textContent=Math.round(d)+' ms';ctx.after(700,next);}
  else if(state==='wait'||state==='red'){bad++;sfx('bad');vib(80);pad.style.background='#7a2b2b';pad.textContent=t('tooEarly');state='x';ctx.after(900,()=>{times.push(1000);next();});}};
 arm();window.__cur={solve(){if(state==='go'){pad.dispatchEvent(new Event('pointerdown'));return true;}return false;},get state(){return state;}};},
// --- Next in line (number sequences) ---
pattern(area,L,ctx){let ok=0,bad=0,ans;const q=h('div',{className:'big',style:'font-size:34px'});const ch=h('div',{className:'choices'});area.append(q,ch);
 function gen(){const types=['add','add','sub','mul','alt','sq','fib','add2'].slice(0,Math.min(8,2+L));const ty=pick(types);let s=[];const a=ri(1,9+L*2),d=ri(2,3+L);
  if(ty==='add')for(let i=0;i<6;i++)s.push(a+i*d);if(ty==='sub')for(let i=0;i<6;i++)s.push(a+40+L*5-i*d);if(ty==='mul'){let v=ri(1,4);const m=ri(2,3);for(let i=0;i<6;i++){s.push(v);v*=m;}}
  if(ty==='alt'){const d2=ri(1,5);let v=a;for(let i=0;i<6;i++){s.push(v);v+=i%2?d2:d;}}if(ty==='sq'){const o=ri(0,3);for(let i=1;i<=6;i++)s.push((i+o)*(i+o));}
  if(ty==='fib'){let x=ri(1,4),y=ri(1,5);for(let i=0;i<6;i++){s.push(x);[x,y]=[y,x+y];}}if(ty==='add2'){let v=a,dd=1;for(let i=0;i<6;i++){s.push(v);v+=dd;dd++;}}
  const shown=L>=7?4:5;const full=s.slice(0,shown+1);if(shown===4){}return[full.slice(0,shown),full[shown]];}
 function next(){let[s,r]=gen();if(r===undefined){[s,r]=gen();}ans=r;q.textContent=s.join(', ')+', ?';const o=new Set([r]);while(o.size<4){const v=r+pick([-3,-2,-1,1,2,3,ri(-8,8)]);if(v!==r&&v>=0)o.add(v);}
  ch.innerHTML='';shuffle([...o]).forEach(v=>{const b=h('button',{className:'choice'},String(v));b.onpointerdown=()=>{if(v===ans){ok++;sfx('ok');vib(10);}else{bad++;sfx('bad');vib(60);}ctx.head.score(ok);next();};ch.append(b);});}
 next();ctx.countdown(50,()=>ctx.end({score:ok*(10+L*3),ok,bad,perf:(ok-bad)/(6+L*0.4)}));
 window.__cur={solve(){[...ch.children].find(b=>+b.textContent===ans).dispatchEvent(new Event('pointerdown'));},wrong(){[...ch.children].find(b=>+b.textContent!==ans).dispatchEvent(new Event('pointerdown'));}};},
// --- Word scramble (language dependent) ---
anagram(area,L,ctx){const lang=save.lang in WORDS?save.lang:'en';const minL=L<=2?3:L<=4?4:L<=6?5:6,maxL=L<=2?4:L<=4?5:L<=6?6:L<=8?7:9;let pool=WORDS[lang].filter(w=>w.length>=minL&&w.length<=maxL);if(pool.length<5)pool=WORDS[lang];
 let ok=0,bad=0,word,pos;const sl=h('div',{className:'slots'});const ch=h('div',{className:'pad',style:'grid-template-columns:repeat(4,1fr)'});const skip=h('button',{className:'btn alt',style:'max-width:380px'},'⏭');area.append(sl,ch,skip);
 skip.onpointerdown=()=>{bad++;sfx('bad');next();};
 function next(){word=pick(pool);pos=0;let letters=[...word];do shuffle(letters);while(letters.join('')===word&&word.length>1&&new Set(word).size>1);
  sl.innerHTML='';[...word].forEach(()=>sl.append(h('span',{},'')));ch.innerHTML='';
  letters.forEach(c=>{const b=h('button',{className:'choice'},c);b.onpointerdown=()=>{if(b.disabled)return;if(c===word[pos]){sl.children[pos].textContent=c;pos++;b.disabled=true;b.style.opacity=.3;sfx('tap');vib(8);if(pos===word.length){ok++;sfx('ok');ctx.head.score(ok);ctx.after(350,next);}}else{bad++;sfx('bad');vib(60);b.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],200);}};ch.append(b);});}
 next();ctx.countdown(60,()=>ctx.end({score:ok*(10+L*4),ok,bad,perf:(ok-bad*.3)/(5+L*0.2)}));
 window.__cur={solve(){const b=[...ch.children].find(b=>!b.disabled&&b.textContent===word[pos]);if(b)b.dispatchEvent(new Event('pointerdown'));}};},
// --- Digit recall ---
digits(area,L,ctx){const ROUNDS=5;let round=0,okR=0,bad=0,seq,input,phase,len=2+L;const big=h('div',{className:'big',style:'font-size:72px;min-height:90px'});const slots=h('div',{className:'slots'});const pad=h('div',{className:'pad'});area.append(big,slots,pad);
 [1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].forEach(v=>{const b=h('button',{className:'choice'},String(v));b.onpointerdown=()=>key(v);pad.append(b);});
 function start(){round++;ctx.head.info(t('round')+' '+round+'/'+ROUNDS);seq=Array.from({length:len},()=>ri(0,9));input=[];phase='show';slots.innerHTML='';pad.style.visibility='hidden';let i=0;big.textContent='';
  const sp=Math.max(450,900-L*40);const show=()=>{if(i>=seq.length){big.textContent='?';phase='input';pad.style.visibility='visible';draw();return;}big.textContent=seq[i];sfx('tap');ctx.after(sp*.75,()=>{big.textContent='';ctx.after(sp*.25,show);});i++;};ctx.after(400,show);}
 function draw(){slots.innerHTML='';seq.forEach((_,i)=>slots.append(h('span',{},input[i]!==undefined?String(input[i]):'')));}
 function key(v){if(phase!=='input')return;if(v==='⌫'){input.pop();draw();return;}if(v==='✓'||input.length>=seq.length){check();return;}input.push(v);sfx('tap');draw();if(input.length===seq.length)ctx.after(250,check);}
 function check(){if(phase!=='input')return;phase='wait';const good=input.join('')===seq.join('');if(good){okR++;sfx('ok');vib(12);big.textContent='✓';}else{bad++;sfx('bad');vib(60);big.textContent=seq.join('');big.style.fontSize='40px';}
  ctx.head.score(okR);ctx.after(good?600:1300,()=>{big.style.fontSize='72px';if(round>=ROUNDS)return ctx.end({score:okR*len*8,ok:okR,bad,perf:okR/ROUNDS});start();});}
 start();window.__cur={solve(){if(phase!=='input')return false;key(seq[input.length]);return true;},get phase(){return phase;}};},
// --- Bigger / smaller ---
compare(area,L,ctx){let ok=0,bad=0,bigSide;const row=h('div',{className:'row',style:'width:100%;max-width:440px'});const A=h('button',{className:'choice',style:'min-height:160px;font-size:28px'}),B=h('button',{className:'choice',style:'min-height:160px;font-size:28px'});row.append(A,B);area.append(h('div',{className:'mut'},t('h_compare')),row);
 function expr(){if(L<=2){const v=ri(1,99);return[String(v),v];}if(L<=5){const a=ri(1,20+L*5),b=ri(1,20);return[a+' + '+b,a+b];}if(L<=7){const a=ri(2,12),b=ri(2,9);return[a+' × '+b,a*b];}
  const a=ri(2,12),b=ri(2,9),c=ri(1,30);return R()<.5?[a+' × '+b+' − '+c,a*b-c]:[(a*b)+' ÷ '+b+' + '+c,a+c];}
 function next(){let x,y;do{x=expr();y=expr();}while(x[1]===y[1]);bigSide=x[1]>y[1]?0:1;A.textContent=x[0];B.textContent=y[0];}
 [A,B].forEach((b,i)=>b.onpointerdown=()=>{if(i===bigSide){ok++;sfx('ok');vib(10);}else{bad++;sfx('bad');vib(60);}ctx.head.score(ok);next();});
 next();ctx.countdown(40,()=>ctx.end({score:ok*(5+L*3),ok,bad,perf:(ok-bad*1.5)/(14+L*0.8)}));
 window.__cur={solve(){[A,B][bigSide].dispatchEvent(new Event('pointerdown'));},wrong(){[A,B][1-bigSide].dispatchEvent(new Event('pointerdown'));}};},
// --- Path recall (Simon on a grid) ---
path(area,L,ctx){const side=L<=3?3:L<=7?4:5;const ROUNDS=5;let round=0,okR=0,bad=0,seq,pos,phase,len=2+L;const msg=h('div',{className:'mut'});const g=h('div',{className:'cells',style:`grid-template-columns:repeat(${side},1fr)`});area.append(msg,g);
 const cells=Array.from({length:side*side},(_,i)=>{const b=h('button',{className:'cell'});b.onpointerdown=()=>tap(i);g.append(b);return b;});
 function start(){round++;ctx.head.info(t('round')+' '+round+'/'+ROUNDS);seq=[];let c=ri(0,side*side-1);for(let i=0;i<len;i++){seq.push(c);const nb=[c-1,c+1,c-side,c+side].filter(n=>n>=0&&n<side*side&&!(Math.abs(n%side-c%side)>1)&&!seq.includes(n));c=nb.length?pick(nb):ri(0,side*side-1);}
  phase='show';pos=0;msg.textContent=t('memorize');let i=0;const sp=Math.max(380,700-L*30);const show=()=>{cells.forEach(x=>x.className='cell');if(i>=seq.length){phase='input';msg.textContent=t('yourTurn');return;}cells[seq[i]].classList.add('lit');cells[seq[i]].textContent='';sfx('tap');i++;ctx.after(sp,()=>{cells.forEach(x=>x.className='cell');ctx.after(120,show);});};ctx.after(500,show);}
 function tap(i){if(phase!=='input')return;if(i===seq[pos]){fb(cells[i],true);ctx.after(200,()=>cells[i].className='cell');pos++;if(pos===seq.length){phase='wait';okR++;ctx.head.score(okR);ctx.after(600,nextR);}}
  else{bad++;fb(cells[i],false);phase='wait';seq.forEach((s,k)=>{cells[s].classList.add('lit');cells[s].textContent=k+1;});ctx.after(1300,()=>{cells.forEach(x=>{x.className='cell';x.textContent='';});nextR();});}}
 function nextR(){if(round>=ROUNDS)return ctx.end({score:okR*len*8,ok:okR,bad,perf:okR/ROUNDS});start();}
 start();window.__cur={solve(){if(phase!=='input')return false;tap(seq[pos]);return true;},get phase(){return phase;}};}
};
