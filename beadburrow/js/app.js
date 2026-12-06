var Wf=Object.create;var Tl=Object.defineProperty;var $f=Object.getOwnPropertyDescriptor;var Xf=Object.getOwnPropertyNames;var jf=Object.getPrototypeOf,qf=Object.prototype.hasOwnProperty;var Yf=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Ju=(n,e)=>{for(var t in e)Tl(n,t,{get:e[t],enumerable:!0})},Kf=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Xf(e))!qf.call(n,r)&&r!==t&&Tl(n,r,{get:()=>e[r],enumerable:!(i=$f(e,r))||i.enumerable});return n};var Zf=(n,e,t)=>(t=n!=null?Wf(jf(n)):{},Kf(e||!n||!n.__esModule?Tl(t,"default",{value:n,enumerable:!0}):t,n));var Xp=Yf((xb,Zo)=>{(function(n,e){typeof define=="function"&&define.amd?define(e):typeof Zo<"u"&&Zo.exports?Zo.exports=e():window.ysFixWebmDuration=e()})("fix-webm-duration",function(){var n={172351395:{name:"EBML",type:"Container"},646:{name:"EBMLVersion",type:"Uint"},759:{name:"EBMLReadVersion",type:"Uint"},754:{name:"EBMLMaxIDLength",type:"Uint"},755:{name:"EBMLMaxSizeLength",type:"Uint"},642:{name:"DocType",type:"String"},647:{name:"DocTypeVersion",type:"Uint"},645:{name:"DocTypeReadVersion",type:"Uint"},108:{name:"Void",type:"Binary"},63:{name:"CRC-32",type:"Binary"},190023271:{name:"SignatureSlot",type:"Container"},16010:{name:"SignatureAlgo",type:"Uint"},16026:{name:"SignatureHash",type:"Uint"},16037:{name:"SignaturePublicKey",type:"Binary"},16053:{name:"Signature",type:"Binary"},15963:{name:"SignatureElements",type:"Container"},15995:{name:"SignatureElementList",type:"Container"},9522:{name:"SignedElement",type:"Binary"},139690087:{name:"Segment",type:"Container"},21863284:{name:"SeekHead",type:"Container"},3515:{name:"Seek",type:"Container"},5035:{name:"SeekID",type:"Binary"},5036:{name:"SeekPosition",type:"Uint"},88713574:{name:"Info",type:"Container"},13220:{name:"SegmentUID",type:"Binary"},13188:{name:"SegmentFilename",type:"String"},1882403:{name:"PrevUID",type:"Binary"},1868715:{name:"PrevFilename",type:"String"},2013475:{name:"NextUID",type:"Binary"},1999803:{name:"NextFilename",type:"String"},1092:{name:"SegmentFamily",type:"Binary"},10532:{name:"ChapterTranslate",type:"Container"},10748:{name:"ChapterTranslateEditionUID",type:"Uint"},10687:{name:"ChapterTranslateCodec",type:"Uint"},10661:{name:"ChapterTranslateID",type:"Binary"},710577:{name:"TimecodeScale",type:"Uint"},1161:{name:"Duration",type:"Float"},1121:{name:"DateUTC",type:"Date"},15273:{name:"Title",type:"String"},3456:{name:"MuxingApp",type:"String"},5953:{name:"WritingApp",type:"String"},103:{name:"Timecode",type:"Uint"},6228:{name:"SilentTracks",type:"Container"},6359:{name:"SilentTrackNumber",type:"Uint"},39:{name:"Position",type:"Uint"},43:{name:"PrevSize",type:"Uint"},35:{name:"SimpleBlock",type:"Binary"},32:{name:"BlockGroup",type:"Container"},33:{name:"Block",type:"Binary"},34:{name:"BlockVirtual",type:"Binary"},13729:{name:"BlockAdditions",type:"Container"},38:{name:"BlockMore",type:"Container"},110:{name:"BlockAddID",type:"Uint"},37:{name:"BlockAdditional",type:"Binary"},27:{name:"BlockDuration",type:"Uint"},122:{name:"ReferencePriority",type:"Uint"},123:{name:"ReferenceBlock",type:"Int"},125:{name:"ReferenceVirtual",type:"Int"},36:{name:"CodecState",type:"Binary"},13730:{name:"DiscardPadding",type:"Int"},14:{name:"Slices",type:"Container"},104:{name:"TimeSlice",type:"Container"},76:{name:"LaceNumber",type:"Uint"},77:{name:"FrameNumber",type:"Uint"},75:{name:"BlockAdditionID",type:"Uint"},78:{name:"Delay",type:"Uint"},79:{name:"SliceDuration",type:"Uint"},72:{name:"ReferenceFrame",type:"Container"},73:{name:"ReferenceOffset",type:"Uint"},74:{name:"ReferenceTimeCode",type:"Uint"},47:{name:"EncryptedBlock",type:"Binary"},106212971:{name:"Tracks",type:"Container"},46:{name:"TrackEntry",type:"Container"},87:{name:"TrackNumber",type:"Uint"},13253:{name:"TrackUID",type:"Uint"},3:{name:"TrackType",type:"Uint"},57:{name:"FlagEnabled",type:"Uint"},8:{name:"FlagDefault",type:"Uint"},5546:{name:"FlagForced",type:"Uint"},28:{name:"FlagLacing",type:"Uint"},11751:{name:"MinCache",type:"Uint"},11768:{name:"MaxCache",type:"Uint"},254851:{name:"DefaultDuration",type:"Uint"},216698:{name:"DefaultDecodedFieldDuration",type:"Uint"},209231:{name:"TrackTimecodeScale",type:"Float"},4991:{name:"TrackOffset",type:"Int"},5614:{name:"MaxBlockAdditionID",type:"Uint"},4974:{name:"Name",type:"String"},177564:{name:"Language",type:"String"},6:{name:"CodecID",type:"String"},9122:{name:"CodecPrivate",type:"Binary"},362120:{name:"CodecName",type:"String"},13382:{name:"AttachmentLink",type:"Uint"},1742487:{name:"CodecSettings",type:"String"},1785920:{name:"CodecInfoURL",type:"String"},438848:{name:"CodecDownloadURL",type:"String"},42:{name:"CodecDecodeAll",type:"Uint"},12203:{name:"TrackOverlay",type:"Uint"},5802:{name:"CodecDelay",type:"Uint"},5819:{name:"SeekPreRoll",type:"Uint"},9764:{name:"TrackTranslate",type:"Container"},9980:{name:"TrackTranslateEditionUID",type:"Uint"},9919:{name:"TrackTranslateCodec",type:"Uint"},9893:{name:"TrackTranslateTrackID",type:"Binary"},96:{name:"Video",type:"Container"},26:{name:"FlagInterlaced",type:"Uint"},5048:{name:"StereoMode",type:"Uint"},5056:{name:"AlphaMode",type:"Uint"},5049:{name:"OldStereoMode",type:"Uint"},48:{name:"PixelWidth",type:"Uint"},58:{name:"PixelHeight",type:"Uint"},5290:{name:"PixelCropBottom",type:"Uint"},5307:{name:"PixelCropTop",type:"Uint"},5324:{name:"PixelCropLeft",type:"Uint"},5341:{name:"PixelCropRight",type:"Uint"},5296:{name:"DisplayWidth",type:"Uint"},5306:{name:"DisplayHeight",type:"Uint"},5298:{name:"DisplayUnit",type:"Uint"},5299:{name:"AspectRatioType",type:"Uint"},963876:{name:"ColourSpace",type:"Binary"},1029411:{name:"GammaValue",type:"Float"},230371:{name:"FrameRate",type:"Float"},97:{name:"Audio",type:"Container"},53:{name:"SamplingFrequency",type:"Float"},14517:{name:"OutputSamplingFrequency",type:"Float"},31:{name:"Channels",type:"Uint"},15739:{name:"ChannelPositions",type:"Binary"},8804:{name:"BitDepth",type:"Uint"},98:{name:"TrackOperation",type:"Container"},99:{name:"TrackCombinePlanes",type:"Container"},100:{name:"TrackPlane",type:"Container"},101:{name:"TrackPlaneUID",type:"Uint"},102:{name:"TrackPlaneType",type:"Uint"},105:{name:"TrackJoinBlocks",type:"Container"},109:{name:"TrackJoinUID",type:"Uint"},64:{name:"TrickTrackUID",type:"Uint"},65:{name:"TrickTrackSegmentUID",type:"Binary"},70:{name:"TrickTrackFlag",type:"Uint"},71:{name:"TrickMasterTrackUID",type:"Uint"},68:{name:"TrickMasterTrackSegmentUID",type:"Binary"},11648:{name:"ContentEncodings",type:"Container"},8768:{name:"ContentEncoding",type:"Container"},4145:{name:"ContentEncodingOrder",type:"Uint"},4146:{name:"ContentEncodingScope",type:"Uint"},4147:{name:"ContentEncodingType",type:"Uint"},4148:{name:"ContentCompression",type:"Container"},596:{name:"ContentCompAlgo",type:"Uint"},597:{name:"ContentCompSettings",type:"Binary"},4149:{name:"ContentEncryption",type:"Container"},2017:{name:"ContentEncAlgo",type:"Uint"},2018:{name:"ContentEncKeyID",type:"Binary"},2019:{name:"ContentSignature",type:"Binary"},2020:{name:"ContentSigKeyID",type:"Binary"},2021:{name:"ContentSigAlgo",type:"Uint"},2022:{name:"ContentSigHashAlgo",type:"Uint"},206814059:{name:"Cues",type:"Container"},59:{name:"CuePoint",type:"Container"},51:{name:"CueTime",type:"Uint"},55:{name:"CueTrackPositions",type:"Container"},119:{name:"CueTrack",type:"Uint"},113:{name:"CueClusterPosition",type:"Uint"},112:{name:"CueRelativePosition",type:"Uint"},50:{name:"CueDuration",type:"Uint"},4984:{name:"CueBlockNumber",type:"Uint"},106:{name:"CueCodecState",type:"Uint"},91:{name:"CueReference",type:"Container"},22:{name:"CueRefTime",type:"Uint"},23:{name:"CueRefCluster",type:"Uint"},4959:{name:"CueRefNumber",type:"Uint"},107:{name:"CueRefCodecState",type:"Uint"},155296873:{name:"Attachments",type:"Container"},8615:{name:"AttachedFile",type:"Container"},1662:{name:"FileDescription",type:"String"},1646:{name:"FileName",type:"String"},1632:{name:"FileMimeType",type:"String"},1628:{name:"FileData",type:"Binary"},1710:{name:"FileUID",type:"Uint"},1653:{name:"FileReferral",type:"Binary"},1633:{name:"FileUsedStartTime",type:"Uint"},1634:{name:"FileUsedEndTime",type:"Uint"},4433776:{name:"Chapters",type:"Container"},1465:{name:"EditionEntry",type:"Container"},1468:{name:"EditionUID",type:"Uint"},1469:{name:"EditionFlagHidden",type:"Uint"},1499:{name:"EditionFlagDefault",type:"Uint"},1501:{name:"EditionFlagOrdered",type:"Uint"},54:{name:"ChapterAtom",type:"Container"},13252:{name:"ChapterUID",type:"Uint"},5716:{name:"ChapterStringUID",type:"String"},17:{name:"ChapterTimeStart",type:"Uint"},18:{name:"ChapterTimeEnd",type:"Uint"},24:{name:"ChapterFlagHidden",type:"Uint"},1432:{name:"ChapterFlagEnabled",type:"Uint"},11879:{name:"ChapterSegmentUID",type:"Binary"},11964:{name:"ChapterSegmentEditionUID",type:"Uint"},9155:{name:"ChapterPhysicalEquiv",type:"Uint"},15:{name:"ChapterTrack",type:"Container"},9:{name:"ChapterTrackNumber",type:"Uint"},0:{name:"ChapterDisplay",type:"Container"},5:{name:"ChapString",type:"String"},892:{name:"ChapLanguage",type:"String"},894:{name:"ChapCountry",type:"String"},10564:{name:"ChapProcess",type:"Container"},10581:{name:"ChapProcessCodecID",type:"Uint"},1293:{name:"ChapProcessPrivate",type:"Binary"},10513:{name:"ChapProcessCommand",type:"Container"},10530:{name:"ChapProcessTime",type:"Uint"},10547:{name:"ChapProcessData",type:"Binary"},39109479:{name:"Tags",type:"Container"},13171:{name:"Tag",type:"Container"},9152:{name:"Targets",type:"Container"},10442:{name:"TargetTypeValue",type:"Uint"},9162:{name:"TargetType",type:"String"},9157:{name:"TagTrackUID",type:"Uint"},9161:{name:"TagEditionUID",type:"Uint"},9156:{name:"TagChapterUID",type:"Uint"},9158:{name:"TagAttachmentUID",type:"Uint"},10184:{name:"SimpleTag",type:"Container"},1443:{name:"TagName",type:"String"},1146:{name:"TagLanguage",type:"String"},1156:{name:"TagDefault",type:"Uint"},1159:{name:"TagString",type:"String"},1157:{name:"TagBinary",type:"Binary"}};function e(c,h){c.prototype=Object.create(h.prototype),c.prototype.constructor=c}function t(c,h){this.name=c||"Unknown",this.type=h||"Unknown"}t.prototype.updateBySource=function(){},t.prototype.setSource=function(c){this.source=c,this.updateBySource()},t.prototype.updateByData=function(){},t.prototype.setData=function(c){this.data=c,this.updateByData()};function i(c,h){t.call(this,c,h||"Uint")}e(i,t);function r(c){return c.length%2===1?"0"+c:c}i.prototype.updateBySource=function(){this.data="";for(var c=0;c<this.source.length;c++){var h=this.source[c].toString(16);this.data+=r(h)}},i.prototype.updateByData=function(){var c=this.data.length/2;this.source=new Uint8Array(c);for(var h=0;h<c;h++){var u=this.data.substr(h*2,2);this.source[h]=parseInt(u,16)}},i.prototype.getValue=function(){return parseInt(this.data,16)},i.prototype.setValue=function(c){this.setData(r(c.toString(16)))};function s(c,h){t.call(this,c,h||"Float")}e(s,t),s.prototype.getFloatArrayType=function(){return this.source&&this.source.length===4?Float32Array:Float64Array},s.prototype.updateBySource=function(){var c=this.source.reverse(),h=this.getFloatArrayType(),u=new h(c.buffer);this.data=u[0]},s.prototype.updateByData=function(){var c=this.getFloatArrayType(),h=new c([this.data]),u=new Uint8Array(h.buffer);this.source=u.reverse()},s.prototype.getValue=function(){return this.data},s.prototype.setValue=function(c){this.setData(c)};function a(c,h){t.call(this,c,h||"Container")}e(a,t),a.prototype.readByte=function(){return this.source[this.offset++]},a.prototype.readUint=function(){for(var c=this.readByte(),h=8-c.toString(2).length,u=c-(1<<7-h),d=0;d<h;d++)u*=256,u+=this.readByte();return u},a.prototype.updateBySource=function(){for(this.data=[],this.offset=0;this.offset<this.source.length;this.offset=u){var c=this.readUint(),h=this.readUint(),u=Math.min(this.offset+h,this.source.length),d=this.source.slice(this.offset,u),p=n[c]||{name:"Unknown",type:"Unknown"},f=t;switch(p.type){case"Container":f=a;break;case"Uint":f=i;break;case"Float":f=s;break}var g=new f(p.name,p.type);g.setSource(d),this.data.push({id:c,idHex:c.toString(16),data:g})}},a.prototype.writeUint=function(c,h){for(var u=1,d=128;c>=d&&u<8;u++,d*=128);if(!h)for(var p=d+c,f=u-1;f>=0;f--){var g=p%256;this.source[this.offset+f]=g,p=(p-g)/256}this.offset+=u},a.prototype.writeSections=function(c){this.offset=0;for(var h=0;h<this.data.length;h++){var u=this.data[h],d=u.data.source,p=d.length;this.writeUint(u.id,c),this.writeUint(p,c),c||this.source.set(d,this.offset),this.offset+=p}return this.offset},a.prototype.updateByData=function(){var c=this.writeSections("draft");this.source=new Uint8Array(c),this.writeSections()},a.prototype.getSectionById=function(c){for(var h=0;h<this.data.length;h++){var u=this.data[h];if(u.id===c)return u.data}return null};function o(c){a.call(this,"File","File"),this.setSource(c)}e(o,a),o.prototype.fixDuration=function(c,h){var u=h&&h.logger;u===void 0?u=function(m){console.log(m)}:u||(u=function(){});var d=this.getSectionById(139690087);if(!d)return u("[fix-webm-duration] Segment section is missing"),!1;var p=d.getSectionById(88713574);if(!p)return u("[fix-webm-duration] Info section is missing"),!1;var f=p.getSectionById(710577);if(!f)return u("[fix-webm-duration] TimecodeScale section is missing"),!1;var g=p.getSectionById(1161);if(g)if(g.getValue()<=0)u(`[fix-webm-duration] Duration section is present, but the value is ${g.getValue()}`),g.setValue(c);else return u(`[fix-webm-duration] Duration section is present, and the value is ${g.getValue()}`),!1;else u("[fix-webm-duration] Duration section is missing"),g=new s("Duration","Float"),g.setValue(c),p.data.push({id:1161,data:g});return f.setValue(1e6),p.updateByData(),d.updateByData(),this.updateByData(),!0},o.prototype.toBlob=function(c){return new Blob([this.source.buffer],{type:c||"video/webm"})};function l(c,h,u,d){if(typeof u=="object"&&(d=u,u=void 0),!u)return new Promise(function(f){l(c,h,f,d)});try{var p=new FileReader;p.onloadend=function(){try{var f=new o(new Uint8Array(p.result));f.fixDuration(h,d)&&(c=f.toBlob(c.type))}catch{}u(c)},p.readAsArrayBuffer(c)}catch{u(c)}}return l.default=l,l})});var br=Math.PI*2,td=(n,e,t)=>Math.max(e,Math.min(t,n)),$n=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],hi=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],$t=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],nd=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],id=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],xr=n=>Math.hypot(n[0],n[1],n[2]),ui=n=>{let e=xr(n)||1;return[n[0]/e,n[1]/e,n[2]/e]},ci=n=>n-Math.floor(n),Jf=(n,e)=>ci(e-n),Qf=(n,e)=>ci(e-n+.5)-.5;function em(n){return e=>{e=td(e,0,1);let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[Math.max(0,t-1)],r=n[t],s=n[t+1],a=n[Math.min(n.length-1,t+2)],o=(e-r[0])/(s[0]-r[0]||1),l=(s[1]-i[1])/(s[0]-i[0]||1)*(s[0]-r[0]),c=(a[1]-r[1])/(a[0]-r[0]||1)*(s[0]-r[0]),h=o*o,u=h*o;return Math.max(0,(2*u-3*h+1)*r[1]+(u-2*h+o)*l+(-2*u+3*h)*s[1]+(u-h)*c)}}var _r=(n,e)=>Math.pow(Math.max(0,1-Math.pow(Math.abs(2*n-1),e)),1/e),yn=[["BB-01","#f6ecd6","Cream","Creme"],["BB-02","#fdfcf7","Snow","Schnee"],["BB-03","#f8d66d","Butter","Butter"],["BB-04","#f1ad3a","Honey","Honig"],["BB-05","#f08c4a","Apricot","Aprikose"],["BB-06","#e2634f","Coral","Koralle"],["BB-07","#bd3f5f","Berry","Beere"],["BB-08","#f5b0bd","Blush","Ros\xE9"],["BB-09","#b39bd8","Lilac","Flieder"],["BB-10","#93c8e9","Sky","Himmel"],["BB-11","#3b74bd","Ocean","Ozean"],["BB-12","#a8dbb8","Mint","Minze"],["BB-13","#7aa882","Sage","Salbei"],["BB-14","#4c7a3f","Moss","Moos"],["BB-15","#cf9455","Caramel","Karamell"],["BB-16","#8a5a3c","Cocoa","Kakao"],["BB-17","#a9a6a1","Pebble","Kiesel"],["BB-18","#26222b","Ink","Tinte"]],ze=Object.fromEntries(yn.map(n=>[n[2].toLowerCase(),n[1]])),vn={round:{H:8.4,r:n=>3.55*_r(n,2.3)*(1+.1*(.5-n))},egg:{H:9,r:n=>3.45*_r(n,2.1)*(1+.22*(.45-n))},tall:{H:10.2,r:n=>3.1*_r(n,2.9)*(1+.08*(.5-n))},wide:{H:7.8,r:n=>3.9*_r(n,2.5)*(1+.08*(.5-n))},ball:{H:7.2,r:n=>3.6*_r(n,2)},puff:{H:4.6,r:n=>2.35*_r(n,2.2),flat:.62},cone:{H:11,r:n=>4.5*Math.pow(Math.sin(Math.min(1,n/.1)*Math.PI/2),.7)*Math.pow(1-n,.92)},bag:{H:6.6,r:n=>4.3*Math.pow(Math.sin(Math.min(1,n/.13)*Math.PI/2),.6)*(1+.03*n),flat:.5,open:!0},berry:{H:6.8,r:n=>3.15*Math.pow(Math.sin(Math.PI*Math.pow(n,.72)),.75)*(.55+.55*n)}},Pe=(n,e,t=1,i=[0,0],r=[0,0])=>({L:n,prof:e,flat:t,bend:i,tip:r}),Fi={beak:{none:[],small:[{id:"beak",shape:{...Pe(1.5,[[0,.3],[1,.95]],.72),min:4},anchor:{h:.53,az:0,dir:[0,-.25,1],wide:[1,0,0],embed:.75},color:"apricot"}],pointy:[{id:"beak",shape:{...Pe(2.4,[[0,.2],[.5,.65],[1,1]],.65,[0,-.1],[0,-.3]),min:4},anchor:{h:.52,az:0,dir:[0,-.3,1],wide:[1,0,0],embed:.8},color:"apricot"}],snout:[{id:"snout",shape:{...Pe(1.5,[[0,.85],[.45,1.15],[1,1.22]],.78),min:6},anchor:{h:.44,az:0,dir:[0,-.12,1],wide:[1,0,0],embed:.95},color:"cream"}],muzzle:[{id:"snout",shape:{...Pe(2.3,[[0,.38],[.6,.9],[1,1.12]],.8,[0,-.1]),min:4},anchor:{h:.46,az:0,dir:[0,-.15,1],wide:[1,0,0],embed:.9},color:"snow"}],pignose:[{id:"snout",shape:{...Pe(.9,[[0,1],[1,1.05]],.72),min:6},anchor:{h:.47,az:0,dir:[0,-.05,1],wide:[1,0,0],embed:.55},color:"blush"}],nose:[{id:"nose",shape:{...Pe(.9,[[0,.4],[1,.62]],.7),min:4},anchor:{h:.5,az:0,dir:[0,-.1,1],wide:[1,0,0],embed:.6},color:"blush"}]},wings:{none:[],small:[{id:"wing",mirror:!0,shape:Pe(3.4,[[0,.3],[.55,1.35],[1,1.2]],.42),anchor:{h:.4,az:78,dir:[.55,-.8,.1],wide:[0,.1,1],embed:.95},color:"body"}],large:[{id:"wing",mirror:!0,shape:Pe(5,[[0,.3],[.5,1.75],[1,1.5]],.4,[.25,0]),anchor:{h:.52,az:80,dir:[.45,-.88,-.05],wide:[0,.15,1],embed:1},color:"body"}],points:[{id:"point",shape:Pe(3,[[0,.22],[1,1.25]],.55),anchor:{h:.97,az:0,dir:[0,1,0],wide:[1,0,0],embed:.55},color:"body"},{id:"ray",mirror:!0,shape:Pe(3,[[0,.22],[1,1.25]],.55),anchor:{h:.64,az:90,dir:[.95,.31,0],wide:[-.31,.95,0],embed:.55},color:"body"},{id:"leg",mirror:!0,shape:Pe(3,[[0,.22],[1,1.25]],.55),anchor:{h:.16,az:90,dir:[.59,-.81,0],wide:[.81,.59,0],embed:.55},color:"body"}],arms:[{id:"arm",mirror:!0,shape:Pe(2.6,[[0,.55],[.25,.78],[1,.8]],.9),anchor:{h:.36,az:58,dir:[.55,-.7,.45],wide:[0,0,1],embed:.7},color:"body"}]},feet:{none:[],nubs:[{id:"foot",mirror:!0,shape:Pe(1.9,[[0,.5],[.4,1],[1,.95]],.5),anchor:{h:.06,az:24,dir:[.12,-.2,1],wide:[1,0,0],embed:1},color:"apricot"}],paws:[{id:"paw",mirror:!0,shape:Pe(2.4,[[0,.55],[.35,1.15],[1,1.1]],.78),anchor:{h:.06,az:28,dir:[.1,-.25,1],wide:[1,0,0],embed:1},color:"body"}],trunk:[{id:"trunk",shape:{...Pe(1.7,[[0,1.05],[1,1.1]],1),min:6},anchor:{h:0,az:0,dir:[0,-1,0],wide:[1,0,0],embed:.3},color:"cocoa"}],claws:[{id:"claw",mirror:!0,shape:Pe(2.6,[[0,.45],[.3,.8],[1,.9]],.55),anchor:{h:.12,az:32,dir:[.2,-.85,.5],wide:[1,0,0],embed:.7},color:"ink"}]},tail:{none:[],tuft:[{id:"tail",shape:Pe(2.8,[[0,.3],[.6,1.05],[1,1.1]],.45),anchor:{h:.28,az:180,dir:[0,.5,-1],wide:[1,0,0],embed:.5},color:"body"}],double:[{id:"tail",mirror:!0,shape:Pe(2.4,[[0,.25],[.6,.95],[1,1.05]],.45),anchor:{h:.22,az:168,dir:[.4,.3,-1],wide:[1,0,0],embed:.8},color:"body"}],long:[{id:"tail",shape:Pe(7.5,[[0,.55],[.12,.72],[1,.78]],1,[0,-1.6],[0,2.4]),anchor:{h:.14,az:180,dir:[0,.35,-1],wide:[1,0,0],embed:.7},color:"body"}],fluffy:[{id:"tail",shape:Pe(6.2,[[0,.35],[.25,1.3],[.75,1.55],[1,1]],1,[0,-1.4],[0,1.8]),anchor:{h:.14,az:180,dir:[0,.3,-1],wide:[1,0,0],embed:.8},color:"body"}],wag:[{id:"tail",shape:Pe(3.4,[[0,.45],[1,.62]],1,[0,-.4],[0,.9]),anchor:{h:.24,az:180,dir:[0,.85,-.55],wide:[1,0,0],embed:.5},color:"body"}],curl:[{id:"tail",shape:Pe(2.4,[[0,.42],[1,.5]],1,[1.2,0],[1.4,.6]),anchor:{h:.3,az:180,dir:[0,.4,-1],wide:[1,0,0],embed:.4},color:"body"}],stub:[{id:"tail",shape:Pe(1.3,[[0,.7],[1,.85]],1),anchor:{h:.25,az:180,dir:[0,.2,-1],wide:[1,0,0],embed:.4},color:"body"}],pom:[{id:"pom",shape:Pe(2.4,[[0,.5],[.4,1.35],[1,.9]],1),anchor:{h:.26,az:180,dir:[0,.15,-1],wide:[1,0,0],embed:.35},color:"snow"}]},top:{none:[],sprout:[{id:"stem",shape:Pe(1.4,[[0,.62],[1,.62]],1),anchor:{h:1,az:0,dir:[0,1,0],wide:[1,0,0],embed:.6},color:"moss"},{id:"leaf",mirror:!0,shape:Pe(3,[[0,.25],[.5,1.25],[1,.55]],.3),anchor:{h:1,az:0,dir:[1,.45,0],wide:[0,0,1],embed:-.9},color:"sage"}],hanger:[{id:"cap",shape:{...Pe(1.3,[[0,.95],[1,1]],1),min:7},anchor:{h:1,az:0,dir:[0,1,0],wide:[1,0,0],embed:.45},color:"honey"},{id:"loop",shape:{...Pe(2,[[0,.42],[1,.42]],1,[3.4,0],[0,0]),min:4},anchor:{h:1,az:0,dir:[1,0,0],wide:[0,1,0],embed:0,shift:[-1,.75,0]},color:"honey"}],keyring:[{id:"stem",shape:Pe(1.2,[[0,.62],[1,.62]],1),anchor:{h:1,az:0,dir:[0,1,0],wide:[1,0,0],embed:.5},color:"moss"},{id:"leaf",mirror:!0,shape:Pe(2.2,[[0,.25],[.5,.95],[1,.6]],.3),anchor:{h:.93,az:50,dir:[.75,.2,.55],wide:[-.6,0,.8],embed:.3},color:"sage"},{id:"sepal",mirror:!0,shape:Pe(2,[[0,.25],[.5,.9],[1,.6]],.3),anchor:{h:.93,az:135,dir:[.7,.2,-.7],wide:[.7,0,.7],embed:.3},color:"sage"},{id:"loop",shape:{...Pe(2,[[0,.42],[1,.42]],1,[3.4,0],[0,0]),min:4},anchor:{h:1,az:0,dir:[1,0,0],wide:[0,1,0],embed:0,shift:[-1,.65,0]},color:"pebble"}],topstar:[{id:"star",shape:Pe(1.9,[[0,.22],[1,.95]],.55),anchor:{h:1,az:0,dir:[0,1,0],wide:[1,0,0],embed:-.2},color:"honey"},{id:"spike",mirror:!0,shape:Pe(1.6,[[0,.22],[1,.85]],.55),anchor:{h:1,az:0,dir:[.95,.25,0],wide:[-.25,.95,0],embed:-.9},color:"honey"}],handle:[{id:"handle",shape:{...Pe(7,[[0,.55],[1,.55]],1,[5.2,0],[0,0]),min:4},anchor:{h:1,az:0,dir:[1,0,0],wide:[0,1,0],embed:0,shift:[-3.5,-.25,0]},color:"body"}],strap:[{id:"handle",shape:{...Pe(7,[[0,.55],[1,.55]],1,[13,0],[0,0]),min:4},anchor:{h:1,az:0,dir:[1,0,0],wide:[0,1,0],embed:0,shift:[-3.5,-.25,0]},color:"cocoa"}],bow:[{id:"knot",shape:Pe(.9,[[0,.6],[1,.64]],1),anchor:{h:.9,az:0,dir:[0,.8,.8],wide:[1,0,0],embed:.3},color:"coral"},{id:"loop",mirror:!0,shape:Pe(2.2,[[0,.35],[.45,1.05],[1,.45]],.4),anchor:{h:.9,az:0,dir:[1,.55,.1],wide:[0,1,-.6],embed:0,shift:[.45,.55,1.9]},color:"coral"}]},ears:{none:[],tufts:[{id:"tuft",mirror:!0,shape:Pe(2.2,[[0,.25],[.55,.8],[1,1.05]],.55),anchor:{h:.88,az:30,dir:[.5,1,0],wide:[0,0,1],embed:.7},color:"body"}],cat:[{id:"ear",mirror:!0,shape:Pe(3.1,[[0,.25],[1,1.6]],.5),anchor:{h:.86,az:32,dir:[.42,1,.08],wide:[1,-.2,0],embed:.75},color:"body"}],bunny:[{id:"ear",mirror:!0,shape:Pe(6.4,[[0,.55],[.25,1.15],[.7,1.05],[1,.85]],.45,[0,-.5]),anchor:{h:.9,az:26,dir:[.28,1,-.05],wide:[1,.1,0],embed:.75},color:"body"}],dog:[{id:"ear",mirror:!0,shape:Pe(3.8,[[0,.62],[.35,1.2],[1,.9]],.36,[0,.5]),anchor:{h:.84,az:70,dir:[.5,-.85,.15],wide:[0,.1,1],embed:.55},color:"body"}],mouse:[{id:"ear",mirror:!0,shape:Pe(2.3,[[0,.9],[.4,1.95],[1,1.25]],.3),anchor:{h:.82,az:52,dir:[.9,.85,-.05],wide:[.7,-.7,0],embed:.55},color:"body"}],fox:[{id:"ear",mirror:!0,shape:Pe(3.6,[[0,.2],[1,1.45]],.5),anchor:{h:.86,az:30,dir:[.35,1,.05],wide:[1,-.2,0],embed:.75},color:"body"}],pig:[{id:"ear",mirror:!0,shape:Pe(2,[[0,.22],[1,1.15]],.45,[0,.3],[0,.9]),anchor:{h:.87,az:34,dir:[.4,1,.45],wide:[1,-.2,0],embed:.7},color:"body"}],round:[{id:"ear",mirror:!0,shape:Pe(1.8,[[0,.7],[.45,1.3],[1,1.1]],.5),anchor:{h:.86,az:36,dir:[.6,1,0],wide:[1,-.4,0],embed:.7},color:"body"}]}},zi=["beak","wings","feet","tail","top","ears"],tm=["round","egg","tall","wide"],nm={beak:["none","small","pointy","nose","snout","muzzle","pignose"],wings:["none","small","large","arms"],feet:["none","nubs","paws","claws"],tail:["none","tuft","double","long","pom","fluffy","wag","curl","stub"],top:["none","sprout","bow"],ears:["none","tufts","cat","bunny","round","dog","mouse","fox","pig"]},Wn=(n,e,t,i)=>({cat:"animal",body:n,color:e,parts:t,face:i,bodies:tm,slots:nm}),Ms={beak:"none",wings:"none",feet:"none",tail:"none",top:"none",ears:"none"},rd=["animal","bag","xmas","keychain"],Pt={chick:Wn("round","butter",{beak:"small",wings:"small",feet:"nubs",tail:"tuft",top:"sprout",ears:"none"},"chick"),cat:Wn("tall","pebble",{beak:"nose",wings:"arms",feet:"paws",tail:"long",top:"none",ears:"cat"},"cat"),bunny:Wn("egg","snow",{beak:"nose",wings:"arms",feet:"paws",tail:"pom",top:"bow",ears:"bunny"},"bunny"),owl:Wn("round","caramel",{beak:"small",wings:"large",feet:"claws",tail:"double",top:"none",ears:"tufts"},"owl"),dog:{...Wn("egg","caramel",{beak:"snout",wings:"arms",feet:"paws",tail:"wag",top:"none",ears:"dog"},"dog"),slotColors:{ears:"cocoa"}},bear:Wn("wide","cocoa",{beak:"snout",wings:"arms",feet:"paws",tail:"stub",top:"none",ears:"round"},"bear"),mouse:{...Wn("egg","pebble",{beak:"nose",wings:"arms",feet:"nubs",tail:"long",top:"none",ears:"mouse"},"mouse"),slotColors:{ears:"blush",tail:"blush"}},fox:Wn("egg","apricot",{beak:"muzzle",wings:"arms",feet:"paws",tail:"fluffy",top:"none",ears:"fox"},"fox"),pig:Wn("wide","blush",{beak:"pignose",wings:"arms",feet:"paws",tail:"curl",top:"none",ears:"pig"},"pig"),bag:{cat:"bag",body:"bag",color:"sky",parts:{...Ms,top:"handle"},face:null,decor:"bag",bodies:["bag"],slots:{top:["handle","strap","none"]},labels:{top:"slot_handle"}},bauble:{cat:"xmas",body:"ball",color:"berry",parts:{...Ms,top:"hanger"},face:null,decor:"bauble",bodies:["ball"],slots:{top:["hanger","none"]},labels:{top:"slot_hanger"}},star:{cat:"xmas",body:"puff",color:"honey",parts:{...Ms,wings:"points"},face:null,decor:null,bodies:["puff"],slots:{wings:["points"]},labels:{wings:"slot_points"}},tree:{cat:"xmas",body:"cone",color:"moss",parts:{...Ms,top:"topstar",feet:"trunk"},face:null,decor:"tree",bodies:["cone"],slots:{top:["topstar","none"],feet:["trunk","none"]},labels:{top:"slot_topper",feet:"slot_trunk"}},berry:{cat:"keychain",body:"berry",color:"coral",parts:{...Ms,top:"keyring"},face:null,decor:"berry",bodies:["berry"],slots:{top:["keyring","none"]},labels:{top:"slot_keyring"}}},Hi=Object.keys(Pt).filter(n=>Pt[n].cat==="animal");function im(n){let t=[0];for(let r=1;r<=256;r++){let s=(r-1)/256*br,a=r/256*br;t.push(t[r-1]+Math.hypot(Math.cos(a)-Math.cos(s),n*(Math.sin(a)-Math.sin(s))))}let i=t[256];return{per:i,phi(r){let s=ci(r)*i,a=0,o=256;for(;o-a>1;){let c=a+o>>1;t[c]<s?a=c:o=c}let l=(s-t[a])/(t[o]-t[a]||1);return(a+l)/256*br}}}function rm(n){let e=n.L,t=[n.tip[0],e,n.tip[1]],i=[n.bend[0],e*.5,n.bend[1]],r=[0,0,0];return{pt:o=>{let l=(1-o)*(1-o),c=2*(1-o)*o,h=o*o;return[l*t[0]+c*i[0]+h*r[0],l*t[1]+c*i[1]+h*r[1],l*t[2]+c*i[2]+h*r[2]]},tan:o=>ui([2*(1-o)*(i[0]-t[0])+2*o*(r[0]-i[0]),2*(1-o)*(i[1]-t[1])+2*o*(r[1]-i[1]),2*(1-o)*(i[2]-t[2])+2*o*(r[2]-i[2])])}}function Qu(n,e,t){let i=new Set;for(let r=0;r<n;r++)i.add((Math.floor((r+.5)*e/n)+t)%e);return[...i].sort((r,s)=>r-s)}function ed(n){let{pt:e,tan:t,r:i,flat:r=1,minCount:s=6,closedEnd:a=!1,phase:o=0,startAtTip:l=!1}=n,c=im(r),h=s*.8/c.per,u=400,d=[],p=[0];for(let T=0;T<=u;T++)d.push(T/u);for(let T=1;T<=u;T++){let P=xr(hi(e(d[T]),e(d[T-1]))),U=(i(d[T])-i(d[T-1]))*(1+r)/2;p.push(p[T-1]+Math.hypot(P,U))}let f=T=>{let P=1;for(;P<u&&p[P]<T;)P++;let U=(T-p[P-1])/(p[P]-p[P-1]||1);return d[P-1]+U/u},g=0;if(!l)for(;g<u&&i(d[g])<h*.92;)g++;let m=u;if(a)for(;m>g&&i(d[m])<h*.92;)m--;let y=p[g],_=p[m],v=Math.max(2,Math.round((_-y)/.84)+1),b=[],x=[];for(let T=0;T<v;T++){let P=y+(_-y)*T/(v-1),U=f(P),z=Math.max(s,Math.round(i(U)*c.per/.8));if(T>0){let N=x[T-1];z=td(z,Math.ceil(N/2),N*2)}x.push(z),b.push({s:U,a:P,count:z})}let M=null;b.forEach((T,P)=>{let U=T.count,z=[],N=[],G=null;if(P===0)for(let L=0;L<U;L++)z.push(ci(o+L/U)),N.push(0);else{let L=M.length,X=U-L;G=new Array(L).fill(1);let V=(P*5+2)%L;X>0&&Qu(X,L,V).forEach(fe=>G[fe]=2),X<0&&Qu(-X,L,V).forEach(fe=>G[fe]=0);for(let fe=0;fe<L;fe++){let Z=M[fe],ne=M[(fe+1)%L],te=Jf(Z,ne)||1/L,ue=Z+te/2;G[fe]===1&&(z.push(ci(ue)),N.push(fe+1)),G[fe]===2&&(z.push(ci(ue-te/4)),N.push(fe+1),z.push(ci(ue+te/4)),N.push(fe+1))}let se=0,ae=0;z.forEach((fe,Z)=>{let ne=fe-Z/U;se+=Math.cos(ne*br),ae+=Math.sin(ne*br)});let de=Math.atan2(ae,se)/br;z=z.map((fe,Z)=>ci(fe+.7*Qf(fe,de+Z/U)))}if(T.actions=G,T.gaps=N,T.us=z,P>0){let L=M.length;T.instr={from:L,d:U-L,inc:G.map((X,V)=>X===2?V+1:0).filter(Boolean),skip:G.map((X,V)=>X===0?V+1:0).filter(Boolean)}}else T.instr={start:U};M=z});let R=[1,0,0];return b.forEach((T,P)=>{let U=T.s,z=e(U),N=t(U),G=hi(R,$t(N,nd(R,N)));xr(G)<.001&&(G=[0,0,1]),G=ui(G);let L=id(G,N),X=T.count,V=Math.max(i(U),X*.8/c.per),se=.004,ae=(i(Math.min(1,U+se))-i(Math.max(0,U-se)))/(2*se),de=xr(hi(e(Math.min(1,U+se)),e(Math.max(0,U-se))))/(2*se)||1,fe=ae/de;T.beads=T.us.map((Z,ne)=>{let te=c.phi(Z),ue=Math.cos(te),ce=Math.sin(te),E=$n(z,$n($t(G,V*ue),$t(L,V*r*ce))),w=ui($n($t(G,r*ue),$t(L,ce))),B=ui(hi(w,$t(N,fe))),F=ui($n($t(G,-ce),$t(L,r*ue)));return{u:Z,gap:T.gaps[ne],p:E,n:B,t:F}}),T.radius=V}),{rows:b,closedEnd:a}}function sm(n,e){let t=ui(n),i=hi(e,$t(t,nd(e,t)));xr(i)<.001&&(i=[1,0,0]),i=ui(i);let r=id(i,t);return{X:i,Y:t,Z:r}}var El=(n,e)=>$n($n($t(n.X,e[0]),$t(n.Y,e[1])),$t(n.Z,e[2])),Al=n=>[-n[0],n[1],n[2]];function Aa(n,e,t){let i=vn[n],r=i.H*e,s=i.r(e),a=t*Math.PI/180;return[s*Math.sin(a),r,s*Math.cos(a)*(i.flat||1)]}function Xn(n){let e=vn[n.body]||vn.round,t=[],i=ed({pt:a=>[0,e.H*a,0],tan:()=>[0,1,0],r:e.r,flat:e.flat||1,minCount:6,closedEnd:!e.open,phase:.75});t.push({id:"body",slot:"body",kind:"body",colorRole:"body",woven:i,world:i.rows.map(a=>a.beads.map(o=>({p:o.p,n:o.n,t:o.t}))),closedEnd:!e.open});for(let a of zi){let o=n.parts[a]||"none",l=Fi[a]&&Fi[a][o]||[];for(let c of l){let h=c.shape,u=rm(h),d=em(h.prof),p=h.min||5,f=ed({pt:u.pt,tan:u.tan,r:d,flat:h.flat,minCount:p,closedEnd:!1,phase:.25,startAtTip:!0}),g=c.anchor,m=Aa(n.body,g.h,g.az),y=sm(g.dir,g.wide),_=g.shift?$n([0,e.H*g.h,0],g.shift):hi(m,$t(ui(g.dir),g.embed)),v=c.mirror?["R","L"]:[""];for(let b of v){let x=b==="L",M=f.rows.map(R=>R.beads.map(T=>{let P=$n(_,El(y,T.p)),U=El(y,T.n),z=El(y,T.t);return x&&(P=Al(P),U=Al(U),z=Al(z)),{p:P,n:U,t:z}}));t.push({id:c.id+(b?"."+b:""),baseId:c.id,side:b,slot:a,variant:o,colorRole:c.color,woven:f,world:M,mirrorOf:x?c.id+".R":null})}}}let r=[1e9,1e9,1e9],s=[-1e9,-1e9,-1e9];return t.forEach(a=>a.world.forEach(o=>o.forEach(l=>{for(let c=0;c<3;c++)r[c]=Math.min(r[c],l.p[c]),s[c]=Math.max(s[c],l.p[c])}))),{pieces:t,min:r,max:s,center:$t($n(r,s),.5),size:hi(s,r)}}var qt=(n,e,t)=>n+"|"+e+"|"+t;function Ca(n,e){let t=n.pieceColors||{};return t[e.id]?t[e.id]:e.colorRole==="body"?n.color:ze[e.colorRole]||n.color}function Pn(n,e,t,i){return n.paint&&n.paint[qt(e.id,t,i)]||Ca(n,e)}function Ss(n,e,t){let i=e.pieces[0],r={},s=(c,h,u,d,p)=>{let f=[];i.world.forEach((g,m)=>g.forEach((y,_)=>{(!p||p(y))&&f.push([xr(hi(y.p,c)),m,_])})),f.sort((g,m)=>g[0]-m[0]),f.slice(0,h).forEach(([g,m,y])=>{g<=u&&(r[qt("body",m,y)]=d)})},a=(c,h)=>Aa(n.body,c,h);if(!t)return r;let o={chick:.6,cat:.62,bunny:.58,owl:.64,dog:.63,bear:.64,mouse:.6,fox:.64,pig:.66}[t]||.6,l={chick:24,cat:26,bunny:24,owl:27,dog:25,bear:24,mouse:24,fox:25,pig:27}[t]||24;if(t==="owl"){for(let c of[1,-1])s(a(o,c*l),9,1.5,ze.cream);s(a(.36,0),10,2,ze.cream)}t==="cat"&&s(a(.28,0),16,2.4,ze.cream),t==="fox"&&s(a(.3,0),18,2.6,ze.snow),t==="bear"&&s(a(.3,0),14,2.3,ze.caramel);for(let c of[1,-1])s(a(o,c*l),1,1,ze.ink);if(t!=="owl"&&t!=="pig"&&t!=="fox")for(let c of[1,-1])s(a(o-.12,c*(l+14)),2,1,ze.blush);return r}function ws(n,e){let t=Pt[n],i={id:"d"+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36),name:e||n,figure:n,body:t.body,color:ze[t.color],parts:{...t.parts},pieceColors:{},paint:{},created:Date.now(),updated:Date.now()},r=Xn(i);if(i.paint=Ss(i,r,t.face),Object.assign(i.paint,Ra(i,r,t.decor||t.face)),t.slotColors)for(let s of r.pieces)t.slotColors[s.slot]&&(i.pieceColors[s.id]=ze[t.slotColors[s.slot]]);return i}function sd(n,e){let t=[];for(let i of e.pieces){if(i.side==="L")continue;let r=i.side==="R"?e.pieces.find(a=>a.id===i.baseId+".L"):null,s=!!r;r&&i.woven.rows.forEach((a,o)=>a.beads.forEach((l,c)=>{Pn(n,i,o,c)!==Pn(n,r,o,c)&&(s=!1)})),r&&s?t.push({piece:i,times:2,label:i.baseId}):(t.push({piece:i,times:1,label:i.baseId||i.id,side:i.side}),r&&t.push({piece:r,times:1,label:r.baseId,side:"L"}))}return t}function In(n,e,t){return e.woven.rows[t].beads.map((i,r)=>Pn(n,e,t,r))}function Rl(n,e){let t={};return e.pieces.forEach(i=>i.woven.rows.forEach((r,s)=>r.beads.forEach((a,o)=>{let l=Pn(n,i,s,o);t[l]=(t[l]||0)+1}))),Object.entries(t).sort((i,r)=>r[1]-i[1])}function Pl(n){let e=0;return n.pieces.forEach(t=>t.woven.rows.forEach(i=>e+=i.count)),e}function Cl(n,e,t){let i=e.pieces[0],r=[],s=vn[n.body].H;return i.world.forEach((a,o)=>a.forEach((l,c)=>{let h=l.p[1]/s,u=Math.atan2(l.p[0],l.p[2])*180/Math.PI;t==="belly"&&h>.1&&h<.48&&Math.abs(u)<42&&r.push(qt("body",o,c)),t==="face"&&h>.45&&h<.78&&Math.abs(u)<40&&r.push(qt("body",o,c))})),r}var am={beak:"beak",wings:"wings",feet:"feet",tail:"tail",top:"top",ears:"ears"};function ad(n,e){let t=Pt[n.figure]?n.figure:"chick",i=ws(t,e);if(n.body&&vn[n.body]&&(i.body=n.body),n.parts)for(let o of zi)n.parts[o]&&Fi[o][n.parts[o]]&&(i.parts[o]=n.parts[o]);let r=n.colors||{};r.body&&(i.color=r.body);let s=Xn(i);i.paint={},r.face&&Cl(i,s,"face").forEach(o=>i.paint[o]=r.face),r.belly&&Cl(i,s,"belly").forEach(o=>i.paint[o]=r.belly);let a=Ss(i,s,Pt[t].face);for(let[o,l]of Object.entries(a))l===ze.ink?i.paint[o]=r.eyes||ze.ink:l===ze.blush?r.cheeks!==null&&(i.paint[o]=r.cheeks||ze.blush):!r.belly&&!r.face&&(i.paint[o]=l);for(let o of s.pieces){if(o.slot==="body")continue;let l=r[am[o.slot]];l&&(i.pieceColors[o.id]=l)}for(let[o,l]of Object.entries(Ra(i,s,Pt[t].face)))!o.startsWith("body|")&&!(o.startsWith("tail|")&&r.tail&&r.tail!==r.body)&&(i.paint[o]=l);for(let o of Object.keys(i.paint))i.paint[o]===i.color&&delete i.paint[o];return i}function Ra(n,e,t){let i={},r=(vn[n.body]||vn.round).H,s=e.pieces[0],a=o=>s.world.forEach((l,c)=>l.forEach((h,u)=>{let d=o(h.p[1]/r,c,u,l.length,h);d&&(i[qt("body",c,u)]=d)}));return t==="bauble"&&a(o=>Math.abs(o-.5)<.055?ze.snow:Math.abs(o-.36)<.03||Math.abs(o-.64)<.03?ze.honey:null),t==="tree"&&a((o,l,c,h)=>l%2===1&&o>.12&&o<.85&&(c*7+l*3)%5===0?[ze.berry,ze.honey,ze.sky,ze.snow][(c+l)%4]:null),t==="berry"&&a((o,l,c)=>o>.12&&o<.86&&l%2===1&&(c+(l>>1))%4===0?ze.butter:null),t==="bag"&&a(o=>o>.66&&o<.76?ze.snow:o>.8?ze.ocean:null),t==="fox"&&e.pieces.filter(o=>o.slot==="tail").forEach(o=>o.woven.rows.forEach((l,c)=>{c<3&&l.beads.forEach((h,u)=>i[qt(o.id,c,u)]=ze.snow)})),["dog","bear","fox"].includes(t)&&e.pieces.filter(o=>o.slot==="beak"&&o.id==="snout").forEach(o=>{{let l=o.world[0],c=l.map(u=>u.p[1]),h=c.reduce((u,d)=>u+d,0)/c.length;l.forEach((u,d)=>{u.p[1]>=h-.05&&(i[qt(o.id,0,d)]=ze.ink)})}}),t==="pig"&&e.pieces.filter(o=>o.slot==="beak"&&o.id==="snout").forEach(o=>o.woven.rows[0].beads.forEach((l,c)=>i[qt(o.id,0,c)]=c%2?ze.berry:ze.coral)),t==="mouse-off"&&e.pieces.filter(o=>o.slot==="ears").forEach(o=>o.woven.rows.forEach((l,c)=>{c<2&&l.beads.forEach((h,u)=>i[qt(o.id,c,u)]=ze.blush)})),i}function od(n,e){let t=Pt[e];if(!t||t.cat!=="animal")return n;let i={color:n.color,slotColors:{}};for(let[c,h]of Object.entries(n.pieceColors||{})){let u=Object.keys(Fi).find(d=>Object.values(Fi[d]).some(p=>p.some(f=>c.split(".")[0]===f.id)));u&&(i.slotColors[u]=h)}let r=n.paint||{},s=Object.entries(r).filter(([c,h])=>c.startsWith("body|")&&h!==ze.ink&&h!==ze.blush);n.figure=e,n.body=t.body,n.parts={...t.parts},n.pieceColors={};let a=Xn(n);n.paint={};let o={};s.forEach(([,c])=>o[c]=(o[c]||0)+1);let l=Object.entries(o).sort((c,h)=>h[1]-c[1])[0];l&&l[1]>8&&Cl(n,a,"belly").forEach(c=>n.paint[c]=l[0]),Object.assign(n.paint,Ss(n,a,t.face));for(let c of a.pieces)c.slot!=="body"&&i.slotColors[c.slot]&&(n.pieceColors[c.id]=i.slotColors[c.slot]);return n.updated=Date.now(),n}var lm=0,Qr=1,zo=2;var Yi=100,cm=101,hm=102;var um=200,dm=201,pm=202,fm=203,pc=204,fc=205,mm=206,gm=207,vm=208,ym=209,_m=210,bm=211,xm=212,Mm=213,Sm=214,wm=0,Tm=1,Em=2,Am=3,Cm=4,Rm=5,Pm=6,Im=7;var vp=7;var yp=300,Hr=301,Vr=302,mc=303,gc=304,Ho=306,vc=1e3,Fs=1001,yc=1002,Zt=1003,Lm=1004;var Pa=1005;var Qn=1006,Il=1007;var Or=1008;var bi=1009,_p=1010,bp=1011,zs=1012,zh=1013,Ji=1014,Un=1015,Qs=1016,Hh=1017,Vh=1018,Gr=1020,xp=35902,Mp=1021,Sp=1022,an=1023,wp=1024,Tp=1025,Hs=1026,Wr=1027,Gh=1028,Wh=1029,Ep=1030,$h=1031;var Xh=1033,oo=33776,lo=33777,co=33778,ho=33779,_c=35840,bc=35841,xc=35842,Mc=35843,Sc=36196,wc=37492,Tc=37496,Ec=37808,Ac=37809,Cc=37810,Rc=37811,Pc=37812,Ic=37813,Lc=37814,Uc=37815,kc=37816,Dc=37817,Nc=37818,Oc=37819,Bc=37820,Fc=37821,uo=36492,zc=36494,Hc=36495,Ap=36283,Vc=36284,Gc=36285,Wc=36286;var fo=2300,$c=2301,Ll=2302,ld=2400,cd=2401,hd=2402;var Nr="",Ht="srgb",es="srgb-linear",Vo="linear",tt="srgb";var Mr=7680;var Um=512,km=513,Dm=514,Nm=515,Om=516,Bm=517,Fm=518,zm=519,ud=35044;var dd="300 es",$r=2e3,mo=2001,xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var po=Math.PI/180,Xc=180/Math.PI;function ts(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Ut[255&n]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]+"-"+Ut[255&e]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[63&t|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[255&i]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]).toLowerCase()}function It(n,e,t){return Math.max(e,Math.min(t,n))}function Hm(n,e){return(n%e+e)%e}function Ul(n,e,t){return(1-t)*n+t*e}function Ts(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],g=r[0],m=r[3],y=r[6],_=r[1],v=r[4],b=r[7],x=r[2],M=r[5],R=r[8];return s[0]=a*g+o*_+l*x,s[3]=a*m+o*v+l*M,s[6]=a*y+o*b+l*R,s[1]=c*g+h*_+u*x,s[4]=c*m+h*v+u*M,s[7]=c*y+h*b+u*R,s[2]=d*g+p*_+f*x,s[5]=d*m+p*v+f*M,s[8]=d*y+p*b+f*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+i*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(r*c-h*i)*g,e[2]=(o*i-r*a)*g,e[3]=d*g,e[4]=(h*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(kl.makeScale(e,t)),this}rotate(e){return this.premultiply(kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kl=new Be;function Cp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vm(){let n=go("canvas");return n.style.display="block",n}var pd={};function Ds(n){n in pd||(pd[n]=!0,console.warn(n))}var Ke={enabled:!0,workingColorSpace:es,spaces:{},convert:function(n,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===tt&&(n.r=ei(n.r),n.g=ei(n.g),n.b=ei(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===tt&&(n.r=Fr(n.r),n.g=Fr(n.g),n.b=Fr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Nr?Vo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ei(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Fr(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var fd=[.64,.33,.3,.6,.15,.06],md=[.2126,.7152,.0722],gd=[.3127,.329],vd=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Sr;Ke.define({[es]:{primaries:fd,whitePoint:gd,transfer:Vo,toXYZ:vd,fromXYZ:yd,luminanceCoefficients:md,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:fd,whitePoint:gd,transfer:tt,toXYZ:vd,fromXYZ:yd,luminanceCoefficients:md,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}});var jc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Sr===void 0&&(Sr=go("canvas")),Sr.width=e.width,Sr.height=e.height;let i=Sr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Sr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=go("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*ei(s[a]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*ei(t[i]/255)):t[i]=ei(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gm=0,vo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Dl(r[a].image)):s.push(Dl(r[a]))}else s=Dl(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Dl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wm=0,jt=class n extends xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=ts(),this.name="",this.source=new vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vc:e.x=e.x-Math.floor(e.x);break;case Fs:e.x=e.x<0?0:1;break;case yc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case vc:e.y=e.y-Math.floor(e.y);break;case Fs:e.y=e.y<0?0:1;break;case yc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null,jt.DEFAULT_MAPPING=yp,jt.DEFAULT_ANISOTROPY=1;var ut=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],g=l[2],m=l[6],y=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(p+1)/2,x=(y+1)/2,M=(h+d)/4,R=(u+g)/4,T=(f+m)/4;return v>b&&v>x?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=M/i,s=R/i):b>x?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=M/r,s=T/r):x<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(x),i=R/s,r=T/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends xi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new jt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new vo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends qc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},yo=class extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yc=class extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==f){let m=1-o,y=l*d+c*p+h*f+u*g,_=y>=0?1:-1,v=1-y*y;if(v>Number.EPSILON){let x=Math.sqrt(v),M=Math.atan2(x,y*_);m=Math.sin(m*M)/x,o=Math.sin(o*M)/x}let b=o*_;if(l=l*m+d*b,c=c*m+p*b,h=h*m+f*b,u=u*m+g*b,m===1-o){let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),d=l(i/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new I,_d=new on,Sn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(s,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),La.subVectors(this.max,Es),wr.subVectors(e.a,Es),Tr.subVectors(e.b,Es),Er.subVectors(e.c,Es),di.subVectors(Tr,wr),pi.subVectors(Er,Tr),Vi.subVectors(wr,Er);let t=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Vi.z,Vi.y,di.z,0,-di.x,pi.z,0,-pi.x,Vi.z,0,-Vi.x,-di.y,di.x,0,-pi.y,pi.x,0,-Vi.y,Vi.x,0];return!!Ol(t,wr,Tr,Er,La)&&(t=[1,0,0,0,1,0,0,0,1],!!Ol(t,wr,Tr,Er,La)&&(Ua.crossVectors(di,pi),t=[Ua.x,Ua.y,Ua.z],Ol(t,wr,Tr,Er,La)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(_n).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},jn=[new I,new I,new I,new I,new I,new I,new I,new I],_n=new I,Ia=new Sn,wr=new I,Tr=new I,Er=new I,di=new I,pi=new I,Vi=new I,Es=new I,La=new I,Ua=new I,Gi=new I;function Ol(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Gi.fromArray(n,s);let o=r.x*Math.abs(Gi.x)+r.y*Math.abs(Gi.y)+r.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),h=i.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $m=new Sn,As=new I,Bl=new I,wn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$m.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;As.subVectors(e,this.center);let t=As.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(As,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(As.copy(e.center).add(Bl)),this.expandByPoint(As.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new I,Fl=new I,ka=new I,fi=new I,zl=new I,Da=new I,Hl=new I,Qi=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Fl.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(Fl);let s=.5*e.distanceTo(t),a=-this.direction.dot(ka),o=fi.dot(this.direction),l=-fi.dot(ka),c=fi.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Fl).addScaledVector(ka,d),p}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let i=qn.dot(this.direction),r=qn.dot(qn)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,i,r,s){zl.subVectors(t,e),Da.subVectors(i,e),Hl.crossVectors(zl,Da);let a,o=this.direction.dot(Hl);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}fi.subVectors(this.origin,e);let l=a*this.direction.dot(Da.crossVectors(fi,Da));if(l<0)return null;let c=a*this.direction.dot(zl.cross(fi));if(c<0||l+c>o)return null;let h=-a*fi.dot(Hl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class n{constructor(e,t,i,r,s,a,o,l,c,h,u,d,p,f,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,u,d,p,f,g,m)}set(e,t,i,r,s,a,o,l,c,h,u,d,p,f,g,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=r,y[1]=s,y[5]=a,y[9]=o,y[13]=l,y[2]=c,y[6]=h,y[10]=u,y[14]=d,y[3]=p,y[7]=f,y[11]=g,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ar.setFromMatrixColumn(e,0).length(),s=1/Ar.setFromMatrixColumn(e,1).length(),a=1/Ar.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,jm)}lookAt(e,t,i){let r=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),mi.crossVectors(i,Yt),mi.lengthSq()===0&&(Math.abs(i.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),mi.crossVectors(i,Yt)),mi.normalize(),Na.crossVectors(Yt,mi),r[0]=mi.x,r[4]=Na.x,r[8]=Yt.x,r[1]=mi.y,r[5]=Na.y,r[9]=Yt.y,r[2]=mi.z,r[6]=Na.z,r[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],g=i[6],m=i[10],y=i[14],_=i[3],v=i[7],b=i[11],x=i[15],M=r[0],R=r[4],T=r[8],P=r[12],U=r[1],z=r[5],N=r[9],G=r[13],L=r[2],X=r[6],V=r[10],se=r[14],ae=r[3],de=r[7],fe=r[11],Z=r[15];return s[0]=a*M+o*U+l*L+c*ae,s[4]=a*R+o*z+l*X+c*de,s[8]=a*T+o*N+l*V+c*fe,s[12]=a*P+o*G+l*se+c*Z,s[1]=h*M+u*U+d*L+p*ae,s[5]=h*R+u*z+d*X+p*de,s[9]=h*T+u*N+d*V+p*fe,s[13]=h*P+u*G+d*se+p*Z,s[2]=f*M+g*U+m*L+y*ae,s[6]=f*R+g*z+m*X+y*de,s[10]=f*T+g*N+m*V+y*fe,s[14]=f*P+g*G+m*se+y*Z,s[3]=_*M+v*U+b*L+x*ae,s[7]=_*R+v*z+b*X+x*de,s[11]=_*T+v*N+b*V+x*fe,s[15]=_*P+v*G+b*se+x*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-r*c*u-s*o*d+i*c*d+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+i*a*p+s*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],y=e[15],_=u*m*c-g*d*c+g*l*p-o*m*p-u*l*y+o*d*y,v=f*d*c-h*m*c-f*l*p+a*m*p+h*l*y-a*d*y,b=h*g*c-f*u*c+f*o*p-a*g*p-h*o*y+a*u*y,x=f*u*l-h*g*l-f*o*d+a*g*d+h*o*m-a*u*m,M=t*_+i*v+r*b+s*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=_*R,e[1]=(g*d*s-u*m*s-g*r*p+i*m*p+u*r*y-i*d*y)*R,e[2]=(o*m*s-g*l*s+g*r*c-i*m*c-o*r*y+i*l*y)*R,e[3]=(u*l*s-o*d*s-u*r*c+i*d*c+o*r*p-i*l*p)*R,e[4]=v*R,e[5]=(h*m*s-f*d*s+f*r*p-t*m*p-h*r*y+t*d*y)*R,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*y-t*l*y)*R,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*p+t*l*p)*R,e[8]=b*R,e[9]=(f*u*s-h*g*s-f*i*p+t*g*p+h*i*y-t*u*y)*R,e[10]=(a*g*s-f*o*s+f*i*c-t*g*c-a*i*y+t*o*y)*R,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*p-t*o*p)*R,e[12]=x*R,e[13]=(h*g*r-f*u*r+f*i*d-t*g*d-h*i*m+t*u*m)*R,e[14]=(f*o*r-a*g*r-f*i*l+t*g*l+a*i*m-t*o*m)*R,e[15]=(a*u*r-h*o*r+h*i*l-t*u*l-a*i*d+t*o*d)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,g=a*h,m=a*u,y=o*u,_=l*c,v=l*h,b=l*u,x=i.x,M=i.y,R=i.z;return r[0]=(1-(g+y))*x,r[1]=(p+b)*x,r[2]=(f-v)*x,r[3]=0,r[4]=(p-b)*M,r[5]=(1-(d+y))*M,r[6]=(m+_)*M,r[7]=0,r[8]=(f+v)*R,r[9]=(m-_)*R,r[10]=(1-(d+g))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ar.set(r[0],r[1],r[2]).length(),a=Ar.set(r[4],r[5],r[6]).length(),o=Ar.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],bn.copy(this);let l=1/s,c=1/a,h=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=c,bn.elements[5]*=c,bn.elements[6]*=c,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,t.setFromRotationMatrix(bn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,f;if(o===$r)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==mo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(a-s),d=(t+e)*c,p=(i+r)*h,f,g;if(o===$r)f=(a+s)*u,g=-2*u;else{if(o!==mo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ar=new I,bn=new Ue,Xm=new I(0,0,0),jm=new I(1,1,1),mi=new I,Na=new I,Yt=new I,bd=new Ue,xd=new on,Qt=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xd.setFromEuler(this),this.setFromQuaternion(xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qt.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},qm=0,Md=new I,Cr=new on,Yn=new Ue,Oa=new I,Cs=new I,Ym=new I,Km=new on,Sd=new I(1,0,0),wd=new I(0,1,0),Td=new I(0,0,1),Ed={type:"added"},Zm={type:"removed"},Rr={type:"childadded",child:null},Vl={type:"childremoved",child:null},Nt=class n extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Qt,i=new on,r=new I(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Be}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Td,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oa.copy(e):Oa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Cs,Oa,this.up):Yn.lookAt(Oa,Cs,this.up),this.quaternion.setFromRotationMatrix(Yn),r&&(Yn.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(Yn),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zm),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,Ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Nt.DEFAULT_UP=new I(0,1,0),Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=new I,Kn=new I,Gl=new I,Zn=new I,Pr=new I,Ir=new I,Ad=new I,Wl=new I,$l=new I,Xl=new I,jl=new ut,ql=new ut,Yl=new ut,yi=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),xn.subVectors(e,t),r.cross(xn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){xn.subVectors(r,t),Kn.subVectors(i,t),Gl.subVectors(e,t);let a=xn.dot(xn),o=xn.dot(Kn),l=xn.dot(Gl),c=Kn.dot(Kn),h=Kn.dot(Gl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Zn)!==null&&Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return jl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),jl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,i),Yl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(jl,s.x),a.addScaledVector(ql,s.y),a.addScaledVector(Yl,s.z),a}static isFrontFacing(e,t,i,r){return xn.subVectors(i,t),Kn.subVectors(e,t),xn.cross(Kn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),.5*xn.cross(Kn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Pr.subVectors(r,i),Ir.subVectors(s,i),Wl.subVectors(e,i);let l=Pr.dot(Wl),c=Ir.dot(Wl);if(l<=0&&c<=0)return t.copy(i);$l.subVectors(e,r);let h=Pr.dot($l),u=Ir.dot($l);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Pr,a);Xl.subVectors(e,s);let p=Pr.dot(Xl),f=Ir.dot(Xl);if(f>=0&&p<=f)return t.copy(s);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Ir,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Ad.subVectors(s,r),o=(u-h)/(u-h+(p-f)),t.copy(r).addScaledVector(Ad,o);let y=1/(m+g+d);return a=g*y,o=d*y,t.copy(i).addScaledVector(Pr,a).addScaledVector(Ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Kl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Le=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ke.workingColorSpace){if(e=Hm(e,1),t=It(t,0,1),i=It(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Kl(a,s,e+1/3),this.g=Kl(a,s,e),this.b=Kl(a,s,e-1/3)}return Ke.toWorkingColorSpace(this,r),this}setStyle(e,t=Ht){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=Rp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return Ke.fromWorkingColorSpace(kt.copy(this),e),65536*Math.round(It(255*kt.r,0,255))+256*Math.round(It(255*kt.g,0,255))+Math.round(It(255*kt.b,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(kt.copy(this),t);let i=kt.r,r=kt.g,s=kt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=Ht){Ke.fromWorkingColorSpace(kt.copy(this),e);let t=kt.r,i=kt.g,r=kt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Ba);let i=Ul(gi.h,Ba.h,t),r=Ul(gi.s,Ba.s,t),s=Ul(gi.l,Ba.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new Le;Le.NAMES=Rp;var Jm=0,ni=class extends xi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=ts(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=fc,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mr,this.stencilZFail=Mr,this.stencilZPass=Mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pc&&(i.blendSrc=this.blendSrc),this.blendDst!==fc&&(i.blendDst=this.blendDst),this.blendEquation!==Yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Mr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Mr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},en=class extends ni{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jy=Qm();function Qm(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var _t=new I,Fa=new pe,Jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ud,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ts(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ts(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ts(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ts(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ts(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),r=Xt(r,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ud&&(e.usage=this.usage),e}};var _o=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var bo=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ie=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},eg=0,sn=new Ue,Zl=new Nt,Lr=new I,Kt=new Sn,Rs=new Sn,wt=new I,nt=class n extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cp(e)?bo:_o)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Be().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,i){return sn.makeTranslation(e,t,i),this.applyMatrix4(sn),this}scale(e,t,i){return sn.makeScale(e,t,i),this.applyMatrix4(sn),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(i,3))}else{for(let i=0,r=t.count;i<r;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Kt.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new I,1/0);if(e){let i=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(Kt.min,Rs.min),Kt.expandByPoint(wt),wt.addVectors(Kt.max,Rs.max),Kt.expandByPoint(wt)):(Kt.expandByPoint(Rs.min),Kt.expandByPoint(Rs.max))}Kt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)wt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(wt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)wt.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(e,c),wt.add(Lr)),r=Math.max(r,i.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new I,l[T]=new I;let c=new I,h=new I,u=new I,d=new pe,p=new pe,f=new pe,g=new I,m=new I;function y(T,P,U){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,U),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,P),f.fromBufferAttribute(s,U),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let z=1/(p.x*f.y-f.x*p.y);isFinite(z)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(z),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(z),o[T].add(g),o[P].add(g),o[U].add(g),l[T].add(m),l[P].add(m),l[U].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,P=_.length;T<P;++T){let U=_[T],z=U.start;for(let N=z,G=z+U.count;N<G;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new I,b=new I,x=new I,M=new I;function R(T){x.fromBufferAttribute(r,T),M.copy(x);let P=o[T];v.copy(P),v.sub(x.multiplyScalar(x.dot(P))).normalize(),b.crossVectors(M,P);let U=b.dot(l[T])<0?-1:1;a.setXYZW(T,v.x,v.y,v.z,U)}for(let T=0,P=_.length;T<P;++T){let U=_[T],z=U.start;for(let N=z,G=z+U.count;N<G;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let y=0;y<h;y++)d[f++]=c[p++]}return new Jt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cd=new Ue,Wi=new Qi,za=new wn,Rd=new I,Ha=new I,Va=new I,Ga=new I,Jl=new I,Wa=new I,Pd=new I,$a=new I,Je=class extends Nt{constructor(e=new nt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Wa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Jl.fromBufferAttribute(u,e),a?Wa.addScaledVector(Jl,h):Wa.addScaledVector(Jl.sub(t),h))}t.add(Wa)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(s),Wi.copy(e.ray).recast(e.near),za.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(za,Rd)===null||Wi.origin.distanceToSquared(Rd)>(e.far-e.near)**2))return;Cd.copy(s).invert(),Wi.copy(e.ray).applyMatrix4(Cd),i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Wi)}}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],y=a[m.materialIndex];for(let _=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));_<v;_+=3)r=Xa(this,y,e,i,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)r=Xa(this,a,e,i,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],y=a[m.materialIndex];for(let _=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));_<v;_+=3)r=Xa(this,y,e,i,c,h,u,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)r=Xa(this,a,e,i,c,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function Xa(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Ha),n.getVertexPosition(l,Va),n.getVertexPosition(c,Ga);let h=(function(u,d,p,f,g,m,y,_){let v;if(v=d.side===1?f.intersectTriangle(y,m,g,!0,_):f.intersectTriangle(g,m,y,d.side===0,_),v===null)return null;$a.copy(_),$a.applyMatrix4(u.matrixWorld);let b=p.ray.origin.distanceTo($a);return b<p.near||b>p.far?null:{distance:b,point:$a.clone(),object:u}})(n,e,t,i,Ha,Va,Ga,Pd);if(h){let u=new I;yi.getBarycoord(Pd,Ha,Va,Ga,u),r&&(h.uv=yi.getInterpolatedAttribute(r,o,l,c,u,new pe)),s&&(h.uv1=yi.getInterpolatedAttribute(s,o,l,c,u,new pe)),a&&(h.normal=yi.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};yi.getNormal(Ha,Va,Ga,d.normal),h.face=d,h.barycoord=u}return h}var Xr=class n extends nt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(g,m,y,_,v,b,x,M,R,T,P){let U=b/R,z=x/T,N=b/2,G=x/2,L=M/2,X=R+1,V=T+1,se=0,ae=0,de=new I;for(let fe=0;fe<V;fe++){let Z=fe*z-G;for(let ne=0;ne<X;ne++){let te=ne*U-N;de[g]=te*_,de[m]=Z*v,de[y]=L,c.push(de.x,de.y,de.z),de[g]=0,de[m]=0,de[y]=M>0?1:-1,h.push(de.x,de.y,de.z),u.push(ne/R),u.push(1-fe/T),se+=1}}for(let fe=0;fe<T;fe++)for(let Z=0;Z<R;Z++){let ne=d+Z+X*fe,te=d+Z+X*(fe+1),ue=d+(Z+1)+X*(fe+1),ce=d+(Z+1)+X*fe;l.push(ne,te,ce),l.push(te,ue,ce),ae+=6}o.addGroup(p,ae,P),p+=ae,d+=se}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,r,a,2),f("x","z","y",1,-1,e,i,-t,r,a,3),f("x","y","z",1,-1,e,t,i,r,s,4),f("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function jr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function zt(n){let e={};for(let t=0;t<n.length;t++){let i=jr(n[t]);for(let r in i)e[r]=i[r]}return e}function Pp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var tg={clone:jr,merge:zt},kn=class extends ni{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jr(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Gs=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=$r}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new I,Id=new pe,Ld=new pe,Vt=class extends Gs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Xc*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*po*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Xc*Math.atan(Math.tan(.5*po*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,Id,Ld),t.subVectors(Ld,Id)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*po*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ur=-90,Kc=class extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vt(Ur,1,e,t);r.layers=this.layers,this.add(r);let s=new Vt(Ur,1,e,t);s.layers=this.layers,this.add(s);let a=new Vt(Ur,1,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Ur,1,e,t);o.layers=this.layers,this.add(o);let l=new Vt(Ur,1,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Ur,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===$r)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==mo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},xo=class extends jt{constructor(e,t,i,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Hr,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zc=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new xo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Xr(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Je(r,s),o=t.minFilter;return t.minFilter===Or&&(t.minFilter=Qn),new Kc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Ql=new I,ng=new I,ig=new Be,Jn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ql.subVectors(i,t).cross(ng.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ql),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ig.getNormalMatrix(e),r=this.coplanarPoint(Ql).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new wn,ja=new I,qr=class{constructor(e=new Jn,t=new Jn,i=new Jn,r=new Jn,s=new Jn,a=new Jn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],f=r[9],g=r[10],m=r[11],y=r[12],_=r[13],v=r[14],b=r[15];if(i[0].setComponents(l-s,d-c,m-p,b-y).normalize(),i[1].setComponents(l+s,d+c,m+p,b+y).normalize(),i[2].setComponents(l+a,d+h,m+f,b+_).normalize(),i[3].setComponents(l-a,d-h,m-f,b-_).normalize(),i[4].setComponents(l-o,d-u,m-g,b-v).normalize(),t===$r)i[5].setComponents(l+o,d+u,m+g,b+v).normalize();else{if(t!==mo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,g,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ja.x=r.normal.x>0?e.max.x:e.min.x,ja.y=r.normal.y>0?e.max.y:e.min.y,ja.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ip(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function rg(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(a,h),n.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(n.bindBuffer(o,s),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var Mi=class n extends nt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],g=[],m=[];for(let y=0;y<h;y++){let _=y*d-a;for(let v=0;v<c;v++){let b=v*u-s;f.push(b,-_,0),g.push(0,0,1),m.push(v/o),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let _=0;_<o;_++){let v=_+c*y,b=_+c*(y+1),x=_+1+c*(y+1),M=_+1+c*y;p.push(v,b,M),p.push(b,x,M)}this.setIndex(p),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},He={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ge={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Ln={basic:{uniforms:zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Le(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:zt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:zt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Le(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:zt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:zt([ge.points,ge.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:zt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:zt([ge.common,ge.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:zt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:zt([ge.sprite,ge.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:zt([ge.common,ge.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:zt([ge.lights,ge.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Ln.physical={uniforms:zt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var qa={r:0,b:0,g:0},Xi=new Qt,sg=new Ue;function ag(n,e,t,i,r,s,a){let o=new Le(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let y=m.isScene===!0?m.background:null;return y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y}function g(m,y){m.getRGB(qa,Pp(n)),i.buffers.color.setClear(qa.r,qa.g,qa.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(m,y=1){o.set(m),h=y,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let y=!1,_=f(m);_===null?g(o,h):_&&_.isColor&&(g(_,1),y=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(m,y){let _=f(y);_&&(_.isCubeTexture||_.mapping===Ho)?(c===void 0&&(c=new Je(new Xr(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:jr(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Xi.copy(y.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sg.makeRotationFromEuler(Xi)),c.material.toneMapped=Ke.getTransfer(_.colorSpace)!==tt,u===_&&d===_.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=_,d=_.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Je(new Mi(2,2),new kn({name:"BackgroundMaterial",uniforms:jr(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(_.colorSpace)!==tt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),u===_&&d===_.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=_,d=_.version,p=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function og(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),s=r,a=!1;function o(y){return n.bindVertexArray(y)}function l(y){return n.deleteVertexArray(y)}function c(y){let _=[],v=[],b=[];for(let x=0;x<t;x++)_[x]=0,v[x]=0,b[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:v,attributeDivisors:b,object:y,attributes:{},index:null}}function h(){let y=s.newAttributes;for(let _=0,v=y.length;_<v;_++)y[_]=0}function u(y){d(y,0)}function d(y,_){let v=s.newAttributes,b=s.enabledAttributes,x=s.attributeDivisors;v[y]=1,b[y]===0&&(n.enableVertexAttribArray(y),b[y]=1),x[y]!==_&&(n.vertexAttribDivisor(y,_),x[y]=_)}function p(){let y=s.newAttributes,_=s.enabledAttributes;for(let v=0,b=_.length;v<b;v++)_[v]!==y[v]&&(n.disableVertexAttribArray(v),_[v]=0)}function f(y,_,v,b,x,M,R){R===!0?n.vertexAttribIPointer(y,_,v,x,M):n.vertexAttribPointer(y,_,v,b,x,M)}function g(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(y,_,v,b,x){let M=!1,R=(function(T,P,U){let z=U.wireframe===!0,N=i[T.id];N===void 0&&(N={},i[T.id]=N);let G=N[P.id];G===void 0&&(G={},N[P.id]=G);let L=G[z];return L===void 0&&(L=c(n.createVertexArray()),G[z]=L),L})(b,v,_);s!==R&&(s=R,o(s.object)),M=(function(T,P,U,z){let N=s.attributes,G=P.attributes,L=0,X=U.getAttributes();for(let V in X)if(X[V].location>=0){let se=N[V],ae=G[V];if(ae===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(ae=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(ae=T.instanceColor)),se===void 0||se.attribute!==ae||ae&&se.data!==ae.data)return!0;L++}return s.attributesNum!==L||s.index!==z})(y,b,v,x),M&&(function(T,P,U,z){let N={},G=P.attributes,L=0,X=U.getAttributes();for(let V in X)if(X[V].location>=0){let se=G[V];se===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(se=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(se=T.instanceColor));let ae={};ae.attribute=se,se&&se.data&&(ae.data=se.data),N[V]=ae,L++}s.attributes=N,s.attributesNum=L,s.index=z})(y,b,v,x),x!==null&&e.update(x,n.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(T,P,U,z){h();let N=z.attributes,G=U.getAttributes(),L=P.defaultAttributeValues;for(let X in G){let V=G[X];if(V.location>=0){let se=N[X];if(se===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(se=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(se=T.instanceColor)),se!==void 0){let ae=se.normalized,de=se.itemSize,fe=e.get(se);if(fe===void 0)continue;let Z=fe.buffer,ne=fe.type,te=fe.bytesPerElement,ue=ne===n.INT||ne===n.UNSIGNED_INT||se.gpuType===zh;if(se.isInterleavedBufferAttribute){let ce=se.data,E=ce.stride,w=se.offset;if(ce.isInstancedInterleavedBuffer){for(let B=0;B<V.locationSize;B++)d(V.location+B,ce.meshPerAttribute);T.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let B=0;B<V.locationSize;B++)u(V.location+B);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let B=0;B<V.locationSize;B++)f(V.location+B,de/V.locationSize,ne,ae,E*te,(w+de/V.locationSize*B)*te,ue)}else{if(se.isInstancedBufferAttribute){for(let ce=0;ce<V.locationSize;ce++)d(V.location+ce,se.meshPerAttribute);T.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ce=0;ce<V.locationSize;ce++)u(V.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ce=0;ce<V.locationSize;ce++)f(V.location+ce,de/V.locationSize,ne,ae,de*te,de/V.locationSize*ce*te,ue)}}else if(L!==void 0){let ae=L[X];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(V.location,ae);break;case 3:n.vertexAttrib3fv(V.location,ae);break;case 4:n.vertexAttrib4fv(V.location,ae);break;default:n.vertexAttrib1fv(V.location,ae)}}}}p()})(y,_,v,b),x!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(x).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let y in i){let _=i[y];for(let v in _){let b=_[v];for(let x in b)l(b[x].object),delete b[x];delete _[v]}delete i[y]}},releaseStatesOfGeometry:function(y){if(i[y.id]===void 0)return;let _=i[y.id];for(let v in _){let b=_[v];for(let x in b)l(b[x].object),delete b[x];delete _[v]}delete i[y.id]},releaseStatesOfProgram:function(y){for(let _ in i){let v=i[_];if(v[y.id]===void 0)continue;let b=v[y.id];for(let x in b)l(b[x].object),delete b[x];delete v[y.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function lg(n,e,t){let i;function r(s,a,o){o!==0&&(n.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){n.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,i,1)}}}function cg(n,e,t,i){let r;function s(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===an||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==bi&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Un&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function hg(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Jn,o=new Be,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=d+4*f,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=d;_!==f;++_,v+=4)a.copy(h[_]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!r||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let y=s?0:i,_=4*y,v=m.clippingState||null;l.value=v,v=c(p,u,_,d);for(let b=0;b!==_;++b)v[b]=t[b];m.clippingState=v,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=y}}}function ug(n){let e=new WeakMap;function t(r,s){return s===mc?r.mapping=Hr:s===gc&&(r.mapping=Vr),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===mc||s===gc){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Zc(a.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Mo=class extends Gs{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ud=[.125,.215,.35,.446,.526,.582],Ps=20,ec=new Mo,kd=new Le,tc=null,nc=0,ic=0,rc=!1,qi=(1+Math.sqrt(5))/2,kr=1/qi,Dd=[new I(-qi,kr,0),new I(qi,kr,0),new I(-kr,0,qi),new I(kr,0,qi),new I(0,qi,-kr),new I(0,qi,kr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Yr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=rc,e.scissorTest=!1,Ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hr||e.mapping===Vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:Qs,format:an,colorSpace:es,depthBuffer:!1},r=Nd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Ud.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=Ud[d-a+4-1]:d===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,y=1+g,_=[m,m,y,m,y,y,m,m,y,y,m,y],v=6,b=6,x=3,M=2,R=1,T=new Float32Array(x*b*v),P=new Float32Array(M*b*v),U=new Float32Array(R*b*v);for(let N=0;N<v;N++){let G=N%3*2/3-1,L=N>2?0:-1,X=[G,L,0,G+2/3,L,0,G+2/3,L+1,0,G,L,0,G+2/3,L+1,0,G,L+1,0];T.set(X,x*b*N),P.set(_,M*b*N);let V=[N,N,N,N,N,N];U.set(V,R*b*N)}let z=new nt;z.setAttribute("position",new Jt(T,x)),z.setAttribute("uv",new Jt(P,M)),z.setAttribute("faceIndex",new Jt(U,R)),o.push(z),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ps),h=new I(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,ec)}_sceneToCubeUV(e,t,i,r){let s=new Vt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(kd),l.toneMapping=0,l.autoClear=!1;let u=new en({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Je(new Xr,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(kd),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(s.up.set(0,a[g],0),s.lookAt(o[g],0,0)):m===1?(s.up.set(0,0,a[g]),s.lookAt(0,o[g],0)):(s.up.set(0,a[g],0),s.lookAt(0,0,o[g]));let y=this._cubeSize;Ya(r,m*y,g>2?y:0,y,y),l.setRenderTarget(r),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Hr||e.mapping===Vr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Od());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Ya(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,ec)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Dd[(r-s-1)%Dd.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Je(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):Ps;g>Ps&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],y=0;for(let b=0;b<Ps;++b){let x=b/f,M=Math.exp(-x*x/2);m.push(M),b===0?y+=M:b<g&&(y+=2*M)}for(let b=0;b<m.length;b++)m[b]=m[b]/y;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-i;let v=this._sizeLods[r];Ya(t,3*v*(r>_-4?r-_+4:0),4*(this._cubeSize-v),3*v,2*v),l.setRenderTarget(t),l.render(h,ec)}};function Nd(n,e,t){let i=new ti(n,e,t);return i.texture.mapping=Ho,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ya(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Od(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Bd(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function jh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function dg(n){let e=new WeakMap,t=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===mc||s===gc,o=s===Hr||s===Vr;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Yr(n)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Yr(n)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function pg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ds("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function fg(n,e,t,i){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,y=g.length;m<y;m+=3){let _=g[m+0],v=g[m+1],b=g[m+2];c.push(_,v,v,b,b,_)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,y=g.length/3-1;m<y;m+=3){let _=m+0,v=m+1,b=m+2;c.push(_,v,v,b,b,_)}}}let p=new(Cp(c)?bo:_o)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function mg(n,e,t){let i,r,s;function a(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function gg(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function vg(n,e,t){let i=new WeakMap,r=new ut;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==h){let T=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),f===!0&&(_=3);let v=a.attributes.position.count*_,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let x=new Float32Array(v*b*4*h),M=new yo(x,v,b,h);M.type=Un,M.needsUpdate=!0;let R=4*_;for(let P=0;P<h;P++){let U=g[P],z=m[P],N=y[P],G=v*b*4*P;for(let L=0;L<U.count;L++){let X=L*R;d===!0&&(r.fromBufferAttribute(U,L),x[G+X+0]=r.x,x[G+X+1]=r.y,x[G+X+2]=r.z,x[G+X+3]=0),p===!0&&(r.fromBufferAttribute(z,L),x[G+X+4]=r.x,x[G+X+5]=r.y,x[G+X+6]=r.z,x[G+X+7]=0),f===!0&&(r.fromBufferAttribute(N,L),x[G+X+8]=r.x,x[G+X+9]=r.y,x[G+X+10]=r.z,x[G+X+11]=N.itemSize===4?r.w:1)}}u={count:h,texture:M,size:new pe(v,b)},i.set(a,u),a.addEventListener("dispose",T)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function yg(n,e,t,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var So=class extends jt{constructor(e,t,i,r,s,a,o,l,c,h=1026){if(h!==Hs&&h!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Hs&&(i=Ji),i===void 0&&h===Wr&&(i=Gr),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Zt,this.minFilter=l!==void 0?l:Zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Lp=new jt,Fd=new So(1,1),Up=new yo,kp=new Yc,Dp=new xo,zd=[],Hd=[],Vd=new Float32Array(16),Gd=new Float32Array(9),Wd=new Float32Array(4);function ns(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=zd[r];if(s===void 0&&(s=new Float32Array(r),zd[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Go(n,e){let t=Hd[e];t===void 0&&(t=new Int32Array(e),Hd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _g(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function bg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2fv(this.addr,e),Mt(t,e)}}function xg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;n.uniform3fv(this.addr,e),Mt(t,e)}}function Mg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4fv(this.addr,e),Mt(t,e)}}function Sg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,i))return;Wd.set(i),n.uniformMatrix2fv(this.addr,!1,Wd),Mt(t,i)}}function wg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,i))return;Gd.set(i),n.uniformMatrix3fv(this.addr,!1,Gd),Mt(t,i)}}function Tg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,i))return;Vd.set(i),n.uniformMatrix4fv(this.addr,!1,Vd),Mt(t,i)}}function Eg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ag(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2iv(this.addr,e),Mt(t,e)}}function Cg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;n.uniform3iv(this.addr,e),Mt(t,e)}}function Rg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4iv(this.addr,e),Mt(t,e)}}function Pg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ig(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2uiv(this.addr,e),Mt(t,e)}}function Lg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;n.uniform3uiv(this.addr,e),Mt(t,e)}}function Ug(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4uiv(this.addr,e),Mt(t,e)}}function kg(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),s;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(Fd.compareFunction=515,s=Fd):s=Lp,t.setTexture2D(e||s,r)}function Dg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||kp,r)}function Ng(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Dp,r)}function Og(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Up,r)}function Bg(n,e){n.uniform1fv(this.addr,e)}function Fg(n,e){let t=ns(e,this.size,2);n.uniform2fv(this.addr,t)}function zg(n,e){let t=ns(e,this.size,3);n.uniform3fv(this.addr,t)}function Hg(n,e){let t=ns(e,this.size,4);n.uniform4fv(this.addr,t)}function Vg(n,e){let t=ns(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Gg(n,e){let t=ns(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Wg(n,e){let t=ns(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $g(n,e){n.uniform1iv(this.addr,e)}function Xg(n,e){n.uniform2iv(this.addr,e)}function jg(n,e){n.uniform3iv(this.addr,e)}function qg(n,e){n.uniform4iv(this.addr,e)}function Yg(n,e){n.uniform1uiv(this.addr,e)}function Kg(n,e){n.uniform2uiv(this.addr,e)}function Zg(n,e){n.uniform3uiv(this.addr,e)}function Jg(n,e){n.uniform4uiv(this.addr,e)}function Qg(n,e,t){let i=this.cache,r=e.length,s=Go(t,r);xt(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Lp,s[a])}function e0(n,e,t){let i=this.cache,r=e.length,s=Go(t,r);xt(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||kp,s[a])}function t0(n,e,t){let i=this.cache,r=e.length,s=Go(t,r);xt(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Dp,s[a])}function n0(n,e,t){let i=this.cache,r=e.length,s=Go(t,r);xt(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Up,s[a])}var Jc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return _g;case 35664:return bg;case 35665:return xg;case 35666:return Mg;case 35674:return Sg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Eg;case 35667:case 35671:return Ag;case 35668:case 35672:return Cg;case 35669:case 35673:return Rg;case 5125:return Pg;case 36294:return Ig;case 36295:return Lg;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Og}})(t.type)}},Qc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Bg;case 35664:return Fg;case 35665:return zg;case 35666:return Hg;case 35674:return Vg;case 35675:return Gg;case 35676:return Wg;case 5124:case 35670:return $g;case 35667:case 35671:return Xg;case 35668:case 35672:return jg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return Kg;case 36295:return Zg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return n0}})(t.type)}},eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},sc=/(\w+)(\])?(\[|\.)?/g;function $d(n,e){n.seq.push(e),n.map[e.id]=e}function i0(n,e,t){let i=n.name,r=i.length;for(sc.lastIndex=0;;){let s=sc.exec(i),a=sc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){$d(t,c===void 0?new Jc(o,n,e):new Qc(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new eh(o),$d(t,h)),t=h}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r);i0(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Xd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var r0=0,jd=new Be;function qd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),a)}return r}function s0(n,e){let t=(function(i){Ke._getMatrix(jd,Ke.workingColorSpace,i);let r=`mat3( ${jd.elements.map((s=>s.toFixed(4)))} )`;switch(Ke.getTransfer(i)){case Vo:return[r,"LinearTransferOETF"];case tt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a0(n,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ka=new I;function o0(){return Ke.getLuminanceCoefficients(Ka),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ka.x.toFixed(4)}, ${Ka.y.toFixed(4)}, ${Ka.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Is(n){return n!==""}function Yd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var l0=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(n){return n.replace(l0,h0)}var c0=new Map;function h0(n,e){let t=He[e];if(t===void 0){let i=c0.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return th(t)}var u0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(n){return n.replace(u0,d0)}function d0(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function p0(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(z){let N="SHADOWMAP_TYPE_BASIC";return z.shadowMapType===1?N="SHADOWMAP_TYPE_PCF":z.shadowMapType===2?N="SHADOWMAP_TYPE_PCF_SOFT":z.shadowMapType===3&&(N="SHADOWMAP_TYPE_VSM"),N})(t),c=(function(z){let N="ENVMAP_TYPE_CUBE";if(z.envMap)switch(z.envMapMode){case Hr:case Vr:N="ENVMAP_TYPE_CUBE";break;case Ho:N="ENVMAP_TYPE_CUBE_UV"}return N})(t),h=(function(z){let N="ENVMAP_MODE_REFLECTION";return z.envMap&&z.envMapMode===Vr&&(N="ENVMAP_MODE_REFRACTION"),N})(t),u=(function(z){let N="ENVMAP_BLENDING_NONE";if(z.envMap)switch(z.combine){case 0:N="ENVMAP_BLENDING_MULTIPLY";break;case 1:N="ENVMAP_BLENDING_MIX";break;case 2:N="ENVMAP_BLENDING_ADD"}return N})(t),d=(function(z){let N=z.envMapCubeUVHeight;if(N===null)return null;let G=Math.log2(N)-2,L=1/N;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:L,maxMip:G}})(t),p=(function(z){return[z.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",z.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)})(t),f=(function(z){let N=[];for(let G in z){let L=z[G];L!==!1&&N.push("#define "+G+" "+L)}return N.join(`
`)})(s),g=r.createProgram(),m,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Is).join(`
`),m.length>0&&(m+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Is).join(`
`),y.length>0&&(y+=`
`)):(m=[Jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),y=[Jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?He.tonemapping_pars_fragment:"",t.toneMapping!==0?a0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,s0("linearToOutputTexel",t.outputColorSpace),o0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),a=th(a),a=Yd(a,t),a=Kd(a,t),o=th(o),o=Yd(o,t),o=Kd(o,t),a=Zd(a),o=Zd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["#define varying in",t.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=_+m+a,b=_+y+o,x=Xd(r,r.VERTEX_SHADER,v),M=Xd(r,r.FRAGMENT_SHADER,b);function R(z){if(n.debug.checkShaderErrors){let N=r.getProgramInfoLog(g).trim(),G=r.getShaderInfoLog(x).trim(),L=r.getShaderInfoLog(M).trim(),X=!0,V=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,x,M);else{let se=qd(r,x,"vertex"),ae=qd(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+N+`
`+se+`
`+ae)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):G!==""&&L!==""||(V=!1);V&&(z.diagnostics={runnable:X,programLog:N,vertexShader:{log:G,prefix:m},fragmentShader:{log:L,prefix:y}})}r.deleteShader(x),r.deleteShader(M),T=new zr(r,g),P=(function(N,G){let L={},X=N.getProgramParameter(G,N.ACTIVE_ATTRIBUTES);for(let V=0;V<X;V++){let se=N.getActiveAttrib(G,V),ae=se.name,de=1;se.type===N.FLOAT_MAT2&&(de=2),se.type===N.FLOAT_MAT3&&(de=3),se.type===N.FLOAT_MAT4&&(de=4),L[ae]={type:se.type,location:N.getAttribLocation(G,ae),locationSize:de}}return L})(r,g)}let T,P;r.attachShader(g,x),r.attachShader(g,M),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g),this.getUniforms=function(){return T===void 0&&R(this),T},this.getAttributes=function(){return P===void 0&&R(this),P};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(g,37297)),U},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=M,this}var f0=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ih(e),t.set(e,i)),i}},ih=class{constructor(e){this.id=f0++,this.code=e,this.usedTimes=0}};function m0(n,e,t,i,r,s,a){let o=new Vs,l=new nh,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,y,_,v,b){let x=v.fog,M=b.geometry,R=m.isMeshStandardMaterial?v.environment:null,T=(m.isMeshStandardMaterial?t:e).get(m.envMap||R),P=T&&T.mapping===Ho?T.image.height:null,U=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let z=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,N=z!==void 0?z.length:0,G,L,X,V,se=0;if(M.morphAttributes.position!==void 0&&(se=1),M.morphAttributes.normal!==void 0&&(se=2),M.morphAttributes.color!==void 0&&(se=3),U){let _s=Ln[U];G=_s.vertexShader,L=_s.fragmentShader}else G=m.vertexShader,L=m.fragmentShader,l.update(m),X=l.getVertexShaderID(m),V=l.getFragmentShaderID(m);let ae=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),fe=b.isInstancedMesh===!0,Z=b.isBatchedMesh===!0,ne=!!m.map,te=!!m.matcap,ue=!!T,ce=!!m.aoMap,E=!!m.lightMap,w=!!m.bumpMap,B=!!m.normalMap,F=!!m.displacementMap,k=!!m.emissiveMap,H=!!m.metalnessMap,A=!!m.roughnessMap,O=m.anisotropy>0,$=m.clearcoat>0,le=m.dispersion>0,W=m.iridescence>0,re=m.sheen>0,ie=m.transmission>0,he=O&&!!m.anisotropyMap,be=$&&!!m.clearcoatMap,_e=$&&!!m.clearcoatNormalMap,Te=$&&!!m.clearcoatRoughnessMap,ke=W&&!!m.iridescenceMap,Ye=W&&!!m.iridescenceThicknessMap,We=re&&!!m.sheenColorMap,Ee=re&&!!m.sheenRoughnessMap,Qe=!!m.specularMap,st=!!m.specularColorMap,ft=!!m.specularIntensityMap,Se=ie&&!!m.transmissionMap,Xe=ie&&!!m.thicknessMap,it=!!m.gradientMap,vr=!!m.alphaMap,wa=m.alphaTest>0,pn=!!m.alphaHash,Cn=!!m.extensions,Di=0;m.toneMapped&&(ae!==null&&ae.isXRRenderTarget!==!0||(Di=n.toneMapping));let j={shaderID:U,shaderType:m.type,shaderName:m.name,vertexShader:G,fragmentShader:L,defines:m.defines,customVertexShaderID:X,customFragmentShaderID:V,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:Z,batchingColor:Z&&b._colorsTexture!==null,instancing:fe,instancingColor:fe&&b.instanceColor!==null,instancingMorph:fe&&b.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:es,alphaToCoverage:!!m.alphaToCoverage,map:ne,matcap:te,envMap:ue,envMapMode:ue&&T.mapping,envMapCubeUVHeight:P,aoMap:ce,lightMap:E,bumpMap:w,normalMap:B,displacementMap:d&&F,emissiveMap:k,normalMapObjectSpace:B&&m.normalMapType===1,normalMapTangentSpace:B&&m.normalMapType===0,metalnessMap:H,roughnessMap:A,anisotropy:O,anisotropyMap:he,clearcoat:$,clearcoatMap:be,clearcoatNormalMap:_e,clearcoatRoughnessMap:Te,dispersion:le,iridescence:W,iridescenceMap:ke,iridescenceThicknessMap:Ye,sheen:re,sheenColorMap:We,sheenRoughnessMap:Ee,specularMap:Qe,specularColorMap:st,specularIntensityMap:ft,transmission:ie,transmissionMap:Se,thicknessMap:Xe,gradientMap:it,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:vr,alphaTest:wa,alphaHash:pn,combine:m.combine,mapUv:ne&&g(m.map.channel),aoMapUv:ce&&g(m.aoMap.channel),lightMapUv:E&&g(m.lightMap.channel),bumpMapUv:w&&g(m.bumpMap.channel),normalMapUv:B&&g(m.normalMap.channel),displacementMapUv:F&&g(m.displacementMap.channel),emissiveMapUv:k&&g(m.emissiveMap.channel),metalnessMapUv:H&&g(m.metalnessMap.channel),roughnessMapUv:A&&g(m.roughnessMap.channel),anisotropyMapUv:he&&g(m.anisotropyMap.channel),clearcoatMapUv:be&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:_e&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:We&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(m.sheenRoughnessMap.channel),specularMapUv:Qe&&g(m.specularMap.channel),specularColorMapUv:st&&g(m.specularColorMap.channel),specularIntensityMapUv:ft&&g(m.specularIntensityMap.channel),transmissionMapUv:Se&&g(m.transmissionMap.channel),thicknessMapUv:Xe&&g(m.thicknessMap.channel),alphaMapUv:vr&&g(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(B||O),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!M.attributes.uv&&(ne||vr),fog:!!x,useFog:m.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:de,skinning:b.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:se,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&_.length>0,shadowMapType:n.shadowMap.type,toneMapping:Di,decodeVideoTexture:ne&&m.map.isVideoTexture===!0&&Ke.getTransfer(m.map.colorSpace)===tt,decodeVideoTextureEmissive:k&&m.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(m.emissiveMap.colorSpace)===tt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Cn&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Cn&&m.extensions.multiDraw===!0||Z)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return j.vertexUv1s=c.has(1),j.vertexUv2s=c.has(2),j.vertexUv3s=c.has(3),c.clear(),j},getProgramCacheKey:function(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)y.push(_),y.push(m.defines[_]);return m.isRawShaderMaterial===!1&&((function(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)})(y,m),(function(_,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),_.push(o.mask)})(y,m),y.push(n.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()},getUniforms:function(m){let y=f[m.type],_;if(y){let v=Ln[y];_=tg.clone(v.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,y){let _;for(let v=0,b=h.length;v<b;v++){let x=h[v];if(x.cacheKey===y){_=x,++_.usedTimes;break}}return _===void 0&&(_=new p0(n,y,m,s),h.push(_)),_},releaseProgram:function(m){if(--m.usedTimes==0){let y=h.indexOf(m);h[y]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function g0(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function v0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Qd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ep(){let n=[],e=0,t=[],i=[],r=[];function s(a,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},n[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=n.length;a<o;a++){let l=n[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||v0),i.length>1&&i.sort(o||Qd),r.length>1&&r.sort(o||Qd)}}}function y0(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new ep,n.set(e,[r])):t>=i.length?(r=new ep,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function _0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Le};break;case"SpotLight":t={position:new I,direction:new I,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new I,halfWidth:new I,halfHeight:new I}}return n[e.id]=t,t}}}var b0=0;function x0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function M0(n){let e=new _0,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new I);let r=new I,s=new Ue,a=new Ue;return{setup:function(o){let l=0,c=0,h=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let u=0,d=0,p=0,f=0,g=0,m=0,y=0,_=0,v=0,b=0,x=0;o.sort(x0);for(let R=0,T=o.length;R<T;R++){let P=o[R],U=P.color,z=P.intensity,N=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=U.r*z,c+=U.g*z,h+=U.b*z;else if(P.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(P.sh.coefficients[L],z);x++}else if(P.isDirectionalLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,V=t.get(P);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,i.directionalShadow[u]=V,i.directionalShadowMap[u]=G,i.directionalShadowMatrix[u]=P.shadow.matrix,m++}i.directional[u]=L,u++}else if(P.isSpotLight){let L=e.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(U).multiplyScalar(z),L.distance=N,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,i.spot[p]=L;let X=P.shadow;if(P.map&&(i.spotLightMap[v]=P.map,v++,X.updateMatrices(P),P.castShadow&&b++),i.spotLightMatrix[p]=X.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,i.spotShadow[p]=V,i.spotShadowMap[p]=G,_++}p++}else if(P.isRectAreaLight){let L=e.get(P);L.color.copy(U).multiplyScalar(z),L.halfWidth.set(.5*P.width,0,0),L.halfHeight.set(0,.5*P.height,0),i.rectArea[f]=L,f++}else if(P.isPointLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let X=P.shadow,V=t.get(P);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,i.pointShadow[d]=V,i.pointShadowMap[d]=G,i.pointShadowMatrix[d]=P.shadow.matrix,y++}i.point[d]=L,d++}else if(P.isHemisphereLight){let L=e.get(P);L.skyColor.copy(P.color).multiplyScalar(z),L.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[g]=L,g++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let M=i.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===p&&M.rectAreaLength===f&&M.hemiLength===g&&M.numDirectionalShadows===m&&M.numPointShadows===y&&M.numSpotShadows===_&&M.numSpotMaps===v&&M.numLightProbes===x||(i.directional.length=u,i.spot.length=p,i.rectArea.length=f,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+v-b,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=x,M.directionalLength=u,M.pointLength=d,M.spotLength=p,M.rectAreaLength=f,M.hemiLength=g,M.numDirectionalShadows=m,M.numPointShadows=y,M.numSpotShadows=_,M.numSpotMaps=v,M.numLightProbes=x,i.version=b0++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let y=o[g];if(y.isDirectionalLight){let _=i.directional[c];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),c++}else if(y.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),u++}else if(y.isRectAreaLight){let _=i.rectArea[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(f),a.identity(),s.copy(y.matrixWorld),s.premultiply(f),a.extractRotation(s),_.halfWidth.set(.5*y.width,0,0),_.halfHeight.set(0,.5*y.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(y.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(f),h++}else if(y.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(f),p++}}},state:i}}function tp(n){let e=new M0(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function S0(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),s;return r===void 0?(s=new tp(n),e.set(t,[s])):i>=r.length?(s=new tp(n),r.push(s)):s=r[i],s},dispose:function(){e=new WeakMap}}}var rh=class extends ni{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sh=class extends ni{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function w0(n,e,t){let i=new qr,r=new pe,s=new pe,a=new ut,o=new rh({depthPacking:3201}),l=new sh,c={},h=t.maxTextureSize,u={[lm]:1,[Qr]:0,[zo]:2},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new nt;f.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Je(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;function _(M,R){let T=e.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ti(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(R,null,T,d,g,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(R,null,T,p,g,null)}function v(M,R,T,P){let U=null,z=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(z!==void 0)U=z;else if(U=T.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let N=U.uuid,G=R.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let X=L[G];X===void 0&&(X=U.clone(),L[G]=X,R.addEventListener("dispose",x)),U=X}return U.visible=R.visible,U.wireframe=R.wireframe,U.side=P===3?R.shadowSide!==null?R.shadowSide:R.side:R.shadowSide!==null?R.shadowSide:u[R.side],U.alphaMap=R.alphaMap,U.alphaTest=R.alphaTest,U.map=R.map,U.clipShadows=R.clipShadows,U.clippingPlanes=R.clippingPlanes,U.clipIntersection=R.clipIntersection,U.displacementMap=R.displacementMap,U.displacementScale=R.displacementScale,U.displacementBias=R.displacementBias,U.wireframeLinewidth=R.wireframeLinewidth,U.linewidth=R.linewidth,T.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(n.properties.get(U).light=T),U}function b(M,R,T,P,U){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===3)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let N=e.update(M),G=M.material;if(Array.isArray(G)){let L=N.groups;for(let X=0,V=L.length;X<V;X++){let se=L[X],ae=G[se.materialIndex];if(ae&&ae.visible){let de=v(M,ae,P,U);M.onBeforeShadow(n,M,R,T,N,de,se),n.renderBufferDirect(T,null,N,de,M,se),M.onAfterShadow(n,M,R,T,N,de,se)}}}else if(G.visible){let L=v(M,G,P,U);M.onBeforeShadow(n,M,R,T,N,L,null),n.renderBufferDirect(T,null,N,L,M,null),M.onAfterShadow(n,M,R,T,N,L,null)}}let z=M.children;for(let N=0,G=z.length;N<G;N++)b(z[N],R,T,P,U)}function x(M){M.target.removeEventListener("dispose",x);for(let R in c){let T=c[R],P=M.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}this.render=function(M,R,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let P=n.getRenderTarget(),U=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),N=n.state;N.setBlending(0),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=y!==3&&this.type===3,L=y===3&&this.type!==3;for(let X=0,V=M.length;X<V;X++){let se=M[X],ae=se.shadow;if(ae===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(ae.autoUpdate===!1&&ae.needsUpdate===!1)continue;r.copy(ae.mapSize);let de=ae.getFrameExtents();if(r.multiply(de),s.copy(ae.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/de.x),r.x=s.x*de.x,ae.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/de.y),r.y=s.y*de.y,ae.mapSize.y=s.y)),ae.map===null||G===!0||L===!0){let Z=this.type!==3?{minFilter:Zt,magFilter:Zt}:{};ae.map!==null&&ae.map.dispose(),ae.map=new ti(r.x,r.y,Z),ae.map.texture.name=se.name+".shadowMap",ae.camera.updateProjectionMatrix()}n.setRenderTarget(ae.map),n.clear();let fe=ae.getViewportCount();for(let Z=0;Z<fe;Z++){let ne=ae.getViewport(Z);a.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),N.viewport(a),ae.updateMatrices(se,Z),i=ae.getFrustum(),b(R,T,ae.camera,se,this.type)}ae.isPointLightShadow!==!0&&this.type===3&&_(ae,T),ae.needsUpdate=!1}y=this.type,m.needsUpdate=!1,n.setRenderTarget(P,U,z)}}var T0={[wm]:1,[Em]:6,[Cm]:7,[Am]:5,[Tm]:0,[Pm]:2,[Im]:4,[Rm]:3};function E0(n,e){let t=new function(){let A=!1,O=new ut,$=null,le=new ut(0,0,0,0);return{setMask:function(W){$===W||A||(n.colorMask(W,W,W,W),$=W)},setLocked:function(W){A=W},setClear:function(W,re,ie,he,be){be===!0&&(W*=he,re*=he,ie*=he),O.set(W,re,ie,he),le.equals(O)===!1&&(n.clearColor(W,re,ie,he),le.copy(O))},reset:function(){A=!1,$=null,le.set(-1,0,0,0)}}},i=new function(){let A=!1,O=!1,$=null,le=null,W=null;return{setReversed:function(re){if(O!==re){let ie=e.get("EXT_clip_control");O?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);let he=W;W=null,this.setClear(he)}O=re},getReversed:function(){return O},setTest:function(re){re?ue(n.DEPTH_TEST):ce(n.DEPTH_TEST)},setMask:function(re){$===re||A||(n.depthMask(re),$=re)},setFunc:function(re){if(O&&(re=T0[re]),le!==re){switch(re){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}le=re}},setLocked:function(re){A=re},setClear:function(re){W!==re&&(O&&(re=1-re),n.clearDepth(re),W=re)},reset:function(){A=!1,$=null,le=null,W=null,O=!1}}},r=new function(){let A=!1,O=null,$=null,le=null,W=null,re=null,ie=null,he=null,be=null;return{setTest:function(_e){A||(_e?ue(n.STENCIL_TEST):ce(n.STENCIL_TEST))},setMask:function(_e){O===_e||A||(n.stencilMask(_e),O=_e)},setFunc:function(_e,Te,ke){$===_e&&le===Te&&W===ke||(n.stencilFunc(_e,Te,ke),$=_e,le=Te,W=ke)},setOp:function(_e,Te,ke){re===_e&&ie===Te&&he===ke||(n.stencilOp(_e,Te,ke),re=_e,ie=Te,he=ke)},setLocked:function(_e){A=_e},setClear:function(_e){be!==_e&&(n.clearStencil(_e),be=_e)},reset:function(){A=!1,O=null,$=null,le=null,W=null,re=null,ie=null,he=null,be=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,y=null,_=null,v=null,b=new Le(0,0,0),x=0,M=!1,R=null,T=null,P=null,U=null,z=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,L=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=L>=1):X.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=L>=2);let V=null,se={},ae=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),fe=new ut().fromArray(ae),Z=new ut().fromArray(de);function ne(A,O,$,le){let W=new Uint8Array(4),re=n.createTexture();n.bindTexture(A,re),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<$;ie++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(O,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,W):n.texImage2D(O+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,W);return re}let te={};function ue(A){o[A]!==!0&&(n.enable(A),o[A]=!0)}function ce(A){o[A]!==!1&&(n.disable(A),o[A]=!1)}te[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),ue(n.DEPTH_TEST),i.setFunc(3),F(!1),k(1),ue(n.CULL_FACE),B(0);let E={[Yi]:n.FUNC_ADD,[cm]:n.FUNC_SUBTRACT,[hm]:n.FUNC_REVERSE_SUBTRACT};E[103]=n.MIN,E[104]=n.MAX;let w={[um]:n.ZERO,[dm]:n.ONE,[pm]:n.SRC_COLOR,[pc]:n.SRC_ALPHA,[_m]:n.SRC_ALPHA_SATURATE,[vm]:n.DST_COLOR,[mm]:n.DST_ALPHA,[fm]:n.ONE_MINUS_SRC_COLOR,[fc]:n.ONE_MINUS_SRC_ALPHA,[ym]:n.ONE_MINUS_DST_COLOR,[gm]:n.ONE_MINUS_DST_ALPHA,[bm]:n.CONSTANT_COLOR,[xm]:n.ONE_MINUS_CONSTANT_COLOR,[Mm]:n.CONSTANT_ALPHA,[Sm]:n.ONE_MINUS_CONSTANT_ALPHA};function B(A,O,$,le,W,re,ie,he,be,_e){if(A!==0){if(d===!1&&(ue(n.BLEND),d=!0),A===5)W=W||O,re=re||$,ie=ie||le,O===f&&W===y||(n.blendEquationSeparate(E[O],E[W]),f=O,y=W),$===g&&le===m&&re===_&&ie===v||(n.blendFuncSeparate(w[$],w[le],w[re],w[ie]),g=$,m=le,_=re,v=ie),he.equals(b)!==!1&&be===x||(n.blendColor(he.r,he.g,he.b,be),b.copy(he),x=be),p=A,M=!1;else if(A!==p||_e!==M){if(f===Yi&&y===Yi||(n.blendEquation(n.FUNC_ADD),f=Yi,y=Yi),_e)switch(A){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}else switch(A){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}g=null,m=null,_=null,v=null,b.set(0,0,0),x=0,p=A,M=_e}}else d===!0&&(ce(n.BLEND),d=!1)}function F(A){R!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),R=A)}function k(A){A!==0?(ue(n.CULL_FACE),A!==T&&(A===1?n.cullFace(n.BACK):A===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ce(n.CULL_FACE),T=A}function H(A,O,$){A?(ue(n.POLYGON_OFFSET_FILL),U===O&&z===$||(n.polygonOffset(O,$),U=O,z=$)):ce(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:ue,disable:ce,bindFramebuffer:function(A,O){return l[A]!==O&&(n.bindFramebuffer(A,O),l[A]=O,A===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=O),A===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=O),!0)},drawBuffers:function(A,O){let $=h,le=!1;if(A){$=c.get(O),$===void 0&&($=[],c.set(O,$));let W=A.textures;if($.length!==W.length||$[0]!==n.COLOR_ATTACHMENT0){for(let re=0,ie=W.length;re<ie;re++)$[re]=n.COLOR_ATTACHMENT0+re;$.length=W.length,le=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,le=!0);le&&n.drawBuffers($)},useProgram:function(A){return u!==A&&(n.useProgram(A),u=A,!0)},setBlending:B,setMaterial:function(A,O){A.side===2?ce(n.CULL_FACE):ue(n.CULL_FACE);let $=A.side===1;O&&($=!$),F($),A.blending===1&&A.transparent===!1?B(0):B(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),i.setFunc(A.depthFunc),i.setTest(A.depthTest),i.setMask(A.depthWrite),t.setMask(A.colorWrite);let le=A.stencilWrite;r.setTest(le),le&&(r.setMask(A.stencilWriteMask),r.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),r.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),H(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):ce(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:F,setCullFace:k,setLineWidth:function(A){A!==P&&(G&&n.lineWidth(A),P=A)},setPolygonOffset:H,setScissorTest:function(A){A?ue(n.SCISSOR_TEST):ce(n.SCISSOR_TEST)},activeTexture:function(A){A===void 0&&(A=n.TEXTURE0+N-1),V!==A&&(n.activeTexture(A),V=A)},bindTexture:function(A,O,$){$===void 0&&($=V===null?n.TEXTURE0+N-1:V);let le=se[$];le===void 0&&(le={type:void 0,texture:void 0},se[$]=le),le.type===A&&le.texture===O||(V!==$&&(n.activeTexture($),V=$),n.bindTexture(A,O||te[A]),le.type=A,le.texture=O)},unbindTexture:function(){let A=se[V];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},updateUBOMapping:function(A,O){let $=a.get(O);$===void 0&&($=new WeakMap,a.set(O,$));let le=$.get(A);le===void 0&&(le=n.getUniformBlockIndex(O,A.name),$.set(A,le))},uniformBlockBinding:function(A,O){let $=a.get(O).get(A);s.get(O)!==$&&(n.uniformBlockBinding(O,$,A.__bindingPointIndex),s.set(O,$))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},scissor:function(A){fe.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),fe.copy(A))},viewport:function(A){Z.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),Z.copy(A))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},V=null,se={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,y=null,_=null,v=null,b=new Le(0,0,0),x=0,M=!1,R=null,T=null,P=null,U=null,z=null,fe.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function np(n,e,t,i){let r=(function(s){switch(s){case bi:case _p:return{byteLength:1,components:1};case zs:case bp:case Qs:return{byteLength:2,components:1};case Hh:case Vh:return{byteLength:2,components:4};case Ji:case zh:case Un:return{byteLength:4,components:1};case xp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case Mp:case wp:return n*e;case Tp:return n*e*2;case Gh:case Wh:return n*e/r.components*r.byteLength;case Ep:case $h:return n*e*2/r.components*r.byteLength;case Sp:return n*e*3/r.components*r.byteLength;case an:case Xh:return n*e*4/r.components*r.byteLength;case oo:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case co:case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bc:case Mc:return Math.max(n,16)*Math.max(e,8)/4;case _c:case xc:return Math.max(n,8)*Math.max(e,8)/2;case Sc:case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tc:case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uo:case zc:case Hc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ap:case Vc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Gc:case Wc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A0(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,w){return p?new OffscreenCanvas(E,w):go("canvas")}function g(E,w,B){let F=1,k=ce(E);if((k.width>B||k.height>B)&&(F=B/Math.max(k.width,k.height)),F<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let H=Math.floor(F*k.width),A=Math.floor(F*k.height);u===void 0&&(u=f(H,A));let O=w?f(H,A):u;return O.width=H,O.height=A,O.getContext("2d").drawImage(E,0,0,H,A),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+H+"x"+A+")."),O}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),E}return E}function m(E){return E.generateMipmaps}function y(E){n.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(E,w,B,F,k=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let H=w;if(w===n.RED&&(B===n.FLOAT&&(H=n.R32F),B===n.HALF_FLOAT&&(H=n.R16F),B===n.UNSIGNED_BYTE&&(H=n.R8)),w===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(H=n.R8UI),B===n.UNSIGNED_SHORT&&(H=n.R16UI),B===n.UNSIGNED_INT&&(H=n.R32UI),B===n.BYTE&&(H=n.R8I),B===n.SHORT&&(H=n.R16I),B===n.INT&&(H=n.R32I)),w===n.RG&&(B===n.FLOAT&&(H=n.RG32F),B===n.HALF_FLOAT&&(H=n.RG16F),B===n.UNSIGNED_BYTE&&(H=n.RG8)),w===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(H=n.RG8UI),B===n.UNSIGNED_SHORT&&(H=n.RG16UI),B===n.UNSIGNED_INT&&(H=n.RG32UI),B===n.BYTE&&(H=n.RG8I),B===n.SHORT&&(H=n.RG16I),B===n.INT&&(H=n.RG32I)),w===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(H=n.RGB8UI),B===n.UNSIGNED_SHORT&&(H=n.RGB16UI),B===n.UNSIGNED_INT&&(H=n.RGB32UI),B===n.BYTE&&(H=n.RGB8I),B===n.SHORT&&(H=n.RGB16I),B===n.INT&&(H=n.RGB32I)),w===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),B===n.UNSIGNED_INT&&(H=n.RGBA32UI),B===n.BYTE&&(H=n.RGBA8I),B===n.SHORT&&(H=n.RGBA16I),B===n.INT&&(H=n.RGBA32I)),w===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),w===n.RGBA){let A=k?Vo:Ke.getTransfer(F);B===n.FLOAT&&(H=n.RGBA32F),B===n.HALF_FLOAT&&(H=n.RGBA16F),B===n.UNSIGNED_BYTE&&(H=A===tt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return H!==n.R16F&&H!==n.R32F&&H!==n.RG16F&&H!==n.RG32F&&H!==n.RGBA16F&&H!==n.RGBA32F||e.get("EXT_color_buffer_float"),H}function b(E,w){let B;return E?w===null||w===Ji||w===Gr?B=n.DEPTH24_STENCIL8:w===Un?B=n.DEPTH32F_STENCIL8:w===zs&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ji||w===Gr?B=n.DEPTH_COMPONENT24:w===Un?B=n.DEPTH_COMPONENT32F:w===zs&&(B=n.DEPTH_COMPONENT16),B}function x(E,w){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Zt&&E.minFilter!==Qn?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function M(E){let w=E.target;w.removeEventListener("dispose",M),(function(B){let F=i.get(B);if(F.__webglInit===void 0)return;let k=B.source,H=d.get(k);if(H){let A=H[F.__cacheKey];A.usedTimes--,A.usedTimes===0&&T(B),Object.keys(H).length===0&&d.delete(k)}i.remove(B)})(w),w.isVideoTexture&&h.delete(w)}function R(E){let w=E.target;w.removeEventListener("dispose",R),(function(B){let F=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(F.__webglFramebuffer[H]))for(let A=0;A<F.__webglFramebuffer[H].length;A++)n.deleteFramebuffer(F.__webglFramebuffer[H][A]);else n.deleteFramebuffer(F.__webglFramebuffer[H]);F.__webglDepthbuffer&&n.deleteRenderbuffer(F.__webglDepthbuffer[H])}else{if(Array.isArray(F.__webglFramebuffer))for(let H=0;H<F.__webglFramebuffer.length;H++)n.deleteFramebuffer(F.__webglFramebuffer[H]);else n.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&n.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&n.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let H=0;H<F.__webglColorRenderbuffer.length;H++)F.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(F.__webglColorRenderbuffer[H]);F.__webglDepthRenderbuffer&&n.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let k=B.textures;for(let H=0,A=k.length;H<A;H++){let O=i.get(k[H]);O.__webglTexture&&(n.deleteTexture(O.__webglTexture),a.memory.textures--),i.remove(k[H])}i.remove(B)})(w)}function T(E){let w=i.get(E);n.deleteTexture(w.__webglTexture);let B=E.source;delete d.get(B)[w.__cacheKey],a.memory.textures--}let P=0;function U(E,w){let B=i.get(E);if(E.isVideoTexture&&(function(F){let k=a.render.frame;h.get(F)!==k&&(h.set(F,k),F.update())})(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let F=E.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(F.complete!==!1)return void V(B,E,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+w)}let z={[vc]:n.REPEAT,[Fs]:n.CLAMP_TO_EDGE,[yc]:n.MIRRORED_REPEAT},N={[Zt]:n.NEAREST,[Lm]:n.NEAREST_MIPMAP_NEAREST,[Pa]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[Il]:n.LINEAR_MIPMAP_NEAREST,[Or]:n.LINEAR_MIPMAP_LINEAR},G={[Um]:n.NEVER,[zm]:n.ALWAYS,[km]:n.LESS,[Nm]:n.LEQUAL,[Dm]:n.EQUAL,[Fm]:n.GEQUAL,[Om]:n.GREATER,[Bm]:n.NOTEQUAL};function L(E,w){if(w.type!==Un||e.has("OES_texture_float_linear")!==!1||w.magFilter!==Qn&&w.magFilter!==Il&&w.magFilter!==Pa&&w.magFilter!==Or&&w.minFilter!==Qn&&w.minFilter!==Il&&w.minFilter!==Pa&&w.minFilter!==Or||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,z[w.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,z[w.wrapT]),E!==n.TEXTURE_3D&&E!==n.TEXTURE_2D_ARRAY||n.texParameteri(E,n.TEXTURE_WRAP_R,z[w.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,N[w.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,N[w.minFilter]),w.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,G[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Zt||w.minFilter!==Pa&&w.minFilter!==Or||w.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function X(E,w){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",M));let F=w.source,k=d.get(F);k===void 0&&(k={},d.set(F,k));let H=(function(A){let O=[];return O.push(A.wrapS),O.push(A.wrapT),O.push(A.wrapR||0),O.push(A.magFilter),O.push(A.minFilter),O.push(A.anisotropy),O.push(A.internalFormat),O.push(A.format),O.push(A.type),O.push(A.generateMipmaps),O.push(A.premultiplyAlpha),O.push(A.flipY),O.push(A.unpackAlignment),O.push(A.colorSpace),O.join()})(w);if(H!==E.__cacheKey){k[H]===void 0&&(k[H]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),k[H].usedTimes++;let A=k[E.__cacheKey];A!==void 0&&(k[E.__cacheKey].usedTimes--,A.usedTimes===0&&T(w)),E.__cacheKey=H,E.__webglTexture=k[H].texture}return B}function V(E,w,B){let F=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(F=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(F=n.TEXTURE_3D);let k=X(E,w),H=w.source;t.bindTexture(F,E.__webglTexture,n.TEXTURE0+B);let A=i.get(H);if(H.version!==A.__version||k===!0){t.activeTexture(n.TEXTURE0+B);let O=Ke.getPrimaries(Ke.workingColorSpace),$=w.colorSpace===Nr?null:Ke.getPrimaries(w.colorSpace),le=w.colorSpace===Nr||O===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let W=g(w.image,!1,r.maxTextureSize);W=ue(w,W);let re=s.convert(w.format,w.colorSpace),ie=s.convert(w.type),he,be=v(w.internalFormat,re,ie,w.colorSpace,w.isVideoTexture);L(F,w);let _e=w.mipmaps,Te=w.isVideoTexture!==!0,ke=A.__version===void 0||k===!0,Ye=H.dataReady,We=x(w,W);if(w.isDepthTexture)be=b(w.format===Wr,w.type),ke&&(Te?t.texStorage2D(n.TEXTURE_2D,1,be,W.width,W.height):t.texImage2D(n.TEXTURE_2D,0,be,W.width,W.height,0,re,ie,null));else if(w.isDataTexture)if(_e.length>0){Te&&ke&&t.texStorage2D(n.TEXTURE_2D,We,be,_e[0].width,_e[0].height);for(let Ee=0,Qe=_e.length;Ee<Qe;Ee++)he=_e[Ee],Te?Ye&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,he.width,he.height,re,ie,he.data):t.texImage2D(n.TEXTURE_2D,Ee,be,he.width,he.height,0,re,ie,he.data);w.generateMipmaps=!1}else Te?(ke&&t.texStorage2D(n.TEXTURE_2D,We,be,W.width,W.height),Ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,W.width,W.height,re,ie,W.data)):t.texImage2D(n.TEXTURE_2D,0,be,W.width,W.height,0,re,ie,W.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Te&&ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,be,_e[0].width,_e[0].height,W.depth);for(let Ee=0,Qe=_e.length;Ee<Qe;Ee++)if(he=_e[Ee],w.format!==an)if(re!==null)if(Te){if(Ye)if(w.layerUpdates.size>0){let st=np(he.width,he.height,w.format,w.type);for(let ft of w.layerUpdates){let Se=he.data.subarray(ft*st/he.data.BYTES_PER_ELEMENT,(ft+1)*st/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,ft,he.width,he.height,1,re,Se)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,he.width,he.height,W.depth,re,he.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ee,be,he.width,he.height,W.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,he.width,he.height,W.depth,re,ie,he.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ee,be,he.width,he.height,W.depth,0,re,ie,he.data)}else{Te&&ke&&t.texStorage2D(n.TEXTURE_2D,We,be,_e[0].width,_e[0].height);for(let Ee=0,Qe=_e.length;Ee<Qe;Ee++)he=_e[Ee],w.format!==an?re!==null?Te?Ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ee,0,0,he.width,he.height,re,he.data):t.compressedTexImage2D(n.TEXTURE_2D,Ee,be,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ye&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,he.width,he.height,re,ie,he.data):t.texImage2D(n.TEXTURE_2D,Ee,be,he.width,he.height,0,re,ie,he.data)}else if(w.isDataArrayTexture)if(Te){if(ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,be,W.width,W.height,W.depth),Ye)if(w.layerUpdates.size>0){let Ee=np(W.width,W.height,w.format,w.type);for(let Qe of w.layerUpdates){let st=W.data.subarray(Qe*Ee/W.data.BYTES_PER_ELEMENT,(Qe+1)*Ee/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qe,W.width,W.height,1,re,ie,st)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,re,ie,W.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,be,W.width,W.height,W.depth,0,re,ie,W.data);else if(w.isData3DTexture)Te?(ke&&t.texStorage3D(n.TEXTURE_3D,We,be,W.width,W.height,W.depth),Ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,re,ie,W.data)):t.texImage3D(n.TEXTURE_3D,0,be,W.width,W.height,W.depth,0,re,ie,W.data);else if(w.isFramebufferTexture){if(ke)if(Te)t.texStorage2D(n.TEXTURE_2D,We,be,W.width,W.height);else{let Ee=W.width,Qe=W.height;for(let st=0;st<We;st++)t.texImage2D(n.TEXTURE_2D,st,be,Ee,Qe,0,re,ie,null),Ee>>=1,Qe>>=1}}else if(_e.length>0){if(Te&&ke){let Ee=ce(_e[0]);t.texStorage2D(n.TEXTURE_2D,We,be,Ee.width,Ee.height)}for(let Ee=0,Qe=_e.length;Ee<Qe;Ee++)he=_e[Ee],Te?Ye&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,re,ie,he):t.texImage2D(n.TEXTURE_2D,Ee,be,re,ie,he);w.generateMipmaps=!1}else if(Te){if(ke){let Ee=ce(W);t.texStorage2D(n.TEXTURE_2D,We,be,Ee.width,Ee.height)}Ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,ie,W)}else t.texImage2D(n.TEXTURE_2D,0,be,re,ie,W);m(w)&&y(F),A.__version=H.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function se(E,w,B,F,k,H){let A=s.convert(B.format,B.colorSpace),O=s.convert(B.type),$=v(B.internalFormat,A,O,B.colorSpace),le=i.get(w),W=i.get(B);if(W.__renderTarget=w,!le.__hasExternalTextures){let re=Math.max(1,w.width>>H),ie=Math.max(1,w.height>>H);k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?t.texImage3D(k,H,$,re,ie,w.depth,0,A,O,null):t.texImage2D(k,H,$,re,ie,0,A,O,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),te(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,F,k,W.__webglTexture,0,ne(w)):(k===n.TEXTURE_2D||k>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,F,k,W.__webglTexture,H),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(E,w,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),w.depthBuffer){let F=w.depthTexture,k=F&&F.isDepthTexture?F.type:null,H=b(w.stencilBuffer,k),A=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=ne(w);te(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O,H,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,O,H,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,H,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,A,n.RENDERBUFFER,E)}else{let F=w.textures;for(let k=0;k<F.length;k++){let H=F[k],A=s.convert(H.format,H.colorSpace),O=s.convert(H.type),$=v(H.internalFormat,A,O,H.colorSpace),le=ne(w);B&&te(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,$,w.width,w.height):te(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,$,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,$,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function de(E){let w=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){let F=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),F){let k=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,F.removeEventListener("dispose",k)};F.addEventListener("dispose",k),w.__depthDisposeCallback=k}w.__boundDepthTexture=F}if(E.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");(function(F,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!k.depthTexture||!k.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=i.get(k.depthTexture);H.__renderTarget=k,H.__webglTexture&&k.depthTexture.image.width===k.width&&k.depthTexture.image.height===k.height||(k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0),U(k.depthTexture,0);let A=H.__webglTexture,O=ne(k);if(k.depthTexture.format===Hs)te(k)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,A,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,A,0);else{if(k.depthTexture.format!==Wr)throw new Error("Unknown depthTexture format");te(k)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,A,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,A,0)}})(w.__webglFramebuffer,E)}else if(B){w.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[F]),w.__webglDepthbuffer[F]===void 0)w.__webglDepthbuffer[F]=n.createRenderbuffer(),ae(w.__webglDepthbuffer[F],E,!1);else{let k=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=w.__webglDepthbuffer[F];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,H)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ae(w.__webglDepthbuffer,E,!1);else{let F=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,k)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let fe=[],Z=[];function ne(E){return Math.min(r.maxSamples,E.samples)}function te(E){let w=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ue(E,w){let B=E.colorSpace,F=E.format,k=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==es&&B!==Nr&&(Ke.getTransfer(B)===tt?F===an&&k===bi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function ce(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=P;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),P+=1,E},this.resetTextureUnits=function(){P=0},this.setTexture2D=U,this.setTexture2DArray=function(E,w){let B=i.get(E);E.version>0&&B.__version!==E.version?V(B,E,w):t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+w)},this.setTexture3D=function(E,w){let B=i.get(E);E.version>0&&B.__version!==E.version?V(B,E,w):t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+w)},this.setTextureCube=function(E,w){let B=i.get(E);E.version>0&&B.__version!==E.version?(function(F,k,H){if(k.image.length!==6)return;let A=X(F,k),O=k.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+H);let $=i.get(O);if(O.version!==$.__version||A===!0){t.activeTexture(n.TEXTURE0+H);let le=Ke.getPrimaries(Ke.workingColorSpace),W=k.colorSpace===Nr?null:Ke.getPrimaries(k.colorSpace),re=k.colorSpace===Nr||le===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ie=k.isCompressedTexture||k.image[0].isCompressedTexture,he=k.image[0]&&k.image[0].isDataTexture,be=[];for(let Se=0;Se<6;Se++)be[Se]=ie||he?he?k.image[Se].image:k.image[Se]:g(k.image[Se],!0,r.maxCubemapSize),be[Se]=ue(k,be[Se]);let _e=be[0],Te=s.convert(k.format,k.colorSpace),ke=s.convert(k.type),Ye=v(k.internalFormat,Te,ke,k.colorSpace),We=k.isVideoTexture!==!0,Ee=$.__version===void 0||A===!0,Qe=O.dataReady,st,ft=x(k,_e);if(L(n.TEXTURE_CUBE_MAP,k),ie){We&&Ee&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Ye,_e.width,_e.height);for(let Se=0;Se<6;Se++){st=be[Se].mipmaps;for(let Xe=0;Xe<st.length;Xe++){let it=st[Xe];k.format!==an?Te!==null?We?Qe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Xe,0,0,it.width,it.height,Te,it.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Xe,Ye,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Xe,0,0,it.width,it.height,Te,ke,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Xe,Ye,it.width,it.height,0,Te,ke,it.data)}}}else{if(st=k.mipmaps,We&&Ee){st.length>0&&ft++;let Se=ce(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Ye,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(he){We?Qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,be[Se].width,be[Se].height,Te,ke,be[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ye,be[Se].width,be[Se].height,0,Te,ke,be[Se].data);for(let Xe=0;Xe<st.length;Xe++){let it=st[Xe].image[Se].image;We?Qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Xe+1,0,0,it.width,it.height,Te,ke,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Xe+1,Ye,it.width,it.height,0,Te,ke,it.data)}}else{We?Qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Te,ke,be[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ye,Te,ke,be[Se]);for(let Xe=0;Xe<st.length;Xe++){let it=st[Xe];We?Qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Xe+1,0,0,Te,ke,it.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Xe+1,Ye,Te,ke,it.image[Se])}}}m(k)&&y(n.TEXTURE_CUBE_MAP),$.__version=O.version,k.onUpdate&&k.onUpdate(k)}F.__version=k.version})(B,E,w):t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+w)},this.rebindTextures=function(E,w,B){let F=i.get(E);w!==void 0&&se(F.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&de(E)},this.setupRenderTarget=function(E){let w=E.texture,B=i.get(E),F=i.get(w);E.addEventListener("dispose",R);let k=E.textures,H=E.isWebGLCubeRenderTarget===!0,A=k.length>1;if(A||(F.__webglTexture===void 0&&(F.__webglTexture=n.createTexture()),F.__version=w.version,a.memory.textures++),H){B.__webglFramebuffer=[];for(let O=0;O<6;O++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[O]=[];for(let $=0;$<w.mipmaps.length;$++)B.__webglFramebuffer[O][$]=n.createFramebuffer()}else B.__webglFramebuffer[O]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let O=0;O<w.mipmaps.length;O++)B.__webglFramebuffer[O]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(A)for(let O=0,$=k.length;O<$;O++){let le=i.get(k[O]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&te(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let O=0;O<k.length;O++){let $=k[O];B.__webglColorRenderbuffer[O]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[O]);let le=s.convert($.format,$.colorSpace),W=s.convert($.type),re=v($.internalFormat,le,W,$.colorSpace,E.isXRRenderTarget===!0),ie=ne(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,re,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,B.__webglColorRenderbuffer[O])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture),L(n.TEXTURE_CUBE_MAP,w);for(let O=0;O<6;O++)if(w.mipmaps&&w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)se(B.__webglFramebuffer[O][$],E,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,$);else se(B.__webglFramebuffer[O],E,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);m(w)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(A){for(let O=0,$=k.length;O<$;O++){let le=k[O],W=i.get(le);t.bindTexture(n.TEXTURE_2D,W.__webglTexture),L(n.TEXTURE_2D,le),se(B.__webglFramebuffer,E,le,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,0),m(le)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let O=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(O=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,F.__webglTexture),L(O,w),w.mipmaps&&w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)se(B.__webglFramebuffer[$],E,w,n.COLOR_ATTACHMENT0,O,$);else se(B.__webglFramebuffer,E,w,n.COLOR_ATTACHMENT0,O,0);m(w)&&y(O),t.unbindTexture()}E.depthBuffer&&de(E)},this.updateRenderTargetMipmap=function(E){let w=E.textures;for(let B=0,F=w.length;B<F;B++){let k=w[B];if(m(k)){let H=_(E),A=i.get(k).__webglTexture;t.bindTexture(H,A),y(H),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(te(E)===!1){let w=E.textures,B=E.width,F=E.height,k=n.COLOR_BUFFER_BIT,H=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,A=i.get(E),O=w.length>1;if(O)for(let $=0;$<w.length;$++)t.bindFramebuffer(n.FRAMEBUFFER,A.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,A.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,A.__webglFramebuffer);for(let $=0;$<w.length;$++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(k|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(k|=n.STENCIL_BUFFER_BIT)),O){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,A.__webglColorRenderbuffer[$]);let le=i.get(w[$]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,B,F,0,0,B,F,k,n.NEAREST),l===!0&&(fe.length=0,Z.length=0,fe.push(n.COLOR_ATTACHMENT0+$),E.depthBuffer&&E.resolveDepthBuffer===!1&&(fe.push(H),Z.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),O)for(let $=0;$<w.length;$++){t.bindFramebuffer(n.FRAMEBUFFER,A.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,A.__webglColorRenderbuffer[$]);let le=i.get(w[$]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,A.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let w=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=se,this.useMultisampledRTT=te}function C0(n,e){return{convert:function(t,i=""){let r,s=Ke.getTransfer(i);if(t===bi)return n.UNSIGNED_BYTE;if(t===Hh)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Vh)return n.UNSIGNED_SHORT_5_5_5_1;if(t===xp)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===_p)return n.BYTE;if(t===bp)return n.SHORT;if(t===zs)return n.UNSIGNED_SHORT;if(t===zh)return n.INT;if(t===Ji)return n.UNSIGNED_INT;if(t===Un)return n.FLOAT;if(t===Qs)return n.HALF_FLOAT;if(t===Mp)return n.ALPHA;if(t===Sp)return n.RGB;if(t===an)return n.RGBA;if(t===wp)return n.LUMINANCE;if(t===Tp)return n.LUMINANCE_ALPHA;if(t===Hs)return n.DEPTH_COMPONENT;if(t===Wr)return n.DEPTH_STENCIL;if(t===Gh)return n.RED;if(t===Wh)return n.RED_INTEGER;if(t===Ep)return n.RG;if(t===$h)return n.RG_INTEGER;if(t===Xh)return n.RGBA_INTEGER;if(t===oo||t===lo||t===co||t===ho)if(s===tt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===_c||t===bc||t===xc||t===Mc){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Sc||t===wc||t===Tc){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Sc||t===wc)return s===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Tc)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Ec||t===Ac||t===Cc||t===Rc||t===Pc||t===Ic||t===Lc||t===Uc||t===kc||t===Dc||t===Nc||t===Oc||t===Bc||t===Fc){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Ec)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Ac)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Cc)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Rc)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Pc)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Ic)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Lc)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Uc)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===kc)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Dc)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Nc)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Oc)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Bc)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Fc)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===uo||t===zc||t===Hc){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===uo)return s===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Ap||t===Vc||t===Gc||t===Wc){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Gr?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var ah=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Dt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},R0={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),y=this._getHandJoint(c,g);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(R0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new jt;e.properties.get(r).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new kn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends xi{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,g=new oh,m=t.getContextAttributes(),y=null,_=null,v=[],b=[],x=new pe,M=null,R=new Vt;R.viewport=new ut;let T=new Vt;T.viewport=new ut;let P=[R,T],U=new ah,z=null,N=null;function G(Z){let ne=b.indexOf(Z.inputSource);if(ne===-1)return;let te=v[ne];te!==void 0&&(te.update(Z.inputSource,Z.frame,c||a),te.dispatchEvent({type:Z.type,data:Z.inputSource}))}function L(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",X);for(let Z=0;Z<v.length;Z++){let ne=b[Z];ne!==null&&(b[Z]=null,v[Z].disconnect(ne))}z=null,N=null,g.reset(),e.setRenderTarget(y),p=null,d=null,u=null,r=null,_=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}function X(Z){for(let ne=0;ne<Z.removed.length;ne++){let te=Z.removed[ne],ue=b.indexOf(te);ue>=0&&(b[ue]=null,v[ue].disconnect(te))}for(let ne=0;ne<Z.added.length;ne++){let te=Z.added[ne],ue=b.indexOf(te);if(ue===-1){for(let E=0;E<v.length;E++){if(E>=b.length){b.push(te),ue=E;break}if(b[E]===null){b[E]=te,ue=E;break}}if(ue===-1)break}let ce=v[ue];ce&&ce.connect(te)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=v[Z];return ne===void 0&&(ne=new Ns,v[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=v[Z];return ne===void 0&&(ne=new Ns,v[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=v[Z];return ne===void 0&&(ne=new Ns,v[Z]=ne),ne.getHandSpace()},this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",L),r.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),r.renderState.layers===void 0){let ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ti(p.framebufferWidth,p.framebufferHeight,{format:an,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ne=null,te=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?Wr:Hs,te=m.stencil?Gr:Ji);let ce={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(ce),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new ti(d.textureWidth,d.textureHeight,{format:an,type:bi,depthTexture:new So(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let V=new I,se=new I;function ae(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ne=Z.near,te=Z.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(te=g.depthFar)),U.near=T.near=R.near=ne,U.far=T.far=R.far=te,z===U.near&&N===U.far||(r.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,N=U.far),R.layers.mask=2|Z.layers.mask,T.layers.mask=4|Z.layers.mask,U.layers.mask=R.layers.mask|T.layers.mask;let ue=Z.parent,ce=U.cameras;ae(U,ue);for(let E=0;E<ce.length;E++)ae(ce[E],ue);ce.length===2?(function(E,w,B){V.setFromMatrixPosition(w.matrixWorld),se.setFromMatrixPosition(B.matrixWorld);let F=V.distanceTo(se),k=w.projectionMatrix.elements,H=B.projectionMatrix.elements,A=k[14]/(k[10]-1),O=k[14]/(k[10]+1),$=(k[9]+1)/k[5],le=(k[9]-1)/k[5],W=(k[8]-1)/k[0],re=(H[8]+1)/H[0],ie=A*W,he=A*re,be=F/(-W+re),_e=be*-W;if(w.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(_e),E.translateZ(be),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),k[10]===-1)E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let Te=A+be,ke=O+be,Ye=ie-_e,We=he+(F-_e),Ee=$*O/ke*Te,Qe=le*O/ke*Te;E.projectionMatrix.makePerspective(Ye,We,Ee,Qe,Te,ke),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(U,R,T):U.projectionMatrix.copy(R.projectionMatrix),(function(E,w,B){B===null?E.matrix.copy(w.matrixWorld):(E.matrix.copy(B.matrixWorld),E.matrix.invert(),E.matrix.multiply(w.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*Xc*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(Z,U,ue)},this.getCamera=function(){return U},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)};let de=null,fe=new Ip;fe.setAnimationLoop((function(Z,ne){if(h=ne.getViewerPose(c||a),f=ne,h!==null){let te=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ue=!1;te.length!==U.cameras.length&&(U.cameras.length=0,ue=!0);for(let E=0;E<te.length;E++){let w=te[E],B=null;if(p!==null)B=p.getViewport(w);else{let k=u.getViewSubImage(d,w);B=k.viewport,E===0&&(e.setRenderTargetTextures(_,k.colorTexture,d.ignoreDepthValues?void 0:k.depthStencilTexture),e.setRenderTarget(_))}let F=P[E];F===void 0&&(F=new Vt,F.layers.enable(E),F.viewport=new ut,P[E]=F),F.matrix.fromArray(w.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(w.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(B.x,B.y,B.width,B.height),E===0&&(U.matrix.copy(F.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ue===!0&&U.cameras.push(F)}let ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")){let E=u.getDepthInformation(te[0]);E&&E.isValid&&E.texture&&g.init(e,E,r.renderState)}}for(let te=0;te<v.length;te++){let ue=b[te],ce=v[te];ue!==null&&ce!==void 0&&ce.update(ue,ne,c||a)}de&&de(Z,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),f=null})),this.setAnimationLoop=function(Z){de=Z},this.dispose=function(){}}},ji=new Qt,P0=new Ue;function I0(n,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,ji.copy(l),ji.x*=-1,ji.y*=-1,ji.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),r.envMapRotation.value.setFromMatrix4(P0.makeRotationFromEuler(ji)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Pp(n)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function L0(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let y=f[m];if(typeof g=="number"||typeof g=="boolean"){if(y!==g)return f[m]=g,!0}else if(y.equals(g)===!1)return y.copy(g),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(m){let y=m.uniforms,_=0,v=16;for(let x=0,M=y.length;x<M;x++){let R=Array.isArray(y[x])?y[x]:[y[x]];for(let T=0,P=R.length;T<P;T++){let U=R[T],z=Array.isArray(U.value)?U.value:[U.value];for(let N=0,G=z.length;N<G;N++){let L=c(z[N]),X=_%v,V=X%L.boundary,se=X+V;_+=V,se!==0&&v-se<L.storage&&(_+=v-se),U.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=L.storage}}}let b=_%v;b>0&&(_+=v-b),m.__size=_,m.__cache={}})(u),p=(function(m){let y=(function(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=y;let _=n.createBuffer(),v=m.__size,b=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,v,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_})(u),r[u.id]=p,u.addEventListener("dispose",h));let f=d.program;i.updateUBOMapping(u,f);let g=e.render.frame;s[u.id]!==g&&((function(m){let y=r[m.id],_=m.uniforms,v=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,x=_.length;b<x;b++){let M=Array.isArray(_[b])?_[b]:[_[b]];for(let R=0,T=M.length;R<T;R++){let P=M[R];if(l(P,b,R,v)===!0){let U=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],N=0;for(let G=0;G<z.length;G++){let L=z[G],X=c(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,U+N,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,N),N+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);a=[],r={},s={}}}}var wo=class{constructor(e={}){let{canvas:t=Vm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),g=new Int32Array(4),m=null,y=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this.toneMapping=0,this.toneMappingExposure=1;let b=this,x=!1,M=0,R=0,T=null,P=-1,U=null,z=new ut,N=new ut,G=null,L=new Le(0),X=0,V=t.width,se=t.height,ae=1,de=null,fe=null,Z=new ut(0,0,V,se),ne=new ut(0,0,V,se),te=!1,ue=new qr,ce=!1,E=!1,w=new Ue,B=new Ue,F=new I,k=new ut,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},A=!1;function O(){return T===null?ae:1}let $,le,W,re,ie,he,be,_e,Te,ke,Ye,We,Ee,Qe,st,ft,Se,Xe,it,vr,wa,pn,Cn,Di,j=i;function _s(C,q){return t.getContext(C,q)}try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Nu,!1),t.addEventListener("webglcontextrestored",Ou,!1),t.addEventListener("webglcontextcreationerror",Bu,!1),j===null){let q="webgl2";if(j=_s(q,C),j===null)throw _s(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function Du(){$=new pg(j),$.init(),pn=new C0(j,$),le=new cg(j,$,e,pn),W=new E0(j,$),le.reverseDepthBuffer&&d&&W.buffers.depth.setReversed(!0),re=new gg(j),ie=new g0,he=new A0(j,$,W,ie,le,pn,re),be=new ug(b),_e=new dg(b),Te=new rg(j),Cn=new og(j,Te),ke=new fg(j,Te,re,Cn),Ye=new yg(j,ke,Te,re),it=new vg(j,le,he),ft=new hg(ie),We=new m0(b,be,_e,$,le,Cn,ft),Ee=new I0(b,ie),Qe=new y0,st=new S0($),Xe=new ag(b,be,_e,W,Ye,p,l),Se=new w0(b,Ye,le),Di=new L0(j,re,le,W),vr=new lg(j,$,re),wa=new mg(j,$,re),re.programs=We.programs,b.capabilities=le,b.extensions=$,b.properties=ie,b.renderLists=Qe,b.shadowMap=Se,b.state=W,b.info=re}Du();let St=new lh(b,j);function Nu(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Ou(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let C=re.autoReset,q=Se.enabled,J=Se.autoUpdate,oe=Se.needsUpdate,Y=Se.type;Du(),re.autoReset=C,Se.enabled=q,Se.autoUpdate=J,Se.needsUpdate=oe,Se.type=Y}function Bu(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Fu(C){let q=C.target;q.removeEventListener("dispose",Fu),(function(J){(function(oe){let Y=ie.get(oe).programs;Y!==void 0&&(Y.forEach((function(me){We.releaseProgram(me)})),oe.isShaderMaterial&&We.releaseShaderCache(oe))})(J),ie.remove(J)})(q)}function zu(C,q,J){C.transparent===!0&&C.side===2&&C.forceSinglePass===!1?(C.side=1,C.needsUpdate=!0,Ea(C,q,J),C.side=0,C.needsUpdate=!0,Ea(C,q,J),C.side=2):Ea(C,q,J)}this.xr=St,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let C=$.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=$.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(C){C!==void 0&&(ae=C,this.setSize(V,se,!1))},this.getSize=function(C){return C.set(V,se)},this.setSize=function(C,q,J=!0){St.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(V=C,se=q,t.width=Math.floor(C*ae),t.height=Math.floor(q*ae),J===!0&&(t.style.width=C+"px",t.style.height=q+"px"),this.setViewport(0,0,C,q))},this.getDrawingBufferSize=function(C){return C.set(V*ae,se*ae).floor()},this.setDrawingBufferSize=function(C,q,J){V=C,se=q,ae=J,t.width=Math.floor(C*J),t.height=Math.floor(q*J),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(z)},this.getViewport=function(C){return C.copy(Z)},this.setViewport=function(C,q,J,oe){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,q,J,oe),W.viewport(z.copy(Z).multiplyScalar(ae).round())},this.getScissor=function(C){return C.copy(ne)},this.setScissor=function(C,q,J,oe){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,q,J,oe),W.scissor(N.copy(ne).multiplyScalar(ae).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){W.setScissorTest(te=C)},this.setOpaqueSort=function(C){de=C},this.setTransparentSort=function(C){fe=C},this.getClearColor=function(C){return C.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(C=!0,q=!0,J=!0){let oe=0;if(C){let Y=!1;if(T!==null){let me=T.texture.format;Y=me===Xh||me===$h||me===Wh}if(Y){let me=T.texture.type,xe=me===bi||me===Ji||me===zs||me===Gr||me===Hh||me===Vh,we=Xe.getClearColor(),Ce=Xe.getClearAlpha(),Oe=we.r,Fe=we.g,Re=we.b;xe?(f[0]=Oe,f[1]=Fe,f[2]=Re,f[3]=Ce,j.clearBufferuiv(j.COLOR,0,f)):(g[0]=Oe,g[1]=Fe,g[2]=Re,g[3]=Ce,j.clearBufferiv(j.COLOR,0,g))}else oe|=j.COLOR_BUFFER_BIT}q&&(oe|=j.DEPTH_BUFFER_BIT),J&&(oe|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Nu,!1),t.removeEventListener("webglcontextrestored",Ou,!1),t.removeEventListener("webglcontextcreationerror",Bu,!1),Qe.dispose(),st.dispose(),ie.dispose(),be.dispose(),_e.dispose(),Ye.dispose(),Cn.dispose(),Di.dispose(),We.dispose(),St.dispose(),St.removeEventListener("sessionstart",Hu),St.removeEventListener("sessionend",Vu),Ni.stop()},this.renderBufferDirect=function(C,q,J,oe,Y,me){q===null&&(q=H);let xe=Y.isMesh&&Y.matrixWorld.determinant()<0,we=(function(qe,Ft,Rt,Ge,Ne){Ft.isScene!==!0&&(Ft=H),he.resetTextureUnits();let fn=Ft.fog,_l=Ge.isMeshStandardMaterial?Ft.environment:null,bs=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:es,yr=(Ge.isMeshStandardMaterial?_e:be).get(Ge.envMap||_l),bl=Ge.vertexColors===!0&&!!Rt.attributes.color&&Rt.attributes.color.itemSize===4,xl=!!Rt.attributes.tangent&&(!!Ge.normalMap||Ge.anisotropy>0),Ml=!!Rt.morphAttributes.position,oi=!!Rt.morphAttributes.normal,Hf=!!Rt.morphAttributes.color,qu=0;Ge.toneMapped&&(T!==null&&T.isXRRenderTarget!==!0||(qu=b.toneMapping));let Yu=Rt.morphAttributes.position||Rt.morphAttributes.normal||Rt.morphAttributes.color,Vf=Yu!==void 0?Yu.length:0,je=ie.get(Ge),Gf=y.state.lights;if(ce===!0&&(E===!0||qe!==U)){let rn=qe===U&&Ge.id===P;ft.setState(Ge,qe,rn)}let mn=!1;Ge.version===je.__version?je.needsLights&&je.lightsStateVersion!==Gf.state.version||je.outputColorSpace!==bs||Ne.isBatchedMesh&&je.batching===!1?mn=!0:Ne.isBatchedMesh||je.batching!==!0?Ne.isBatchedMesh&&je.batchingColor===!0&&Ne.colorTexture===null||Ne.isBatchedMesh&&je.batchingColor===!1&&Ne.colorTexture!==null||Ne.isInstancedMesh&&je.instancing===!1?mn=!0:Ne.isInstancedMesh||je.instancing!==!0?Ne.isSkinnedMesh&&je.skinning===!1?mn=!0:Ne.isSkinnedMesh||je.skinning!==!0?Ne.isInstancedMesh&&je.instancingColor===!0&&Ne.instanceColor===null||Ne.isInstancedMesh&&je.instancingColor===!1&&Ne.instanceColor!==null||Ne.isInstancedMesh&&je.instancingMorph===!0&&Ne.morphTexture===null||Ne.isInstancedMesh&&je.instancingMorph===!1&&Ne.morphTexture!==null||je.envMap!==yr||Ge.fog===!0&&je.fog!==fn?mn=!0:je.numClippingPlanes===void 0||je.numClippingPlanes===ft.numPlanes&&je.numIntersection===ft.numIntersection?(je.vertexAlphas!==bl||je.vertexTangents!==xl||je.morphTargets!==Ml||je.morphNormals!==oi||je.morphColors!==Hf||je.toneMapping!==qu||je.morphTargetsCount!==Vf)&&(mn=!0):mn=!0:mn=!0:mn=!0:mn=!0:(mn=!0,je.__version=Ge.version);let Oi=je.currentProgram;mn===!0&&(Oi=Ea(Ge,Ft,Ne));let Ku=!1,xs=!1,Sl=!1,vt=Oi.getUniforms(),li=je.uniforms;if(W.useProgram(Oi.program)&&(Ku=!0,xs=!0,Sl=!0),Ge.id!==P&&(P=Ge.id,xs=!0),Ku||U!==qe){W.buffers.depth.getReversed()?(w.copy(qe.projectionMatrix),(function(Bi){let ct=Bi.elements;ct[2]=.5*ct[2]+.5*ct[3],ct[6]=.5*ct[6]+.5*ct[7],ct[10]=.5*ct[10]+.5*ct[11],ct[14]=.5*ct[14]+.5*ct[15]})(w),(function(Bi){let ct=Bi.elements;ct[11]===-1?(ct[10]=-ct[10]-1,ct[14]=-ct[14]):(ct[10]=-ct[10],ct[14]=1-ct[14])})(w),vt.setValue(j,"projectionMatrix",w)):vt.setValue(j,"projectionMatrix",qe.projectionMatrix),vt.setValue(j,"viewMatrix",qe.matrixWorldInverse);let rn=vt.map.cameraPosition;rn!==void 0&&rn.setValue(j,F.setFromMatrixPosition(qe.matrixWorld)),le.logarithmicDepthBuffer&&vt.setValue(j,"logDepthBufFC",2/(Math.log(qe.far+1)/Math.LN2)),(Ge.isMeshPhongMaterial||Ge.isMeshToonMaterial||Ge.isMeshLambertMaterial||Ge.isMeshBasicMaterial||Ge.isMeshStandardMaterial||Ge.isShaderMaterial)&&vt.setValue(j,"isOrthographic",qe.isOrthographicCamera===!0),U!==qe&&(U=qe,xs=!0,Sl=!0)}if(Ne.isSkinnedMesh){vt.setOptional(j,Ne,"bindMatrix"),vt.setOptional(j,Ne,"bindMatrixInverse");let rn=Ne.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),vt.setValue(j,"boneTexture",rn.boneTexture,he))}Ne.isBatchedMesh&&(vt.setOptional(j,Ne,"batchingTexture"),vt.setValue(j,"batchingTexture",Ne._matricesTexture,he),vt.setOptional(j,Ne,"batchingIdTexture"),vt.setValue(j,"batchingIdTexture",Ne._indirectTexture,he),vt.setOptional(j,Ne,"batchingColorTexture"),Ne._colorsTexture!==null&&vt.setValue(j,"batchingColorTexture",Ne._colorsTexture,he));let wl=Rt.morphAttributes;wl.position===void 0&&wl.normal===void 0&&wl.color===void 0||it.update(Ne,Rt,Oi),(xs||je.receiveShadow!==Ne.receiveShadow)&&(je.receiveShadow=Ne.receiveShadow,vt.setValue(j,"receiveShadow",Ne.receiveShadow)),Ge.isMeshGouraudMaterial&&Ge.envMap!==null&&(li.envMap.value=yr,li.flipEnvMap.value=yr.isCubeTexture&&yr.isRenderTargetTexture===!1?-1:1),Ge.isMeshStandardMaterial&&Ge.envMap===null&&Ft.environment!==null&&(li.envMapIntensity.value=Ft.environmentIntensity),xs&&(vt.setValue(j,"toneMappingExposure",b.toneMappingExposure),je.needsLights&&(gn=Sl,(Rn=li).ambientLightColor.needsUpdate=gn,Rn.lightProbe.needsUpdate=gn,Rn.directionalLights.needsUpdate=gn,Rn.directionalLightShadows.needsUpdate=gn,Rn.pointLights.needsUpdate=gn,Rn.pointLightShadows.needsUpdate=gn,Rn.spotLights.needsUpdate=gn,Rn.spotLightShadows.needsUpdate=gn,Rn.rectAreaLights.needsUpdate=gn,Rn.hemisphereLights.needsUpdate=gn),fn&&Ge.fog===!0&&Ee.refreshFogUniforms(li,fn),Ee.refreshMaterialUniforms(li,Ge,ae,se,y.state.transmissionRenderTarget[qe.id]),zr.upload(j,Xu(je),li,he));var Rn,gn;if(Ge.isShaderMaterial&&Ge.uniformsNeedUpdate===!0&&(zr.upload(j,Xu(je),li,he),Ge.uniformsNeedUpdate=!1),Ge.isSpriteMaterial&&vt.setValue(j,"center",Ne.center),vt.setValue(j,"modelViewMatrix",Ne.modelViewMatrix),vt.setValue(j,"normalMatrix",Ne.normalMatrix),vt.setValue(j,"modelMatrix",Ne.matrixWorld),Ge.isShaderMaterial||Ge.isRawShaderMaterial){let rn=Ge.uniformsGroups;for(let Bi=0,ct=rn.length;Bi<ct;Bi++){let Zu=rn[Bi];Di.update(Zu,Oi),Di.bind(Zu,Oi)}}return Oi})(C,q,J,oe,Y);W.setMaterial(oe,xe);let Ce=J.index,Oe=1;if(oe.wireframe===!0){if(Ce=ke.getWireframeAttribute(J),Ce===void 0)return;Oe=2}let Fe=J.drawRange,Re=J.attributes.position,$e=Fe.start*Oe,gt=(Fe.start+Fe.count)*Oe;me!==null&&($e=Math.max($e,me.start*Oe),gt=Math.min(gt,(me.start+me.count)*Oe)),Ce!==null?($e=Math.max($e,0),gt=Math.min(gt,Ce.count)):Re!=null&&($e=Math.max($e,0),gt=Math.min(gt,Re.count));let at=gt-$e;if(at<0||at===1/0)return;let bt;Cn.setup(Y,oe,we,J,Ce);let lt=vr;if(Ce!==null&&(bt=Te.get(Ce),lt=wa,lt.setIndex(bt)),Y.isMesh)oe.wireframe===!0?(W.setLineWidth(oe.wireframeLinewidth*O()),lt.setMode(j.LINES)):lt.setMode(j.TRIANGLES);else if(Y.isLine){let qe=oe.linewidth;qe===void 0&&(qe=1),W.setLineWidth(qe*O()),Y.isLineSegments?lt.setMode(j.LINES):Y.isLineLoop?lt.setMode(j.LINE_LOOP):lt.setMode(j.LINE_STRIP)}else Y.isPoints?lt.setMode(j.POINTS):Y.isSprite&&lt.setMode(j.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)lt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if($.get("WEBGL_multi_draw"))lt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let qe=Y._multiDrawStarts,Ft=Y._multiDrawCounts,Rt=Y._multiDrawCount,Ge=Ce?Te.get(Ce).bytesPerElement:1,Ne=ie.get(oe).currentProgram.getUniforms();for(let fn=0;fn<Rt;fn++)Ne.setValue(j,"_gl_DrawID",fn),lt.render(qe[fn]/Ge,Ft[fn])}else if(Y.isInstancedMesh)lt.renderInstances($e,at,Y.count);else if(J.isInstancedBufferGeometry){let qe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ft=Math.min(J.instanceCount,qe);lt.renderInstances($e,at,Ft)}else lt.render($e,at)},this.compile=function(C,q,J=null){J===null&&(J=C),y=st.get(J),y.init(q),v.push(y),J.traverseVisible((function(Y){Y.isLight&&Y.layers.test(q.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))})),C!==J&&C.traverseVisible((function(Y){Y.isLight&&Y.layers.test(q.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))})),y.setupLights();let oe=new Set;return C.traverse((function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let me=Y.material;if(me)if(Array.isArray(me))for(let xe=0;xe<me.length;xe++){let we=me[xe];zu(we,J,Y),oe.add(we)}else zu(me,J,Y),oe.add(me)})),v.pop(),y=null,oe},this.compileAsync=function(C,q,J=null){let oe=this.compile(C,q,J);return new Promise((Y=>{function me(){oe.forEach((function(xe){ie.get(xe).currentProgram.isReady()&&oe.delete(xe)})),oe.size!==0?setTimeout(me,10):Y(C)}$.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)}))};let vl=null;function Hu(){Ni.stop()}function Vu(){Ni.start()}let Ni=new Ip;function yl(C,q,J,oe){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ue.intersectsSprite(C)){oe&&k.setFromMatrixPosition(C.matrixWorld).applyMatrix4(B);let me=Ye.update(C),xe=C.material;xe.visible&&m.push(C,me,xe,J,k.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ue.intersectsObject(C))){let me=Ye.update(C),xe=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),k.copy(C.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),k.copy(me.boundingSphere.center)),k.applyMatrix4(C.matrixWorld).applyMatrix4(B)),Array.isArray(xe)){let we=me.groups;for(let Ce=0,Oe=we.length;Ce<Oe;Ce++){let Fe=we[Ce],Re=xe[Fe.materialIndex];Re&&Re.visible&&m.push(C,me,Re,J,k.z,Fe)}}else xe.visible&&m.push(C,me,xe,J,k.z,null)}}let Y=C.children;for(let me=0,xe=Y.length;me<xe;me++)yl(Y[me],q,J,oe)}function Gu(C,q,J,oe){let Y=C.opaque,me=C.transmissive,xe=C.transparent;y.setupLightsView(J),ce===!0&&ft.setGlobalState(b.clippingPlanes,J),oe&&W.viewport(z.copy(oe)),Y.length>0&&Ta(Y,q,J),me.length>0&&Ta(me,q,J),xe.length>0&&Ta(xe,q,J),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Wu(C,q,J,oe){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[oe.id]===void 0&&(y.state.transmissionRenderTarget[oe.id]=new ti(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Qs:bi,minFilter:Or,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let Y=y.state.transmissionRenderTarget[oe.id],me=oe.viewport||z;Y.setSize(me.z,me.w);let xe=b.getRenderTarget();b.setRenderTarget(Y),b.getClearColor(L),X=b.getClearAlpha(),X<1&&b.setClearColor(16777215,.5),b.clear(),A&&Xe.render(J);let we=b.toneMapping;b.toneMapping=0;let Ce=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),y.setupLightsView(oe),ce===!0&&ft.setGlobalState(b.clippingPlanes,oe),Ta(C,J,oe),he.updateMultisampleRenderTarget(Y),he.updateRenderTargetMipmap(Y),$.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Fe=0,Re=q.length;Fe<Re;Fe++){let $e=q[Fe],gt=$e.object,at=$e.geometry,bt=$e.material,lt=$e.group;if(bt.side===2&&gt.layers.test(oe.layers)){let qe=bt.side;bt.side=1,bt.needsUpdate=!0,$u(gt,J,oe,at,bt,lt),bt.side=qe,bt.needsUpdate=!0,Oe=!0}}Oe===!0&&(he.updateMultisampleRenderTarget(Y),he.updateRenderTargetMipmap(Y))}b.setRenderTarget(xe),b.setClearColor(L,X),Ce!==void 0&&(oe.viewport=Ce),b.toneMapping=we}function Ta(C,q,J){let oe=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,me=C.length;Y<me;Y++){let xe=C[Y],we=xe.object,Ce=xe.geometry,Oe=oe===null?xe.material:oe,Fe=xe.group;we.layers.test(J.layers)&&$u(we,q,J,Ce,Oe,Fe)}}function $u(C,q,J,oe,Y,me){C.onBeforeRender(b,q,J,oe,Y,me),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(b,q,J,oe,C,me),Y.transparent===!0&&Y.side===2&&Y.forceSinglePass===!1?(Y.side=1,Y.needsUpdate=!0,b.renderBufferDirect(J,q,oe,Y,C,me),Y.side=0,Y.needsUpdate=!0,b.renderBufferDirect(J,q,oe,Y,C,me),Y.side=2):b.renderBufferDirect(J,q,oe,Y,C,me),C.onAfterRender(b,q,J,oe,Y,me)}function Ea(C,q,J){q.isScene!==!0&&(q=H);let oe=ie.get(C),Y=y.state.lights,me=y.state.shadowsArray,xe=Y.state.version,we=We.getParameters(C,Y.state,me,q,J),Ce=We.getProgramCacheKey(we),Oe=oe.programs;oe.environment=C.isMeshStandardMaterial?q.environment:null,oe.fog=q.fog,oe.envMap=(C.isMeshStandardMaterial?_e:be).get(C.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,Oe===void 0&&(C.addEventListener("dispose",Fu),Oe=new Map,oe.programs=Oe);let Fe=Oe.get(Ce);if(Fe!==void 0){if(oe.currentProgram===Fe&&oe.lightsStateVersion===xe)return ju(C,we),Fe}else we.uniforms=We.getUniforms(C),C.onBeforeCompile(we,b),Fe=We.acquireProgram(we,Ce),Oe.set(Ce,Fe),oe.uniforms=we.uniforms;let Re=oe.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Re.clippingPlanes=ft.uniform),ju(C,we),oe.needsLights=(function($e){return $e.isMeshLambertMaterial||$e.isMeshToonMaterial||$e.isMeshPhongMaterial||$e.isMeshStandardMaterial||$e.isShadowMaterial||$e.isShaderMaterial&&$e.lights===!0})(C),oe.lightsStateVersion=xe,oe.needsLights&&(Re.ambientLightColor.value=Y.state.ambient,Re.lightProbe.value=Y.state.probe,Re.directionalLights.value=Y.state.directional,Re.directionalLightShadows.value=Y.state.directionalShadow,Re.spotLights.value=Y.state.spot,Re.spotLightShadows.value=Y.state.spotShadow,Re.rectAreaLights.value=Y.state.rectArea,Re.ltc_1.value=Y.state.rectAreaLTC1,Re.ltc_2.value=Y.state.rectAreaLTC2,Re.pointLights.value=Y.state.point,Re.pointLightShadows.value=Y.state.pointShadow,Re.hemisphereLights.value=Y.state.hemi,Re.directionalShadowMap.value=Y.state.directionalShadowMap,Re.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Re.spotShadowMap.value=Y.state.spotShadowMap,Re.spotLightMatrix.value=Y.state.spotLightMatrix,Re.spotLightMap.value=Y.state.spotLightMap,Re.pointShadowMap.value=Y.state.pointShadowMap,Re.pointShadowMatrix.value=Y.state.pointShadowMatrix),oe.currentProgram=Fe,oe.uniformsList=null,Fe}function Xu(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=zr.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function ju(C,q){let J=ie.get(C);J.outputColorSpace=q.outputColorSpace,J.batching=q.batching,J.batchingColor=q.batchingColor,J.instancing=q.instancing,J.instancingColor=q.instancingColor,J.instancingMorph=q.instancingMorph,J.skinning=q.skinning,J.morphTargets=q.morphTargets,J.morphNormals=q.morphNormals,J.morphColors=q.morphColors,J.morphTargetsCount=q.morphTargetsCount,J.numClippingPlanes=q.numClippingPlanes,J.numIntersection=q.numClipIntersection,J.vertexAlphas=q.vertexAlphas,J.vertexTangents=q.vertexTangents,J.toneMapping=q.toneMapping}Ni.setAnimationLoop((function(C){vl&&vl(C)})),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(C){vl=C,St.setAnimationLoop(C),C===null?Ni.stop():Ni.start()},St.addEventListener("sessionstart",Hu),St.addEventListener("sessionend",Vu),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(x===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(q),q=St.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,q,T),y=st.get(C,v.length),y.init(q),v.push(y),B.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ue.setFromProjectionMatrix(B),E=this.localClippingEnabled,ce=ft.init(this.clippingPlanes,E),m=Qe.get(C,_.length),m.init(),_.push(m),St.enabled===!0&&St.isPresenting===!0){let me=b.xr.getDepthSensingMesh();me!==null&&yl(me,q,-1/0,b.sortObjects)}yl(C,q,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(de,fe),A=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,A&&Xe.addToRenderList(m,C),this.info.render.frame++,ce===!0&&ft.beginShadows();let J=y.state.shadowsArray;Se.render(J,C,q),ce===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=m.opaque,Y=m.transmissive;if(y.setupLights(),q.isArrayCamera){let me=q.cameras;if(Y.length>0)for(let xe=0,we=me.length;xe<we;xe++)Wu(oe,Y,C,me[xe]);A&&Xe.render(C);for(let xe=0,we=me.length;xe<we;xe++){let Ce=me[xe];Gu(m,C,Ce,Ce.viewport)}}else Y.length>0&&Wu(oe,Y,C,q),A&&Xe.render(C),Gu(m,C,q);T!==null&&(he.updateMultisampleRenderTarget(T),he.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(b,C,q),Cn.resetDefaultState(),P=-1,U=null,v.pop(),v.length>0?(y=v[v.length-1],ce===!0&&ft.setGlobalState(b.clippingPlanes,y.state.camera)):y=null,_.pop(),m=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,q,J){ie.get(C.texture).__webglTexture=q,ie.get(C.depthTexture).__webglTexture=J;let oe=ie.get(C);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=J===void 0,oe.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,q){let J=ie.get(C);J.__webglFramebuffer=q,J.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,J=0){T=C,M=q,R=J;let oe=!0,Y=null,me=!1,xe=!1;if(C){let we=ie.get(C);if(we.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(j.FRAMEBUFFER,null),oe=!1;else if(we.__webglFramebuffer===void 0)he.setupRenderTarget(C);else if(we.__hasExternalTextures)he.rebindTextures(C,ie.get(C.texture).__webglTexture,ie.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Fe=C.depthTexture;if(we.__boundDepthTexture!==Fe){if(Fe!==null&&ie.has(Fe)&&(C.width!==Fe.image.width||C.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(C)}}let Ce=C.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(xe=!0);let Oe=ie.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Y=Array.isArray(Oe[q])?Oe[q][J]:Oe[q],me=!0):Y=C.samples>0&&he.useMultisampledRTT(C)===!1?ie.get(C).__webglMultisampledFramebuffer:Array.isArray(Oe)?Oe[J]:Oe,z.copy(C.viewport),N.copy(C.scissor),G=C.scissorTest}else z.copy(Z).multiplyScalar(ae).floor(),N.copy(ne).multiplyScalar(ae).floor(),G=te;if(W.bindFramebuffer(j.FRAMEBUFFER,Y)&&oe&&W.drawBuffers(C,Y),W.viewport(z),W.scissor(N),W.setScissorTest(G),me){let we=ie.get(C.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+q,we.__webglTexture,J)}else if(xe){let we=ie.get(C.texture),Ce=q||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,we.__webglTexture,J||0,Ce)}P=-1},this.readRenderTargetPixels=function(C,q,J,oe,Y,me,xe){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){W.bindFramebuffer(j.FRAMEBUFFER,we);try{let Ce=C.texture,Oe=Ce.format,Fe=Ce.type;if(!le.textureFormatReadable(Oe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Fe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");q>=0&&q<=C.width-oe&&J>=0&&J<=C.height-Y&&j.readPixels(q,J,oe,Y,pn.convert(Oe),pn.convert(Fe),me)}finally{let Ce=T!==null?ie.get(T).__webglFramebuffer:null;W.bindFramebuffer(j.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(C,q,J,oe,Y,me,xe){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){let Ce=C.texture,Oe=Ce.format,Fe=Ce.type;if(!le.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=C.width-oe&&J>=0&&J<=C.height-Y){W.bindFramebuffer(j.FRAMEBUFFER,we);let Re=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Re),j.bufferData(j.PIXEL_PACK_BUFFER,me.byteLength,j.STREAM_READ),j.readPixels(q,J,oe,Y,pn.convert(Oe),pn.convert(Fe),0);let $e=T!==null?ie.get(T).__webglFramebuffer:null;W.bindFramebuffer(j.FRAMEBUFFER,$e);let gt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await(function(at,bt,lt){return new Promise((function(qe,Ft){setTimeout((function Rt(){switch(at.clientWaitSync(bt,at.SYNC_FLUSH_COMMANDS_BIT,0)){case at.WAIT_FAILED:Ft();break;case at.TIMEOUT_EXPIRED:setTimeout(Rt,lt);break;default:qe()}}),lt)}))})(j,gt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Re),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,me),j.deleteBuffer(Re),j.deleteSync(gt),me}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,q=null,J=0){C.isTexture!==!0&&(Ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1]);let oe=Math.pow(2,-J),Y=Math.floor(C.image.width*oe),me=Math.floor(C.image.height*oe),xe=q!==null?q.x:0,we=q!==null?q.y:0;he.setTexture2D(C,0),j.copyTexSubImage2D(j.TEXTURE_2D,J,0,0,xe,we,Y,me),W.unbindTexture()},this.copyTextureToTexture=function(C,q,J=null,oe=null,Y=0){let me,xe,we,Ce,Oe,Fe,Re,$e,gt;C.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,C=arguments[1],q=arguments[2],Y=arguments[3]||0,J=null);let at=C.isCompressedTexture?C.mipmaps[Y]:C.image;J!==null?(me=J.max.x-J.min.x,xe=J.max.y-J.min.y,we=J.isBox3?J.max.z-J.min.z:1,Ce=J.min.x,Oe=J.min.y,Fe=J.isBox3?J.min.z:0):(me=at.width,xe=at.height,we=at.depth||1,Ce=0,Oe=0,Fe=0),oe!==null?(Re=oe.x,$e=oe.y,gt=oe.z):(Re=0,$e=0,gt=0);let bt=pn.convert(q.format),lt=pn.convert(q.type),qe;q.isData3DTexture?(he.setTexture3D(q,0),qe=j.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(he.setTexture2DArray(q,0),qe=j.TEXTURE_2D_ARRAY):(he.setTexture2D(q,0),qe=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,q.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,q.unpackAlignment);let Ft=j.getParameter(j.UNPACK_ROW_LENGTH),Rt=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Ge=j.getParameter(j.UNPACK_SKIP_PIXELS),Ne=j.getParameter(j.UNPACK_SKIP_ROWS),fn=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,at.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,at.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Ce),j.pixelStorei(j.UNPACK_SKIP_ROWS,Oe),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Fe);let _l=C.isDataArrayTexture||C.isData3DTexture,bs=q.isDataArrayTexture||q.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let yr=ie.get(C),bl=ie.get(q),xl=ie.get(yr.__renderTarget),Ml=ie.get(bl.__renderTarget);W.bindFramebuffer(j.READ_FRAMEBUFFER,xl.__webglFramebuffer),W.bindFramebuffer(j.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let oi=0;oi<we;oi++)_l&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ie.get(C).__webglTexture,Y,Fe+oi),C.isDepthTexture?(bs&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ie.get(q).__webglTexture,Y,gt+oi),j.blitFramebuffer(Ce,Oe,me,xe,Re,$e,me,xe,j.DEPTH_BUFFER_BIT,j.NEAREST)):bs?j.copyTexSubImage3D(qe,Y,Re,$e,gt+oi,Ce,Oe,me,xe):j.copyTexSubImage2D(qe,Y,Re,$e,gt+oi,Ce,Oe,me,xe);W.bindFramebuffer(j.READ_FRAMEBUFFER,null),W.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else bs?C.isDataTexture||C.isData3DTexture?j.texSubImage3D(qe,Y,Re,$e,gt,me,xe,we,bt,lt,at.data):q.isCompressedArrayTexture?j.compressedTexSubImage3D(qe,Y,Re,$e,gt,me,xe,we,bt,at.data):j.texSubImage3D(qe,Y,Re,$e,gt,me,xe,we,bt,lt,at):C.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Y,Re,$e,me,xe,bt,lt,at.data):C.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Y,Re,$e,at.width,at.height,bt,at.data):j.texSubImage2D(j.TEXTURE_2D,Y,Re,$e,me,xe,bt,lt,at);j.pixelStorei(j.UNPACK_ROW_LENGTH,Ft),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Rt),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Ge),j.pixelStorei(j.UNPACK_SKIP_ROWS,Ne),j.pixelStorei(j.UNPACK_SKIP_IMAGES,fn),Y===0&&q.generateMipmaps&&j.generateMipmap(qe),W.unbindTexture()},this.copyTextureToTexture3D=function(C,q,J=null,oe=null,Y=0){return C.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,oe=arguments[1]||null,C=arguments[2],q=arguments[3],Y=arguments[4]||0),Ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,q,J,oe,Y)},this.initRenderTarget=function(C){ie.get(C).__webglFramebuffer===void 0&&he.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?he.setTextureCube(C,0):C.isData3DTexture?he.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?he.setTexture2DArray(C,0):he.setTexture2D(C,0),W.unbindTexture()},this.resetState=function(){M=0,R=0,T=null,W.reset(),Cn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $r}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var Ws=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qt,this.environmentIntensity=1,this.environmentRotation=new Qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var qy=new I;var Yy=new I,Ky=new I,Zy=new I,Jy=new pe,Qy=new pe,e_=new Ue,t_=new I,n_=new I,i_=new I,r_=new pe,s_=new pe,a_=new pe;var o_=new I,l_=new I;var c_=new I,h_=new ut,u_=new ut,d_=new I,p_=new Ue,f_=new I,m_=new wn,g_=new Ue,v_=new Qi;var $s=class extends jt{constructor(e=null,t=1,i=1,r,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},y_=new Ue,__=new Ue;var To=class extends Jt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dr=new Ue,ip=new Ue,Za=[],rp=new Sn,U0=new Ue,Ls=new Je,Us=new wn,Kr=class extends Je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new To(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,U0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),rp.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(rp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),Us.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(i),e.ray.intersectsSphere(Us)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Dr),ip.multiplyMatrices(i,Dr),Ls.matrixWorld=ip,Ls.raycast(e,Za);for(let a=0,o=Za.length;a<o;a++){let l=Za[a];l.instanceId=s,l.object=this,t.push(l)}Za.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new To(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new $s(new Float32Array(r*this.count),r,this.count,Gh,Un));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ch=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},b_=new Ue,x_=new Le(1,1,1),M_=new qr,S_=new Sn,w_=new wn,T_=new I,E_=new I,A_=new I,C_=new ch,R_=new Je;var er=class extends ni{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eo=new I,Ao=new I,sp=new Ue,ks=new Qi,Ja=new wn,ac=new I,ap=new I,tr=class extends Nt{constructor(e=new nt,t=new er){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Eo.fromBufferAttribute(t,r-1),Ao.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Eo.distanceTo(Ao);e.setAttribute("lineDistance",new Ie(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(r),Ja.radius+=s,e.ray.intersectsSphere(Ja)===!1)return;sp.copy(r).invert(),ks.copy(e.ray).applyMatrix4(sp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let f=d,g=p-1;f<g;f+=c){let m=h.getX(f),y=h.getX(f+1),_=Qa(this,e,ks,l,m,y);_&&t.push(_)}if(this.isLineLoop){let f=h.getX(p-1),g=h.getX(d),m=Qa(this,e,ks,l,f,g);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,g=p-1;f<g;f+=c){let m=Qa(this,e,ks,l,f,f+1);m&&t.push(m)}if(this.isLineLoop){let f=Qa(this,e,ks,l,p-1,d);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qa(n,e,t,i,r,s){let a=n.geometry.attributes.position;if(Eo.fromBufferAttribute(a,r),Ao.fromBufferAttribute(a,s),t.distanceSqToSegment(Eo,Ao,ac,ap)>i)return;ac.applyMatrix4(n.matrixWorld);let o=e.ray.origin.distanceTo(ac);return o<e.near||o>e.far?void 0:{distance:o,point:ap.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var P_=new I,I_=new I;var L_=new Ue,U_=new Qi,k_=new wn,D_=new I;var Co=class extends jt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===a)return r/(s-1);let h=i[r];return(r+(a-h)/(i[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new pe:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,r=[],s=[],a=[],o=new I,l=new Ue;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new I)}s[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(It(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(It(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xs=class extends ln{constructor(e=0,t=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let i=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hh=class extends Xs{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,r(a,o,d,p)},calc:function(s){let a=s*s;return n+e*s+t*a+i*(a*s)}}}var eo=new I,oc=new qh,lc=new qh,cc=new qh,Si=class extends ln{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(eo.subVectors(r[0],r[1]).add(r[0]),o=eo);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(eo.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=eo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),oc.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,g,m),lc.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,g,m),cc.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),lc.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),cc.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(oc.calc(h),lc.calc(h),cc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function op(n,e,t,i,r){let s=.5*(i-e),a=.5*(r-t),o=n*n;return(2*t-2*i+s+a)*(n*o)+(-3*t+3*i-2*s-a)*o+s*n+t}function Os(n,e,t,i){return(function(r,s){let a=1-r;return a*a*s})(n,e)+(function(r,s){return 2*(1-r)*r*s})(n,t)+(function(r,s){return r*r*s})(n,i)}function Bs(n,e,t,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(n,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(n,t)+(function(s,a){return 3*(1-s)*s*s*a})(n,i)+(function(s,a){return s*s*s*a})(n,r)}var Ro=class extends ln{constructor(e=new pe,t=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new pe){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Bs(e,r.x,s.x,a.x,o.x),Bs(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uh=class extends ln{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Bs(e,r.x,s.x,a.x,o.x),Bs(e,r.y,s.y,a.y,o.y),Bs(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Po=class extends ln{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dh=class extends ln{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends ln{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Os(e,r.x,s.x,a.x),Os(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends ln{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Os(e,r.x,s.x,a.x),Os(e,r.y,s.y,a.y),Os(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(op(o,l.x,c.x,h.x,u.x),op(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this}},ko=Object.freeze({__proto__:null,ArcCurve:hh,CatmullRomCurve3:Si,CubicBezierCurve:Ro,CubicBezierCurve3:uh,EllipseCurve:Xs,LineCurve:Po,LineCurve3:dh,QuadraticBezierCurve:Io,QuadraticBezierCurve3:Lo,SplineCurve:Uo}),ph=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new ko[r.type]().fromJSON(r))}return this}},js=class extends ph{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Po(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Io(this.currentPoint.clone(),new pe(e,t),new pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new Ro(this.currentPoint.clone(),new pe(e,t),new pe(i,r),new pe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Uo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new Xs(e,t,i,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Dn=class n extends nt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=It(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new I,d=new pe,p=new I,f=new I,g=new I,m=0,y=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,y=e[_+1].y-e[_].y,p.x=1*y,p.y=-m,p.z=0*y,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[_+1].x-e[_].x,y=e[_+1].y-e[_].y,p.x=1*y,p.y=-m,p.z=0*y,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let _=0;_<=t;_++){let v=i+_*h*r,b=Math.sin(v),x=Math.cos(v);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*b,u.y=e[M].y,u.z=e[M].x*x,a.push(u.x,u.y,u.z),d.x=_/t,d.y=M/(e.length-1),o.push(d.x,d.y);let R=l[3*M+0]*b,T=l[3*M+1],P=l[3*M+0]*x;c.push(R,T,P)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let b=v+_*e.length,x=b,M=b+e.length,R=b+e.length+1,T=b+1;s.push(x,M,T),s.push(R,T,M)}this.setIndex(s),this.setAttribute("position",new Ie(a,3)),this.setAttribute("uv",new Ie(o,2)),this.setAttribute("normal",new Ie(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},fh=class n extends Dn{constructor(e=1,t=1,i=4,r=8){let s=new js;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},mh=class n extends nt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new I,h=new pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(o,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zr=class n extends nt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,g=[],m=i/2,y=0;function _(v){let b=f,x=new pe,M=new I,R=0,T=v===!0?e:t,P=v===!0?1:-1;for(let z=1;z<=r;z++)u.push(0,m*P,0),d.push(0,P,0),p.push(.5,.5),f++;let U=f;for(let z=0;z<=r;z++){let N=z/r*l+o,G=Math.cos(N),L=Math.sin(N);M.x=T*L,M.y=m*P,M.z=T*G,u.push(M.x,M.y,M.z),d.push(0,P,0),x.x=.5*G+.5,x.y=.5*L*P+.5,p.push(x.x,x.y),f++}for(let z=0;z<r;z++){let N=b+z,G=U+z;v===!0?h.push(G,G+1,N):h.push(G+1,G,N),R+=3}c.addGroup(y,R,v===!0?1:2),y+=R}(function(){let v=new I,b=new I,x=0,M=(t-e)/i;for(let R=0;R<=s;R++){let T=[],P=R/s,U=P*(t-e)+e;for(let z=0;z<=r;z++){let N=z/r,G=N*l+o,L=Math.sin(G),X=Math.cos(G);b.x=U*L,b.y=-P*i+m,b.z=U*X,u.push(b.x,b.y,b.z),v.set(L,M,X).normalize(),d.push(v.x,v.y,v.z),p.push(N,1-P),T.push(f++)}g.push(T)}for(let R=0;R<r;R++)for(let T=0;T<s;T++){let P=g[T][R],U=g[T+1][R],z=g[T+1][R+1],N=g[T][R+1];(e>0||T!==0)&&(h.push(P,U,N),x+=3),(t>0||T!==s-1)&&(h.push(U,z,N),x+=3)}c.addGroup(y,x,0),y+=x})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qs=class n extends Zr{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nr=class n extends nt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];function o(d,p,f,g){let m=g+1,y=[];for(let _=0;_<=m;_++){y[_]=[];let v=d.clone().lerp(f,_/m),b=p.clone().lerp(f,_/m),x=m-_;for(let M=0;M<=x;M++)y[_][M]=M===0&&_===m?v:v.clone().lerp(b,M/x)}for(let _=0;_<m;_++)for(let v=0;v<2*(m-_)-1;v++){let b=Math.floor(v/2);v%2==0?(l(y[_][b+1]),l(y[_+1][b]),l(y[_][b])):(l(y[_][b+1]),l(y[_+1][b+1]),l(y[_+1][b]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,g){g<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new I,f=new I,g=new I;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],g),o(p,f,g,d)})(r),(function(d){let p=new I;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(i),(function(){let d=new I;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let g=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-m)}var p;(function(){let f=new I,g=new I,m=new I,y=new I,_=new pe,v=new pe,b=new pe;for(let x=0,M=0;x<s.length;x+=9,M+=6){f.set(s[x+0],s[x+1],s[x+2]),g.set(s[x+3],s[x+4],s[x+5]),m.set(s[x+6],s[x+7],s[x+8]),_.set(a[M+0],a[M+1]),v.set(a[M+2],a[M+3]),b.set(a[M+4],a[M+5]),y.copy(f).add(g).add(m).divideScalar(3);let R=u(y);h(_,M+0,f,R),h(v,M+2,g,R),h(b,M+4,m,R)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],y=a[f+4],_=Math.max(g,m,y),v=Math.min(g,m,y);_>.9&&v<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),y<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(s.slice(),3)),this.setAttribute("uv",new Ie(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},gh=class n extends nr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},to=new I,no=new I,hc=new I,io=new yi,vh=class extends nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(po*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:y}=io;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),y.fromBufferAttribute(o,c[2]),io.getNormal(hc),u[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let v=(_+1)%3,b=u[_],x=u[v],M=io[h[_]],R=io[h[v]],T=`${b}_${x}`,P=`${x}_${b}`;P in d&&d[P]?(hc.dot(d[P].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(R.x,R.y,R.z)),d[P]=null):T in d||(d[T]={index0:c[_],index1:c[v],normal:hc.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];to.fromBufferAttribute(o,g),no.fromBufferAttribute(o,m),p.push(to.x,to.y,to.z),p.push(no.x,no.y,no.z)}this.setAttribute("position",new Ie(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Do=class extends js{constructor(e){super(e),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new js().fromJSON(r))}return this}},k0=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=lp(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(i&&(s=(function(f,g,m,y){let _=[],v,b,x,M,R;for(v=0,b=g.length;v<b;v++)x=g[v]*y,M=v<b-1?g[v+1]*y:f.length,R=lp(f,x,M,y,!1),R===R.next&&(R.steiner=!0),_.push(V0(R));for(_.sort(F0),v=0;v<_.length;v++)m=z0(_[v],m);return m})(n,e,s,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let f=t;f<r;f+=t)u=n[f],d=n[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ys(s,a,t,o,l,p,0),a};function lp(n,e,t,i,r){let s,a;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(n,e,t,i)>0)for(s=e;s<t;s+=i)a=cp(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=cp(s,n[s],n[s+1],a);return a&&Wo(a,a.next)&&(Zs(a),a=a.next),a}function ir(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Wo(i,i.next)&&mt(i.prev,i,i.next)!==0)i=i.next;else{if(Zs(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Ys(n,e,t,i,r,s,a){if(!n)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=yh(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(g){let m,y,_,v,b,x,M,R,T=1;do{for(y=g,g=null,b=null,x=0;y;){for(x++,_=y,M=0,m=0;m<T&&(M++,_=_.nextZ,_);m++);for(R=T;M>0||R>0&&_;)M!==0&&(R===0||!_||y.z<=_.z)?(v=y,y=y.nextZ,M--):(v=_,_=_.nextZ,R--),b?b.nextZ=v:g=v,v.prevZ=b,b=v;y=_}b.nextZ=null,T*=2}while(x>1)})(f)})(n,i,r,s);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,s?N0(n,i,r,s):D0(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Zs(n),n=l.next,c=l.next;else if((n=l)===c){a?a===1?Ys(n=O0(ir(n),e,t),e,t,i,r,s,2):a===2&&B0(n,e,t,i,r,s):Ys(ir(n),e,t,i,r,s,1);break}}function D0(n){let e=n.prev,t=n,i=n.next;if(mt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Br(r,o,s,l,a,c,f.x,f.y)&&mt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function N0(n,e,t,i){let r=n.prev,s=n,a=n.next;if(mt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,y=yh(p,f,e,t,i),_=yh(g,m,e,t,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=y&&b&&b.z<=_;){if(v.x>=p&&v.x<=g&&v.y>=f&&v.y<=m&&v!==r&&v!==a&&Br(o,h,l,u,c,d,v.x,v.y)&&mt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=p&&b.x<=g&&b.y>=f&&b.y<=m&&b!==r&&b!==a&&Br(o,h,l,u,c,d,b.x,b.y)&&mt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=y;){if(v.x>=p&&v.x<=g&&v.y>=f&&v.y<=m&&v!==r&&v!==a&&Br(o,h,l,u,c,d,v.x,v.y)&&mt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=_;){if(b.x>=p&&b.x<=g&&b.y>=f&&b.y<=m&&b!==r&&b!==a&&Br(o,h,l,u,c,d,b.x,b.y)&&mt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function O0(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!Wo(r,s)&&Np(r,i,i.next,s)&&Ks(r,s)&&Ks(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Zs(i),Zs(i.next),i=n=s),i=i.next}while(i!==n);return ir(i)}function B0(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&G0(a,o)){let l=Op(a,o);return a=ir(a,a.next),l=ir(l,l.next),Ys(a,e,t,i,r,s,0),void Ys(l,e,t,i,r,s,0)}o=o.next}a=a.next}while(a!==n)}function F0(n,e){return n.x-e.x}function z0(n,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,g=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Br(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Ks(o,r)&&(f<g||f===g&&(o.x>a.x||o.x===a.x&&H0(a,o)))&&(a=o,g=f)),o=o.next;while(o!==u);return a})(n,e);if(!t)return e;let i=Op(t,n);return ir(i,i.next),ir(t,t.next)}function H0(n,e){return mt(n.prev,n,e.prev)<0&&mt(e.next,n,n.next)<0}function yh(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function V0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Br(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function G0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Np(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Ks(n,e)&&Ks(e,n)&&(function(t,i){let r=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(n,e)&&(mt(n.prev,n,e.prev)||mt(n,e.prev,e))||Wo(n,e)&&mt(n.prev,n,n.next)>0&&mt(e.prev,e,e.next)>0)}function mt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Wo(n,e){return n.x===e.x&&n.y===e.y}function Np(n,e,t,i){let r=so(mt(n,e,t)),s=so(mt(n,e,i)),a=so(mt(t,i,n)),o=so(mt(t,i,e));return r!==s&&a!==o||!(r!==0||!ro(n,t,e))||!(s!==0||!ro(n,i,e))||!(a!==0||!ro(t,n,i))||!(o!==0||!ro(t,e,i))}function ro(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function so(n){return n>0?1:n<0?-1:0}function Ks(n,e){return mt(n.prev,n,n.next)<0?mt(n,e,n.next)>=0&&mt(n,n.prev,e)>=0:mt(n,e,n.prev)<0||mt(n,n.next,e)<0}function Op(n,e){let t=new _h(n.i,n.x,n.y),i=new _h(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function cp(n,e,t,i){let r=new _h(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Zs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _h(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var _i=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];hp(e),up(i,e);let a=e.length;t.forEach(hp);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,up(i,t[l]);let o=k0(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function hp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function up(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var bh=class n extends nt{constructor(e=new Do([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:W0,v,b,x,M,R,T=!1;y&&(v=y.getSpacedPoints(h),T=!0,d=!1,b=y.computeFrenetFrames(h,!1),x=new I,M=new I,R=new I),d||(m=0,p=0,f=0,g=0);let P=o.extractPoints(c),U=P.shape,z=P.holes;if(!_i.isClockWise(U)){U=U.reverse();for(let F=0,k=z.length;F<k;F++){let H=z[F];_i.isClockWise(H)&&(z[F]=H.reverse())}}let N=_i.triangulateShape(U,z),G=U;for(let F=0,k=z.length;F<k;F++){let H=z[F];U=U.concat(H)}function L(F,k,H){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(k,H)}let X=U.length,V=N.length;function se(F,k,H){let A,O,$,le=F.x-k.x,W=F.y-k.y,re=H.x-F.x,ie=H.y-F.y,he=le*le+W*W,be=le*ie-W*re;if(Math.abs(be)>Number.EPSILON){let _e=Math.sqrt(he),Te=Math.sqrt(re*re+ie*ie),ke=k.x-W/_e,Ye=k.y+le/_e,We=((H.x-ie/Te-ke)*ie-(H.y+re/Te-Ye)*re)/(le*ie-W*re);A=ke+le*We-F.x,O=Ye+W*We-F.y;let Ee=A*A+O*O;if(Ee<=2)return new pe(A,O);$=Math.sqrt(Ee/2)}else{let _e=!1;le>Number.EPSILON?re>Number.EPSILON&&(_e=!0):le<-Number.EPSILON?re<-Number.EPSILON&&(_e=!0):Math.sign(W)===Math.sign(ie)&&(_e=!0),_e?(A=-W,O=le,$=Math.sqrt(he)):(A=le,O=W,$=Math.sqrt(he/2))}return new pe(A/$,O/$)}let ae=[];for(let F=0,k=G.length,H=k-1,A=F+1;F<k;F++,H++,A++)H===k&&(H=0),A===k&&(A=0),ae[F]=se(G[F],G[H],G[A]);let de=[],fe,Z=ae.concat();for(let F=0,k=z.length;F<k;F++){let H=z[F];fe=[];for(let A=0,O=H.length,$=O-1,le=A+1;A<O;A++,$++,le++)$===O&&($=0),le===O&&(le=0),fe[A]=se(H[A],H[$],H[le]);de.push(fe),Z=Z.concat(fe)}for(let F=0;F<m;F++){let k=F/m,H=p*Math.cos(k*Math.PI/2),A=f*Math.sin(k*Math.PI/2)+g;for(let O=0,$=G.length;O<$;O++){let le=L(G[O],ae[O],A);ue(le.x,le.y,-H)}for(let O=0,$=z.length;O<$;O++){let le=z[O];fe=de[O];for(let W=0,re=le.length;W<re;W++){let ie=L(le[W],fe[W],A);ue(ie.x,ie.y,-H)}}}let ne=f+g;for(let F=0;F<X;F++){let k=d?L(U[F],Z[F],ne):U[F];T?(M.copy(b.normals[0]).multiplyScalar(k.x),x.copy(b.binormals[0]).multiplyScalar(k.y),R.copy(v[0]).add(M).add(x),ue(R.x,R.y,R.z)):ue(k.x,k.y,0)}for(let F=1;F<=h;F++)for(let k=0;k<X;k++){let H=d?L(U[k],Z[k],ne):U[k];T?(M.copy(b.normals[F]).multiplyScalar(H.x),x.copy(b.binormals[F]).multiplyScalar(H.y),R.copy(v[F]).add(M).add(x),ue(R.x,R.y,R.z)):ue(H.x,H.y,u/h*F)}for(let F=m-1;F>=0;F--){let k=F/m,H=p*Math.cos(k*Math.PI/2),A=f*Math.sin(k*Math.PI/2)+g;for(let O=0,$=G.length;O<$;O++){let le=L(G[O],ae[O],A);ue(le.x,le.y,u+H)}for(let O=0,$=z.length;O<$;O++){let le=z[O];fe=de[O];for(let W=0,re=le.length;W<re;W++){let ie=L(le[W],fe[W],A);T?ue(ie.x,ie.y+v[h-1].y,v[h-1].x+H):ue(ie.x,ie.y,u+H)}}}function te(F,k){let H=F.length;for(;--H>=0;){let A=H,O=H-1;O<0&&(O=F.length-1);for(let $=0,le=h+2*m;$<le;$++){let W=X*$,re=X*($+1);E(k+A+W,k+O+W,k+O+re,k+A+re)}}}function ue(F,k,H){l.push(F),l.push(k),l.push(H)}function ce(F,k,H){w(F),w(k),w(H);let A=r.length/3,O=_.generateTopUV(i,r,A-3,A-2,A-1);B(O[0]),B(O[1]),B(O[2])}function E(F,k,H,A){w(F),w(k),w(A),w(k),w(H),w(A);let O=r.length/3,$=_.generateSideWallUV(i,r,O-6,O-3,O-2,O-1);B($[0]),B($[1]),B($[3]),B($[1]),B($[2]),B($[3])}function w(F){r.push(l[3*F+0]),r.push(l[3*F+1]),r.push(l[3*F+2])}function B(F){s.push(F.x),s.push(F.y)}(function(){let F=r.length/3;if(d){let k=0,H=X*k;for(let A=0;A<V;A++){let O=N[A];ce(O[2]+H,O[1]+H,O[0]+H)}k=h+2*m,H=X*k;for(let A=0;A<V;A++){let O=N[A];ce(O[0]+H,O[1]+H,O[2]+H)}}else{for(let k=0;k<V;k++){let H=N[k];ce(H[2],H[1],H[0])}for(let k=0;k<V;k++){let H=N[k];ce(H[0]+X*h,H[1]+X*h,H[2]+X*h)}}i.addGroup(F,r.length/3-F,0)})(),(function(){let F=r.length/3,k=0;te(G,k),k+=G.length;for(let H=0,A=z.length;H<A;H++){let O=z[H];te(O,k),k+=O.length}i.addGroup(F,r.length/3-F,1)})()}this.setAttribute("position",new Ie(r,3)),this.setAttribute("uv",new Ie(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ko[r.type]().fromJSON(r)),new n(i,e.options)}},W0={generateTopUV:function(n,e,t,i,r){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new pe(s,a),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],f=e[3*r+2],g=e[3*s],m=e[3*s+1],y=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-u),new pe(d,1-f),new pe(g,1-y)]:[new pe(o,1-l),new pe(h,1-u),new pe(p,1-f),new pe(m,1-y)]}},xh=class n extends nr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Mh=class n extends nr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Sh=class n extends nt{constructor(e=.5,t=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new I,f=new pe;for(let g=0;g<=r;g++){for(let m=0;m<=i;m++){let y=s+m/i*a;p.x=u*Math.cos(y),p.y=u*Math.sin(y),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<r;g++){let m=g*(i+1);for(let y=0;y<i;y++){let _=y+m,v=_,b=_+i+1,x=_+i+2,M=_+1;o.push(v,b,M),o.push(b,x,M)}}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},wh=class n extends nt{constructor(e=new Do([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;_i.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,y=f.length;m<y;m++){let _=f[m];_i.isClockWise(_)===!0&&(f[m]=_.reverse())}let g=_i.triangulateShape(p,f);for(let m=0,y=f.length;m<y;m++){let _=f[m];p=p.concat(_)}for(let m=0,y=p.length;m<y;m++){let _=p[m];r.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let m=0,y=g.length;m<y;m++){let _=g[m],v=_[0]+u,b=_[1]+u,x=_[2]+u;i.push(v,b,x),l+=3}}this.setIndex(i),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(s,3)),this.setAttribute("uv",new Ie(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}},wi=class n extends nt{constructor(e=1,t=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,p=[],f=[],g=[],m=[];for(let y=0;y<=i;y++){let _=[],v=y/i,b=0;y===0&&a===0?b=.5/t:y===i&&l===Math.PI&&(b=-.5/t);for(let x=0;x<=t;x++){let M=x/t;u.x=-e*Math.cos(r+M*s)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(r+M*s)*Math.sin(a+v*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(M+b,1-v),_.push(c++)}h.push(_)}for(let y=0;y<i;y++)for(let _=0;_<t;_++){let v=h[y][_+1],b=h[y][_],x=h[y+1][_],M=h[y+1][_+1];(y!==0||a>0)&&p.push(v,b,M),(y!==i-1||l<Math.PI)&&p.push(b,x,M)}this.setIndex(p),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Th=class n extends nr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ti=class n extends nt{constructor(e=1,t=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new I,u=new I,d=new I;for(let p=0;p<=i;p++)for(let f=0;f<=r;f++){let g=f/r*s,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=r;f++){let g=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,y=(r+1)*(p-1)+f,_=(r+1)*p+f;a.push(g,m,_),a.push(m,y,_)}this.setIndex(a),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Eh=class n extends nt{constructor(e=1,t=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new I,d=new I,p=new I,f=new I,g=new I,m=new I,y=new I;for(let v=0;v<=i;++v){let b=v/i*s*Math.PI*2;_(b,s,a,e,p),_(b+.01,s,a,e,f),m.subVectors(f,p),y.addVectors(f,p),g.crossVectors(m,y),y.crossVectors(g,m),g.normalize(),y.normalize();for(let x=0;x<=r;++x){let M=x/r*Math.PI*2,R=-t*Math.cos(M),T=t*Math.sin(M);u.x=p.x+(R*y.x+T*g.x),u.y=p.y+(R*y.y+T*g.y),u.z=p.z+(R*y.z+T*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(v/i),h.push(x/r)}}for(let v=1;v<=i;v++)for(let b=1;b<=r;b++){let x=(r+1)*(v-1)+(b-1),M=(r+1)*v+(b-1),R=(r+1)*v+b,T=(r+1)*(v-1)+b;o.push(x,M,T),o.push(M,R,T)}function _(v,b,x,M,R){let T=Math.cos(v),P=Math.sin(v),U=x/b*v,z=Math.cos(U);R.x=M*(2+z)*.5*T,R.y=M*(2+z)*P*.5,R.z=M*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},rr=class n extends nt{constructor(e=new Lo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new pe,h=new I,u=[],d=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let y=a.normals[m],_=a.binormals[m];for(let v=0;v<=r;v++){let b=v/r*Math.PI*2,x=Math.sin(b),M=-Math.cos(b);l.x=M*y.x+x*_.x,l.y=M*y.y+x*_.y,l.z=M*y.z+x*_.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let y=0;y<=r;y++)c.x=m/t,c.y=y/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let y=1;y<=r;y++){let _=(r+1)*(m-1)+(y-1),v=(r+1)*m+(y-1),b=(r+1)*m+y,x=(r+1)*(m-1)+y;f.push(_,v,x),f.push(v,b,x)}})()})(),this.setIndex(f),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ko[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ah=class extends nt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new I,s=new I;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),y=o.getX(p+(g+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,y),dp(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),dp(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ie(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function dp(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var N_=Object.freeze({__proto__:null,BoxGeometry:Xr,CapsuleGeometry:fh,CircleGeometry:mh,ConeGeometry:qs,CylinderGeometry:Zr,DodecahedronGeometry:gh,EdgesGeometry:vh,ExtrudeGeometry:bh,IcosahedronGeometry:xh,LatheGeometry:Dn,OctahedronGeometry:Mh,PlaneGeometry:Mi,PolyhedronGeometry:nr,RingGeometry:Sh,ShapeGeometry:wh,SphereGeometry:wi,TetrahedronGeometry:Th,TorusGeometry:Ti,TorusKnotGeometry:Eh,TubeGeometry:rr,WireframeGeometry:Ah});var cn=class extends ni{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var sr=class extends ni{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function ao(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function $0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Jr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];t:{e:{let a;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ch=class extends Jr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ld,endingEnd:ld}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case cd:s=e,o=2*t-i;break;case hd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case cd:a=e,l=2*i-t;break;case hd:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(r-t),g=f*f,m=g*f,y=-d*m+2*d*g-d*f,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,v=(-1-p)*m+(1.5+p)*g+.5*f,b=p*m-p*g;for(let x=0;x!==o;++x)s[x]=y*a[h+x]+_*a[c+x]+v*a[l+x]+b*a[u+x];return s}},Rh=class extends Jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Ph=class extends Jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ao(t,this.TimeBufferType),this.values=ao(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ao(e.times,Array),values:ao(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ch(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case $c:t=this.InterpolantFactoryMethodLinear;break;case Ll:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&$0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ll,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Mn.prototype.TimeBufferType=Float32Array,Mn.prototype.ValueBufferType=Float32Array,Mn.prototype.DefaultInterpolation=$c;var Ki=class extends Mn{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="bool",Ki.prototype.ValueBufferType=Array,Ki.prototype.DefaultInterpolation=fo,Ki.prototype.InterpolantFactoryMethodLinear=void 0,Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends Mn{};Ih.prototype.ValueTypeName="color";var Lh=class extends Mn{};Lh.prototype.ValueTypeName="number";var Uh=class extends Jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)on.slerpFlat(s,0,a,c-o,a,c,l);return s}},No=class extends Mn{InterpolantFactoryMethodLinear(e){return new Uh(this.times,this.values,this.getValueSize(),e)}};No.prototype.ValueTypeName="quaternion",No.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Mn{constructor(e,t,i){super(e,t,i)}};Zi.prototype.ValueTypeName="string",Zi.prototype.ValueBufferType=Array,Zi.prototype.DefaultInterpolation=fo,Zi.prototype.InterpolantFactoryMethodLinear=void 0,Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends Mn{};kh.prototype.ValueTypeName="vector";var Dh=class{constructor(e,t,i){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},X0=new Dh,Nh=class{constructor(e){this.manager=e!==void 0?e:X0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,s){i.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Nh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oo=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Bo=class extends Oo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},uc=new Ue,pp=new I,fp=new I,Oh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;pp.setFromMatrixPosition(e.matrixWorld),t.position.copy(pp),fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fp),t.updateMatrixWorld(),uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var O_=new Ue,B_=new I,F_=new I;var Bh=class extends Oh{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Oo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var z_=new Ue,H_=new Ue,V_=new Ue;var G_=new I,W_=new on,$_=new I,X_=new I;var j_=new I,q_=new on,Y_=new I,K_=new I;var Yh="\\[\\]\\.:\\/",j0=new RegExp("["+Yh+"]","g"),dc="[^"+Yh+"]",q0="[^"+Yh.replace("\\.","")+"]",Y0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",dc)+/(WCOD+)?/.source.replace("WCOD",q0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc)+"$"),K0=["material","materials","bones","map"],ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(j0,"")}static parseTrackName(e){let t=Y0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);K0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=class{constructor(n,e,t){let i=t||ht.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray],ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);var mp=new Ue,Fo=class{constructor(e,t,i=0,r=1/0){this.ray=new Qi(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mp),this}intersectObject(e,t=!0,i=[]){return Fh(e,this,i,t),i.sort(gp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Fh(e[r],this,i,t);return i.sort(gp),i}};function gp(n,e){return n.distance-e.distance}function Fh(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Fh(s[a],e,t,!0)}}var J_=new pe;var Q_=new I,eb=new I;var tb=new I;var nb=new I,ib=new Ue,rb=new Ue;var sb=new I,ab=new Le,ob=new Le;var lb=new I,cb=new I,hb=new I;var ub=new I,db=new Gs;var pb=new Sn;var fb=new I;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Z0(){let s=[];s.push([.15,-.37+.05]);for(let o=0;o<=5;o++){let l=-Math.PI/2+o/5*Math.PI/2;s.push([.5-.18+Math.cos(l)*.18,-.37+.18+Math.sin(l)*.18])}for(let o=0;o<=5;o++){let l=o/5*Math.PI/2;s.push([.5-.18+Math.cos(l)*.18,.37-.18+Math.sin(l)*.18])}s.push([.15,.37-.05]);let a=new Dn(s.map(o=>new pe(o[0],o[1])),14);return a.rotateX(Math.PI/2),a.computeVertexNormals(),a}function J0(){let n=[];for(let t=0;t<=16;t++){let i=-Math.PI/2+t/16*Math.PI;n.push(new pe(Math.max(.1,Math.cos(i)*.47),Math.sin(i)*.43))}n[0].x=.1,n[16].x=.1;let e=new Dn(n,22);return e.rotateX(Math.PI/2),e.computeVertexNormals(),e}function Q0(n){let e=new Yr(n),t=new Ws,i=new Je(new wi(10,24,16),new en({color:13616051,side:Qr}));t.add(i);let r=(a,o,l,c,h=16777215)=>{let u=new Je(new Mi(a,o),new en({color:new Le(h).multiplyScalar(c),side:zo}));u.position.set(...l),u.lookAt(0,0,0),t.add(u)};r(8,5,[0,7,4],3.2,16774374),r(4,6,[-7,2,3],1.6,16773344),r(4,4,[7,1,2],1.2,15266047),r(10,3,[0,-6,0],.6,15918806);let s=e.fromScene(t,.035).texture;return e.dispose(),s}function ev(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(90,60,35,0.38)"),t.addColorStop(.55,"rgba(90,60,35,0.14)"),t.addColorStop(1,"rgba(90,60,35,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let i=new Co(n);return i.colorSpace=Ht,i}var $o=new Ue,ea=new I,Fp=new I,ta=new I,gb=new I,zp=new Le,tv=new I;function nv(n,e){return ea.set(n.n[0],n.n[1],n.n[2]).normalize(),ta.set(n.t[0],n.t[1],n.t[2]),ta.addScaledVector(ea,-ta.dot(ea)).normalize(),Fp.crossVectors(ta,ea),$o.makeBasis(ea,Fp,ta),$o.scale(tv.set(e,e,e)),$o.setPosition(n.p[0],n.p[1],n.p[2]),$o}var Xo=class{constructor(e){this.host=e;let t=this.renderer=new wo({antialias:!0,alpha:!0,preserveDrawingBuffer:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2.5)),t.outputColorSpace=Ht,t.toneMapping=vp,t.toneMappingExposure=1,e.appendChild(t.domElement),this.scene=new Ws,this.scene.environment=Q0(t),this.camera=new Vt(30,1,.1,500);let i=new Bo(16774890,11901824,.55);this.scene.add(i);let r=new Js(16773599,1.5);r.position.set(-4,9,8),this.scene.add(r);let s=new Js(14674431,.6);s.position.set(6,3,-6),this.scene.add(s),this.pivot=new Dt,this.scene.add(this.pivot),this.content=new Dt,this.pivot.add(this.content),this.shadow=new Je(new Mi(1,1),new en({map:ev(),transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.scene.add(this.shadow),this.geo=Z0(),this.roundGeo=J0(),this.baseMat=new cn({roughness:.26,metalness:0,envMapIntensity:.9}),this.meshes=[],this.yaw=0,this.pitch=.12,this.tYaw=0,this.tPitch=.12,this.zoom=1,this.dirty=!0,this.radius=6,this.lines=[],this.margin=1.14,this.lift=.1,this.raycaster=new Fo,this._input(),this._resize=()=>this.resize(),window.addEventListener("resize",this._resize),window.ResizeObserver&&new ResizeObserver(()=>this.resize()).observe(e),this.resize();let a=()=>{requestAnimationFrame(a),this._tick()};a()}attach(e){this.host!==e&&(this.host=e,e.appendChild(this.renderer.domElement),window.ResizeObserver&&new ResizeObserver(()=>this.resize()).observe(e)),this.resize()}resize(){let e=this.host.clientWidth||300,t=this.host.clientHeight||300;e===this._w&&t===this._h||(this._w=e,this._h=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this._fit(),this.dirty=!0)}_fit(){let e=this.camera.fov*Math.PI/180,t=this.camera.aspect,i=this.radius/Math.sin(e/2),r=this.radius/Math.sin(Math.atan(Math.tan(e/2)*t)),s=Math.max(i,r)*this.margin/this.zoom,a=this.radius*this.lift;this.camera.position.set(0,a,s),this.camera.lookAt(0,a,0)}clear(){this.onClear&&this.onClear();for(let e of this.meshes)this.content.remove(e),e.material.dispose(),e.dispose();for(let e of this.lines)this.content.remove(e),e.geometry.dispose(),e.material.dispose();this.stuff&&(this.content.remove(this.stuff),this.stuff.geometry.dispose(),this.stuff=null),this.meshes=[],this.lines=[]}show(e,t){this.clear();for(let s of e){let a=s.beads.length;if(!a)continue;let o=this.baseMat.clone(),l=new Kr(s.round?this.roundGeo:this.geo,o,a);l.userData={id:s.id,beads:s.beads},s.beads.forEach((c,h)=>{l.setMatrixAt(h,nv(c,c.scale||1)),l.setColorAt(h,zp.set(c.color))}),l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.computeBoundingSphere(),this.content.add(l),this.meshes.push(l)}let i=t.center;this.content.position.set(-i[0],-i[1],-i[2]),this.radius=t.radius,this._fit();let r=(t.floorY??-t.radius)-i[1]-.25;this.shadow.position.set(0,r,0),this.shadow.scale.setScalar(t.radius*1.5),this.shadow.visible=t.shadow!==!1,this.dirty=!0}setGhost(e){for(let t of this.meshes){let i=e(t.userData.id);t.material.transparent=i,t.material.opacity=i?.13:1,t.material.depthWrite=!i,t.material.needsUpdate=!0,t.renderOrder=i?2:0,t.userData.ghost=i}this.dirty=!0}setCount(e,t){let i=this.meshes.find(r=>r.userData.id===e);i&&(i.count=t,this.dirty=!0)}recolor(e){for(let t of this.meshes)t.userData.beads.forEach((i,r)=>{i.color=e(t.userData.id,i),t.setColorAt(r,zp.set(i.color))}),t.instanceColor.needsUpdate=!0;this.dirty=!0}addLine(e,t=3116931){let i=new nt().setFromPoints(e.map(s=>new I(...s))),r=new tr(i,new er({color:t,transparent:!0,opacity:.9,depthTest:!0}));this.content.add(r),this.lines.push(r),this.dirty=!0}addTube(e,t,i=.07,r=!0){if(e.length<2)return[];let s=new Si(e.map(c=>new I(...c)),!1,"centripetal",.5),a=new rr(s,Math.max(8,e.length*10),i,8,!1),o=new Je(a,new cn({color:t,roughness:.35,emissive:t,emissiveIntensity:.25}));this.content.add(o),this.lines.push(o);let l=[o];if(r){let c=new Je(a.clone(),new en({color:t,transparent:!0,opacity:.38,depthTest:!1,depthWrite:!1}));c.renderOrder=5,this.content.add(c),this.lines.push(c),l.push(c)}return this.dirty=!0,l}addHalo(e,t,i=16763196,r=.62){let s=new Ti(r,.075,10,40),a=new Je(s,new en({color:i}));return a.position.set(e[0]+t[0]*.12,e[1]+t[1]*.12,e[2]+t[2]*.12),a.lookAt(a.position.x+t[0],a.position.y+t[1],a.position.z+t[2]),this.content.add(a),this.lines.push(a),this.dirty=!0,a}setStuffing(e,t,i=15855078,r=1){if(this.stuff&&(this.content.remove(this.stuff),this.stuff.geometry.dispose(),this.stuff=null),t&&e){let s=new Dn(e.map(a=>new pe(a[0],a[1])),40);this.stuff=new Je(s,new cn({color:i,roughness:.95,side:zo})),this.stuff.scale.z=r,this.content.add(this.stuff)}this.dirty=!0}view(e){let t={front:[0,.12],side:[-Math.PI/2,.08],back:[Math.PI,.12],top:[0,Math.PI/2-.001],bottom:[0,-Math.PI/2+.001]}[e];if(!t)return;let i=t[0],r=this.yaw;i=r+((i-r)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI,this.tYaw=i,this.tPitch=t[1],this.dirty=!0}resetView(){this.zoom=1,this._fit(),this.view("front")}_tick(){(Math.abs(this.tYaw-this.yaw)>1e-4||Math.abs(this.tPitch-this.pitch)>1e-4)&&(this.yaw+=(this.tYaw-this.yaw)*.2,this.pitch+=(this.tPitch-this.pitch)*.2,this.dirty=!0),this.dirty&&(this.dirty=!1,this.pivot.rotation.set(this.pitch,this.yaw,0,"XYZ"),this.shadow.visible=this.shadow.visible&&!0,this.shadow.material.opacity=Math.max(0,Math.cos(this.pitch)),this.beforeRender&&this.beforeRender(),this.renderer.render(this.scene,this.camera),this.onRender&&this.onRender())}renderNow(){this.dirty=!0,this._tick()}snapshot(e=220){this.pivot.rotation.set(this.pitch,this.yaw,0,"XYZ"),this.renderer.render(this.scene,this.camera);let t=this.renderer.domElement,i=document.createElement("canvas");i.width=i.height=e;let r=i.getContext("2d");r.fillStyle="#f9f2e6",r.fillRect(0,0,e,e);let s=Math.min(t.width,t.height);return r.drawImage(t,(t.width-s)/2,(t.height-s)/2,s,s,0,0,e,e),i.toDataURL("image/jpeg",.82)}screenOf(e){this.pivot.rotation.set(this.pitch,this.yaw,0,"XYZ"),this.scene.updateMatrixWorld(!0);let t=new I(e[0],e[1],e[2]).applyMatrix4(this.content.matrixWorld).project(this.camera),i=this.renderer.domElement.getBoundingClientRect();return[i.left+(t.x+1)/2*i.width,i.top+(1-t.y)/2*i.height]}pick(e,t){let i=this.renderer.domElement.getBoundingClientRect(),r=new pe((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1);this.raycaster.setFromCamera(r,this.camera);let s=this.raycaster.intersectObjects(this.meshes.filter(a=>!a.userData.ghost),!1);for(let a of s)if(a.instanceId!=null&&a.instanceId<a.object.count)return{id:a.object.userData.id,bead:a.object.userData.beads[a.instanceId]};return null}_input(){let e=this.renderer.domElement,t=new Map,i=null,r=!1,s=0,a=1;e.addEventListener("pointerdown",l=>{if(e.setPointerCapture(l.pointerId),t.set(l.pointerId,[l.clientX,l.clientY]),t.size===1&&(i=[l.clientX,l.clientY,this.tYaw,this.tPitch],r=!1),t.size===2){let[c,h]=[...t.values()];s=Math.hypot(c[0]-h[0],c[1]-h[1]),a=this.zoom,r=!0}}),e.addEventListener("pointermove",l=>{if(!t.has(l.pointerId))return;if(t.set(l.pointerId,[l.clientX,l.clientY]),t.size===2){let[u,d]=[...t.values()],p=Math.hypot(u[0]-d[0],u[1]-d[1]);this.zoom=Math.max(.6,Math.min(2.6,a*p/(s||1))),this._fit(),this.dirty=!0;return}if(!i)return;let c=l.clientX-i[0],h=l.clientY-i[1];Math.hypot(c,h)>6&&(r=!0),r&&(this.tYaw=this.yaw=i[2]+c*.011,this.tPitch=this.pitch=Math.max(-1.55,Math.min(1.55,i[3]+h*.009)),this.dirty=!0)});let o=l=>{let c=t.has(l.pointerId);t.delete(l.pointerId),c&&t.size===0&&(!r&&i&&this.onTap&&l.type==="pointerup"&&this.onTap(l.clientX,l.clientY),i=null)};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("wheel",l=>{l.preventDefault(),this.zoom=Math.max(.6,Math.min(2.6,this.zoom*(l.deltaY<0?1.08:.93))),this._fit(),this.dirty=!0},{passive:!1})}};var jo={de:{handStyle:"H\xE4nde-Stil",hsReal:"Echt",hsComic:"Comic",hsNote:"An der Kugel zeigt die App jeden Schritt selbst: Perlen kommen eine nach der anderen, dann das Kreuzen. Comic-H\xE4nde bleiben optional. Echte Beispiel-Clips nur noch bei Techniken, die dem Schritt nicht widersprechen.",exTech:"Beispiel-Technik",readAloud:"Vorlesen",stopReading:"Stopp",autoNext:"Automatisch weiter",ttsNone:"Vorlesen geht auf diesem Ger\xE4t leider nicht.",stepView:"Schritt",howTo:"So geht's",lessonCross:"So geht \xDCber Kreuz",lessonLoop:"So geht der Schlaufenknoten",lessonPass:"So geht Durchf\xE4deln",replay:"Schritt nochmal",closeLesson:"Schlie\xDFen",rhHint:"Tippen zum Vergr\xF6\xDFern",rhHintOpen:"Tippen zum Verkleinern",rhShow:"Beispiel einblenden",rhHide:"Ausblenden",voiceCredit:"Vorlese-Stimme: Thorsten (deutsch, CC0) und LJ Speech (englisch, gemeinfrei), erzeugt mit Piper.",rc_pick:"Perle aufnehmen",rc_increase:"Zunahme",rc_skip:"L\xFCcke \xFCberspringen",rc_stuffing:"F\xFCllen",rc_closing:"Schlie\xDFen",rc_sewing:"Ann\xE4hen",rc_xpickup:"Neue Perle aufnehmen",rc_xpass:"Durch eine Perle",rc_xcross:"\xDCber Kreuz",rc_xloop:"Schlaufe",rc_xclose:"Kugel schlie\xDFen",rc_xhide:"Enden vern\xE4hen",sp_row:"Reihe {a} von {b}.",sp_cols:"{n} Perlen in {c}.",tagline:"Kleine Perlentiere, Reihe f\xFCr Reihe.",newFig:"Neue Figur",mine:"Meine Figuren",empty:"Noch nichts gef\xE4delt. W\xE4hl oben eine Figur.",tabShape:"Form",tabPaint:"Malen",tabGuide:"Anleitung",tabList:"Einkauf",front:"Vorne",side:"Seite",back:"Hinten",top:"Oben",bottom:"Unten",drag:"Ziehen zum Drehen",undo:"Zur\xFCck",reset:"Neu",resetQ:"Figur auf den Anfang zur\xFCcksetzen?",resetYes:"Zur\xFCcksetzen",cancel:"Abbrechen",bodyShape:"K\xF6rperform",parts:"Teile",focus:"Fokus",whole:"Ganze Figur",recent:"Zuletzt",palette:"Perlenfarben",paintingWith:"Du malst mit",tapPaints:"Ein Tipp malt",one:"Eine Perle",row:"Reihe",part:"Ganzes Teil",sym:"Symmetrie",clearPaint:"Bemalung entfernen",rowOf:"Reihe {a} von {b}",beads:"Perlen",rowShort:"Reihe",beadByBead:"Perle f\xFCr Perle",wholeRow:"Ganze Reihe",play:"Abspielen",stop:"Stopp",stuffing:"F\xFCllung",piecesH:"Teil",make2:"\xD72",left:"links",right:"rechts",i_start:"F\xE4dle <b>{n}</b> Perlen auf und schlie\xDFe sie zum Ring.",i_same:"<b>1</b> Perle in jede L\xFCcke.",i_dbl:"<b>2</b> Perlen in jede L\xFCcke.",i_inc:"Zunahme <b>(+2)</b> an Position {p}, sonst 1 Perle pro L\xFCcke.",i_skip:"L\xFCcke {p} <b>\xFCberspringen</b>, sonst 1 Perle pro L\xFCcke.",n_color:"Farbe {l} beginnt hier.",n_close:"Faden durch die letzte Reihe ziehen und fest zuziehen.",n_stuff:"Jetzt ausstopfen, solange die \xD6ffnung gro\xDF ist.",n_sew:"Offenes Ende: an den K\xF6rper n\xE4hen.",total:"Perlen gesamt",colors:"Farben",size:"Gr\xF6\xDFe",beadSize:"Perlengr\xF6\xDFe",shopping:"Einkaufsliste",extra:"+10 % Reserve",pieceList:"Alle Teile",rowsN:"{n} Reihen",share:"Liste teilen",copied:"Liste kopiert",settings:"Einstellungen",language:"Sprache",deleteAll:"Alle Figuren l\xF6schen",deleteAllQ:"Wirklich alle Figuren l\xF6schen?",del:"L\xF6schen",rename:"Umbenennen",duplicate:"Duplizieren",delQ:"\u201E{n}\u201C l\xF6schen?",save:"Speichern",copyOf:"{n} (Kopie)",saved:"Gespeichert",offline:"Offline bereit",about:"Bead Burrow \xB7 Version 1.6 \xB7 ein Pixel-Scallywag-Projekt. Alles bleibt auf deinem Ger\xE4t.",updated:"Ge\xE4ndert",name:"Name",grams:"g",fig_dog:"Hund",fig_bear:"B\xE4r",fig_mouse:"Maus",fig_fox:"Fuchs",fig_pig:"Schwein",fig_bag:"T\xE4schchen",fig_bauble:"Kugel",fig_xball:"Weihnachtskugel",fig_star:"Stern",fig_tree:"Tanne",fig_berry:"Erdbeer-Anh\xE4nger",cat_animal:"Tiere",cat_bag:"Taschen",cat_xmas:"Tannenbaumschmuck",cat_keychain:"Schl\xFCsselanh\xE4nger",body_wide:"Breit",body_ball:"Kugel",body_puff:"Stern",body_cone:"Kegel",body_bag:"Tasche",body_berry:"Erdbeere",v_snout:"Schnauze",v_muzzle:"Spitze Schnauze",v_pignose:"R\xFCssel",v_points:"Zacken",v_trunk:"Stamm",v_fluffy:"Buschig",v_wag:"Wedelschwanz",v_curl:"Ringel",v_stub:"Stummel",v_hanger:"Aufh\xE4nger",v_keyring:"Bl\xE4tter + Schlaufe",v_topstar:"Stern oben",v_handle:"Henkel",v_strap:"Langer Riemen",v_dog:"Schlappohren",v_mouse:"Mausohren",v_fox:"Fuchsohren",v_pig:"Schweineohren",p_snout:"Schnauze",p_point:"Zacke oben",p_ray:"Zacke Seite",p_leg:"Zacke unten",p_trunk:"Stamm",p_cap:"Kappe",p_sepal:"Kelchblatt",p_star:"Spitze",p_spike:"Strahl",p_handle:"Henkel",slot_handle:"Henkel",slot_hanger:"Aufh\xE4nger",slot_points:"Zacken",slot_topper:"Spitze",slot_trunk:"Stamm",slot_keyring:"Oben",tplTip_bag:"Die Tasche bleibt oben offen. Der Henkel wird an beiden Seiten angen\xE4ht.",tplTip_bauble:"Kugel f\xE4deln, f\xFCllen, Kappe und Schlaufe oben ann\xE4hen.",tplTip_star:"Flacher Kern, 5 Zacken ann\xE4hen. Wenig Watte.",tplTip_tree:"Unten breit, oben spitz. Kugeln nach Lust bemalen.",tplTip_berry:"Fertig mit Schlaufe als Schl\xFCsselanh\xE4nger oder Taschenanh\xE4nger.",fixColors:"Farben korrigieren",changed:"ge\xE4ndert",pickFigAI:"Erkannt \u2013 stimmt das Tier?",role_body:"Fell/K\xF6rper",role_belly:"Bauch & Gesicht",role_ears:"Ohren",role_beak:"Schnauze/Schnabel",role_tail:"Schwanz",role_eyes:"Augen",baseFig:"Grundfigur",deleted:"Gel\xF6scht",delSub:"Das kann man nicht r\xFCckg\xE4ngig machen.",n_rim:"Offener Rand: Faden doppelt durch die letzte Reihe ziehen, damit sie fest bleibt. Nicht zuziehen.",start3d:"Anfang in 3D ansehen",start3dSub:"Genau {n} Perlen, wie in deiner Anleitung.",fig_chick:"K\xFCken",fig_cat:"Katze",fig_bunny:"H\xE4schen",fig_owl:"Eule",body_round:"Rund",body_egg:"Ei",body_tall:"L\xE4nglich",slot_beak:"Schnabel & Nase",slot_wings:"Fl\xFCgel & Arme",slot_feet:"F\xFC\xDFe",slot_tail:"Schwanz",slot_top:"Kopfschmuck",slot_ears:"Ohren",v_none:"Ohne",v_small:"Klein",v_pointy:"Spitz",v_nose:"N\xE4schen",v_wings_small:"Kleine Fl\xFCgel",v_large:"Gro\xDFe Fl\xFCgel",v_arms:"\xC4rmchen",v_nubs:"Stummelf\xFC\xDFe",v_paws:"Pfoten",v_claws:"Krallen",v_tuft:"B\xFCschel",v_double:"Doppelt",v_long:"Lang",v_pom:"Puschel",v_sprout:"Spr\xF6ssling",v_bow:"Schleife",v_tufts:"Federohren",v_cat:"Katzenohren",v_bunny:"Hasenohren",v_round:"Rundohren",p_body:"K\xF6rper",p_beak:"Schnabel",p_nose:"Nase",p_wing:"Fl\xFCgel",p_arm:"Arm",p_foot:"Fu\xDF",p_paw:"Pfote",p_claw:"Kralle",p_tail:"Schwanz",p_pom:"Puschel",p_stem:"Stiel",p_leaf:"Blatt",p_knot:"Knoten",p_loop:"Schlaufe",p_tuft:"Federohr",p_ear:"Ohr",close:"Schlie\xDFen",hands:"H\xE4nde",vOn:"An",vIntro:"Technik-Clip am Anfang",techWatch:"Technik ansehen",techExample:"Beispiel",tech_start:"Anfangen: erster Ring",tech_increase:"Zunahme: 2 Perlen in eine L\xFCcke",tech_skip:"\xDCberspringen: L\xFCcke ohne Perle",tech_stuffing:"F\xFCllen mit Watte",tech_closing:"Schlie\xDFen und vern\xE4hen",tech_sewing:"Teil ann\xE4hen",techNote:"KI-Video, zeigt nur die Technik. Perlenzahl und Farben stehen in deiner Anleitung.",techOffline:"Clip gerade nicht ladbar.",fromPhoto:"Aus einem Foto",fromPhotoSub:"Hund, Katze & Co. fotografieren, Perlenfigur bekommen",camera:"Kamera",gallery:"Galerie",photoColors:"Farben im Foto",aiDetect:"Mit KI erkennen",aiSends:"Das Foto geht daf\xFCr an {h}.",aiNoKey:"F\xFCr {h} fehlt dein Schl\xFCssel. Trag ihn in den Einstellungen ein.",aiOff:"KI-Erkennung ist aus. W\xE4hl die Figur selbst.",aiBusy:"Erkenne \u2026",aiFound:"Erkannt: {n} \u2192 {f}",aiFail:"Erkennung klappt gerade nicht ({e}). W\xE4hl die Figur selbst.",pickFig:"Figur",nearest:"N\xE4chste passende Figur, keine exakte Kopie. Feinschliff machst du danach beim Malen.",createFig:"Figur erstellen",photoFig:"Foto-Figur",vision:"Foto-Erkennung",vOff:"Aus",apiKey:"API-Schl\xFCssel",keyHint:"Kostenlos bei {h}. Bleibt nur auf diesem Ger\xE4t.",getKey:"Schl\xFCssel holen",ovhHint:"Ohne Schl\xFCssel, Server in der EU. Gratis-Stufe mit 2 Anfragen pro Minute, kann OVH jederzeit \xE4ndern.",keySaved:"Schl\xFCssel gespeichert",video:"Video",videoH:"Video der Anleitung",vView:"Ansicht",vFlow:"Ablauf",vSpeed:"Tempo",vScope:"Umfang",slow:"Langsam",normal:"Normal",fast:"Schnell",thisPiece:"Dieses Teil",allPieces:"Alle Teile",length:"L\xE4nge ca. {s} s",makeVideo:"Video erstellen",recording:"Video wird erstellt \u2026 {p} %",ready:"Fertig: {s} s",saveVideo:"Speichern",shareVideo:"Teilen",noVideo:"Dein Browser kann keine Videos aufnehmen.",videoSaved:"Video gespeichert",madeWith:"gemacht mit",introV:"Reihe f\xFCr Reihe zum Nachf\xE4deln",savedDl:"Gespeichert in Filme/BeadBurrow",tooLong:"Lang! Tipp: Schnell oder Reihe f\xFCr Reihe.",hintTap:"Tippe auf eine Perle zum Malen",from:"aus",open:"\xD6ffnen"},en:{handStyle:"Hand style",hsReal:"Real",hsComic:"Comic",hsNote:"On the ball, the app itself shows each step: beads appear one by one, then the cross. Comic hands stay optional. Real example clips are only used where they do not contradict the step.",exTech:"Example technique",readAloud:"Read aloud",stopReading:"Stop",autoNext:"Auto next",ttsNone:"Read aloud isn\u2019t available on this device.",stepView:"Step",howTo:"How to",lessonCross:"How to cross",lessonLoop:"How the loop knot works",lessonPass:"How to go through a bead",replay:"Replay step",closeLesson:"Close",rhHint:"Tap to enlarge",rhHintOpen:"Tap to shrink",rhShow:"Show example",rhHide:"Hide",voiceCredit:"Read-aloud voice: Thorsten (German, CC0) and LJ Speech (English, public domain), made with Piper.",rc_pick:"Pick up a bead",rc_increase:"Increase",rc_skip:"Skip a gap",rc_stuffing:"Stuffing",rc_closing:"Closing",rc_sewing:"Sewing on",rc_xpickup:"Pick up a new bead",rc_xpass:"Through a bead",rc_xcross:"Cross",rc_xloop:"Loop",rc_xclose:"Close the ball",rc_xhide:"Hide the ends",sp_row:"Row {a} of {b}.",sp_cols:"{n} beads in {c}.",tagline:"Tiny bead critters, row by row.",newFig:"New figure",mine:"My figures",empty:"Nothing strung yet. Pick a figure above.",tabShape:"Shape",tabPaint:"Paint",tabGuide:"Guide",tabList:"Shopping",front:"Front",side:"Side",back:"Back",top:"Top",bottom:"Bottom",drag:"Drag to turn",undo:"Undo",reset:"Reset",resetQ:"Reset this figure to the start?",resetYes:"Reset",cancel:"Cancel",bodyShape:"Body shape",parts:"Parts",focus:"Focus",whole:"Whole figure",recent:"Recent",palette:"Bead colors",paintingWith:"Painting with",tapPaints:"A tap paints",one:"One bead",row:"Its row",part:"Its part",sym:"Symmetry",clearPaint:"Clear paint",rowOf:"Row {a} of {b}",beads:"beads",rowShort:"Row",beadByBead:"Bead by bead",wholeRow:"Whole row",play:"Play",stop:"Stop",stuffing:"Stuffing",piecesH:"Piece",make2:"\xD72",left:"left",right:"right",i_start:"String <b>{n}</b> beads and close them into a ring.",i_same:"<b>1</b> bead in every gap.",i_dbl:"<b>2</b> beads in every gap.",i_inc:"Increase <b>(+2)</b> at position {p}, 1 bead in the other gaps.",i_skip:"<b>Skip</b> gap {p}, 1 bead in the other gaps.",n_color:"Color {l} starts here.",n_close:"Thread through the last row and pull tight to close.",n_stuff:"Stuff it now while the opening is wide.",n_sew:"Open end: sew it onto the body.",total:"Beads total",colors:"Colors",size:"Size",beadSize:"Bead size",shopping:"Shopping list",extra:"+10 % spare",pieceList:"All pieces",rowsN:"{n} rows",share:"Share list",copied:"List copied",settings:"Settings",language:"Language",deleteAll:"Delete all figures",deleteAllQ:"Really delete all figures?",del:"Delete",rename:"Rename",duplicate:"Duplicate",delQ:"Delete \u201C{n}\u201D?",save:"Save",copyOf:"{n} (copy)",saved:"Saved",offline:"Ready offline",about:"Bead Burrow \xB7 version 1.6 \xB7 a Pixel Scallywag project. Everything stays on your device.",updated:"Edited",name:"Name",grams:"g",fig_dog:"Dog",fig_bear:"Bear",fig_mouse:"Mouse",fig_fox:"Fox",fig_pig:"Pig",fig_bag:"Little bag",fig_bauble:"Bauble",fig_xball:"Christmas ball",fig_star:"Star",fig_tree:"Christmas tree",fig_berry:"Strawberry charm",cat_animal:"Animals",cat_bag:"Bags",cat_xmas:"Christmas ornaments",cat_keychain:"Keychains",body_wide:"Wide",body_ball:"Ball",body_puff:"Star",body_cone:"Cone",body_bag:"Bag",body_berry:"Strawberry",v_snout:"Snout",v_muzzle:"Pointy snout",v_pignose:"Pig snout",v_points:"Points",v_trunk:"Trunk",v_fluffy:"Bushy",v_wag:"Wagging",v_curl:"Curly",v_stub:"Stubby",v_hanger:"Hanger",v_keyring:"Leaves + loop",v_topstar:"Star on top",v_handle:"Handle",v_strap:"Long strap",v_dog:"Floppy ears",v_mouse:"Mouse ears",v_fox:"Fox ears",v_pig:"Pig ears",p_snout:"Snout",p_point:"Top point",p_ray:"Side point",p_leg:"Bottom point",p_trunk:"Trunk",p_cap:"Cap",p_sepal:"Sepal",p_star:"Tip",p_spike:"Ray",p_handle:"Handle",slot_handle:"Handle",slot_hanger:"Hanger",slot_points:"Points",slot_topper:"Top",slot_trunk:"Trunk",slot_keyring:"Top",tplTip_bag:"The bag stays open at the top. Sew the handle on at both sides.",tplTip_bauble:"String the ball, stuff it, sew cap and loop on top.",tplTip_star:"Flat core, sew on 5 points. Little stuffing.",tplTip_tree:"Wide at the bottom, pointy on top. Paint baubles as you like.",tplTip_berry:"With the loop it is a keychain or bag charm.",fixColors:"Fix colours",changed:"changed",pickFigAI:"Detected \u2013 right animal?",role_body:"Coat/body",role_belly:"Belly & face",role_ears:"Ears",role_beak:"Snout/beak",role_tail:"Tail",role_eyes:"Eyes",baseFig:"Base figure",deleted:"Deleted",delSub:"This can\u2019t be undone.",n_rim:"Open rim: pass the thread through the last row twice so it holds. Don\u2019t pull it closed.",start3d:"Watch the start in 3D",start3dSub:"Exactly {n} beads, like your guide.",fig_chick:"Chick",fig_cat:"Cat",fig_bunny:"Bunny",fig_owl:"Owl",body_round:"Round",body_egg:"Egg",body_tall:"Tall",slot_beak:"Beak & nose",slot_wings:"Wings & arms",slot_feet:"Feet",slot_tail:"Tail",slot_top:"Topper",slot_ears:"Ears",v_none:"None",v_small:"Small",v_pointy:"Pointy",v_nose:"Little nose",v_wings_small:"Small wings",v_large:"Large wings",v_arms:"Little arms",v_nubs:"Nubs",v_paws:"Paws",v_claws:"Talons",v_tuft:"Tuft",v_double:"Double",v_long:"Long",v_pom:"Pom-pom",v_sprout:"Sprout",v_bow:"Bow",v_tufts:"Ear tufts",v_cat:"Cat ears",v_bunny:"Bunny ears",v_round:"Round ears",p_body:"Body",p_beak:"Beak",p_nose:"Nose",p_wing:"Wing",p_arm:"Arm",p_foot:"Foot",p_paw:"Paw",p_claw:"Talon",p_tail:"Tail",p_pom:"Pom-pom",p_stem:"Stem",p_leaf:"Leaf",p_knot:"Knot",p_loop:"Loop",p_tuft:"Ear tuft",p_ear:"Ear",close:"Close",hands:"Hands",vOn:"On",vIntro:"Technique clip at start",techWatch:"Watch technique",techExample:"Example",tech_start:"Starting: first ring",tech_increase:"Increase: 2 beads in one gap",tech_skip:"Skip: gap without a bead",tech_stuffing:"Stuffing",tech_closing:"Closing and finishing",tech_sewing:"Sewing on a part",techNote:"AI video, shows the technique only. Bead counts and colours are in your guide.",techOffline:"Clip can\u2019t load right now.",fromPhoto:"From a photo",fromPhotoSub:"Snap your dog, cat & co., get a bead figure",camera:"Camera",gallery:"Gallery",photoColors:"Colors in the photo",aiDetect:"Recognize with AI",aiSends:"The photo is sent to {h} for this.",aiNoKey:"Your key for {h} is missing. Add it in Settings.",aiOff:"AI recognition is off. Pick the figure yourself.",aiBusy:"Recognizing \u2026",aiFound:"Recognized: {n} \u2192 {f}",aiFail:"Recognition failed ({e}). Pick the figure yourself.",pickFig:"Figure",nearest:"Nearest matching figure, not an exact copy. Fine-tune it in Paint afterwards.",createFig:"Create figure",photoFig:"Photo figure",vision:"Photo recognition",vOff:"Off",apiKey:"API key",keyHint:"Free at {h}. Stays on this device only.",getKey:"Get a key",ovhHint:"No key needed, servers in the EU. Free tier with 2 requests per minute; OVH can change it anytime.",keySaved:"Key saved",video:"Video",videoH:"Guide video",vView:"View",vFlow:"Flow",vSpeed:"Speed",vScope:"Scope",slow:"Slow",normal:"Normal",fast:"Fast",thisPiece:"This piece",allPieces:"All pieces",length:"About {s} s",makeVideo:"Create video",recording:"Creating video \u2026 {p} %",ready:"Done: {s} s",saveVideo:"Save",shareVideo:"Share",noVideo:"Your browser can\u2019t record videos.",videoSaved:"Video saved",madeWith:"made with",introV:"Row by row, ready to bead",savedDl:"Saved to Movies/BeadBurrow",tooLong:"Long! Tip: Fast or Whole row.",hintTap:"Tap a bead to paint it",from:"from",open:"Open"}};var Yo=n=>{let e=parseInt(n.slice(1),16);return[e>>16,e>>8&255,e&255]},iv=(n,e,t)=>"#"+(1<<24|n<<16|e<<8|t).toString(16).slice(1);function ia(n,e,t){let i=u=>(u/=255,u>.04045?Math.pow((u+.055)/1.055,2.4):u/12.92),r=i(n),s=i(e),a=i(t),o=(r*.4124+s*.3576+a*.1805)/.95047,l=r*.2126+s*.7152+a*.0722,c=(r*.0193+s*.1192+a*.9505)/1.08883,h=u=>u>.008856?Math.cbrt(u):7.787*u+16/116;return o=h(o),l=h(l),c=h(c),[116*l-16,500*(o-l),200*(l-c)]}var qo=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),rv=yn.map(n=>ia(...Yo(n[1])));function Vp(n){let e=ia(...Yo(n)),t=0,i=1e9;return rv.forEach((r,s)=>{let a=qo(e,r);a<i&&(i=a,t=s)}),yn[t][1]}var na=n=>ia(...Yo(n))[0]<35;async function Gp(n,e=640){let t=URL.createObjectURL(n);try{let i=await new Promise((a,o)=>{let l=new Image;l.onload=()=>a(l),l.onerror=()=>o(new Error("image")),l.src=t}),r=Math.min(1,e/Math.max(i.naturalWidth,i.naturalHeight)),s=document.createElement("canvas");return s.width=Math.max(1,Math.round(i.naturalWidth*r)),s.height=Math.max(1,Math.round(i.naturalHeight*r)),s.getContext("2d").drawImage(i,0,0,s.width,s.height),s}finally{setTimeout(()=>URL.revokeObjectURL(t),1e3)}}function Wp(n,e=6){let i=document.createElement("canvas"),r=96/Math.max(n.width,n.height);i.width=Math.max(1,Math.round(n.width*r)),i.height=Math.max(1,Math.round(n.height*r));let s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,i.width,i.height);let a=s.getImageData(0,0,i.width,i.height).data,o=i.width,l=i.height,c=[],h=[];for(let v=0;v<l;v++)for(let b=0;b<o;b++){let x=(v*o+b)*4;if(a[x+3]<128)continue;let M=ia(a[x],a[x+1],a[x+2]),R=(b/o-.5)*2,T=(v/l-.5)*2,P=Math.exp(-(R*R+T*T)*1.6);(b<2||v<2||b>=o-2||v>=l-2)&&h.push(M),c.push({L:M,rgb:[a[x],a[x+1],a[x+2]],w:P})}let u=[0,1,2].map(v=>{let b=h.map(x=>x[v]).sort((x,M)=>x-M);return b[b.length>>1]||0}),d=c.filter(v=>qo(v.L,u)>14),p=d.length>50?d:c,f=[p.reduce((v,b)=>b.w>v.w?b:v,p[0]).L.slice()];for(;f.length<e;){let v=null,b=-1;for(let x of p){let M=Math.min(...f.map(R=>qo(R,x.L)))*x.w;M>b&&(b=M,v=x)}f.push(v.L.slice())}let g=new Array(p.length).fill(0);for(let v=0;v<12;v++){p.forEach((x,M)=>{let R=0,T=1e9;f.forEach((P,U)=>{let z=qo(P,x.L);z<T&&(T=z,R=U)}),g[M]=R});let b=f.map(()=>[0,0,0,0]);p.forEach((x,M)=>{let R=b[g[M]];R[0]+=x.L[0]*x.w,R[1]+=x.L[1]*x.w,R[2]+=x.L[2]*x.w,R[3]+=x.w}),b.forEach((x,M)=>{x[3]>0&&(f[M]=[x[0]/x[3],x[1]/x[3],x[2]/x[3]])})}let m=f.map((v,b)=>{let x=0,M=0,R=0,T=0,P=0;if(p.forEach((z,N)=>{g[N]===b&&(x+=z.w,M+=z.rgb[0],R+=z.rgb[1],T+=z.rgb[2],P++)}),!P)return null;let U=iv(Math.round(M/P),Math.round(R/P),Math.round(T/P));return{hex:U,bead:Vp(U),weight:x}}).filter(Boolean).sort((v,b)=>b.weight-v.weight),y=m.reduce((v,b)=>v+b.weight,0)||1;m.forEach(v=>v.share=v.weight/y);let _=[];for(let v of m){let b=_.find(x=>x.bead===v.bead);b?b.share+=v.share:_.push({...v})}return _.filter(v=>v.share>.03).slice(0,5)}function Kh(n,e){let t=e.map(l=>l.bead),i=t[0],r=l=>ia(...Yo(l))[0],s=t.find(l=>l!==i&&!na(l)&&r(l)>70&&r(l)>r(i)+8),a={figure:n,colors:{body:i}};if(s&&(a.colors.belly=s),n==="chick"||n==="owl"){let l=t.find(c=>c!==i&&c!==s);l&&(a.colors.beak=l,a.colors.feet=l)}else{let l=t.find(c=>c!==i&&c!==s&&r(c)<r(i)-10&&r(c)>12);l&&n!=="pig"&&(a.colors.ears=l),s&&n!=="pig"&&(a.colors.beak=s,a.colors.feet=s),n==="fox"&&s&&(a.colors.tail=i)}return a.colors.eyes=na(i)?yn[1][1]:yn[17][1],a}var Ko=["body","belly","ears","beak","tail","eyes"],ra={ovh:{label:"OVHcloud (EU)",key:!1,model:"Qwen2.5-VL-72B-Instruct",url:"https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",keyUrl:null,host:"OVHcloud"},gemini:{label:"Google Gemini",key:!0,model:"gemini-2.5-flash",url:"https://generativelanguage.googleapis.com/v1beta/models/",keyUrl:"https://aistudio.google.com/app/apikey",host:"Google"},openrouter:{label:"OpenRouter",key:!0,model:"google/gemma-4-26b-a4b-it:free",url:"https://openrouter.ai/api/v1/chat/completions",keyUrl:"https://openrouter.ai/keys",host:"OpenRouter"}};function Hp(){return`You see a photo of an animal, character, toy or object. A craft app turns it into a small 3D bead-woven keychain figure (seed beads).
Pick the closest options. Answer with JSON only, no prose:
{"name":"short name of what you see in English","name_de":"same in German","figure":"${Hi.join("|")}","body":"${Pt.chick.bodies.join("|")}",
"parts":{${zi.map(n=>`"${n}":"${Pt.chick.slots[n].join("|")}"`).join(",")}},
"colors":{"body":"#rrggbb","belly":"#rrggbb or null","face":"#rrggbb or null","beak":"#rrggbb or null","wings":"#rrggbb or null","feet":"#rrggbb or null","tail":"#rrggbb or null","top":"#rrggbb or null","ears":"#rrggbb or null","eyes":"#rrggbb","cheeks":"#rrggbb or null"}}
Rules for "figure": ALL birds (penguin, duck, chicken, parrot \u2026) = chick, except owls = owl. Rabbits/hares = bunny. Dogs and puppies of every breed = dog. Bears, pandas, koalas, teddies = bear. Mice, hamsters, rats, guinea pigs = mouse. Foxes, red pandas = fox. Pigs = pig. Cats, lions, tigers = cat. Other animals: pick the closest of these by head shape and ears.
Rules for parts: beak "nose" = small nose (cat, mouse, rabbit); "snout" = rounded muzzle (dog, bear); "muzzle" = long pointy snout (fox, pointy dogs); "pignose" = pig snout. ears: "dog" = floppy hanging ears, "round" = small round ears (bear), "mouse" = big round ears, "fox" = big pointy ears, "cat" = small pointy upright ears, "bunny" = long ears, "pig" = small forward-tilted ears. A dog with upright pointy ears gets "fox" or "cat" ears. tail: "wag" = dog, "fluffy" = bushy fox/squirrel tail, "curl" = pig, "stub" = short. wings "arms" = little arms or flippers. top only if really visible ("bow" = ribbon). body "wide" = chubby/broad, "tall" = slim.
Rules for colors: "body" = colour of the BACK and top of the head (the outer coat). "ears" = colour of the ears (often darker on dogs). "beak" = colour of the beak or of the snout/muzzle (often lighter on dogs and bears). "belly" = a different-coloured chest/front patch (e.g. penguin: body black, belly white). "face" = a different-coloured face mask, else null. "eyes" must contrast with the face/body. Use the real colours from the photo, not of the background.`}function sv(n){let e=document.createElement("canvas"),t=Math.min(1,512/Math.max(n.width,n.height));return e.width=Math.round(n.width*t),e.height=Math.round(n.height*t),e.getContext("2d").drawImage(n,0,0,e.width,e.height),e.toDataURL("image/jpeg",.85)}function av(n){let e=String(n).match(/\{[\s\S]*\}/);if(!e)throw new Error("no json");let t=JSON.parse(e[0]),i=a=>typeof a=="string"&&/^#?[0-9a-f]{6}$/i.test(a.trim()),r={};for(let[a,o]of Object.entries(t.colors||{}))r[a]=i(o)?Vp("#"+o.trim().replace("#","")):null;let s={};for(let a of zi){let o=t.parts&&t.parts[a];o&&Fi[a][o]&&(s[a]=o)}return{name:String(t.name||"").slice(0,30),name_de:String(t.name_de||"").slice(0,30),figure:Hi.includes(t.figure)?t.figure:"dog",body:Pt.chick.bodies.includes(t.body)?t.body:null,parts:s,colors:r}}async function $p(n,e,t,i){let r=ra[n];if(!r)throw new Error("provider");if(r.key&&!e)throw new Error("nokey");let s=sv(t),a=s.split(",")[1],o,l;if(n==="gemini"){o=await fetch(r.url+r.model+":generateContent",{method:"POST",signal:i,headers:{"Content-Type":"application/json","x-goog-api-key":e},body:JSON.stringify({contents:[{parts:[{text:Hp()},{inline_data:{mime_type:"image/jpeg",data:a}}]}],generationConfig:{responseMimeType:"application/json",temperature:.2}})});let c=await o.json().catch(()=>({}));if(!o.ok)throw new Error(c.error&&c.error.message||"HTTP "+o.status);l=(((c.candidates||[])[0]||{}).content||{}).parts?.map(h=>h.text||"").join("")||""}else{let c={"Content-Type":"application/json"};r.key&&(c.Authorization="Bearer "+e),n==="openrouter"&&(c["X-Title"]="Bead Burrow"),o=await fetch(r.url,{method:"POST",signal:i,headers:c,body:JSON.stringify({model:r.model,temperature:.2,max_tokens:700,messages:[{role:"user",content:[{type:"text",text:Hp()},{type:"image_url",image_url:{url:s}}]}]})});let h=await o.json().catch(()=>({}));if(!o.ok)throw new Error(h.error&&(h.error.message||h.error)||"HTTP "+o.status);l=h.choices?.[0]?.message?.content||""}return av(l)}var Qh=Zf(Xp(),1);var lv=16766648,cv=8014387,hv=16770778,uv=7316874,dv=5539437,Ae=(n,e,t)=>new I(n,e,t),Zh=n=>n<0?0:n>1?1:n*n*(3-2*n),pv=(n,e,t)=>n+(e-n)*t,ar={slow:{full:1250,quick:640,row:1700},normal:{full:860,quick:420,row:1150},fast:{full:560,quick:270,row:760}};function Qo(n,e){return n.map((t,i)=>i<3||t!==n[i-1]?e.full:e.quick)}var Ei=null;function fv(){if(Ei)return Ei;let n=new Uint8Array([196,196,196,255,232,232,232,255,255,255,255,255]);return Ei=new $s(n,3,1,an),Ei.minFilter=Ei.magFilter=Zt,Ei.generateMipmaps=!1,Ei.needsUpdate=!0,Ei}function is(n,e,t,i=.075){n.computeVertexNormals();let r=new Dt,s=new Je(n,e);if(r.add(s),t){let a=n.clone(),o=a.attributes.position,l=a.attributes.normal;for(let c=0;c<o.count;c++)o.setXYZ(c,o.getX(c)+l.getX(c)*i,o.getY(c)+l.getY(c)*i,o.getZ(c)+l.getZ(c)*i);r.add(new Je(a,t))}return r}function Jh(n,e,t,i=14,r=18,s=!0){let a=new Si(n,!1,"centripetal"),o=a.computeFrenetFrames(r,!1),l=[],c=[],h=(_,v,b,x)=>{let M=l.length/3;for(let R=0;R<=i;R++){let T=R/i*Math.PI*2,P=Math.cos(T),U=Math.sin(T);l.push(_.x+(v.x*P+b.x*U)*x,_.y+(v.y*P+b.y*U)*x,_.z+(v.z*P+b.z*U)*x)}return M},u=[],d=5,p=a.getPointAt(0),f=o.tangents[0];if(s)for(let _=d;_>=1;_--){let v=_/d*Math.PI/2;u.push(h(p.clone().addScaledVector(f,-Math.sin(v)*e),o.normals[0],o.binormals[0],Math.max(.001,Math.cos(v)*e)))}for(let _=0;_<=r;_++){let v=_/r,b=a.getPointAt(v),x=pv(e,t,Math.pow(v,1.25));u.push(h(b,o.normals[_],o.binormals[_],x))}let g=a.getPointAt(1),m=o.tangents[r];for(let _=1;_<=d;_++){let v=_/d*Math.PI/2;u.push(h(g.clone().addScaledVector(m,Math.sin(v)*t),o.normals[r],o.binormals[r],Math.max(.001,Math.cos(v)*t)))}for(let _=0;_<u.length-1;_++)for(let v=0;v<i;v++){let b=u[_]+v,x=u[_+1]+v;c.push(b,b+1,x,b+1,x+1,x)}let y=new nt;return y.setAttribute("position",new Ie(l,3)),y.setIndex(c),y}function jp(n,e,t){let i=new wi(1,28,20);return i.scale(e[0],e[1],e[2]),t&&i.applyMatrix4(new Ue().makeRotationFromEuler(new Qt(t[0],t[1],t[2]))),i.translate(n.x,n.y,n.z),i}function mv(n,e,t,i){let r=n[n.length-1],s=n[n.length-2],a=new I().subVectors(r,s).normalize(),o=new Je(new wi(1,14,8),i);return o.scale.set(e*.62,e*.2,e*.78),o.position.copy(r).addScaledVector(a,-e*.15).addScaledVector(t,e*.86),o.lookAt(o.position.clone().add(a)),o}function qp(n){let e=new Dt,{skin:t,nailM:i,sleeve:r,cuff:s,line:a,cline:o}=n,l=(h,u,d,p)=>{u*=.88,d*=.88,e.add(is(Jh(h,u,d),t,a)),p&&e.add(mv(h,d,p,i))};l([Ae(.85,.95,8.1),Ae(.62,1.32,6.75),Ae(.28,.95,5.55),Ae(.06,.5,5.05)],.6,.5,Ae(.1,1,-.35).normalize()),l([Ae(.75,-1,8.65),Ae(.48,-1.22,7.1),Ae(.16,-.78,5.7),Ae(.04,-.42,5.15)],.66,.54,Ae(0,-1,-.2).normalize()),l([Ae(1.72,.92,8.15),Ae(1.68,1.22,7.05),Ae(1.6,.48,6.38),Ae(1.62,-.25,6.6)],.58,.5),l([Ae(2.42,.72,8.35),Ae(2.44,.98,7.38),Ae(2.38,.3,6.88),Ae(2.4,-.3,7.15)],.55,.48),l([Ae(3.02,.36,8.6),Ae(3.08,.56,7.92),Ae(3,.02,7.58),Ae(3,-.42,7.85)],.48,.42),e.add(is(jp(Ae(1.95,.1,9.25),[1.85,1.2,1.7],[.12,.22,0]),t,a)),e.add(is(jp(Ae(1.05,-.78,8.95),[1,.85,1.15],[0,.2,.35]),t,a)),e.add(is(Jh([Ae(2.05,0,10.3),Ae(2.3,-.2,11.4),Ae(2.55,-.45,12.4)],1.22,1.28,16,6),t,a));let c=is(new Ti(1.5,.42,12,26),s,o,.06);return c.position.set(2.6,-.48,12.55),c.lookAt(Ae(3,-.8,14.5)),e.add(c),e.add(is(Jh([Ae(2.65,-.5,12.7),Ae(3.2,-.9,17),Ae(3.7,-1.25,22)],1.72,1.95,18,8,!1),r,o,.07)),e}var Jo=class{constructor(e){this.v=e;let t=fv(),i={skin:new sr({color:lv,gradientMap:t,emissive:9062954,emissiveIntensity:.3}),nailM:new sr({color:hv,gradientMap:t}),sleeve:new sr({color:uv,gradientMap:t,emissive:1915436,emissiveIntensity:.25}),cuff:new sr({color:dv,gradientMap:t}),line:new en({color:cv,side:Qr}),cline:new en({color:3103302,side:Qr})};this.group=new Dt,this.group.visible=!1,e.scene.add(this.group),this.needle=new Dt;let r=new cn({color:14278115,roughness:.18,metalness:.95,envMapIntensity:1.2}),s=new Je(new Zr(.075,.075,7.2,8),r);s.rotation.x=Math.PI/2,s.position.z=3.6+.12,this.needle.add(s);let a=new Je(new qs(.075,.3,8),r);a.rotation.x=-Math.PI/2,a.position.z=0,this.needle.add(a);let o=new Je(new Ti(.12,.04,6,12),r);o.position.z=7.25,o.rotation.y=Math.PI/2,this.needle.add(o),this.steel=[s,a,o],this.rh=qp(i),this.needle.add(this.rh),this.carry=new Je(e.geo,new cn({roughness:.26,envMapIntensity:.9})),this.carry.scale.setScalar(1),this.needle.add(this.carry),this.group.add(this.needle),this.lh=new Dt;let l=qp(i);l.scale.x=-1,l.position.set(0,0,-5.2),this.lh.add(l),this.group.add(this.lh),this.dish=new Dt;let c=new Je(new Dn([[0,0],[1.9,.05],[2.35,.35],[2.55,.95],[2.45,1],[2.15,.45],[0,.32]].map(h=>new pe(h[0],h[1])),28),new cn({color:16314854,roughness:.4,envMapIntensity:.8}));this.dish.add(c),this.pile=new Kr(e.geo,new cn({roughness:.26,envMapIntensity:.9}),28),this.dish.add(this.pile),this.group.add(this.dish),this.threadMat=new er({color:3116931,transparent:!0,opacity:.85}),this.thread=new tr(new nt().setFromPoints(Array.from({length:24},()=>Ae(0,0,0))),this.threadMat),this.thread.frustumCulled=!1,this.group.add(this.thread),this.xl=["blue","red"].map(h=>{let u=new Je(new nt,new cn({color:h==="blue"?3108822:14172987,roughness:.35,emissive:h==="blue"?3108822:14172987,emissiveIntensity:.25}));return u.frustumCulled=!1,u.visible=!1,this.group.add(u),u}),this.path=null,this.enabled=!0,this.scale=1,e.onClear=()=>this.hide()}setRow(e,t,i,r){this.beads=e,this.colors=t,this.bounds=i;let s=this.v;this.path&&(s.content.remove(this.path),this.path.geometry.dispose());let a=e.map(d=>Ae(d.p[0]+d.n[0]*.55,d.p[1]+d.n[1]*.55,d.p[2]+d.n[2]*.55));this.path=new tr(new nt().setFromPoints(a.length?a:[Ae(0,0,0)]),this.threadMat),this.path.frustumCulled=!1,this.path.geometry.setDrawRange(0,0),s.content.add(this.path);let o=[...new Set(t)],l=new Ue,c=new on,h=new Qt,u=new Le;for(let d=0;d<this.pile.count;d++){let p=d*2.399,f=.35+Math.sqrt(d/this.pile.count)*1.55;h.set(Math.sin(d*7.1)*1.4,d*1.3,Math.cos(d*3.7)),c.setFromEuler(h),l.compose(Ae(Math.cos(p)*f,.5+d%3*.12+(1.55-f)*.18,Math.sin(p)*f),c,Ae(.9,.9,.9)),this.pile.setMatrixAt(d,l),this.pile.setColorAt(d,u.set(o[d%o.length]||"#e8c35a"))}this.pile.instanceMatrix.needsUpdate=!0,this.pile.instanceColor&&(this.pile.instanceColor.needsUpdate=!0),this.prevRow=r||null,this.lastTip=null}_mode(e){if(this.xmode===e)return;this.xmode=e,this.steel.forEach(i=>i.visible=!e),this.dish.visible=!e,this.thread.visible=!e,this.xl.forEach(i=>i.visible=e);let t=e?this.xs||1.5:1;this.needle.scale.setScalar(t),this.lh.scale.setScalar(t),e&&(this.carry.visible=!1)}holdLines(e,t,i={}){let r=this.v;if(!this.enabled){this.hide();return}this.xs=i.scale||1.5,this._mode(!0),this.path&&(this.path.visible=!1),r.pivot.rotation.set(r.pitch,r.yaw,0,"XYZ"),r.scene.updateMatrixWorld(!0),this.group.visible=!0;let s=this._w(e),a=this._wn(t),o=r.radius,l=this.xs,c=s.clone().addScaledVector(a,.5),h=Ae(-o*1.02,-o*.42,o*.55),u=Ae(o*1.02,-o*.42,o*.55),d=Ae(-.5,-.38,.78).normalize(),p=Ae(.5,-.38,.78).normalize();this.needle.position.copy(u).addScaledVector(p,-5*l),this.needle.lookAt(this.needle.position.clone().add(p)),this.lh.position.copy(h),this.lh.lookAt(h.clone().add(d));let f=(m,y,_,v)=>{let b=y.clone().lerp(_,.5);b.y-=.35+y.distanceTo(_)*.1,b.x+=v*.2;let x=_.clone().add(Ae(v*.35,-1.4,.2)),M=new Si([s.clone(),y,b,_,x],!1,"centripetal");m.geometry.dispose(),m.geometry=new rr(M,48,.07,6,!1)},g=i.t?this._wn(i.t):Ae(1,0,0);g.x>0&&g.negate(),f(this.xl[0],c.clone().addScaledVector(g,.35),h,-1),f(this.xl[1],c.clone().addScaledVector(g,-.35),u,1),this.debug={x:!0,lp:h.toArray(),rp:u.toArray(),J:s.toArray()},r.dirty=!0}hide(){this.group.visible=!1,this.path&&(this.path.visible=!1),this.v.dirty=!0}dispose(){this.hide()}_w(e){return Ae(e[0],e[1],e[2]).applyMatrix4(this.v.content.matrixWorld)}_wn(e){return Ae(e[0],e[1],e[2]).transformDirection(this.v.content.matrixWorld)}pose(e,t,i,r="bead"){let s=this.v;if(!this.enabled||!this.beads||!this.beads.length){this.hide();return}s.pivot.rotation.set(s.pitch,s.yaw,0,"XYZ"),s.scene.updateMatrixWorld(!0),this._mode(!1),this.group.visible=!0,this.path.visible=!0;let a=Math.max(3.6,this.bounds.r),o=this.beads.length;e=Math.max(0,Math.min(o-1,e));let l=this.beads[e],c=this._w(l.p),h=this._wn(l.n),u=c.clone().addScaledVector(h,.05),d=Ae(a*.62+1.4,-a*.55-.3,a*.55+1.2);this.dish.position.copy(d),this.dish.scale.setScalar(1);let p=d.clone().add(Ae(0,2.2,0)),f=d.clone().add(Ae(0,.55,0)),g=i>0?this._w(this.beads[Math.min(i-1,o-1)].p):u.clone(),m=h.clone().multiplyScalar(1.6).add(Ae(.4,.8,.9)),y,_=!1;if(r==="row")y=u.clone().addScaledVector(h,.25+.25*Math.sin(t*Math.PI));else{let G=this.lastTip||g.clone().add(m);if(t<.3){let L=Zh(t/.3);y=G.clone().lerp(p,L),y.y+=Math.sin(L*Math.PI)*1.2}else if(t<.42){let L=(t-.3)/.12;y=p.clone().lerp(f,Math.sin(L*Math.PI)),_=L>.5}else if(t<.82){let L=Zh((t-.42)/.4),X=u.clone().addScaledVector(h,1.6);y=p.clone().lerp(X,L),y.y+=Math.sin(L*Math.PI)*1.4,y.z+=Math.sin(L*Math.PI)*.8,L>.75&&y.lerp(u,(L-.75)/.25),_=!0}else{let L=Zh((t-.82)/.18);y=u.clone().lerp(u.clone().add(m),L*.75)}}let v=Ae(.58,-.2,.79).normalize();r!=="row"&&t>=.6&&t<.9&&v.lerp(h.clone().add(Ae(.5,.1,.6)).normalize(),.35).normalize(),this.needle.position.copy(y),this.needle.lookAt(y.clone().add(v)),this.carry.visible=_,_&&(this.carry.material.color.set(this.colors[e]),this.carry.position.set(0,0,t<.42?.45:.45+(t>.74?(t-.74)*4:0)),this.carry.rotation.set(0,0,0));let b=this.bounds,x=b.ringR||a*.8,M=b.rowY||0,R=b.cx||0,T=Ae(R-x+.8,M-.1,.5);this.lh.position.copy(T),this.lh.lookAt(T.clone().add(Ae(-.62,-.3,.72)));let P=Ae(0,0,7.25).applyMatrix4(this.needle.matrixWorld),U=i>0?this._w(this.beads[i-1].p):this.prevRow?this._w(this.prevRow.p):c.clone().add(Ae(0,-.6,0)),z=this.thread.geometry.attributes.position,N=P.clone().lerp(U,.5);N.y-=1.2+P.distanceTo(U)*.12;for(let G=0;G<24;G++){let L=G/23,X=U.clone().multiplyScalar((1-L)*(1-L)).add(N.clone().multiplyScalar(2*L*(1-L))).add(P.clone().multiplyScalar(L*L));z.setXYZ(G,X.x,X.y,X.z)}z.needsUpdate=!0,this.path.geometry.setDrawRange(0,i),r!=="row"&&t>=.82&&(this.lastTip=y.clone()),this.debug={j:e,ph:t,placed:i,carry:_,carryColor:"#"+this.carry.material.color.getHexString(),want:this.colors[e],tipToTarget:y.distanceTo(u)},s.dirty=!0}};var Ai={slow:{bead:110,row:900,hold:450},normal:{bead:55,row:520,hold:280},fast:{bead:24,row:260,hold:140}},gv=1800,vv=2800;function sa(){if(typeof MediaRecorder>"u"||!HTMLCanvasElement.prototype.captureStream)return null;let n=["video/mp4;codecs=avc1.42E01E","video/mp4;codecs=avc1","video/mp4"],e=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"];for(let t of n.concat(e))try{if(MediaRecorder.isTypeSupported(t))return t}catch{}return""}function eu(n,e,t,i={}){let r=Ai[t]||Ai.normal,s=ar[t]||ar.normal,a=[{kind:"title",dur:gv}];i.clip&&a.push({kind:"clip",dur:i.clip.ms}),n.forEach((l,c)=>l.piece.woven.rows.forEach((h,u)=>{let d,p=null,f=null;if(i.hands&&e==="bead"){p=Qo(i.colorsOf(l,u),s),f=[];let g=0;p.forEach(m=>{f.push(g),g+=m}),d=g+r.hold}else i.hands?d=s.row+r.hold:d=e==="bead"?h.count*r.bead+r.hold:r.row;a.push({kind:"row",g:l,gi:c,r:u,dur:d,durs:p,starts:f})})),a.push({kind:"end",dur:vv});let o=0;return a.forEach(l=>{l.t0=o,o+=l.dur}),{segs:a,total:o}}function rs(n,e,t){let i=e.split(/\s+/),r=[],s="";for(let a of i){let o=s?s+" "+a:a;n.measureText(o).width>t&&s?(r.push(s),s=a):s=o}return s&&r.push(s),r}function Ot(n,e,t,i,r,s){n.beginPath(),n.moveTo(e+s,t),n.arcTo(e+i,t,e+i,t+r,s),n.arcTo(e+i,t+r,e,t+r,s),n.arcTo(e,t+r,e,t,s),n.arcTo(e,t,e+i,t,s),n.closePath()}var ot='ui-rounded,"SF Pro Rounded",-apple-system,system-ui,"Segoe UI",Roboto,sans-serif';async function Yp(n){let e=sa();if(e===null)throw new Error("unsupported");let t=720,i=1280,r=document.createElement("canvas");r.width=t,r.height=i;let s=r.getContext("2d"),a=document.createElement("canvas");a.width=a.height=640;let o=a.getContext("2d"),l=n.viewer,c={yaw:l.yaw,pitch:l.pitch,zoom:l.zoom,pr:l.renderer.getPixelRatio(),margin:l.margin},h=l.resize;l.resize=()=>{},l.renderer.setPixelRatio(1),l.renderer.setSize(720,720,!1),l.camera.aspect=1,l.camera.updateProjectionMatrix(),l._w=l._h=720,l.zoom=1,l._fit&&l._fit(),r.style.cssText="position:fixed;left:0;top:0;width:2px;height:2px;opacity:0.01;pointer-events:none;z-index:-1",document.body.appendChild(r);let u=r.captureStream(0),d=u.getVideoTracks()[0],p=()=>{d&&d.requestFrame&&d.requestFrame()},f=new MediaRecorder(u,e?{mimeType:e,videoBitsPerSecond:5e6}:{videoBitsPerSecond:5e6}),g=[];f.ondataavailable=L=>{L.data&&L.data.size&&g.push(L.data)};let m=new Promise(L=>f.onstop=L),y=!!n.hands&&n.view!=="2d",{segs:_,total:v}=eu(n.list,n.mode,n.speed,{hands:y,colorsOf:n.colorsOf,clip:n.clip?{ms:n.clip.ms}:null});y&&(l.margin=1.6,l._fit());let b=-1,x=null,M=0,R=Ai[n.speed]||Ai.normal,T=(L,X)=>{let V=L.g.piece.woven.rows[L.r].count;return n.mode==="bead"?Math.max(1,Math.min(V,Math.ceil((X-L.t0)/R.bead))):V},P=L=>{let X=_.findIndex(de=>L<de.t0+de.dur);X<0&&(X=_.length-1);let V=_[X],se=Math.min(1,(L-V.t0)/V.dur);if(X!==b){if(b=X,V.kind==="title"&&(n.showFull(),l.pitch=l.tPitch=.15,M=-.6),V.kind==="row"&&n.real&&(Object.values(n.real.videos).forEach(de=>{try{de.pause()}catch{}}),V._rk=n.real.keyOf(V.g,V.r),V._rv=n.real.videos[V._rk],V._rv))try{V._rv.loop=!0,V._rv.currentTime=0,V._rv.play()}catch{}if(V.kind==="row"&&(x=n.showRow(V.g,V.r,y),V.r===0&&(M=l.yaw-0),l.pitch=l.tPitch=y?.36:.42),V.kind==="clip")try{n.clip.video.currentTime=0,n.clip.video.play()}catch{}if(V.kind!=="clip"&&n.clip)try{n.clip.video.pause()}catch{}}if(V.kind==="end"){s.fillStyle="#1a1030",s.fillRect(0,0,t,i),window.__psLogo&&window.__psLogo(s,t/2,i/2-40,2.1,(L-V.t0)/1e3),s.globalAlpha=Math.min(1,(L-V.t0)/700),s.fillStyle="#d9cfee",s.textAlign="center",s.font=`700 30px ${ot}`,s.fillText(n.labels.made,t/2,i-170),s.font=`800 40px ${ot}`,s.fillStyle="#ffe9a8",s.fillText("Bead Burrow",t/2,i-115),s.globalAlpha=1;return}if(s.fillStyle="#f6efe4",s.fillRect(0,0,t,i),V.kind==="clip"){s.textAlign="left",s.fillStyle="#8e7f75",s.font=`800 24px ${ot}`,s.fillText("BEAD BURROW",44,74),s.fillStyle="#3d3330",s.font=`900 50px ${ot}`,s.fillText(n.clip.title,44,136),s.save(),Ot(s,32,160,656,520,44),s.clip();try{s.drawImage(n.clip.video,32,170,656,656)}catch{}s.restore(),s.fillStyle="#2f2724",Ot(s,44,858,330,50,25),s.fill(),s.fillStyle="#fff",s.font=`900 24px ${ot}`,s.textAlign="center",s.fillText(n.clip.badge,209,891),s.textAlign="left",s.fillStyle="#3d3330",s.font=`700 30px ${ot}`,rs(s,n.clip.note,632).slice(0,4).forEach((de,fe)=>s.fillText(de,44,962+fe*40)),s.fillStyle="#e8dccb",Ot(s,44,1226,632,10,5),s.fill(),s.fillStyle="#6e9a7c",Ot(s,44,1226,Math.max(10,632*L/v),10,5),s.fill();return}s.textAlign="left",s.fillStyle="#8e7f75",s.font=`800 24px ${ot}`,s.fillText("BEAD BURROW",44,74),s.fillStyle="#3d3330",s.font=`900 50px ${ot}`,s.fillText(n.title,44,136),s.save(),Ot(s,32,160,656,520,44),s.fillStyle="#fffaf1",s.fill(),s.strokeStyle="#e2d4bf",s.lineWidth=2,s.stroke(),s.clip();let ae=M+L/1e3*.45;if(V.kind==="title"||n.view!=="2d"){if(V.kind==="row"&&y){let de=V.g.piece.woven.rows[V.r].count,fe=L-V.t0,Z,ne,te;if(n.mode==="bead"){for(Z=0;Z<de-1&&fe>=V.starts[Z+1];)Z++;ne=Math.min(1,(fe-V.starts[Z])/V.durs[Z]),te=Z+(ne>=.82?1:0)}else{let E=ar[n.speed]||ar.normal;ne=Math.min(1,fe/E.row),te=Math.min(de,Math.floor(ne*de+(ne>=1?1:0))),Z=Math.min(de-1,te)}fe>=V.dur-(Ai[n.speed]||Ai.normal).hold&&(te=de),l.setCount(x.id,x.base+te),V._k=te;let ce=x.yawFor(Z)-l.yaw;ce=((ce+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,l.yaw=l.tYaw=l.yaw+ce*.18,te>=de&&fe>=V.dur-(Ai[n.speed]||Ai.normal).hold?n.hands.pose(de-1,1,de,n.mode):n.hands.pose(Z,ne,te,n.mode),l.renderNow()}else{if(V.kind==="row"){let de=T(V,L);l.setCount(x.id,x.base+de),V._k=de}V.kind==="title"&&n.hands&&n.hands.hide(),l.yaw=l.tYaw=ae,l.renderNow()}s.drawImage(l.renderer.domElement,0,0,720,720,40,168,640,504)}else{let de=n.mode==="bead"?T(V,L):null;V._k=de,n.drawDiagram(o,640,640,V.g,V.r,de),s.drawImage(a,40,168,640,504)}if(s.restore(),V.kind==="row"&&n.real&&V._rv){s.save(),Ot(s,32,692,656,150,24),s.fillStyle="#fffaf1",s.shadowColor="rgba(80,50,30,.2)",s.shadowBlur=12,s.fill(),s.shadowBlur=0,s.strokeStyle="#e2d4bf",s.lineWidth=2,s.stroke(),s.restore(),s.save(),Ot(s,32,692,150,150,24),s.clip();try{s.drawImage(V._rv,32,692,150,150)}catch{}s.restore(),s.fillStyle="#ffd23f",Ot(s,198,708,200,26,8),s.fill(),s.fillStyle="#2f2724",s.font=`900 14px ${ot}`,s.textAlign="center",s.fillText(n.real.badge.toUpperCase(),298,726),s.fillStyle="#3d3330",s.font=`800 26px ${ot}`,s.textAlign="left",s.fillText(n.real.cap(V._rk),198,770)}if(V.kind==="row"&&n.view==="both"&&(n.drawDiagram(o,640,640,V.g,V.r,n.mode==="bead"?V._k:null),s.save(),Ot(s,446,190,230,230,30),s.fillStyle="#fffcf6",s.shadowColor="rgba(80,50,30,.25)",s.shadowBlur=18,s.fill(),s.shadowBlur=0,s.strokeStyle="#e2d4bf",s.stroke(),s.clip(),s.drawImage(a,446,190,230,230),s.restore()),V.kind==="title")s.fillStyle="#3d3330",s.font=`800 36px ${ot}`,s.textAlign="left",s.fillText(n.subtitle,44,900),s.fillStyle="#8e7f75",s.font=`700 28px ${ot}`,s.fillText(n.labels.intro,44,948);else{let de=V.g.piece.woven.rows,fe=de[V.r];s.fillStyle="#2f2724",Ot(s,44,858,210,50,25),s.fill(),s.fillStyle="#fff",s.font=`900 26px ${ot}`,s.textAlign="center",s.fillText(`${n.labels.row} ${V.r+1} / ${de.length}`,149,892),s.textAlign="left",s.fillStyle="#3d3330",s.font=`800 30px ${ot}`,s.fillText(`${n.pieceName(V.g)} \xB7 ${fe.count} ${n.labels.beads}`,274,893),s.font=`700 32px ${ot}`,s.fillStyle="#3d3330";let Z=rs(s,n.instrText(V.g,V.r),632).slice(0,5);Z.forEach((ue,ce)=>s.fillText(ue,44,962+ce*42));let ne=44,te=962+Z.length*42+18;for(let[ue,ce,E]of n.seq(V.g,V.r)){let w=`${ce} \xD7${E}`;s.font=`800 24px ${ot}`;let B=s.measureText(w).width+56;if(ne+B>676&&(ne=44,te+=50),te>1190)break;Ot(s,ne,te,B,40,20),s.fillStyle="#fff",s.fill(),s.strokeStyle="#e2d4bf",s.lineWidth=2,s.stroke(),s.beginPath(),s.arc(ne+22,te+20,13,0,Math.PI*2),s.fillStyle=ue,s.fill(),s.fillStyle="#3d3330",s.fillText(w,ne+42,te+29),ne+=B+10}}s.fillStyle="#e8dccb",Ot(s,44,1226,632,10,5),s.fill(),s.fillStyle="#6e9a7c",Ot(s,44,1226,Math.max(10,632*L/v),10,5),s.fill()},U={n:0,ms:0};P(0),f.start(250),p();let z=performance.now();if(await new Promise(L=>{let X=()=>{if(n.cancelled&&n.cancelled()){L();return}let V=performance.now()-z,se=performance.now();if(P(Math.min(V,v-1)),p(),U.n++,U.ms+=performance.now()-se,n.onProgress&&n.onProgress(Math.min(1,V/v)),V>=v){L();return}setTimeout(X,33.333333333333336)};X()}),await new Promise(L=>setTimeout(L,150)),f.stop(),await m,u.getTracks().forEach(L=>L.stop()),r.remove(),window.__bbVideoStats={frames:U.n,avgMs:U.n?U.ms/U.n:0},l.renderer.setPixelRatio(c.pr),l.zoom=c.zoom,l.yaw=l.tYaw=c.yaw,l.pitch=l.tPitch=c.pitch,l.resize=h,l.margin=c.margin,n.hands&&n.hands.hide(),n.real&&Object.values(n.real.videos).forEach(L=>{try{L.pause()}catch{}}),n.clip)try{n.clip.video.pause()}catch{}if(l._w=l._h=null,l.resize(),n.cancelled&&n.cancelled())return null;let N=(e||g[0]?.type||"video/webm").split(";")[0],G=new Blob(g,{type:N});if(N.includes("webm"))try{G=await(0,Qh.default)(G,Math.round(performance.now()-z-150),{logger:!1})}catch{}return{blob:G,type:N,ext:N.includes("mp4")?"mp4":"webm",seconds:v/1e3}}function tu(n,e){let s=[{kind:"title",dur:1800}];n.forEach((o,l)=>s.push({kind:"step",i:l,dur:(o.plan.duration||2e3)+700,step:o})),s.push({kind:"end",dur:2400});let a=0;return s.forEach(o=>{o.t0=a,a+=o.dur}),{segs:s,total:a}}async function nu(n){let e=sa();if(e===null)throw new Error("unsupported");let t=720,i=1280,r=document.createElement("canvas");r.width=t,r.height=i;let s=r.getContext("2d"),a=document.createElement("canvas");a.width=640,a.height=420;let o=a.getContext("2d"),{segs:l,total:c}=tu(n.steps,n.speed);r.style.cssText="position:fixed;left:0;top:0;width:2px;height:2px;opacity:0.01;pointer-events:none;z-index:-1",document.body.appendChild(r);let h=r.captureStream(0),u=h.getVideoTracks()[0],d=()=>{u&&u.requestFrame&&u.requestFrame()},p=new MediaRecorder(h,e?{mimeType:e,videoBitsPerSecond:5e6}:{videoBitsPerSecond:5e6}),f=[];p.ondataavailable=b=>{b.data&&b.data.size&&f.push(b.data)};let g=new Promise(b=>p.onstop=b),m=b=>{s.fillStyle="#f6efe4",s.fillRect(0,0,t,i);let x=l.find((R,T)=>b>=R.t0&&b<R.t0+R.dur)||l[l.length-1],M=b-x.t0;if(x.kind==="title"||x.kind==="end")s.fillStyle="#3d3330",s.textAlign="center",s.font=`800 24px ${ot}`,s.fillStyle="#8e7f75",s.fillText("BEAD BURROW",t/2,420),s.font=`900 54px ${ot}`,s.fillStyle="#3d3330",s.fillText(n.title||"Bead Burrow",t/2,500),s.font=`700 28px ${ot}`,s.fillStyle="#6a5a50",rs(s,n.subtitle||"",600).forEach((R,T)=>s.fillText(R,t/2,560+T*36)),x.kind==="end"&&(s.font=`700 28px ${ot}`,s.fillStyle="#8e7f75",s.fillText(n.labels&&n.labels.made||"",t/2,900),s.font=`800 36px ${ot}`,s.fillStyle="#6e9a7c",s.fillText("Bead Burrow",t/2,950)),s.textAlign="left";else{let R=x.step,T=R.plan,P=Math.max(0,Math.min(T.duration,M)),U=n.sample(T,P);o.clearRect(0,0,640,420),n.draw(o,640,420,U),s.fillStyle="#8e7f75",s.font=`800 22px ${ot}`,s.fillText("BEAD BURROW",40,56),s.fillStyle="#3d3330",s.font=`900 32px ${ot}`;let z=`${n.labels&&n.labels.step||"Schritt"} ${R.i+1} / ${n.totalSteps||n.steps.length}`;s.fillText(z,40,100),R.title&&(s.font=`800 28px ${ot}`,s.fillText(R.title.replace(/\s+/g," ").slice(0,42),40,142));let N=32,G=168,L=656,X=Math.round(L*420/640);Ot(s,N,G,L,X,22),s.fillStyle="#fffcf6",s.fill(),s.drawImage(a,N,G,L,X);let V=G+X+36,se=(U.cap||"")+(U.sub?" \u2014 "+U.sub:"");se&&(s.fillStyle="#3d3330",s.font=`700 26px ${ot}`,rs(s,se,640).slice(0,3).forEach((de,fe)=>{s.fillText(de,40,V+fe*34)}),V+=34*Math.min(3,rs(s,se,640).length)+12),s.fillStyle="#5a4a40",s.font=`600 24px ${ot}`;let ae=0;(R.lines||[]).forEach((de,fe)=>{rs(s,fe+1+". "+de,640).forEach(Z=>{V+ae*32<1200&&s.fillText(Z,40,V+ae*32),ae++})})}s.fillStyle="#e8dccb",Ot(s,40,1230,640,10,5),s.fill(),s.fillStyle="#6e9a7c",Ot(s,40,1230,Math.max(10,640*b/c),10,5),s.fill()};m(0),p.start(250),d();let y=performance.now();if(await new Promise(b=>{let x=()=>{if(n.cancelled&&n.cancelled()){b();return}let M=performance.now()-y;if(m(Math.min(M,c-1)),d(),n.onProgress&&n.onProgress(Math.min(1,M/c)),M>=c){b();return}setTimeout(x,33.333333333333336)};x()}),await new Promise(b=>setTimeout(b,150)),p.stop(),await g,h.getTracks().forEach(b=>b.stop()),r.remove(),n.cancelled&&n.cancelled())return null;let _=(e||f[0]?.type||"video/webm").split(";")[0],v=new Blob(f,{type:_});if(_.includes("webm"))try{v=await(0,Qh.default)(v,Math.round(performance.now()-y-150),{logger:!1})}catch{}return{blob:v,type:_,ext:_.includes("mp4")?"mp4":"webm",seconds:c/1e3}}var Ve=(n,e,t={})=>({pass:n,red:e,blue:0,join:"cross",...t}),_v={xball:{id:"xball",cat:"xmas",beadMM:8,lineMM:.6,lineCM:140,lineNote:"line",source:{title:"\u041A\u0430\u043A \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u041D\u041E\u0412\u041E\u0413\u041E\u0414\u041D\u0418\u0419 \u0428\u0410\u0420\u0418\u041A \u0438\u0437 \u0431\u0443\u0441\u0438\u043D? \u0420\u043E\u0436\u0434\u0435\u0441\u0442\u0432\u0435\u043D\u0441\u043A\u0438\u0439 \u0434\u0435\u043A\u043E\u0440 \u043D\u0430 \u0435\u043B\u043A\u0443",channel:"Stacia Ivanova Beads",url:"https://www.youtube.com/watch?v=AdE9cd4U1aA"},rounds:[[{start:5,join:"cross",red:5,blue:0,pass:0},Ve(0,5),Ve(1,4),Ve(1,4),Ve(1,4),Ve(2,2,{blue:1,side:!0,join:"loop"})],[Ve(0,4),Ve(2,3),Ve(1,3),Ve(2,3),Ve(1,3),Ve(2,3),Ve(1,3),Ve(2,3),Ve(1,3),Ve(3,2,{side:!0,join:"loop"})],[Ve(1,4),Ve(2,3),Ve(2,3),Ve(2,3),Ve(2,3,{join:"loop",firm:!0}),Ve(2,3),Ve(2,3),Ve(2,3),Ve(2,3),Ve(3,2,{side:!0,join:"loop"})],[Ve(1,4),Ve(2,2),Ve(2,3),Ve(2,2),Ve(2,3),Ve(2,2),Ve(2,3),Ve(2,2),Ve(2,3),Ve(3,1,{side:!0,join:"loop"})],[Ve(1,3,{back:1}),Ve(3,2),Ve(3,2),Ve(3,2),Ve(4,1,{side:!0})]],finish:{ring:5,hide:5}}};function bv(n){let e=0,t=[],i=[],r=[],s=(h,u)=>{let d={id:e++,link:h,line:u,faces:[]};return t.push(d),d.id},a=[],o=-1,l=0;n.rounds.forEach((h,u)=>{let d=[];h.forEach((p,f)=>{let g=l++;if(p.start){let N=Array.from({length:p.start},()=>s(g,"red"));a=N.slice(),o=N[N.length-1];let G={id:i.length,link:g,beads:N.slice()};i.push(G),r.push({i:g,round:u,k:f,def:p,face:G.id,C:null,passed:[],back:[],red:N,blue:[],join:o,size:N.length,start:!0}),d[f]=N;return}let m=a.indexOf(o);if(m<0)throw new Error("crossing bead lost at link "+(g+1));let y=[];for(let N=1;N<=(p.back||0);N++)y.unshift(a[(m-N+a.length)%a.length]);let _=[];for(let N=1;N<=p.pass;N++)_.push(a[(m+N)%a.length]);if(p.side){let G=r.find(L=>L.round===u&&L.k===(u===0?1:0)).redOrder[0];if(_[_.length-1]!==G)throw new Error(`link ${g+1}: side bead mismatch`)}let v=Array.from({length:p.red},()=>s(g,"red")),b=Array.from({length:p.blue||0},()=>s(g,"blue")),x,M;b.length?(x=[...v,...b.slice().reverse()],M=v[v.length-1]):(x=v.slice(),M=v[v.length-1]);let R=(m-y.length+a.length)%a.length,T=y.length+1+_.length,P=a.slice(R).concat(a.slice(0,R));a=x.concat(P.slice(T));let U=[...y,o,..._,...x.slice().reverse()],z={id:i.length,link:g,beads:U};i.push(z),r.push({i:g,round:u,k:f,def:p,face:z.id,C:o,passed:_,back:y,red:v,blue:b,join:M,redOrder:v,size:U.length}),o=M})});let c={id:i.length,link:-1,beads:a.slice(),finish:!0};return i.push(c),i.forEach(h=>h.beads.forEach(u=>t[u].faces.push(h.id))),{beads:t,faces:i,links:r,top:c}}function xv(n){let e=n.beads.map(()=>new Set);for(let s of n.faces){let a=s.beads;for(let o=0;o<a.length;o++){let l=a[o],c=a[(o+1)%a.length];e[l].add(c),e[c].add(l)}}let t=[],i=new Map;for(let s of n.faces){let a=s.beads;for(let o=0;o<a.length;o++){let l=a[o],c=a[(o+1)%a.length],u=[...e[l]].filter(f=>f!==c&&e[c].has(f)).filter(f=>!a.includes(f)),d=[l,c,...u.slice(0,1)].sort((f,g)=>f-g),p=d.join(",");i.has(p)||(i.set(p,t.length),t.push(d))}}let r=n.beads.map(()=>[]);return t.forEach((s,a)=>s.forEach(o=>r[o].push(a))),{verts:t,ends:r,nb:e}}function Mv(n,e){let t=[];n.beads.forEach(a=>{a.faces.length!==2&&t.push(`bead ${a.id} in ${a.faces.length} rings`)}),e.verts.forEach((a,o)=>{a.length!==3&&t.push(`vertex ${o} has ${a.length} beads`)}),e.ends.forEach((a,o)=>{a.length!==2&&t.push(`bead ${o} has ${a.length} ends`)});let i=e.verts.length,r=n.beads.length,s=n.faces.length;return i-r+s!==2&&t.push(`Euler ${i}-${r}+${s}=${i-r+s}`),{ok:!t.length,errs:t,V:i,E:r,F:s}}function Sv(n,e){let t=n.map(r=>r.slice()),i=Array.from({length:e},(r,s)=>Array.from({length:e},(a,o)=>+(s===o)));for(let r=0;r<60;r++){let s=0;for(let a=0;a<e;a++)for(let o=a+1;o<e;o++)s+=t[a][o]*t[a][o];if(s<1e-18)break;for(let a=0;a<e;a++)for(let o=a+1;o<e;o++){if(Math.abs(t[a][o])<1e-14)continue;let l=(t[o][o]-t[a][a])/(2*t[a][o]),c=Math.sign(l||1)/(Math.abs(l)+Math.sqrt(l*l+1)),h=1/Math.sqrt(c*c+1),u=c*h;for(let d=0;d<e;d++){let p=t[d][a],f=t[d][o];t[d][a]=h*p-u*f,t[d][o]=u*p+h*f}for(let d=0;d<e;d++){let p=t[a][d],f=t[o][d];t[a][d]=h*p-u*f,t[o][d]=u*p+h*f}for(let d=0;d<e;d++){let p=i[d][a],f=i[d][o];i[d][a]=h*p-u*f,i[d][o]=u*p+h*f}}}return{vals:t.map((r,s)=>r[s]),vecs:i}}var ii=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Ci=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],aa=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],oa=n=>Math.hypot(n[0],n[1],n[2]),Ri=n=>aa(n,1/(oa(n)||1));function wv(n,e){let t=e.verts.length,i=Array.from({length:t},()=>new Set);e.ends.forEach(([x,M])=>{i[x].add(M),i[M].add(x)});let r=Array.from({length:t},(x,M)=>Array.from({length:t},(R,T)=>M===T?i[M].size:i[M].has(T)?-1:0)),{vals:s,vecs:a}=Sv(r,t),o=s.map((x,M)=>[x,M]).sort((x,M)=>x[0]-M[0]).map(x=>x[1]),l=Array.from({length:t},(x,M)=>Ri([a[M][o[1]],a[M][o[2]],a[M][o[3]]])),c=x=>Ri(x.reduce((M,R)=>Ci(M,Ci(l[e.ends[R][0]],l[e.ends[R][1]])),[0,0,0])),h=c(n.faces[0].beads),u=c(n.top.beads),d=Ri(ii(u,h)),p=Math.abs(d[1])<.9?[0,1,0]:[1,0,0],f=Ri([d[1]*p[2]-d[2]*p[1],d[2]*p[0]-d[0]*p[2],d[0]*p[1]-d[1]*p[0]]),g=[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]];l=l.map(x=>[x[0]*f[0]+x[1]*f[1]+x[2]*f[2],x[0]*d[0]+x[1]*d[1]+x[2]*d[2],x[0]*g[0]+x[1]*g[1]+x[2]*g[2]]);for(let x=0;x<900;x++){let M=l.map(()=>[0,0,0]),R=0;e.ends.forEach(([T,P])=>{R+=oa(ii(l[T],l[P]))}),R/=e.ends.length,e.ends.forEach(([T,P])=>{let U=ii(l[P],l[T]),z=oa(U),N=aa(U,(z-R)/(z||1)*.25);M[T]=Ci(M[T],N),M[P]=ii(M[P],N)});for(let T=0;T<t;T++)for(let P=T+1;P<t;P++){let U=ii(l[P],l[T]),z=Math.max(1e-4,U[0]*U[0]+U[1]*U[1]+U[2]*U[2]),N=aa(U,6e-4/(z*Math.sqrt(z)));M[T]=ii(M[T],N),M[P]=Ci(M[P],N)}l=l.map((T,P)=>Ri(Ci(T,M[P])))}{let x=P=>Ri(n.faces[P].beads.reduce((U,z)=>Ci(U,Ci(l[e.ends[z][0]],l[e.ends[z][1]])),[0,0,0])),M=n.links.find(P=>P.round===1&&P.k===0),R=x(M.face),T=x(n.links[M.i+1].face);R[2]*T[0]-R[0]*T[2]>0&&(l=l.map(P=>[-P[0],P[1],P[2]]))}let m=0;e.ends.forEach(([x,M])=>{m+=oa(ii(l[x],l[M]))}),m/=e.ends.length;let y=1.04/m;l=l.map(x=>aa(x,y));let _=y,v=n.beads.map((x,M)=>{let[R,T]=e.ends[M],P=aa(Ci(l[R],l[T]),.5),U=Ri(ii(l[T],l[R]));return{id:M,p:P,n:Ri(P),t:U,a:l[R],b:l[T]}}),b=e.ends.map(([x,M])=>oa(ii(l[x],l[M])));return{verts:l,beads:v,R:_,spread:Math.max(...b)/Math.min(...b)}}var iu={};function ss(n){if(iu[n])return iu[n];let e=_v[n],t=bv(e),i=xv(t),r=Mv(t,i),s=wv(t,i);return iu[n]={pat:e,sim:t,topo:i,chk:r,lay:s,total:t.beads.length}}function Pi(n,e,t){let i=n.colors||{};if(i.mode==="rounds"&&i.rounds){let r=t.links[e.link];return i.rounds[r.round%i.rounds.length]||i.main}return i.main}function ru(n,e){let t={};return e.sim.beads.forEach(i=>{let r=Pi(n,i,e.sim);t[r]=(t[r]||0)+1}),{beads:Object.entries(t).map(([i,r])=>({color:i,n:r})).sort((i,r)=>r.n-i.n),total:e.total,mm:e.pat.beadMM,lineCM:e.pat.lineCM,lineMM:e.pat.lineMM}}function as(n){let e=[{kind:"prep"}];return n.sim.links.forEach(t=>e.push({kind:"link",link:t.i})),e.push({kind:"top"},{kind:"hide"},{kind:"hang"}),e}function su(n,e){let t=as(n)[e];return t?t.kind==="prep"?0:t.kind!=="link"?n.total:n.sim.beads.filter(i=>i.link<=t.link).length:n.total}var rl={};Ju(rl,{captionFor:()=>$v,draw:()=>or,planLesson:()=>au,planStep:()=>il,sample:()=>Ii,snapshotFromLink:()=>lu,texts:()=>lr,times:()=>os});var Tt="#2f6fd6",hn="#d8433b",Ev="#ffc93c",el="#3d3330",Av="#8e7f75",la='ui-rounded,"Nunito",system-ui,"Segoe UI",sans-serif',nl=n=>1-Math.pow(1-n,3),tl=n=>n<.5?2*n*n:1-Math.pow(-2*n+2,3)/2,Gt=(n,e,t)=>Math.max(e,Math.min(t,n)),Lt=(n,e,t)=>n+(e-n)*t,Jp=(n,e,t)=>{let i=parseInt(n.slice(1),16),r=parseInt(e.slice(1),16),s=a=>Math.round((i>>a&255)*(1-t)+(r>>a&255)*t);return"#"+(s(16)<<16|s(8)<<8|s(0)).toString(16).padStart(6,"0")};function Cv(n,e,t,i,r,s=1){if(s<=0)return;n.save(),n.globalAlpha=s,n.beginPath(),n.arc(e,t,r,0,Math.PI*2);let a=n.createRadialGradient(e-r*.35,t-r*.4,r*.1,e,t,r);a.addColorStop(0,Jp(i,"#ffffff",.55)),a.addColorStop(1,i),n.fillStyle=a,n.fill(),n.lineWidth=Math.max(1.6,r*.08),n.strokeStyle="#7a4a33",n.stroke(),n.beginPath(),n.arc(e,t,r*.18,0,Math.PI*2),n.fillStyle="rgba(0,0,0,.18)",n.fill(),n.restore()}function Kp(n,e,t,i,r,s=1,a=5){s<=0||(n.save(),n.globalAlpha=s,n.strokeStyle=r,n.lineWidth=a,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.stroke(),n.restore())}function Rv(n,e,t,i,r,s=1,a=15){s<=0||!i||(n.save(),n.globalAlpha=s,n.beginPath(),n.arc(e,t,a*.78,0,Math.PI*2),n.fillStyle="#fff",n.fill(),n.lineWidth=2,n.strokeStyle=r,n.stroke(),n.fillStyle=r,n.font=`800 ${a}px ${la}`,n.textAlign="center",n.textBaseline="middle",n.fillText(String(i),e,t+.5),n.restore())}function Pv(n,e,t,i,r){if(!i)return;let s=14,a=t-(r?58:42);n.save(),n.fillStyle="rgba(255,252,246,.94)",Qp(n,16,a,e-32,r?46:32,14),n.fill(),n.strokeStyle="#e2d4bf",n.lineWidth=1,n.stroke(),n.fillStyle=el,n.font=`800 15px ${la}`,n.textAlign="center",n.textBaseline="middle",n.fillText(i,e/2,a+16,e-52),r&&(n.fillStyle=Av,n.font=`700 12px ${la}`,n.fillText(r,e/2,a+34,e-52)),n.restore()}function Qp(n,e,t,i,r,s){n.beginPath(),n.moveTo(e+s,t),n.arcTo(e+i,t,e+i,t+r,s),n.arcTo(e+i,t+r,e,t+r,s),n.arcTo(e,t+r,e,t,s),n.arcTo(e,t,e+i,t,s),n.closePath()}function Iv(n,e,t,i,r=1){if(!(!e||e.length<2||r<=0)){n.save(),n.globalAlpha=r,n.strokeStyle=t,n.lineWidth=i,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let s=1;s<e.length;s++)n.lineTo(e[s][0],e[s][1]);n.stroke(),n.restore()}}function Lv(n,e,t,i,r,s,a=1){if(a<=0)return;let o=Math.atan2(r-t,i-e);n.save(),n.globalAlpha=a,n.strokeStyle=s,n.fillStyle=s,n.lineWidth=3.2,n.lineCap="round",n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke(),n.beginPath(),n.moveTo(i,r),n.lineTo(i-Math.cos(o-.45)*11,r-Math.sin(o-.45)*11),n.lineTo(i-Math.cos(o+.45)*11,r-Math.sin(o+.45)*11),n.closePath(),n.fill(),n.restore()}function Ze(n,e,t){n.marks[e]=t}function dt(n,e,t,i,r){n.caps.push({t:e,text:t,sub:i||"",until:r||e+4e3})}function il(n,e){let t={kind:n.kind,snap:n,duration:0,marks:{},caps:[],beads:0};return n.kind==="prep"?Dv(t,n,e):n.kind==="top"?Nv(t,n,e):n.kind==="hide"||n.kind==="hang"?Ov(t,n,e):n.kind!=="link"?(t.duration=800,t):n.start?Uv(t,n,e):kv(t,n,e)}function Uv(n,e,t){let i=e.red.length,r=t.bead,s=t.gap,a=200;dt(n,0,t.stringN.replace("{n}",i),e.red.map(o=>o.label).join(" \xB7 ")||"",200+i*(r+s)+400),Ze(n,"thread",0),Ze(n,"pickup",a),n.pickup=[];for(let o=0;o<i;o++)n.pickup.push({t:a,i:o,bead:e.red[o],num:o+1}),a+=r+s;return n.beads=i,a+=280,Ze(n,"cross",a),dt(n,a,t.crossNth.replace("{n}",i),t.crossHow,a+t.cross),a+=t.cross,Ze(n,"tight",a),dt(n,a,t.pullFirst,"",a+t.tight+t.hold),a+=t.tight,Ze(n,"hold",a),dt(n,a,e.result||t.ringN.replace("{n}",i),"",a+t.hold),a+=t.hold,n.duration=a,n}function kv(n,e,t){let i=200;if(Ze(n,"existing",0),dt(n,0,e.fromText||t.from,"",1600),i=700,e.back.length&&(Ze(n,"back",i),dt(n,i,t.backN.replace("{n}",e.back.length),"",i+t.pass),i+=t.pass),e.passed.length?(Ze(n,"pass",i),dt(n,i,t.passN.replace("{n}",e.passed.length).replace("{pl}",e.passed.length===1?t.p1:t.pN),"",i+t.pass),i+=t.pass):(Ze(n,"pass0",i),i+=400),n.pickup=[],e.blue.length){Ze(n,"pickupBlue",i),dt(n,i,t.pickBlue.replace("{n}",e.blue.length),"",i+e.blue.length*(t.bead+t.gap)+200);for(let r=0;r<e.blue.length;r++)n.pickup.push({t:i,i:r,bead:e.blue[r],num:r+1,side:"blue"}),i+=t.bead+t.gap}Ze(n,"pickup",i),dt(n,i,t.pickRed.replace("{n}",e.red.length),e.red[0]&&e.red[0].label,i+e.red.length*(t.bead+t.gap)+200);for(let r=0;r<e.red.length;r++)n.pickup.push({t:i,i:r,bead:e.red[r],num:r+1,side:"red"}),i+=t.bead+t.gap;return n.beads=e.red.length+e.blue.length,i+=200,e.join==="loop"?(Ze(n,"loop",i),dt(n,i,t.loopTitle,t.loopHow,i+t.cross)):(Ze(n,"cross",i),dt(n,i,t.crossTitle,t.crossHow,i+t.cross)),i+=t.cross,Ze(n,"tight",i),dt(n,i,t.pullTight,"",i+t.tight+t.hold),i+=t.tight,Ze(n,"hold",i),dt(n,i,e.result||t.ringN.replace("{n}",e.size),"",i+t.hold),i+=t.hold,n.duration=i,n}function Dv(n,e,t){return Ze(n,"prep",0),dt(n,0,t.prepTitle,t.prepSub.replace("{n}",e.total).replace("{cm}",e.cm||"140"),5e3),n.duration=5200,n.beads=0,n}function Nv(n,e,t){let i=e.top.length,r=200;return Ze(n,"pickup",r),dt(n,r,t.topTitle.replace("{n}",i),"",r+i*(t.bead+t.gap)+t.tight+t.hold),n.pickup=e.top.map((s,a)=>({t:r+a*(t.bead+t.gap),i:a,bead:s,num:a+1})),r+=i*(t.bead+t.gap)+200,Ze(n,"tight",r),r+=t.tight,Ze(n,"hold",r),r+=t.hold,n.duration=r,n.beads=i,n}function Ov(n,e,t){return Ze(n,"prep",0),dt(n,0,e.kind==="hide"?t.hideTitle:t.hangTitle,e.kind==="hide"?t.hideSub.replace("{n}",e.hideN||5):t.hangSub,5e3),n.duration=5200,n}function au(n,e){let t={kind:"lesson",lesson:n,duration:0,marks:{},caps:[],beads:1},i=200;return n==="cross"?(dt(t,0,e.lessonCross,"",1800),Ze(t,"show",0),i=900,Ze(t,"redIn",i),i+=1100,Ze(t,"blueIn",i),i+=1100,Ze(t,"cross",i),dt(t,i,e.crossHow,"",i+1800),i+=1400,Ze(t,"pull",i),dt(t,i,e.lessonCrossPull,e.crossHow,i+2200),i+=2200):n==="loop"?(dt(t,0,e.lessonLoop,"",1800),Ze(t,"show",0),i=900,Ze(t,"redBack",i),i+=1400,Ze(t,"blueLoop",i),dt(t,i,e.loopHow,"",i+2e3),i+=1600,Ze(t,"pull",i),dt(t,i,e.lessonLoopPull,"",i+2200),i+=2200):(dt(t,0,e.lessonPass,"",1800),Ze(t,"show",0),i=800,Ze(t,"through",i),dt(t,i,e.lessonPassHow,"",i+2800),i+=1400,Ze(t,"through2",i),i+=1400,Ze(t,"hold",i),i+=1600),t.duration=i,t}function os(n){let e=n==="fast"?.7:n==="slow"?1.25:1;return{bead:Math.round(780*e),gap:Math.round(200*e),pass:Math.round(1400*e),cross:Math.round(2400*e),tight:Math.round(1600*e),hold:Math.round(1400*e)}}function Ii(n,e){let t=n.snap||{},i=n.kind,r=n.marks,s=(n.caps||[]).filter(o=>e>=o.t&&e<=o.until).pop(),a={beads:[],threads:[],arrows:[],labels:[],cap:s?s.text:"",sub:s?s.sub:"",phase:"idle",shownNew:0,shownIds:[],count:0,total:n.beads||0,lesson:n.lesson||null};return i==="prep"?Hv(a,t,e,n):i==="top"?Vv(a,t,e,n):i==="hide"||i==="hang"?Gv(a,t,e,n,i):i==="lesson"?Wv(a,n,e):i!=="link"?a:t.start?Bv(a,t,e,n):zv(a,t,e,n)}function ou(n,e){let t=[];return(n.pickup||[]).forEach(i=>{let r=Gt((e-i.t)/620,0,1);r>0&&t.push({...i,u:nl(r)})}),t}function Bv(n,e,t,i){let r=i.marks||{},s=e.red.length,a=640,o=420,l=200,c=28,h=e.red.map((v,b)=>80+(a-160)*(b+.5)/s),u=e.red.map((v,b)=>{let x=-b*2*Math.PI/s;return[a/2+Math.cos(x)*110,l+Math.sin(x)*110,x]}),d=r.tight||i.duration,p=r.hold||i.duration,f=t<d?0:t>=p?1:tl((t-d)/Math.max(1,p-d)),g=v=>[Lt(h[v],u[v][0],f),Lt(l,u[v][1],f)],m=ou(i,t);n.phase=t<(r.pickup||0)?"thread":t<(r.cross||0)?"pickup":t<d?"cross":t<p?"tight":"hold";let y=[40,l],_=[a-40,l];if(f<.05&&n.threads.push({pts:[y,_],col:"#c9bfb0",w:3.2,a:1}),m.forEach(v=>{let[b,x]=g(v.i),M=Lt(a+40,b,v.u),R=Lt(l,x,v.u),T=v.bead.color;n.beads.push({x:M,y:R,r:c,color:T,num:v.num,numA:v.u,id:v.bead.id,halo:v.i===s-1&&t>=(r.cross||0)}),n.shownIds.push(v.bead.id)}),n.shownNew=m.filter(v=>v.u>=.82).length,n.count=n.shownNew,t>=(r.cross||1/0)&&m.length===s){let[v,b]=g(s-1),x=Gt((t-r.cross)/1400,0,1),M=t>=d?tl(Gt((t-d)/900,0,1)):0,R=v-90+M*20,T=b+70-M*10,P=v+90-M*20,U=b+70-M*10;n.threads.push({pts:[[R,T],[v,b],[v+70,b-40-M*20]],col:Tt,w:4.2,a:x}),n.threads.push({pts:[[P,U],[v,b],[v-70,b-40-M*20]],col:hn,w:4.2,a:x}),n.arrows.push({x1:R+16,y1:T-8,x2:v-22,y2:b+10,col:Tt,a:x*(1-M)}),n.arrows.push({x1:P-16,y1:U-8,x2:v+22,y2:b+10,col:hn,a:x*(1-M)}),n.labels.push({text:"links",x:R,y:T+18,col:Tt,a:x}),n.labels.push({text:"rechts",x:P,y:U+18,col:hn,a:x})}return n}function Fv(n,e,t){let i=n.cycle,r=i.length,s=e/2,a=200,o=118,l=Math.max(0,i.findIndex(h=>h.role==="C")),c={};return i.forEach((h,u)=>{let d=Math.PI/2-(u-l)*2*Math.PI/r;c[h.id]={x:s+Math.cos(d)*o,y:a+Math.sin(d)*o,a:d,...h}}),{map:c,cx:s,cy:a,R:o,n:r}}function zv(n,e,t,i){let o=Fv(e,640,420),l=ou(i,t),c=new Set;(e.cycle||[]).forEach(d=>{if(d.role==="new")return;let p=o.map[d.id];p&&(n.beads.push({x:p.x,y:p.y,r:26,color:d.role==="C"?d.color:Jp(d.color,"#f3ece0",.15),id:d.id,start:d.role==="C"}),c.add(d.id))}),l.forEach(d=>{let p=o.map[d.bead.id];if(!p)return;let f=p.x+Math.cos(p.a)*90,g=p.y+Math.sin(p.a)*90,m=Lt(f,p.x,d.u),y=Lt(g,p.y,d.u);n.beads.push({x:m,y,r:26,color:d.bead.color,num:d.num,numA:d.u,id:d.bead.id,halo:d.bead.id===e.joinId&&t>=(i.marks.cross||i.marks.loop||0)}),d.u>=.82&&c.add(d.bead.id)}),n.shownIds=[...c],n.shownNew=l.filter(d=>d.u>=.82).length,n.count=n.shownNew;let h=e.C?o.map[e.C.id]:null,u=o.map[e.joinId];if(n.phase=t<(i.marks.pickup||i.marks.pickupBlue||0)?i.marks.pass&&t>=i.marks.pass?"pass":"existing":t<(i.marks.cross||i.marks.loop||0)?"pickup":t<(i.marks.tight||0)?i.marks.loop?"loop":"cross":t<(i.marks.hold||0)?"tight":"hold",h&&u){let d=i.marks.pass?Gt((t-i.marks.pass)/800,0,1):1,p=[e.C.id,...e.passed.map(_=>_.id),...e.blue.map(_=>_.id),e.joinId],f=[e.C.id,...e.back.slice().reverse().map(_=>_.id),...e.red.map(_=>_.id)],g=_=>_.map(v=>{let b=n.beads.find(x=>x.id===v)||o.map[v];return b?[b.x,b.y]:null}).filter(Boolean),m=g(p),y=g(f);m.length>=2&&n.threads.push({pts:m,col:Tt,w:4,a:.35+.65*d}),y.length>=2&&n.threads.push({pts:y,col:hn,w:4,a:.85})}if(u&&t>=(i.marks.cross||i.marks.loop||1/0)){let d=Gt((t-(i.marks.cross||i.marks.loop))/1200,0,1);i.marks.loop&&!i.marks.cross?(n.threads.push({pts:[[u.x+36,u.y+8],[u.x+52,u.y-22],[u.x+10,u.y-38],[u.x-8,u.y-8],[u.x,u.y]],col:hn,w:3.6,a:d}),n.arrows.push({x1:u.x+50,y1:u.y+30,x2:u.x+20,y2:u.y+8,col:Tt,a:d})):(n.arrows.push({x1:u.x-70,y1:u.y+36,x2:u.x-20,y2:u.y+8,col:Tt,a:d}),n.arrows.push({x1:u.x+70,y1:u.y+36,x2:u.x+20,y2:u.y+8,col:hn,a:d})),n.beads.forEach(p=>{p.id===e.joinId&&(p.halo=!0)})}return h&&n.labels.push({text:"Start",x:h.x,y:h.y-42,col:"#7a5a48",a:1}),n}function Hv(n,e,t,i){n.phase="prep";let r=640,s=200;n.threads.push({pts:[[80,s],[560,s]],col:"#c9bfb0",w:4,a:1});let a=nl(Gt(t/800,0,1));for(let o=0;o<12;o++){let l=o*.52,c=320+Math.cos(l)*(30+o%4*14)*.4,h=300+Math.sin(l)*18+o%3*8;n.beads.push({x:c,y:h,r:11,color:e.main||"#c8102e",a,num:0})}return n.labels.push({text:(e.total||120)+" Perlen",x:320,y:348,col:el,a}),n}function Vv(n,e,t,i){let r=e.top.length,s=640,a=s/2,o=200,l=110,c=26,h=ou(i,t);if(n.phase=t<(i.marks.tight||0)?"pickup":"tight",e.top.forEach((u,d)=>{let p=Math.PI/2-d*2*Math.PI/r,f=a+Math.cos(p)*l,g=o+Math.sin(p)*l,m=h.find(_=>_.i===d),y=m?m.u:0;y>0&&(n.beads.push({x:f,y:g,r:c,color:u.color,num:d+1,numA:y,a:y,id:u.id}),y>=.82&&n.shownIds.push(u.id))}),n.shownNew=n.shownIds.length,n.count=n.shownNew,n.beads.length>=2){let u=e.top.map((p,f)=>{let g=Math.PI/2-f*2*Math.PI/r;return[a+Math.cos(g)*l,o+Math.sin(g)*l]}),d=n.shownIds.length;d>=2&&n.threads.push({pts:u.slice(0,d),col:Tt,w:4,a:.9}),t>=(i.marks.tight||1/0)&&d===r&&n.threads.push({pts:[...u,u[0]],col:Tt,w:4,a:1})}return n}function Gv(n,e,t,i,r){n.phase=r;let s=640,a=s/2,o=200,l=100,c=24,h=6,u=nl(Gt(t/700,0,1));for(let f=0;f<h;f++){let g=Math.PI/2-f*2*Math.PI/h;n.beads.push({x:a+Math.cos(g)*l,y:o+Math.sin(g)*l,r:c,color:e.main||"#c8102e",a:u})}let d=r==="hide"?Math.min(5,1+Math.floor(t/700)):1,p=[];for(let f=0;f<d;f++){let g=Math.PI/2-f*2*Math.PI/h;p.push([a+Math.cos(g)*l,o+Math.sin(g)*l])}return p.length>=2&&n.threads.push({pts:p,col:r==="hang"?"#6b4a2b":Tt,w:4,a:u}),n}function Wv(n,e,t){let o=e.marks,l=e.lesson;if(n.phase="lesson",n.lesson=l,l==="cross"){let c=Gt((t-(o.redIn||0))/800,0,1),h=Gt((t-(o.blueIn||0))/800,0,1),u=o.pull?tl(Gt((t-o.pull)/900,0,1)):0;n.beads.push({x:320,y:200,r:36,color:"#c8102e",halo:t>=(o.cross||0)});let d=140,p=240,f=400+u*40,g=130,m=500,y=240,_=240-u*40,v=130,b=[Lt(d,320,c>0?1:nl(Gt(t/600,0,1))),Lt(p,200,0)],x=Lt(300,f,h),M=Lt(200,g,h),R=Lt(340,_,c),T=Lt(200,v,c);n.threads.push({pts:[[d,p],[320,200],[Lt(320,x,h),Lt(200,M,h)]],col:Tt,w:5,a:.3+.7*Math.max(h,.2)}),n.threads.push({pts:[[m,y],[320,200],[Lt(320,R,c),Lt(200,T,c)]],col:hn,w:5,a:.3+.7*Math.max(c,.2)}),t>=(o.redIn||0)&&t<(o.pull||1/0)&&n.arrows.push({x1:m-10,y1:y-4,x2:348,y2:210,col:hn,a:1-u}),t>=(o.blueIn||0)&&t<(o.pull||1/0)&&n.arrows.push({x1:d+10,y1:p-4,x2:292,y2:210,col:Tt,a:1-u}),n.labels.push({text:"links",x:d,y:p+22,col:Tt,a:1}),n.labels.push({text:"rechts",x:m,y:y+22,col:hn,a:1})}else if(l==="loop"){let c=Gt((t-(o.redBack||0))/900,0,1),h=Gt((t-(o.blueLoop||0))/800,0,1),u=o.pull?tl(Gt((t-o.pull)/900,0,1)):0;if(n.beads.push({x:320,y:200,r:36,color:"#c8102e",halo:t>=(o.redBack||0)}),n.threads.push({pts:[[480,230],[320,200],[280,180]],col:hn,w:5,a:1}),c>0){let d=[[280,180],[310,200-70*c],[320+50*c,200-60*c],[320+40*c,208],[320,200]];n.threads.push({pts:d,col:hn,w:4.2,a:c})}h>0&&(n.threads.push({pts:[[470,270],[340,208],[240-u*20,150]],col:Tt,w:5,a:h}),t<(o.pull||1/0)&&n.arrows.push({x1:440,y1:270,x2:350,y2:216,col:Tt,a:h})),n.labels.push({text:"rechts",x:480,y:250,col:hn,a:1}),n.labels.push({text:"links",x:470,y:290,col:Tt,a:h})}else{let c=Zp(t,o.through,0),h=Zp(t,o.through2,0),u=260,d=380,p=200;n.beads.push({x:u,y:p,r:32,color:"#c8102e",num:1,numA:1,a:1}),n.beads.push({x:d,y:p,r:32,color:"#c8102e",num:2,numA:h>0?1:.4,a:.55+.45*Math.max(h,.2)});let f=Lt(u-120,d+100,Math.max(c*.5,h));n.threads.push({pts:[[u-140,p],[u,p],[d,p],[d+80+40*h,p]],col:Tt,w:5,a:1}),c>0&&c<1&&n.arrows.push({x1:u-90,y1:p,x2:u-28,y2:p,col:Tt,a:1}),h>0&&h<1&&n.arrows.push({x1:u+20,y1:p,x2:d-28,y2:p,col:Tt,a:1})}return n}function Zp(n,e,t){return e==null?0:Gt((n-e)/800,0,1)}function or(n,e,t,i,r){n.save();let s=n.createRadialGradient(e*.5,t*.38,8,e*.5,t*.5,Math.max(e,t)*.7);s.addColorStop(0,"#fffdf8"),s.addColorStop(1,"#f3e8d6"),n.fillStyle=s,n.fillRect(0,0,e,t);let a=e/640,o=t/420,l=Math.min(a,o),c=(e-640*l)/2,h=(t-420*l)/2-6;if(n.translate(c,h),n.scale(l,l),(i.threads||[]).forEach(u=>Iv(n,u.pts,u.col,u.w,u.a)),(i.arrows||[]).forEach(u=>Lv(n,u.x1,u.y1,u.x2,u.y2,u.col,u.a)),(i.beads||[]).forEach(u=>{if(Cv(n,u.x,u.y,u.color,u.r,u.a==null?1:u.a),u.halo&&Kp(n,u.x,u.y,u.r+7,Ev,1,5),u.start&&Kp(n,u.x,u.y,u.r+7,"#ffffff",1,3.5),u.num){let d=u.r+16;Rv(n,u.x,u.y-d,u.num,u.numCol||(u.halo?"#8a5a10":"#c0392b"),u.numA==null?1:u.numA)}}),(i.labels||[]).forEach(u=>{u.a&&(n.save(),n.globalAlpha=u.a,n.fillStyle=u.col||el,n.font=`800 13px ${la}`,n.textAlign="center",n.textBaseline="middle",n.fillText(u.text,u.x,u.y),n.restore())}),n.restore(),Pv(n,e,t,i.cap,i.sub),i.phase==="pickup"&&i.count>0){n.save();let u=i.total?`${i.count} / ${i.total}`:String(i.count),d=28+u.length*11;n.fillStyle=el,Qp(n,14,14,d,36,18),n.fill(),n.fillStyle="#fff",n.font=`800 18px ${la}`,n.textAlign="center",n.textBaseline="middle",n.fillText(u,14+d/2,33),n.restore()}}function $v(n){return{text:n.cap,sub:n.sub,phase:n.phase,count:n.count,shownNew:n.shownNew}}function lr(n){return n==="en"?{p1:"bead",pN:"beads",stringN:"String {n} beads \u2013 one after another",crossNth:"Through bead number {n} \u2013 cross",crossTitle:"Now cross",crossHow:"Both ends go through the same bead from opposite sides and cross inside it.",pullFirst:"Pull both ends tight \u2013 the first ring forms",pullTight:"Pull both ends tight",ringN:"Ring of {n} beads",from:"Both lines come out of the last crossing bead",backN:"Right line first goes back through {n} bead",passN:"Left line through {n} {pl}",pickRed:"Right line: pick up {n} new beads",pickBlue:"Left line: pick up {n} new beads",loopTitle:"Now the loop knot",loopHow:"The red line goes back through the last bead once more and forms a loop. The blue line goes through that loop. When you pull, the knot slips into the bead.",prepTitle:"Cut the line and lay out the beads",prepSub:"{cm} cm of line \xB7 {n} beads \xB7 no starting knot",topTitle:"Take one line through all {n} top beads",hideTitle:"Hide the ends",hideSub:"Take each end through at least {n} neighbouring beads",hangTitle:"Hanger",hangSub:"A cord through a top bead, then a bow",lessonCross:"How to cross",lessonCrossPull:"Pull both ends tight. The bead sits where the lines cross.",lessonLoop:"How the loop knot works",lessonLoopPull:"Pull tight. The small knot slips into the bead and holds the round.",lessonPass:"How to go through a bead",lessonPassHow:"You slide the line through a bead that is already in the work. You do not pick up a new bead.",left:"left",right:"right"}:{p1:"Perle",pN:"Perlen",stringN:"F\xE4dle {n} Perlen auf \u2013 eine nach der anderen",crossNth:"Durch die {n}. Perle \u2013 \xFCber Kreuz",crossTitle:"Jetzt \xFCber Kreuz",crossHow:"Beide Enden gehen von entgegengesetzten Seiten durch dieselbe Perle und kreuzen sich darin.",pullFirst:"Beide Enden fest anziehen \u2013 der erste Ring entsteht",pullTight:"Beide Enden fest anziehen",ringN:"Ring aus {n} Perlen",from:"Beide F\xE4den kommen aus der letzten Kreuz-Perle",backN:"Rechter Faden zuerst durch {n} Perle zur\xFCck",passN:"Linker Faden durch {n} {pl}",pickRed:"Rechter Faden: {n} neue Perlen aufnehmen",pickBlue:"Linker Faden: {n} neue Perlen aufnehmen",loopTitle:"Jetzt der Schlaufenknoten",loopHow:"Der rote Faden geht noch einmal durch die letzte Perle zur\xFCck und bildet eine Schlaufe. Der blaue Faden geht durch diese Schlaufe. Beim Anziehen rutscht der Knoten in die Perle.",prepTitle:"Faden zuschneiden, Perlen bereitlegen",prepSub:"{cm} cm Faden \xB7 {n} Perlen \xB7 kein Anfangsknoten",topTitle:"Einen Faden durch alle {n} oberen Perlen",hideTitle:"Enden vern\xE4hen",hideSub:"Jedes Ende durch mindestens {n} Nachbarperlen",hangTitle:"Aufh\xE4nger",hangSub:"Eine Kordel durch eine obere Perle, dann eine Schleife",lessonCross:"So geht \xDCber Kreuz",lessonCrossPull:"Zieh beide Enden fest. Die Perle sitzt dort, wo sich die F\xE4den kreuzen.",lessonLoop:"So geht der Schlaufenknoten",lessonLoopPull:"Zieh fest. Der kleine Knoten rutscht in die Perle und h\xE4lt die Runde.",lessonPass:"So geht Durchf\xE4deln",lessonPassHow:"Du schiebst den Faden durch eine Perle, die schon in der Arbeit sitzt. Du nimmst keine neue Perle auf.",left:"links",right:"rechts"}}function lu(n,e,t,i,r){if(!t)return{kind:"prep",total:n.total};if(t.kind!=="link"){let l=(n.sim.top.beads||[]).map(c=>({id:c,color:i(c)}));return{kind:t.kind,total:n.total,top:l,main:i(n.sim.beads[0]&&n.sim.beads[0].id)||"#c8102e",hideN:n.pat.finish&&n.pat.finish.hide,cm:n.pat.lineCM,...r}}let s=n.sim.links[t.link],a=l=>({id:l,color:i(l),label:r&&r.colName?r.colName(i(l)):""}),o=n.sim.faces[s.face].beads.map(l=>{let c=s.start?"new":l===s.C?"C":s.back.includes(l)?"back":s.passed.includes(l)?"passed":"new";return{id:l,color:i(l),role:c}});return{kind:"link",start:!!s.start,join:s.def&&s.def.join||"cross",size:s.size,total:n.total,C:s.C!=null?a(s.C):null,back:(s.back||[]).map(a),passed:(s.passed||[]).map(a),red:(s.red||[]).map(a),blue:(s.blue||[]).map(a),joinId:s.join,cycle:o,fromText:r&&r.fromText,result:r&&r.result}}var Q=null;function tf(n){Q=n}var nf=["xball"],Et=n=>!!n&&n.kind==="xw",rf=[["#c8102e","Weihnachtsrot","Christmas red"],["#d4a437","Gold","Gold"],["#c9ccd3","Silber","Silver"],["#f4efe4","Perlwei\xDF","Pearl white"],["#1f7a4d","Tannengr\xFCn","Fir green"],["#2a5db0","K\xF6nigsblau","Royal blue"],["#86c5e6","Eisblau","Ice blue"],["#e58fb0","Rosa","Pink"],["#6b3fa0","Lila","Purple"],["#e8d3a8","Champagner","Champagne"],["#b5651d","Kupfer","Copper"],["#262626","Schwarz","Black"]],sf=[{k:"red",mode:"uni",main:"#c8102e"},{k:"redgold",mode:"rounds",main:"#c8102e",rounds:["#d4a437","#c8102e","#d4a437","#c8102e","#d4a437"]},{k:"ice",mode:"rounds",main:"#c9ccd3",rounds:["#2a5db0","#86c5e6","#c9ccd3","#86c5e6","#2a5db0"]},{k:"fir",mode:"rounds",main:"#1f7a4d",rounds:["#d4a437","#1f7a4d","#1f7a4d","#1f7a4d","#d4a437"]}],tn="#2f6fd6",Nn="#d8433b",al="#ffc93c",ef={de:{fig_xball:"Weihnachtskugel",xTech:"Kreuzf\xE4deln",xSub:"{n} Perlen \xB7 {mm} mm",tabInfo:"Info",tabColor:"Farbe",stepShort:"Schritt",roundShort:"Runde",info:"So wird die Kugel",infoTxt:"Gro\xDFe Perlen (8 mm) auf Nylonfaden, mit zwei Fadenenden \xFCber Kreuz gef\xE4delt. Jedes Glied ist ein kleiner Ring aus 5 oder 6 Perlen \u2013 am Ende schlie\xDFen sich 42 Ringe zur Kugel.",st_beads:"Perlen",st_size:"\xD8 ca. (cm)",st_line:"Faden",rounds:"Runden",links:"Glieder",rings:"Ringe",gloss:"Begriffe",g_lines:'<b class="lb">Blau</b> = linkes Fadenende (zur Mitte hin), <b class="lr">Rot</b> = rechtes Fadenende (au\xDFen). Nach jeder Kreuzung ist das linke Ende wieder \u201Eblau\u201C.',g_cross:"<b>\xDCber Kreuz:</b> Blau geht von der anderen Seite durch die letzte rote Perle. Beide Enden anziehen.",g_loop:"<b>Schlaufe:</b> Rot geht noch einmal durch dieselbe Perle zur\xFCck, Blau durch die Schlaufe \u2013 anziehen, der kleine Knoten rutscht in die Perle. Sichert das Ende einer Runde.",g_c:"<b>Kreuzperle</b> (gelber Ring): hier kreuzen sich die F\xE4den. Aus ihr kommen beide Enden f\xFCr das n\xE4chste Glied \u2013 dort ist sie der <b>Start</b> (wei\xDFer Ring).",g_side:"<b>Seitenperle:</b> die erste neue Perle des ersten Glieds einer Runde. Durch sie schlie\xDFt sich die Runde (von der Mitte zum Rand).",g_dir:"<b>Richtung:</b> immer gegen den Uhrzeigersinn, von au\xDFen auf die Arbeit gesehen \u2013 so wie in der 3D-Ansicht.",source:"Vorlage",sourceTxt:"Nach der Videoanleitung von {ch}. Jeder Schritt wurde aus dem Video nachgez\xE4hlt und als Modell nachgerechnet: 42 Ringe, 120 Perlen, die Kugel schlie\xDFt sich.",openVideo:"Video ansehen",startGuide:"Anleitung starten",colMode:"Farben",uni:"Eine Farbe",perRound:"Je Runde",pick:"Farbe w\xE4hlen",presets:"Vorschl\xE4ge",pr_red:"Klassisch rot",pr_redgold:"Rot-Gold",pr_ice:"Eiskristall",pr_fir:"Tanne-Gold",roundN:"Runde {n}",prep:"Vorbereitung",prepT:"{cm} cm Nylonfaden ({lmm} mm) abschneiden. {n} Perlen ({mm} mm) bereitlegen. Tipp: Faden kurz \xFCber Wasserdampf halten, dann wird er gerade.",prepK:"Kein Anfangsknoten \u2013 die Kugel h\xE4lt durch das Kreuzen.",linkOf:"Runde {r} \xB7 Glied {k} von {n}",newRound:"Rundenbeginn",closeRound:"Runde schlie\xDFen",s_start:"Auf den Faden <b>{n} Perlen</b> f\xE4deln und bis zur <b>Fadenmitte</b> schieben.",s_startX:"Ein Ende von der anderen Seite durch die <b>{n}. Perle</b> \u2013 <b>\xFCber Kreuz</b>. Fest anziehen: erster Ring.",s_startLR:'Ab jetzt: linkes Ende = <b class="lb">Blau</b>, rechtes Ende = <b class="lr">Rot</b>. Beide sind gleich lang.',s_from:"Beide Enden kommen aus der letzten Kreuzperle (<b>Start</b>, wei\xDFer Ring).",s_rstart:"Neue Runde: Die F\xE4den kommen aus der letzten Kreuzperle am Rand. Weiter gegen den Uhrzeigersinn.",s_back:'<b class="lr">Rot</b> zuerst durch <b>{n} Perle</b> zur\xFCck (im Uhrzeigersinn).',s_pass0:'<b class="lb">Blau</b> geht durch keine Perle \u2013 es wartet.',s_pass:'<b class="lb">Blau</b> durch <b>{n} {pl}</b> gegen den Uhrzeigersinn.',p1:"Perle",pN:"Perlen",s_passSide:"Die letzte ist die <b>Seitenperle</b> von Glied {k} \u2013 von der Mitte zum Rand durchstechen.",s_blueNew:'Auf <b class="lb">Blau</b> <b>{n} neue {pl}</b>: {cols}.',s_red:'Auf <b class="lr">Rot</b> <b>{n} neue {pl}</b>: {cols}.',s_cross:'<b>\xDCber Kreuz:</b> <b class="lb">Blau</b> von der anderen Seite durch die letzte rote Perle (gelber Ring = neue Kreuzperle). Beide Enden fest anziehen.',s_loop:'<b>Schlaufe statt Kreuz:</b> <b class="lr">Rot</b> noch einmal durch die letzte Perle zur\xFCck, <b class="lb">Blau</b> durch die Schlaufe. Anziehen \u2013 der Knoten rutscht in die Perle.',s_firm:"Hier sichert die Schlaufe die Runde.",s_res:"Ergebnis: Ring aus {n} Perlen \xB7 {x}/{t} Perlen",top:"Kugel schlie\xDFen",topT:"Oben bleibt eine \xD6ffnung aus <b>{n} Perlen</b>. Ein Faden l\xE4uft <b>einmal durch alle {n}</b> (gegen den Uhrzeigersinn). Beide Enden fest anziehen.",topK:"Kein Knoten n\xF6tig.",hide:"Enden vern\xE4hen",hideT:"Jedes Ende durch <b>mindestens {n} Nachbarperlen</b> f\xFChren, immer in Fadenrichtung. Fest anziehen, knapp abschneiden.",hideK:"Endknoten: keiner \u2013 das Vern\xE4hen h\xE4lt.",hang:"Aufh\xE4nger",hangT:"Eine Kordel durch eine obere Perle ziehen und mit einer Schleife binden. Fertig!",tipLR:"Blau/Rot meint die Seite, nicht den Faden.",play:"Abspielen",stop:"Stopp",hands:"H\xE4nde",list:"Einkaufsliste",l_beads:"Perlen {mm} mm",l_extra:"+10 %: {n}",l_line:"Nylonfaden {lmm} mm",l_lineTxt:"{cm} cm (Video-Beschreibung: 0,7 mm \xB7 250 cm)",l_more:"Au\xDFerdem",l_more1:"Schere",l_more2:"Kordel oder Band f\xFCr den Aufh\xE4nger",total:"Perlen gesamt",colors:"Farben",share:"Liste teilen",copied:"Kopiert",legBlue:"links",legRed:"rechts",legC:"Kreuzperle",legStart:"Start",legNew:"neu",crossM:"Kreuz",loopM:"Schlaufe",drag:"Ziehen zum Drehen",v_prep:"Vorbereitung. Schneide {cm} Zentimeter Nylonfaden ab, {lmm} Millimeter dick. Lege {n} Perlen mit {mm} Millimetern bereit. Es gibt keinen Anfangsknoten.",v_head:"Runde {r}, Glied {k} von {n}.",v_newRound:"Eine neue Runde beginnt.",v_closeRound:"Mit diesem Glied schlie\xDFt sich die Runde.",v_start1:"F\xE4dle {n} Perlen auf den Faden und schiebe sie in die Fadenmitte.",v_start2:"F\xFChre ein Ende von der anderen Seite durch die {n}. Perle. \xDCber Kreuz. Zieh fest an. Das ist der erste Ring.",v_start3:"Ab jetzt ist das linke Ende der blaue Faden, das rechte Ende der rote Faden.",v_from:"Beide F\xE4den kommen aus der letzten Kreuzperle, dem wei\xDFen Ring.",v_rstart:"Die F\xE4den kommen aus der letzten Kreuzperle am Rand. Weiter gegen den Uhrzeigersinn.",v_back:"Rechter Faden, rot: zuerst durch {n} Perle zur\xFCck, im Uhrzeigersinn.",v_pass:"Linker Faden, blau: durch {n} {pl}, gegen den Uhrzeigersinn.",v_side:"Die letzte davon ist die Seitenperle von Glied {k}. Von der Mitte zum Rand durchstechen.",v_pass0:"Der linke, blaue Faden geht diesmal durch keine Perle.",v_blueNew:"Linker Faden, blau: {n} neue {pl} aufnehmen. {cols}.",v_red:"Rechter Faden, rot: {n} neue {pl} aufnehmen. {cols}.",v_cross:"Jetzt \xFCber Kreuz: F\xFChre den blauen Faden von der anderen Seite durch die letzte rote Perle. Zieh beide Enden fest an.",v_loop:"Jetzt mit Schlaufe: F\xFChre den roten Faden noch einmal durch die letzte Perle zur\xFCck. Den blauen Faden durch die Schlaufe. Dann anziehen, der Knoten rutscht in die Perle.",v_res:"Fertig ist ein Ring aus {n} Perlen. Du hast jetzt {x} von {t} Perlen.",v_top:"Kugel schlie\xDFen. Oben bleibt eine \xD6ffnung aus {n} Perlen. F\xFChre einen Faden einmal durch alle {n} Perlen, gegen den Uhrzeigersinn. Zieh beide Enden fest an. Ein Knoten ist nicht n\xF6tig.",v_hide:"Enden vern\xE4hen. F\xFChre jedes Ende durch mindestens {n} Nachbarperlen, immer in Fadenrichtung. Fest anziehen und knapp abschneiden.",v_hang:"Aufh\xE4nger. Zieh eine Kordel durch eine obere Perle und binde eine Schleife. Fertig!"},en:{fig_xball:"Christmas ball",xTech:"Cross-weave",xSub:"{n} beads \xB7 {mm} mm",tabInfo:"Info",tabColor:"Colour",stepShort:"Step",roundShort:"Round",info:"About this ball",infoTxt:"Large beads (8 mm) on nylon line, woven with two line ends that cross. Every link is a small ring of 5 or 6 beads \u2013 in the end 42 rings close into a ball.",st_beads:"beads",st_size:"\xD8 approx. (cm)",st_line:"line",rounds:"rounds",links:"links",rings:"rings",gloss:"Terms",g_lines:'<b class="lb">Blue</b> = left line end (towards the centre), <b class="lr">Red</b> = right line end (outside). After every crossing the left end is "blue" again.',g_cross:"<b>Cross:</b> blue goes through the last red bead from the other side. Pull both ends.",g_loop:"<b>Loop:</b> red goes back through the same bead once more, blue goes through the loop \u2013 pull, the small knot slips into the bead. Secures the end of a round.",g_c:"<b>Crossing bead</b> (yellow ring): the lines cross here. Both ends for the next link come out of it \u2013 there it is the <b>start</b> (white ring).",g_side:"<b>Side bead:</b> the first new bead of the first link of a round. The round closes through it (from the centre to the edge).",g_dir:"<b>Direction:</b> always counter-clockwise, seen from the outside of the work \u2013 just like the 3D view.",source:"Source",sourceTxt:"Based on the video tutorial by {ch}. Every step was counted from the video and checked as a model: 42 rings, 120 beads, the ball closes.",openVideo:"Watch video",startGuide:"Start guide",colMode:"Colours",uni:"One colour",perRound:"Per round",pick:"Pick a colour",presets:"Ideas",pr_red:"Classic red",pr_redgold:"Red & gold",pr_ice:"Ice crystal",pr_fir:"Fir & gold",roundN:"Round {n}",prep:"Preparation",prepT:"Cut {cm} cm of nylon line ({lmm} mm). Lay out {n} beads ({mm} mm). Tip: hold the line over steam briefly and it gets straight.",prepK:"No starting knot \u2013 crossing holds the ball together.",linkOf:"Round {r} \xB7 link {k} of {n}",newRound:"New round",closeRound:"Close the round",s_start:"String <b>{n} beads</b> and slide them to the <b>middle of the line</b>.",s_startX:"Take one end through the <b>{n}th bead</b> from the other side \u2013 <b>cross</b>. Pull tight: first ring.",s_startLR:'From now on: left end = <b class="lb">Blue</b>, right end = <b class="lr">Red</b>. Both are the same length.',s_from:"Both ends come out of the last crossing bead (<b>start</b>, white ring).",s_rstart:"New round: the lines come out of the last crossing bead at the edge. Keep going counter-clockwise.",s_back:'<b class="lr">Red</b> first goes back through <b>{n} bead</b> (clockwise).',s_pass0:'<b class="lb">Blue</b> goes through no bead \u2013 it waits.',s_pass:'<b class="lb">Blue</b> through <b>{n} {pl}</b> counter-clockwise.',p1:"bead",pN:"beads",s_passSide:"The last one is the <b>side bead</b> of link {k} \u2013 go through it from the centre to the edge.",s_blueNew:'On <b class="lb">Blue</b> <b>{n} new {pl}</b>: {cols}.',s_red:'On <b class="lr">Red</b> <b>{n} new {pl}</b>: {cols}.',s_cross:'<b>Cross:</b> <b class="lb">Blue</b> through the last red bead from the other side (yellow ring = new crossing bead). Pull both ends tight.',s_loop:'<b>Loop instead of cross:</b> <b class="lr">Red</b> back through the last bead once more, <b class="lb">Blue</b> through the loop. Pull \u2013 the knot slips into the bead.',s_firm:"The loop secures the round here.",s_res:"Result: ring of {n} beads \xB7 {x}/{t} beads",top:"Close the ball",topT:"An opening of <b>{n} beads</b> is left at the top. Take one line <b>once through all {n}</b> (counter-clockwise). Pull both ends tight.",topK:"No knot needed.",hide:"Hide the ends",hideT:"Take each end through <b>at least {n} neighbouring beads</b>, always following the line. Pull tight and trim closely.",hideK:"End knot: none \u2013 hiding the ends holds.",hang:"Hanger",hangT:"Pull a cord through a top bead and tie a bow. Done!",tipLR:"Blue/red means the side, not the line.",play:"Play",stop:"Stop",hands:"Hands",list:"Shopping list",l_beads:"Beads {mm} mm",l_extra:"+10 %: {n}",l_line:"Nylon line {lmm} mm",l_lineTxt:"{cm} cm (video description: 0.7 mm \xB7 250 cm)",l_more:"Also",l_more1:"Scissors",l_more2:"Cord or ribbon for the hanger",total:"beads total",colors:"colours",share:"Share list",copied:"Copied",legBlue:"left",legRed:"right",legC:"crossing bead",legStart:"start",legNew:"new",crossM:"cross",loopM:"loop",drag:"Drag to rotate",v_prep:"Preparation. Cut {cm} centimetres of nylon line, {lmm} millimetres thick. Lay out {n} beads of {mm} millimetres. There is no starting knot.",v_head:"Round {r}, link {k} of {n}.",v_newRound:"A new round begins.",v_closeRound:"This link closes the round.",v_start1:"String {n} beads and slide them to the middle of the line.",v_start2:"Take one end through bead number {n} from the other side. Cross. Pull tight. This is the first ring.",v_start3:"From now on the left end is the blue line and the right end is the red line.",v_from:"Both lines come out of the last crossing bead, the white ring.",v_rstart:"The lines come out of the last crossing bead at the edge. Keep going counter-clockwise.",v_back:"Right line, red: first go back through {n} bead, clockwise.",v_pass:"Left line, blue: through {n} {pl}, counter-clockwise.",v_side:"The last one is the side bead of link {k}. Go through it from the centre to the edge.",v_pass0:"The left, blue line goes through no bead this time.",v_blueNew:"Left line, blue: pick up {n} new {pl}. {cols}.",v_red:"Right line, red: pick up {n} new {pl}. {cols}.",v_cross:"Now cross: take the blue line through the last red bead from the other side. Pull both ends tight.",v_loop:"Now a loop: take the red line back through the last bead once more. Take the blue line through the loop. Pull, and the knot slips into the bead.",v_res:"Done: a ring of {n} beads. You now have {x} of {t} beads.",v_top:"Close the ball. An opening of {n} beads is left at the top. Take one line once through all {n} beads, counter-clockwise. Pull both ends tight. No knot is needed.",v_hide:"Hide the ends. Take each end through at least {n} neighbouring beads, always following the line. Pull tight and trim closely.",v_hang:"Hanger. Pull a cord through a top bead and tie a bow. Done!"}},Ui=()=>Q.S.settings.lang==="en"?"en":"de";function ee(n,e){let t=ef[Ui()][n]??ef.de[n]??n;if(e)for(let i in e)t=t.split("{"+i+"}").join(e[i]);return t}var cs=n=>String(n).replace(".",Ui()==="de"?",":".");function ur(n){let e=rf.find(t=>t[0]===n);return e?Ui()==="de"?e[1]:e[2]:n.toUpperCase()}function fu(n,e){let t=Date.now();return{id:"d"+t.toString(36)+Math.floor(Math.random()*1e4).toString(36),kind:"xw",figure:n,pattern:n,name:e||n,colors:{mode:"uni",main:"#c8102e",rounds:["#d4a437","#c8102e","#d4a437","#c8102e","#d4a437"]},step:0,created:t,updated:t}}var K={step:0,view:"step",round:0,hands:!0};window.__bbXW=K;window.__bbXWTexts=n=>lr(n);window.__bbXWAnimAPI=rl;window.__bbXWPlan=n=>mu(n);function Xv(n){let e=un(),t=Q.S.cur;return Pi(t,e.sim.beads[n],e.sim)}function af(){return Object.assign(os(Q.S.settings&&Q.S.settings.animSpeed||"normal"),lr(Ui()))}function of(n=K.step){let e=Q.S.cur,t=un(),i=Fn()[n],r=cr(n),s=af(),a={fromText:i&&i.kind==="link"&&!t.sim.links[i.link].start?(t.sim.links[i.link].k===0&&t.sim.links[i.link].round>0,s.from):"",result:r&&r.result?r.result.replace(/<[^>]+>/g,"").replace(/·/g,".").trim():"",colName:ur,total:t.total,cm:t.pat.lineCM};return lu(t,e,i,Xv,a)}function mu(n){let e=of(n),t=af();return il(e,t)}function us(n=!0){K.anim&&(K.anim.raf&&cancelAnimationFrame(K.anim.raf),clearTimeout(K.anim.next),K.anim.playing=!1)}function gu(){return K.anim&&K.anim.plan?Ii(K.anim.plan,K.anim.t||0):null}function ri(){let n=Q.$("#diagram");if(!n||K.view!=="step")return;let e=Math.min(3,devicePixelRatio||1),t=n.clientWidth||360,i=n.clientHeight||360;n.width=t*e,n.height=i*e;let r=n.getContext("2d");r.setTransform(e,0,0,e,0,0),(!K.anim||!K.anim.plan)&&(K.anim={plan:mu(),t:0,playing:!1});let s=Ii(K.anim.plan,K.anim.t||0);or(r,t,i,s);let a=Fn()[K.step];window.__bbXWAnim={step:K.step,t:K.anim.t||0,dur:K.anim.plan.duration,phase:s.phase,count:s.count,shownNew:s.shownNew,playing:!!K.anim.playing,kind:K.anim.plan.kind,start:!!(a&&a.kind==="link"&&un().sim.links[a.link].start)},window.__bbXWState=Object.assign(window.__bbXWState||{},{step:K.step,view:"step",phase:s.phase,count:s.count,shown:s.shownNew,anim:!0})}var uu="";function ca(n,e){let t=gu(),i=K.step+":"+(t?t.phase==="hold"||t.phase==="tight"?"done":t.shownNew:"x");!e&&i===uu||(uu=i,hr(n,t))}function dr(n={}){us(!1);let e=n.plan||mu(),t=Math.max(0,Math.min(e.duration,n.t!=null?n.t:0));K.anim={plan:e,t,playing:n.play!==!1,t0:performance.now()-t,fromPlay:!!n.fromPlay,raf:0,next:0};let i=r=>{if(!(!K.anim||!K.anim.playing)){if(K.anim.t=r-K.anim.t0,K.anim.t>=e.duration){K.anim.t=e.duration,K.anim.playing=!1,ri(),K.view==="3d"&&ca(!0),K.anim.fromPlay&&Q.S.settings.autoNext&&K.step<Fn().length-1?K.anim.next=setTimeout(()=>{ha(K.step+1),dr({fromPlay:!0})},550):Li();return}K.view==="step"?ri():K.view==="3d"&&ca(!0),K.anim.raf=requestAnimationFrame(i)}};K.view==="step"?ri():K.view==="3d"&&ca(!0),K.anim.playing&&(K.anim.raf=requestAnimationFrame(i)),Q.S.tab==="guide"&&Li()}function jv(n,e=!0){!K.anim||!K.anim.plan?dr({t:n,play:e}):(K.anim.t=Math.max(0,Math.min(K.anim.plan.duration,n)),K.anim.t0=performance.now()-K.anim.t,K.anim.playing=e,e?(cancelAnimationFrame(K.anim.raf),K.anim.raf=requestAnimationFrame(t=>{K.anim.t0=t-K.anim.t;let i=r=>{if(K.anim.playing){if(K.anim.t=r-K.anim.t0,K.anim.t>=K.anim.plan.duration){K.anim.t=K.anim.plan.duration,K.anim.playing=!1,ri(),Li();return}K.view==="step"?ri():ca(!0),K.anim.raf=requestAnimationFrame(i)}};i(t)})):K.view==="step"?ri():ca(!0))}var un=()=>ss(Q.S.cur.pattern),Fn=()=>as(un());function ls(n,e,t){let i=[];return n.forEach(r=>{let s=Pi(t,e.beads[r],e),a=i[i.length-1];a&&a.c===s?a.n++:i.push({c:s,n:1})}),i}function cr(n,e=Q.S.cur){let t=ss(e.pattern),i=as(t)[n],r=t.pat,s=t.sim;if(!i)return null;let a=c=>ee(c===1?"p1":"pN"),o=c=>c.map(h=>`${h.n} \xD7 ${ur(h.c)}`).join(", "),l={i:n,kind:i.kind,lines:[],beads:[],knot:null,title:"",badge:""};if(i.kind==="prep")return l.title=ee("prep"),l.lines.push(ee("prepT",{cm:r.lineCM,lmm:cs(r.lineMM),n:t.total,mm:r.beadMM})),l.knot=ee("prepK"),l.beads=ls(s.beads.map(c=>c.id),s,e).reduce((c,h)=>{let u=c.find(d=>d.c===h.c);return u?u.n+=h.n:c.push({...h}),c},[]),l.count=0,l;if(i.kind==="link"){let c=s.links[i.link],h=r.rounds[c.round].length,u=c.def;l.link=c,l.round=c.round,l.title=ee("linkOf",{r:c.round+1,k:c.k+1,n:h}),l.badge=c.k===0&&c.round>0?ee("newRound"):u.side?ee("closeRound"):"";let d=[...c.red,...c.blue];if(l.count=su(t,n),c.start){let p=ls(c.red,s,e);l.lines.push(ee("s_start",{n:c.red.length})+` <span class="xcols">${o(p)}</span>`,ee("s_startX",{n:c.red.length}),ee("s_startLR")),l.beads=p,l.knot=ee("prepK"),l.join="cross"}else{if(l.lines.push(c.k===0&&c.round>0?ee("s_rstart"):ee("s_from")),c.back.length&&l.lines.push(ee("s_back",{n:c.back.length})),c.passed.length){let p=ee("s_pass",{n:c.passed.length,pl:a(c.passed.length)});if(u.side){let f=s.links.find(g=>g.round===c.round&&g.k===(c.round===0?1:0));p+=" "+ee("s_passSide",{k:f.i+1})}l.lines.push(p)}else l.lines.push(ee("s_pass0"));c.blue.length&&l.lines.push(ee("s_blueNew",{n:c.blue.length,pl:a(c.blue.length),cols:o(ls(c.blue,s,e))})),l.lines.push(ee("s_red",{n:c.red.length,pl:a(c.red.length),cols:o(ls(c.red,s,e))})),l.lines.push(u.join==="loop"?ee("s_loop")+(u.firm?" "+ee("s_firm"):""):ee("s_cross")),l.beads=ls(d,s,e),l.join=u.join}return l.result=ee("s_res",{n:c.size,x:l.count,t:t.total}),l.newCount=d.length,l}return l.count=t.total,i.kind==="top"&&(l.title=ee("top"),l.lines.push(ee("topT",{n:s.top.beads.length})),l.knot=ee("topK")),i.kind==="hide"&&(l.title=ee("hide"),l.lines.push(ee("hideT",{n:r.finish.hide})),l.knot=ee("hideK")),i.kind==="hang"&&(l.title=ee("hang"),l.lines.push(ee("hangT"))),l}window.__bbXWInfo=n=>cr(n);function lf(n,e=Q.S.cur){let t=ss(e.pattern),i=as(t)[n],r=t.pat,s=t.sim,a=[],o=p=>ee(p===1?"p1":"pN"),l=p=>ls(p,s,e).map(f=>`${f.n} ${ur(f.c)}`).join(", ");if(i.kind==="prep")return a.push({text:ee("v_prep",{cm:r.lineCM,lmm:cs(r.lineMM),n:t.total,mm:r.beadMM}),mark:"prep",li:0}),a;if(i.kind==="top")return[{text:ee("v_top",{n:s.top.beads.length}),mark:"pickup",li:0,focus:"blue"}];if(i.kind==="hide")return[{text:ee("v_hide",{n:r.finish.hide}),mark:"prep",li:0}];if(i.kind==="hang")return[{text:ee("v_hang"),mark:"prep",li:0}];let c=s.links[i.link],h=c.def,u=r.rounds[c.round].length,d=ee("v_head",{r:c.round+1,k:c.k+1,n:u});if(c.k===0&&c.round>0?d+=" "+ee("v_newRound"):h.side&&(d+=" "+ee("v_closeRound")),a.push({text:d,mark:c.start?"thread":"existing"}),c.start)a.push({text:ee("v_start1",{n:c.red.length})+" "+l(c.red)+".",mark:"pickup",focus:"red",li:0}),a.push({text:ee("v_start2",{n:c.red.length}),mark:"cross",focus:"join",li:1}),a.push({text:ee("v_start3"),mark:"tight",li:2});else{let p=0;if(a.push({text:c.k===0&&c.round>0?ee("v_rstart"):ee("v_from"),mark:"existing",focus:"start",li:p++}),c.back.length&&a.push({text:ee("v_back",{n:c.back.length}),mark:"back",focus:"red",li:p++}),c.passed.length){let f=ee("v_pass",{n:c.passed.length,pl:o(c.passed.length)});if(h.side){let g=s.links.find(m=>m.round===c.round&&m.k===(c.round===0?1:0));f+=" "+ee("v_side",{k:g.i+1})}a.push({text:f,mark:"pass",focus:"blue",li:p++})}else a.push({text:ee("v_pass0"),mark:"pass0",focus:"blue",li:p++});c.blue.length&&a.push({text:ee("v_blueNew",{n:c.blue.length,pl:o(c.blue.length),cols:l(c.blue)}),mark:"pickupBlue",focus:"blue",li:p++}),a.push({text:ee("v_red",{n:c.red.length,pl:o(c.red.length),cols:l(c.red)}),mark:"pickup",focus:"red",li:p++}),a.push({text:h.join==="loop"?ee("v_loop"):ee("v_cross"),mark:h.join==="loop"?"loop":"cross",focus:"join",li:p++})}return a.push({text:ee("v_res",{n:c.size,x:su(t,n),t:t.total}),mark:"hold"}),a}window.__bbXWSpeech=n=>lf(n);var On={blue:[],red:[],halo:null,start:null};function vu(n){let e=(t,i)=>(t||[]).forEach(r=>{r.material.transparent=!0,r.material.opacity=i?r.renderOrder===5?.38:1:.12,r.material.needsUpdate=!0});e(On.blue,!n||n==="blue"||n==="join"||n==="start"),e(On.red,!n||n==="red"||n==="join"||n==="start"),On.halo&&On.halo.scale.setScalar(n==="join"?1.35:1),On.start&&On.start.scale.setScalar(n==="start"?1.35:1),Q.viewer.dirty=!0,K.focus=n||null}function yu(){let n=lf(K.step);K.focus=null,us(!1),dr({play:!1,t:0}),Li(),Q.TTS.speak(n,Q.ttsLang(),{rate:.9,onItem:e=>{let t=n[e];vu(t.focus||null);let i=K.anim&&K.anim.plan&&K.anim.plan.marks||{},r=t.mark!=null&&i[t.mark]!=null?i[t.mark]:K.anim&&K.anim.t||0;jv(r,!0),document.querySelectorAll(".xlines li").forEach((s,a)=>{let o=t.li===a;s.classList.toggle("speaking",o),o&&s.scrollIntoView({block:"nearest",behavior:"smooth"})}),window.__bbXWRead={step:K.step,item:e,focus:t.focus||null,mark:t.mark||null},(window.__bbXWReadLog=window.__bbXWReadLog||[]).push(window.__bbXWRead)},onDone:()=>{if(!Q.S.reading)return;let e=Fn();Q.S.settings.autoNext&&K.step<e.length-1?Q.S.readTimer=setTimeout(()=>{Q.S.reading&&(Q.S.realOverride=null,ha(K.step+1),Q.S.readTimer=setTimeout(()=>{Q.S.reading&&yu()},600))},700):Q.stopReading()}})}function cf(){vu(null),document.querySelectorAll(".xlines li.speaking").forEach(n=>n.classList.remove("speaking"))}function hf(){Li()}function uf(n){let e=Q.S;e.cur=n,e.hist=[],e.focus=null,e.tab="shape",e.model=null,K.step=Math.min(n.step||0,as(ss(n.pattern)).length-1),K.view="step",K.round=0,Q.showScreen("editor"),Q.viewer.resize(),Q.viewer.zoom=1,Q.viewer.yaw=Q.viewer.tYaw=-.3,Q.viewer.pitch=Q.viewer.tPitch=.25,ua(),_u(),Q.saveCur(!0)}function df(){Bn(),us(!1);let n=Q.viewer;n.beforeRender=null,Q.getHands().hide(),n.margin!==1.14&&(n.margin=1.14,n._fit())}function ua(){let{$:n,ICON:e,S:t}=Q,i=t.cur,r=un();n("#btnBack").innerHTML=e.back,n("#btnSettings2").innerHTML=e.gear,n("#dName").textContent=i.name,n("#dSub").textContent=ee("fig_"+i.figure)+" \xB7 "+ee("xSub",{n:r.total,mm:r.pat.beadMM}),n("#tabs").innerHTML=[["shape","tabInfo","shape"],["paint","tabColor","paint"],["guide",null,"guide"],["list",null,"list"]].map(([s,a,o])=>`<button class="${t.tab===s?"on":""}" data-act="tab" data-tab="${s}">${e[o]}${a?ee(a):Q.t(s==="guide"?"tabGuide":"tabList")}</button>`).join(""),hs(),da()}function hs(){let{$:n,S:e,ICON:t}=Q,i=n("#stageTop"),r=n("#stageBottom"),s=e.tab==="guide"&&(K.view==="step"||K.view==="2d");if(n("#diagram").classList.toggle("hidden",!s),n("#glHost").style.visibility=s?"hidden":"visible",e.tab==="guide"){let a=Fn(),o=cr(K.step);i.innerHTML=`<div class="badge"><span>${ee("stepShort").toUpperCase()} ${K.step+1}/${a.length}</span>${o.link?`<span>${ee("roundShort").toUpperCase()} ${o.round+1}</span>`:""}</div>
      <div class="seg"><button class="${K.view==="step"||K.view==="2d"?"on":""}" data-act="xview" data-v="step">${Q.t("stepView")}</button><button class="${K.view==="3d"?"on":""}" data-act="xview" data-v="3d">3D</button></div>`,r.innerHTML=K.view==="3d"?`<div class="row"><button class="pill ${e.settings.hands!==!1?"on":""}" data-act="xhands">${t.hand}${ee("hands")}</button></div><span class="hint">${ee("drag")}</span>`:`<div class="row"><button class="pill" data-act="xlesson" data-k="how">${t.info}${Q.t("howTo")}</button></div>`}else i.innerHTML=`<div class="seg">${["front","side","top","bottom"].map(a=>`<button data-act="view" data-v="${a}">${Q.t(a)}</button>`).join("")}</div>`,r.innerHTML=`<span class="hint">${ee("drag")}</span><span></span>`}function da(){let{$:n,S:e,ICON:t,esc:i}=Q,r=e.cur,s=un(),a=n("#panel"),o=s.pat;if(e.tab==="shape"){let l=Math.round((s.lay.R*2+1.04)/1.04*o.beadMM/10*10)/10;a.innerHTML=`<div class="card"><div class="h">${ee("info")} \xB7 ${ee("xTech")}</div><div class="xinfo">${ee("infoTxt")}</div>
      <div class="stats" style="margin-top:12px"><div class="stat"><b>${s.total}</b><span>${ee("st_beads")} \xB7 ${o.beadMM} mm</span></div><div class="stat"><b>${cs(l)}</b><span>${ee("st_size")}</span></div><div class="stat"><b>${o.lineCM}</b><span>cm ${ee("st_line")} \xB7 ${cs(o.lineMM)} mm</span></div></div>
      <div class="xmini">${o.rounds.length} ${ee("rounds")} \xB7 ${s.sim.links.length} ${ee("links")} \xB7 ${s.sim.faces.length} ${ee("rings")}</div></div>
    <button class="btn" data-act="xstart">${t.guide}${ee("startGuide")}</button>
    <div class="card" style="margin-top:12px"><div class="h">${ee("gloss")}</div><ul class="xgloss">${["g_lines","g_c","g_cross","g_loop","g_side","g_dir"].map(c=>`<li>${qv(c)}<span>${ee(c)}</span></li>`).join("")}</ul></div>
    <div class="card"><div class="h">${ee("source")}</div><div class="xsrc"><b>${i(o.source.title)}</b><span>${i(o.source.channel)} \xB7 YouTube</span><p>${ee("sourceTxt",{ch:i(o.source.channel)})}</p>
      <button class="btn light" data-ext="${o.source.url}">${t.play}${ee("openVideo")}</button></div></div>`}else if(e.tab==="paint"){let l=r.colors,c=l.mode==="rounds"?l.rounds[K.round]:l.main;a.innerHTML=`<div class="card"><div class="h">${ee("presets")}</div><div class="xpresets">${sf.map(h=>`<button class="xpreset" data-act="xpreset" data-k="${h.k}"><span class="dots">${(h.mode==="uni"?[h.main]:h.rounds).map(u=>`<i style="background:${u}"></i>`).join("")}</span>${ee("pr_"+h.k)}</button>`).join("")}</div></div>
    <div class="card"><div class="h">${ee("colMode")}</div><div class="seg full"><button class="${l.mode!=="rounds"?"on":""}" data-act="xcmode" data-m="uni">${ee("uni")}</button><button class="${l.mode==="rounds"?"on":""}" data-act="xcmode" data-m="rounds">${ee("perRound")}</button></div>
      ${l.mode==="rounds"?`<div class="chips" style="margin-top:12px">${l.rounds.map((h,u)=>`<button class="chip ${u===K.round?"on":""}" data-act="xround" data-i="${u}"><i class="dot" style="background:${h}"></i>${ee("roundN",{n:u+1})}</button>`).join("")}</div>`:""}
      <div class="h" style="margin-top:14px">${ee("pick")}</div><div class="swatches">${rf.map(h=>`<button class="sw ${h[0]===c?"on":""}" style="background:${h[0]}" data-act="xcolor" data-c="${h[0]}" aria-label="${i(Ui()==="de"?h[1]:h[2])}"></button>`).join("")}</div>
      <div class="now"><span class="sw" style="background:${c}"></span>${i(ur(c))}</div></div>`}else e.tab==="guide"?Li():e.tab==="list"&&Yv()}function qv(n){let e=i=>`<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">${i}</svg>`,t=(i,r,s="#e9e1d3")=>`<circle cx="${i}" cy="${r}" r="5.2" fill="${s}" stroke="#7a4a33" stroke-width="1.4"/>`;return e(n==="g_lines"?`<path d="M16 18 C10 22 7 26 3 29" stroke="${tn}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M16 18 C22 22 25 26 29 29" stroke="${Nn}" stroke-width="2.6" fill="none" stroke-linecap="round"/>${t(16,14)}`:n==="g_c"?`<circle cx="16" cy="16" r="10" fill="none" stroke="${al}" stroke-width="3"/>${t(16,16)}`:n==="g_cross"?`<path d="M4 24 L28 8" stroke="${tn}" stroke-width="2.6" stroke-linecap="round"/><path d="M4 8 L28 24" stroke="${Nn}" stroke-width="2.6" stroke-linecap="round"/>${t(16,16)}`:n==="g_loop"?`<path d="M3 20 L13 17 C24 13 26 26 17 24 C12 23 14 15 22 13 L29 11" stroke="${Nn}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M29 22 C22 21 19 19 15 21 L3 9" stroke="${tn}" stroke-width="2.4" fill="none" stroke-linecap="round"/>${t(10,18)}`:n==="g_side"?`${t(8,22)}${t(16,12,"#ffd9a0")}${t(24,22)}<path d="M16 28 L16 4" stroke="${tn}" stroke-width="2.4" stroke-linecap="round" marker-end=""/><path d="M12 8 L16 3 L20 8" stroke="${tn}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`:'<path d="M24 9 A10 10 0 1 0 26 19" stroke="#5c8f76" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M19 7 L25 9 L23 3" stroke="#5c8f76" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')}function Li(){let{$:n,ICON:e}=Q,t=Fn(),i=cr(K.step),r=!!(K.anim&&K.anim.playing),s=i.beads.map(c=>`<span><i style="background:${c.c}"></i>${c.n} \xD7 ${Q.esc(ur(c.c))}</span>`).join(""),a=n("#panel").scrollTop,o=K.step===0?`<div class="card xhow"><div class="h">${Q.t("howTo")}</div>
      <p class="note-s">${ee("tipLR")}</p>
      <div class="row wrap">${[["cross",Q.t("lessonCross")],["loop",Q.t("lessonLoop")],["pass",Q.t("lessonPass")]].map(([c,h])=>`<button class="pill" data-act="xlesson" data-k="${c}">${e.info}${h}</button>`).join("")}</div></div>`:"";n("#panel").innerHTML=`${o}<div class="card xstep"><div class="h">${i.title}${i.badge?` <em class="xbadge">${i.badge}</em>`:""} <button class="icon-btn info-btn" data-act="xlesson" data-k="how" aria-label="${Q.t("howTo")}">${e.info}</button></div>
      <ol class="xlines">${i.lines.map(c=>`<li>${c}</li>`).join("")}</ol>
      ${i.knot?`<div class="xknot">${i.knot}</div>`:""}
      ${s?`<div class="seq">${s}</div>`:""}
      ${i.result?`<div class="xres">${i.result}</div>`:""}
      <div class="xnav"><button class="pill round" data-act="xprev" aria-label="back" ${K.step?"":'style="opacity:.45"'}>${e.prev}</button>
        <input type="range" id="xRange" min="1" max="${t.length}" value="${K.step+1}" aria-label="${ee("stepShort")}"><span class="rnum">${K.step+1} / ${t.length}</span>
        <button class="pill round on" data-act="xnext" aria-label="next" ${K.step<t.length-1?"":'style="opacity:.45"'}>${e.next}</button></div>
      <button class="btn ${r?"light":""}" data-act="xplay" style="margin-top:10px">${r?e.stop+ee("stop"):e.play+Q.t("replay")}</button>
      ${Q.readRowHTML()}
      <button class="btn light" data-act="video" style="margin-top:8px">${e.film}${Q.t("videoH")}</button>
    </div>
    <div class="card tip">${ee("tipLR")} <span class="xleg"><i style="background:${tn}"></i>${ee("legBlue")} <i style="background:${Nn}"></i>${ee("legRed")} <i class="h" style="border-color:${al}"></i>${ee("legC")}</span></div>`;let l=n("#xRange");l.oninput=()=>{Bn(),Q.stopReading(!1),ha(+l.value-1,!0)},n("#panel").scrollTop=a}function Yv(){let{$:n,ICON:e,esc:t}=Q,i=un(),r=ru(Q.S.cur,i);n("#panel").innerHTML=`<div class="card"><div class="stats"><div class="stat"><b>${r.total}</b><span>${ee("total")}</span></div><div class="stat"><b>${r.beads.length}</b><span>${ee("colors")}</span></div><div class="stat"><b>${r.lineCM}</b><span>cm ${ee("st_line")}</span></div></div></div>
  <div class="card"><div class="h">${ee("list")}</div><table class="tbl">${r.beads.map(s=>`<tr><td style="width:34px"><span class="sw small" style="background:${s.color};display:block"></span></td><td><b>${t(ur(s.color))}</b><div class="m">${ee("l_beads",{mm:r.mm})} \xB7 ${ee("l_extra",{n:Math.ceil(s.n*1.1)})}</div></td><td class="n">${s.n}</td></tr>`).join("")}
    <tr><td><span class="xline"></span></td><td><b>${ee("l_line",{lmm:cs(r.lineMM)})}</b><div class="m">${ee("l_lineTxt",{cm:r.lineCM})}</div></td><td class="n">1</td></tr></table>
    <div class="h" style="margin-top:12px">${ee("l_more")}</div><div class="xmini">${ee("l_more1")} \xB7 ${ee("l_more2")}</div></div>
  <button class="btn" data-act="xshare">${e.share}${ee("share")}</button>`}function Kv(){let n=un(),e=ru(Q.S.cur,n);return`Bead Burrow \u2013 ${Q.S.cur.name}
${e.total} \xD7 ${e.mm} mm

`+e.beads.map(t=>`${ur(t.color)}: ${t.n}  (+10 %: ${Math.ceil(t.n*1.1)})`).join(`
`)+`
${ee("l_line",{lmm:cs(e.lineMM)})}: ${e.lineCM} cm
${ee("l_more1")}, ${ee("l_more2")}`}var du=(n,e,t)=>{let i=parseInt(n.slice(1),16),r=parseInt(e.slice(1),16),s=a=>Math.round((i>>a&255)*(1-t)+(r>>a&255)*t);return"#"+(s(16)<<16|s(8)<<8|s(0)).toString(16).padStart(6,"0")};function pu(n,e,t,i,r){let s=e.sim,a=e.lay.beads,o=i?new Set(s.faces[i.face].beads):null,l=null;return i&&r&&r.phase&&r.phase!=="hold"&&r.phase!=="tight"&&(l=new Set(s.beads.filter(h=>h.link<i.i).map(h=>h.id)),(i.back||[]).forEach(h=>l.add(h)),(i.passed||[]).forEach(h=>l.add(h)),i.C!=null&&l.add(i.C),[...i.red||[],...i.blue||[]].slice(0,r.shownNew||0).forEach(h=>l.add(h))),s.beads.filter(c=>l?l.has(c.id):t==null||c.link<=t).map(c=>{let h=a[c.id],u=Pi(n,c,s);return{id:c.id,p:h.p,n:h.n,t:h.t,color:o&&!o.has(c.id)?du(u,"#f3ece0",.62):u}})}function _u(n=Q.S.cur){let e=Q.viewer,t=ss(n.pattern);e.beforeRender=null,Q.hands()&&Q.hands().hide(),e.margin!==1.14&&(e.margin=1.14,e._fit()),e.show([{id:"xw",round:!0,beads:pu(n,t,null,null)}],{center:[0,0,0],radius:t.lay.R+.75,floorY:-t.lay.R-.3}),e.setGhost(()=>!1)}function pf(n){let e=Q.viewer,t=e._w,i=e._h,r=e.yaw,s=e.pitch,a=e.zoom,o=e.beforeRender;e.renderer.setSize(300,300,!1),e.camera.aspect=1,e.camera.updateProjectionMatrix(),e._w=e._h=300,e.zoom=1,_u(fu(n)),e.yaw=e.tYaw=-.42,e.pitch=e.tPitch=.3;let l=e.snapshot(220);return e.yaw=e.tYaw=r,e.pitch=e.tPitch=s,e.zoom=a,e._w=e._h=null,e.beforeRender=o,e.resize(),l}function cu(n,e){return e.map(t=>n.lay.beads[t].p)}function ff(n,e){if(e.start){let t=e.red;return{blue:[t[0],t[t.length-1]],red:t.slice()}}return{blue:[e.C,...e.passed,...e.blue,e.join],red:[e.C,...e.back.slice().reverse(),...e.red]}}function Zv(n,e){let t=[0,0,0];n.sim.faces[e].beads.forEach(r=>{let s=n.lay.beads[r].p;t[0]+=s[0],t[1]+=s[1],t[2]+=s[2]});let i=Math.hypot(...t)||1;return t.map(r=>r/i)}function sl(n,e){let t=Q.viewer,i=-Math.atan2(n[0],n[2]),r=Math.max(-1.25,Math.min(1.25,Math.atan2(n[1],Math.hypot(n[0],n[2])))),s=i-t.yaw;s=((s+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,t.tYaw=t.yaw+s,t.tPitch=r,e&&(t.yaw=t.tYaw,t.pitch=t.tPitch),t.dirty=!0}function hr(n,e){let t=Q.viewer,i=Q.S,r=i.cur,s=un(),a=Fn()[K.step];if(K.view==="step"||K.view==="2d"){t.beforeRender=null,Q.hands()&&Q.hands().hide(),Q.$("#diagram").classList.remove("hidden"),Q.$("#glHost").style.visibility="hidden",K.view==="step"?ri():mf(),Q.syncReal();return}let o=a.kind==="link"?s.sim.links[a.link]:null,l=a.kind==="prep"?-1:o?o.i:null,c=i.settings.hands!==!1&&!!o&&Q.handStyle()==="comic",h=e||gu(),u=l===-1?[]:pu(r,s,l,o,h),d=[0,0,0],p=s.lay.R+.75;if(o&&u.length<s.total*.6&&(d=[0,1,2].map(f=>u.reduce((g,m)=>g+m.p[f],0)/u.length),p=Math.max(2.3,Math.max(...u.map(f=>Math.hypot(f.p[0]-d[0],f.p[1]-d[1],f.p[2]-d[2])))+.9)),t.show([{id:"xw",round:!0,beads:u}],{center:d,radius:p,floorY:-s.lay.R-.3,shadow:!o}),t.margin=c?1.5:1.2,t._fit(),t.setGhost(()=>!1),t.beforeRender=null,Q.hands()&&Q.hands().hide(),o){let f=ff(s,o),g=s.lay.beads[o.join];if(On={blue:t.addTube(cu(s,f.blue),3108822,.075),red:t.addTube(cu(s,f.red),14172987,.075),halo:t.addHalo(g.p,g.n),start:null},!o.start){let m=s.lay.beads[o.C];On.start=t.addHalo(m.p,m.n,16777215,.6)}if(K.focus&&vu(K.focus),sl(Zv(s,o.face),n),c){let m=Q.getHands(),y=Math.max(.75,p*.34);t.beforeRender=()=>{if(!(K.view!=="3d"||!isFinite(t.radius)))try{m.holdLines(g.p,g.n,{t:g.t,scale:y})}catch{m.hide()}}}}else if(a.kind==="top"||a.kind==="hide"){On={blue:[],red:[],halo:null,start:null};let f=s.sim.top.beads;On.blue=t.addTube(cu(s,[...f,f[0]]),3108822,.075),sl([.25,.9,.35],n)}else a.kind==="prep"?sl([0,-.5,1],n):sl([.3,.35,1],n);t.dirty=!0,Q.syncReal(),window.__bbXWState={step:K.step,kind:a.kind,link:o?o.i:null,style:Q.handStyle(),real:window.__bbReal||null,shown:l===-1?0:pu(r,s,l,o).length,hands:c,view:K.view}}function mf(){let{$:n,S:e}=Q,t=n("#diagram"),i=Math.min(3,devicePixelRatio||1),r=t.clientWidth||360,s=t.clientHeight||360;t.width=r*i,t.height=s*i;let a=t.getContext("2d");a.setTransform(i,0,0,i,0,0),a.clearRect(0,0,r,s);let o=un(),l=Fn()[K.step],c=e.cur,h=o.sim,u=r/2,d=s/2-4,p=Math.min(r,s)*.27,f=Math.min(26,p*.36),g=(te,ue,ce,E=f)=>{a.save(),a.beginPath(),a.arc(te,ue,E,0,Math.PI*2);let w=a.createRadialGradient(te-E*.35,ue-E*.4,E*.1,te,ue,E);w.addColorStop(0,du(ce,"#ffffff",.55)),w.addColorStop(1,ce),a.fillStyle=w,a.fill(),a.lineWidth=2,a.strokeStyle="#7a4a33",a.stroke(),a.beginPath(),a.arc(te,ue,E*.18,0,Math.PI*2),a.fillStyle="rgba(0,0,0,.18)",a.fill(),a.restore()},m=(te,ue,ce,E="#3b2a20",w=13,B="center")=>{a.font=`800 ${w}px Nunito, system-ui, sans-serif`,a.textAlign=B,a.textBaseline="middle",a.fillStyle=E,a.fillText(te,ue,ce)};if(l.kind!=="link"){let te=h.top.beads,ue=te.length;te.forEach((ce,E)=>{let w=Math.PI/2-E*2*Math.PI/ue;g(u+Math.cos(w)*p*.8,d+Math.sin(w)*p*.8,Pi(c,h.beads[ce],h))}),l.kind==="top"&&(a.strokeStyle=tn,a.lineWidth=4,a.beginPath(),a.arc(u,d,p*.8,0,Math.PI*2),a.stroke()),m(cr(K.step).title,u,d+p*1.55,"#3b2a20",16);return}let y=h.links[l.link],_=h.faces[y.face].beads,v=_.length,b=y.start?0:_.indexOf(y.C),x=te=>{let ue=_.indexOf(te),ce=Math.PI/2-(ue-b)*2*Math.PI/v;return[u+Math.cos(ce)*p,d+Math.sin(ce)*p,ce]},M=new Set([...y.red,...y.blue]),R=(te,ue,ce,E)=>{a.save(),a.strokeStyle=ue,a.lineWidth=4.5,a.lineCap="round",a.lineJoin="round",a.beginPath();let w=x(te[0])[2];a.moveTo(u+Math.cos(w)*p*ce,d+Math.sin(w)*p*ce);for(let B=1;B<te.length;B++){let F=x(te[B])[2];if(E<0){for(;F>=w;)F-=2*Math.PI;for(;F<w-2*Math.PI;)F+=2*Math.PI}else{for(;F<=w;)F+=2*Math.PI;for(;F>w+2*Math.PI;)F-=2*Math.PI}for(let k=1;k<=12;k++){let H=w+(F-w)*k/12;a.lineTo(u+Math.cos(H)*p*ce,d+Math.sin(H)*p*ce)}w=F}a.stroke(),a.restore()},T=ff(o,y),P=y.start?[1,-1]:[-1,1];R(T.blue,tn,.78,P[0]),R(T.red,Nn,1.22,P[1]),_.forEach(te=>{let[ue,ce]=x(te),E=Pi(c,h.beads[te],h);g(ue,ce,M.has(te)?E:du(E,"#f3ece0",.45))}),y.red.forEach((te,ue)=>{let[ce,E,w]=x(te);m(String(ue+1),ce+Math.cos(w)*(f+12),E+Math.sin(w)*(f+12),Nn,12)}),y.blue.forEach((te,ue)=>{let[ce,E,w]=x(te);m(String(ue+1),ce-Math.cos(w)*(f+12),E-Math.sin(w)*(f+12),tn,12)});let[U,z,N]=x(y.join);if(a.save(),a.strokeStyle=al,a.lineWidth=5,a.beginPath(),a.arc(U,z,f+6,0,Math.PI*2),a.stroke(),a.restore(),!y.start){let[te,ue,ce]=x(y.C);a.save(),a.strokeStyle="#8a7a6c",a.setLineDash([5,4]),a.lineWidth=2.5,a.beginPath(),a.arc(te,ue,f+6,0,Math.PI*2),a.stroke(),a.restore(),m(ee("legStart"),te+Math.cos(ce)*(f+22),ue+Math.sin(ce)*(f+22),"#7a5a48",11.5)}let G=Math.cos(N),L=Math.sin(N),X=-L,V=G,se=(te,ue,ce)=>{let E=U+G*(f+40)+X*te*46,w=z+L*(f+40)+V*te*46;a.save(),a.strokeStyle=ue,a.lineWidth=4.5,a.lineCap="round",a.beginPath(),a.moveTo(U+X*te*4,z+V*te*4),a.quadraticCurveTo(U+G*(f+26),z+L*(f+26),E,w),a.stroke();let B=Math.atan2(w-(z+L*(f+26)),E-(U+G*(f+26)));a.beginPath(),a.moveTo(E,w),a.lineTo(E-Math.cos(B-.5)*11,w-Math.sin(B-.5)*11),a.moveTo(E,w),a.lineTo(E-Math.cos(B+.5)*11,w-Math.sin(B+.5)*11),a.stroke(),a.restore(),m(ce,E+Math.cos(B)*16,w+Math.sin(B)*16,ue,13)},ae=G*0+X<0?1:-1;se(ae,tn,ee("legBlue")),se(-ae,Nn,ee("legRed"));let de=cr(K.step);a.save(),a.translate(u,d),a.lineWidth=4,a.lineCap="round",de.join==="loop"?(a.strokeStyle=Nn,a.beginPath(),a.arc(0,-4,11,.3,Math.PI*2-.3),a.stroke(),a.strokeStyle=tn,a.beginPath(),a.moveTo(-16,14),a.lineTo(16,-18),a.stroke()):(a.strokeStyle=tn,a.beginPath(),a.moveTo(-13,13),a.lineTo(13,-13),a.stroke(),a.strokeStyle=Nn,a.beginPath(),a.moveTo(-13,-13),a.lineTo(13,13),a.stroke()),a.restore(),m(de.join==="loop"?ee("loopM"):ee("crossM"),u,d+28,"#7a5a48",12);let fe=s-20;a.font="800 12px Nunito, system-ui, sans-serif";let Z=[[tn,ee("legBlue")],[Nn,ee("legRed")],[al,ee("legC")]],ne=u-125;Z.forEach(([te,ue])=>{a.fillStyle=te,a.beginPath(),a.arc(ne,fe,6,0,Math.PI*2),a.fill(),m(ue,ne+11,fe,"#5a4638",12,"left"),ne+=22+a.measureText(ue).width+14}),window.__bbXWState={step:K.step,kind:"link",link:y.i,view:"2d",ring:v}}function ha(n,e){let t=Fn();K.step=Math.max(0,Math.min(t.length-1,n)),Q.S.cur.step=K.step,Q.saveCur(!1),us(!1),hs(),Li(),dr({play:!e,t:e?1e12:0})}function Bn(){Q.S.timer&&Q.S.timer.xw&&(Q.S.timer.stop(),Q.S.timer=null),us(!0)}function Jv(){if(K.anim&&K.anim.playing){us(!0),Bn(),Li(),ri();return}dr({fromPlay:!0,play:!0,t:0})}function bu(n){let e=Q.S,t=Q.viewer;Bn(),e.tab=n,t.zoom=1,ua(),n==="guide"?((!K.view||K.view==="2d")&&(K.view="step"),dr({play:!0})):(K.view="3d",Qv(),_u(),t.tYaw=-.3,t.tPitch=.25),Q.$("#panel").scrollTop=0}function Qv(){Q.$("#diagram").classList.add("hidden"),Q.$("#glHost").style.visibility="visible"}function hu(n){let e=Q.S.cur;n(e.colors),Q.saveCur(!0),da(),Q.S.tab==="guide"?hr(!1):Q.viewer.recolor((t,i)=>Pi(e,un().sim.beads[i.id],un().sim))}function gf(n,e){let t=Q.S;if(!Et(t.cur))return!1;switch(n){case"xstart":return bu("guide"),!0;case"xview":return Bn(),Q.stopReading(!1),K.view=e.dataset.v==="2d"?"step":e.dataset.v,hs(),K.view==="step"?dr({play:!0,t:K.anim&&K.anim.t||0}):uu="",hr(!0,gu()),!0;case"xlesson":return vf(e.dataset.k||"how"),!0;case"xhands":return Bn(),t.settings.hands=t.settings.hands===!1,Q.LS.set("bb.settings",t.settings),hs(),hr(!1),!0;case"xprev":return Bn(),Q.stopReading(!1),ha(K.step-1),!0;case"xnext":return Bn(),Q.stopReading(!1),ha(K.step+1),!0;case"xplay":return Q.stopReading(!1),Jv(),!0;case"xcmode":return hu(i=>{i.mode=e.dataset.m}),!0;case"xround":return K.round=+e.dataset.i,da(),!0;case"xcolor":return hu(i=>{i.mode==="rounds"?i.rounds[K.round]=e.dataset.c:i.main=e.dataset.c}),!0;case"xpreset":{let i=sf.find(r=>r.k===e.dataset.k);return hu(r=>{r.mode=i.mode,r.main=i.main,i.rounds&&(r.rounds=i.rounds.slice())}),!0}case"xshare":return ty(),!0;case"view":return Q.viewer.view(e.dataset.v),!0}return!1}function ey(n){let e=Object.assign(os("normal"),lr(Ui()));return n==="cross"?[{text:e.lessonCross,mark:"show"},{text:e.crossHow,mark:"cross"},{text:e.lessonCrossPull,mark:"pull"}]:n==="loop"?[{text:(e.loopHow,e.lessonLoop),mark:"show"},{text:e.loopHow,mark:"blueLoop"},{text:e.lessonLoopPull,mark:"pull"}]:[{text:e.lessonPass,mark:"show"},{text:e.lessonPassHow,mark:"through"}]}function vf(n){if(!Q.sheet)return;if(n==="how"||!n){Q.sheet(`<h2>${Q.t("howTo")}</h2>
      <p class="sub">${ee("tipLR")}</p>
      <div class="stack">${[["cross",Q.t("lessonCross")],["loop",Q.t("lessonLoop")],["pass",Q.t("lessonPass")]].map(([r,s])=>`<button class="btn light less-k" data-k="${r}">${Q.ICON.info}${s}</button>`).join("")}</div>`,r=>r.querySelectorAll(".less-k").forEach(s=>s.onclick=()=>vf(s.dataset.k)));return}let e=Object.assign(os("normal"),lr(Ui())),t=au(n,e),i=ey(n);Q.stopReading(!1),Q.sheet(`<h2>${n==="cross"?Q.t("lessonCross"):n==="loop"?Q.t("lessonLoop"):Q.t("lessonPass")}</h2>
    <canvas id="lessCv" class="less-cv" width="640" height="420"></canvas>
    <p class="sub" id="lessCap"></p>
    <button class="btn light" id="lessRead">${Q.ICON.speak}${Q.t("readAloud")}</button>
    <button class="btn light" id="lessClose">${Q.t("closeLesson")}</button>`,r=>{let s=r.querySelector("#lessCv"),a={plan:t,t:0,playing:!0,t0:performance.now(),raf:0},o=()=>{let h=Math.min(2,devicePixelRatio||1),u=s.clientWidth||320,d=Math.round(u*420/640);s.width=u*h,s.height=d*h;let p=s.getContext("2d");p.setTransform(h,0,0,h,0,0);let f=Ii(a.plan,a.t);or(p,u,d,f);let g=r.querySelector("#lessCap");g&&(g.textContent=f.sub||f.cap||""),window.__bbXWLesson={kind:n,t:a.t,dur:t.duration,phase:f.phase,playing:a.playing}},l=h=>{if(a.playing){if(a.t=h-a.t0,a.t>=t.duration){a.t=t.duration,a.playing=!1,o();return}o(),a.raf=requestAnimationFrame(l)}};o(),a.raf=requestAnimationFrame(l),r.querySelector("#lessClose").onclick=()=>{a.playing=!1,cancelAnimationFrame(a.raf),Q.TTS&&Q.TTS.stop&&Q.TTS.stop(),Q.$("#sheet").classList.add("hidden")};let c=r.querySelector("#lessRead");c&&(c.onclick=h=>{h.preventDefault(),h.stopPropagation(),Q.TTS.unlock&&Q.TTS.unlock(),a.playing=!1,a.t=0,o(),Q.TTS.speak(i,Q.ttsLang(),{rate:.9,onItem:u=>{let d=t.marks[i[u].mark];a.t=d??a.t,a.t0=performance.now()-a.t,a.playing=!0,cancelAnimationFrame(a.raf),a.raf=requestAnimationFrame(l)}})})})}async function ty(){let n=Kv();if(window.BBAndroid)try{if(window.BBAndroid.shareText(n))return}catch{}try{if(navigator.share){await navigator.share({title:"Bead Burrow",text:n});return}}catch(e){if(e&&e.name==="AbortError")return}try{await navigator.clipboard.writeText(n)}catch{}Q.toast(ee("copied"))}function yf(){Q.S.tab==="guide"&&(K.view==="step"||K.view==="2d")&&(K.view==="step"?ri():mf())}function ol(n){let e=Fn(),t=Object.assign(os(n||"normal"),lr(Ui()));return e.map((i,r)=>{let s=cr(r),a=of(r),o=il(a,t);return{i:r,plan:o,title:(s.title||"").replace(/<[^>]+>/g,""),lines:(s.lines||[]).map(l=>String(l).replace(/<[^>]+>/g,"")),result:(s.result||"").replace(/<[^>]+>/g,""),badge:s.badge||""}})}var Su={};Ju(Su,{engine:()=>bf,speak:()=>Mu,speaking:()=>oy,stop:()=>cl,supported:()=>xu,unlock:()=>ll});var pt=typeof window<"u"?window:{},ga=()=>pt.BBAndroid&&typeof pt.BBAndroid.ttsSpeak=="function",va=()=>"speechSynthesis"in pt&&typeof pt.SpeechSynthesisUtterance<"u",ds=0,_f=null,fa=null,zn=null,Bt=null,pa=null,xu=()=>!!(pa||Bt&&(Bt.de&&Object.keys(Bt.de).length||Bt.en&&Object.keys(Bt.en).length))||ga()||va(),bf=()=>Bt&&(Bt.de||Bt.en)?"pack":ga()?"android":va()?"web":"none";pt.__bbTtsEnd=n=>{let e=ma[n];delete ma[n],e&&e()};var ma={};function xf(){return Bt?Promise.resolve(Bt):pa||(pa=fetch("voice/index.json").then(n=>n.ok?n.json():null).then(n=>(Bt=n||{de:{},en:{}},Bt)).catch(()=>(Bt={de:{},en:{}},Bt)),pa)}xf();function iy(n,e){let t=Bt&&Bt[n.slice(0,2)];return t&&t[e]?"voice/"+t[e]:null}function ry(n){try{let e=pt.speechSynthesis.getVoices()||[],t=n.slice(0,2),i=r=>{let s=`${r.name||""} ${r.voiceURI||""}`,a=0;if(r.lang===n)a+=20;else if((r.lang||"").toLowerCase().startsWith(t))a+=10;else return-1;return/google|neural|natural|enhanced|premium|wavenet|studio|online/i.test(s)&&(a+=10),r.localService&&(a+=2),/microsoft|apple|samantha|anna|petra|hedda|katja|susan/i.test(s)&&(a+=3),a};return e.map(r=>[i(r),r]).filter(r=>r[0]>=0).sort((r,s)=>s[0]-r[0])[0]?.[1]||null}catch{return null}}function ll(){try{zn||(zn=new Audio,zn.preload="auto");let n=zn;n.muted=!0;let e=n.play();e&&e.then&&e.then(()=>{try{n.pause()}catch{}n.muted=!1,n.currentTime=0}).catch(()=>{n.muted=!1})}catch{}}function sy(n){return new Promise(e=>{let t=!1,i=zn||new Audio;zn=i,i.preload="auto",i.muted=!1;let r=()=>{if(!t){t=!0,clearTimeout(s);try{i.onended=i.onerror=i.onloadedmetadata=null,i.pause()}catch{}e()}};fa=r;let s=setTimeout(r,3e4),a=()=>{isFinite(i.duration)&&i.duration>0&&(clearTimeout(s),s=setTimeout(r,i.duration*1e3+1e3))};i.onloadedmetadata=a,i.onended=r,i.onerror=r,i.src=n;let o=i.play();o&&o.then&&o.then(a).catch(()=>{})})}function ay(n,e,t){return new Promise(i=>{let r=!1,s=()=>{r||(r=!0,clearTimeout(a),i())};fa=s;let a=setTimeout(s,1500+n.length*75/t);if(ga()){let o="u"+Math.random().toString(36).slice(2);ma[o]=s;try{pt.BBAndroid.ttsSpeak(n,e,t,o)}catch{s()}return}if(!va()){s();return}try{let o=new pt.SpeechSynthesisUtterance(n);o.lang=e,o.rate=t,o.pitch=1;let l=ry(e);l&&(o.voice=l);let c=Date.now(),h=()=>{Date.now()-c<300?(clearTimeout(a),u=setTimeout(s,900+n.length*55/t)):s()},u=null;o.onend=h,o.onerror=d=>{d&&(d.error==="interrupted"||d.error==="canceled")?s():h()},pt.speechSynthesis.speak(o)}catch{s()}})}async function Mu(n,e,{rate:t=.9,onItem:i,onDone:r}={}){cl();let s=++ds;if(await xf(),s===ds){pt.__bbTTS={speaking:!0,engine:bf(),lang:e,items:n.map(a=>a.text),at:-1,sources:[]};for(let a=0;a<n.length;a++){if(s!==ds)return;pt.__bbTTS.at=a,i&&i(a);let o=iy(e,n[a].text);if(pt.__bbTTS.sources[a]=o?"pack":ga()?"android":"web",o&&(pt.__bbTTS.engine="pack"),o?await sy(o):await ay(n[a].text,e,t),s!==ds)return;await new Promise(l=>{_f=setTimeout(l,260)})}s===ds&&(pt.__bbTTS.speaking=!1,r&&r())}}function cl(){ds++,clearTimeout(_f),pt.__bbTTS&&(pt.__bbTTS.speaking=!1);try{zn&&(zn.pause(),zn.src="",zn=null)}catch{}try{ga()&&pt.BBAndroid.ttsStop&&pt.BBAndroid.ttsStop()}catch{}try{va()&&pt.speechSynthesis.cancel()}catch{}for(let n in ma)delete ma[n];if(fa){let n=fa;fa=null,n()}}var oy=()=>!!(pt.__bbTTS&&pt.__bbTTS.speaking);try{va()&&(pt.speechSynthesis.getVoices(),pt.speechSynthesis.onvoiceschanged=()=>pt.speechSynthesis.getVoices())}catch{}var De=n=>document.querySelector(n),rt={get(n,e){try{let t=localStorage.getItem(n);return t==null?e:JSON.parse(t)}catch{return e}},set(n,e){try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},del(n){try{localStorage.removeItem(n)}catch{}}},S={settings:Object.assign({lang:"de",beadSize:"11",vision:"ovh",hands:!0,handStyle:"real",autoNext:!1},rt.get("bb.settings",{})),designs:rt.get("bb.designs",[]),cur:null,model:null,tab:"shape",focus:null,color:ze.butter,recent:rt.get("bb.recent",[ze.butter,ze.apricot,ze.ink,ze.blush,ze.cream]),tapMode:"one",sym:!0,guide:{gi:0,row:0,view:"3d",play:"bead",stuffing:!1,limit:null},hist:[],mirror:null,timer:null};window.__bb=S;var D=(n,e)=>{let t=(jo[S.settings.lang]||jo.de)[n];if(t==null&&(t=jo.en[n]??n),e)for(let i in e)t=t.split("{"+i+"}").join(e[i]);return t},Ct=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),yt=(n,e="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${e}>${n}</svg>`,et={back:yt('<path d="M15 5l-7 7 7 7"/>'),gear:yt('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M4.2 7.5l2.1 1.2M17.7 15.3l2.1 1.2M4.2 16.5l2.1-1.2M17.7 8.7l2.1-1.2"/><circle cx="12" cy="12" r="7"/>'),shape:yt('<path class="fillme" d="M12 3.5c3.9 0 6.5 3.4 6.5 8.2 0 4.3-2.9 7.8-6.5 7.8s-6.5-3.5-6.5-7.8C5.5 6.9 8.1 3.5 12 3.5z"/><path d="M9.6 10.2h.01M14.4 10.2h.01M11 13.2l1 1 1-1"/>'),paint:yt('<path class="fillme" d="M12 3.5c-4.7 0-8.5 3.4-8.5 7.7 0 3.6 2.7 5.3 5 4.6 1.6-.5 2.6.9 2.2 2.4-.4 1.6.7 2.3 2 2.3 4.5 0 7.8-3.7 7.8-8.3 0-4.9-3.8-8.7-8.5-8.7z"/><circle cx="8.3" cy="10" r="1"/><circle cx="11.8" cy="7.6" r="1"/><circle cx="15.6" cy="9.4" r="1"/>'),guide:yt('<path class="fillme" d="M4 5.5c2.6-1.3 5.3-1.3 8 .6 2.7-1.9 5.4-1.9 8-.6v13c-2.6-1.3-5.3-1.3-8 .6-2.7-1.9-5.4-1.9-8-.6z"/><path d="M12 6.1v13"/>'),list:yt('<path class="fillme" d="M5 8.5h14l-1.3 10.2a1.8 1.8 0 0 1-1.8 1.6H8.1a1.8 1.8 0 0 1-1.8-1.6z"/><path d="M8.8 8.5l1.6-4M15.2 8.5l-1.6-4"/><circle cx="10" cy="13.5" r=".6"/><circle cx="14" cy="13.5" r=".6"/>'),undo:yt('<path d="M9 7L5 11l4 4"/><path d="M5 11h9a5 5 0 0 1 0 10h-2"/>'),reset:yt('<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/>'),prev:yt('<path d="M19 12H5M11 6l-6 6 6 6"/>'),next:yt('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.8v14.4c0 .8.9 1.3 1.6.8l10.8-7.2a1 1 0 0 0 0-1.6L8.6 4c-.7-.5-1.6 0-1.6.8z"/></svg>',stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>',trash:yt('<path d="M4.5 7h15M9.5 7V4.8h5V7M6.5 7l1 12.2a1.5 1.5 0 0 0 1.5 1.3h6a1.5 1.5 0 0 0 1.5-1.3l1-12.2M10 10.5v6.5M14 10.5v6.5"/>'),more:yt('<circle cx="5.5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18.5" cy="12" r="1"/>'),share:yt('<path d="M12 3v12M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12v6.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V12"/>'),speak:yt('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),hand:yt('<path d="M8 12.5V6.8a1.3 1.3 0 0 1 2.6 0v4.7M10.6 11V5.3a1.3 1.3 0 0 1 2.6 0V11M13.2 11V6.2a1.3 1.3 0 0 1 2.6 0v5.6M15.8 10.5V8.6a1.3 1.3 0 0 1 2.6 0v5.2c0 3.6-2.6 6.2-6.1 6.2-2.4 0-3.9-1-5.2-2.9l-2.3-3.4a1.3 1.3 0 0 1 2-1.6L8 13.6"/>'),camera:yt('<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1.4-2h6.2l1.4 2h2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="12.8" r="3.4"/>'),image:yt('<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5-8 8"/>'),film:yt('<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M10 9.5v5l4.2-2.5z"/>'),save:yt('<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19h14"/>'),cotton:yt('<path d="M7 17a4 4 0 0 1-.5-8A5 5 0 0 1 16 7.5a4 4 0 0 1 1 7.9"/><path d="M7 17h10"/>'),info:yt('<circle cx="12" cy="12" r="8"/><path d="M12 10.5v5.5M12 7.6h.01"/>')},ly=`<svg viewBox="0 0 48 48" width="44" height="44"><defs><radialGradient id="bg1" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff6d6"/><stop offset="1" stop-color="#f2c75a"/></radialGradient></defs>
<rect x="1" y="1" width="46" height="46" rx="14" fill="#6e9a7c"/>${[[24,13],[17,17],[31,17],[14,24],[34,24],[17,31],[31,31],[24,35],[24,24],[20,24],[28,24],[24,20],[21,28],[27,28],[21,20],[27,20]].map(([n,e])=>`<circle cx="${n}" cy="${e}" r="4.1" fill="url(#bg1)" stroke="#d9a63b" stroke-width=".6"/>`).join("")}
<circle cx="20.5" cy="22" r="1.6" fill="#26222b"/><circle cx="27.5" cy="22" r="1.6" fill="#26222b"/><path d="M22.5 26.5l1.5 1.6 1.5-1.6z" fill="#f08c4a"/></svg>`;function _a(){rt.set("bb.designs",S.designs)}function nn(n=!0){let e=S.cur;if(!e)return;e.updated=Date.now();let t=S.designs.findIndex(i=>i.id===e.id);t<0?S.designs.unshift(e):S.designs[t]=e,_a(),rt.set("bb.last",e.id),n&&(clearTimeout(nn._t),nn._t=setTimeout(()=>{if(S.cur===e&&(S.tab==="shape"||S.tab==="paint"))try{rt.set("bb.thumb."+e.id,Me.snapshot(220))}catch{}},600))}function cy(n){return JSON.stringify({body:n.body,color:n.color,parts:n.parts,pieceColors:n.pieceColors,paint:n.paint})}function xa(){S.hist.push(cy(S.cur)),S.hist.length>60&&S.hist.shift()}function Wt(n){let e=De("#toast");e.textContent=n,e.classList.add("show"),clearTimeout(Wt._t),Wt._t=setTimeout(()=>e.classList.remove("show"),1700)}function En(n,e){De("#sheetCard").innerHTML='<div class="grab"></div>'+n,De("#sheet").classList.remove("hidden"),e&&e(De("#sheetCard"))}function Hn(){typeof ye<"u"&&ye.recording||De("#sheet").classList.add("hidden")}De("#sheet").addEventListener("click",n=>{n.target.id==="sheet"&&Hn()});function Ru(n,e,t,i=!0,r=""){En(`<h2>${Ct(n)}</h2>${r?`<p class="sub">${Ct(r)}</p>`:""}<div class="stack"><button class="btn ${i?"danger":""}" id="cY">${Ct(e)}</button><button class="btn light" id="cN">${D("cancel")}</button></div>`,s=>{s.querySelector("#cY").onclick=()=>{Hn(),t()},s.querySelector("#cN").onclick=Hn})}var Me=new Xo(De("#glHost"));window.__v=Me;Me.onTap=(n,e)=>My(n,e);function Pu(n){let e=[1e9,1e9,1e9],t=[-1e9,-1e9,-1e9];n.forEach(s=>s.beads.forEach(a=>{for(let o=0;o<3;o++)e[o]=Math.min(e[o],a.p[o]),t[o]=Math.max(t[o],a.p[o])}));let i=[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2],r=0;return n.forEach(s=>s.beads.forEach(a=>{r=Math.max(r,Math.hypot(a.p[0]-i[0],a.p[1]-i[1],a.p[2]-i[2]))})),{c:i,r:r+.6,minY:e[1]}}function fs(n,e){let t=e.pieces.map(a=>({id:a.id,beads:a.world.flatMap((o,l)=>o.map((c,h)=>({p:c.p,n:c.n,t:c.t,r:l,j:h,color:Pn(n,a,l,h)})))})),i=Pu(t);Me.show(t,{center:i.c,radius:i.r,floorY:i.minY});let r=vn[n.body],s=[];for(let a=0;a<=32;a++){let o=a/32;s.push([Math.max(.01,r.r(o)-.5),r.H*o])}Me.setStuffing(s,!r.open,hy(Ca(n,e.pieces[0]),.55),r.flat||1),Iu()}var hy=(n,e)=>{let t=parseInt(n.slice(1),16);return Math.round((t>>16)*e)<<16|Math.round((t>>8&255)*e)<<8|Math.round((t&255)*e)},uy=(n,e,t)=>{let i=parseInt(n.slice(1),16),r=parseInt(e.slice(1),16),s=a=>Math.round((i>>a&255)*(1-t)+(r>>a&255)*t);return"#"+(s(16)<<16|s(8)<<8|s(0)).toString(16).padStart(6,"0")},ba=n=>n.split(".")[0];function Iu(){Me.setGhost(n=>S.tab!=="guide"&&S.focus&&ba(n)!==S.focus),Me.stuff&&S.tab!=="guide"&&(Me.stuff.visible=!S.focus||S.focus==="body")}function Ef(){let n=S.cur,e=S.model;Me.recolor((t,i)=>{let r=e.pieces.find(s=>s.id===t);return Pn(n,r,i.r,i.j)})}function Ma(n=!0){S.model=Xn(S.cur),S.mirror=null,S.tab==="guide"?dn():fs(S.cur,S.model)}function dy(n){let e=Me,t=e._w,i=e._h,r=e.yaw,s=e.pitch,a=e.zoom;e.renderer.setSize(300,300,!1),e.camera.aspect=1,e.camera.updateProjectionMatrix(),e._w=e._h=300,e.zoom=1;let o=S.focus;S.focus=null,fs(n,Xn(n)),e.yaw=e.tYaw=-.42,e.pitch=e.tPitch=.16;let l=e.snapshot(220);return S.focus=o,e.yaw=e.tYaw=r,e.pitch=e.tPitch=s,e.zoom=a,e._w=e._h=null,e.resize(),l}function py(n){let e="bb.xfig."+n+".v1",t=rt.get(e,null);return t||(t=pf(n),rt.set(e,t)),t}function Mf(n){let e="bb.fig."+n+".v4",t=rt.get(e,null);return t||(t=dy(ws(n)),rt.set(e,t)),t}function fy(n){try{return new Date(n).toLocaleDateString(S.settings.lang==="de"?"de-DE":"en-GB",{day:"numeric",month:"short"})}catch{return""}}function ms(){let n=De("#library"),e=S.designs,t=document.querySelector("link[rel=apple-touch-icon]"),i=t?`<img src="${t.href}" width="46" height="46" alt="" style="border-radius:13px;box-shadow:0 4px 10px -4px rgba(60,90,70,.6)">`:ly;n.innerHTML=`<div class="lib-head">${i}<div style="flex:1"><h1>Bead Burrow</h1><div class="tag">${D("tagline")}</div></div><button class="icon-btn" data-act="settings" aria-label="${D("settings")}">${et.gear}</button></div>
  <div class="lib-body">
    <div class="h">${D("newFig")}</div>
    <div class="figs">${Hi.map(r=>`<button class="fig" data-act="new" data-fig="${r}"><img src="${Mf(r)}" alt="">${D("fig_"+r)}</button>`).join("")}</div>
    <button class="photo-cta" data-act="photo"><span class="ic">${et.camera}</span><span><b>${D("fromPhoto")}</b><small>${D("fromPhotoSub")}</small></span></button>
    ${rd.filter(r=>r!=="animal").map(r=>`<div class="h cat-h" style="margin-top:22px">${D("cat_"+r)}</div><div class="figs">${r==="xmas"?nf.map(s=>`<button class="fig xfig" data-act="xnew" data-fig="${s}"><img src="${py(s)}" alt="">${ee("fig_"+s)}<small class="xtag">${ee("xTech")} \xB7 8 mm</small></button>`).join(""):""}${Object.keys(Pt).filter(s=>Pt[s].cat===r&&s!=="bauble").map(s=>`<button class="fig" data-act="new" data-fig="${s}"><img src="${Mf(s)}" alt="">${D("fig_"+s)}</button>`).join("")}</div>`).join("")}
    <div class="h" style="margin-top:22px">${D("mine")}</div>
    ${e.length?`<div class="designs">${e.map(r=>{let s=rt.get("bb.thumb."+r.id,null);return`<div class="design" data-act="open" data-id="${r.id}">${s?`<img src="${s}" alt="">`:'<div class="ph"></div>'}<div class="meta"><b>${Ct(r.name)}</b><span>${Et(r)?ee("fig_"+r.figure):D("fig_"+r.figure)} \xB7 ${fy(r.updated)}</span></div><button class="more" data-act="dmenu" data-id="${r.id}" aria-label="menu">${et.more}</button><button class="trash" data-act="ddel" data-id="${r.id}" aria-label="${D("del")}">${et.trash}</button></div>`}).join("")}</div>`:`<div class="empty">${D("empty")}</div>`}
    <div class="studio">Bead Burrow \xB7 Pixel Scallywag</div>
  </div>`}function Sa(n){De("#library").classList.toggle("hidden",n!=="library"),De("#editor").classList.toggle("hidden",n!=="editor"),n==="library"&&(At(),mr(!1),df(),Gn(),ms())}function ul(n){let e=n,t=2;for(;S.designs.some(i=>i.name===e);)e=n+" "+t++;return e}function ya(n){if(Et(n)){uf(n);return}S.cur=n,S.hist=[],S.focus=null,S.tab="shape",S.guide={gi:0,row:0,view:"3d",play:"bead",stuffing:!1,limit:null},Sa("editor"),Me.resize(),Me.zoom=1,S.model=Xn(n),S.mirror=null,Me.yaw=Me.tYaw=-.3,Me.pitch=Me.tPitch=.14,Vn(),fs(n,S.model),nn(!0)}function Vn(){if(Et(S.cur)){ua();return}let n=S.cur;De("#btnBack").innerHTML=et.back,De("#btnSettings2").innerHTML=et.gear,De("#dName").textContent=n.name,De("#dSub").textContent=D("fig_"+n.figure)+" \xB7 "+Pl(S.model)+" "+D("beads"),De("#tabs").innerHTML=[["shape","tabShape"],["paint","tabPaint"],["guide","tabGuide"],["list","tabList"]].map(([e,t])=>`<button class="${S.tab===e?"on":""}" data-act="tab" data-tab="${e}">${et[e==="list"?"list":e]}${D(t)}</button>`).join(""),si(),pr()}function my(){return`<div class="seg">${["front","side","back","top","bottom"].map(n=>`<button data-act="view" data-v="${n}">${D(n)}</button>`).join("")}</div>`}function si(){if(Et(S.cur)){hs(),Gn();return}let n=De("#stageTop"),e=De("#stageBottom");if(De("#diagram").classList.toggle("hidden",!(S.tab==="guide"&&S.guide.view==="2d")),De("#glHost").style.visibility=S.tab==="guide"&&S.guide.view==="2d"?"hidden":"visible",S.tab==="guide"){let t=An(),i=t.piece.woven.rows,r=S.guide.row;n.innerHTML=`<div class="badge"><span>${D("rowShort").toUpperCase()} ${r+1}</span><span>${i[r].count} ${D("beads").toUpperCase()}</span></div>
      <div class="seg"><button class="${S.guide.view==="3d"?"on":""}" data-act="gview" data-v="3d">3D</button><button class="${S.guide.view==="2d"?"on":""}" data-act="gview" data-v="2d">2D</button></div>`,e.innerHTML=S.guide.view==="3d"?`<div class="row">${t.piece.id==="body"?`<button class="pill ${S.guide.stuffing?"on":""}" data-act="stuff">${et.cotton}${D("stuffing")}</button>`:""}<button class="pill ${S.settings.hands!==!1?"on":""}" data-act="hands">${et.hand}${D("hands")}</button></div><span class="hint">${S.timer?"":D("drag")}</span>`:"<span></span>"}else n.innerHTML=my(),e.innerHTML=`<span class="hint">${S.tab==="paint"?D("hintTap"):D("drag")}</span><div class="row"><button class="pill round" data-act="undo" aria-label="${D("undo")}" title="${D("undo")}" ${S.hist.length?"":'style="opacity:.45"'}>${et.undo}</button><button class="pill round" data-act="reset" aria-label="${D("reset")}" title="${D("reset")}">${et.reset}</button></div>`}function Sf(){let n=[];return S.model.pieces.forEach(e=>{let t=ba(e.id);n.includes(t)||n.push(t)}),`<div class="h">${D("focus")}</div><div class="wrap"><button class="chip ${S.focus?"":"on"}" data-act="focus" data-g="">${D("whole")}</button>${n.map(e=>`<button class="chip ${S.focus===e?"on":""}" data-act="focus" data-g="${e}">${D("p_"+e)}</button>`).join("")}</div>`}function gy(n,e){return D(n==="wings"&&e==="small"?"v_wings_small":"v_"+e)}function pr(){if(Et(S.cur)){da();return}let n=De("#panel"),e=S.cur;if(S.tab==="shape"){let t=Pt[e.figure]||Pt.chick,i=zi.filter(r=>t.slots[r]&&t.slots[r].length>1);n.innerHTML=`${t.cat==="animal"?`<div class="card"><div class="h">${D("baseFig")}</div><div class="chips animals">${Hi.map(r=>`<button class="chip ${e.figure===r?"on":""}" data-act="animal" data-f="${r}">${D("fig_"+r)}</button>`).join("")}</div></div>`:""}
    ${t.bodies.length>1?`<div class="card"><div class="h">${D("bodyShape")}</div><div class="seg full">${t.bodies.map(r=>`<button class="${e.body===r?"on":""}" data-act="body" data-b="${r}">${D("body_"+r)}</button>`).join("")}</div></div>`:""}
    ${i.length?`<div class="card"><div class="h">${D("parts")}</div><div class="grid2">${i.map(r=>`<div class="field"><label>${D(t.labels&&t.labels[r]||"slot_"+r)}</label><div class="select"><select data-slot="${r}">${t.slots[r].map(s=>`<option value="${s}" ${e.parts[r]===s?"selected":""}>${gy(r,s)}</option>`).join("")}</select></div></div>`).join("")}</div></div>`:""}
    ${t.cat!=="animal"?`<div class="card tip">${D("tplTip_"+e.figure)}</div>`:""}
    <div class="card">${Sf()}</div>`,n.querySelectorAll("select[data-slot]").forEach(r=>r.onchange=()=>yy(r.dataset.slot,r.value))}else if(S.tab==="paint"){let t=yn,i=vy(S.color);n.innerHTML=`<div class="card"><div class="h">${D("recent")}</div><div class="row" style="gap:10px;flex-wrap:wrap">${S.recent.slice(0,7).map(s=>`<button class="sw small ${s===S.color?"on":""}" style="background:${s}" data-act="color" data-c="${s}" aria-label="${s}"></button>`).join("")}<label class="sw small add" aria-label="custom">+<input type="color" id="customColor" value="${S.color}"></label></div>
      <div class="h" style="margin-top:14px">${D("palette")}</div><div class="swatches">${t.map(s=>`<button class="sw ${s[1]===S.color?"on":""}" style="background:${s[1]}" data-act="color" data-c="${s[1]}" aria-label="${s[2]}"></button>`).join("")}</div>
      <div class="now"><span class="sw" style="background:${S.color}"></span>${D("paintingWith")} ${Ct(i)}</div></div>
    <div class="card"><div class="h">${D("tapPaints")}</div><div class="seg full">${["one","row","part"].map(s=>`<button class="${S.tapMode===s?"on":""}" data-act="tapmode" data-m="${s}">${D(s)}</button>`).join("")}</div>
      <div class="switch">${D("sym")}<button class="tgl ${S.sym?"on":""}" data-act="sym" aria-label="${D("sym")}"></button></div></div>
    <div class="card">${Sf()}</div>`;let r=n.querySelector("#customColor");r.oninput=r.onchange=()=>{S.color=r.value.toLowerCase(),Af(S.color),r._t&&clearTimeout(r._t),r._t=setTimeout(pr,400)}}else S.tab==="guide"?ki():S.tab==="list"&&If()}function vy(n){let e=yn.find(t=>t[1]===n);return e?(S.settings.lang==="de"?e[3]:e[2])+" ("+e[0]+")":n.toUpperCase()}function fl(n){let e=yn.find(t=>t[1]===n);return e?[S.settings.lang==="de"?e[3]:e[2],e[0]]:[n.toUpperCase(),"\u2014"]}function Af(n){S.recent=[n,...S.recent.filter(e=>e!==n)].slice(0,7),rt.set("bb.recent",S.recent)}function yy(n,e){let t=S.cur;if(t.parts[n]===e)return;xa();let i=S.model.pieces.filter(r=>r.slot===n).map(r=>r.id);for(let r of Object.keys(t.paint))i.includes(r.split("|")[0])&&delete t.paint[r];for(let r of i)delete t.pieceColors[r];t.parts[n]=e,S.focus&&!Xn(t).pieces.some(r=>ba(r.id)===S.focus)&&(S.focus=null),Ma(),nn(),Vn()}function _y(n){let e=S.cur;e.figure!==n&&(xa(),od(e,n),S.focus=null,Ma(),nn(),Vn(),Wt(D("fig_"+n)))}function by(n){let e=S.cur;if(e.body===n)return;xa();for(let r of Object.keys(e.paint))r.startsWith("body|")&&delete e.paint[r];e.body=n;let t=Xn(e),i=Pt[e.figure];Object.assign(e.paint,Ss(e,t,i.face),Ra(e,t,i.decor)),Ma(),nn(),Vn()}function xy(){if(S.mirror)return S.mirror;let n=[];S.model.pieces.forEach(s=>s.world.forEach((a,o)=>a.forEach((l,c)=>n.push({k:qt(s.id,o,c),p:l.p}))));let e=1.2,t=new Map,i=(s,a,o)=>Math.floor(s/e)+","+Math.floor(a/e)+","+Math.floor(o/e);n.forEach(s=>{let a=i(...s.p);t.has(a)||t.set(a,[]),t.get(a).push(s)});let r=new Map;for(let s of n){let a=[-s.p[0],s.p[1],s.p[2]],o=null,l=1e9,c=Math.floor(a[0]/e),h=Math.floor(a[1]/e),u=Math.floor(a[2]/e);for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++)for(let f=-1;f<=1;f++){let g=t.get(c+d+","+(h+p)+","+(u+f));if(g)for(let m of g){let y=(m.p[0]-a[0])**2+(m.p[1]-a[1])**2+(m.p[2]-a[2])**2;y<l&&(l=y,o=m)}}o&&l<.5&&r.set(s.k,o.k)}return S.mirror=r}function My(n,e){if(S.tab!=="paint"&&S.tab!=="shape"||Et(S.cur))return;let t=Me.pick(n,e);if(!t)return;if(S.tab==="shape"){S.focus=S.focus===ba(t.id)?null:ba(t.id),Iu(),pr();return}let i=S.cur,r=S.model,s=r.pieces.find(c=>c.id===t.id),{r:a,j:o}=t.bead,l=S.color;if(xa(),S.tapMode==="part"){let c=[s.id];if(S.sym&&s.side&&c.push(s.baseId+"."+(s.side==="R"?"L":"R")),s.id==="body"){i.color=l,delete i.pieceColors.body;for(let h of Object.keys(i.paint))i.paint[h]===l&&delete i.paint[h]}for(let h of c){h!=="body"&&(i.pieceColors[h]=l);for(let u of Object.keys(i.paint))u.startsWith(h+"|")&&i.paint[u]===l&&delete i.paint[u]}}else{let c=S.tapMode==="row"?s.woven.rows[a].beads.map((h,u)=>qt(s.id,a,u)):[qt(s.id,a,o)];if(S.sym){let h=xy();c=[...new Set(c.concat(c.map(u=>h.get(u)).filter(Boolean)))]}for(let h of c){let[u]=h.split("|"),d=r.pieces.find(p=>p.id===u);Ca(i,d)===l?delete i.paint[h]:i.paint[h]=l}}if(Af(l),Ef(),nn(),si(),navigator.vibrate)try{navigator.vibrate(8)}catch{}}function Sy(){if(!S.hist.length)return;let n=JSON.parse(S.hist.pop()),e=S.cur,t=n.body!==e.body||JSON.stringify(n.parts)!==JSON.stringify(e.parts);Object.assign(e,n),t?Ma():Ef(),nn(),Vn()}function vs(){return sd(S.cur,S.model)}function An(){let n=vs();return S.guide.gi=Math.min(S.guide.gi,n.length-1),n[S.guide.gi]}function ys(){let n=Rl(S.cur,S.model),e={};return n.forEach(([t],i)=>e[t]=String.fromCharCode(65+i%26)),e}function gs(n){let e=D("p_"+n.label);return n.times===2?e+=" "+D("make2"):n.side&&(e+=" ("+D(n.side==="L"?"left":"right")+")"),e}function wf(n){return n.length<=6?n.join(", "):n.slice(0,5).join(", ")+" \u2026 "+n[n.length-1]+" ("+n.length+"\xD7)"}function Lu(n,e){let t=n.piece,i=t.woven.rows,r=i[e],s=r.instr,a=ys(),o=[];e===0?o.push(D("i_start",{n:s.start})):s.d===0?o.push(D("i_same")):s.d>0&&s.inc.length===s.from?o.push(D("i_dbl")):s.d>0?o.push(D("i_inc",{p:wf(s.inc)})):o.push(D("i_skip",{p:wf(s.skip)}));let l=[],c=new Set;for(let u=0;u<e;u++)In(S.cur,t,u).forEach(d=>c.add(d));let h=[...new Set(In(S.cur,t,e))].filter(u=>!c.has(u));if((e>0||h.length>1)&&h.forEach(u=>l.push(D("n_color",{l:"<b>"+a[u]+"</b>"}))),t.id==="body"&&t.woven.closedEnd){let u=Math.max(...i.map(f=>f.count)),d=i.findIndex(f=>f.count===u),p=i.findIndex((f,g)=>g>d&&f.count<=u*.66);e===p&&l.push(D("n_stuff"))}return e===i.length-1&&l.push(t.id==="body"&&!t.woven.closedEnd?D("n_rim"):t.woven.closedEnd?D("n_close"):D("n_sew")),o.join(" ")+l.map(u=>`<span class="note">${u}</span>`).join("")}function wy(n,e){let t=In(S.cur,n.piece,e),i=ys(),r=[];return t.forEach(s=>{r.length&&r[r.length-1][0]===s?r[r.length-1][1]++:r.push([s,1])}),r.map(([s,a])=>`<span><i style="background:${s}"></i>${i[s]} \xD7${a}</span>`).join("")}function ki(){let n=vs(),e=An(),t=e.piece.woven.rows,i=S.guide.row,r=!!S.timer,s=De("#panel").scrollTop;De("#panel").innerHTML=`<div class="pieces" style="margin-bottom:10px">${n.map((l,c)=>`<button class="chip ${c===S.guide.gi?"on":""}" data-act="gpiece" data-i="${c}">${Ct(gs(l))} <small>${l.piece.woven.rows.length}</small></button>`).join("")}</div>
  <div class="card"><div class="h">${Ct(gs(e))} \xB7 ${D("rowOf",{a:i+1,b:t.length})}</div>
    <div class="instr">${Lu(e,i)}</div><div class="seq">${wy(e,i)}</div>
    ${zf(e,i).map(l=>l==="start"?`<button class="tech start3d" data-act="start3d"><span class="n3d"><b>${t[0].count}</b><small>${D("beads")}</small></span><span><b>${et.hand}${D("start3d",{n:t[0].count})}</b><small>${D("start3dSub",{n:t[0].count})}</small></span></button>`:`<button class="tech" data-act="tech" data-k="${l}"><span class="thumb"><img src="clips/${l}.jpg" alt=""><em>${D("techExample")}</em></span><span><b>${et.play}${D("techWatch")}</b><small>${D("tech_"+l)}</small></span></button>`).join("")}
    <div class="stepper" style="margin-top:14px"><button class="rbtn" data-act="rowprev" aria-label="prev">${et.prev}</button><input type="range" id="rowRange" min="1" max="${t.length}" value="${i+1}"><span class="rnum">${i+1} / ${t.length}</span><button class="rbtn go" data-act="rownext" aria-label="next">${et.next}</button></div>
    <div class="playrow"><div class="seg" style="flex:1;display:flex"><button style="flex:1" class="${S.guide.play==="bead"?"on":""}" data-act="pmode" data-m="bead">${D("beadByBead")}</button><button style="flex:1" class="${S.guide.play==="row"?"on":""}" data-act="pmode" data-m="row">${D("wholeRow")}</button></div>
    <button class="playbtn" data-act="play">${r?et.stop+D("stop"):et.play+D("play")}</button></div>
    ${Bf()}</div>
  <button class="btn light" data-act="video">${et.film}${D("videoH")}</button>`;let a=De("#rowRange");a.oninput=()=>{At(!1),S.guide.row=+a.value-1,S.guide.limit=null,Tn()};let o=De("#panel .pieces .chip.on");if(o){let l=o.parentElement;l.scrollLeft=Math.max(0,o.offsetLeft-(l.clientWidth-o.offsetWidth)/2)}De("#panel").scrollTop=s}function Tn(){si(),ki(),dn(!0)}function Cf(n,e,t){let i=n.piece,r=S.cur,s=[];return i.woven.rows.forEach((a,o)=>{o>e||a.beads.forEach((l,c)=>{o===e&&t!=null&&c>=t||s.push({p:l.p,n:l.n,t:l.t,r:o,j:c,color:o===e?Pn(r,i,o,c):uy(Pn(r,i,o,c),"#fbf4e8",.22),scale:o===e?1.02:.96})})}),s}function dn(n){let e=An();if(!e)return;Gn(),ai&&ai.hide(),Me.margin!==1.14&&(Me.margin=1.14,Me._fit());let t=e.piece,i=S.guide.row,r=S.guide.limit;if(S.guide.view==="2d"){Ty(e,i,r);return}let s=t.woven.rows.flatMap((c,h)=>c.beads.map(u=>({p:u.p}))),a=Pu([{beads:s}]);Me.show([{id:t.id,beads:Cf(e,i,r)}],{center:a.c,radius:Math.max(a.r,3.6),floorY:a.minY,shadow:t.id==="body"}),Me.setGhost(()=>!1);let o=t.woven.rows[i],l=o.beads.slice(0,r??o.beads.length).map(c=>[c.p[0]+c.n[0]*.6,c.p[1]+c.n[1]*.6,c.p[2]+c.n[2]*.6]);if(l.length>1&&(r==null&&l.push(l[0]),Me.addLine(l)),t.id==="body"){let c=vn[S.cur.body],h=o.s,u=[];for(let d=0;d<=24;d++){let p=h*d/24;u.push([Math.max(.01,c.r(p)-.55),c.H*p])}u.push([.001,c.H*h]),Me.setStuffing(u,S.guide.stuffing&&!c.open,void 0,c.flat||1)}else Me.setStuffing(null,!1)}function Ty(n,e,t){let i=De("#diagram"),r=Math.min(3,devicePixelRatio||1),s=i.clientWidth||360,a=i.clientHeight||360;i.width=s*r,i.height=a*r;let o=i.getContext("2d");o.setTransform(r,0,0,r,0,0),o.clearRect(0,0,s,a),Rf(o,s,a,n,e,t)}function Rf(n,e,t,i,r,s){n.clearRect(0,0,e,t);let a=i.piece.woven.rows,o=a.length,l=e/2,c=t/2+6,h=Math.min(e,t)/2-30,u=g=>o===1?h*.5:h*(.16+.84*g/(o-1)),d=o>1?u(1)-u(0):h*.3,p=(g,m)=>{let y=parseInt(g.slice(1),16),_=y>>16,v=y>>8&255,b=y&255;return _=Math.round(_*m),v=Math.round(v*m),b=Math.round(b*m),`rgb(${Math.min(255,_)},${Math.min(255,v)},${Math.min(255,b)})`};n.setLineDash([3,4]),n.strokeStyle="rgba(142,127,117,.35)",n.lineWidth=1;for(let g=r+1;g<o;g++)n.beginPath(),n.arc(l,c,u(g),0,Math.PI*2),n.stroke();n.setLineDash([]);let f=g=>g*Math.PI*2-Math.PI/2;n.strokeStyle="rgba(110,154,124,.22)",n.lineWidth=1;for(let g=0;g<r;g++)n.beginPath(),n.arc(l,c,u(g),0,Math.PI*2),n.stroke();for(let g=0;g<=r;g++){let m=a[g],y=u(g),_=m.count,v=g===r,b=Math.min(d*.86,2*Math.PI*y/_*.78),x=Math.min(d*.86,b*1.25),M=v&&s!=null?s:_,R=new Set(m.instr&&m.instr.inc?m.instr.inc:[]);for(let T=0;T<M;T++){let P=m.beads[T],U=f(P.u),z=l+Math.cos(U)*y,N=c+Math.sin(U)*y,G=Pn(S.cur,i.piece,g,T);n.save(),n.translate(z,N),n.rotate(U),n.globalAlpha=v?1:.82;let L=x,X=b,V=Math.min(L,X)*.35;n.beginPath(),n.roundRect?n.roundRect(-L/2,-X/2,L,X,V):n.rect(-L/2,-X/2,L,X),n.fillStyle=G,n.fill(),n.lineWidth=v?1.4:1,n.strokeStyle=v&&R.has(P.gap)?"#d6795a":p(G,.68),n.stroke(),n.fillStyle="rgba(255,255,255,.45)",n.beginPath(),n.ellipse(-L*.15,-X*.18,L*.18,X*.12,0,0,Math.PI*2),n.fill(),n.restore()}if(v){n.strokeStyle="#2f8f83",n.lineWidth=1.6,n.beginPath();let T=y+Math.min(d*.62,12);for(let N=0;N<M;N++){let G=f(m.beads[N].u),L=l+Math.cos(G)*T,X=c+Math.sin(G)*T;N?n.lineTo(L,X):n.moveTo(L,X)}M===_&&_>1&&n.closePath(),n.stroke();let P=f(m.beads[0].u),U=l+Math.cos(P)*T,z=c+Math.sin(P)*T;if(n.fillStyle="#2f8f83",n.beginPath(),n.arc(U,z,4.5,0,Math.PI*2),n.fill(),n.font="800 11px ui-rounded,-apple-system,system-ui,sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#2f8f83",n.fillText("1",l+Math.cos(P)*(T+11),c+Math.sin(P)*(T+11)),M>1){let N=f(m.beads[Math.min(M-1,1)].u),G=l+Math.cos(N)*T,L=c+Math.sin(N)*T,X=Math.atan2(L-z,G-U);n.beginPath(),n.moveTo(G+Math.cos(X)*5,L+Math.sin(X)*5),n.lineTo(G+Math.cos(X+2.5)*6,L+Math.sin(X+2.5)*6),n.lineTo(G+Math.cos(X-2.5)*6,L+Math.sin(X-2.5)*6),n.closePath(),n.fill()}}}}function At(n=!0){if(S.reading&&!At._keepTTS&&mr(!1),Et(S.cur)){Bn();return}S.timer&&(S.timer.stop?S.timer.stop():clearInterval(S.timer),S.timer=null,S.guide.limit!=null&&(S.guide.limit=null),n&&S.tab==="guide"&&Tn())}function hl(){if(S.timer){At();return}if(S.settings.hands!==!1&&S.guide.view==="3d"&&gl()==="comic"){zy();return}let n=An(),e=n.piece.woven.rows;if(S.guide.play==="bead"){let t=e[S.guide.row].count;S.guide.limit=0,S.timer=setInterval(()=>{if(S.guide.limit++,S.guide.limit>=t){clearInterval(S.timer),S.timer=null,S.guide.limit=null,Tn();return}dn(!0)},Math.max(110,Math.min(240,3200/t))),ki(),dn(!0)}else{let t=S.guide.row;S.guide.row=0,S.guide.limit=null,Tn(),S.timer=setInterval(()=>{if(S.guide.row>=Math.max(t,1)||S.guide.row>=e.length-1){clearInterval(S.timer),S.timer=null,Tn();return}S.guide.row++,si(),dn(!0);let i=De("#rowRange");i&&(i.value=S.guide.row+1);let r=De("#panel .rnum");r&&(r.textContent=S.guide.row+1+" / "+e.length)},420),t===0&&(S.guide.row=0),ki()}}var dl={15:{mm:1.5,perG:250,label:"15/0"},11:{mm:2,perG:110,label:"11/0"},8:{mm:3,perG:38,label:"8/0"}};function Pf(){let n=Rl(S.cur,S.model),e=dl[S.settings.beadSize]||dl[11],t=S.model,i=n.reduce((a,[,o])=>a+o,0),r=(t.size[1]+1)*e.mm/10,s=(t.size[0]+1)*e.mm/10;return{L:n,bs:e,tot:i,hcm:r,wcm:s}}var Eu=n=>n.toLocaleString(S.settings.lang==="de"?"de-DE":"en-GB",{maximumFractionDigits:1,minimumFractionDigits:1});function If(){let{L:n,bs:e,tot:t,hcm:i,wcm:r}=Pf(),s=ys(),a=vs();De("#panel").innerHTML=`<div class="card"><div class="stats"><div class="stat"><b>${t}</b><span>${D("total")}</span></div><div class="stat"><b>${n.length}</b><span>${D("colors")}</span></div><div class="stat"><b>${Eu(i)}</b><span>${D("size")} (cm)</span></div></div>
    <div class="h" style="margin-top:14px">${D("beadSize")}</div><div class="seg full">${Object.entries(dl).map(([o,l])=>`<button class="${S.settings.beadSize===o?"on":""}" data-act="bsize" data-k="${o}">${l.label} \xB7 ${String(l.mm).replace(".",S.settings.lang==="de"?",":".")} mm</button>`).join("")}</div></div>
  <div class="card"><div class="h">${D("shopping")}</div><table class="tbl">${n.map(([o,l])=>{let[c,h]=fl(o),u=Math.ceil(l*1.1);return`<tr><td style="width:34px"><span class="letter">${s[o]}</span></td><td style="width:34px"><span class="sw small" style="background:${o};display:block"></span></td><td><b>${Ct(c)}</b><div class="m">${h} \xB7 ${D("extra")}: ${u}</div></td><td class="n">${l}<div class="m">\u2248 ${Math.max(1,Math.ceil(u/e.perG))} ${D("grams")}</div></td></tr>`}).join("")}</table></div>
  <div class="card"><div class="h">${D("pieceList")}</div><table class="tbl">${a.map(o=>{let l=o.piece.woven.rows.reduce((c,h)=>c+h.count,0);return`<tr><td><b>${Ct(gs(o))}</b><div class="m">${D("rowsN",{n:o.piece.woven.rows.length})}</div></td><td class="n">${l*o.times}</td></tr>`}).join("")}</table></div>
  <button class="btn" data-act="share">${et.share}${D("share")}</button>`}async function Ey(){let{L:n,bs:e,tot:t,hcm:i,wcm:r}=Pf(),s=ys(),a=`Bead Burrow \u2013 ${S.cur.name}
${t} ${D("beads")} \xB7 ${e.label} \xB7 \u2248 ${Eu(i)} \xD7 ${Eu(r)} cm

`+n.map(([o,l])=>{let[c,h]=fl(o);return`${s[o]}  ${c} (${h}): ${l}  (${D("extra")}: ${Math.ceil(l*1.1)})`}).join(`
`);if(window.BBAndroid)try{if(window.BBAndroid.shareText(a))return}catch{}try{if(navigator.share){await navigator.share({title:"Bead Burrow",text:a});return}}catch(o){if(o&&o.name==="AbortError")return}try{await navigator.clipboard.writeText(a),Wt(D("copied"))}catch{Wt(D("copied"))}}function ps(){let n=S.settings;En(`<h2>${D("settings")}</h2><div class="card"><div class="h">${D("language")}</div><div class="seg full"><button class="${n.lang==="de"?"on":""}" data-lang="de">Deutsch</button><button class="${n.lang==="en"?"on":""}" data-lang="en">English</button></div>
    <div class="h" style="margin-top:14px">${D("beadSize")}</div><div class="seg full">${Object.entries(dl).map(([e,t])=>`<button class="${n.beadSize===e?"on":""}" data-bs="${e}">${t.label}</button>`).join("")}</div>
    <div class="h" style="margin-top:14px">${D("handStyle")}</div><div class="seg full" id="hsSeg">${["real","comic"].map(e=>`<button class="${(n.handStyle||"real")===e?"on":""}" data-hs="${e}">${D(e==="real"?"hsReal":"hsComic")}</button>`).join("")}</div><div class="note-s" style="margin-top:6px">${D("hsNote")}</div></div>
    ${Py()}
    <div class="stack"><button class="btn danger" id="delAll">${D("deleteAll")}</button></div>
    <p class="studio" style="margin-top:16px">${D("about")}</p><p class="studio">${D("voiceCredit")}</p>`,e=>{e.querySelectorAll("[data-lang]").forEach(t=>t.onclick=()=>{n.lang=t.dataset.lang,rt.set("bb.settings",n),document.documentElement.lang=n.lang,wu(),ps()}),e.querySelectorAll("[data-hs]").forEach(t=>t.onclick=()=>{At(!1),n.handStyle=t.dataset.hs,rt.set("bb.settings",n),ai&&ai.hide(),wu(),Gn(),ps()}),e.querySelectorAll("[data-bs]").forEach(t=>t.onclick=()=>{n.beadSize=t.dataset.bs,rt.set("bb.settings",n),wu(),ps()}),Iy(e),e.querySelector("#delAll").onclick=()=>Ru(D("deleteAllQ"),D("del"),()=>{S.designs.forEach(t=>rt.del("bb.thumb."+t.id)),S.designs=[],_a(),S.cur=null,Sa("library")})})}function wu(){if(!De("#editor").classList.contains("hidden")&&S.cur&&Et(S.cur)){ua(),S.tab==="guide"&&hr(!0);return}!De("#editor").classList.contains("hidden")&&S.cur?(Vn(),S.tab==="guide"&&dn(!0)):ms()}function Ay(n){let e=S.designs.find(t=>t.id===n);e&&En(`<h2>${Ct(e.name)}</h2><div class="stack"><input type="text" id="nm" value="${Ct(e.name)}" maxlength="40" aria-label="${D("name")}"><button class="btn" id="mSave">${D("rename")}</button><button class="btn light" id="mOpen">${D("open")}</button><button class="btn light" id="mDup">${D("duplicate")}</button><button class="btn danger" id="mDel">${D("del")}</button></div>`,t=>{t.querySelector("#mSave").onclick=()=>{let i=t.querySelector("#nm").value.trim();i&&(e.name=i,_a()),Hn(),ms()},t.querySelector("#mOpen").onclick=()=>{Hn(),ya(e)},t.querySelector("#mDup").onclick=()=>{let i=JSON.parse(JSON.stringify(e));i.id="d"+Date.now().toString(36),i.name=ul(D("copyOf",{n:e.name})),i.updated=Date.now(),S.designs.unshift(i),_a();let r=rt.get("bb.thumb."+e.id,null);r&&rt.set("bb.thumb."+i.id,r),Hn(),ms()},t.querySelector("#mDel").onclick=()=>Lf(n)})}function Lf(n){let e=S.designs.find(t=>t.id===n);e&&Ru(D("delQ",{n:e.name}),D("del"),()=>{S.designs=S.designs.filter(t=>t.id!==n),rt.del("bb.thumb."+n),_a(),ms(),Wt(D("deleted"))},!0,D("delSub"))}function Cy(){let n=S.cur;En(`<h2>${D("rename")}</h2><div class="stack"><input type="text" id="nm" value="${Ct(n.name)}" maxlength="40"><button class="btn" id="ok">${D("save")}</button></div>`,e=>{let t=e.querySelector("#nm");setTimeout(()=>t.focus(),200),e.querySelector("#ok").onclick=()=>{let i=t.value.trim();i&&(n.name=i,nn(!1),Vn()),Hn()}})}document.addEventListener("click",n=>{let e=n.target.closest("[data-act]");if(!e)return;let t=e.dataset.act;if(t==="tab"&&Et(S.cur)&&!De("#editor").classList.contains("hidden")){mr(!1),bu(e.dataset.tab),Gn();return}if(!(!De("#editor").classList.contains("hidden")&&gf(t,e))){if(t==="more"||t==="dmenu"){n.stopPropagation(),Ay(e.dataset.id);return}switch(t){case"settings":ps();break;case"xnew":{let i=e.dataset.fig;ya(fu(i,ul(ee("fig_"+i))));break}case"new":{let i=e.dataset.fig;ya(ws(i,ul(D("fig_"+i))));break}case"animal":{_y(e.dataset.f);break}case"ddel":{Lf(e.dataset.id);break}case"open":{let i=S.designs.find(r=>r.id===e.dataset.id);i&&ya(i);break}case"tab":{At(!1),mr(!1);let i=S.tab;S.tab=e.dataset.tab,Me.zoom=1,S.tab==="guide"?(S.guide.limit=null,Me.yaw=Me.tYaw=-.25,Me.pitch=Me.tPitch=.45,Vn(),dn()):(i==="guide"&&(Me.yaw=Me.tYaw=-.3,Me.pitch=Me.tPitch=.14),Vn(),fs(S.cur,S.model)),De("#panel").scrollTop=0;break}case"view":Me.view(e.dataset.v);break;case"undo":Sy();break;case"reset":Ru(D("resetQ"),D("resetYes"),()=>{xa();let i=ws(S.cur.figure);Object.assign(S.cur,{body:i.body,color:i.color,parts:i.parts,pieceColors:{},paint:i.paint}),S.focus=null,Ma(),Me.resetView(),nn(),Vn()});break;case"body":by(e.dataset.b);break;case"focus":S.focus=e.dataset.g||null,Iu(),pr();break;case"color":S.color=e.dataset.c,pr();break;case"tapmode":S.tapMode=e.dataset.m,pr();break;case"sym":S.sym=!S.sym,pr();break;case"gpiece":At(!1),S.guide.gi=+e.dataset.i,S.guide.row=0,S.guide.limit=null,Tn();break;case"rowprev":At(!1),S.guide.row=Math.max(0,S.guide.row-1),S.guide.limit=null,Tn();break;case"rownext":{At(!1);let i=An().piece.woven.rows.length;S.guide.row<i-1?S.guide.row++:S.guide.gi<vs().length-1&&(S.guide.gi++,S.guide.row=0),S.guide.limit=null,Tn();break}case"pmode":At(!1),S.guide.play=e.dataset.m,ki();break;case"play":hl();break;case"read":S.reading?mr():Gy();break;case"realsize":S.realSize=S.realSize==="open"||S.realSize==="min"?"dock":"open",Gn();break;case"realmin":S.realSize="min",Gn();break;case"autonext":S.settings.autoNext=!S.settings.autoNext,rt.set("bb.settings",S.settings),e.classList.toggle("on",S.settings.autoNext);break;case"hands":{let i=!!S.timer;At(!1),S.settings.hands=S.settings.hands===!1,rt.set("bb.settings",S.settings),Tn(),i&&hl();break}case"tech":$y(e.dataset.k);break;case"start3d":{At(!1),S.guide.row=0,S.guide.limit=null,S.guide.view="3d",S.guide.play="bead",S.settings.hands===!1&&(S.settings.hands=!0,rt.set("bb.settings",S.settings)),si(),Tn(),hl();break}case"gview":At(!1),S.guide.view=e.dataset.v,si(),dn();break;case"stuff":S.guide.stuffing=!S.guide.stuffing,si(),dn(!0);break;case"bsize":S.settings.beadSize=e.dataset.k,rt.set("bb.settings",S.settings),If();break;case"share":Ey();break;case"photo":Ly();break;case"video":At(!1),kf();break}}});De("#btnBack").onclick=()=>{S.cur&&nn(!1),Sa("library")};De("#btnSettings2").onclick=ps;De("#dName").onclick=Cy;window.addEventListener("resize",()=>{if(Et(S.cur)){yf();return}S.tab==="guide"&&S.guide.view==="2d"&&S.cur&&dn()});tf({S,viewer:Me,t:D,esc:Ct,$:De,ICON:et,LS:rt,saveCur:nn,toast:Wt,showScreen:Sa,getHands:()=>ml(),hands:()=>ai,syncReal:()=>Gn(),handStyle:()=>gl(),readRowHTML:()=>Bf(),TTS:Su,ttsLang:()=>Of(),stopReading:n=>mr(n),sheet:En,openVideo:()=>kf()});document.documentElement.lang=S.settings.lang;ms();!window.BBAndroid&&"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));window.__bbReady=!0;window.__bbBeadAt=(n,e)=>{let t=S.model.pieces[0],i=Aa(S.cur.body,n,e),r=null,s=1e9;return t.world.forEach(a=>a.forEach(o=>{let l=(o.p[0]-i[0])**2+(o.p[1]-i[1])**2+(o.p[2]-i[2])**2;l<s&&(s=l,r=o)})),Me.screenOf(r.p)};function Ry(n){if(window.BBAndroid&&window.BBAndroid.openUrl){window.BBAndroid.openUrl(n);return}window.open(n,"_blank","noopener")}document.addEventListener("click",n=>{let e=n.target.closest("[data-ext]");e&&(n.preventDefault(),Ry(e.dataset.ext))});window.__back=()=>De("#sheet").classList.contains("hidden")?De("#editor").classList.contains("hidden")?!1:(S.cur&&nn(!1),Sa("library"),!0):(ye.recording||Hn(),!0);var ve={canvas:null,colors:[],spec:null,status:"",busy:!1,figure:"chick",preview:null},Uu=n=>rt.get("bb.key."+n,"");function Py(){let n=S.settings.vision||"ovh",e=ra[n];return`<div class="card"><div class="h">${D("vision")}</div><div class="seg full">${["ovh","gemini","openrouter","off"].map(t=>`<button class="${n===t?"on":""}" data-vis="${t}">${t==="off"?D("vOff"):ra[t].label.replace(" (EU)","")}</button>`).join("")}</div>
    ${n==="ovh"?`<p class="note-s">${D("ovhHint")}</p>`:""}
    ${e&&e.key?`<div class="field" style="margin-top:12px"><label>${D("apiKey")} \xB7 ${e.label}</label><input type="password" id="apiKey" autocomplete="off" autocapitalize="off" spellcheck="false" value="${Ct(Uu(n))}" placeholder="\u2026"></div>
      <p class="note-s">${D("keyHint",{h:e.host})} <a href="#" data-ext="${e.keyUrl}">${D("getKey")}</a></p>`:""}</div>`}function Iy(n){n.querySelectorAll("[data-vis]").forEach(t=>t.onclick=()=>{S.settings.vision=t.dataset.vis,rt.set("bb.settings",S.settings),ps()});let e=n.querySelector("#apiKey");e&&(e.onchange=()=>{rt.set("bb.key."+S.settings.vision,e.value.trim()),Wt(D("keySaved"))})}function Ly(){Object.assign(ve,{canvas:null,colors:[],spec:null,status:"",busy:!1,figure:"dog",preview:null,roles:{},edited:{},editRole:null}),fr()}function Uf(){let n=Kh(ve.figure,ve.colors).colors,e=ve.spec&&ve.spec.figure===ve.figure||ve.spec?ve.spec.colors:null,t={};for(let i of Ko)t[i]=e&&e[i]!==void 0&&(e[i]||i==="belly")?e[i]:n[i]||null;t.body||(t.body=ze.butter),!["chick","owl"].includes(ve.figure)&&t.beak&&na(t.beak)&&ve.edited.beak===void 0&&(t.beak=e&&e.face||t.belly||n.beak||t.body),(!t.eyes||t.eyes===t.body)&&(t.eyes=na(t.body)?ze.snow:ze.ink);for(let i of Object.keys(ve.edited))t[i]=ve.edited[i];return ve.roles=t,t}function Uy(){let n=Uf(),e=[...new Set(ve.colors.map(t=>t.bead))];return`<div class="card roles" style="margin-top:12px"><div class="h">${D("fixColors")}</div>
    ${Ko.map(t=>`<div class="role"><span>${D("role_"+t)}</span><button class="sw small ${n[t]?"":"none"} ${ve.editRole===t?"on":""}" style="${n[t]?"background:"+n[t]:""}" data-role="${t}" aria-label="${D("role_"+t)}">${n[t]?"":"\u2013"}</button>${ve.edited[t]!==void 0?`<small>${D("changed")}</small>`:""}</div>
      ${ve.editRole===t?`<div class="rolepick">${e.map(i=>`<button class="sw small" style="background:${i}" data-rc="${i}" aria-label="${i}"></button>`).join("")}<i></i>${yn.map(i=>`<button class="sw small" style="background:${i[1]}" data-rc="${i[1]}" aria-label="${i[2]}"></button>`).join("")}${t!=="body"&&t!=="eyes"?'<button class="sw small none" data-rc="" aria-label="none">\u2013</button>':""}</div>`:""}`).join("")}
  </div>`}function fr(){let n=S.settings.vision||"ovh",e=ra[n],t=!e||!e.key||!!Uu(n),i=s=>D("fig_"+s),r="";ve.canvas&&(n==="off"?r=`<p class="note-s">${D("aiOff")}</p>`:t?r=`<button class="btn" id="aiGo" ${ve.busy?'disabled style="opacity:.6"':""}>${ve.busy?'<span class="spin"></span>'+D("aiBusy"):D("aiDetect")}</button><p class="note-s">${D("aiSends",{h:e.label})}</p>`:r=`<p class="note-s">${D("aiNoKey",{h:e.label})}</p><button class="btn light" data-act="settings">${et.gear}${D("settings")}</button>`),En(`<h2>${D("fromPhoto")}</h2>
    <div class="grid2"><label class="btn light pick">${et.camera}${D("camera")}<input type="file" accept="image/*" capture="environment" id="phCam"></label><label class="btn light pick">${et.image}${D("gallery")}<input type="file" accept="image/*" id="phGal"></label></div>
    ${ve.canvas?`<div class="card" style="margin-top:12px"><div class="photo-row"><img class="photo-prev" src="${ve.preview}" alt=""><div style="flex:1;min-width:0"><div class="h">${D("photoColors")}</div>
      <div class="wrap">${ve.colors.map(s=>`<span class="pc"><i style="background:${s.bead}"></i>${Ct(fl(s.bead)[0])}</span>`).join("")}</div></div></div></div>
      <div class="stack">${r}</div>
      ${ve.status?`<p class="status ${ve.spec?"ok":""}">${ve.status}</p>`:""}
      <div class="card" style="margin-top:12px"><div class="h">${ve.spec?D("pickFigAI"):D("pickFig")}</div><div class="chips animals">${Hi.map(s=>`<button class="chip ${ve.figure===s?"on":""}" data-pf="${s}">${i(s)}</button>`).join("")}</div>
      <p class="note-s">${D("nearest")}</p></div>
      ${Uy()}
      <button class="btn" id="phCreate">${D("createFig")}</button>`:""}`,s=>{for(let l of["#phCam","#phGal"])s.querySelector(l).onchange=async c=>{let h=c.target.files&&c.target.files[0];h&&await ky(h)};s.querySelectorAll("[data-pf]").forEach(l=>l.onclick=()=>{ve.figure=l.dataset.pf,fr()}),s.querySelectorAll("[data-role]").forEach(l=>l.onclick=()=>{ve.editRole=ve.editRole===l.dataset.role?null:l.dataset.role,fr()}),s.querySelectorAll("[data-rc]").forEach(l=>l.onclick=()=>{ve.edited[ve.editRole]=l.dataset.rc||null,ve.editRole=null,fr()});let a=s.querySelector("#aiGo");a&&(a.onclick=Dy);let o=s.querySelector("#phCreate");o&&(o.onclick=Ny)})}async function ky(n){try{ve.canvas=await Gp(n,720),ve.colors=Wp(ve.canvas),ve.spec=null,ve.status="",ve.edited={},ve.editRole=null;let e=document.createElement("canvas"),t=200/Math.max(ve.canvas.width,ve.canvas.height);e.width=Math.round(ve.canvas.width*t),e.height=Math.round(ve.canvas.height*t),e.getContext("2d").drawImage(ve.canvas,0,0,e.width,e.height),ve.preview=e.toDataURL("image/jpeg",.8)}catch{ve.status="Foto?"}fr()}async function Dy(){if(ve.busy||!ve.canvas)return;ve.busy=!0,ve.status="",fr();let n=S.settings.vision||"ovh";try{let e=new AbortController,t=setTimeout(()=>e.abort(),45e3),i=await $p(n,Uu(n),ve.canvas,e.signal);clearTimeout(t),ve.spec=i,ve.figure=i.figure,ve.status=D("aiFound",{n:Ct((S.settings.lang==="de"?i.name_de:i.name)||i.name||"?"),f:D("fig_"+i.figure)})}catch(e){ve.spec=null,ve.status=D("aiFail",{e:Ct(String(e&&e.message||e).slice(0,80))})}ve.busy=!1,fr()}function Ny(){let n;ve.spec?(n={...ve.spec,colors:{...ve.spec.colors}},n.figure!==ve.figure&&(n.figure=ve.figure,n.parts=null,n.body=null)):n=Kh(ve.figure,ve.colors);let e=Uf();for(let r of Ko)n.colors[r]=e[r];e.beak&&!n.colors.feet&&ve.figure!=="chick"&&ve.figure!=="owl"&&(n.colors.feet=e.beak),ve.edited.belly!==void 0&&(n.colors.face=null);let t=ve.spec?(S.settings.lang==="de"?ve.spec.name_de:ve.spec.name)||ve.spec.name:"",i=ad(n,ul(t?t.charAt(0).toUpperCase()+t.slice(1):D("photoFig")));Hn(),ya(i),Wt(D("nearest").split(".")[0])}var ye={hands:!0,intro:!1,view:"both",flow:"bead",speed:"fast",scope:"piece",recording:!1,cancel:!1,result:null,url:null,prog:0};function Au(){let n=vs();return ye.scope==="all"?n:[An()]}function Oy(){let n=sa(),e=ol(ye.speed||"normal"),t=tu(e,ye.speed),i=Math.round(t.total/1e3),r=(s,a)=>`<div class="seg full">${a.map(([o,l])=>`<button class="${ye[s]===o?"on":""}" data-vk="${s}" data-vv="${o}">${l}</button>`).join("")}</div>`;if(ye.recording){En(`<h2>${D("videoH")}</h2><div class="card"><p class="instr">${D("recording",{p:Math.round(ye.prog*100)})}</p><div class="bar"><i style="width:${ye.prog*100}%"></i></div></div><button class="btn light" id="vCancel">${D("cancel")}</button>`,s=>s.querySelector("#vCancel").onclick=()=>{ye.cancel=!0});return}En(`<h2>${D("videoH")}</h2>
    ${n===null?`<p class="status">${D("noVideo")}</p>`:""}
    ${ye.url?`<video class="vprev" src="${ye.url}" controls playsinline loop></video><p class="note-s">${D("ready",{s:Math.round(ye.result.seconds)})} \xB7 ${ye.result.ext.toUpperCase()} \xB7 ${(ye.result.blob.size/1048576).toFixed(1)} MB</p>
      <div class="grid2" style="margin-bottom:12px"><button class="btn" id="vShare">${et.share}${D("shareVideo")}</button><button class="btn light" id="vSave">${et.save}${D("saveVideo")}</button></div>`:""}
    <div class="card"><div class="h">${D("vSpeed")}</div>${r("speed",[["slow",D("slow")],["normal",D("normal")],["fast",D("fast")]])}
      <p class="note-s">${D("length",{s:i})}${i>90?" \xB7 "+D("tooLong"):""}</p></div>
    <button class="btn" id="vGo" ${n===null?'disabled style="opacity:.5"':""}>${et.film}${D("makeVideo")}</button>`,s=>{s.querySelectorAll("[data-vk]").forEach(c=>c.onclick=()=>{let h=c.dataset.vv;ye[c.dataset.vk]=h==="true"?!0:h==="false"?!1:h,gr()});let a=s.querySelector("#vGo");a&&(a.onclick=()=>Df());let o=s.querySelector("#vShare");o&&(o.onclick=()=>pl("share"));let l=s.querySelector("#vSave");l&&(l.onclick=()=>pl("save"))})}window.__bbRecordXW=async(n,e,t)=>{let i=ol(t||"normal"),r=i.slice(n,n+e),s=await nu({steps:r,totalSteps:i.length,speed:t||"normal",title:S.cur.name,subtitle:"",labels:{step:D("stepView"),made:D("madeWith")},sample:Ii,draw:or}),a=new Uint8Array(await s.blob.arrayBuffer()),o="";for(let l=0;l<a.length;l+=32768)o+=String.fromCharCode.apply(null,a.subarray(l,l+32768));return{type:s.type,ext:s.ext,seconds:s.seconds,size:a.length,b64:btoa(o)}};async function By(){ye.url&&(URL.revokeObjectURL(ye.url),ye.url=null,ye.result=null),ye.recording=!0,ye.cancel=!1,ye.prog=0,gr();let n=S.cur,e=0;try{let t=ol(ye.speed||"normal"),i=await nu({steps:t,speed:ye.speed||"normal",title:n.name,subtitle:`${D("fig_"+n.figure)} \xB7 ${t.length} ${D("stepView")}`,labels:{step:D("stepView"),made:D("madeWith")},sample:Ii,draw:or,onProgress:r=>{if(ye.prog=r,r-e>.02){e=r;let s=document.querySelector("#sheetCard .bar i"),a=document.querySelector("#sheetCard .instr");s&&(s.style.width=r*100+"%"),a&&(a.textContent=D("recording",{p:Math.round(r*100)}))}},cancelled:()=>ye.cancel});ye.result=i,i&&(ye.url=URL.createObjectURL(i.blob))}catch(t){Wt(D("noVideo")),console.error(t)}ye.recording=!1,S.tab==="guide"&&hr(!0),gr()}function gr(){if(Et(S.cur))return Oy();let n=sa(),e=eu(Au(),ye.flow,ye.speed,{hands:ye.hands&&ye.view!=="2d",colorsOf:(r,s)=>In(S.cur,r.piece,s),clip:ye.intro?{ms:7e3}:null}),t=Math.round(e.total/1e3),i=(r,s)=>`<div class="seg full">${s.map(([a,o])=>`<button class="${ye[r]===a?"on":""}" data-vk="${r}" data-vv="${a}">${o}</button>`).join("")}</div>`;if(ye.recording){En(`<h2>${D("videoH")}</h2><div class="card"><p class="instr">${D("recording",{p:Math.round(ye.prog*100)})}</p><div class="bar"><i style="width:${ye.prog*100}%"></i></div></div><button class="btn light" id="vCancel">${D("cancel")}</button>`,r=>r.querySelector("#vCancel").onclick=()=>{ye.cancel=!0});return}En(`<h2>${D("videoH")}</h2>
    ${n===null?`<p class="status">${D("noVideo")}</p>`:""}
    ${ye.url?`<video class="vprev" src="${ye.url}" controls playsinline loop></video><p class="note-s">${D("ready",{s:Math.round(ye.result.seconds)})} \xB7 ${ye.result.ext.toUpperCase()} \xB7 ${(ye.result.blob.size/1048576).toFixed(1)} MB</p>
      <div class="grid2" style="margin-bottom:12px"><button class="btn" id="vShare">${et.share}${D("shareVideo")}</button><button class="btn light" id="vSave">${et.save}${D("saveVideo")}</button></div>`:""}
    <div class="card"><div class="h">${D("vView")}</div>${i("view",[["3d","3D"],["both","3D + 2D"],["2d","2D"]])}
      <div class="h" style="margin-top:12px">${D("vFlow")}</div>${i("flow",[["bead",D("beadByBead")],["row",D("wholeRow")]])}
      <div class="h" style="margin-top:12px">${D("vSpeed")}</div>${i("speed",[["slow",D("slow")],["normal",D("normal")],["fast",D("fast")]])}
      <div class="h" style="margin-top:12px">${D("vScope")}</div>${i("scope",[["piece",Ct(gs(An()))],["all",D("allPieces")]])}
      <div class="h" style="margin-top:12px">${D("hands")}</div>${i("hands",[[!0,D("vOn")],[!1,D("vOff")]])}
      <p class="note-s">${D("length",{s:t})}${t>90?" \xB7 "+D("tooLong"):""}</p></div>
    <button class="btn" id="vGo" ${n===null?'disabled style="opacity:.5"':""}>${et.film}${D("makeVideo")}</button>`,r=>{r.querySelectorAll("[data-vk]").forEach(l=>l.onclick=()=>{let c=l.dataset.vv;ye[l.dataset.vk]=c==="true"?!0:c==="false"?!1:c,gr()});let s=r.querySelector("#vGo");s&&n!==null&&(s.onclick=Df);let a=r.querySelector("#vShare");a&&(a.onclick=()=>pl("share"));let o=r.querySelector("#vSave");o&&(o.onclick=()=>pl("save"))})}function kf(){gr()}async function Df(){if(Et(S.cur))return By();ye.url&&(URL.revokeObjectURL(ye.url),ye.url=null,ye.result=null),ye.recording=!0,ye.cancel=!1,ye.prog=0,gr();let n=S.cur,e=ys(),t=a=>a.replace(/<span class="note">/g," ").replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/\s+/g," ").trim(),i=0,r=null,s=null;if(ye.hands&&gl()==="real"&&ye.view!=="2d"){s={videos:{},keyOf:(o,l)=>Cu(o,l),badge:D("exTech"),cap:o=>D("rc_"+o)};let a=[...new Set(Au().flatMap(o=>o.piece.woven.rows.map((l,c)=>Cu(o,c))))];for(let o of a)try{s.videos[o]=await Wy(o)}catch{}}ye.intro;try{let a=await Yp({viewer:Me,list:Au(),mode:ye.flow,speed:ye.speed,view:ye.view,title:n.name,subtitle:`${D("fig_"+n.figure)} \xB7 ${Pl(S.model)} ${D("beads")}`,labels:{row:D("rowShort"),beads:D("beads"),made:D("madeWith"),intro:D("introV")},pieceName:gs,instrText:(o,l)=>t(Lu(o,l)),seq:(o,l)=>{let c=In(n,o.piece,l),h=[];return c.forEach(u=>{h.length&&h[h.length-1][0]===u?h[h.length-1][2]++:h.push([u,e[u],1])}),h},showFull:()=>{S.focus=null,fs(n,S.model)},showRow:(o,l,c)=>Nf(o,l,c,!1),hands:ye.hands&&!s?ml():null,real:s,colorsOf:(o,l)=>In(n,o.piece,l),clip:r,drawDiagram:(o,l,c,h,u,d)=>Rf(o,l,c,h,u,d),onProgress:o=>{if(ye.prog=o,o-i>.02){i=o;let l=document.querySelector("#sheetCard .bar i"),c=document.querySelector("#sheetCard .instr");l&&(l.style.width=o*100+"%"),c&&(c.textContent=D("recording",{p:Math.round(o*100)}))}},cancelled:()=>ye.cancel});ye.result=a,a&&(ye.url=URL.createObjectURL(a.blob))}catch(a){Wt(D("noVideo")),console.error(a)}ye.recording=!1,S.tab==="guide"?dn():fs(S.cur,S.model),gr()}function Fy(n,e=393216){return new Promise((t,i)=>{let r=new FileReader;r.onload=()=>{let s=String(r.result).split(",")[1]||"",a=[];for(let o=0;o<s.length;o+=e)a.push(s.slice(o,o+e));t(a)},r.onerror=i,r.readAsDataURL(n)})}async function pl(n){let e=ye.result;if(!e)return;let t=`BeadBurrow-${(S.cur.name||"figur").replace(/[^\w\-äöüÄÖÜß]+/g,"_")}.${e.ext}`;if(window.BBAndroid&&window.BBAndroid.fileBegin){try{window.BBAndroid.fileBegin(t,e.type);for(let a of await Fy(e.blob))window.BBAndroid.fileChunk(a);let s=window.BBAndroid.fileEnd(n);n==="save"&&Wt(s==="ok"?D("savedDl"):"Fehler")}catch{Wt("Fehler")}return}let i=new File([e.blob],t,{type:e.type});if(n==="share"&&navigator.canShare&&navigator.canShare({files:[i]}))try{await navigator.share({files:[i],title:"Bead Burrow"});return}catch(s){if(s&&s.name==="AbortError")return}let r=document.createElement("a");r.href=ye.url,r.download=t,document.body.appendChild(r),r.click(),r.remove(),Wt(D("videoSaved"))}window.__bbVS=ye;window.__bbPS=ve;var ai=null;function ml(){return ai||(ai=new Jo(Me)),ai}function Nf(n,e,t,i){let r=n.piece,s=r.woven.rows.flatMap(f=>f.beads.map(g=>({p:g.p}))),a=Pu([{beads:s}]),o=n.piece.woven.rows[e].beads,l=o.reduce((f,g)=>f+g.p[1],0)/o.length,c=Math.max(...o.map(f=>Math.hypot(f.p[0]-a.c[0],f.p[2]-a.c[2])))+.5,h=Math.max(a.r,3.6);t&&(h=Math.min(h,Math.max(4.2,c*1.45+1.8)),a.c=[a.c[0]+h*.18,l-h*.12,a.c[2]]),Me.show([{id:r.id,beads:Cf(n,e,null)}],{center:a.c,radius:h,floorY:a.minY,shadow:r.id==="body"}),Me.setGhost(()=>!1);let u=r.woven.rows[e];if(i&&r.id==="body"){let f=vn[S.cur.body],g=u.s,m=[];for(let y=0;y<=24;y++){let _=g*y/24;m.push([Math.max(.01,f.r(_)-.55),f.H*_])}m.push([.001,f.H*g]),Me.setStuffing(m,!f.open,void 0,f.flat||1)}else Me.setStuffing(null,!1);if(!t){let f=u.beads.map(g=>[g.p[0]+g.n[0]*.6,g.p[1]+g.n[1]*.6,g.p[2]+g.n[2]*.6]);f.push(f[0]),Me.addLine(f)}let d=0;for(let f=0;f<e;f++)d+=r.woven.rows[f].count;t&&ml().setRow(u.beads,In(S.cur,r,e),{c:a.c,r:h,minY:a.minY,ringR:c,rowY:l-a.c[1],cx:-h*.18},e>0?r.woven.rows[e-1].beads[r.woven.rows[e-1].beads.length-1]:null);let p=f=>{let g=u.beads[Math.max(0,Math.min(u.beads.length-1,f))].p,m=g[0]-a.c[0],y=g[2]-a.c[2];return Math.hypot(m,y)<.3?Me.yaw:.32-Math.atan2(m,y)};return{id:r.id,base:d,n:u.count,yawFor:p}}function zy(){let n=An(),e=n.piece.woven.rows,t=ar[S.settings.handSpeed||"normal"],i=S.guide.play,r=S.guide.row,s=i==="bead"?[r]:Array.from({length:Math.min(e.length,Math.max(r,1)+1)},(v,b)=>b),a=ml(),o=-1,l=null,c=null,h=null,u=0,d=0,p=0,f=!1;Me.margin=1.6,Me._fit(),Me.pitch=Me.tPitch=.36;let g=()=>{let v=De("#rowRange");v&&(v.value=S.guide.row+1);let b=De("#panel .rnum");b&&(b.textContent=S.guide.row+1+" / "+e.length)},m=v=>{o=v;let b=s[v];if(S.guide.row=b,S.guide.limit=null,si(),g(),l=Nf(n,b,!0,S.guide.stuffing),i==="bead"){c=Qo(In(S.cur,n.piece,b),t),h=[];let x=0;c.forEach(M=>{h.push(x),x+=M}),u=x}else u=t.row;d=performance.now()},y=()=>{S.timer&&S.timer.stop(),S.timer=null,Tn()},_=()=>{if(f)return;let v=performance.now()-d,b=l.n,x,M,R;if(i==="bead"){for(x=0;x<b-1&&v>=h[x+1];)x++;M=Math.min(1,(v-h[x])/c[x]),R=v>=u?b:x+(M>=.82?1:0)}else M=Math.min(1,v/u),R=Math.min(b,Math.floor(M*b+(M>=1?1:0))),x=Math.min(b-1,R);Me.setCount(l.id,l.base+R);let T=l.yawFor(x)-Me.yaw;if(T=((T+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,Me.yaw=Me.tYaw=Me.yaw+T*.12,a.pose(x,v>=u?1:M,R,i),window.__bbHandState={row:S.guide.row,j:x,ph:M,placed:R,n:b},v>=u+(i==="bead"?450:200))if(o<s.length-1)m(o+1);else{y();return}p=requestAnimationFrame(_)};S.timer={stop(){f=!0,cancelAnimationFrame(p),a.hide(),Me.margin=1.14,Me._fit()}},m(0),ki(),_()}function gl(){return S.settings.handStyle==="comic"?"comic":"real"}function Cu(n,e){let t=n.piece.woven.rows,i=t[e].instr||{},r=t.length,s=n.piece.id==="body";return e===r-1&&r>1&&!(s&&!n.piece.woven.closedEnd)?s?null:"sewing":s&&n.piece.woven.closedEnd&&r>5&&e===r-3||e>0&&i.inc&&i.inc.length?null:e>0&&i.skip&&i.skip.length?"skip":"pick"}function Hy(){if(!S.cur||De("#editor").classList.contains("hidden")||S.tab!=="guide"||S.settings.hands===!1||Et(S.cur)||gl()!=="real")return null;if(S.realOverride)return S.realOverride;if(S.guide.view!=="3d")return null;let n=An();return n?Cu(n,S.guide.row):null}function Gn(){let n=De("#realHand");if(!n)return;let e=Hy(),t=S.realSize==="open"||S.realSize==="min"?S.realSize:"dock";if(n.classList.toggle("open",t==="open"),n.classList.toggle("min",t==="min"),!e){n.classList.add("hidden"),n.setAttribute("aria-hidden","true");let l=n.querySelector("video");try{l.pause()}catch{}n.dataset.k="",window.__bbReal=null;return}n.classList.remove("hidden"),n.setAttribute("aria-hidden","false");let i=D("rc_"+e.replace("xw-","x"));n.querySelector(".rh-tag").textContent=D("exTech"),n.querySelector(".rh-cap").textContent=i;let r=n.querySelector(".rh-hint");r&&(r.textContent=D(t==="open"?"rhHintOpen":"rhHint"));let s=n.querySelector(".rh-card"),a=n.querySelector(".rh-min");s&&s.setAttribute("aria-label",D(t==="min"?"rhShow":t==="open"?"rhHintOpen":"rhHint")),a&&a.setAttribute("aria-label",D("rhHide")),window.__bbReal=e,window.__bbRealDock={key:e,size:t,covers:!1};try{Me&&Me.resize&&Me.resize()}catch{}if(n.dataset.k===e)return;n.dataset.k=e;let o=n.querySelector("video");o.poster="clips/"+e+".jpg",ku(e).then(l=>{n.dataset.k===e&&(o.src=l,o.play().catch(()=>{}))}).catch(()=>{})}function Of(){return S.settings.lang==="en"?"en-US":"de-DE"}function Bf(){let n=!!S.reading;return`<div class="readrow"><button class="btn ${n?"reading":"light"}" data-act="read">${n?et.stop+D("stopReading"):et.speak+D("readAloud")}</button>
    <label class="auto">${D("autoNext")}<button class="tgl ${S.settings.autoNext?"on":""}" data-act="autonext" aria-label="${D("autoNext")}"></button></label></div>`}function Tf(n){return n.replace(/<span class="note">/g," ").replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/\(\+(\d+)\)/g,"(plus $1)").replace(/\s+/g," ").trim()}function Vy(n,e){let t=n.piece.woven.rows,i=ys(),r=[];r.push({text:gs(n)+". "+D("sp_row",{a:e+1,b:t.length})});let s=Lu(n,e),a=s.split('<span class="note">');r.push({text:Tf(a[0]),sel:".instr"});let o=In(S.cur,n.piece,e),l=[];o.forEach(h=>{l.length&&l[l.length-1][0]===h?l[l.length-1][1]++:l.push([h,1])});let c={};return l.forEach(([h,u])=>c[h]=(c[h]||0)+u),r.push({text:Object.entries(c).map(([h,u])=>D("sp_cols",{n:u,c:(S.settings.lang==="en"?"colour ":"Farbe ")+i[h]+", "+fl(h)[0]})).join(" ")}),a.slice(1).forEach(h=>r.push({text:Tf(h)})),r}function mr(n=!0){S.reading&&(S.reading=!1,S.realOverride=null,cl(),clearTimeout(S.readTimer),document.querySelectorAll(".speaking").forEach(e=>e.classList.remove("speaking")),Et(S.cur)&&cf(),n&&S.tab==="guide"&&S.cur&&(Et(S.cur)?hf():ki()),Gn())}function Gy(){if(ll&&ll(),!xu()){Wt(D("ttsNone"));return}if(Et(S.cur)){S.reading=!0,yu();return}At._keepTTS=!0,At(!1),At._keepTTS=!1,S.reading=!0,Ff()}function Ff(){let n=An(),e=S.guide.row,t=Vy(n,e);ki(),Gn(),S.guide.view==="3d"&&hl(),Mu(t,Of(),{rate:.9,onItem:i=>{if(document.querySelectorAll(".speaking").forEach(r=>r.classList.remove("speaking")),t[i].sel){let r=document.querySelector("#panel "+t[i].sel);r&&(r.classList.add("speaking"),r.scrollIntoView({block:"nearest",behavior:"smooth"}))}},onDone:()=>{if(!S.reading)return;let i=()=>{if(!S.reading)return;if(S.timer){S.readTimer=setTimeout(i,250);return}let r=An().piece.woven.rows,s=S.guide.row<r.length-1||S.guide.gi<vs().length-1;S.settings.autoNext&&s?(S.guide.row<r.length-1?S.guide.row++:(S.guide.gi++,S.guide.row=0),S.guide.limit=null,si(),dn(!0),S.readTimer=setTimeout(Ff,700)):mr()};S.readTimer=setTimeout(i,400)}})}window.__bbReadAloud=()=>({reading:!!S.reading,tts:window.__bbTTS||null,real:window.__bbReal||null});function zf(n,e){let t=n.piece.woven.rows,i=t.length,r=[],s=n.piece.id==="body",a=l=>t.findIndex(c=>c.instr&&c.instr[l]&&c.instr[l].length);e===0&&r.push("start"),e>0&&a("inc")===e&&r.push("increase"),e>0&&a("skip")===e&&r.push("skip");let o=!n.piece.woven.closedEnd;return s&&!o&&i>5&&e===i-3&&r.push("stuffing"),e===i-1&&i>1&&!(s&&o)&&r.push(s?"closing":"sewing"),r}var Tu={};async function ku(n){if(Tu[n])return Tu[n];let e=await fetch("clips/"+n+".mp4");if(!e.ok)throw new Error("clip");return Tu[n]=URL.createObjectURL(await e.blob())}async function Wy(n){let e=document.createElement("video");return e.muted=!0,e.playsInline=!0,e.setAttribute("playsinline",""),e.preload="auto",e.src=await ku(n),await new Promise((t,i)=>{e.onloadeddata=t,e.onerror=i,setTimeout(t,4e3)}),e}async function $y(n){At(!1),En(`<h2>${D("tech_"+n)}</h2><div class="ex-banner"><b>${D("techExample")}</b><span>${D("techNote")}</span></div><div class="techv"><div class="spin dark"></div></div><button class="btn light" id="tClose">${D("close")}</button>`,e=>e.querySelector("#tClose").onclick=Hn);try{let e=await ku(n),t=document.querySelector("#sheetCard .techv");t&&(t.innerHTML=`<video src="${e}" autoplay muted loop playsinline></video><span class="techtag">${D("techExample")}</span>`)}catch{let t=document.querySelector("#sheetCard .techv");t&&(t.innerHTML=`<p class="note-s">${D("techOffline")}</p>`)}}window.__bbHands=()=>ai;window.__bbTech=zf;
