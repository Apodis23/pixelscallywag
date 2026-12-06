// Pixel Scallywag studio splash (shared studio logo, from ps-engine/splash.js)
let ctx=null;const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const PIX_CHAR=["....RRRRRRRR....","...RRWRRRRWRRR..","..RRRRRRWRRRRRR.","..KKKKKKKKKKKKRR",".KSSSSSSSSSSSSKR",".KSKKKKKKKKKSSK.",".KSBBBSSSSKKSSK.",".KSBBBSSSSWKSSKY",".KSSBSSSSSSSSSKY",".KSSSSSSNSSSSSK.",".KSSDDDDDDDDSSK.",".KSSDWWDWWDDSSK.","..KSSDDDDDDSSK..","...KKSSSSSSKK...",".....KKKKKK.....","......KSSK......"];
const PIX_COL={R:'#e8343c',W:'#ffffff',K:'#1a1020',S:'#ffc89a',B:'#1a1020',Y:'#ffd23a',D:'#7a1a2a',N:'#e8a070'};
const PFONT={P:["1111.","1...1","1111.","1....","1...."],I:["11111","..1..","..1..","..1..","11111"],X:["1...1",".1.1.","..1..",".1.1.","1...1"],E:["11111","1....","1111.","1....","11111"],L:["1....","1....","1....","1....","11111"],
 S:[".1111","1....",".111.","....1","1111."],C:[".1111","1....","1....","1....",".1111"],A:[".111.","1...1","11111","1...1","1...1"],Y:["1...1",".1.1.","..1..","..1..","..1.."],W:["1...1","1...1","1.1.1","11.11","1...1"],G:[".1111","1....","1..11","1...1",".111."]};
function pixText(str,x,y,px,t,cols){let cx=x;const n=str.length;
 for(let i=0;i<n;i++){const ch=str[i];if(ch===' '){cx+=px*4;continue;}const g=PFONT[ch];const drop=t===undefined?0:Math.max(0,1-(t-i*0.06)/0.25);const yy=y-drop*drop*120;
  if(t===undefined||t>i*0.06){ctx.globalAlpha=t===undefined?1:clamp((t-i*0.06)/0.15,0,1);
   for(let r=0;r<5;r++)for(let c=0;c<5;c++)if(g[r][c]==='1'){ctx.fillStyle='#2a1030';ctx.fillRect(cx+c*px+px*.35,yy+r*px+px*.35,px,px);}
   for(let r=0;r<5;r++)for(let c=0;c<5;c++)if(g[r][c]==='1'){ctx.fillStyle=r<2?cols[0]:cols[1];ctx.fillRect(cx+c*px,yy+r*px,px,px);}ctx.globalAlpha=1;}
  cx+=px*6;}return cx;}
function pixWidth(str,px){let w=0;for(const ch of str)w+=ch===' '?px*4:px*6;return w-px;}
function drawLogo(cx,cy,s,t){// t in seconds since start (undefined = static)
 const T0=t===undefined?9:t;const bounce=T0<.5?Math.sin(T0/.5*Math.PI)*-30*s*(1-T0/.5):0,sc=T0<.35?T0/.35:1;
 const px=8*s,cw=16*px;ctx.save();ctx.translate(cx,cy-60*s+bounce);ctx.scale(sc,sc);
 const wink=T0>1.4&&T0<1.6;
 for(let r=0;r<16;r++)for(let c=0;c<16;c++){let ch=PIX_CHAR[r][c];if(ch==='.')continue;if(wink&&(r===6||r===7)&&c>=10&&c<=11)ch='S';if(wink&&r===7&&(c===10||c===11))ch='K';ctx.fillStyle=PIX_COL[ch];ctx.fillRect(-cw/2+c*px,-cw/2+r*px,px+.5,px+.5);}
 // sparkle on earring
 if(Math.floor(T0*4)%2===0){ctx.fillStyle='#fff';const ex=-cw/2+15*px,ey=-cw/2+7*px;ctx.fillRect(ex+px*.3,ey-px*.8,px*.4,px*1.6);ctx.fillRect(ex-px*.5,ey+px*.2,px*2,px*.4);}
 ctx.restore();
 const fpx=6*s,w1=pixWidth('PIXEL',fpx),w2=pixWidth('SCALLYWAG',fpx),ty=cy+50*s;
 const tt=t===undefined?undefined:Math.max(0,t-.45);
 pixText('PIXEL',cx-w1/2,ty,fpx,tt,['#ffe14a','#ff9a20']);pixText('SCALLYWAG',cx-w2/2,ty+fpx*7,fpx,tt===undefined?undefined:Math.max(0,tt-.3),['#7ae0ff','#3a8aff']);}
(function(){
 var c=document.getElementById('splash');if(!c)return;ctx=c.getContext('2d');
 var dpr=Math.min(3,window.devicePixelRatio||1),W=innerWidth,H=innerHeight;c.width=W*dpr;c.height=H*dpr;
 var s0=null,last=0,tt=0,done=false;
 function end(){if(done)return;done=true;c.style.opacity=0;document.documentElement.classList.add('splash-done');try{window.CCAndroid&&window.CCAndroid.uiReady();}catch(e){}setTimeout(function(){c.remove();},500);}
 function f(now){if(last)tt+=Math.min(0.05,(now-last)/1000);last=now;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#1a1030';ctx.fillRect(0,0,W,H);
  drawLogo(W/2,H/2-10,Math.min(W/350,H/300),tt);
  if(tt>0.9){ctx.globalAlpha=Math.min(1,(tt-0.9)/0.4);ctx.fillStyle='#bfb3d6';ctx.font='600 13px ui-rounded,-apple-system,system-ui,sans-serif';ctx.textAlign='center';ctx.fillText('presents  ·  CUE CALAMITY',W/2,H-60);ctx.globalAlpha=1;}
  if(tt<2.3&&!done)requestAnimationFrame(f);else end();}
 requestAnimationFrame(f);c.addEventListener('click',end);window.__endSplash=end;
})();
window.__psLogo=function(c,cx,cy,s,t){var o=ctx;ctx=c;try{drawLogo(cx,cy,s,t);}finally{ctx=o;}};
