/* Peg Press UI */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const DEF={lang:null, printer:'kobra2', scale:100, clearance:0};
const S=Object.assign({},DEF, JSON.parse(localStorage.pegpress||'{}'));
const save=()=>{localStorage.pegpress=JSON.stringify(S);};
function t(k, vars){
  const L=I18N[S.lang||'en']||I18N.en;
  let s=k in L?L[k]:(I18N.en[k]||k);
  if(vars) for(const [a,b] of Object.entries(vars)) s=s.replace('{'+a+'}',b);
  return s;
}
function toast(msg){const e=$('#toast'); e.textContent=msg; e.classList.add('on'); setTimeout(()=>e.classList.remove('on'),2800);}
function h(html){$('#app').innerHTML=html;}

const A=!!window.PPAndroid;
const CACHE_BASE='https://appassets.androidplatform.net/cache/';
const pending={};
let dlId=0;
window.__dlProgress=function(id,got,total){ const p=pending[id]; if(p&&p.progress) p.progress(got,total); };
window.__dlDone=function(id,ok,err,size){
  const p=pending[id]; if(!p) return; delete pending[id];
  if(ok) p.resolve(size||true); else p.resolve(false);
};
window.__saveDone=function(id,ok,err){ const p=pending[id]; if(!p) return; delete pending[id]; ok?p.resolve(true):p.reject(new Error(err||'save failed')); };
window.__shareDone=function(id,ok,err){ const p=pending[id]; if(!p) return; delete pending[id]; ok?p.resolve(true):p.reject(new Error(err||'share failed')); };

function callNative(fn, args, cbPrefix){
  return new Promise((resolve,reject)=>{
    const id='c'+(++dlId);
    pending[id]={resolve,reject};
    fn.apply(null, args.concat([id]));
  });
}

window.PegIO={
  cacheExists(rel){
    if(A) return !!PPAndroid.cacheExists(rel);
    return false;
  },
  async fetchToCache(url, rel, onProgress){
    if(!A){
      const r=await fetch(url, {headers:{'User-Agent':'PegPress/1.0 (Pixel Scallywag)'}});
      if(r.status===404) return false;
      if(!r.ok) throw new Error('HTTP '+r.status);
      const buf=new Uint8Array(await r.arrayBuffer());
      window.__memCache=window.__memCache||{};
      window.__memCache[rel]=buf;
      return buf.length;
    }
    return new Promise((resolve,reject)=>{
      const id='d'+(++dlId);
      pending[id]={resolve, reject, progress:onProgress};
      PPAndroid.download(url, rel, id);
    });
  },
  async readCache(rel){
    if(!A){
      const b=(window.__memCache||{})[rel];
      if(!b) throw new Error('cache miss '+rel);
      return b;
    }
    const r=await fetch(CACHE_BASE+rel);
    if(!r.ok) throw new Error('cache miss '+rel);
    return new Uint8Array(await r.arrayBuffer());
  }
};
if(!A){
  const mem=window.__memCache=window.__memCache||{};
  PegIO.cacheExists=rel=>!!mem[rel];
}

function b64(u8){
  let s='', CHUNK=0x8000;
  for(let i=0;i<u8.length;i+=CHUNK) s+=String.fromCharCode.apply(null, u8.subarray(i,i+CHUNK));
  return btoa(s);
}
async function saveFiles(folder, files){
  if(!A){
    // browser fallback: download zip
    const zip=PegEngine.makeZip(files.map(f=>({path:folder+'/'+f.path, data:f.data})));
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([zip],{type:'application/zip'}));
    a.download=folder+'.zip'; a.click();
    return folder;
  }
  for(const f of files){
    const id='s'+(++dlId);
    await new Promise((resolve,reject)=>{
      pending[id]={resolve,reject};
      PPAndroid.saveFile(folder+'/'+f.path, b64(f.data), f.mime||'application/octet-stream', id);
    });
  }
  return folder;
}
async function shareFolder(folder, zipName, files){
  if(!A){ toast(t('saved',{folder})); return; }
  const zip=PegEngine.makeZip(files);
  const zpath=folder+'/'+(zipName||folder)+'.zip';
  const id='s'+(++dlId);
  await new Promise((resolve,reject)=>{
    pending[id]={resolve,reject};
    PPAndroid.saveFile(zpath, b64(zip), 'application/zip', id);
  });
  const sid='h'+(++dlId);
  await new Promise((resolve,reject)=>{
    pending[sid]={resolve,reject};
    PPAndroid.shareFile(zpath, sid);
  });
}

let screen='home', lastResult=null, job=null;
window.__back=function(){
  if(screen==='lang' && !S.lang) return false;
  if(screen!=='home'){ goHome(); return true; }
  return false;
};

function goHome(){ screen='home'; renderHome(); }
function top(title, back){
  return `<div class="row"><button class="sec" onclick="${back}">${t('back')}</button><h2 class="grow">${title}</h2></div>`;
}

function renderLang(first){
  screen='lang';
  h(`${first?`<h1 style="text-align:center;margin-top:40px">${t('pickTitle')}</h1><p class="sub" style="text-align:center">${I18N.de.pickSub}<br>${I18N.en.pickSub}</p>`:top(t('lang'),'goHome()')}
    <button class="langbtn" onclick="setLang('de')">Deutsch</button>
    <button class="langbtn sec" onclick="setLang('en')">English</button>`);
}
window.setLang=function(l){ S.lang=l; save(); goHome(); };

function renderHome(){
  screen='home';
  h(`<div class="row"><h1 class="grow">Peg Press</h1><button class="sec" onclick="renderSettings()">⚙</button></div>
    <p class="sub">${t('homeSub')}</p>
    <div class="card" onclick="renderSet()"><h2>${t('set')}</h2><p class="note">${t('setHint')}</p></div>
    <div class="card" onclick="renderModel()"><h2>${t('model')}</h2><p class="note">${t('pickModel')}</p></div>
    <div class="card" onclick="renderMosaic()"><h2>${t('mosaic')}</h2><p class="note">${t('pickImage')}</p></div>
    <p class="legal">${t('legal3')}<br>${t('legal4')}</p>`);
}

function printerNote(){
  return `<p class="note">${t('testFirst')}</p>
    <p class="note">${t('printer')}: ${S.printer==='kobra2'?t('printerKobra'):t('printerOther')} · ${t('nozzle')} · ${t('scale')} ${S.scale} · ${t('clearance')} ${S.clearance}</p>`;
}

window.renderSet=function(){
  screen='set'; lastResult=null;
  h(`${top(t('set'),'goHome()')}
    <label class="lbl">${t('setHint')}</label>
    <input id="setnum" inputmode="numeric" placeholder="6249-1" value=""/>
    ${printerNote()}
    <button onclick="runSetJob()">${t('start')}</button>
    <div id="out"></div>`);
};
window.renderModel=function(){
  screen='model'; lastResult=null;
  h(`${top(t('model'),'goHome()')}
    <label class="filepick">${t('pickModel')}<input id="modelfile" class="hide" type="file" accept=".stl,.obj,model/stl,model/obj"></label>
    <div id="fname" class="note"></div>
    <label class="lbl">${t('width')}: <span id="wv">32</span></label>
    <input id="width" type="range" min="8" max="64" value="32" oninput="$('#wv').textContent=this.value">
    <label class="lbl">${t('axis')}</label>
    <select id="axis"><option value="">${t('axisAuto')}</option><option value="z">${t('axisZ')}</option><option value="y">${t('axisY')}</option></select>
    ${printerNote()}
    <button onclick="runModelJob()">${t('start')}</button>
    <div id="out"></div>`);
  $('#modelfile').onchange=()=>{$('#fname').textContent=$('#modelfile').files[0]?$('#modelfile').files[0].name:'';};
};
window.renderMosaic=function(){
  screen='mosaic'; lastResult=null;
  h(`${top(t('mosaic'),'goHome()')}
    <label class="filepick">${t('pickImage')}<input id="imgfile" class="hide" type="file" accept="image/*"></label>
    <div id="fname" class="note"></div>
    <label class="lbl">${t('width')}: <span id="wv">48</span></label>
    <input id="width" type="range" min="8" max="96" value="48" oninput="$('#wv').textContent=this.value">
    <label class="lbl">${t('colors')}: <span id="cv">24</span></label>
    <input id="cols" type="range" min="4" max="48" value="24" oninput="$('#cv').textContent=this.value">
    <button onclick="runMosaicJob()">${t('start')}</button>
    <div id="out"></div>`);
  $('#imgfile').onchange=()=>{$('#fname').textContent=$('#imgfile').files[0]?$('#imgfile').files[0].name:'';};
};
window.renderSettings=function(){
  screen='settings';
  let cacheInfo='';
  try{ if(A) cacheInfo=(PPAndroid.cacheBytes()/1048576).toFixed(1)+' MB'; }catch(e){}
  h(`${top(t('settings'),'goHome()')}
    <div class="card"><label class="lbl">${t('lang')}</label>
      <button class="${S.lang==='de'?'':'sec'}" onclick="setLang('de')">Deutsch</button>
      <button class="${S.lang==='en'?'':'sec'}" onclick="setLang('en')">English</button></div>
    <div class="card"><label class="lbl">${t('printer')}</label>
      <select id="pr" onchange="S.printer=this.value;save()">
        <option value="kobra2" ${S.printer==='kobra2'?'selected':''}>${t('printerKobra')}</option>
        <option value="other" ${S.printer==='other'?'selected':''}>${t('printerOther')}</option>
      </select>
      <p class="note">${t('nozzle')}<br>${t('volume')}</p>
      <label class="lbl">${t('scale')}: <span id="sv">${S.scale}</span></label>
      <input type="range" min="90" max="110" step="0.5" value="${S.scale}" oninput="S.scale=+this.value;$('#sv').textContent=this.value;save()">
      <label class="lbl">${t('clearance')}: <span id="clv">${S.clearance}</span></label>
      <input type="range" min="0" max="0.4" step="0.05" value="${S.clearance}" oninput="S.clearance=+this.value;$('#clv').textContent=this.value;save()">
      <p class="note">${t('startPoint')}<br>${t('testFirst')}</p>
    </div>
    <div class="card"><b>${t('cache')}</b> ${cacheInfo}
      <div><button class="sec" onclick="clearCache()">${t('cacheClear')}</button></div></div>
    <div class="card legal"><b>${t('about')}</b><br>${t('legal1')}<br>${t('legal2')}<br>${t('legal3')}<br>${t('legal4')}<br>${t('legal5')}</div>
    <p class="note">${t('footer')}</p>`);
};
window.clearCache=function(){
  if(A) PPAndroid.clearCache();
  window.__memCache={};
  toast(t('cacheCleared'));
  renderSettings();
};

function showProgress(msg){
  $('#out').innerHTML=`<div class="card"><p>${msg}</p><div class="progress"><i id="pbar"></i></div><p class="note" id="pdet"></p></div>`;
}
function setBar(pct, det){
  const b=$('#pbar'), d=$('#pdet');
  if(b) b.style.width=Math.max(0,Math.min(100,pct))+'%';
  if(d&&det) d.textContent=det;
}

async function ensureCatalog(){
  if(!A && !navigator.onLine) throw new Error(t('needNet'));
  const missing=PegEngine.CATALOG.filter(f=>!PegIO.cacheExists(f.name));
  if(!missing.length) return true;
  const size=(missing.reduce((s,f)=>s+f.bytes,0)/1048576).toFixed(1);
  if(!confirm(t('catalogAsk'))) return false;
  showProgress(t('progressCatalog'));
  for(const f of missing){
    setBar(10, f.name);
    const ok=await PegIO.fetchToCache(PegEngine.REBRICKABLE+f.name, f.name, (g,tot)=>{
      if(tot>0) setBar(10+70*g/tot, f.name);
    });
    if(ok===false) throw new Error('Download failed: '+f.name);
  }
  return true;
}

function resultButtons(){
  return `<div class="row"><button class="ok" onclick="doSave(false)">${t('save')}</button>
    <button onclick="doSave(true)">${t('saveShare')}</button></div>`;
}

window.runSetJob=async function(){
  const num=$('#setnum').value.trim();
  try{
    PegEngine.normalizeSetNumber(num);
  }catch(e){ toast(e.message); return; }
  try{
    showProgress(t('running'));
    if(!await ensureCatalog()) { $('#out').innerHTML=''; return; }
    showProgress(t('progressParts'));
    const res=await PegEngine.runSet({
      nummer:num, scalePct:S.scale, clearanceMm:S.clearance,
      onProgress(p){
        if(p.phase==='catalog') setBar(15,t('progressCatalog'));
        else if(p.phase==='parts') setBar(35,t('progressParts'));
        else if(p.phase==='meta') setBar(55,p.detail||'');
        else if(p.phase==='ldraw') setBar(60+30*(p.i/p.n), t('progressLdraw',{n:p.detail}));
      }
    });
    lastResult=res;
    const rows=res.rows.map(r=>`<tr>
      <td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${r[3]}</td>
      <td><span class="badge ${r[4]==='drucken'?'print':'buy'}">${r[4]==='drucken'?t('print'):t('buy')}</span></td>
      <td>${esc(r[5])}</td></tr>`).join('');
    $('#out').innerHTML=`<div class="card"><p>${t('doneSet',{n:res.number,p:res.printed,b:res.bought})}</p>
      ${resultButtons()}</div>
      <div class="card list"><table><thead><tr>
        <th>${t('colPart')}</th><th>${t('colName')}</th><th>${t('colColor')}</th>
        <th>${t('colQty')}</th><th>${t('colAct')}</th><th>${t('colWhy')}</th>
      </tr></thead><tbody>${rows}</tbody></table></div>`;
  }catch(e){ $('#out').innerHTML=`<div class="card"><p>${t('err')}: ${esc(e.message||e)}</p></div>`; }
};

window.runModelJob=async function(){
  const f=$('#modelfile').files[0];
  if(!f){ toast(t('noFile')); return; }
  try{
    showProgress(t('running'));
    const buf=new Uint8Array(await f.arrayBuffer());
    const name=f.name||'model.stl';
    const suffix=name.includes('.')?name.slice(name.lastIndexOf('.')) : '.stl';
    const res=PegEngine.runModel({
      bytes:buf, suffix, breite:+$('#width').value,
      achse:$('#axis').value||null,
      stem:name.replace(/\.[^.]+$/,''),
      scalePct:S.scale, clearanceMm:S.clearance
    });
    lastResult=res;
    $('#out').innerHTML=`<div class="card"><p>${t('doneModel',{n:res.bricks,l:res.layers,w:res.footprint[0],h:res.footprint[1]})}</p>${resultButtons()}</div>`;
  }catch(e){ $('#out').innerHTML=`<div class="card"><p>${t('err')}: ${esc(e.message||e)}</p></div>`; }
};

window.runMosaicJob=async function(){
  const f=$('#imgfile').files[0];
  if(!f){ toast(t('noFile')); return; }
  try{
    showProgress(t('running'));
    if(!PegIO.cacheExists('colors.csv.gz')){
      if(!confirm(t('catalogAsk'))) { $('#out').innerHTML=''; return; }
      await PegIO.fetchToCache(PegEngine.REBRICKABLE+'colors.csv.gz','colors.csv.gz');
    }
    const bmp=await createImageBitmap(f, {imageOrientation:'from-image'}).catch(()=>createImageBitmap(f));
    const w=+$('#width').value;
    const h=Math.max(1, Math.round(w*bmp.height/bmp.width));
    const c=document.createElement('canvas'); c.width=w; c.height=h;
    const ctx=c.getContext('2d'); ctx.drawImage(bmp,0,0,w,h);
    const rgba=ctx.getImageData(0,0,w,h).data;
    const res=await PegEngine.runMosaic({
      rgba, w, h, breite:w, farben:+$('#cols').value,
      stem:(f.name||'photo').replace(/\.[^.]+$/,'')
    });
    // add mosaik.png
    const c2=document.createElement('canvas'); c2.width=res.pw; c2.height=res.ph;
    c2.getContext('2d').putImageData(new ImageData(res.rgba, res.pw, res.ph),0,0);
    const png=await new Promise(r=>c2.toBlob(r,'image/png'));
    const pbuf=new Uint8Array(await png.arrayBuffer());
    res.files.unshift({path:'mosaik.png', data:pbuf, mime:'image/png'});
    lastResult=res;
    const url=c2.toDataURL();
    $('#out').innerHTML=`<div class="card"><p>${t('doneMosaic',{w:res.size[0],h:res.size[1],c:res.colors})}</p>
      <img alt="mosaic" src="${url}" style="width:100%;image-rendering:pixelated;border-radius:8px">
      ${resultButtons()}</div>`;
  }catch(e){ $('#out').innerHTML=`<div class="card"><p>${t('err')}: ${esc(e.message||e)}</p></div>`; }
};

window.doSave=async function(alsoShare){
  if(!lastResult) return;
  try{
    setBar(90, t('progressSave'));
    await saveFiles(lastResult.folder, lastResult.files);
    toast(t('saved',{folder:lastResult.folder}));
    if(alsoShare){ await shareFolder(lastResult.folder, lastResult.folder, lastResult.files); toast(t('shared')); }
  }catch(e){ toast((e.message||e)+''); }
};

function esc(s){ return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

// splash then language or home
(function(){
  const c=$('#splash'); ctx=c.getContext('2d');
  const dpr=devicePixelRatio||1; c.width=innerWidth*dpr; c.height=innerHeight*dpr;
  const s0=performance.now();
  function f(now){
    const tt=(now-s0)/1000;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.fillStyle='#1a1030'; ctx.fillRect(0,0,innerWidth,innerHeight);
    drawLogo(innerWidth/2, innerHeight/2, Math.min(innerWidth,innerHeight)/300, tt);
    if(tt<2.2) requestAnimationFrame(f);
    else { c.style.opacity=0; setTimeout(()=>c.remove(),450); }
  }
  requestAnimationFrame(f);
  c.onclick=()=>{c.style.opacity=0; setTimeout(()=>c.remove(),450);};
})();
if(!S.lang) renderLang(true); else renderHome();
window.renderSettings=renderSettings;
window.goHome=goHome;
window.$=$; window.S=S; window.save=save;
})();
