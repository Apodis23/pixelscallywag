var af=Object.create;var tl=Object.defineProperty;var of=Object.getOwnPropertyDescriptor;var lf=Object.getOwnPropertyNames;var cf=Object.getPrototypeOf,hf=Object.prototype.hasOwnProperty;var uf=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},df=(i,e)=>{for(var t in e)tl(i,t,{get:e[t],enumerable:!0})},pf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of lf(e))!hf.call(i,r)&&r!==t&&tl(i,r,{get:()=>e[r],enumerable:!(n=of(e,r))||n.enumerable});return i};var ff=(i,e,t)=>(t=i!=null?af(cf(i)):{},pf(e||!i||!i.__esModule?tl(t,"default",{value:i,enumerable:!0}):t,i));var pp=uf((m_,Lo)=>{(function(i,e){typeof define=="function"&&define.amd?define(e):typeof Lo<"u"&&Lo.exports?Lo.exports=e():window.ysFixWebmDuration=e()})("fix-webm-duration",function(){var i={172351395:{name:"EBML",type:"Container"},646:{name:"EBMLVersion",type:"Uint"},759:{name:"EBMLReadVersion",type:"Uint"},754:{name:"EBMLMaxIDLength",type:"Uint"},755:{name:"EBMLMaxSizeLength",type:"Uint"},642:{name:"DocType",type:"String"},647:{name:"DocTypeVersion",type:"Uint"},645:{name:"DocTypeReadVersion",type:"Uint"},108:{name:"Void",type:"Binary"},63:{name:"CRC-32",type:"Binary"},190023271:{name:"SignatureSlot",type:"Container"},16010:{name:"SignatureAlgo",type:"Uint"},16026:{name:"SignatureHash",type:"Uint"},16037:{name:"SignaturePublicKey",type:"Binary"},16053:{name:"Signature",type:"Binary"},15963:{name:"SignatureElements",type:"Container"},15995:{name:"SignatureElementList",type:"Container"},9522:{name:"SignedElement",type:"Binary"},139690087:{name:"Segment",type:"Container"},21863284:{name:"SeekHead",type:"Container"},3515:{name:"Seek",type:"Container"},5035:{name:"SeekID",type:"Binary"},5036:{name:"SeekPosition",type:"Uint"},88713574:{name:"Info",type:"Container"},13220:{name:"SegmentUID",type:"Binary"},13188:{name:"SegmentFilename",type:"String"},1882403:{name:"PrevUID",type:"Binary"},1868715:{name:"PrevFilename",type:"String"},2013475:{name:"NextUID",type:"Binary"},1999803:{name:"NextFilename",type:"String"},1092:{name:"SegmentFamily",type:"Binary"},10532:{name:"ChapterTranslate",type:"Container"},10748:{name:"ChapterTranslateEditionUID",type:"Uint"},10687:{name:"ChapterTranslateCodec",type:"Uint"},10661:{name:"ChapterTranslateID",type:"Binary"},710577:{name:"TimecodeScale",type:"Uint"},1161:{name:"Duration",type:"Float"},1121:{name:"DateUTC",type:"Date"},15273:{name:"Title",type:"String"},3456:{name:"MuxingApp",type:"String"},5953:{name:"WritingApp",type:"String"},103:{name:"Timecode",type:"Uint"},6228:{name:"SilentTracks",type:"Container"},6359:{name:"SilentTrackNumber",type:"Uint"},39:{name:"Position",type:"Uint"},43:{name:"PrevSize",type:"Uint"},35:{name:"SimpleBlock",type:"Binary"},32:{name:"BlockGroup",type:"Container"},33:{name:"Block",type:"Binary"},34:{name:"BlockVirtual",type:"Binary"},13729:{name:"BlockAdditions",type:"Container"},38:{name:"BlockMore",type:"Container"},110:{name:"BlockAddID",type:"Uint"},37:{name:"BlockAdditional",type:"Binary"},27:{name:"BlockDuration",type:"Uint"},122:{name:"ReferencePriority",type:"Uint"},123:{name:"ReferenceBlock",type:"Int"},125:{name:"ReferenceVirtual",type:"Int"},36:{name:"CodecState",type:"Binary"},13730:{name:"DiscardPadding",type:"Int"},14:{name:"Slices",type:"Container"},104:{name:"TimeSlice",type:"Container"},76:{name:"LaceNumber",type:"Uint"},77:{name:"FrameNumber",type:"Uint"},75:{name:"BlockAdditionID",type:"Uint"},78:{name:"Delay",type:"Uint"},79:{name:"SliceDuration",type:"Uint"},72:{name:"ReferenceFrame",type:"Container"},73:{name:"ReferenceOffset",type:"Uint"},74:{name:"ReferenceTimeCode",type:"Uint"},47:{name:"EncryptedBlock",type:"Binary"},106212971:{name:"Tracks",type:"Container"},46:{name:"TrackEntry",type:"Container"},87:{name:"TrackNumber",type:"Uint"},13253:{name:"TrackUID",type:"Uint"},3:{name:"TrackType",type:"Uint"},57:{name:"FlagEnabled",type:"Uint"},8:{name:"FlagDefault",type:"Uint"},5546:{name:"FlagForced",type:"Uint"},28:{name:"FlagLacing",type:"Uint"},11751:{name:"MinCache",type:"Uint"},11768:{name:"MaxCache",type:"Uint"},254851:{name:"DefaultDuration",type:"Uint"},216698:{name:"DefaultDecodedFieldDuration",type:"Uint"},209231:{name:"TrackTimecodeScale",type:"Float"},4991:{name:"TrackOffset",type:"Int"},5614:{name:"MaxBlockAdditionID",type:"Uint"},4974:{name:"Name",type:"String"},177564:{name:"Language",type:"String"},6:{name:"CodecID",type:"String"},9122:{name:"CodecPrivate",type:"Binary"},362120:{name:"CodecName",type:"String"},13382:{name:"AttachmentLink",type:"Uint"},1742487:{name:"CodecSettings",type:"String"},1785920:{name:"CodecInfoURL",type:"String"},438848:{name:"CodecDownloadURL",type:"String"},42:{name:"CodecDecodeAll",type:"Uint"},12203:{name:"TrackOverlay",type:"Uint"},5802:{name:"CodecDelay",type:"Uint"},5819:{name:"SeekPreRoll",type:"Uint"},9764:{name:"TrackTranslate",type:"Container"},9980:{name:"TrackTranslateEditionUID",type:"Uint"},9919:{name:"TrackTranslateCodec",type:"Uint"},9893:{name:"TrackTranslateTrackID",type:"Binary"},96:{name:"Video",type:"Container"},26:{name:"FlagInterlaced",type:"Uint"},5048:{name:"StereoMode",type:"Uint"},5056:{name:"AlphaMode",type:"Uint"},5049:{name:"OldStereoMode",type:"Uint"},48:{name:"PixelWidth",type:"Uint"},58:{name:"PixelHeight",type:"Uint"},5290:{name:"PixelCropBottom",type:"Uint"},5307:{name:"PixelCropTop",type:"Uint"},5324:{name:"PixelCropLeft",type:"Uint"},5341:{name:"PixelCropRight",type:"Uint"},5296:{name:"DisplayWidth",type:"Uint"},5306:{name:"DisplayHeight",type:"Uint"},5298:{name:"DisplayUnit",type:"Uint"},5299:{name:"AspectRatioType",type:"Uint"},963876:{name:"ColourSpace",type:"Binary"},1029411:{name:"GammaValue",type:"Float"},230371:{name:"FrameRate",type:"Float"},97:{name:"Audio",type:"Container"},53:{name:"SamplingFrequency",type:"Float"},14517:{name:"OutputSamplingFrequency",type:"Float"},31:{name:"Channels",type:"Uint"},15739:{name:"ChannelPositions",type:"Binary"},8804:{name:"BitDepth",type:"Uint"},98:{name:"TrackOperation",type:"Container"},99:{name:"TrackCombinePlanes",type:"Container"},100:{name:"TrackPlane",type:"Container"},101:{name:"TrackPlaneUID",type:"Uint"},102:{name:"TrackPlaneType",type:"Uint"},105:{name:"TrackJoinBlocks",type:"Container"},109:{name:"TrackJoinUID",type:"Uint"},64:{name:"TrickTrackUID",type:"Uint"},65:{name:"TrickTrackSegmentUID",type:"Binary"},70:{name:"TrickTrackFlag",type:"Uint"},71:{name:"TrickMasterTrackUID",type:"Uint"},68:{name:"TrickMasterTrackSegmentUID",type:"Binary"},11648:{name:"ContentEncodings",type:"Container"},8768:{name:"ContentEncoding",type:"Container"},4145:{name:"ContentEncodingOrder",type:"Uint"},4146:{name:"ContentEncodingScope",type:"Uint"},4147:{name:"ContentEncodingType",type:"Uint"},4148:{name:"ContentCompression",type:"Container"},596:{name:"ContentCompAlgo",type:"Uint"},597:{name:"ContentCompSettings",type:"Binary"},4149:{name:"ContentEncryption",type:"Container"},2017:{name:"ContentEncAlgo",type:"Uint"},2018:{name:"ContentEncKeyID",type:"Binary"},2019:{name:"ContentSignature",type:"Binary"},2020:{name:"ContentSigKeyID",type:"Binary"},2021:{name:"ContentSigAlgo",type:"Uint"},2022:{name:"ContentSigHashAlgo",type:"Uint"},206814059:{name:"Cues",type:"Container"},59:{name:"CuePoint",type:"Container"},51:{name:"CueTime",type:"Uint"},55:{name:"CueTrackPositions",type:"Container"},119:{name:"CueTrack",type:"Uint"},113:{name:"CueClusterPosition",type:"Uint"},112:{name:"CueRelativePosition",type:"Uint"},50:{name:"CueDuration",type:"Uint"},4984:{name:"CueBlockNumber",type:"Uint"},106:{name:"CueCodecState",type:"Uint"},91:{name:"CueReference",type:"Container"},22:{name:"CueRefTime",type:"Uint"},23:{name:"CueRefCluster",type:"Uint"},4959:{name:"CueRefNumber",type:"Uint"},107:{name:"CueRefCodecState",type:"Uint"},155296873:{name:"Attachments",type:"Container"},8615:{name:"AttachedFile",type:"Container"},1662:{name:"FileDescription",type:"String"},1646:{name:"FileName",type:"String"},1632:{name:"FileMimeType",type:"String"},1628:{name:"FileData",type:"Binary"},1710:{name:"FileUID",type:"Uint"},1653:{name:"FileReferral",type:"Binary"},1633:{name:"FileUsedStartTime",type:"Uint"},1634:{name:"FileUsedEndTime",type:"Uint"},4433776:{name:"Chapters",type:"Container"},1465:{name:"EditionEntry",type:"Container"},1468:{name:"EditionUID",type:"Uint"},1469:{name:"EditionFlagHidden",type:"Uint"},1499:{name:"EditionFlagDefault",type:"Uint"},1501:{name:"EditionFlagOrdered",type:"Uint"},54:{name:"ChapterAtom",type:"Container"},13252:{name:"ChapterUID",type:"Uint"},5716:{name:"ChapterStringUID",type:"String"},17:{name:"ChapterTimeStart",type:"Uint"},18:{name:"ChapterTimeEnd",type:"Uint"},24:{name:"ChapterFlagHidden",type:"Uint"},1432:{name:"ChapterFlagEnabled",type:"Uint"},11879:{name:"ChapterSegmentUID",type:"Binary"},11964:{name:"ChapterSegmentEditionUID",type:"Uint"},9155:{name:"ChapterPhysicalEquiv",type:"Uint"},15:{name:"ChapterTrack",type:"Container"},9:{name:"ChapterTrackNumber",type:"Uint"},0:{name:"ChapterDisplay",type:"Container"},5:{name:"ChapString",type:"String"},892:{name:"ChapLanguage",type:"String"},894:{name:"ChapCountry",type:"String"},10564:{name:"ChapProcess",type:"Container"},10581:{name:"ChapProcessCodecID",type:"Uint"},1293:{name:"ChapProcessPrivate",type:"Binary"},10513:{name:"ChapProcessCommand",type:"Container"},10530:{name:"ChapProcessTime",type:"Uint"},10547:{name:"ChapProcessData",type:"Binary"},39109479:{name:"Tags",type:"Container"},13171:{name:"Tag",type:"Container"},9152:{name:"Targets",type:"Container"},10442:{name:"TargetTypeValue",type:"Uint"},9162:{name:"TargetType",type:"String"},9157:{name:"TagTrackUID",type:"Uint"},9161:{name:"TagEditionUID",type:"Uint"},9156:{name:"TagChapterUID",type:"Uint"},9158:{name:"TagAttachmentUID",type:"Uint"},10184:{name:"SimpleTag",type:"Container"},1443:{name:"TagName",type:"String"},1146:{name:"TagLanguage",type:"String"},1156:{name:"TagDefault",type:"Uint"},1159:{name:"TagString",type:"String"},1157:{name:"TagBinary",type:"Binary"}};function e(c,h){c.prototype=Object.create(h.prototype),c.prototype.constructor=c}function t(c,h){this.name=c||"Unknown",this.type=h||"Unknown"}t.prototype.updateBySource=function(){},t.prototype.setSource=function(c){this.source=c,this.updateBySource()},t.prototype.updateByData=function(){},t.prototype.setData=function(c){this.data=c,this.updateByData()};function n(c,h){t.call(this,c,h||"Uint")}e(n,t);function r(c){return c.length%2===1?"0"+c:c}n.prototype.updateBySource=function(){this.data="";for(var c=0;c<this.source.length;c++){var h=this.source[c].toString(16);this.data+=r(h)}},n.prototype.updateByData=function(){var c=this.data.length/2;this.source=new Uint8Array(c);for(var h=0;h<c;h++){var u=this.data.substr(h*2,2);this.source[h]=parseInt(u,16)}},n.prototype.getValue=function(){return parseInt(this.data,16)},n.prototype.setValue=function(c){this.setData(r(c.toString(16)))};function s(c,h){t.call(this,c,h||"Float")}e(s,t),s.prototype.getFloatArrayType=function(){return this.source&&this.source.length===4?Float32Array:Float64Array},s.prototype.updateBySource=function(){var c=this.source.reverse(),h=this.getFloatArrayType(),u=new h(c.buffer);this.data=u[0]},s.prototype.updateByData=function(){var c=this.getFloatArrayType(),h=new c([this.data]),u=new Uint8Array(h.buffer);this.source=u.reverse()},s.prototype.getValue=function(){return this.data},s.prototype.setValue=function(c){this.setData(c)};function a(c,h){t.call(this,c,h||"Container")}e(a,t),a.prototype.readByte=function(){return this.source[this.offset++]},a.prototype.readUint=function(){for(var c=this.readByte(),h=8-c.toString(2).length,u=c-(1<<7-h),d=0;d<h;d++)u*=256,u+=this.readByte();return u},a.prototype.updateBySource=function(){for(this.data=[],this.offset=0;this.offset<this.source.length;this.offset=u){var c=this.readUint(),h=this.readUint(),u=Math.min(this.offset+h,this.source.length),d=this.source.slice(this.offset,u),p=i[c]||{name:"Unknown",type:"Unknown"},f=t;switch(p.type){case"Container":f=a;break;case"Uint":f=n;break;case"Float":f=s;break}var g=new f(p.name,p.type);g.setSource(d),this.data.push({id:c,idHex:c.toString(16),data:g})}},a.prototype.writeUint=function(c,h){for(var u=1,d=128;c>=d&&u<8;u++,d*=128);if(!h)for(var p=d+c,f=u-1;f>=0;f--){var g=p%256;this.source[this.offset+f]=g,p=(p-g)/256}this.offset+=u},a.prototype.writeSections=function(c){this.offset=0;for(var h=0;h<this.data.length;h++){var u=this.data[h],d=u.data.source,p=d.length;this.writeUint(u.id,c),this.writeUint(p,c),c||this.source.set(d,this.offset),this.offset+=p}return this.offset},a.prototype.updateByData=function(){var c=this.writeSections("draft");this.source=new Uint8Array(c),this.writeSections()},a.prototype.getSectionById=function(c){for(var h=0;h<this.data.length;h++){var u=this.data[h];if(u.id===c)return u.data}return null};function o(c){a.call(this,"File","File"),this.setSource(c)}e(o,a),o.prototype.fixDuration=function(c,h){var u=h&&h.logger;u===void 0?u=function(m){console.log(m)}:u||(u=function(){});var d=this.getSectionById(139690087);if(!d)return u("[fix-webm-duration] Segment section is missing"),!1;var p=d.getSectionById(88713574);if(!p)return u("[fix-webm-duration] Info section is missing"),!1;var f=p.getSectionById(710577);if(!f)return u("[fix-webm-duration] TimecodeScale section is missing"),!1;var g=p.getSectionById(1161);if(g)if(g.getValue()<=0)u(`[fix-webm-duration] Duration section is present, but the value is ${g.getValue()}`),g.setValue(c);else return u(`[fix-webm-duration] Duration section is present, and the value is ${g.getValue()}`),!1;else u("[fix-webm-duration] Duration section is missing"),g=new s("Duration","Float"),g.setValue(c),p.data.push({id:1161,data:g});return f.setValue(1e6),p.updateByData(),d.updateByData(),this.updateByData(),!0},o.prototype.toBlob=function(c){return new Blob([this.source.buffer],{type:c||"video/webm"})};function l(c,h,u,d){if(typeof u=="object"&&(d=u,u=void 0),!u)return new Promise(function(f){l(c,h,f,d)});try{var p=new FileReader;p.onloadend=function(){try{var f=new o(new Uint8Array(p.result));f.fixDuration(h,d)&&(c=f.toBlob(c.type))}catch{}u(c)},p.readAsArrayBuffer(c)}catch{u(c)}}return l.default=l,l})});var sr=Math.PI*2,Mu=(i,e,t)=>Math.max(e,Math.min(t,i)),On=(i,e)=>[i[0]+e[0],i[1]+e[1],i[2]+e[2]],ti=(i,e)=>[i[0]-e[0],i[1]-e[1],i[2]-e[2]],Bt=(i,e)=>[i[0]*e,i[1]*e,i[2]*e],Su=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2],wu=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],ar=i=>Math.hypot(i[0],i[1],i[2]),ni=i=>{let e=ar(i)||1;return[i[0]/e,i[1]/e,i[2]/e]},ei=i=>i-Math.floor(i),mf=(i,e)=>ei(e-i),gf=(i,e)=>ei(e-i+.5)-.5;function vf(i){return e=>{e=Mu(e,0,1);let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[Math.max(0,t-1)],r=i[t],s=i[t+1],a=i[Math.min(i.length-1,t+2)],o=(e-r[0])/(s[0]-r[0]||1),l=(s[1]-n[1])/(s[0]-n[0]||1)*(s[0]-r[0]),c=(a[1]-r[1])/(a[0]-r[0]||1)*(s[0]-r[0]),h=o*o,u=h*o;return Math.max(0,(2*u-3*h+1)*r[1]+(u-2*h+o)*l+(-2*u+3*h)*s[1]+(u-h)*c)}}var rr=(i,e)=>Math.pow(Math.max(0,1-Math.pow(Math.abs(2*i-1),e)),1/e),un=[["BB-01","#f6ecd6","Cream","Creme"],["BB-02","#fdfcf7","Snow","Schnee"],["BB-03","#f8d66d","Butter","Butter"],["BB-04","#f1ad3a","Honey","Honig"],["BB-05","#f08c4a","Apricot","Aprikose"],["BB-06","#e2634f","Coral","Koralle"],["BB-07","#bd3f5f","Berry","Beere"],["BB-08","#f5b0bd","Blush","Ros\xE9"],["BB-09","#b39bd8","Lilac","Flieder"],["BB-10","#93c8e9","Sky","Himmel"],["BB-11","#3b74bd","Ocean","Ozean"],["BB-12","#a8dbb8","Mint","Minze"],["BB-13","#7aa882","Sage","Salbei"],["BB-14","#4c7a3f","Moss","Moos"],["BB-15","#cf9455","Caramel","Karamell"],["BB-16","#8a5a3c","Cocoa","Kakao"],["BB-17","#a9a6a1","Pebble","Kiesel"],["BB-18","#26222b","Ink","Tinte"]],ze=Object.fromEntries(un.map(i=>[i[2].toLowerCase(),i[1]])),hn={round:{H:8.4,r:i=>3.55*rr(i,2.3)*(1+.1*(.5-i))},egg:{H:9,r:i=>3.45*rr(i,2.1)*(1+.22*(.45-i))},tall:{H:10.2,r:i=>3.1*rr(i,2.9)*(1+.08*(.5-i))},wide:{H:7.8,r:i=>3.9*rr(i,2.5)*(1+.08*(.5-i))},ball:{H:7.2,r:i=>3.6*rr(i,2)},puff:{H:4.6,r:i=>2.35*rr(i,2.2),flat:.62},cone:{H:11,r:i=>4.5*Math.pow(Math.sin(Math.min(1,i/.1)*Math.PI/2),.7)*Math.pow(1-i,.92)},bag:{H:6.6,r:i=>4.3*Math.pow(Math.sin(Math.min(1,i/.13)*Math.PI/2),.6)*(1+.03*i),flat:.5,open:!0},berry:{H:6.8,r:i=>3.15*Math.pow(Math.sin(Math.PI*Math.pow(i,.72)),.75)*(.55+.55*i)}},Ce=(i,e,t=1,n=[0,0],r=[0,0])=>({L:i,prof:e,flat:t,bend:n,tip:r}),Ri={beak:{none:[],small:[{id:"beak",shape:{...Ce(1.5,[[0,.3],[1,.95]],.72),min:4},anchor:{h:.53,az:0,dir:[0,-.25,1],wide:[1,0,0],embed:.75},color:"apricot"}],pointy:[{id:"beak",shape:{...Ce(2.4,[[0,.2],[.5,.65],[1,1]],.65,[0,-.1],[0,-.3]),min:4},anchor:{h:.52,az:0,dir:[0,-.3,1],wide:[1,0,0],embed:.8},color:"apricot"}],snout:[{id:"snout",shape:{...Ce(1.5,[[0,.85],[.45,1.15],[1,1.22]],.78),min:6},anchor:{h:.44,az:0,dir:[0,-.12,1],wide:[1,0,0],embed:.95},color:"cream"}],muzzle:[{id:"snout",shape:{...Ce(2.3,[[0,.38],[.6,.9],[1,1.12]],.8,[0,-.1]),min:4},anchor:{h:.46,az:0,dir:[0,-.15,1],wide:[1,0,0],embed:.9},color:"snow"}],pignose:[{id:"snout",shape:{...Ce(.9,[[0,1],[1,1.05]],.72),min:6},anchor:{h:.47,az:0,dir:[0,-.05,1],wide:[1,0,0],embed:.55},color:"blush"}],nose:[{id:"nose",shape:{...Ce(.9,[[0,.4],[1,.62]],.7),min:4},anchor:{h:.5,az:0,dir:[0,-.1,1],wide:[1,0,0],embed:.6},color:"blush"}]},wings:{none:[],small:[{id:"wing",mirror:!0,shape:Ce(3.4,[[0,.3],[.55,1.35],[1,1.2]],.42),anchor:{h:.4,az:78,dir:[.55,-.8,.1],wide:[0,.1,1],embed:.95},color:"body"}],large:[{id:"wing",mirror:!0,shape:Ce(5,[[0,.3],[.5,1.75],[1,1.5]],.4,[.25,0]),anchor:{h:.52,az:80,dir:[.45,-.88,-.05],wide:[0,.15,1],embed:1},color:"body"}],points:[{id:"point",shape:Ce(3,[[0,.22],[1,1.25]],.55),anchor:{h:.97,az:0,dir:[0,1,0],wide:[1,0,0],embed:.55},color:"body"},{id:"ray",mirror:!0,shape:Ce(3,[[0,.22],[1,1.25]],.55),anchor:{h:.64,az:90,dir:[.95,.31,0],wide:[-.31,.95,0],embed:.55},color:"body"},{id:"leg",mirror:!0,shape:Ce(3,[[0,.22],[1,1.25]],.55),anchor:{h:.16,az:90,dir:[.59,-.81,0],wide:[.81,.59,0],embed:.55},color:"body"}],arms:[{id:"arm",mirror:!0,shape:Ce(2.6,[[0,.55],[.25,.78],[1,.8]],.9),anchor:{h:.36,az:58,dir:[.55,-.7,.45],wide:[0,0,1],embed:.7},color:"body"}]},feet:{none:[],nubs:[{id:"foot",mirror:!0,shape:Ce(1.9,[[0,.5],[.4,1],[1,.95]],.5),anchor:{h:.06,az:24,dir:[.12,-.2,1],wide:[1,0,0],embed:1},color:"apricot"}],paws:[{id:"paw",mirror:!0,shape:Ce(2.4,[[0,.55],[.35,1.15],[1,1.1]],.78),anchor:{h:.06,az:28,dir:[.1,-.25,1],wide:[1,0,0],embed:1},color:"body"}],trunk:[{id:"trunk",shape:{...Ce(1.7,[[0,1.05],[1,1.1]],1),min:6},anchor:{h:0,az:0,dir:[0,-1,0],wide:[1,0,0],embed:.3},color:"cocoa"}],claws:[{id:"claw",mirror:!0,shape:Ce(2.6,[[0,.45],[.3,.8],[1,.9]],.55),anchor:{h:.12,az:32,dir:[.2,-.85,.5],wide:[1,0,0],embed:.7},color:"ink"}]},tail:{none:[],tuft:[{id:"tail",shape:Ce(2.8,[[0,.3],[.6,1.05],[1,1.1]],.45),anchor:{h:.28,az:180,dir:[0,.5,-1],wide:[1,0,0],embed:.5},color:"body"}],double:[{id:"tail",mirror:!0,shape:Ce(2.4,[[0,.25],[.6,.95],[1,1.05]],.45),anchor:{h:.22,az:168,dir:[.4,.3,-1],wide:[1,0,0],embed:.8},color:"body"}],long:[{id:"tail",shape:Ce(7.5,[[0,.55],[.12,.72],[1,.78]],1,[0,-1.6],[0,2.4]),anchor:{h:.14,az:180,dir:[0,.35,-1],wide:[1,0,0],embed:.7},color:"body"}],fluffy:[{id:"tail",shape:Ce(6.2,[[0,.35],[.25,1.3],[.75,1.55],[1,1]],1,[0,-1.4],[0,1.8]),anchor:{h:.14,az:180,dir:[0,.3,-1],wide:[1,0,0],embed:.8},color:"body"}],wag:[{id:"tail",shape:Ce(3.4,[[0,.45],[1,.62]],1,[0,-.4],[0,.9]),anchor:{h:.24,az:180,dir:[0,.85,-.55],wide:[1,0,0],embed:.5},color:"body"}],curl:[{id:"tail",shape:Ce(2.4,[[0,.42],[1,.5]],1,[1.2,0],[1.4,.6]),anchor:{h:.3,az:180,dir:[0,.4,-1],wide:[1,0,0],embed:.4},color:"body"}],stub:[{id:"tail",shape:Ce(1.3,[[0,.7],[1,.85]],1),anchor:{h:.25,az:180,dir:[0,.2,-1],wide:[1,0,0],embed:.4},color:"body"}],pom:[{id:"pom",shape:Ce(2.4,[[0,.5],[.4,1.35],[1,.9]],1),anchor:{h:.26,az:180,dir:[0,.15,-1],wide:[1,0,0],embed:.35},color:"snow"}]},top:{none:[],sprout:[{id:"stem",shape:Ce(1.4,[[0,.62],[1,.62]],1),anchor:{h:1,az:0,dir:[0,1,0],wide:[1,0,0],embed:.6},color:"moss"},{id:"leaf",mirror:!0,shape:Ce(3,[[0,.25],[.5,1.25],[1,.55]],.3),anchor:{h:1,az:0,dir:[1,.45,0],wide:[0,0,1],embed:-.9},color:"sage"}],hanger:[{id:"cap",shape:{...Ce(1.3,[[0,.95],[1,1]],1),min:7},anchor:{h:1,az:0,dir:[0,1,0],wide:[1,0,0],embed:.45},color:"honey"},{id:"loop",shape:{...Ce(2,[[0,.42],[1,.42]],1,[3.4,0],[0,0]),min:4},anchor:{h:1,az:0,dir:[1,0,0],wide:[0,1,0],embed:0,shift:[-1,.75,0]},color:"honey"}],keyring:[{id:"stem",shape:Ce(1.2,[[0,.62],[1,.62]],1),anchor:{h:1,az:0,dir:[0,1,0],wide:[1,0,0],embed:.5},color:"moss"},{id:"leaf",mirror:!0,shape:Ce(2.2,[[0,.25],[.5,.95],[1,.6]],.3),anchor:{h:.93,az:50,dir:[.75,.2,.55],wide:[-.6,0,.8],embed:.3},color:"sage"},{id:"sepal",mirror:!0,shape:Ce(2,[[0,.25],[.5,.9],[1,.6]],.3),anchor:{h:.93,az:135,dir:[.7,.2,-.7],wide:[.7,0,.7],embed:.3},color:"sage"},{id:"loop",shape:{...Ce(2,[[0,.42],[1,.42]],1,[3.4,0],[0,0]),min:4},anchor:{h:1,az:0,dir:[1,0,0],wide:[0,1,0],embed:0,shift:[-1,.65,0]},color:"pebble"}],topstar:[{id:"star",shape:Ce(1.9,[[0,.22],[1,.95]],.55),anchor:{h:1,az:0,dir:[0,1,0],wide:[1,0,0],embed:-.2},color:"honey"},{id:"spike",mirror:!0,shape:Ce(1.6,[[0,.22],[1,.85]],.55),anchor:{h:1,az:0,dir:[.95,.25,0],wide:[-.25,.95,0],embed:-.9},color:"honey"}],handle:[{id:"handle",shape:{...Ce(7,[[0,.55],[1,.55]],1,[5.2,0],[0,0]),min:4},anchor:{h:1,az:0,dir:[1,0,0],wide:[0,1,0],embed:0,shift:[-3.5,-.25,0]},color:"body"}],strap:[{id:"handle",shape:{...Ce(7,[[0,.55],[1,.55]],1,[13,0],[0,0]),min:4},anchor:{h:1,az:0,dir:[1,0,0],wide:[0,1,0],embed:0,shift:[-3.5,-.25,0]},color:"cocoa"}],bow:[{id:"knot",shape:Ce(.9,[[0,.6],[1,.64]],1),anchor:{h:.9,az:0,dir:[0,.8,.8],wide:[1,0,0],embed:.3},color:"coral"},{id:"loop",mirror:!0,shape:Ce(2.2,[[0,.35],[.45,1.05],[1,.45]],.4),anchor:{h:.9,az:0,dir:[1,.55,.1],wide:[0,1,-.6],embed:0,shift:[.45,.55,1.9]},color:"coral"}]},ears:{none:[],tufts:[{id:"tuft",mirror:!0,shape:Ce(2.2,[[0,.25],[.55,.8],[1,1.05]],.55),anchor:{h:.88,az:30,dir:[.5,1,0],wide:[0,0,1],embed:.7},color:"body"}],cat:[{id:"ear",mirror:!0,shape:Ce(3.1,[[0,.25],[1,1.6]],.5),anchor:{h:.86,az:32,dir:[.42,1,.08],wide:[1,-.2,0],embed:.75},color:"body"}],bunny:[{id:"ear",mirror:!0,shape:Ce(6.4,[[0,.55],[.25,1.15],[.7,1.05],[1,.85]],.45,[0,-.5]),anchor:{h:.9,az:26,dir:[.28,1,-.05],wide:[1,.1,0],embed:.75},color:"body"}],dog:[{id:"ear",mirror:!0,shape:Ce(3.8,[[0,.62],[.35,1.2],[1,.9]],.36,[0,.5]),anchor:{h:.84,az:70,dir:[.5,-.85,.15],wide:[0,.1,1],embed:.55},color:"body"}],mouse:[{id:"ear",mirror:!0,shape:Ce(2.3,[[0,.9],[.4,1.95],[1,1.25]],.3),anchor:{h:.82,az:52,dir:[.9,.85,-.05],wide:[.7,-.7,0],embed:.55},color:"body"}],fox:[{id:"ear",mirror:!0,shape:Ce(3.6,[[0,.2],[1,1.45]],.5),anchor:{h:.86,az:30,dir:[.35,1,.05],wide:[1,-.2,0],embed:.75},color:"body"}],pig:[{id:"ear",mirror:!0,shape:Ce(2,[[0,.22],[1,1.15]],.45,[0,.3],[0,.9]),anchor:{h:.87,az:34,dir:[.4,1,.45],wide:[1,-.2,0],embed:.7},color:"body"}],round:[{id:"ear",mirror:!0,shape:Ce(1.8,[[0,.7],[.45,1.3],[1,1.1]],.5),anchor:{h:.86,az:36,dir:[.6,1,0],wide:[1,-.4,0],embed:.7},color:"body"}]}},Ci=["beak","wings","feet","tail","top","ears"],yf=["round","egg","tall","wide"],_f={beak:["none","small","pointy","nose","snout","muzzle","pignose"],wings:["none","small","large","arms"],feet:["none","nubs","paws","claws"],tail:["none","tuft","double","long","pom","fluffy","wag","curl","stub"],top:["none","sprout","bow"],ears:["none","tufts","cat","bunny","round","dog","mouse","fox","pig"]},kn=(i,e,t,n)=>({cat:"animal",body:i,color:e,parts:t,face:n,bodies:yf,slots:_f}),ss={beak:"none",wings:"none",feet:"none",tail:"none",top:"none",ears:"none"},Tu=["animal","bag","xmas","keychain"],Tt={chick:kn("round","butter",{beak:"small",wings:"small",feet:"nubs",tail:"tuft",top:"sprout",ears:"none"},"chick"),cat:kn("tall","pebble",{beak:"nose",wings:"arms",feet:"paws",tail:"long",top:"none",ears:"cat"},"cat"),bunny:kn("egg","snow",{beak:"nose",wings:"arms",feet:"paws",tail:"pom",top:"bow",ears:"bunny"},"bunny"),owl:kn("round","caramel",{beak:"small",wings:"large",feet:"claws",tail:"double",top:"none",ears:"tufts"},"owl"),dog:{...kn("egg","caramel",{beak:"snout",wings:"arms",feet:"paws",tail:"wag",top:"none",ears:"dog"},"dog"),slotColors:{ears:"cocoa"}},bear:kn("wide","cocoa",{beak:"snout",wings:"arms",feet:"paws",tail:"stub",top:"none",ears:"round"},"bear"),mouse:{...kn("egg","pebble",{beak:"nose",wings:"arms",feet:"nubs",tail:"long",top:"none",ears:"mouse"},"mouse"),slotColors:{ears:"blush",tail:"blush"}},fox:kn("egg","apricot",{beak:"muzzle",wings:"arms",feet:"paws",tail:"fluffy",top:"none",ears:"fox"},"fox"),pig:kn("wide","blush",{beak:"pignose",wings:"arms",feet:"paws",tail:"curl",top:"none",ears:"pig"},"pig"),bag:{cat:"bag",body:"bag",color:"sky",parts:{...ss,top:"handle"},face:null,decor:"bag",bodies:["bag"],slots:{top:["handle","strap","none"]},labels:{top:"slot_handle"}},bauble:{cat:"xmas",body:"ball",color:"berry",parts:{...ss,top:"hanger"},face:null,decor:"bauble",bodies:["ball"],slots:{top:["hanger","none"]},labels:{top:"slot_hanger"}},star:{cat:"xmas",body:"puff",color:"honey",parts:{...ss,wings:"points"},face:null,decor:null,bodies:["puff"],slots:{wings:["points"]},labels:{wings:"slot_points"}},tree:{cat:"xmas",body:"cone",color:"moss",parts:{...ss,top:"topstar",feet:"trunk"},face:null,decor:"tree",bodies:["cone"],slots:{top:["topstar","none"],feet:["trunk","none"]},labels:{top:"slot_topper",feet:"slot_trunk"}},berry:{cat:"keychain",body:"berry",color:"coral",parts:{...ss,top:"keyring"},face:null,decor:"berry",bodies:["berry"],slots:{top:["keyring","none"]},labels:{top:"slot_keyring"}}},Pi=Object.keys(Tt).filter(i=>Tt[i].cat==="animal");function xf(i){let t=[0];for(let r=1;r<=256;r++){let s=(r-1)/256*sr,a=r/256*sr;t.push(t[r-1]+Math.hypot(Math.cos(a)-Math.cos(s),i*(Math.sin(a)-Math.sin(s))))}let n=t[256];return{per:n,phi(r){let s=ei(r)*n,a=0,o=256;for(;o-a>1;){let c=a+o>>1;t[c]<s?a=c:o=c}let l=(s-t[a])/(t[o]-t[a]||1);return(a+l)/256*sr}}}function bf(i){let e=i.L,t=[i.tip[0],e,i.tip[1]],n=[i.bend[0],e*.5,i.bend[1]],r=[0,0,0];return{pt:o=>{let l=(1-o)*(1-o),c=2*(1-o)*o,h=o*o;return[l*t[0]+c*n[0]+h*r[0],l*t[1]+c*n[1]+h*r[1],l*t[2]+c*n[2]+h*r[2]]},tan:o=>ni([2*(1-o)*(n[0]-t[0])+2*o*(r[0]-n[0]),2*(1-o)*(n[1]-t[1])+2*o*(r[1]-n[1]),2*(1-o)*(n[2]-t[2])+2*o*(r[2]-n[2])])}}function xu(i,e,t){let n=new Set;for(let r=0;r<i;r++)n.add((Math.floor((r+.5)*e/i)+t)%e);return[...n].sort((r,s)=>r-s)}function bu(i){let{pt:e,tan:t,r:n,flat:r=1,minCount:s=6,closedEnd:a=!1,phase:o=0,startAtTip:l=!1}=i,c=xf(r),h=s*.8/c.per,u=400,d=[],p=[0];for(let E=0;E<=u;E++)d.push(E/u);for(let E=1;E<=u;E++){let I=ar(ti(e(d[E]),e(d[E-1]))),D=(n(d[E])-n(d[E-1]))*(1+r)/2;p.push(p[E-1]+Math.hypot(I,D))}let f=E=>{let I=1;for(;I<u&&p[I]<E;)I++;let D=(E-p[I-1])/(p[I]-p[I-1]||1);return d[I-1]+D/u},g=0;if(!l)for(;g<u&&n(d[g])<h*.92;)g++;let m=u;if(a)for(;m>g&&n(d[m])<h*.92;)m--;let v=p[g],_=p[m],y=Math.max(2,Math.round((_-v)/.84)+1),x=[],b=[];for(let E=0;E<y;E++){let I=v+(_-v)*E/(y-1),D=f(I),H=Math.max(s,Math.round(n(D)*c.per/.8));if(E>0){let N=b[E-1];H=Mu(H,Math.ceil(N/2),N*2)}b.push(H),x.push({s:D,a:I,count:H})}let M=null;x.forEach((E,I)=>{let D=E.count,H=[],N=[],G=null;if(I===0)for(let L=0;L<D;L++)H.push(ei(o+L/D)),N.push(0);else{let L=M.length,X=D-L;G=new Array(L).fill(1);let V=(I*5+2)%L;X>0&&xu(X,L,V).forEach(pe=>G[pe]=2),X<0&&xu(-X,L,V).forEach(pe=>G[pe]=0);for(let pe=0;pe<L;pe++){let K=M[pe],ee=M[(pe+1)%L],J=mf(K,ee)||1/L,ce=K+J/2;G[pe]===1&&(H.push(ei(ce)),N.push(pe+1)),G[pe]===2&&(H.push(ei(ce-J/4)),N.push(pe+1),H.push(ei(ce+J/4)),N.push(pe+1))}let se=0,ae=0;H.forEach((pe,K)=>{let ee=pe-K/D;se+=Math.cos(ee*sr),ae+=Math.sin(ee*sr)});let ue=Math.atan2(ae,se)/sr;H=H.map((pe,K)=>ei(pe+.7*gf(pe,ue+K/D)))}if(E.actions=G,E.gaps=N,E.us=H,I>0){let L=M.length;E.instr={from:L,d:D-L,inc:G.map((X,V)=>X===2?V+1:0).filter(Boolean),skip:G.map((X,V)=>X===0?V+1:0).filter(Boolean)}}else E.instr={start:D};M=H});let P=[1,0,0];return x.forEach((E,I)=>{let D=E.s,H=e(D),N=t(D),G=ti(P,Bt(N,Su(P,N)));ar(G)<.001&&(G=[0,0,1]),G=ni(G);let L=wu(G,N),X=E.count,V=Math.max(n(D),X*.8/c.per),se=.004,ae=(n(Math.min(1,D+se))-n(Math.max(0,D-se)))/(2*se),ue=ar(ti(e(Math.min(1,D+se)),e(Math.max(0,D-se))))/(2*se)||1,pe=ae/ue;E.beads=E.us.map((K,ee)=>{let J=c.phi(K),ce=Math.cos(J),oe=Math.sin(J),T=On(H,On(Bt(G,V*ce),Bt(L,V*r*oe))),w=ni(On(Bt(G,r*ce),Bt(L,oe))),O=ni(ti(w,Bt(N,pe))),B=ni(On(Bt(G,-oe),Bt(L,r*ce)));return{u:K,gap:E.gaps[ee],p:T,n:O,t:B}}),E.radius=V}),{rows:x,closedEnd:a}}function Mf(i,e){let t=ni(i),n=ti(e,Bt(t,Su(e,t)));ar(n)<.001&&(n=[1,0,0]),n=ni(n);let r=wu(n,t);return{X:n,Y:t,Z:r}}var nl=(i,e)=>On(On(Bt(i.X,e[0]),Bt(i.Y,e[1])),Bt(i.Z,e[2])),il=i=>[-i[0],i[1],i[2]];function la(i,e,t){let n=hn[i],r=n.H*e,s=n.r(e),a=t*Math.PI/180;return[s*Math.sin(a),r,s*Math.cos(a)*(n.flat||1)]}function Bn(i){let e=hn[i.body]||hn.round,t=[],n=bu({pt:a=>[0,e.H*a,0],tan:()=>[0,1,0],r:e.r,flat:e.flat||1,minCount:6,closedEnd:!e.open,phase:.75});t.push({id:"body",slot:"body",kind:"body",colorRole:"body",woven:n,world:n.rows.map(a=>a.beads.map(o=>({p:o.p,n:o.n,t:o.t}))),closedEnd:!e.open});for(let a of Ci){let o=i.parts[a]||"none",l=Ri[a]&&Ri[a][o]||[];for(let c of l){let h=c.shape,u=bf(h),d=vf(h.prof),p=h.min||5,f=bu({pt:u.pt,tan:u.tan,r:d,flat:h.flat,minCount:p,closedEnd:!1,phase:.25,startAtTip:!0}),g=c.anchor,m=la(i.body,g.h,g.az),v=Mf(g.dir,g.wide),_=g.shift?On([0,e.H*g.h,0],g.shift):ti(m,Bt(ni(g.dir),g.embed)),y=c.mirror?["R","L"]:[""];for(let x of y){let b=x==="L",M=f.rows.map(P=>P.beads.map(E=>{let I=On(_,nl(v,E.p)),D=nl(v,E.n),H=nl(v,E.t);return b&&(I=il(I),D=il(D),H=il(H)),{p:I,n:D,t:H}}));t.push({id:c.id+(x?"."+x:""),baseId:c.id,side:x,slot:a,variant:o,colorRole:c.color,woven:f,world:M,mirrorOf:b?c.id+".R":null})}}}let r=[1e9,1e9,1e9],s=[-1e9,-1e9,-1e9];return t.forEach(a=>a.world.forEach(o=>o.forEach(l=>{for(let c=0;c<3;c++)r[c]=Math.min(r[c],l.p[c]),s[c]=Math.max(s[c],l.p[c])}))),{pieces:t,min:r,max:s,center:Bt(On(r,s),.5),size:ti(s,r)}}var Vt=(i,e,t)=>i+"|"+e+"|"+t;function ca(i,e){let t=i.pieceColors||{};return t[e.id]?t[e.id]:e.colorRole==="body"?i.color:ze[e.colorRole]||i.color}function Sn(i,e,t,n){return i.paint&&i.paint[Vt(e.id,t,n)]||ca(i,e)}function as(i,e,t){let n=e.pieces[0],r={},s=(c,h,u,d,p)=>{let f=[];n.world.forEach((g,m)=>g.forEach((v,_)=>{(!p||p(v))&&f.push([ar(ti(v.p,c)),m,_])})),f.sort((g,m)=>g[0]-m[0]),f.slice(0,h).forEach(([g,m,v])=>{g<=u&&(r[Vt("body",m,v)]=d)})},a=(c,h)=>la(i.body,c,h);if(!t)return r;let o={chick:.6,cat:.62,bunny:.58,owl:.64,dog:.63,bear:.64,mouse:.6,fox:.64,pig:.66}[t]||.6,l={chick:24,cat:26,bunny:24,owl:27,dog:25,bear:24,mouse:24,fox:25,pig:27}[t]||24;if(t==="owl"){for(let c of[1,-1])s(a(o,c*l),9,1.5,ze.cream);s(a(.36,0),10,2,ze.cream)}t==="cat"&&s(a(.28,0),16,2.4,ze.cream),t==="fox"&&s(a(.3,0),18,2.6,ze.snow),t==="bear"&&s(a(.3,0),14,2.3,ze.caramel);for(let c of[1,-1])s(a(o,c*l),1,1,ze.ink);if(t!=="owl"&&t!=="pig"&&t!=="fox")for(let c of[1,-1])s(a(o-.12,c*(l+14)),2,1,ze.blush);return r}function os(i,e){let t=Tt[i],n={id:"d"+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36),name:e||i,figure:i,body:t.body,color:ze[t.color],parts:{...t.parts},pieceColors:{},paint:{},created:Date.now(),updated:Date.now()},r=Bn(n);if(n.paint=as(n,r,t.face),Object.assign(n.paint,ha(n,r,t.decor||t.face)),t.slotColors)for(let s of r.pieces)t.slotColors[s.slot]&&(n.pieceColors[s.id]=ze[t.slotColors[s.slot]]);return n}function Eu(i,e){let t=[];for(let n of e.pieces){if(n.side==="L")continue;let r=n.side==="R"?e.pieces.find(a=>a.id===n.baseId+".L"):null,s=!!r;r&&n.woven.rows.forEach((a,o)=>a.beads.forEach((l,c)=>{Sn(i,n,o,c)!==Sn(i,r,o,c)&&(s=!1)})),r&&s?t.push({piece:n,times:2,label:n.baseId}):(t.push({piece:n,times:1,label:n.baseId||n.id,side:n.side}),r&&t.push({piece:r,times:1,label:r.baseId,side:"L"}))}return t}function wn(i,e,t){return e.woven.rows[t].beads.map((n,r)=>Sn(i,e,t,r))}function sl(i,e){let t={};return e.pieces.forEach(n=>n.woven.rows.forEach((r,s)=>r.beads.forEach((a,o)=>{let l=Sn(i,n,s,o);t[l]=(t[l]||0)+1}))),Object.entries(t).sort((n,r)=>r[1]-n[1])}function al(i){let e=0;return i.pieces.forEach(t=>t.woven.rows.forEach(n=>e+=n.count)),e}function rl(i,e,t){let n=e.pieces[0],r=[],s=hn[i.body].H;return n.world.forEach((a,o)=>a.forEach((l,c)=>{let h=l.p[1]/s,u=Math.atan2(l.p[0],l.p[2])*180/Math.PI;t==="belly"&&h>.1&&h<.48&&Math.abs(u)<42&&r.push(Vt("body",o,c)),t==="face"&&h>.45&&h<.78&&Math.abs(u)<40&&r.push(Vt("body",o,c))})),r}var Sf={beak:"beak",wings:"wings",feet:"feet",tail:"tail",top:"top",ears:"ears"};function Au(i,e){let t=Tt[i.figure]?i.figure:"chick",n=os(t,e);if(i.body&&hn[i.body]&&(n.body=i.body),i.parts)for(let o of Ci)i.parts[o]&&Ri[o][i.parts[o]]&&(n.parts[o]=i.parts[o]);let r=i.colors||{};r.body&&(n.color=r.body);let s=Bn(n);n.paint={},r.face&&rl(n,s,"face").forEach(o=>n.paint[o]=r.face),r.belly&&rl(n,s,"belly").forEach(o=>n.paint[o]=r.belly);let a=as(n,s,Tt[t].face);for(let[o,l]of Object.entries(a))l===ze.ink?n.paint[o]=r.eyes||ze.ink:l===ze.blush?r.cheeks!==null&&(n.paint[o]=r.cheeks||ze.blush):!r.belly&&!r.face&&(n.paint[o]=l);for(let o of s.pieces){if(o.slot==="body")continue;let l=r[Sf[o.slot]];l&&(n.pieceColors[o.id]=l)}for(let[o,l]of Object.entries(ha(n,s,Tt[t].face)))!o.startsWith("body|")&&!(o.startsWith("tail|")&&r.tail&&r.tail!==r.body)&&(n.paint[o]=l);for(let o of Object.keys(n.paint))n.paint[o]===n.color&&delete n.paint[o];return n}function ha(i,e,t){let n={},r=(hn[i.body]||hn.round).H,s=e.pieces[0],a=o=>s.world.forEach((l,c)=>l.forEach((h,u)=>{let d=o(h.p[1]/r,c,u,l.length,h);d&&(n[Vt("body",c,u)]=d)}));return t==="bauble"&&a(o=>Math.abs(o-.5)<.055?ze.snow:Math.abs(o-.36)<.03||Math.abs(o-.64)<.03?ze.honey:null),t==="tree"&&a((o,l,c,h)=>l%2===1&&o>.12&&o<.85&&(c*7+l*3)%5===0?[ze.berry,ze.honey,ze.sky,ze.snow][(c+l)%4]:null),t==="berry"&&a((o,l,c)=>o>.12&&o<.86&&l%2===1&&(c+(l>>1))%4===0?ze.butter:null),t==="bag"&&a(o=>o>.66&&o<.76?ze.snow:o>.8?ze.ocean:null),t==="fox"&&e.pieces.filter(o=>o.slot==="tail").forEach(o=>o.woven.rows.forEach((l,c)=>{c<3&&l.beads.forEach((h,u)=>n[Vt(o.id,c,u)]=ze.snow)})),["dog","bear","fox"].includes(t)&&e.pieces.filter(o=>o.slot==="beak"&&o.id==="snout").forEach(o=>{{let l=o.world[0],c=l.map(u=>u.p[1]),h=c.reduce((u,d)=>u+d,0)/c.length;l.forEach((u,d)=>{u.p[1]>=h-.05&&(n[Vt(o.id,0,d)]=ze.ink)})}}),t==="pig"&&e.pieces.filter(o=>o.slot==="beak"&&o.id==="snout").forEach(o=>o.woven.rows[0].beads.forEach((l,c)=>n[Vt(o.id,0,c)]=c%2?ze.berry:ze.coral)),t==="mouse-off"&&e.pieces.filter(o=>o.slot==="ears").forEach(o=>o.woven.rows.forEach((l,c)=>{c<2&&l.beads.forEach((h,u)=>n[Vt(o.id,c,u)]=ze.blush)})),n}function Ru(i,e){let t=Tt[e];if(!t||t.cat!=="animal")return i;let n={color:i.color,slotColors:{}};for(let[c,h]of Object.entries(i.pieceColors||{})){let u=Object.keys(Ri).find(d=>Object.values(Ri[d]).some(p=>p.some(f=>c.split(".")[0]===f.id)));u&&(n.slotColors[u]=h)}let r=i.paint||{},s=Object.entries(r).filter(([c,h])=>c.startsWith("body|")&&h!==ze.ink&&h!==ze.blush);i.figure=e,i.body=t.body,i.parts={...t.parts},i.pieceColors={};let a=Bn(i);i.paint={};let o={};s.forEach(([,c])=>o[c]=(o[c]||0)+1);let l=Object.entries(o).sort((c,h)=>h[1]-c[1])[0];l&&l[1]>8&&rl(i,a,"belly").forEach(c=>i.paint[c]=l[0]),Object.assign(i.paint,as(i,a,t.face));for(let c of a.pieces)c.slot!=="body"&&n.slotColors[c.slot]&&(i.pieceColors[c.id]=n.slotColors[c.slot]);return i.updated=Date.now(),i}var Tf=0,Br=1,bo=2;var Bi=100,Ef=101,Af=102;var Rf=200,Cf=201,Pf=202,If=203,Gl=204,Wl=205,Lf=206,Uf=207,Df=208,Nf=209,kf=210,Of=211,Bf=212,Ff=213,zf=214,Hf=0,Vf=1,Gf=2,Wf=3,$f=4,Xf=5,jf=6,qf=7;var Bd=7;var Fd=300,Er=301,Ar=302,$l=303,Xl=304,Mo=306,jl=1e3,Ms=1001,ql=1002,$t=1003,Yf=1004;var ua=1005;var $n=1006,ol=1007;var Mr=1008;var ui=1009,zd=1010,Hd=1011,Ss=1012,gh=1013,Hi=1014,En=1015,ks=1016,vh=1017,yh=1018,Rr=1020,Vd=35902,Gd=1021,Wd=1022,en=1023,$d=1024,Xd=1025,ws=1026,Cr=1027,_h=1028,xh=1029,jd=1030,bh=1031;var Mh=1033,Va=33776,Ga=33777,Wa=33778,$a=33779,Yl=35840,Zl=35841,Kl=35842,Jl=35843,Ql=36196,ec=37492,tc=37496,nc=37808,ic=37809,rc=37810,sc=37811,ac=37812,oc=37813,lc=37814,cc=37815,hc=37816,uc=37817,dc=37818,pc=37819,fc=37820,mc=37821,Xa=36492,gc=36494,vc=36495,qd=36283,yc=36284,_c=36285,xc=36286;var qa=2300,bc=2301,ll=2302,Cu=2400,Pu=2401,Iu=2402;var br="",kt="srgb",Fr="srgb-linear",So="linear",Qe="srgb";var or=7680;var Zf=512,Kf=513,Jf=514,Qf=515,em=516,tm=517,nm=518,im=519,Lu=35044;var Uu="300 es",Pr=2e3,Ya=2001,di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ja=Math.PI/180,Mc=180/Math.PI;function zr(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(At[255&i]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]+"-"+At[255&e]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[63&t|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[255&n]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function rm(i,e){return(i%e+e)%e}function cl(i,e,t){return(1-t)*i+t*e}function ls(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],g=r[0],m=r[3],v=r[6],_=r[1],y=r[4],x=r[7],b=r[2],M=r[5],P=r[8];return s[0]=a*g+o*_+l*b,s[3]=a*m+o*y+l*M,s[6]=a*v+o*x+l*P,s[1]=c*g+h*_+u*b,s[4]=c*m+h*y+u*M,s[7]=c*v+h*x+u*P,s[2]=d*g+p*_+f*b,s[5]=d*m+p*y+f*M,s[8]=d*v+p*x+f*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+n*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(r*c-h*n)*g,e[2]=(o*n-r*a)*g,e[3]=d*g,e[4]=(h*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new Be;function Yd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sm(){let i=Za("canvas");return i.style.display="block",i}var Du={};function ys(i){i in Du||(Du[i]=!0,console.warn(i))}var Ze={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(i,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Qe&&(i.r=Xn(i.r),i.g=Xn(i.g),i.b=Xn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Qe&&(i.r=wr(i.r),i.g=wr(i.g),i.b=wr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===br?So:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Xn(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function wr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Nu=[.64,.33,.3,.6,.15,.06],ku=[.2126,.7152,.0722],Ou=[.3127,.329],Bu=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),lr;Ze.define({[Fr]:{primaries:Nu,whitePoint:Ou,transfer:So,toXYZ:Bu,fromXYZ:Fu,luminanceCoefficients:ku,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:Nu,whitePoint:Ou,transfer:Qe,toXYZ:Bu,fromXYZ:Fu,luminanceCoefficients:ku,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}});var Sc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{lr===void 0&&(lr=Za("canvas")),lr.width=e.width,lr.height=e.height;let n=lr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=lr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Za("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Xn(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Xn(t[n]/255)):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},am=0,Ka=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=zr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ul(r[a].image)):s.push(ul(r[a]))}else s=ul(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var om=0,zt=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=zr(),this.name="",this.source=new Ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jl:e.x=e.x-Math.floor(e.x);break;case Ms:e.x=e.x<0?0:1;break;case ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case jl:e.y=e.y-Math.floor(e.y);break;case Ms:e.y=e.y<0?0:1;break;case ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null,zt.DEFAULT_MAPPING=Fd,zt.DEFAULT_ANISOTROPY=1;var ct=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],g=l[2],m=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(p+1)/2,b=(v+1)/2,M=(h+d)/4,P=(u+g)/4,E=(f+m)/4;return y>x&&y>b?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=M/n,s=P/n):x>b?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=M/r,s=E/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=P/s,r=E/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wc=class extends di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new zt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ka(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends wc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ja=class extends zt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends zt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==f){let m=1-o,v=l*d+c*p+h*f+u*g,_=v>=0?1:-1,y=1-v*v;if(y>Number.EPSILON){let b=Math.sqrt(y),M=Math.atan2(b,v*_);m=Math.sin(m*M)/b,o=Math.sin(o*M)/b}let x=o*_;if(l=l*m+d*x,c=c*m+p*x,h=h*m+f*x,u=u*m+g*x,m===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new C,zu=new tn,gn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cs),pa.subVectors(this.max,cs),cr.subVectors(e.a,cs),hr.subVectors(e.b,cs),ur.subVectors(e.c,cs),ii.subVectors(hr,cr),ri.subVectors(ur,hr),Ii.subVectors(cr,ur);let t=[0,-ii.z,ii.y,0,-ri.z,ri.y,0,-Ii.z,Ii.y,ii.z,0,-ii.x,ri.z,0,-ri.x,Ii.z,0,-Ii.x,-ii.y,ii.x,0,-ri.y,ri.x,0,-Ii.y,Ii.x,0];return!!pl(t,cr,hr,ur,pa)&&(t=[1,0,0,0,1,0,0,0,1],!!pl(t,cr,hr,ur,pa)&&(fa.crossVectors(ii,ri),t=[fa.x,fa.y,fa.z],pl(t,cr,hr,ur,pa)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(dn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Fn=[new C,new C,new C,new C,new C,new C,new C,new C],dn=new C,da=new gn,cr=new C,hr=new C,ur=new C,ii=new C,ri=new C,Ii=new C,cs=new C,pa=new C,fa=new C,Li=new C;function pl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Li.fromArray(i,s);let o=r.x*Math.abs(Li.x)+r.y*Math.abs(Li.y)+r.z*Math.abs(Li.z),l=e.dot(Li),c=t.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var lm=new gn,hs=new C,fl=new C,vn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hs.subVectors(e,this.center);let t=hs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(hs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hs.copy(e.center).add(fl)),this.expandByPoint(hs.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new C,ml=new C,ma=new C,si=new C,gl=new C,ga=new C,vl=new C,Vi=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ml.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),si.copy(this.origin).sub(ml);let s=.5*e.distanceTo(t),a=-this.direction.dot(ma),o=si.dot(this.direction),l=-si.dot(ma),c=si.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ml).addScaledVector(ma,d),p}intersectSphere(e,t){zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),r=zn.dot(zn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,r,s){gl.subVectors(t,e),ga.subVectors(n,e),vl.crossVectors(gl,ga);let a,o=this.direction.dot(vl);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}si.subVectors(this.origin,e);let l=a*this.direction.dot(ga.crossVectors(si,ga));if(l<0)return null;let c=a*this.direction.dot(gl.cross(si));if(c<0||l+c>o)return null;let h=-a*si.dot(vl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class i{constructor(e,t,n,r,s,a,o,l,c,h,u,d,p,f,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,d,p,f,g,m)}set(e,t,n,r,s,a,o,l,c,h,u,d,p,f,g,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=r,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),s=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cm,e,hm)}lookAt(e,t,n){let r=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),ai.crossVectors(n,Gt),ai.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),ai.crossVectors(n,Gt)),ai.normalize(),va.crossVectors(Gt,ai),r[0]=ai.x,r[4]=va.x,r[8]=Gt.x,r[1]=ai.y,r[5]=va.y,r[9]=Gt.y,r[2]=ai.z,r[6]=va.z,r[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],g=n[6],m=n[10],v=n[14],_=n[3],y=n[7],x=n[11],b=n[15],M=r[0],P=r[4],E=r[8],I=r[12],D=r[1],H=r[5],N=r[9],G=r[13],L=r[2],X=r[6],V=r[10],se=r[14],ae=r[3],ue=r[7],pe=r[11],K=r[15];return s[0]=a*M+o*D+l*L+c*ae,s[4]=a*P+o*H+l*X+c*ue,s[8]=a*E+o*N+l*V+c*pe,s[12]=a*I+o*G+l*se+c*K,s[1]=h*M+u*D+d*L+p*ae,s[5]=h*P+u*H+d*X+p*ue,s[9]=h*E+u*N+d*V+p*pe,s[13]=h*I+u*G+d*se+p*K,s[2]=f*M+g*D+m*L+v*ae,s[6]=f*P+g*H+m*X+v*ue,s[10]=f*E+g*N+m*V+v*pe,s[14]=f*I+g*G+m*se+v*K,s[3]=_*M+y*D+x*L+b*ae,s[7]=_*P+y*H+x*X+b*ue,s[11]=_*E+y*N+x*V+b*pe,s[15]=_*I+y*G+x*se+b*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],v=e[15],_=u*m*c-g*d*c+g*l*p-o*m*p-u*l*v+o*d*v,y=f*d*c-h*m*c-f*l*p+a*m*p+h*l*v-a*d*v,x=h*g*c-f*u*c+f*o*p-a*g*p-h*o*v+a*u*v,b=f*u*l-h*g*l-f*o*d+a*g*d+h*o*m-a*u*m,M=t*_+n*y+r*x+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/M;return e[0]=_*P,e[1]=(g*d*s-u*m*s-g*r*p+n*m*p+u*r*v-n*d*v)*P,e[2]=(o*m*s-g*l*s+g*r*c-n*m*c-o*r*v+n*l*v)*P,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*p-n*l*p)*P,e[4]=y*P,e[5]=(h*m*s-f*d*s+f*r*p-t*m*p-h*r*v+t*d*v)*P,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*v-t*l*v)*P,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*p+t*l*p)*P,e[8]=x*P,e[9]=(f*u*s-h*g*s-f*n*p+t*g*p+h*n*v-t*u*v)*P,e[10]=(a*g*s-f*o*s+f*n*c-t*g*c-a*n*v+t*o*v)*P,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*P,e[12]=b*P,e[13]=(h*g*r-f*u*r+f*n*d-t*g*d-h*n*m+t*u*m)*P,e[14]=(f*o*r-a*g*r-f*n*l+t*g*l+a*n*m-t*o*m)*P,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,g=a*h,m=a*u,v=o*u,_=l*c,y=l*h,x=l*u,b=n.x,M=n.y,P=n.z;return r[0]=(1-(g+v))*b,r[1]=(p+x)*b,r[2]=(f-y)*b,r[3]=0,r[4]=(p-x)*M,r[5]=(1-(d+v))*M,r[6]=(m+_)*M,r[7]=0,r[8]=(f+y)*P,r[9]=(m-_)*P,r[10]=(1-(d+g))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=dr.set(r[0],r[1],r[2]).length(),a=dr.set(r[4],r[5],r[6]).length(),o=dr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],pn.copy(this);let l=1/s,c=1/a,h=1/o;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=c,pn.elements[5]*=c,pn.elements[6]*=c,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,t.setFromRotationMatrix(pn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),p,f;if(o===Pr)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==Ya)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(a-s),d=(t+e)*c,p=(n+r)*h,f,g;if(o===Pr)f=(a+s)*u,g=-2*u;else{if(o!==Ya)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new C,pn=new Le,cm=new C(0,0,0),hm=new C(1,1,1),ai=new C,va=new C,Gt=new C,Hu=new Le,Vu=new tn,jt=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jt.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},um=0,Gu=new C,pr=new tn,Hn=new Le,ya=new C,us=new C,dm=new C,pm=new tn,Wu=new C(1,0,0),$u=new C(0,1,0),Xu=new C(0,0,1),ju={type:"added"},fm={type:"removed"},fr={type:"childadded",child:null},yl={type:"childremoved",child:null},Pt=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new jt,n=new tn,r=new C(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new Be}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Wu,e)}rotateY(e){return this.rotateOnAxis($u,e)}rotateZ(e){return this.rotateOnAxis(Xu,e)}translateOnAxis(e,t){return Gu.copy(e).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wu,e)}translateY(e){return this.translateOnAxis($u,e)}translateZ(e){return this.translateOnAxis(Xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(us,ya,this.up):Hn.lookAt(ya,us,this.up),this.quaternion.setFromRotationMatrix(Hn),r&&(Hn.extractRotation(r.matrixWorld),pr.setFromRotationMatrix(Hn),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ju),fr.child=e,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fm),yl.child=e,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ju),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,dm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Pt.DEFAULT_UP=new C(0,1,0),Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new C,Vn=new C,_l=new C,Gn=new C,mr=new C,gr=new C,qu=new C,xl=new C,bl=new C,Ml=new C,Sl=new ct,wl=new ct,Tl=new ct,ci=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fn.subVectors(e,t),r.cross(fn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){fn.subVectors(r,t),Vn.subVectors(n,t),_l.subVectors(e,t);let a=fn.dot(fn),o=fn.dot(Vn),l=fn.dot(_l),c=Vn.dot(Vn),h=Vn.dot(_l),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Gn)!==null&&Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Sl.setScalar(0),wl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(e,t),wl.fromBufferAttribute(e,n),Tl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Sl,s.x),a.addScaledVector(wl,s.y),a.addScaledVector(Tl,s.z),a}static isFrontFacing(e,t,n,r){return fn.subVectors(n,t),Vn.subVectors(e,t),fn.cross(Vn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),.5*fn.cross(Vn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;mr.subVectors(r,n),gr.subVectors(s,n),xl.subVectors(e,n);let l=mr.dot(xl),c=gr.dot(xl);if(l<=0&&c<=0)return t.copy(n);bl.subVectors(e,r);let h=mr.dot(bl),u=gr.dot(bl);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(mr,a);Ml.subVectors(e,s);let p=mr.dot(Ml),f=gr.dot(Ml);if(f>=0&&p<=f)return t.copy(s);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(gr,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return qu.subVectors(s,r),o=(u-h)/(u-h+(p-f)),t.copy(r).addScaledVector(qu,o);let v=1/(m+g+d);return a=g*v,o=d*v,t.copy(n).addScaledVector(mr,a).addScaledVector(gr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},_a={h:0,s:0,l:0};function El(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ze.workingColorSpace){if(e=rm(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=El(a,s,e+1/3),this.g=El(a,s,e),this.b=El(a,s,e-1/3)}return Ze.toWorkingColorSpace(this,r),this}setStyle(e,t=kt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=Zd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return Ze.fromWorkingColorSpace(Rt.copy(this),e),65536*Math.round(Et(255*Rt.r,0,255))+256*Math.round(Et(255*Rt.g,0,255))+Math.round(Et(255*Rt.b,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(Rt.copy(this),t);let n=Rt.r,r=Rt.g,s=Rt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=kt){Ze.fromWorkingColorSpace(Rt.copy(this),e);let t=Rt.r,n=Rt.g,r=Rt.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(_a);let n=cl(oi.h,_a.h,t),r=cl(oi.s,_a.s,t),s=cl(oi.l,_a.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new Ie;Ie.NAMES=Zd;var mm=0,qn=class extends di{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=zr(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Wl,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gl&&(n.blendSrc=this.blendSrc),this.blendDst!==Wl&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(n.stencilFail=this.stencilFail),this.stencilZFail!==or&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qt=class extends qn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hv=gm();function gm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var mt=new C,xa=new he,Xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lu,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ls(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ls(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ls(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ls(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ls(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),r=Ft(r,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lu&&(e.usage=this.usage),e}};var Qa=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var eo=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pe=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},vm=0,Qt=new Le,Al=new Pt,vr=new C,Wt=new gn,ds=new gn,bt=new C,et=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yd(e)?eo:Qa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Be().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return Al.lookAt(e),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Wt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new C,1/0);if(e){let n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(Wt.min,ds.min),Wt.expandByPoint(bt),bt.addVectors(Wt.max,ds.max),Wt.expandByPoint(bt)):(Wt.expandByPoint(ds.min),Wt.expandByPoint(ds.max))}Wt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)bt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(bt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bt.fromBufferAttribute(o,c),l&&(vr.fromBufferAttribute(e,c),bt.add(vr)),r=Math.max(r,n.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new C,l[E]=new C;let c=new C,h=new C,u=new C,d=new he,p=new he,f=new he,g=new C,m=new C;function v(E,I,D){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,D),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,I),f.fromBufferAttribute(s,D),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let H=1/(p.x*f.y-f.x*p.y);isFinite(H)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(H),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(H),o[E].add(g),o[I].add(g),o[D].add(g),l[E].add(m),l[I].add(m),l[D].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,I=_.length;E<I;++E){let D=_[E],H=D.start;for(let N=H,G=H+D.count;N<G;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new C,x=new C,b=new C,M=new C;function P(E){b.fromBufferAttribute(r,E),M.copy(b);let I=o[E];y.copy(I),y.sub(b.multiplyScalar(b.dot(I))).normalize(),x.crossVectors(M,I);let D=x.dot(l[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,D)}for(let E=0,I=_.length;E<I;++E){let D=_[E],H=D.start;for(let N=H,G=H+D.count;N<G;N+=3)P(e.getX(N+0)),P(e.getX(N+1)),P(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new C,s=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let v=0;v<h;v++)d[f++]=c[p++]}return new Xt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yu=new Le,Ui=new Vi,ba=new vn,Zu=new C,Ma=new C,Sa=new C,wa=new C,Rl=new C,Ta=new C,Ku=new C,Ea=new C,Ke=class extends Pt{constructor(e=new et,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ta.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Rl.fromBufferAttribute(u,e),a?Ta.addScaledVector(Rl,h):Ta.addScaledVector(Rl.sub(t),h))}t.add(Ta)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),Ui.copy(e.ray).recast(e.near),ba.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(ba,Zu)===null||Ui.origin.distanceToSquared(Zu)>(e.far-e.near)**2))return;Yu.copy(s).invert(),Ui.copy(e.ray).applyMatrix4(Yu),n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Ui)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=a[m.materialIndex];for(let _=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));_<y;_+=3)r=Aa(this,v,e,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)r=Aa(this,a,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=a[m.materialIndex];for(let _=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));_<y;_+=3)r=Aa(this,v,e,n,c,h,u,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)r=Aa(this,a,e,n,c,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function Aa(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Ma),i.getVertexPosition(l,Sa),i.getVertexPosition(c,wa);let h=(function(u,d,p,f,g,m,v,_){let y;if(y=d.side===1?f.intersectTriangle(v,m,g,!0,_):f.intersectTriangle(g,m,v,d.side===0,_),y===null)return null;Ea.copy(_),Ea.applyMatrix4(u.matrixWorld);let x=p.ray.origin.distanceTo(Ea);return x<p.near||x>p.far?null:{distance:x,point:Ea.clone(),object:u}})(i,e,t,n,Ma,Sa,wa,Ku);if(h){let u=new C;ci.getBarycoord(Ku,Ma,Sa,wa,u),r&&(h.uv=ci.getInterpolatedAttribute(r,o,l,c,u,new he)),s&&(h.uv1=ci.getInterpolatedAttribute(s,o,l,c,u,new he)),a&&(h.normal=ci.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};ci.getNormal(Ma,Sa,wa,d.normal),h.face=d,h.barycoord=u}return h}var Ir=class i extends et{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(g,m,v,_,y,x,b,M,P,E,I){let D=x/P,H=b/E,N=x/2,G=b/2,L=M/2,X=P+1,V=E+1,se=0,ae=0,ue=new C;for(let pe=0;pe<V;pe++){let K=pe*H-G;for(let ee=0;ee<X;ee++){let J=ee*D-N;ue[g]=J*_,ue[m]=K*y,ue[v]=L,c.push(ue.x,ue.y,ue.z),ue[g]=0,ue[m]=0,ue[v]=M>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(ee/P),u.push(1-pe/E),se+=1}}for(let pe=0;pe<E;pe++)for(let K=0;K<P;K++){let ee=d+K+X*pe,J=d+K+X*(pe+1),ce=d+(K+1)+X*(pe+1),oe=d+(K+1)+X*pe;l.push(ee,J,oe),l.push(J,ce,oe),ae+=6}o.addGroup(p,ae,I),p+=ae,d+=se}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,r,a,2),f("x","z","y",1,-1,e,n,-t,r,a,3),f("x","y","z",1,-1,e,t,n,r,s,4),f("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Nt(i){let e={};for(let t=0;t<i.length;t++){let n=Lr(i[t]);for(let r in n)e[r]=n[r]}return e}function Kd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var ym={clone:Lr,merge:Nt},An=class extends qn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Es=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Pr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},li=new C,Ju=new he,Qu=new he,Ot=class extends Es{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Mc*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ja*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Mc*Math.atan(Math.tan(.5*ja*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,Ju,Qu),t.subVectors(Qu,Ju)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ja*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yr=-90,Ec=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(yr,1,e,t);r.layers=this.layers,this.add(r);let s=new Ot(yr,1,e,t);s.layers=this.layers,this.add(s);let a=new Ot(yr,1,e,t);a.layers=this.layers,this.add(a);let o=new Ot(yr,1,e,t);o.layers=this.layers,this.add(o);let l=new Ot(yr,1,e,t);l.layers=this.layers,this.add(l);let c=new Ot(yr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Pr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Ya)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},to=class extends zt{constructor(e,t,n,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Er,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ac=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new to(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ir(5,5,5),s=new An({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Ke(r,s),o=t.minFilter;return t.minFilter===Mr&&(t.minFilter=$n),new Ec(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Cl=new C,_m=new C,xm=new Be,Wn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Cl.subVectors(n,t).cross(_m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Cl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xm.getNormalMatrix(e),r=this.coplanarPoint(Cl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new vn,Ra=new C,Ur=class{constructor(e=new Wn,t=new Wn,n=new Wn,r=new Wn,s=new Wn,a=new Wn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],f=r[9],g=r[10],m=r[11],v=r[12],_=r[13],y=r[14],x=r[15];if(n[0].setComponents(l-s,d-c,m-p,x-v).normalize(),n[1].setComponents(l+s,d+c,m+p,x+v).normalize(),n[2].setComponents(l+a,d+h,m+f,x+_).normalize(),n[3].setComponents(l-a,d-h,m-f,x-_).normalize(),n[4].setComponents(l-o,d-u,m-g,x-y).normalize(),t===Pr)n[5].setComponents(l+o,d+u,m+g,x+y).normalize();else{if(t!==Ya)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,g,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ra.x=r.normal.x>0?e.max.x:e.min.x,Ra.y=r.normal.y>0?e.max.y:e.min.y,Ra.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function bm(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var pi=class i extends et{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let _=v*d-a;for(let y=0;y<c;y++){let x=y*u-s;f.push(x,-_,0),g.push(0,0,1),m.push(y/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let _=0;_<o;_++){let y=_+c*v,x=_+c*(v+1),b=_+1+c*(v+1),M=_+1+c*v;p.push(y,x,M),p.push(x,b,M)}this.setIndex(p),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(g,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},He={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},me={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Tn={basic:{uniforms:Nt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Nt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ie(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Nt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Nt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Nt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ie(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Nt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Nt([me.points,me.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Nt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Nt([me.common,me.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Nt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Nt([me.sprite,me.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Nt([me.common,me.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Nt([me.lights,me.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Tn.physical={uniforms:Nt([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Ca={r:0,b:0,g:0},Ni=new jt,Mm=new Le;function Sm(i,e,t,n,r,s,a){let o=new Ie(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function g(m,v){m.getRGB(Ca,Kd(i)),n.buffers.color.setClear(Ca.r,Ca.g,Ca.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let v=!1,_=f(m);_===null?g(o,h):_&&_.isColor&&(g(_,1),v=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(m,v){let _=f(v);_&&(_.isCubeTexture||_.mapping===Mo)?(c===void 0&&(c=new Ke(new Ir(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Lr(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,x,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Ni.copy(v.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(Ni)),c.material.toneMapped=Ze.getTransfer(_.colorSpace)!==Qe,u===_&&d===_.version&&p===i.toneMapping||(c.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ke(new pi(2,2),new An({name:"BackgroundMaterial",uniforms:Lr(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(_.colorSpace)!==Qe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),u===_&&d===_.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function wm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(v){return i.bindVertexArray(v)}function l(v){return i.deleteVertexArray(v)}function c(v){let _=[],y=[],x=[];for(let b=0;b<t;b++)_[b]=0,y[b]=0,x[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:y,attributeDivisors:x,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let _=0,y=v.length;_<y;_++)v[_]=0}function u(v){d(v,0)}function d(v,_){let y=s.newAttributes,x=s.enabledAttributes,b=s.attributeDivisors;y[v]=1,x[v]===0&&(i.enableVertexAttribArray(v),x[v]=1),b[v]!==_&&(i.vertexAttribDivisor(v,_),b[v]=_)}function p(){let v=s.newAttributes,_=s.enabledAttributes;for(let y=0,x=_.length;y<x;y++)_[y]!==v[y]&&(i.disableVertexAttribArray(y),_[y]=0)}function f(v,_,y,x,b,M,P){P===!0?i.vertexAttribIPointer(v,_,y,b,M):i.vertexAttribPointer(v,_,y,x,b,M)}function g(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(v,_,y,x,b){let M=!1,P=(function(E,I,D){let H=D.wireframe===!0,N=n[E.id];N===void 0&&(N={},n[E.id]=N);let G=N[I.id];G===void 0&&(G={},N[I.id]=G);let L=G[H];return L===void 0&&(L=c(i.createVertexArray()),G[H]=L),L})(x,y,_);s!==P&&(s=P,o(s.object)),M=(function(E,I,D,H){let N=s.attributes,G=I.attributes,L=0,X=D.getAttributes();for(let V in X)if(X[V].location>=0){let se=N[V],ae=G[V];if(ae===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(ae=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(ae=E.instanceColor)),se===void 0||se.attribute!==ae||ae&&se.data!==ae.data)return!0;L++}return s.attributesNum!==L||s.index!==H})(v,x,y,b),M&&(function(E,I,D,H){let N={},G=I.attributes,L=0,X=D.getAttributes();for(let V in X)if(X[V].location>=0){let se=G[V];se===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(se=E.instanceColor));let ae={};ae.attribute=se,se&&se.data&&(ae.data=se.data),N[V]=ae,L++}s.attributes=N,s.attributesNum=L,s.index=H})(v,x,y,b),b!==null&&e.update(b,i.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(E,I,D,H){h();let N=H.attributes,G=D.getAttributes(),L=I.defaultAttributeValues;for(let X in G){let V=G[X];if(V.location>=0){let se=N[X];if(se===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(se=E.instanceColor)),se!==void 0){let ae=se.normalized,ue=se.itemSize,pe=e.get(se);if(pe===void 0)continue;let K=pe.buffer,ee=pe.type,J=pe.bytesPerElement,ce=ee===i.INT||ee===i.UNSIGNED_INT||se.gpuType===gh;if(se.isInterleavedBufferAttribute){let oe=se.data,T=oe.stride,w=se.offset;if(oe.isInstancedInterleavedBuffer){for(let O=0;O<V.locationSize;O++)d(V.location+O,oe.meshPerAttribute);E.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let O=0;O<V.locationSize;O++)u(V.location+O);i.bindBuffer(i.ARRAY_BUFFER,K);for(let O=0;O<V.locationSize;O++)f(V.location+O,ue/V.locationSize,ee,ae,T*J,(w+ue/V.locationSize*O)*J,ce)}else{if(se.isInstancedBufferAttribute){for(let oe=0;oe<V.locationSize;oe++)d(V.location+oe,se.meshPerAttribute);E.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let oe=0;oe<V.locationSize;oe++)u(V.location+oe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let oe=0;oe<V.locationSize;oe++)f(V.location+oe,ue/V.locationSize,ee,ae,ue*J,ue/V.locationSize*oe*J,ce)}}else if(L!==void 0){let ae=L[X];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(V.location,ae);break;case 3:i.vertexAttrib3fv(V.location,ae);break;case 4:i.vertexAttrib4fv(V.location,ae);break;default:i.vertexAttrib1fv(V.location,ae)}}}}p()})(v,_,y,x),b!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in n){let _=n[v];for(let y in _){let x=_[y];for(let b in x)l(x[b].object),delete x[b];delete _[y]}delete n[v]}},releaseStatesOfGeometry:function(v){if(n[v.id]===void 0)return;let _=n[v.id];for(let y in _){let x=_[y];for(let b in x)l(x[b].object),delete x[b];delete _[y]}delete n[v.id]},releaseStatesOfProgram:function(v){for(let _ in n){let y=n[_];if(y[v.id]===void 0)continue;let x=y[v.id];for(let b in x)l(x[b].object),delete x[b];delete y[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Tm(i,e,t){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function Em(i,e,t,n){let r;function s(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===en||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==ui&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==En&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function Am(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Wn,o=new Be,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=d+4*f,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=d;_!==f;++_,y+=4)a.copy(h[_]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!r||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=s?0:n,_=4*v,y=m.clippingState||null;l.value=y,y=c(p,u,_,d);for(let x=0;x!==_;++x)y[x]=t[x];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function Rm(i){let e=new WeakMap;function t(r,s){return s===$l?r.mapping=Er:s===Xl&&(r.mapping=Ar),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===$l||s===Xl){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Ac(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var no=class extends Es{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ed=[.125,.215,.35,.446,.526,.582],ps=20,Pl=new no,td=new Ie,Il=null,Ll=0,Ul=0,Dl=!1,Oi=(1+Math.sqrt(5))/2,_r=1/Oi,nd=[new C(-Oi,_r,0),new C(Oi,_r,0),new C(-_r,0,Oi),new C(_r,0,Oi),new C(0,Oi,-_r),new C(0,Oi,_r),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Dr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Il=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Il,Ll,Ul),this._renderer.xr.enabled=Dl,e.scissorTest=!1,Pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Er||e.mapping===Ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Il=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:ks,format:en,colorSpace:Fr,depthBuffer:!1},r=id(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=id(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+ed.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=ed[d-a+4-1]:d===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,v=1+g,_=[m,m,v,m,v,v,m,m,v,v,m,v],y=6,x=6,b=3,M=2,P=1,E=new Float32Array(b*x*y),I=new Float32Array(M*x*y),D=new Float32Array(P*x*y);for(let N=0;N<y;N++){let G=N%3*2/3-1,L=N>2?0:-1,X=[G,L,0,G+2/3,L,0,G+2/3,L+1,0,G,L,0,G+2/3,L+1,0,G,L+1,0];E.set(X,b*x*N),I.set(_,M*x*N);let V=[N,N,N,N,N,N];D.set(V,P*x*N)}let H=new et;H.setAttribute("position",new Xt(E,b)),H.setAttribute("uv",new Xt(I,M)),H.setAttribute("faceIndex",new Xt(D,P)),o.push(H),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(ps),h=new C(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,Pl)}_sceneToCubeUV(e,t,n,r){let s=new Ot(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(td),l.toneMapping=0,l.autoClear=!1;let u=new qt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Ke(new Ir,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(td),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(s.up.set(0,a[g],0),s.lookAt(o[g],0,0)):m===1?(s.up.set(0,0,a[g]),s.lookAt(0,o[g],0)):(s.up.set(0,a[g],0),s.lookAt(0,0,o[g]));let v=this._cubeSize;Pa(r,m*v,g>2?v:0,v,v),l.setRenderTarget(r),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Er||e.mapping===Ar;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ke(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Pa(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Pl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=nd[(r-s-1)%nd.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ke(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):ps;g>ps&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let x=0;x<ps;++x){let b=x/f,M=Math.exp(-b*b/2);m.push(M),x===0?v+=M:x<g&&(v+=2*M)}for(let x=0;x<m.length;x++)m[x]=m[x]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;let y=this._sizeLods[r];Pa(t,3*y*(r>_-4?r-_+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,Pl)}};function id(i,e,t){let n=new jn(i,e,t);return n.texture.mapping=Mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pa(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function rd(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function sd(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Sh(){return`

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
	`}function Cm(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===$l||s===Xl,o=s===Er||s===Ar;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Dr(i)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Dr(i)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",n),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Pm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ys("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Im(i,e,t,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,v=g.length;m<v;m+=3){let _=g[m+0],y=g[m+1],x=g[m+2];c.push(_,y,y,x,x,_)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let _=m+0,y=m+1,x=m+2;c.push(_,y,y,x,x,_)}}}let p=new(Yd(c)?eo:Qa)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Lm(i,e,t){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function Um(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Dm(i,e,t){let n=new WeakMap,r=new ct;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let E=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),f===!0&&(_=3);let y=a.attributes.position.count*_,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*x*4*h),M=new Ja(b,y,x,h);M.type=En,M.needsUpdate=!0;let P=4*_;for(let I=0;I<h;I++){let D=g[I],H=m[I],N=v[I],G=y*x*4*I;for(let L=0;L<D.count;L++){let X=L*P;d===!0&&(r.fromBufferAttribute(D,L),b[G+X+0]=r.x,b[G+X+1]=r.y,b[G+X+2]=r.z,b[G+X+3]=0),p===!0&&(r.fromBufferAttribute(H,L),b[G+X+4]=r.x,b[G+X+5]=r.y,b[G+X+6]=r.z,b[G+X+7]=0),f===!0&&(r.fromBufferAttribute(N,L),b[G+X+8]=r.x,b[G+X+9]=r.y,b[G+X+10]=r.z,b[G+X+11]=N.itemSize===4?r.w:1)}}u={count:h,texture:M,size:new he(y,x)},n.set(a,u),a.addEventListener("dispose",E)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function Nm(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var io=class extends zt{constructor(e,t,n,r,s,a,o,l,c,h=1026){if(h!==ws&&h!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ws&&(n=Hi),n===void 0&&h===Cr&&(n=Rr),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:$t,this.minFilter=l!==void 0?l:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qd=new zt,ad=new io(1,1),ep=new Ja,tp=new Tc,np=new to,od=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=od[r];if(s===void 0&&(s=new Float32Array(r),od[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wo(i,e){let t=ld[e];t===void 0&&(t=new Int32Array(e),ld[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function km(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Om(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),_t(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),_t(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),_t(t,e)}}function zm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_t(t,e)}else{if(yt(t,n))return;ud.set(n),i.uniformMatrix2fv(this.addr,!1,ud),_t(t,n)}}function Hm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_t(t,e)}else{if(yt(t,n))return;hd.set(n),i.uniformMatrix3fv(this.addr,!1,hd),_t(t,n)}}function Vm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_t(t,e)}else{if(yt(t,n))return;cd.set(n),i.uniformMatrix4fv(this.addr,!1,cd),_t(t,n)}}function Gm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),_t(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),_t(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),_t(t,e)}}function jm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),_t(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),_t(t,e)}}function Zm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),_t(t,e)}}function Km(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(ad.compareFunction=515,s=ad):s=Qd,t.setTexture2D(e||s,r)}function Jm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||tp,r)}function Qm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||np,r)}function eg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ep,r)}function tg(i,e){i.uniform1fv(this.addr,e)}function ng(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function ig(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function rg(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function sg(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ag(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function og(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lg(i,e){i.uniform1iv(this.addr,e)}function cg(i,e){i.uniform2iv(this.addr,e)}function hg(i,e){i.uniform3iv(this.addr,e)}function ug(i,e){i.uniform4iv(this.addr,e)}function dg(i,e){i.uniform1uiv(this.addr,e)}function pg(i,e){i.uniform2uiv(this.addr,e)}function fg(i,e){i.uniform3uiv(this.addr,e)}function mg(i,e){i.uniform4uiv(this.addr,e)}function gg(i,e,t){let n=this.cache,r=e.length,s=wo(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),_t(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Qd,s[a])}function vg(i,e,t){let n=this.cache,r=e.length,s=wo(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),_t(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||tp,s[a])}function yg(i,e,t){let n=this.cache,r=e.length,s=wo(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),_t(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||np,s[a])}function _g(i,e,t){let n=this.cache,r=e.length,s=wo(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),_t(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ep,s[a])}var Rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return km;case 35664:return Om;case 35665:return Bm;case 35666:return Fm;case 35674:return zm;case 35675:return Hm;case 35676:return Vm;case 5124:case 35670:return Gm;case 35667:case 35671:return Wm;case 35668:case 35672:return $m;case 35669:case 35673:return Xm;case 5125:return jm;case 36294:return qm;case 36295:return Ym;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return eg}})(t.type)}},Cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return tg;case 35664:return ng;case 35665:return ig;case 35666:return rg;case 35674:return sg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return pg;case 36295:return fg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return _g}})(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Nl=/(\w+)(\])?(\[|\.)?/g;function dd(i,e){i.seq.push(e),i.map[e.id]=e}function xg(i,e,t){let n=i.name,r=n.length;for(Nl.lastIndex=0;;){let s=Nl.exec(n),a=Nl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){dd(t,c===void 0?new Rc(o,i,e):new Cc(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new Pc(o),dd(t,h)),t=h}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);xg(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function pd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bg=0,fd=new Be;function md(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function Mg(i,e){let t=(function(n){Ze._getMatrix(fd,Ze.workingColorSpace,n);let r=`mat3( ${fd.elements.map((s=>s.toFixed(4)))} )`;switch(Ze.getTransfer(n)){case So:return[r,"LinearTransferOETF"];case Qe:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sg(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ia=new C;function wg(){return Ze.getLuminanceCoefficients(Ia),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ia.x.toFixed(4)}, ${Ia.y.toFixed(4)}, ${Ia.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fs(i){return i!==""}function gd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(i){return i.replace(Tg,Ag)}var Eg=new Map;function Ag(i,e){let t=He[e];if(t===void 0){let n=Eg.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Ic(t)}var Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(i){return i.replace(Rg,Cg)}function Cg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _d(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Pg(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(H){let N="SHADOWMAP_TYPE_BASIC";return H.shadowMapType===1?N="SHADOWMAP_TYPE_PCF":H.shadowMapType===2?N="SHADOWMAP_TYPE_PCF_SOFT":H.shadowMapType===3&&(N="SHADOWMAP_TYPE_VSM"),N})(t),c=(function(H){let N="ENVMAP_TYPE_CUBE";if(H.envMap)switch(H.envMapMode){case Er:case Ar:N="ENVMAP_TYPE_CUBE";break;case Mo:N="ENVMAP_TYPE_CUBE_UV"}return N})(t),h=(function(H){let N="ENVMAP_MODE_REFLECTION";return H.envMap&&H.envMapMode===Ar&&(N="ENVMAP_MODE_REFRACTION"),N})(t),u=(function(H){let N="ENVMAP_BLENDING_NONE";if(H.envMap)switch(H.combine){case 0:N="ENVMAP_BLENDING_MULTIPLY";break;case 1:N="ENVMAP_BLENDING_MIX";break;case 2:N="ENVMAP_BLENDING_ADD"}return N})(t),d=(function(H){let N=H.envMapCubeUVHeight;if(N===null)return null;let G=Math.log2(N)-2,L=1/N;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:L,maxMip:G}})(t),p=(function(H){return[H.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",H.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)})(t),f=(function(H){let N=[];for(let G in H){let L=H[G];L!==!1&&N.push("#define "+G+" "+L)}return N.join(`
`)})(s),g=r.createProgram(),m,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fs).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fs).join(`
`),v.length>0&&(v+=`
`)):(m=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),v=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?He.tonemapping_pars_fragment:"",t.toneMapping!==0?Sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Mg("linearToOutputTexel",t.outputColorSpace),wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fs).join(`
`)),a=Ic(a),a=gd(a,t),a=vd(a,t),o=Ic(o),o=gd(o,t),o=vd(o,t),a=yd(a),o=yd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===Uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=_+m+a,x=_+v+o,b=pd(r,r.VERTEX_SHADER,y),M=pd(r,r.FRAGMENT_SHADER,x);function P(H){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(g).trim(),G=r.getShaderInfoLog(b).trim(),L=r.getShaderInfoLog(M).trim(),X=!0,V=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,b,M);else{let se=md(r,b,"vertex"),ae=md(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+N+`
`+se+`
`+ae)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):G!==""&&L!==""||(V=!1);V&&(H.diagnostics={runnable:X,programLog:N,vertexShader:{log:G,prefix:m},fragmentShader:{log:L,prefix:v}})}r.deleteShader(b),r.deleteShader(M),E=new Tr(r,g),I=(function(N,G){let L={},X=N.getProgramParameter(G,N.ACTIVE_ATTRIBUTES);for(let V=0;V<X;V++){let se=N.getActiveAttrib(G,V),ae=se.name,ue=1;se.type===N.FLOAT_MAT2&&(ue=2),se.type===N.FLOAT_MAT3&&(ue=3),se.type===N.FLOAT_MAT4&&(ue=4),L[ae]={type:se.type,location:N.getAttribLocation(G,ae),locationSize:ue}}return L})(r,g)}let E,I;r.attachShader(g,b),r.attachShader(g,M),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g),this.getUniforms=function(){return E===void 0&&P(this),E},this.getAttributes=function(){return I===void 0&&P(this),I};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(g,37297)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=M,this}var Ig=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uc(e),t.set(e,n)),n}},Uc=class{constructor(e){this.id=Ig++,this.code=e,this.usedTimes=0}};function Lg(i,e,t,n,r,s,a){let o=new Ts,l=new Lc,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,_,y,x){let b=y.fog,M=x.geometry,P=m.isMeshStandardMaterial?y.environment:null,E=(m.isMeshStandardMaterial?t:e).get(m.envMap||P),I=E&&E.mapping===Mo?E.image.height:null,D=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let H=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,N=H!==void 0?H.length:0,G,L,X,V,se=0;if(M.morphAttributes.position!==void 0&&(se=1),M.morphAttributes.normal!==void 0&&(se=2),M.morphAttributes.color!==void 0&&(se=3),D){let ns=Tn[D];G=ns.vertexShader,L=ns.fragmentShader}else G=m.vertexShader,L=m.fragmentShader,l.update(m),X=l.getVertexShaderID(m),V=l.getFragmentShaderID(m);let ae=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),pe=x.isInstancedMesh===!0,K=x.isBatchedMesh===!0,ee=!!m.map,J=!!m.matcap,ce=!!E,oe=!!m.aoMap,T=!!m.lightMap,w=!!m.bumpMap,O=!!m.normalMap,B=!!m.displacementMap,U=!!m.emissiveMap,F=!!m.metalnessMap,A=!!m.roughnessMap,k=m.anisotropy>0,$=m.clearcoat>0,re=m.dispersion>0,W=m.iridescence>0,ne=m.sheen>0,te=m.transmission>0,le=k&&!!m.anisotropyMap,ye=$&&!!m.clearcoatMap,ve=$&&!!m.clearcoatNormalMap,Se=$&&!!m.clearcoatRoughnessMap,Ue=W&&!!m.iridescenceMap,Ye=W&&!!m.iridescenceThicknessMap,We=ne&&!!m.sheenColorMap,we=ne&&!!m.sheenRoughnessMap,Je=!!m.specularMap,rt=!!m.specularColorMap,ut=!!m.specularIntensityMap,be=te&&!!m.transmissionMap,Xe=te&&!!m.thicknessMap,nt=!!m.gradientMap,nr=!!m.alphaMap,sa=m.alphaTest>0,an=!!m.alphaHash,bn=!!m.extensions,wi=0;m.toneMapped&&(ae!==null&&ae.isXRRenderTarget!==!0||(wi=i.toneMapping));let j={shaderID:D,shaderType:m.type,shaderName:m.name,vertexShader:G,fragmentShader:L,defines:m.defines,customVertexShaderID:X,customFragmentShaderID:V,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:K,batchingColor:K&&x._colorsTexture!==null,instancing:pe,instancingColor:pe&&x.instanceColor!==null,instancingMorph:pe&&x.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Fr,alphaToCoverage:!!m.alphaToCoverage,map:ee,matcap:J,envMap:ce,envMapMode:ce&&E.mapping,envMapCubeUVHeight:I,aoMap:oe,lightMap:T,bumpMap:w,normalMap:O,displacementMap:d&&B,emissiveMap:U,normalMapObjectSpace:O&&m.normalMapType===1,normalMapTangentSpace:O&&m.normalMapType===0,metalnessMap:F,roughnessMap:A,anisotropy:k,anisotropyMap:le,clearcoat:$,clearcoatMap:ye,clearcoatNormalMap:ve,clearcoatRoughnessMap:Se,dispersion:re,iridescence:W,iridescenceMap:Ue,iridescenceThicknessMap:Ye,sheen:ne,sheenColorMap:We,sheenRoughnessMap:we,specularMap:Je,specularColorMap:rt,specularIntensityMap:ut,transmission:te,transmissionMap:be,thicknessMap:Xe,gradientMap:nt,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:nr,alphaTest:sa,alphaHash:an,combine:m.combine,mapUv:ee&&g(m.map.channel),aoMapUv:oe&&g(m.aoMap.channel),lightMapUv:T&&g(m.lightMap.channel),bumpMapUv:w&&g(m.bumpMap.channel),normalMapUv:O&&g(m.normalMap.channel),displacementMapUv:B&&g(m.displacementMap.channel),emissiveMapUv:U&&g(m.emissiveMap.channel),metalnessMapUv:F&&g(m.metalnessMap.channel),roughnessMapUv:A&&g(m.roughnessMap.channel),anisotropyMapUv:le&&g(m.anisotropyMap.channel),clearcoatMapUv:ye&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:ve&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:We&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:we&&g(m.sheenRoughnessMap.channel),specularMapUv:Je&&g(m.specularMap.channel),specularColorMapUv:rt&&g(m.specularColorMap.channel),specularIntensityMapUv:ut&&g(m.specularIntensityMap.channel),transmissionMapUv:be&&g(m.transmissionMap.channel),thicknessMapUv:Xe&&g(m.thicknessMap.channel),alphaMapUv:nr&&g(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(O||k),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!M.attributes.uv&&(ee||nr),fog:!!b,useFog:m.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ue,skinning:x.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:se,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:wi,decodeVideoTexture:ee&&m.map.isVideoTexture===!0&&Ze.getTransfer(m.map.colorSpace)===Qe,decodeVideoTextureEmissive:U&&m.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(m.emissiveMap.colorSpace)===Qe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:bn&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bn&&m.extensions.multiDraw===!0||K)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return j.vertexUv1s=c.has(1),j.vertexUv2s=c.has(2),j.vertexUv3s=c.has(3),c.clear(),j},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)v.push(_),v.push(m.defines[_]);return m.isRawShaderMaterial===!1&&((function(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)})(v,m),(function(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)})(v,m),v.push(i.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],_;if(v){let y=Tn[v];_=ym.clone(y.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,v){let _;for(let y=0,x=h.length;y<x;y++){let b=h[y];if(b.cacheKey===v){_=b,++_.usedTimes;break}}return _===void 0&&(_=new Pg(i,v,m,s),h.push(_)),_},releaseProgram:function(m){if(--m.usedTimes==0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Ug(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function Dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function xd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bd(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,l,c,h,u){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let l=i[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Dg),n.length>1&&n.sort(o||xd),r.length>1&&r.sort(o||xd)}}}function Ng(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new bd,i.set(e,[r])):t>=n.length?(r=new bd,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ie};break;case"SpotLight":t={position:new C,direction:new C,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new C,halfWidth:new C,halfHeight:new C}}return i[e.id]=t,t}}}var Og=0;function Bg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fg(i){let e=new kg,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new C);let r=new C,s=new Le,a=new Le;return{setup:function(o){let l=0,c=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,d=0,p=0,f=0,g=0,m=0,v=0,_=0,y=0,x=0,b=0;o.sort(Bg);for(let P=0,E=o.length;P<E;P++){let I=o[P],D=I.color,H=I.intensity,N=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)l+=D.r*H,c+=D.g*H,h+=D.b*H;else if(I.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(I.sh.coefficients[L],H);b++}else if(I.isDirectionalLight){let L=e.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,V=t.get(I);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.directionalShadow[u]=V,n.directionalShadowMap[u]=G,n.directionalShadowMatrix[u]=I.shadow.matrix,m++}n.directional[u]=L,u++}else if(I.isSpotLight){let L=e.get(I);L.position.setFromMatrixPosition(I.matrixWorld),L.color.copy(D).multiplyScalar(H),L.distance=N,L.coneCos=Math.cos(I.angle),L.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),L.decay=I.decay,n.spot[p]=L;let X=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,X.updateMatrices(I),I.castShadow&&x++),n.spotLightMatrix[p]=X.matrix,I.castShadow){let V=t.get(I);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.spotShadow[p]=V,n.spotShadowMap[p]=G,_++}p++}else if(I.isRectAreaLight){let L=e.get(I);L.color.copy(D).multiplyScalar(H),L.halfWidth.set(.5*I.width,0,0),L.halfHeight.set(0,.5*I.height,0),n.rectArea[f]=L,f++}else if(I.isPointLight){let L=e.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),L.distance=I.distance,L.decay=I.decay,I.castShadow){let X=I.shadow,V=t.get(I);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,n.pointShadow[d]=V,n.pointShadowMap[d]=G,n.pointShadowMatrix[d]=I.shadow.matrix,v++}n.point[d]=L,d++}else if(I.isHemisphereLight){let L=e.get(I);L.skyColor.copy(I.color).multiplyScalar(H),L.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[g]=L,g++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let M=n.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===p&&M.rectAreaLength===f&&M.hemiLength===g&&M.numDirectionalShadows===m&&M.numPointShadows===v&&M.numSpotShadows===_&&M.numSpotMaps===y&&M.numLightProbes===b||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=g,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+y-x,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=b,M.directionalLength=u,M.pointLength=d,M.spotLength=p,M.rectAreaLength=f,M.hemiLength=g,M.numDirectionalShadows=m,M.numPointShadows=v,M.numSpotShadows=_,M.numSpotMaps=y,M.numLightProbes=b,n.version=Og++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isDirectionalLight){let _=n.directional[c];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),c++}else if(v.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),u++}else if(v.isRectAreaLight){let _=n.rectArea[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(f),p++}}},state:n}}function Md(i){let e=new Fg(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function zg(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new Md(i),e.set(t,[s])):n>=r.length?(s=new Md(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}var Dc=class extends qn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends qn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hg(i,e,t){let n=new Ur,r=new he,s=new he,a=new ct,o=new Dc({depthPacking:3201}),l=new Nc,c={},h=t.maxTextureSize,u={[Tf]:1,[Br]:0,[bo]:2},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new et;f.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ke(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function _(M,P){let E=e.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new jn(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(P,null,E,d,g,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(P,null,E,p,g,null)}function y(M,P,E,I){let D=null,H=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(H!==void 0)D=H;else if(D=E.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let N=D.uuid,G=P.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let X=L[G];X===void 0&&(X=D.clone(),L[G]=X,P.addEventListener("dispose",b)),D=X}return D.visible=P.visible,D.wireframe=P.wireframe,D.side=I===3?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],D.alphaMap=P.alphaMap,D.alphaTest=P.alphaTest,D.map=P.map,D.clipShadows=P.clipShadows,D.clippingPlanes=P.clippingPlanes,D.clipIntersection=P.clipIntersection,D.displacementMap=P.displacementMap,D.displacementScale=P.displacementScale,D.displacementBias=P.displacementBias,D.wireframeLinewidth=P.wireframeLinewidth,D.linewidth=P.linewidth,E.isPointLight===!0&&D.isMeshDistanceMaterial===!0&&(i.properties.get(D).light=E),D}function x(M,P,E,I,D){if(M.visible===!1)return;if(M.layers.test(P.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===3)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let N=e.update(M),G=M.material;if(Array.isArray(G)){let L=N.groups;for(let X=0,V=L.length;X<V;X++){let se=L[X],ae=G[se.materialIndex];if(ae&&ae.visible){let ue=y(M,ae,I,D);M.onBeforeShadow(i,M,P,E,N,ue,se),i.renderBufferDirect(E,null,N,ue,M,se),M.onAfterShadow(i,M,P,E,N,ue,se)}}}else if(G.visible){let L=y(M,G,I,D);M.onBeforeShadow(i,M,P,E,N,L,null),i.renderBufferDirect(E,null,N,L,M,null),M.onAfterShadow(i,M,P,E,N,L,null)}}let H=M.children;for(let N=0,G=H.length;N<G;N++)x(H[N],P,E,I,D)}function b(M){M.target.removeEventListener("dispose",b);for(let P in c){let E=c[P],I=M.target.uuid;I in E&&(E[I].dispose(),delete E[I])}}this.render=function(M,P,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let I=i.getRenderTarget(),D=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),N=i.state;N.setBlending(0),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=v!==3&&this.type===3,L=v===3&&this.type!==3;for(let X=0,V=M.length;X<V;X++){let se=M[X],ae=se.shadow;if(ae===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(ae.autoUpdate===!1&&ae.needsUpdate===!1)continue;r.copy(ae.mapSize);let ue=ae.getFrameExtents();if(r.multiply(ue),s.copy(ae.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ue.x),r.x=s.x*ue.x,ae.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ue.y),r.y=s.y*ue.y,ae.mapSize.y=s.y)),ae.map===null||G===!0||L===!0){let K=this.type!==3?{minFilter:$t,magFilter:$t}:{};ae.map!==null&&ae.map.dispose(),ae.map=new jn(r.x,r.y,K),ae.map.texture.name=se.name+".shadowMap",ae.camera.updateProjectionMatrix()}i.setRenderTarget(ae.map),i.clear();let pe=ae.getViewportCount();for(let K=0;K<pe;K++){let ee=ae.getViewport(K);a.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),N.viewport(a),ae.updateMatrices(se,K),n=ae.getFrustum(),x(P,E,ae.camera,se,this.type)}ae.isPointLightShadow!==!0&&this.type===3&&_(ae,E),ae.needsUpdate=!1}v=this.type,m.needsUpdate=!1,i.setRenderTarget(I,D,H)}}var Vg={[Hf]:1,[Gf]:6,[$f]:7,[Wf]:5,[Vf]:0,[jf]:2,[qf]:4,[Xf]:3};function Gg(i,e){let t=new function(){let A=!1,k=new ct,$=null,re=new ct(0,0,0,0);return{setMask:function(W){$===W||A||(i.colorMask(W,W,W,W),$=W)},setLocked:function(W){A=W},setClear:function(W,ne,te,le,ye){ye===!0&&(W*=le,ne*=le,te*=le),k.set(W,ne,te,le),re.equals(k)===!1&&(i.clearColor(W,ne,te,le),re.copy(k))},reset:function(){A=!1,$=null,re.set(-1,0,0,0)}}},n=new function(){let A=!1,k=!1,$=null,re=null,W=null;return{setReversed:function(ne){if(k!==ne){let te=e.get("EXT_clip_control");k?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);let le=W;W=null,this.setClear(le)}k=ne},getReversed:function(){return k},setTest:function(ne){ne?ce(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(ne){$===ne||A||(i.depthMask(ne),$=ne)},setFunc:function(ne){if(k&&(ne=Vg[ne]),re!==ne){switch(ne){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}re=ne}},setLocked:function(ne){A=ne},setClear:function(ne){W!==ne&&(k&&(ne=1-ne),i.clearDepth(ne),W=ne)},reset:function(){A=!1,$=null,re=null,W=null,k=!1}}},r=new function(){let A=!1,k=null,$=null,re=null,W=null,ne=null,te=null,le=null,ye=null;return{setTest:function(ve){A||(ve?ce(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(ve){k===ve||A||(i.stencilMask(ve),k=ve)},setFunc:function(ve,Se,Ue){$===ve&&re===Se&&W===Ue||(i.stencilFunc(ve,Se,Ue),$=ve,re=Se,W=Ue)},setOp:function(ve,Se,Ue){ne===ve&&te===Se&&le===Ue||(i.stencilOp(ve,Se,Ue),ne=ve,te=Se,le=Ue)},setLocked:function(ve){A=ve},setClear:function(ve){ye!==ve&&(i.clearStencil(ve),ye=ve)},reset:function(){A=!1,k=null,$=null,re=null,W=null,ne=null,te=null,le=null,ye=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,v=null,_=null,y=null,x=new Ie(0,0,0),b=0,M=!1,P=null,E=null,I=null,D=null,H=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,L=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=L>=1):X.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=L>=2);let V=null,se={},ae=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),pe=new ct().fromArray(ae),K=new ct().fromArray(ue);function ee(A,k,$,re){let W=new Uint8Array(4),ne=i.createTexture();i.bindTexture(A,ne),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<$;te++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(k,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,W):i.texImage2D(k+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,W);return ne}let J={};function ce(A){o[A]!==!0&&(i.enable(A),o[A]=!0)}function oe(A){o[A]!==!1&&(i.disable(A),o[A]=!1)}J[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),ce(i.DEPTH_TEST),n.setFunc(3),B(!1),U(1),ce(i.CULL_FACE),O(0);let T={[Bi]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[Af]:i.FUNC_REVERSE_SUBTRACT};T[103]=i.MIN,T[104]=i.MAX;let w={[Rf]:i.ZERO,[Cf]:i.ONE,[Pf]:i.SRC_COLOR,[Gl]:i.SRC_ALPHA,[kf]:i.SRC_ALPHA_SATURATE,[Df]:i.DST_COLOR,[Lf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[Wl]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Uf]:i.ONE_MINUS_DST_ALPHA,[Of]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[Ff]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function O(A,k,$,re,W,ne,te,le,ye,ve){if(A!==0){if(d===!1&&(ce(i.BLEND),d=!0),A===5)W=W||k,ne=ne||$,te=te||re,k===f&&W===v||(i.blendEquationSeparate(T[k],T[W]),f=k,v=W),$===g&&re===m&&ne===_&&te===y||(i.blendFuncSeparate(w[$],w[re],w[ne],w[te]),g=$,m=re,_=ne,y=te),le.equals(x)!==!1&&ye===b||(i.blendColor(le.r,le.g,le.b,ye),x.copy(le),b=ye),p=A,M=!1;else if(A!==p||ve!==M){if(f===Bi&&v===Bi||(i.blendEquation(i.FUNC_ADD),f=Bi,v=Bi),ve)switch(A){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}else switch(A){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}g=null,m=null,_=null,y=null,x.set(0,0,0),b=0,p=A,M=ve}}else d===!0&&(oe(i.BLEND),d=!1)}function B(A){P!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),P=A)}function U(A){A!==0?(ce(i.CULL_FACE),A!==E&&(A===1?i.cullFace(i.BACK):A===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),E=A}function F(A,k,$){A?(ce(i.POLYGON_OFFSET_FILL),D===k&&H===$||(i.polygonOffset(k,$),D=k,H=$)):oe(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:ce,disable:oe,bindFramebuffer:function(A,k){return l[A]!==k&&(i.bindFramebuffer(A,k),l[A]=k,A===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=k),A===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=k),!0)},drawBuffers:function(A,k){let $=h,re=!1;if(A){$=c.get(k),$===void 0&&($=[],c.set(k,$));let W=A.textures;if($.length!==W.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,te=W.length;ne<te;ne++)$[ne]=i.COLOR_ATTACHMENT0+ne;$.length=W.length,re=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,re=!0);re&&i.drawBuffers($)},useProgram:function(A){return u!==A&&(i.useProgram(A),u=A,!0)},setBlending:O,setMaterial:function(A,k){A.side===2?oe(i.CULL_FACE):ce(i.CULL_FACE);let $=A.side===1;k&&($=!$),B($),A.blending===1&&A.transparent===!1?O(0):O(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),n.setFunc(A.depthFunc),n.setTest(A.depthTest),n.setMask(A.depthWrite),t.setMask(A.colorWrite);let re=A.stencilWrite;r.setTest(re),re&&(r.setMask(A.stencilWriteMask),r.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),r.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),F(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:B,setCullFace:U,setLineWidth:function(A){A!==I&&(G&&i.lineWidth(A),I=A)},setPolygonOffset:F,setScissorTest:function(A){A?ce(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)},activeTexture:function(A){A===void 0&&(A=i.TEXTURE0+N-1),V!==A&&(i.activeTexture(A),V=A)},bindTexture:function(A,k,$){$===void 0&&($=V===null?i.TEXTURE0+N-1:V);let re=se[$];re===void 0&&(re={type:void 0,texture:void 0},se[$]=re),re.type===A&&re.texture===k||(V!==$&&(i.activeTexture($),V=$),i.bindTexture(A,k||J[A]),re.type=A,re.texture=k)},unbindTexture:function(){let A=se[V];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},updateUBOMapping:function(A,k){let $=a.get(k);$===void 0&&($=new WeakMap,a.set(k,$));let re=$.get(A);re===void 0&&(re=i.getUniformBlockIndex(k,A.name),$.set(A,re))},uniformBlockBinding:function(A,k){let $=a.get(k).get(A);s.get(k)!==$&&(i.uniformBlockBinding(k,$,A.__bindingPointIndex),s.set(k,$))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},scissor:function(A){pe.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),pe.copy(A))},viewport:function(A){K.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),K.copy(A))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},V=null,se={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,v=null,_=null,y=null,x=new Ie(0,0,0),b=0,M=!1,P=null,E=null,I=null,D=null,H=null,pe.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function Sd(i,e,t,n){let r=(function(s){switch(s){case ui:case zd:return{byteLength:1,components:1};case Ss:case Hd:case ks:return{byteLength:2,components:1};case vh:case yh:return{byteLength:2,components:4};case Hi:case gh:case En:return{byteLength:4,components:1};case Vd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case Gd:case $d:return i*e;case Xd:return i*e*2;case _h:case xh:return i*e/r.components*r.byteLength;case jd:case bh:return i*e*2/r.components*r.byteLength;case Wd:return i*e*3/r.components*r.byteLength;case en:case Mh:return i*e*4/r.components*r.byteLength;case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wa:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:case Jl:return Math.max(i,16)*Math.max(e,8)/4;case Yl:case Kl:return Math.max(i,8)*Math.max(e,8)/2;case Ql:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xa:case gc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qd:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _c:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wg(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,w){return p?new OffscreenCanvas(T,w):Za("canvas")}function g(T,w,O){let B=1,U=oe(T);if((U.width>O||U.height>O)&&(B=O/Math.max(U.width,U.height)),B<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let F=Math.floor(B*U.width),A=Math.floor(B*U.height);u===void 0&&(u=f(F,A));let k=w?f(F,A):u;return k.width=F,k.height=A,k.getContext("2d").drawImage(T,0,0,F,A),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+F+"x"+A+")."),k}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),T}return T}function m(T){return T.generateMipmaps}function v(T){i.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,w,O,B,U=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let F=w;if(w===i.RED&&(O===i.FLOAT&&(F=i.R32F),O===i.HALF_FLOAT&&(F=i.R16F),O===i.UNSIGNED_BYTE&&(F=i.R8)),w===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(F=i.R8UI),O===i.UNSIGNED_SHORT&&(F=i.R16UI),O===i.UNSIGNED_INT&&(F=i.R32UI),O===i.BYTE&&(F=i.R8I),O===i.SHORT&&(F=i.R16I),O===i.INT&&(F=i.R32I)),w===i.RG&&(O===i.FLOAT&&(F=i.RG32F),O===i.HALF_FLOAT&&(F=i.RG16F),O===i.UNSIGNED_BYTE&&(F=i.RG8)),w===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(F=i.RG8UI),O===i.UNSIGNED_SHORT&&(F=i.RG16UI),O===i.UNSIGNED_INT&&(F=i.RG32UI),O===i.BYTE&&(F=i.RG8I),O===i.SHORT&&(F=i.RG16I),O===i.INT&&(F=i.RG32I)),w===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(F=i.RGB8UI),O===i.UNSIGNED_SHORT&&(F=i.RGB16UI),O===i.UNSIGNED_INT&&(F=i.RGB32UI),O===i.BYTE&&(F=i.RGB8I),O===i.SHORT&&(F=i.RGB16I),O===i.INT&&(F=i.RGB32I)),w===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),O===i.UNSIGNED_INT&&(F=i.RGBA32UI),O===i.BYTE&&(F=i.RGBA8I),O===i.SHORT&&(F=i.RGBA16I),O===i.INT&&(F=i.RGBA32I)),w===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),w===i.RGBA){let A=U?So:Ze.getTransfer(B);O===i.FLOAT&&(F=i.RGBA32F),O===i.HALF_FLOAT&&(F=i.RGBA16F),O===i.UNSIGNED_BYTE&&(F=A===Qe?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return F!==i.R16F&&F!==i.R32F&&F!==i.RG16F&&F!==i.RG32F&&F!==i.RGBA16F&&F!==i.RGBA32F||e.get("EXT_color_buffer_float"),F}function x(T,w){let O;return T?w===null||w===Hi||w===Rr?O=i.DEPTH24_STENCIL8:w===En?O=i.DEPTH32F_STENCIL8:w===Ss&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hi||w===Rr?O=i.DEPTH_COMPONENT24:w===En?O=i.DEPTH_COMPONENT32F:w===Ss&&(O=i.DEPTH_COMPONENT16),O}function b(T,w){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==$t&&T.minFilter!==$n?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function M(T){let w=T.target;w.removeEventListener("dispose",M),(function(O){let B=n.get(O);if(B.__webglInit===void 0)return;let U=O.source,F=d.get(U);if(F){let A=F[B.__cacheKey];A.usedTimes--,A.usedTimes===0&&E(O),Object.keys(F).length===0&&d.delete(U)}n.remove(O)})(w),w.isVideoTexture&&h.delete(w)}function P(T){let w=T.target;w.removeEventListener("dispose",P),(function(O){let B=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(B.__webglFramebuffer[F]))for(let A=0;A<B.__webglFramebuffer[F].length;A++)i.deleteFramebuffer(B.__webglFramebuffer[F][A]);else i.deleteFramebuffer(B.__webglFramebuffer[F]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[F])}else{if(Array.isArray(B.__webglFramebuffer))for(let F=0;F<B.__webglFramebuffer.length;F++)i.deleteFramebuffer(B.__webglFramebuffer[F]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let F=0;F<B.__webglColorRenderbuffer.length;F++)B.__webglColorRenderbuffer[F]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[F]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let U=O.textures;for(let F=0,A=U.length;F<A;F++){let k=n.get(U[F]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(U[F])}n.remove(O)})(w)}function E(T){let w=n.get(T);i.deleteTexture(w.__webglTexture);let O=T.source;delete d.get(O)[w.__cacheKey],a.memory.textures--}let I=0;function D(T,w){let O=n.get(T);if(T.isVideoTexture&&(function(B){let U=a.render.frame;h.get(B)!==U&&(h.set(B,U),B.update())})(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){let B=T.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(B.complete!==!1)return void V(O,T,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+w)}let H={[jl]:i.REPEAT,[Ms]:i.CLAMP_TO_EDGE,[ql]:i.MIRRORED_REPEAT},N={[$t]:i.NEAREST,[Yf]:i.NEAREST_MIPMAP_NEAREST,[ua]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[ol]:i.LINEAR_MIPMAP_NEAREST,[Mr]:i.LINEAR_MIPMAP_LINEAR},G={[Zf]:i.NEVER,[im]:i.ALWAYS,[Kf]:i.LESS,[Qf]:i.LEQUAL,[Jf]:i.EQUAL,[nm]:i.GEQUAL,[em]:i.GREATER,[tm]:i.NOTEQUAL};function L(T,w){if(w.type!==En||e.has("OES_texture_float_linear")!==!1||w.magFilter!==$n&&w.magFilter!==ol&&w.magFilter!==ua&&w.magFilter!==Mr&&w.minFilter!==$n&&w.minFilter!==ol&&w.minFilter!==ua&&w.minFilter!==Mr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,H[w.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,H[w.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,H[w.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,N[w.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,N[w.minFilter]),w.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,G[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$t||w.minFilter!==ua&&w.minFilter!==Mr||w.type===En&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function X(T,w){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",M));let B=w.source,U=d.get(B);U===void 0&&(U={},d.set(B,U));let F=(function(A){let k=[];return k.push(A.wrapS),k.push(A.wrapT),k.push(A.wrapR||0),k.push(A.magFilter),k.push(A.minFilter),k.push(A.anisotropy),k.push(A.internalFormat),k.push(A.format),k.push(A.type),k.push(A.generateMipmaps),k.push(A.premultiplyAlpha),k.push(A.flipY),k.push(A.unpackAlignment),k.push(A.colorSpace),k.join()})(w);if(F!==T.__cacheKey){U[F]===void 0&&(U[F]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),U[F].usedTimes++;let A=U[T.__cacheKey];A!==void 0&&(U[T.__cacheKey].usedTimes--,A.usedTimes===0&&E(w)),T.__cacheKey=F,T.__webglTexture=U[F].texture}return O}function V(T,w,O){let B=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(B=i.TEXTURE_3D);let U=X(T,w),F=w.source;t.bindTexture(B,T.__webglTexture,i.TEXTURE0+O);let A=n.get(F);if(F.version!==A.__version||U===!0){t.activeTexture(i.TEXTURE0+O);let k=Ze.getPrimaries(Ze.workingColorSpace),$=w.colorSpace===br?null:Ze.getPrimaries(w.colorSpace),re=w.colorSpace===br||k===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let W=g(w.image,!1,r.maxTextureSize);W=ce(w,W);let ne=s.convert(w.format,w.colorSpace),te=s.convert(w.type),le,ye=y(w.internalFormat,ne,te,w.colorSpace,w.isVideoTexture);L(B,w);let ve=w.mipmaps,Se=w.isVideoTexture!==!0,Ue=A.__version===void 0||U===!0,Ye=F.dataReady,We=b(w,W);if(w.isDepthTexture)ye=x(w.format===Cr,w.type),Ue&&(Se?t.texStorage2D(i.TEXTURE_2D,1,ye,W.width,W.height):t.texImage2D(i.TEXTURE_2D,0,ye,W.width,W.height,0,ne,te,null));else if(w.isDataTexture)if(ve.length>0){Se&&Ue&&t.texStorage2D(i.TEXTURE_2D,We,ye,ve[0].width,ve[0].height);for(let we=0,Je=ve.length;we<Je;we++)le=ve[we],Se?Ye&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,le.width,le.height,ne,te,le.data):t.texImage2D(i.TEXTURE_2D,we,ye,le.width,le.height,0,ne,te,le.data);w.generateMipmaps=!1}else Se?(Ue&&t.texStorage2D(i.TEXTURE_2D,We,ye,W.width,W.height),Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,W.width,W.height,ne,te,W.data)):t.texImage2D(i.TEXTURE_2D,0,ye,W.width,W.height,0,ne,te,W.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Se&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,ye,ve[0].width,ve[0].height,W.depth);for(let we=0,Je=ve.length;we<Je;we++)if(le=ve[we],w.format!==en)if(ne!==null)if(Se){if(Ye)if(w.layerUpdates.size>0){let rt=Sd(le.width,le.height,w.format,w.type);for(let ut of w.layerUpdates){let be=le.data.subarray(ut*rt/le.data.BYTES_PER_ELEMENT,(ut+1)*rt/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,ut,le.width,le.height,1,ne,be)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,le.width,le.height,W.depth,ne,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,ye,le.width,le.height,W.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,le.width,le.height,W.depth,ne,te,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,ye,le.width,le.height,W.depth,0,ne,te,le.data)}else{Se&&Ue&&t.texStorage2D(i.TEXTURE_2D,We,ye,ve[0].width,ve[0].height);for(let we=0,Je=ve.length;we<Je;we++)le=ve[we],w.format!==en?ne!==null?Se?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,le.width,le.height,ne,le.data):t.compressedTexImage2D(i.TEXTURE_2D,we,ye,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ye&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,le.width,le.height,ne,te,le.data):t.texImage2D(i.TEXTURE_2D,we,ye,le.width,le.height,0,ne,te,le.data)}else if(w.isDataArrayTexture)if(Se){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,ye,W.width,W.height,W.depth),Ye)if(w.layerUpdates.size>0){let we=Sd(W.width,W.height,w.format,w.type);for(let Je of w.layerUpdates){let rt=W.data.subarray(Je*we/W.data.BYTES_PER_ELEMENT,(Je+1)*we/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,W.width,W.height,1,ne,te,rt)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,ne,te,W.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,W.width,W.height,W.depth,0,ne,te,W.data);else if(w.isData3DTexture)Se?(Ue&&t.texStorage3D(i.TEXTURE_3D,We,ye,W.width,W.height,W.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,ne,te,W.data)):t.texImage3D(i.TEXTURE_3D,0,ye,W.width,W.height,W.depth,0,ne,te,W.data);else if(w.isFramebufferTexture){if(Ue)if(Se)t.texStorage2D(i.TEXTURE_2D,We,ye,W.width,W.height);else{let we=W.width,Je=W.height;for(let rt=0;rt<We;rt++)t.texImage2D(i.TEXTURE_2D,rt,ye,we,Je,0,ne,te,null),we>>=1,Je>>=1}}else if(ve.length>0){if(Se&&Ue){let we=oe(ve[0]);t.texStorage2D(i.TEXTURE_2D,We,ye,we.width,we.height)}for(let we=0,Je=ve.length;we<Je;we++)le=ve[we],Se?Ye&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,ne,te,le):t.texImage2D(i.TEXTURE_2D,we,ye,ne,te,le);w.generateMipmaps=!1}else if(Se){if(Ue){let we=oe(W);t.texStorage2D(i.TEXTURE_2D,We,ye,we.width,we.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne,te,W)}else t.texImage2D(i.TEXTURE_2D,0,ye,ne,te,W);m(w)&&v(B),A.__version=F.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function se(T,w,O,B,U,F){let A=s.convert(O.format,O.colorSpace),k=s.convert(O.type),$=y(O.internalFormat,A,k,O.colorSpace),re=n.get(w),W=n.get(O);if(W.__renderTarget=w,!re.__hasExternalTextures){let ne=Math.max(1,w.width>>F),te=Math.max(1,w.height>>F);U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?t.texImage3D(U,F,$,ne,te,w.depth,0,A,k,null):t.texImage2D(U,F,$,ne,te,0,A,k,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),J(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,U,W.__webglTexture,0,ee(w)):(U===i.TEXTURE_2D||U>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,U,W.__webglTexture,F),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(T,w,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),w.depthBuffer){let B=w.depthTexture,U=B&&B.isDepthTexture?B.type:null,F=x(w.stencilBuffer,U),A=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=ee(w);J(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k,F,w.width,w.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,k,F,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,F,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,T)}else{let B=w.textures;for(let U=0;U<B.length;U++){let F=B[U],A=s.convert(F.format,F.colorSpace),k=s.convert(F.type),$=y(F.internalFormat,A,k,F.colorSpace),re=ee(w);O&&J(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,$,w.width,w.height):J(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(T){let w=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let B=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),B){let U=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,B.removeEventListener("dispose",U)};B.addEventListener("dispose",U),w.__depthDisposeCallback=U}w.__boundDepthTexture=B}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");(function(B,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!U.depthTexture||!U.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let F=n.get(U.depthTexture);F.__renderTarget=U,F.__webglTexture&&U.depthTexture.image.width===U.width&&U.depthTexture.image.height===U.height||(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),D(U.depthTexture,0);let A=F.__webglTexture,k=ee(U);if(U.depthTexture.format===ws)J(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,A,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,A,0);else{if(U.depthTexture.format!==Cr)throw new Error("Unknown depthTexture format");J(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,A,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,A,0)}})(w.__webglFramebuffer,T)}else if(O){w.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[B]),w.__webglDepthbuffer[B]===void 0)w.__webglDepthbuffer[B]=i.createRenderbuffer(),ae(w.__webglDepthbuffer[B],T,!1);else{let U=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=w.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,F)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ae(w.__webglDepthbuffer,T,!1);else{let B=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,U)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let pe=[],K=[];function ee(T){return Math.min(r.maxSamples,T.samples)}function J(T){let w=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ce(T,w){let O=T.colorSpace,B=T.format,U=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Fr&&O!==br&&(Ze.getTransfer(O)===Qe?B===en&&U===ui||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),w}function oe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=I;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),I+=1,T},this.resetTextureUnits=function(){I=0},this.setTexture2D=D,this.setTexture2DArray=function(T,w){let O=n.get(T);T.version>0&&O.__version!==T.version?V(O,T,w):t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+w)},this.setTexture3D=function(T,w){let O=n.get(T);T.version>0&&O.__version!==T.version?V(O,T,w):t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+w)},this.setTextureCube=function(T,w){let O=n.get(T);T.version>0&&O.__version!==T.version?(function(B,U,F){if(U.image.length!==6)return;let A=X(B,U),k=U.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+F);let $=n.get(k);if(k.version!==$.__version||A===!0){t.activeTexture(i.TEXTURE0+F);let re=Ze.getPrimaries(Ze.workingColorSpace),W=U.colorSpace===br?null:Ze.getPrimaries(U.colorSpace),ne=U.colorSpace===br||re===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let te=U.isCompressedTexture||U.image[0].isCompressedTexture,le=U.image[0]&&U.image[0].isDataTexture,ye=[];for(let be=0;be<6;be++)ye[be]=te||le?le?U.image[be].image:U.image[be]:g(U.image[be],!0,r.maxCubemapSize),ye[be]=ce(U,ye[be]);let ve=ye[0],Se=s.convert(U.format,U.colorSpace),Ue=s.convert(U.type),Ye=y(U.internalFormat,Se,Ue,U.colorSpace),We=U.isVideoTexture!==!0,we=$.__version===void 0||A===!0,Je=k.dataReady,rt,ut=b(U,ve);if(L(i.TEXTURE_CUBE_MAP,U),te){We&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Ye,ve.width,ve.height);for(let be=0;be<6;be++){rt=ye[be].mipmaps;for(let Xe=0;Xe<rt.length;Xe++){let nt=rt[Xe];U.format!==en?Se!==null?We?Je&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,0,0,nt.width,nt.height,Se,nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,Ye,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Je&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,0,0,nt.width,nt.height,Se,Ue,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,Ye,nt.width,nt.height,0,Se,Ue,nt.data)}}}else{if(rt=U.mipmaps,We&&we){rt.length>0&&ut++;let be=oe(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Ye,be.width,be.height)}for(let be=0;be<6;be++)if(le){We?Je&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ye[be].width,ye[be].height,Se,Ue,ye[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ye,ye[be].width,ye[be].height,0,Se,Ue,ye[be].data);for(let Xe=0;Xe<rt.length;Xe++){let nt=rt[Xe].image[be].image;We?Je&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,0,0,nt.width,nt.height,Se,Ue,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,Ye,nt.width,nt.height,0,Se,Ue,nt.data)}}else{We?Je&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Se,Ue,ye[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ye,Se,Ue,ye[be]);for(let Xe=0;Xe<rt.length;Xe++){let nt=rt[Xe];We?Je&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,0,0,Se,Ue,nt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,Ye,Se,Ue,nt.image[be])}}}m(U)&&v(i.TEXTURE_CUBE_MAP),$.__version=k.version,U.onUpdate&&U.onUpdate(U)}B.__version=U.version})(O,T,w):t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+w)},this.rebindTextures=function(T,w,O){let B=n.get(T);w!==void 0&&se(B.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&ue(T)},this.setupRenderTarget=function(T){let w=T.texture,O=n.get(T),B=n.get(w);T.addEventListener("dispose",P);let U=T.textures,F=T.isWebGLCubeRenderTarget===!0,A=U.length>1;if(A||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=w.version,a.memory.textures++),F){O.__webglFramebuffer=[];for(let k=0;k<6;k++)if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[k]=[];for(let $=0;$<w.mipmaps.length;$++)O.__webglFramebuffer[k][$]=i.createFramebuffer()}else O.__webglFramebuffer[k]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let k=0;k<w.mipmaps.length;k++)O.__webglFramebuffer[k]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(A)for(let k=0,$=U.length;k<$;k++){let re=n.get(U[k]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&J(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let k=0;k<U.length;k++){let $=U[k];O.__webglColorRenderbuffer[k]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[k]);let re=s.convert($.format,$.colorSpace),W=s.convert($.type),ne=y($.internalFormat,re,W,$.colorSpace,T.isXRRenderTarget===!0),te=ee(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,ne,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,O.__webglColorRenderbuffer[k])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(F){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),L(i.TEXTURE_CUBE_MAP,w);for(let k=0;k<6;k++)if(w.mipmaps&&w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)se(O.__webglFramebuffer[k][$],T,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,$);else se(O.__webglFramebuffer[k],T,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);m(w)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(A){for(let k=0,$=U.length;k<$;k++){let re=U[k],W=n.get(re);t.bindTexture(i.TEXTURE_2D,W.__webglTexture),L(i.TEXTURE_2D,re),se(O.__webglFramebuffer,T,re,i.COLOR_ATTACHMENT0+k,i.TEXTURE_2D,0),m(re)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let k=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(k=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,B.__webglTexture),L(k,w),w.mipmaps&&w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)se(O.__webglFramebuffer[$],T,w,i.COLOR_ATTACHMENT0,k,$);else se(O.__webglFramebuffer,T,w,i.COLOR_ATTACHMENT0,k,0);m(w)&&v(k),t.unbindTexture()}T.depthBuffer&&ue(T)},this.updateRenderTargetMipmap=function(T){let w=T.textures;for(let O=0,B=w.length;O<B;O++){let U=w[O];if(m(U)){let F=_(T),A=n.get(U).__webglTexture;t.bindTexture(F,A),v(F),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(J(T)===!1){let w=T.textures,O=T.width,B=T.height,U=i.COLOR_BUFFER_BIT,F=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,A=n.get(T),k=w.length>1;if(k)for(let $=0;$<w.length;$++)t.bindFramebuffer(i.FRAMEBUFFER,A.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,A.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,A.__webglFramebuffer);for(let $=0;$<w.length;$++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(U|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(U|=i.STENCIL_BUFFER_BIT)),k){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,A.__webglColorRenderbuffer[$]);let re=n.get(w[$]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,O,B,0,0,O,B,U,i.NEAREST),l===!0&&(pe.length=0,K.length=0,pe.push(i.COLOR_ATTACHMENT0+$),T.depthBuffer&&T.resolveDepthBuffer===!1&&(pe.push(F),K.push(F),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),k)for(let $=0;$<w.length;$++){t.bindFramebuffer(i.FRAMEBUFFER,A.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,A.__webglColorRenderbuffer[$]);let re=n.get(w[$]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,A.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let w=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=se,this.useMultisampledRTT=J}function $g(i,e){return{convert:function(t,n=""){let r,s=Ze.getTransfer(n);if(t===ui)return i.UNSIGNED_BYTE;if(t===vh)return i.UNSIGNED_SHORT_4_4_4_4;if(t===yh)return i.UNSIGNED_SHORT_5_5_5_1;if(t===Vd)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===zd)return i.BYTE;if(t===Hd)return i.SHORT;if(t===Ss)return i.UNSIGNED_SHORT;if(t===gh)return i.INT;if(t===Hi)return i.UNSIGNED_INT;if(t===En)return i.FLOAT;if(t===ks)return i.HALF_FLOAT;if(t===Gd)return i.ALPHA;if(t===Wd)return i.RGB;if(t===en)return i.RGBA;if(t===$d)return i.LUMINANCE;if(t===Xd)return i.LUMINANCE_ALPHA;if(t===ws)return i.DEPTH_COMPONENT;if(t===Cr)return i.DEPTH_STENCIL;if(t===_h)return i.RED;if(t===xh)return i.RED_INTEGER;if(t===jd)return i.RG;if(t===bh)return i.RG_INTEGER;if(t===Mh)return i.RGBA_INTEGER;if(t===Va||t===Ga||t===Wa||t===$a)if(s===Qe){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Yl||t===Zl||t===Kl||t===Jl){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Ql||t===ec||t===tc){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Ql||t===ec)return s===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===tc)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===nc||t===ic||t===rc||t===sc||t===ac||t===oc||t===lc||t===cc||t===hc||t===uc||t===dc||t===pc||t===fc||t===mc){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===nc)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===ic)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===rc)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===sc)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===ac)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===oc)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===lc)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===cc)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===hc)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===uc)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===dc)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===pc)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===fc)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===mc)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Xa||t===gc||t===vc){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Xa)return s===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===qd||t===yc||t===_c||t===xc){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(t===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===_c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Rr?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var kc=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ct=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xg={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),v=this._getHandJoint(c,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new zt;e.properties.get(r).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new An({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends di{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,g=new Oc,m=t.getContextAttributes(),v=null,_=null,y=[],x=[],b=new he,M=null,P=new Ot;P.viewport=new ct;let E=new Ot;E.viewport=new ct;let I=[P,E],D=new kc,H=null,N=null;function G(K){let ee=x.indexOf(K.inputSource);if(ee===-1)return;let J=y[ee];J!==void 0&&(J.update(K.inputSource,K.frame,c||a),J.dispatchEvent({type:K.type,data:K.inputSource}))}function L(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",X);for(let K=0;K<y.length;K++){let ee=x[K];ee!==null&&(x[K]=null,y[K].disconnect(ee))}H=null,N=null,g.reset(),e.setRenderTarget(v),p=null,d=null,u=null,r=null,_=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}function X(K){for(let ee=0;ee<K.removed.length;ee++){let J=K.removed[ee],ce=x.indexOf(J);ce>=0&&(x[ce]=null,y[ce].disconnect(J))}for(let ee=0;ee<K.added.length;ee++){let J=K.added[ee],ce=x.indexOf(J);if(ce===-1){for(let T=0;T<y.length;T++){if(T>=x.length){x.push(J),ce=T;break}if(x[T]===null){x[T]=J,ce=T;break}}if(ce===-1)break}let oe=y[ce];oe&&oe.connect(J)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ee=y[K];return ee===void 0&&(ee=new _s,y[K]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(K){let ee=y[K];return ee===void 0&&(ee=new _s,y[K]=ee),ee.getGripSpace()},this.getHand=function(K){let ee=y[K];return ee===void 0&&(ee=new _s,y[K]=ee),ee.getHandSpace()},this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",L),r.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new jn(p.framebufferWidth,p.framebufferHeight,{format:en,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,J=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Cr:ws,J=m.stencil?Rr:Hi);let oe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new jn(d.textureWidth,d.textureHeight,{format:en,type:ui,depthTexture:new io(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let V=new C,se=new C;function ae(K,ee){ee===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ee.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ee=K.near,J=K.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(J=g.depthFar)),D.near=E.near=P.near=ee,D.far=E.far=P.far=J,H===D.near&&N===D.far||(r.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,N=D.far),P.layers.mask=2|K.layers.mask,E.layers.mask=4|K.layers.mask,D.layers.mask=P.layers.mask|E.layers.mask;let ce=K.parent,oe=D.cameras;ae(D,ce);for(let T=0;T<oe.length;T++)ae(oe[T],ce);oe.length===2?(function(T,w,O){V.setFromMatrixPosition(w.matrixWorld),se.setFromMatrixPosition(O.matrixWorld);let B=V.distanceTo(se),U=w.projectionMatrix.elements,F=O.projectionMatrix.elements,A=U[14]/(U[10]-1),k=U[14]/(U[10]+1),$=(U[9]+1)/U[5],re=(U[9]-1)/U[5],W=(U[8]-1)/U[0],ne=(F[8]+1)/F[0],te=A*W,le=A*ne,ye=B/(-W+ne),ve=ye*-W;if(w.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(ve),T.translateZ(ye),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),U[10]===-1)T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let Se=A+ye,Ue=k+ye,Ye=te-ve,We=le+(B-ve),we=$*k/Ue*Se,Je=re*k/Ue*Se;T.projectionMatrix.makePerspective(Ye,We,we,Je,Se,Ue),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}})(D,P,E):D.projectionMatrix.copy(P.projectionMatrix),(function(T,w,O){O===null?T.matrix.copy(w.matrixWorld):(T.matrix.copy(O.matrixWorld),T.matrix.invert(),T.matrix.multiply(w.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*Mc*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(K,D,ce)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)};let ue=null,pe=new Jd;pe.setAnimationLoop((function(K,ee){if(h=ee.getViewerPose(c||a),f=ee,h!==null){let J=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ce=!1;J.length!==D.cameras.length&&(D.cameras.length=0,ce=!0);for(let T=0;T<J.length;T++){let w=J[T],O=null;if(p!==null)O=p.getViewport(w);else{let U=u.getViewSubImage(d,w);O=U.viewport,T===0&&(e.setRenderTargetTextures(_,U.colorTexture,d.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(_))}let B=I[T];B===void 0&&(B=new Ot,B.layers.enable(T),B.viewport=new ct,I[T]=B),B.matrix.fromArray(w.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(w.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(O.x,O.y,O.width,O.height),T===0&&(D.matrix.copy(B.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ce===!0&&D.cameras.push(B)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")){let T=u.getDepthInformation(J[0]);T&&T.isValid&&T.texture&&g.init(e,T,r.renderState)}}for(let J=0;J<y.length;J++){let ce=x[J],oe=y[J];ce!==null&&oe!==void 0&&oe.update(ce,ee,c||a)}ue&&ue(K,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),f=null})),this.setAnimationLoop=function(K){ue=K},this.dispose=function(){}}},ki=new jt,jg=new Le;function qg(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,ki.copy(l),ki.x*=-1,ki.y*=-1,ki.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),r.envMapRotation.value.setFromMatrix4(jg.makeRotationFromEuler(ki)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Kd(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Yg(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(m){let v=m.uniforms,_=0,y=16;for(let b=0,M=v.length;b<M;b++){let P=Array.isArray(v[b])?v[b]:[v[b]];for(let E=0,I=P.length;E<I;E++){let D=P[E],H=Array.isArray(D.value)?D.value:[D.value];for(let N=0,G=H.length;N<G;N++){let L=c(H[N]),X=_%y,V=X%L.boundary,se=X+V;_+=V,se!==0&&y-se<L.storage&&(_+=y-se),D.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=L.storage}}}let x=_%y;x>0&&(_+=y-x),m.__size=_,m.__cache={}})(u),p=(function(m){let v=(function(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let _=i.createBuffer(),y=m.__size,x=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_})(u),r[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let g=e.render.frame;s[u.id]!==g&&((function(m){let v=r[m.id],_=m.uniforms,y=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let x=0,b=_.length;x<b;x++){let M=Array.isArray(_[x])?_[x]:[_[x]];for(let P=0,E=M.length;P<E;P++){let I=M[P];if(l(I,x,P,y)===!0){let D=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],N=0;for(let G=0;G<H.length;G++){let L=H[G],X=c(L);typeof L=="number"||typeof L=="boolean"?(I.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,D+N,I.__data)):L.isMatrix3?(I.__data[0]=L.elements[0],I.__data[1]=L.elements[1],I.__data[2]=L.elements[2],I.__data[3]=0,I.__data[4]=L.elements[3],I.__data[5]=L.elements[4],I.__data[6]=L.elements[5],I.__data[7]=0,I.__data[8]=L.elements[6],I.__data[9]=L.elements[7],I.__data[10]=L.elements[8],I.__data[11]=0):(L.toArray(I.__data,N),N+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var ro=class{constructor(e={}){let{canvas:t=sm(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),g=new Int32Array(4),m=null,v=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kt,this.toneMapping=0,this.toneMappingExposure=1;let x=this,b=!1,M=0,P=0,E=null,I=-1,D=null,H=new ct,N=new ct,G=null,L=new Ie(0),X=0,V=t.width,se=t.height,ae=1,ue=null,pe=null,K=new ct(0,0,V,se),ee=new ct(0,0,V,se),J=!1,ce=new Ur,oe=!1,T=!1,w=new Le,O=new Le,B=new C,U=new ct,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},A=!1;function k(){return E===null?ae:1}let $,re,W,ne,te,le,ye,ve,Se,Ue,Ye,We,we,Je,rt,ut,be,Xe,nt,nr,sa,an,bn,wi,j=n;function ns(R,q){return t.getContext(R,q)}try{let R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ru,!1),t.addEventListener("webglcontextrestored",su,!1),t.addEventListener("webglcontextcreationerror",au,!1),j===null){let q="webgl2";if(j=ns(q,R),j===null)throw ns(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}function iu(){$=new Pm(j),$.init(),an=new $g(j,$),re=new Em(j,$,e,an),W=new Gg(j,$),re.reverseDepthBuffer&&d&&W.buffers.depth.setReversed(!0),ne=new Um(j),te=new Ug,le=new Wg(j,$,W,te,re,an,ne),ye=new Rm(x),ve=new Cm(x),Se=new bm(j),bn=new wm(j,Se),Ue=new Im(j,Se,ne,bn),Ye=new Nm(j,Ue,Se,ne),nt=new Dm(j,re,le),ut=new Am(te),We=new Lg(x,ye,ve,$,re,bn,ut),we=new qg(x,te),Je=new Ng,rt=new zg($),Xe=new Sm(x,ye,ve,W,Ye,p,l),be=new Hg(x,Ye,re),wi=new Yg(j,ne,re,W),nr=new Tm(j,$,ne),sa=new Lm(j,$,ne),ne.programs=We.programs,x.capabilities=re,x.extensions=$,x.properties=te,x.renderLists=Je,x.shadowMap=be,x.state=W,x.info=ne}iu();let xt=new Bc(x,j);function ru(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function su(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=ne.autoReset,q=be.enabled,Z=be.autoUpdate,ie=be.needsUpdate,Y=be.type;iu(),ne.autoReset=R,be.enabled=q,be.autoUpdate=Z,be.needsUpdate=ie,be.type=Y}function au(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ou(R){let q=R.target;q.removeEventListener("dispose",ou),(function(Z){(function(ie){let Y=te.get(ie).programs;Y!==void 0&&(Y.forEach((function(fe){We.releaseProgram(fe)})),ie.isShaderMaterial&&We.releaseShaderCache(ie))})(Z),te.remove(Z)})(q)}function lu(R,q,Z){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=1,R.needsUpdate=!0,oa(R,q,Z),R.side=0,R.needsUpdate=!0,oa(R,q,Z),R.side=2):oa(R,q,Z)}this.xr=xt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let R=$.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=$.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(R){R!==void 0&&(ae=R,this.setSize(V,se,!1))},this.getSize=function(R){return R.set(V,se)},this.setSize=function(R,q,Z=!0){xt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(V=R,se=q,t.width=Math.floor(R*ae),t.height=Math.floor(q*ae),Z===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q))},this.getDrawingBufferSize=function(R){return R.set(V*ae,se*ae).floor()},this.setDrawingBufferSize=function(R,q,Z){V=R,se=q,ae=Z,t.width=Math.floor(R*Z),t.height=Math.floor(q*Z),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(K)},this.setViewport=function(R,q,Z,ie){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,q,Z,ie),W.viewport(H.copy(K).multiplyScalar(ae).round())},this.getScissor=function(R){return R.copy(ee)},this.setScissor=function(R,q,Z,ie){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,q,Z,ie),W.scissor(N.copy(ee).multiplyScalar(ae).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(R){W.setScissorTest(J=R)},this.setOpaqueSort=function(R){ue=R},this.setTransparentSort=function(R){pe=R},this.getClearColor=function(R){return R.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(R=!0,q=!0,Z=!0){let ie=0;if(R){let Y=!1;if(E!==null){let fe=E.texture.format;Y=fe===Mh||fe===bh||fe===xh}if(Y){let fe=E.texture.type,_e=fe===ui||fe===Hi||fe===Ss||fe===Rr||fe===vh||fe===yh,Me=Xe.getClearColor(),Ee=Xe.getClearAlpha(),Oe=Me.r,Fe=Me.g,Ae=Me.b;_e?(f[0]=Oe,f[1]=Fe,f[2]=Ae,f[3]=Ee,j.clearBufferuiv(j.COLOR,0,f)):(g[0]=Oe,g[1]=Fe,g[2]=Ae,g[3]=Ee,j.clearBufferiv(j.COLOR,0,g))}else ie|=j.COLOR_BUFFER_BIT}q&&(ie|=j.DEPTH_BUFFER_BIT),Z&&(ie|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ru,!1),t.removeEventListener("webglcontextrestored",su,!1),t.removeEventListener("webglcontextcreationerror",au,!1),Je.dispose(),rt.dispose(),te.dispose(),ye.dispose(),ve.dispose(),Ye.dispose(),bn.dispose(),wi.dispose(),We.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",cu),xt.removeEventListener("sessionend",hu),Ti.stop()},this.renderBufferDirect=function(R,q,Z,ie,Y,fe){q===null&&(q=F);let _e=Y.isMesh&&Y.matrixWorld.determinant()<0,Me=(function(qe,Dt,wt,Ge,Ne){Dt.isScene!==!0&&(Dt=F),le.resetTextureUnits();let on=Dt.fog,Yo=Ge.isMeshStandardMaterial?Dt.environment:null,is=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Fr,ir=(Ge.isMeshStandardMaterial?ve:ye).get(Ge.envMap||Yo),Zo=Ge.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,Ko=!!wt.attributes.tangent&&(!!Ge.normalMap||Ge.anisotropy>0),Jo=!!wt.morphAttributes.position,Jn=!!wt.morphAttributes.normal,nf=!!wt.morphAttributes.color,gu=0;Ge.toneMapped&&(E!==null&&E.isXRRenderTarget!==!0||(gu=x.toneMapping));let vu=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,rf=vu!==void 0?vu.length:0,je=te.get(Ge),sf=v.state.lights;if(oe===!0&&(T===!0||qe!==D)){let Jt=qe===D&&Ge.id===I;ut.setState(Ge,qe,Jt)}let ln=!1;Ge.version===je.__version?je.needsLights&&je.lightsStateVersion!==sf.state.version||je.outputColorSpace!==is||Ne.isBatchedMesh&&je.batching===!1?ln=!0:Ne.isBatchedMesh||je.batching!==!0?Ne.isBatchedMesh&&je.batchingColor===!0&&Ne.colorTexture===null||Ne.isBatchedMesh&&je.batchingColor===!1&&Ne.colorTexture!==null||Ne.isInstancedMesh&&je.instancing===!1?ln=!0:Ne.isInstancedMesh||je.instancing!==!0?Ne.isSkinnedMesh&&je.skinning===!1?ln=!0:Ne.isSkinnedMesh||je.skinning!==!0?Ne.isInstancedMesh&&je.instancingColor===!0&&Ne.instanceColor===null||Ne.isInstancedMesh&&je.instancingColor===!1&&Ne.instanceColor!==null||Ne.isInstancedMesh&&je.instancingMorph===!0&&Ne.morphTexture===null||Ne.isInstancedMesh&&je.instancingMorph===!1&&Ne.morphTexture!==null||je.envMap!==ir||Ge.fog===!0&&je.fog!==on?ln=!0:je.numClippingPlanes===void 0||je.numClippingPlanes===ut.numPlanes&&je.numIntersection===ut.numIntersection?(je.vertexAlphas!==Zo||je.vertexTangents!==Ko||je.morphTargets!==Jo||je.morphNormals!==Jn||je.morphColors!==nf||je.toneMapping!==gu||je.morphTargetsCount!==rf)&&(ln=!0):ln=!0:ln=!0:ln=!0:ln=!0:(ln=!0,je.__version=Ge.version);let Ei=je.currentProgram;ln===!0&&(Ei=oa(Ge,Dt,Ne));let yu=!1,rs=!1,Qo=!1,ft=Ei.getUniforms(),Qn=je.uniforms;if(W.useProgram(Ei.program)&&(yu=!0,rs=!0,Qo=!0),Ge.id!==I&&(I=Ge.id,rs=!0),yu||D!==qe){W.buffers.depth.getReversed()?(w.copy(qe.projectionMatrix),(function(Ai){let ot=Ai.elements;ot[2]=.5*ot[2]+.5*ot[3],ot[6]=.5*ot[6]+.5*ot[7],ot[10]=.5*ot[10]+.5*ot[11],ot[14]=.5*ot[14]+.5*ot[15]})(w),(function(Ai){let ot=Ai.elements;ot[11]===-1?(ot[10]=-ot[10]-1,ot[14]=-ot[14]):(ot[10]=-ot[10],ot[14]=1-ot[14])})(w),ft.setValue(j,"projectionMatrix",w)):ft.setValue(j,"projectionMatrix",qe.projectionMatrix),ft.setValue(j,"viewMatrix",qe.matrixWorldInverse);let Jt=ft.map.cameraPosition;Jt!==void 0&&Jt.setValue(j,B.setFromMatrixPosition(qe.matrixWorld)),re.logarithmicDepthBuffer&&ft.setValue(j,"logDepthBufFC",2/(Math.log(qe.far+1)/Math.LN2)),(Ge.isMeshPhongMaterial||Ge.isMeshToonMaterial||Ge.isMeshLambertMaterial||Ge.isMeshBasicMaterial||Ge.isMeshStandardMaterial||Ge.isShaderMaterial)&&ft.setValue(j,"isOrthographic",qe.isOrthographicCamera===!0),D!==qe&&(D=qe,rs=!0,Qo=!0)}if(Ne.isSkinnedMesh){ft.setOptional(j,Ne,"bindMatrix"),ft.setOptional(j,Ne,"bindMatrixInverse");let Jt=Ne.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),ft.setValue(j,"boneTexture",Jt.boneTexture,le))}Ne.isBatchedMesh&&(ft.setOptional(j,Ne,"batchingTexture"),ft.setValue(j,"batchingTexture",Ne._matricesTexture,le),ft.setOptional(j,Ne,"batchingIdTexture"),ft.setValue(j,"batchingIdTexture",Ne._indirectTexture,le),ft.setOptional(j,Ne,"batchingColorTexture"),Ne._colorsTexture!==null&&ft.setValue(j,"batchingColorTexture",Ne._colorsTexture,le));let el=wt.morphAttributes;el.position===void 0&&el.normal===void 0&&el.color===void 0||nt.update(Ne,wt,Ei),(rs||je.receiveShadow!==Ne.receiveShadow)&&(je.receiveShadow=Ne.receiveShadow,ft.setValue(j,"receiveShadow",Ne.receiveShadow)),Ge.isMeshGouraudMaterial&&Ge.envMap!==null&&(Qn.envMap.value=ir,Qn.flipEnvMap.value=ir.isCubeTexture&&ir.isRenderTargetTexture===!1?-1:1),Ge.isMeshStandardMaterial&&Ge.envMap===null&&Dt.environment!==null&&(Qn.envMapIntensity.value=Dt.environmentIntensity),rs&&(ft.setValue(j,"toneMappingExposure",x.toneMappingExposure),je.needsLights&&(cn=Qo,(Mn=Qn).ambientLightColor.needsUpdate=cn,Mn.lightProbe.needsUpdate=cn,Mn.directionalLights.needsUpdate=cn,Mn.directionalLightShadows.needsUpdate=cn,Mn.pointLights.needsUpdate=cn,Mn.pointLightShadows.needsUpdate=cn,Mn.spotLights.needsUpdate=cn,Mn.spotLightShadows.needsUpdate=cn,Mn.rectAreaLights.needsUpdate=cn,Mn.hemisphereLights.needsUpdate=cn),on&&Ge.fog===!0&&we.refreshFogUniforms(Qn,on),we.refreshMaterialUniforms(Qn,Ge,ae,se,v.state.transmissionRenderTarget[qe.id]),Tr.upload(j,fu(je),Qn,le));var Mn,cn;if(Ge.isShaderMaterial&&Ge.uniformsNeedUpdate===!0&&(Tr.upload(j,fu(je),Qn,le),Ge.uniformsNeedUpdate=!1),Ge.isSpriteMaterial&&ft.setValue(j,"center",Ne.center),ft.setValue(j,"modelViewMatrix",Ne.modelViewMatrix),ft.setValue(j,"normalMatrix",Ne.normalMatrix),ft.setValue(j,"modelMatrix",Ne.matrixWorld),Ge.isShaderMaterial||Ge.isRawShaderMaterial){let Jt=Ge.uniformsGroups;for(let Ai=0,ot=Jt.length;Ai<ot;Ai++){let _u=Jt[Ai];wi.update(_u,Ei),wi.bind(_u,Ei)}}return Ei})(R,q,Z,ie,Y);W.setMaterial(ie,_e);let Ee=Z.index,Oe=1;if(ie.wireframe===!0){if(Ee=Ue.getWireframeAttribute(Z),Ee===void 0)return;Oe=2}let Fe=Z.drawRange,Ae=Z.attributes.position,$e=Fe.start*Oe,pt=(Fe.start+Fe.count)*Oe;fe!==null&&($e=Math.max($e,fe.start*Oe),pt=Math.min(pt,(fe.start+fe.count)*Oe)),Ee!==null?($e=Math.max($e,0),pt=Math.min(pt,Ee.count)):Ae!=null&&($e=Math.max($e,0),pt=Math.min(pt,Ae.count));let st=pt-$e;if(st<0||st===1/0)return;let vt;bn.setup(Y,ie,Me,Z,Ee);let at=nr;if(Ee!==null&&(vt=Se.get(Ee),at=sa,at.setIndex(vt)),Y.isMesh)ie.wireframe===!0?(W.setLineWidth(ie.wireframeLinewidth*k()),at.setMode(j.LINES)):at.setMode(j.TRIANGLES);else if(Y.isLine){let qe=ie.linewidth;qe===void 0&&(qe=1),W.setLineWidth(qe*k()),Y.isLineSegments?at.setMode(j.LINES):Y.isLineLoop?at.setMode(j.LINE_LOOP):at.setMode(j.LINE_STRIP)}else Y.isPoints?at.setMode(j.POINTS):Y.isSprite&&at.setMode(j.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)at.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if($.get("WEBGL_multi_draw"))at.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let qe=Y._multiDrawStarts,Dt=Y._multiDrawCounts,wt=Y._multiDrawCount,Ge=Ee?Se.get(Ee).bytesPerElement:1,Ne=te.get(ie).currentProgram.getUniforms();for(let on=0;on<wt;on++)Ne.setValue(j,"_gl_DrawID",on),at.render(qe[on]/Ge,Dt[on])}else if(Y.isInstancedMesh)at.renderInstances($e,st,Y.count);else if(Z.isInstancedBufferGeometry){let qe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Dt=Math.min(Z.instanceCount,qe);at.renderInstances($e,st,Dt)}else at.render($e,st)},this.compile=function(R,q,Z=null){Z===null&&(Z=R),v=rt.get(Z),v.init(q),y.push(v),Z.traverseVisible((function(Y){Y.isLight&&Y.layers.test(q.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))})),R!==Z&&R.traverseVisible((function(Y){Y.isLight&&Y.layers.test(q.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))})),v.setupLights();let ie=new Set;return R.traverse((function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let fe=Y.material;if(fe)if(Array.isArray(fe))for(let _e=0;_e<fe.length;_e++){let Me=fe[_e];lu(Me,Z,Y),ie.add(Me)}else lu(fe,Z,Y),ie.add(fe)})),y.pop(),v=null,ie},this.compileAsync=function(R,q,Z=null){let ie=this.compile(R,q,Z);return new Promise((Y=>{function fe(){ie.forEach((function(_e){te.get(_e).currentProgram.isReady()&&ie.delete(_e)})),ie.size!==0?setTimeout(fe,10):Y(R)}$.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)}))};let jo=null;function cu(){Ti.stop()}function hu(){Ti.start()}let Ti=new Jd;function qo(R,q,Z,ie){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ce.intersectsSprite(R)){ie&&U.setFromMatrixPosition(R.matrixWorld).applyMatrix4(O);let fe=Ye.update(R),_e=R.material;_e.visible&&m.push(R,fe,_e,Z,U.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ce.intersectsObject(R))){let fe=Ye.update(R),_e=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),U.copy(R.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),U.copy(fe.boundingSphere.center)),U.applyMatrix4(R.matrixWorld).applyMatrix4(O)),Array.isArray(_e)){let Me=fe.groups;for(let Ee=0,Oe=Me.length;Ee<Oe;Ee++){let Fe=Me[Ee],Ae=_e[Fe.materialIndex];Ae&&Ae.visible&&m.push(R,fe,Ae,Z,U.z,Fe)}}else _e.visible&&m.push(R,fe,_e,Z,U.z,null)}}let Y=R.children;for(let fe=0,_e=Y.length;fe<_e;fe++)qo(Y[fe],q,Z,ie)}function uu(R,q,Z,ie){let Y=R.opaque,fe=R.transmissive,_e=R.transparent;v.setupLightsView(Z),oe===!0&&ut.setGlobalState(x.clippingPlanes,Z),ie&&W.viewport(H.copy(ie)),Y.length>0&&aa(Y,q,Z),fe.length>0&&aa(fe,q,Z),_e.length>0&&aa(_e,q,Z),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function du(R,q,Z,ie){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ie.id]===void 0&&(v.state.transmissionRenderTarget[ie.id]=new jn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?ks:ui,minFilter:Mr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));let Y=v.state.transmissionRenderTarget[ie.id],fe=ie.viewport||H;Y.setSize(fe.z,fe.w);let _e=x.getRenderTarget();x.setRenderTarget(Y),x.getClearColor(L),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),A&&Xe.render(Z);let Me=x.toneMapping;x.toneMapping=0;let Ee=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),v.setupLightsView(ie),oe===!0&&ut.setGlobalState(x.clippingPlanes,ie),aa(R,Z,ie),le.updateMultisampleRenderTarget(Y),le.updateRenderTargetMipmap(Y),$.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Fe=0,Ae=q.length;Fe<Ae;Fe++){let $e=q[Fe],pt=$e.object,st=$e.geometry,vt=$e.material,at=$e.group;if(vt.side===2&&pt.layers.test(ie.layers)){let qe=vt.side;vt.side=1,vt.needsUpdate=!0,pu(pt,Z,ie,st,vt,at),vt.side=qe,vt.needsUpdate=!0,Oe=!0}}Oe===!0&&(le.updateMultisampleRenderTarget(Y),le.updateRenderTargetMipmap(Y))}x.setRenderTarget(_e),x.setClearColor(L,X),Ee!==void 0&&(ie.viewport=Ee),x.toneMapping=Me}function aa(R,q,Z){let ie=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,fe=R.length;Y<fe;Y++){let _e=R[Y],Me=_e.object,Ee=_e.geometry,Oe=ie===null?_e.material:ie,Fe=_e.group;Me.layers.test(Z.layers)&&pu(Me,q,Z,Ee,Oe,Fe)}}function pu(R,q,Z,ie,Y,fe){R.onBeforeRender(x,q,Z,ie,Y,fe),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(x,q,Z,ie,R,fe),Y.transparent===!0&&Y.side===2&&Y.forceSinglePass===!1?(Y.side=1,Y.needsUpdate=!0,x.renderBufferDirect(Z,q,ie,Y,R,fe),Y.side=0,Y.needsUpdate=!0,x.renderBufferDirect(Z,q,ie,Y,R,fe),Y.side=2):x.renderBufferDirect(Z,q,ie,Y,R,fe),R.onAfterRender(x,q,Z,ie,Y,fe)}function oa(R,q,Z){q.isScene!==!0&&(q=F);let ie=te.get(R),Y=v.state.lights,fe=v.state.shadowsArray,_e=Y.state.version,Me=We.getParameters(R,Y.state,fe,q,Z),Ee=We.getProgramCacheKey(Me),Oe=ie.programs;ie.environment=R.isMeshStandardMaterial?q.environment:null,ie.fog=q.fog,ie.envMap=(R.isMeshStandardMaterial?ve:ye).get(R.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,Oe===void 0&&(R.addEventListener("dispose",ou),Oe=new Map,ie.programs=Oe);let Fe=Oe.get(Ee);if(Fe!==void 0){if(ie.currentProgram===Fe&&ie.lightsStateVersion===_e)return mu(R,Me),Fe}else Me.uniforms=We.getUniforms(R),R.onBeforeCompile(Me,x),Fe=We.acquireProgram(Me,Ee),Oe.set(Ee,Fe),ie.uniforms=Me.uniforms;let Ae=ie.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(Ae.clippingPlanes=ut.uniform),mu(R,Me),ie.needsLights=(function($e){return $e.isMeshLambertMaterial||$e.isMeshToonMaterial||$e.isMeshPhongMaterial||$e.isMeshStandardMaterial||$e.isShadowMaterial||$e.isShaderMaterial&&$e.lights===!0})(R),ie.lightsStateVersion=_e,ie.needsLights&&(Ae.ambientLightColor.value=Y.state.ambient,Ae.lightProbe.value=Y.state.probe,Ae.directionalLights.value=Y.state.directional,Ae.directionalLightShadows.value=Y.state.directionalShadow,Ae.spotLights.value=Y.state.spot,Ae.spotLightShadows.value=Y.state.spotShadow,Ae.rectAreaLights.value=Y.state.rectArea,Ae.ltc_1.value=Y.state.rectAreaLTC1,Ae.ltc_2.value=Y.state.rectAreaLTC2,Ae.pointLights.value=Y.state.point,Ae.pointLightShadows.value=Y.state.pointShadow,Ae.hemisphereLights.value=Y.state.hemi,Ae.directionalShadowMap.value=Y.state.directionalShadowMap,Ae.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ae.spotShadowMap.value=Y.state.spotShadowMap,Ae.spotLightMatrix.value=Y.state.spotLightMatrix,Ae.spotLightMap.value=Y.state.spotLightMap,Ae.pointShadowMap.value=Y.state.pointShadowMap,Ae.pointShadowMatrix.value=Y.state.pointShadowMatrix),ie.currentProgram=Fe,ie.uniformsList=null,Fe}function fu(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=Tr.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function mu(R,q){let Z=te.get(R);Z.outputColorSpace=q.outputColorSpace,Z.batching=q.batching,Z.batchingColor=q.batchingColor,Z.instancing=q.instancing,Z.instancingColor=q.instancingColor,Z.instancingMorph=q.instancingMorph,Z.skinning=q.skinning,Z.morphTargets=q.morphTargets,Z.morphNormals=q.morphNormals,Z.morphColors=q.morphColors,Z.morphTargetsCount=q.morphTargetsCount,Z.numClippingPlanes=q.numClippingPlanes,Z.numIntersection=q.numClipIntersection,Z.vertexAlphas=q.vertexAlphas,Z.vertexTangents=q.vertexTangents,Z.toneMapping=q.toneMapping}Ti.setAnimationLoop((function(R){jo&&jo(R)})),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(R){jo=R,xt.setAnimationLoop(R),R===null?Ti.stop():Ti.start()},xt.addEventListener("sessionstart",cu),xt.addEventListener("sessionend",hu),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(q),q=xt.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,q,E),v=rt.get(R,y.length),v.init(q),y.push(v),O.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ce.setFromProjectionMatrix(O),T=this.localClippingEnabled,oe=ut.init(this.clippingPlanes,T),m=Je.get(R,_.length),m.init(),_.push(m),xt.enabled===!0&&xt.isPresenting===!0){let fe=x.xr.getDepthSensingMesh();fe!==null&&qo(fe,q,-1/0,x.sortObjects)}qo(R,q,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ue,pe),A=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,A&&Xe.addToRenderList(m,R),this.info.render.frame++,oe===!0&&ut.beginShadows();let Z=v.state.shadowsArray;be.render(Z,R,q),oe===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,Y=m.transmissive;if(v.setupLights(),q.isArrayCamera){let fe=q.cameras;if(Y.length>0)for(let _e=0,Me=fe.length;_e<Me;_e++)du(ie,Y,R,fe[_e]);A&&Xe.render(R);for(let _e=0,Me=fe.length;_e<Me;_e++){let Ee=fe[_e];uu(m,R,Ee,Ee.viewport)}}else Y.length>0&&du(ie,Y,R,q),A&&Xe.render(R),uu(m,R,q);E!==null&&(le.updateMultisampleRenderTarget(E),le.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(x,R,q),bn.resetDefaultState(),I=-1,D=null,y.pop(),y.length>0?(v=y[y.length-1],oe===!0&&ut.setGlobalState(x.clippingPlanes,v.state.camera)):v=null,_.pop(),m=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,q,Z){te.get(R.texture).__webglTexture=q,te.get(R.depthTexture).__webglTexture=Z;let ie=te.get(R);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=Z===void 0,ie.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,q){let Z=te.get(R);Z.__webglFramebuffer=q,Z.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,Z=0){E=R,M=q,P=Z;let ie=!0,Y=null,fe=!1,_e=!1;if(R){let Me=te.get(R);if(Me.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(j.FRAMEBUFFER,null),ie=!1;else if(Me.__webglFramebuffer===void 0)le.setupRenderTarget(R);else if(Me.__hasExternalTextures)le.rebindTextures(R,te.get(R.texture).__webglTexture,te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Fe=R.depthTexture;if(Me.__boundDepthTexture!==Fe){if(Fe!==null&&te.has(Fe)&&(R.width!==Fe.image.width||R.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(R)}}let Ee=R.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);let Oe=te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Y=Array.isArray(Oe[q])?Oe[q][Z]:Oe[q],fe=!0):Y=R.samples>0&&le.useMultisampledRTT(R)===!1?te.get(R).__webglMultisampledFramebuffer:Array.isArray(Oe)?Oe[Z]:Oe,H.copy(R.viewport),N.copy(R.scissor),G=R.scissorTest}else H.copy(K).multiplyScalar(ae).floor(),N.copy(ee).multiplyScalar(ae).floor(),G=J;if(W.bindFramebuffer(j.FRAMEBUFFER,Y)&&ie&&W.drawBuffers(R,Y),W.viewport(H),W.scissor(N),W.setScissorTest(G),fe){let Me=te.get(R.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+q,Me.__webglTexture,Z)}else if(_e){let Me=te.get(R.texture),Ee=q||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,Me.__webglTexture,Z||0,Ee)}I=-1},this.readRenderTargetPixels=function(R,q,Z,ie,Y,fe,_e){if(!R||!R.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me){W.bindFramebuffer(j.FRAMEBUFFER,Me);try{let Ee=R.texture,Oe=Ee.format,Fe=Ee.type;if(!re.textureFormatReadable(Oe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Fe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");q>=0&&q<=R.width-ie&&Z>=0&&Z<=R.height-Y&&j.readPixels(q,Z,ie,Y,an.convert(Oe),an.convert(Fe),fe)}finally{let Ee=E!==null?te.get(E).__webglFramebuffer:null;W.bindFramebuffer(j.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(R,q,Z,ie,Y,fe,_e){if(!R||!R.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me){let Ee=R.texture,Oe=Ee.format,Fe=Ee.type;if(!re.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=R.width-ie&&Z>=0&&Z<=R.height-Y){W.bindFramebuffer(j.FRAMEBUFFER,Me);let Ae=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Ae),j.bufferData(j.PIXEL_PACK_BUFFER,fe.byteLength,j.STREAM_READ),j.readPixels(q,Z,ie,Y,an.convert(Oe),an.convert(Fe),0);let $e=E!==null?te.get(E).__webglFramebuffer:null;W.bindFramebuffer(j.FRAMEBUFFER,$e);let pt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await(function(st,vt,at){return new Promise((function(qe,Dt){setTimeout((function wt(){switch(st.clientWaitSync(vt,st.SYNC_FLUSH_COMMANDS_BIT,0)){case st.WAIT_FAILED:Dt();break;case st.TIMEOUT_EXPIRED:setTimeout(wt,at);break;default:qe()}}),at)}))})(j,pt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Ae),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,fe),j.deleteBuffer(Ae),j.deleteSync(pt),fe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,q=null,Z=0){R.isTexture!==!0&&(ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1]);let ie=Math.pow(2,-Z),Y=Math.floor(R.image.width*ie),fe=Math.floor(R.image.height*ie),_e=q!==null?q.x:0,Me=q!==null?q.y:0;le.setTexture2D(R,0),j.copyTexSubImage2D(j.TEXTURE_2D,Z,0,0,_e,Me,Y,fe),W.unbindTexture()},this.copyTextureToTexture=function(R,q,Z=null,ie=null,Y=0){let fe,_e,Me,Ee,Oe,Fe,Ae,$e,pt;R.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,R=arguments[1],q=arguments[2],Y=arguments[3]||0,Z=null);let st=R.isCompressedTexture?R.mipmaps[Y]:R.image;Z!==null?(fe=Z.max.x-Z.min.x,_e=Z.max.y-Z.min.y,Me=Z.isBox3?Z.max.z-Z.min.z:1,Ee=Z.min.x,Oe=Z.min.y,Fe=Z.isBox3?Z.min.z:0):(fe=st.width,_e=st.height,Me=st.depth||1,Ee=0,Oe=0,Fe=0),ie!==null?(Ae=ie.x,$e=ie.y,pt=ie.z):(Ae=0,$e=0,pt=0);let vt=an.convert(q.format),at=an.convert(q.type),qe;q.isData3DTexture?(le.setTexture3D(q,0),qe=j.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(le.setTexture2DArray(q,0),qe=j.TEXTURE_2D_ARRAY):(le.setTexture2D(q,0),qe=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,q.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,q.unpackAlignment);let Dt=j.getParameter(j.UNPACK_ROW_LENGTH),wt=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Ge=j.getParameter(j.UNPACK_SKIP_PIXELS),Ne=j.getParameter(j.UNPACK_SKIP_ROWS),on=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,st.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,st.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Ee),j.pixelStorei(j.UNPACK_SKIP_ROWS,Oe),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Fe);let Yo=R.isDataArrayTexture||R.isData3DTexture,is=q.isDataArrayTexture||q.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let ir=te.get(R),Zo=te.get(q),Ko=te.get(ir.__renderTarget),Jo=te.get(Zo.__renderTarget);W.bindFramebuffer(j.READ_FRAMEBUFFER,Ko.__webglFramebuffer),W.bindFramebuffer(j.DRAW_FRAMEBUFFER,Jo.__webglFramebuffer);for(let Jn=0;Jn<Me;Jn++)Yo&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,te.get(R).__webglTexture,Y,Fe+Jn),R.isDepthTexture?(is&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,te.get(q).__webglTexture,Y,pt+Jn),j.blitFramebuffer(Ee,Oe,fe,_e,Ae,$e,fe,_e,j.DEPTH_BUFFER_BIT,j.NEAREST)):is?j.copyTexSubImage3D(qe,Y,Ae,$e,pt+Jn,Ee,Oe,fe,_e):j.copyTexSubImage2D(qe,Y,Ae,$e,pt+Jn,Ee,Oe,fe,_e);W.bindFramebuffer(j.READ_FRAMEBUFFER,null),W.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else is?R.isDataTexture||R.isData3DTexture?j.texSubImage3D(qe,Y,Ae,$e,pt,fe,_e,Me,vt,at,st.data):q.isCompressedArrayTexture?j.compressedTexSubImage3D(qe,Y,Ae,$e,pt,fe,_e,Me,vt,st.data):j.texSubImage3D(qe,Y,Ae,$e,pt,fe,_e,Me,vt,at,st):R.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Y,Ae,$e,fe,_e,vt,at,st.data):R.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Y,Ae,$e,st.width,st.height,vt,st.data):j.texSubImage2D(j.TEXTURE_2D,Y,Ae,$e,fe,_e,vt,at,st);j.pixelStorei(j.UNPACK_ROW_LENGTH,Dt),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,wt),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Ge),j.pixelStorei(j.UNPACK_SKIP_ROWS,Ne),j.pixelStorei(j.UNPACK_SKIP_IMAGES,on),Y===0&&q.generateMipmaps&&j.generateMipmap(qe),W.unbindTexture()},this.copyTextureToTexture3D=function(R,q,Z=null,ie=null,Y=0){return R.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,ie=arguments[1]||null,R=arguments[2],q=arguments[3],Y=arguments[4]||0),ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,q,Z,ie,Y)},this.initRenderTarget=function(R){te.get(R).__webglFramebuffer===void 0&&le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?le.setTextureCube(R,0):R.isData3DTexture?le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?le.setTexture2DArray(R,0):le.setTexture2D(R,0),W.unbindTexture()},this.resetState=function(){M=0,P=0,E=null,W.reset(),bn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var As=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jt,this.environmentIntensity=1,this.environmentRotation=new jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Vv=new C;var Gv=new C,Wv=new C,$v=new C,Xv=new he,jv=new he,qv=new Le,Yv=new C,Zv=new C,Kv=new C,Jv=new he,Qv=new he,ey=new he;var ty=new C,ny=new C;var iy=new C,ry=new ct,sy=new ct,ay=new C,oy=new Le,ly=new C,cy=new vn,hy=new Le,uy=new Vi;var Rs=class extends zt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dy=new Le,py=new Le;var so=class extends Xt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new Le,wd=new Le,La=[],Td=new gn,Zg=new Le,ms=new Ke,gs=new vn,Nr=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new so(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Zg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),Td.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(Td)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),gs.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),e.ray.intersectsSphere(gs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,xr),wd.multiplyMatrices(n,xr),ms.matrixWorld=wd,ms.raycast(e,La);for(let a=0,o=La.length;a<o;a++){let l=La[a];l.instanceId=s,l.object=this,t.push(l)}La.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new so(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(r*this.count),r,this.count,_h,En));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Fc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},fy=new Le,my=new Ie(1,1,1),gy=new Ur,vy=new gn,yy=new vn,_y=new C,xy=new C,by=new C,My=new Fc,Sy=new Ke;var Gi=class extends qn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ao=new C,oo=new C,Ed=new Le,vs=new Vi,Ua=new vn,kl=new C,Ad=new C,Wi=class extends Pt{constructor(e=new et,t=new Gi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ao.fromBufferAttribute(t,r-1),oo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ao.distanceTo(oo);e.setAttribute("lineDistance",new Pe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(r),Ua.radius+=s,e.ray.intersectsSphere(Ua)===!1)return;Ed.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Ed);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let f=d,g=p-1;f<g;f+=c){let m=h.getX(f),v=h.getX(f+1),_=Da(this,e,vs,l,m,v);_&&t.push(_)}if(this.isLineLoop){let f=h.getX(p-1),g=h.getX(d),m=Da(this,e,vs,l,f,g);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,g=p-1;f<g;f+=c){let m=Da(this,e,vs,l,f,f+1);m&&t.push(m)}if(this.isLineLoop){let f=Da(this,e,vs,l,p-1,d);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Da(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(ao.fromBufferAttribute(a,r),oo.fromBufferAttribute(a,s),t.distanceSqToSegment(ao,oo,kl,Ad)>n)return;kl.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(kl);return o<e.near||o>e.far?void 0:{distance:o,point:Ad.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var wy=new C,Ty=new C;var Ey=new Le,Ay=new Vi,Ry=new vn,Cy=new C;var lo=class extends zt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new he:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,r=[],s=[],a=[],o=new C,l=new Le;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new C)}s[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Et(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Et(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cs=class extends nn{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zc=class extends Cs{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,r(a,o,d,p)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}var Na=new C,Ol=new wh,Bl=new wh,Fl=new wh,fi=class extends nn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new C){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Na.subVectors(r[0],r[1]).add(r[0]),o=Na);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Na.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Na),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),Ol.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,g,m),Bl.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,g,m),Fl.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Bl.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Fl.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Ol.calc(h),Bl.calc(h),Fl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new C().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rd(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function xs(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function bs(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var co=class extends nn{constructor(e=new he,t=new he,n=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(bs(e,r.x,s.x,a.x,o.x),bs(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hc=class extends nn{constructor(e=new C,t=new C,n=new C,r=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new C){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(bs(e,r.x,s.x,a.x,o.x),bs(e,r.y,s.y,a.y,o.y),bs(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends nn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vc=class extends nn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends nn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(xs(e,r.x,s.x,a.x),xs(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends nn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(xs(e,r.x,s.x,a.x),xs(e,r.y,s.y,a.y),xs(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Rd(o,l.x,c.x,h.x,u.x),Rd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},mo=Object.freeze({__proto__:null,ArcCurve:zc,CatmullRomCurve3:fi,CubicBezierCurve:co,CubicBezierCurve3:Hc,EllipseCurve:Cs,LineCurve:ho,LineCurve3:Vc,QuadraticBezierCurve:uo,QuadraticBezierCurve3:po,SplineCurve:fo}),Gc=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new mo[r.type]().fromJSON(r))}return this}},Ps=class extends Gc{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ho(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new uo(this.currentPoint.clone(),new he(e,t),new he(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new co(this.currentPoint.clone(),new he(e,t),new he(n,r),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new Cs(e,t,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rn=class i extends et{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Et(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new C,d=new he,p=new C,f=new C,g=new C,m=0,v=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let _=0;_<=t;_++){let y=n+_*h*r,x=Math.sin(y),b=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*b,a.push(u.x,u.y,u.z),d.x=_/t,d.y=M/(e.length-1),o.push(d.x,d.y);let P=l[3*M+0]*x,E=l[3*M+1],I=l[3*M+0]*b;c.push(P,E,I)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,b=x,M=x+e.length,P=x+e.length+1,E=x+1;s.push(b,M,E),s.push(P,E,M)}this.setIndex(s),this.setAttribute("position",new Pe(a,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Wc=class i extends Rn{constructor(e=1,t=1,n=4,r=8){let s=new Ps;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},$c=class i extends et{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new C,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kr=class i extends et{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,g=[],m=n/2,v=0;function _(y){let x=f,b=new he,M=new C,P=0,E=y===!0?e:t,I=y===!0?1:-1;for(let H=1;H<=r;H++)u.push(0,m*I,0),d.push(0,I,0),p.push(.5,.5),f++;let D=f;for(let H=0;H<=r;H++){let N=H/r*l+o,G=Math.cos(N),L=Math.sin(N);M.x=E*L,M.y=m*I,M.z=E*G,u.push(M.x,M.y,M.z),d.push(0,I,0),b.x=.5*G+.5,b.y=.5*L*I+.5,p.push(b.x,b.y),f++}for(let H=0;H<r;H++){let N=x+H,G=D+H;y===!0?h.push(G,G+1,N):h.push(G+1,G,N),P+=3}c.addGroup(v,P,y===!0?1:2),v+=P}(function(){let y=new C,x=new C,b=0,M=(t-e)/n;for(let P=0;P<=s;P++){let E=[],I=P/s,D=I*(t-e)+e;for(let H=0;H<=r;H++){let N=H/r,G=N*l+o,L=Math.sin(G),X=Math.cos(G);x.x=D*L,x.y=-I*n+m,x.z=D*X,u.push(x.x,x.y,x.z),y.set(L,M,X).normalize(),d.push(y.x,y.y,y.z),p.push(N,1-I),E.push(f++)}g.push(E)}for(let P=0;P<r;P++)for(let E=0;E<s;E++){let I=g[E][P],D=g[E+1][P],H=g[E+1][P+1],N=g[E][P+1];(e>0||E!==0)&&(h.push(I,D,N),b+=3),(t>0||E!==s-1)&&(h.push(D,H,N),b+=3)}c.addGroup(v,b,0),v+=b})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Is=class i extends kr{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$i=class i extends et{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(d,p,f,g){let m=g+1,v=[];for(let _=0;_<=m;_++){v[_]=[];let y=d.clone().lerp(f,_/m),x=p.clone().lerp(f,_/m),b=m-_;for(let M=0;M<=b;M++)v[_][M]=M===0&&_===m?y:y.clone().lerp(x,M/b)}for(let _=0;_<m;_++)for(let y=0;y<2*(m-_)-1;y++){let x=Math.floor(y/2);y%2==0?(l(v[_][x+1]),l(v[_+1][x]),l(v[_][x])):(l(v[_][x+1]),l(v[_+1][x+1]),l(v[_+1][x]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,g){g<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new C,f=new C,g=new C;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],g),o(p,f,g,d)})(r),(function(d){let p=new C;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let d=new C;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let g=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-m)}var p;(function(){let f=new C,g=new C,m=new C,v=new C,_=new he,y=new he,x=new he;for(let b=0,M=0;b<s.length;b+=9,M+=6){f.set(s[b+0],s[b+1],s[b+2]),g.set(s[b+3],s[b+4],s[b+5]),m.set(s[b+6],s[b+7],s[b+8]),_.set(a[M+0],a[M+1]),y.set(a[M+2],a[M+3]),x.set(a[M+4],a[M+5]),v.copy(f).add(g).add(m).divideScalar(3);let P=u(v);h(_,M+0,f,P),h(y,M+2,g,P),h(x,M+4,m,P)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],v=a[f+4],_=Math.max(g,m,v),y=Math.min(g,m,v);_>.9&&y<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(s.slice(),3)),this.setAttribute("uv",new Pe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Xc=class i extends $i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ka=new C,Oa=new C,zl=new C,Ba=new ci,jc=class extends et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(ja*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:v}=Ba;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),Ba.getNormal(zl),u[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let y=(_+1)%3,x=u[_],b=u[y],M=Ba[h[_]],P=Ba[h[y]],E=`${x}_${b}`,I=`${b}_${x}`;I in d&&d[I]?(zl.dot(d[I].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(P.x,P.y,P.z)),d[I]=null):E in d||(d[E]={index0:c[_],index1:c[y],normal:zl.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];ka.fromBufferAttribute(o,g),Oa.fromBufferAttribute(o,m),p.push(ka.x,ka.y,ka.z),p.push(Oa.x,Oa.y,Oa.z)}this.setAttribute("position",new Pe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},go=class extends Ps{constructor(e){super(e),this.uuid=zr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ps().fromJSON(r))}return this}},Kg=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Cd(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(n&&(s=(function(f,g,m,v){let _=[],y,x,b,M,P;for(y=0,x=g.length;y<x;y++)b=g[y]*v,M=y<x-1?g[y+1]*v:f.length,P=Cd(f,b,M,v,!1),P===P.next&&(P.steiner=!0),_.push(s0(P));for(_.sort(n0),y=0;y<_.length;y++)m=i0(_[y],m);return m})(i,e,s,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let f=t;f<r;f+=t)u=i[f],d=i[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ls(s,a,t,o,l,p,0),a};function Cd(i,e,t,n,r){let s,a;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(i,e,t,n)>0)for(s=e;s<t;s+=n)a=Pd(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=Pd(s,i[s],i[s+1],a);return a&&To(a,a.next)&&(Ds(a),a=a.next),a}function Xi(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!To(n,n.next)&&dt(n.prev,n,n.next)!==0)n=n.next;else{if(Ds(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Ls(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=qc(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(g){let m,v,_,y,x,b,M,P,E=1;do{for(v=g,g=null,x=null,b=0;v;){for(b++,_=v,M=0,m=0;m<E&&(M++,_=_.nextZ,_);m++);for(P=E;M>0||P>0&&_;)M!==0&&(P===0||!_||v.z<=_.z)?(y=v,v=v.nextZ,M--):(y=_,_=_.nextZ,P--),x?x.nextZ=y:g=y,y.prevZ=x,x=y;v=_}x.nextZ=null,E*=2}while(b>1)})(f)})(i,n,r,s);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,s?Qg(i,n,r,s):Jg(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Ds(i),i=l.next,c=l.next;else if((i=l)===c){a?a===1?Ls(i=e0(Xi(i),e,t),e,t,n,r,s,2):a===2&&t0(i,e,t,n,r,s):Ls(Xi(i),e,t,n,r,s,1);break}}function Jg(i){let e=i.prev,t=i,n=i.next;if(dt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Sr(r,o,s,l,a,c,f.x,f.y)&&dt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Qg(i,e,t,n){let r=i.prev,s=i,a=i.next;if(dt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,v=qc(p,f,e,t,n),_=qc(g,m,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=v&&x&&x.z<=_;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&Sr(o,h,l,u,c,d,y.x,y.y)&&dt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==r&&x!==a&&Sr(o,h,l,u,c,d,x.x,x.y)&&dt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=v;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&Sr(o,h,l,u,c,d,y.x,y.y)&&dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==r&&x!==a&&Sr(o,h,l,u,c,d,x.x,x.y)&&dt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function e0(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!To(r,s)&&ip(r,n,n.next,s)&&Us(r,s)&&Us(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Ds(n),Ds(n.next),n=i=s),n=n.next}while(n!==i);return Xi(n)}function t0(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&a0(a,o)){let l=rp(a,o);return a=Xi(a,a.next),l=Xi(l,l.next),Ls(a,e,t,n,r,s,0),void Ls(l,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function n0(i,e){return i.x-e.x}function i0(i,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,g=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Sr(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Us(o,r)&&(f<g||f===g&&(o.x>a.x||o.x===a.x&&r0(a,o)))&&(a=o,g=f)),o=o.next;while(o!==u);return a})(i,e);if(!t)return e;let n=rp(t,i);return Xi(n,n.next),Xi(t,t.next)}function r0(i,e){return dt(i.prev,i,e.prev)<0&&dt(e.next,i,i.next)<0}function qc(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function s0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sr(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function a0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&ip(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(Us(i,e)&&Us(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(dt(i.prev,i,e.prev)||dt(i,e.prev,e))||To(i,e)&&dt(i.prev,i,i.next)>0&&dt(e.prev,e,e.next)>0)}function dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function To(i,e){return i.x===e.x&&i.y===e.y}function ip(i,e,t,n){let r=za(dt(i,e,t)),s=za(dt(i,e,n)),a=za(dt(t,n,i)),o=za(dt(t,n,e));return r!==s&&a!==o||!(r!==0||!Fa(i,t,e))||!(s!==0||!Fa(i,n,e))||!(a!==0||!Fa(t,i,n))||!(o!==0||!Fa(t,e,n))}function Fa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function za(i){return i>0?1:i<0?-1:0}function Us(i,e){return dt(i.prev,i,i.next)<0?dt(i,e,i.next)>=0&&dt(i,i.prev,e)>=0:dt(i,e,i.prev)<0||dt(i,i.next,e)<0}function rp(i,e){let t=new Yc(i.i,i.x,i.y),n=new Yc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Pd(i,e,t,n){let r=new Yc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ds(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var hi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Id(e),Ld(n,e);let a=e.length;t.forEach(Id);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Ld(n,t[l]);let o=Kg(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Id(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ld(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Zc=class i extends et{constructor(e=new go([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:o0,y,x,b,M,P,E=!1;v&&(y=v.getSpacedPoints(h),E=!0,d=!1,x=v.computeFrenetFrames(h,!1),b=new C,M=new C,P=new C),d||(m=0,p=0,f=0,g=0);let I=o.extractPoints(c),D=I.shape,H=I.holes;if(!hi.isClockWise(D)){D=D.reverse();for(let B=0,U=H.length;B<U;B++){let F=H[B];hi.isClockWise(F)&&(H[B]=F.reverse())}}let N=hi.triangulateShape(D,H),G=D;for(let B=0,U=H.length;B<U;B++){let F=H[B];D=D.concat(F)}function L(B,U,F){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(U,F)}let X=D.length,V=N.length;function se(B,U,F){let A,k,$,re=B.x-U.x,W=B.y-U.y,ne=F.x-B.x,te=F.y-B.y,le=re*re+W*W,ye=re*te-W*ne;if(Math.abs(ye)>Number.EPSILON){let ve=Math.sqrt(le),Se=Math.sqrt(ne*ne+te*te),Ue=U.x-W/ve,Ye=U.y+re/ve,We=((F.x-te/Se-Ue)*te-(F.y+ne/Se-Ye)*ne)/(re*te-W*ne);A=Ue+re*We-B.x,k=Ye+W*We-B.y;let we=A*A+k*k;if(we<=2)return new he(A,k);$=Math.sqrt(we/2)}else{let ve=!1;re>Number.EPSILON?ne>Number.EPSILON&&(ve=!0):re<-Number.EPSILON?ne<-Number.EPSILON&&(ve=!0):Math.sign(W)===Math.sign(te)&&(ve=!0),ve?(A=-W,k=re,$=Math.sqrt(le)):(A=re,k=W,$=Math.sqrt(le/2))}return new he(A/$,k/$)}let ae=[];for(let B=0,U=G.length,F=U-1,A=B+1;B<U;B++,F++,A++)F===U&&(F=0),A===U&&(A=0),ae[B]=se(G[B],G[F],G[A]);let ue=[],pe,K=ae.concat();for(let B=0,U=H.length;B<U;B++){let F=H[B];pe=[];for(let A=0,k=F.length,$=k-1,re=A+1;A<k;A++,$++,re++)$===k&&($=0),re===k&&(re=0),pe[A]=se(F[A],F[$],F[re]);ue.push(pe),K=K.concat(pe)}for(let B=0;B<m;B++){let U=B/m,F=p*Math.cos(U*Math.PI/2),A=f*Math.sin(U*Math.PI/2)+g;for(let k=0,$=G.length;k<$;k++){let re=L(G[k],ae[k],A);ce(re.x,re.y,-F)}for(let k=0,$=H.length;k<$;k++){let re=H[k];pe=ue[k];for(let W=0,ne=re.length;W<ne;W++){let te=L(re[W],pe[W],A);ce(te.x,te.y,-F)}}}let ee=f+g;for(let B=0;B<X;B++){let U=d?L(D[B],K[B],ee):D[B];E?(M.copy(x.normals[0]).multiplyScalar(U.x),b.copy(x.binormals[0]).multiplyScalar(U.y),P.copy(y[0]).add(M).add(b),ce(P.x,P.y,P.z)):ce(U.x,U.y,0)}for(let B=1;B<=h;B++)for(let U=0;U<X;U++){let F=d?L(D[U],K[U],ee):D[U];E?(M.copy(x.normals[B]).multiplyScalar(F.x),b.copy(x.binormals[B]).multiplyScalar(F.y),P.copy(y[B]).add(M).add(b),ce(P.x,P.y,P.z)):ce(F.x,F.y,u/h*B)}for(let B=m-1;B>=0;B--){let U=B/m,F=p*Math.cos(U*Math.PI/2),A=f*Math.sin(U*Math.PI/2)+g;for(let k=0,$=G.length;k<$;k++){let re=L(G[k],ae[k],A);ce(re.x,re.y,u+F)}for(let k=0,$=H.length;k<$;k++){let re=H[k];pe=ue[k];for(let W=0,ne=re.length;W<ne;W++){let te=L(re[W],pe[W],A);E?ce(te.x,te.y+y[h-1].y,y[h-1].x+F):ce(te.x,te.y,u+F)}}}function J(B,U){let F=B.length;for(;--F>=0;){let A=F,k=F-1;k<0&&(k=B.length-1);for(let $=0,re=h+2*m;$<re;$++){let W=X*$,ne=X*($+1);T(U+A+W,U+k+W,U+k+ne,U+A+ne)}}}function ce(B,U,F){l.push(B),l.push(U),l.push(F)}function oe(B,U,F){w(B),w(U),w(F);let A=r.length/3,k=_.generateTopUV(n,r,A-3,A-2,A-1);O(k[0]),O(k[1]),O(k[2])}function T(B,U,F,A){w(B),w(U),w(A),w(U),w(F),w(A);let k=r.length/3,$=_.generateSideWallUV(n,r,k-6,k-3,k-2,k-1);O($[0]),O($[1]),O($[3]),O($[1]),O($[2]),O($[3])}function w(B){r.push(l[3*B+0]),r.push(l[3*B+1]),r.push(l[3*B+2])}function O(B){s.push(B.x),s.push(B.y)}(function(){let B=r.length/3;if(d){let U=0,F=X*U;for(let A=0;A<V;A++){let k=N[A];oe(k[2]+F,k[1]+F,k[0]+F)}U=h+2*m,F=X*U;for(let A=0;A<V;A++){let k=N[A];oe(k[0]+F,k[1]+F,k[2]+F)}}else{for(let U=0;U<V;U++){let F=N[U];oe(F[2],F[1],F[0])}for(let U=0;U<V;U++){let F=N[U];oe(F[0]+X*h,F[1]+X*h,F[2]+X*h)}}n.addGroup(B,r.length/3-B,0)})(),(function(){let B=r.length/3,U=0;J(G,U),U+=G.length;for(let F=0,A=H.length;F<A;F++){let k=H[F];J(k,U),U+=k.length}n.addGroup(B,r.length/3-B,1)})()}this.setAttribute("position",new Pe(r,3)),this.setAttribute("uv",new Pe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new mo[r.type]().fromJSON(r)),new i(n,e.options)}},o0={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new he(s,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*r],p=e[3*r+1],f=e[3*r+2],g=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-u),new he(d,1-f),new he(g,1-v)]:[new he(o,1-l),new he(h,1-u),new he(p,1-f),new he(m,1-v)]}},Kc=class i extends $i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Jc=class i extends $i{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Qc=class i extends et{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new C,f=new he;for(let g=0;g<=r;g++){for(let m=0;m<=n;m++){let v=s+m/n*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<r;g++){let m=g*(n+1);for(let v=0;v<n;v++){let _=v+m,y=_,x=_+n+1,b=_+n+2,M=_+1;o.push(y,x,M),o.push(x,b,M)}}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},eh=class i extends et{constructor(e=new go([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;hi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let _=f[m];hi.isClockWise(_)===!0&&(f[m]=_.reverse())}let g=hi.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let _=f[m];p=p.concat(_)}for(let m=0,v=p.length;m<v;m++){let _=p[m];r.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let m=0,v=g.length;m<v;m++){let _=g[m],y=_[0]+u,x=_[1]+u,b=_[2]+u;n.push(y,x,b),l+=3}}this.setIndex(n),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},mi=class i extends et{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,p=[],f=[],g=[],m=[];for(let v=0;v<=n;v++){let _=[],y=v/n,x=0;v===0&&a===0?x=.5/t:v===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(r+M*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(r+M*s)*Math.sin(a+y*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(M+x,1-y),_.push(c++)}h.push(_)}for(let v=0;v<n;v++)for(let _=0;_<t;_++){let y=h[v][_+1],x=h[v][_],b=h[v+1][_],M=h[v+1][_+1];(v!==0||a>0)&&p.push(y,x,M),(v!==n-1||l<Math.PI)&&p.push(x,b,M)}this.setIndex(p),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(g,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},th=class i extends $i{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},gi=class i extends et{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new C,u=new C,d=new C;for(let p=0;p<=n;p++)for(let f=0;f<=r;f++){let g=f/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=r;f++){let g=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,v=(r+1)*(p-1)+f,_=(r+1)*p+f;a.push(g,m,_),a.push(m,v,_)}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},nh=class i extends et{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new C,d=new C,p=new C,f=new C,g=new C,m=new C,v=new C;for(let y=0;y<=n;++y){let x=y/n*s*Math.PI*2;_(x,s,a,e,p),_(x+.01,s,a,e,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let b=0;b<=r;++b){let M=b/r*Math.PI*2,P=-t*Math.cos(M),E=t*Math.sin(M);u.x=p.x+(P*v.x+E*g.x),u.y=p.y+(P*v.y+E*g.y),u.z=p.z+(P*v.z+E*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(y/n),h.push(b/r)}}for(let y=1;y<=n;y++)for(let x=1;x<=r;x++){let b=(r+1)*(y-1)+(x-1),M=(r+1)*y+(x-1),P=(r+1)*y+x,E=(r+1)*(y-1)+x;o.push(b,M,E),o.push(M,P,E)}function _(y,x,b,M,P){let E=Math.cos(y),I=Math.sin(y),D=b/x*y,H=Math.cos(D);P.x=M*(2+H)*.5*E,P.y=M*(2+H)*I*.5,P.z=M*Math.sin(D)*.5}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ji=class i extends et{constructor(e=new po(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new he,h=new C,u=[],d=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let v=a.normals[m],_=a.binormals[m];for(let y=0;y<=r;y++){let x=y/r*Math.PI*2,b=Math.sin(x),M=-Math.cos(x);l.x=M*v.x+b*_.x,l.y=M*v.y+b*_.y,l.z=M*v.z+b*_.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=r;v++)c.x=m/t,c.y=v/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=r;v++){let _=(r+1)*(m-1)+(v-1),y=(r+1)*m+(v-1),x=(r+1)*m+v,b=(r+1)*(m-1)+v;f.push(_,y,b),f.push(y,x,b)}})()})(),this.setIndex(f),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new mo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ih=class extends et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new C,s=new C;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),v=o.getX(p+(g+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),Ud(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Ud(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ud(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var Py=Object.freeze({__proto__:null,BoxGeometry:Ir,CapsuleGeometry:Wc,CircleGeometry:$c,ConeGeometry:Is,CylinderGeometry:kr,DodecahedronGeometry:Xc,EdgesGeometry:jc,ExtrudeGeometry:Zc,IcosahedronGeometry:Kc,LatheGeometry:Rn,OctahedronGeometry:Jc,PlaneGeometry:pi,PolyhedronGeometry:$i,RingGeometry:Qc,ShapeGeometry:eh,SphereGeometry:mi,TetrahedronGeometry:th,TorusGeometry:gi,TorusKnotGeometry:nh,TubeGeometry:ji,WireframeGeometry:ih});var rn=class extends qn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qi=class extends qn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Ha(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function l0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Or=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rh=class extends Or{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pu:s=e,o=2*t-n;break;case Iu:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:a=e,l=2*n-t;break;case Iu:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(r-t),g=f*f,m=g*f,v=-d*m+2*d*g-d*f,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,y=(-1-p)*m+(1.5+p)*g+.5*f,x=p*m-p*g;for(let b=0;b!==o;++b)s[b]=v*a[h+b]+_*a[c+b]+y*a[l+b]+x*a[u+b];return s}},sh=class extends Or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},ah=class extends Or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ha(t,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ha(e.times,Array),values:Ha(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qa:t=this.InterpolantFactoryMethodDiscrete;break;case bc:t=this.InterpolantFactoryMethodLinear;break;case ll:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return bc;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&l0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ll,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};mn.prototype.TimeBufferType=Float32Array,mn.prototype.ValueBufferType=Float32Array,mn.prototype.DefaultInterpolation=bc;var Fi=class extends mn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool",Fi.prototype.ValueBufferType=Array,Fi.prototype.DefaultInterpolation=qa,Fi.prototype.InterpolantFactoryMethodLinear=void 0,Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends mn{};oh.prototype.ValueTypeName="color";var lh=class extends mn{};lh.prototype.ValueTypeName="number";var ch=class extends Or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)tn.slerpFlat(s,0,a,c-o,a,c,l);return s}},vo=class extends mn{InterpolantFactoryMethodLinear(e){return new ch(this.times,this.values,this.getValueSize(),e)}};vo.prototype.ValueTypeName="quaternion",vo.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends mn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string",zi.prototype.ValueBufferType=Array,zi.prototype.DefaultInterpolation=qa,zi.prototype.InterpolantFactoryMethodLinear=void 0,zi.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends mn{};hh.prototype.ValueTypeName="vector";var uh=class{constructor(e,t,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},c0=new uh,dh=class{constructor(e){this.manager=e!==void 0?e:c0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,s){n.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};dh.DEFAULT_MATERIAL_NAME="__DEFAULT";var yo=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_o=class extends yo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hl=new Le,Dd=new C,Nd=new C,ph=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nd),t.updateMatrixWorld(),Hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Iy=new Le,Ly=new C,Uy=new C;var fh=class extends ph{constructor(){super(new no(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends yo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new fh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Dy=new Le,Ny=new Le,ky=new Le;var Oy=new C,By=new tn,Fy=new C,zy=new C;var Hy=new C,Vy=new tn,Gy=new C,Wy=new C;var Th="\\[\\]\\.:\\/",h0=new RegExp("["+Th+"]","g"),Vl="[^"+Th+"]",u0="[^"+Th.replace("\\.","")+"]",d0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Vl)+/(WCOD+)?/.source.replace("WCOD",u0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl)+"$"),p0=["material","materials","bones","map"],lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(e){let t=d0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);p0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=class{constructor(i,e,t){let n=t||lt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray],lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $y=new Float32Array(1);var kd=new Le,xo=class{constructor(e,t,n=0,r=1/0){this.ray=new Vi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kd),this}intersectObject(e,t=!0,n=[]){return mh(e,this,n,t),n.sort(Od),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)mh(e[r],this,n,t);return n.sort(Od),n}};function Od(i,e){return i.distance-e.distance}function mh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)mh(s[a],e,t,!0)}}var Xy=new he;var jy=new C,qy=new C;var Yy=new C;var Zy=new C,Ky=new Le,Jy=new Le;var Qy=new C,e_=new Ie,t_=new Ie;var n_=new C,i_=new C,r_=new C;var s_=new C,a_=new Es;var o_=new gn;var l_=new C;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function f0(){let s=[];s.push([.15,-.37+.05]);for(let o=0;o<=5;o++){let l=-Math.PI/2+o/5*Math.PI/2;s.push([.5-.18+Math.cos(l)*.18,-.37+.18+Math.sin(l)*.18])}for(let o=0;o<=5;o++){let l=o/5*Math.PI/2;s.push([.5-.18+Math.cos(l)*.18,.37-.18+Math.sin(l)*.18])}s.push([.15,.37-.05]);let a=new Rn(s.map(o=>new he(o[0],o[1])),14);return a.rotateX(Math.PI/2),a.computeVertexNormals(),a}function m0(){let i=[];for(let t=0;t<=16;t++){let n=-Math.PI/2+t/16*Math.PI;i.push(new he(Math.max(.1,Math.cos(n)*.47),Math.sin(n)*.43))}i[0].x=.1,i[16].x=.1;let e=new Rn(i,22);return e.rotateX(Math.PI/2),e.computeVertexNormals(),e}function g0(i){let e=new Dr(i),t=new As,n=new Ke(new mi(10,24,16),new qt({color:13616051,side:Br}));t.add(n);let r=(a,o,l,c,h=16777215)=>{let u=new Ke(new pi(a,o),new qt({color:new Ie(h).multiplyScalar(c),side:bo}));u.position.set(...l),u.lookAt(0,0,0),t.add(u)};r(8,5,[0,7,4],3.2,16774374),r(4,6,[-7,2,3],1.6,16773344),r(4,4,[7,1,2],1.2,15266047),r(10,3,[0,-6,0],.6,15918806);let s=e.fromScene(t,.035).texture;return e.dispose(),s}function v0(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(90,60,35,0.38)"),t.addColorStop(.55,"rgba(90,60,35,0.14)"),t.addColorStop(1,"rgba(90,60,35,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new lo(i);return n.colorSpace=kt,n}var Eo=new Le,Os=new C,ap=new C,Bs=new C,h_=new C,op=new Ie,y0=new C;function _0(i,e){return Os.set(i.n[0],i.n[1],i.n[2]).normalize(),Bs.set(i.t[0],i.t[1],i.t[2]),Bs.addScaledVector(Os,-Bs.dot(Os)).normalize(),ap.crossVectors(Bs,Os),Eo.makeBasis(Os,ap,Bs),Eo.scale(y0.set(e,e,e)),Eo.setPosition(i.p[0],i.p[1],i.p[2]),Eo}var Ao=class{constructor(e){this.host=e;let t=this.renderer=new ro({antialias:!0,alpha:!0,preserveDrawingBuffer:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2.5)),t.outputColorSpace=kt,t.toneMapping=Bd,t.toneMappingExposure=1,e.appendChild(t.domElement),this.scene=new As,this.scene.environment=g0(t),this.camera=new Ot(30,1,.1,500);let n=new _o(16774890,11901824,.55);this.scene.add(n);let r=new Ns(16773599,1.5);r.position.set(-4,9,8),this.scene.add(r);let s=new Ns(14674431,.6);s.position.set(6,3,-6),this.scene.add(s),this.pivot=new Ct,this.scene.add(this.pivot),this.content=new Ct,this.pivot.add(this.content),this.shadow=new Ke(new pi(1,1),new qt({map:v0(),transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.scene.add(this.shadow),this.geo=f0(),this.roundGeo=m0(),this.baseMat=new rn({roughness:.26,metalness:0,envMapIntensity:.9}),this.meshes=[],this.yaw=0,this.pitch=.12,this.tYaw=0,this.tPitch=.12,this.zoom=1,this.dirty=!0,this.radius=6,this.lines=[],this.margin=1.14,this.lift=.1,this.raycaster=new xo,this._input(),this._resize=()=>this.resize(),window.addEventListener("resize",this._resize),window.ResizeObserver&&new ResizeObserver(()=>this.resize()).observe(e),this.resize();let a=()=>{requestAnimationFrame(a),this._tick()};a()}attach(e){this.host!==e&&(this.host=e,e.appendChild(this.renderer.domElement),window.ResizeObserver&&new ResizeObserver(()=>this.resize()).observe(e)),this.resize()}resize(){let e=this.host.clientWidth||300,t=this.host.clientHeight||300;e===this._w&&t===this._h||(this._w=e,this._h=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this._fit(),this.dirty=!0)}_fit(){let e=this.camera.fov*Math.PI/180,t=this.camera.aspect,n=this.radius/Math.sin(e/2),r=this.radius/Math.sin(Math.atan(Math.tan(e/2)*t)),s=Math.max(n,r)*this.margin/this.zoom,a=this.radius*this.lift;this.camera.position.set(0,a,s),this.camera.lookAt(0,a,0)}clear(){this.onClear&&this.onClear();for(let e of this.meshes)this.content.remove(e),e.material.dispose(),e.dispose();for(let e of this.lines)this.content.remove(e),e.geometry.dispose(),e.material.dispose();this.stuff&&(this.content.remove(this.stuff),this.stuff.geometry.dispose(),this.stuff=null),this.meshes=[],this.lines=[]}show(e,t){this.clear();for(let s of e){let a=s.beads.length;if(!a)continue;let o=this.baseMat.clone(),l=new Nr(s.round?this.roundGeo:this.geo,o,a);l.userData={id:s.id,beads:s.beads},s.beads.forEach((c,h)=>{l.setMatrixAt(h,_0(c,c.scale||1)),l.setColorAt(h,op.set(c.color))}),l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.computeBoundingSphere(),this.content.add(l),this.meshes.push(l)}let n=t.center;this.content.position.set(-n[0],-n[1],-n[2]),this.radius=t.radius,this._fit();let r=(t.floorY??-t.radius)-n[1]-.25;this.shadow.position.set(0,r,0),this.shadow.scale.setScalar(t.radius*1.5),this.shadow.visible=t.shadow!==!1,this.dirty=!0}setGhost(e){for(let t of this.meshes){let n=e(t.userData.id);t.material.transparent=n,t.material.opacity=n?.13:1,t.material.depthWrite=!n,t.material.needsUpdate=!0,t.renderOrder=n?2:0,t.userData.ghost=n}this.dirty=!0}setCount(e,t){let n=this.meshes.find(r=>r.userData.id===e);n&&(n.count=t,this.dirty=!0)}recolor(e){for(let t of this.meshes)t.userData.beads.forEach((n,r)=>{n.color=e(t.userData.id,n),t.setColorAt(r,op.set(n.color))}),t.instanceColor.needsUpdate=!0;this.dirty=!0}addLine(e,t=3116931){let n=new et().setFromPoints(e.map(s=>new C(...s))),r=new Wi(n,new Gi({color:t,transparent:!0,opacity:.9,depthTest:!0}));this.content.add(r),this.lines.push(r),this.dirty=!0}addTube(e,t,n=.07,r=!0){if(e.length<2)return[];let s=new fi(e.map(c=>new C(...c)),!1,"centripetal",.5),a=new ji(s,Math.max(8,e.length*10),n,8,!1),o=new Ke(a,new rn({color:t,roughness:.35,emissive:t,emissiveIntensity:.25}));this.content.add(o),this.lines.push(o);let l=[o];if(r){let c=new Ke(a.clone(),new qt({color:t,transparent:!0,opacity:.38,depthTest:!1,depthWrite:!1}));c.renderOrder=5,this.content.add(c),this.lines.push(c),l.push(c)}return this.dirty=!0,l}addHalo(e,t,n=16763196,r=.62){let s=new gi(r,.075,10,40),a=new Ke(s,new qt({color:n}));return a.position.set(e[0]+t[0]*.12,e[1]+t[1]*.12,e[2]+t[2]*.12),a.lookAt(a.position.x+t[0],a.position.y+t[1],a.position.z+t[2]),this.content.add(a),this.lines.push(a),this.dirty=!0,a}setStuffing(e,t,n=15855078,r=1){if(this.stuff&&(this.content.remove(this.stuff),this.stuff.geometry.dispose(),this.stuff=null),t&&e){let s=new Rn(e.map(a=>new he(a[0],a[1])),40);this.stuff=new Ke(s,new rn({color:n,roughness:.95,side:bo})),this.stuff.scale.z=r,this.content.add(this.stuff)}this.dirty=!0}view(e){let t={front:[0,.12],side:[-Math.PI/2,.08],back:[Math.PI,.12],top:[0,Math.PI/2-.001],bottom:[0,-Math.PI/2+.001]}[e];if(!t)return;let n=t[0],r=this.yaw;n=r+((n-r)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI,this.tYaw=n,this.tPitch=t[1],this.dirty=!0}resetView(){this.zoom=1,this._fit(),this.view("front")}_tick(){(Math.abs(this.tYaw-this.yaw)>1e-4||Math.abs(this.tPitch-this.pitch)>1e-4)&&(this.yaw+=(this.tYaw-this.yaw)*.2,this.pitch+=(this.tPitch-this.pitch)*.2,this.dirty=!0),this.dirty&&(this.dirty=!1,this.pivot.rotation.set(this.pitch,this.yaw,0,"XYZ"),this.shadow.visible=this.shadow.visible&&!0,this.shadow.material.opacity=Math.max(0,Math.cos(this.pitch)),this.beforeRender&&this.beforeRender(),this.renderer.render(this.scene,this.camera),this.onRender&&this.onRender())}renderNow(){this.dirty=!0,this._tick()}snapshot(e=220){this.pivot.rotation.set(this.pitch,this.yaw,0,"XYZ"),this.renderer.render(this.scene,this.camera);let t=this.renderer.domElement,n=document.createElement("canvas");n.width=n.height=e;let r=n.getContext("2d");r.fillStyle="#f9f2e6",r.fillRect(0,0,e,e);let s=Math.min(t.width,t.height);return r.drawImage(t,(t.width-s)/2,(t.height-s)/2,s,s,0,0,e,e),n.toDataURL("image/jpeg",.82)}screenOf(e){this.pivot.rotation.set(this.pitch,this.yaw,0,"XYZ"),this.scene.updateMatrixWorld(!0);let t=new C(e[0],e[1],e[2]).applyMatrix4(this.content.matrixWorld).project(this.camera),n=this.renderer.domElement.getBoundingClientRect();return[n.left+(t.x+1)/2*n.width,n.top+(1-t.y)/2*n.height]}pick(e,t){let n=this.renderer.domElement.getBoundingClientRect(),r=new he((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1);this.raycaster.setFromCamera(r,this.camera);let s=this.raycaster.intersectObjects(this.meshes.filter(a=>!a.userData.ghost),!1);for(let a of s)if(a.instanceId!=null&&a.instanceId<a.object.count)return{id:a.object.userData.id,bead:a.object.userData.beads[a.instanceId]};return null}_input(){let e=this.renderer.domElement,t=new Map,n=null,r=!1,s=0,a=1;e.addEventListener("pointerdown",l=>{if(e.setPointerCapture(l.pointerId),t.set(l.pointerId,[l.clientX,l.clientY]),t.size===1&&(n=[l.clientX,l.clientY,this.tYaw,this.tPitch],r=!1),t.size===2){let[c,h]=[...t.values()];s=Math.hypot(c[0]-h[0],c[1]-h[1]),a=this.zoom,r=!0}}),e.addEventListener("pointermove",l=>{if(!t.has(l.pointerId))return;if(t.set(l.pointerId,[l.clientX,l.clientY]),t.size===2){let[u,d]=[...t.values()],p=Math.hypot(u[0]-d[0],u[1]-d[1]);this.zoom=Math.max(.6,Math.min(2.6,a*p/(s||1))),this._fit(),this.dirty=!0;return}if(!n)return;let c=l.clientX-n[0],h=l.clientY-n[1];Math.hypot(c,h)>6&&(r=!0),r&&(this.tYaw=this.yaw=n[2]+c*.011,this.tPitch=this.pitch=Math.max(-1.55,Math.min(1.55,n[3]+h*.009)),this.dirty=!0)});let o=l=>{let c=t.has(l.pointerId);t.delete(l.pointerId),c&&t.size===0&&(!r&&n&&this.onTap&&l.type==="pointerup"&&this.onTap(l.clientX,l.clientY),n=null)};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("wheel",l=>{l.preventDefault(),this.zoom=Math.max(.6,Math.min(2.6,this.zoom*(l.deltaY<0?1.08:.93))),this._fit(),this.dirty=!0},{passive:!1})}};var Ro={de:{handStyle:"H\xE4nde-Stil",hsReal:"Echt",hsComic:"Comic",hsNote:"Echt: Beispiel-Clips mit echten H\xE4nden. Comic: gezeichnete 3D-H\xE4nde.",exTech:"Beispiel-Technik",readAloud:"Vorlesen",stopReading:"Stopp",autoNext:"Automatisch weiter",ttsNone:"Vorlesen geht auf diesem Ger\xE4t leider nicht.",rhHint:"Tippen zum Vergr\xF6\xDFern",rhHintOpen:"Tippen zum Verkleinern",rhShow:"Beispiel einblenden",rhHide:"Ausblenden",voiceCredit:"Vorlese-Stimme: Thorsten (deutsch, CC0) und LJ Speech (englisch, gemeinfrei), erzeugt mit Piper.",rc_pick:"Perle aufnehmen",rc_increase:"Zunahme",rc_skip:"L\xFCcke \xFCberspringen",rc_stuffing:"F\xFCllen",rc_closing:"Schlie\xDFen",rc_sewing:"Ann\xE4hen",rc_xpickup:"Neue Perle aufnehmen",rc_xpass:"Durch eine Perle",rc_xcross:"\xDCber Kreuz",rc_xloop:"Schlaufe",rc_xclose:"Kugel schlie\xDFen",rc_xhide:"Enden vern\xE4hen",sp_row:"Reihe {a} von {b}.",sp_cols:"{n} Perlen in {c}.",tagline:"Kleine Perlentiere, Reihe f\xFCr Reihe.",newFig:"Neue Figur",mine:"Meine Figuren",empty:"Noch nichts gef\xE4delt. W\xE4hl oben eine Figur.",tabShape:"Form",tabPaint:"Malen",tabGuide:"Anleitung",tabList:"Einkauf",front:"Vorne",side:"Seite",back:"Hinten",top:"Oben",bottom:"Unten",drag:"Ziehen zum Drehen",undo:"Zur\xFCck",reset:"Neu",resetQ:"Figur auf den Anfang zur\xFCcksetzen?",resetYes:"Zur\xFCcksetzen",cancel:"Abbrechen",bodyShape:"K\xF6rperform",parts:"Teile",focus:"Fokus",whole:"Ganze Figur",recent:"Zuletzt",palette:"Perlenfarben",paintingWith:"Du malst mit",tapPaints:"Ein Tipp malt",one:"Eine Perle",row:"Reihe",part:"Ganzes Teil",sym:"Symmetrie",clearPaint:"Bemalung entfernen",rowOf:"Reihe {a} von {b}",beads:"Perlen",rowShort:"Reihe",beadByBead:"Perle f\xFCr Perle",wholeRow:"Ganze Reihe",play:"Abspielen",stop:"Stopp",stuffing:"F\xFCllung",piecesH:"Teil",make2:"\xD72",left:"links",right:"rechts",i_start:"F\xE4dle <b>{n}</b> Perlen auf und schlie\xDFe sie zum Ring.",i_same:"<b>1</b> Perle in jede L\xFCcke.",i_dbl:"<b>2</b> Perlen in jede L\xFCcke.",i_inc:"Zunahme <b>(+2)</b> an Position {p}, sonst 1 Perle pro L\xFCcke.",i_skip:"L\xFCcke {p} <b>\xFCberspringen</b>, sonst 1 Perle pro L\xFCcke.",n_color:"Farbe {l} beginnt hier.",n_close:"Faden durch die letzte Reihe ziehen und fest zuziehen.",n_stuff:"Jetzt ausstopfen, solange die \xD6ffnung gro\xDF ist.",n_sew:"Offenes Ende: an den K\xF6rper n\xE4hen.",total:"Perlen gesamt",colors:"Farben",size:"Gr\xF6\xDFe",beadSize:"Perlengr\xF6\xDFe",shopping:"Einkaufsliste",extra:"+10 % Reserve",pieceList:"Alle Teile",rowsN:"{n} Reihen",share:"Liste teilen",copied:"Liste kopiert",settings:"Einstellungen",language:"Sprache",deleteAll:"Alle Figuren l\xF6schen",deleteAllQ:"Wirklich alle Figuren l\xF6schen?",del:"L\xF6schen",rename:"Umbenennen",duplicate:"Duplizieren",delQ:"\u201E{n}\u201C l\xF6schen?",save:"Speichern",copyOf:"{n} (Kopie)",saved:"Gespeichert",offline:"Offline bereit",about:"Bead Burrow \xB7 Version 1.5 \xB7 ein Pixel-Scallywag-Projekt. Alles bleibt auf deinem Ger\xE4t.",updated:"Ge\xE4ndert",name:"Name",grams:"g",fig_dog:"Hund",fig_bear:"B\xE4r",fig_mouse:"Maus",fig_fox:"Fuchs",fig_pig:"Schwein",fig_bag:"T\xE4schchen",fig_bauble:"Kugel",fig_xball:"Weihnachtskugel",fig_star:"Stern",fig_tree:"Tanne",fig_berry:"Erdbeer-Anh\xE4nger",cat_animal:"Tiere",cat_bag:"Taschen",cat_xmas:"Tannenbaumschmuck",cat_keychain:"Schl\xFCsselanh\xE4nger",body_wide:"Breit",body_ball:"Kugel",body_puff:"Stern",body_cone:"Kegel",body_bag:"Tasche",body_berry:"Erdbeere",v_snout:"Schnauze",v_muzzle:"Spitze Schnauze",v_pignose:"R\xFCssel",v_points:"Zacken",v_trunk:"Stamm",v_fluffy:"Buschig",v_wag:"Wedelschwanz",v_curl:"Ringel",v_stub:"Stummel",v_hanger:"Aufh\xE4nger",v_keyring:"Bl\xE4tter + Schlaufe",v_topstar:"Stern oben",v_handle:"Henkel",v_strap:"Langer Riemen",v_dog:"Schlappohren",v_mouse:"Mausohren",v_fox:"Fuchsohren",v_pig:"Schweineohren",p_snout:"Schnauze",p_point:"Zacke oben",p_ray:"Zacke Seite",p_leg:"Zacke unten",p_trunk:"Stamm",p_cap:"Kappe",p_sepal:"Kelchblatt",p_star:"Spitze",p_spike:"Strahl",p_handle:"Henkel",slot_handle:"Henkel",slot_hanger:"Aufh\xE4nger",slot_points:"Zacken",slot_topper:"Spitze",slot_trunk:"Stamm",slot_keyring:"Oben",tplTip_bag:"Die Tasche bleibt oben offen. Der Henkel wird an beiden Seiten angen\xE4ht.",tplTip_bauble:"Kugel f\xE4deln, f\xFCllen, Kappe und Schlaufe oben ann\xE4hen.",tplTip_star:"Flacher Kern, 5 Zacken ann\xE4hen. Wenig Watte.",tplTip_tree:"Unten breit, oben spitz. Kugeln nach Lust bemalen.",tplTip_berry:"Fertig mit Schlaufe als Schl\xFCsselanh\xE4nger oder Taschenanh\xE4nger.",fixColors:"Farben korrigieren",changed:"ge\xE4ndert",pickFigAI:"Erkannt \u2013 stimmt das Tier?",role_body:"Fell/K\xF6rper",role_belly:"Bauch & Gesicht",role_ears:"Ohren",role_beak:"Schnauze/Schnabel",role_tail:"Schwanz",role_eyes:"Augen",baseFig:"Grundfigur",deleted:"Gel\xF6scht",delSub:"Das kann man nicht r\xFCckg\xE4ngig machen.",n_rim:"Offener Rand: Faden doppelt durch die letzte Reihe ziehen, damit sie fest bleibt. Nicht zuziehen.",start3d:"Anfang in 3D ansehen",start3dSub:"Genau {n} Perlen, wie in deiner Anleitung.",fig_chick:"K\xFCken",fig_cat:"Katze",fig_bunny:"H\xE4schen",fig_owl:"Eule",body_round:"Rund",body_egg:"Ei",body_tall:"L\xE4nglich",slot_beak:"Schnabel & Nase",slot_wings:"Fl\xFCgel & Arme",slot_feet:"F\xFC\xDFe",slot_tail:"Schwanz",slot_top:"Kopfschmuck",slot_ears:"Ohren",v_none:"Ohne",v_small:"Klein",v_pointy:"Spitz",v_nose:"N\xE4schen",v_wings_small:"Kleine Fl\xFCgel",v_large:"Gro\xDFe Fl\xFCgel",v_arms:"\xC4rmchen",v_nubs:"Stummelf\xFC\xDFe",v_paws:"Pfoten",v_claws:"Krallen",v_tuft:"B\xFCschel",v_double:"Doppelt",v_long:"Lang",v_pom:"Puschel",v_sprout:"Spr\xF6ssling",v_bow:"Schleife",v_tufts:"Federohren",v_cat:"Katzenohren",v_bunny:"Hasenohren",v_round:"Rundohren",p_body:"K\xF6rper",p_beak:"Schnabel",p_nose:"Nase",p_wing:"Fl\xFCgel",p_arm:"Arm",p_foot:"Fu\xDF",p_paw:"Pfote",p_claw:"Kralle",p_tail:"Schwanz",p_pom:"Puschel",p_stem:"Stiel",p_leaf:"Blatt",p_knot:"Knoten",p_loop:"Schlaufe",p_tuft:"Federohr",p_ear:"Ohr",close:"Schlie\xDFen",hands:"H\xE4nde",vOn:"An",vIntro:"Technik-Clip am Anfang",techWatch:"Technik ansehen",techExample:"Beispiel",tech_start:"Anfangen: erster Ring",tech_increase:"Zunahme: 2 Perlen in eine L\xFCcke",tech_skip:"\xDCberspringen: L\xFCcke ohne Perle",tech_stuffing:"F\xFCllen mit Watte",tech_closing:"Schlie\xDFen und vern\xE4hen",tech_sewing:"Teil ann\xE4hen",techNote:"KI-Video, zeigt nur die Technik. Perlenzahl und Farben stehen in deiner Anleitung.",techOffline:"Clip gerade nicht ladbar.",fromPhoto:"Aus einem Foto",fromPhotoSub:"Hund, Katze & Co. fotografieren, Perlenfigur bekommen",camera:"Kamera",gallery:"Galerie",photoColors:"Farben im Foto",aiDetect:"Mit KI erkennen",aiSends:"Das Foto geht daf\xFCr an {h}.",aiNoKey:"F\xFCr {h} fehlt dein Schl\xFCssel. Trag ihn in den Einstellungen ein.",aiOff:"KI-Erkennung ist aus. W\xE4hl die Figur selbst.",aiBusy:"Erkenne \u2026",aiFound:"Erkannt: {n} \u2192 {f}",aiFail:"Erkennung klappt gerade nicht ({e}). W\xE4hl die Figur selbst.",pickFig:"Figur",nearest:"N\xE4chste passende Figur, keine exakte Kopie. Feinschliff machst du danach beim Malen.",createFig:"Figur erstellen",photoFig:"Foto-Figur",vision:"Foto-Erkennung",vOff:"Aus",apiKey:"API-Schl\xFCssel",keyHint:"Kostenlos bei {h}. Bleibt nur auf diesem Ger\xE4t.",getKey:"Schl\xFCssel holen",ovhHint:"Ohne Schl\xFCssel, Server in der EU. Gratis-Stufe mit 2 Anfragen pro Minute, kann OVH jederzeit \xE4ndern.",keySaved:"Schl\xFCssel gespeichert",video:"Video",videoH:"Video der Anleitung",vView:"Ansicht",vFlow:"Ablauf",vSpeed:"Tempo",vScope:"Umfang",slow:"Langsam",normal:"Normal",fast:"Schnell",thisPiece:"Dieses Teil",allPieces:"Alle Teile",length:"L\xE4nge ca. {s} s",makeVideo:"Video erstellen",recording:"Video wird erstellt \u2026 {p} %",ready:"Fertig: {s} s",saveVideo:"Speichern",shareVideo:"Teilen",noVideo:"Dein Browser kann keine Videos aufnehmen.",videoSaved:"Video gespeichert",madeWith:"gemacht mit",introV:"Reihe f\xFCr Reihe zum Nachf\xE4deln",savedDl:"Gespeichert in Filme/BeadBurrow",tooLong:"Lang! Tipp: Schnell oder Reihe f\xFCr Reihe.",hintTap:"Tippe auf eine Perle zum Malen",from:"aus",open:"\xD6ffnen"},en:{handStyle:"Hand style",hsReal:"Real",hsComic:"Comic",hsNote:"Real: example clips with real hands. Comic: drawn 3D hands.",exTech:"Example technique",readAloud:"Read aloud",stopReading:"Stop",autoNext:"Auto next",ttsNone:"Read aloud isn\u2019t available on this device.",rhHint:"Tap to enlarge",rhHintOpen:"Tap to shrink",rhShow:"Show example",rhHide:"Hide",voiceCredit:"Read-aloud voice: Thorsten (German, CC0) and LJ Speech (English, public domain), made with Piper.",rc_pick:"Pick up a bead",rc_increase:"Increase",rc_skip:"Skip a gap",rc_stuffing:"Stuffing",rc_closing:"Closing",rc_sewing:"Sewing on",rc_xpickup:"Pick up a new bead",rc_xpass:"Through a bead",rc_xcross:"Cross",rc_xloop:"Loop",rc_xclose:"Close the ball",rc_xhide:"Hide the ends",sp_row:"Row {a} of {b}.",sp_cols:"{n} beads in {c}.",tagline:"Tiny bead critters, row by row.",newFig:"New figure",mine:"My figures",empty:"Nothing strung yet. Pick a figure above.",tabShape:"Shape",tabPaint:"Paint",tabGuide:"Guide",tabList:"Shopping",front:"Front",side:"Side",back:"Back",top:"Top",bottom:"Bottom",drag:"Drag to turn",undo:"Undo",reset:"Reset",resetQ:"Reset this figure to the start?",resetYes:"Reset",cancel:"Cancel",bodyShape:"Body shape",parts:"Parts",focus:"Focus",whole:"Whole figure",recent:"Recent",palette:"Bead colors",paintingWith:"Painting with",tapPaints:"A tap paints",one:"One bead",row:"Its row",part:"Its part",sym:"Symmetry",clearPaint:"Clear paint",rowOf:"Row {a} of {b}",beads:"beads",rowShort:"Row",beadByBead:"Bead by bead",wholeRow:"Whole row",play:"Play",stop:"Stop",stuffing:"Stuffing",piecesH:"Piece",make2:"\xD72",left:"left",right:"right",i_start:"String <b>{n}</b> beads and close them into a ring.",i_same:"<b>1</b> bead in every gap.",i_dbl:"<b>2</b> beads in every gap.",i_inc:"Increase <b>(+2)</b> at position {p}, 1 bead in the other gaps.",i_skip:"<b>Skip</b> gap {p}, 1 bead in the other gaps.",n_color:"Color {l} starts here.",n_close:"Thread through the last row and pull tight to close.",n_stuff:"Stuff it now while the opening is wide.",n_sew:"Open end: sew it onto the body.",total:"Beads total",colors:"Colors",size:"Size",beadSize:"Bead size",shopping:"Shopping list",extra:"+10 % spare",pieceList:"All pieces",rowsN:"{n} rows",share:"Share list",copied:"List copied",settings:"Settings",language:"Language",deleteAll:"Delete all figures",deleteAllQ:"Really delete all figures?",del:"Delete",rename:"Rename",duplicate:"Duplicate",delQ:"Delete \u201C{n}\u201D?",save:"Save",copyOf:"{n} (copy)",saved:"Saved",offline:"Ready offline",about:"Bead Burrow \xB7 version 1.5 \xB7 a Pixel Scallywag project. Everything stays on your device.",updated:"Edited",name:"Name",grams:"g",fig_dog:"Dog",fig_bear:"Bear",fig_mouse:"Mouse",fig_fox:"Fox",fig_pig:"Pig",fig_bag:"Little bag",fig_bauble:"Bauble",fig_xball:"Christmas ball",fig_star:"Star",fig_tree:"Christmas tree",fig_berry:"Strawberry charm",cat_animal:"Animals",cat_bag:"Bags",cat_xmas:"Christmas ornaments",cat_keychain:"Keychains",body_wide:"Wide",body_ball:"Ball",body_puff:"Star",body_cone:"Cone",body_bag:"Bag",body_berry:"Strawberry",v_snout:"Snout",v_muzzle:"Pointy snout",v_pignose:"Pig snout",v_points:"Points",v_trunk:"Trunk",v_fluffy:"Bushy",v_wag:"Wagging",v_curl:"Curly",v_stub:"Stubby",v_hanger:"Hanger",v_keyring:"Leaves + loop",v_topstar:"Star on top",v_handle:"Handle",v_strap:"Long strap",v_dog:"Floppy ears",v_mouse:"Mouse ears",v_fox:"Fox ears",v_pig:"Pig ears",p_snout:"Snout",p_point:"Top point",p_ray:"Side point",p_leg:"Bottom point",p_trunk:"Trunk",p_cap:"Cap",p_sepal:"Sepal",p_star:"Tip",p_spike:"Ray",p_handle:"Handle",slot_handle:"Handle",slot_hanger:"Hanger",slot_points:"Points",slot_topper:"Top",slot_trunk:"Trunk",slot_keyring:"Top",tplTip_bag:"The bag stays open at the top. Sew the handle on at both sides.",tplTip_bauble:"String the ball, stuff it, sew cap and loop on top.",tplTip_star:"Flat core, sew on 5 points. Little stuffing.",tplTip_tree:"Wide at the bottom, pointy on top. Paint baubles as you like.",tplTip_berry:"With the loop it is a keychain or bag charm.",fixColors:"Fix colours",changed:"changed",pickFigAI:"Detected \u2013 right animal?",role_body:"Coat/body",role_belly:"Belly & face",role_ears:"Ears",role_beak:"Snout/beak",role_tail:"Tail",role_eyes:"Eyes",baseFig:"Base figure",deleted:"Deleted",delSub:"This can\u2019t be undone.",n_rim:"Open rim: pass the thread through the last row twice so it holds. Don\u2019t pull it closed.",start3d:"Watch the start in 3D",start3dSub:"Exactly {n} beads, like your guide.",fig_chick:"Chick",fig_cat:"Cat",fig_bunny:"Bunny",fig_owl:"Owl",body_round:"Round",body_egg:"Egg",body_tall:"Tall",slot_beak:"Beak & nose",slot_wings:"Wings & arms",slot_feet:"Feet",slot_tail:"Tail",slot_top:"Topper",slot_ears:"Ears",v_none:"None",v_small:"Small",v_pointy:"Pointy",v_nose:"Little nose",v_wings_small:"Small wings",v_large:"Large wings",v_arms:"Little arms",v_nubs:"Nubs",v_paws:"Paws",v_claws:"Talons",v_tuft:"Tuft",v_double:"Double",v_long:"Long",v_pom:"Pom-pom",v_sprout:"Sprout",v_bow:"Bow",v_tufts:"Ear tufts",v_cat:"Cat ears",v_bunny:"Bunny ears",v_round:"Round ears",p_body:"Body",p_beak:"Beak",p_nose:"Nose",p_wing:"Wing",p_arm:"Arm",p_foot:"Foot",p_paw:"Paw",p_claw:"Talon",p_tail:"Tail",p_pom:"Pom-pom",p_stem:"Stem",p_leaf:"Leaf",p_knot:"Knot",p_loop:"Loop",p_tuft:"Ear tuft",p_ear:"Ear",close:"Close",hands:"Hands",vOn:"On",vIntro:"Technique clip at start",techWatch:"Watch technique",techExample:"Example",tech_start:"Starting: first ring",tech_increase:"Increase: 2 beads in one gap",tech_skip:"Skip: gap without a bead",tech_stuffing:"Stuffing",tech_closing:"Closing and finishing",tech_sewing:"Sewing on a part",techNote:"AI video, shows the technique only. Bead counts and colours are in your guide.",techOffline:"Clip can\u2019t load right now.",fromPhoto:"From a photo",fromPhotoSub:"Snap your dog, cat & co., get a bead figure",camera:"Camera",gallery:"Gallery",photoColors:"Colors in the photo",aiDetect:"Recognize with AI",aiSends:"The photo is sent to {h} for this.",aiNoKey:"Your key for {h} is missing. Add it in Settings.",aiOff:"AI recognition is off. Pick the figure yourself.",aiBusy:"Recognizing \u2026",aiFound:"Recognized: {n} \u2192 {f}",aiFail:"Recognition failed ({e}). Pick the figure yourself.",pickFig:"Figure",nearest:"Nearest matching figure, not an exact copy. Fine-tune it in Paint afterwards.",createFig:"Create figure",photoFig:"Photo figure",vision:"Photo recognition",vOff:"Off",apiKey:"API key",keyHint:"Free at {h}. Stays on this device only.",getKey:"Get a key",ovhHint:"No key needed, servers in the EU. Free tier with 2 requests per minute; OVH can change it anytime.",keySaved:"Key saved",video:"Video",videoH:"Guide video",vView:"View",vFlow:"Flow",vSpeed:"Speed",vScope:"Scope",slow:"Slow",normal:"Normal",fast:"Fast",thisPiece:"This piece",allPieces:"All pieces",length:"About {s} s",makeVideo:"Create video",recording:"Creating video \u2026 {p} %",ready:"Done: {s} s",saveVideo:"Save",shareVideo:"Share",noVideo:"Your browser can\u2019t record videos.",videoSaved:"Video saved",madeWith:"made with",introV:"Row by row, ready to bead",savedDl:"Saved to Movies/BeadBurrow",tooLong:"Long! Tip: Fast or Whole row.",hintTap:"Tap a bead to paint it",from:"from",open:"Open"}};var Po=i=>{let e=parseInt(i.slice(1),16);return[e>>16,e>>8&255,e&255]},x0=(i,e,t)=>"#"+(1<<24|i<<16|e<<8|t).toString(16).slice(1);function zs(i,e,t){let n=u=>(u/=255,u>.04045?Math.pow((u+.055)/1.055,2.4):u/12.92),r=n(i),s=n(e),a=n(t),o=(r*.4124+s*.3576+a*.1805)/.95047,l=r*.2126+s*.7152+a*.0722,c=(r*.0193+s*.1192+a*.9505)/1.08883,h=u=>u>.008856?Math.cbrt(u):7.787*u+16/116;return o=h(o),l=h(l),c=h(c),[116*l-16,500*(o-l),200*(l-c)]}var Co=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2]),b0=un.map(i=>zs(...Po(i[1])));function cp(i){let e=zs(...Po(i)),t=0,n=1e9;return b0.forEach((r,s)=>{let a=Co(e,r);a<n&&(n=a,t=s)}),un[t][1]}var Fs=i=>zs(...Po(i))[0]<35;async function hp(i,e=640){let t=URL.createObjectURL(i);try{let n=await new Promise((a,o)=>{let l=new Image;l.onload=()=>a(l),l.onerror=()=>o(new Error("image")),l.src=t}),r=Math.min(1,e/Math.max(n.naturalWidth,n.naturalHeight)),s=document.createElement("canvas");return s.width=Math.max(1,Math.round(n.naturalWidth*r)),s.height=Math.max(1,Math.round(n.naturalHeight*r)),s.getContext("2d").drawImage(n,0,0,s.width,s.height),s}finally{setTimeout(()=>URL.revokeObjectURL(t),1e3)}}function up(i,e=6){let n=document.createElement("canvas"),r=96/Math.max(i.width,i.height);n.width=Math.max(1,Math.round(i.width*r)),n.height=Math.max(1,Math.round(i.height*r));let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0,n.width,n.height);let a=s.getImageData(0,0,n.width,n.height).data,o=n.width,l=n.height,c=[],h=[];for(let y=0;y<l;y++)for(let x=0;x<o;x++){let b=(y*o+x)*4;if(a[b+3]<128)continue;let M=zs(a[b],a[b+1],a[b+2]),P=(x/o-.5)*2,E=(y/l-.5)*2,I=Math.exp(-(P*P+E*E)*1.6);(x<2||y<2||x>=o-2||y>=l-2)&&h.push(M),c.push({L:M,rgb:[a[b],a[b+1],a[b+2]],w:I})}let u=[0,1,2].map(y=>{let x=h.map(b=>b[y]).sort((b,M)=>b-M);return x[x.length>>1]||0}),d=c.filter(y=>Co(y.L,u)>14),p=d.length>50?d:c,f=[p.reduce((y,x)=>x.w>y.w?x:y,p[0]).L.slice()];for(;f.length<e;){let y=null,x=-1;for(let b of p){let M=Math.min(...f.map(P=>Co(P,b.L)))*b.w;M>x&&(x=M,y=b)}f.push(y.L.slice())}let g=new Array(p.length).fill(0);for(let y=0;y<12;y++){p.forEach((b,M)=>{let P=0,E=1e9;f.forEach((I,D)=>{let H=Co(I,b.L);H<E&&(E=H,P=D)}),g[M]=P});let x=f.map(()=>[0,0,0,0]);p.forEach((b,M)=>{let P=x[g[M]];P[0]+=b.L[0]*b.w,P[1]+=b.L[1]*b.w,P[2]+=b.L[2]*b.w,P[3]+=b.w}),x.forEach((b,M)=>{b[3]>0&&(f[M]=[b[0]/b[3],b[1]/b[3],b[2]/b[3]])})}let m=f.map((y,x)=>{let b=0,M=0,P=0,E=0,I=0;if(p.forEach((H,N)=>{g[N]===x&&(b+=H.w,M+=H.rgb[0],P+=H.rgb[1],E+=H.rgb[2],I++)}),!I)return null;let D=x0(Math.round(M/I),Math.round(P/I),Math.round(E/I));return{hex:D,bead:cp(D),weight:b}}).filter(Boolean).sort((y,x)=>x.weight-y.weight),v=m.reduce((y,x)=>y+x.weight,0)||1;m.forEach(y=>y.share=y.weight/v);let _=[];for(let y of m){let x=_.find(b=>b.bead===y.bead);x?x.share+=y.share:_.push({...y})}return _.filter(y=>y.share>.03).slice(0,5)}function Eh(i,e){let t=e.map(l=>l.bead),n=t[0],r=l=>zs(...Po(l))[0],s=t.find(l=>l!==n&&!Fs(l)&&r(l)>70&&r(l)>r(n)+8),a={figure:i,colors:{body:n}};if(s&&(a.colors.belly=s),i==="chick"||i==="owl"){let l=t.find(c=>c!==n&&c!==s);l&&(a.colors.beak=l,a.colors.feet=l)}else{let l=t.find(c=>c!==n&&c!==s&&r(c)<r(n)-10&&r(c)>12);l&&i!=="pig"&&(a.colors.ears=l),s&&i!=="pig"&&(a.colors.beak=s,a.colors.feet=s),i==="fox"&&s&&(a.colors.tail=n)}return a.colors.eyes=Fs(n)?un[1][1]:un[17][1],a}var Io=["body","belly","ears","beak","tail","eyes"],Hs={ovh:{label:"OVHcloud (EU)",key:!1,model:"Qwen2.5-VL-72B-Instruct",url:"https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",keyUrl:null,host:"OVHcloud"},gemini:{label:"Google Gemini",key:!0,model:"gemini-2.5-flash",url:"https://generativelanguage.googleapis.com/v1beta/models/",keyUrl:"https://aistudio.google.com/app/apikey",host:"Google"},openrouter:{label:"OpenRouter",key:!0,model:"google/gemma-4-26b-a4b-it:free",url:"https://openrouter.ai/api/v1/chat/completions",keyUrl:"https://openrouter.ai/keys",host:"OpenRouter"}};function lp(){return`You see a photo of an animal, character, toy or object. A craft app turns it into a small 3D bead-woven keychain figure (seed beads).
Pick the closest options. Answer with JSON only, no prose:
{"name":"short name of what you see in English","name_de":"same in German","figure":"${Pi.join("|")}","body":"${Tt.chick.bodies.join("|")}",
"parts":{${Ci.map(i=>`"${i}":"${Tt.chick.slots[i].join("|")}"`).join(",")}},
"colors":{"body":"#rrggbb","belly":"#rrggbb or null","face":"#rrggbb or null","beak":"#rrggbb or null","wings":"#rrggbb or null","feet":"#rrggbb or null","tail":"#rrggbb or null","top":"#rrggbb or null","ears":"#rrggbb or null","eyes":"#rrggbb","cheeks":"#rrggbb or null"}}
Rules for "figure": ALL birds (penguin, duck, chicken, parrot \u2026) = chick, except owls = owl. Rabbits/hares = bunny. Dogs and puppies of every breed = dog. Bears, pandas, koalas, teddies = bear. Mice, hamsters, rats, guinea pigs = mouse. Foxes, red pandas = fox. Pigs = pig. Cats, lions, tigers = cat. Other animals: pick the closest of these by head shape and ears.
Rules for parts: beak "nose" = small nose (cat, mouse, rabbit); "snout" = rounded muzzle (dog, bear); "muzzle" = long pointy snout (fox, pointy dogs); "pignose" = pig snout. ears: "dog" = floppy hanging ears, "round" = small round ears (bear), "mouse" = big round ears, "fox" = big pointy ears, "cat" = small pointy upright ears, "bunny" = long ears, "pig" = small forward-tilted ears. A dog with upright pointy ears gets "fox" or "cat" ears. tail: "wag" = dog, "fluffy" = bushy fox/squirrel tail, "curl" = pig, "stub" = short. wings "arms" = little arms or flippers. top only if really visible ("bow" = ribbon). body "wide" = chubby/broad, "tall" = slim.
Rules for colors: "body" = colour of the BACK and top of the head (the outer coat). "ears" = colour of the ears (often darker on dogs). "beak" = colour of the beak or of the snout/muzzle (often lighter on dogs and bears). "belly" = a different-coloured chest/front patch (e.g. penguin: body black, belly white). "face" = a different-coloured face mask, else null. "eyes" must contrast with the face/body. Use the real colours from the photo, not of the background.`}function M0(i){let e=document.createElement("canvas"),t=Math.min(1,512/Math.max(i.width,i.height));return e.width=Math.round(i.width*t),e.height=Math.round(i.height*t),e.getContext("2d").drawImage(i,0,0,e.width,e.height),e.toDataURL("image/jpeg",.85)}function S0(i){let e=String(i).match(/\{[\s\S]*\}/);if(!e)throw new Error("no json");let t=JSON.parse(e[0]),n=a=>typeof a=="string"&&/^#?[0-9a-f]{6}$/i.test(a.trim()),r={};for(let[a,o]of Object.entries(t.colors||{}))r[a]=n(o)?cp("#"+o.trim().replace("#","")):null;let s={};for(let a of Ci){let o=t.parts&&t.parts[a];o&&Ri[a][o]&&(s[a]=o)}return{name:String(t.name||"").slice(0,30),name_de:String(t.name_de||"").slice(0,30),figure:Pi.includes(t.figure)?t.figure:"dog",body:Tt.chick.bodies.includes(t.body)?t.body:null,parts:s,colors:r}}async function dp(i,e,t,n){let r=Hs[i];if(!r)throw new Error("provider");if(r.key&&!e)throw new Error("nokey");let s=M0(t),a=s.split(",")[1],o,l;if(i==="gemini"){o=await fetch(r.url+r.model+":generateContent",{method:"POST",signal:n,headers:{"Content-Type":"application/json","x-goog-api-key":e},body:JSON.stringify({contents:[{parts:[{text:lp()},{inline_data:{mime_type:"image/jpeg",data:a}}]}],generationConfig:{responseMimeType:"application/json",temperature:.2}})});let c=await o.json().catch(()=>({}));if(!o.ok)throw new Error(c.error&&c.error.message||"HTTP "+o.status);l=(((c.candidates||[])[0]||{}).content||{}).parts?.map(h=>h.text||"").join("")||""}else{let c={"Content-Type":"application/json"};r.key&&(c.Authorization="Bearer "+e),i==="openrouter"&&(c["X-Title"]="Bead Burrow"),o=await fetch(r.url,{method:"POST",signal:n,headers:c,body:JSON.stringify({model:r.model,temperature:.2,max_tokens:700,messages:[{role:"user",content:[{type:"text",text:lp()},{type:"image_url",image_url:{url:s}}]}]})});let h=await o.json().catch(()=>({}));if(!o.ok)throw new Error(h.error&&(h.error.message||h.error)||"HTTP "+o.status);l=h.choices?.[0]?.message?.content||""}return S0(l)}var vp=ff(pp(),1);var T0=16766648,E0=8014387,A0=16770778,R0=7316874,C0=5539437,Te=(i,e,t)=>new C(i,e,t),Ah=i=>i<0?0:i>1?1:i*i*(3-2*i),P0=(i,e,t)=>i+(e-i)*t,Yi={slow:{full:1250,quick:640,row:1700},normal:{full:860,quick:420,row:1150},fast:{full:560,quick:270,row:760}};function Do(i,e){return i.map((t,n)=>n<3||t!==i[n-1]?e.full:e.quick)}var vi=null;function I0(){if(vi)return vi;let i=new Uint8Array([196,196,196,255,232,232,232,255,255,255,255,255]);return vi=new Rs(i,3,1,en),vi.minFilter=vi.magFilter=$t,vi.generateMipmaps=!1,vi.needsUpdate=!0,vi}function Vr(i,e,t,n=.075){i.computeVertexNormals();let r=new Ct,s=new Ke(i,e);if(r.add(s),t){let a=i.clone(),o=a.attributes.position,l=a.attributes.normal;for(let c=0;c<o.count;c++)o.setXYZ(c,o.getX(c)+l.getX(c)*n,o.getY(c)+l.getY(c)*n,o.getZ(c)+l.getZ(c)*n);r.add(new Ke(a,t))}return r}function Rh(i,e,t,n=14,r=18,s=!0){let a=new fi(i,!1,"centripetal"),o=a.computeFrenetFrames(r,!1),l=[],c=[],h=(_,y,x,b)=>{let M=l.length/3;for(let P=0;P<=n;P++){let E=P/n*Math.PI*2,I=Math.cos(E),D=Math.sin(E);l.push(_.x+(y.x*I+x.x*D)*b,_.y+(y.y*I+x.y*D)*b,_.z+(y.z*I+x.z*D)*b)}return M},u=[],d=5,p=a.getPointAt(0),f=o.tangents[0];if(s)for(let _=d;_>=1;_--){let y=_/d*Math.PI/2;u.push(h(p.clone().addScaledVector(f,-Math.sin(y)*e),o.normals[0],o.binormals[0],Math.max(.001,Math.cos(y)*e)))}for(let _=0;_<=r;_++){let y=_/r,x=a.getPointAt(y),b=P0(e,t,Math.pow(y,1.25));u.push(h(x,o.normals[_],o.binormals[_],b))}let g=a.getPointAt(1),m=o.tangents[r];for(let _=1;_<=d;_++){let y=_/d*Math.PI/2;u.push(h(g.clone().addScaledVector(m,Math.sin(y)*t),o.normals[r],o.binormals[r],Math.max(.001,Math.cos(y)*t)))}for(let _=0;_<u.length-1;_++)for(let y=0;y<n;y++){let x=u[_]+y,b=u[_+1]+y;c.push(x,x+1,b,x+1,b+1,b)}let v=new et;return v.setAttribute("position",new Pe(l,3)),v.setIndex(c),v}function fp(i,e,t){let n=new mi(1,28,20);return n.scale(e[0],e[1],e[2]),t&&n.applyMatrix4(new Le().makeRotationFromEuler(new jt(t[0],t[1],t[2]))),n.translate(i.x,i.y,i.z),n}function L0(i,e,t,n){let r=i[i.length-1],s=i[i.length-2],a=new C().subVectors(r,s).normalize(),o=new Ke(new mi(1,14,8),n);return o.scale.set(e*.62,e*.2,e*.78),o.position.copy(r).addScaledVector(a,-e*.15).addScaledVector(t,e*.86),o.lookAt(o.position.clone().add(a)),o}function mp(i){let e=new Ct,{skin:t,nailM:n,sleeve:r,cuff:s,line:a,cline:o}=i,l=(h,u,d,p)=>{u*=.88,d*=.88,e.add(Vr(Rh(h,u,d),t,a)),p&&e.add(L0(h,d,p,n))};l([Te(.85,.95,8.1),Te(.62,1.32,6.75),Te(.28,.95,5.55),Te(.06,.5,5.05)],.6,.5,Te(.1,1,-.35).normalize()),l([Te(.75,-1,8.65),Te(.48,-1.22,7.1),Te(.16,-.78,5.7),Te(.04,-.42,5.15)],.66,.54,Te(0,-1,-.2).normalize()),l([Te(1.72,.92,8.15),Te(1.68,1.22,7.05),Te(1.6,.48,6.38),Te(1.62,-.25,6.6)],.58,.5),l([Te(2.42,.72,8.35),Te(2.44,.98,7.38),Te(2.38,.3,6.88),Te(2.4,-.3,7.15)],.55,.48),l([Te(3.02,.36,8.6),Te(3.08,.56,7.92),Te(3,.02,7.58),Te(3,-.42,7.85)],.48,.42),e.add(Vr(fp(Te(1.95,.1,9.25),[1.85,1.2,1.7],[.12,.22,0]),t,a)),e.add(Vr(fp(Te(1.05,-.78,8.95),[1,.85,1.15],[0,.2,.35]),t,a)),e.add(Vr(Rh([Te(2.05,0,10.3),Te(2.3,-.2,11.4),Te(2.55,-.45,12.4)],1.22,1.28,16,6),t,a));let c=Vr(new gi(1.5,.42,12,26),s,o,.06);return c.position.set(2.6,-.48,12.55),c.lookAt(Te(3,-.8,14.5)),e.add(c),e.add(Vr(Rh([Te(2.65,-.5,12.7),Te(3.2,-.9,17),Te(3.7,-1.25,22)],1.72,1.95,18,8,!1),r,o,.07)),e}var Uo=class{constructor(e){this.v=e;let t=I0(),n={skin:new qi({color:T0,gradientMap:t,emissive:9062954,emissiveIntensity:.3}),nailM:new qi({color:A0,gradientMap:t}),sleeve:new qi({color:R0,gradientMap:t,emissive:1915436,emissiveIntensity:.25}),cuff:new qi({color:C0,gradientMap:t}),line:new qt({color:E0,side:Br}),cline:new qt({color:3103302,side:Br})};this.group=new Ct,this.group.visible=!1,e.scene.add(this.group),this.needle=new Ct;let r=new rn({color:14278115,roughness:.18,metalness:.95,envMapIntensity:1.2}),s=new Ke(new kr(.075,.075,7.2,8),r);s.rotation.x=Math.PI/2,s.position.z=3.6+.12,this.needle.add(s);let a=new Ke(new Is(.075,.3,8),r);a.rotation.x=-Math.PI/2,a.position.z=0,this.needle.add(a);let o=new Ke(new gi(.12,.04,6,12),r);o.position.z=7.25,o.rotation.y=Math.PI/2,this.needle.add(o),this.steel=[s,a,o],this.rh=mp(n),this.needle.add(this.rh),this.carry=new Ke(e.geo,new rn({roughness:.26,envMapIntensity:.9})),this.carry.scale.setScalar(1),this.needle.add(this.carry),this.group.add(this.needle),this.lh=new Ct;let l=mp(n);l.scale.x=-1,l.position.set(0,0,-5.2),this.lh.add(l),this.group.add(this.lh),this.dish=new Ct;let c=new Ke(new Rn([[0,0],[1.9,.05],[2.35,.35],[2.55,.95],[2.45,1],[2.15,.45],[0,.32]].map(h=>new he(h[0],h[1])),28),new rn({color:16314854,roughness:.4,envMapIntensity:.8}));this.dish.add(c),this.pile=new Nr(e.geo,new rn({roughness:.26,envMapIntensity:.9}),28),this.dish.add(this.pile),this.group.add(this.dish),this.threadMat=new Gi({color:3116931,transparent:!0,opacity:.85}),this.thread=new Wi(new et().setFromPoints(Array.from({length:24},()=>Te(0,0,0))),this.threadMat),this.thread.frustumCulled=!1,this.group.add(this.thread),this.xl=["blue","red"].map(h=>{let u=new Ke(new et,new rn({color:h==="blue"?3108822:14172987,roughness:.35,emissive:h==="blue"?3108822:14172987,emissiveIntensity:.25}));return u.frustumCulled=!1,u.visible=!1,this.group.add(u),u}),this.path=null,this.enabled=!0,this.scale=1,e.onClear=()=>this.hide()}setRow(e,t,n,r){this.beads=e,this.colors=t,this.bounds=n;let s=this.v;this.path&&(s.content.remove(this.path),this.path.geometry.dispose());let a=e.map(d=>Te(d.p[0]+d.n[0]*.55,d.p[1]+d.n[1]*.55,d.p[2]+d.n[2]*.55));this.path=new Wi(new et().setFromPoints(a.length?a:[Te(0,0,0)]),this.threadMat),this.path.frustumCulled=!1,this.path.geometry.setDrawRange(0,0),s.content.add(this.path);let o=[...new Set(t)],l=new Le,c=new tn,h=new jt,u=new Ie;for(let d=0;d<this.pile.count;d++){let p=d*2.399,f=.35+Math.sqrt(d/this.pile.count)*1.55;h.set(Math.sin(d*7.1)*1.4,d*1.3,Math.cos(d*3.7)),c.setFromEuler(h),l.compose(Te(Math.cos(p)*f,.5+d%3*.12+(1.55-f)*.18,Math.sin(p)*f),c,Te(.9,.9,.9)),this.pile.setMatrixAt(d,l),this.pile.setColorAt(d,u.set(o[d%o.length]||"#e8c35a"))}this.pile.instanceMatrix.needsUpdate=!0,this.pile.instanceColor&&(this.pile.instanceColor.needsUpdate=!0),this.prevRow=r||null,this.lastTip=null}_mode(e){if(this.xmode===e)return;this.xmode=e,this.steel.forEach(n=>n.visible=!e),this.dish.visible=!e,this.thread.visible=!e,this.xl.forEach(n=>n.visible=e);let t=e?this.xs||1.5:1;this.needle.scale.setScalar(t),this.lh.scale.setScalar(t),e&&(this.carry.visible=!1)}holdLines(e,t,n={}){let r=this.v;if(!this.enabled){this.hide();return}this.xs=n.scale||1.5,this._mode(!0),this.path&&(this.path.visible=!1),r.pivot.rotation.set(r.pitch,r.yaw,0,"XYZ"),r.scene.updateMatrixWorld(!0),this.group.visible=!0;let s=this._w(e),a=this._wn(t),o=r.radius,l=this.xs,c=s.clone().addScaledVector(a,.5),h=Te(-o*1.02,-o*.42,o*.55),u=Te(o*1.02,-o*.42,o*.55),d=Te(-.5,-.38,.78).normalize(),p=Te(.5,-.38,.78).normalize();this.needle.position.copy(u).addScaledVector(p,-5*l),this.needle.lookAt(this.needle.position.clone().add(p)),this.lh.position.copy(h),this.lh.lookAt(h.clone().add(d));let f=(m,v,_,y)=>{let x=v.clone().lerp(_,.5);x.y-=.35+v.distanceTo(_)*.1,x.x+=y*.2;let b=_.clone().add(Te(y*.35,-1.4,.2)),M=new fi([s.clone(),v,x,_,b],!1,"centripetal");m.geometry.dispose(),m.geometry=new ji(M,48,.07,6,!1)},g=n.t?this._wn(n.t):Te(1,0,0);g.x>0&&g.negate(),f(this.xl[0],c.clone().addScaledVector(g,.35),h,-1),f(this.xl[1],c.clone().addScaledVector(g,-.35),u,1),this.debug={x:!0,lp:h.toArray(),rp:u.toArray(),J:s.toArray()},r.dirty=!0}hide(){this.group.visible=!1,this.path&&(this.path.visible=!1),this.v.dirty=!0}dispose(){this.hide()}_w(e){return Te(e[0],e[1],e[2]).applyMatrix4(this.v.content.matrixWorld)}_wn(e){return Te(e[0],e[1],e[2]).transformDirection(this.v.content.matrixWorld)}pose(e,t,n,r="bead"){let s=this.v;if(!this.enabled||!this.beads||!this.beads.length){this.hide();return}s.pivot.rotation.set(s.pitch,s.yaw,0,"XYZ"),s.scene.updateMatrixWorld(!0),this._mode(!1),this.group.visible=!0,this.path.visible=!0;let a=Math.max(3.6,this.bounds.r),o=this.beads.length;e=Math.max(0,Math.min(o-1,e));let l=this.beads[e],c=this._w(l.p),h=this._wn(l.n),u=c.clone().addScaledVector(h,.05),d=Te(a*.62+1.4,-a*.55-.3,a*.55+1.2);this.dish.position.copy(d),this.dish.scale.setScalar(1);let p=d.clone().add(Te(0,2.2,0)),f=d.clone().add(Te(0,.55,0)),g=n>0?this._w(this.beads[Math.min(n-1,o-1)].p):u.clone(),m=h.clone().multiplyScalar(1.6).add(Te(.4,.8,.9)),v,_=!1;if(r==="row")v=u.clone().addScaledVector(h,.25+.25*Math.sin(t*Math.PI));else{let G=this.lastTip||g.clone().add(m);if(t<.3){let L=Ah(t/.3);v=G.clone().lerp(p,L),v.y+=Math.sin(L*Math.PI)*1.2}else if(t<.42){let L=(t-.3)/.12;v=p.clone().lerp(f,Math.sin(L*Math.PI)),_=L>.5}else if(t<.82){let L=Ah((t-.42)/.4),X=u.clone().addScaledVector(h,1.6);v=p.clone().lerp(X,L),v.y+=Math.sin(L*Math.PI)*1.4,v.z+=Math.sin(L*Math.PI)*.8,L>.75&&v.lerp(u,(L-.75)/.25),_=!0}else{let L=Ah((t-.82)/.18);v=u.clone().lerp(u.clone().add(m),L*.75)}}let y=Te(.58,-.2,.79).normalize();r!=="row"&&t>=.6&&t<.9&&y.lerp(h.clone().add(Te(.5,.1,.6)).normalize(),.35).normalize(),this.needle.position.copy(v),this.needle.lookAt(v.clone().add(y)),this.carry.visible=_,_&&(this.carry.material.color.set(this.colors[e]),this.carry.position.set(0,0,t<.42?.45:.45+(t>.74?(t-.74)*4:0)),this.carry.rotation.set(0,0,0));let x=this.bounds,b=x.ringR||a*.8,M=x.rowY||0,P=x.cx||0,E=Te(P-b+.8,M-.1,.5);this.lh.position.copy(E),this.lh.lookAt(E.clone().add(Te(-.62,-.3,.72)));let I=Te(0,0,7.25).applyMatrix4(this.needle.matrixWorld),D=n>0?this._w(this.beads[n-1].p):this.prevRow?this._w(this.prevRow.p):c.clone().add(Te(0,-.6,0)),H=this.thread.geometry.attributes.position,N=I.clone().lerp(D,.5);N.y-=1.2+I.distanceTo(D)*.12;for(let G=0;G<24;G++){let L=G/23,X=D.clone().multiplyScalar((1-L)*(1-L)).add(N.clone().multiplyScalar(2*L*(1-L))).add(I.clone().multiplyScalar(L*L));H.setXYZ(G,X.x,X.y,X.z)}H.needsUpdate=!0,this.path.geometry.setDrawRange(0,n),r!=="row"&&t>=.82&&(this.lastTip=v.clone()),this.debug={j:e,ph:t,placed:n,carry:_,carryColor:"#"+this.carry.material.color.getHexString(),want:this.colors[e],tipToTarget:v.distanceTo(u)},s.dirty=!0}};var yi={slow:{bead:110,row:900,hold:450},normal:{bead:55,row:520,hold:280},fast:{bead:24,row:260,hold:140}},U0=1800,D0=2800;function Ch(){if(typeof MediaRecorder>"u"||!HTMLCanvasElement.prototype.captureStream)return null;let i=["video/mp4;codecs=avc1.42E01E","video/mp4;codecs=avc1","video/mp4"],e=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"];for(let t of i.concat(e))try{if(MediaRecorder.isTypeSupported(t))return t}catch{}return""}function Ph(i,e,t,n={}){let r=yi[t]||yi.normal,s=Yi[t]||Yi.normal,a=[{kind:"title",dur:U0}];n.clip&&a.push({kind:"clip",dur:n.clip.ms}),i.forEach((l,c)=>l.piece.woven.rows.forEach((h,u)=>{let d,p=null,f=null;if(n.hands&&e==="bead"){p=Do(n.colorsOf(l,u),s),f=[];let g=0;p.forEach(m=>{f.push(g),g+=m}),d=g+r.hold}else n.hands?d=s.row+r.hold:d=e==="bead"?h.count*r.bead+r.hold:r.row;a.push({kind:"row",g:l,gi:c,r:u,dur:d,durs:p,starts:f})})),a.push({kind:"end",dur:D0});let o=0;return a.forEach(l=>{l.t0=o,o+=l.dur}),{segs:a,total:o}}function gp(i,e,t){let n=e.split(/\s+/),r=[],s="";for(let a of n){let o=s?s+" "+a:a;i.measureText(o).width>t&&s?(r.push(s),s=a):s=o}return s&&r.push(s),r}function Yt(i,e,t,n,r,s){i.beginPath(),i.moveTo(e+s,t),i.arcTo(e+n,t,e+n,t+r,s),i.arcTo(e+n,t+r,e,t+r,s),i.arcTo(e,t+r,e,t,s),i.arcTo(e,t,e+n,t,s),i.closePath()}var It='ui-rounded,"SF Pro Rounded",-apple-system,system-ui,"Segoe UI",Roboto,sans-serif';async function yp(i){let e=Ch();if(e===null)throw new Error("unsupported");let t=720,n=1280,r=document.createElement("canvas");r.width=t,r.height=n;let s=r.getContext("2d"),a=document.createElement("canvas");a.width=a.height=640;let o=a.getContext("2d"),l=i.viewer,c={yaw:l.yaw,pitch:l.pitch,zoom:l.zoom,pr:l.renderer.getPixelRatio(),margin:l.margin},h=l.resize;l.resize=()=>{},l.renderer.setPixelRatio(1),l.renderer.setSize(720,720,!1),l.camera.aspect=1,l.camera.updateProjectionMatrix(),l._w=l._h=720,l.zoom=1,l._fit&&l._fit(),r.style.cssText="position:fixed;left:0;top:0;width:2px;height:2px;opacity:0.01;pointer-events:none;z-index:-1",document.body.appendChild(r);let u=r.captureStream(0),d=u.getVideoTracks()[0],p=()=>{d&&d.requestFrame&&d.requestFrame()},f=new MediaRecorder(u,e?{mimeType:e,videoBitsPerSecond:5e6}:{videoBitsPerSecond:5e6}),g=[];f.ondataavailable=L=>{L.data&&L.data.size&&g.push(L.data)};let m=new Promise(L=>f.onstop=L),v=!!i.hands&&i.view!=="2d",{segs:_,total:y}=Ph(i.list,i.mode,i.speed,{hands:v,colorsOf:i.colorsOf,clip:i.clip?{ms:i.clip.ms}:null});v&&(l.margin=1.6,l._fit());let x=-1,b=null,M=0,P=yi[i.speed]||yi.normal,E=(L,X)=>{let V=L.g.piece.woven.rows[L.r].count;return i.mode==="bead"?Math.max(1,Math.min(V,Math.ceil((X-L.t0)/P.bead))):V},I=L=>{let X=_.findIndex(ue=>L<ue.t0+ue.dur);X<0&&(X=_.length-1);let V=_[X],se=Math.min(1,(L-V.t0)/V.dur);if(X!==x){if(x=X,V.kind==="title"&&(i.showFull(),l.pitch=l.tPitch=.15,M=-.6),V.kind==="row"&&i.real&&(Object.values(i.real.videos).forEach(ue=>{try{ue.pause()}catch{}}),V._rk=i.real.keyOf(V.g,V.r),V._rv=i.real.videos[V._rk],V._rv))try{V._rv.loop=!0,V._rv.currentTime=0,V._rv.play()}catch{}if(V.kind==="row"&&(b=i.showRow(V.g,V.r,v),V.r===0&&(M=l.yaw-0),l.pitch=l.tPitch=v?.36:.42),V.kind==="clip")try{i.clip.video.currentTime=0,i.clip.video.play()}catch{}if(V.kind!=="clip"&&i.clip)try{i.clip.video.pause()}catch{}}if(V.kind==="end"){s.fillStyle="#1a1030",s.fillRect(0,0,t,n),window.__psLogo&&window.__psLogo(s,t/2,n/2-40,2.1,(L-V.t0)/1e3),s.globalAlpha=Math.min(1,(L-V.t0)/700),s.fillStyle="#d9cfee",s.textAlign="center",s.font=`700 30px ${It}`,s.fillText(i.labels.made,t/2,n-170),s.font=`800 40px ${It}`,s.fillStyle="#ffe9a8",s.fillText("Bead Burrow",t/2,n-115),s.globalAlpha=1;return}if(s.fillStyle="#f6efe4",s.fillRect(0,0,t,n),V.kind==="clip"){s.textAlign="left",s.fillStyle="#8e7f75",s.font=`800 24px ${It}`,s.fillText("BEAD BURROW",44,74),s.fillStyle="#3d3330",s.font=`900 50px ${It}`,s.fillText(i.clip.title,44,136),s.save(),Yt(s,32,160,656,520,44),s.clip();try{s.drawImage(i.clip.video,32,170,656,656)}catch{}s.restore(),s.fillStyle="#2f2724",Yt(s,44,858,330,50,25),s.fill(),s.fillStyle="#fff",s.font=`900 24px ${It}`,s.textAlign="center",s.fillText(i.clip.badge,209,891),s.textAlign="left",s.fillStyle="#3d3330",s.font=`700 30px ${It}`,gp(s,i.clip.note,632).slice(0,4).forEach((ue,pe)=>s.fillText(ue,44,962+pe*40)),s.fillStyle="#e8dccb",Yt(s,44,1226,632,10,5),s.fill(),s.fillStyle="#6e9a7c",Yt(s,44,1226,Math.max(10,632*L/y),10,5),s.fill();return}s.textAlign="left",s.fillStyle="#8e7f75",s.font=`800 24px ${It}`,s.fillText("BEAD BURROW",44,74),s.fillStyle="#3d3330",s.font=`900 50px ${It}`,s.fillText(i.title,44,136),s.save(),Yt(s,32,160,656,520,44),s.fillStyle="#fffaf1",s.fill(),s.strokeStyle="#e2d4bf",s.lineWidth=2,s.stroke(),s.clip();let ae=M+L/1e3*.45;if(V.kind==="title"||i.view!=="2d"){if(V.kind==="row"&&v){let ue=V.g.piece.woven.rows[V.r].count,pe=L-V.t0,K,ee,J;if(i.mode==="bead"){for(K=0;K<ue-1&&pe>=V.starts[K+1];)K++;ee=Math.min(1,(pe-V.starts[K])/V.durs[K]),J=K+(ee>=.82?1:0)}else{let T=Yi[i.speed]||Yi.normal;ee=Math.min(1,pe/T.row),J=Math.min(ue,Math.floor(ee*ue+(ee>=1?1:0))),K=Math.min(ue-1,J)}pe>=V.dur-(yi[i.speed]||yi.normal).hold&&(J=ue),l.setCount(b.id,b.base+J),V._k=J;let oe=b.yawFor(K)-l.yaw;oe=((oe+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,l.yaw=l.tYaw=l.yaw+oe*.18,J>=ue&&pe>=V.dur-(yi[i.speed]||yi.normal).hold?i.hands.pose(ue-1,1,ue,i.mode):i.hands.pose(K,ee,J,i.mode),l.renderNow()}else{if(V.kind==="row"){let ue=E(V,L);l.setCount(b.id,b.base+ue),V._k=ue}V.kind==="title"&&i.hands&&i.hands.hide(),l.yaw=l.tYaw=ae,l.renderNow()}s.drawImage(l.renderer.domElement,0,0,720,720,40,168,640,504)}else{let ue=i.mode==="bead"?E(V,L):null;V._k=ue,i.drawDiagram(o,640,640,V.g,V.r,ue),s.drawImage(a,40,168,640,504)}if(s.restore(),V.kind==="row"&&i.real&&V._rv){s.save(),Yt(s,32,692,656,150,24),s.fillStyle="#fffaf1",s.shadowColor="rgba(80,50,30,.2)",s.shadowBlur=12,s.fill(),s.shadowBlur=0,s.strokeStyle="#e2d4bf",s.lineWidth=2,s.stroke(),s.restore(),s.save(),Yt(s,32,692,150,150,24),s.clip();try{s.drawImage(V._rv,32,692,150,150)}catch{}s.restore(),s.fillStyle="#ffd23f",Yt(s,198,708,200,26,8),s.fill(),s.fillStyle="#2f2724",s.font=`900 14px ${It}`,s.textAlign="center",s.fillText(i.real.badge.toUpperCase(),298,726),s.fillStyle="#3d3330",s.font=`800 26px ${It}`,s.textAlign="left",s.fillText(i.real.cap(V._rk),198,770)}if(V.kind==="row"&&i.view==="both"&&(i.drawDiagram(o,640,640,V.g,V.r,i.mode==="bead"?V._k:null),s.save(),Yt(s,446,190,230,230,30),s.fillStyle="#fffcf6",s.shadowColor="rgba(80,50,30,.25)",s.shadowBlur=18,s.fill(),s.shadowBlur=0,s.strokeStyle="#e2d4bf",s.stroke(),s.clip(),s.drawImage(a,446,190,230,230),s.restore()),V.kind==="title")s.fillStyle="#3d3330",s.font=`800 36px ${It}`,s.textAlign="left",s.fillText(i.subtitle,44,900),s.fillStyle="#8e7f75",s.font=`700 28px ${It}`,s.fillText(i.labels.intro,44,948);else{let ue=V.g.piece.woven.rows,pe=ue[V.r];s.fillStyle="#2f2724",Yt(s,44,858,210,50,25),s.fill(),s.fillStyle="#fff",s.font=`900 26px ${It}`,s.textAlign="center",s.fillText(`${i.labels.row} ${V.r+1} / ${ue.length}`,149,892),s.textAlign="left",s.fillStyle="#3d3330",s.font=`800 30px ${It}`,s.fillText(`${i.pieceName(V.g)} \xB7 ${pe.count} ${i.labels.beads}`,274,893),s.font=`700 32px ${It}`,s.fillStyle="#3d3330";let K=gp(s,i.instrText(V.g,V.r),632).slice(0,5);K.forEach((ce,oe)=>s.fillText(ce,44,962+oe*42));let ee=44,J=962+K.length*42+18;for(let[ce,oe,T]of i.seq(V.g,V.r)){let w=`${oe} \xD7${T}`;s.font=`800 24px ${It}`;let O=s.measureText(w).width+56;if(ee+O>676&&(ee=44,J+=50),J>1190)break;Yt(s,ee,J,O,40,20),s.fillStyle="#fff",s.fill(),s.strokeStyle="#e2d4bf",s.lineWidth=2,s.stroke(),s.beginPath(),s.arc(ee+22,J+20,13,0,Math.PI*2),s.fillStyle=ce,s.fill(),s.fillStyle="#3d3330",s.fillText(w,ee+42,J+29),ee+=O+10}}s.fillStyle="#e8dccb",Yt(s,44,1226,632,10,5),s.fill(),s.fillStyle="#6e9a7c",Yt(s,44,1226,Math.max(10,632*L/y),10,5),s.fill()},D={n:0,ms:0};I(0),f.start(250),p();let H=performance.now();if(await new Promise(L=>{let X=()=>{if(i.cancelled&&i.cancelled()){L();return}let V=performance.now()-H,se=performance.now();if(I(Math.min(V,y-1)),p(),D.n++,D.ms+=performance.now()-se,i.onProgress&&i.onProgress(Math.min(1,V/y)),V>=y){L();return}setTimeout(X,33.333333333333336)};X()}),await new Promise(L=>setTimeout(L,150)),f.stop(),await m,u.getTracks().forEach(L=>L.stop()),r.remove(),window.__bbVideoStats={frames:D.n,avgMs:D.n?D.ms/D.n:0},l.renderer.setPixelRatio(c.pr),l.zoom=c.zoom,l.yaw=l.tYaw=c.yaw,l.pitch=l.tPitch=c.pitch,l.resize=h,l.margin=c.margin,i.hands&&i.hands.hide(),i.real&&Object.values(i.real.videos).forEach(L=>{try{L.pause()}catch{}}),i.clip)try{i.clip.video.pause()}catch{}if(l._w=l._h=null,l.resize(),i.cancelled&&i.cancelled())return null;let N=(e||g[0]?.type||"video/webm").split(";")[0],G=new Blob(g,{type:N});if(N.includes("webm"))try{G=await(0,vp.default)(G,Math.round(performance.now()-H-150),{logger:!1})}catch{}return{blob:G,type:N,ext:N.includes("mp4")?"mp4":"webm",seconds:y/1e3}}var Ve=(i,e,t={})=>({pass:i,red:e,blue:0,join:"cross",...t}),k0={xball:{id:"xball",cat:"xmas",beadMM:8,lineMM:.6,lineCM:140,lineNote:"line",source:{title:"\u041A\u0430\u043A \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u041D\u041E\u0412\u041E\u0413\u041E\u0414\u041D\u0418\u0419 \u0428\u0410\u0420\u0418\u041A \u0438\u0437 \u0431\u0443\u0441\u0438\u043D? \u0420\u043E\u0436\u0434\u0435\u0441\u0442\u0432\u0435\u043D\u0441\u043A\u0438\u0439 \u0434\u0435\u043A\u043E\u0440 \u043D\u0430 \u0435\u043B\u043A\u0443",channel:"Stacia Ivanova Beads",url:"https://www.youtube.com/watch?v=AdE9cd4U1aA"},rounds:[[{start:5,join:"cross",red:5,blue:0,pass:0},Ve(0,5),Ve(1,4),Ve(1,4),Ve(1,4),Ve(2,2,{blue:1,side:!0,join:"loop"})],[Ve(0,4),Ve(2,3),Ve(1,3),Ve(2,3),Ve(1,3),Ve(2,3),Ve(1,3),Ve(2,3),Ve(1,3),Ve(3,2,{side:!0,join:"loop"})],[Ve(1,4),Ve(2,3),Ve(2,3),Ve(2,3),Ve(2,3,{join:"loop",firm:!0}),Ve(2,3),Ve(2,3),Ve(2,3),Ve(2,3),Ve(3,2,{side:!0,join:"loop"})],[Ve(1,4),Ve(2,2),Ve(2,3),Ve(2,2),Ve(2,3),Ve(2,2),Ve(2,3),Ve(2,2),Ve(2,3),Ve(3,1,{side:!0,join:"loop"})],[Ve(1,3,{back:1}),Ve(3,2),Ve(3,2),Ve(3,2),Ve(4,1,{side:!0})]],finish:{ring:5,hide:5}}};function O0(i){let e=0,t=[],n=[],r=[],s=(h,u)=>{let d={id:e++,link:h,line:u,faces:[]};return t.push(d),d.id},a=[],o=-1,l=0;i.rounds.forEach((h,u)=>{let d=[];h.forEach((p,f)=>{let g=l++;if(p.start){let N=Array.from({length:p.start},()=>s(g,"red"));a=N.slice(),o=N[N.length-1];let G={id:n.length,link:g,beads:N.slice()};n.push(G),r.push({i:g,round:u,k:f,def:p,face:G.id,C:null,passed:[],back:[],red:N,blue:[],join:o,size:N.length,start:!0}),d[f]=N;return}let m=a.indexOf(o);if(m<0)throw new Error("crossing bead lost at link "+(g+1));let v=[];for(let N=1;N<=(p.back||0);N++)v.unshift(a[(m-N+a.length)%a.length]);let _=[];for(let N=1;N<=p.pass;N++)_.push(a[(m+N)%a.length]);if(p.side){let G=r.find(L=>L.round===u&&L.k===(u===0?1:0)).redOrder[0];if(_[_.length-1]!==G)throw new Error(`link ${g+1}: side bead mismatch`)}let y=Array.from({length:p.red},()=>s(g,"red")),x=Array.from({length:p.blue||0},()=>s(g,"blue")),b,M;x.length?(b=[...y,...x.slice().reverse()],M=y[y.length-1]):(b=y.slice(),M=y[y.length-1]);let P=(m-v.length+a.length)%a.length,E=v.length+1+_.length,I=a.slice(P).concat(a.slice(0,P));a=b.concat(I.slice(E));let D=[...v,o,..._,...b.slice().reverse()],H={id:n.length,link:g,beads:D};n.push(H),r.push({i:g,round:u,k:f,def:p,face:H.id,C:o,passed:_,back:v,red:y,blue:x,join:M,redOrder:y,size:D.length}),o=M})});let c={id:n.length,link:-1,beads:a.slice(),finish:!0};return n.push(c),n.forEach(h=>h.beads.forEach(u=>t[u].faces.push(h.id))),{beads:t,faces:n,links:r,top:c}}function B0(i){let e=i.beads.map(()=>new Set);for(let s of i.faces){let a=s.beads;for(let o=0;o<a.length;o++){let l=a[o],c=a[(o+1)%a.length];e[l].add(c),e[c].add(l)}}let t=[],n=new Map;for(let s of i.faces){let a=s.beads;for(let o=0;o<a.length;o++){let l=a[o],c=a[(o+1)%a.length],u=[...e[l]].filter(f=>f!==c&&e[c].has(f)).filter(f=>!a.includes(f)),d=[l,c,...u.slice(0,1)].sort((f,g)=>f-g),p=d.join(",");n.has(p)||(n.set(p,t.length),t.push(d))}}let r=i.beads.map(()=>[]);return t.forEach((s,a)=>s.forEach(o=>r[o].push(a))),{verts:t,ends:r,nb:e}}function F0(i,e){let t=[];i.beads.forEach(a=>{a.faces.length!==2&&t.push(`bead ${a.id} in ${a.faces.length} rings`)}),e.verts.forEach((a,o)=>{a.length!==3&&t.push(`vertex ${o} has ${a.length} beads`)}),e.ends.forEach((a,o)=>{a.length!==2&&t.push(`bead ${o} has ${a.length} ends`)});let n=e.verts.length,r=i.beads.length,s=i.faces.length;return n-r+s!==2&&t.push(`Euler ${n}-${r}+${s}=${n-r+s}`),{ok:!t.length,errs:t,V:n,E:r,F:s}}function z0(i,e){let t=i.map(r=>r.slice()),n=Array.from({length:e},(r,s)=>Array.from({length:e},(a,o)=>+(s===o)));for(let r=0;r<60;r++){let s=0;for(let a=0;a<e;a++)for(let o=a+1;o<e;o++)s+=t[a][o]*t[a][o];if(s<1e-18)break;for(let a=0;a<e;a++)for(let o=a+1;o<e;o++){if(Math.abs(t[a][o])<1e-14)continue;let l=(t[o][o]-t[a][a])/(2*t[a][o]),c=Math.sign(l||1)/(Math.abs(l)+Math.sqrt(l*l+1)),h=1/Math.sqrt(c*c+1),u=c*h;for(let d=0;d<e;d++){let p=t[d][a],f=t[d][o];t[d][a]=h*p-u*f,t[d][o]=u*p+h*f}for(let d=0;d<e;d++){let p=t[a][d],f=t[o][d];t[a][d]=h*p-u*f,t[o][d]=u*p+h*f}for(let d=0;d<e;d++){let p=n[d][a],f=n[d][o];n[d][a]=h*p-u*f,n[d][o]=u*p+h*f}}}return{vals:t.map((r,s)=>r[s]),vecs:n}}var Yn=(i,e)=>[i[0]-e[0],i[1]-e[1],i[2]-e[2]],_i=(i,e)=>[i[0]+e[0],i[1]+e[1],i[2]+e[2]],Vs=(i,e)=>[i[0]*e,i[1]*e,i[2]*e],Gs=i=>Math.hypot(i[0],i[1],i[2]),xi=i=>Vs(i,1/(Gs(i)||1));function H0(i,e){let t=e.verts.length,n=Array.from({length:t},()=>new Set);e.ends.forEach(([b,M])=>{n[b].add(M),n[M].add(b)});let r=Array.from({length:t},(b,M)=>Array.from({length:t},(P,E)=>M===E?n[M].size:n[M].has(E)?-1:0)),{vals:s,vecs:a}=z0(r,t),o=s.map((b,M)=>[b,M]).sort((b,M)=>b[0]-M[0]).map(b=>b[1]),l=Array.from({length:t},(b,M)=>xi([a[M][o[1]],a[M][o[2]],a[M][o[3]]])),c=b=>xi(b.reduce((M,P)=>_i(M,_i(l[e.ends[P][0]],l[e.ends[P][1]])),[0,0,0])),h=c(i.faces[0].beads),u=c(i.top.beads),d=xi(Yn(u,h)),p=Math.abs(d[1])<.9?[0,1,0]:[1,0,0],f=xi([d[1]*p[2]-d[2]*p[1],d[2]*p[0]-d[0]*p[2],d[0]*p[1]-d[1]*p[0]]),g=[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]];l=l.map(b=>[b[0]*f[0]+b[1]*f[1]+b[2]*f[2],b[0]*d[0]+b[1]*d[1]+b[2]*d[2],b[0]*g[0]+b[1]*g[1]+b[2]*g[2]]);for(let b=0;b<900;b++){let M=l.map(()=>[0,0,0]),P=0;e.ends.forEach(([E,I])=>{P+=Gs(Yn(l[E],l[I]))}),P/=e.ends.length,e.ends.forEach(([E,I])=>{let D=Yn(l[I],l[E]),H=Gs(D),N=Vs(D,(H-P)/(H||1)*.25);M[E]=_i(M[E],N),M[I]=Yn(M[I],N)});for(let E=0;E<t;E++)for(let I=E+1;I<t;I++){let D=Yn(l[I],l[E]),H=Math.max(1e-4,D[0]*D[0]+D[1]*D[1]+D[2]*D[2]),N=Vs(D,6e-4/(H*Math.sqrt(H)));M[E]=Yn(M[E],N),M[I]=_i(M[I],N)}l=l.map((E,I)=>xi(_i(E,M[I])))}{let b=I=>xi(i.faces[I].beads.reduce((D,H)=>_i(D,_i(l[e.ends[H][0]],l[e.ends[H][1]])),[0,0,0])),M=i.links.find(I=>I.round===1&&I.k===0),P=b(M.face),E=b(i.links[M.i+1].face);P[2]*E[0]-P[0]*E[2]>0&&(l=l.map(I=>[-I[0],I[1],I[2]]))}let m=0;e.ends.forEach(([b,M])=>{m+=Gs(Yn(l[b],l[M]))}),m/=e.ends.length;let v=1.04/m;l=l.map(b=>Vs(b,v));let _=v,y=i.beads.map((b,M)=>{let[P,E]=e.ends[M],I=Vs(_i(l[P],l[E]),.5),D=xi(Yn(l[E],l[P]));return{id:M,p:I,n:xi(I),t:D,a:l[P],b:l[E]}}),x=e.ends.map(([b,M])=>Gs(Yn(l[b],l[M])));return{verts:l,beads:y,R:_,spread:Math.max(...x)/Math.min(...x)}}var Ih={};function Gr(i){if(Ih[i])return Ih[i];let e=k0[i],t=O0(e),n=B0(t),r=F0(t,n),s=H0(t,n);return Ih[i]={pat:e,sim:t,topo:n,chk:r,lay:s,total:t.beads.length}}function Zi(i,e,t){let n=i.colors||{};if(n.mode==="rounds"&&n.rounds){let r=t.links[e.link];return n.rounds[r.round%n.rounds.length]||n.main}return n.main}function Lh(i,e){let t={};return e.sim.beads.forEach(n=>{let r=Zi(i,n,e.sim);t[r]=(t[r]||0)+1}),{beads:Object.entries(t).map(([n,r])=>({color:n,n:r})).sort((n,r)=>r.n-n.n),total:e.total,mm:e.pat.beadMM,lineCM:e.pat.lineCM,lineMM:e.pat.lineMM}}function Wr(i){let e=[{kind:"prep"}];return i.sim.links.forEach(t=>e.push({kind:"link",link:t.i})),e.push({kind:"top"},{kind:"hide"},{kind:"hang"}),e}function Uh(i,e){let t=Wr(i)[e];return t?t.kind==="prep"?0:t.kind!=="link"?i.total:i.sim.beads.filter(n=>n.link<=t.link).length:i.total}var de=null;function xp(i){de=i}var bp=["xball"],Lt=i=>!!i&&i.kind==="xw",Mp=[["#c8102e","Weihnachtsrot","Christmas red"],["#d4a437","Gold","Gold"],["#c9ccd3","Silber","Silver"],["#f4efe4","Perlwei\xDF","Pearl white"],["#1f7a4d","Tannengr\xFCn","Fir green"],["#2a5db0","K\xF6nigsblau","Royal blue"],["#86c5e6","Eisblau","Ice blue"],["#e58fb0","Rosa","Pink"],["#6b3fa0","Lila","Purple"],["#e8d3a8","Champagner","Champagne"],["#b5651d","Kupfer","Copper"],["#262626","Schwarz","Black"]],Sp=[{k:"red",mode:"uni",main:"#c8102e"},{k:"redgold",mode:"rounds",main:"#c8102e",rounds:["#d4a437","#c8102e","#d4a437","#c8102e","#d4a437"]},{k:"ice",mode:"rounds",main:"#c9ccd3",rounds:["#2a5db0","#86c5e6","#c9ccd3","#86c5e6","#2a5db0"]},{k:"fir",mode:"rounds",main:"#1f7a4d",rounds:["#d4a437","#1f7a4d","#1f7a4d","#1f7a4d","#d4a437"]}],Zt="#2f6fd6",Cn="#d8433b",ko="#ffc93c",_p={de:{fig_xball:"Weihnachtskugel",xTech:"Kreuzf\xE4deln",xSub:"{n} Perlen \xB7 {mm} mm",tabInfo:"Info",tabColor:"Farbe",stepShort:"Schritt",roundShort:"Runde",info:"So wird die Kugel",infoTxt:"Gro\xDFe Perlen (8 mm) auf Nylonfaden, mit zwei Fadenenden \xFCber Kreuz gef\xE4delt. Jedes Glied ist ein kleiner Ring aus 5 oder 6 Perlen \u2013 am Ende schlie\xDFen sich 42 Ringe zur Kugel.",st_beads:"Perlen",st_size:"\xD8 ca. (cm)",st_line:"Faden",rounds:"Runden",links:"Glieder",rings:"Ringe",gloss:"Begriffe",g_lines:'<b class="lb">Blau</b> = linkes Fadenende (zur Mitte hin), <b class="lr">Rot</b> = rechtes Fadenende (au\xDFen). Nach jeder Kreuzung ist das linke Ende wieder \u201Eblau\u201C.',g_cross:"<b>\xDCber Kreuz:</b> Blau geht von der anderen Seite durch die letzte rote Perle. Beide Enden anziehen.",g_loop:"<b>Schlaufe:</b> Rot geht noch einmal durch dieselbe Perle zur\xFCck, Blau durch die Schlaufe \u2013 anziehen, der kleine Knoten rutscht in die Perle. Sichert das Ende einer Runde.",g_c:"<b>Kreuzperle</b> (gelber Ring): hier kreuzen sich die F\xE4den. Aus ihr kommen beide Enden f\xFCr das n\xE4chste Glied \u2013 dort ist sie der <b>Start</b> (wei\xDFer Ring).",g_side:"<b>Seitenperle:</b> die erste neue Perle des ersten Glieds einer Runde. Durch sie schlie\xDFt sich die Runde (von der Mitte zum Rand).",g_dir:"<b>Richtung:</b> immer gegen den Uhrzeigersinn, von au\xDFen auf die Arbeit gesehen \u2013 so wie in der 3D-Ansicht.",source:"Vorlage",sourceTxt:"Nach der Videoanleitung von {ch}. Jeder Schritt wurde aus dem Video nachgez\xE4hlt und als Modell nachgerechnet: 42 Ringe, 120 Perlen, die Kugel schlie\xDFt sich.",openVideo:"Video ansehen",startGuide:"Anleitung starten",colMode:"Farben",uni:"Eine Farbe",perRound:"Je Runde",pick:"Farbe w\xE4hlen",presets:"Vorschl\xE4ge",pr_red:"Klassisch rot",pr_redgold:"Rot-Gold",pr_ice:"Eiskristall",pr_fir:"Tanne-Gold",roundN:"Runde {n}",prep:"Vorbereitung",prepT:"{cm} cm Nylonfaden ({lmm} mm) abschneiden. {n} Perlen ({mm} mm) bereitlegen. Tipp: Faden kurz \xFCber Wasserdampf halten, dann wird er gerade.",prepK:"Kein Anfangsknoten \u2013 die Kugel h\xE4lt durch das Kreuzen.",linkOf:"Runde {r} \xB7 Glied {k} von {n}",newRound:"Rundenbeginn",closeRound:"Runde schlie\xDFen",s_start:"Auf den Faden <b>{n} Perlen</b> f\xE4deln und bis zur <b>Fadenmitte</b> schieben.",s_startX:"Ein Ende von der anderen Seite durch die <b>{n}. Perle</b> \u2013 <b>\xFCber Kreuz</b>. Fest anziehen: erster Ring.",s_startLR:'Ab jetzt: linkes Ende = <b class="lb">Blau</b>, rechtes Ende = <b class="lr">Rot</b>. Beide sind gleich lang.',s_from:"Beide Enden kommen aus der letzten Kreuzperle (<b>Start</b>, wei\xDFer Ring).",s_rstart:"Neue Runde: Die F\xE4den kommen aus der letzten Kreuzperle am Rand. Weiter gegen den Uhrzeigersinn.",s_back:'<b class="lr">Rot</b> zuerst durch <b>{n} Perle</b> zur\xFCck (im Uhrzeigersinn).',s_pass0:'<b class="lb">Blau</b> geht durch keine Perle \u2013 es wartet.',s_pass:'<b class="lb">Blau</b> durch <b>{n} {pl}</b> gegen den Uhrzeigersinn.',p1:"Perle",pN:"Perlen",s_passSide:"Die letzte ist die <b>Seitenperle</b> von Glied {k} \u2013 von der Mitte zum Rand durchstechen.",s_blueNew:'Auf <b class="lb">Blau</b> <b>{n} neue {pl}</b>: {cols}.',s_red:'Auf <b class="lr">Rot</b> <b>{n} neue {pl}</b>: {cols}.',s_cross:'<b>\xDCber Kreuz:</b> <b class="lb">Blau</b> von der anderen Seite durch die letzte rote Perle (gelber Ring = neue Kreuzperle). Beide Enden fest anziehen.',s_loop:'<b>Schlaufe statt Kreuz:</b> <b class="lr">Rot</b> noch einmal durch die letzte Perle zur\xFCck, <b class="lb">Blau</b> durch die Schlaufe. Anziehen \u2013 der Knoten rutscht in die Perle.',s_firm:"Hier sichert die Schlaufe die Runde.",s_res:"Ergebnis: Ring aus {n} Perlen \xB7 {x}/{t} Perlen",top:"Kugel schlie\xDFen",topT:"Oben bleibt eine \xD6ffnung aus <b>{n} Perlen</b>. Ein Faden l\xE4uft <b>einmal durch alle {n}</b> (gegen den Uhrzeigersinn). Beide Enden fest anziehen.",topK:"Kein Knoten n\xF6tig.",hide:"Enden vern\xE4hen",hideT:"Jedes Ende durch <b>mindestens {n} Nachbarperlen</b> f\xFChren, immer in Fadenrichtung. Fest anziehen, knapp abschneiden.",hideK:"Endknoten: keiner \u2013 das Vern\xE4hen h\xE4lt.",hang:"Aufh\xE4nger",hangT:"Eine Kordel durch eine obere Perle ziehen und mit einer Schleife binden. Fertig!",tipLR:"Blau/Rot meint die Seite, nicht den Faden.",play:"Abspielen",stop:"Stopp",hands:"H\xE4nde",list:"Einkaufsliste",l_beads:"Perlen {mm} mm",l_extra:"+10 %: {n}",l_line:"Nylonfaden {lmm} mm",l_lineTxt:"{cm} cm (Video-Beschreibung: 0,7 mm \xB7 250 cm)",l_more:"Au\xDFerdem",l_more1:"Schere",l_more2:"Kordel oder Band f\xFCr den Aufh\xE4nger",total:"Perlen gesamt",colors:"Farben",share:"Liste teilen",copied:"Kopiert",legBlue:"links",legRed:"rechts",legC:"Kreuzperle",legStart:"Start",legNew:"neu",crossM:"Kreuz",loopM:"Schlaufe",drag:"Ziehen zum Drehen",v_prep:"Vorbereitung. Schneide {cm} Zentimeter Nylonfaden ab, {lmm} Millimeter dick. Lege {n} Perlen mit {mm} Millimetern bereit. Es gibt keinen Anfangsknoten.",v_head:"Runde {r}, Glied {k} von {n}.",v_newRound:"Eine neue Runde beginnt.",v_closeRound:"Mit diesem Glied schlie\xDFt sich die Runde.",v_start1:"F\xE4dle {n} Perlen auf den Faden und schiebe sie in die Fadenmitte.",v_start2:"F\xFChre ein Ende von der anderen Seite durch die {n}. Perle. \xDCber Kreuz. Zieh fest an. Das ist der erste Ring.",v_start3:"Ab jetzt ist das linke Ende der blaue Faden, das rechte Ende der rote Faden.",v_from:"Beide F\xE4den kommen aus der letzten Kreuzperle, dem wei\xDFen Ring.",v_rstart:"Die F\xE4den kommen aus der letzten Kreuzperle am Rand. Weiter gegen den Uhrzeigersinn.",v_back:"Rechter Faden, rot: zuerst durch {n} Perle zur\xFCck, im Uhrzeigersinn.",v_pass:"Linker Faden, blau: durch {n} {pl}, gegen den Uhrzeigersinn.",v_side:"Die letzte davon ist die Seitenperle von Glied {k}. Von der Mitte zum Rand durchstechen.",v_pass0:"Der linke, blaue Faden geht diesmal durch keine Perle.",v_blueNew:"Linker Faden, blau: {n} neue {pl} aufnehmen. {cols}.",v_red:"Rechter Faden, rot: {n} neue {pl} aufnehmen. {cols}.",v_cross:"Jetzt \xFCber Kreuz: F\xFChre den blauen Faden von der anderen Seite durch die letzte rote Perle. Zieh beide Enden fest an.",v_loop:"Jetzt mit Schlaufe: F\xFChre den roten Faden noch einmal durch die letzte Perle zur\xFCck. Den blauen Faden durch die Schlaufe. Dann anziehen, der Knoten rutscht in die Perle.",v_res:"Fertig ist ein Ring aus {n} Perlen. Du hast jetzt {x} von {t} Perlen.",v_top:"Kugel schlie\xDFen. Oben bleibt eine \xD6ffnung aus {n} Perlen. F\xFChre einen Faden einmal durch alle {n} Perlen, gegen den Uhrzeigersinn. Zieh beide Enden fest an. Ein Knoten ist nicht n\xF6tig.",v_hide:"Enden vern\xE4hen. F\xFChre jedes Ende durch mindestens {n} Nachbarperlen, immer in Fadenrichtung. Fest anziehen und knapp abschneiden.",v_hang:"Aufh\xE4nger. Zieh eine Kordel durch eine obere Perle und binde eine Schleife. Fertig!"},en:{fig_xball:"Christmas ball",xTech:"Cross-weave",xSub:"{n} beads \xB7 {mm} mm",tabInfo:"Info",tabColor:"Colour",stepShort:"Step",roundShort:"Round",info:"About this ball",infoTxt:"Large beads (8 mm) on nylon line, woven with two line ends that cross. Every link is a small ring of 5 or 6 beads \u2013 in the end 42 rings close into a ball.",st_beads:"beads",st_size:"\xD8 approx. (cm)",st_line:"line",rounds:"rounds",links:"links",rings:"rings",gloss:"Terms",g_lines:'<b class="lb">Blue</b> = left line end (towards the centre), <b class="lr">Red</b> = right line end (outside). After every crossing the left end is "blue" again.',g_cross:"<b>Cross:</b> blue goes through the last red bead from the other side. Pull both ends.",g_loop:"<b>Loop:</b> red goes back through the same bead once more, blue goes through the loop \u2013 pull, the small knot slips into the bead. Secures the end of a round.",g_c:"<b>Crossing bead</b> (yellow ring): the lines cross here. Both ends for the next link come out of it \u2013 there it is the <b>start</b> (white ring).",g_side:"<b>Side bead:</b> the first new bead of the first link of a round. The round closes through it (from the centre to the edge).",g_dir:"<b>Direction:</b> always counter-clockwise, seen from the outside of the work \u2013 just like the 3D view.",source:"Source",sourceTxt:"Based on the video tutorial by {ch}. Every step was counted from the video and checked as a model: 42 rings, 120 beads, the ball closes.",openVideo:"Watch video",startGuide:"Start guide",colMode:"Colours",uni:"One colour",perRound:"Per round",pick:"Pick a colour",presets:"Ideas",pr_red:"Classic red",pr_redgold:"Red & gold",pr_ice:"Ice crystal",pr_fir:"Fir & gold",roundN:"Round {n}",prep:"Preparation",prepT:"Cut {cm} cm of nylon line ({lmm} mm). Lay out {n} beads ({mm} mm). Tip: hold the line over steam briefly and it gets straight.",prepK:"No starting knot \u2013 crossing holds the ball together.",linkOf:"Round {r} \xB7 link {k} of {n}",newRound:"New round",closeRound:"Close the round",s_start:"String <b>{n} beads</b> and slide them to the <b>middle of the line</b>.",s_startX:"Take one end through the <b>{n}th bead</b> from the other side \u2013 <b>cross</b>. Pull tight: first ring.",s_startLR:'From now on: left end = <b class="lb">Blue</b>, right end = <b class="lr">Red</b>. Both are the same length.',s_from:"Both ends come out of the last crossing bead (<b>start</b>, white ring).",s_rstart:"New round: the lines come out of the last crossing bead at the edge. Keep going counter-clockwise.",s_back:'<b class="lr">Red</b> first goes back through <b>{n} bead</b> (clockwise).',s_pass0:'<b class="lb">Blue</b> goes through no bead \u2013 it waits.',s_pass:'<b class="lb">Blue</b> through <b>{n} {pl}</b> counter-clockwise.',p1:"bead",pN:"beads",s_passSide:"The last one is the <b>side bead</b> of link {k} \u2013 go through it from the centre to the edge.",s_blueNew:'On <b class="lb">Blue</b> <b>{n} new {pl}</b>: {cols}.',s_red:'On <b class="lr">Red</b> <b>{n} new {pl}</b>: {cols}.',s_cross:'<b>Cross:</b> <b class="lb">Blue</b> through the last red bead from the other side (yellow ring = new crossing bead). Pull both ends tight.',s_loop:'<b>Loop instead of cross:</b> <b class="lr">Red</b> back through the last bead once more, <b class="lb">Blue</b> through the loop. Pull \u2013 the knot slips into the bead.',s_firm:"The loop secures the round here.",s_res:"Result: ring of {n} beads \xB7 {x}/{t} beads",top:"Close the ball",topT:"An opening of <b>{n} beads</b> is left at the top. Take one line <b>once through all {n}</b> (counter-clockwise). Pull both ends tight.",topK:"No knot needed.",hide:"Hide the ends",hideT:"Take each end through <b>at least {n} neighbouring beads</b>, always following the line. Pull tight and trim closely.",hideK:"End knot: none \u2013 hiding the ends holds.",hang:"Hanger",hangT:"Pull a cord through a top bead and tie a bow. Done!",tipLR:"Blue/red means the side, not the line.",play:"Play",stop:"Stop",hands:"Hands",list:"Shopping list",l_beads:"Beads {mm} mm",l_extra:"+10 %: {n}",l_line:"Nylon line {lmm} mm",l_lineTxt:"{cm} cm (video description: 0.7 mm \xB7 250 cm)",l_more:"Also",l_more1:"Scissors",l_more2:"Cord or ribbon for the hanger",total:"beads total",colors:"colours",share:"Share list",copied:"Copied",legBlue:"left",legRed:"right",legC:"crossing bead",legStart:"start",legNew:"new",crossM:"cross",loopM:"loop",drag:"Drag to rotate",v_prep:"Preparation. Cut {cm} centimetres of nylon line, {lmm} millimetres thick. Lay out {n} beads of {mm} millimetres. There is no starting knot.",v_head:"Round {r}, link {k} of {n}.",v_newRound:"A new round begins.",v_closeRound:"This link closes the round.",v_start1:"String {n} beads and slide them to the middle of the line.",v_start2:"Take one end through bead number {n} from the other side. Cross. Pull tight. This is the first ring.",v_start3:"From now on the left end is the blue line and the right end is the red line.",v_from:"Both lines come out of the last crossing bead, the white ring.",v_rstart:"The lines come out of the last crossing bead at the edge. Keep going counter-clockwise.",v_back:"Right line, red: first go back through {n} bead, clockwise.",v_pass:"Left line, blue: through {n} {pl}, counter-clockwise.",v_side:"The last one is the side bead of link {k}. Go through it from the centre to the edge.",v_pass0:"The left, blue line goes through no bead this time.",v_blueNew:"Left line, blue: pick up {n} new {pl}. {cols}.",v_red:"Right line, red: pick up {n} new {pl}. {cols}.",v_cross:"Now cross: take the blue line through the last red bead from the other side. Pull both ends tight.",v_loop:"Now a loop: take the red line back through the last bead once more. Take the blue line through the loop. Pull, and the knot slips into the bead.",v_res:"Done: a ring of {n} beads. You now have {x} of {t} beads.",v_top:"Close the ball. An opening of {n} beads is left at the top. Take one line once through all {n} beads, counter-clockwise. Pull both ends tight. No knot is needed.",v_hide:"Hide the ends. Take each end through at least {n} neighbouring beads, always following the line. Pull tight and trim closely.",v_hang:"Hanger. Pull a cord through a top bead and tie a bow. Done!"}},Oo=()=>de.S.settings.lang==="en"?"en":"de";function Q(i,e){let t=_p[Oo()][i]??_p.de[i]??i;if(e)for(let n in e)t=t.split("{"+n+"}").join(e[n]);return t}var Xr=i=>String(i).replace(".",Oo()==="de"?",":".");function qr(i){let e=Mp.find(t=>t[0]===i);return e?Oo()==="de"?e[1]:e[2]:i.toUpperCase()}function Bh(i,e){let t=Date.now();return{id:"d"+t.toString(36)+Math.floor(Math.random()*1e4).toString(36),kind:"xw",figure:i,pattern:i,name:e||i,colors:{mode:"uni",main:"#c8102e",rounds:["#d4a437","#c8102e","#d4a437","#c8102e","#d4a437"]},step:0,created:t,updated:t}}var Re={step:0,view:"3d",round:0,hands:!0};window.__bbXW=Re;var In=()=>Gr(de.S.cur.pattern),bi=()=>Wr(In());function $r(i,e,t){let n=[];return i.forEach(r=>{let s=Zi(t,e.beads[r],e),a=n[n.length-1];a&&a.c===s?a.n++:n.push({c:s,n:1})}),n}function Ws(i,e=de.S.cur){let t=Gr(e.pattern),n=Wr(t)[i],r=t.pat,s=t.sim;if(!n)return null;let a=c=>Q(c===1?"p1":"pN"),o=c=>c.map(h=>`${h.n} \xD7 ${qr(h.c)}`).join(", "),l={i,kind:n.kind,lines:[],beads:[],knot:null,title:"",badge:""};if(n.kind==="prep")return l.title=Q("prep"),l.lines.push(Q("prepT",{cm:r.lineCM,lmm:Xr(r.lineMM),n:t.total,mm:r.beadMM})),l.knot=Q("prepK"),l.beads=$r(s.beads.map(c=>c.id),s,e).reduce((c,h)=>{let u=c.find(d=>d.c===h.c);return u?u.n+=h.n:c.push({...h}),c},[]),l.count=0,l;if(n.kind==="link"){let c=s.links[n.link],h=r.rounds[c.round].length,u=c.def;l.link=c,l.round=c.round,l.title=Q("linkOf",{r:c.round+1,k:c.k+1,n:h}),l.badge=c.k===0&&c.round>0?Q("newRound"):u.side?Q("closeRound"):"";let d=[...c.red,...c.blue];if(l.count=Uh(t,i),c.start){let p=$r(c.red,s,e);l.lines.push(Q("s_start",{n:c.red.length})+` <span class="xcols">${o(p)}</span>`,Q("s_startX",{n:c.red.length}),Q("s_startLR")),l.beads=p,l.knot=Q("prepK"),l.join="cross"}else{if(l.lines.push(c.k===0&&c.round>0?Q("s_rstart"):Q("s_from")),c.back.length&&l.lines.push(Q("s_back",{n:c.back.length})),c.passed.length){let p=Q("s_pass",{n:c.passed.length,pl:a(c.passed.length)});if(u.side){let f=s.links.find(g=>g.round===c.round&&g.k===(c.round===0?1:0));p+=" "+Q("s_passSide",{k:f.i+1})}l.lines.push(p)}else l.lines.push(Q("s_pass0"));c.blue.length&&l.lines.push(Q("s_blueNew",{n:c.blue.length,pl:a(c.blue.length),cols:o($r(c.blue,s,e))})),l.lines.push(Q("s_red",{n:c.red.length,pl:a(c.red.length),cols:o($r(c.red,s,e))})),l.lines.push(u.join==="loop"?Q("s_loop")+(u.firm?" "+Q("s_firm"):""):Q("s_cross")),l.beads=$r(d,s,e),l.join=u.join}return l.result=Q("s_res",{n:c.size,x:l.count,t:t.total}),l.newCount=d.length,l}return l.count=t.total,n.kind==="top"&&(l.title=Q("top"),l.lines.push(Q("topT",{n:s.top.beads.length})),l.knot=Q("topK")),n.kind==="hide"&&(l.title=Q("hide"),l.lines.push(Q("hideT",{n:r.finish.hide})),l.knot=Q("hideK")),n.kind==="hang"&&(l.title=Q("hang"),l.lines.push(Q("hangT"))),l}window.__bbXWInfo=i=>Ws(i);function wp(i,e=de.S.cur){let t=Gr(e.pattern),n=Wr(t)[i],r=t.pat,s=t.sim,a=[],o=p=>Q(p===1?"p1":"pN"),l=p=>$r(p,s,e).map(f=>`${f.n} ${qr(f.c)}`).join(", ");if(n.kind==="prep")return a.push({text:Q("v_prep",{cm:r.lineCM,lmm:Xr(r.lineMM),n:t.total,mm:r.beadMM}),clip:"xw-pickup",li:0}),a;if(n.kind==="top")return[{text:Q("v_top",{n:s.top.beads.length}),clip:"xw-close",li:0,focus:"blue"}];if(n.kind==="hide")return[{text:Q("v_hide",{n:r.finish.hide}),clip:"xw-hide",li:0}];if(n.kind==="hang")return[{text:Q("v_hang"),clip:"xw-close",li:0}];let c=s.links[n.link],h=c.def,u=r.rounds[c.round].length,d=Q("v_head",{r:c.round+1,k:c.k+1,n:u});if(c.k===0&&c.round>0?d+=" "+Q("v_newRound"):h.side&&(d+=" "+Q("v_closeRound")),a.push({text:d}),c.start)a.push({text:Q("v_start1",{n:c.red.length})+" "+l(c.red)+".",clip:"xw-pickup",focus:"red",li:0}),a.push({text:Q("v_start2",{n:c.red.length}),clip:"xw-cross",focus:"join",li:1}),a.push({text:Q("v_start3"),li:2});else{let p=0;if(a.push({text:c.k===0&&c.round>0?Q("v_rstart"):Q("v_from"),focus:"start",li:p++}),c.back.length&&a.push({text:Q("v_back",{n:c.back.length}),clip:"xw-pass",focus:"red",li:p++}),c.passed.length){let f=Q("v_pass",{n:c.passed.length,pl:o(c.passed.length)});if(h.side){let g=s.links.find(m=>m.round===c.round&&m.k===(c.round===0?1:0));f+=" "+Q("v_side",{k:g.i+1})}a.push({text:f,clip:"xw-pass",focus:"blue",li:p++})}else a.push({text:Q("v_pass0"),focus:"blue",li:p++});c.blue.length&&a.push({text:Q("v_blueNew",{n:c.blue.length,pl:o(c.blue.length),cols:l(c.blue)}),clip:"xw-pickup",focus:"blue",li:p++}),a.push({text:Q("v_red",{n:c.red.length,pl:o(c.red.length),cols:l(c.red)}),clip:"xw-pickup",focus:"red",li:p++}),a.push({text:h.join==="loop"?Q("v_loop"):Q("v_cross"),clip:h.join==="loop"?"xw-loop":"xw-cross",focus:"join",li:p++})}return a.push({text:Q("v_res",{n:c.size,x:Uh(t,i),t:t.total})}),a}window.__bbXWSpeech=i=>wp(i);function Tp(){if(de.S.realOverride)return de.S.realOverride;if(Re.view==="2d")return null;let i=In(),e=bi()[Re.step];if(e.kind==="prep")return"xw-pickup";if(e.kind==="top"||e.kind==="hang")return"xw-close";if(e.kind==="hide")return"xw-hide";let t=i.sim.links[e.link];return t.def&&t.def.join==="loop"?"xw-loop":"xw-cross"}var Pn={blue:[],red:[],halo:null,start:null};function Fh(i){let e=(t,n)=>(t||[]).forEach(r=>{r.material.transparent=!0,r.material.opacity=n?r.renderOrder===5?.38:1:.12,r.material.needsUpdate=!0});e(Pn.blue,!i||i==="blue"||i==="join"||i==="start"),e(Pn.red,!i||i==="red"||i==="join"||i==="start"),Pn.halo&&Pn.halo.scale.setScalar(i==="join"?1.35:1),Pn.start&&Pn.start.scale.setScalar(i==="start"?1.35:1),de.viewer.dirty=!0,Re.focus=i||null}function zh(){let i=wp(Re.step);Re.focus=null,Ki(),de.TTS.speak(i,de.ttsLang(),{rate:.9,onItem:e=>{let t=i[e];de.S.realOverride=t.clip||de.S.realOverride||null,de.syncReal(),Fh(t.focus||null),document.querySelectorAll(".xlines li").forEach((n,r)=>{let s=t.li===r;n.classList.toggle("speaking",s),s&&n.scrollIntoView({block:"nearest",behavior:"smooth"})}),window.__bbXWRead={step:Re.step,item:e,focus:t.focus||null,clip:de.S.realOverride},(window.__bbXWReadLog=window.__bbXWReadLog||[]).push(window.__bbXWRead)},onDone:()=>{if(!de.S.reading)return;let e=bi();de.S.settings.autoNext&&Re.step<e.length-1?de.S.readTimer=setTimeout(()=>{de.S.reading&&(de.S.realOverride=null,$s(Re.step+1),de.S.readTimer=setTimeout(()=>{de.S.reading&&zh()},600))},700):de.stopReading()}})}function Ep(){Fh(null),document.querySelectorAll(".xlines li.speaking").forEach(i=>i.classList.remove("speaking"))}function Ap(){Ki()}function Rp(i){let e=de.S;e.cur=i,e.hist=[],e.focus=null,e.tab="shape",e.model=null,Re.step=Math.min(i.step||0,Wr(Gr(i.pattern)).length-1),Re.view="3d",Re.round=0,de.showScreen("editor"),de.viewer.resize(),de.viewer.zoom=1,de.viewer.yaw=de.viewer.tYaw=-.3,de.viewer.pitch=de.viewer.tPitch=.25,Xs(),Hh(),de.saveCur(!0)}function Cp(){yn();let i=de.viewer;i.beforeRender=null,de.getHands().hide(),i.margin!==1.14&&(i.margin=1.14,i._fit())}function Xs(){let{$:i,ICON:e,S:t}=de,n=t.cur,r=In();i("#btnBack").innerHTML=e.back,i("#btnSettings2").innerHTML=e.gear,i("#dName").textContent=n.name,i("#dSub").textContent=Q("fig_"+n.figure)+" \xB7 "+Q("xSub",{n:r.total,mm:r.pat.beadMM}),i("#tabs").innerHTML=[["shape","tabInfo","shape"],["paint","tabColor","paint"],["guide",null,"guide"],["list",null,"list"]].map(([s,a,o])=>`<button class="${t.tab===s?"on":""}" data-act="tab" data-tab="${s}">${e[o]}${a?Q(a):de.t(s==="guide"?"tabGuide":"tabList")}</button>`).join(""),jr(),js()}function jr(){let{$:i,S:e,ICON:t}=de,n=i("#stageTop"),r=i("#stageBottom"),s=e.tab==="guide"&&Re.view==="2d";if(i("#diagram").classList.toggle("hidden",!s),i("#glHost").style.visibility=s?"hidden":"visible",e.tab==="guide"){let a=bi(),o=Ws(Re.step);n.innerHTML=`<div class="badge"><span>${Q("stepShort").toUpperCase()} ${Re.step+1}/${a.length}</span>${o.link?`<span>${Q("roundShort").toUpperCase()} ${o.round+1}</span>`:""}</div>
      <div class="seg"><button class="${Re.view==="3d"?"on":""}" data-act="xview" data-v="3d">3D</button><button class="${Re.view==="2d"?"on":""}" data-act="xview" data-v="2d">2D</button></div>`,r.innerHTML=Re.view==="3d"?`<div class="row"><button class="pill ${e.settings.hands!==!1?"on":""}" data-act="xhands">${t.hand}${Q("hands")}</button></div><span class="hint">${Q("drag")}</span>`:"<span></span>"}else n.innerHTML=`<div class="seg">${["front","side","top","bottom"].map(a=>`<button data-act="view" data-v="${a}">${de.t(a)}</button>`).join("")}</div>`,r.innerHTML=`<span class="hint">${Q("drag")}</span><span></span>`}function js(){let{$:i,S:e,ICON:t,esc:n}=de,r=e.cur,s=In(),a=i("#panel"),o=s.pat;if(e.tab==="shape"){let l=Math.round((s.lay.R*2+1.04)/1.04*o.beadMM/10*10)/10;a.innerHTML=`<div class="card"><div class="h">${Q("info")} \xB7 ${Q("xTech")}</div><div class="xinfo">${Q("infoTxt")}</div>
      <div class="stats" style="margin-top:12px"><div class="stat"><b>${s.total}</b><span>${Q("st_beads")} \xB7 ${o.beadMM} mm</span></div><div class="stat"><b>${Xr(l)}</b><span>${Q("st_size")}</span></div><div class="stat"><b>${o.lineCM}</b><span>cm ${Q("st_line")} \xB7 ${Xr(o.lineMM)} mm</span></div></div>
      <div class="xmini">${o.rounds.length} ${Q("rounds")} \xB7 ${s.sim.links.length} ${Q("links")} \xB7 ${s.sim.faces.length} ${Q("rings")}</div></div>
    <button class="btn" data-act="xstart">${t.guide}${Q("startGuide")}</button>
    <div class="card" style="margin-top:12px"><div class="h">${Q("gloss")}</div><ul class="xgloss">${["g_lines","g_c","g_cross","g_loop","g_side","g_dir"].map(c=>`<li>${G0(c)}<span>${Q(c)}</span></li>`).join("")}</ul></div>
    <div class="card"><div class="h">${Q("source")}</div><div class="xsrc"><b>${n(o.source.title)}</b><span>${n(o.source.channel)} \xB7 YouTube</span><p>${Q("sourceTxt",{ch:n(o.source.channel)})}</p>
      <button class="btn light" data-ext="${o.source.url}">${t.play}${Q("openVideo")}</button></div></div>`}else if(e.tab==="paint"){let l=r.colors,c=l.mode==="rounds"?l.rounds[Re.round]:l.main;a.innerHTML=`<div class="card"><div class="h">${Q("presets")}</div><div class="xpresets">${Sp.map(h=>`<button class="xpreset" data-act="xpreset" data-k="${h.k}"><span class="dots">${(h.mode==="uni"?[h.main]:h.rounds).map(u=>`<i style="background:${u}"></i>`).join("")}</span>${Q("pr_"+h.k)}</button>`).join("")}</div></div>
    <div class="card"><div class="h">${Q("colMode")}</div><div class="seg full"><button class="${l.mode!=="rounds"?"on":""}" data-act="xcmode" data-m="uni">${Q("uni")}</button><button class="${l.mode==="rounds"?"on":""}" data-act="xcmode" data-m="rounds">${Q("perRound")}</button></div>
      ${l.mode==="rounds"?`<div class="chips" style="margin-top:12px">${l.rounds.map((h,u)=>`<button class="chip ${u===Re.round?"on":""}" data-act="xround" data-i="${u}"><i class="dot" style="background:${h}"></i>${Q("roundN",{n:u+1})}</button>`).join("")}</div>`:""}
      <div class="h" style="margin-top:14px">${Q("pick")}</div><div class="swatches">${Mp.map(h=>`<button class="sw ${h[0]===c?"on":""}" style="background:${h[0]}" data-act="xcolor" data-c="${h[0]}" aria-label="${n(Oo()==="de"?h[1]:h[2])}"></button>`).join("")}</div>
      <div class="now"><span class="sw" style="background:${c}"></span>${n(qr(c))}</div></div>`}else e.tab==="guide"?Ki():e.tab==="list"&&W0()}function G0(i){let e=n=>`<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">${n}</svg>`,t=(n,r,s="#e9e1d3")=>`<circle cx="${n}" cy="${r}" r="5.2" fill="${s}" stroke="#7a4a33" stroke-width="1.4"/>`;return e(i==="g_lines"?`<path d="M16 18 C10 22 7 26 3 29" stroke="${Zt}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M16 18 C22 22 25 26 29 29" stroke="${Cn}" stroke-width="2.6" fill="none" stroke-linecap="round"/>${t(16,14)}`:i==="g_c"?`<circle cx="16" cy="16" r="10" fill="none" stroke="${ko}" stroke-width="3"/>${t(16,16)}`:i==="g_cross"?`<path d="M4 24 L28 8" stroke="${Zt}" stroke-width="2.6" stroke-linecap="round"/><path d="M4 8 L28 24" stroke="${Cn}" stroke-width="2.6" stroke-linecap="round"/>${t(16,16)}`:i==="g_loop"?`<path d="M3 20 L13 17 C24 13 26 26 17 24 C12 23 14 15 22 13 L29 11" stroke="${Cn}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M29 22 C22 21 19 19 15 21 L3 9" stroke="${Zt}" stroke-width="2.4" fill="none" stroke-linecap="round"/>${t(10,18)}`:i==="g_side"?`${t(8,22)}${t(16,12,"#ffd9a0")}${t(24,22)}<path d="M16 28 L16 4" stroke="${Zt}" stroke-width="2.4" stroke-linecap="round" marker-end=""/><path d="M12 8 L16 3 L20 8" stroke="${Zt}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`:'<path d="M24 9 A10 10 0 1 0 26 19" stroke="#5c8f76" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M19 7 L25 9 L23 3" stroke="#5c8f76" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')}function Ki(){let{$:i,ICON:e}=de,t=bi(),n=Ws(Re.step),r=!!de.S.timer,s=n.beads.map(l=>`<span><i style="background:${l.c}"></i>${l.n} \xD7 ${de.esc(qr(l.c))}</span>`).join(""),a=i("#panel").scrollTop;i("#panel").innerHTML=`<div class="card xstep"><div class="h">${n.title}${n.badge?` <em class="xbadge">${n.badge}</em>`:""}</div>
      <ol class="xlines">${n.lines.map(l=>`<li>${l}</li>`).join("")}</ol>
      ${n.knot?`<div class="xknot">${n.knot}</div>`:""}
      ${s?`<div class="seq">${s}</div>`:""}
      ${n.result?`<div class="xres">${n.result}</div>`:""}
      <div class="xnav"><button class="pill round" data-act="xprev" aria-label="back" ${Re.step?"":'style="opacity:.45"'}>${e.prev}</button>
        <input type="range" id="xRange" min="1" max="${t.length}" value="${Re.step+1}" aria-label="${Q("stepShort")}"><span class="rnum">${Re.step+1} / ${t.length}</span>
        <button class="pill round on" data-act="xnext" aria-label="next" ${Re.step<t.length-1?"":'style="opacity:.45"'}>${e.next}</button></div>
      <button class="btn ${r?"light":""}" data-act="xplay" style="margin-top:10px">${r?e.stop+Q("stop"):e.play+Q("play")}</button>
      ${de.readRowHTML()}
    </div>
    <div class="card tip">${Q("tipLR")} <span class="xleg"><i style="background:${Zt}"></i>${Q("legBlue")} <i style="background:${Cn}"></i>${Q("legRed")} <i class="h" style="border-color:${ko}"></i>${Q("legC")}</span></div>`;let o=i("#xRange");o.oninput=()=>{yn(),de.stopReading(!1),$s(+o.value-1,!0)},i("#panel").scrollTop=a}function W0(){let{$:i,ICON:e,esc:t}=de,n=In(),r=Lh(de.S.cur,n);i("#panel").innerHTML=`<div class="card"><div class="stats"><div class="stat"><b>${r.total}</b><span>${Q("total")}</span></div><div class="stat"><b>${r.beads.length}</b><span>${Q("colors")}</span></div><div class="stat"><b>${r.lineCM}</b><span>cm ${Q("st_line")}</span></div></div></div>
  <div class="card"><div class="h">${Q("list")}</div><table class="tbl">${r.beads.map(s=>`<tr><td style="width:34px"><span class="sw small" style="background:${s.color};display:block"></span></td><td><b>${t(qr(s.color))}</b><div class="m">${Q("l_beads",{mm:r.mm})} \xB7 ${Q("l_extra",{n:Math.ceil(s.n*1.1)})}</div></td><td class="n">${s.n}</td></tr>`).join("")}
    <tr><td><span class="xline"></span></td><td><b>${Q("l_line",{lmm:Xr(r.lineMM)})}</b><div class="m">${Q("l_lineTxt",{cm:r.lineCM})}</div></td><td class="n">1</td></tr></table>
    <div class="h" style="margin-top:12px">${Q("l_more")}</div><div class="xmini">${Q("l_more1")} \xB7 ${Q("l_more2")}</div></div>
  <button class="btn" data-act="xshare">${e.share}${Q("share")}</button>`}function $0(){let i=In(),e=Lh(de.S.cur,i);return`Bead Burrow \u2013 ${de.S.cur.name}
${e.total} \xD7 ${e.mm} mm

`+e.beads.map(t=>`${qr(t.color)}: ${t.n}  (+10 %: ${Math.ceil(t.n*1.1)})`).join(`
`)+`
${Q("l_line",{lmm:Xr(e.lineMM)})}: ${e.lineCM} cm
${Q("l_more1")}, ${Q("l_more2")}`}var kh=(i,e,t)=>{let n=parseInt(i.slice(1),16),r=parseInt(e.slice(1),16),s=a=>Math.round((n>>a&255)*(1-t)+(r>>a&255)*t);return"#"+(s(16)<<16|s(8)<<8|s(0)).toString(16).padStart(6,"0")};function Oh(i,e,t,n){let r=e.sim,s=e.lay.beads,a=n?new Set(r.faces[n.face].beads):null;return r.beads.filter(o=>t==null||o.link<=t).map(o=>{let l=s[o.id],c=Zi(i,o,r);return{id:o.id,p:l.p,n:l.n,t:l.t,color:a&&!a.has(o.id)?kh(c,"#f3ece0",.62):c}})}function Hh(i=de.S.cur){let e=de.viewer,t=Gr(i.pattern);e.beforeRender=null,de.hands()&&de.hands().hide(),e.margin!==1.14&&(e.margin=1.14,e._fit()),e.show([{id:"xw",round:!0,beads:Oh(i,t,null,null)}],{center:[0,0,0],radius:t.lay.R+.75,floorY:-t.lay.R-.3}),e.setGhost(()=>!1)}function Pp(i){let e=de.viewer,t=e._w,n=e._h,r=e.yaw,s=e.pitch,a=e.zoom,o=e.beforeRender;e.renderer.setSize(300,300,!1),e.camera.aspect=1,e.camera.updateProjectionMatrix(),e._w=e._h=300,e.zoom=1,Hh(Bh(i)),e.yaw=e.tYaw=-.42,e.pitch=e.tPitch=.3;let l=e.snapshot(220);return e.yaw=e.tYaw=r,e.pitch=e.tPitch=s,e.zoom=a,e._w=e._h=null,e.beforeRender=o,e.resize(),l}function Dh(i,e){return e.map(t=>i.lay.beads[t].p)}function Ip(i,e){if(e.start){let t=e.red;return{blue:[t[0],t[t.length-1]],red:t.slice()}}return{blue:[e.C,...e.passed,...e.blue,e.join],red:[e.C,...e.back.slice().reverse(),...e.red]}}function X0(i,e){let t=[0,0,0];i.sim.faces[e].beads.forEach(r=>{let s=i.lay.beads[r].p;t[0]+=s[0],t[1]+=s[1],t[2]+=s[2]});let n=Math.hypot(...t)||1;return t.map(r=>r/n)}function No(i,e){let t=de.viewer,n=-Math.atan2(i[0],i[2]),r=Math.max(-1.25,Math.min(1.25,Math.atan2(i[1],Math.hypot(i[0],i[2])))),s=n-t.yaw;s=((s+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,t.tYaw=t.yaw+s,t.tPitch=r,e&&(t.yaw=t.tYaw,t.pitch=t.tPitch),t.dirty=!0}function Ji(i){let e=de.viewer,t=de.S,n=t.cur,r=In(),s=bi()[Re.step];if(Re.view==="2d"){e.beforeRender=null,de.hands()&&de.hands().hide(),Lp(),de.syncReal();return}let a=s.kind==="link"?r.sim.links[s.link]:null,o=s.kind==="prep"?-1:a?a.i:null,l=t.settings.hands!==!1&&!!a&&de.handStyle()==="comic",c=o===-1?[]:Oh(n,r,o,a),h=[0,0,0],u=r.lay.R+.75;if(a&&c.length<r.total*.6&&(h=[0,1,2].map(d=>c.reduce((p,f)=>p+f.p[d],0)/c.length),u=Math.max(2.3,Math.max(...c.map(d=>Math.hypot(d.p[0]-h[0],d.p[1]-h[1],d.p[2]-h[2])))+.9)),e.show([{id:"xw",round:!0,beads:c}],{center:h,radius:u,floorY:-r.lay.R-.3,shadow:!a}),e.margin=l?1.5:1.2,e._fit(),e.setGhost(()=>!1),e.beforeRender=null,de.hands()&&de.hands().hide(),a){let d=Ip(r,a),p=r.lay.beads[a.join];if(Pn={blue:e.addTube(Dh(r,d.blue),3108822,.075),red:e.addTube(Dh(r,d.red),14172987,.075),halo:e.addHalo(p.p,p.n),start:null},!a.start){let f=r.lay.beads[a.C];Pn.start=e.addHalo(f.p,f.n,16777215,.6)}if(Re.focus&&Fh(Re.focus),No(X0(r,a.face),i),l){let f=de.getHands(),g=Math.max(.75,u*.34);e.beforeRender=()=>f.holdLines(p.p,p.n,{t:p.t,scale:g})}}else if(s.kind==="top"||s.kind==="hide"){Pn={blue:[],red:[],halo:null,start:null};let d=r.sim.top.beads;Pn.blue=e.addTube(Dh(r,[...d,d[0]]),3108822,.075),No([.25,.9,.35],i)}else s.kind==="prep"?No([0,-.5,1],i):No([.3,.35,1],i);e.dirty=!0,de.syncReal(),window.__bbXWState={step:Re.step,kind:s.kind,link:a?a.i:null,style:de.handStyle(),real:window.__bbReal||null,shown:o===-1?0:Oh(n,r,o,a).length,hands:l,view:Re.view}}function Lp(){let{$:i,S:e}=de,t=i("#diagram"),n=Math.min(3,devicePixelRatio||1),r=t.clientWidth||360,s=t.clientHeight||360;t.width=r*n,t.height=s*n;let a=t.getContext("2d");a.setTransform(n,0,0,n,0,0),a.clearRect(0,0,r,s);let o=In(),l=bi()[Re.step],c=e.cur,h=o.sim,u=r/2,d=s/2-4,p=Math.min(r,s)*.27,f=Math.min(26,p*.36),g=(J,ce,oe,T=f)=>{a.save(),a.beginPath(),a.arc(J,ce,T,0,Math.PI*2);let w=a.createRadialGradient(J-T*.35,ce-T*.4,T*.1,J,ce,T);w.addColorStop(0,kh(oe,"#ffffff",.55)),w.addColorStop(1,oe),a.fillStyle=w,a.fill(),a.lineWidth=2,a.strokeStyle="#7a4a33",a.stroke(),a.beginPath(),a.arc(J,ce,T*.18,0,Math.PI*2),a.fillStyle="rgba(0,0,0,.18)",a.fill(),a.restore()},m=(J,ce,oe,T="#3b2a20",w=13,O="center")=>{a.font=`800 ${w}px Nunito, system-ui, sans-serif`,a.textAlign=O,a.textBaseline="middle",a.fillStyle=T,a.fillText(J,ce,oe)};if(l.kind!=="link"){let J=h.top.beads,ce=J.length;J.forEach((oe,T)=>{let w=Math.PI/2-T*2*Math.PI/ce;g(u+Math.cos(w)*p*.8,d+Math.sin(w)*p*.8,Zi(c,h.beads[oe],h))}),l.kind==="top"&&(a.strokeStyle=Zt,a.lineWidth=4,a.beginPath(),a.arc(u,d,p*.8,0,Math.PI*2),a.stroke()),m(Ws(Re.step).title,u,d+p*1.55,"#3b2a20",16);return}let v=h.links[l.link],_=h.faces[v.face].beads,y=_.length,x=v.start?0:_.indexOf(v.C),b=J=>{let ce=_.indexOf(J),oe=Math.PI/2-(ce-x)*2*Math.PI/y;return[u+Math.cos(oe)*p,d+Math.sin(oe)*p,oe]},M=new Set([...v.red,...v.blue]),P=(J,ce,oe,T)=>{a.save(),a.strokeStyle=ce,a.lineWidth=4.5,a.lineCap="round",a.lineJoin="round",a.beginPath();let w=b(J[0])[2];a.moveTo(u+Math.cos(w)*p*oe,d+Math.sin(w)*p*oe);for(let O=1;O<J.length;O++){let B=b(J[O])[2];if(T<0){for(;B>=w;)B-=2*Math.PI;for(;B<w-2*Math.PI;)B+=2*Math.PI}else{for(;B<=w;)B+=2*Math.PI;for(;B>w+2*Math.PI;)B-=2*Math.PI}for(let U=1;U<=12;U++){let F=w+(B-w)*U/12;a.lineTo(u+Math.cos(F)*p*oe,d+Math.sin(F)*p*oe)}w=B}a.stroke(),a.restore()},E=Ip(o,v),I=v.start?[1,-1]:[-1,1];P(E.blue,Zt,.78,I[0]),P(E.red,Cn,1.22,I[1]),_.forEach(J=>{let[ce,oe]=b(J),T=Zi(c,h.beads[J],h);g(ce,oe,M.has(J)?T:kh(T,"#f3ece0",.45))}),v.red.forEach((J,ce)=>{let[oe,T,w]=b(J);m(String(ce+1),oe+Math.cos(w)*(f+12),T+Math.sin(w)*(f+12),Cn,12)}),v.blue.forEach((J,ce)=>{let[oe,T,w]=b(J);m(String(ce+1),oe-Math.cos(w)*(f+12),T-Math.sin(w)*(f+12),Zt,12)});let[D,H,N]=b(v.join);if(a.save(),a.strokeStyle=ko,a.lineWidth=5,a.beginPath(),a.arc(D,H,f+6,0,Math.PI*2),a.stroke(),a.restore(),!v.start){let[J,ce,oe]=b(v.C);a.save(),a.strokeStyle="#8a7a6c",a.setLineDash([5,4]),a.lineWidth=2.5,a.beginPath(),a.arc(J,ce,f+6,0,Math.PI*2),a.stroke(),a.restore(),m(Q("legStart"),J+Math.cos(oe)*(f+22),ce+Math.sin(oe)*(f+22),"#7a5a48",11.5)}let G=Math.cos(N),L=Math.sin(N),X=-L,V=G,se=(J,ce,oe)=>{let T=D+G*(f+40)+X*J*46,w=H+L*(f+40)+V*J*46;a.save(),a.strokeStyle=ce,a.lineWidth=4.5,a.lineCap="round",a.beginPath(),a.moveTo(D+X*J*4,H+V*J*4),a.quadraticCurveTo(D+G*(f+26),H+L*(f+26),T,w),a.stroke();let O=Math.atan2(w-(H+L*(f+26)),T-(D+G*(f+26)));a.beginPath(),a.moveTo(T,w),a.lineTo(T-Math.cos(O-.5)*11,w-Math.sin(O-.5)*11),a.moveTo(T,w),a.lineTo(T-Math.cos(O+.5)*11,w-Math.sin(O+.5)*11),a.stroke(),a.restore(),m(oe,T+Math.cos(O)*16,w+Math.sin(O)*16,ce,13)},ae=G*0+X<0?1:-1;se(ae,Zt,Q("legBlue")),se(-ae,Cn,Q("legRed"));let ue=Ws(Re.step);a.save(),a.translate(u,d),a.lineWidth=4,a.lineCap="round",ue.join==="loop"?(a.strokeStyle=Cn,a.beginPath(),a.arc(0,-4,11,.3,Math.PI*2-.3),a.stroke(),a.strokeStyle=Zt,a.beginPath(),a.moveTo(-16,14),a.lineTo(16,-18),a.stroke()):(a.strokeStyle=Zt,a.beginPath(),a.moveTo(-13,13),a.lineTo(13,-13),a.stroke(),a.strokeStyle=Cn,a.beginPath(),a.moveTo(-13,-13),a.lineTo(13,13),a.stroke()),a.restore(),m(ue.join==="loop"?Q("loopM"):Q("crossM"),u,d+28,"#7a5a48",12);let pe=s-20;a.font="800 12px Nunito, system-ui, sans-serif";let K=[[Zt,Q("legBlue")],[Cn,Q("legRed")],[ko,Q("legC")]],ee=u-125;K.forEach(([J,ce])=>{a.fillStyle=J,a.beginPath(),a.arc(ee,pe,6,0,Math.PI*2),a.fill(),m(ce,ee+11,pe,"#5a4638",12,"left"),ee+=22+a.measureText(ce).width+14}),window.__bbXWState={step:Re.step,kind:"link",link:v.i,view:"2d",ring:y}}function $s(i,e){let t=bi();Re.step=Math.max(0,Math.min(t.length-1,i)),de.S.cur.step=Re.step,de.saveCur(!1),jr(),Ki(),Ji(!1)}function yn(){de.S.timer&&de.S.timer.xw&&(de.S.timer.stop(),de.S.timer=null)}function j0(){if(de.S.timer){yn(),Ki();return}let i=bi();Re.step>=i.length-1&&(Re.step=0);let e=0,t=()=>{if(Re.step>=i.length-1){yn(),Ki();return}$s(Re.step+1),e=setTimeout(t,2600)};de.S.timer={xw:!0,stop(){clearTimeout(e)}},Ki(),e=setTimeout(t,1600)}function Vh(i){let e=de.S,t=de.viewer;yn(),e.tab=i,t.zoom=1,Xs(),i==="guide"?Ji(!0):(Re.view="3d",q0(),Hh(),t.tYaw=-.3,t.tPitch=.25),de.$("#panel").scrollTop=0}function q0(){de.$("#diagram").classList.add("hidden"),de.$("#glHost").style.visibility="visible"}function Nh(i){let e=de.S.cur;i(e.colors),de.saveCur(!0),js(),de.S.tab==="guide"?Ji(!1):de.viewer.recolor((t,n)=>Zi(e,In().sim.beads[n.id],In().sim))}function Up(i,e){let t=de.S;if(!Lt(t.cur))return!1;switch(i){case"xstart":return Vh("guide"),!0;case"xview":return yn(),de.stopReading(!1),Re.view=e.dataset.v,jr(),Ji(!0),!0;case"xhands":return yn(),t.settings.hands=t.settings.hands===!1,de.LS.set("bb.settings",t.settings),jr(),Ji(!1),!0;case"xprev":return yn(),de.stopReading(!1),$s(Re.step-1),!0;case"xnext":return yn(),de.stopReading(!1),$s(Re.step+1),!0;case"xplay":return de.stopReading(!1),j0(),!0;case"xcmode":return Nh(n=>{n.mode=e.dataset.m}),!0;case"xround":return Re.round=+e.dataset.i,js(),!0;case"xcolor":return Nh(n=>{n.mode==="rounds"?n.rounds[Re.round]=e.dataset.c:n.main=e.dataset.c}),!0;case"xpreset":{let n=Sp.find(r=>r.k===e.dataset.k);return Nh(r=>{r.mode=n.mode,r.main=n.main,n.rounds&&(r.rounds=n.rounds.slice())}),!0}case"xshare":return Y0(),!0;case"view":return de.viewer.view(e.dataset.v),!0}return!1}async function Y0(){let i=$0();if(window.BBAndroid)try{if(window.BBAndroid.shareText(i))return}catch{}try{if(navigator.share){await navigator.share({title:"Bead Burrow",text:i});return}}catch(e){if(e&&e.name==="AbortError")return}try{await navigator.clipboard.writeText(i)}catch{}de.toast(Q("copied"))}function Dp(){de.S.tab==="guide"&&Re.view==="2d"&&Lp()}var $h={};df($h,{engine:()=>kp,speak:()=>Wh,speaking:()=>tv,stop:()=>Fo,supported:()=>Gh,unlock:()=>Bo});var ht=typeof window<"u"?window:{},Ks=()=>ht.BBAndroid&&typeof ht.BBAndroid.ttsSpeak=="function",Js=()=>"speechSynthesis"in ht&&typeof ht.SpeechSynthesisUtterance<"u",Yr=0,Np=null,Ys=null,Ln=null,Ut=null,qs=null,Gh=()=>!!(qs||Ut&&(Ut.de&&Object.keys(Ut.de).length||Ut.en&&Object.keys(Ut.en).length))||Ks()||Js(),kp=()=>Ut&&(Ut.de||Ut.en)?"pack":Ks()?"android":Js()?"web":"none";ht.__bbTtsEnd=i=>{let e=Zs[i];delete Zs[i],e&&e()};var Zs={};function Op(){return Ut?Promise.resolve(Ut):qs||(qs=fetch("voice/index.json").then(i=>i.ok?i.json():null).then(i=>(Ut=i||{de:{},en:{}},Ut)).catch(()=>(Ut={de:{},en:{}},Ut)),qs)}Op();function K0(i,e){let t=Ut&&Ut[i.slice(0,2)];return t&&t[e]?"voice/"+t[e]:null}function J0(i){try{let e=ht.speechSynthesis.getVoices()||[],t=i.slice(0,2),n=r=>{let s=`${r.name||""} ${r.voiceURI||""}`,a=0;if(r.lang===i)a+=20;else if((r.lang||"").toLowerCase().startsWith(t))a+=10;else return-1;return/google|neural|natural|enhanced|premium|wavenet|studio|online/i.test(s)&&(a+=10),r.localService&&(a+=2),/microsoft|apple|samantha|anna|petra|hedda|katja|susan/i.test(s)&&(a+=3),a};return e.map(r=>[n(r),r]).filter(r=>r[0]>=0).sort((r,s)=>s[0]-r[0])[0]?.[1]||null}catch{return null}}function Bo(){try{Ln||(Ln=new Audio,Ln.preload="auto");let i=Ln;i.muted=!0;let e=i.play();e&&e.then&&e.then(()=>{try{i.pause()}catch{}i.muted=!1,i.currentTime=0}).catch(()=>{i.muted=!1})}catch{}}function Q0(i){return new Promise(e=>{let t=!1,n=Ln||new Audio;Ln=n,n.preload="auto",n.muted=!1;let r=()=>{if(!t){t=!0,clearTimeout(s);try{n.onended=n.onerror=n.onloadedmetadata=null,n.pause()}catch{}e()}};Ys=r;let s=setTimeout(r,3e4),a=()=>{isFinite(n.duration)&&n.duration>0&&(clearTimeout(s),s=setTimeout(r,n.duration*1e3+1e3))};n.onloadedmetadata=a,n.onended=r,n.onerror=r,n.src=i;let o=n.play();o&&o.then&&o.then(a).catch(()=>{})})}function ev(i,e,t){return new Promise(n=>{let r=!1,s=()=>{r||(r=!0,clearTimeout(a),n())};Ys=s;let a=setTimeout(s,1500+i.length*75/t);if(Ks()){let o="u"+Math.random().toString(36).slice(2);Zs[o]=s;try{ht.BBAndroid.ttsSpeak(i,e,t,o)}catch{s()}return}if(!Js()){s();return}try{let o=new ht.SpeechSynthesisUtterance(i);o.lang=e,o.rate=t,o.pitch=1;let l=J0(e);l&&(o.voice=l);let c=Date.now(),h=()=>{Date.now()-c<300?(clearTimeout(a),u=setTimeout(s,900+i.length*55/t)):s()},u=null;o.onend=h,o.onerror=d=>{d&&(d.error==="interrupted"||d.error==="canceled")?s():h()},ht.speechSynthesis.speak(o)}catch{s()}})}async function Wh(i,e,{rate:t=.9,onItem:n,onDone:r}={}){Fo();let s=++Yr;if(await Op(),s===Yr){ht.__bbTTS={speaking:!0,engine:kp(),lang:e,items:i.map(a=>a.text),at:-1,sources:[]};for(let a=0;a<i.length;a++){if(s!==Yr)return;ht.__bbTTS.at=a,n&&n(a);let o=K0(e,i[a].text);if(ht.__bbTTS.sources[a]=o?"pack":Ks()?"android":"web",o&&(ht.__bbTTS.engine="pack"),o?await Q0(o):await ev(i[a].text,e,t),s!==Yr)return;await new Promise(l=>{Np=setTimeout(l,260)})}s===Yr&&(ht.__bbTTS.speaking=!1,r&&r())}}function Fo(){Yr++,clearTimeout(Np),ht.__bbTTS&&(ht.__bbTTS.speaking=!1);try{Ln&&(Ln.pause(),Ln.src="",Ln=null)}catch{}try{Ks()&&ht.BBAndroid.ttsStop&&ht.BBAndroid.ttsStop()}catch{}try{Js()&&ht.speechSynthesis.cancel()}catch{}for(let i in Zs)delete Zs[i];if(Ys){let i=Ys;Ys=null,i()}}var tv=()=>!!(ht.__bbTTS&&ht.__bbTTS.speaking);try{Js()&&(ht.speechSynthesis.getVoices(),ht.speechSynthesis.onvoiceschanged=()=>ht.speechSynthesis.getVoices())}catch{}var De=i=>document.querySelector(i),it={get(i,e){try{let t=localStorage.getItem(i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{return localStorage.setItem(i,JSON.stringify(e)),!0}catch{return!1}},del(i){try{localStorage.removeItem(i)}catch{}}},S={settings:Object.assign({lang:"de",beadSize:"11",vision:"ovh",hands:!0,handStyle:"real",autoNext:!1},it.get("bb.settings",{})),designs:it.get("bb.designs",[]),cur:null,model:null,tab:"shape",focus:null,color:ze.butter,recent:it.get("bb.recent",[ze.butter,ze.apricot,ze.ink,ze.blush,ze.cream]),tapMode:"one",sym:!0,guide:{gi:0,row:0,view:"3d",play:"bead",stuffing:!1,limit:null},hist:[],mirror:null,timer:null};window.__bb=S;var z=(i,e)=>{let t=(Ro[S.settings.lang]||Ro.de)[i];if(t==null&&(t=Ro.en[i]??i),e)for(let n in e)t=t.split("{"+n+"}").join(e[n]);return t},St=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),gt=(i,e="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${e}>${i}</svg>`,tt={back:gt('<path d="M15 5l-7 7 7 7"/>'),gear:gt('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M4.2 7.5l2.1 1.2M17.7 15.3l2.1 1.2M4.2 16.5l2.1-1.2M17.7 8.7l2.1-1.2"/><circle cx="12" cy="12" r="7"/>'),shape:gt('<path class="fillme" d="M12 3.5c3.9 0 6.5 3.4 6.5 8.2 0 4.3-2.9 7.8-6.5 7.8s-6.5-3.5-6.5-7.8C5.5 6.9 8.1 3.5 12 3.5z"/><path d="M9.6 10.2h.01M14.4 10.2h.01M11 13.2l1 1 1-1"/>'),paint:gt('<path class="fillme" d="M12 3.5c-4.7 0-8.5 3.4-8.5 7.7 0 3.6 2.7 5.3 5 4.6 1.6-.5 2.6.9 2.2 2.4-.4 1.6.7 2.3 2 2.3 4.5 0 7.8-3.7 7.8-8.3 0-4.9-3.8-8.7-8.5-8.7z"/><circle cx="8.3" cy="10" r="1"/><circle cx="11.8" cy="7.6" r="1"/><circle cx="15.6" cy="9.4" r="1"/>'),guide:gt('<path class="fillme" d="M4 5.5c2.6-1.3 5.3-1.3 8 .6 2.7-1.9 5.4-1.9 8-.6v13c-2.6-1.3-5.3-1.3-8 .6-2.7-1.9-5.4-1.9-8-.6z"/><path d="M12 6.1v13"/>'),list:gt('<path class="fillme" d="M5 8.5h14l-1.3 10.2a1.8 1.8 0 0 1-1.8 1.6H8.1a1.8 1.8 0 0 1-1.8-1.6z"/><path d="M8.8 8.5l1.6-4M15.2 8.5l-1.6-4"/><circle cx="10" cy="13.5" r=".6"/><circle cx="14" cy="13.5" r=".6"/>'),undo:gt('<path d="M9 7L5 11l4 4"/><path d="M5 11h9a5 5 0 0 1 0 10h-2"/>'),reset:gt('<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/>'),prev:gt('<path d="M19 12H5M11 6l-6 6 6 6"/>'),next:gt('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.8v14.4c0 .8.9 1.3 1.6.8l10.8-7.2a1 1 0 0 0 0-1.6L8.6 4c-.7-.5-1.6 0-1.6.8z"/></svg>',stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>',trash:gt('<path d="M4.5 7h15M9.5 7V4.8h5V7M6.5 7l1 12.2a1.5 1.5 0 0 0 1.5 1.3h6a1.5 1.5 0 0 0 1.5-1.3l1-12.2M10 10.5v6.5M14 10.5v6.5"/>'),more:gt('<circle cx="5.5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18.5" cy="12" r="1"/>'),share:gt('<path d="M12 3v12M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12v6.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V12"/>'),speak:gt('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),hand:gt('<path d="M8 12.5V6.8a1.3 1.3 0 0 1 2.6 0v4.7M10.6 11V5.3a1.3 1.3 0 0 1 2.6 0V11M13.2 11V6.2a1.3 1.3 0 0 1 2.6 0v5.6M15.8 10.5V8.6a1.3 1.3 0 0 1 2.6 0v5.2c0 3.6-2.6 6.2-6.1 6.2-2.4 0-3.9-1-5.2-2.9l-2.3-3.4a1.3 1.3 0 0 1 2-1.6L8 13.6"/>'),camera:gt('<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1.4-2h6.2l1.4 2h2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="12.8" r="3.4"/>'),image:gt('<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5-8 8"/>'),film:gt('<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M10 9.5v5l4.2-2.5z"/>'),save:gt('<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19h14"/>'),cotton:gt('<path d="M7 17a4 4 0 0 1-.5-8A5 5 0 0 1 16 7.5a4 4 0 0 1 1 7.9"/><path d="M7 17h10"/>')},nv=`<svg viewBox="0 0 48 48" width="44" height="44"><defs><radialGradient id="bg1" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff6d6"/><stop offset="1" stop-color="#f2c75a"/></radialGradient></defs>
<rect x="1" y="1" width="46" height="46" rx="14" fill="#6e9a7c"/>${[[24,13],[17,17],[31,17],[14,24],[34,24],[17,31],[31,31],[24,35],[24,24],[20,24],[28,24],[24,20],[21,28],[27,28],[21,20],[27,20]].map(([i,e])=>`<circle cx="${i}" cy="${e}" r="4.1" fill="url(#bg1)" stroke="#d9a63b" stroke-width=".6"/>`).join("")}
<circle cx="20.5" cy="22" r="1.6" fill="#26222b"/><circle cx="27.5" cy="22" r="1.6" fill="#26222b"/><path d="M22.5 26.5l1.5 1.6 1.5-1.6z" fill="#f08c4a"/></svg>`;function ea(){it.set("bb.designs",S.designs)}function Kt(i=!0){let e=S.cur;if(!e)return;e.updated=Date.now();let t=S.designs.findIndex(n=>n.id===e.id);t<0?S.designs.unshift(e):S.designs[t]=e,ea(),it.set("bb.last",e.id),i&&(clearTimeout(Kt._t),Kt._t=setTimeout(()=>{if(S.cur===e&&(S.tab==="shape"||S.tab==="paint"))try{it.set("bb.thumb."+e.id,xe.snapshot(220))}catch{}},600))}function iv(i){return JSON.stringify({body:i.body,color:i.color,parts:i.parts,pieceColors:i.pieceColors,paint:i.paint})}function na(){S.hist.push(iv(S.cur)),S.hist.length>60&&S.hist.shift()}function Ht(i){let e=De("#toast");e.textContent=i,e.classList.add("show"),clearTimeout(Ht._t),Ht._t=setTimeout(()=>e.classList.remove("show"),1700)}function Mi(i,e){De("#sheetCard").innerHTML='<div class="grab"></div>'+i,De("#sheet").classList.remove("hidden"),e&&e(De("#sheetCard"))}function Un(){typeof ke<"u"&&ke.recording||De("#sheet").classList.add("hidden")}De("#sheet").addEventListener("click",i=>{i.target.id==="sheet"&&Un()});function Kh(i,e,t,n=!0,r=""){Mi(`<h2>${St(i)}</h2>${r?`<p class="sub">${St(r)}</p>`:""}<div class="stack"><button class="btn ${n?"danger":""}" id="cY">${St(e)}</button><button class="btn light" id="cN">${z("cancel")}</button></div>`,s=>{s.querySelector("#cY").onclick=()=>{Un(),t()},s.querySelector("#cN").onclick=Un})}var xe=new Ao(De("#glHost"));window.__v=xe;xe.onTap=(i,e)=>gv(i,e);function Jh(i){let e=[1e9,1e9,1e9],t=[-1e9,-1e9,-1e9];i.forEach(s=>s.beads.forEach(a=>{for(let o=0;o<3;o++)e[o]=Math.min(e[o],a.p[o]),t[o]=Math.max(t[o],a.p[o])}));let n=[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2],r=0;return i.forEach(s=>s.beads.forEach(a=>{r=Math.max(r,Math.hypot(a.p[0]-n[0],a.p[1]-n[1],a.p[2]-n[2]))})),{c:n,r:r+.6,minY:e[1]}}function Kr(i,e){let t=e.pieces.map(a=>({id:a.id,beads:a.world.flatMap((o,l)=>o.map((c,h)=>({p:c.p,n:c.n,t:c.t,r:l,j:h,color:Sn(i,a,l,h)})))})),n=Jh(t);xe.show(t,{center:n.c,radius:n.r,floorY:n.minY});let r=hn[i.body],s=[];for(let a=0;a<=32;a++){let o=a/32;s.push([Math.max(.01,r.r(o)-.5),r.H*o])}xe.setStuffing(s,!r.open,rv(ca(i,e.pieces[0]),.55),r.flat||1),Qh()}var rv=(i,e)=>{let t=parseInt(i.slice(1),16);return Math.round((t>>16)*e)<<16|Math.round((t>>8&255)*e)<<8|Math.round((t&255)*e)},sv=(i,e,t)=>{let n=parseInt(i.slice(1),16),r=parseInt(e.slice(1),16),s=a=>Math.round((n>>a&255)*(1-t)+(r>>a&255)*t);return"#"+(s(16)<<16|s(8)<<8|s(0)).toString(16).padStart(6,"0")},ta=i=>i.split(".")[0];function Qh(){xe.setGhost(i=>S.tab!=="guide"&&S.focus&&ta(i)!==S.focus),xe.stuff&&S.tab!=="guide"&&(xe.stuff.visible=!S.focus||S.focus==="body")}function Gp(){let i=S.cur,e=S.model;xe.recolor((t,n)=>{let r=e.pieces.find(s=>s.id===t);return Sn(i,r,n.r,n.j)})}function ia(i=!0){S.model=Bn(S.cur),S.mirror=null,S.tab==="guide"?sn():Kr(S.cur,S.model)}function av(i){let e=xe,t=e._w,n=e._h,r=e.yaw,s=e.pitch,a=e.zoom;e.renderer.setSize(300,300,!1),e.camera.aspect=1,e.camera.updateProjectionMatrix(),e._w=e._h=300,e.zoom=1;let o=S.focus;S.focus=null,Kr(i,Bn(i)),e.yaw=e.tYaw=-.42,e.pitch=e.tPitch=.16;let l=e.snapshot(220);return S.focus=o,e.yaw=e.tYaw=r,e.pitch=e.tPitch=s,e.zoom=a,e._w=e._h=null,e.resize(),l}function ov(i){let e="bb.xfig."+i+".v1",t=it.get(e,null);return t||(t=Pp(i),it.set(e,t)),t}function Bp(i){let e="bb.fig."+i+".v4",t=it.get(e,null);return t||(t=av(os(i)),it.set(e,t)),t}function lv(i){try{return new Date(i).toLocaleDateString(S.settings.lang==="de"?"de-DE":"en-GB",{day:"numeric",month:"short"})}catch{return""}}function Jr(){let i=De("#library"),e=S.designs,t=document.querySelector("link[rel=apple-touch-icon]"),n=t?`<img src="${t.href}" width="46" height="46" alt="" style="border-radius:13px;box-shadow:0 4px 10px -4px rgba(60,90,70,.6)">`:nv;i.innerHTML=`<div class="lib-head">${n}<div style="flex:1"><h1>Bead Burrow</h1><div class="tag">${z("tagline")}</div></div><button class="icon-btn" data-act="settings" aria-label="${z("settings")}">${tt.gear}</button></div>
  <div class="lib-body">
    <div class="h">${z("newFig")}</div>
    <div class="figs">${Pi.map(r=>`<button class="fig" data-act="new" data-fig="${r}"><img src="${Bp(r)}" alt="">${z("fig_"+r)}</button>`).join("")}</div>
    <button class="photo-cta" data-act="photo"><span class="ic">${tt.camera}</span><span><b>${z("fromPhoto")}</b><small>${z("fromPhotoSub")}</small></span></button>
    ${Tu.filter(r=>r!=="animal").map(r=>`<div class="h cat-h" style="margin-top:22px">${z("cat_"+r)}</div><div class="figs">${r==="xmas"?bp.map(s=>`<button class="fig xfig" data-act="xnew" data-fig="${s}"><img src="${ov(s)}" alt="">${Q("fig_"+s)}<small class="xtag">${Q("xTech")} \xB7 8 mm</small></button>`).join(""):""}${Object.keys(Tt).filter(s=>Tt[s].cat===r&&s!=="bauble").map(s=>`<button class="fig" data-act="new" data-fig="${s}"><img src="${Bp(s)}" alt="">${z("fig_"+s)}</button>`).join("")}</div>`).join("")}
    <div class="h" style="margin-top:22px">${z("mine")}</div>
    ${e.length?`<div class="designs">${e.map(r=>{let s=it.get("bb.thumb."+r.id,null);return`<div class="design" data-act="open" data-id="${r.id}">${s?`<img src="${s}" alt="">`:'<div class="ph"></div>'}<div class="meta"><b>${St(r.name)}</b><span>${Lt(r)?Q("fig_"+r.figure):z("fig_"+r.figure)} \xB7 ${lv(r.updated)}</span></div><button class="more" data-act="dmenu" data-id="${r.id}" aria-label="menu">${tt.more}</button><button class="trash" data-act="ddel" data-id="${r.id}" aria-label="${z("del")}">${tt.trash}</button></div>`}).join("")}</div>`:`<div class="empty">${z("empty")}</div>`}
    <div class="studio">Bead Burrow \xB7 Pixel Scallywag</div>
  </div>`}function ra(i){De("#library").classList.toggle("hidden",i!=="library"),De("#editor").classList.toggle("hidden",i!=="editor"),i==="library"&&(Mt(),tr(!1),Cp(),Nn(),Jr())}function Ho(i){let e=i,t=2;for(;S.designs.some(n=>n.name===e);)e=i+" "+t++;return e}function Qs(i){if(Lt(i)){Rp(i);return}S.cur=i,S.hist=[],S.focus=null,S.tab="shape",S.guide={gi:0,row:0,view:"3d",play:"bead",stuffing:!1,limit:null},ra("editor"),xe.resize(),xe.zoom=1,S.model=Bn(i),S.mirror=null,xe.yaw=xe.tYaw=-.3,xe.pitch=xe.tPitch=.14,Dn(),Kr(i,S.model),Kt(!0)}function Dn(){if(Lt(S.cur)){Xs();return}let i=S.cur;De("#btnBack").innerHTML=tt.back,De("#btnSettings2").innerHTML=tt.gear,De("#dName").textContent=i.name,De("#dSub").textContent=z("fig_"+i.figure)+" \xB7 "+al(S.model)+" "+z("beads"),De("#tabs").innerHTML=[["shape","tabShape"],["paint","tabPaint"],["guide","tabGuide"],["list","tabList"]].map(([e,t])=>`<button class="${S.tab===e?"on":""}" data-act="tab" data-tab="${e}">${tt[e==="list"?"list":e]}${z(t)}</button>`).join(""),Zn(),Qi()}function cv(){return`<div class="seg">${["front","side","back","top","bottom"].map(i=>`<button data-act="view" data-v="${i}">${z(i)}</button>`).join("")}</div>`}function Zn(){if(Lt(S.cur)){jr(),Nn();return}let i=De("#stageTop"),e=De("#stageBottom");if(De("#diagram").classList.toggle("hidden",!(S.tab==="guide"&&S.guide.view==="2d")),De("#glHost").style.visibility=S.tab==="guide"&&S.guide.view==="2d"?"hidden":"visible",S.tab==="guide"){let t=xn(),n=t.piece.woven.rows,r=S.guide.row;i.innerHTML=`<div class="badge"><span>${z("rowShort").toUpperCase()} ${r+1}</span><span>${n[r].count} ${z("beads").toUpperCase()}</span></div>
      <div class="seg"><button class="${S.guide.view==="3d"?"on":""}" data-act="gview" data-v="3d">3D</button><button class="${S.guide.view==="2d"?"on":""}" data-act="gview" data-v="2d">2D</button></div>`,e.innerHTML=S.guide.view==="3d"?`<div class="row">${t.piece.id==="body"?`<button class="pill ${S.guide.stuffing?"on":""}" data-act="stuff">${tt.cotton}${z("stuffing")}</button>`:""}<button class="pill ${S.settings.hands!==!1?"on":""}" data-act="hands">${tt.hand}${z("hands")}</button></div><span class="hint">${S.timer?"":z("drag")}</span>`:"<span></span>"}else i.innerHTML=cv(),e.innerHTML=`<span class="hint">${S.tab==="paint"?z("hintTap"):z("drag")}</span><div class="row"><button class="pill round" data-act="undo" aria-label="${z("undo")}" title="${z("undo")}" ${S.hist.length?"":'style="opacity:.45"'}>${tt.undo}</button><button class="pill round" data-act="reset" aria-label="${z("reset")}" title="${z("reset")}">${tt.reset}</button></div>`}function Fp(){let i=[];return S.model.pieces.forEach(e=>{let t=ta(e.id);i.includes(t)||i.push(t)}),`<div class="h">${z("focus")}</div><div class="wrap"><button class="chip ${S.focus?"":"on"}" data-act="focus" data-g="">${z("whole")}</button>${i.map(e=>`<button class="chip ${S.focus===e?"on":""}" data-act="focus" data-g="${e}">${z("p_"+e)}</button>`).join("")}</div>`}function hv(i,e){return z(i==="wings"&&e==="small"?"v_wings_small":"v_"+e)}function Qi(){if(Lt(S.cur)){js();return}let i=De("#panel"),e=S.cur;if(S.tab==="shape"){let t=Tt[e.figure]||Tt.chick,n=Ci.filter(r=>t.slots[r]&&t.slots[r].length>1);i.innerHTML=`${t.cat==="animal"?`<div class="card"><div class="h">${z("baseFig")}</div><div class="chips animals">${Pi.map(r=>`<button class="chip ${e.figure===r?"on":""}" data-act="animal" data-f="${r}">${z("fig_"+r)}</button>`).join("")}</div></div>`:""}
    ${t.bodies.length>1?`<div class="card"><div class="h">${z("bodyShape")}</div><div class="seg full">${t.bodies.map(r=>`<button class="${e.body===r?"on":""}" data-act="body" data-b="${r}">${z("body_"+r)}</button>`).join("")}</div></div>`:""}
    ${n.length?`<div class="card"><div class="h">${z("parts")}</div><div class="grid2">${n.map(r=>`<div class="field"><label>${z(t.labels&&t.labels[r]||"slot_"+r)}</label><div class="select"><select data-slot="${r}">${t.slots[r].map(s=>`<option value="${s}" ${e.parts[r]===s?"selected":""}>${hv(r,s)}</option>`).join("")}</select></div></div>`).join("")}</div></div>`:""}
    ${t.cat!=="animal"?`<div class="card tip">${z("tplTip_"+e.figure)}</div>`:""}
    <div class="card">${Fp()}</div>`,i.querySelectorAll("select[data-slot]").forEach(r=>r.onchange=()=>dv(r.dataset.slot,r.value))}else if(S.tab==="paint"){let t=un,n=uv(S.color);i.innerHTML=`<div class="card"><div class="h">${z("recent")}</div><div class="row" style="gap:10px;flex-wrap:wrap">${S.recent.slice(0,7).map(s=>`<button class="sw small ${s===S.color?"on":""}" style="background:${s}" data-act="color" data-c="${s}" aria-label="${s}"></button>`).join("")}<label class="sw small add" aria-label="custom">+<input type="color" id="customColor" value="${S.color}"></label></div>
      <div class="h" style="margin-top:14px">${z("palette")}</div><div class="swatches">${t.map(s=>`<button class="sw ${s[1]===S.color?"on":""}" style="background:${s[1]}" data-act="color" data-c="${s[1]}" aria-label="${s[2]}"></button>`).join("")}</div>
      <div class="now"><span class="sw" style="background:${S.color}"></span>${z("paintingWith")} ${St(n)}</div></div>
    <div class="card"><div class="h">${z("tapPaints")}</div><div class="seg full">${["one","row","part"].map(s=>`<button class="${S.tapMode===s?"on":""}" data-act="tapmode" data-m="${s}">${z(s)}</button>`).join("")}</div>
      <div class="switch">${z("sym")}<button class="tgl ${S.sym?"on":""}" data-act="sym" aria-label="${z("sym")}"></button></div></div>
    <div class="card">${Fp()}</div>`;let r=i.querySelector("#customColor");r.oninput=r.onchange=()=>{S.color=r.value.toLowerCase(),Wp(S.color),r._t&&clearTimeout(r._t),r._t=setTimeout(Qi,400)}}else S.tab==="guide"?Si():S.tab==="list"&&qp()}function uv(i){let e=un.find(t=>t[1]===i);return e?(S.settings.lang==="de"?e[3]:e[2])+" ("+e[0]+")":i.toUpperCase()}function Wo(i){let e=un.find(t=>t[1]===i);return e?[S.settings.lang==="de"?e[3]:e[2],e[0]]:[i.toUpperCase(),"\u2014"]}function Wp(i){S.recent=[i,...S.recent.filter(e=>e!==i)].slice(0,7),it.set("bb.recent",S.recent)}function dv(i,e){let t=S.cur;if(t.parts[i]===e)return;na();let n=S.model.pieces.filter(r=>r.slot===i).map(r=>r.id);for(let r of Object.keys(t.paint))n.includes(r.split("|")[0])&&delete t.paint[r];for(let r of n)delete t.pieceColors[r];t.parts[i]=e,S.focus&&!Bn(t).pieces.some(r=>ta(r.id)===S.focus)&&(S.focus=null),ia(),Kt(),Dn()}function pv(i){let e=S.cur;e.figure!==i&&(na(),Ru(e,i),S.focus=null,ia(),Kt(),Dn(),Ht(z("fig_"+i)))}function fv(i){let e=S.cur;if(e.body===i)return;na();for(let r of Object.keys(e.paint))r.startsWith("body|")&&delete e.paint[r];e.body=i;let t=Bn(e),n=Tt[e.figure];Object.assign(e.paint,as(e,t,n.face),ha(e,t,n.decor)),ia(),Kt(),Dn()}function mv(){if(S.mirror)return S.mirror;let i=[];S.model.pieces.forEach(s=>s.world.forEach((a,o)=>a.forEach((l,c)=>i.push({k:Vt(s.id,o,c),p:l.p}))));let e=1.2,t=new Map,n=(s,a,o)=>Math.floor(s/e)+","+Math.floor(a/e)+","+Math.floor(o/e);i.forEach(s=>{let a=n(...s.p);t.has(a)||t.set(a,[]),t.get(a).push(s)});let r=new Map;for(let s of i){let a=[-s.p[0],s.p[1],s.p[2]],o=null,l=1e9,c=Math.floor(a[0]/e),h=Math.floor(a[1]/e),u=Math.floor(a[2]/e);for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++)for(let f=-1;f<=1;f++){let g=t.get(c+d+","+(h+p)+","+(u+f));if(g)for(let m of g){let v=(m.p[0]-a[0])**2+(m.p[1]-a[1])**2+(m.p[2]-a[2])**2;v<l&&(l=v,o=m)}}o&&l<.5&&r.set(s.k,o.k)}return S.mirror=r}function gv(i,e){if(S.tab!=="paint"&&S.tab!=="shape"||Lt(S.cur))return;let t=xe.pick(i,e);if(!t)return;if(S.tab==="shape"){S.focus=S.focus===ta(t.id)?null:ta(t.id),Qh(),Qi();return}let n=S.cur,r=S.model,s=r.pieces.find(c=>c.id===t.id),{r:a,j:o}=t.bead,l=S.color;if(na(),S.tapMode==="part"){let c=[s.id];if(S.sym&&s.side&&c.push(s.baseId+"."+(s.side==="R"?"L":"R")),s.id==="body"){n.color=l,delete n.pieceColors.body;for(let h of Object.keys(n.paint))n.paint[h]===l&&delete n.paint[h]}for(let h of c){h!=="body"&&(n.pieceColors[h]=l);for(let u of Object.keys(n.paint))u.startsWith(h+"|")&&n.paint[u]===l&&delete n.paint[u]}}else{let c=S.tapMode==="row"?s.woven.rows[a].beads.map((h,u)=>Vt(s.id,a,u)):[Vt(s.id,a,o)];if(S.sym){let h=mv();c=[...new Set(c.concat(c.map(u=>h.get(u)).filter(Boolean)))]}for(let h of c){let[u]=h.split("|"),d=r.pieces.find(p=>p.id===u);ca(n,d)===l?delete n.paint[h]:n.paint[h]=l}}if(Wp(l),Gp(),Kt(),Zn(),navigator.vibrate)try{navigator.vibrate(8)}catch{}}function vv(){if(!S.hist.length)return;let i=JSON.parse(S.hist.pop()),e=S.cur,t=i.body!==e.body||JSON.stringify(i.parts)!==JSON.stringify(e.parts);Object.assign(e,i),t?ia():Gp(),Kt(),Dn()}function es(){return Eu(S.cur,S.model)}function xn(){let i=es();return S.guide.gi=Math.min(S.guide.gi,i.length-1),i[S.guide.gi]}function ts(){let i=sl(S.cur,S.model),e={};return i.forEach(([t],n)=>e[t]=String.fromCharCode(65+n%26)),e}function Qr(i){let e=z("p_"+i.label);return i.times===2?e+=" "+z("make2"):i.side&&(e+=" ("+z(i.side==="L"?"left":"right")+")"),e}function zp(i){return i.length<=6?i.join(", "):i.slice(0,5).join(", ")+" \u2026 "+i[i.length-1]+" ("+i.length+"\xD7)"}function eu(i,e){let t=i.piece,n=t.woven.rows,r=n[e],s=r.instr,a=ts(),o=[];e===0?o.push(z("i_start",{n:s.start})):s.d===0?o.push(z("i_same")):s.d>0&&s.inc.length===s.from?o.push(z("i_dbl")):s.d>0?o.push(z("i_inc",{p:zp(s.inc)})):o.push(z("i_skip",{p:zp(s.skip)}));let l=[],c=new Set;for(let u=0;u<e;u++)wn(S.cur,t,u).forEach(d=>c.add(d));let h=[...new Set(wn(S.cur,t,e))].filter(u=>!c.has(u));if((e>0||h.length>1)&&h.forEach(u=>l.push(z("n_color",{l:"<b>"+a[u]+"</b>"}))),t.id==="body"&&t.woven.closedEnd){let u=Math.max(...n.map(f=>f.count)),d=n.findIndex(f=>f.count===u),p=n.findIndex((f,g)=>g>d&&f.count<=u*.66);e===p&&l.push(z("n_stuff"))}return e===n.length-1&&l.push(t.id==="body"&&!t.woven.closedEnd?z("n_rim"):t.woven.closedEnd?z("n_close"):z("n_sew")),o.join(" ")+l.map(u=>`<span class="note">${u}</span>`).join("")}function yv(i,e){let t=wn(S.cur,i.piece,e),n=ts(),r=[];return t.forEach(s=>{r.length&&r[r.length-1][0]===s?r[r.length-1][1]++:r.push([s,1])}),r.map(([s,a])=>`<span><i style="background:${s}"></i>${n[s]} \xD7${a}</span>`).join("")}function Si(){let i=es(),e=xn(),t=e.piece.woven.rows,n=S.guide.row,r=!!S.timer,s=De("#panel").scrollTop;De("#panel").innerHTML=`<div class="pieces" style="margin-bottom:10px">${i.map((l,c)=>`<button class="chip ${c===S.guide.gi?"on":""}" data-act="gpiece" data-i="${c}">${St(Qr(l))} <small>${l.piece.woven.rows.length}</small></button>`).join("")}</div>
  <div class="card"><div class="h">${St(Qr(e))} \xB7 ${z("rowOf",{a:n+1,b:t.length})}</div>
    <div class="instr">${eu(e,n)}</div><div class="seq">${yv(e,n)}</div>
    ${tf(e,n).map(l=>l==="start"?`<button class="tech start3d" data-act="start3d"><span class="n3d"><b>${t[0].count}</b><small>${z("beads")}</small></span><span><b>${tt.hand}${z("start3d",{n:t[0].count})}</b><small>${z("start3dSub",{n:t[0].count})}</small></span></button>`:`<button class="tech" data-act="tech" data-k="${l}"><span class="thumb"><img src="clips/${l}.jpg" alt=""><em>${z("techExample")}</em></span><span><b>${tt.play}${z("techWatch")}</b><small>${z("tech_"+l)}</small></span></button>`).join("")}
    <div class="stepper" style="margin-top:14px"><button class="rbtn" data-act="rowprev" aria-label="prev">${tt.prev}</button><input type="range" id="rowRange" min="1" max="${t.length}" value="${n+1}"><span class="rnum">${n+1} / ${t.length}</span><button class="rbtn go" data-act="rownext" aria-label="next">${tt.next}</button></div>
    <div class="playrow"><div class="seg" style="flex:1;display:flex"><button style="flex:1" class="${S.guide.play==="bead"?"on":""}" data-act="pmode" data-m="bead">${z("beadByBead")}</button><button style="flex:1" class="${S.guide.play==="row"?"on":""}" data-act="pmode" data-m="row">${z("wholeRow")}</button></div>
    <button class="playbtn" data-act="play">${r?tt.stop+z("stop"):tt.play+z("play")}</button></div>
    ${Qp()}</div>
  <button class="btn light" data-act="video">${tt.film}${z("videoH")}</button>`;let a=De("#rowRange");a.oninput=()=>{Mt(!1),S.guide.row=+a.value-1,S.guide.limit=null,_n()};let o=De("#panel .pieces .chip.on");if(o){let l=o.parentElement;l.scrollLeft=Math.max(0,o.offsetLeft-(l.clientWidth-o.offsetWidth)/2)}De("#panel").scrollTop=s}function _n(){Zn(),Si(),sn(!0)}function $p(i,e,t){let n=i.piece,r=S.cur,s=[];return n.woven.rows.forEach((a,o)=>{o>e||a.beads.forEach((l,c)=>{o===e&&t!=null&&c>=t||s.push({p:l.p,n:l.n,t:l.t,r:o,j:c,color:o===e?Sn(r,n,o,c):sv(Sn(r,n,o,c),"#fbf4e8",.22),scale:o===e?1.02:.96})})}),s}function sn(i){let e=xn();if(!e)return;Nn(),Kn&&Kn.hide(),xe.margin!==1.14&&(xe.margin=1.14,xe._fit());let t=e.piece,n=S.guide.row,r=S.guide.limit;if(S.guide.view==="2d"){_v(e,n,r);return}let s=t.woven.rows.flatMap((c,h)=>c.beads.map(u=>({p:u.p}))),a=Jh([{beads:s}]);xe.show([{id:t.id,beads:$p(e,n,r)}],{center:a.c,radius:Math.max(a.r,3.6),floorY:a.minY,shadow:t.id==="body"}),xe.setGhost(()=>!1);let o=t.woven.rows[n],l=o.beads.slice(0,r??o.beads.length).map(c=>[c.p[0]+c.n[0]*.6,c.p[1]+c.n[1]*.6,c.p[2]+c.n[2]*.6]);if(l.length>1&&(r==null&&l.push(l[0]),xe.addLine(l)),t.id==="body"){let c=hn[S.cur.body],h=o.s,u=[];for(let d=0;d<=24;d++){let p=h*d/24;u.push([Math.max(.01,c.r(p)-.55),c.H*p])}u.push([.001,c.H*h]),xe.setStuffing(u,S.guide.stuffing&&!c.open,void 0,c.flat||1)}else xe.setStuffing(null,!1)}function _v(i,e,t){let n=De("#diagram"),r=Math.min(3,devicePixelRatio||1),s=n.clientWidth||360,a=n.clientHeight||360;n.width=s*r,n.height=a*r;let o=n.getContext("2d");o.setTransform(r,0,0,r,0,0),o.clearRect(0,0,s,a),Xp(o,s,a,i,e,t)}function Xp(i,e,t,n,r,s){i.clearRect(0,0,e,t);let a=n.piece.woven.rows,o=a.length,l=e/2,c=t/2+6,h=Math.min(e,t)/2-30,u=g=>o===1?h*.5:h*(.16+.84*g/(o-1)),d=o>1?u(1)-u(0):h*.3,p=(g,m)=>{let v=parseInt(g.slice(1),16),_=v>>16,y=v>>8&255,x=v&255;return _=Math.round(_*m),y=Math.round(y*m),x=Math.round(x*m),`rgb(${Math.min(255,_)},${Math.min(255,y)},${Math.min(255,x)})`};i.setLineDash([3,4]),i.strokeStyle="rgba(142,127,117,.35)",i.lineWidth=1;for(let g=r+1;g<o;g++)i.beginPath(),i.arc(l,c,u(g),0,Math.PI*2),i.stroke();i.setLineDash([]);let f=g=>g*Math.PI*2-Math.PI/2;i.strokeStyle="rgba(110,154,124,.22)",i.lineWidth=1;for(let g=0;g<r;g++)i.beginPath(),i.arc(l,c,u(g),0,Math.PI*2),i.stroke();for(let g=0;g<=r;g++){let m=a[g],v=u(g),_=m.count,y=g===r,x=Math.min(d*.86,2*Math.PI*v/_*.78),b=Math.min(d*.86,x*1.25),M=y&&s!=null?s:_,P=new Set(m.instr&&m.instr.inc?m.instr.inc:[]);for(let E=0;E<M;E++){let I=m.beads[E],D=f(I.u),H=l+Math.cos(D)*v,N=c+Math.sin(D)*v,G=Sn(S.cur,n.piece,g,E);i.save(),i.translate(H,N),i.rotate(D),i.globalAlpha=y?1:.82;let L=b,X=x,V=Math.min(L,X)*.35;i.beginPath(),i.roundRect?i.roundRect(-L/2,-X/2,L,X,V):i.rect(-L/2,-X/2,L,X),i.fillStyle=G,i.fill(),i.lineWidth=y?1.4:1,i.strokeStyle=y&&P.has(I.gap)?"#d6795a":p(G,.68),i.stroke(),i.fillStyle="rgba(255,255,255,.45)",i.beginPath(),i.ellipse(-L*.15,-X*.18,L*.18,X*.12,0,0,Math.PI*2),i.fill(),i.restore()}if(y){i.strokeStyle="#2f8f83",i.lineWidth=1.6,i.beginPath();let E=v+Math.min(d*.62,12);for(let N=0;N<M;N++){let G=f(m.beads[N].u),L=l+Math.cos(G)*E,X=c+Math.sin(G)*E;N?i.lineTo(L,X):i.moveTo(L,X)}M===_&&_>1&&i.closePath(),i.stroke();let I=f(m.beads[0].u),D=l+Math.cos(I)*E,H=c+Math.sin(I)*E;if(i.fillStyle="#2f8f83",i.beginPath(),i.arc(D,H,4.5,0,Math.PI*2),i.fill(),i.font="800 11px ui-rounded,-apple-system,system-ui,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#2f8f83",i.fillText("1",l+Math.cos(I)*(E+11),c+Math.sin(I)*(E+11)),M>1){let N=f(m.beads[Math.min(M-1,1)].u),G=l+Math.cos(N)*E,L=c+Math.sin(N)*E,X=Math.atan2(L-H,G-D);i.beginPath(),i.moveTo(G+Math.cos(X)*5,L+Math.sin(X)*5),i.lineTo(G+Math.cos(X+2.5)*6,L+Math.sin(X+2.5)*6),i.lineTo(G+Math.cos(X-2.5)*6,L+Math.sin(X-2.5)*6),i.closePath(),i.fill()}}}}function Mt(i=!0){if(S.reading&&!Mt._keepTTS&&tr(!1),Lt(S.cur)){yn();return}S.timer&&(S.timer.stop?S.timer.stop():clearInterval(S.timer),S.timer=null,S.guide.limit!=null&&(S.guide.limit=null),i&&S.tab==="guide"&&_n())}function zo(){if(S.timer){Mt();return}if(S.settings.hands!==!1&&S.guide.view==="3d"&&Xo()==="comic"){Dv();return}let i=xn(),e=i.piece.woven.rows;if(S.guide.play==="bead"){let t=e[S.guide.row].count;S.guide.limit=0,S.timer=setInterval(()=>{if(S.guide.limit++,S.guide.limit>=t){clearInterval(S.timer),S.timer=null,S.guide.limit=null,_n();return}sn(!0)},Math.max(110,Math.min(240,3200/t))),Si(),sn(!0)}else{let t=S.guide.row;S.guide.row=0,S.guide.limit=null,_n(),S.timer=setInterval(()=>{if(S.guide.row>=Math.max(t,1)||S.guide.row>=e.length-1){clearInterval(S.timer),S.timer=null,_n();return}S.guide.row++,Zn(),sn(!0);let n=De("#rowRange");n&&(n.value=S.guide.row+1);let r=De("#panel .rnum");r&&(r.textContent=S.guide.row+1+" / "+e.length)},420),t===0&&(S.guide.row=0),Si()}}var Vo={15:{mm:1.5,perG:250,label:"15/0"},11:{mm:2,perG:110,label:"11/0"},8:{mm:3,perG:38,label:"8/0"}};function jp(){let i=sl(S.cur,S.model),e=Vo[S.settings.beadSize]||Vo[11],t=S.model,n=i.reduce((a,[,o])=>a+o,0),r=(t.size[1]+1)*e.mm/10,s=(t.size[0]+1)*e.mm/10;return{L:i,bs:e,tot:n,hcm:r,wcm:s}}var qh=i=>i.toLocaleString(S.settings.lang==="de"?"de-DE":"en-GB",{maximumFractionDigits:1,minimumFractionDigits:1});function qp(){let{L:i,bs:e,tot:t,hcm:n,wcm:r}=jp(),s=ts(),a=es();De("#panel").innerHTML=`<div class="card"><div class="stats"><div class="stat"><b>${t}</b><span>${z("total")}</span></div><div class="stat"><b>${i.length}</b><span>${z("colors")}</span></div><div class="stat"><b>${qh(n)}</b><span>${z("size")} (cm)</span></div></div>
    <div class="h" style="margin-top:14px">${z("beadSize")}</div><div class="seg full">${Object.entries(Vo).map(([o,l])=>`<button class="${S.settings.beadSize===o?"on":""}" data-act="bsize" data-k="${o}">${l.label} \xB7 ${String(l.mm).replace(".",S.settings.lang==="de"?",":".")} mm</button>`).join("")}</div></div>
  <div class="card"><div class="h">${z("shopping")}</div><table class="tbl">${i.map(([o,l])=>{let[c,h]=Wo(o),u=Math.ceil(l*1.1);return`<tr><td style="width:34px"><span class="letter">${s[o]}</span></td><td style="width:34px"><span class="sw small" style="background:${o};display:block"></span></td><td><b>${St(c)}</b><div class="m">${h} \xB7 ${z("extra")}: ${u}</div></td><td class="n">${l}<div class="m">\u2248 ${Math.max(1,Math.ceil(u/e.perG))} ${z("grams")}</div></td></tr>`}).join("")}</table></div>
  <div class="card"><div class="h">${z("pieceList")}</div><table class="tbl">${a.map(o=>{let l=o.piece.woven.rows.reduce((c,h)=>c+h.count,0);return`<tr><td><b>${St(Qr(o))}</b><div class="m">${z("rowsN",{n:o.piece.woven.rows.length})}</div></td><td class="n">${l*o.times}</td></tr>`}).join("")}</table></div>
  <button class="btn" data-act="share">${tt.share}${z("share")}</button>`}async function xv(){let{L:i,bs:e,tot:t,hcm:n,wcm:r}=jp(),s=ts(),a=`Bead Burrow \u2013 ${S.cur.name}
${t} ${z("beads")} \xB7 ${e.label} \xB7 \u2248 ${qh(n)} \xD7 ${qh(r)} cm

`+i.map(([o,l])=>{let[c,h]=Wo(o);return`${s[o]}  ${c} (${h}): ${l}  (${z("extra")}: ${Math.ceil(l*1.1)})`}).join(`
`);if(window.BBAndroid)try{if(window.BBAndroid.shareText(a))return}catch{}try{if(navigator.share){await navigator.share({title:"Bead Burrow",text:a});return}}catch(o){if(o&&o.name==="AbortError")return}try{await navigator.clipboard.writeText(a),Ht(z("copied"))}catch{Ht(z("copied"))}}function Zr(){let i=S.settings;Mi(`<h2>${z("settings")}</h2><div class="card"><div class="h">${z("language")}</div><div class="seg full"><button class="${i.lang==="de"?"on":""}" data-lang="de">Deutsch</button><button class="${i.lang==="en"?"on":""}" data-lang="en">English</button></div>
    <div class="h" style="margin-top:14px">${z("beadSize")}</div><div class="seg full">${Object.entries(Vo).map(([e,t])=>`<button class="${i.beadSize===e?"on":""}" data-bs="${e}">${t.label}</button>`).join("")}</div>
    <div class="h" style="margin-top:14px">${z("handStyle")}</div><div class="seg full" id="hsSeg">${["real","comic"].map(e=>`<button class="${(i.handStyle||"real")===e?"on":""}" data-hs="${e}">${z(e==="real"?"hsReal":"hsComic")}</button>`).join("")}</div><div class="note-s" style="margin-top:6px">${z("hsNote")}</div></div>
    ${wv()}
    <div class="stack"><button class="btn danger" id="delAll">${z("deleteAll")}</button></div>
    <p class="studio" style="margin-top:16px">${z("about")}</p><p class="studio">${z("voiceCredit")}</p>`,e=>{e.querySelectorAll("[data-lang]").forEach(t=>t.onclick=()=>{i.lang=t.dataset.lang,it.set("bb.settings",i),document.documentElement.lang=i.lang,Xh(),Zr()}),e.querySelectorAll("[data-hs]").forEach(t=>t.onclick=()=>{Mt(!1),i.handStyle=t.dataset.hs,it.set("bb.settings",i),Kn&&Kn.hide(),Xh(),Nn(),Zr()}),e.querySelectorAll("[data-bs]").forEach(t=>t.onclick=()=>{i.beadSize=t.dataset.bs,it.set("bb.settings",i),Xh(),Zr()}),Tv(e),e.querySelector("#delAll").onclick=()=>Kh(z("deleteAllQ"),z("del"),()=>{S.designs.forEach(t=>it.del("bb.thumb."+t.id)),S.designs=[],ea(),S.cur=null,ra("library")})})}function Xh(){if(!De("#editor").classList.contains("hidden")&&S.cur&&Lt(S.cur)){Xs(),S.tab==="guide"&&Ji(!0);return}!De("#editor").classList.contains("hidden")&&S.cur?(Dn(),S.tab==="guide"&&sn(!0)):Jr()}function bv(i){let e=S.designs.find(t=>t.id===i);e&&Mi(`<h2>${St(e.name)}</h2><div class="stack"><input type="text" id="nm" value="${St(e.name)}" maxlength="40" aria-label="${z("name")}"><button class="btn" id="mSave">${z("rename")}</button><button class="btn light" id="mOpen">${z("open")}</button><button class="btn light" id="mDup">${z("duplicate")}</button><button class="btn danger" id="mDel">${z("del")}</button></div>`,t=>{t.querySelector("#mSave").onclick=()=>{let n=t.querySelector("#nm").value.trim();n&&(e.name=n,ea()),Un(),Jr()},t.querySelector("#mOpen").onclick=()=>{Un(),Qs(e)},t.querySelector("#mDup").onclick=()=>{let n=JSON.parse(JSON.stringify(e));n.id="d"+Date.now().toString(36),n.name=Ho(z("copyOf",{n:e.name})),n.updated=Date.now(),S.designs.unshift(n),ea();let r=it.get("bb.thumb."+e.id,null);r&&it.set("bb.thumb."+n.id,r),Un(),Jr()},t.querySelector("#mDel").onclick=()=>Yp(i)})}function Yp(i){let e=S.designs.find(t=>t.id===i);e&&Kh(z("delQ",{n:e.name}),z("del"),()=>{S.designs=S.designs.filter(t=>t.id!==i),it.del("bb.thumb."+i),ea(),Jr(),Ht(z("deleted"))},!0,z("delSub"))}function Mv(){let i=S.cur;Mi(`<h2>${z("rename")}</h2><div class="stack"><input type="text" id="nm" value="${St(i.name)}" maxlength="40"><button class="btn" id="ok">${z("save")}</button></div>`,e=>{let t=e.querySelector("#nm");setTimeout(()=>t.focus(),200),e.querySelector("#ok").onclick=()=>{let n=t.value.trim();n&&(i.name=n,Kt(!1),Dn()),Un()}})}document.addEventListener("click",i=>{let e=i.target.closest("[data-act]");if(!e)return;let t=e.dataset.act;if(t==="tab"&&Lt(S.cur)&&!De("#editor").classList.contains("hidden")){tr(!1),Vh(e.dataset.tab),Nn();return}if(!(!De("#editor").classList.contains("hidden")&&Up(t,e))){if(t==="more"||t==="dmenu"){i.stopPropagation(),bv(e.dataset.id);return}switch(t){case"settings":Zr();break;case"xnew":{let n=e.dataset.fig;Qs(Bh(n,Ho(Q("fig_"+n))));break}case"new":{let n=e.dataset.fig;Qs(os(n,Ho(z("fig_"+n))));break}case"animal":{pv(e.dataset.f);break}case"ddel":{Yp(e.dataset.id);break}case"open":{let n=S.designs.find(r=>r.id===e.dataset.id);n&&Qs(n);break}case"tab":{Mt(!1),tr(!1);let n=S.tab;S.tab=e.dataset.tab,xe.zoom=1,S.tab==="guide"?(S.guide.limit=null,xe.yaw=xe.tYaw=-.25,xe.pitch=xe.tPitch=.45,Dn(),sn()):(n==="guide"&&(xe.yaw=xe.tYaw=-.3,xe.pitch=xe.tPitch=.14),Dn(),Kr(S.cur,S.model)),De("#panel").scrollTop=0;break}case"view":xe.view(e.dataset.v);break;case"undo":vv();break;case"reset":Kh(z("resetQ"),z("resetYes"),()=>{na();let n=os(S.cur.figure);Object.assign(S.cur,{body:n.body,color:n.color,parts:n.parts,pieceColors:{},paint:n.paint}),S.focus=null,ia(),xe.resetView(),Kt(),Dn()});break;case"body":fv(e.dataset.b);break;case"focus":S.focus=e.dataset.g||null,Qh(),Qi();break;case"color":S.color=e.dataset.c,Qi();break;case"tapmode":S.tapMode=e.dataset.m,Qi();break;case"sym":S.sym=!S.sym,Qi();break;case"gpiece":Mt(!1),S.guide.gi=+e.dataset.i,S.guide.row=0,S.guide.limit=null,_n();break;case"rowprev":Mt(!1),S.guide.row=Math.max(0,S.guide.row-1),S.guide.limit=null,_n();break;case"rownext":{Mt(!1);let n=xn().piece.woven.rows.length;S.guide.row<n-1?S.guide.row++:S.guide.gi<es().length-1&&(S.guide.gi++,S.guide.row=0),S.guide.limit=null,_n();break}case"pmode":Mt(!1),S.guide.play=e.dataset.m,Si();break;case"play":zo();break;case"read":S.reading?tr():Ov();break;case"realsize":S.realSize=S.realSize==="open"||S.realSize==="min"?"dock":"open",Nn();break;case"realmin":S.realSize="min",Nn();break;case"autonext":S.settings.autoNext=!S.settings.autoNext,it.set("bb.settings",S.settings),e.classList.toggle("on",S.settings.autoNext);break;case"hands":{let n=!!S.timer;Mt(!1),S.settings.hands=S.settings.hands===!1,it.set("bb.settings",S.settings),_n(),n&&zo();break}case"tech":Fv(e.dataset.k);break;case"start3d":{Mt(!1),S.guide.row=0,S.guide.limit=null,S.guide.view="3d",S.guide.play="bead",S.settings.hands===!1&&(S.settings.hands=!0,it.set("bb.settings",S.settings)),Zn(),_n(),zo();break}case"gview":Mt(!1),S.guide.view=e.dataset.v,Zn(),sn();break;case"stuff":S.guide.stuffing=!S.guide.stuffing,Zn(),sn(!0);break;case"bsize":S.settings.beadSize=e.dataset.k,it.set("bb.settings",S.settings),qp();break;case"share":xv();break;case"photo":Ev();break;case"video":Mt(!1),Iv();break}}});De("#btnBack").onclick=()=>{S.cur&&Kt(!1),ra("library")};De("#btnSettings2").onclick=Zr;De("#dName").onclick=Mv;window.addEventListener("resize",()=>{if(Lt(S.cur)){Dp();return}S.tab==="guide"&&S.guide.view==="2d"&&S.cur&&sn()});xp({S,viewer:xe,t:z,esc:St,$:De,ICON:tt,LS:it,saveCur:Kt,toast:Ht,showScreen:ra,getHands:()=>$o(),hands:()=>Kn,syncReal:()=>Nn(),handStyle:()=>Xo(),readRowHTML:()=>Qp(),TTS:$h,ttsLang:()=>Jp(),stopReading:i=>tr(i)});document.documentElement.lang=S.settings.lang;Jr();!window.BBAndroid&&"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));window.__bbReady=!0;window.__bbBeadAt=(i,e)=>{let t=S.model.pieces[0],n=la(S.cur.body,i,e),r=null,s=1e9;return t.world.forEach(a=>a.forEach(o=>{let l=(o.p[0]-n[0])**2+(o.p[1]-n[1])**2+(o.p[2]-n[2])**2;l<s&&(s=l,r=o)})),xe.screenOf(r.p)};function Sv(i){if(window.BBAndroid&&window.BBAndroid.openUrl){window.BBAndroid.openUrl(i);return}window.open(i,"_blank","noopener")}document.addEventListener("click",i=>{let e=i.target.closest("[data-ext]");e&&(i.preventDefault(),Sv(e.dataset.ext))});window.__back=()=>De("#sheet").classList.contains("hidden")?De("#editor").classList.contains("hidden")?!1:(S.cur&&Kt(!1),ra("library"),!0):(ke.recording||Un(),!0);var ge={canvas:null,colors:[],spec:null,status:"",busy:!1,figure:"chick",preview:null},tu=i=>it.get("bb.key."+i,"");function wv(){let i=S.settings.vision||"ovh",e=Hs[i];return`<div class="card"><div class="h">${z("vision")}</div><div class="seg full">${["ovh","gemini","openrouter","off"].map(t=>`<button class="${i===t?"on":""}" data-vis="${t}">${t==="off"?z("vOff"):Hs[t].label.replace(" (EU)","")}</button>`).join("")}</div>
    ${i==="ovh"?`<p class="note-s">${z("ovhHint")}</p>`:""}
    ${e&&e.key?`<div class="field" style="margin-top:12px"><label>${z("apiKey")} \xB7 ${e.label}</label><input type="password" id="apiKey" autocomplete="off" autocapitalize="off" spellcheck="false" value="${St(tu(i))}" placeholder="\u2026"></div>
      <p class="note-s">${z("keyHint",{h:e.host})} <a href="#" data-ext="${e.keyUrl}">${z("getKey")}</a></p>`:""}</div>`}function Tv(i){i.querySelectorAll("[data-vis]").forEach(t=>t.onclick=()=>{S.settings.vision=t.dataset.vis,it.set("bb.settings",S.settings),Zr()});let e=i.querySelector("#apiKey");e&&(e.onchange=()=>{it.set("bb.key."+S.settings.vision,e.value.trim()),Ht(z("keySaved"))})}function Ev(){Object.assign(ge,{canvas:null,colors:[],spec:null,status:"",busy:!1,figure:"dog",preview:null,roles:{},edited:{},editRole:null}),er()}function Zp(){let i=Eh(ge.figure,ge.colors).colors,e=ge.spec&&ge.spec.figure===ge.figure||ge.spec?ge.spec.colors:null,t={};for(let n of Io)t[n]=e&&e[n]!==void 0&&(e[n]||n==="belly")?e[n]:i[n]||null;t.body||(t.body=ze.butter),!["chick","owl"].includes(ge.figure)&&t.beak&&Fs(t.beak)&&ge.edited.beak===void 0&&(t.beak=e&&e.face||t.belly||i.beak||t.body),(!t.eyes||t.eyes===t.body)&&(t.eyes=Fs(t.body)?ze.snow:ze.ink);for(let n of Object.keys(ge.edited))t[n]=ge.edited[n];return ge.roles=t,t}function Av(){let i=Zp(),e=[...new Set(ge.colors.map(t=>t.bead))];return`<div class="card roles" style="margin-top:12px"><div class="h">${z("fixColors")}</div>
    ${Io.map(t=>`<div class="role"><span>${z("role_"+t)}</span><button class="sw small ${i[t]?"":"none"} ${ge.editRole===t?"on":""}" style="${i[t]?"background:"+i[t]:""}" data-role="${t}" aria-label="${z("role_"+t)}">${i[t]?"":"\u2013"}</button>${ge.edited[t]!==void 0?`<small>${z("changed")}</small>`:""}</div>
      ${ge.editRole===t?`<div class="rolepick">${e.map(n=>`<button class="sw small" style="background:${n}" data-rc="${n}" aria-label="${n}"></button>`).join("")}<i></i>${un.map(n=>`<button class="sw small" style="background:${n[1]}" data-rc="${n[1]}" aria-label="${n[2]}"></button>`).join("")}${t!=="body"&&t!=="eyes"?'<button class="sw small none" data-rc="" aria-label="none">\u2013</button>':""}</div>`:""}`).join("")}
  </div>`}function er(){let i=S.settings.vision||"ovh",e=Hs[i],t=!e||!e.key||!!tu(i),n=s=>z("fig_"+s),r="";ge.canvas&&(i==="off"?r=`<p class="note-s">${z("aiOff")}</p>`:t?r=`<button class="btn" id="aiGo" ${ge.busy?'disabled style="opacity:.6"':""}>${ge.busy?'<span class="spin"></span>'+z("aiBusy"):z("aiDetect")}</button><p class="note-s">${z("aiSends",{h:e.label})}</p>`:r=`<p class="note-s">${z("aiNoKey",{h:e.label})}</p><button class="btn light" data-act="settings">${tt.gear}${z("settings")}</button>`),Mi(`<h2>${z("fromPhoto")}</h2>
    <div class="grid2"><label class="btn light pick">${tt.camera}${z("camera")}<input type="file" accept="image/*" capture="environment" id="phCam"></label><label class="btn light pick">${tt.image}${z("gallery")}<input type="file" accept="image/*" id="phGal"></label></div>
    ${ge.canvas?`<div class="card" style="margin-top:12px"><div class="photo-row"><img class="photo-prev" src="${ge.preview}" alt=""><div style="flex:1;min-width:0"><div class="h">${z("photoColors")}</div>
      <div class="wrap">${ge.colors.map(s=>`<span class="pc"><i style="background:${s.bead}"></i>${St(Wo(s.bead)[0])}</span>`).join("")}</div></div></div></div>
      <div class="stack">${r}</div>
      ${ge.status?`<p class="status ${ge.spec?"ok":""}">${ge.status}</p>`:""}
      <div class="card" style="margin-top:12px"><div class="h">${ge.spec?z("pickFigAI"):z("pickFig")}</div><div class="chips animals">${Pi.map(s=>`<button class="chip ${ge.figure===s?"on":""}" data-pf="${s}">${n(s)}</button>`).join("")}</div>
      <p class="note-s">${z("nearest")}</p></div>
      ${Av()}
      <button class="btn" id="phCreate">${z("createFig")}</button>`:""}`,s=>{for(let l of["#phCam","#phGal"])s.querySelector(l).onchange=async c=>{let h=c.target.files&&c.target.files[0];h&&await Rv(h)};s.querySelectorAll("[data-pf]").forEach(l=>l.onclick=()=>{ge.figure=l.dataset.pf,er()}),s.querySelectorAll("[data-role]").forEach(l=>l.onclick=()=>{ge.editRole=ge.editRole===l.dataset.role?null:l.dataset.role,er()}),s.querySelectorAll("[data-rc]").forEach(l=>l.onclick=()=>{ge.edited[ge.editRole]=l.dataset.rc||null,ge.editRole=null,er()});let a=s.querySelector("#aiGo");a&&(a.onclick=Cv);let o=s.querySelector("#phCreate");o&&(o.onclick=Pv)})}async function Rv(i){try{ge.canvas=await hp(i,720),ge.colors=up(ge.canvas),ge.spec=null,ge.status="",ge.edited={},ge.editRole=null;let e=document.createElement("canvas"),t=200/Math.max(ge.canvas.width,ge.canvas.height);e.width=Math.round(ge.canvas.width*t),e.height=Math.round(ge.canvas.height*t),e.getContext("2d").drawImage(ge.canvas,0,0,e.width,e.height),ge.preview=e.toDataURL("image/jpeg",.8)}catch{ge.status="Foto?"}er()}async function Cv(){if(ge.busy||!ge.canvas)return;ge.busy=!0,ge.status="",er();let i=S.settings.vision||"ovh";try{let e=new AbortController,t=setTimeout(()=>e.abort(),45e3),n=await dp(i,tu(i),ge.canvas,e.signal);clearTimeout(t),ge.spec=n,ge.figure=n.figure,ge.status=z("aiFound",{n:St((S.settings.lang==="de"?n.name_de:n.name)||n.name||"?"),f:z("fig_"+n.figure)})}catch(e){ge.spec=null,ge.status=z("aiFail",{e:St(String(e&&e.message||e).slice(0,80))})}ge.busy=!1,er()}function Pv(){let i;ge.spec?(i={...ge.spec,colors:{...ge.spec.colors}},i.figure!==ge.figure&&(i.figure=ge.figure,i.parts=null,i.body=null)):i=Eh(ge.figure,ge.colors);let e=Zp();for(let r of Io)i.colors[r]=e[r];e.beak&&!i.colors.feet&&ge.figure!=="chick"&&ge.figure!=="owl"&&(i.colors.feet=e.beak),ge.edited.belly!==void 0&&(i.colors.face=null);let t=ge.spec?(S.settings.lang==="de"?ge.spec.name_de:ge.spec.name)||ge.spec.name:"",n=Au(i,Ho(t?t.charAt(0).toUpperCase()+t.slice(1):z("photoFig")));Un(),Qs(n),Ht(z("nearest").split(".")[0])}var ke={hands:!0,intro:!1,view:"both",flow:"bead",speed:"fast",scope:"piece",recording:!1,cancel:!1,result:null,url:null,prog:0};function Yh(){let i=es();return ke.scope==="all"?i:[xn()]}function Go(){let i=Ch(),e=Ph(Yh(),ke.flow,ke.speed,{hands:ke.hands&&ke.view!=="2d",colorsOf:(r,s)=>wn(S.cur,r.piece,s),clip:ke.intro?{ms:7e3}:null}),t=Math.round(e.total/1e3),n=(r,s)=>`<div class="seg full">${s.map(([a,o])=>`<button class="${ke[r]===a?"on":""}" data-vk="${r}" data-vv="${a}">${o}</button>`).join("")}</div>`;if(ke.recording){Mi(`<h2>${z("videoH")}</h2><div class="card"><p class="instr">${z("recording",{p:Math.round(ke.prog*100)})}</p><div class="bar"><i style="width:${ke.prog*100}%"></i></div></div><button class="btn light" id="vCancel">${z("cancel")}</button>`,r=>r.querySelector("#vCancel").onclick=()=>{ke.cancel=!0});return}Mi(`<h2>${z("videoH")}</h2>
    ${i===null?`<p class="status">${z("noVideo")}</p>`:""}
    ${ke.url?`<video class="vprev" src="${ke.url}" controls playsinline loop></video><p class="note-s">${z("ready",{s:Math.round(ke.result.seconds)})} \xB7 ${ke.result.ext.toUpperCase()} \xB7 ${(ke.result.blob.size/1048576).toFixed(1)} MB</p>
      <div class="grid2" style="margin-bottom:12px"><button class="btn" id="vShare">${tt.share}${z("shareVideo")}</button><button class="btn light" id="vSave">${tt.save}${z("saveVideo")}</button></div>`:""}
    <div class="card"><div class="h">${z("vView")}</div>${n("view",[["3d","3D"],["both","3D + 2D"],["2d","2D"]])}
      <div class="h" style="margin-top:12px">${z("vFlow")}</div>${n("flow",[["bead",z("beadByBead")],["row",z("wholeRow")]])}
      <div class="h" style="margin-top:12px">${z("vSpeed")}</div>${n("speed",[["slow",z("slow")],["normal",z("normal")],["fast",z("fast")]])}
      <div class="h" style="margin-top:12px">${z("vScope")}</div>${n("scope",[["piece",St(Qr(xn()))],["all",z("allPieces")]])}
      <div class="h" style="margin-top:12px">${z("hands")}</div>${n("hands",[[!0,z("vOn")],[!1,z("vOff")]])}
      <p class="note-s">${z("length",{s:t})}${t>90?" \xB7 "+z("tooLong"):""}</p></div>
    <button class="btn" id="vGo" ${i===null?'disabled style="opacity:.5"':""}>${tt.film}${z("makeVideo")}</button>`,r=>{r.querySelectorAll("[data-vk]").forEach(l=>l.onclick=()=>{let c=l.dataset.vv;ke[l.dataset.vk]=c==="true"?!0:c==="false"?!1:c,Go()});let s=r.querySelector("#vGo");s&&i!==null&&(s.onclick=Lv);let a=r.querySelector("#vShare");a&&(a.onclick=()=>Hp("share"));let o=r.querySelector("#vSave");o&&(o.onclick=()=>Hp("save"))})}function Iv(){Go()}async function Lv(){ke.url&&(URL.revokeObjectURL(ke.url),ke.url=null,ke.result=null),ke.recording=!0,ke.cancel=!1,ke.prog=0,Go();let i=S.cur,e=ts(),t=a=>a.replace(/<span class="note">/g," ").replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/\s+/g," ").trim(),n=0,r=null,s=null;if(ke.hands&&Xo()==="real"&&ke.view!=="2d"){s={videos:{},keyOf:(o,l)=>Zh(o,l),badge:z("exTech"),cap:o=>z("rc_"+o)};let a=[...new Set(Yh().flatMap(o=>o.piece.woven.rows.map((l,c)=>Zh(o,c))))];for(let o of a)try{s.videos[o]=await Bv(o)}catch{}}ke.intro;try{let a=await yp({viewer:xe,list:Yh(),mode:ke.flow,speed:ke.speed,view:ke.view,title:i.name,subtitle:`${z("fig_"+i.figure)} \xB7 ${al(S.model)} ${z("beads")}`,labels:{row:z("rowShort"),beads:z("beads"),made:z("madeWith"),intro:z("introV")},pieceName:Qr,instrText:(o,l)=>t(eu(o,l)),seq:(o,l)=>{let c=wn(i,o.piece,l),h=[];return c.forEach(u=>{h.length&&h[h.length-1][0]===u?h[h.length-1][2]++:h.push([u,e[u],1])}),h},showFull:()=>{S.focus=null,Kr(i,S.model)},showRow:(o,l,c)=>Kp(o,l,c,!1),hands:ke.hands&&!s?$o():null,real:s,colorsOf:(o,l)=>wn(i,o.piece,l),clip:r,drawDiagram:(o,l,c,h,u,d)=>Xp(o,l,c,h,u,d),onProgress:o=>{if(ke.prog=o,o-n>.02){n=o;let l=document.querySelector("#sheetCard .bar i"),c=document.querySelector("#sheetCard .instr");l&&(l.style.width=o*100+"%"),c&&(c.textContent=z("recording",{p:Math.round(o*100)}))}},cancelled:()=>ke.cancel});ke.result=a,a&&(ke.url=URL.createObjectURL(a.blob))}catch(a){Ht(z("noVideo")),console.error(a)}ke.recording=!1,S.tab==="guide"?sn():Kr(S.cur,S.model),Go()}function Uv(i,e=393216){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let s=String(r.result).split(",")[1]||"",a=[];for(let o=0;o<s.length;o+=e)a.push(s.slice(o,o+e));t(a)},r.onerror=n,r.readAsDataURL(i)})}async function Hp(i){let e=ke.result;if(!e)return;let t=`BeadBurrow-${(S.cur.name||"figur").replace(/[^\w\-äöüÄÖÜß]+/g,"_")}.${e.ext}`;if(window.BBAndroid&&window.BBAndroid.fileBegin){try{window.BBAndroid.fileBegin(t,e.type);for(let a of await Uv(e.blob))window.BBAndroid.fileChunk(a);let s=window.BBAndroid.fileEnd(i);i==="save"&&Ht(s==="ok"?z("savedDl"):"Fehler")}catch{Ht("Fehler")}return}let n=new File([e.blob],t,{type:e.type});if(i==="share"&&navigator.canShare&&navigator.canShare({files:[n]}))try{await navigator.share({files:[n],title:"Bead Burrow"});return}catch(s){if(s&&s.name==="AbortError")return}let r=document.createElement("a");r.href=ke.url,r.download=t,document.body.appendChild(r),r.click(),r.remove(),Ht(z("videoSaved"))}window.__bbVS=ke;window.__bbPS=ge;var Kn=null;function $o(){return Kn||(Kn=new Uo(xe)),Kn}function Kp(i,e,t,n){let r=i.piece,s=r.woven.rows.flatMap(f=>f.beads.map(g=>({p:g.p}))),a=Jh([{beads:s}]),o=i.piece.woven.rows[e].beads,l=o.reduce((f,g)=>f+g.p[1],0)/o.length,c=Math.max(...o.map(f=>Math.hypot(f.p[0]-a.c[0],f.p[2]-a.c[2])))+.5,h=Math.max(a.r,3.6);t&&(h=Math.min(h,Math.max(4.2,c*1.45+1.8)),a.c=[a.c[0]+h*.18,l-h*.12,a.c[2]]),xe.show([{id:r.id,beads:$p(i,e,null)}],{center:a.c,radius:h,floorY:a.minY,shadow:r.id==="body"}),xe.setGhost(()=>!1);let u=r.woven.rows[e];if(n&&r.id==="body"){let f=hn[S.cur.body],g=u.s,m=[];for(let v=0;v<=24;v++){let _=g*v/24;m.push([Math.max(.01,f.r(_)-.55),f.H*_])}m.push([.001,f.H*g]),xe.setStuffing(m,!f.open,void 0,f.flat||1)}else xe.setStuffing(null,!1);if(!t){let f=u.beads.map(g=>[g.p[0]+g.n[0]*.6,g.p[1]+g.n[1]*.6,g.p[2]+g.n[2]*.6]);f.push(f[0]),xe.addLine(f)}let d=0;for(let f=0;f<e;f++)d+=r.woven.rows[f].count;t&&$o().setRow(u.beads,wn(S.cur,r,e),{c:a.c,r:h,minY:a.minY,ringR:c,rowY:l-a.c[1],cx:-h*.18},e>0?r.woven.rows[e-1].beads[r.woven.rows[e-1].beads.length-1]:null);let p=f=>{let g=u.beads[Math.max(0,Math.min(u.beads.length-1,f))].p,m=g[0]-a.c[0],v=g[2]-a.c[2];return Math.hypot(m,v)<.3?xe.yaw:.32-Math.atan2(m,v)};return{id:r.id,base:d,n:u.count,yawFor:p}}function Dv(){let i=xn(),e=i.piece.woven.rows,t=Yi[S.settings.handSpeed||"normal"],n=S.guide.play,r=S.guide.row,s=n==="bead"?[r]:Array.from({length:Math.min(e.length,Math.max(r,1)+1)},(y,x)=>x),a=$o(),o=-1,l=null,c=null,h=null,u=0,d=0,p=0,f=!1;xe.margin=1.6,xe._fit(),xe.pitch=xe.tPitch=.36;let g=()=>{let y=De("#rowRange");y&&(y.value=S.guide.row+1);let x=De("#panel .rnum");x&&(x.textContent=S.guide.row+1+" / "+e.length)},m=y=>{o=y;let x=s[y];if(S.guide.row=x,S.guide.limit=null,Zn(),g(),l=Kp(i,x,!0,S.guide.stuffing),n==="bead"){c=Do(wn(S.cur,i.piece,x),t),h=[];let b=0;c.forEach(M=>{h.push(b),b+=M}),u=b}else u=t.row;d=performance.now()},v=()=>{S.timer&&S.timer.stop(),S.timer=null,_n()},_=()=>{if(f)return;let y=performance.now()-d,x=l.n,b,M,P;if(n==="bead"){for(b=0;b<x-1&&y>=h[b+1];)b++;M=Math.min(1,(y-h[b])/c[b]),P=y>=u?x:b+(M>=.82?1:0)}else M=Math.min(1,y/u),P=Math.min(x,Math.floor(M*x+(M>=1?1:0))),b=Math.min(x-1,P);xe.setCount(l.id,l.base+P);let E=l.yawFor(b)-xe.yaw;if(E=((E+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,xe.yaw=xe.tYaw=xe.yaw+E*.12,a.pose(b,y>=u?1:M,P,n),window.__bbHandState={row:S.guide.row,j:b,ph:M,placed:P,n:x},y>=u+(n==="bead"?450:200))if(o<s.length-1)m(o+1);else{v();return}p=requestAnimationFrame(_)};S.timer={stop(){f=!0,cancelAnimationFrame(p),a.hide(),xe.margin=1.14,xe._fit()}},m(0),Si(),_()}function Xo(){return S.settings.handStyle==="comic"?"comic":"real"}function Zh(i,e){let t=i.piece.woven.rows,n=t[e].instr||{},r=t.length,s=i.piece.id==="body";return e===r-1&&r>1&&!(s&&!i.piece.woven.closedEnd)?s?"closing":"sewing":s&&i.piece.woven.closedEnd&&r>5&&e===r-3?"stuffing":e>0&&n.inc&&n.inc.length?"increase":e>0&&n.skip&&n.skip.length?"skip":"pick"}function Nv(){if(!S.cur||De("#editor").classList.contains("hidden")||S.tab!=="guide"||Xo()!=="real"||S.settings.hands===!1)return null;if(S.realOverride)return S.realOverride;if(Lt(S.cur))return Tp();if(S.guide.view!=="3d")return null;let i=xn();return i?Zh(i,S.guide.row):null}function Nn(){let i=De("#realHand");if(!i)return;let e=Nv(),t=S.realSize==="open"||S.realSize==="min"?S.realSize:"dock";if(i.classList.toggle("open",t==="open"),i.classList.toggle("min",t==="min"),!e){i.classList.add("hidden"),i.setAttribute("aria-hidden","true");let l=i.querySelector("video");try{l.pause()}catch{}i.dataset.k="",window.__bbReal=null;return}i.classList.remove("hidden"),i.setAttribute("aria-hidden","false");let n=z("rc_"+e.replace("xw-","x"));i.querySelector(".rh-tag").textContent=z("exTech"),i.querySelector(".rh-cap").textContent=n;let r=i.querySelector(".rh-hint");r&&(r.textContent=z(t==="open"?"rhHintOpen":"rhHint"));let s=i.querySelector(".rh-card"),a=i.querySelector(".rh-min");s&&s.setAttribute("aria-label",z(t==="min"?"rhShow":t==="open"?"rhHintOpen":"rhHint")),a&&a.setAttribute("aria-label",z("rhHide")),window.__bbReal=e,window.__bbRealDock={key:e,size:t,covers:!1};try{xe&&xe.resize&&xe.resize()}catch{}if(i.dataset.k===e)return;i.dataset.k=e;let o=i.querySelector("video");o.poster="clips/"+e+".jpg",nu(e).then(l=>{i.dataset.k===e&&(o.src=l,o.play().catch(()=>{}))}).catch(()=>{})}function Jp(){return S.settings.lang==="en"?"en-US":"de-DE"}function Qp(){let i=!!S.reading;return`<div class="readrow"><button class="btn ${i?"reading":"light"}" data-act="read">${i?tt.stop+z("stopReading"):tt.speak+z("readAloud")}</button>
    <label class="auto">${z("autoNext")}<button class="tgl ${S.settings.autoNext?"on":""}" data-act="autonext" aria-label="${z("autoNext")}"></button></label></div>`}function Vp(i){return i.replace(/<span class="note">/g," ").replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/\(\+(\d+)\)/g,"(plus $1)").replace(/\s+/g," ").trim()}function kv(i,e){let t=i.piece.woven.rows,n=ts(),r=[];r.push({text:Qr(i)+". "+z("sp_row",{a:e+1,b:t.length})});let s=eu(i,e),a=s.split('<span class="note">');r.push({text:Vp(a[0]),sel:".instr"});let o=wn(S.cur,i.piece,e),l=[];o.forEach(h=>{l.length&&l[l.length-1][0]===h?l[l.length-1][1]++:l.push([h,1])});let c={};return l.forEach(([h,u])=>c[h]=(c[h]||0)+u),r.push({text:Object.entries(c).map(([h,u])=>z("sp_cols",{n:u,c:(S.settings.lang==="en"?"colour ":"Farbe ")+n[h]+", "+Wo(h)[0]})).join(" ")}),a.slice(1).forEach(h=>r.push({text:Vp(h)})),r}function tr(i=!0){S.reading&&(S.reading=!1,S.realOverride=null,Fo(),clearTimeout(S.readTimer),document.querySelectorAll(".speaking").forEach(e=>e.classList.remove("speaking")),Lt(S.cur)&&Ep(),i&&S.tab==="guide"&&S.cur&&(Lt(S.cur)?Ap():Si()),Nn())}function Ov(){if(Bo&&Bo(),!Gh()){Ht(z("ttsNone"));return}if(Lt(S.cur)){S.reading=!0,zh();return}Mt._keepTTS=!0,Mt(!1),Mt._keepTTS=!1,S.reading=!0,ef()}function ef(){let i=xn(),e=S.guide.row,t=kv(i,e);Si(),Nn(),S.guide.view==="3d"&&zo(),Wh(t,Jp(),{rate:.9,onItem:n=>{if(document.querySelectorAll(".speaking").forEach(r=>r.classList.remove("speaking")),t[n].sel){let r=document.querySelector("#panel "+t[n].sel);r&&(r.classList.add("speaking"),r.scrollIntoView({block:"nearest",behavior:"smooth"}))}},onDone:()=>{if(!S.reading)return;let n=()=>{if(!S.reading)return;if(S.timer){S.readTimer=setTimeout(n,250);return}let r=xn().piece.woven.rows,s=S.guide.row<r.length-1||S.guide.gi<es().length-1;S.settings.autoNext&&s?(S.guide.row<r.length-1?S.guide.row++:(S.guide.gi++,S.guide.row=0),S.guide.limit=null,Zn(),sn(!0),S.readTimer=setTimeout(ef,700)):tr()};S.readTimer=setTimeout(n,400)}})}window.__bbReadAloud=()=>({reading:!!S.reading,tts:window.__bbTTS||null,real:window.__bbReal||null});function tf(i,e){let t=i.piece.woven.rows,n=t.length,r=[],s=i.piece.id==="body",a=l=>t.findIndex(c=>c.instr&&c.instr[l]&&c.instr[l].length);e===0&&r.push("start"),e>0&&a("inc")===e&&r.push("increase"),e>0&&a("skip")===e&&r.push("skip");let o=!i.piece.woven.closedEnd;return s&&!o&&n>5&&e===n-3&&r.push("stuffing"),e===n-1&&n>1&&!(s&&o)&&r.push(s?"closing":"sewing"),r}var jh={};async function nu(i){if(jh[i])return jh[i];let e=await fetch("clips/"+i+".mp4");if(!e.ok)throw new Error("clip");return jh[i]=URL.createObjectURL(await e.blob())}async function Bv(i){let e=document.createElement("video");return e.muted=!0,e.playsInline=!0,e.setAttribute("playsinline",""),e.preload="auto",e.src=await nu(i),await new Promise((t,n)=>{e.onloadeddata=t,e.onerror=n,setTimeout(t,4e3)}),e}async function Fv(i){Mt(!1),Mi(`<h2>${z("tech_"+i)}</h2><div class="ex-banner"><b>${z("techExample")}</b><span>${z("techNote")}</span></div><div class="techv"><div class="spin dark"></div></div><button class="btn light" id="tClose">${z("close")}</button>`,e=>e.querySelector("#tClose").onclick=Un);try{let e=await nu(i),t=document.querySelector("#sheetCard .techv");t&&(t.innerHTML=`<video src="${e}" autoplay muted loop playsinline></video><span class="techtag">${z("techExample")}</span>`)}catch{let t=document.querySelector("#sheetCard .techv");t&&(t.innerHTML=`<p class="note-s">${z("techOffline")}</p>`)}}window.__bbHands=()=>Kn;window.__bbTech=tf;
