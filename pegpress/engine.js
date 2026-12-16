/* Peg Press engine: port of brickkit.py. Works in the Android WebView and in Node. */
(function(root){
'use strict';

const STUD_MM=8.0, BRICK_MM=9.6, LDU_MM=0.4;
const PRINT_CATEGORIES=new Set([
  "Bricks","Bricks Sloped","Bricks Special","Bricks Wedged","Bricks Curved","Bricks Round and Cones",
  "Plates","Plates Special","Plates Wedged","Plates Round Curved and Dishes",
  "Tiles","Tiles Special","Tiles Round and Curved","Technic Bricks","Technic Beams","Technic Beams Special"
]);
const DECORATED=/\b(print|printed|pattern|decorated|sticker)\b/i;
const FRAGILE=/\b(clip|hinge|bar|handle)\b/i;
const BRICK_SIZES=[[2,8],[2,6],[2,4],[2,3],[2,2],[1,8],[1,6],[1,4],[1,3],[1,2],[1,1]];
const REBRICKABLE='https://cdn.rebrickable.com/media/downloads/';
const LDRAW_OFF=['https://library.ldraw.org/library/official/'];
const LDRAW_UNOFF=['https://library.ldraw.org/library/unofficial/'];
const CATALOG=[
  {name:'colors.csv.gz', bytes:4889},
  {name:'part_categories.csv.gz', bytes:856},
  {name:'parts.csv.gz', bytes:1060261},
  {name:'inventories.csv.gz', bytes:267567},
  {name:'inventory_parts.csv.gz', bytes:14250824}
];
const CATALOG_BYTES=CATALOG.reduce((s,f)=>s+f.bytes,0);

function IO(){return root.PegIO||{};}

function parseCsvLine(line){
  const out=[]; let cur=''; let q=false;
  for(let i=0;i<line.length;i++){
    const c=line[i];
    if(q){
      if(c==='"'){ if(line[i+1]==='"'){cur+='"';i++;} else q=false; }
      else cur+=c;
    }else if(c==='"') q=true;
    else if(c===','){ out.push(cur); cur=''; }
    else cur+=c;
  }
  out.push(cur);
  return out;
}
function csvRows(text){
  text=text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\r/g,'\n');
  const lines=text.split('\n').filter(l=>l.length);
  if(!lines.length) return [];
  const headers=parseCsvLine(lines[0]);
  const rows=[];
  for(let i=1;i<lines.length;i++){
    const cols=parseCsvLine(lines[i]);
    const o={};
    for(let j=0;j<headers.length;j++) o[headers[j]]=cols[j]===undefined?'':cols[j];
    rows.push(o);
  }
  return rows;
}
function scanCsv(text, onRow){
  text=text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\r/g,'\n');
  const lines=text.split('\n');
  let headers=null, n=0;
  for(const line of lines){
    if(!line) continue;
    if(!headers){ headers=parseCsvLine(line); continue; }
    const cols=parseCsvLine(line);
    const o={};
    for(let j=0;j<headers.length;j++) o[headers[j]]=cols[j]===undefined?'':cols[j];
    onRow(o);
    n++;
  }
  return n;
}

async function gunzipBytes(u8){
  if(typeof DecompressionStream!=='undefined'){
    const ds=new DecompressionStream('gzip');
    const ab=await new Response(new Blob([u8]).stream().pipeThrough(ds)).arrayBuffer();
    return new Uint8Array(ab);
  }
  const zlib=require('zlib');
  return zlib.gunzipSync(Buffer.from(u8));
}
function utf8(u8){ return new TextDecoder('utf-8').decode(u8); }

async function ensureFile(url, rel, onProgress){
  const io=IO();
  if(io.cacheExists && io.cacheExists(rel)) return true;
  if(!io.fetchToCache) throw new Error('No downloader');
  const ok=await io.fetchToCache(url, rel, onProgress);
  return ok!==false;
}
async function readFile(rel){
  const io=IO();
  const data=await io.readCache(rel);
  return data instanceof Uint8Array ? data : new Uint8Array(data);
}

function normalizeSetNumber(text){
  text=String(text||'').trim();
  if(!/^[0-9]{3,8}(-[0-9]{1,2})?$/.test(text)) throw new Error('Invalid set number: '+text+' (example: 10294 or 10294-1)');
  return text.includes('-')?text:text+'-1';
}

function buyReason(part, category, color){
  if(color.is_trans==='True') return 'durchsichtig';
  if(part.part_material!=='Plastic') return 'Material: '+part.part_material;
  if(DECORATED.test(part.name)) return 'bedruckt';
  if(FRAGILE.test(part.name)) return 'zu filigran';
  if(!PRINT_CATEGORIES.has(category)) return 'Kategorie: '+category;
  return null;
}

function safeName(text){
  const s=String(text).replace(/[^\w.-]+/g,'_').replace(/^[._]+|[._]+$/g,'');
  return s||'teil';
}

/* ---------- meshes ---------- */
function Tris(data){
  this.a = data instanceof Float64Array ? data : new Float64Array(data||0);
}
Object.defineProperty(Tris.prototype,'n',{get:function(){return this.a.length/9;}});
Tris.empty=function(){ return new Tris(new Float64Array(0)); };
Tris.concat=function(list){
  let n=0; for(const t of list) n+=t.a.length;
  if(!n) return Tris.empty();
  const a=new Float64Array(n); let o=0;
  for(const t of list){ a.set(t.a,o); o+=t.a.length; }
  return new Tris(a);
};
function flip(tris){
  const a=tris.a, o=new Float64Array(a.length);
  for(let i=0;i<a.length;i+=9){
    o[i]=a[i]; o[i+1]=a[i+1]; o[i+2]=a[i+2];
    o[i+3]=a[i+6]; o[i+4]=a[i+7]; o[i+5]=a[i+8];
    o[i+6]=a[i+3]; o[i+7]=a[i+4]; o[i+8]=a[i+5];
  }
  return new Tris(o);
}
function det3(m){
  // m is 9-array row-major
  return m[0]*(m[4]*m[8]-m[5]*m[7]) - m[1]*(m[3]*m[8]-m[5]*m[6]) + m[2]*(m[3]*m[7]-m[4]*m[6]);
}
function transform(tris, M, t){
  // v' = v @ M.T + t   (M is 3x3 row-major)
  const a=tris.a, o=new Float64Array(a.length);
  const m0=M[0],m1=M[1],m2=M[2],m3=M[3],m4=M[4],m5=M[5],m6=M[6],m7=M[7],m8=M[8];
  for(let i=0;i<a.length;i+=3){
    const x=a[i],y=a[i+1],z=a[i+2];
    o[i]   = x*m0 + y*m1 + z*m2 + t[0];
    o[i+1] = x*m3 + y*m4 + z*m5 + t[1];
    o[i+2] = x*m6 + y*m7 + z*m8 + t[2];
  }
  return new Tris(o);
}
function ldrawToPrint(tris){
  // LDraw: -Y is up. Result: Z up, mm, sitting on the plate.
  const a=tris.a, o=new Float64Array(a.length);
  let zmin=Infinity;
  for(let i=0;i<a.length;i+=3){
    const x=a[i]*LDU_MM;
    const y=a[i+2]*LDU_MM;
    const z=-a[i+1]*LDU_MM;
    o[i]=x; o[i+1]=y; o[i+2]=z;
    if(z<zmin) zmin=z;
  }
  if(isFinite(zmin)) for(let i=2;i<o.length;i+=3) o[i]-=zmin;
  return new Tris(o);
}
function applyPrintAdjust(tris, scalePct, clearanceMm){
  const s=(scalePct==null?100:scalePct)/100;
  let a=tris.a;
  if(s!==1){
    const o=new Float64Array(a.length);
    for(let i=0;i<a.length;i++) o[i]=a[i]*s;
    a=o;
  }
  const clr=clearanceMm||0;
  if(clr){
    let xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity;
    for(let i=0;i<a.length;i+=3){
      if(a[i]<xmin)xmin=a[i]; if(a[i]>xmax)xmax=a[i];
      if(a[i+1]<ymin)ymin=a[i+1]; if(a[i+1]>ymax)ymax=a[i+1];
    }
    const w=xmax-xmin, d=ymax-ymin;
    const sx=w>0?Math.max(0.5,(w-clr)/w):1;
    const sy=d>0?Math.max(0.5,(d-clr)/d):1;
    const cx=(xmin+xmax)/2, cy=(ymin+ymax)/2;
    const o=new Float64Array(a.length);
    for(let i=0;i<a.length;i+=3){
      o[i]=(a[i]-cx)*sx+cx;
      o[i+1]=(a[i+1]-cy)*sy+cy;
      o[i+2]=a[i+2];
    }
    a=o;
  }
  return a===tris.a?tris:new Tris(a);
}
function writeStl(tris){
  const n=tris.n, a=tris.a;
  const buf=new ArrayBuffer(84+50*n);
  const u8=new Uint8Array(buf);
  const dv=new DataView(buf);
  const header=new TextEncoder().encode('PegPress');
  u8.set(header,0);
  dv.setUint32(80,n,true);
  let o=84;
  for(let i=0;i<n;i++){
    const i9=i*9;
    const ax=a[i9],ay=a[i9+1],az=a[i9+2];
    const bx=a[i9+3],by=a[i9+4],bz=a[i9+5];
    const cx=a[i9+6],cy=a[i9+7],cz=a[i9+8];
    let nx=(by-ay)*(cz-az)-(bz-az)*(cy-ay);
    let ny=(bz-az)*(cx-ax)-(bx-ax)*(cz-az);
    let nz=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
    const len=Math.hypot(nx,ny,nz);
    if(len>0){nx/=len;ny/=len;nz/=len;} else {nx=ny=nz=0;}
    dv.setFloat32(o,nx,true); dv.setFloat32(o+4,ny,true); dv.setFloat32(o+8,nz,true);
    dv.setFloat32(o+12,ax,true); dv.setFloat32(o+16,ay,true); dv.setFloat32(o+20,az,true);
    dv.setFloat32(o+24,bx,true); dv.setFloat32(o+28,by,true); dv.setFloat32(o+32,bz,true);
    dv.setFloat32(o+36,cx,true); dv.setFloat32(o+40,cy,true); dv.setFloat32(o+44,cz,true);
    dv.setUint16(o+48,0,true);
    o+=50;
  }
  return u8;
}
function signedVolume(tris){
  const a=tris.a; let s=0;
  for(let i=0;i<a.length;i+=9){
    const ax=a[i],ay=a[i+1],az=a[i+2];
    const bx=a[i+3],by=a[i+4],bz=a[i+5];
    const cx=a[i+6],cy=a[i+7],cz=a[i+8];
    const cxp=by*cz-bz*cy, cyp=bz*cx-bx*cz, czp=bx*cy-by*cx;
    s+=ax*cxp+ay*cyp+az*czp;
  }
  return s/6;
}
function loadMesh(bytes, suffix){
  suffix=(suffix||'').toLowerCase();
  let tris;
  if(suffix==='.stl' || suffix==='stl'){
    if(bytes.length>=84){
      const dv=new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      const count=dv.getUint32(80,true);
      if(bytes.length===84+50*count){
        const a=new Float64Array(count*9);
        let o=84, k=0;
        for(let i=0;i<count;i++){
          for(let j=0;j<9;j++) a[k++]=dv.getFloat32(o+12+j*4,true);
          o+=50;
        }
        tris=new Tris(a);
      }
    }
    if(!tris){
      const text=utf8(bytes);
      const re=/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g;
      const nums=[]; let m;
      while((m=re.exec(text))) nums.push(+m[1],+m[2],+m[3]);
      if(nums.length%9) throw new Error('No usable geometry');
      tris=new Tris(Float64Array.from(nums));
    }
  }else if(suffix==='.obj' || suffix==='obj'){
    const text=utf8(bytes);
    const vertices=[]; const faces=[];
    for(const line of text.split(/\r?\n/)){
      const t=line.trim().split(/\s+/);
      if(t[0]==='v') vertices.push([+t[1],+t[2],+t[3]]);
      else if(t[0]==='f'){
        const ids=t.slice(1).map(x=>{
          const i=parseInt(x.split('/')[0],10);
          return i>0?i-1:vertices.length+i;
        });
        for(let k=1;k<ids.length-1;k++) faces.push(ids[0],ids[k],ids[k+1]);
      }
    }
    const a=new Float64Array(faces.length*3);
    for(let i=0;i<faces.length;i++){
      const v=vertices[faces[i]];
      a[i*3]=v[0]; a[i*3+1]=v[1]; a[i*3+2]=v[2];
    }
    tris=new Tris(a);
  }else throw new Error('Only .stl and .obj are supported.');
  if(!tris.n) throw new Error('No usable geometry.');
  for(let i=0;i<tris.a.length;i++) if(!isFinite(tris.a[i])) throw new Error('No usable geometry.');
  return tris;
}

const BOX_FACES=[[0,2,1],[0,3,2],[4,5,6],[4,6,7],[0,1,5],[0,5,4],[1,2,6],[1,6,5],[2,3,7],[2,7,6],[3,0,4],[3,4,7]];
function box(x0,y0,z0,x1,y1,z1){
  const V=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
  const a=new Float64Array(BOX_FACES.length*9);
  let k=0;
  for(const f of BOX_FACES){
    for(const idx of f){ a[k++]=V[idx][0]; a[k++]=V[idx][1]; a[k++]=V[idx][2]; }
  }
  return new Tris(a);
}
function stud(cx,cy,z0,z1,radius,n){
  radius=radius==null?2.4:radius; n=n==null?12:n;
  const ring=[];
  for(let k=0;k<n;k++){
    const ang=2*Math.PI*k/n;
    ring.push([cx+radius*Math.cos(ang), cy+radius*Math.sin(ang)]);
  }
  const tris=[];
  for(let k=0;k<n;k++){
    const p=ring[k], q=ring[(k+1)%n];
    tris.push(p[0],p[1],z0, q[0],q[1],z0, q[0],q[1],z1);
    tris.push(p[0],p[1],z0, q[0],q[1],z1, p[0],p[1],z1);
    tris.push(cx,cy,z1, p[0],p[1],z1, q[0],q[1],z1);
    tris.push(cx,cy,z0, q[0],q[1],z0, p[0],p[1],z0);
  }
  return new Tris(Float64Array.from(tris));
}

function voxelize(tris, width, up){
  const src=tris.a;
  const v=new Float64Array(src.length);
  if(up==='y'){
    for(let i=0;i<src.length;i+=3){ v[i]=src[i]; v[i+1]=src[i+2]; v[i+2]=src[i+1]; }
  }else v.set(src);
  let minx=Infinity,miny=Infinity,minz=Infinity,maxx=-Infinity,maxy=-Infinity,maxz=-Infinity;
  for(let i=0;i<v.length;i+=3){
    if(v[i]<minx)minx=v[i]; if(v[i]>maxx)maxx=v[i];
    if(v[i+1]<miny)miny=v[i+1]; if(v[i+1]>maxy)maxy=v[i+1];
    if(v[i+2]<minz)minz=v[i+2]; if(v[i+2]>maxz)maxz=v[i+2];
  }
  const size0=maxx-minx, size1=maxy-miny, size2=maxz-minz;
  if(Math.max(size0,size1)<=0) throw new Error('The model has no footprint.');
  const scale=width/Math.max(size0,size1);
  for(let i=0;i<v.length;i+=3){
    v[i]=(v[i]-minx)*scale;
    v[i+1]=(v[i+1]-miny)*scale;
    v[i+2]=(v[i+2]-minz)*scale/(BRICK_MM/STUD_MM);
  }
  let mx=0,my=0,mz=0;
  for(let i=0;i<v.length;i+=3){
    if(v[i]>mx)mx=v[i]; if(v[i+1]>my)my=v[i+1]; if(v[i+2]>mz)mz=v[i+2];
  }
  const nx=Math.max(1, Math.ceil(+mx.toFixed(6)));
  const ny=Math.max(1, Math.ceil(+my.toFixed(6)));
  const nz=Math.max(1, Math.ceil(+mz.toFixed(6)));
  const grid=new Uint8Array(nx*ny*nz);
  const idx=(x,y,z)=>x*ny*nz + y*nz + z;
  const nTri=v.length/9;
  for(let i=0;i<nx;i++){
    const x=i+0.5+1.234e-5;
    const row=[];
    for(let t=0;t<nTri;t++){
      const b=t*9;
      const ax=v[b],ay=v[b+1],az=v[b+2];
      const bx=v[b+3],by=v[b+4],bz=v[b+5];
      const cx=v[b+6],cy=v[b+7],cz=v[b+8];
      const minX=Math.min(ax,bx,cx), maxX=Math.max(ax,bx,cx);
      if(minX<=x && maxX>=x) row.push(ax,ay,az,bx,by,bz,cx,cy,cz);
    }
    for(let j=0;j<ny;j++){
      const y=j+0.5+2.345e-5;
      const zs=[];
      for(let t=0;t<row.length;t+=9){
        const ax=row[t],ay=row[t+1],az=row[t+2];
        const bx=row[t+3],by=row[t+4],bz=row[t+5];
        const cx=row[t+6],cy=row[t+7],cz=row[t+8];
        const minY=Math.min(ay,by,cy), maxY=Math.max(ay,by,cy);
        if(!(minY<=y && maxY>=y)) continue;
        const d=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
        const w0=((by-cy)*(x-cx)+(cx-bx)*(y-cy))/d;
        const w1=((cy-ay)*(x-cx)+(ax-cx)*(y-cy))/d;
        const w2=1-w0-w1;
        if(w0>=0 && w1>=0 && w2>=0) zs.push(w0*az+w1*bz+w2*cz);
      }
      zs.sort((a,b)=>a-b);
      for(let p=0;p+1<zs.length;p+=2){
        const z0=zs[p], z1=zs[p+1];
        const a=Math.max(0, Math.ceil(z0-0.5));
        const b=Math.ceil(z1-0.5);
        for(let z=a;z<b && z<nz;z++) grid[idx(i,j,z)]=1;
      }
    }
  }
  return {grid, nx, ny, nz, idx};
}

function tile(G){
  const {grid,nx,ny,nz,idx}=G;
  const bricks=[];
  let below=new Set();
  const at=(free,x,y)=>free[x*ny+y];
  for(let z=0;z<nz;z++){
    const free=new Uint8Array(nx*ny);
    for(let x=0;x<nx;x++) for(let y=0;y<ny;y++) free[x*ny+y]=grid[idx(x,y,z)];
    const here=new Set();
    const options=[];
    for(const [w,l] of BRICK_SIZES){
      if(z%2){ options.push([l,w]); if(w!==l) options.push([w,l]); }
      else { options.push([w,l]); if(w!==l) options.push([l,w]); }
    }
    // iterate like numpy.nonzero: C-order, x (axis 0) outer
    for(let x=0;x<nx;x++) for(let y=0;y<ny;y++){
      if(!at(free,x,y)) continue;
      const fits=[];
      for(const [w,l] of options){
        if(x+w>nx || y+l>ny) continue;
        let ok=true;
        for(let i=x;i<x+w && ok;i++) for(let j=y;j<y+l;j++) if(!free[i*ny+j]){ok=false;break;}
        if(ok) fits.push([w,l]);
      }
      if(!fits.length) continue;
      let pick=fits[0];
      for(const f of fits){
        if(!below.has(x+','+y+','+f[0]+','+f[1])){ pick=f; break; }
      }
      const [w,l]=pick;
      for(let i=x;i<x+w;i++) for(let j=y;j<y+l;j++) free[i*ny+j]=0;
      here.add(x+','+y+','+w+','+l);
      bricks.push([x,y,z,w,l]);
    }
    below=here;
  }
  return bricks;
}

function bricksMesh(bricks, G){
  const gap=0.05, parts=[];
  const {grid,nx,ny,nz,idx}=G;
  for(const [x,y,z,w,l] of bricks){
    const top=(z+1)*BRICK_MM;
    parts.push(box(x*STUD_MM+gap, y*STUD_MM+gap, z*BRICK_MM,
                   (x+w)*STUD_MM-gap, (y+l)*STUD_MM-gap, top));
    for(let i=x;i<x+w;i++) for(let j=y;j<y+l;j++){
      if(z+1>=nz || !grid[idx(i,j,z+1)])
        parts.push(stud((i+0.5)*STUD_MM, (j+0.5)*STUD_MM, top, top+1.7));
    }
  }
  return Tris.concat(parts);
}

/* ---------- LDraw ---------- */
function parseLdrawRef(ref){ return String(ref).toLowerCase().replace(/\\/g,'/'); }
function ldrawPaths(ref){
  ref=parseLdrawRef(ref);
  const paths=[];
  const add=p=>{ if(p && !paths.includes(p)) paths.push(p); };
  if(ref.startsWith('s/')){ add('parts/'+ref); add('p/'+ref); }
  else if(/^\d{3,}/.test(ref)){ add('parts/'+ref); add('p/'+ref); }
  else { add('p/'+ref); add('parts/'+ref); }
  add(ref);
  return paths;
}
function sleep(ms){ return new Promise(r=>setTimeout(r,ms)); }

function LDrawOnline(fetcher){
  this.fetcher=fetcher; // async (relPath) -> text or null
  this.cache=new Map();
  this.missing=new Set();
}
LDrawOnline.prototype.has=async function(ref){
  return (await this.find(ref))!=null;
};
LDrawOnline.prototype.find=async function(ref){
  const tries=ldrawPaths(ref);
  for(const rel of tries){
    if(this.missing.has(rel)) continue;
    if(this.cache.has(rel)) return rel;
    const text=await this.fetcher(rel);
    if(text!=null){ this.cache.set(rel, text); return rel; }
    this.missing.add(rel);
  }
  return null;
};
LDrawOnline.prototype.mesh=async function(ref){
  const key=await this.find(ref);
  if(key==null) throw new Error('Missing LDraw file: '+ref);
  if(this.cache.has('mesh:'+key)) return this.cache.get('mesh:'+key);
  const tris=await this.parse(this.cache.get(key));
  this.cache.set('mesh:'+key, tris);
  return tris;
};
LDrawOnline.prototype.parse=async function(text){
  const parts=[]; let clockwise=false, invert=false;
  for(const raw of text.split(/\r?\n/)){
    const line=raw.trim();
    if(!line) continue;
    // split like Python line.split(None, 14) — max 15 tokens
    const t=splitMax(line, 14);
    if(t[0]==='0' && t[1]==='BFC'){
      if(t.indexOf('INVERTNEXT')>=0) invert=true;
      else if(t.indexOf('CW')>=0) clockwise=true;
      else if(t.indexOf('CCW')>=0) clockwise=false;
    }else if(t[0]==='1'){
      const v=t.slice(2,14).map(Number);
      const matrix=v.slice(3); // 9 values row-major
      const child=await this.mesh(t[14].trim());
      let tris=transform(child, matrix, v.slice(0,3));
      if((det3(matrix)<0)!==invert) tris=flip(tris);
      parts.push(tris);
      invert=false;
    }else if((t[0]==='3'||t[0]==='4') && t[0].length===1){
      const n=+t[0];
      const p=t.slice(2,2+3*n).map(Number);
      let tris;
      if(n===3) tris=new Tris(Float64Array.from(p));
      else {
        // two triangles: 0,1,2 and 0,2,3
        const a=new Float64Array(18);
        a.set(p.slice(0,9),0);
        a[9]=p[0];a[10]=p[1];a[11]=p[2];
        a[12]=p[6];a[13]=p[7];a[14]=p[8];
        a[15]=p[9];a[16]=p[10];a[17]=p[11];
        tris=new Tris(a);
      }
      parts.push(clockwise?flip(tris):tris);
    }
  }
  return parts.length?Tris.concat(parts):Tris.empty();
};
function splitMax(s, maxSplit){
  const out=[]; let i=0, n=0;
  while(i<s.length && n<maxSplit){
    while(i<s.length && /\s/.test(s[i])) i++;
    if(i>=s.length) break;
    let j=i; while(j<s.length && !/\s/.test(s[j])) j++;
    out.push(s.slice(i,j)); i=j; n++;
  }
  while(i<s.length && /\s/.test(s[i])) i++;
  if(i<s.length) out.push(s.slice(i));
  return out;
}

async function fetchOnce(url, rel){
  const io=IO();
  let last=null;
  for(let attempt=0; attempt<4; attempt++){
    try{
      const ok=await io.fetchToCache(url, rel);
      if(ok===false) return false;
      return true;
    }catch(e){
      last=e;
      await sleep(400*Math.pow(2, attempt));
    }
  }
  if(last) throw last;
  return false;
}
function makeLdrawFetcher(){
  const io=IO();
  const mem=new Map();
  return async function(rel){
    if(mem.has(rel)) return mem.get(rel);
    const cacheRel='ldraw/'+rel;
    if(io.cacheExists && io.cacheExists(cacheRel)){
      const text=utf8(await readFile(cacheRel));
      mem.set(rel,text); return text;
    }
    const urls=[LDRAW_OFF[0]+rel, LDRAW_UNOFF[0]+rel];
    for(const url of urls){
      try{
        const ok=await fetchOnce(url, cacheRel);
        if(ok && io.cacheExists && io.cacheExists(cacheRel)){
          const text=utf8(await readFile(cacheRel));
          mem.set(rel,text); return text;
        }
      }catch(e){ /* try next mirror */ }
    }
    mem.set(rel, null);
    return null;
  };
}

async function meshForPart(ldraw, partNumber){
  const cands=[partNumber, partNumber.replace(/[a-z]+$/,'')];
  let last=null;
  for(const c of cands){
    if(c && await ldraw.has(c+'.dat')){
      try{ return ldrawToPrint(await ldraw.mesh(c+'.dat')); }
      catch(e){ last=e; }
    }
  }
  if(last && typeof console!=='undefined') console.warn('LDraw', partNumber, last.message||last);
  return null;
}

/* ---------- set / model / mosaic ---------- */
async function loadTable(name){
  const rel=name+'.csv.gz';
  await ensureFile(REBRICKABLE+rel, rel);
  const raw=await readFile(rel);
  return csvRows(utf8(await gunzipBytes(raw)));
}
async function scanTable(name, onRow, onProgress){
  const rel=name+'.csv.gz';
  await ensureFile(REBRICKABLE+rel, rel);
  const raw=await readFile(rel);
  const text=utf8(await gunzipBytes(raw));
  let seen=0;
  return scanCsv(text, row=>{
    onRow(row);
    seen++;
    if(onProgress && seen%200000===0) onProgress(seen);
  });
}

async function runSet(opts){
  const number=normalizeSetNumber(opts.nummer);
  const scalePct=opts.scalePct==null?100:opts.scalePct;
  const clearance=opts.clearanceMm||0;
  const onProgress=opts.onProgress||function(){};
  onProgress({phase:'catalog', detail:'catalog'});
  // inventories
  let inventory=null, invVer=-1;
  await scanTable('inventories', r=>{
    if(r.set_num===number){
      const v=+r.version;
      if(v>=invVer){ invVer=v; inventory=r.id; }
    }
  });
  if(!inventory) throw new Error('Set '+number+' was not found on Rebrickable.');
  onProgress({phase:'parts', detail:'inventory '+inventory});
  const quantities=new Map(); // key part_num\tcolor_id -> count
  await scanTable('inventory_parts', r=>{
    if(r.inventory_id===inventory && r.is_spare!=='True'){
      const k=r.part_num+'\t'+r.color_id;
      quantities.set(k, (quantities.get(k)||0)+(+r.quantity));
    }
  }, n=>onProgress({phase:'parts', detail:'scanned '+n}));
  if(!quantities.size) throw new Error('Set '+number+' has no part list on Rebrickable.');
  const wanted=new Set();
  for(const k of quantities.keys()) wanted.add(k.split('\t')[0]);
  onProgress({phase:'meta', detail:'parts/colors'});
  const parts={};
  await scanTable('parts', r=>{ if(wanted.has(r.part_num)) parts[r.part_num]=r; });
  const categories={};
  for(const r of await loadTable('part_categories')) categories[r.id]=r.name;
  const colors={};
  for(const r of await loadTable('colors')) colors[r.id]=r;

  const ldraw=new LDrawOnline(makeLdrawFetcher());
  const meshes={};
  const rows=[], shopping=[], files=[];
  const items=[...quantities.entries()].sort((a,b)=>a[0]<b[0]?-1:1);
  let i=0;
  for(const [key,count] of items){
    i++;
    const [numberPart, colorId]=key.split('\t');
    const part=parts[numberPart], color=colors[colorId];
    if(!part || !color) continue;
    const cat=categories[part.part_cat_id]||'?';
    let reason=buyReason(part, cat, color);
    let target='';
    if(reason==null){
      if(!(numberPart in meshes)){
        onProgress({phase:'ldraw', detail:numberPart, i, n:items.length});
        try{ meshes[numberPart]=await meshForPart(ldraw, numberPart); }
        catch(e){ meshes[numberPart]=null; }
      }
      let mesh=meshes[numberPart];
      if(!mesh || !mesh.n) reason='keine Druckdatei in LDraw';
      else {
        mesh=applyPrintAdjust(mesh, scalePct, clearance);
        const folder='drucken/'+safeName(color.name);
        target=folder+'/'+safeName(numberPart)+'_x'+count+'.stl';
        files.push({path:target, data:writeStl(mesh), mime:'model/stl'});
      }
    }
    if(reason) shopping.push([numberPart, colorId, count]);
    rows.push([numberPart, part.name, color.name, count, reason?'kaufen':'drucken', reason||'', target]);
  }

  const teile=['Teil;Name;Farbe;Anzahl;Aktion;Grund;Datei']
    .concat(rows.map(r=>r.map(csvSemi).join(';'))).join('\r\n')+'\r\n';
  const buy=['Part,Color,Quantity'].concat(shopping.map(r=>r.join(','))).join('\r\n')+'\r\n';
  files.unshift({path:'teile.csv', data:new TextEncoder().encode('\uFEFF'+teile), mime:'text/csv'});
  files.push({path:'kaufen_rebrickable.csv', data:new TextEncoder().encode(buy), mime:'text/csv'});

  const printed=rows.filter(r=>r[4]==='drucken').reduce((s,r)=>s+r[3],0);
  const bought=rows.filter(r=>r[4]==='kaufen').reduce((s,r)=>s+r[3],0);
  return {number, rows, shopping, files, printed, bought, folder:'set_'+number};
}
function csvSemi(v){
  v=String(v);
  if(/[;"\n\r]/.test(v)) return '"'+v.replace(/"/g,'""')+'"';
  return v;
}

function runModel(opts){
  const width=opts.breite;
  if(!(width>=1 && width<=256)) throw new Error('--breite must be between 1 and 256 studs.');
  const bytes=opts.bytes;
  const suffix=opts.suffix;
  const up=opts.achse || ((suffix||'').toLowerCase().endsWith('obj')?'y':'z');
  const tris=loadMesh(bytes, suffix.startsWith('.')?suffix:'.'+suffix.replace(/^\./,''));
  const G=voxelize(tris, width, up);
  let any=false; for(let i=0;i<G.grid.length;i++) if(G.grid[i]){any=true;break;}
  if(!any) throw new Error('No voxels produced: is the mesh closed? Try a larger width.');
  const bricks=tile(G);
  const mesh=applyPrintAdjust(bricksMesh(bricks,G), opts.scalePct, opts.clearanceMm);
  const counts=new Map();
  for(const [x,y,z,w,l] of bricks){
    const a=Math.min(w,l), b=Math.max(w,l);
    const k=a+' x '+b;
    counts.set(k,(counts.get(k)||0)+1);
  }
  const steine=['Stein;Anzahl'].concat([...counts.entries()].sort((A,B)=>B[0].localeCompare(A[0])).map(([k,n])=>k+';'+n)).join('\r\n')+'\r\n';
  const planRows=bricks.map(([x,y,z,w,l])=>[z+1,x,y,w,l]).sort((p,q)=>p[0]-q[0]||p[1]-q[1]||p[2]-q[2]);
  const bauplan=['Lage;X;Y;Breite;Laenge'].concat(planRows.map(r=>r.join(';'))).join('\r\n')+'\r\n';
  const stem=safeName(opts.stem||'modell');
  return {
    bricks:bricks.length, layers:G.nz, footprint:[G.nx,G.ny],
    folder:'modell_'+stem,
    files:[
      {path:'modell.stl', data:writeStl(mesh), mime:'model/stl'},
      {path:'steine.csv', data:new TextEncoder().encode('\uFEFF'+steine), mime:'text/csv'},
      {path:'bauplan.csv', data:new TextEncoder().encode('\uFEFF'+bauplan), mime:'text/csv'}
    ]
  };
}

function nearestColors(pixels, palette){
  // pixels: Float64Array length N*3, palette: array of [r,g,b]
  const n=pixels.length/3, p=palette.length;
  const out=new Uint16Array(n);
  for(let i=0;i<n;i++){
    const r=pixels[i*3], g=pixels[i*3+1], b=pixels[i*3+2];
    let best=0, bestD=Infinity;
    for(let k=0;k<p;k++){
      const pr=palette[k][0], pg=palette[k][1], pb=palette[k][2];
      const dr=r-pr, dg=g-pg, db=b-pb;
      const redMean=(r+pr)/2;
      const d=(2+redMean/256)*dr*dr + 4*dg*dg + (2+(255-redMean)/256)*db*db;
      if(d<bestD){bestD=d;best=k;}
    }
    out[i]=best;
  }
  return out;
}

async function runMosaic(opts){
  const width=opts.breite;
  if(!(width>=1 && width<=512)) throw new Error('--breite must be between 1 and 512 studs.');
  const nColors=opts.farben||24;
  const colors=await loadTable('colors');
  let solid=colors.filter(c=>c.is_trans==='False' && +c.id>=0 && !c.name.startsWith('['));
  solid.sort((a,b)=> (+b.num_parts)-(+a.num_parts));
  solid=solid.slice(0,nColors);
  const palette=solid.map(c=>[parseInt(c.rgb.slice(0,2),16), parseInt(c.rgb.slice(2,4),16), parseInt(c.rgb.slice(4,6),16)]);
  const rgba=opts.rgba; // Uint8ClampedArray of source image already resized: w*h*4
  const w=opts.w, h=opts.h;
  const pix=new Float64Array(w*h*3);
  for(let i=0;i<w*h;i++){ pix[i*3]=rgba[i*4]; pix[i*3+1]=rgba[i*4+1]; pix[i*3+2]=rgba[i*4+2]; }
  const indices=nearestColors(pix, palette);
  const scale=16;
  const out=new Uint8ClampedArray(w*scale*h*scale*4);
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){
    const k=indices[y*w+x];
    const [r,g,b]=palette[k];
    for(let dy=0;dy<scale;dy++) for(let dx=0;dx<scale;dx++){
      const o=((y*scale+dy)*w*scale + (x*scale+dx))*4;
      out[o]=r; out[o+1]=g; out[o+2]=b; out[o+3]=255;
    }
  }
  const counts=new Map();
  for(let i=0;i<indices.length;i++) counts.set(indices[i], (counts.get(indices[i])||0)+1);
  const ranked=[...counts.entries()].sort((a,b)=>b[1]-a[1]);
  const farben=['Farbe;RGB;Anzahl 1x1'].concat(ranked.map(([i,n])=>solid[i].name+';'+solid[i].rgb+';'+n)).join('\r\n')+'\r\n';
  const plan=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>solid[indices[y*w+x]].name).join(';')).join('\r\n')+'\r\n';
  const stem=safeName(opts.stem||'mosaik');
  return {
    size:[w,h], colors:counts.size, rgba:out, pw:w*scale, ph:h*scale,
    folder:'mosaik_'+stem,
    files:[
      {path:'farben.csv', data:new TextEncoder().encode('\uFEFF'+farben), mime:'text/csv'},
      {path:'plan.csv', data:new TextEncoder().encode('\uFEFF'+plan), mime:'text/csv'}
    ]
  };
}

/* ---------- zip (STORE) ---------- */
const CRC_TABLE=(()=>{const t=new Uint32Array(256); for(let n=0;n<256;n++){let c=n; for(let k=0;k<8;k++) c=c&1?0xEDB88320^(c>>>1):c>>>1; t[n]=c;} return t;})();
function crc32(u8){ let c=0xFFFFFFFF; for(let i=0;i<u8.length;i++) c=CRC_TABLE[(c^u8[i])&255]^(c>>>8); return (c^0xFFFFFFFF)>>>0; }
function makeZip(files){
  const chunks=[], central=[];
  let offset=0, count=0;
  const te=new TextEncoder();
  for(const f of files){
    const name=te.encode(f.path.replace(/\\/g,'/'));
    const data=f.data instanceof Uint8Array?f.data:new Uint8Array(f.data);
    const crc=crc32(data);
    const lh=new ArrayBuffer(30+name.length);
    const dv=new DataView(lh);
    dv.setUint32(0,0x04034b50,true);
    dv.setUint16(4,20,true);
    dv.setUint16(8,0,true);
    dv.setUint16(10,0,true);
    dv.setUint16(12,0,true);
    dv.setUint32(14,crc,true);
    dv.setUint32(18,data.length,true);
    dv.setUint32(22,data.length,true);
    dv.setUint16(26,name.length,true);
    new Uint8Array(lh,30).set(name);
    chunks.push(new Uint8Array(lh), data);
    const ch=new ArrayBuffer(46+name.length);
    const cv=new DataView(ch);
    cv.setUint32(0,0x02014b50,true);
    cv.setUint16(4,20,true);
    cv.setUint16(6,20,true);
    cv.setUint32(16,crc,true);
    cv.setUint32(20,data.length,true);
    cv.setUint32(24,data.length,true);
    cv.setUint16(28,name.length,true);
    cv.setUint32(42,offset,true);
    new Uint8Array(ch,46).set(name);
    central.push(new Uint8Array(ch));
    offset+=30+name.length+data.length;
    count++;
  }
  let csize=0; for(const c of central) csize+=c.length;
  const eocd=new ArrayBuffer(22);
  const ev=new DataView(eocd);
  ev.setUint32(0,0x06054b50,true);
  ev.setUint16(8,count,true);
  ev.setUint16(10,count,true);
  ev.setUint32(12,csize,true);
  ev.setUint32(16,offset,true);
  const total=offset+csize+22;
  const out=new Uint8Array(total);
  let p=0;
  for(const c of chunks){ out.set(c,p); p+=c.length; }
  for(const c of central){ out.set(c,p); p+=c.length; }
  out.set(new Uint8Array(eocd), p);
  return out;
}

/* ---------- self-test (mirrors brickkit.py test) ---------- */
async function selfTest(){
  const cube=box(0,0,0,10,10,12);
  if(Math.abs(signedVolume(cube)-1200)>=1e-6) throw new Error('Box normals point the wrong way');
  const G=voxelize(cube,10);
  if(G.nx!==10||G.ny!==10||G.nz!==10) throw new Error('grid shape '+G.nx+'x'+G.ny+'x'+G.nz);
  for(let i=0;i<G.grid.length;i++) if(!G.grid[i]) throw new Error('grid not filled');
  const bricks=tile(G);
  const seen=new Int32Array(G.grid.length);
  for(const [x,y,z,w,l] of bricks){
    for(let i=x;i<x+w;i++) for(let j=y;j<y+l;j++) seen[G.idx(i,j,z)]++;
  }
  for(let i=0;i<G.grid.length;i++) if(seen[i]!==G.grid[i]) throw new Error('bricks overlap or miss');
  if(signedVolume(bricksMesh(bricks,G))<=0) throw new Error('bricks mesh volume');
  const stl=writeStl(cube);
  const back=loadMesh(stl,'.stl');
  if(back.n!==cube.n) throw new Error('stl roundtrip count');
  for(let i=0;i<cube.a.length;i++) if(Math.abs(cube.a[i]-back.a[i])>1e-5) throw new Error('stl roundtrip');
  const obj=new TextEncoder().encode('v 0 0 0\nv 1 0 0\nv 1 1 0\nv 0 1 0\nf 1 2 3 4\n');
  if(loadMesh(obj,'.obj').n!==2) throw new Error('obj faces');
  if(normalizeSetNumber('10294')!=='10294-1' || normalizeSetNumber('75192-2')!=='75192-2') throw new Error('set number');
  for(const bad of ['../x','abc','']){
    let threw=false; try{ normalizeSetNumber(bad); }catch(e){ threw=true; }
    if(!threw) throw new Error('accepted bad set '+bad);
  }
  const solid={is_trans:'False'};
  const plastic={part_material:'Plastic', name:'Brick 2 x 4'};
  if(buyReason(plastic,'Bricks',solid)!==null) throw new Error('printable brick');
  if(buyReason(plastic,'Bricks',{is_trans:'True'})!=='durchsichtig') throw new Error('trans');
  if(buyReason({...plastic,name:'Tile 1 x 2 with Print'},'Tiles',solid)!=='bedruckt') throw new Error('print');
  if(!String(buyReason(plastic,'Electronics',solid)).startsWith('Kategorie')) throw new Error('cat');
  const pix=new Float64Array([250,5,5]);
  if(nearestColors(pix,[[0,0,0],[255,0,0]])[0]!==1) throw new Error('nearest color');
  return 'ok';
}

root.PegEngine={
  STUD_MM,BRICK_MM,LDU_MM,PRINT_CATEGORIES,CATALOG,CATALOG_BYTES,REBRICKABLE,
  normalizeSetNumber,buyReason,safeName,box,stud,voxelize,tile,bricksMesh,
  writeStl,loadMesh,signedVolume,ldrawToPrint,flip,transform,det3,Tris,
  nearestColors,runSet,runModel,runMosaic,selfTest,makeZip,applyPrintAdjust,
  LDrawOnline,meshForPart,csvRows,gunzipBytes,utf8,write_stl:writeStl
};
if(typeof module!=='undefined' && module.exports) module.exports=root.PegEngine;
})(typeof globalThis!=='undefined'?globalThis:this);
