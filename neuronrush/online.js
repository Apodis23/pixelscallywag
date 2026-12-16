// ===== Neuron Rush online leaderboard (daily challenge) via Firebase REST: anonymous auth + Firestore, no SDK =====
// Collections (prefix hf_, separate from Trickshot): hf_users/{uid} {name}, hf_daily/{YYYY-MM-DD}/scores/{uid} {name,ms,at}
// Until the merged rules (firestore-regeln-ZUSAMMEN.txt) are published, Firestore answers PERMISSION_DENIED -> app stays fully offline.
const OL=(function(){
 const C=()=>window.FB_CONFIG||{};const ready=()=>{const c=C();return!!(c.apiKey&&c.projectId);};const emu=()=>C().emulator||null;
 const authBase=()=>emu()?'http://'+emu().auth+'/identitytoolkit.googleapis.com/v1':'https://identitytoolkit.googleapis.com/v1';
 const stsBase=()=>emu()?'http://'+emu().auth+'/securetoken.googleapis.com/v1':'https://securetoken.googleapis.com/v1';
 const root=()=>'projects/'+C().projectId+'/databases/(default)/documents';
 const fsBase=()=>(emu()?'http://'+emu().firestore:'https://firestore.googleapis.com')+'/v1/'+root();
 let tok=null,tokExp=0;const O={state:'unknown',last:null};
 async function req(url,opt){opt=opt||{};const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),12000);
  try{const r=await fetch(url,Object.assign({signal:ac.signal},opt));const tx=await r.text();let j=null;try{j=tx?JSON.parse(tx):null;}catch(e){}
   if(!r.ok){const e=new Error((j&&j.error&&(j.error.status||j.error.message))||('HTTP '+r.status));e.code=r.status;throw e;}return j;}finally{clearTimeout(tm);}}
 async function auth(){if(tok&&Date.now()<tokExp-60000)return tok;const k=encodeURIComponent(C().apiKey);
  if(save.fb&&save.fb.rt){try{const j=await req(stsBase()+'/token?key='+k,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(save.fb.rt)});
    tok=j.id_token;tokExp=Date.now()+(+j.expires_in||3600)*1000;save.fb={uid:j.user_id,rt:j.refresh_token};persist();return tok;}catch(e){if(e.code!==400)throw e;}}
  const j=await req(authBase()+'/accounts:signUp?key='+k,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({returnSecureToken:true})});
  tok=j.idToken;tokExp=Date.now()+(+j.expiresIn||3600)*1000;save.fb={uid:j.localId,rt:j.refreshToken};persist();return tok;}
 const uid=()=>save.fb&&save.fb.uid;
 async function fs(path,opt){const t0=await auth();opt=opt||{};opt.headers=Object.assign({'Authorization':'Bearer '+t0,'Content-Type':'application/json'},opt.headers||{});return req(fsBase()+path,opt);}
 const enc=v=>typeof v==='string'?{stringValue:v}:Number.isInteger(v)?{integerValue:String(v)}:{doubleValue:v};
 const dec=x=>!x?null:'stringValue'in x?x.stringValue:'integerValue'in x?+x.integerValue:'doubleValue'in x?x.doubleValue:'timestampValue'in x?Date.parse(x.timestampValue):null;
 const fields=o=>{const f={};for(const k in o)f[k]=enc(o[k]);return f;};
 const docOf=d=>{const o={};for(const k in(d.fields||{}))o[k]=dec(d.fields[k]);o.id=d.name.split('/').pop();return o;};
 const mark=e=>{O.last=String(e&&e.message);O.state=/PERMISSION_DENIED/.test(O.last)?'norules':'offline';};
 const okName=n=>typeof n==='string'&&n.length>=2&&n.length<=16&&/^[^<>{}\[\]"\\]+$/.test(n)&&!/(fuck|fick|nazi|hitler|nigg|fotze|hure|nutte|cunt|faggot|kurwa|wichs|schwuchtel)/i.test(n);
 // submit the daily time (only if better than an existing entry; rules enforce it too)
 async function submit(day,ms){if(!ready())return'off';try{await auth();const me=uid(),Rt=root();const name=save.pname;
   let cur=null;try{cur=docOf(await fs('/hf_daily/'+day+'/scores/'+me));}catch(e){if(e.code!==404)throw e;}
   if(cur&&cur.ms<=ms){O.state='ok';return'kept';}
   const w={update:{name:Rt+'/hf_daily/'+day+'/scores/'+me,fields:fields({name,ms})},updateTransforms:[{fieldPath:'at',setToServerValue:'REQUEST_TIME'}]};
   if(!cur)w.currentDocument={exists:false};
   await fs(':commit',{method:'POST',body:JSON.stringify({writes:[{update:{name:Rt+'/hf_users/'+me,fields:fields({name})}},w]})});
   if(!save.olDates.includes(day)){save.olDates.push(day);save.olDates=save.olDates.slice(-400);}save.ach._online=1;persist();O.state='ok';return'sent';}catch(e){mark(e);return O.state;}}
 async function top(day){if(!ready()){O.state='off';return null;}try{const r=await fs('/hf_daily/'+day+':runQuery',{method:'POST',body:JSON.stringify({structuredQuery:{from:[{collectionId:'scores'}],orderBy:[{field:{fieldPath:'ms'},direction:'ASCENDING'}],limit:20}})});
   O.state='ok';return(r||[]).filter(x=>x.document).map(x=>docOf(x.document));}catch(e){mark(e);return null;}}
 async function mine(day){try{return docOf(await fs('/hf_daily/'+day+'/scores/'+uid()));}catch(e){return null;}}
 async function rankOf(day,ms){try{const r=await fs('/hf_daily/'+day+':runAggregationQuery',{method:'POST',body:JSON.stringify({structuredAggregationQuery:{structuredQuery:{from:[{collectionId:'scores'}],where:{fieldFilter:{field:{fieldPath:'ms'},op:'LESS_THAN',value:{integerValue:String(ms)}}}},aggregations:[{alias:'n',count:{}}]}})});
   return 1+(+(r[0].result.aggregateFields.n.integerValue)||0);}catch(e){return null;}}
 // "Meine Online-Daten löschen": every daily entry we ever wrote + profile, then forget the anonymous account locally
 async function deleteAll(){if(!ready()||!save.fb)return true;try{await auth();const me=uid(),Rt=root();
   const writes=save.olDates.map(d=>({delete:Rt+'/hf_daily/'+d+'/scores/'+me}));writes.push({delete:Rt+'/hf_users/'+me});
   for(let i=0;i<writes.length;i+=400)await fs(':commit',{method:'POST',body:JSON.stringify({writes:writes.slice(i,i+400)})});
   try{await req(authBase()+'/accounts:delete?key='+encodeURIComponent(C().apiKey),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken:tok})});}catch(e){}
   save.olDates=[];save.fb=null;tok=null;persist();return true;}catch(e){mark(e);return false;}}
 return{ready,submit,top,mine,rankOf,deleteAll,okName,O,uid};})();
