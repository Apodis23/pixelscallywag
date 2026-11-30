var Td=Object.create;var sh=Object.defineProperty;var Ed=Object.getOwnPropertyDescriptor;var Ad=Object.getOwnPropertyNames;var Cd=Object.getPrototypeOf,Rd=Object.prototype.hasOwnProperty;var Pd=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Id=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Ad(e))!Rd.call(i,r)&&r!==t&&sh(i,r,{get:()=>e[r],enumerable:!(n=Ed(e,r))||n.enumerable});return i};var Ld=(i,e,t)=>(t=i!=null?Td(Cd(i)):{},Id(e||!i||!i.__esModule?sh(t,"default",{value:i,enumerable:!0}):t,i));var Qu=Pd((av,Fa)=>{(function(i,e){typeof define=="function"&&define.amd?define(e):typeof Fa<"u"&&Fa.exports?Fa.exports=e():window.ysFixWebmDuration=e()})("fix-webm-duration",function(){var i={172351395:{name:"EBML",type:"Container"},646:{name:"EBMLVersion",type:"Uint"},759:{name:"EBMLReadVersion",type:"Uint"},754:{name:"EBMLMaxIDLength",type:"Uint"},755:{name:"EBMLMaxSizeLength",type:"Uint"},642:{name:"DocType",type:"String"},647:{name:"DocTypeVersion",type:"Uint"},645:{name:"DocTypeReadVersion",type:"Uint"},108:{name:"Void",type:"Binary"},63:{name:"CRC-32",type:"Binary"},190023271:{name:"SignatureSlot",type:"Container"},16010:{name:"SignatureAlgo",type:"Uint"},16026:{name:"SignatureHash",type:"Uint"},16037:{name:"SignaturePublicKey",type:"Binary"},16053:{name:"Signature",type:"Binary"},15963:{name:"SignatureElements",type:"Container"},15995:{name:"SignatureElementList",type:"Container"},9522:{name:"SignedElement",type:"Binary"},139690087:{name:"Segment",type:"Container"},21863284:{name:"SeekHead",type:"Container"},3515:{name:"Seek",type:"Container"},5035:{name:"SeekID",type:"Binary"},5036:{name:"SeekPosition",type:"Uint"},88713574:{name:"Info",type:"Container"},13220:{name:"SegmentUID",type:"Binary"},13188:{name:"SegmentFilename",type:"String"},1882403:{name:"PrevUID",type:"Binary"},1868715:{name:"PrevFilename",type:"String"},2013475:{name:"NextUID",type:"Binary"},1999803:{name:"NextFilename",type:"String"},1092:{name:"SegmentFamily",type:"Binary"},10532:{name:"ChapterTranslate",type:"Container"},10748:{name:"ChapterTranslateEditionUID",type:"Uint"},10687:{name:"ChapterTranslateCodec",type:"Uint"},10661:{name:"ChapterTranslateID",type:"Binary"},710577:{name:"TimecodeScale",type:"Uint"},1161:{name:"Duration",type:"Float"},1121:{name:"DateUTC",type:"Date"},15273:{name:"Title",type:"String"},3456:{name:"MuxingApp",type:"String"},5953:{name:"WritingApp",type:"String"},103:{name:"Timecode",type:"Uint"},6228:{name:"SilentTracks",type:"Container"},6359:{name:"SilentTrackNumber",type:"Uint"},39:{name:"Position",type:"Uint"},43:{name:"PrevSize",type:"Uint"},35:{name:"SimpleBlock",type:"Binary"},32:{name:"BlockGroup",type:"Container"},33:{name:"Block",type:"Binary"},34:{name:"BlockVirtual",type:"Binary"},13729:{name:"BlockAdditions",type:"Container"},38:{name:"BlockMore",type:"Container"},110:{name:"BlockAddID",type:"Uint"},37:{name:"BlockAdditional",type:"Binary"},27:{name:"BlockDuration",type:"Uint"},122:{name:"ReferencePriority",type:"Uint"},123:{name:"ReferenceBlock",type:"Int"},125:{name:"ReferenceVirtual",type:"Int"},36:{name:"CodecState",type:"Binary"},13730:{name:"DiscardPadding",type:"Int"},14:{name:"Slices",type:"Container"},104:{name:"TimeSlice",type:"Container"},76:{name:"LaceNumber",type:"Uint"},77:{name:"FrameNumber",type:"Uint"},75:{name:"BlockAdditionID",type:"Uint"},78:{name:"Delay",type:"Uint"},79:{name:"SliceDuration",type:"Uint"},72:{name:"ReferenceFrame",type:"Container"},73:{name:"ReferenceOffset",type:"Uint"},74:{name:"ReferenceTimeCode",type:"Uint"},47:{name:"EncryptedBlock",type:"Binary"},106212971:{name:"Tracks",type:"Container"},46:{name:"TrackEntry",type:"Container"},87:{name:"TrackNumber",type:"Uint"},13253:{name:"TrackUID",type:"Uint"},3:{name:"TrackType",type:"Uint"},57:{name:"FlagEnabled",type:"Uint"},8:{name:"FlagDefault",type:"Uint"},5546:{name:"FlagForced",type:"Uint"},28:{name:"FlagLacing",type:"Uint"},11751:{name:"MinCache",type:"Uint"},11768:{name:"MaxCache",type:"Uint"},254851:{name:"DefaultDuration",type:"Uint"},216698:{name:"DefaultDecodedFieldDuration",type:"Uint"},209231:{name:"TrackTimecodeScale",type:"Float"},4991:{name:"TrackOffset",type:"Int"},5614:{name:"MaxBlockAdditionID",type:"Uint"},4974:{name:"Name",type:"String"},177564:{name:"Language",type:"String"},6:{name:"CodecID",type:"String"},9122:{name:"CodecPrivate",type:"Binary"},362120:{name:"CodecName",type:"String"},13382:{name:"AttachmentLink",type:"Uint"},1742487:{name:"CodecSettings",type:"String"},1785920:{name:"CodecInfoURL",type:"String"},438848:{name:"CodecDownloadURL",type:"String"},42:{name:"CodecDecodeAll",type:"Uint"},12203:{name:"TrackOverlay",type:"Uint"},5802:{name:"CodecDelay",type:"Uint"},5819:{name:"SeekPreRoll",type:"Uint"},9764:{name:"TrackTranslate",type:"Container"},9980:{name:"TrackTranslateEditionUID",type:"Uint"},9919:{name:"TrackTranslateCodec",type:"Uint"},9893:{name:"TrackTranslateTrackID",type:"Binary"},96:{name:"Video",type:"Container"},26:{name:"FlagInterlaced",type:"Uint"},5048:{name:"StereoMode",type:"Uint"},5056:{name:"AlphaMode",type:"Uint"},5049:{name:"OldStereoMode",type:"Uint"},48:{name:"PixelWidth",type:"Uint"},58:{name:"PixelHeight",type:"Uint"},5290:{name:"PixelCropBottom",type:"Uint"},5307:{name:"PixelCropTop",type:"Uint"},5324:{name:"PixelCropLeft",type:"Uint"},5341:{name:"PixelCropRight",type:"Uint"},5296:{name:"DisplayWidth",type:"Uint"},5306:{name:"DisplayHeight",type:"Uint"},5298:{name:"DisplayUnit",type:"Uint"},5299:{name:"AspectRatioType",type:"Uint"},963876:{name:"ColourSpace",type:"Binary"},1029411:{name:"GammaValue",type:"Float"},230371:{name:"FrameRate",type:"Float"},97:{name:"Audio",type:"Container"},53:{name:"SamplingFrequency",type:"Float"},14517:{name:"OutputSamplingFrequency",type:"Float"},31:{name:"Channels",type:"Uint"},15739:{name:"ChannelPositions",type:"Binary"},8804:{name:"BitDepth",type:"Uint"},98:{name:"TrackOperation",type:"Container"},99:{name:"TrackCombinePlanes",type:"Container"},100:{name:"TrackPlane",type:"Container"},101:{name:"TrackPlaneUID",type:"Uint"},102:{name:"TrackPlaneType",type:"Uint"},105:{name:"TrackJoinBlocks",type:"Container"},109:{name:"TrackJoinUID",type:"Uint"},64:{name:"TrickTrackUID",type:"Uint"},65:{name:"TrickTrackSegmentUID",type:"Binary"},70:{name:"TrickTrackFlag",type:"Uint"},71:{name:"TrickMasterTrackUID",type:"Uint"},68:{name:"TrickMasterTrackSegmentUID",type:"Binary"},11648:{name:"ContentEncodings",type:"Container"},8768:{name:"ContentEncoding",type:"Container"},4145:{name:"ContentEncodingOrder",type:"Uint"},4146:{name:"ContentEncodingScope",type:"Uint"},4147:{name:"ContentEncodingType",type:"Uint"},4148:{name:"ContentCompression",type:"Container"},596:{name:"ContentCompAlgo",type:"Uint"},597:{name:"ContentCompSettings",type:"Binary"},4149:{name:"ContentEncryption",type:"Container"},2017:{name:"ContentEncAlgo",type:"Uint"},2018:{name:"ContentEncKeyID",type:"Binary"},2019:{name:"ContentSignature",type:"Binary"},2020:{name:"ContentSigKeyID",type:"Binary"},2021:{name:"ContentSigAlgo",type:"Uint"},2022:{name:"ContentSigHashAlgo",type:"Uint"},206814059:{name:"Cues",type:"Container"},59:{name:"CuePoint",type:"Container"},51:{name:"CueTime",type:"Uint"},55:{name:"CueTrackPositions",type:"Container"},119:{name:"CueTrack",type:"Uint"},113:{name:"CueClusterPosition",type:"Uint"},112:{name:"CueRelativePosition",type:"Uint"},50:{name:"CueDuration",type:"Uint"},4984:{name:"CueBlockNumber",type:"Uint"},106:{name:"CueCodecState",type:"Uint"},91:{name:"CueReference",type:"Container"},22:{name:"CueRefTime",type:"Uint"},23:{name:"CueRefCluster",type:"Uint"},4959:{name:"CueRefNumber",type:"Uint"},107:{name:"CueRefCodecState",type:"Uint"},155296873:{name:"Attachments",type:"Container"},8615:{name:"AttachedFile",type:"Container"},1662:{name:"FileDescription",type:"String"},1646:{name:"FileName",type:"String"},1632:{name:"FileMimeType",type:"String"},1628:{name:"FileData",type:"Binary"},1710:{name:"FileUID",type:"Uint"},1653:{name:"FileReferral",type:"Binary"},1633:{name:"FileUsedStartTime",type:"Uint"},1634:{name:"FileUsedEndTime",type:"Uint"},4433776:{name:"Chapters",type:"Container"},1465:{name:"EditionEntry",type:"Container"},1468:{name:"EditionUID",type:"Uint"},1469:{name:"EditionFlagHidden",type:"Uint"},1499:{name:"EditionFlagDefault",type:"Uint"},1501:{name:"EditionFlagOrdered",type:"Uint"},54:{name:"ChapterAtom",type:"Container"},13252:{name:"ChapterUID",type:"Uint"},5716:{name:"ChapterStringUID",type:"String"},17:{name:"ChapterTimeStart",type:"Uint"},18:{name:"ChapterTimeEnd",type:"Uint"},24:{name:"ChapterFlagHidden",type:"Uint"},1432:{name:"ChapterFlagEnabled",type:"Uint"},11879:{name:"ChapterSegmentUID",type:"Binary"},11964:{name:"ChapterSegmentEditionUID",type:"Uint"},9155:{name:"ChapterPhysicalEquiv",type:"Uint"},15:{name:"ChapterTrack",type:"Container"},9:{name:"ChapterTrackNumber",type:"Uint"},0:{name:"ChapterDisplay",type:"Container"},5:{name:"ChapString",type:"String"},892:{name:"ChapLanguage",type:"String"},894:{name:"ChapCountry",type:"String"},10564:{name:"ChapProcess",type:"Container"},10581:{name:"ChapProcessCodecID",type:"Uint"},1293:{name:"ChapProcessPrivate",type:"Binary"},10513:{name:"ChapProcessCommand",type:"Container"},10530:{name:"ChapProcessTime",type:"Uint"},10547:{name:"ChapProcessData",type:"Binary"},39109479:{name:"Tags",type:"Container"},13171:{name:"Tag",type:"Container"},9152:{name:"Targets",type:"Container"},10442:{name:"TargetTypeValue",type:"Uint"},9162:{name:"TargetType",type:"String"},9157:{name:"TagTrackUID",type:"Uint"},9161:{name:"TagEditionUID",type:"Uint"},9156:{name:"TagChapterUID",type:"Uint"},9158:{name:"TagAttachmentUID",type:"Uint"},10184:{name:"SimpleTag",type:"Container"},1443:{name:"TagName",type:"String"},1146:{name:"TagLanguage",type:"String"},1156:{name:"TagDefault",type:"Uint"},1159:{name:"TagString",type:"String"},1157:{name:"TagBinary",type:"Binary"}};function e(c,h){c.prototype=Object.create(h.prototype),c.prototype.constructor=c}function t(c,h){this.name=c||"Unknown",this.type=h||"Unknown"}t.prototype.updateBySource=function(){},t.prototype.setSource=function(c){this.source=c,this.updateBySource()},t.prototype.updateByData=function(){},t.prototype.setData=function(c){this.data=c,this.updateByData()};function n(c,h){t.call(this,c,h||"Uint")}e(n,t);function r(c){return c.length%2===1?"0"+c:c}n.prototype.updateBySource=function(){this.data="";for(var c=0;c<this.source.length;c++){var h=this.source[c].toString(16);this.data+=r(h)}},n.prototype.updateByData=function(){var c=this.data.length/2;this.source=new Uint8Array(c);for(var h=0;h<c;h++){var u=this.data.substr(h*2,2);this.source[h]=parseInt(u,16)}},n.prototype.getValue=function(){return parseInt(this.data,16)},n.prototype.setValue=function(c){this.setData(r(c.toString(16)))};function s(c,h){t.call(this,c,h||"Float")}e(s,t),s.prototype.getFloatArrayType=function(){return this.source&&this.source.length===4?Float32Array:Float64Array},s.prototype.updateBySource=function(){var c=this.source.reverse(),h=this.getFloatArrayType(),u=new h(c.buffer);this.data=u[0]},s.prototype.updateByData=function(){var c=this.getFloatArrayType(),h=new c([this.data]),u=new Uint8Array(h.buffer);this.source=u.reverse()},s.prototype.getValue=function(){return this.data},s.prototype.setValue=function(c){this.setData(c)};function a(c,h){t.call(this,c,h||"Container")}e(a,t),a.prototype.readByte=function(){return this.source[this.offset++]},a.prototype.readUint=function(){for(var c=this.readByte(),h=8-c.toString(2).length,u=c-(1<<7-h),d=0;d<h;d++)u*=256,u+=this.readByte();return u},a.prototype.updateBySource=function(){for(this.data=[],this.offset=0;this.offset<this.source.length;this.offset=u){var c=this.readUint(),h=this.readUint(),u=Math.min(this.offset+h,this.source.length),d=this.source.slice(this.offset,u),p=i[c]||{name:"Unknown",type:"Unknown"},f=t;switch(p.type){case"Container":f=a;break;case"Uint":f=n;break;case"Float":f=s;break}var v=new f(p.name,p.type);v.setSource(d),this.data.push({id:c,idHex:c.toString(16),data:v})}},a.prototype.writeUint=function(c,h){for(var u=1,d=128;c>=d&&u<8;u++,d*=128);if(!h)for(var p=d+c,f=u-1;f>=0;f--){var v=p%256;this.source[this.offset+f]=v,p=(p-v)/256}this.offset+=u},a.prototype.writeSections=function(c){this.offset=0;for(var h=0;h<this.data.length;h++){var u=this.data[h],d=u.data.source,p=d.length;this.writeUint(u.id,c),this.writeUint(p,c),c||this.source.set(d,this.offset),this.offset+=p}return this.offset},a.prototype.updateByData=function(){var c=this.writeSections("draft");this.source=new Uint8Array(c),this.writeSections()},a.prototype.getSectionById=function(c){for(var h=0;h<this.data.length;h++){var u=this.data[h];if(u.id===c)return u.data}return null};function o(c){a.call(this,"File","File"),this.setSource(c)}e(o,a),o.prototype.fixDuration=function(c,h){var u=h&&h.logger;u===void 0?u=function(m){console.log(m)}:u||(u=function(){});var d=this.getSectionById(139690087);if(!d)return u("[fix-webm-duration] Segment section is missing"),!1;var p=d.getSectionById(88713574);if(!p)return u("[fix-webm-duration] Info section is missing"),!1;var f=p.getSectionById(710577);if(!f)return u("[fix-webm-duration] TimecodeScale section is missing"),!1;var v=p.getSectionById(1161);if(v)if(v.getValue()<=0)u(`[fix-webm-duration] Duration section is present, but the value is ${v.getValue()}`),v.setValue(c);else return u(`[fix-webm-duration] Duration section is present, and the value is ${v.getValue()}`),!1;else u("[fix-webm-duration] Duration section is missing"),v=new s("Duration","Float"),v.setValue(c),p.data.push({id:1161,data:v});return f.setValue(1e6),p.updateByData(),d.updateByData(),this.updateByData(),!0},o.prototype.toBlob=function(c){return new Blob([this.source.buffer],{type:c||"video/webm"})};function l(c,h,u,d){if(typeof u=="object"&&(d=u,u=void 0),!u)return new Promise(function(f){l(c,h,f,d)});try{var p=new FileReader;p.onloadend=function(){try{var f=new o(new Uint8Array(p.result));f.fixDuration(h,d)&&(c=f.toBlob(c.type))}catch{}u(c)},p.readAsArrayBuffer(c)}catch{u(c)}}return l.default=l,l})});var Pi=Math.PI*2,lh=(i,e,t)=>Math.max(e,Math.min(t,i)),_n=(i,e)=>[i[0]+e[0],i[1]+e[1],i[2]+e[2]],Nn=(i,e)=>[i[0]-e[0],i[1]-e[1],i[2]-e[2]],Rt=(i,e)=>[i[0]*e,i[1]*e,i[2]*e],ch=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2],hh=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],Ii=i=>Math.hypot(i[0],i[1],i[2]),On=i=>{let e=Ii(i)||1;return[i[0]/e,i[1]/e,i[2]/e]},Dn=i=>i-Math.floor(i),Ud=(i,e)=>Dn(e-i),Dd=(i,e)=>Dn(e-i+.5)-.5;function Nd(i){return e=>{e=lh(e,0,1);let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[Math.max(0,t-1)],r=i[t],s=i[t+1],a=i[Math.min(i.length-1,t+2)],o=(e-r[0])/(s[0]-r[0]||1),l=(s[1]-n[1])/(s[0]-n[0]||1)*(s[0]-r[0]),c=(a[1]-r[1])/(a[0]-r[0]||1)*(s[0]-r[0]),h=o*o,u=h*o;return Math.max(0,(2*u-3*h+1)*r[1]+(u-2*h+o)*l+(-2*u+3*h)*s[1]+(u-h)*c)}}var Ri=(i,e)=>Math.pow(Math.max(0,1-Math.pow(Math.abs(2*i-1),e)),1/e),Jt=[["BB-01","#f6ecd6","Cream","Creme"],["BB-02","#fdfcf7","Snow","Schnee"],["BB-03","#f8d66d","Butter","Butter"],["BB-04","#f1ad3a","Honey","Honig"],["BB-05","#f08c4a","Apricot","Aprikose"],["BB-06","#e2634f","Coral","Koralle"],["BB-07","#bd3f5f","Berry","Beere"],["BB-08","#f5b0bd","Blush","Ros\xE9"],["BB-09","#b39bd8","Lilac","Flieder"],["BB-10","#93c8e9","Sky","Himmel"],["BB-11","#3b74bd","Ocean","Ozean"],["BB-12","#a8dbb8","Mint","Minze"],["BB-13","#7aa882","Sage","Salbei"],["BB-14","#4c7a3f","Moss","Moos"],["BB-15","#cf9455","Caramel","Karamell"],["BB-16","#8a5a3c","Cocoa","Kakao"],["BB-17","#a9a6a1","Pebble","Kiesel"],["BB-18","#26222b","Ink","Tinte"]],Ne=Object.fromEntries(Jt.map(i=>[i[2].toLowerCase(),i[1]])),Zt={round:{H:8.4,r:i=>3.55*Ri(i,2.3)*(1+.1*(.5-i))},egg:{H:9,r:i=>3.45*Ri(i,2.1)*(1+.22*(.45-i))},tall:{H:10.2,r:i=>3.1*Ri(i,2.9)*(1+.08*(.5-i))},wide:{H:7.8,r:i=>3.9*Ri(i,2.5)*(1+.08*(.5-i))},ball:{H:7.2,r:i=>3.6*Ri(i,2)},puff:{H:4.6,r:i=>2.35*Ri(i,2.2),flat:.62},cone:{H:11,r:i=>4.5*Math.pow(Math.sin(Math.min(1,i/.1)*Math.PI/2),.7)*Math.pow(1-i,.92)},bag:{H:6.6,r:i=>4.3*Math.pow(Math.sin(Math.min(1,i/.13)*Math.PI/2),.6)*(1+.03*i),flat:.5,open:!0},berry:{H:6.8,r:i=>3.15*Math.pow(Math.sin(Math.PI*Math.pow(i,.72)),.75)*(.55+.55*i)}},Te=(i,e,t=1,n=[0,0],r=[0,0])=>({L:i,prof:e,flat:t,bend:n,tip:r}),si={beak:{none:[],small:[{id:"beak",shape:{...Te(1.5,[[0,.3],[1,.95]],.72),min:4},anchor:{h:.53,az:0,dir:[0,-.25,1],wide:[1,0,0],embed:.75},color:"apricot"}],pointy:[{id:"beak",shape:{...Te(2.4,[[0,.2],[.5,.65],[1,1]],.65,[0,-.1],[0,-.3]),min:4},anchor:{h:.52,az:0,dir:[0,-.3,1],wide:[1,0,0],embed:.8},color:"apricot"}],snout:[{id:"snout",shape:{...Te(1.5,[[0,.85],[.45,1.15],[1,1.22]],.78),min:6},anchor:{h:.44,az:0,dir:[0,-.12,1],wide:[1,0,0],embed:.95},color:"cream"}],muzzle:[{id:"snout",shape:{...Te(2.3,[[0,.38],[.6,.9],[1,1.12]],.8,[0,-.1]),min:4},anchor:{h:.46,az:0,dir:[0,-.15,1],wide:[1,0,0],embed:.9},color:"snow"}],pignose:[{id:"snout",shape:{...Te(.9,[[0,1],[1,1.05]],.72),min:6},anchor:{h:.47,az:0,dir:[0,-.05,1],wide:[1,0,0],embed:.55},color:"blush"}],nose:[{id:"nose",shape:{...Te(.9,[[0,.4],[1,.62]],.7),min:4},anchor:{h:.5,az:0,dir:[0,-.1,1],wide:[1,0,0],embed:.6},color:"blush"}]},wings:{none:[],small:[{id:"wing",mirror:!0,shape:Te(3.4,[[0,.3],[.55,1.35],[1,1.2]],.42),anchor:{h:.4,az:78,dir:[.55,-.8,.1],wide:[0,.1,1],embed:.95},color:"body"}],large:[{id:"wing",mirror:!0,shape:Te(5,[[0,.3],[.5,1.75],[1,1.5]],.4,[.25,0]),anchor:{h:.52,az:80,dir:[.45,-.88,-.05],wide:[0,.15,1],embed:1},color:"body"}],points:[{id:"point",shape:Te(3,[[0,.22],[1,1.25]],.55),anchor:{h:.97,az:0,dir:[0,1,0],wide:[1,0,0],embed:.55},color:"body"},{id:"ray",mirror:!0,shape:Te(3,[[0,.22],[1,1.25]],.55),anchor:{h:.64,az:90,dir:[.95,.31,0],wide:[-.31,.95,0],embed:.55},color:"body"},{id:"leg",mirror:!0,shape:Te(3,[[0,.22],[1,1.25]],.55),anchor:{h:.16,az:90,dir:[.59,-.81,0],wide:[.81,.59,0],embed:.55},color:"body"}],arms:[{id:"arm",mirror:!0,shape:Te(2.6,[[0,.55],[.25,.78],[1,.8]],.9),anchor:{h:.36,az:58,dir:[.55,-.7,.45],wide:[0,0,1],embed:.7},color:"body"}]},feet:{none:[],nubs:[{id:"foot",mirror:!0,shape:Te(1.9,[[0,.5],[.4,1],[1,.95]],.5),anchor:{h:.06,az:24,dir:[.12,-.2,1],wide:[1,0,0],embed:1},color:"apricot"}],paws:[{id:"paw",mirror:!0,shape:Te(2.4,[[0,.55],[.35,1.15],[1,1.1]],.78),anchor:{h:.06,az:28,dir:[.1,-.25,1],wide:[1,0,0],embed:1},color:"body"}],trunk:[{id:"trunk",shape:{...Te(1.7,[[0,1.05],[1,1.1]],1),min:6},anchor:{h:0,az:0,dir:[0,-1,0],wide:[1,0,0],embed:.3},color:"cocoa"}],claws:[{id:"claw",mirror:!0,shape:Te(2.6,[[0,.45],[.3,.8],[1,.9]],.55),anchor:{h:.12,az:32,dir:[.2,-.85,.5],wide:[1,0,0],embed:.7},color:"ink"}]},tail:{none:[],tuft:[{id:"tail",shape:Te(2.8,[[0,.3],[.6,1.05],[1,1.1]],.45),anchor:{h:.28,az:180,dir:[0,.5,-1],wide:[1,0,0],embed:.5},color:"body"}],double:[{id:"tail",mirror:!0,shape:Te(2.4,[[0,.25],[.6,.95],[1,1.05]],.45),anchor:{h:.22,az:168,dir:[.4,.3,-1],wide:[1,0,0],embed:.8},color:"body"}],long:[{id:"tail",shape:Te(7.5,[[0,.55],[.12,.72],[1,.78]],1,[0,-1.6],[0,2.4]),anchor:{h:.14,az:180,dir:[0,.35,-1],wide:[1,0,0],embed:.7},color:"body"}],fluffy:[{id:"tail",shape:Te(6.2,[[0,.35],[.25,1.3],[.75,1.55],[1,1]],1,[0,-1.4],[0,1.8]),anchor:{h:.14,az:180,dir:[0,.3,-1],wide:[1,0,0],embed:.8},color:"body"}],wag:[{id:"tail",shape:Te(3.4,[[0,.45],[1,.62]],1,[0,-.4],[0,.9]),anchor:{h:.24,az:180,dir:[0,.85,-.55],wide:[1,0,0],embed:.5},color:"body"}],curl:[{id:"tail",shape:Te(2.4,[[0,.42],[1,.5]],1,[1.2,0],[1.4,.6]),anchor:{h:.3,az:180,dir:[0,.4,-1],wide:[1,0,0],embed:.4},color:"body"}],stub:[{id:"tail",shape:Te(1.3,[[0,.7],[1,.85]],1),anchor:{h:.25,az:180,dir:[0,.2,-1],wide:[1,0,0],embed:.4},color:"body"}],pom:[{id:"pom",shape:Te(2.4,[[0,.5],[.4,1.35],[1,.9]],1),anchor:{h:.26,az:180,dir:[0,.15,-1],wide:[1,0,0],embed:.35},color:"snow"}]},top:{none:[],sprout:[{id:"stem",shape:Te(1.4,[[0,.62],[1,.62]],1),anchor:{h:1,az:0,dir:[0,1,0],wide:[1,0,0],embed:.6},color:"moss"},{id:"leaf",mirror:!0,shape:Te(3,[[0,.25],[.5,1.25],[1,.55]],.3),anchor:{h:1,az:0,dir:[1,.45,0],wide:[0,0,1],embed:-.9},color:"sage"}],hanger:[{id:"cap",shape:{...Te(1.3,[[0,.95],[1,1]],1),min:7},anchor:{h:1,az:0,dir:[0,1,0],wide:[1,0,0],embed:.45},color:"honey"},{id:"loop",shape:{...Te(2,[[0,.42],[1,.42]],1,[3.4,0],[0,0]),min:4},anchor:{h:1,az:0,dir:[1,0,0],wide:[0,1,0],embed:0,shift:[-1,.75,0]},color:"honey"}],keyring:[{id:"stem",shape:Te(1.2,[[0,.62],[1,.62]],1),anchor:{h:1,az:0,dir:[0,1,0],wide:[1,0,0],embed:.5},color:"moss"},{id:"leaf",mirror:!0,shape:Te(2.2,[[0,.25],[.5,.95],[1,.6]],.3),anchor:{h:.93,az:50,dir:[.75,.2,.55],wide:[-.6,0,.8],embed:.3},color:"sage"},{id:"sepal",mirror:!0,shape:Te(2,[[0,.25],[.5,.9],[1,.6]],.3),anchor:{h:.93,az:135,dir:[.7,.2,-.7],wide:[.7,0,.7],embed:.3},color:"sage"},{id:"loop",shape:{...Te(2,[[0,.42],[1,.42]],1,[3.4,0],[0,0]),min:4},anchor:{h:1,az:0,dir:[1,0,0],wide:[0,1,0],embed:0,shift:[-1,.65,0]},color:"pebble"}],topstar:[{id:"star",shape:Te(1.9,[[0,.22],[1,.95]],.55),anchor:{h:1,az:0,dir:[0,1,0],wide:[1,0,0],embed:-.2},color:"honey"},{id:"spike",mirror:!0,shape:Te(1.6,[[0,.22],[1,.85]],.55),anchor:{h:1,az:0,dir:[.95,.25,0],wide:[-.25,.95,0],embed:-.9},color:"honey"}],handle:[{id:"handle",shape:{...Te(7,[[0,.55],[1,.55]],1,[5.2,0],[0,0]),min:4},anchor:{h:1,az:0,dir:[1,0,0],wide:[0,1,0],embed:0,shift:[-3.5,-.25,0]},color:"body"}],strap:[{id:"handle",shape:{...Te(7,[[0,.55],[1,.55]],1,[13,0],[0,0]),min:4},anchor:{h:1,az:0,dir:[1,0,0],wide:[0,1,0],embed:0,shift:[-3.5,-.25,0]},color:"cocoa"}],bow:[{id:"knot",shape:Te(.9,[[0,.6],[1,.64]],1),anchor:{h:.9,az:0,dir:[0,.8,.8],wide:[1,0,0],embed:.3},color:"coral"},{id:"loop",mirror:!0,shape:Te(2.2,[[0,.35],[.45,1.05],[1,.45]],.4),anchor:{h:.9,az:0,dir:[1,.55,.1],wide:[0,1,-.6],embed:0,shift:[.45,.55,1.9]},color:"coral"}]},ears:{none:[],tufts:[{id:"tuft",mirror:!0,shape:Te(2.2,[[0,.25],[.55,.8],[1,1.05]],.55),anchor:{h:.88,az:30,dir:[.5,1,0],wide:[0,0,1],embed:.7},color:"body"}],cat:[{id:"ear",mirror:!0,shape:Te(3.1,[[0,.25],[1,1.6]],.5),anchor:{h:.86,az:32,dir:[.42,1,.08],wide:[1,-.2,0],embed:.75},color:"body"}],bunny:[{id:"ear",mirror:!0,shape:Te(6.4,[[0,.55],[.25,1.15],[.7,1.05],[1,.85]],.45,[0,-.5]),anchor:{h:.9,az:26,dir:[.28,1,-.05],wide:[1,.1,0],embed:.75},color:"body"}],dog:[{id:"ear",mirror:!0,shape:Te(3.8,[[0,.62],[.35,1.2],[1,.9]],.36,[0,.5]),anchor:{h:.84,az:70,dir:[.5,-.85,.15],wide:[0,.1,1],embed:.55},color:"body"}],mouse:[{id:"ear",mirror:!0,shape:Te(2.3,[[0,.9],[.4,1.95],[1,1.25]],.3),anchor:{h:.82,az:52,dir:[.9,.85,-.05],wide:[.7,-.7,0],embed:.55},color:"body"}],fox:[{id:"ear",mirror:!0,shape:Te(3.6,[[0,.2],[1,1.45]],.5),anchor:{h:.86,az:30,dir:[.35,1,.05],wide:[1,-.2,0],embed:.75},color:"body"}],pig:[{id:"ear",mirror:!0,shape:Te(2,[[0,.22],[1,1.15]],.45,[0,.3],[0,.9]),anchor:{h:.87,az:34,dir:[.4,1,.45],wide:[1,-.2,0],embed:.7},color:"body"}],round:[{id:"ear",mirror:!0,shape:Te(1.8,[[0,.7],[.45,1.3],[1,1.1]],.5),anchor:{h:.86,az:36,dir:[.6,1,0],wide:[1,-.4,0],embed:.7},color:"body"}]}},ai=["beak","wings","feet","tail","top","ears"],Od=["round","egg","tall","wide"],Bd={beak:["none","small","pointy","nose","snout","muzzle","pignose"],wings:["none","small","large","arms"],feet:["none","nubs","paws","claws"],tail:["none","tuft","double","long","pom","fluffy","wag","curl","stub"],top:["none","sprout","bow"],ears:["none","tufts","cat","bunny","round","dog","mouse","fox","pig"]},yn=(i,e,t,n)=>({cat:"animal",body:i,color:e,parts:t,face:n,bodies:Od,slots:Bd}),xr={beak:"none",wings:"none",feet:"none",tail:"none",top:"none",ears:"none"},uh=["animal","bag","xmas","keychain"],yt={chick:yn("round","butter",{beak:"small",wings:"small",feet:"nubs",tail:"tuft",top:"sprout",ears:"none"},"chick"),cat:yn("tall","pebble",{beak:"nose",wings:"arms",feet:"paws",tail:"long",top:"none",ears:"cat"},"cat"),bunny:yn("egg","snow",{beak:"nose",wings:"arms",feet:"paws",tail:"pom",top:"bow",ears:"bunny"},"bunny"),owl:yn("round","caramel",{beak:"small",wings:"large",feet:"claws",tail:"double",top:"none",ears:"tufts"},"owl"),dog:{...yn("egg","caramel",{beak:"snout",wings:"arms",feet:"paws",tail:"wag",top:"none",ears:"dog"},"dog"),slotColors:{ears:"cocoa"}},bear:yn("wide","cocoa",{beak:"snout",wings:"arms",feet:"paws",tail:"stub",top:"none",ears:"round"},"bear"),mouse:{...yn("egg","pebble",{beak:"nose",wings:"arms",feet:"nubs",tail:"long",top:"none",ears:"mouse"},"mouse"),slotColors:{ears:"blush",tail:"blush"}},fox:yn("egg","apricot",{beak:"muzzle",wings:"arms",feet:"paws",tail:"fluffy",top:"none",ears:"fox"},"fox"),pig:yn("wide","blush",{beak:"pignose",wings:"arms",feet:"paws",tail:"curl",top:"none",ears:"pig"},"pig"),bag:{cat:"bag",body:"bag",color:"sky",parts:{...xr,top:"handle"},face:null,decor:"bag",bodies:["bag"],slots:{top:["handle","strap","none"]},labels:{top:"slot_handle"}},bauble:{cat:"xmas",body:"ball",color:"berry",parts:{...xr,top:"hanger"},face:null,decor:"bauble",bodies:["ball"],slots:{top:["hanger","none"]},labels:{top:"slot_hanger"}},star:{cat:"xmas",body:"puff",color:"honey",parts:{...xr,wings:"points"},face:null,decor:null,bodies:["puff"],slots:{wings:["points"]},labels:{wings:"slot_points"}},tree:{cat:"xmas",body:"cone",color:"moss",parts:{...xr,top:"topstar",feet:"trunk"},face:null,decor:"tree",bodies:["cone"],slots:{top:["topstar","none"],feet:["trunk","none"]},labels:{top:"slot_topper",feet:"slot_trunk"}},berry:{cat:"keychain",body:"berry",color:"coral",parts:{...xr,top:"keyring"},face:null,decor:"berry",bodies:["berry"],slots:{top:["keyring","none"]},labels:{top:"slot_keyring"}}},oi=Object.keys(yt).filter(i=>yt[i].cat==="animal");function Fd(i){let t=[0];for(let r=1;r<=256;r++){let s=(r-1)/256*Pi,a=r/256*Pi;t.push(t[r-1]+Math.hypot(Math.cos(a)-Math.cos(s),i*(Math.sin(a)-Math.sin(s))))}let n=t[256];return{per:n,phi(r){let s=Dn(r)*n,a=0,o=256;for(;o-a>1;){let c=a+o>>1;t[c]<s?a=c:o=c}let l=(s-t[a])/(t[o]-t[a]||1);return(a+l)/256*Pi}}}function kd(i){let e=i.L,t=[i.tip[0],e,i.tip[1]],n=[i.bend[0],e*.5,i.bend[1]],r=[0,0,0];return{pt:o=>{let l=(1-o)*(1-o),c=2*(1-o)*o,h=o*o;return[l*t[0]+c*n[0]+h*r[0],l*t[1]+c*n[1]+h*r[1],l*t[2]+c*n[2]+h*r[2]]},tan:o=>On([2*(1-o)*(n[0]-t[0])+2*o*(r[0]-n[0]),2*(1-o)*(n[1]-t[1])+2*o*(r[1]-n[1]),2*(1-o)*(n[2]-t[2])+2*o*(r[2]-n[2])])}}function ah(i,e,t){let n=new Set;for(let r=0;r<i;r++)n.add((Math.floor((r+.5)*e/i)+t)%e);return[...n].sort((r,s)=>r-s)}function oh(i){let{pt:e,tan:t,r:n,flat:r=1,minCount:s=6,closedEnd:a=!1,phase:o=0,startAtTip:l=!1}=i,c=Fd(r),h=s*.8/c.per,u=400,d=[],p=[0];for(let R=0;R<=u;R++)d.push(R/u);for(let R=1;R<=u;R++){let U=Ii(Nn(e(d[R]),e(d[R-1]))),N=(n(d[R])-n(d[R-1]))*(1+r)/2;p.push(p[R-1]+Math.hypot(U,N))}let f=R=>{let U=1;for(;U<u&&p[U]<R;)U++;let N=(R-p[U-1])/(p[U]-p[U-1]||1);return d[U-1]+N/u},v=0;if(!l)for(;v<u&&n(d[v])<h*.92;)v++;let m=u;if(a)for(;m>v&&n(d[m])<h*.92;)m--;let g=p[v],_=p[m],y=Math.max(2,Math.round((_-g)/.84)+1),x=[],b=[];for(let R=0;R<y;R++){let U=g+(_-g)*R/(y-1),N=f(U),z=Math.max(s,Math.round(n(N)*c.per/.8));if(R>0){let k=b[R-1];z=lh(z,Math.ceil(k/2),k*2)}b.push(z),x.push({s:N,a:U,count:z})}let M=null;x.forEach((R,U)=>{let N=R.count,z=[],k=[],X=null;if(U===0)for(let P=0;P<N;P++)z.push(Dn(o+P/N)),k.push(0);else{let P=M.length,$=N-P;X=new Array(P).fill(1);let V=(U*5+2)%P;$>0&&ah($,P,V).forEach(ce=>X[ce]=2),$<0&&ah(-$,P,V).forEach(ce=>X[ce]=0);for(let ce=0;ce<P;ce++){let J=M[ce],ee=M[(ce+1)%P],he=Ud(J,ee)||1/P,fe=J+he/2;X[ce]===1&&(z.push(Dn(fe)),k.push(ce+1)),X[ce]===2&&(z.push(Dn(fe-he/4)),k.push(ce+1),z.push(Dn(fe+he/4)),k.push(ce+1))}let ie=0,re=0;z.forEach((ce,J)=>{let ee=ce-J/N;ie+=Math.cos(ee*Pi),re+=Math.sin(ee*Pi)});let le=Math.atan2(re,ie)/Pi;z=z.map((ce,J)=>Dn(ce+.7*Dd(ce,le+J/N)))}if(R.actions=X,R.gaps=k,R.us=z,U>0){let P=M.length;R.instr={from:P,d:N-P,inc:X.map(($,V)=>$===2?V+1:0).filter(Boolean),skip:X.map(($,V)=>$===0?V+1:0).filter(Boolean)}}else R.instr={start:N};M=z});let I=[1,0,0];return x.forEach((R,U)=>{let N=R.s,z=e(N),k=t(N),X=Nn(I,Rt(k,ch(I,k)));Ii(X)<.001&&(X=[0,0,1]),X=On(X);let P=hh(X,k),$=R.count,V=Math.max(n(N),$*.8/c.per),ie=.004,re=(n(Math.min(1,N+ie))-n(Math.max(0,N-ie)))/(2*ie),le=Ii(Nn(e(Math.min(1,N+ie)),e(Math.max(0,N-ie))))/(2*ie)||1,ce=re/le;R.beads=R.us.map((J,ee)=>{let he=c.phi(J),fe=Math.cos(he),ue=Math.sin(he),A=_n(z,_n(Rt(X,V*fe),Rt(P,V*r*ue))),T=On(_n(Rt(X,r*fe),Rt(P,ue))),F=On(Nn(T,Rt(k,ce))),B=On(_n(Rt(X,-ue),Rt(P,r*fe)));return{u:J,gap:R.gaps[ee],p:A,n:F,t:B}}),R.radius=V}),{rows:x,closedEnd:a}}function zd(i,e){let t=On(i),n=Nn(e,Rt(t,ch(e,t)));Ii(n)<.001&&(n=[1,0,0]),n=On(n);let r=hh(n,t);return{X:n,Y:t,Z:r}}var Qa=(i,e)=>_n(_n(Rt(i.X,e[0]),Rt(i.Y,e[1])),Rt(i.Z,e[2])),eo=i=>[-i[0],i[1],i[2]];function ms(i,e,t){let n=Zt[i],r=n.H*e,s=n.r(e),a=t*Math.PI/180;return[s*Math.sin(a),r,s*Math.cos(a)*(n.flat||1)]}function xn(i){let e=Zt[i.body]||Zt.round,t=[],n=oh({pt:a=>[0,e.H*a,0],tan:()=>[0,1,0],r:e.r,flat:e.flat||1,minCount:6,closedEnd:!e.open,phase:.75});t.push({id:"body",slot:"body",kind:"body",colorRole:"body",woven:n,world:n.rows.map(a=>a.beads.map(o=>({p:o.p,n:o.n,t:o.t}))),closedEnd:!e.open});for(let a of ai){let o=i.parts[a]||"none",l=si[a]&&si[a][o]||[];for(let c of l){let h=c.shape,u=kd(h),d=Nd(h.prof),p=h.min||5,f=oh({pt:u.pt,tan:u.tan,r:d,flat:h.flat,minCount:p,closedEnd:!1,phase:.25,startAtTip:!0}),v=c.anchor,m=ms(i.body,v.h,v.az),g=zd(v.dir,v.wide),_=v.shift?_n([0,e.H*v.h,0],v.shift):Nn(m,Rt(On(v.dir),v.embed)),y=c.mirror?["R","L"]:[""];for(let x of y){let b=x==="L",M=f.rows.map(I=>I.beads.map(R=>{let U=_n(_,Qa(g,R.p)),N=Qa(g,R.n),z=Qa(g,R.t);return b&&(U=eo(U),N=eo(N),z=eo(z)),{p:U,n:N,t:z}}));t.push({id:c.id+(x?"."+x:""),baseId:c.id,side:x,slot:a,variant:o,colorRole:c.color,woven:f,world:M,mirrorOf:b?c.id+".R":null})}}}let r=[1e9,1e9,1e9],s=[-1e9,-1e9,-1e9];return t.forEach(a=>a.world.forEach(o=>o.forEach(l=>{for(let c=0;c<3;c++)r[c]=Math.min(r[c],l.p[c]),s[c]=Math.max(s[c],l.p[c])}))),{pieces:t,min:r,max:s,center:Rt(_n(r,s),.5),size:Nn(s,r)}}var Dt=(i,e,t)=>i+"|"+e+"|"+t;function gs(i,e){let t=i.pieceColors||{};return t[e.id]?t[e.id]:e.colorRole==="body"?i.color:Ne[e.colorRole]||i.color}function hn(i,e,t,n){return i.paint&&i.paint[Dt(e.id,t,n)]||gs(i,e)}function br(i,e,t){let n=e.pieces[0],r={},s=(c,h,u,d,p)=>{let f=[];n.world.forEach((v,m)=>v.forEach((g,_)=>{(!p||p(g))&&f.push([Ii(Nn(g.p,c)),m,_])})),f.sort((v,m)=>v[0]-m[0]),f.slice(0,h).forEach(([v,m,g])=>{v<=u&&(r[Dt("body",m,g)]=d)})},a=(c,h)=>ms(i.body,c,h);if(!t)return r;let o={chick:.6,cat:.62,bunny:.58,owl:.64,dog:.63,bear:.64,mouse:.6,fox:.64,pig:.66}[t]||.6,l={chick:24,cat:26,bunny:24,owl:27,dog:25,bear:24,mouse:24,fox:25,pig:27}[t]||24;if(t==="owl"){for(let c of[1,-1])s(a(o,c*l),9,1.5,Ne.cream);s(a(.36,0),10,2,Ne.cream)}t==="cat"&&s(a(.28,0),16,2.4,Ne.cream),t==="fox"&&s(a(.3,0),18,2.6,Ne.snow),t==="bear"&&s(a(.3,0),14,2.3,Ne.caramel);for(let c of[1,-1])s(a(o,c*l),1,1,Ne.ink);if(t!=="owl"&&t!=="pig"&&t!=="fox")for(let c of[1,-1])s(a(o-.12,c*(l+14)),2,1,Ne.blush);return r}function Mr(i,e){let t=yt[i],n={id:"d"+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36),name:e||i,figure:i,body:t.body,color:Ne[t.color],parts:{...t.parts},pieceColors:{},paint:{},created:Date.now(),updated:Date.now()},r=xn(n);if(n.paint=br(n,r,t.face),Object.assign(n.paint,vs(n,r,t.decor||t.face)),t.slotColors)for(let s of r.pieces)t.slotColors[s.slot]&&(n.pieceColors[s.id]=Ne[t.slotColors[s.slot]]);return n}function dh(i,e){let t=[];for(let n of e.pieces){if(n.side==="L")continue;let r=n.side==="R"?e.pieces.find(a=>a.id===n.baseId+".L"):null,s=!!r;r&&n.woven.rows.forEach((a,o)=>a.beads.forEach((l,c)=>{hn(i,n,o,c)!==hn(i,r,o,c)&&(s=!1)})),r&&s?t.push({piece:n,times:2,label:n.baseId}):(t.push({piece:n,times:1,label:n.baseId||n.id,side:n.side}),r&&t.push({piece:r,times:1,label:r.baseId,side:"L"}))}return t}function bn(i,e,t){return e.woven.rows[t].beads.map((n,r)=>hn(i,e,t,r))}function no(i,e){let t={};return e.pieces.forEach(n=>n.woven.rows.forEach((r,s)=>r.beads.forEach((a,o)=>{let l=hn(i,n,s,o);t[l]=(t[l]||0)+1}))),Object.entries(t).sort((n,r)=>r[1]-n[1])}function io(i){let e=0;return i.pieces.forEach(t=>t.woven.rows.forEach(n=>e+=n.count)),e}function to(i,e,t){let n=e.pieces[0],r=[],s=Zt[i.body].H;return n.world.forEach((a,o)=>a.forEach((l,c)=>{let h=l.p[1]/s,u=Math.atan2(l.p[0],l.p[2])*180/Math.PI;t==="belly"&&h>.1&&h<.48&&Math.abs(u)<42&&r.push(Dt("body",o,c)),t==="face"&&h>.45&&h<.78&&Math.abs(u)<40&&r.push(Dt("body",o,c))})),r}var Hd={beak:"beak",wings:"wings",feet:"feet",tail:"tail",top:"top",ears:"ears"};function ph(i,e){let t=yt[i.figure]?i.figure:"chick",n=Mr(t,e);if(i.body&&Zt[i.body]&&(n.body=i.body),i.parts)for(let o of ai)i.parts[o]&&si[o][i.parts[o]]&&(n.parts[o]=i.parts[o]);let r=i.colors||{};r.body&&(n.color=r.body);let s=xn(n);n.paint={},r.face&&to(n,s,"face").forEach(o=>n.paint[o]=r.face),r.belly&&to(n,s,"belly").forEach(o=>n.paint[o]=r.belly);let a=br(n,s,yt[t].face);for(let[o,l]of Object.entries(a))l===Ne.ink?n.paint[o]=r.eyes||Ne.ink:l===Ne.blush?r.cheeks!==null&&(n.paint[o]=r.cheeks||Ne.blush):!r.belly&&!r.face&&(n.paint[o]=l);for(let o of s.pieces){if(o.slot==="body")continue;let l=r[Hd[o.slot]];l&&(n.pieceColors[o.id]=l)}for(let[o,l]of Object.entries(vs(n,s,yt[t].face)))!o.startsWith("body|")&&!(o.startsWith("tail|")&&r.tail&&r.tail!==r.body)&&(n.paint[o]=l);for(let o of Object.keys(n.paint))n.paint[o]===n.color&&delete n.paint[o];return n}function vs(i,e,t){let n={},r=(Zt[i.body]||Zt.round).H,s=e.pieces[0],a=o=>s.world.forEach((l,c)=>l.forEach((h,u)=>{let d=o(h.p[1]/r,c,u,l.length,h);d&&(n[Dt("body",c,u)]=d)}));return t==="bauble"&&a(o=>Math.abs(o-.5)<.055?Ne.snow:Math.abs(o-.36)<.03||Math.abs(o-.64)<.03?Ne.honey:null),t==="tree"&&a((o,l,c,h)=>l%2===1&&o>.12&&o<.85&&(c*7+l*3)%5===0?[Ne.berry,Ne.honey,Ne.sky,Ne.snow][(c+l)%4]:null),t==="berry"&&a((o,l,c)=>o>.12&&o<.86&&l%2===1&&(c+(l>>1))%4===0?Ne.butter:null),t==="bag"&&a(o=>o>.66&&o<.76?Ne.snow:o>.8?Ne.ocean:null),t==="fox"&&e.pieces.filter(o=>o.slot==="tail").forEach(o=>o.woven.rows.forEach((l,c)=>{c<3&&l.beads.forEach((h,u)=>n[Dt(o.id,c,u)]=Ne.snow)})),["dog","bear","fox"].includes(t)&&e.pieces.filter(o=>o.slot==="beak"&&o.id==="snout").forEach(o=>{{let l=o.world[0],c=l.map(u=>u.p[1]),h=c.reduce((u,d)=>u+d,0)/c.length;l.forEach((u,d)=>{u.p[1]>=h-.05&&(n[Dt(o.id,0,d)]=Ne.ink)})}}),t==="pig"&&e.pieces.filter(o=>o.slot==="beak"&&o.id==="snout").forEach(o=>o.woven.rows[0].beads.forEach((l,c)=>n[Dt(o.id,0,c)]=c%2?Ne.berry:Ne.coral)),t==="mouse-off"&&e.pieces.filter(o=>o.slot==="ears").forEach(o=>o.woven.rows.forEach((l,c)=>{c<2&&l.beads.forEach((h,u)=>n[Dt(o.id,c,u)]=Ne.blush)})),n}function fh(i,e){let t=yt[e];if(!t||t.cat!=="animal")return i;let n={color:i.color,slotColors:{}};for(let[c,h]of Object.entries(i.pieceColors||{})){let u=Object.keys(si).find(d=>Object.values(si[d]).some(p=>p.some(f=>c.split(".")[0]===f.id)));u&&(n.slotColors[u]=h)}let r=i.paint||{},s=Object.entries(r).filter(([c,h])=>c.startsWith("body|")&&h!==Ne.ink&&h!==Ne.blush);i.figure=e,i.body=t.body,i.parts={...t.parts},i.pieceColors={};let a=xn(i);i.paint={};let o={};s.forEach(([,c])=>o[c]=(o[c]||0)+1);let l=Object.entries(o).sort((c,h)=>h[1]-c[1])[0];l&&l[1]>8&&to(i,a,"belly").forEach(c=>i.paint[c]=l[0]),Object.assign(i.paint,br(i,a,t.face));for(let c of a.pieces)c.slot!=="body"&&n.slotColors[c.slot]&&(i.pieceColors[c.id]=n.slotColors[c.slot]);return i.updated=Date.now(),i}var Gd=0,gc=1,Aa=2;var mi=100,Wd=101,Xd=102;var jd=200,$d=201,qd=202,Yd=203,Ho=204,Vo=205,Zd=206,Jd=207,Kd=208,Qd=209,ep=210,tp=211,np=212,ip=213,rp=214,sp=0,ap=1,op=2,lp=3,cp=4,hp=5,up=6,dp=7;var wu=7;var Tu=300,Ji=301,Ki=302,Go=303,Wo=304,Ca=306,Xo=1e3,Br=1001,jo=1002,tn=1003,pp=1004;var ys=1005;var Cn=1006,ro=1007;var $i=1008;var Xn=1009,Eu=1010,Au=1011,Fr=1012,vc=1013,yi=1014,dn=1015,Jr=1016,yc=1017,_c=1018,Qi=1020,Cu=35902,Ru=1021,Pu=1022,pn=1023,Iu=1024,Lu=1025,kr=1026,er=1027,xc=1028,bc=1029,Uu=1030,Mc=1031;var Sc=1033,Ys=33776,Zs=33777,Js=33778,Ks=33779,$o=35840,qo=35841,Yo=35842,Zo=35843,Jo=36196,Ko=37492,Qo=37496,el=37808,tl=37809,nl=37810,il=37811,rl=37812,sl=37813,al=37814,ol=37815,ll=37816,cl=37817,hl=37818,ul=37819,dl=37820,pl=37821,Qs=36492,fl=36494,ml=36495,Du=36283,gl=36284,vl=36285,yl=36286;var ta=2300,_l=2301,so=2302,mh=2400,gh=2401,vh=2402;var ji="",Et="srgb",hr="srgb-linear",Ra="linear",Ye="srgb";var Li=7680;var fp=512,mp=513,gp=514,vp=515,yp=516,_p=517,xp=518,bp=519,yh=35044;var _h="300 es",tr=2e3,na=2001,jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ea=Math.PI/180,xl=180/Math.PI;function ur(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(bt[255&i]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]+"-"+bt[255&e]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[63&t|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[255&n]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function Mp(i,e){return(i%e+e)%e}function ao(i,e,t){return(1-t)*i+t*e}function Sr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],v=r[0],m=r[3],g=r[6],_=r[1],y=r[4],x=r[7],b=r[2],M=r[5],I=r[8];return s[0]=a*v+o*_+l*b,s[3]=a*m+o*y+l*M,s[6]=a*g+o*x+l*I,s[1]=c*v+h*_+u*b,s[4]=c*m+h*y+u*M,s[7]=c*g+h*x+u*I,s[2]=d*v+p*_+f*b,s[5]=d*m+p*y+f*M,s[8]=d*g+p*x+f*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+n*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=u*v,e[1]=(r*c-h*n)*v,e[2]=(o*n-r*a)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(oo.makeScale(e,t)),this}rotate(e){return this.premultiply(oo.makeRotation(-e)),this}translate(e,t){return this.premultiply(oo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oo=new Ue;function Nu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sp(){let i=ia("canvas");return i.style.display="block",i}var xh={};function Ur(i){i in xh||(xh[i]=!0,console.warn(i))}var je={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(i,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Ye&&(i.r=Rn(i.r),i.g=Rn(i.g),i.b=Rn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ye&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ji?Ra:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Rn(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Yi(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var bh=[.64,.33,.3,.6,.15,.06],Mh=[.2126,.7152,.0722],Sh=[.3127,.329],wh=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Ui;je.define({[hr]:{primaries:bh,whitePoint:Sh,transfer:Ra,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:Mh,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:bh,whitePoint:Sh,transfer:Ye,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:Mh,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}});var bl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ui===void 0&&(Ui=ia("canvas")),Ui.width=e.width,Ui.height=e.height;let n=Ui.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ui}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Rn(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Rn(t[n]/255)):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wp=0,ra=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(lo(r[a].image)):s.push(lo(r[a]))}else s=lo(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tp=0,It=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=ur(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xo:e.x=e.x-Math.floor(e.x);break;case Br:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Xo:e.y=e.y-Math.floor(e.y);break;case Br:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null,It.DEFAULT_MAPPING=Tu,It.DEFAULT_ANISOTROPY=1;var rt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(p+1)/2,b=(g+1)/2,M=(h+d)/4,I=(u+v)/4,R=(f+m)/4;return y>x&&y>b?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=M/n,s=I/n):x>b?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=M/r,s=R/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=I/s,r=R/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends jn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new It(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ra(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sa=class extends It{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=Br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends It{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=Br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ht=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],p=s[a+1],f=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(u!==v||l!==d||c!==p||h!==f){let m=1-o,g=l*d+c*p+h*f+u*v,_=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let b=Math.sqrt(y),M=Math.atan2(b,g*_);m=Math.sin(m*M)/b,o=Math.sin(o*M)/b}let x=o*_;if(l=l*m+d*x,c=c*m+p*x,h=h*m+f*x,u=u*m+v*x,m===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return co.copy(this).projectOnVector(e),this.sub(co)}reflect(e){return this.sub(co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},co=new C,Eh=new Ht,rn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kt):Kt.fromBufferAttribute(s,a),Kt.applyMatrix4(e.matrixWorld),this.expandByPoint(Kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_s.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_s.copy(n.boundingBox)),_s.applyMatrix4(e.matrixWorld),this.union(_s)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kt),Kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),xs.subVectors(this.max,wr),Di.subVectors(e.a,wr),Ni.subVectors(e.b,wr),Oi.subVectors(e.c,wr),Bn.subVectors(Ni,Di),Fn.subVectors(Oi,Ni),li.subVectors(Di,Oi);let t=[0,-Bn.z,Bn.y,0,-Fn.z,Fn.y,0,-li.z,li.y,Bn.z,0,-Bn.x,Fn.z,0,-Fn.x,li.z,0,-li.x,-Bn.y,Bn.x,0,-Fn.y,Fn.x,0,-li.y,li.x,0];return!!ho(t,Di,Ni,Oi,xs)&&(t=[1,0,0,0,1,0,0,0,1],!!ho(t,Di,Ni,Oi,xs)&&(bs.crossVectors(Bn,Fn),t=[bs.x,bs.y,bs.z],ho(t,Di,Ni,Oi,xs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Kt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mn=[new C,new C,new C,new C,new C,new C,new C,new C],Kt=new C,_s=new rn,Di=new C,Ni=new C,Oi=new C,Bn=new C,Fn=new C,li=new C,wr=new C,xs=new C,bs=new C,ci=new C;function ho(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ci.fromArray(i,s);let o=r.x*Math.abs(ci.x)+r.y*Math.abs(ci.y)+r.z*Math.abs(ci.z),l=e.dot(ci),c=t.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ep=new rn,Tr=new C,uo=new C,sn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ep.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Tr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(uo)),this.expandByPoint(Tr.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Sn=new C,po=new C,Ms=new C,kn=new C,fo=new C,Ss=new C,mo=new C,_i=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){po.copy(e).add(t).multiplyScalar(.5),Ms.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(po);let s=.5*e.distanceTo(t),a=-this.direction.dot(Ms),o=kn.dot(this.direction),l=-kn.dot(Ms),c=kn.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(po).addScaledVector(Ms,d),p}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);let n=Sn.dot(this.direction),r=Sn.dot(Sn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,n,r,s){fo.subVectors(t,e),Ss.subVectors(n,e),mo.crossVectors(fo,Ss);let a,o=this.direction.dot(mo);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}kn.subVectors(this.origin,e);let l=a*this.direction.dot(Ss.crossVectors(kn,Ss));if(l<0)return null;let c=a*this.direction.dot(fo.cross(kn));if(c<0||l+c>o)return null;let h=-a*kn.dot(mo);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class i{constructor(e,t,n,r,s,a,o,l,c,h,u,d,p,f,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,d,p,f,v,m)}set(e,t,n,r,s,a,o,l,c,h,u,d,p,f,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Bi.setFromMatrixColumn(e,0).length(),s=1/Bi.setFromMatrixColumn(e,1).length(),a=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d+v*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,v=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ap,e,Cp)}lookAt(e,t,n){let r=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),zn.crossVectors(n,Nt),zn.lengthSq()===0&&(Math.abs(n.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),zn.crossVectors(n,Nt)),zn.normalize(),ws.crossVectors(Nt,zn),r[0]=zn.x,r[4]=ws.x,r[8]=Nt.x,r[1]=zn.y,r[5]=ws.y,r[9]=Nt.y,r[2]=zn.z,r[6]=ws.z,r[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],v=n[6],m=n[10],g=n[14],_=n[3],y=n[7],x=n[11],b=n[15],M=r[0],I=r[4],R=r[8],U=r[12],N=r[1],z=r[5],k=r[9],X=r[13],P=r[2],$=r[6],V=r[10],ie=r[14],re=r[3],le=r[7],ce=r[11],J=r[15];return s[0]=a*M+o*N+l*P+c*re,s[4]=a*I+o*z+l*$+c*le,s[8]=a*R+o*k+l*V+c*ce,s[12]=a*U+o*X+l*ie+c*J,s[1]=h*M+u*N+d*P+p*re,s[5]=h*I+u*z+d*$+p*le,s[9]=h*R+u*k+d*V+p*ce,s[13]=h*U+u*X+d*ie+p*J,s[2]=f*M+v*N+m*P+g*re,s[6]=f*I+v*z+m*$+g*le,s[10]=f*R+v*k+m*V+g*ce,s[14]=f*U+v*X+m*ie+g*J,s[3]=_*M+y*N+x*P+b*re,s[7]=_*I+y*z+x*$+b*le,s[11]=_*R+y*k+x*V+b*ce,s[15]=_*U+y*X+x*ie+b*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],v=e[13],m=e[14],g=e[15],_=u*m*c-v*d*c+v*l*p-o*m*p-u*l*g+o*d*g,y=f*d*c-h*m*c-f*l*p+a*m*p+h*l*g-a*d*g,x=h*v*c-f*u*c+f*o*p-a*v*p-h*o*g+a*u*g,b=f*u*l-h*v*l-f*o*d+a*v*d+h*o*m-a*u*m,M=t*_+n*y+r*x+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/M;return e[0]=_*I,e[1]=(v*d*s-u*m*s-v*r*p+n*m*p+u*r*g-n*d*g)*I,e[2]=(o*m*s-v*l*s+v*r*c-n*m*c-o*r*g+n*l*g)*I,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*p-n*l*p)*I,e[4]=y*I,e[5]=(h*m*s-f*d*s+f*r*p-t*m*p-h*r*g+t*d*g)*I,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*g-t*l*g)*I,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*p+t*l*p)*I,e[8]=x*I,e[9]=(f*u*s-h*v*s-f*n*p+t*v*p+h*n*g-t*u*g)*I,e[10]=(a*v*s-f*o*s+f*n*c-t*v*c-a*n*g+t*o*g)*I,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*I,e[12]=b*I,e[13]=(h*v*r-f*u*r+f*n*d-t*v*d-h*n*m+t*u*m)*I,e[14]=(f*o*r-a*v*r-f*n*l+t*v*l+a*n*m-t*o*m)*I,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*d+t*o*d)*I,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,v=a*h,m=a*u,g=o*u,_=l*c,y=l*h,x=l*u,b=n.x,M=n.y,I=n.z;return r[0]=(1-(v+g))*b,r[1]=(p+x)*b,r[2]=(f-y)*b,r[3]=0,r[4]=(p-x)*M,r[5]=(1-(d+g))*M,r[6]=(m+_)*M,r[7]=0,r[8]=(f+y)*I,r[9]=(m-_)*I,r[10]=(1-(d+v))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Bi.set(r[0],r[1],r[2]).length(),a=Bi.set(r[4],r[5],r[6]).length(),o=Bi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Qt.copy(this);let l=1/s,c=1/a,h=1/o;return Qt.elements[0]*=l,Qt.elements[1]*=l,Qt.elements[2]*=l,Qt.elements[4]*=c,Qt.elements[5]*=c,Qt.elements[6]*=c,Qt.elements[8]*=h,Qt.elements[9]*=h,Qt.elements[10]*=h,t.setFromRotationMatrix(Qt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),p,f;if(o===tr)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==na)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(a-s),d=(t+e)*c,p=(n+r)*h,f,v;if(o===tr)f=(a+s)*u,v=-2*u;else{if(o!==na)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bi=new C,Qt=new Ae,Ap=new C(0,0,0),Cp=new C(1,1,1),zn=new C,ws=new C,Nt=new C,Ah=new Ae,Ch=new Ht,Vt=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vt.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Rp=0,Rh=new C,Fi=new Ht,wn=new Ae,Ts=new C,Er=new C,Pp=new C,Ip=new Ht,Ph=new C(1,0,0),Ih=new C(0,1,0),Lh=new C(0,0,1),Uh={type:"added"},Lp={type:"removed"},ki={type:"childadded",child:null},go={type:"childremoved",child:null},St=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Vt,n=new Ht,r=new C(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Ue}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(Ph,e)}rotateY(e){return this.rotateOnAxis(Ih,e)}rotateZ(e){return this.rotateOnAxis(Lh,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ph,e)}translateY(e){return this.translateOnAxis(Ih,e)}translateZ(e){return this.translateOnAxis(Lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ts.copy(e):Ts.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(Er,Ts,this.up):wn.lookAt(Ts,Er,this.up),this.quaternion.setFromRotationMatrix(wn),r&&(wn.extractRotation(r.matrixWorld),Fi.setFromRotationMatrix(wn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),ki.child=e,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lp),go.child=e,this.dispatchEvent(go),go.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,Pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};St.DEFAULT_UP=new C(0,1,0),St.DEFAULT_MATRIX_AUTO_UPDATE=!0,St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=new C,Tn=new C,vo=new C,En=new C,zi=new C,Hi=new C,Dh=new C,yo=new C,_o=new C,xo=new C,bo=new rt,Mo=new rt,So=new rt,Gn=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),en.subVectors(e,t),r.cross(en);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){en.subVectors(r,t),Tn.subVectors(n,t),vo.subVectors(e,t);let a=en.dot(en),o=en.dot(Tn),l=en.dot(vo),c=Tn.dot(Tn),h=Tn.dot(vo),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,En)!==null&&En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,En.x),l.addScaledVector(a,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return bo.setScalar(0),Mo.setScalar(0),So.setScalar(0),bo.fromBufferAttribute(e,t),Mo.fromBufferAttribute(e,n),So.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(bo,s.x),a.addScaledVector(Mo,s.y),a.addScaledVector(So,s.z),a}static isFrontFacing(e,t,n,r){return en.subVectors(n,t),Tn.subVectors(e,t),en.cross(Tn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),.5*en.cross(Tn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;zi.subVectors(r,n),Hi.subVectors(s,n),yo.subVectors(e,n);let l=zi.dot(yo),c=Hi.dot(yo);if(l<=0&&c<=0)return t.copy(n);_o.subVectors(e,r);let h=zi.dot(_o),u=Hi.dot(_o);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(zi,a);xo.subVectors(e,s);let p=zi.dot(xo),f=Hi.dot(xo);if(f>=0&&p<=f)return t.copy(s);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Hi,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Dh.subVectors(s,r),o=(u-h)/(u-h+(p-f)),t.copy(r).addScaledVector(Dh,o);let g=1/(m+v+d);return a=v*g,o=d*g,t.copy(n).addScaledVector(zi,a).addScaledVector(Hi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Es={h:0,s:0,l:0};function wo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=je.workingColorSpace){if(e=Mp(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=wo(a,s,e+1/3),this.g=wo(a,s,e),this.b=wo(a,s,e-1/3)}return je.toWorkingColorSpace(this,r),this}setStyle(e,t=Et){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=Ou[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return je.fromWorkingColorSpace(Mt.copy(this),e),65536*Math.round(_t(255*Mt.r,0,255))+256*Math.round(_t(255*Mt.g,0,255))+Math.round(_t(255*Mt.b,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(Mt.copy(this),t);let n=Mt.r,r=Mt.g,s=Mt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(Mt.copy(this),t),e.r=Mt.r,e.g=Mt.g,e.b=Mt.b,e}getStyle(e=Et){je.fromWorkingColorSpace(Mt.copy(this),e);let t=Mt.r,n=Mt.g,r=Mt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(Es);let n=ao(Hn.h,Es.h,t),r=ao(Hn.s,Es.s,t),s=ao(Hn.l,Es.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mt=new Pe;Pe.NAMES=Ou;var Up=0,$n=class extends jn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ur(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Vo,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qn=class extends $n{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lg=Dp();function Dp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var ht=new C,As=new ae,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yh,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)As.fromBufferAttribute(this,t),As.applyMatrix3(e),this.setXY(t,As.x,As.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix3(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix4(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyNormalMatrix(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.transformDirection(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Sr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),r=Pt(r,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yh&&(e.usage=this.usage),e}};var aa=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oa=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ce=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Np=0,zt=new Ae,To=new St,Vi=new C,Ot=new rn,Ar=new rn,gt=new C,Qe=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nu(e)?oa:aa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ue().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zt.makeRotationFromQuaternion(e),this.applyMatrix4(zt),this}rotateX(e){return zt.makeRotationX(e),this.applyMatrix4(zt),this}rotateY(e){return zt.makeRotationY(e),this.applyMatrix4(zt),this}rotateZ(e){return zt.makeRotationZ(e),this.applyMatrix4(zt),this}translate(e,t,n){return zt.makeTranslation(e,t,n),this.applyMatrix4(zt),this}scale(e,t,n){return zt.makeScale(e,t,n),this.applyMatrix4(zt),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Ot.setFromBufferAttribute(s),this.morphTargetsRelative?(gt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(gt),gt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(gt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new C,1/0);if(e){let n=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(gt.addVectors(Ot.min,Ar.min),Ot.expandByPoint(gt),gt.addVectors(Ot.max,Ar.max),Ot.expandByPoint(gt)):(Ot.expandByPoint(Ar.min),Ot.expandByPoint(Ar.max))}Ot.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)gt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(gt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gt.fromBufferAttribute(o,c),l&&(Vi.fromBufferAttribute(e,c),gt.add(Vi)),r=Math.max(r,n.distanceToSquared(gt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new C,l[R]=new C;let c=new C,h=new C,u=new C,d=new ae,p=new ae,f=new ae,v=new C,m=new C;function g(R,U,N){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,N),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,U),f.fromBufferAttribute(s,N),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let z=1/(p.x*f.y-f.x*p.y);isFinite(z)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(z),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(z),o[R].add(v),o[U].add(v),o[N].add(v),l[R].add(m),l[U].add(m),l[N].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,U=_.length;R<U;++R){let N=_[R],z=N.start;for(let k=z,X=z+N.count;k<X;k+=3)g(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new C,x=new C,b=new C,M=new C;function I(R){b.fromBufferAttribute(r,R),M.copy(b);let U=o[R];y.copy(U),y.sub(b.multiplyScalar(b.dot(U))).normalize(),x.crossVectors(M,U);let N=x.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,N)}for(let R=0,U=_.length;R<U;++R){let N=_[R],z=N.start;for(let k=z,X=z+N.count;k<X;k+=3)I(e.getX(k+0)),I(e.getX(k+1)),I(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new C,s=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gt.fromBufferAttribute(e,t),gt.normalize(),e.setXYZ(t,gt.x,gt.y,gt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new Bt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nh=new Ae,hi=new _i,Cs=new sn,Oh=new C,Rs=new C,Ps=new C,Is=new C,Eo=new C,Ls=new C,Bh=new C,Us=new C,qe=class extends St{constructor(e=new Qe,t=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ls.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Eo.fromBufferAttribute(u,e),a?Ls.addScaledVector(Eo,h):Ls.addScaledVector(Eo.sub(t),h))}t.add(Ls)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(s),hi.copy(e.ray).recast(e.near),Cs.containsPoint(hi.origin)===!1&&(hi.intersectSphere(Cs,Oh)===null||hi.origin.distanceToSquared(Oh)>(e.far-e.near)**2))return;Nh.copy(s).invert(),hi.copy(e.ray).applyMatrix4(Nh),n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,hi)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=a[m.materialIndex];for(let _=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));_<y;_+=3)r=Ds(this,g,e,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);f<v;f+=3)r=Ds(this,a,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=a[m.materialIndex];for(let _=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));_<y;_+=3)r=Ds(this,g,e,n,c,h,u,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);f<v;f+=3)r=Ds(this,a,e,n,c,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function Ds(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Rs),i.getVertexPosition(l,Ps),i.getVertexPosition(c,Is);let h=(function(u,d,p,f,v,m,g,_){let y;if(y=d.side===1?f.intersectTriangle(g,m,v,!0,_):f.intersectTriangle(v,m,g,d.side===0,_),y===null)return null;Us.copy(_),Us.applyMatrix4(u.matrixWorld);let x=p.ray.origin.distanceTo(Us);return x<p.near||x>p.far?null:{distance:x,point:Us.clone(),object:u}})(i,e,t,n,Rs,Ps,Is,Bh);if(h){let u=new C;Gn.getBarycoord(Bh,Rs,Ps,Is,u),r&&(h.uv=Gn.getInterpolatedAttribute(r,o,l,c,u,new ae)),s&&(h.uv1=Gn.getInterpolatedAttribute(s,o,l,c,u,new ae)),a&&(h.normal=Gn.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};Gn.getNormal(Rs,Ps,Is,d.normal),h.face=d,h.barycoord=u}return h}var nr=class i extends Qe{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(v,m,g,_,y,x,b,M,I,R,U){let N=x/I,z=b/R,k=x/2,X=b/2,P=M/2,$=I+1,V=R+1,ie=0,re=0,le=new C;for(let ce=0;ce<V;ce++){let J=ce*z-X;for(let ee=0;ee<$;ee++){let he=ee*N-k;le[v]=he*_,le[m]=J*y,le[g]=P,c.push(le.x,le.y,le.z),le[v]=0,le[m]=0,le[g]=M>0?1:-1,h.push(le.x,le.y,le.z),u.push(ee/I),u.push(1-ce/R),ie+=1}}for(let ce=0;ce<R;ce++)for(let J=0;J<I;J++){let ee=d+J+$*ce,he=d+J+$*(ce+1),fe=d+(J+1)+$*(ce+1),ue=d+(J+1)+$*ce;l.push(ee,he,ue),l.push(he,fe,ue),re+=6}o.addGroup(p,re,U),p+=re,d+=ie}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,r,a,2),f("x","z","y",1,-1,e,n,-t,r,a,3),f("x","y","z",1,-1,e,t,n,r,s,4),f("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Tt(i){let e={};for(let t=0;t<i.length;t++){let n=ir(i[t]);for(let r in n)e[r]=n[r]}return e}function Bu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Op={clone:ir,merge:Tt},fn=class extends $n{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Hr=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=tr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vn=new C,Fh=new ae,kh=new ae,At=class extends Hr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*xl*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ea*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*xl*Math.atan(Math.tan(.5*ea*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,Fh,kh),t.subVectors(kh,Fh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ea*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gi=-90,wl=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new At(Gi,1,e,t);r.layers=this.layers,this.add(r);let s=new At(Gi,1,e,t);s.layers=this.layers,this.add(s);let a=new At(Gi,1,e,t);a.layers=this.layers,this.add(a);let o=new At(Gi,1,e,t);o.layers=this.layers,this.add(o);let l=new At(Gi,1,e,t);l.layers=this.layers,this.add(l);let c=new At(Gi,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===tr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==na)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},la=class extends It{constructor(e,t,n,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Ji,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tl=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new la(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nr(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new qe(r,s),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=Cn),new wl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Ao=new C,Bp=new C,Fp=new Ue,An=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ao.subVectors(n,t).cross(Bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ao),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fp.getNormalMatrix(e),r=this.coplanarPoint(Ao).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ui=new sn,Ns=new C,rr=class{constructor(e=new An,t=new An,n=new An,r=new An,s=new An,a=new An){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],f=r[9],v=r[10],m=r[11],g=r[12],_=r[13],y=r[14],x=r[15];if(n[0].setComponents(l-s,d-c,m-p,x-g).normalize(),n[1].setComponents(l+s,d+c,m+p,x+g).normalize(),n[2].setComponents(l+a,d+h,m+f,x+_).normalize(),n[3].setComponents(l-a,d-h,m-f,x-_).normalize(),n[4].setComponents(l-o,d-u,m-v,x-y).normalize(),t===tr)n[5].setComponents(l+o,d+u,m+v,x+y).normalize();else{if(t!==na)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,v,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ns.x=r.normal.x>0?e.max.x:e.min.x,Ns.y=r.normal.y>0?e.max.y:e.min.y,Ns.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Fu(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function kp(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var Yn=class i extends Qe{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let y=0;y<c;y++){let x=y*u-s;f.push(x,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let y=_+c*g,x=_+c*(g+1),b=_+1+c*(g+1),M=_+1+c*g;p.push(y,x,M),p.push(x,b,M)}this.setIndex(p),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Oe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},de={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},un={basic:{uniforms:Tt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Tt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Tt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Tt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Tt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Tt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Tt([de.points,de.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Tt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Tt([de.common,de.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Tt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Tt([de.sprite,de.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Tt([de.common,de.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Tt([de.lights,de.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};un.physical={uniforms:Tt([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Os={r:0,b:0,g:0},di=new Vt,zp=new Ae;function Hp(i,e,t,n,r,s,a){let o=new Pe(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(Os,Bu(i)),n.buffers.color.setClear(Os.r,Os.g,Os.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let g=!1,_=f(m);_===null?v(o,h):_&&_.isColor&&(v(_,1),g=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(m,g){let _=f(g);_&&(_.isCubeTexture||_.mapping===Ca)?(c===void 0&&(c=new qe(new nr(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:ir(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,x,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),di.copy(g.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zp.makeRotationFromEuler(di)),c.material.toneMapped=je.getTransfer(_.colorSpace)!==Ye,u===_&&d===_.version&&p===i.toneMapping||(c.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new qe(new Yn(2,2),new fn({name:"BackgroundMaterial",uniforms:ir(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=je.getTransfer(_.colorSpace)!==Ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),u===_&&d===_.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Vp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(g){return i.bindVertexArray(g)}function l(g){return i.deleteVertexArray(g)}function c(g){let _=[],y=[],x=[];for(let b=0;b<t;b++)_[b]=0,y[b]=0,x[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:y,attributeDivisors:x,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let _=0,y=g.length;_<y;_++)g[_]=0}function u(g){d(g,0)}function d(g,_){let y=s.newAttributes,x=s.enabledAttributes,b=s.attributeDivisors;y[g]=1,x[g]===0&&(i.enableVertexAttribArray(g),x[g]=1),b[g]!==_&&(i.vertexAttribDivisor(g,_),b[g]=_)}function p(){let g=s.newAttributes,_=s.enabledAttributes;for(let y=0,x=_.length;y<x;y++)_[y]!==g[y]&&(i.disableVertexAttribArray(y),_[y]=0)}function f(g,_,y,x,b,M,I){I===!0?i.vertexAttribIPointer(g,_,y,b,M):i.vertexAttribPointer(g,_,y,x,b,M)}function v(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,_,y,x,b){let M=!1,I=(function(R,U,N){let z=N.wireframe===!0,k=n[R.id];k===void 0&&(k={},n[R.id]=k);let X=k[U.id];X===void 0&&(X={},k[U.id]=X);let P=X[z];return P===void 0&&(P=c(i.createVertexArray()),X[z]=P),P})(x,y,_);s!==I&&(s=I,o(s.object)),M=(function(R,U,N,z){let k=s.attributes,X=U.attributes,P=0,$=N.getAttributes();for(let V in $)if($[V].location>=0){let ie=k[V],re=X[V];if(re===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(re=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(re=R.instanceColor)),ie===void 0||ie.attribute!==re||re&&ie.data!==re.data)return!0;P++}return s.attributesNum!==P||s.index!==z})(g,x,y,b),M&&(function(R,U,N,z){let k={},X=U.attributes,P=0,$=N.getAttributes();for(let V in $)if($[V].location>=0){let ie=X[V];ie===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor));let re={};re.attribute=ie,ie&&ie.data&&(re.data=ie.data),k[V]=re,P++}s.attributes=k,s.attributesNum=P,s.index=z})(g,x,y,b),b!==null&&e.update(b,i.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(R,U,N,z){h();let k=z.attributes,X=N.getAttributes(),P=U.defaultAttributeValues;for(let $ in X){let V=X[$];if(V.location>=0){let ie=k[$];if(ie===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor)),ie!==void 0){let re=ie.normalized,le=ie.itemSize,ce=e.get(ie);if(ce===void 0)continue;let J=ce.buffer,ee=ce.type,he=ce.bytesPerElement,fe=ee===i.INT||ee===i.UNSIGNED_INT||ie.gpuType===vc;if(ie.isInterleavedBufferAttribute){let ue=ie.data,A=ue.stride,T=ie.offset;if(ue.isInstancedInterleavedBuffer){for(let F=0;F<V.locationSize;F++)d(V.location+F,ue.meshPerAttribute);R.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let F=0;F<V.locationSize;F++)u(V.location+F);i.bindBuffer(i.ARRAY_BUFFER,J);for(let F=0;F<V.locationSize;F++)f(V.location+F,le/V.locationSize,ee,re,A*he,(T+le/V.locationSize*F)*he,fe)}else{if(ie.isInstancedBufferAttribute){for(let ue=0;ue<V.locationSize;ue++)d(V.location+ue,ie.meshPerAttribute);R.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ue=0;ue<V.locationSize;ue++)u(V.location+ue);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ue=0;ue<V.locationSize;ue++)f(V.location+ue,le/V.locationSize,ee,re,le*he,le/V.locationSize*ue*he,fe)}}else if(P!==void 0){let re=P[$];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(V.location,re);break;case 3:i.vertexAttrib3fv(V.location,re);break;case 4:i.vertexAttrib4fv(V.location,re);break;default:i.vertexAttrib1fv(V.location,re)}}}}p()})(g,_,y,x),b!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in n){let _=n[g];for(let y in _){let x=_[y];for(let b in x)l(x[b].object),delete x[b];delete _[y]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let _=n[g.id];for(let y in _){let x=_[y];for(let b in x)l(x[b].object),delete x[b];delete _[y]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let _ in n){let y=n[_];if(y[g.id]===void 0)continue;let x=y[g.id];for(let b in x)l(x[b].object),delete x[b];delete y[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Gp(i,e,t){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function Wp(i,e,t,n){let r;function s(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===pn||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Jr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Xn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==dn&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function Xp(i){let e=this,t=null,n=0,r=!1,s=!1,a=new An,o=new Ue,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,p!==!0||v===null){let m=d+4*f,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let _=0,y=d;_!==f;++_,y+=4)a.copy(h[_]).applyMatrix4(g,o),a.normal.toArray(v,y),v[y+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=i.get(h);if(!r||p===null||p.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=s?0:n,_=4*g,y=m.clippingState||null;l.value=y,y=c(p,u,_,d);for(let x=0;x!==_;++x)y[x]=t[x];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function jp(i){let e=new WeakMap;function t(r,s){return s===Go?r.mapping=Ji:s===Wo&&(r.mapping=Ki),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===Go||s===Wo){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Tl(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var ca=class extends Hr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zh=[.125,.215,.35,.446,.526,.582],Cr=20,Co=new ca,Hh=new Pe,Ro=null,Po=0,Io=0,Lo=!1,fi=(1+Math.sqrt(5))/2,Wi=1/fi,Vh=[new C(-fi,Wi,0),new C(fi,Wi,0),new C(-Wi,0,fi),new C(Wi,0,fi),new C(0,fi,-Wi),new C(0,fi,Wi),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],sr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Ro=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ro,Po,Io),this._renderer.xr.enabled=Lo,e.scissorTest=!1,Bs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ji||e.mapping===Ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ro=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Jr,format:pn,colorSpace:hr,depthBuffer:!1},r=Gh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+zh.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=zh[d-a+4-1]:d===0&&(f=0),c.push(f);let v=1/(p-2),m=-v,g=1+v,_=[m,m,g,m,g,g,m,m,g,g,m,g],y=6,x=6,b=3,M=2,I=1,R=new Float32Array(b*x*y),U=new Float32Array(M*x*y),N=new Float32Array(I*x*y);for(let k=0;k<y;k++){let X=k%3*2/3-1,P=k>2?0:-1,$=[X,P,0,X+2/3,P,0,X+2/3,P+1,0,X,P,0,X+2/3,P+1,0,X,P+1,0];R.set($,b*x*k),U.set(_,M*x*k);let V=[k,k,k,k,k,k];N.set(V,I*x*k)}let z=new Qe;z.setAttribute("position",new Bt(R,b)),z.setAttribute("uv",new Bt(U,M)),z.setAttribute("faceIndex",new Bt(N,I)),o.push(z),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Cr),h=new C(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Cr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:wc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new qe(this._lodPlanes[0],e);this._renderer.compile(t,Co)}_sceneToCubeUV(e,t,n,r){let s=new At(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Hh),l.toneMapping=0,l.autoClear=!1;let u=new qn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new qe(new nr,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(Hh),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):m===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let g=this._cubeSize;Bs(r,m*g,v>2?g:0,g,g),l.setRenderTarget(r),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ji||e.mapping===Ki;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wh());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new qe(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Bs(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Co)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Vh[(r-s-1)%Vh.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new qe(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,v=isFinite(s)?1+Math.floor(3*f):Cr;v>Cr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let x=0;x<Cr;++x){let b=x/f,M=Math.exp(-b*b/2);m.push(M),x===0?g+=M:x<v&&(g+=2*M)}for(let x=0;x<m.length;x++)m[x]=m[x]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;let y=this._sizeLods[r];Bs(t,3*y*(r>_-4?r-_+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,Co)}};function Gh(i,e,t){let n=new Pn(i,e,t);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bs(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Wh(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Xh(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function $p(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===Go||s===Wo,o=s===Ji||s===Ki;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new sr(i)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new sr(i)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",n),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function qp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Yp(i,e,t,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let m=0,g=v.length;m<g;m+=3){let _=v[m+0],y=v[m+1],x=v[m+2];c.push(_,y,y,x,x,_)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let _=m+0,y=m+1,x=m+2;c.push(_,y,y,x,x,_)}}}let p=new(Nu(c)?oa:aa)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Zp(i,e,t){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function Jp(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Kp(i,e,t){let n=new WeakMap,r=new rt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let R=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),f===!0&&(_=3);let y=a.attributes.position.count*_,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*x*4*h),M=new sa(b,y,x,h);M.type=dn,M.needsUpdate=!0;let I=4*_;for(let U=0;U<h;U++){let N=v[U],z=m[U],k=g[U],X=y*x*4*U;for(let P=0;P<N.count;P++){let $=P*I;d===!0&&(r.fromBufferAttribute(N,P),b[X+$+0]=r.x,b[X+$+1]=r.y,b[X+$+2]=r.z,b[X+$+3]=0),p===!0&&(r.fromBufferAttribute(z,P),b[X+$+4]=r.x,b[X+$+5]=r.y,b[X+$+6]=r.z,b[X+$+7]=0),f===!0&&(r.fromBufferAttribute(k,P),b[X+$+8]=r.x,b[X+$+9]=r.y,b[X+$+10]=r.z,b[X+$+11]=k.itemSize===4?r.w:1)}}u={count:h,texture:M,size:new ae(y,x)},n.set(a,u),a.addEventListener("dispose",R)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function Qp(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var ha=class extends It{constructor(e,t,n,r,s,a,o,l,c,h=1026){if(h!==kr&&h!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===kr&&(n=yi),n===void 0&&h===er&&(n=Qi),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:tn,this.minFilter=l!==void 0?l:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ku=new It,jh=new ha(1,1),zu=new sa,Hu=new Sl,Vu=new la,$h=[],qh=[],Yh=new Float32Array(16),Zh=new Float32Array(9),Jh=new Float32Array(4);function dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=$h[r];if(s===void 0&&(s=new Float32Array(r),$h[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pa(i,e){let t=qh[e];t===void 0&&(t=new Int32Array(e),qh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ef(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2fv(this.addr,e),pt(t,e)}}function nf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dt(t,e))return;i.uniform3fv(this.addr,e),pt(t,e)}}function rf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4fv(this.addr,e),pt(t,e)}}function sf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),pt(t,n)}}function af(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,n))return;Zh.set(n),i.uniformMatrix3fv(this.addr,!1,Zh),pt(t,n)}}function of(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,n))return;Yh.set(n),i.uniformMatrix4fv(this.addr,!1,Yh),pt(t,n)}}function lf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2iv(this.addr,e),pt(t,e)}}function hf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;i.uniform3iv(this.addr,e),pt(t,e)}}function uf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4iv(this.addr,e),pt(t,e)}}function df(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function pf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2uiv(this.addr,e),pt(t,e)}}function ff(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;i.uniform3uiv(this.addr,e),pt(t,e)}}function mf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4uiv(this.addr,e),pt(t,e)}}function gf(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(jh.compareFunction=515,s=jh):s=ku,t.setTexture2D(e||s,r)}function vf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Hu,r)}function yf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Vu,r)}function _f(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||zu,r)}function xf(i,e){i.uniform1fv(this.addr,e)}function bf(i,e){let t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function Mf(i,e){let t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function Sf(i,e){let t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function wf(i,e){let t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tf(i,e){let t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ef(i,e){let t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Af(i,e){i.uniform1iv(this.addr,e)}function Cf(i,e){i.uniform2iv(this.addr,e)}function Rf(i,e){i.uniform3iv(this.addr,e)}function Pf(i,e){i.uniform4iv(this.addr,e)}function If(i,e){i.uniform1uiv(this.addr,e)}function Lf(i,e){i.uniform2uiv(this.addr,e)}function Uf(i,e){i.uniform3uiv(this.addr,e)}function Df(i,e){i.uniform4uiv(this.addr,e)}function Nf(i,e,t){let n=this.cache,r=e.length,s=Pa(t,r);dt(n,s)||(i.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||ku,s[a])}function Of(i,e,t){let n=this.cache,r=e.length,s=Pa(t,r);dt(n,s)||(i.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Hu,s[a])}function Bf(i,e,t){let n=this.cache,r=e.length,s=Pa(t,r);dt(n,s)||(i.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Vu,s[a])}function Ff(i,e,t){let n=this.cache,r=e.length,s=Pa(t,r);dt(n,s)||(i.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||zu,s[a])}var El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return ef;case 35664:return tf;case 35665:return nf;case 35666:return rf;case 35674:return sf;case 35675:return af;case 35676:return of;case 5124:case 35670:return lf;case 35667:case 35671:return cf;case 35668:case 35672:return hf;case 35669:case 35673:return uf;case 5125:return df;case 36294:return pf;case 36295:return ff;case 36296:return mf;case 35678:case 36198:case 36298:case 36306:case 35682:return gf;case 35679:case 36299:case 36307:return vf;case 35680:case 36300:case 36308:case 36293:return yf;case 36289:case 36303:case 36311:case 36292:return _f}})(t.type)}},Al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return xf;case 35664:return bf;case 35665:return Mf;case 35666:return Sf;case 35674:return wf;case 35675:return Tf;case 35676:return Ef;case 5124:case 35670:return Af;case 35667:case 35671:return Cf;case 35668:case 35672:return Rf;case 35669:case 35673:return Pf;case 5125:return If;case 36294:return Lf;case 36295:return Uf;case 36296:return Df;case 35678:case 36198:case 36298:case 36306:case 35682:return Nf;case 35679:case 36299:case 36307:return Of;case 35680:case 36300:case 36308:case 36293:return Bf;case 36289:case 36303:case 36311:case 36292:return Ff}})(t.type)}},Cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Uo=/(\w+)(\])?(\[|\.)?/g;function Kh(i,e){i.seq.push(e),i.map[e.id]=e}function kf(i,e,t){let n=i.name,r=n.length;for(Uo.lastIndex=0;;){let s=Uo.exec(n),a=Uo.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Kh(t,c===void 0?new El(o,i,e):new Al(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new Cl(o),Kh(t,h)),t=h}}}var Zi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);kf(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Qh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var zf=0,eu=new Ue;function tu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function Hf(i,e){let t=(function(n){je._getMatrix(eu,je.workingColorSpace,n);let r=`mat3( ${eu.elements.map((s=>s.toFixed(4)))} )`;switch(je.getTransfer(n)){case Ra:return[r,"LinearTransferOETF"];case Ye:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vf(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fs=new C;function Gf(){return je.getLuminanceCoefficients(Fs),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Fs.x.toFixed(4)}, ${Fs.y.toFixed(4)}, ${Fs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rr(i){return i!==""}function nu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function iu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(i){return i.replace(Wf,jf)}var Xf=new Map;function jf(i,e){let t=Oe[e];if(t===void 0){let n=Xf.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Rl(t)}var $f=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(i){return i.replace($f,qf)}function qf(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function su(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Yf(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(z){let k="SHADOWMAP_TYPE_BASIC";return z.shadowMapType===1?k="SHADOWMAP_TYPE_PCF":z.shadowMapType===2?k="SHADOWMAP_TYPE_PCF_SOFT":z.shadowMapType===3&&(k="SHADOWMAP_TYPE_VSM"),k})(t),c=(function(z){let k="ENVMAP_TYPE_CUBE";if(z.envMap)switch(z.envMapMode){case Ji:case Ki:k="ENVMAP_TYPE_CUBE";break;case Ca:k="ENVMAP_TYPE_CUBE_UV"}return k})(t),h=(function(z){let k="ENVMAP_MODE_REFLECTION";return z.envMap&&z.envMapMode===Ki&&(k="ENVMAP_MODE_REFRACTION"),k})(t),u=(function(z){let k="ENVMAP_BLENDING_NONE";if(z.envMap)switch(z.combine){case 0:k="ENVMAP_BLENDING_MULTIPLY";break;case 1:k="ENVMAP_BLENDING_MIX";break;case 2:k="ENVMAP_BLENDING_ADD"}return k})(t),d=(function(z){let k=z.envMapCubeUVHeight;if(k===null)return null;let X=Math.log2(k)-2,P=1/k;return{texelWidth:1/(3*Math.max(Math.pow(2,X),112)),texelHeight:P,maxMip:X}})(t),p=(function(z){return[z.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",z.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)})(t),f=(function(z){let k=[];for(let X in z){let P=z[X];P!==!1&&k.push("#define "+X+" "+P)}return k.join(`
`)})(s),v=r.createProgram(),m,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Rr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Rr).join(`
`),g.length>0&&(g+=`
`)):(m=[su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),g=[su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Oe.tonemapping_pars_fragment:"",t.toneMapping!==0?Vf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Hf("linearToOutputTexel",t.outputColorSpace),Gf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Rl(a),a=nu(a,t),a=iu(a,t),o=Rl(o),o=nu(o,t),o=iu(o,t),a=ru(a),o=ru(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=_+m+a,x=_+g+o,b=Qh(r,r.VERTEX_SHADER,y),M=Qh(r,r.FRAGMENT_SHADER,x);function I(z){if(i.debug.checkShaderErrors){let k=r.getProgramInfoLog(v).trim(),X=r.getShaderInfoLog(b).trim(),P=r.getShaderInfoLog(M).trim(),$=!0,V=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,b,M);else{let ie=tu(r,b,"vertex"),re=tu(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+k+`
`+ie+`
`+re)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):X!==""&&P!==""||(V=!1);V&&(z.diagnostics={runnable:$,programLog:k,vertexShader:{log:X,prefix:m},fragmentShader:{log:P,prefix:g}})}r.deleteShader(b),r.deleteShader(M),R=new Zi(r,v),U=(function(k,X){let P={},$=k.getProgramParameter(X,k.ACTIVE_ATTRIBUTES);for(let V=0;V<$;V++){let ie=k.getActiveAttrib(X,V),re=ie.name,le=1;ie.type===k.FLOAT_MAT2&&(le=2),ie.type===k.FLOAT_MAT3&&(le=3),ie.type===k.FLOAT_MAT4&&(le=4),P[re]={type:ie.type,location:k.getAttribLocation(X,re),locationSize:le}}return P})(r,v)}let R,U;r.attachShader(v,b),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return R===void 0&&I(this),R},this.getAttributes=function(){return U===void 0&&I(this),U};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(v,37297)),N},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zf++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=M,this}var Zf=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Il(e),t.set(e,n)),n}},Il=class{constructor(e){this.id=Zf++,this.code=e,this.usedTimes=0}};function Jf(i,e,t,n,r,s,a){let o=new zr,l=new Pl,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,_,y,x){let b=y.fog,M=x.geometry,I=m.isMeshStandardMaterial?y.environment:null,R=(m.isMeshStandardMaterial?t:e).get(m.envMap||I),U=R&&R.mapping===Ca?R.image.height:null,N=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let z=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,k=z!==void 0?z.length:0,X,P,$,V,ie=0;if(M.morphAttributes.position!==void 0&&(ie=1),M.morphAttributes.normal!==void 0&&(ie=2),M.morphAttributes.color!==void 0&&(ie=3),N){let vr=un[N];X=vr.vertexShader,P=vr.fragmentShader}else X=m.vertexShader,P=m.fragmentShader,l.update(m),$=l.getVertexShaderID(m),V=l.getFragmentShaderID(m);let re=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),ce=x.isInstancedMesh===!0,J=x.isBatchedMesh===!0,ee=!!m.map,he=!!m.matcap,fe=!!R,ue=!!m.aoMap,A=!!m.lightMap,T=!!m.bumpMap,F=!!m.normalMap,B=!!m.displacementMap,L=!!m.emissiveMap,O=!!m.metalnessMap,S=!!m.roughnessMap,D=m.anisotropy>0,W=m.clearcoat>0,ne=m.dispersion>0,G=m.iridescence>0,Q=m.sheen>0,K=m.transmission>0,se=D&&!!m.anisotropyMap,ge=W&&!!m.clearcoatMap,me=W&&!!m.clearcoatNormalMap,be=W&&!!m.clearcoatRoughnessMap,Ee=G&&!!m.iridescenceMap,Xe=G&&!!m.iridescenceThicknessMap,ke=Q&&!!m.sheenColorMap,Me=Q&&!!m.sheenRoughnessMap,$e=!!m.specularMap,Je=!!m.specularColorMap,st=!!m.specularIntensityMap,ye=K&&!!m.transmissionMap,He=K&&!!m.thicknessMap,Ze=!!m.gradientMap,Ai=!!m.alphaMap,ds=m.alphaTest>0,jt=!!m.alphaHash,ln=!!m.extensions,ti=0;m.toneMapped&&(re!==null&&re.isXRRenderTarget!==!0||(ti=i.toneMapping));let j={shaderID:N,shaderType:m.type,shaderName:m.name,vertexShader:X,fragmentShader:P,defines:m.defines,customVertexShaderID:$,customFragmentShaderID:V,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:J,batchingColor:J&&x._colorsTexture!==null,instancing:ce,instancingColor:ce&&x.instanceColor!==null,instancingMorph:ce&&x.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:hr,alphaToCoverage:!!m.alphaToCoverage,map:ee,matcap:he,envMap:fe,envMapMode:fe&&R.mapping,envMapCubeUVHeight:U,aoMap:ue,lightMap:A,bumpMap:T,normalMap:F,displacementMap:d&&B,emissiveMap:L,normalMapObjectSpace:F&&m.normalMapType===1,normalMapTangentSpace:F&&m.normalMapType===0,metalnessMap:O,roughnessMap:S,anisotropy:D,anisotropyMap:se,clearcoat:W,clearcoatMap:ge,clearcoatNormalMap:me,clearcoatRoughnessMap:be,dispersion:ne,iridescence:G,iridescenceMap:Ee,iridescenceThicknessMap:Xe,sheen:Q,sheenColorMap:ke,sheenRoughnessMap:Me,specularMap:$e,specularColorMap:Je,specularIntensityMap:st,transmission:K,transmissionMap:ye,thicknessMap:He,gradientMap:Ze,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Ai,alphaTest:ds,alphaHash:jt,combine:m.combine,mapUv:ee&&v(m.map.channel),aoMapUv:ue&&v(m.aoMap.channel),lightMapUv:A&&v(m.lightMap.channel),bumpMapUv:T&&v(m.bumpMap.channel),normalMapUv:F&&v(m.normalMap.channel),displacementMapUv:B&&v(m.displacementMap.channel),emissiveMapUv:L&&v(m.emissiveMap.channel),metalnessMapUv:O&&v(m.metalnessMap.channel),roughnessMapUv:S&&v(m.roughnessMap.channel),anisotropyMapUv:se&&v(m.anisotropyMap.channel),clearcoatMapUv:ge&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:me&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:Me&&v(m.sheenRoughnessMap.channel),specularMapUv:$e&&v(m.specularMap.channel),specularColorMapUv:Je&&v(m.specularColorMap.channel),specularIntensityMapUv:st&&v(m.specularIntensityMap.channel),transmissionMapUv:ye&&v(m.transmissionMap.channel),thicknessMapUv:He&&v(m.thicknessMap.channel),alphaMapUv:Ai&&v(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(F||D),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!M.attributes.uv&&(ee||Ai),fog:!!b,useFog:m.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:le,skinning:x.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ie,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:ti,decodeVideoTexture:ee&&m.map.isVideoTexture===!0&&je.getTransfer(m.map.colorSpace)===Ye,decodeVideoTextureEmissive:L&&m.emissiveMap.isVideoTexture===!0&&je.getTransfer(m.emissiveMap.colorSpace)===Ye,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ln&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ln&&m.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return j.vertexUv1s=c.has(1),j.vertexUv2s=c.has(2),j.vertexUv3s=c.has(3),c.clear(),j},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)g.push(_),g.push(m.defines[_]);return m.isRawShaderMaterial===!1&&((function(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)})(g,m),(function(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)})(g,m),g.push(i.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],_;if(g){let y=un[g];_=Op.clone(y.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,g){let _;for(let y=0,x=h.length;y<x;y++){let b=h[y];if(b.cacheKey===g){_=b,++_.usedTimes;break}}return _===void 0&&(_=new Yf(i,g,m,s),h.push(_)),_},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Kf(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function Qf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function au(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ou(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,l,c,h,u){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let l=i[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Qf),n.length>1&&n.sort(o||au),r.length>1&&r.sort(o||au)}}}function em(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new ou,i.set(e,[r])):t>=n.length?(r=new ou,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function tm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Pe};break;case"SpotLight":t={position:new C,direction:new C,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new C,halfWidth:new C,halfHeight:new C}}return i[e.id]=t,t}}}var nm=0;function im(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rm(i){let e=new tm,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new C);let r=new C,s=new Ae,a=new Ae;return{setup:function(o){let l=0,c=0,h=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let u=0,d=0,p=0,f=0,v=0,m=0,g=0,_=0,y=0,x=0,b=0;o.sort(im);for(let I=0,R=o.length;I<R;I++){let U=o[I],N=U.color,z=U.intensity,k=U.distance,X=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)l+=N.r*z,c+=N.g*z,h+=N.b*z;else if(U.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(U.sh.coefficients[P],z);b++}else if(U.isDirectionalLight){let P=e.get(U);if(P.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,V=t.get(U);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[u]=V,n.directionalShadowMap[u]=X,n.directionalShadowMatrix[u]=U.shadow.matrix,m++}n.directional[u]=P,u++}else if(U.isSpotLight){let P=e.get(U);P.position.setFromMatrixPosition(U.matrixWorld),P.color.copy(N).multiplyScalar(z),P.distance=k,P.coneCos=Math.cos(U.angle),P.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),P.decay=U.decay,n.spot[p]=P;let $=U.shadow;if(U.map&&(n.spotLightMap[y]=U.map,y++,$.updateMatrices(U),U.castShadow&&x++),n.spotLightMatrix[p]=$.matrix,U.castShadow){let V=t.get(U);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[p]=V,n.spotShadowMap[p]=X,_++}p++}else if(U.isRectAreaLight){let P=e.get(U);P.color.copy(N).multiplyScalar(z),P.halfWidth.set(.5*U.width,0,0),P.halfHeight.set(0,.5*U.height,0),n.rectArea[f]=P,f++}else if(U.isPointLight){let P=e.get(U);if(P.color.copy(U.color).multiplyScalar(U.intensity),P.distance=U.distance,P.decay=U.decay,U.castShadow){let $=U.shadow,V=t.get(U);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[d]=V,n.pointShadowMap[d]=X,n.pointShadowMatrix[d]=U.shadow.matrix,g++}n.point[d]=P,d++}else if(U.isHemisphereLight){let P=e.get(U);P.skyColor.copy(U.color).multiplyScalar(z),P.groundColor.copy(U.groundColor).multiplyScalar(z),n.hemi[v]=P,v++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let M=n.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===p&&M.rectAreaLength===f&&M.hemiLength===v&&M.numDirectionalShadows===m&&M.numPointShadows===g&&M.numSpotShadows===_&&M.numSpotMaps===y&&M.numLightProbes===b||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=v,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=_+y-x,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=b,M.directionalLength=u,M.pointLength=d,M.spotLength=p,M.rectAreaLength=f,M.hemiLength=v,M.numDirectionalShadows=m,M.numPointShadows=g,M.numSpotShadows=_,M.numSpotMaps=y,M.numLightProbes=b,n.version=nm++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let _=n.directional[c];_.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),c++}else if(g.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),u++}else if(g.isRectAreaLight){let _=n.rectArea[d];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),a.identity(),s.copy(g.matrixWorld),s.premultiply(f),a.extractRotation(s),_.halfWidth.set(.5*g.width,0,0),_.halfHeight.set(0,.5*g.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(f),p++}}},state:n}}function lu(i){let e=new rm(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function sm(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new lu(i),e.set(t,[s])):n>=r.length?(s=new lu(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}var Ll=class extends $n{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ul=class extends $n{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function am(i,e,t){let n=new rr,r=new ae,s=new ae,a=new rt,o=new Ll({depthPacking:3201}),l=new Ul,c={},h=t.maxTextureSize,u={[Gd]:1,[gc]:0,[Aa]:2},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Qe;f.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qe(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function _(M,I){let R=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Pn(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(I,null,R,d,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(I,null,R,p,v,null)}function y(M,I,R,U){let N=null,z=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(z!==void 0)N=z;else if(N=R.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let k=N.uuid,X=I.uuid,P=c[k];P===void 0&&(P={},c[k]=P);let $=P[X];$===void 0&&($=N.clone(),P[X]=$,I.addEventListener("dispose",b)),N=$}return N.visible=I.visible,N.wireframe=I.wireframe,N.side=U===3?I.shadowSide!==null?I.shadowSide:I.side:I.shadowSide!==null?I.shadowSide:u[I.side],N.alphaMap=I.alphaMap,N.alphaTest=I.alphaTest,N.map=I.map,N.clipShadows=I.clipShadows,N.clippingPlanes=I.clippingPlanes,N.clipIntersection=I.clipIntersection,N.displacementMap=I.displacementMap,N.displacementScale=I.displacementScale,N.displacementBias=I.displacementBias,N.wireframeLinewidth=I.wireframeLinewidth,N.linewidth=I.linewidth,R.isPointLight===!0&&N.isMeshDistanceMaterial===!0&&(i.properties.get(N).light=R),N}function x(M,I,R,U,N){if(M.visible===!1)return;if(M.layers.test(I.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===3)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let k=e.update(M),X=M.material;if(Array.isArray(X)){let P=k.groups;for(let $=0,V=P.length;$<V;$++){let ie=P[$],re=X[ie.materialIndex];if(re&&re.visible){let le=y(M,re,U,N);M.onBeforeShadow(i,M,I,R,k,le,ie),i.renderBufferDirect(R,null,k,le,M,ie),M.onAfterShadow(i,M,I,R,k,le,ie)}}}else if(X.visible){let P=y(M,X,U,N);M.onBeforeShadow(i,M,I,R,k,P,null),i.renderBufferDirect(R,null,k,P,M,null),M.onAfterShadow(i,M,I,R,k,P,null)}}let z=M.children;for(let k=0,X=z.length;k<X;k++)x(z[k],I,R,U,N)}function b(M){M.target.removeEventListener("dispose",b);for(let I in c){let R=c[I],U=M.target.uuid;U in R&&(R[U].dispose(),delete R[U])}}this.render=function(M,I,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let U=i.getRenderTarget(),N=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),k=i.state;k.setBlending(0),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let X=g!==3&&this.type===3,P=g===3&&this.type!==3;for(let $=0,V=M.length;$<V;$++){let ie=M[$],re=ie.shadow;if(re===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;r.copy(re.mapSize);let le=re.getFrameExtents();if(r.multiply(le),s.copy(re.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/le.x),r.x=s.x*le.x,re.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/le.y),r.y=s.y*le.y,re.mapSize.y=s.y)),re.map===null||X===!0||P===!0){let J=this.type!==3?{minFilter:tn,magFilter:tn}:{};re.map!==null&&re.map.dispose(),re.map=new Pn(r.x,r.y,J),re.map.texture.name=ie.name+".shadowMap",re.camera.updateProjectionMatrix()}i.setRenderTarget(re.map),i.clear();let ce=re.getViewportCount();for(let J=0;J<ce;J++){let ee=re.getViewport(J);a.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),k.viewport(a),re.updateMatrices(ie,J),n=re.getFrustum(),x(I,R,re.camera,ie,this.type)}re.isPointLightShadow!==!0&&this.type===3&&_(re,R),re.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(U,N,z)}}var om={[sp]:1,[op]:6,[cp]:7,[lp]:5,[ap]:0,[up]:2,[dp]:4,[hp]:3};function lm(i,e){let t=new function(){let S=!1,D=new rt,W=null,ne=new rt(0,0,0,0);return{setMask:function(G){W===G||S||(i.colorMask(G,G,G,G),W=G)},setLocked:function(G){S=G},setClear:function(G,Q,K,se,ge){ge===!0&&(G*=se,Q*=se,K*=se),D.set(G,Q,K,se),ne.equals(D)===!1&&(i.clearColor(G,Q,K,se),ne.copy(D))},reset:function(){S=!1,W=null,ne.set(-1,0,0,0)}}},n=new function(){let S=!1,D=!1,W=null,ne=null,G=null;return{setReversed:function(Q){if(D!==Q){let K=e.get("EXT_clip_control");D?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT);let se=G;G=null,this.setClear(se)}D=Q},getReversed:function(){return D},setTest:function(Q){Q?fe(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Q){W===Q||S||(i.depthMask(Q),W=Q)},setFunc:function(Q){if(D&&(Q=om[Q]),ne!==Q){switch(Q){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}ne=Q}},setLocked:function(Q){S=Q},setClear:function(Q){G!==Q&&(D&&(Q=1-Q),i.clearDepth(Q),G=Q)},reset:function(){S=!1,W=null,ne=null,G=null,D=!1}}},r=new function(){let S=!1,D=null,W=null,ne=null,G=null,Q=null,K=null,se=null,ge=null;return{setTest:function(me){S||(me?fe(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(me){D===me||S||(i.stencilMask(me),D=me)},setFunc:function(me,be,Ee){W===me&&ne===be&&G===Ee||(i.stencilFunc(me,be,Ee),W=me,ne=be,G=Ee)},setOp:function(me,be,Ee){Q===me&&K===be&&se===Ee||(i.stencilOp(me,be,Ee),Q=me,K=be,se=Ee)},setLocked:function(me){S=me},setClear:function(me){ge!==me&&(i.clearStencil(me),ge=me)},reset:function(){S=!1,D=null,W=null,ne=null,G=null,Q=null,K=null,se=null,ge=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,v=null,m=null,g=null,_=null,y=null,x=new Pe(0,0,0),b=0,M=!1,I=null,R=null,U=null,N=null,z=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,P=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec($)[1]),X=P>=1):$.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=P>=2);let V=null,ie={},re=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),ce=new rt().fromArray(re),J=new rt().fromArray(le);function ee(S,D,W,ne){let G=new Uint8Array(4),Q=i.createTexture();i.bindTexture(S,Q),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let K=0;K<W;K++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(D,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,G):i.texImage2D(D+K,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,G);return Q}let he={};function fe(S){o[S]!==!0&&(i.enable(S),o[S]=!0)}function ue(S){o[S]!==!1&&(i.disable(S),o[S]=!1)}he[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),fe(i.DEPTH_TEST),n.setFunc(3),B(!1),L(1),fe(i.CULL_FACE),F(0);let A={[mi]:i.FUNC_ADD,[Wd]:i.FUNC_SUBTRACT,[Xd]:i.FUNC_REVERSE_SUBTRACT};A[103]=i.MIN,A[104]=i.MAX;let T={[jd]:i.ZERO,[$d]:i.ONE,[qd]:i.SRC_COLOR,[Ho]:i.SRC_ALPHA,[ep]:i.SRC_ALPHA_SATURATE,[Kd]:i.DST_COLOR,[Zd]:i.DST_ALPHA,[Yd]:i.ONE_MINUS_SRC_COLOR,[Vo]:i.ONE_MINUS_SRC_ALPHA,[Qd]:i.ONE_MINUS_DST_COLOR,[Jd]:i.ONE_MINUS_DST_ALPHA,[tp]:i.CONSTANT_COLOR,[np]:i.ONE_MINUS_CONSTANT_COLOR,[ip]:i.CONSTANT_ALPHA,[rp]:i.ONE_MINUS_CONSTANT_ALPHA};function F(S,D,W,ne,G,Q,K,se,ge,me){if(S!==0){if(d===!1&&(fe(i.BLEND),d=!0),S===5)G=G||D,Q=Q||W,K=K||ne,D===f&&G===g||(i.blendEquationSeparate(A[D],A[G]),f=D,g=G),W===v&&ne===m&&Q===_&&K===y||(i.blendFuncSeparate(T[W],T[ne],T[Q],T[K]),v=W,m=ne,_=Q,y=K),se.equals(x)!==!1&&ge===b||(i.blendColor(se.r,se.g,se.b,ge),x.copy(se),b=ge),p=S,M=!1;else if(S!==p||me!==M){if(f===mi&&g===mi||(i.blendEquation(i.FUNC_ADD),f=mi,g=mi),me)switch(S){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}v=null,m=null,_=null,y=null,x.set(0,0,0),b=0,p=S,M=me}}else d===!0&&(ue(i.BLEND),d=!1)}function B(S){I!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),I=S)}function L(S){S!==0?(fe(i.CULL_FACE),S!==R&&(S===1?i.cullFace(i.BACK):S===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),R=S}function O(S,D,W){S?(fe(i.POLYGON_OFFSET_FILL),N===D&&z===W||(i.polygonOffset(D,W),N=D,z=W)):ue(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:fe,disable:ue,bindFramebuffer:function(S,D){return l[S]!==D&&(i.bindFramebuffer(S,D),l[S]=D,S===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=D),S===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=D),!0)},drawBuffers:function(S,D){let W=h,ne=!1;if(S){W=c.get(D),W===void 0&&(W=[],c.set(D,W));let G=S.textures;if(W.length!==G.length||W[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,K=G.length;Q<K;Q++)W[Q]=i.COLOR_ATTACHMENT0+Q;W.length=G.length,ne=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,ne=!0);ne&&i.drawBuffers(W)},useProgram:function(S){return u!==S&&(i.useProgram(S),u=S,!0)},setBlending:F,setMaterial:function(S,D){S.side===2?ue(i.CULL_FACE):fe(i.CULL_FACE);let W=S.side===1;D&&(W=!W),B(W),S.blending===1&&S.transparent===!1?F(0):F(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),n.setFunc(S.depthFunc),n.setTest(S.depthTest),n.setMask(S.depthWrite),t.setMask(S.colorWrite);let ne=S.stencilWrite;r.setTest(ne),ne&&(r.setMask(S.stencilWriteMask),r.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),r.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),O(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:B,setCullFace:L,setLineWidth:function(S){S!==U&&(X&&i.lineWidth(S),U=S)},setPolygonOffset:O,setScissorTest:function(S){S?fe(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=i.TEXTURE0+k-1),V!==S&&(i.activeTexture(S),V=S)},bindTexture:function(S,D,W){W===void 0&&(W=V===null?i.TEXTURE0+k-1:V);let ne=ie[W];ne===void 0&&(ne={type:void 0,texture:void 0},ie[W]=ne),ne.type===S&&ne.texture===D||(V!==W&&(i.activeTexture(W),V=W),i.bindTexture(S,D||he[S]),ne.type=S,ne.texture=D)},unbindTexture:function(){let S=ie[V];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,D){let W=a.get(D);W===void 0&&(W=new WeakMap,a.set(D,W));let ne=W.get(S);ne===void 0&&(ne=i.getUniformBlockIndex(D,S.name),W.set(S,ne))},uniformBlockBinding:function(S,D){let W=a.get(D).get(S);s.get(D)!==W&&(i.uniformBlockBinding(D,W,S.__bindingPointIndex),s.set(D,W))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){ce.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),ce.copy(S))},viewport:function(S){J.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),J.copy(S))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},V=null,ie={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,v=null,m=null,g=null,_=null,y=null,x=new Pe(0,0,0),b=0,M=!1,I=null,R=null,U=null,N=null,z=null,ce.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function cu(i,e,t,n){let r=(function(s){switch(s){case Xn:case Eu:return{byteLength:1,components:1};case Fr:case Au:case Jr:return{byteLength:2,components:1};case yc:case _c:return{byteLength:2,components:4};case yi:case vc:case dn:return{byteLength:4,components:1};case Cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case Ru:case Iu:return i*e;case Lu:return i*e*2;case xc:case bc:return i*e/r.components*r.byteLength;case Uu:case Mc:return i*e*2/r.components*r.byteLength;case Pu:return i*e*3/r.components*r.byteLength;case pn:case Sc:return i*e*4/r.components*r.byteLength;case Ys:case Zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Js:case Ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:case Zo:return Math.max(i,16)*Math.max(e,8)/4;case $o:case Yo:return Math.max(i,8)*Math.max(e,8)/2;case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qo:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qs:case fl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Du:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vl:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cm(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,T){return p?new OffscreenCanvas(A,T):ia("canvas")}function v(A,T,F){let B=1,L=ue(A);if((L.width>F||L.height>F)&&(B=F/Math.max(L.width,L.height)),B<1){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let O=Math.floor(B*L.width),S=Math.floor(B*L.height);u===void 0&&(u=f(O,S));let D=T?f(O,S):u;return D.width=O,D.height=S,D.getContext("2d").drawImage(A,0,0,O,S),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+O+"x"+S+")."),D}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),A}return A}function m(A){return A.generateMipmaps}function g(A){i.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,T,F,B,L=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let O=T;if(T===i.RED&&(F===i.FLOAT&&(O=i.R32F),F===i.HALF_FLOAT&&(O=i.R16F),F===i.UNSIGNED_BYTE&&(O=i.R8)),T===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(O=i.R8UI),F===i.UNSIGNED_SHORT&&(O=i.R16UI),F===i.UNSIGNED_INT&&(O=i.R32UI),F===i.BYTE&&(O=i.R8I),F===i.SHORT&&(O=i.R16I),F===i.INT&&(O=i.R32I)),T===i.RG&&(F===i.FLOAT&&(O=i.RG32F),F===i.HALF_FLOAT&&(O=i.RG16F),F===i.UNSIGNED_BYTE&&(O=i.RG8)),T===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(O=i.RG8UI),F===i.UNSIGNED_SHORT&&(O=i.RG16UI),F===i.UNSIGNED_INT&&(O=i.RG32UI),F===i.BYTE&&(O=i.RG8I),F===i.SHORT&&(O=i.RG16I),F===i.INT&&(O=i.RG32I)),T===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(O=i.RGB8UI),F===i.UNSIGNED_SHORT&&(O=i.RGB16UI),F===i.UNSIGNED_INT&&(O=i.RGB32UI),F===i.BYTE&&(O=i.RGB8I),F===i.SHORT&&(O=i.RGB16I),F===i.INT&&(O=i.RGB32I)),T===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),F===i.UNSIGNED_INT&&(O=i.RGBA32UI),F===i.BYTE&&(O=i.RGBA8I),F===i.SHORT&&(O=i.RGBA16I),F===i.INT&&(O=i.RGBA32I)),T===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),T===i.RGBA){let S=L?Ra:je.getTransfer(B);F===i.FLOAT&&(O=i.RGBA32F),F===i.HALF_FLOAT&&(O=i.RGBA16F),F===i.UNSIGNED_BYTE&&(O=S===Ye?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return O!==i.R16F&&O!==i.R32F&&O!==i.RG16F&&O!==i.RG32F&&O!==i.RGBA16F&&O!==i.RGBA32F||e.get("EXT_color_buffer_float"),O}function x(A,T){let F;return A?T===null||T===yi||T===Qi?F=i.DEPTH24_STENCIL8:T===dn?F=i.DEPTH32F_STENCIL8:T===Fr&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===yi||T===Qi?F=i.DEPTH_COMPONENT24:T===dn?F=i.DEPTH_COMPONENT32F:T===Fr&&(F=i.DEPTH_COMPONENT16),F}function b(A,T){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==tn&&A.minFilter!==Cn?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function M(A){let T=A.target;T.removeEventListener("dispose",M),(function(F){let B=n.get(F);if(B.__webglInit===void 0)return;let L=F.source,O=d.get(L);if(O){let S=O[B.__cacheKey];S.usedTimes--,S.usedTimes===0&&R(F),Object.keys(O).length===0&&d.delete(L)}n.remove(F)})(T),T.isVideoTexture&&h.delete(T)}function I(A){let T=A.target;T.removeEventListener("dispose",I),(function(F){let B=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(B.__webglFramebuffer[O]))for(let S=0;S<B.__webglFramebuffer[O].length;S++)i.deleteFramebuffer(B.__webglFramebuffer[O][S]);else i.deleteFramebuffer(B.__webglFramebuffer[O]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[O])}else{if(Array.isArray(B.__webglFramebuffer))for(let O=0;O<B.__webglFramebuffer.length;O++)i.deleteFramebuffer(B.__webglFramebuffer[O]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let O=0;O<B.__webglColorRenderbuffer.length;O++)B.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[O]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let L=F.textures;for(let O=0,S=L.length;O<S;O++){let D=n.get(L[O]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(L[O])}n.remove(F)})(T)}function R(A){let T=n.get(A);i.deleteTexture(T.__webglTexture);let F=A.source;delete d.get(F)[T.__cacheKey],a.memory.textures--}let U=0;function N(A,T){let F=n.get(A);if(A.isVideoTexture&&(function(B){let L=a.render.frame;h.get(B)!==L&&(h.set(B,L),B.update())})(A),A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){let B=A.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(B.complete!==!1)return void V(F,A,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+T)}let z={[Xo]:i.REPEAT,[Br]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},k={[tn]:i.NEAREST,[pp]:i.NEAREST_MIPMAP_NEAREST,[ys]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[ro]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},X={[fp]:i.NEVER,[bp]:i.ALWAYS,[mp]:i.LESS,[vp]:i.LEQUAL,[gp]:i.EQUAL,[xp]:i.GEQUAL,[yp]:i.GREATER,[_p]:i.NOTEQUAL};function P(A,T){if(T.type!==dn||e.has("OES_texture_float_linear")!==!1||T.magFilter!==Cn&&T.magFilter!==ro&&T.magFilter!==ys&&T.magFilter!==$i&&T.minFilter!==Cn&&T.minFilter!==ro&&T.minFilter!==ys&&T.minFilter!==$i||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,z[T.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,z[T.wrapT]),A!==i.TEXTURE_3D&&A!==i.TEXTURE_2D_ARRAY||i.texParameteri(A,i.TEXTURE_WRAP_R,z[T.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,k[T.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,k[T.minFilter]),T.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,X[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==ys&&T.minFilter!==$i||T.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function $(A,T){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",M));let B=T.source,L=d.get(B);L===void 0&&(L={},d.set(B,L));let O=(function(S){let D=[];return D.push(S.wrapS),D.push(S.wrapT),D.push(S.wrapR||0),D.push(S.magFilter),D.push(S.minFilter),D.push(S.anisotropy),D.push(S.internalFormat),D.push(S.format),D.push(S.type),D.push(S.generateMipmaps),D.push(S.premultiplyAlpha),D.push(S.flipY),D.push(S.unpackAlignment),D.push(S.colorSpace),D.join()})(T);if(O!==A.__cacheKey){L[O]===void 0&&(L[O]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),L[O].usedTimes++;let S=L[A.__cacheKey];S!==void 0&&(L[A.__cacheKey].usedTimes--,S.usedTimes===0&&R(T)),A.__cacheKey=O,A.__webglTexture=L[O].texture}return F}function V(A,T,F){let B=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(B=i.TEXTURE_3D);let L=$(A,T),O=T.source;t.bindTexture(B,A.__webglTexture,i.TEXTURE0+F);let S=n.get(O);if(O.version!==S.__version||L===!0){t.activeTexture(i.TEXTURE0+F);let D=je.getPrimaries(je.workingColorSpace),W=T.colorSpace===ji?null:je.getPrimaries(T.colorSpace),ne=T.colorSpace===ji||D===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let G=v(T.image,!1,r.maxTextureSize);G=fe(T,G);let Q=s.convert(T.format,T.colorSpace),K=s.convert(T.type),se,ge=y(T.internalFormat,Q,K,T.colorSpace,T.isVideoTexture);P(B,T);let me=T.mipmaps,be=T.isVideoTexture!==!0,Ee=S.__version===void 0||L===!0,Xe=O.dataReady,ke=b(T,G);if(T.isDepthTexture)ge=x(T.format===er,T.type),Ee&&(be?t.texStorage2D(i.TEXTURE_2D,1,ge,G.width,G.height):t.texImage2D(i.TEXTURE_2D,0,ge,G.width,G.height,0,Q,K,null));else if(T.isDataTexture)if(me.length>0){be&&Ee&&t.texStorage2D(i.TEXTURE_2D,ke,ge,me[0].width,me[0].height);for(let Me=0,$e=me.length;Me<$e;Me++)se=me[Me],be?Xe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,se.width,se.height,Q,K,se.data):t.texImage2D(i.TEXTURE_2D,Me,ge,se.width,se.height,0,Q,K,se.data);T.generateMipmaps=!1}else be?(Ee&&t.texStorage2D(i.TEXTURE_2D,ke,ge,G.width,G.height),Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,G.width,G.height,Q,K,G.data)):t.texImage2D(i.TEXTURE_2D,0,ge,G.width,G.height,0,Q,K,G.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){be&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,ge,me[0].width,me[0].height,G.depth);for(let Me=0,$e=me.length;Me<$e;Me++)if(se=me[Me],T.format!==pn)if(Q!==null)if(be){if(Xe)if(T.layerUpdates.size>0){let Je=cu(se.width,se.height,T.format,T.type);for(let st of T.layerUpdates){let ye=se.data.subarray(st*Je/se.data.BYTES_PER_ELEMENT,(st+1)*Je/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,st,se.width,se.height,1,Q,ye)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,se.width,se.height,G.depth,Q,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,ge,se.width,se.height,G.depth,0,se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,se.width,se.height,G.depth,Q,K,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,ge,se.width,se.height,G.depth,0,Q,K,se.data)}else{be&&Ee&&t.texStorage2D(i.TEXTURE_2D,ke,ge,me[0].width,me[0].height);for(let Me=0,$e=me.length;Me<$e;Me++)se=me[Me],T.format!==pn?Q!==null?be?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,se.width,se.height,Q,se.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,ge,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Xe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,se.width,se.height,Q,K,se.data):t.texImage2D(i.TEXTURE_2D,Me,ge,se.width,se.height,0,Q,K,se.data)}else if(T.isDataArrayTexture)if(be){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,ge,G.width,G.height,G.depth),Xe)if(T.layerUpdates.size>0){let Me=cu(G.width,G.height,T.format,T.type);for(let $e of T.layerUpdates){let Je=G.data.subarray($e*Me/G.data.BYTES_PER_ELEMENT,($e+1)*Me/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,G.width,G.height,1,Q,K,Je)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,Q,K,G.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,G.width,G.height,G.depth,0,Q,K,G.data);else if(T.isData3DTexture)be?(Ee&&t.texStorage3D(i.TEXTURE_3D,ke,ge,G.width,G.height,G.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,Q,K,G.data)):t.texImage3D(i.TEXTURE_3D,0,ge,G.width,G.height,G.depth,0,Q,K,G.data);else if(T.isFramebufferTexture){if(Ee)if(be)t.texStorage2D(i.TEXTURE_2D,ke,ge,G.width,G.height);else{let Me=G.width,$e=G.height;for(let Je=0;Je<ke;Je++)t.texImage2D(i.TEXTURE_2D,Je,ge,Me,$e,0,Q,K,null),Me>>=1,$e>>=1}}else if(me.length>0){if(be&&Ee){let Me=ue(me[0]);t.texStorage2D(i.TEXTURE_2D,ke,ge,Me.width,Me.height)}for(let Me=0,$e=me.length;Me<$e;Me++)se=me[Me],be?Xe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Q,K,se):t.texImage2D(i.TEXTURE_2D,Me,ge,Q,K,se);T.generateMipmaps=!1}else if(be){if(Ee){let Me=ue(G);t.texStorage2D(i.TEXTURE_2D,ke,ge,Me.width,Me.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,K,G)}else t.texImage2D(i.TEXTURE_2D,0,ge,Q,K,G);m(T)&&g(B),S.__version=O.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function ie(A,T,F,B,L,O){let S=s.convert(F.format,F.colorSpace),D=s.convert(F.type),W=y(F.internalFormat,S,D,F.colorSpace),ne=n.get(T),G=n.get(F);if(G.__renderTarget=T,!ne.__hasExternalTextures){let Q=Math.max(1,T.width>>O),K=Math.max(1,T.height>>O);L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?t.texImage3D(L,O,W,Q,K,T.depth,0,S,D,null):t.texImage2D(L,O,W,Q,K,0,S,D,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),he(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,L,G.__webglTexture,0,ee(T)):(L===i.TEXTURE_2D||L>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,L,G.__webglTexture,O),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(A,T,F){if(i.bindRenderbuffer(i.RENDERBUFFER,A),T.depthBuffer){let B=T.depthTexture,L=B&&B.isDepthTexture?B.type:null,O=x(T.stencilBuffer,L),S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=ee(T);he(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D,O,T.width,T.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,D,O,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,O,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,S,i.RENDERBUFFER,A)}else{let B=T.textures;for(let L=0;L<B.length;L++){let O=B[L],S=s.convert(O.format,O.colorSpace),D=s.convert(O.type),W=y(O.internalFormat,S,D,O.colorSpace),ne=ee(T);F&&he(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,W,T.width,T.height):he(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,W,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,W,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(A){let T=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let B=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),B){let L=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,B.removeEventListener("dispose",L)};B.addEventListener("dispose",L),T.__depthDisposeCallback=L}T.__boundDepthTexture=B}if(A.depthTexture&&!T.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");(function(B,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!L.depthTexture||!L.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=n.get(L.depthTexture);O.__renderTarget=L,O.__webglTexture&&L.depthTexture.image.width===L.width&&L.depthTexture.image.height===L.height||(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),N(L.depthTexture,0);let S=O.__webglTexture,D=ee(L);if(L.depthTexture.format===kr)he(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0);else{if(L.depthTexture.format!==er)throw new Error("Unknown depthTexture format");he(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0)}})(T.__webglFramebuffer,A)}else if(F){T.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[B]),T.__webglDepthbuffer[B]===void 0)T.__webglDepthbuffer[B]=i.createRenderbuffer(),re(T.__webglDepthbuffer[B],A,!1);else{let L=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=T.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,O)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),re(T.__webglDepthbuffer,A,!1);else{let B=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,L)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let ce=[],J=[];function ee(A){return Math.min(r.maxSamples,A.samples)}function he(A){let T=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fe(A,T){let F=A.colorSpace,B=A.format,L=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==hr&&F!==ji&&(je.getTransfer(F)===Ye?B===pn&&L===Xn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),T}function ue(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=function(){let A=U;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),U+=1,A},this.resetTextureUnits=function(){U=0},this.setTexture2D=N,this.setTexture2DArray=function(A,T){let F=n.get(A);A.version>0&&F.__version!==A.version?V(F,A,T):t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+T)},this.setTexture3D=function(A,T){let F=n.get(A);A.version>0&&F.__version!==A.version?V(F,A,T):t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+T)},this.setTextureCube=function(A,T){let F=n.get(A);A.version>0&&F.__version!==A.version?(function(B,L,O){if(L.image.length!==6)return;let S=$(B,L),D=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+O);let W=n.get(D);if(D.version!==W.__version||S===!0){t.activeTexture(i.TEXTURE0+O);let ne=je.getPrimaries(je.workingColorSpace),G=L.colorSpace===ji?null:je.getPrimaries(L.colorSpace),Q=L.colorSpace===ji||ne===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let K=L.isCompressedTexture||L.image[0].isCompressedTexture,se=L.image[0]&&L.image[0].isDataTexture,ge=[];for(let ye=0;ye<6;ye++)ge[ye]=K||se?se?L.image[ye].image:L.image[ye]:v(L.image[ye],!0,r.maxCubemapSize),ge[ye]=fe(L,ge[ye]);let me=ge[0],be=s.convert(L.format,L.colorSpace),Ee=s.convert(L.type),Xe=y(L.internalFormat,be,Ee,L.colorSpace),ke=L.isVideoTexture!==!0,Me=W.__version===void 0||S===!0,$e=D.dataReady,Je,st=b(L,me);if(P(i.TEXTURE_CUBE_MAP,L),K){ke&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Xe,me.width,me.height);for(let ye=0;ye<6;ye++){Je=ge[ye].mipmaps;for(let He=0;He<Je.length;He++){let Ze=Je[He];L.format!==pn?be!==null?ke?$e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,0,0,Ze.width,Ze.height,be,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,Xe,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,0,0,Ze.width,Ze.height,be,Ee,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,Xe,Ze.width,Ze.height,0,be,Ee,Ze.data)}}}else{if(Je=L.mipmaps,ke&&Me){Je.length>0&&st++;let ye=ue(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(se){ke?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ge[ye].width,ge[ye].height,be,Ee,ge[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Xe,ge[ye].width,ge[ye].height,0,be,Ee,ge[ye].data);for(let He=0;He<Je.length;He++){let Ze=Je[He].image[ye].image;ke?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,0,0,Ze.width,Ze.height,be,Ee,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,Xe,Ze.width,Ze.height,0,be,Ee,Ze.data)}}else{ke?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,be,Ee,ge[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Xe,be,Ee,ge[ye]);for(let He=0;He<Je.length;He++){let Ze=Je[He];ke?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,0,0,be,Ee,Ze.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,Xe,be,Ee,Ze.image[ye])}}}m(L)&&g(i.TEXTURE_CUBE_MAP),W.__version=D.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version})(F,A,T):t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+T)},this.rebindTextures=function(A,T,F){let B=n.get(A);T!==void 0&&ie(B.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&le(A)},this.setupRenderTarget=function(A){let T=A.texture,F=n.get(A),B=n.get(T);A.addEventListener("dispose",I);let L=A.textures,O=A.isWebGLCubeRenderTarget===!0,S=L.length>1;if(S||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=T.version,a.memory.textures++),O){F.__webglFramebuffer=[];for(let D=0;D<6;D++)if(T.mipmaps&&T.mipmaps.length>0){F.__webglFramebuffer[D]=[];for(let W=0;W<T.mipmaps.length;W++)F.__webglFramebuffer[D][W]=i.createFramebuffer()}else F.__webglFramebuffer[D]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){F.__webglFramebuffer=[];for(let D=0;D<T.mipmaps.length;D++)F.__webglFramebuffer[D]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(S)for(let D=0,W=L.length;D<W;D++){let ne=n.get(L[D]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&he(A)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let D=0;D<L.length;D++){let W=L[D];F.__webglColorRenderbuffer[D]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[D]);let ne=s.convert(W.format,W.colorSpace),G=s.convert(W.type),Q=y(W.internalFormat,ne,G,W.colorSpace,A.isXRRenderTarget===!0),K=ee(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,Q,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,F.__webglColorRenderbuffer[D])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),re(F.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),P(i.TEXTURE_CUBE_MAP,T);for(let D=0;D<6;D++)if(T.mipmaps&&T.mipmaps.length>0)for(let W=0;W<T.mipmaps.length;W++)ie(F.__webglFramebuffer[D][W],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,W);else ie(F.__webglFramebuffer[D],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);m(T)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(S){for(let D=0,W=L.length;D<W;D++){let ne=L[D],G=n.get(ne);t.bindTexture(i.TEXTURE_2D,G.__webglTexture),P(i.TEXTURE_2D,ne),ie(F.__webglFramebuffer,A,ne,i.COLOR_ATTACHMENT0+D,i.TEXTURE_2D,0),m(ne)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let D=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(D=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,B.__webglTexture),P(D,T),T.mipmaps&&T.mipmaps.length>0)for(let W=0;W<T.mipmaps.length;W++)ie(F.__webglFramebuffer[W],A,T,i.COLOR_ATTACHMENT0,D,W);else ie(F.__webglFramebuffer,A,T,i.COLOR_ATTACHMENT0,D,0);m(T)&&g(D),t.unbindTexture()}A.depthBuffer&&le(A)},this.updateRenderTargetMipmap=function(A){let T=A.textures;for(let F=0,B=T.length;F<B;F++){let L=T[F];if(m(L)){let O=_(A),S=n.get(L).__webglTexture;t.bindTexture(O,S),g(O),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(he(A)===!1){let T=A.textures,F=A.width,B=A.height,L=i.COLOR_BUFFER_BIT,O=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,S=n.get(A),D=T.length>1;if(D)for(let W=0;W<T.length;W++)t.bindFramebuffer(i.FRAMEBUFFER,S.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,S.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,S.__webglFramebuffer);for(let W=0;W<T.length;W++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(L|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(L|=i.STENCIL_BUFFER_BIT)),D){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,S.__webglColorRenderbuffer[W]);let ne=n.get(T[W]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,F,B,0,0,F,B,L,i.NEAREST),l===!0&&(ce.length=0,J.length=0,ce.push(i.COLOR_ATTACHMENT0+W),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ce.push(O),J.push(O),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),D)for(let W=0;W<T.length;W++){t.bindFramebuffer(i.FRAMEBUFFER,S.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,S.__webglColorRenderbuffer[W]);let ne=n.get(T[W]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,S.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let T=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=he}function hm(i,e){return{convert:function(t,n=""){let r,s=je.getTransfer(n);if(t===Xn)return i.UNSIGNED_BYTE;if(t===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(t===_c)return i.UNSIGNED_SHORT_5_5_5_1;if(t===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Eu)return i.BYTE;if(t===Au)return i.SHORT;if(t===Fr)return i.UNSIGNED_SHORT;if(t===vc)return i.INT;if(t===yi)return i.UNSIGNED_INT;if(t===dn)return i.FLOAT;if(t===Jr)return i.HALF_FLOAT;if(t===Ru)return i.ALPHA;if(t===Pu)return i.RGB;if(t===pn)return i.RGBA;if(t===Iu)return i.LUMINANCE;if(t===Lu)return i.LUMINANCE_ALPHA;if(t===kr)return i.DEPTH_COMPONENT;if(t===er)return i.DEPTH_STENCIL;if(t===xc)return i.RED;if(t===bc)return i.RED_INTEGER;if(t===Uu)return i.RG;if(t===Mc)return i.RG_INTEGER;if(t===Sc)return i.RGBA_INTEGER;if(t===Ys||t===Zs||t===Js||t===Ks)if(s===Ye){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Ys)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Ys)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===$o||t===qo||t===Yo||t===Zo){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Jo||t===Ko||t===Qo){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Jo||t===Ko)return s===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Qo)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===el||t===tl||t===nl||t===il||t===rl||t===sl||t===al||t===ol||t===ll||t===cl||t===hl||t===ul||t===dl||t===pl){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===el)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===tl)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===nl)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===il)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===rl)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===sl)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===al)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===ol)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===ll)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===cl)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===hl)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ul)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===dl)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===pl)return s===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Qs||t===fl||t===ml){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Qs)return s===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Du||t===gl||t===vl||t===yl){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Qs)return r.COMPRESSED_RED_RGTC1_EXT;if(t===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Qi?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var Dl=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ct=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},um={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(um)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new It;e.properties.get(r).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends jn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,v=new Nl,m=t.getContextAttributes(),g=null,_=null,y=[],x=[],b=new ae,M=null,I=new At;I.viewport=new rt;let R=new At;R.viewport=new rt;let U=[I,R],N=new Dl,z=null,k=null;function X(J){let ee=x.indexOf(J.inputSource);if(ee===-1)return;let he=y[ee];he!==void 0&&(he.update(J.inputSource,J.frame,c||a),he.dispatchEvent({type:J.type,data:J.inputSource}))}function P(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",$);for(let J=0;J<y.length;J++){let ee=x[J];ee!==null&&(x[J]=null,y[J].disconnect(ee))}z=null,k=null,v.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,_=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}function $(J){for(let ee=0;ee<J.removed.length;ee++){let he=J.removed[ee],fe=x.indexOf(he);fe>=0&&(x[fe]=null,y[fe].disconnect(he))}for(let ee=0;ee<J.added.length;ee++){let he=J.added[ee],fe=x.indexOf(he);if(fe===-1){for(let A=0;A<y.length;A++){if(A>=x.length){x.push(he),fe=A;break}if(x[A]===null){x[A]=he,fe=A;break}}if(fe===-1)break}let ue=y[fe];ue&&ue.connect(he)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ee=y[J];return ee===void 0&&(ee=new Dr,y[J]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(J){let ee=y[J];return ee===void 0&&(ee=new Dr,y[J]=ee),ee.getGripSpace()},this.getHand=function(J){let ee=y[J];return ee===void 0&&(ee=new Dr,y[J]=ee),ee.getHandSpace()},this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",P),r.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Pn(p.framebufferWidth,p.framebufferHeight,{format:pn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,he=null,fe=null;m.depth&&(fe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?er:kr,he=m.stencil?Qi:yi);let ue={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(ue),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Pn(d.textureWidth,d.textureHeight,{format:pn,type:Xn,depthTexture:new ha(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let V=new C,ie=new C;function re(J,ee){ee===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ee.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ee=J.near,he=J.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(he=v.depthFar)),N.near=R.near=I.near=ee,N.far=R.far=I.far=he,z===N.near&&k===N.far||(r.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,k=N.far),I.layers.mask=2|J.layers.mask,R.layers.mask=4|J.layers.mask,N.layers.mask=I.layers.mask|R.layers.mask;let fe=J.parent,ue=N.cameras;re(N,fe);for(let A=0;A<ue.length;A++)re(ue[A],fe);ue.length===2?(function(A,T,F){V.setFromMatrixPosition(T.matrixWorld),ie.setFromMatrixPosition(F.matrixWorld);let B=V.distanceTo(ie),L=T.projectionMatrix.elements,O=F.projectionMatrix.elements,S=L[14]/(L[10]-1),D=L[14]/(L[10]+1),W=(L[9]+1)/L[5],ne=(L[9]-1)/L[5],G=(L[8]-1)/L[0],Q=(O[8]+1)/O[0],K=S*G,se=S*Q,ge=B/(-G+Q),me=ge*-G;if(T.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(me),A.translateZ(ge),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),L[10]===-1)A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let be=S+ge,Ee=D+ge,Xe=K-me,ke=se+(B-me),Me=W*D/Ee*be,$e=ne*D/Ee*be;A.projectionMatrix.makePerspective(Xe,ke,Me,$e,be,Ee),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(N,I,R):N.projectionMatrix.copy(I.projectionMatrix),(function(A,T,F){F===null?A.matrix.copy(T.matrixWorld):(A.matrix.copy(F.matrixWorld),A.matrix.invert(),A.matrix.multiply(T.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*xl*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})(J,N,fe)},this.getCamera=function(){return N},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)};let le=null,ce=new Fu;ce.setAnimationLoop((function(J,ee){if(h=ee.getViewerPose(c||a),f=ee,h!==null){let he=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let fe=!1;he.length!==N.cameras.length&&(N.cameras.length=0,fe=!0);for(let A=0;A<he.length;A++){let T=he[A],F=null;if(p!==null)F=p.getViewport(T);else{let L=u.getViewSubImage(d,T);F=L.viewport,A===0&&(e.setRenderTargetTextures(_,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(_))}let B=U[A];B===void 0&&(B=new At,B.layers.enable(A),B.viewport=new rt,U[A]=B),B.matrix.fromArray(T.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(T.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(F.x,F.y,F.width,F.height),A===0&&(N.matrix.copy(B.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),fe===!0&&N.cameras.push(B)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")){let A=u.getDepthInformation(he[0]);A&&A.isValid&&A.texture&&v.init(e,A,r.renderState)}}for(let he=0;he<y.length;he++){let fe=x[he],ue=y[he];fe!==null&&ue!==void 0&&ue.update(fe,ee,c||a)}le&&le(J,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),f=null})),this.setAnimationLoop=function(J){le=J},this.dispose=function(){}}},pi=new Vt,dm=new Ae;function pm(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,pi.copy(l),pi.x*=-1,pi.y*=-1,pi.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),r.envMapRotation.value.setFromMatrix4(dm.makeRotationFromEuler(pi)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Bu(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function fm(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let v=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=f[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return f[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(m){let g=m.uniforms,_=0,y=16;for(let b=0,M=g.length;b<M;b++){let I=Array.isArray(g[b])?g[b]:[g[b]];for(let R=0,U=I.length;R<U;R++){let N=I[R],z=Array.isArray(N.value)?N.value:[N.value];for(let k=0,X=z.length;k<X;k++){let P=c(z[k]),$=_%y,V=$%P.boundary,ie=$+V;_+=V,ie!==0&&y-ie<P.storage&&(_+=y-ie),N.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=P.storage}}}let x=_%y;x>0&&(_+=y-x),m.__size=_,m.__cache={}})(u),p=(function(m){let g=(function(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let _=i.createBuffer(),y=m.__size,x=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,_),_})(u),r[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let v=e.render.frame;s[u.id]!==v&&((function(m){let g=r[m.id],_=m.uniforms,y=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let x=0,b=_.length;x<b;x++){let M=Array.isArray(_[x])?_[x]:[_[x]];for(let I=0,R=M.length;I<R;I++){let U=M[I];if(l(U,x,I,y)===!0){let N=U.__offset,z=Array.isArray(U.value)?U.value:[U.value],k=0;for(let X=0;X<z.length;X++){let P=z[X],$=c(P);typeof P=="number"||typeof P=="boolean"?(U.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,N+k,U.__data)):P.isMatrix3?(U.__data[0]=P.elements[0],U.__data[1]=P.elements[1],U.__data[2]=P.elements[2],U.__data[3]=0,U.__data[4]=P.elements[3],U.__data[5]=P.elements[4],U.__data[6]=P.elements[5],U.__data[7]=0,U.__data[8]=P.elements[6],U.__data[9]=P.elements[7],U.__data[10]=P.elements[8],U.__data[11]=0):(P.toArray(U.__data,k),k+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=v)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var ua=class{constructor(e={}){let{canvas:t=Sp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Et,this.toneMapping=0,this.toneMappingExposure=1;let x=this,b=!1,M=0,I=0,R=null,U=-1,N=null,z=new rt,k=new rt,X=null,P=new Pe(0),$=0,V=t.width,ie=t.height,re=1,le=null,ce=null,J=new rt(0,0,V,ie),ee=new rt(0,0,V,ie),he=!1,fe=new rr,ue=!1,A=!1,T=new Ae,F=new Ae,B=new C,L=new rt,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},S=!1;function D(){return R===null?re:1}let W,ne,G,Q,K,se,ge,me,be,Ee,Xe,ke,Me,$e,Je,st,ye,He,Ze,Ai,ds,jt,ln,ti,j=n;function vr(w,q){return t.getContext(w,q)}try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Gc,!1),t.addEventListener("webglcontextrestored",Wc,!1),t.addEventListener("webglcontextcreationerror",Xc,!1),j===null){let q="webgl2";if(j=vr(q,w),j===null)throw vr(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function Vc(){W=new qp(j),W.init(),jt=new hm(j,W),ne=new Wp(j,W,e,jt),G=new lm(j,W),ne.reverseDepthBuffer&&d&&G.buffers.depth.setReversed(!0),Q=new Jp(j),K=new Kf,se=new cm(j,W,G,K,ne,jt,Q),ge=new jp(x),me=new $p(x),be=new kp(j),ln=new Vp(j,be),Ee=new Yp(j,be,Q,ln),Xe=new Qp(j,Ee,be,Q),Ze=new Kp(j,ne,se),st=new Xp(K),ke=new Jf(x,ge,me,W,ne,ln,st),Me=new pm(x,K),$e=new em,Je=new sm(W),He=new Hp(x,ge,me,G,Xe,p,l),ye=new am(x,Xe,ne),ti=new fm(j,Q,ne,G),Ai=new Gp(j,W,Q),ds=new Zp(j,W,Q),Q.programs=ke.programs,x.capabilities=ne,x.extensions=W,x.properties=K,x.renderLists=$e,x.shadowMap=ye,x.state=G,x.info=Q}Vc();let mt=new Ol(x,j);function Gc(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Wc(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=Q.autoReset,q=ye.enabled,Z=ye.autoUpdate,te=ye.needsUpdate,Y=ye.type;Vc(),Q.autoReset=w,ye.enabled=q,ye.autoUpdate=Z,ye.needsUpdate=te,ye.type=Y}function Xc(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function jc(w){let q=w.target;q.removeEventListener("dispose",jc),(function(Z){(function(te){let Y=K.get(te).programs;Y!==void 0&&(Y.forEach((function(oe){ke.releaseProgram(oe)})),te.isShaderMaterial&&ke.releaseShaderCache(te))})(Z),K.remove(Z)})(q)}function $c(w,q,Z){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,fs(w,q,Z),w.side=0,w.needsUpdate=!0,fs(w,q,Z),w.side=2):fs(w,q,Z)}this.xr=mt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let w=W.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=W.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(w){w!==void 0&&(re=w,this.setSize(V,ie,!1))},this.getSize=function(w){return w.set(V,ie)},this.setSize=function(w,q,Z=!0){mt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(V=w,ie=q,t.width=Math.floor(w*re),t.height=Math.floor(q*re),Z===!0&&(t.style.width=w+"px",t.style.height=q+"px"),this.setViewport(0,0,w,q))},this.getDrawingBufferSize=function(w){return w.set(V*re,ie*re).floor()},this.setDrawingBufferSize=function(w,q,Z){V=w,ie=q,re=Z,t.width=Math.floor(w*Z),t.height=Math.floor(q*Z),this.setViewport(0,0,w,q)},this.getCurrentViewport=function(w){return w.copy(z)},this.getViewport=function(w){return w.copy(J)},this.setViewport=function(w,q,Z,te){w.isVector4?J.set(w.x,w.y,w.z,w.w):J.set(w,q,Z,te),G.viewport(z.copy(J).multiplyScalar(re).round())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,q,Z,te){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,q,Z,te),G.scissor(k.copy(ee).multiplyScalar(re).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(w){G.setScissorTest(he=w)},this.setOpaqueSort=function(w){le=w},this.setTransparentSort=function(w){ce=w},this.getClearColor=function(w){return w.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(w=!0,q=!0,Z=!0){let te=0;if(w){let Y=!1;if(R!==null){let oe=R.texture.format;Y=oe===Sc||oe===Mc||oe===bc}if(Y){let oe=R.texture.type,ve=oe===Xn||oe===yi||oe===Fr||oe===Qi||oe===yc||oe===_c,_e=He.getClearColor(),Se=He.getClearAlpha(),Le=_e.r,De=_e.g,we=_e.b;ve?(f[0]=Le,f[1]=De,f[2]=we,f[3]=Se,j.clearBufferuiv(j.COLOR,0,f)):(v[0]=Le,v[1]=De,v[2]=we,v[3]=Se,j.clearBufferiv(j.COLOR,0,v))}else te|=j.COLOR_BUFFER_BIT}q&&(te|=j.DEPTH_BUFFER_BIT),Z&&(te|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Gc,!1),t.removeEventListener("webglcontextrestored",Wc,!1),t.removeEventListener("webglcontextcreationerror",Xc,!1),$e.dispose(),Je.dispose(),K.dispose(),ge.dispose(),me.dispose(),Xe.dispose(),ln.dispose(),ti.dispose(),ke.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",qc),mt.removeEventListener("sessionend",Yc),ni.stop()},this.renderBufferDirect=function(w,q,Z,te,Y,oe){q===null&&(q=O);let ve=Y.isMesh&&Y.matrixWorld.determinant()<0,_e=(function(We,wt,vt,Fe,Re){wt.isScene!==!0&&(wt=O),se.resetTextureUnits();let $t=wt.fog,$a=Fe.isMeshStandardMaterial?wt.environment:null,yr=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:hr,Ci=(Fe.isMeshStandardMaterial?me:ge).get(Fe.envMap||$a),qa=Fe.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,Ya=!!vt.attributes.tangent&&(!!Fe.normalMap||Fe.anisotropy>0),Za=!!vt.morphAttributes.position,Ln=!!vt.morphAttributes.normal,Md=!!vt.morphAttributes.color,th=0;Fe.toneMapped&&(R!==null&&R.isXRRenderTarget!==!0||(th=x.toneMapping));let nh=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,Sd=nh!==void 0?nh.length:0,Ve=K.get(Fe),wd=g.state.lights;if(ue===!0&&(A===!0||We!==N)){let kt=We===N&&Fe.id===U;st.setState(Fe,We,kt)}let qt=!1;Fe.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==wd.state.version||Ve.outputColorSpace!==yr||Re.isBatchedMesh&&Ve.batching===!1?qt=!0:Re.isBatchedMesh||Ve.batching!==!0?Re.isBatchedMesh&&Ve.batchingColor===!0&&Re.colorTexture===null||Re.isBatchedMesh&&Ve.batchingColor===!1&&Re.colorTexture!==null||Re.isInstancedMesh&&Ve.instancing===!1?qt=!0:Re.isInstancedMesh||Ve.instancing!==!0?Re.isSkinnedMesh&&Ve.skinning===!1?qt=!0:Re.isSkinnedMesh||Ve.skinning!==!0?Re.isInstancedMesh&&Ve.instancingColor===!0&&Re.instanceColor===null||Re.isInstancedMesh&&Ve.instancingColor===!1&&Re.instanceColor!==null||Re.isInstancedMesh&&Ve.instancingMorph===!0&&Re.morphTexture===null||Re.isInstancedMesh&&Ve.instancingMorph===!1&&Re.morphTexture!==null||Ve.envMap!==Ci||Fe.fog===!0&&Ve.fog!==$t?qt=!0:Ve.numClippingPlanes===void 0||Ve.numClippingPlanes===st.numPlanes&&Ve.numIntersection===st.numIntersection?(Ve.vertexAlphas!==qa||Ve.vertexTangents!==Ya||Ve.morphTargets!==Za||Ve.morphNormals!==Ln||Ve.morphColors!==Md||Ve.toneMapping!==th||Ve.morphTargetsCount!==Sd)&&(qt=!0):qt=!0:qt=!0:qt=!0:qt=!0:(qt=!0,Ve.__version=Fe.version);let ii=Ve.currentProgram;qt===!0&&(ii=fs(Fe,wt,Re));let ih=!1,_r=!1,Ja=!1,ct=ii.getUniforms(),Un=Ve.uniforms;if(G.useProgram(ii.program)&&(ih=!0,_r=!0,Ja=!0),Fe.id!==U&&(U=Fe.id,_r=!0),ih||N!==We){G.buffers.depth.getReversed()?(T.copy(We.projectionMatrix),(function(ri){let nt=ri.elements;nt[2]=.5*nt[2]+.5*nt[3],nt[6]=.5*nt[6]+.5*nt[7],nt[10]=.5*nt[10]+.5*nt[11],nt[14]=.5*nt[14]+.5*nt[15]})(T),(function(ri){let nt=ri.elements;nt[11]===-1?(nt[10]=-nt[10]-1,nt[14]=-nt[14]):(nt[10]=-nt[10],nt[14]=1-nt[14])})(T),ct.setValue(j,"projectionMatrix",T)):ct.setValue(j,"projectionMatrix",We.projectionMatrix),ct.setValue(j,"viewMatrix",We.matrixWorldInverse);let kt=ct.map.cameraPosition;kt!==void 0&&kt.setValue(j,B.setFromMatrixPosition(We.matrixWorld)),ne.logarithmicDepthBuffer&&ct.setValue(j,"logDepthBufFC",2/(Math.log(We.far+1)/Math.LN2)),(Fe.isMeshPhongMaterial||Fe.isMeshToonMaterial||Fe.isMeshLambertMaterial||Fe.isMeshBasicMaterial||Fe.isMeshStandardMaterial||Fe.isShaderMaterial)&&ct.setValue(j,"isOrthographic",We.isOrthographicCamera===!0),N!==We&&(N=We,_r=!0,Ja=!0)}if(Re.isSkinnedMesh){ct.setOptional(j,Re,"bindMatrix"),ct.setOptional(j,Re,"bindMatrixInverse");let kt=Re.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),ct.setValue(j,"boneTexture",kt.boneTexture,se))}Re.isBatchedMesh&&(ct.setOptional(j,Re,"batchingTexture"),ct.setValue(j,"batchingTexture",Re._matricesTexture,se),ct.setOptional(j,Re,"batchingIdTexture"),ct.setValue(j,"batchingIdTexture",Re._indirectTexture,se),ct.setOptional(j,Re,"batchingColorTexture"),Re._colorsTexture!==null&&ct.setValue(j,"batchingColorTexture",Re._colorsTexture,se));let Ka=vt.morphAttributes;Ka.position===void 0&&Ka.normal===void 0&&Ka.color===void 0||Ze.update(Re,vt,ii),(_r||Ve.receiveShadow!==Re.receiveShadow)&&(Ve.receiveShadow=Re.receiveShadow,ct.setValue(j,"receiveShadow",Re.receiveShadow)),Fe.isMeshGouraudMaterial&&Fe.envMap!==null&&(Un.envMap.value=Ci,Un.flipEnvMap.value=Ci.isCubeTexture&&Ci.isRenderTargetTexture===!1?-1:1),Fe.isMeshStandardMaterial&&Fe.envMap===null&&wt.environment!==null&&(Un.envMapIntensity.value=wt.environmentIntensity),_r&&(ct.setValue(j,"toneMappingExposure",x.toneMappingExposure),Ve.needsLights&&(Yt=Ja,(cn=Un).ambientLightColor.needsUpdate=Yt,cn.lightProbe.needsUpdate=Yt,cn.directionalLights.needsUpdate=Yt,cn.directionalLightShadows.needsUpdate=Yt,cn.pointLights.needsUpdate=Yt,cn.pointLightShadows.needsUpdate=Yt,cn.spotLights.needsUpdate=Yt,cn.spotLightShadows.needsUpdate=Yt,cn.rectAreaLights.needsUpdate=Yt,cn.hemisphereLights.needsUpdate=Yt),$t&&Fe.fog===!0&&Me.refreshFogUniforms(Un,$t),Me.refreshMaterialUniforms(Un,Fe,re,ie,g.state.transmissionRenderTarget[We.id]),Zi.upload(j,Qc(Ve),Un,se));var cn,Yt;if(Fe.isShaderMaterial&&Fe.uniformsNeedUpdate===!0&&(Zi.upload(j,Qc(Ve),Un,se),Fe.uniformsNeedUpdate=!1),Fe.isSpriteMaterial&&ct.setValue(j,"center",Re.center),ct.setValue(j,"modelViewMatrix",Re.modelViewMatrix),ct.setValue(j,"normalMatrix",Re.normalMatrix),ct.setValue(j,"modelMatrix",Re.matrixWorld),Fe.isShaderMaterial||Fe.isRawShaderMaterial){let kt=Fe.uniformsGroups;for(let ri=0,nt=kt.length;ri<nt;ri++){let rh=kt[ri];ti.update(rh,ii),ti.bind(rh,ii)}}return ii})(w,q,Z,te,Y);G.setMaterial(te,ve);let Se=Z.index,Le=1;if(te.wireframe===!0){if(Se=Ee.getWireframeAttribute(Z),Se===void 0)return;Le=2}let De=Z.drawRange,we=Z.attributes.position,ze=De.start*Le,ot=(De.start+De.count)*Le;oe!==null&&(ze=Math.max(ze,oe.start*Le),ot=Math.min(ot,(oe.start+oe.count)*Le)),Se!==null?(ze=Math.max(ze,0),ot=Math.min(ot,Se.count)):we!=null&&(ze=Math.max(ze,0),ot=Math.min(ot,we.count));let Ke=ot-ze;if(Ke<0||Ke===1/0)return;let ut;ln.setup(Y,te,_e,Z,Se);let et=Ai;if(Se!==null&&(ut=be.get(Se),et=ds,et.setIndex(ut)),Y.isMesh)te.wireframe===!0?(G.setLineWidth(te.wireframeLinewidth*D()),et.setMode(j.LINES)):et.setMode(j.TRIANGLES);else if(Y.isLine){let We=te.linewidth;We===void 0&&(We=1),G.setLineWidth(We*D()),Y.isLineSegments?et.setMode(j.LINES):Y.isLineLoop?et.setMode(j.LINE_LOOP):et.setMode(j.LINE_STRIP)}else Y.isPoints?et.setMode(j.POINTS):Y.isSprite&&et.setMode(j.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)et.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))et.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let We=Y._multiDrawStarts,wt=Y._multiDrawCounts,vt=Y._multiDrawCount,Fe=Se?be.get(Se).bytesPerElement:1,Re=K.get(te).currentProgram.getUniforms();for(let $t=0;$t<vt;$t++)Re.setValue(j,"_gl_DrawID",$t),et.render(We[$t]/Fe,wt[$t])}else if(Y.isInstancedMesh)et.renderInstances(ze,Ke,Y.count);else if(Z.isInstancedBufferGeometry){let We=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,wt=Math.min(Z.instanceCount,We);et.renderInstances(ze,Ke,wt)}else et.render(ze,Ke)},this.compile=function(w,q,Z=null){Z===null&&(Z=w),g=Je.get(Z),g.init(q),y.push(g),Z.traverseVisible((function(Y){Y.isLight&&Y.layers.test(q.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))})),w!==Z&&w.traverseVisible((function(Y){Y.isLight&&Y.layers.test(q.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))})),g.setupLights();let te=new Set;return w.traverse((function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let oe=Y.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){let _e=oe[ve];$c(_e,Z,Y),te.add(_e)}else $c(oe,Z,Y),te.add(oe)})),y.pop(),g=null,te},this.compileAsync=function(w,q,Z=null){let te=this.compile(w,q,Z);return new Promise((Y=>{function oe(){te.forEach((function(ve){K.get(ve).currentProgram.isReady()&&te.delete(ve)})),te.size!==0?setTimeout(oe,10):Y(w)}W.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)}))};let Xa=null;function qc(){ni.stop()}function Yc(){ni.start()}let ni=new Fu;function ja(w,q,Z,te){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)g.pushLight(w),w.castShadow&&g.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||fe.intersectsSprite(w)){te&&L.setFromMatrixPosition(w.matrixWorld).applyMatrix4(F);let oe=Xe.update(w),ve=w.material;ve.visible&&m.push(w,oe,ve,Z,L.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||fe.intersectsObject(w))){let oe=Xe.update(w),ve=w.material;if(te&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),L.copy(w.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),L.copy(oe.boundingSphere.center)),L.applyMatrix4(w.matrixWorld).applyMatrix4(F)),Array.isArray(ve)){let _e=oe.groups;for(let Se=0,Le=_e.length;Se<Le;Se++){let De=_e[Se],we=ve[De.materialIndex];we&&we.visible&&m.push(w,oe,we,Z,L.z,De)}}else ve.visible&&m.push(w,oe,ve,Z,L.z,null)}}let Y=w.children;for(let oe=0,ve=Y.length;oe<ve;oe++)ja(Y[oe],q,Z,te)}function Zc(w,q,Z,te){let Y=w.opaque,oe=w.transmissive,ve=w.transparent;g.setupLightsView(Z),ue===!0&&st.setGlobalState(x.clippingPlanes,Z),te&&G.viewport(z.copy(te)),Y.length>0&&ps(Y,q,Z),oe.length>0&&ps(oe,q,Z),ve.length>0&&ps(ve,q,Z),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function Jc(w,q,Z,te){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[te.id]===void 0&&(g.state.transmissionRenderTarget[te.id]=new Pn(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?Jr:Xn,minFilter:$i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let Y=g.state.transmissionRenderTarget[te.id],oe=te.viewport||z;Y.setSize(oe.z,oe.w);let ve=x.getRenderTarget();x.setRenderTarget(Y),x.getClearColor(P),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),S&&He.render(Z);let _e=x.toneMapping;x.toneMapping=0;let Se=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),g.setupLightsView(te),ue===!0&&st.setGlobalState(x.clippingPlanes,te),ps(w,Z,te),se.updateMultisampleRenderTarget(Y),se.updateRenderTargetMipmap(Y),W.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let De=0,we=q.length;De<we;De++){let ze=q[De],ot=ze.object,Ke=ze.geometry,ut=ze.material,et=ze.group;if(ut.side===2&&ot.layers.test(te.layers)){let We=ut.side;ut.side=1,ut.needsUpdate=!0,Kc(ot,Z,te,Ke,ut,et),ut.side=We,ut.needsUpdate=!0,Le=!0}}Le===!0&&(se.updateMultisampleRenderTarget(Y),se.updateRenderTargetMipmap(Y))}x.setRenderTarget(ve),x.setClearColor(P,$),Se!==void 0&&(te.viewport=Se),x.toneMapping=_e}function ps(w,q,Z){let te=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,oe=w.length;Y<oe;Y++){let ve=w[Y],_e=ve.object,Se=ve.geometry,Le=te===null?ve.material:te,De=ve.group;_e.layers.test(Z.layers)&&Kc(_e,q,Z,Se,Le,De)}}function Kc(w,q,Z,te,Y,oe){w.onBeforeRender(x,q,Z,te,Y,oe),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(x,q,Z,te,w,oe),Y.transparent===!0&&Y.side===2&&Y.forceSinglePass===!1?(Y.side=1,Y.needsUpdate=!0,x.renderBufferDirect(Z,q,te,Y,w,oe),Y.side=0,Y.needsUpdate=!0,x.renderBufferDirect(Z,q,te,Y,w,oe),Y.side=2):x.renderBufferDirect(Z,q,te,Y,w,oe),w.onAfterRender(x,q,Z,te,Y,oe)}function fs(w,q,Z){q.isScene!==!0&&(q=O);let te=K.get(w),Y=g.state.lights,oe=g.state.shadowsArray,ve=Y.state.version,_e=ke.getParameters(w,Y.state,oe,q,Z),Se=ke.getProgramCacheKey(_e),Le=te.programs;te.environment=w.isMeshStandardMaterial?q.environment:null,te.fog=q.fog,te.envMap=(w.isMeshStandardMaterial?me:ge).get(w.envMap||te.environment),te.envMapRotation=te.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,Le===void 0&&(w.addEventListener("dispose",jc),Le=new Map,te.programs=Le);let De=Le.get(Se);if(De!==void 0){if(te.currentProgram===De&&te.lightsStateVersion===ve)return eh(w,_e),De}else _e.uniforms=ke.getUniforms(w),w.onBeforeCompile(_e,x),De=ke.acquireProgram(_e,Se),Le.set(Se,De),te.uniforms=_e.uniforms;let we=te.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(we.clippingPlanes=st.uniform),eh(w,_e),te.needsLights=(function(ze){return ze.isMeshLambertMaterial||ze.isMeshToonMaterial||ze.isMeshPhongMaterial||ze.isMeshStandardMaterial||ze.isShadowMaterial||ze.isShaderMaterial&&ze.lights===!0})(w),te.lightsStateVersion=ve,te.needsLights&&(we.ambientLightColor.value=Y.state.ambient,we.lightProbe.value=Y.state.probe,we.directionalLights.value=Y.state.directional,we.directionalLightShadows.value=Y.state.directionalShadow,we.spotLights.value=Y.state.spot,we.spotLightShadows.value=Y.state.spotShadow,we.rectAreaLights.value=Y.state.rectArea,we.ltc_1.value=Y.state.rectAreaLTC1,we.ltc_2.value=Y.state.rectAreaLTC2,we.pointLights.value=Y.state.point,we.pointLightShadows.value=Y.state.pointShadow,we.hemisphereLights.value=Y.state.hemi,we.directionalShadowMap.value=Y.state.directionalShadowMap,we.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,we.spotShadowMap.value=Y.state.spotShadowMap,we.spotLightMatrix.value=Y.state.spotLightMatrix,we.spotLightMap.value=Y.state.spotLightMap,we.pointShadowMap.value=Y.state.pointShadowMap,we.pointShadowMatrix.value=Y.state.pointShadowMatrix),te.currentProgram=De,te.uniformsList=null,De}function Qc(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=Zi.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function eh(w,q){let Z=K.get(w);Z.outputColorSpace=q.outputColorSpace,Z.batching=q.batching,Z.batchingColor=q.batchingColor,Z.instancing=q.instancing,Z.instancingColor=q.instancingColor,Z.instancingMorph=q.instancingMorph,Z.skinning=q.skinning,Z.morphTargets=q.morphTargets,Z.morphNormals=q.morphNormals,Z.morphColors=q.morphColors,Z.morphTargetsCount=q.morphTargetsCount,Z.numClippingPlanes=q.numClippingPlanes,Z.numIntersection=q.numClipIntersection,Z.vertexAlphas=q.vertexAlphas,Z.vertexTangents=q.vertexTangents,Z.toneMapping=q.toneMapping}ni.setAnimationLoop((function(w){Xa&&Xa(w)})),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(w){Xa=w,mt.setAnimationLoop(w),w===null?ni.stop():ni.start()},mt.addEventListener("sessionstart",qc),mt.addEventListener("sessionend",Yc),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(q),q=mt.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,q,R),g=Je.get(w,y.length),g.init(q),y.push(g),F.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),fe.setFromProjectionMatrix(F),A=this.localClippingEnabled,ue=st.init(this.clippingPlanes,A),m=$e.get(w,_.length),m.init(),_.push(m),mt.enabled===!0&&mt.isPresenting===!0){let oe=x.xr.getDepthSensingMesh();oe!==null&&ja(oe,q,-1/0,x.sortObjects)}ja(w,q,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(le,ce),S=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,S&&He.addToRenderList(m,w),this.info.render.frame++,ue===!0&&st.beginShadows();let Z=g.state.shadowsArray;ye.render(Z,w,q),ue===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,Y=m.transmissive;if(g.setupLights(),q.isArrayCamera){let oe=q.cameras;if(Y.length>0)for(let ve=0,_e=oe.length;ve<_e;ve++)Jc(te,Y,w,oe[ve]);S&&He.render(w);for(let ve=0,_e=oe.length;ve<_e;ve++){let Se=oe[ve];Zc(m,w,Se,Se.viewport)}}else Y.length>0&&Jc(te,Y,w,q),S&&He.render(w),Zc(m,w,q);R!==null&&(se.updateMultisampleRenderTarget(R),se.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,q),ln.resetDefaultState(),U=-1,N=null,y.pop(),y.length>0?(g=y[y.length-1],ue===!0&&st.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,_.pop(),m=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,q,Z){K.get(w.texture).__webglTexture=q,K.get(w.depthTexture).__webglTexture=Z;let te=K.get(w);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=Z===void 0,te.__autoAllocateDepthBuffer||W.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,q){let Z=K.get(w);Z.__webglFramebuffer=q,Z.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,Z=0){R=w,M=q,I=Z;let te=!0,Y=null,oe=!1,ve=!1;if(w){let _e=K.get(w);if(_e.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(j.FRAMEBUFFER,null),te=!1;else if(_e.__webglFramebuffer===void 0)se.setupRenderTarget(w);else if(_e.__hasExternalTextures)se.rebindTextures(w,K.get(w.texture).__webglTexture,K.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let De=w.depthTexture;if(_e.__boundDepthTexture!==De){if(De!==null&&K.has(De)&&(w.width!==De.image.width||w.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(w)}}let Se=w.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ve=!0);let Le=K.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Y=Array.isArray(Le[q])?Le[q][Z]:Le[q],oe=!0):Y=w.samples>0&&se.useMultisampledRTT(w)===!1?K.get(w).__webglMultisampledFramebuffer:Array.isArray(Le)?Le[Z]:Le,z.copy(w.viewport),k.copy(w.scissor),X=w.scissorTest}else z.copy(J).multiplyScalar(re).floor(),k.copy(ee).multiplyScalar(re).floor(),X=he;if(G.bindFramebuffer(j.FRAMEBUFFER,Y)&&te&&G.drawBuffers(w,Y),G.viewport(z),G.scissor(k),G.setScissorTest(X),oe){let _e=K.get(w.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+q,_e.__webglTexture,Z)}else if(ve){let _e=K.get(w.texture),Se=q||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,_e.__webglTexture,Z||0,Se)}U=-1},this.readRenderTargetPixels=function(w,q,Z,te,Y,oe,ve){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=K.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(_e=_e[ve]),_e){G.bindFramebuffer(j.FRAMEBUFFER,_e);try{let Se=w.texture,Le=Se.format,De=Se.type;if(!ne.textureFormatReadable(Le))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(De))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");q>=0&&q<=w.width-te&&Z>=0&&Z<=w.height-Y&&j.readPixels(q,Z,te,Y,jt.convert(Le),jt.convert(De),oe)}finally{let Se=R!==null?K.get(R).__webglFramebuffer:null;G.bindFramebuffer(j.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(w,q,Z,te,Y,oe,ve){if(!w||!w.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=K.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(_e=_e[ve]),_e){let Se=w.texture,Le=Se.format,De=Se.type;if(!ne.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=w.width-te&&Z>=0&&Z<=w.height-Y){G.bindFramebuffer(j.FRAMEBUFFER,_e);let we=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,we),j.bufferData(j.PIXEL_PACK_BUFFER,oe.byteLength,j.STREAM_READ),j.readPixels(q,Z,te,Y,jt.convert(Le),jt.convert(De),0);let ze=R!==null?K.get(R).__webglFramebuffer:null;G.bindFramebuffer(j.FRAMEBUFFER,ze);let ot=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await(function(Ke,ut,et){return new Promise((function(We,wt){setTimeout((function vt(){switch(Ke.clientWaitSync(ut,Ke.SYNC_FLUSH_COMMANDS_BIT,0)){case Ke.WAIT_FAILED:wt();break;case Ke.TIMEOUT_EXPIRED:setTimeout(vt,et);break;default:We()}}),et)}))})(j,ot,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,we),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,oe),j.deleteBuffer(we),j.deleteSync(ot),oe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,q=null,Z=0){w.isTexture!==!0&&(Ur("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,w=arguments[1]);let te=Math.pow(2,-Z),Y=Math.floor(w.image.width*te),oe=Math.floor(w.image.height*te),ve=q!==null?q.x:0,_e=q!==null?q.y:0;se.setTexture2D(w,0),j.copyTexSubImage2D(j.TEXTURE_2D,Z,0,0,ve,_e,Y,oe),G.unbindTexture()},this.copyTextureToTexture=function(w,q,Z=null,te=null,Y=0){let oe,ve,_e,Se,Le,De,we,ze,ot;w.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,w=arguments[1],q=arguments[2],Y=arguments[3]||0,Z=null);let Ke=w.isCompressedTexture?w.mipmaps[Y]:w.image;Z!==null?(oe=Z.max.x-Z.min.x,ve=Z.max.y-Z.min.y,_e=Z.isBox3?Z.max.z-Z.min.z:1,Se=Z.min.x,Le=Z.min.y,De=Z.isBox3?Z.min.z:0):(oe=Ke.width,ve=Ke.height,_e=Ke.depth||1,Se=0,Le=0,De=0),te!==null?(we=te.x,ze=te.y,ot=te.z):(we=0,ze=0,ot=0);let ut=jt.convert(q.format),et=jt.convert(q.type),We;q.isData3DTexture?(se.setTexture3D(q,0),We=j.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(se.setTexture2DArray(q,0),We=j.TEXTURE_2D_ARRAY):(se.setTexture2D(q,0),We=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,q.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,q.unpackAlignment);let wt=j.getParameter(j.UNPACK_ROW_LENGTH),vt=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Fe=j.getParameter(j.UNPACK_SKIP_PIXELS),Re=j.getParameter(j.UNPACK_SKIP_ROWS),$t=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,Ke.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ke.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Se),j.pixelStorei(j.UNPACK_SKIP_ROWS,Le),j.pixelStorei(j.UNPACK_SKIP_IMAGES,De);let $a=w.isDataArrayTexture||w.isData3DTexture,yr=q.isDataArrayTexture||q.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Ci=K.get(w),qa=K.get(q),Ya=K.get(Ci.__renderTarget),Za=K.get(qa.__renderTarget);G.bindFramebuffer(j.READ_FRAMEBUFFER,Ya.__webglFramebuffer),G.bindFramebuffer(j.DRAW_FRAMEBUFFER,Za.__webglFramebuffer);for(let Ln=0;Ln<_e;Ln++)$a&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,K.get(w).__webglTexture,Y,De+Ln),w.isDepthTexture?(yr&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,K.get(q).__webglTexture,Y,ot+Ln),j.blitFramebuffer(Se,Le,oe,ve,we,ze,oe,ve,j.DEPTH_BUFFER_BIT,j.NEAREST)):yr?j.copyTexSubImage3D(We,Y,we,ze,ot+Ln,Se,Le,oe,ve):j.copyTexSubImage2D(We,Y,we,ze,ot+Ln,Se,Le,oe,ve);G.bindFramebuffer(j.READ_FRAMEBUFFER,null),G.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else yr?w.isDataTexture||w.isData3DTexture?j.texSubImage3D(We,Y,we,ze,ot,oe,ve,_e,ut,et,Ke.data):q.isCompressedArrayTexture?j.compressedTexSubImage3D(We,Y,we,ze,ot,oe,ve,_e,ut,Ke.data):j.texSubImage3D(We,Y,we,ze,ot,oe,ve,_e,ut,et,Ke):w.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Y,we,ze,oe,ve,ut,et,Ke.data):w.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Y,we,ze,Ke.width,Ke.height,ut,Ke.data):j.texSubImage2D(j.TEXTURE_2D,Y,we,ze,oe,ve,ut,et,Ke);j.pixelStorei(j.UNPACK_ROW_LENGTH,wt),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,vt),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Fe),j.pixelStorei(j.UNPACK_SKIP_ROWS,Re),j.pixelStorei(j.UNPACK_SKIP_IMAGES,$t),Y===0&&q.generateMipmaps&&j.generateMipmap(We),G.unbindTexture()},this.copyTextureToTexture3D=function(w,q,Z=null,te=null,Y=0){return w.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,te=arguments[1]||null,w=arguments[2],q=arguments[3],Y=arguments[4]||0),Ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,q,Z,te,Y)},this.initRenderTarget=function(w){K.get(w).__webglFramebuffer===void 0&&se.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?se.setTextureCube(w,0):w.isData3DTexture?se.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?se.setTexture2DArray(w,0):se.setTexture2D(w,0),G.unbindTexture()},this.resetState=function(){M=0,I=0,R=null,G.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var Vr=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vt,this.environmentIntensity=1,this.environmentRotation=new Vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ug=new C;var Dg=new C,Ng=new C,Og=new C,Bg=new ae,Fg=new ae,kg=new Ae,zg=new C,Hg=new C,Vg=new C,Gg=new ae,Wg=new ae,Xg=new ae;var jg=new C,$g=new C;var qg=new C,Yg=new rt,Zg=new rt,Jg=new C,Kg=new Ae,Qg=new C,e0=new sn,t0=new Ae,n0=new _i;var Bl=class extends It{constructor(e=null,t=1,n=1,r,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},i0=new Ae,r0=new Ae;var da=class extends Bt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xi=new Ae,hu=new Ae,ks=[],uu=new rn,mm=new Ae,Pr=new qe,Ir=new sn,ar=class extends qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new da(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,mm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),uu.copy(e.boundingBox).applyMatrix4(Xi),this.boundingBox.union(uu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),Ir.copy(e.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),e.ray.intersectsSphere(Ir)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xi),hu.multiplyMatrices(n,Xi),Pr.matrixWorld=hu,Pr.raycast(e,ks);for(let a=0,o=ks.length;a<o;a++){let l=ks[a];l.instanceId=s,l.object=this,t.push(l)}ks.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new da(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bl(new Float32Array(r*this.count),r,this.count,xc,dn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Fl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},s0=new Ae,a0=new Pe(1,1,1),o0=new rr,l0=new rn,c0=new sn,h0=new C,u0=new C,d0=new C,p0=new Fl,f0=new qe;var xi=class extends $n{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pa=new C,fa=new C,du=new Ae,Lr=new _i,zs=new sn,Do=new C,pu=new C,bi=class extends St{constructor(e=new Qe,t=new xi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)pa.fromBufferAttribute(t,r-1),fa.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=pa.distanceTo(fa);e.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(r),zs.radius+=s,e.ray.intersectsSphere(zs)===!1)return;du.copy(r).invert(),Lr.copy(e.ray).applyMatrix4(du);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let f=d,v=p-1;f<v;f+=c){let m=h.getX(f),g=h.getX(f+1),_=Hs(this,e,Lr,l,m,g);_&&t.push(_)}if(this.isLineLoop){let f=h.getX(p-1),v=h.getX(d),m=Hs(this,e,Lr,l,f,v);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,v=p-1;f<v;f+=c){let m=Hs(this,e,Lr,l,f,f+1);m&&t.push(m)}if(this.isLineLoop){let f=Hs(this,e,Lr,l,p-1,d);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hs(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(pa.fromBufferAttribute(a,r),fa.fromBufferAttribute(a,s),t.distanceSqToSegment(pa,fa,Do,pu)>n)return;Do.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(Do);return o<e.near||o>e.far?void 0:{distance:o,point:pu.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var m0=new C,g0=new C;var v0=new Ae,y0=new _i,_0=new sn,x0=new C;var ma=class extends It{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ae:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,r=[],s=[],a=[],o=new C,l=new Ae;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new C)}s[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(_t(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(_t(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gr=class extends Gt{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kl=class extends Gr{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tc(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,r(a,o,d,p)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}var Vs=new C,No=new Tc,Oo=new Tc,Bo=new Tc,zl=class extends Gt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new C){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Vs.subVectors(r[0],r[1]).add(r[0]),o=Vs);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Vs.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Vs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),No.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,v,m),Oo.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,v,m),Bo.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(No.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Oo.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Bo.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(No.calc(h),Oo.calc(h),Bo.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new C().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fu(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function Nr(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function Or(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var ga=class extends Gt{constructor(e=new ae,t=new ae,n=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ae){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Or(e,r.x,s.x,a.x,o.x),Or(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hl=class extends Gt{constructor(e=new C,t=new C,n=new C,r=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new C){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Or(e,r.x,s.x,a.x,o.x),Or(e,r.y,s.y,a.y,o.y),Or(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends Gt{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends Gt{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Gt{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Nr(e,r.x,s.x,a.x),Nr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Gt{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Nr(e,r.x,s.x,a.x),Nr(e,r.y,s.y,a.y),Nr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Gt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(fu(o,l.x,c.x,h.x,u.x),fu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ae().fromArray(r))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:kl,CatmullRomCurve3:zl,CubicBezierCurve:ga,CubicBezierCurve3:Hl,EllipseCurve:Gr,LineCurve:va,LineCurve3:Vl,QuadraticBezierCurve:ya,QuadraticBezierCurve3:_a,SplineCurve:xa}),Gl=class extends Gt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ba[r.type]().fromJSON(r))}return this}},Wr=class extends Gl{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new va(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ya(this.currentPoint.clone(),new ae(e,t),new ae(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new ga(this.currentPoint.clone(),new ae(e,t),new ae(n,r),new ae(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new Gr(e,t,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},In=class i extends Qe{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=_t(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new C,d=new ae,p=new C,f=new C,v=new C,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-m,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let _=0;_<=t;_++){let y=n+_*h*r,x=Math.sin(y),b=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*b,a.push(u.x,u.y,u.z),d.x=_/t,d.y=M/(e.length-1),o.push(d.x,d.y);let I=l[3*M+0]*x,R=l[3*M+1],U=l[3*M+0]*b;c.push(I,R,U)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,b=x,M=x+e.length,I=x+e.length+1,R=x+1;s.push(b,M,R),s.push(I,R,M)}this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Xr=class i extends In{constructor(e=1,t=1,n=4,r=8){let s=new Wr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Wl=class i extends Qe{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new C,h=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},or=class i extends Qe{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,v=[],m=n/2,g=0;function _(y){let x=f,b=new ae,M=new C,I=0,R=y===!0?e:t,U=y===!0?1:-1;for(let z=1;z<=r;z++)u.push(0,m*U,0),d.push(0,U,0),p.push(.5,.5),f++;let N=f;for(let z=0;z<=r;z++){let k=z/r*l+o,X=Math.cos(k),P=Math.sin(k);M.x=R*P,M.y=m*U,M.z=R*X,u.push(M.x,M.y,M.z),d.push(0,U,0),b.x=.5*X+.5,b.y=.5*P*U+.5,p.push(b.x,b.y),f++}for(let z=0;z<r;z++){let k=x+z,X=N+z;y===!0?h.push(X,X+1,k):h.push(X+1,X,k),I+=3}c.addGroup(g,I,y===!0?1:2),g+=I}(function(){let y=new C,x=new C,b=0,M=(t-e)/n;for(let I=0;I<=s;I++){let R=[],U=I/s,N=U*(t-e)+e;for(let z=0;z<=r;z++){let k=z/r,X=k*l+o,P=Math.sin(X),$=Math.cos(X);x.x=N*P,x.y=-U*n+m,x.z=N*$,u.push(x.x,x.y,x.z),y.set(P,M,$).normalize(),d.push(y.x,y.y,y.z),p.push(k,1-U),R.push(f++)}v.push(R)}for(let I=0;I<r;I++)for(let R=0;R<s;R++){let U=v[R][I],N=v[R+1][I],z=v[R+1][I+1],k=v[R][I+1];(e>0||R!==0)&&(h.push(U,N,k),b+=3),(t>0||R!==s-1)&&(h.push(N,z,k),b+=3)}c.addGroup(g,b,0),g+=b})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jr=class i extends or{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mi=class i extends Qe{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(d,p,f,v){let m=v+1,g=[];for(let _=0;_<=m;_++){g[_]=[];let y=d.clone().lerp(f,_/m),x=p.clone().lerp(f,_/m),b=m-_;for(let M=0;M<=b;M++)g[_][M]=M===0&&_===m?y:y.clone().lerp(x,M/b)}for(let _=0;_<m;_++)for(let y=0;y<2*(m-_)-1;y++){let x=Math.floor(y/2);y%2==0?(l(g[_][x+1]),l(g[_+1][x]),l(g[_][x])):(l(g[_][x+1]),l(g[_+1][x+1]),l(g[_+1][x]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,v){v<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new C,f=new C,v=new C;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],v),o(p,f,v,d)})(r),(function(d){let p=new C;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let d=new C;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let v=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(v,1-m)}var p;(function(){let f=new C,v=new C,m=new C,g=new C,_=new ae,y=new ae,x=new ae;for(let b=0,M=0;b<s.length;b+=9,M+=6){f.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),m.set(s[b+6],s[b+7],s[b+8]),_.set(a[M+0],a[M+1]),y.set(a[M+2],a[M+3]),x.set(a[M+4],a[M+5]),g.copy(f).add(v).add(m).divideScalar(3);let I=u(g);h(_,M+0,f,I),h(y,M+2,v,I),h(x,M+4,m,I)}})(),(function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],m=a[f+2],g=a[f+4],_=Math.max(v,m,g),y=Math.min(v,m,g);_>.9&&y<.1&&(v<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),g<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(s.slice(),3)),this.setAttribute("uv",new Ce(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Xl=class i extends Mi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Gs=new C,Ws=new C,Fo=new C,Xs=new Gn,jl=class extends Qe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(ea*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:g}=Xs;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Xs.getNormal(Fo),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let y=(_+1)%3,x=u[_],b=u[y],M=Xs[h[_]],I=Xs[h[y]],R=`${x}_${b}`,U=`${b}_${x}`;U in d&&d[U]?(Fo.dot(d[U].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(I.x,I.y,I.z)),d[U]=null):R in d||(d[R]={index0:c[_],index1:c[y],normal:Fo.clone()})}}for(let f in d)if(d[f]){let{index0:v,index1:m}=d[f];Gs.fromBufferAttribute(o,v),Ws.fromBufferAttribute(o,m),p.push(Gs.x,Gs.y,Gs.z),p.push(Ws.x,Ws.y,Ws.z)}this.setAttribute("position",new Ce(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ma=class extends Wr{constructor(e){super(e),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Wr().fromJSON(r))}return this}},gm=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=mu(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(n&&(s=(function(f,v,m,g){let _=[],y,x,b,M,I;for(y=0,x=v.length;y<x;y++)b=v[y]*g,M=y<x-1?v[y+1]*g:f.length,I=mu(f,b,M,g,!1),I===I.next&&(I.steiner=!0),_.push(wm(I));for(_.sort(bm),y=0;y<_.length;y++)m=Mm(_[y],m);return m})(i,e,s,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let f=t;f<r;f+=t)u=i[f],d=i[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return $r(s,a,t,o,l,p,0),a};function mu(i,e,t,n,r){let s,a;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(i,e,t,n)>0)for(s=e;s<t;s+=n)a=gu(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=gu(s,i[s],i[s+1],a);return a&&Ia(a,a.next)&&(Yr(a),a=a.next),a}function Si(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Ia(n,n.next)&&at(n.prev,n,n.next)!==0)n=n.next;else{if(Yr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function $r(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=$l(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let m,g,_,y,x,b,M,I,R=1;do{for(g=v,v=null,x=null,b=0;g;){for(b++,_=g,M=0,m=0;m<R&&(M++,_=_.nextZ,_);m++);for(I=R;M>0||I>0&&_;)M!==0&&(I===0||!_||g.z<=_.z)?(y=g,g=g.nextZ,M--):(y=_,_=_.nextZ,I--),x?x.nextZ=y:v=y,y.prevZ=x,x=y;g=_}x.nextZ=null,R*=2}while(b>1)})(f)})(i,n,r,s);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,s?ym(i,n,r,s):vm(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Yr(i),i=l.next,c=l.next;else if((i=l)===c){a?a===1?$r(i=_m(Si(i),e,t),e,t,n,r,s,2):a===2&&xm(i,e,t,n,r,s):$r(Si(i),e,t,n,r,s,1);break}}function vm(i){let e=i.prev,t=i,n=i.next;if(at(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&qi(r,o,s,l,a,c,f.x,f.y)&&at(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function ym(i,e,t,n){let r=i.prev,s=i,a=i.next;if(at(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=$l(p,f,e,t,n),_=$l(v,m,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=g&&x&&x.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&qi(o,h,l,u,c,d,y.x,y.y)&&at(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=v&&x.y>=f&&x.y<=m&&x!==r&&x!==a&&qi(o,h,l,u,c,d,x.x,x.y)&&at(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&qi(o,h,l,u,c,d,y.x,y.y)&&at(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=v&&x.y>=f&&x.y<=m&&x!==r&&x!==a&&qi(o,h,l,u,c,d,x.x,x.y)&&at(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function _m(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Ia(r,s)&&Gu(r,n,n.next,s)&&qr(r,s)&&qr(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Yr(n),Yr(n.next),n=i=s),n=n.next}while(n!==i);return Si(n)}function xm(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tm(a,o)){let l=Wu(a,o);return a=Si(a,a.next),l=Si(l,l.next),$r(a,e,t,n,r,s,0),void $r(l,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function bm(i,e){return i.x-e.x}function Mm(i,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,v=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&qi(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),qr(o,r)&&(f<v||f===v&&(o.x>a.x||o.x===a.x&&Sm(a,o)))&&(a=o,v=f)),o=o.next;while(o!==u);return a})(i,e);if(!t)return e;let n=Wu(t,i);return Si(n,n.next),Si(t,t.next)}function Sm(i,e){return at(i.prev,i,e.prev)<0&&at(e.next,i,i.next)<0}function $l(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function wm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function qi(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Tm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&Gu(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(qr(i,e)&&qr(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(at(i.prev,i,e.prev)||at(i,e.prev,e))||Ia(i,e)&&at(i.prev,i,i.next)>0&&at(e.prev,e,e.next)>0)}function at(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ia(i,e){return i.x===e.x&&i.y===e.y}function Gu(i,e,t,n){let r=$s(at(i,e,t)),s=$s(at(i,e,n)),a=$s(at(t,n,i)),o=$s(at(t,n,e));return r!==s&&a!==o||!(r!==0||!js(i,t,e))||!(s!==0||!js(i,n,e))||!(a!==0||!js(t,i,n))||!(o!==0||!js(t,e,n))}function js(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $s(i){return i>0?1:i<0?-1:0}function qr(i,e){return at(i.prev,i,i.next)<0?at(i,e,i.next)>=0&&at(i,i.prev,e)>=0:at(i,e,i.prev)<0||at(i,i.next,e)<0}function Wu(i,e){let t=new ql(i.i,i.x,i.y),n=new ql(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function gu(i,e,t,n){let r=new ql(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ql(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Wn=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];vu(e),yu(n,e);let a=e.length;t.forEach(vu);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,yu(n,t[l]);let o=gm(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function vu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Yl=class i extends Qe{constructor(e=new Ma([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Em,y,x,b,M,I,R=!1;g&&(y=g.getSpacedPoints(h),R=!0,d=!1,x=g.computeFrenetFrames(h,!1),b=new C,M=new C,I=new C),d||(m=0,p=0,f=0,v=0);let U=o.extractPoints(c),N=U.shape,z=U.holes;if(!Wn.isClockWise(N)){N=N.reverse();for(let B=0,L=z.length;B<L;B++){let O=z[B];Wn.isClockWise(O)&&(z[B]=O.reverse())}}let k=Wn.triangulateShape(N,z),X=N;for(let B=0,L=z.length;B<L;B++){let O=z[B];N=N.concat(O)}function P(B,L,O){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(L,O)}let $=N.length,V=k.length;function ie(B,L,O){let S,D,W,ne=B.x-L.x,G=B.y-L.y,Q=O.x-B.x,K=O.y-B.y,se=ne*ne+G*G,ge=ne*K-G*Q;if(Math.abs(ge)>Number.EPSILON){let me=Math.sqrt(se),be=Math.sqrt(Q*Q+K*K),Ee=L.x-G/me,Xe=L.y+ne/me,ke=((O.x-K/be-Ee)*K-(O.y+Q/be-Xe)*Q)/(ne*K-G*Q);S=Ee+ne*ke-B.x,D=Xe+G*ke-B.y;let Me=S*S+D*D;if(Me<=2)return new ae(S,D);W=Math.sqrt(Me/2)}else{let me=!1;ne>Number.EPSILON?Q>Number.EPSILON&&(me=!0):ne<-Number.EPSILON?Q<-Number.EPSILON&&(me=!0):Math.sign(G)===Math.sign(K)&&(me=!0),me?(S=-G,D=ne,W=Math.sqrt(se)):(S=ne,D=G,W=Math.sqrt(se/2))}return new ae(S/W,D/W)}let re=[];for(let B=0,L=X.length,O=L-1,S=B+1;B<L;B++,O++,S++)O===L&&(O=0),S===L&&(S=0),re[B]=ie(X[B],X[O],X[S]);let le=[],ce,J=re.concat();for(let B=0,L=z.length;B<L;B++){let O=z[B];ce=[];for(let S=0,D=O.length,W=D-1,ne=S+1;S<D;S++,W++,ne++)W===D&&(W=0),ne===D&&(ne=0),ce[S]=ie(O[S],O[W],O[ne]);le.push(ce),J=J.concat(ce)}for(let B=0;B<m;B++){let L=B/m,O=p*Math.cos(L*Math.PI/2),S=f*Math.sin(L*Math.PI/2)+v;for(let D=0,W=X.length;D<W;D++){let ne=P(X[D],re[D],S);fe(ne.x,ne.y,-O)}for(let D=0,W=z.length;D<W;D++){let ne=z[D];ce=le[D];for(let G=0,Q=ne.length;G<Q;G++){let K=P(ne[G],ce[G],S);fe(K.x,K.y,-O)}}}let ee=f+v;for(let B=0;B<$;B++){let L=d?P(N[B],J[B],ee):N[B];R?(M.copy(x.normals[0]).multiplyScalar(L.x),b.copy(x.binormals[0]).multiplyScalar(L.y),I.copy(y[0]).add(M).add(b),fe(I.x,I.y,I.z)):fe(L.x,L.y,0)}for(let B=1;B<=h;B++)for(let L=0;L<$;L++){let O=d?P(N[L],J[L],ee):N[L];R?(M.copy(x.normals[B]).multiplyScalar(O.x),b.copy(x.binormals[B]).multiplyScalar(O.y),I.copy(y[B]).add(M).add(b),fe(I.x,I.y,I.z)):fe(O.x,O.y,u/h*B)}for(let B=m-1;B>=0;B--){let L=B/m,O=p*Math.cos(L*Math.PI/2),S=f*Math.sin(L*Math.PI/2)+v;for(let D=0,W=X.length;D<W;D++){let ne=P(X[D],re[D],S);fe(ne.x,ne.y,u+O)}for(let D=0,W=z.length;D<W;D++){let ne=z[D];ce=le[D];for(let G=0,Q=ne.length;G<Q;G++){let K=P(ne[G],ce[G],S);R?fe(K.x,K.y+y[h-1].y,y[h-1].x+O):fe(K.x,K.y,u+O)}}}function he(B,L){let O=B.length;for(;--O>=0;){let S=O,D=O-1;D<0&&(D=B.length-1);for(let W=0,ne=h+2*m;W<ne;W++){let G=$*W,Q=$*(W+1);A(L+S+G,L+D+G,L+D+Q,L+S+Q)}}}function fe(B,L,O){l.push(B),l.push(L),l.push(O)}function ue(B,L,O){T(B),T(L),T(O);let S=r.length/3,D=_.generateTopUV(n,r,S-3,S-2,S-1);F(D[0]),F(D[1]),F(D[2])}function A(B,L,O,S){T(B),T(L),T(S),T(L),T(O),T(S);let D=r.length/3,W=_.generateSideWallUV(n,r,D-6,D-3,D-2,D-1);F(W[0]),F(W[1]),F(W[3]),F(W[1]),F(W[2]),F(W[3])}function T(B){r.push(l[3*B+0]),r.push(l[3*B+1]),r.push(l[3*B+2])}function F(B){s.push(B.x),s.push(B.y)}(function(){let B=r.length/3;if(d){let L=0,O=$*L;for(let S=0;S<V;S++){let D=k[S];ue(D[2]+O,D[1]+O,D[0]+O)}L=h+2*m,O=$*L;for(let S=0;S<V;S++){let D=k[S];ue(D[0]+O,D[1]+O,D[2]+O)}}else{for(let L=0;L<V;L++){let O=k[L];ue(O[2],O[1],O[0])}for(let L=0;L<V;L++){let O=k[L];ue(O[0]+$*h,O[1]+$*h,O[2]+$*h)}}n.addGroup(B,r.length/3-B,0)})(),(function(){let B=r.length/3,L=0;he(X,L),L+=X.length;for(let O=0,S=z.length;O<S;O++){let D=z[O];he(D,L),L+=D.length}n.addGroup(B,r.length/3-B,1)})()}this.setAttribute("position",new Ce(r,3)),this.setAttribute("uv",new Ce(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ba[r.type]().fromJSON(r)),new i(n,e.options)}},Em={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new ae(s,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*r],p=e[3*r+1],f=e[3*r+2],v=e[3*s],m=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-u),new ae(d,1-f),new ae(v,1-g)]:[new ae(o,1-l),new ae(h,1-u),new ae(p,1-f),new ae(m,1-g)]}},Zl=class i extends Mi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Jl=class i extends Mi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Kl=class i extends Qe{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new C,f=new ae;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){let g=s+m/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let v=0;v<r;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,y=_,x=_+n+1,b=_+n+2,M=_+1;o.push(y,x,M),o.push(x,b,M)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ql=class i extends Qe{constructor(e=new Ma([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Wn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let _=f[m];Wn.isClockWise(_)===!0&&(f[m]=_.reverse())}let v=Wn.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let _=f[m];p=p.concat(_)}for(let m=0,g=p.length;m<g;m++){let _=p[m];r.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],y=_[0]+u,x=_[1]+u,b=_[2]+u;n.push(y,x,b),l+=3}}this.setIndex(n),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(s,3)),this.setAttribute("uv",new Ce(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},Zn=class i extends Qe{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,p=[],f=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],y=g/n,x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(r+M*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(r+M*s)*Math.sin(a+y*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(M+x,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let y=h[g][_+1],x=h[g][_],b=h[g+1][_],M=h[g+1][_+1];(g!==0||a>0)&&p.push(y,x,M),(g!==n-1||l<Math.PI)&&p.push(x,b,M)}this.setIndex(p),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ec=class i extends Mi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},lr=class i extends Qe{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new C,u=new C,d=new C;for(let p=0;p<=n;p++)for(let f=0;f<=r;f++){let v=f/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=r;f++){let v=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,g=(r+1)*(p-1)+f,_=(r+1)*p+f;a.push(v,m,_),a.push(m,g,_)}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},tc=class i extends Qe{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new C,d=new C,p=new C,f=new C,v=new C,m=new C,g=new C;for(let y=0;y<=n;++y){let x=y/n*s*Math.PI*2;_(x,s,a,e,p),_(x+.01,s,a,e,f),m.subVectors(f,p),g.addVectors(f,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let b=0;b<=r;++b){let M=b/r*Math.PI*2,I=-t*Math.cos(M),R=t*Math.sin(M);u.x=p.x+(I*g.x+R*v.x),u.y=p.y+(I*g.y+R*v.y),u.z=p.z+(I*g.z+R*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(y/n),h.push(b/r)}}for(let y=1;y<=n;y++)for(let x=1;x<=r;x++){let b=(r+1)*(y-1)+(x-1),M=(r+1)*y+(x-1),I=(r+1)*y+x,R=(r+1)*(y-1)+x;o.push(b,M,R),o.push(M,I,R)}function _(y,x,b,M,I){let R=Math.cos(y),U=Math.sin(y),N=b/x*y,z=Math.cos(N);I.x=M*(2+z)*.5*R,I.y=M*(2+z)*U*.5,I.z=M*Math.sin(N)*.5}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},nc=class i extends Qe{constructor(e=new _a(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new ae,h=new C,u=[],d=[],p=[],f=[];function v(m){h=e.getPointAt(m/t,h);let g=a.normals[m],_=a.binormals[m];for(let y=0;y<=r;y++){let x=y/r*Math.PI*2,b=Math.sin(x),M=-Math.cos(x);l.x=M*g.x+b*_.x,l.y=M*g.y+b*_.y,l.z=M*g.z+b*_.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=r;g++)c.x=m/t,c.y=g/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=r;g++){let _=(r+1)*(m-1)+(g-1),y=(r+1)*m+(g-1),x=(r+1)*m+g,b=(r+1)*(m-1)+g;f.push(_,y,b),f.push(y,x,b)}})()})(),this.setIndex(f),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ic=class extends Qe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new C,s=new C;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),g=o.getX(p+(v+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,g),_u(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),_u(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function _u(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var b0=Object.freeze({__proto__:null,BoxGeometry:nr,CapsuleGeometry:Xr,CircleGeometry:Wl,ConeGeometry:jr,CylinderGeometry:or,DodecahedronGeometry:Xl,EdgesGeometry:jl,ExtrudeGeometry:Yl,IcosahedronGeometry:Zl,LatheGeometry:In,OctahedronGeometry:Jl,PlaneGeometry:Yn,PolyhedronGeometry:Mi,RingGeometry:Kl,ShapeGeometry:Ql,SphereGeometry:Zn,TetrahedronGeometry:ec,TorusGeometry:lr,TorusKnotGeometry:tc,TubeGeometry:nc,WireframeGeometry:ic});var Lt=class extends $n{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function qs(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Am(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rc=class extends cr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gh:s=e,o=2*t-n;break;case vh:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:a=e,l=2*n-t;break;case vh:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(r-t),v=f*f,m=v*f,g=-d*m+2*d*v-d*f,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*f+1,y=(-1-p)*m+(1.5+p)*v+.5*f,x=p*m-p*v;for(let b=0;b!==o;++b)s[b]=g*a[h+b]+_*a[c+b]+y*a[l+b]+x*a[u+b];return s}},sc=class extends cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},ac=class extends cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qs(t,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qs(e.times,Array),values:qs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case _l:t=this.InterpolantFactoryMethodLinear;break;case so:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return so}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Am(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===so,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};nn.prototype.TimeBufferType=Float32Array,nn.prototype.ValueBufferType=Float32Array,nn.prototype.DefaultInterpolation=_l;var gi=class extends nn{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool",gi.prototype.ValueBufferType=Array,gi.prototype.DefaultInterpolation=ta,gi.prototype.InterpolantFactoryMethodLinear=void 0,gi.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends nn{};oc.prototype.ValueTypeName="color";var lc=class extends nn{};lc.prototype.ValueTypeName="number";var cc=class extends cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ht.slerpFlat(s,0,a,c-o,a,c,l);return s}},Sa=class extends nn{InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}};Sa.prototype.ValueTypeName="quaternion",Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends nn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="string",vi.prototype.ValueBufferType=Array,vi.prototype.DefaultInterpolation=ta,vi.prototype.InterpolantFactoryMethodLinear=void 0,vi.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends nn{};hc.prototype.ValueTypeName="vector";var uc=class{constructor(e,t,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Cm=new uc,dc=class{constructor(e){this.manager=e!==void 0?e:Cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,s){n.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ta=class extends wa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ko=new Ae,xu=new C,bu=new C,pc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;xu.setFromMatrixPosition(e.matrixWorld),t.position.copy(xu),bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bu),t.updateMatrixWorld(),ko.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ko),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ko)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var M0=new Ae,S0=new C,w0=new C;var fc=class extends pc{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends wa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new fc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var T0=new Ae,E0=new Ae,A0=new Ae;var C0=new C,R0=new Ht,P0=new C,I0=new C;var L0=new C,U0=new Ht,D0=new C,N0=new C;var Ec="\\[\\]\\.:\\/",Rm=new RegExp("["+Ec+"]","g"),zo="[^"+Ec+"]",Pm="[^"+Ec.replace("\\.","")+"]",Im=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",zo)+/(WCOD+)?/.source.replace("WCOD",Pm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zo)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zo)+"$"),Lm=["material","materials","bones","map"],it=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rm,"")}static parseTrackName(e){let t=Im.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Lm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};it.Composite=class{constructor(i,e,t){let n=t||it.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray],it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O0=new Float32Array(1);var Mu=new Ae,Ea=class{constructor(e,t,n=0,r=1/0){this.ray=new _i(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mu),this}intersectObject(e,t=!0,n=[]){return mc(e,this,n,t),n.sort(Su),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)mc(e[r],this,n,t);return n.sort(Su),n}};function Su(i,e){return i.distance-e.distance}function mc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)mc(s[a],e,t,!0)}}var B0=new ae;var F0=new C,k0=new C;var z0=new C;var H0=new C,V0=new Ae,G0=new Ae;var W0=new C,X0=new Pe,j0=new Pe;var $0=new C,q0=new C,Y0=new C;var Z0=new C,J0=new Hr;var K0=new rn;var Q0=new C;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Um(){let s=[];s.push([.15,-.37+.05]);for(let o=0;o<=5;o++){let l=-Math.PI/2+o/5*Math.PI/2;s.push([.5-.18+Math.cos(l)*.18,-.37+.18+Math.sin(l)*.18])}for(let o=0;o<=5;o++){let l=o/5*Math.PI/2;s.push([.5-.18+Math.cos(l)*.18,.37-.18+Math.sin(l)*.18])}s.push([.15,.37-.05]);let a=new In(s.map(o=>new ae(o[0],o[1])),14);return a.rotateX(Math.PI/2),a.computeVertexNormals(),a}function Dm(i){let e=new sr(i),t=new Vr,n=new qe(new Zn(10,24,16),new qn({color:13616051,side:gc}));t.add(n);let r=(a,o,l,c,h=16777215)=>{let u=new qe(new Yn(a,o),new qn({color:new Pe(h).multiplyScalar(c),side:Aa}));u.position.set(...l),u.lookAt(0,0,0),t.add(u)};r(8,5,[0,7,4],3.2,16774374),r(4,6,[-7,2,3],1.6,16773344),r(4,4,[7,1,2],1.2,15266047),r(10,3,[0,-6,0],.6,15918806);let s=e.fromScene(t,.035).texture;return e.dispose(),s}function Nm(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(90,60,35,0.38)"),t.addColorStop(.55,"rgba(90,60,35,0.14)"),t.addColorStop(1,"rgba(90,60,35,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new ma(i);return n.colorSpace=Et,n}var La=new Ae,Kr=new C,ju=new C,Qr=new C,tv=new C,$u=new Pe,Om=new C;function Bm(i,e){return Kr.set(i.n[0],i.n[1],i.n[2]).normalize(),Qr.set(i.t[0],i.t[1],i.t[2]),Qr.addScaledVector(Kr,-Qr.dot(Kr)).normalize(),ju.crossVectors(Qr,Kr),La.makeBasis(Kr,ju,Qr),La.scale(Om.set(e,e,e)),La.setPosition(i.p[0],i.p[1],i.p[2]),La}var Ua=class{constructor(e){this.host=e;let t=this.renderer=new ua({antialias:!0,alpha:!0,preserveDrawingBuffer:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2.5)),t.outputColorSpace=Et,t.toneMapping=wu,t.toneMappingExposure=1,e.appendChild(t.domElement),this.scene=new Vr,this.scene.environment=Dm(t),this.camera=new At(30,1,.1,500);let n=new Ta(16774890,11901824,.55);this.scene.add(n);let r=new Zr(16773599,1.5);r.position.set(-4,9,8),this.scene.add(r);let s=new Zr(14674431,.6);s.position.set(6,3,-6),this.scene.add(s),this.pivot=new Ct,this.scene.add(this.pivot),this.content=new Ct,this.pivot.add(this.content),this.shadow=new qe(new Yn(1,1),new qn({map:Nm(),transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.scene.add(this.shadow),this.geo=Um(),this.baseMat=new Lt({roughness:.26,metalness:0,envMapIntensity:.9}),this.meshes=[],this.yaw=0,this.pitch=.12,this.tYaw=0,this.tPitch=.12,this.zoom=1,this.dirty=!0,this.radius=6,this.lines=[],this.margin=1.14,this.lift=.1,this.raycaster=new Ea,this._input(),this._resize=()=>this.resize(),window.addEventListener("resize",this._resize),window.ResizeObserver&&new ResizeObserver(()=>this.resize()).observe(e),this.resize();let a=()=>{requestAnimationFrame(a),this._tick()};a()}attach(e){this.host!==e&&(this.host=e,e.appendChild(this.renderer.domElement),window.ResizeObserver&&new ResizeObserver(()=>this.resize()).observe(e)),this.resize()}resize(){let e=this.host.clientWidth||300,t=this.host.clientHeight||300;e===this._w&&t===this._h||(this._w=e,this._h=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this._fit(),this.dirty=!0)}_fit(){let e=this.camera.fov*Math.PI/180,t=this.camera.aspect,n=this.radius/Math.sin(e/2),r=this.radius/Math.sin(Math.atan(Math.tan(e/2)*t)),s=Math.max(n,r)*this.margin/this.zoom,a=this.radius*this.lift;this.camera.position.set(0,a,s),this.camera.lookAt(0,a,0)}clear(){this.onClear&&this.onClear();for(let e of this.meshes)this.content.remove(e),e.material.dispose(),e.dispose();for(let e of this.lines)this.content.remove(e),e.geometry.dispose(),e.material.dispose();this.stuff&&(this.content.remove(this.stuff),this.stuff.geometry.dispose(),this.stuff=null),this.meshes=[],this.lines=[]}show(e,t){this.clear();for(let s of e){let a=s.beads.length;if(!a)continue;let o=this.baseMat.clone(),l=new ar(this.geo,o,a);l.userData={id:s.id,beads:s.beads},s.beads.forEach((c,h)=>{l.setMatrixAt(h,Bm(c,c.scale||1)),l.setColorAt(h,$u.set(c.color))}),l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.computeBoundingSphere(),this.content.add(l),this.meshes.push(l)}let n=t.center;this.content.position.set(-n[0],-n[1],-n[2]),this.radius=t.radius,this._fit();let r=(t.floorY??-t.radius)-n[1]-.25;this.shadow.position.set(0,r,0),this.shadow.scale.setScalar(t.radius*1.5),this.shadow.visible=t.shadow!==!1,this.dirty=!0}setGhost(e){for(let t of this.meshes){let n=e(t.userData.id);t.material.transparent=n,t.material.opacity=n?.13:1,t.material.depthWrite=!n,t.material.needsUpdate=!0,t.renderOrder=n?2:0,t.userData.ghost=n}this.dirty=!0}setCount(e,t){let n=this.meshes.find(r=>r.userData.id===e);n&&(n.count=t,this.dirty=!0)}recolor(e){for(let t of this.meshes)t.userData.beads.forEach((n,r)=>{n.color=e(t.userData.id,n),t.setColorAt(r,$u.set(n.color))}),t.instanceColor.needsUpdate=!0;this.dirty=!0}addLine(e,t=3116931){let n=new Qe().setFromPoints(e.map(s=>new C(...s))),r=new bi(n,new xi({color:t,transparent:!0,opacity:.9,depthTest:!0}));this.content.add(r),this.lines.push(r),this.dirty=!0}setStuffing(e,t,n=15855078,r=1){if(this.stuff&&(this.content.remove(this.stuff),this.stuff.geometry.dispose(),this.stuff=null),t&&e){let s=new In(e.map(a=>new ae(a[0],a[1])),40);this.stuff=new qe(s,new Lt({color:n,roughness:.95,side:Aa})),this.stuff.scale.z=r,this.content.add(this.stuff)}this.dirty=!0}view(e){let t={front:[0,.12],side:[-Math.PI/2,.08],back:[Math.PI,.12],top:[0,Math.PI/2-.001],bottom:[0,-Math.PI/2+.001]}[e];if(!t)return;let n=t[0],r=this.yaw;n=r+((n-r)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI,this.tYaw=n,this.tPitch=t[1],this.dirty=!0}resetView(){this.zoom=1,this._fit(),this.view("front")}_tick(){(Math.abs(this.tYaw-this.yaw)>1e-4||Math.abs(this.tPitch-this.pitch)>1e-4)&&(this.yaw+=(this.tYaw-this.yaw)*.2,this.pitch+=(this.tPitch-this.pitch)*.2,this.dirty=!0),this.dirty&&(this.dirty=!1,this.pivot.rotation.set(this.pitch,this.yaw,0,"XYZ"),this.shadow.visible=this.shadow.visible&&!0,this.shadow.material.opacity=Math.max(0,Math.cos(this.pitch)),this.renderer.render(this.scene,this.camera),this.onRender&&this.onRender())}renderNow(){this.dirty=!0,this._tick()}snapshot(e=220){this.pivot.rotation.set(this.pitch,this.yaw,0,"XYZ"),this.renderer.render(this.scene,this.camera);let t=this.renderer.domElement,n=document.createElement("canvas");n.width=n.height=e;let r=n.getContext("2d");r.fillStyle="#f9f2e6",r.fillRect(0,0,e,e);let s=Math.min(t.width,t.height);return r.drawImage(t,(t.width-s)/2,(t.height-s)/2,s,s,0,0,e,e),n.toDataURL("image/jpeg",.82)}screenOf(e){this.pivot.rotation.set(this.pitch,this.yaw,0,"XYZ"),this.scene.updateMatrixWorld(!0);let t=new C(e[0],e[1],e[2]).applyMatrix4(this.content.matrixWorld).project(this.camera),n=this.renderer.domElement.getBoundingClientRect();return[n.left+(t.x+1)/2*n.width,n.top+(1-t.y)/2*n.height]}pick(e,t){let n=this.renderer.domElement.getBoundingClientRect(),r=new ae((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1);this.raycaster.setFromCamera(r,this.camera);let s=this.raycaster.intersectObjects(this.meshes.filter(a=>!a.userData.ghost),!1);for(let a of s)if(a.instanceId!=null&&a.instanceId<a.object.count)return{id:a.object.userData.id,bead:a.object.userData.beads[a.instanceId]};return null}_input(){let e=this.renderer.domElement,t=new Map,n=null,r=!1,s=0,a=1;e.addEventListener("pointerdown",l=>{if(e.setPointerCapture(l.pointerId),t.set(l.pointerId,[l.clientX,l.clientY]),t.size===1&&(n=[l.clientX,l.clientY,this.tYaw,this.tPitch],r=!1),t.size===2){let[c,h]=[...t.values()];s=Math.hypot(c[0]-h[0],c[1]-h[1]),a=this.zoom,r=!0}}),e.addEventListener("pointermove",l=>{if(!t.has(l.pointerId))return;if(t.set(l.pointerId,[l.clientX,l.clientY]),t.size===2){let[u,d]=[...t.values()],p=Math.hypot(u[0]-d[0],u[1]-d[1]);this.zoom=Math.max(.6,Math.min(2.6,a*p/(s||1))),this._fit(),this.dirty=!0;return}if(!n)return;let c=l.clientX-n[0],h=l.clientY-n[1];Math.hypot(c,h)>6&&(r=!0),r&&(this.tYaw=this.yaw=n[2]+c*.011,this.tPitch=this.pitch=Math.max(-1.55,Math.min(1.55,n[3]+h*.009)),this.dirty=!0)});let o=l=>{let c=t.has(l.pointerId);t.delete(l.pointerId),c&&t.size===0&&(!r&&n&&this.onTap&&l.type==="pointerup"&&this.onTap(l.clientX,l.clientY),n=null)};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("wheel",l=>{l.preventDefault(),this.zoom=Math.max(.6,Math.min(2.6,this.zoom*(l.deltaY<0?1.08:.93))),this._fit(),this.dirty=!0},{passive:!1})}};var Da={de:{tagline:"Kleine Perlentiere, Reihe f\xFCr Reihe.",newFig:"Neue Figur",mine:"Meine Figuren",empty:"Noch nichts gef\xE4delt. W\xE4hl oben eine Figur.",tabShape:"Form",tabPaint:"Malen",tabGuide:"Anleitung",tabList:"Einkauf",front:"Vorne",side:"Seite",back:"Hinten",top:"Oben",bottom:"Unten",drag:"Ziehen zum Drehen",undo:"Zur\xFCck",reset:"Neu",resetQ:"Figur auf den Anfang zur\xFCcksetzen?",resetYes:"Zur\xFCcksetzen",cancel:"Abbrechen",bodyShape:"K\xF6rperform",parts:"Teile",focus:"Fokus",whole:"Ganze Figur",recent:"Zuletzt",palette:"Perlenfarben",paintingWith:"Du malst mit",tapPaints:"Ein Tipp malt",one:"Eine Perle",row:"Reihe",part:"Ganzes Teil",sym:"Symmetrie",clearPaint:"Bemalung entfernen",rowOf:"Reihe {a} von {b}",beads:"Perlen",rowShort:"Reihe",beadByBead:"Perle f\xFCr Perle",wholeRow:"Ganze Reihe",play:"Abspielen",stop:"Stopp",stuffing:"F\xFCllung",piecesH:"Teil",make2:"\xD72",left:"links",right:"rechts",i_start:"F\xE4dle <b>{n}</b> Perlen auf und schlie\xDFe sie zum Ring.",i_same:"<b>1</b> Perle in jede L\xFCcke.",i_dbl:"<b>2</b> Perlen in jede L\xFCcke.",i_inc:"Zunahme <b>(+2)</b> an Position {p}, sonst 1 Perle pro L\xFCcke.",i_skip:"L\xFCcke {p} <b>\xFCberspringen</b>, sonst 1 Perle pro L\xFCcke.",n_color:"Farbe {l} beginnt hier.",n_close:"Faden durch die letzte Reihe ziehen und fest zuziehen.",n_stuff:"Jetzt ausstopfen, solange die \xD6ffnung gro\xDF ist.",n_sew:"Offenes Ende: an den K\xF6rper n\xE4hen.",total:"Perlen gesamt",colors:"Farben",size:"Gr\xF6\xDFe",beadSize:"Perlengr\xF6\xDFe",shopping:"Einkaufsliste",extra:"+10 % Reserve",pieceList:"Alle Teile",rowsN:"{n} Reihen",share:"Liste teilen",copied:"Liste kopiert",settings:"Einstellungen",language:"Sprache",deleteAll:"Alle Figuren l\xF6schen",deleteAllQ:"Wirklich alle Figuren l\xF6schen?",del:"L\xF6schen",rename:"Umbenennen",duplicate:"Duplizieren",delQ:"\u201E{n}\u201C l\xF6schen?",save:"Speichern",copyOf:"{n} (Kopie)",saved:"Gespeichert",offline:"Offline bereit",about:"Bead Burrow \xB7 Version 1.0 \xB7 ein Pixel-Scallywag-Projekt. Alles bleibt auf deinem Ger\xE4t.",updated:"Ge\xE4ndert",name:"Name",grams:"g",fig_dog:"Hund",fig_bear:"B\xE4r",fig_mouse:"Maus",fig_fox:"Fuchs",fig_pig:"Schwein",fig_bag:"T\xE4schchen",fig_bauble:"Weihnachtskugel",fig_star:"Stern",fig_tree:"Tannenbaum",fig_berry:"Erdbeer-Anh\xE4nger",cat_animal:"Tiere",cat_bag:"Taschen",cat_xmas:"Tannenbaumschmuck",cat_keychain:"Schl\xFCsselanh\xE4nger",body_wide:"Breit",body_ball:"Kugel",body_puff:"Stern",body_cone:"Kegel",body_bag:"Tasche",body_berry:"Erdbeere",v_snout:"Schnauze",v_muzzle:"Spitze Schnauze",v_pignose:"R\xFCssel",v_points:"Zacken",v_trunk:"Stamm",v_fluffy:"Buschig",v_wag:"Wedelschwanz",v_curl:"Ringel",v_stub:"Stummel",v_hanger:"Aufh\xE4nger",v_keyring:"Bl\xE4tter + Schlaufe",v_topstar:"Stern oben",v_handle:"Henkel",v_strap:"Langer Riemen",v_dog:"Schlappohren",v_mouse:"Mausohren",v_fox:"Fuchsohren",v_pig:"Schweineohren",p_snout:"Schnauze",p_point:"Zacke oben",p_ray:"Zacke Seite",p_leg:"Zacke unten",p_trunk:"Stamm",p_cap:"Kappe",p_sepal:"Kelchblatt",p_star:"Spitze",p_spike:"Strahl",p_handle:"Henkel",slot_handle:"Henkel",slot_hanger:"Aufh\xE4nger",slot_points:"Zacken",slot_topper:"Spitze",slot_trunk:"Stamm",slot_keyring:"Oben",tplTip_bag:"Die Tasche bleibt oben offen. Der Henkel wird an beiden Seiten angen\xE4ht.",tplTip_bauble:"Kugel f\xE4deln, f\xFCllen, Kappe und Schlaufe oben ann\xE4hen.",tplTip_star:"Flacher Kern, 5 Zacken ann\xE4hen. Wenig Watte.",tplTip_tree:"Unten breit, oben spitz. Kugeln nach Lust bemalen.",tplTip_berry:"Fertig mit Schlaufe als Schl\xFCsselanh\xE4nger oder Taschenanh\xE4nger.",fixColors:"Farben korrigieren",changed:"ge\xE4ndert",pickFigAI:"Erkannt \u2013 stimmt das Tier?",role_body:"Fell/K\xF6rper",role_belly:"Bauch & Gesicht",role_ears:"Ohren",role_beak:"Schnauze/Schnabel",role_tail:"Schwanz",role_eyes:"Augen",baseFig:"Grundfigur",deleted:"Gel\xF6scht",delSub:"Das kann man nicht r\xFCckg\xE4ngig machen.",n_rim:"Offener Rand: Faden doppelt durch die letzte Reihe ziehen, damit sie fest bleibt. Nicht zuziehen.",start3d:"Anfang in 3D ansehen",start3dSub:"Genau {n} Perlen, wie in deiner Anleitung.",fig_chick:"K\xFCken",fig_cat:"Katze",fig_bunny:"H\xE4schen",fig_owl:"Eule",body_round:"Rund",body_egg:"Ei",body_tall:"L\xE4nglich",slot_beak:"Schnabel & Nase",slot_wings:"Fl\xFCgel & Arme",slot_feet:"F\xFC\xDFe",slot_tail:"Schwanz",slot_top:"Kopfschmuck",slot_ears:"Ohren",v_none:"Ohne",v_small:"Klein",v_pointy:"Spitz",v_nose:"N\xE4schen",v_wings_small:"Kleine Fl\xFCgel",v_large:"Gro\xDFe Fl\xFCgel",v_arms:"\xC4rmchen",v_nubs:"Stummelf\xFC\xDFe",v_paws:"Pfoten",v_claws:"Krallen",v_tuft:"B\xFCschel",v_double:"Doppelt",v_long:"Lang",v_pom:"Puschel",v_sprout:"Spr\xF6ssling",v_bow:"Schleife",v_tufts:"Federohren",v_cat:"Katzenohren",v_bunny:"Hasenohren",v_round:"Rundohren",p_body:"K\xF6rper",p_beak:"Schnabel",p_nose:"Nase",p_wing:"Fl\xFCgel",p_arm:"Arm",p_foot:"Fu\xDF",p_paw:"Pfote",p_claw:"Kralle",p_tail:"Schwanz",p_pom:"Puschel",p_stem:"Stiel",p_leaf:"Blatt",p_knot:"Knoten",p_loop:"Schlaufe",p_tuft:"Federohr",p_ear:"Ohr",close:"Schlie\xDFen",hands:"H\xE4nde",vOn:"An",vIntro:"Technik-Clip am Anfang",techWatch:"Technik ansehen",techExample:"Beispiel",tech_start:"Anfangen: erster Ring",tech_increase:"Zunahme: 2 Perlen in eine L\xFCcke",tech_skip:"\xDCberspringen: L\xFCcke ohne Perle",tech_stuffing:"F\xFCllen mit Watte",tech_closing:"Schlie\xDFen und vern\xE4hen",tech_sewing:"Teil ann\xE4hen",techNote:"KI-Video, zeigt nur die Technik. Perlenzahl und Farben stehen in deiner Anleitung.",techOffline:"Clip gerade nicht ladbar.",fromPhoto:"Aus einem Foto",fromPhotoSub:"Hund, Katze & Co. fotografieren, Perlenfigur bekommen",camera:"Kamera",gallery:"Galerie",photoColors:"Farben im Foto",aiDetect:"Mit KI erkennen",aiSends:"Das Foto geht daf\xFCr an {h}.",aiNoKey:"F\xFCr {h} fehlt dein Schl\xFCssel. Trag ihn in den Einstellungen ein.",aiOff:"KI-Erkennung ist aus. W\xE4hl die Figur selbst.",aiBusy:"Erkenne \u2026",aiFound:"Erkannt: {n} \u2192 {f}",aiFail:"Erkennung klappt gerade nicht ({e}). W\xE4hl die Figur selbst.",pickFig:"Figur",nearest:"N\xE4chste passende Figur, keine exakte Kopie. Feinschliff machst du danach beim Malen.",createFig:"Figur erstellen",photoFig:"Foto-Figur",vision:"Foto-Erkennung",vOff:"Aus",apiKey:"API-Schl\xFCssel",keyHint:"Kostenlos bei {h}. Bleibt nur auf diesem Ger\xE4t.",getKey:"Schl\xFCssel holen",ovhHint:"Ohne Schl\xFCssel, Server in der EU. Gratis-Stufe mit 2 Anfragen pro Minute, kann OVH jederzeit \xE4ndern.",keySaved:"Schl\xFCssel gespeichert",video:"Video",videoH:"Video der Anleitung",vView:"Ansicht",vFlow:"Ablauf",vSpeed:"Tempo",vScope:"Umfang",slow:"Langsam",normal:"Normal",fast:"Schnell",thisPiece:"Dieses Teil",allPieces:"Alle Teile",length:"L\xE4nge ca. {s} s",makeVideo:"Video erstellen",recording:"Video wird erstellt \u2026 {p} %",ready:"Fertig: {s} s",saveVideo:"Speichern",shareVideo:"Teilen",noVideo:"Dein Browser kann keine Videos aufnehmen.",videoSaved:"Video gespeichert",madeWith:"gemacht mit",introV:"Reihe f\xFCr Reihe zum Nachf\xE4deln",savedDl:"Gespeichert in Filme/BeadBurrow",tooLong:"Lang! Tipp: Schnell oder Reihe f\xFCr Reihe.",hintTap:"Tippe auf eine Perle zum Malen",from:"aus",open:"\xD6ffnen"},en:{tagline:"Tiny bead critters, row by row.",newFig:"New figure",mine:"My figures",empty:"Nothing strung yet. Pick a figure above.",tabShape:"Shape",tabPaint:"Paint",tabGuide:"Guide",tabList:"Shopping",front:"Front",side:"Side",back:"Back",top:"Top",bottom:"Bottom",drag:"Drag to turn",undo:"Undo",reset:"Reset",resetQ:"Reset this figure to the start?",resetYes:"Reset",cancel:"Cancel",bodyShape:"Body shape",parts:"Parts",focus:"Focus",whole:"Whole figure",recent:"Recent",palette:"Bead colors",paintingWith:"Painting with",tapPaints:"A tap paints",one:"One bead",row:"Its row",part:"Its part",sym:"Symmetry",clearPaint:"Clear paint",rowOf:"Row {a} of {b}",beads:"beads",rowShort:"Row",beadByBead:"Bead by bead",wholeRow:"Whole row",play:"Play",stop:"Stop",stuffing:"Stuffing",piecesH:"Piece",make2:"\xD72",left:"left",right:"right",i_start:"String <b>{n}</b> beads and close them into a ring.",i_same:"<b>1</b> bead in every gap.",i_dbl:"<b>2</b> beads in every gap.",i_inc:"Increase <b>(+2)</b> at position {p}, 1 bead in the other gaps.",i_skip:"<b>Skip</b> gap {p}, 1 bead in the other gaps.",n_color:"Color {l} starts here.",n_close:"Thread through the last row and pull tight to close.",n_stuff:"Stuff it now while the opening is wide.",n_sew:"Open end: sew it onto the body.",total:"Beads total",colors:"Colors",size:"Size",beadSize:"Bead size",shopping:"Shopping list",extra:"+10 % spare",pieceList:"All pieces",rowsN:"{n} rows",share:"Share list",copied:"List copied",settings:"Settings",language:"Language",deleteAll:"Delete all figures",deleteAllQ:"Really delete all figures?",del:"Delete",rename:"Rename",duplicate:"Duplicate",delQ:"Delete \u201C{n}\u201D?",save:"Save",copyOf:"{n} (copy)",saved:"Saved",offline:"Ready offline",about:"Bead Burrow \xB7 version 1.0 \xB7 a Pixel Scallywag project. Everything stays on your device.",updated:"Edited",name:"Name",grams:"g",fig_dog:"Dog",fig_bear:"Bear",fig_mouse:"Mouse",fig_fox:"Fox",fig_pig:"Pig",fig_bag:"Little bag",fig_bauble:"Bauble",fig_star:"Star",fig_tree:"Christmas tree",fig_berry:"Strawberry charm",cat_animal:"Animals",cat_bag:"Bags",cat_xmas:"Christmas ornaments",cat_keychain:"Keychains",body_wide:"Wide",body_ball:"Ball",body_puff:"Star",body_cone:"Cone",body_bag:"Bag",body_berry:"Strawberry",v_snout:"Snout",v_muzzle:"Pointy snout",v_pignose:"Pig snout",v_points:"Points",v_trunk:"Trunk",v_fluffy:"Bushy",v_wag:"Wagging",v_curl:"Curly",v_stub:"Stubby",v_hanger:"Hanger",v_keyring:"Leaves + loop",v_topstar:"Star on top",v_handle:"Handle",v_strap:"Long strap",v_dog:"Floppy ears",v_mouse:"Mouse ears",v_fox:"Fox ears",v_pig:"Pig ears",p_snout:"Snout",p_point:"Top point",p_ray:"Side point",p_leg:"Bottom point",p_trunk:"Trunk",p_cap:"Cap",p_sepal:"Sepal",p_star:"Tip",p_spike:"Ray",p_handle:"Handle",slot_handle:"Handle",slot_hanger:"Hanger",slot_points:"Points",slot_topper:"Top",slot_trunk:"Trunk",slot_keyring:"Top",tplTip_bag:"The bag stays open at the top. Sew the handle on at both sides.",tplTip_bauble:"String the ball, stuff it, sew cap and loop on top.",tplTip_star:"Flat core, sew on 5 points. Little stuffing.",tplTip_tree:"Wide at the bottom, pointy on top. Paint baubles as you like.",tplTip_berry:"With the loop it is a keychain or bag charm.",fixColors:"Fix colours",changed:"changed",pickFigAI:"Detected \u2013 right animal?",role_body:"Coat/body",role_belly:"Belly & face",role_ears:"Ears",role_beak:"Snout/beak",role_tail:"Tail",role_eyes:"Eyes",baseFig:"Base figure",deleted:"Deleted",delSub:"This can\u2019t be undone.",n_rim:"Open rim: pass the thread through the last row twice so it holds. Don\u2019t pull it closed.",start3d:"Watch the start in 3D",start3dSub:"Exactly {n} beads, like your guide.",fig_chick:"Chick",fig_cat:"Cat",fig_bunny:"Bunny",fig_owl:"Owl",body_round:"Round",body_egg:"Egg",body_tall:"Tall",slot_beak:"Beak & nose",slot_wings:"Wings & arms",slot_feet:"Feet",slot_tail:"Tail",slot_top:"Topper",slot_ears:"Ears",v_none:"None",v_small:"Small",v_pointy:"Pointy",v_nose:"Little nose",v_wings_small:"Small wings",v_large:"Large wings",v_arms:"Little arms",v_nubs:"Nubs",v_paws:"Paws",v_claws:"Talons",v_tuft:"Tuft",v_double:"Double",v_long:"Long",v_pom:"Pom-pom",v_sprout:"Sprout",v_bow:"Bow",v_tufts:"Ear tufts",v_cat:"Cat ears",v_bunny:"Bunny ears",v_round:"Round ears",p_body:"Body",p_beak:"Beak",p_nose:"Nose",p_wing:"Wing",p_arm:"Arm",p_foot:"Foot",p_paw:"Paw",p_claw:"Talon",p_tail:"Tail",p_pom:"Pom-pom",p_stem:"Stem",p_leaf:"Leaf",p_knot:"Knot",p_loop:"Loop",p_tuft:"Ear tuft",p_ear:"Ear",close:"Close",hands:"Hands",vOn:"On",vIntro:"Technique clip at start",techWatch:"Watch technique",techExample:"Example",tech_start:"Starting: first ring",tech_increase:"Increase: 2 beads in one gap",tech_skip:"Skip: gap without a bead",tech_stuffing:"Stuffing",tech_closing:"Closing and finishing",tech_sewing:"Sewing on a part",techNote:"AI video, shows the technique only. Bead counts and colours are in your guide.",techOffline:"Clip can\u2019t load right now.",fromPhoto:"From a photo",fromPhotoSub:"Snap your dog, cat & co., get a bead figure",camera:"Camera",gallery:"Gallery",photoColors:"Colors in the photo",aiDetect:"Recognize with AI",aiSends:"The photo is sent to {h} for this.",aiNoKey:"Your key for {h} is missing. Add it in Settings.",aiOff:"AI recognition is off. Pick the figure yourself.",aiBusy:"Recognizing \u2026",aiFound:"Recognized: {n} \u2192 {f}",aiFail:"Recognition failed ({e}). Pick the figure yourself.",pickFig:"Figure",nearest:"Nearest matching figure, not an exact copy. Fine-tune it in Paint afterwards.",createFig:"Create figure",photoFig:"Photo figure",vision:"Photo recognition",vOff:"Off",apiKey:"API key",keyHint:"Free at {h}. Stays on this device only.",getKey:"Get a key",ovhHint:"No key needed, servers in the EU. Free tier with 2 requests per minute; OVH can change it anytime.",keySaved:"Key saved",video:"Video",videoH:"Guide video",vView:"View",vFlow:"Flow",vSpeed:"Speed",vScope:"Scope",slow:"Slow",normal:"Normal",fast:"Fast",thisPiece:"This piece",allPieces:"All pieces",length:"About {s} s",makeVideo:"Create video",recording:"Creating video \u2026 {p} %",ready:"Done: {s} s",saveVideo:"Save",shareVideo:"Share",noVideo:"Your browser can\u2019t record videos.",videoSaved:"Video saved",madeWith:"made with",introV:"Row by row, ready to bead",savedDl:"Saved to Movies/BeadBurrow",tooLong:"Long! Tip: Fast or Whole row.",hintTap:"Tap a bead to paint it",from:"from",open:"Open"}};var Oa=i=>{let e=parseInt(i.slice(1),16);return[e>>16,e>>8&255,e&255]},Fm=(i,e,t)=>"#"+(1<<24|i<<16|e<<8|t).toString(16).slice(1);function ts(i,e,t){let n=u=>(u/=255,u>.04045?Math.pow((u+.055)/1.055,2.4):u/12.92),r=n(i),s=n(e),a=n(t),o=(r*.4124+s*.3576+a*.1805)/.95047,l=r*.2126+s*.7152+a*.0722,c=(r*.0193+s*.1192+a*.9505)/1.08883,h=u=>u>.008856?Math.cbrt(u):7.787*u+16/116;return o=h(o),l=h(l),c=h(c),[116*l-16,500*(o-l),200*(l-c)]}var Na=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2]),km=Jt.map(i=>ts(...Oa(i[1])));function Yu(i){let e=ts(...Oa(i)),t=0,n=1e9;return km.forEach((r,s)=>{let a=Na(e,r);a<n&&(n=a,t=s)}),Jt[t][1]}var es=i=>ts(...Oa(i))[0]<35;async function Zu(i,e=640){let t=URL.createObjectURL(i);try{let n=await new Promise((a,o)=>{let l=new Image;l.onload=()=>a(l),l.onerror=()=>o(new Error("image")),l.src=t}),r=Math.min(1,e/Math.max(n.naturalWidth,n.naturalHeight)),s=document.createElement("canvas");return s.width=Math.max(1,Math.round(n.naturalWidth*r)),s.height=Math.max(1,Math.round(n.naturalHeight*r)),s.getContext("2d").drawImage(n,0,0,s.width,s.height),s}finally{setTimeout(()=>URL.revokeObjectURL(t),1e3)}}function Ju(i,e=6){let n=document.createElement("canvas"),r=96/Math.max(i.width,i.height);n.width=Math.max(1,Math.round(i.width*r)),n.height=Math.max(1,Math.round(i.height*r));let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0,n.width,n.height);let a=s.getImageData(0,0,n.width,n.height).data,o=n.width,l=n.height,c=[],h=[];for(let y=0;y<l;y++)for(let x=0;x<o;x++){let b=(y*o+x)*4;if(a[b+3]<128)continue;let M=ts(a[b],a[b+1],a[b+2]),I=(x/o-.5)*2,R=(y/l-.5)*2,U=Math.exp(-(I*I+R*R)*1.6);(x<2||y<2||x>=o-2||y>=l-2)&&h.push(M),c.push({L:M,rgb:[a[b],a[b+1],a[b+2]],w:U})}let u=[0,1,2].map(y=>{let x=h.map(b=>b[y]).sort((b,M)=>b-M);return x[x.length>>1]||0}),d=c.filter(y=>Na(y.L,u)>14),p=d.length>50?d:c,f=[p.reduce((y,x)=>x.w>y.w?x:y,p[0]).L.slice()];for(;f.length<e;){let y=null,x=-1;for(let b of p){let M=Math.min(...f.map(I=>Na(I,b.L)))*b.w;M>x&&(x=M,y=b)}f.push(y.L.slice())}let v=new Array(p.length).fill(0);for(let y=0;y<12;y++){p.forEach((b,M)=>{let I=0,R=1e9;f.forEach((U,N)=>{let z=Na(U,b.L);z<R&&(R=z,I=N)}),v[M]=I});let x=f.map(()=>[0,0,0,0]);p.forEach((b,M)=>{let I=x[v[M]];I[0]+=b.L[0]*b.w,I[1]+=b.L[1]*b.w,I[2]+=b.L[2]*b.w,I[3]+=b.w}),x.forEach((b,M)=>{b[3]>0&&(f[M]=[b[0]/b[3],b[1]/b[3],b[2]/b[3]])})}let m=f.map((y,x)=>{let b=0,M=0,I=0,R=0,U=0;if(p.forEach((z,k)=>{v[k]===x&&(b+=z.w,M+=z.rgb[0],I+=z.rgb[1],R+=z.rgb[2],U++)}),!U)return null;let N=Fm(Math.round(M/U),Math.round(I/U),Math.round(R/U));return{hex:N,bead:Yu(N),weight:b}}).filter(Boolean).sort((y,x)=>x.weight-y.weight),g=m.reduce((y,x)=>y+x.weight,0)||1;m.forEach(y=>y.share=y.weight/g);let _=[];for(let y of m){let x=_.find(b=>b.bead===y.bead);x?x.share+=y.share:_.push({...y})}return _.filter(y=>y.share>.03).slice(0,5)}function Ac(i,e){let t=e.map(l=>l.bead),n=t[0],r=l=>ts(...Oa(l))[0],s=t.find(l=>l!==n&&!es(l)&&r(l)>70&&r(l)>r(n)+8),a={figure:i,colors:{body:n}};if(s&&(a.colors.belly=s),i==="chick"||i==="owl"){let l=t.find(c=>c!==n&&c!==s);l&&(a.colors.beak=l,a.colors.feet=l)}else{let l=t.find(c=>c!==n&&c!==s&&r(c)<r(n)-10&&r(c)>12);l&&i!=="pig"&&(a.colors.ears=l),s&&i!=="pig"&&(a.colors.beak=s,a.colors.feet=s),i==="fox"&&s&&(a.colors.tail=n)}return a.colors.eyes=es(n)?Jt[1][1]:Jt[17][1],a}var Ba=["body","belly","ears","beak","tail","eyes"],ns={ovh:{label:"OVHcloud (EU)",key:!1,model:"Qwen2.5-VL-72B-Instruct",url:"https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",keyUrl:null,host:"OVHcloud"},gemini:{label:"Google Gemini",key:!0,model:"gemini-2.5-flash",url:"https://generativelanguage.googleapis.com/v1beta/models/",keyUrl:"https://aistudio.google.com/app/apikey",host:"Google"},openrouter:{label:"OpenRouter",key:!0,model:"google/gemma-4-26b-a4b-it:free",url:"https://openrouter.ai/api/v1/chat/completions",keyUrl:"https://openrouter.ai/keys",host:"OpenRouter"}};function qu(){return`You see a photo of an animal, character, toy or object. A craft app turns it into a small 3D bead-woven keychain figure (seed beads).
Pick the closest options. Answer with JSON only, no prose:
{"name":"short name of what you see in English","name_de":"same in German","figure":"${oi.join("|")}","body":"${yt.chick.bodies.join("|")}",
"parts":{${ai.map(i=>`"${i}":"${yt.chick.slots[i].join("|")}"`).join(",")}},
"colors":{"body":"#rrggbb","belly":"#rrggbb or null","face":"#rrggbb or null","beak":"#rrggbb or null","wings":"#rrggbb or null","feet":"#rrggbb or null","tail":"#rrggbb or null","top":"#rrggbb or null","ears":"#rrggbb or null","eyes":"#rrggbb","cheeks":"#rrggbb or null"}}
Rules for "figure": ALL birds (penguin, duck, chicken, parrot \u2026) = chick, except owls = owl. Rabbits/hares = bunny. Dogs and puppies of every breed = dog. Bears, pandas, koalas, teddies = bear. Mice, hamsters, rats, guinea pigs = mouse. Foxes, red pandas = fox. Pigs = pig. Cats, lions, tigers = cat. Other animals: pick the closest of these by head shape and ears.
Rules for parts: beak "nose" = small nose (cat, mouse, rabbit); "snout" = rounded muzzle (dog, bear); "muzzle" = long pointy snout (fox, pointy dogs); "pignose" = pig snout. ears: "dog" = floppy hanging ears, "round" = small round ears (bear), "mouse" = big round ears, "fox" = big pointy ears, "cat" = small pointy upright ears, "bunny" = long ears, "pig" = small forward-tilted ears. A dog with upright pointy ears gets "fox" or "cat" ears. tail: "wag" = dog, "fluffy" = bushy fox/squirrel tail, "curl" = pig, "stub" = short. wings "arms" = little arms or flippers. top only if really visible ("bow" = ribbon). body "wide" = chubby/broad, "tall" = slim.
Rules for colors: "body" = colour of the BACK and top of the head (the outer coat). "ears" = colour of the ears (often darker on dogs). "beak" = colour of the beak or of the snout/muzzle (often lighter on dogs and bears). "belly" = a different-coloured chest/front patch (e.g. penguin: body black, belly white). "face" = a different-coloured face mask, else null. "eyes" must contrast with the face/body. Use the real colours from the photo, not of the background.`}function zm(i){let e=document.createElement("canvas"),t=Math.min(1,512/Math.max(i.width,i.height));return e.width=Math.round(i.width*t),e.height=Math.round(i.height*t),e.getContext("2d").drawImage(i,0,0,e.width,e.height),e.toDataURL("image/jpeg",.85)}function Hm(i){let e=String(i).match(/\{[\s\S]*\}/);if(!e)throw new Error("no json");let t=JSON.parse(e[0]),n=a=>typeof a=="string"&&/^#?[0-9a-f]{6}$/i.test(a.trim()),r={};for(let[a,o]of Object.entries(t.colors||{}))r[a]=n(o)?Yu("#"+o.trim().replace("#","")):null;let s={};for(let a of ai){let o=t.parts&&t.parts[a];o&&si[a][o]&&(s[a]=o)}return{name:String(t.name||"").slice(0,30),name_de:String(t.name_de||"").slice(0,30),figure:oi.includes(t.figure)?t.figure:"dog",body:yt.chick.bodies.includes(t.body)?t.body:null,parts:s,colors:r}}async function Ku(i,e,t,n){let r=ns[i];if(!r)throw new Error("provider");if(r.key&&!e)throw new Error("nokey");let s=zm(t),a=s.split(",")[1],o,l;if(i==="gemini"){o=await fetch(r.url+r.model+":generateContent",{method:"POST",signal:n,headers:{"Content-Type":"application/json","x-goog-api-key":e},body:JSON.stringify({contents:[{parts:[{text:qu()},{inline_data:{mime_type:"image/jpeg",data:a}}]}],generationConfig:{responseMimeType:"application/json",temperature:.2}})});let c=await o.json().catch(()=>({}));if(!o.ok)throw new Error(c.error&&c.error.message||"HTTP "+o.status);l=(((c.candidates||[])[0]||{}).content||{}).parts?.map(h=>h.text||"").join("")||""}else{let c={"Content-Type":"application/json"};r.key&&(c.Authorization="Bearer "+e),i==="openrouter"&&(c["X-Title"]="Bead Burrow"),o=await fetch(r.url,{method:"POST",signal:n,headers:c,body:JSON.stringify({model:r.model,temperature:.2,max_tokens:700,messages:[{role:"user",content:[{type:"text",text:qu()},{type:"image_url",image_url:{url:s}}]}]})});let h=await o.json().catch(()=>({}));if(!o.ok)throw new Error(h.error&&(h.error.message||h.error)||"HTTP "+o.status);l=h.choices?.[0]?.message?.content||""}return Hm(l)}var id=Ld(Qu(),1);var Gm=15910560,Wm=16243151,Xm=9417626,jm=8035717,Ie=(i,e,t)=>new C(i,e,t),Cc=i=>i<0?0:i>1?1:i*i*(3-2*i);var wi={slow:{full:1250,quick:640,row:1700},normal:{full:860,quick:420,row:1150},fast:{full:560,quick:270,row:760}};function za(i,e){return i.map((t,n)=>n<3||t!==i[n-1]?e.full:e.quick)}function Rc(i,e,t,n){let r=new C().subVectors(e,i),s=r.length(),a=new qe(new Xr(t,Math.max(.01,s),4,10),n);return a.position.copy(i).addScaledVector(r,.5),a.quaternion.setFromUnitVectors(Ie(0,1,0),r.normalize()),a}function ed(i,e,t,n,r,s){let a=new qe(new Zn(1,20,14),r);return a.position.copy(i),a.scale.set(e,t,n),s&&a.rotation.set(s[0],s[1],s[2]),a}function $m(i,e,t,n){let r=new C().subVectors(i,e).normalize(),s=new qe(new Zn(1,12,8),n);return s.scale.set(t*.78,t*.32,t*.95),s.position.copy(i).addScaledVector(r,-t*.55),s}function is(i,e,t,n,r,s){for(let c=0;c<i.length-1;c++)r.add(Rc(i[c],i[c+1],e*(1-c*.06),t));let a=i[i.length-1],o=i[i.length-2],l=$m(a,o,e,n);l.position.addScaledVector(s,e*.62),l.lookAt(l.position.clone().add(new C().subVectors(a,o))),l.rotateX(0),r.add(l)}function td(i){let e=new Ct,{skin:t,nailM:n,sleeve:r,cuff:s}=i,a=Ie(0,1,0),o=Ie(0,-1,0);is([Ie(.7,1.15,8.2),Ie(.35,1.35,6.6),Ie(.05,.62,5.15)],.5,t,n,e,a),is([Ie(1.25,-1.05,8.6),Ie(.7,-1.05,6.8),Ie(.08,-.6,5.3)],.56,t,n,e,o),is([Ie(1.55,.95,8.55),Ie(1.45,1.25,7),Ie(1.25,.35,6.2)],.48,t,n,e,a),is([Ie(2.3,.6,8.75),Ie(2.3,.9,7.45),Ie(2.15,.05,6.85)],.45,t,n,e,a),is([Ie(2.95,.15,8.85),Ie(3,.35,7.95),Ie(2.85,-.35,7.5)],.4,t,n,e,a),e.add(ed(Ie(1.95,.25,9.6),1.75,1.25,1.55,t,[.15,.25,0])),e.add(ed(Ie(1,-.7,9),.95,.8,1.15,t,[0,.2,.3])),e.add(Rc(Ie(2.1,0,10.4),Ie(2.5,-.35,12),1.32,t));let l=new qe(new lr(1.62,.36,10,22),s);return l.position.set(2.55,-.4,12.2),l.lookAt(Ie(2.9,-.7,14)),e.add(l),e.add(Rc(Ie(2.6,-.45,12.5),Ie(3.6,-1.2,22),1.75,r)),e}var ka=class{constructor(e){this.v=e;let t={skin:new Lt({color:Gm,roughness:.72,metalness:0,envMapIntensity:.75}),nailM:new Lt({color:Wm,roughness:.35,envMapIntensity:.9}),sleeve:new Lt({color:Xm,roughness:.95,envMapIntensity:.5}),cuff:new Lt({color:jm,roughness:.95,envMapIntensity:.5})};this.group=new Ct,this.group.visible=!1,e.scene.add(this.group),this.needle=new Ct;let n=new Lt({color:14278115,roughness:.18,metalness:.95,envMapIntensity:1.2}),r=new qe(new or(.075,.075,7.2,8),n);r.rotation.x=Math.PI/2,r.position.z=3.6+.12,this.needle.add(r);let s=new qe(new jr(.075,.3,8),n);s.rotation.x=-Math.PI/2,s.position.z=0,this.needle.add(s);let a=new qe(new lr(.12,.04,6,12),n);a.position.z=7.25,a.rotation.y=Math.PI/2,this.needle.add(a),this.rh=td(t),this.needle.add(this.rh),this.carry=new qe(e.geo,new Lt({roughness:.26,envMapIntensity:.9})),this.carry.scale.setScalar(1),this.needle.add(this.carry),this.group.add(this.needle),this.lh=new Ct;let o=td(t);o.scale.x=-1,o.position.set(0,0,-5.2),this.lh.add(o),this.group.add(this.lh),this.dish=new Ct;let l=new qe(new In([[0,0],[1.9,.05],[2.35,.35],[2.55,.95],[2.45,1],[2.15,.45],[0,.32]].map(c=>new ae(c[0],c[1])),28),new Lt({color:16314854,roughness:.4,envMapIntensity:.8}));this.dish.add(l),this.pile=new ar(e.geo,new Lt({roughness:.26,envMapIntensity:.9}),28),this.dish.add(this.pile),this.group.add(this.dish),this.threadMat=new xi({color:3116931,transparent:!0,opacity:.85}),this.thread=new bi(new Qe().setFromPoints(Array.from({length:24},()=>Ie(0,0,0))),this.threadMat),this.thread.frustumCulled=!1,this.group.add(this.thread),this.path=null,this.enabled=!0,this.scale=1,e.onClear=()=>this.hide()}setRow(e,t,n,r){this.beads=e,this.colors=t,this.bounds=n;let s=this.v;this.path&&(s.content.remove(this.path),this.path.geometry.dispose());let a=e.map(d=>Ie(d.p[0]+d.n[0]*.55,d.p[1]+d.n[1]*.55,d.p[2]+d.n[2]*.55));this.path=new bi(new Qe().setFromPoints(a.length?a:[Ie(0,0,0)]),this.threadMat),this.path.frustumCulled=!1,this.path.geometry.setDrawRange(0,0),s.content.add(this.path);let o=[...new Set(t)],l=new Ae,c=new Ht,h=new Vt,u=new Pe;for(let d=0;d<this.pile.count;d++){let p=d*2.399,f=.35+Math.sqrt(d/this.pile.count)*1.55;h.set(Math.sin(d*7.1)*1.4,d*1.3,Math.cos(d*3.7)),c.setFromEuler(h),l.compose(Ie(Math.cos(p)*f,.5+d%3*.12+(1.55-f)*.18,Math.sin(p)*f),c,Ie(.9,.9,.9)),this.pile.setMatrixAt(d,l),this.pile.setColorAt(d,u.set(o[d%o.length]||"#e8c35a"))}this.pile.instanceMatrix.needsUpdate=!0,this.pile.instanceColor&&(this.pile.instanceColor.needsUpdate=!0),this.prevRow=r||null,this.lastTip=null}hide(){this.group.visible=!1,this.path&&(this.path.visible=!1),this.v.dirty=!0}dispose(){this.hide()}_w(e){return Ie(e[0],e[1],e[2]).applyMatrix4(this.v.content.matrixWorld)}_wn(e){return Ie(e[0],e[1],e[2]).transformDirection(this.v.content.matrixWorld)}pose(e,t,n,r="bead"){let s=this.v;if(!this.enabled||!this.beads||!this.beads.length){this.hide();return}s.pivot.rotation.set(s.pitch,s.yaw,0,"XYZ"),s.scene.updateMatrixWorld(!0),this.group.visible=!0,this.path.visible=!0;let a=Math.max(3.6,this.bounds.r),o=this.beads.length;e=Math.max(0,Math.min(o-1,e));let l=this.beads[e],c=this._w(l.p),h=this._wn(l.n),u=c.clone().addScaledVector(h,.05),d=Ie(a*.62+1.4,-a*.55-.3,a*.55+1.2);this.dish.position.copy(d),this.dish.scale.setScalar(1);let p=d.clone().add(Ie(0,2.2,0)),f=d.clone().add(Ie(0,.55,0)),v=n>0?this._w(this.beads[Math.min(n-1,o-1)].p):u.clone(),m=h.clone().multiplyScalar(1.6).add(Ie(.4,.8,.9)),g,_=!1;if(r==="row")g=u.clone().addScaledVector(h,.25+.25*Math.sin(t*Math.PI));else{let X=this.lastTip||v.clone().add(m);if(t<.3){let P=Cc(t/.3);g=X.clone().lerp(p,P),g.y+=Math.sin(P*Math.PI)*1.2}else if(t<.42){let P=(t-.3)/.12;g=p.clone().lerp(f,Math.sin(P*Math.PI)),_=P>.5}else if(t<.82){let P=Cc((t-.42)/.4),$=u.clone().addScaledVector(h,1.6);g=p.clone().lerp($,P),g.y+=Math.sin(P*Math.PI)*1.4,g.z+=Math.sin(P*Math.PI)*.8,P>.75&&g.lerp(u,(P-.75)/.25),_=!0}else{let P=Cc((t-.82)/.18);g=u.clone().lerp(u.clone().add(m),P*.75)}}let y=Ie(.58,-.2,.79).normalize();r!=="row"&&t>=.6&&t<.9&&y.lerp(h.clone().add(Ie(.5,.1,.6)).normalize(),.35).normalize(),this.needle.position.copy(g),this.needle.lookAt(g.clone().add(y)),this.carry.visible=_,_&&(this.carry.material.color.set(this.colors[e]),this.carry.position.set(0,0,t<.42?.45:.45+(t>.74?(t-.74)*4:0)),this.carry.rotation.set(0,0,0));let x=this.bounds,b=x.ringR||a*.8,M=x.rowY||0,I=x.cx||0,R=Ie(I-b+.8,M-.1,.5);this.lh.position.copy(R),this.lh.lookAt(R.clone().add(Ie(-.62,-.3,.72)));let U=Ie(0,0,7.25).applyMatrix4(this.needle.matrixWorld),N=n>0?this._w(this.beads[n-1].p):this.prevRow?this._w(this.prevRow.p):c.clone().add(Ie(0,-.6,0)),z=this.thread.geometry.attributes.position,k=U.clone().lerp(N,.5);k.y-=1.2+U.distanceTo(N)*.12;for(let X=0;X<24;X++){let P=X/23,$=N.clone().multiplyScalar((1-P)*(1-P)).add(k.clone().multiplyScalar(2*P*(1-P))).add(U.clone().multiplyScalar(P*P));z.setXYZ(X,$.x,$.y,$.z)}z.needsUpdate=!0,this.path.geometry.setDrawRange(0,n),r!=="row"&&t>=.82&&(this.lastTip=g.clone()),this.debug={j:e,ph:t,placed:n,carry:_,carryColor:"#"+this.carry.material.color.getHexString(),want:this.colors[e],tipToTarget:g.distanceTo(u)},s.dirty=!0}};var Jn={slow:{bead:110,row:900,hold:450},normal:{bead:55,row:520,hold:280},fast:{bead:24,row:260,hold:140}},qm=1800,Ym=2800;function Pc(){if(typeof MediaRecorder>"u"||!HTMLCanvasElement.prototype.captureStream)return null;let i=["video/mp4;codecs=avc1.42E01E","video/mp4;codecs=avc1","video/mp4"],e=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"];for(let t of i.concat(e))try{if(MediaRecorder.isTypeSupported(t))return t}catch{}return""}function Ic(i,e,t,n={}){let r=Jn[t]||Jn.normal,s=wi[t]||wi.normal,a=[{kind:"title",dur:qm}];n.clip&&a.push({kind:"clip",dur:n.clip.ms}),i.forEach((l,c)=>l.piece.woven.rows.forEach((h,u)=>{let d,p=null,f=null;if(n.hands&&e==="bead"){p=za(n.colorsOf(l,u),s),f=[];let v=0;p.forEach(m=>{f.push(v),v+=m}),d=v+r.hold}else n.hands?d=s.row+r.hold:d=e==="bead"?h.count*r.bead+r.hold:r.row;a.push({kind:"row",g:l,gi:c,r:u,dur:d,durs:p,starts:f})})),a.push({kind:"end",dur:Ym});let o=0;return a.forEach(l=>{l.t0=o,o+=l.dur}),{segs:a,total:o}}function nd(i,e,t){let n=e.split(/\s+/),r=[],s="";for(let a of n){let o=s?s+" "+a:a;i.measureText(o).width>t&&s?(r.push(s),s=a):s=o}return s&&r.push(s),r}function mn(i,e,t,n,r,s){i.beginPath(),i.moveTo(e+s,t),i.arcTo(e+n,t,e+n,t+r,s),i.arcTo(e+n,t+r,e,t+r,s),i.arcTo(e,t+r,e,t,s),i.arcTo(e,t,e+n,t,s),i.closePath()}var Ut='ui-rounded,"SF Pro Rounded",-apple-system,system-ui,"Segoe UI",Roboto,sans-serif';async function rd(i){let e=Pc();if(e===null)throw new Error("unsupported");let t=720,n=1280,r=document.createElement("canvas");r.width=t,r.height=n;let s=r.getContext("2d"),a=document.createElement("canvas");a.width=a.height=640;let o=a.getContext("2d"),l=i.viewer,c={yaw:l.yaw,pitch:l.pitch,zoom:l.zoom,pr:l.renderer.getPixelRatio(),margin:l.margin},h=l.resize;l.resize=()=>{},l.renderer.setPixelRatio(1),l.renderer.setSize(720,720,!1),l.camera.aspect=1,l.camera.updateProjectionMatrix(),l._w=l._h=720,l.zoom=1,l._fit&&l._fit(),r.style.cssText="position:fixed;left:0;top:0;width:2px;height:2px;opacity:0.01;pointer-events:none;z-index:-1",document.body.appendChild(r);let u=r.captureStream(0),d=u.getVideoTracks()[0],p=()=>{d&&d.requestFrame&&d.requestFrame()},f=new MediaRecorder(u,e?{mimeType:e,videoBitsPerSecond:5e6}:{videoBitsPerSecond:5e6}),v=[];f.ondataavailable=P=>{P.data&&P.data.size&&v.push(P.data)};let m=new Promise(P=>f.onstop=P),g=!!i.hands&&i.view!=="2d",{segs:_,total:y}=Ic(i.list,i.mode,i.speed,{hands:g,colorsOf:i.colorsOf,clip:i.clip?{ms:i.clip.ms}:null});g&&(l.margin=1.6,l._fit());let x=-1,b=null,M=0,I=Jn[i.speed]||Jn.normal,R=(P,$)=>{let V=P.g.piece.woven.rows[P.r].count;return i.mode==="bead"?Math.max(1,Math.min(V,Math.ceil(($-P.t0)/I.bead))):V},U=P=>{let $=_.findIndex(le=>P<le.t0+le.dur);$<0&&($=_.length-1);let V=_[$],ie=Math.min(1,(P-V.t0)/V.dur);if($!==x){if(x=$,V.kind==="title"&&(i.showFull(),l.pitch=l.tPitch=.15,M=-.6),V.kind==="row"&&(b=i.showRow(V.g,V.r,g),V.r===0&&(M=l.yaw-0),l.pitch=l.tPitch=g?.36:.42),V.kind==="clip")try{i.clip.video.currentTime=0,i.clip.video.play()}catch{}if(V.kind!=="clip"&&i.clip)try{i.clip.video.pause()}catch{}}if(V.kind==="end"){s.fillStyle="#1a1030",s.fillRect(0,0,t,n),window.__psLogo&&window.__psLogo(s,t/2,n/2-40,2.1,(P-V.t0)/1e3),s.globalAlpha=Math.min(1,(P-V.t0)/700),s.fillStyle="#d9cfee",s.textAlign="center",s.font=`700 30px ${Ut}`,s.fillText(i.labels.made,t/2,n-170),s.font=`800 40px ${Ut}`,s.fillStyle="#ffe9a8",s.fillText("Bead Burrow",t/2,n-115),s.globalAlpha=1;return}if(s.fillStyle="#f6efe4",s.fillRect(0,0,t,n),V.kind==="clip"){s.textAlign="left",s.fillStyle="#8e7f75",s.font=`800 24px ${Ut}`,s.fillText("BEAD BURROW",44,74),s.fillStyle="#3d3330",s.font=`900 50px ${Ut}`,s.fillText(i.clip.title,44,136),s.save(),mn(s,32,170,656,656,44),s.clip();try{s.drawImage(i.clip.video,32,170,656,656)}catch{}s.restore(),s.fillStyle="#2f2724",mn(s,44,858,330,50,25),s.fill(),s.fillStyle="#fff",s.font=`900 24px ${Ut}`,s.textAlign="center",s.fillText(i.clip.badge,209,891),s.textAlign="left",s.fillStyle="#3d3330",s.font=`700 30px ${Ut}`,nd(s,i.clip.note,632).slice(0,4).forEach((le,ce)=>s.fillText(le,44,962+ce*40)),s.fillStyle="#e8dccb",mn(s,44,1226,632,10,5),s.fill(),s.fillStyle="#6e9a7c",mn(s,44,1226,Math.max(10,632*P/y),10,5),s.fill();return}s.textAlign="left",s.fillStyle="#8e7f75",s.font=`800 24px ${Ut}`,s.fillText("BEAD BURROW",44,74),s.fillStyle="#3d3330",s.font=`900 50px ${Ut}`,s.fillText(i.title,44,136),s.save(),mn(s,32,170,656,656,44),s.fillStyle="#fffaf1",s.fill(),s.strokeStyle="#e2d4bf",s.lineWidth=2,s.stroke(),s.clip();let re=M+P/1e3*.45;if(V.kind==="title"||i.view!=="2d"){if(V.kind==="row"&&g){let le=V.g.piece.woven.rows[V.r].count,ce=P-V.t0,J,ee,he;if(i.mode==="bead"){for(J=0;J<le-1&&ce>=V.starts[J+1];)J++;ee=Math.min(1,(ce-V.starts[J])/V.durs[J]),he=J+(ee>=.82?1:0)}else{let A=wi[i.speed]||wi.normal;ee=Math.min(1,ce/A.row),he=Math.min(le,Math.floor(ee*le+(ee>=1?1:0))),J=Math.min(le-1,he)}ce>=V.dur-(Jn[i.speed]||Jn.normal).hold&&(he=le),l.setCount(b.id,b.base+he),V._k=he;let ue=b.yawFor(J)-l.yaw;ue=((ue+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,l.yaw=l.tYaw=l.yaw+ue*.18,he>=le&&ce>=V.dur-(Jn[i.speed]||Jn.normal).hold?i.hands.pose(le-1,1,le,i.mode):i.hands.pose(J,ee,he,i.mode),l.renderNow()}else{if(V.kind==="row"){let le=R(V,P);l.setCount(b.id,b.base+le),V._k=le}V.kind==="title"&&i.hands&&i.hands.hide(),l.yaw=l.tYaw=re,l.renderNow()}s.drawImage(l.renderer.domElement,0,0,720,720,40,178,640,640)}else{let le=i.mode==="bead"?R(V,P):null;V._k=le,i.drawDiagram(o,640,640,V.g,V.r,le),s.drawImage(a,40,178,640,640)}if(s.restore(),V.kind==="row"&&i.view==="both"&&(i.drawDiagram(o,640,640,V.g,V.r,i.mode==="bead"?V._k:null),s.save(),mn(s,446,190,230,230,30),s.fillStyle="#fffcf6",s.shadowColor="rgba(80,50,30,.25)",s.shadowBlur=18,s.fill(),s.shadowBlur=0,s.strokeStyle="#e2d4bf",s.stroke(),s.clip(),s.drawImage(a,446,190,230,230),s.restore()),V.kind==="title")s.fillStyle="#3d3330",s.font=`800 36px ${Ut}`,s.textAlign="left",s.fillText(i.subtitle,44,900),s.fillStyle="#8e7f75",s.font=`700 28px ${Ut}`,s.fillText(i.labels.intro,44,948);else{let le=V.g.piece.woven.rows,ce=le[V.r];s.fillStyle="#2f2724",mn(s,44,858,210,50,25),s.fill(),s.fillStyle="#fff",s.font=`900 26px ${Ut}`,s.textAlign="center",s.fillText(`${i.labels.row} ${V.r+1} / ${le.length}`,149,892),s.textAlign="left",s.fillStyle="#3d3330",s.font=`800 30px ${Ut}`,s.fillText(`${i.pieceName(V.g)} \xB7 ${ce.count} ${i.labels.beads}`,274,893),s.font=`700 32px ${Ut}`,s.fillStyle="#3d3330";let J=nd(s,i.instrText(V.g,V.r),632).slice(0,5);J.forEach((fe,ue)=>s.fillText(fe,44,962+ue*42));let ee=44,he=962+J.length*42+18;for(let[fe,ue,A]of i.seq(V.g,V.r)){let T=`${ue} \xD7${A}`;s.font=`800 24px ${Ut}`;let F=s.measureText(T).width+56;if(ee+F>676&&(ee=44,he+=50),he>1190)break;mn(s,ee,he,F,40,20),s.fillStyle="#fff",s.fill(),s.strokeStyle="#e2d4bf",s.lineWidth=2,s.stroke(),s.beginPath(),s.arc(ee+22,he+20,13,0,Math.PI*2),s.fillStyle=fe,s.fill(),s.fillStyle="#3d3330",s.fillText(T,ee+42,he+29),ee+=F+10}}s.fillStyle="#e8dccb",mn(s,44,1226,632,10,5),s.fill(),s.fillStyle="#6e9a7c",mn(s,44,1226,Math.max(10,632*P/y),10,5),s.fill()},N={n:0,ms:0};U(0),f.start(250),p();let z=performance.now();if(await new Promise(P=>{let $=()=>{if(i.cancelled&&i.cancelled()){P();return}let V=performance.now()-z,ie=performance.now();if(U(Math.min(V,y-1)),p(),N.n++,N.ms+=performance.now()-ie,i.onProgress&&i.onProgress(Math.min(1,V/y)),V>=y){P();return}setTimeout($,33.333333333333336)};$()}),await new Promise(P=>setTimeout(P,150)),f.stop(),await m,u.getTracks().forEach(P=>P.stop()),r.remove(),window.__bbVideoStats={frames:N.n,avgMs:N.n?N.ms/N.n:0},l.renderer.setPixelRatio(c.pr),l.zoom=c.zoom,l.yaw=l.tYaw=c.yaw,l.pitch=l.tPitch=c.pitch,l.resize=h,l.margin=c.margin,i.hands&&i.hands.hide(),i.clip)try{i.clip.video.pause()}catch{}if(l._w=l._h=null,l.resize(),i.cancelled&&i.cancelled())return null;let k=(e||v[0]?.type||"video/webm").split(";")[0],X=new Blob(v,{type:k});if(k.includes("webm"))try{X=await(0,id.default)(X,Math.round(performance.now()-z-150),{logger:!1})}catch{}return{blob:X,type:k,ext:k.includes("mp4")?"mp4":"webm",seconds:y/1e3}}var Ge=i=>document.querySelector(i),lt={get(i,e){try{let t=localStorage.getItem(i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{return localStorage.setItem(i,JSON.stringify(e)),!0}catch{return!1}},del(i){try{localStorage.removeItem(i)}catch{}}},E={settings:Object.assign({lang:"de",beadSize:"11",vision:"ovh",hands:!0},lt.get("bb.settings",{})),designs:lt.get("bb.designs",[]),cur:null,model:null,tab:"shape",focus:null,color:Ne.butter,recent:lt.get("bb.recent",[Ne.butter,Ne.apricot,Ne.ink,Ne.blush,Ne.cream]),tapMode:"one",sym:!0,guide:{gi:0,row:0,view:"3d",play:"bead",stuffing:!1,limit:null},hist:[],mirror:null,timer:null};window.__bb=E;var H=(i,e)=>{let t=(Da[E.settings.lang]||Da.de)[i];if(t==null&&(t=Da.en[i]??i),e)for(let n in e)t=t.split("{"+n+"}").join(e[n]);return t},xt=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ft=(i,e="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${e}>${i}</svg>`,tt={back:ft('<path d="M15 5l-7 7 7 7"/>'),gear:ft('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M4.2 7.5l2.1 1.2M17.7 15.3l2.1 1.2M4.2 16.5l2.1-1.2M17.7 8.7l2.1-1.2"/><circle cx="12" cy="12" r="7"/>'),shape:ft('<path class="fillme" d="M12 3.5c3.9 0 6.5 3.4 6.5 8.2 0 4.3-2.9 7.8-6.5 7.8s-6.5-3.5-6.5-7.8C5.5 6.9 8.1 3.5 12 3.5z"/><path d="M9.6 10.2h.01M14.4 10.2h.01M11 13.2l1 1 1-1"/>'),paint:ft('<path class="fillme" d="M12 3.5c-4.7 0-8.5 3.4-8.5 7.7 0 3.6 2.7 5.3 5 4.6 1.6-.5 2.6.9 2.2 2.4-.4 1.6.7 2.3 2 2.3 4.5 0 7.8-3.7 7.8-8.3 0-4.9-3.8-8.7-8.5-8.7z"/><circle cx="8.3" cy="10" r="1"/><circle cx="11.8" cy="7.6" r="1"/><circle cx="15.6" cy="9.4" r="1"/>'),guide:ft('<path class="fillme" d="M4 5.5c2.6-1.3 5.3-1.3 8 .6 2.7-1.9 5.4-1.9 8-.6v13c-2.6-1.3-5.3-1.3-8 .6-2.7-1.9-5.4-1.9-8-.6z"/><path d="M12 6.1v13"/>'),list:ft('<path class="fillme" d="M5 8.5h14l-1.3 10.2a1.8 1.8 0 0 1-1.8 1.6H8.1a1.8 1.8 0 0 1-1.8-1.6z"/><path d="M8.8 8.5l1.6-4M15.2 8.5l-1.6-4"/><circle cx="10" cy="13.5" r=".6"/><circle cx="14" cy="13.5" r=".6"/>'),undo:ft('<path d="M9 7L5 11l4 4"/><path d="M5 11h9a5 5 0 0 1 0 10h-2"/>'),reset:ft('<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/>'),prev:ft('<path d="M19 12H5M11 6l-6 6 6 6"/>'),next:ft('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.8v14.4c0 .8.9 1.3 1.6.8l10.8-7.2a1 1 0 0 0 0-1.6L8.6 4c-.7-.5-1.6 0-1.6.8z"/></svg>',stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>',trash:ft('<path d="M4.5 7h15M9.5 7V4.8h5V7M6.5 7l1 12.2a1.5 1.5 0 0 0 1.5 1.3h6a1.5 1.5 0 0 0 1.5-1.3l1-12.2M10 10.5v6.5M14 10.5v6.5"/>'),more:ft('<circle cx="5.5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18.5" cy="12" r="1"/>'),share:ft('<path d="M12 3v12M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12v6.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V12"/>'),hand:ft('<path d="M8 12.5V6.8a1.3 1.3 0 0 1 2.6 0v4.7M10.6 11V5.3a1.3 1.3 0 0 1 2.6 0V11M13.2 11V6.2a1.3 1.3 0 0 1 2.6 0v5.6M15.8 10.5V8.6a1.3 1.3 0 0 1 2.6 0v5.2c0 3.6-2.6 6.2-6.1 6.2-2.4 0-3.9-1-5.2-2.9l-2.3-3.4a1.3 1.3 0 0 1 2-1.6L8 13.6"/>'),camera:ft('<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1.4-2h6.2l1.4 2h2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="12.8" r="3.4"/>'),image:ft('<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5-8 8"/>'),film:ft('<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M10 9.5v5l4.2-2.5z"/>'),save:ft('<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19h14"/>'),cotton:ft('<path d="M7 17a4 4 0 0 1-.5-8A5 5 0 0 1 16 7.5a4 4 0 0 1 1 7.9"/><path d="M7 17h10"/>')},Jm=`<svg viewBox="0 0 48 48" width="44" height="44"><defs><radialGradient id="bg1" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff6d6"/><stop offset="1" stop-color="#f2c75a"/></radialGradient></defs>
<rect x="1" y="1" width="46" height="46" rx="14" fill="#6e9a7c"/>${[[24,13],[17,17],[31,17],[14,24],[34,24],[17,31],[31,31],[24,35],[24,24],[20,24],[28,24],[24,20],[21,28],[27,28],[21,20],[27,20]].map(([i,e])=>`<circle cx="${i}" cy="${e}" r="4.1" fill="url(#bg1)" stroke="#d9a63b" stroke-width=".6"/>`).join("")}
<circle cx="20.5" cy="22" r="1.6" fill="#26222b"/><circle cx="27.5" cy="22" r="1.6" fill="#26222b"/><path d="M22.5 26.5l1.5 1.6 1.5-1.6z" fill="#f08c4a"/></svg>`;function rs(){lt.set("bb.designs",E.designs)}function Xt(i=!0){let e=E.cur;if(!e)return;e.updated=Date.now();let t=E.designs.findIndex(n=>n.id===e.id);t<0?E.designs.unshift(e):E.designs[t]=e,rs(),lt.set("bb.last",e.id),i&&(clearTimeout(Xt._t),Xt._t=setTimeout(()=>{if(E.cur===e&&(E.tab==="shape"||E.tab==="paint"))try{lt.set("bb.thumb."+e.id,xe.snapshot(220))}catch{}},600))}function Km(i){return JSON.stringify({body:i.body,color:i.color,parts:i.parts,pieceColors:i.pieceColors,paint:i.paint})}function ls(){E.hist.push(Km(E.cur)),E.hist.length>60&&E.hist.shift()}function Wt(i){let e=Ge("#toast");e.textContent=i,e.classList.add("show"),clearTimeout(Wt._t),Wt._t=setTimeout(()=>e.classList.remove("show"),1700)}function Qn(i,e){Ge("#sheetCard").innerHTML='<div class="grab"></div>'+i,Ge("#sheet").classList.remove("hidden"),e&&e(Ge("#sheetCard"))}function gn(){typeof Be<"u"&&Be.recording||Ge("#sheet").classList.add("hidden")}Ge("#sheet").addEventListener("click",i=>{i.target.id==="sheet"&&gn()});function Nc(i,e,t,n=!0,r=""){Qn(`<h2>${xt(i)}</h2>${r?`<p class="sub">${xt(r)}</p>`:""}<div class="stack"><button class="btn ${n?"danger":""}" id="cY">${xt(e)}</button><button class="btn light" id="cN">${H("cancel")}</button></div>`,s=>{s.querySelector("#cY").onclick=()=>{gn(),t()},s.querySelector("#cN").onclick=gn})}var xe=new Ua(Ge("#glHost"));window.__v=xe;xe.onTap=(i,e)=>hg(i,e);function Oc(i){let e=[1e9,1e9,1e9],t=[-1e9,-1e9,-1e9];i.forEach(s=>s.beads.forEach(a=>{for(let o=0;o<3;o++)e[o]=Math.min(e[o],a.p[o]),t[o]=Math.max(t[o],a.p[o])}));let n=[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2],r=0;return i.forEach(s=>s.beads.forEach(a=>{r=Math.max(r,Math.hypot(a.p[0]-n[0],a.p[1]-n[1],a.p[2]-n[2]))})),{c:n,r:r+.6,minY:e[1]}}function fr(i,e){let t=e.pieces.map(a=>({id:a.id,beads:a.world.flatMap((o,l)=>o.map((c,h)=>({p:c.p,n:c.n,t:c.t,r:l,j:h,color:hn(i,a,l,h)})))})),n=Oc(t);xe.show(t,{center:n.c,radius:n.r,floorY:n.minY});let r=Zt[i.body],s=[];for(let a=0;a<=32;a++){let o=a/32;s.push([Math.max(.01,r.r(o)-.5),r.H*o])}xe.setStuffing(s,!r.open,Qm(gs(i,e.pieces[0]),.55),r.flat||1),Bc()}var Qm=(i,e)=>{let t=parseInt(i.slice(1),16);return Math.round((t>>16)*e)<<16|Math.round((t>>8&255)*e)<<8|Math.round((t&255)*e)},eg=(i,e,t)=>{let n=parseInt(i.slice(1),16),r=parseInt(e.slice(1),16),s=a=>Math.round((n>>a&255)*(1-t)+(r>>a&255)*t);return"#"+(s(16)<<16|s(8)<<8|s(0)).toString(16).padStart(6,"0")},ss=i=>i.split(".")[0];function Bc(){xe.setGhost(i=>E.tab!=="guide"&&E.focus&&ss(i)!==E.focus),xe.stuff&&E.tab!=="guide"&&(xe.stuff.visible=!E.focus||E.focus==="body")}function hd(){let i=E.cur,e=E.model;xe.recolor((t,n)=>{let r=e.pieces.find(s=>s.id===t);return hn(i,r,n.r,n.j)})}function cs(i=!0){E.model=xn(E.cur),E.mirror=null,E.tab==="guide"?on():fr(E.cur,E.model)}function tg(i){let e=xe,t=e._w,n=e._h,r=e.yaw,s=e.pitch,a=e.zoom;e.renderer.setSize(300,300,!1),e.camera.aspect=1,e.camera.updateProjectionMatrix(),e._w=e._h=300,e.zoom=1;let o=E.focus;E.focus=null,fr(i,xn(i)),e.yaw=e.tYaw=-.42,e.pitch=e.tPitch=.16;let l=e.snapshot(220);return E.focus=o,e.yaw=e.tYaw=r,e.pitch=e.tPitch=s,e.zoom=a,e._w=e._h=null,e.resize(),l}function sd(i){let e="bb.fig."+i+".v4",t=lt.get(e,null);return t||(t=tg(Mr(i)),lt.set(e,t)),t}function ng(i){try{return new Date(i).toLocaleDateString(E.settings.lang==="de"?"de-DE":"en-GB",{day:"numeric",month:"short"})}catch{return""}}function mr(){let i=Ge("#library"),e=E.designs,t=document.querySelector("link[rel=apple-touch-icon]"),n=t?`<img src="${t.href}" width="46" height="46" alt="" style="border-radius:13px;box-shadow:0 4px 10px -4px rgba(60,90,70,.6)">`:Jm;i.innerHTML=`<div class="lib-head">${n}<div style="flex:1"><h1>Bead Burrow</h1><div class="tag">${H("tagline")}</div></div><button class="icon-btn" data-act="settings" aria-label="${H("settings")}">${tt.gear}</button></div>
  <div class="lib-body">
    <div class="h">${H("newFig")}</div>
    <div class="figs">${oi.map(r=>`<button class="fig" data-act="new" data-fig="${r}"><img src="${sd(r)}" alt="">${H("fig_"+r)}</button>`).join("")}</div>
    <button class="photo-cta" data-act="photo"><span class="ic">${tt.camera}</span><span><b>${H("fromPhoto")}</b><small>${H("fromPhotoSub")}</small></span></button>
    ${uh.filter(r=>r!=="animal").map(r=>`<div class="h cat-h" style="margin-top:22px">${H("cat_"+r)}</div><div class="figs">${Object.keys(yt).filter(s=>yt[s].cat===r).map(s=>`<button class="fig" data-act="new" data-fig="${s}"><img src="${sd(s)}" alt="">${H("fig_"+s)}</button>`).join("")}</div>`).join("")}
    <div class="h" style="margin-top:22px">${H("mine")}</div>
    ${e.length?`<div class="designs">${e.map(r=>{let s=lt.get("bb.thumb."+r.id,null);return`<div class="design" data-act="open" data-id="${r.id}">${s?`<img src="${s}" alt="">`:'<div class="ph"></div>'}<div class="meta"><b>${xt(r.name)}</b><span>${H("fig_"+r.figure)} \xB7 ${ng(r.updated)}</span></div><button class="more" data-act="dmenu" data-id="${r.id}" aria-label="menu">${tt.more}</button><button class="trash" data-act="ddel" data-id="${r.id}" aria-label="${H("del")}">${tt.trash}</button></div>`}).join("")}</div>`:`<div class="empty">${H("empty")}</div>`}
    <div class="studio">Bead Burrow \xB7 Pixel Scallywag</div>
  </div>`}function Wa(i){Ge("#library").classList.toggle("hidden",i!=="library"),Ge("#editor").classList.toggle("hidden",i!=="editor"),i==="library"&&(Ft(),mr())}function Fc(i){let e=i,t=2;for(;E.designs.some(n=>n.name===e);)e=i+" "+t++;return e}function Ha(i){E.cur=i,E.hist=[],E.focus=null,E.tab="shape",E.guide={gi:0,row:0,view:"3d",play:"bead",stuffing:!1,limit:null},Wa("editor"),xe.resize(),xe.zoom=1,E.model=xn(i),E.mirror=null,xe.yaw=xe.tYaw=-.3,xe.pitch=xe.tPitch=.14,vn(),fr(i,E.model),Xt(!0)}function vn(){let i=E.cur;Ge("#btnBack").innerHTML=tt.back,Ge("#btnSettings2").innerHTML=tt.gear,Ge("#dName").textContent=i.name,Ge("#dSub").textContent=H("fig_"+i.figure)+" \xB7 "+io(E.model)+" "+H("beads"),Ge("#tabs").innerHTML=[["shape","tabShape"],["paint","tabPaint"],["guide","tabGuide"],["list","tabList"]].map(([e,t])=>`<button class="${E.tab===e?"on":""}" data-act="tab" data-tab="${e}">${tt[e==="list"?"list":e]}${H(t)}</button>`).join(""),Kn(),Ti()}function ig(){return`<div class="seg">${["front","side","back","top","bottom"].map(i=>`<button data-act="view" data-v="${i}">${H(i)}</button>`).join("")}</div>`}function Kn(){let i=Ge("#stageTop"),e=Ge("#stageBottom");if(Ge("#diagram").classList.toggle("hidden",!(E.tab==="guide"&&E.guide.view==="2d")),Ge("#glHost").style.visibility=E.tab==="guide"&&E.guide.view==="2d"?"hidden":"visible",E.tab==="guide"){let t=ei(),n=t.piece.woven.rows,r=E.guide.row;i.innerHTML=`<div class="badge"><span>${H("rowShort").toUpperCase()} ${r+1}</span><span>${n[r].count} ${H("beads").toUpperCase()}</span></div>
      <div class="seg"><button class="${E.guide.view==="3d"?"on":""}" data-act="gview" data-v="3d">3D</button><button class="${E.guide.view==="2d"?"on":""}" data-act="gview" data-v="2d">2D</button></div>`,e.innerHTML=E.guide.view==="3d"?`<div class="row">${t.piece.id==="body"?`<button class="pill ${E.guide.stuffing?"on":""}" data-act="stuff">${tt.cotton}${H("stuffing")}</button>`:""}<button class="pill ${E.settings.hands!==!1?"on":""}" data-act="hands">${tt.hand}${H("hands")}</button></div><span class="hint">${E.timer?"":H("drag")}</span>`:"<span></span>"}else i.innerHTML=ig(),e.innerHTML=`<span class="hint">${E.tab==="paint"?H("hintTap"):H("drag")}</span><div class="row"><button class="pill round" data-act="undo" aria-label="${H("undo")}" title="${H("undo")}" ${E.hist.length?"":'style="opacity:.45"'}>${tt.undo}</button><button class="pill round" data-act="reset" aria-label="${H("reset")}" title="${H("reset")}">${tt.reset}</button></div>`}function ad(){let i=[];return E.model.pieces.forEach(e=>{let t=ss(e.id);i.includes(t)||i.push(t)}),`<div class="h">${H("focus")}</div><div class="wrap"><button class="chip ${E.focus?"":"on"}" data-act="focus" data-g="">${H("whole")}</button>${i.map(e=>`<button class="chip ${E.focus===e?"on":""}" data-act="focus" data-g="${e}">${H("p_"+e)}</button>`).join("")}</div>`}function rg(i,e){return H(i==="wings"&&e==="small"?"v_wings_small":"v_"+e)}function Ti(){let i=Ge("#panel"),e=E.cur;if(E.tab==="shape"){let t=yt[e.figure]||yt.chick,n=ai.filter(r=>t.slots[r]&&t.slots[r].length>1);i.innerHTML=`${t.cat==="animal"?`<div class="card"><div class="h">${H("baseFig")}</div><div class="chips animals">${oi.map(r=>`<button class="chip ${e.figure===r?"on":""}" data-act="animal" data-f="${r}">${H("fig_"+r)}</button>`).join("")}</div></div>`:""}
    ${t.bodies.length>1?`<div class="card"><div class="h">${H("bodyShape")}</div><div class="seg full">${t.bodies.map(r=>`<button class="${e.body===r?"on":""}" data-act="body" data-b="${r}">${H("body_"+r)}</button>`).join("")}</div></div>`:""}
    ${n.length?`<div class="card"><div class="h">${H("parts")}</div><div class="grid2">${n.map(r=>`<div class="field"><label>${H(t.labels&&t.labels[r]||"slot_"+r)}</label><div class="select"><select data-slot="${r}">${t.slots[r].map(s=>`<option value="${s}" ${e.parts[r]===s?"selected":""}>${rg(r,s)}</option>`).join("")}</select></div></div>`).join("")}</div></div>`:""}
    ${t.cat!=="animal"?`<div class="card tip">${H("tplTip_"+e.figure)}</div>`:""}
    <div class="card">${ad()}</div>`,i.querySelectorAll("select[data-slot]").forEach(r=>r.onchange=()=>ag(r.dataset.slot,r.value))}else if(E.tab==="paint"){let t=Jt,n=sg(E.color);i.innerHTML=`<div class="card"><div class="h">${H("recent")}</div><div class="row" style="gap:10px;flex-wrap:wrap">${E.recent.slice(0,7).map(s=>`<button class="sw small ${s===E.color?"on":""}" style="background:${s}" data-act="color" data-c="${s}" aria-label="${s}"></button>`).join("")}<label class="sw small add" aria-label="custom">+<input type="color" id="customColor" value="${E.color}"></label></div>
      <div class="h" style="margin-top:14px">${H("palette")}</div><div class="swatches">${t.map(s=>`<button class="sw ${s[1]===E.color?"on":""}" style="background:${s[1]}" data-act="color" data-c="${s[1]}" aria-label="${s[2]}"></button>`).join("")}</div>
      <div class="now"><span class="sw" style="background:${E.color}"></span>${H("paintingWith")} ${xt(n)}</div></div>
    <div class="card"><div class="h">${H("tapPaints")}</div><div class="seg full">${["one","row","part"].map(s=>`<button class="${E.tapMode===s?"on":""}" data-act="tapmode" data-m="${s}">${H(s)}</button>`).join("")}</div>
      <div class="switch">${H("sym")}<button class="tgl ${E.sym?"on":""}" data-act="sym" aria-label="${H("sym")}"></button></div></div>
    <div class="card">${ad()}</div>`;let r=i.querySelector("#customColor");r.oninput=r.onchange=()=>{E.color=r.value.toLowerCase(),ud(E.color),r._t&&clearTimeout(r._t),r._t=setTimeout(Ti,400)}}else E.tab==="guide"?gr():E.tab==="list"&&gd()}function sg(i){let e=Jt.find(t=>t[1]===i);return e?(E.settings.lang==="de"?e[3]:e[2])+" ("+e[0]+")":i.toUpperCase()}function kc(i){let e=Jt.find(t=>t[1]===i);return e?[E.settings.lang==="de"?e[3]:e[2],e[0]]:[i.toUpperCase(),"\u2014"]}function ud(i){E.recent=[i,...E.recent.filter(e=>e!==i)].slice(0,7),lt.set("bb.recent",E.recent)}function ag(i,e){let t=E.cur;if(t.parts[i]===e)return;ls();let n=E.model.pieces.filter(r=>r.slot===i).map(r=>r.id);for(let r of Object.keys(t.paint))n.includes(r.split("|")[0])&&delete t.paint[r];for(let r of n)delete t.pieceColors[r];t.parts[i]=e,E.focus&&!xn(t).pieces.some(r=>ss(r.id)===E.focus)&&(E.focus=null),cs(),Xt(),vn()}function og(i){let e=E.cur;e.figure!==i&&(ls(),fh(e,i),E.focus=null,cs(),Xt(),vn(),Wt(H("fig_"+i)))}function lg(i){let e=E.cur;if(e.body===i)return;ls();for(let r of Object.keys(e.paint))r.startsWith("body|")&&delete e.paint[r];e.body=i;let t=xn(e),n=yt[e.figure];Object.assign(e.paint,br(e,t,n.face),vs(e,t,n.decor)),cs(),Xt(),vn()}function cg(){if(E.mirror)return E.mirror;let i=[];E.model.pieces.forEach(s=>s.world.forEach((a,o)=>a.forEach((l,c)=>i.push({k:Dt(s.id,o,c),p:l.p}))));let e=1.2,t=new Map,n=(s,a,o)=>Math.floor(s/e)+","+Math.floor(a/e)+","+Math.floor(o/e);i.forEach(s=>{let a=n(...s.p);t.has(a)||t.set(a,[]),t.get(a).push(s)});let r=new Map;for(let s of i){let a=[-s.p[0],s.p[1],s.p[2]],o=null,l=1e9,c=Math.floor(a[0]/e),h=Math.floor(a[1]/e),u=Math.floor(a[2]/e);for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++)for(let f=-1;f<=1;f++){let v=t.get(c+d+","+(h+p)+","+(u+f));if(v)for(let m of v){let g=(m.p[0]-a[0])**2+(m.p[1]-a[1])**2+(m.p[2]-a[2])**2;g<l&&(l=g,o=m)}}o&&l<.5&&r.set(s.k,o.k)}return E.mirror=r}function hg(i,e){if(E.tab!=="paint"&&E.tab!=="shape")return;let t=xe.pick(i,e);if(!t)return;if(E.tab==="shape"){E.focus=E.focus===ss(t.id)?null:ss(t.id),Bc(),Ti();return}let n=E.cur,r=E.model,s=r.pieces.find(c=>c.id===t.id),{r:a,j:o}=t.bead,l=E.color;if(ls(),E.tapMode==="part"){let c=[s.id];if(E.sym&&s.side&&c.push(s.baseId+"."+(s.side==="R"?"L":"R")),s.id==="body"){n.color=l,delete n.pieceColors.body;for(let h of Object.keys(n.paint))n.paint[h]===l&&delete n.paint[h]}for(let h of c){h!=="body"&&(n.pieceColors[h]=l);for(let u of Object.keys(n.paint))u.startsWith(h+"|")&&n.paint[u]===l&&delete n.paint[u]}}else{let c=E.tapMode==="row"?s.woven.rows[a].beads.map((h,u)=>Dt(s.id,a,u)):[Dt(s.id,a,o)];if(E.sym){let h=cg();c=[...new Set(c.concat(c.map(u=>h.get(u)).filter(Boolean)))]}for(let h of c){let[u]=h.split("|"),d=r.pieces.find(p=>p.id===u);gs(n,d)===l?delete n.paint[h]:n.paint[h]=l}}if(ud(l),hd(),Xt(),Kn(),navigator.vibrate)try{navigator.vibrate(8)}catch{}}function ug(){if(!E.hist.length)return;let i=JSON.parse(E.hist.pop()),e=E.cur,t=i.body!==e.body||JSON.stringify(i.parts)!==JSON.stringify(e.parts);Object.assign(e,i),t?cs():hd(),Xt(),vn()}function hs(){return dh(E.cur,E.model)}function ei(){let i=hs();return E.guide.gi=Math.min(E.guide.gi,i.length-1),i[E.guide.gi]}function us(){let i=no(E.cur,E.model),e={};return i.forEach(([t],n)=>e[t]=String.fromCharCode(65+n%26)),e}function as(i){let e=H("p_"+i.label);return i.times===2?e+=" "+H("make2"):i.side&&(e+=" ("+H(i.side==="L"?"left":"right")+")"),e}function od(i){return i.length<=6?i.join(", "):i.slice(0,5).join(", ")+" \u2026 "+i[i.length-1]+" ("+i.length+"\xD7)"}function dd(i,e){let t=i.piece,n=t.woven.rows,r=n[e],s=r.instr,a=us(),o=[];e===0?o.push(H("i_start",{n:s.start})):s.d===0?o.push(H("i_same")):s.d>0&&s.inc.length===s.from?o.push(H("i_dbl")):s.d>0?o.push(H("i_inc",{p:od(s.inc)})):o.push(H("i_skip",{p:od(s.skip)}));let l=[],c=new Set;for(let u=0;u<e;u++)bn(E.cur,t,u).forEach(d=>c.add(d));let h=[...new Set(bn(E.cur,t,e))].filter(u=>!c.has(u));if((e>0||h.length>1)&&h.forEach(u=>l.push(H("n_color",{l:"<b>"+a[u]+"</b>"}))),t.id==="body"&&t.woven.closedEnd){let u=Math.max(...n.map(f=>f.count)),d=n.findIndex(f=>f.count===u),p=n.findIndex((f,v)=>v>d&&f.count<=u*.66);e===p&&l.push(H("n_stuff"))}return e===n.length-1&&l.push(t.id==="body"&&!t.woven.closedEnd?H("n_rim"):t.woven.closedEnd?H("n_close"):H("n_sew")),o.join(" ")+l.map(u=>`<span class="note">${u}</span>`).join("")}function dg(i,e){let t=bn(E.cur,i.piece,e),n=us(),r=[];return t.forEach(s=>{r.length&&r[r.length-1][0]===s?r[r.length-1][1]++:r.push([s,1])}),r.map(([s,a])=>`<span><i style="background:${s}"></i>${n[s]} \xD7${a}</span>`).join("")}function gr(){let i=hs(),e=ei(),t=e.piece.woven.rows,n=E.guide.row,r=!!E.timer;Ge("#panel").innerHTML=`<div class="pieces" style="margin-bottom:10px">${i.map((o,l)=>`<button class="chip ${l===E.guide.gi?"on":""}" data-act="gpiece" data-i="${l}">${xt(as(o))} <small>${o.piece.woven.rows.length}</small></button>`).join("")}</div>
  <div class="card"><div class="h">${xt(as(e))} \xB7 ${H("rowOf",{a:n+1,b:t.length})}</div>
    <div class="instr">${dd(e,n)}</div><div class="seq">${dg(e,n)}</div>
    ${bd(e,n).map(o=>o==="start"?`<button class="tech start3d" data-act="start3d"><span class="n3d"><b>${t[0].count}</b><small>${H("beads")}</small></span><span><b>${tt.hand}${H("start3d",{n:t[0].count})}</b><small>${H("start3dSub",{n:t[0].count})}</small></span></button>`:`<button class="tech" data-act="tech" data-k="${o}"><span class="thumb"><img src="clips/${o}.jpg" alt=""><em>${H("techExample")}</em></span><span><b>${tt.play}${H("techWatch")}</b><small>${H("tech_"+o)}</small></span></button>`).join("")}
    <div class="stepper" style="margin-top:14px"><button class="rbtn" data-act="rowprev" aria-label="prev">${tt.prev}</button><input type="range" id="rowRange" min="1" max="${t.length}" value="${n+1}"><span class="rnum">${n+1} / ${t.length}</span><button class="rbtn go" data-act="rownext" aria-label="next">${tt.next}</button></div>
    <div class="playrow"><div class="seg" style="flex:1;display:flex"><button style="flex:1" class="${E.guide.play==="bead"?"on":""}" data-act="pmode" data-m="bead">${H("beadByBead")}</button><button style="flex:1" class="${E.guide.play==="row"?"on":""}" data-act="pmode" data-m="row">${H("wholeRow")}</button></div>
    <button class="playbtn" data-act="play">${r?tt.stop+H("stop"):tt.play+H("play")}</button></div></div>
  <button class="btn light" data-act="video">${tt.film}${H("videoH")}</button>`;let s=Ge("#rowRange");s.oninput=()=>{Ft(!1),E.guide.row=+s.value-1,E.guide.limit=null,an()};let a=Ge("#panel .pieces .chip.on");a&&a.scrollIntoView&&a.scrollIntoView({block:"nearest",inline:"center"})}function an(){Kn(),gr(),on(!0)}function pd(i,e,t){let n=i.piece,r=E.cur,s=[];return n.woven.rows.forEach((a,o)=>{o>e||a.beads.forEach((l,c)=>{o===e&&t!=null&&c>=t||s.push({p:l.p,n:l.n,t:l.t,r:o,j:c,color:o===e?hn(r,n,o,c):eg(hn(r,n,o,c),"#fbf4e8",.22),scale:o===e?1.02:.96})})}),s}function on(i){let e=ei();if(!e)return;pr&&pr.hide(),xe.margin!==1.14&&(xe.margin=1.14,xe._fit());let t=e.piece,n=E.guide.row,r=E.guide.limit;if(E.guide.view==="2d"){pg(e,n,r);return}let s=t.woven.rows.flatMap((c,h)=>c.beads.map(u=>({p:u.p}))),a=Oc([{beads:s}]);xe.show([{id:t.id,beads:pd(e,n,r)}],{center:a.c,radius:Math.max(a.r,3.6),floorY:a.minY,shadow:t.id==="body"}),xe.setGhost(()=>!1);let o=t.woven.rows[n],l=o.beads.slice(0,r??o.beads.length).map(c=>[c.p[0]+c.n[0]*.6,c.p[1]+c.n[1]*.6,c.p[2]+c.n[2]*.6]);if(l.length>1&&(r==null&&l.push(l[0]),xe.addLine(l)),t.id==="body"){let c=Zt[E.cur.body],h=o.s,u=[];for(let d=0;d<=24;d++){let p=h*d/24;u.push([Math.max(.01,c.r(p)-.55),c.H*p])}u.push([.001,c.H*h]),xe.setStuffing(u,E.guide.stuffing&&!c.open,void 0,c.flat||1)}else xe.setStuffing(null,!1)}function pg(i,e,t){let n=Ge("#diagram"),r=Math.min(3,devicePixelRatio||1),s=n.clientWidth||360,a=n.clientHeight||360;n.width=s*r,n.height=a*r;let o=n.getContext("2d");o.setTransform(r,0,0,r,0,0),o.clearRect(0,0,s,a),fd(o,s,a,i,e,t)}function fd(i,e,t,n,r,s){i.clearRect(0,0,e,t);let a=n.piece.woven.rows,o=a.length,l=e/2,c=t/2+6,h=Math.min(e,t)/2-30,u=v=>o===1?h*.5:h*(.16+.84*v/(o-1)),d=o>1?u(1)-u(0):h*.3,p=(v,m)=>{let g=parseInt(v.slice(1),16),_=g>>16,y=g>>8&255,x=g&255;return _=Math.round(_*m),y=Math.round(y*m),x=Math.round(x*m),`rgb(${Math.min(255,_)},${Math.min(255,y)},${Math.min(255,x)})`};i.setLineDash([3,4]),i.strokeStyle="rgba(142,127,117,.35)",i.lineWidth=1;for(let v=r+1;v<o;v++)i.beginPath(),i.arc(l,c,u(v),0,Math.PI*2),i.stroke();i.setLineDash([]);let f=v=>v*Math.PI*2-Math.PI/2;i.strokeStyle="rgba(110,154,124,.22)",i.lineWidth=1;for(let v=0;v<r;v++)i.beginPath(),i.arc(l,c,u(v),0,Math.PI*2),i.stroke();for(let v=0;v<=r;v++){let m=a[v],g=u(v),_=m.count,y=v===r,x=Math.min(d*.86,2*Math.PI*g/_*.78),b=Math.min(d*.86,x*1.25),M=y&&s!=null?s:_,I=new Set(m.instr&&m.instr.inc?m.instr.inc:[]);for(let R=0;R<M;R++){let U=m.beads[R],N=f(U.u),z=l+Math.cos(N)*g,k=c+Math.sin(N)*g,X=hn(E.cur,n.piece,v,R);i.save(),i.translate(z,k),i.rotate(N),i.globalAlpha=y?1:.82;let P=b,$=x,V=Math.min(P,$)*.35;i.beginPath(),i.roundRect?i.roundRect(-P/2,-$/2,P,$,V):i.rect(-P/2,-$/2,P,$),i.fillStyle=X,i.fill(),i.lineWidth=y?1.4:1,i.strokeStyle=y&&I.has(U.gap)?"#d6795a":p(X,.68),i.stroke(),i.fillStyle="rgba(255,255,255,.45)",i.beginPath(),i.ellipse(-P*.15,-$*.18,P*.18,$*.12,0,0,Math.PI*2),i.fill(),i.restore()}if(y){i.strokeStyle="#2f8f83",i.lineWidth=1.6,i.beginPath();let R=g+Math.min(d*.62,12);for(let k=0;k<M;k++){let X=f(m.beads[k].u),P=l+Math.cos(X)*R,$=c+Math.sin(X)*R;k?i.lineTo(P,$):i.moveTo(P,$)}M===_&&_>1&&i.closePath(),i.stroke();let U=f(m.beads[0].u),N=l+Math.cos(U)*R,z=c+Math.sin(U)*R;if(i.fillStyle="#2f8f83",i.beginPath(),i.arc(N,z,4.5,0,Math.PI*2),i.fill(),i.font="800 11px ui-rounded,-apple-system,system-ui,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#2f8f83",i.fillText("1",l+Math.cos(U)*(R+11),c+Math.sin(U)*(R+11)),M>1){let k=f(m.beads[Math.min(M-1,1)].u),X=l+Math.cos(k)*R,P=c+Math.sin(k)*R,$=Math.atan2(P-z,X-N);i.beginPath(),i.moveTo(X+Math.cos($)*5,P+Math.sin($)*5),i.lineTo(X+Math.cos($+2.5)*6,P+Math.sin($+2.5)*6),i.lineTo(X+Math.cos($-2.5)*6,P+Math.sin($-2.5)*6),i.closePath(),i.fill()}}}}function Ft(i=!0){E.timer&&(E.timer.stop?E.timer.stop():clearInterval(E.timer),E.timer=null,E.guide.limit!=null&&(E.guide.limit=null),i&&E.tab==="guide"&&an())}function Lc(){if(E.timer){Ft();return}if(E.settings.hands!==!1&&E.guide.view==="3d"){Cg();return}let i=ei(),e=i.piece.woven.rows;if(E.guide.play==="bead"){let t=e[E.guide.row].count;E.guide.limit=0,E.timer=setInterval(()=>{if(E.guide.limit++,E.guide.limit>=t){clearInterval(E.timer),E.timer=null,E.guide.limit=null,an();return}on(!0)},Math.max(110,Math.min(240,3200/t))),gr(),on(!0)}else{let t=E.guide.row;E.guide.row=0,E.guide.limit=null,an(),E.timer=setInterval(()=>{if(E.guide.row>=Math.max(t,1)||E.guide.row>=e.length-1){clearInterval(E.timer),E.timer=null,an();return}E.guide.row++,Kn(),on(!0);let n=Ge("#rowRange");n&&(n.value=E.guide.row+1);let r=Ge("#panel .rnum");r&&(r.textContent=E.guide.row+1+" / "+e.length)},420),t===0&&(E.guide.row=0),gr()}}var Va={15:{mm:1.5,perG:250,label:"15/0"},11:{mm:2,perG:110,label:"11/0"},8:{mm:3,perG:38,label:"8/0"}};function md(){let i=no(E.cur,E.model),e=Va[E.settings.beadSize]||Va[11],t=E.model,n=i.reduce((a,[,o])=>a+o,0),r=(t.size[1]+1)*e.mm/10,s=(t.size[0]+1)*e.mm/10;return{L:i,bs:e,tot:n,hcm:r,wcm:s}}var Dc=i=>i.toLocaleString(E.settings.lang==="de"?"de-DE":"en-GB",{maximumFractionDigits:1,minimumFractionDigits:1});function gd(){let{L:i,bs:e,tot:t,hcm:n,wcm:r}=md(),s=us(),a=hs();Ge("#panel").innerHTML=`<div class="card"><div class="stats"><div class="stat"><b>${t}</b><span>${H("total")}</span></div><div class="stat"><b>${i.length}</b><span>${H("colors")}</span></div><div class="stat"><b>${Dc(n)}</b><span>${H("size")} (cm)</span></div></div>
    <div class="h" style="margin-top:14px">${H("beadSize")}</div><div class="seg full">${Object.entries(Va).map(([o,l])=>`<button class="${E.settings.beadSize===o?"on":""}" data-act="bsize" data-k="${o}">${l.label} \xB7 ${String(l.mm).replace(".",E.settings.lang==="de"?",":".")} mm</button>`).join("")}</div></div>
  <div class="card"><div class="h">${H("shopping")}</div><table class="tbl">${i.map(([o,l])=>{let[c,h]=kc(o),u=Math.ceil(l*1.1);return`<tr><td style="width:34px"><span class="letter">${s[o]}</span></td><td style="width:34px"><span class="sw small" style="background:${o};display:block"></span></td><td><b>${xt(c)}</b><div class="m">${h} \xB7 ${H("extra")}: ${u}</div></td><td class="n">${l}<div class="m">\u2248 ${Math.max(1,Math.ceil(u/e.perG))} ${H("grams")}</div></td></tr>`}).join("")}</table></div>
  <div class="card"><div class="h">${H("pieceList")}</div><table class="tbl">${a.map(o=>{let l=o.piece.woven.rows.reduce((c,h)=>c+h.count,0);return`<tr><td><b>${xt(as(o))}</b><div class="m">${H("rowsN",{n:o.piece.woven.rows.length})}</div></td><td class="n">${l*o.times}</td></tr>`}).join("")}</table></div>
  <button class="btn" data-act="share">${tt.share}${H("share")}</button>`}async function fg(){let{L:i,bs:e,tot:t,hcm:n,wcm:r}=md(),s=us(),a=`Bead Burrow \u2013 ${E.cur.name}
${t} ${H("beads")} \xB7 ${e.label} \xB7 \u2248 ${Dc(n)} \xD7 ${Dc(r)} cm

`+i.map(([o,l])=>{let[c,h]=kc(o);return`${s[o]}  ${c} (${h}): ${l}  (${H("extra")}: ${Math.ceil(l*1.1)})`}).join(`
`);if(window.BBAndroid)try{if(window.BBAndroid.shareText(a))return}catch{}try{if(navigator.share){await navigator.share({title:"Bead Burrow",text:a});return}}catch(o){if(o&&o.name==="AbortError")return}try{await navigator.clipboard.writeText(a),Wt(H("copied"))}catch{Wt(H("copied"))}}function os(){let i=E.settings;Qn(`<h2>${H("settings")}</h2><div class="card"><div class="h">${H("language")}</div><div class="seg full"><button class="${i.lang==="de"?"on":""}" data-lang="de">Deutsch</button><button class="${i.lang==="en"?"on":""}" data-lang="en">English</button></div>
    <div class="h" style="margin-top:14px">${H("beadSize")}</div><div class="seg full">${Object.entries(Va).map(([e,t])=>`<button class="${i.beadSize===e?"on":""}" data-bs="${e}">${t.label}</button>`).join("")}</div></div>
    ${yg()}
    <div class="stack"><button class="btn danger" id="delAll">${H("deleteAll")}</button></div>
    <p class="studio" style="margin-top:16px">${H("about")}</p>`,e=>{e.querySelectorAll("[data-lang]").forEach(t=>t.onclick=()=>{i.lang=t.dataset.lang,lt.set("bb.settings",i),document.documentElement.lang=i.lang,ld(),os()}),e.querySelectorAll("[data-bs]").forEach(t=>t.onclick=()=>{i.beadSize=t.dataset.bs,lt.set("bb.settings",i),ld(),os()}),_g(e),e.querySelector("#delAll").onclick=()=>Nc(H("deleteAllQ"),H("del"),()=>{E.designs.forEach(t=>lt.del("bb.thumb."+t.id)),E.designs=[],rs(),E.cur=null,Wa("library")})})}function ld(){!Ge("#editor").classList.contains("hidden")&&E.cur?(vn(),E.tab==="guide"&&on(!0)):mr()}function mg(i){let e=E.designs.find(t=>t.id===i);e&&Qn(`<h2>${xt(e.name)}</h2><div class="stack"><input type="text" id="nm" value="${xt(e.name)}" maxlength="40" aria-label="${H("name")}"><button class="btn" id="mSave">${H("rename")}</button><button class="btn light" id="mOpen">${H("open")}</button><button class="btn light" id="mDup">${H("duplicate")}</button><button class="btn danger" id="mDel">${H("del")}</button></div>`,t=>{t.querySelector("#mSave").onclick=()=>{let n=t.querySelector("#nm").value.trim();n&&(e.name=n,rs()),gn(),mr()},t.querySelector("#mOpen").onclick=()=>{gn(),Ha(e)},t.querySelector("#mDup").onclick=()=>{let n=JSON.parse(JSON.stringify(e));n.id="d"+Date.now().toString(36),n.name=Fc(H("copyOf",{n:e.name})),n.updated=Date.now(),E.designs.unshift(n),rs();let r=lt.get("bb.thumb."+e.id,null);r&&lt.set("bb.thumb."+n.id,r),gn(),mr()},t.querySelector("#mDel").onclick=()=>vd(i)})}function vd(i){let e=E.designs.find(t=>t.id===i);e&&Nc(H("delQ",{n:e.name}),H("del"),()=>{E.designs=E.designs.filter(t=>t.id!==i),lt.del("bb.thumb."+i),rs(),mr(),Wt(H("deleted"))},!0,H("delSub"))}function gg(){let i=E.cur;Qn(`<h2>${H("rename")}</h2><div class="stack"><input type="text" id="nm" value="${xt(i.name)}" maxlength="40"><button class="btn" id="ok">${H("save")}</button></div>`,e=>{let t=e.querySelector("#nm");setTimeout(()=>t.focus(),200),e.querySelector("#ok").onclick=()=>{let n=t.value.trim();n&&(i.name=n,Xt(!1),vn()),gn()}})}document.addEventListener("click",i=>{let e=i.target.closest("[data-act]");if(!e)return;let t=e.dataset.act;if(t==="more"||t==="dmenu"){i.stopPropagation(),mg(e.dataset.id);return}switch(t){case"settings":os();break;case"new":{let n=e.dataset.fig;Ha(Mr(n,Fc(H("fig_"+n))));break}case"animal":{og(e.dataset.f);break}case"ddel":{vd(e.dataset.id);break}case"open":{let n=E.designs.find(r=>r.id===e.dataset.id);n&&Ha(n);break}case"tab":{Ft(!1);let n=E.tab;E.tab=e.dataset.tab,xe.zoom=1,E.tab==="guide"?(E.guide.limit=null,xe.yaw=xe.tYaw=-.25,xe.pitch=xe.tPitch=.45,vn(),on()):(n==="guide"&&(xe.yaw=xe.tYaw=-.3,xe.pitch=xe.tPitch=.14),vn(),fr(E.cur,E.model)),Ge("#panel").scrollTop=0;break}case"view":xe.view(e.dataset.v);break;case"undo":ug();break;case"reset":Nc(H("resetQ"),H("resetYes"),()=>{ls();let n=Mr(E.cur.figure);Object.assign(E.cur,{body:n.body,color:n.color,parts:n.parts,pieceColors:{},paint:n.paint}),E.focus=null,cs(),xe.resetView(),Xt(),vn()});break;case"body":lg(e.dataset.b);break;case"focus":E.focus=e.dataset.g||null,Bc(),Ti();break;case"color":E.color=e.dataset.c,Ti();break;case"tapmode":E.tapMode=e.dataset.m,Ti();break;case"sym":E.sym=!E.sym,Ti();break;case"gpiece":Ft(!1),E.guide.gi=+e.dataset.i,E.guide.row=0,E.guide.limit=null,an();break;case"rowprev":Ft(!1),E.guide.row=Math.max(0,E.guide.row-1),E.guide.limit=null,an();break;case"rownext":{Ft(!1);let n=ei().piece.woven.rows.length;E.guide.row<n-1?E.guide.row++:E.guide.gi<hs().length-1&&(E.guide.gi++,E.guide.row=0),E.guide.limit=null,an();break}case"pmode":Ft(!1),E.guide.play=e.dataset.m,gr();break;case"play":Lc();break;case"hands":{let n=!!E.timer;Ft(!1),E.settings.hands=E.settings.hands===!1,lt.set("bb.settings",E.settings),an(),n&&Lc();break}case"tech":Pg(e.dataset.k);break;case"start3d":{Ft(!1),E.guide.row=0,E.guide.limit=null,E.guide.view="3d",E.guide.play="bead",E.settings.hands===!1&&(E.settings.hands=!0,lt.set("bb.settings",E.settings)),Kn(),an(),Lc();break}case"gview":Ft(!1),E.guide.view=e.dataset.v,Kn(),on();break;case"stuff":E.guide.stuffing=!E.guide.stuffing,Kn(),on(!0);break;case"bsize":E.settings.beadSize=e.dataset.k,lt.set("bb.settings",E.settings),gd();break;case"share":fg();break;case"photo":xg();break;case"video":Ft(!1),Tg();break}});Ge("#btnBack").onclick=()=>{E.cur&&Xt(!1),Wa("library")};Ge("#btnSettings2").onclick=os;Ge("#dName").onclick=gg;window.addEventListener("resize",()=>{E.tab==="guide"&&E.guide.view==="2d"&&E.cur&&on()});document.documentElement.lang=E.settings.lang;mr();!window.BBAndroid&&"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));window.__bbReady=!0;window.__bbBeadAt=(i,e)=>{let t=E.model.pieces[0],n=ms(E.cur.body,i,e),r=null,s=1e9;return t.world.forEach(a=>a.forEach(o=>{let l=(o.p[0]-n[0])**2+(o.p[1]-n[1])**2+(o.p[2]-n[2])**2;l<s&&(s=l,r=o)})),xe.screenOf(r.p)};function vg(i){if(window.BBAndroid&&window.BBAndroid.openUrl){window.BBAndroid.openUrl(i);return}window.open(i,"_blank","noopener")}document.addEventListener("click",i=>{let e=i.target.closest("[data-ext]");e&&(i.preventDefault(),vg(e.dataset.ext))});window.__back=()=>Ge("#sheet").classList.contains("hidden")?Ge("#editor").classList.contains("hidden")?!1:(E.cur&&Xt(!1),Wa("library"),!0):(Be.recording||gn(),!0);var pe={canvas:null,colors:[],spec:null,status:"",busy:!1,figure:"chick",preview:null},zc=i=>lt.get("bb.key."+i,"");function yg(){let i=E.settings.vision||"ovh",e=ns[i];return`<div class="card"><div class="h">${H("vision")}</div><div class="seg full">${["ovh","gemini","openrouter","off"].map(t=>`<button class="${i===t?"on":""}" data-vis="${t}">${t==="off"?H("vOff"):ns[t].label.replace(" (EU)","")}</button>`).join("")}</div>
    ${i==="ovh"?`<p class="note-s">${H("ovhHint")}</p>`:""}
    ${e&&e.key?`<div class="field" style="margin-top:12px"><label>${H("apiKey")} \xB7 ${e.label}</label><input type="password" id="apiKey" autocomplete="off" autocapitalize="off" spellcheck="false" value="${xt(zc(i))}" placeholder="\u2026"></div>
      <p class="note-s">${H("keyHint",{h:e.host})} <a href="#" data-ext="${e.keyUrl}">${H("getKey")}</a></p>`:""}</div>`}function _g(i){i.querySelectorAll("[data-vis]").forEach(t=>t.onclick=()=>{E.settings.vision=t.dataset.vis,lt.set("bb.settings",E.settings),os()});let e=i.querySelector("#apiKey");e&&(e.onchange=()=>{lt.set("bb.key."+E.settings.vision,e.value.trim()),Wt(H("keySaved"))})}function xg(){Object.assign(pe,{canvas:null,colors:[],spec:null,status:"",busy:!1,figure:"dog",preview:null,roles:{},edited:{},editRole:null}),Ei()}function yd(){let i=Ac(pe.figure,pe.colors).colors,e=pe.spec&&pe.spec.figure===pe.figure||pe.spec?pe.spec.colors:null,t={};for(let n of Ba)t[n]=e&&e[n]!==void 0&&(e[n]||n==="belly")?e[n]:i[n]||null;t.body||(t.body=Ne.butter),!["chick","owl"].includes(pe.figure)&&t.beak&&es(t.beak)&&pe.edited.beak===void 0&&(t.beak=e&&e.face||t.belly||i.beak||t.body),(!t.eyes||t.eyes===t.body)&&(t.eyes=es(t.body)?Ne.snow:Ne.ink);for(let n of Object.keys(pe.edited))t[n]=pe.edited[n];return pe.roles=t,t}function bg(){let i=yd(),e=[...new Set(pe.colors.map(t=>t.bead))];return`<div class="card roles" style="margin-top:12px"><div class="h">${H("fixColors")}</div>
    ${Ba.map(t=>`<div class="role"><span>${H("role_"+t)}</span><button class="sw small ${i[t]?"":"none"} ${pe.editRole===t?"on":""}" style="${i[t]?"background:"+i[t]:""}" data-role="${t}" aria-label="${H("role_"+t)}">${i[t]?"":"\u2013"}</button>${pe.edited[t]!==void 0?`<small>${H("changed")}</small>`:""}</div>
      ${pe.editRole===t?`<div class="rolepick">${e.map(n=>`<button class="sw small" style="background:${n}" data-rc="${n}" aria-label="${n}"></button>`).join("")}<i></i>${Jt.map(n=>`<button class="sw small" style="background:${n[1]}" data-rc="${n[1]}" aria-label="${n[2]}"></button>`).join("")}${t!=="body"&&t!=="eyes"?'<button class="sw small none" data-rc="" aria-label="none">\u2013</button>':""}</div>`:""}`).join("")}
  </div>`}function Ei(){let i=E.settings.vision||"ovh",e=ns[i],t=!e||!e.key||!!zc(i),n=s=>H("fig_"+s),r="";pe.canvas&&(i==="off"?r=`<p class="note-s">${H("aiOff")}</p>`:t?r=`<button class="btn" id="aiGo" ${pe.busy?'disabled style="opacity:.6"':""}>${pe.busy?'<span class="spin"></span>'+H("aiBusy"):H("aiDetect")}</button><p class="note-s">${H("aiSends",{h:e.label})}</p>`:r=`<p class="note-s">${H("aiNoKey",{h:e.label})}</p><button class="btn light" data-act="settings">${tt.gear}${H("settings")}</button>`),Qn(`<h2>${H("fromPhoto")}</h2>
    <div class="grid2"><label class="btn light pick">${tt.camera}${H("camera")}<input type="file" accept="image/*" capture="environment" id="phCam"></label><label class="btn light pick">${tt.image}${H("gallery")}<input type="file" accept="image/*" id="phGal"></label></div>
    ${pe.canvas?`<div class="card" style="margin-top:12px"><div class="photo-row"><img class="photo-prev" src="${pe.preview}" alt=""><div style="flex:1;min-width:0"><div class="h">${H("photoColors")}</div>
      <div class="wrap">${pe.colors.map(s=>`<span class="pc"><i style="background:${s.bead}"></i>${xt(kc(s.bead)[0])}</span>`).join("")}</div></div></div></div>
      <div class="stack">${r}</div>
      ${pe.status?`<p class="status ${pe.spec?"ok":""}">${pe.status}</p>`:""}
      <div class="card" style="margin-top:12px"><div class="h">${pe.spec?H("pickFigAI"):H("pickFig")}</div><div class="chips animals">${oi.map(s=>`<button class="chip ${pe.figure===s?"on":""}" data-pf="${s}">${n(s)}</button>`).join("")}</div>
      <p class="note-s">${H("nearest")}</p></div>
      ${bg()}
      <button class="btn" id="phCreate">${H("createFig")}</button>`:""}`,s=>{for(let l of["#phCam","#phGal"])s.querySelector(l).onchange=async c=>{let h=c.target.files&&c.target.files[0];h&&await Mg(h)};s.querySelectorAll("[data-pf]").forEach(l=>l.onclick=()=>{pe.figure=l.dataset.pf,Ei()}),s.querySelectorAll("[data-role]").forEach(l=>l.onclick=()=>{pe.editRole=pe.editRole===l.dataset.role?null:l.dataset.role,Ei()}),s.querySelectorAll("[data-rc]").forEach(l=>l.onclick=()=>{pe.edited[pe.editRole]=l.dataset.rc||null,pe.editRole=null,Ei()});let a=s.querySelector("#aiGo");a&&(a.onclick=Sg);let o=s.querySelector("#phCreate");o&&(o.onclick=wg)})}async function Mg(i){try{pe.canvas=await Zu(i,720),pe.colors=Ju(pe.canvas),pe.spec=null,pe.status="",pe.edited={},pe.editRole=null;let e=document.createElement("canvas"),t=200/Math.max(pe.canvas.width,pe.canvas.height);e.width=Math.round(pe.canvas.width*t),e.height=Math.round(pe.canvas.height*t),e.getContext("2d").drawImage(pe.canvas,0,0,e.width,e.height),pe.preview=e.toDataURL("image/jpeg",.8)}catch{pe.status="Foto?"}Ei()}async function Sg(){if(pe.busy||!pe.canvas)return;pe.busy=!0,pe.status="",Ei();let i=E.settings.vision||"ovh";try{let e=new AbortController,t=setTimeout(()=>e.abort(),45e3),n=await Ku(i,zc(i),pe.canvas,e.signal);clearTimeout(t),pe.spec=n,pe.figure=n.figure,pe.status=H("aiFound",{n:xt((E.settings.lang==="de"?n.name_de:n.name)||n.name||"?"),f:H("fig_"+n.figure)})}catch(e){pe.spec=null,pe.status=H("aiFail",{e:xt(String(e&&e.message||e).slice(0,80))})}pe.busy=!1,Ei()}function wg(){let i;pe.spec?(i={...pe.spec,colors:{...pe.spec.colors}},i.figure!==pe.figure&&(i.figure=pe.figure,i.parts=null,i.body=null)):i=Ac(pe.figure,pe.colors);let e=yd();for(let r of Ba)i.colors[r]=e[r];e.beak&&!i.colors.feet&&pe.figure!=="chick"&&pe.figure!=="owl"&&(i.colors.feet=e.beak),pe.edited.belly!==void 0&&(i.colors.face=null);let t=pe.spec?(E.settings.lang==="de"?pe.spec.name_de:pe.spec.name)||pe.spec.name:"",n=ph(i,Fc(t?t.charAt(0).toUpperCase()+t.slice(1):H("photoFig")));gn(),Ha(n),Wt(H("nearest").split(".")[0])}var Be={hands:!0,intro:!1,view:"both",flow:"bead",speed:"fast",scope:"piece",recording:!1,cancel:!1,result:null,url:null,prog:0};function _d(){let i=hs();return Be.scope==="all"?i:[ei()]}function Ga(){let i=Pc(),e=Ic(_d(),Be.flow,Be.speed,{hands:Be.hands&&Be.view!=="2d",colorsOf:(r,s)=>bn(E.cur,r.piece,s),clip:Be.intro?{ms:7e3}:null}),t=Math.round(e.total/1e3),n=(r,s)=>`<div class="seg full">${s.map(([a,o])=>`<button class="${Be[r]===a?"on":""}" data-vk="${r}" data-vv="${a}">${o}</button>`).join("")}</div>`;if(Be.recording){Qn(`<h2>${H("videoH")}</h2><div class="card"><p class="instr">${H("recording",{p:Math.round(Be.prog*100)})}</p><div class="bar"><i style="width:${Be.prog*100}%"></i></div></div><button class="btn light" id="vCancel">${H("cancel")}</button>`,r=>r.querySelector("#vCancel").onclick=()=>{Be.cancel=!0});return}Qn(`<h2>${H("videoH")}</h2>
    ${i===null?`<p class="status">${H("noVideo")}</p>`:""}
    ${Be.url?`<video class="vprev" src="${Be.url}" controls playsinline loop></video><p class="note-s">${H("ready",{s:Math.round(Be.result.seconds)})} \xB7 ${Be.result.ext.toUpperCase()} \xB7 ${(Be.result.blob.size/1048576).toFixed(1)} MB</p>
      <div class="grid2" style="margin-bottom:12px"><button class="btn" id="vShare">${tt.share}${H("shareVideo")}</button><button class="btn light" id="vSave">${tt.save}${H("saveVideo")}</button></div>`:""}
    <div class="card"><div class="h">${H("vView")}</div>${n("view",[["3d","3D"],["both","3D + 2D"],["2d","2D"]])}
      <div class="h" style="margin-top:12px">${H("vFlow")}</div>${n("flow",[["bead",H("beadByBead")],["row",H("wholeRow")]])}
      <div class="h" style="margin-top:12px">${H("vSpeed")}</div>${n("speed",[["slow",H("slow")],["normal",H("normal")],["fast",H("fast")]])}
      <div class="h" style="margin-top:12px">${H("vScope")}</div>${n("scope",[["piece",xt(as(ei()))],["all",H("allPieces")]])}
      <div class="h" style="margin-top:12px">${H("hands")}</div>${n("hands",[[!0,H("vOn")],[!1,H("vOff")]])}
      <p class="note-s">${H("length",{s:t})}${t>90?" \xB7 "+H("tooLong"):""}</p></div>
    <button class="btn" id="vGo" ${i===null?'disabled style="opacity:.5"':""}>${tt.film}${H("makeVideo")}</button>`,r=>{r.querySelectorAll("[data-vk]").forEach(l=>l.onclick=()=>{let c=l.dataset.vv;Be[l.dataset.vk]=c==="true"?!0:c==="false"?!1:c,Ga()});let s=r.querySelector("#vGo");s&&i!==null&&(s.onclick=Eg);let a=r.querySelector("#vShare");a&&(a.onclick=()=>cd("share"));let o=r.querySelector("#vSave");o&&(o.onclick=()=>cd("save"))})}function Tg(){Ga()}async function Eg(){Be.url&&(URL.revokeObjectURL(Be.url),Be.url=null,Be.result=null),Be.recording=!0,Be.cancel=!1,Be.prog=0,Ga();let i=E.cur,e=us(),t=s=>s.replace(/<span class="note">/g," ").replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/\s+/g," ").trim(),n=0,r=null;Be.intro;try{let s=await rd({viewer:xe,list:_d(),mode:Be.flow,speed:Be.speed,view:Be.view,title:i.name,subtitle:`${H("fig_"+i.figure)} \xB7 ${io(E.model)} ${H("beads")}`,labels:{row:H("rowShort"),beads:H("beads"),made:H("madeWith"),intro:H("introV")},pieceName:as,instrText:(a,o)=>t(dd(a,o)),seq:(a,o)=>{let l=bn(i,a.piece,o),c=[];return l.forEach(h=>{c.length&&c[c.length-1][0]===h?c[c.length-1][2]++:c.push([h,e[h],1])}),c},showFull:()=>{E.focus=null,fr(i,E.model)},showRow:(a,o,l)=>xd(a,o,l,!1),hands:Be.hands?Hc():null,colorsOf:(a,o)=>bn(i,a.piece,o),clip:r,drawDiagram:(a,o,l,c,h,u)=>fd(a,o,l,c,h,u),onProgress:a=>{if(Be.prog=a,a-n>.02){n=a;let o=document.querySelector("#sheetCard .bar i"),l=document.querySelector("#sheetCard .instr");o&&(o.style.width=a*100+"%"),l&&(l.textContent=H("recording",{p:Math.round(a*100)}))}},cancelled:()=>Be.cancel});Be.result=s,s&&(Be.url=URL.createObjectURL(s.blob))}catch(s){Wt(H("noVideo")),console.error(s)}Be.recording=!1,E.tab==="guide"?on():fr(E.cur,E.model),Ga()}function Ag(i,e=393216){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let s=String(r.result).split(",")[1]||"",a=[];for(let o=0;o<s.length;o+=e)a.push(s.slice(o,o+e));t(a)},r.onerror=n,r.readAsDataURL(i)})}async function cd(i){let e=Be.result;if(!e)return;let t=`BeadBurrow-${(E.cur.name||"figur").replace(/[^\w\-äöüÄÖÜß]+/g,"_")}.${e.ext}`;if(window.BBAndroid&&window.BBAndroid.fileBegin){try{window.BBAndroid.fileBegin(t,e.type);for(let a of await Ag(e.blob))window.BBAndroid.fileChunk(a);let s=window.BBAndroid.fileEnd(i);i==="save"&&Wt(s==="ok"?H("savedDl"):"Fehler")}catch{Wt("Fehler")}return}let n=new File([e.blob],t,{type:e.type});if(i==="share"&&navigator.canShare&&navigator.canShare({files:[n]}))try{await navigator.share({files:[n],title:"Bead Burrow"});return}catch(s){if(s&&s.name==="AbortError")return}let r=document.createElement("a");r.href=Be.url,r.download=t,document.body.appendChild(r),r.click(),r.remove(),Wt(H("videoSaved"))}window.__bbVS=Be;window.__bbPS=pe;var pr=null;function Hc(){return pr||(pr=new ka(xe)),pr}function xd(i,e,t,n){let r=i.piece,s=r.woven.rows.flatMap(f=>f.beads.map(v=>({p:v.p}))),a=Oc([{beads:s}]),o=i.piece.woven.rows[e].beads,l=o.reduce((f,v)=>f+v.p[1],0)/o.length,c=Math.max(...o.map(f=>Math.hypot(f.p[0]-a.c[0],f.p[2]-a.c[2])))+.5,h=Math.max(a.r,3.6);t&&(h=Math.min(h,Math.max(4.2,c*1.45+1.8)),a.c=[a.c[0]+h*.18,l-h*.12,a.c[2]]),xe.show([{id:r.id,beads:pd(i,e,null)}],{center:a.c,radius:h,floorY:a.minY,shadow:r.id==="body"}),xe.setGhost(()=>!1);let u=r.woven.rows[e];if(n&&r.id==="body"){let f=Zt[E.cur.body],v=u.s,m=[];for(let g=0;g<=24;g++){let _=v*g/24;m.push([Math.max(.01,f.r(_)-.55),f.H*_])}m.push([.001,f.H*v]),xe.setStuffing(m,!f.open,void 0,f.flat||1)}else xe.setStuffing(null,!1);if(!t){let f=u.beads.map(v=>[v.p[0]+v.n[0]*.6,v.p[1]+v.n[1]*.6,v.p[2]+v.n[2]*.6]);f.push(f[0]),xe.addLine(f)}let d=0;for(let f=0;f<e;f++)d+=r.woven.rows[f].count;t&&Hc().setRow(u.beads,bn(E.cur,r,e),{c:a.c,r:h,minY:a.minY,ringR:c,rowY:l-a.c[1],cx:-h*.18},e>0?r.woven.rows[e-1].beads[r.woven.rows[e-1].beads.length-1]:null);let p=f=>{let v=u.beads[Math.max(0,Math.min(u.beads.length-1,f))].p,m=v[0]-a.c[0],g=v[2]-a.c[2];return Math.hypot(m,g)<.3?xe.yaw:.32-Math.atan2(m,g)};return{id:r.id,base:d,n:u.count,yawFor:p}}function Cg(){let i=ei(),e=i.piece.woven.rows,t=wi[E.settings.handSpeed||"normal"],n=E.guide.play,r=E.guide.row,s=n==="bead"?[r]:Array.from({length:Math.min(e.length,Math.max(r,1)+1)},(y,x)=>x),a=Hc(),o=-1,l=null,c=null,h=null,u=0,d=0,p=0,f=!1;xe.margin=1.6,xe._fit(),xe.pitch=xe.tPitch=.36;let v=()=>{let y=Ge("#rowRange");y&&(y.value=E.guide.row+1);let x=Ge("#panel .rnum");x&&(x.textContent=E.guide.row+1+" / "+e.length)},m=y=>{o=y;let x=s[y];if(E.guide.row=x,E.guide.limit=null,Kn(),v(),l=xd(i,x,!0,E.guide.stuffing),n==="bead"){c=za(bn(E.cur,i.piece,x),t),h=[];let b=0;c.forEach(M=>{h.push(b),b+=M}),u=b}else u=t.row;d=performance.now()},g=()=>{E.timer&&E.timer.stop(),E.timer=null,an()},_=()=>{if(f)return;let y=performance.now()-d,x=l.n,b,M,I;if(n==="bead"){for(b=0;b<x-1&&y>=h[b+1];)b++;M=Math.min(1,(y-h[b])/c[b]),I=y>=u?x:b+(M>=.82?1:0)}else M=Math.min(1,y/u),I=Math.min(x,Math.floor(M*x+(M>=1?1:0))),b=Math.min(x-1,I);xe.setCount(l.id,l.base+I);let R=l.yawFor(b)-xe.yaw;if(R=((R+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,xe.yaw=xe.tYaw=xe.yaw+R*.12,a.pose(b,y>=u?1:M,I,n),window.__bbHandState={row:E.guide.row,j:b,ph:M,placed:I,n:x},y>=u+(n==="bead"?450:200))if(o<s.length-1)m(o+1);else{g();return}p=requestAnimationFrame(_)};E.timer={stop(){f=!0,cancelAnimationFrame(p),a.hide(),xe.margin=1.14,xe._fit()}},m(0),gr(),_()}function bd(i,e){let t=i.piece.woven.rows,n=t.length,r=[],s=i.piece.id==="body",a=l=>t.findIndex(c=>c.instr&&c.instr[l]&&c.instr[l].length);e===0&&r.push("start"),e>0&&a("inc")===e&&r.push("increase"),e>0&&a("skip")===e&&r.push("skip");let o=!i.piece.woven.closedEnd;return s&&!o&&n>5&&e===n-3&&r.push("stuffing"),e===n-1&&n>1&&!(s&&o)&&r.push(s?"closing":"sewing"),r}var Uc={};async function Rg(i){if(Uc[i])return Uc[i];let e=await fetch("clips/"+i+".mp4");if(!e.ok)throw new Error("clip");return Uc[i]=URL.createObjectURL(await e.blob())}async function Pg(i){Ft(!1),Qn(`<h2>${H("tech_"+i)}</h2><div class="ex-banner"><b>${H("techExample")}</b><span>${H("techNote")}</span></div><div class="techv"><div class="spin dark"></div></div><button class="btn light" id="tClose">${H("close")}</button>`,e=>e.querySelector("#tClose").onclick=gn);try{let e=await Rg(i),t=document.querySelector("#sheetCard .techv");t&&(t.innerHTML=`<video src="${e}" autoplay muted loop playsinline></video><span class="techtag">${H("techExample")}</span>`)}catch{let t=document.querySelector("#sheetCard .techv");t&&(t.innerHTML=`<p class="note-s">${H("techOffline")}</p>`)}}window.__bbHands=()=>pr;window.__bbTech=bd;
