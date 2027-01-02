var tx=Object.create;var Np=Object.defineProperty;var ex=Object.getOwnPropertyDescriptor;var nx=Object.getOwnPropertyNames;var ix=Object.getPrototypeOf,sx=Object.prototype.hasOwnProperty;var Fp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var rx=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of nx(t))!sx.call(i,s)&&s!==e&&Np(i,s,{get:()=>t[s],enumerable:!(n=ex(t,s))||n.enumerable});return i};var Up=(i,t,e)=>(e=i!=null?tx(ix(i)):{},rx(t||!i||!i.__esModule?Np(e,"default",{value:i,enumerable:!0}):e,i));var Ym=Fp((Xm,ah)=>{(function(i,t){typeof ah=="object"&&ah.exports?ah.exports=t():i.ADO_LIGHTING=t()})(typeof globalThis<"u"?globalThis:Xm,function(){"use strict";var i=["truss","mh","up","back","boom","follow","cageCone"],t={standby:{lv:[0,0,0,.1,0,0,.22],preset:"standby",spread:.9,gobo:0,spin:0,speed:.15,color:"primary",laser:0,blind:0,phaser:0,prism:0,bar:0},idle:{lv:[.34,.42,.2,.6,.2,.15,.42],preset:"xcross",spread:.85,gobo:.3,spin:.2,speed:.5,color:"whiteAccent",laser:.5,blind:0,phaser:.35,prism:.25,bar:2},intro:{lv:[.42,.56,.32,.86,.24,.12,.54],preset:"apex",spread:.66,gobo:.28,spin:.22,speed:.44,color:"whiteAccent",laser:.36,blind:0,phaser:.48,prism:.15,bar:2},calm:{lv:[.3,0,0,.55,.04,0,.44],preset:"wave",spread:1.3,gobo:.5,spin:.1,speed:.28,color:"primary",laser:0,blind:0,phaser:0,prism:0,bar:0},lyric:{lv:[.54,.22,.08,.78,.18,.14,.52],preset:"curtain",spread:.88,gobo:.24,spin:.2,speed:.42,color:"whiteAccent",laser:0,blind:0,phaser:.34,prism:0,bar:1},build:{lv:[.56,.54,.24,.88,.24,.1,.58],preset:"apex",spread:.58,gobo:.22,spin:.45,speed:.64,color:"primary",laser:.18,blind:0,phaser:.76,prism:.22,bar:2},chart:{lv:[.66,.82,.62,.74,.56,.22,.5],preset:"chase",spread:.62,gobo:.2,spin:.65,speed:.84,color:"splitLR",laser:.68,blind:0,phaser:.86,prism:.36,bar:1},gap:{lv:[.42,.8,.42,.72,.58,.24,.46],preset:"xcross",spread:.58,gobo:.35,spin:.72,speed:.74,color:"dual",laser:.78,blind:0,phaser:.65,prism:.78,bar:2},sing:{lv:[.82,.78,.56,.88,.58,.42,.6],preset:"fanout",spread:1,gobo:.32,spin:.4,speed:.58,color:"whiteAccent",laser:.55,blind:.52,phaser:.56,prism:.38,bar:2},climax:{lv:[1,1,.9,1,.95,.6,.75],preset:"ballyhoo",spread:.85,gobo:.35,spin:1.2,speed:1.25,color:"dual",laser:1,blind:.72,phaser:.88,prism:.86,bar:3},outro:{lv:[.42,.12,.05,.6,.1,.2,.42],preset:"wave",spread:1.35,gobo:.4,spin:.12,speed:.3,color:"whiteAccent",laser:0,blind:.4,phaser:.2,prism:.15,bar:0},balladLift:{lv:[.55,.1,0,.9,.1,.1,.62],preset:"wave",spread:1.35,gobo:.5,spin:.12,speed:.35,color:"whiteAccent",laser:0,blind:0,phaser:0,prism:0,bar:0}},e=[{lv:[.58,.72,.42,.88,.48,.25,.56],preset:"xcross",spread:.72,gobo:.36,spin:.45,speed:.62,color:"dual",laser:.72,blind:0,phaser:.65,prism:.35,bar:2},{lv:[.78,.72,.52,.92,.52,.4,.62],preset:"fanout",spread:1,gobo:.32,spin:.35,speed:.55,color:"whiteAccent",laser:.52,blind:.52,phaser:.45,prism:.2,bar:2},{lv:[.46,.38,.68,.95,.34,.2,.6],preset:"razor",spread:.44,gobo:.2,spin:.28,speed:.52,color:"primary",laser:.4,blind:0,phaser:.78,prism:.15,bar:1,sparse:.55},{lv:[.64,.82,.48,.84,.62,.32,.54],preset:"lattice",spread:.56,gobo:.32,spin:.78,speed:.76,color:"splitLR",laser:.86,blind:.24,phaser:.82,prism:.82,bar:3}],n={anobando:[{t0:0,cue:"intro",lv:[.68,.56,.48,.94,.22,.12,.58],preset:"apex",spread:.48,gobo:.12,spin:.2,speed:.45,color:"whiteAccent",c1:"#ff1624",c2:"#f0f7ff",laser:.45,laserCol:"#eef6ff",blind:.18,phaser:.5,prism:0,bar:2},{t0:9.5,cue:"blackout",lv:[0,0,0,.08,0,0,.12],preset:"standby",spread:.4,gobo:0,spin:0,speed:.1,color:"primary",c1:"#c8101c",c2:"#f0f7ff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:13.8,cue:"lyric",lv:[.22,.62,.46,.72,.14,.16,.42],preset:"razor",spread:.36,gobo:.08,spin:.18,speed:.58,color:"dual",c1:"#ff1624",c2:"#cbe8ff",laser:0,blind:0,sparse:.78,phaser:.72,prism:0,bar:1},{t0:35.2,cue:"build",lv:[.5,.58,.76,.92,.26,.14,.62],preset:"apex",spread:.46,gobo:.15,spin:.45,speed:.72,color:"dual",c1:"#ff1810",c2:"#ff8c2e",laser:0,blind:.28,phaser:.85,prism:.2,bar:2},{t0:41.5,cue:"blackout",lv:[0,0,0,.06,0,0,.08],preset:"standby",spread:.38,gobo:0,spin:0,speed:.1,color:"primary",c1:"#ff1420",c2:"#f0f7ff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:43.2,cue:"climax",lv:[.84,.92,.74,.98,.82,.32,.66],preset:"lattice",spread:.42,gobo:.18,spin:.65,speed:.92,color:"whiteAccent",c1:"#ff1224",c2:"#f2f8ff",laser:.96,laserCol:"#dceeff",blind:.36,flash:1,strobe:"bar",phaser:.82,prism:.45,bar:2},{t0:57.5,cue:"climax",lv:[.92,.96,.82,1,.88,.36,.72],preset:"lattice",spread:.46,gobo:.22,spin:.85,speed:1.05,color:"dual",c1:"#ff1428",c2:"#ff3ca6",laser:1,laserCol:"#e8f2ff",blind:.56,flash:1,strobe:"bar",phaser:.88,prism:.72,bar:3},{t0:64.8,cue:"gap",lv:[.68,.82,.64,.96,.58,.26,.64],preset:"xcross",spread:.56,gobo:.24,spin:.6,speed:.82,color:"dual",c1:"#ff2414",c2:"#ffbe6b",laser:.62,laserCol:"#ff3b2e",blind:.52,phaser:.65,prism:.55,bar:2},{t0:74.6,cue:"lyric",lv:[.46,.58,.38,.78,.28,.24,.48],preset:"razor",spread:.42,gobo:.14,spin:.28,speed:.62,color:"splitLR",c1:"#ff1428",c2:"#7ec8ff",laser:.18,laserCol:"#b8e2ff",blind:0,sparse:.62,phaser:.64,prism:0,bar:1},{t0:89.5,cue:"build",lv:[.62,.72,.58,.92,.42,.2,.6],preset:"apex",spread:.44,gobo:.15,spin:.5,speed:.78,color:"whiteAccent",c1:"#ff1630",c2:"#ffffff",laser:.35,laserCol:"#ffffff",blind:.32,phaser:.86,prism:.25,bar:2},{t0:94.1,cue:"climax",lv:[.88,.94,.78,.98,.8,.32,.68],preset:"lattice",spread:.44,gobo:.2,spin:.72,speed:.95,color:"whiteAccent",c1:"#1ee848",c2:"#ecfff2",laser:1,laserCol:"#2eff5c",blind:.24,flash:1,strobe:"bar",phaser:.84,prism:.62,bar:2},{t0:113.5,cue:"sing",lv:[.76,.8,.58,.92,.54,.3,.62],preset:"fanout",spread:.62,gobo:.25,spin:.42,speed:.68,color:"whiteAccent",c1:"#f59d2a",c2:"#fff0c8",laser:.58,laserCol:"#ffcf66",blind:.48,phaser:.45,prism:.35,bar:2},{t0:118.5,cue:"gap",lv:[.64,.72,.52,.86,.46,.28,.58],preset:"xcross",spread:.52,gobo:.22,spin:.48,speed:.62,color:"whiteAccent",c1:"#18d4e8",c2:"#cff8ff",laser:.52,laserCol:"#48f0ff",blind:.14,phaser:.52,prism:.4,bar:1},{t0:124.2,cue:"gap",lv:[.26,.64,.42,.7,.32,.72,.45],preset:"razor",spread:.38,gobo:.12,spin:.55,speed:.66,color:"dual",c1:"#d81228",c2:"#ff48a0",laser:.28,laserCol:"#ff5cb0",blind:0,sparse:.55,phaser:.68,prism:.92,bar:1,solo:-1},{t0:130.5,cue:"chart",lv:[.72,.86,.66,.94,.64,.66,.62],preset:"fanout",spread:.5,gobo:.2,spin:.82,speed:.88,color:"whiteAccent",c1:"#ff2e84",c2:"#fff2f8",laser:.68,laserCol:"#ff74b8",blind:.34,flash:1,phaser:.76,prism:.88,bar:2,solo:-1},{t0:136.5,cue:"calm",lv:[.46,.34,.22,.96,.16,.2,.66],preset:"curtain",spread:.66,gobo:.18,spin:.12,speed:.3,color:"whiteAccent",c1:"#7d9fe0",c2:"#eef4ff",laser:0,blind:0,flash:1,phaser:0,prism:0,bar:0},{t0:150.5,cue:"build",lv:[.14,.2,.16,.82,.06,.12,.52],preset:"apex",spread:.42,gobo:.08,spin:.1,speed:.22,color:"whiteAccent",c1:"#a8c0f0",c2:"#ffffff",laser:0,blind:0,phaser:.25,prism:0,bar:4},{t0:154.8,cue:"chart",lv:[.48,.68,.52,.94,.38,.22,.58],preset:"razor",spread:.4,gobo:.1,spin:.45,speed:.72,color:"whiteAccent",c1:"#c8dcff",c2:"#ffffff",laser:.32,laserCol:"#e6f2ff",blind:.2,flash:1,strobe:"beat",sparse:.45,phaser:.8,prism:.25,bar:3},{t0:160.2,cue:"build",lv:[.76,.84,.74,.96,.62,.28,.66],preset:"apex",spread:.46,gobo:.18,spin:.65,speed:.9,color:"whiteAccent",c1:"#ff1424",c2:"#ffffff",laser:.58,laserCol:"#ffd8e0",blind:.48,flash:1,phaser:.9,prism:.5,bar:2},{t0:164.7,cue:"climax",lv:[.96,1,.88,1,.94,.44,.76],preset:"lattice",spread:.44,gobo:.22,spin:.95,speed:1.15,color:"dual",c1:"#ff1224",c2:"#ff3098",laser:1,laserCol:"#dceeff",blind:.68,flash:1,strobe:"bar",phaser:.92,prism:.85,bar:2},{t0:178,cue:"climax",lv:[1,1,.96,1,1,.55,.84],preset:"ballyhoo",spread:.54,gobo:.28,spin:1.25,speed:1.32,color:"whiteAccent",c1:"#ff1c68",c2:"#ffffff",laser:1,laserCol:"#f2f8ff",blind:.92,flash:1,strobe:"half",phaser:1,prism:.95,bar:3},{t0:185.5,cue:"blackout",lv:[.1,.14,.12,.22,.08,0,.2],preset:"standby",spread:.4,gobo:0,spin:.1,speed:.2,color:"primary",c1:"#d0101c",c2:"#ff7040",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:187.2,cue:"outro",lv:[.84,.9,.82,.98,.74,.34,.68],preset:"xcross",spread:.48,gobo:.2,spin:.75,speed:.96,color:"dual",c1:"#ff1418",c2:"#ff8c38",laser:.72,laserCol:"#ff3828",blind:.62,flash:1,strobe:"bar",phaser:.78,prism:.45,bar:2},{t0:206.2,cue:"blackout",lv:[0,0,0,0,0,0,0],preset:"standby",spread:.4,gobo:0,spin:0,speed:0,color:"primary",c1:"#ff1418",c2:"#ffffff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:0}]};function s(h,m){for(var x=h[0],g=1;g<h.length&&m>=h[g].t0;g++)x=h[g];return x}var r=[{preset:"curtain",spread:.88,phaser:.26,sparse:0},{preset:"razor",spread:.52,phaser:.56,sparse:.5},{preset:"wave",spread:1.02,phaser:.32,sparse:0},{preset:"apex",spread:.68,phaser:.44,sparse:0}],o=.06,a=.55,l=.34,c=function(h,m,x){return h<m?m:h>x?x:h},u=function(h,m){return h<=0?1:1-Math.exp(-m/h)};function f(h,m){var x=m&&m.type||"idle";if(x==="standby")return"standby";if(h&&h.ballad)return x==="sing"||x==="climax"||h.climax?"balladLift":"calm";if(h&&h.climax)return"climax";if(x==="lyric"||x==="calm"||x==="gap"||x==="intro"){var g=m.next&&h?m.next.t0-h.t:1/0,v=h&&h.beatP?8*h.beatP:3;if(x!=="calm"&&g>0&&g<=v&&(m.next.type==="sing"||m.next.type==="climax"))return"build";if(x==="lyric"&&h&&h.cue==="listen")return"calm"}return t[x]?x:"idle"}function d(h){var m=!!(h&&h.reduce),x={cue:"standby",preset:"standby",colorMode:"primary",truss:0,mh:0,up:0,back:0,boom:0,follow:0,cageCone:0,pod:0,beamSpread:1,goboDepth:0,goboSpin:0,spinPhase:0,sweep:0,chase:0,sparse:0,phaser:0,prism:0,barMode:0,solo:0,blinderThermal:0,strobe:0,laserGain:0,blackout:0,energy:0,c1:null,c2:null,laserCol:null},g=i.map(function(){return 0}),v=0,b=0,T=null,M=-99,S=null,p=null,y=0,_=0,R=null,A=null;function I(){for(var k=0;k<g.length;k++)g[k]=0,x[i[k]]=0;x.cue="standby",x.preset="standby",x.colorMode="primary",x.pod=x.blinderThermal=x.strobe=x.laserGain=x.blackout=x.energy=x.chase=x.sparse=0,x.phaser=x.prism=x.barMode=x.solo=0,x.c1=x.c2=x.laserCol=null,T=null,M=-99,S=null,p=null,y=0,_=0,R=null,A=null}function B(k,L,X,H,q){k=k||{},L=L||{type:"idle"},X=X||0,H=c(H||0,0,.1);var vt=k.t||0,et=k.playing===!1,U=L.type!=="standby"&&k.songId&&n[k.songId]?n[k.songId]:null,P=U?s(U,vt):null,ht=P?P.cue:f(k,L),xt=!P&&ht==="idle"&&typeof L.key=="number"?(L.key%e.length+e.length)%e.length:-1,$=P||(xt>=0?e[xt]:t[ht]);S!=null&&(vt<S-.05||vt>S+1.5)&&(vt<S-.05&&(M=-99,R=null),T=null,A=null),S=vt;var K=P?k.songId+"@"+P.t0:L.key!=null?L.key:L.type+"@"+(L.t0||0);K!==p&&(p!=null&&!k.ballad&&(P&&P.flash?_=.42:!P&&L.tr==="flash"&&(_=.9)),p=K,y=0),y+=H,_=Math.max(0,_-H);var Z=!P&&!k.ballad&&ht!=="standby"&&!!(q&&q.active),Et=Z&&!et,ot=0,Bt=0;if(Et&&q.luma!=null&&Number.isFinite(+q.luma)){var Jt=c(+q.luma,0,1);Jt<.024&&!k.climax&&ht!=="climax"&&(ot=1),A!=null&&Jt-A>.24&&!m&&vt-M>=l&&(Bt=1,_=Math.max(_,.36)),A=Jt}else A=null;if(P)x.blackout=!et&&P.blackout?1:0;else{var Vt=L.next&&L.next.tr==="flash"?L.next.t0-vt:-1;Vt>0&&k.toClimax>0&&(Vt=Math.min(Vt,k.toClimax));var Nt=!et&&!k.ballad&&!k.climax&&Vt>0&&Vt<=c(k.beatP||.35,.25,.6);x.blackout=Nt||ot?1:0}for(var le=0,Ot=ht==="climax"||_>0||P&&P.flash||Bt>0,Xt=0;Xt<i.length;Xt++){var Kt=$.lv[Xt];g[Xt]+=(Kt-g[Xt])*u(Kt>g[Xt]?Ot?.05:.22:P?.26:.45,H),Math.abs(g[Xt]-Kt)<.002&&(g[Xt]=Kt),x[i[Xt]]=x.blackout?0:g[Xt],le+=x[i[Xt]]}x.energy=le/i.length,x.pod=x.blackout?0:c(x.truss*.55+x.mh*.6,0,1);var ue=!P&&ht==="lyric"&&typeof L.key=="number"?r[(L.key%r.length+r.length)%r.length]:null;x.cue=ht,x.colorMode=$.color,x.preset=ue?ue.preset:$.preset,P&&P.c1?(x.c1=P.c1,x.c2=P.c2||null,x.laserCol=P.laserCol||null):Z&&q.vivid&&q.luma!=null&&Number.isFinite(+q.luma)&&+q.luma>.24&&q.c1?(x.c1=q.c1,x.c2=q.c2||null,x.laserCol=$.laser>.2?q.c2||q.c1:null):x.c1=x.c2=x.laserCol=null,x.sparse=ue?ue.sparse:$.sparse?$.sparse:0,x.phaser=m||et||x.blackout?0:ue?ue.phaser:$.phaser||0;var qt=m||x.blackout?0:$.prism||0;x.prism+=(qt-x.prism)*u(.28,H),qt===0&&x.prism<.01&&(x.prism=0),x.solo=P&&P.solo?P.solo:ht==="gap"&&!k.ballad?-1:0,x.barMode=x.blackout?P&&P.bar===0?0:4:$.bar!=null?$.bar:0,x.beamSpread+=((ue?ue.spread:$.spread)-x.beamSpread)*u(P?.18:.35,H),x.goboDepth+=($.gobo-x.goboDepth)*u(.4,H),x.goboSpin=m?0:$.spin,m||(b+=H*$.speed*(et?.4:1),v+=H*$.spin),x.sweep=b,x.spinPhase=v,x.chase=!m&&!et&&(x.preset==="chase"||x.preset==="ballyhoo"||x.preset==="razor")?1:0;var me=!k.ballad&&ht!=="calm"&&ht!=="standby"&&ht!=="blackout",Wt=0;me&&(Wt=$.blind,!P&&ht==="sing"?Wt=c(.5+(k.hit||0)*.13,.45,.65):!P&&ht==="climax"?Wt=y<1.2||k.down&&!m?1:$.blind:!P&&ht==="outro"&&(Wt=$.blind*Math.exp(-y/5)),et&&(Wt*=.4),Wt=Math.max(Wt,_>0?P||Bt?.72:1:0,c(X*1.2,0,1)),x.blackout&&(Wt=0)),x.blinderThermal+=(Wt-x.blinderThermal)*u(Wt>x.blinderThermal?o:a,H),Wt===0&&x.blinderThermal<.004&&(x.blinderThermal=0),x.strobe*=Math.exp(-H/.055),x.strobe<.02&&(x.strobe=0);var de=k.beatP>0,se=null;!m&&!et&&!x.blackout&&me&&((Bt||P&&P.flash&&K!==R)&&vt-M>=l&&(x.strobe=1,M=vt),de&&(P&&P.strobe?P.strobe==="half"?se=Math.floor(k.swing*2):P.strobe==="beat"?se=Math.floor(k.swing):P.strobe==="bar"&&(se=Math.floor(k.swing/4)):P||(ht==="climax"?se=Math.floor(k.swing*2):ht==="chart"&&(se=k.cue==="jump"?Math.floor(k.swing):Math.floor(k.swing/4))))),R=K,se!==null&&T!==null&&se!==T&&vt-M>=l&&(x.strobe=1,M=vt),T=se,(m||!me||x.blackout)&&(x.strobe=0);var Se=!me||x.blackout?0:$.laser;return x.laserGain+=(Se-x.laserGain)*u(Se>x.laserGain?.12:.25,H),Se===0&&(x.laserGain<.01||x.blackout)&&(x.laserGain=0),x}return{step:B,reset:I,state:x}}return{GROUPS:i,CUES:t,SONG_SCRIPTS:n,FLASH_GAP:l,cueName:f,createLighting:d}})});var sg=Fp((ig,lh)=>{(function(i,t){typeof lh=="object"&&lh.exports?lh.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:ig,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},o=function(S){return{m:"vj",vj:S}},a={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:o(4),box:e},intro:{wall:o(1),strip:e,panel:o(4),riser:o(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:o(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:o(4),panel:o(1),riser:r,box:e},chart:{wall:s,strip:o(4),panel:o(2),riser:s,box:o(3)},climax:{wall:n,strip:o(3),panel:o(3),riser:o(3),box:o(3)},gap:{wall:o(0),strip:o(4),panel:o(2),riser:o(4),box:e},outro:{wall:n,strip:e,panel:o(1),riser:o(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(S,p){return(S%p+p)%p},u=function(S){var p=Math.imul((S|0)^2654435769,2246822507);return p^=p>>>13,p=Math.imul(p,3266489909),(p^p>>>16)>>>0};function f(S){if(!S)return"";if(S.listen)return"listen";var p=S.acts&&S.acts.length?S.acts[0]:"";return p==="clap"&&S.call&&String(S.call).indexOf("\u53CD\u62CD")>=0?"offbeat":p}function d(S,p,y){var _=S.lines[p],R=S.lines[p+1];return _.dur!=null?_.t+_.dur:R?Math.min(R.t,_.t+10):Math.min(y,_.t+6)}function h(S){return S.beat?{P:60/S.beat[0],b0:+S.beat[1]||0,bars:!!S.beat[2]}:null}function m(S){return function(p){if(!S)return p;var y=Math.round((p-S.b0)/S.P),_=S.b0+y*S.P;if(S.bars){var R=Math.round((p-S.b0)/(4*S.P))*4,A=S.b0+R*S.P;Math.abs(A-p)<=.75*S.P&&(_=A)}return Math.max(0,_)}}function x(S,p){var y=h(S),_=[];return p=p||1e9,S.lines.forEach(function(R,A){var I=f(R);if(i[I]){var B=d(S,A,p),k=_.length;if(y&&(I==="clap"||I==="offbeat"||I==="jump"||I==="wave"))for(var L=Math.ceil((R.t-y.b0)/y.P-.3),X=Math.floor((B-.05-y.b0)/y.P),H=L;H<=X&&_.length-k<64;H++)I==="offbeat"&&c(H,2)!==1||I==="wave"&&c(H,2)!==0||_.push({t:y.b0+H*y.P,kind:I,len:0,label:"",line:A,first:_.length===k});_.length===k&&_.push({t:R.t,kind:I,len:Math.max(0,Math.min(B-R.t,6)),label:I==="call"?String(R.call||""):"",line:A,first:!0})}}),_.sort(function(R,A){return R.t-A.t})}function g(S,p){p=p||{};var y=S.lines||[],_=y.length,R=h(S),A=m(R),I=_?d(S,_-1,1/0):0,B=p.dur>0?p.dur:_?I+6:60,k=function(It){return R?It*R.P:It*.5},L=R?Math.min(3,Math.max(1.5,k(4))):2,X=R?Math.max(3,k(8)):3.5,H=R?Math.max(6,k(16)):8,q=[];y.forEach(function(It,Ft){var jt=f(It),N=d(S,Ft,B);i[jt]?q.push({t0:Math.max(0,It.t-L),t1:N+.3,type:"chart",pri:3,line:Ft}):q.push({t0:It.t,t1:N,type:jt==="sing"?"sing":jt==="listen"||S.ballad?"calm":"lyric",pri:jt==="sing"?2:1,line:Ft})}),S.climax!=null&&S.climax<B&&q.push({t0:S.climax,t1:Math.min(B,S.climax+Math.max(4,k(8))),type:"climax",pri:4,line:-1});var vt=[0,B];q.forEach(function(It){vt.push(Math.min(B,Math.max(0,It.t0)),Math.min(B,Math.max(0,It.t1)))}),vt.sort(function(It,Ft){return It-Ft});for(var et=_?y[0].t:B,U=[],P=0;P<vt.length-1;P++){var ht=vt[P],xt=vt[P+1];if(!(xt-ht<.001)){var $=(ht+xt)/2,K=null;q.forEach(function(It){$>=It.t0&&$<It.t1&&(!K||It.pri>K.pri||It.pri===K.pri&&It.t0>K.t0)&&(K=It)});var Z=K?K.type:$<et?"intro":$>=I?"outro":"gap";U.push({t0:ht,t1:xt,type:Z,line:K?K.line:-1,starts:K&&K.type!=="chart"&&K.type!=="climax"&&Math.abs(ht-y[K.line].t)<.001?[ht]:[]})}}var Et=Math.max(2.5,k(4)),ot=[];U.forEach(function(It){var Ft=ot[ot.length-1];if(Ft&&Ft.type===It.type){Ft.t1=It.t1,Ft.starts=Ft.starts.concat(It.starts);return}ot.push({t0:It.t0,t1:It.t1,type:It.type,line:It.line,starts:It.starts.slice()})});var Bt=function(It){return It.type==="chart"||It.type==="climax"};for(P=1;P<ot.length-1;P++)!Bt(ot[P])&&ot[P-1].type==="chart"&&ot[P+1].type==="chart"&&ot[P].t1-ot[P].t0<Et&&(ot[P-1].t1=ot[P+1].t1,ot.splice(P,2),P--);var Jt=function(It){return It&&(It.type==="lyric"||It.type==="calm"||It.type==="sing")};for(P=0;P<ot.length;P++){var Vt=ot[P];Vt.type!=="gap"||Vt.t1-Vt.t0>=X||(Jt(ot[P-1])?(ot[P-1].t1=Vt.t1,ot.splice(P,1),P--):Jt(ot[P+1])&&(ot[P+1].t0=Vt.t0,ot.splice(P,1),P--))}for(P=1;P<ot.length;P++)ot[P].type===ot[P-1].type&&ot[P].type!=="climax"&&(ot[P-1].t1=ot[P].t1,ot[P-1].starts=ot[P-1].starts.concat(ot[P].starts),ot.splice(P,1),P--);for(var Nt=0,le=!0;le&&Nt<200;Nt++){for(le=!1,P=0;P<ot.length;P++){var Ot=ot[P];if(!(Bt(Ot)||Ot.t1-Ot.t0>=X||ot.length===1)){var Xt=ot[P-1],Kt=ot[P+1];Xt&&!Bt(Xt)?(Xt.t1=Ot.t1,Xt.starts=Xt.starts.concat(Ot.starts)):Kt&&!Bt(Kt)?(Kt.t0=Ot.t0,Kt.starts=Ot.starts.concat(Kt.starts)):Xt?Xt.t1=Ot.t1:Kt.t0=Ot.t0,ot.splice(P,1),le=!0;break}}for(P=1;P<ot.length;P++)ot[P].type===ot[P-1].type&&ot[P].type!=="climax"&&(ot[P-1].t1=ot[P].t1,ot[P-1].starts=ot[P-1].starts.concat(ot[P].starts),ot.splice(P,1),P--,le=!0)}for(P=1;P<ot.length;P++){var ue=A(ot[P].t0);ue>ot[P-1].t0+.2&&ue<ot[P].t1-.2?(ot[P-1].t1=ue,ot[P].t0=ue):ot[P].t0=ot[P-1].t1}var qt=[];ot.forEach(function(It){if(Bt(It)||It.t1-It.t0<=H){qt.push(me(It,It.t0,It.t1,0));return}for(var Ft=It.starts.map(A).filter(function(ct){return ct>It.t0+X-.001&&ct<It.t1-X+.001}),jt=It.t0,N=0;It.t1-jt>H;){var w=Ft.filter(function(ct){return ct>=jt+X-.001&&ct<=jt+H+.001}),V=w.length?w[w.length-1]:A(jt+H);if(V<=jt+.5||It.t1-V<X*.75)break;qt.push(me(It,jt,V,N++)),jt=V}qt.push(me(It,jt,It.t1,N))});function me(It,Ft,jt,N){return{t0:Ft,t1:jt,type:It.type,line:It.line,part:N}}var Wt=0,de="",se=["pan","push","low"],Se=[t.tunnel,t.lasers,t.eq,t.kaleido];qt.forEach(function(It,Ft){var jt,N,w="",V=(Wt>>1)%2,ct;if(It.type==="chart")jt=N={m:"chart"};else if(It.type==="climax"){var pt=q.some(function(gt){return gt.type==="chart"&&gt.t0<It.t1&&gt.t1>It.t0});jt={m:"crowd"},N=pt?{m:"chart"}:{m:"vj",vj:t.burst},w="crane"}else if(It.type==="sing")ct={m:"crowd"},w=It.part%2?"pan":"crane",jt=V?ct:{m:"lyric"},N=V?{m:"lyric"}:ct,Wt++;else if(It.type==="lyric"||It.type==="calm")ct=Wt%2?{m:"vj",vj:It.type==="calm"?t.kaleido:Se[(Wt>>1)%4]}:{m:"crowd"},jt=V?ct:{m:"lyric"},N=V?{m:"lyric"}:ct,Wt++;else if(It.type==="outro")jt={m:"crowd"},N={m:"vj",vj:t.eq},w="crane",It.part%2&&(jt={m:"vj",vj:t.kaleido},N={m:"crowd"},w="pan");else{var Ct=It.type==="intro"?It.part%2?t.tunnel:t.kaleido:It.part%2?t.lasers:t.eq;jt=It.part%2?{m:"crowd"}:{m:"vj",vj:Ct},N=It.part%2?{m:"vj",vj:Ct}:{m:"crowd"}}(jt.m==="crowd"||N.m==="crowd")&&!w&&(w=se[u(Ft*31+Wt)%3],w===de&&(w=se[(se.indexOf(w)+1)%3])),w&&(de=w);var zt=qt[Ft-1];It.tr=zt?It.type==="climax"?"flash":It.type==="chart"?"glitch":zt.type==="chart"||zt.type==="climax"?"wipe":It.type==="calm"||S.ballad?"fade":Wt%4===3?"wipe":"cut":"cut",It.L=jt,It.R=N,It.cam=w,It.looks=a[It.type==="lyric"&&(Wt>>1)%2?"lyric2":It.type]||a.idle});var j=[],we=Math.min(20,B*.15),xe=function(It){var Ft={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[It.type]||0,jt=(It.t0+It.t1)/2/B;return Ft+(jt>.3&&jt<.75?1:0)+Math.min(1,(It.t1-It.t0)/H)*.5},re=qt.map(function(It,Ft){return{s:It,idx:Ft}}).filter(function(It){var Ft=It.s;return Ft.type!=="climax"&&(Ft.L.m==="crowd"||Ft.R.m==="crowd")&&Ft.t1-Ft.t0>=Math.min(X,4)&&Ft.t0>=we}).sort(function(It,Ft){return xe(Ft.s)-xe(It.s)||It.s.t0-Ft.s.t0});if(re[0]&&j.push(re[0].idx),B>150){var Gt=re.filter(function(It){return Math.abs(It.s.t0-re[0].s.t0)>=60})[0];Gt&&j.push(Gt.idx)}return j.forEach(function(It){qt[It].cam="you"}),{dur:B,segs:qt,you:j.sort(function(It,Ft){return It-Ft})}}function v(S,p){var y=S.segs,_=0,R=y.length-1;if(!y.length)return-1;if(p<y[0].t0)return 0;for(;_<R;){var A=_+R+1>>1;y[A].t0<=p?_=A:R=A-1}return _}var b=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function T(S){var p=Math.floor(S/8),y=b[c(p,b.length)];return{key:p,t0:p*8,t1:p*8+8,type:"idle",L:y.L,R:y.R,cam:y.cam,tr:y.tr,line:-1,looks:a.idle}}function M(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:o(1),R:o(1),cam:"",tr:"fade",line:-1,looks:a.standby}}return{POP:i,VJ:t,LOOK:a,ROLES:l,lineEnd:d,kindOf:f,notes:x,plan:g,at:v,idle:T,standby:M}})});var sr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},rr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},S0=0,Nf=1,w0=2;var $a=1,T0=2,Ro=3,Zn=0,Xn=1,qe=2,Ds=0,Po=1,Pn=2,Ff=3,Uf=4,uu=5;var fs=100,A0=101,E0=102,C0=103,R0=104,hu=200,Ja=201,P0=202,I0=203,ja=204,Of=205,L0=206,D0=207,N0=208,zf=209,F0=210,U0=211,O0=212,z0=213,B0=214,Rc=0,Pc=1,Ic=2,fo=3,Lc=4,Dc=5,Nc=6,Fc=7,fu=0,k0=1,H0=2,$i=0,Bf=1,kf=2,Hf=3,Gf=4,Vf=5,Qa=6,Wf=7;var Xf=300,Ir=301,Io=302,du=303,pu=304,Xi=1e3,Di=1001,Uc=1002,ti=1003,G0=1004;var tl=1005;var kn=1006,mu=1007;var Ns=1008;var fi=1009,Yf=1010,qf=1011,Lo=1012,gu=1013,os=1014,Ji=1015,zi=1016,vu=1017,xu=1018,Lr=1020,Kf=35902,Zf=35899,$f=1021,Jf=1022,as=1023,Rs=1026,Fs=1027,yu=1028,_u=1029,or=1030,Mu=1031;var bu=1033,el=33776,nl=33777,il=33778,sl=33779,Su=35840,wu=35841,Tu=35842,Au=35843,Eu=36196,Cu=37492,Ru=37496,Pu=37488,Iu=37489,rl=37490,Lu=37491,Du=37808,Nu=37809,Fu=37810,Uu=37811,Ou=37812,zu=37813,Bu=37814,ku=37815,Hu=37816,Gu=37817,Vu=37818,Wu=37819,Xu=37820,Yu=37821,qu=36492,Ku=36494,Zu=36495,$u=36283,Ju=36284,ol=36285,ju=36286;var _a=2300,Oc=2301,Ec=2302,Mf=2303,bf=2400,Sf=2401,wf=2402;var V0=3200;var Do=0,W0=1,Us="",on="srgb",Ma="srgb-linear",ba="linear",gn="srgb";var Cc=7680;var X0=519,Y0=512,q0=513,K0=514,jf=515,Z0=516,$0=517,Qf=518,td=519,ed=35044;var nd="300 es",Wi=2e3,po=2001;function ox(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ax(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function J0(){let i=Sa("canvas");return i.style.display="block",i}var Op={},mo=null;function wa(...i){let t="THREE."+i.shift();mo?mo("log",t,...i):console.log(t,...i)}function j0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=j0(i);let t="THREE."+i.shift();if(mo)mo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Fe(...i){i=j0(i);let t="THREE."+i.shift();if(mo)mo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ma(...i){let t=i.join(" ");t in Op||(Op[t]=!0,De(...i))}function Q0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var tm={[Rc]:Rc,[Ic]:Nc,[Lc]:Lc,[fo]:Dc,[Pc]:Pc,[Nc]:Ic,[Fc]:Fc,[Dc]:fo},rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zp=1234567,ga=Math.PI/180,go=180/Math.PI;function Os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]+"-"+ui[t&255]+ui[t>>8&255]+"-"+ui[t>>16&15|64]+ui[t>>24&255]+"-"+ui[e&63|128]+ui[e>>8&255]+"-"+ui[e>>16&255]+ui[e>>24&255]+ui[n&255]+ui[n>>8&255]+ui[n>>16&255]+ui[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function id(i,t){return(i%t+t)%t}function lx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function cx(i,t,e){return i!==t?(e-i)/(t-i):0}function va(i,t,e){return(1-e)*i+e*t}function ux(i,t,e,n){return va(i,t,1-Math.exp(-e*n))}function hx(i,t=1){return t-Math.abs(id(i,t*2)-t)}function fx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function dx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function px(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mx(i,t){return i+Math.random()*(t-i)}function gx(i){return i*(.5-Math.random())}function vx(i){i!==void 0&&(zp=i);let t=zp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xx(i){return i*ga}function yx(i){return i*go}function _x(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Mx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bx(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),h=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*h,a*u,a*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rd(i,t){if(t.constructor===Float32Array)return i;let e=Qu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function od(i,t){if(t.constructor===Float32Array)return i;let e=Qu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Cn={DEG2RAD:ga,RAD2DEG:go,generateUUID:Os,clamp:We,euclideanModulo:id,mapLinear:lx,inverseLerp:cx,lerp:va,damp:ux,pingpong:hx,smoothstep:fx,smootherstep:dx,randInt:px,randFloat:mx,randFloatSpread:gx,seededRandom:vx,degToRad:xx,radToDeg:yx,isPowerOfTwo:_x,ceilPowerOfTwo:Mx,floorPowerOfTwo:sd,setQuaternionFromProperEuler:bx,normalize:od,denormalize:rd},fd=class fd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=We(this.x,t.x,e.x),this.y=We(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=We(this.x,t,e),this.y=We(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fd.prototype.isVector2=!0;var ne=fd,En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],h=r[o+1],m=r[o+2],x=r[o+3];if(f!==x||l!==d||c!==h||u!==m){let g=l*d+c*h+u*m+f*x;g<0&&(d=-d,h=-h,m=-m,x=-x,g=-g);let v=1-a;if(g<.9995){let b=Math.acos(g),T=Math.sin(b);v=Math.sin(v*b)/T,a=Math.sin(a*b)/T,l=l*v+d*a,c=c*v+h*a,u=u*v+m*a,f=f*v+x*a}else{l=l*v+d*a,c=c*v+h*a,u=u*v+m*a,f=f*v+x*a;let b=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=b,c*=b,u*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],d=r[o+1],h=r[o+2],m=r[o+3];return t[e]=a*m+u*f+l*h-c*d,t[e+1]=l*m+u*d+c*f-a*h,t[e+2]=c*m+u*h+a*d-l*f,t[e+3]=u*m-a*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),d=l(n/2),h=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"YXZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"ZXY":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"ZYX":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"YZX":this._x=d*u*f+c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f-d*h*m;break;case"XZY":this._x=d*u*f-c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f+d*h*m;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dd=class dd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=We(this.x,t.x,e.x),this.y=We(this.y,t.y,e.y),this.z=We(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=We(this.x,t,e),this.y=We(this.y,t,e),this.z=We(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $h.copy(this).projectOnVector(t),this.sub($h)}reflect(t){return this.sub($h.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dd.prototype.isVector3=!0;var W=dd,$h=new W,Bp=new En,pd=class pd{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],m=n[8],x=s[0],g=s[3],v=s[6],b=s[1],T=s[4],M=s[7],S=s[2],p=s[5],y=s[8];return r[0]=o*x+a*b+l*S,r[3]=o*g+a*T+l*p,r[6]=o*v+a*M+l*y,r[1]=c*x+u*b+f*S,r[4]=c*g+u*T+f*p,r[7]=c*v+u*M+f*y,r[2]=d*x+h*b+m*S,r[5]=d*g+h*T+m*p,r[8]=d*v+h*M+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*r,h=c*r-o*l,m=e*f+n*d+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=h*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jh.makeScale(t,e)),this}rotate(t){return ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jh.makeRotation(-t)),this}translate(t,e){return ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};pd.prototype.isMatrix3=!0;var ze=pd,Jh=new ze,kp=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hp=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sx(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gn&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gn&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Us?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:t,whitePoint:n,transfer:ba,toXYZ:kp,fromXYZ:Hp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:gn,toXYZ:kp,fromXYZ:Hp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var nn=Sx();function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yr,zc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yr===void 0&&(Yr=Sa("canvas")),Yr.width=t.width,Yr.height=t.height;let s=Yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cs(e[n]/255)*255):e[n]=Cs(e[n]);return{data:e,width:t.width,height:t.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wx=0,vo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jh(s[o].image)):r.push(jh(s[o]))}else r=jh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var Tx=0,Qh=new W,si=class i extends rs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Di,s=Di,r=kn,o=Ns,a=as,l=fi,c=i.DEFAULT_ANISOTROPY,u=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Os(),this.name="",this.source=new vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){De(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){De(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=Xf;si.DEFAULT_ANISOTROPY=1;var md=class md{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],m=l[9],x=l[2],g=l[6],v=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(h+1)/2,S=(v+1)/2,p=(u+d)/4,y=(f+x)/4,_=(m+g)/4;return T>M&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=p/n,r=y/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=p/s,r=_/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=_/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(f-x)/b,this.z=(d-u)/b,this.w=Math.acos((c+h+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=We(this.x,t.x,e.x),this.y=We(this.y,t.y,e.y),this.z=We(this.z,t.z,e.z),this.w=We(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=We(this.x,t,e),this.y=We(this.y,t,e),this.z=We(this.z,t,e),this.w=We(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};md.prototype.isVector4=!0;var un=md,Bc=class extends rs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new un(0,0,t,e),this.scissorTest=!1,this.viewport=new un(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new si({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Bc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ta=class extends si{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kc=class extends si{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var cu=class cu{constructor(t,e,n,s,r,o,a,l,c,u,f,d,h,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,d,h,m,x,g)}set(t,e,n,s,r,o,a,l,c,u,f,d,h,m,x,g){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=u,v[10]=f,v[14]=d,v[3]=h,v[7]=m,v[11]=x,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/qr.setFromMatrixColumn(t,0).length(),r=1/qr.setFromMatrixColumn(t,1).length(),o=1/qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,h=o*f,m=a*u,x=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+h*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,h=l*f,m=c*u,x=c*f;e[0]=d+x*a,e[4]=m*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,h=l*f,m=c*u,x=c*f;e[0]=d-x*a,e[4]=-o*f,e[8]=m+h*a,e[1]=h+m*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,h=o*f,m=a*u,x=a*f;e[0]=l*u,e[4]=m*c-h,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=h*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,h=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=x-d*f,e[8]=m*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*f+m,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*l,h=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+x,e[5]=o*u,e[9]=h*f-m,e[2]=m*f-h,e[6]=a*u,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ax,t,Ex)}lookAt(t,e,n){let s=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),Zs.crossVectors(n,Pi),Zs.lengthSq()===0&&(Math.abs(n.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),Zs.crossVectors(n,Pi)),Zs.normalize(),Ql.crossVectors(Pi,Zs),s[0]=Zs.x,s[4]=Ql.x,s[8]=Pi.x,s[1]=Zs.y,s[5]=Ql.y,s[9]=Pi.y,s[2]=Zs.z,s[6]=Ql.z,s[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],m=n[2],x=n[6],g=n[10],v=n[14],b=n[3],T=n[7],M=n[11],S=n[15],p=s[0],y=s[4],_=s[8],R=s[12],A=s[1],I=s[5],B=s[9],k=s[13],L=s[2],X=s[6],H=s[10],q=s[14],vt=s[3],et=s[7],U=s[11],P=s[15];return r[0]=o*p+a*A+l*L+c*vt,r[4]=o*y+a*I+l*X+c*et,r[8]=o*_+a*B+l*H+c*U,r[12]=o*R+a*k+l*q+c*P,r[1]=u*p+f*A+d*L+h*vt,r[5]=u*y+f*I+d*X+h*et,r[9]=u*_+f*B+d*H+h*U,r[13]=u*R+f*k+d*q+h*P,r[2]=m*p+x*A+g*L+v*vt,r[6]=m*y+x*I+g*X+v*et,r[10]=m*_+x*B+g*H+v*U,r[14]=m*R+x*k+g*q+v*P,r[3]=b*p+T*A+M*L+S*vt,r[7]=b*y+T*I+M*X+S*et,r[11]=b*_+T*B+M*H+S*U,r[15]=b*R+T*k+M*q+S*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],m=t[3],x=t[7],g=t[11],v=t[15],b=l*h-c*d,T=a*h-c*f,M=a*d-l*f,S=o*h-c*u,p=o*d-l*u,y=o*f-a*u;return e*(x*b-g*T+v*M)-n*(m*b-g*S+v*p)+s*(m*T-x*S+v*y)-r*(m*M-x*p+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],m=t[12],x=t[13],g=t[14],v=t[15],b=e*a-n*o,T=e*l-s*o,M=e*c-r*o,S=n*l-s*a,p=n*c-r*a,y=s*c-r*l,_=u*x-f*m,R=u*g-d*m,A=u*v-h*m,I=f*g-d*x,B=f*v-h*x,k=d*v-h*g,L=b*k-T*B+M*I+S*A-p*R+y*_;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/L;return t[0]=(a*k-l*B+c*I)*X,t[1]=(s*B-n*k-r*I)*X,t[2]=(x*y-g*p+v*S)*X,t[3]=(d*p-f*y-h*S)*X,t[4]=(l*A-o*k-c*R)*X,t[5]=(e*k-s*A+r*R)*X,t[6]=(g*M-m*y-v*T)*X,t[7]=(u*y-d*M+h*T)*X,t[8]=(o*B-a*A+c*_)*X,t[9]=(n*A-e*B-r*_)*X,t[10]=(m*p-x*M+v*b)*X,t[11]=(f*M-u*p-h*b)*X,t[12]=(a*R-o*I-l*_)*X,t[13]=(e*I-n*R+s*_)*X,t[14]=(x*T-m*S-g*b)*X,t[15]=(u*S-f*T+d*b)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,d=r*c,h=r*u,m=r*f,x=o*u,g=o*f,v=a*f,b=l*c,T=l*u,M=l*f,S=n.x,p=n.y,y=n.z;return s[0]=(1-(x+v))*S,s[1]=(h+M)*S,s[2]=(m-T)*S,s[3]=0,s[4]=(h-M)*p,s[5]=(1-(d+v))*p,s[6]=(g+b)*p,s[7]=0,s[8]=(m+T)*y,s[9]=(g-b)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=qr.set(s[0],s[1],s[2]).length(),a=qr.set(s[4],s[5],s[6]).length(),l=qr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ns.copy(this);let c=1/o,u=1/a,f=1/l;return ns.elements[0]*=c,ns.elements[1]*=c,ns.elements[2]*=c,ns.elements[4]*=u,ns.elements[5]*=u,ns.elements[6]*=u,ns.elements[8]*=f,ns.elements[9]*=f,ns.elements[10]*=f,e.setFromRotationMatrix(ns),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Wi,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Wi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===po)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wi,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),h=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Wi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===po)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};cu.prototype.isMatrix4=!0;var Ne=cu,qr=new W,ns=new Ne,Ax=new W(0,0,0),Ex=new W(1,1,1),Zs=new W,Ql=new W,Pi=new W,Gp=new Ne,Vp=new En,Yi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vp.setFromEuler(this),this.setFromQuaternion(Vp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cx=0,Wp=new W,Kr=new En,bs=new Ne,tc=new W,ra=new W,Rx=new W,Px=new En,Xp=new W(1,0,0),Yp=new W(0,1,0),qp=new W(0,0,1),Kp={type:"added"},Ix={type:"removed"},Zr={type:"childadded",child:null},tf={type:"childremoved",child:null},tn=class i extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Yi,n=new En,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new ze}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Kr.setFromAxisAngle(t,e),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(t,e){return Kr.setFromAxisAngle(t,e),this.quaternion.premultiply(Kr),this}rotateX(t){return this.rotateOnAxis(Xp,t)}rotateY(t){return this.rotateOnAxis(Yp,t)}rotateZ(t){return this.rotateOnAxis(qp,t)}translateOnAxis(t,e){return Wp.copy(t).applyQuaternion(this.quaternion),this.position.add(Wp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xp,t)}translateY(t){return this.translateOnAxis(Yp,t)}translateZ(t){return this.translateOnAxis(qp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tc.copy(t):tc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(ra,tc,this.up):bs.lookAt(tc,ra,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(bs),this.quaternion.premultiply(Kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kp),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ix),tf.child=t,this.dispatchEvent(tf),tf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bs.multiply(t.parent.matrixWorld)),t.applyMatrix4(bs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kp),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,Rx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Px,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new W(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lx={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),v=this._getHandJoint(c,x);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,m=.005;c.inputState.pinching&&d>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},ec={h:0,s:0,l:0};function ef(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,nn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=nn.workingColorSpace){return this.r=t,this.g=e,this.b=n,nn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=nn.workingColorSpace){if(t=id(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ef(o,r,t+1/3),this.g=ef(o,r,t),this.b=ef(o,r,t-1/3)}return nn.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:De("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);De("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=em[t.toLowerCase()];return n!==void 0?this.setHex(n,e):De("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return nn.workingToColorSpace(hi.copy(this),t),Math.round(We(hi.r*255,0,255))*65536+Math.round(We(hi.g*255,0,255))*256+Math.round(We(hi.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=nn.workingColorSpace){nn.workingToColorSpace(hi.copy(this),e);let n=hi.r,s=hi.g,r=hi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=nn.workingColorSpace){return nn.workingToColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=on){nn.workingToColorSpace(hi.copy(this),t);let e=hi.r,n=hi.g,s=hi.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($s),this.setHSL($s.h+t,$s.s+e,$s.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($s),t.getHSL(ec);let n=va($s.h,ec.h,e),s=va($s.s,ec.s,e),r=va($s.l,ec.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new $t;$t.NAMES=em;var Aa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ps=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},is=new W,Ss=new W,nf=new W,ws=new W,$r=new W,Jr=new W,Zp=new W,sf=new W,rf=new W,of=new W,af=new un,lf=new un,cf=new un,Es=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),is.subVectors(t,e),s.cross(is);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){is.subVectors(s,e),Ss.subVectors(n,e),nf.subVectors(t,e);let o=is.dot(is),a=is.dot(Ss),l=is.dot(nf),c=Ss.dot(Ss),u=Ss.dot(nf),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-h-m,m,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ws.x),l.addScaledVector(o,ws.y),l.addScaledVector(a,ws.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return af.setScalar(0),lf.setScalar(0),cf.setScalar(0),af.fromBufferAttribute(t,e),lf.fromBufferAttribute(t,n),cf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(af,r.x),o.addScaledVector(lf,r.y),o.addScaledVector(cf,r.z),o}static isFrontFacing(t,e,n,s){return is.subVectors(n,e),Ss.subVectors(t,e),is.cross(Ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return is.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),is.cross(Ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;$r.subVectors(s,n),Jr.subVectors(r,n),sf.subVectors(t,n);let l=$r.dot(sf),c=Jr.dot(sf);if(l<=0&&c<=0)return e.copy(n);rf.subVectors(t,s);let u=$r.dot(rf),f=Jr.dot(rf);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector($r,o);of.subVectors(t,r);let h=$r.dot(of),m=Jr.dot(of);if(m>=0&&h<=m)return e.copy(r);let x=h*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Jr,a);let g=u*m-h*f;if(g<=0&&f-u>=0&&h-m>=0)return Zp.subVectors(r,s),a=(f-u)/(f-u+(h-m)),e.copy(s).addScaledVector(Zp,a);let v=1/(g+x+d);return o=x*v,a=d*v,e.copy(n).addScaledVector($r,o).addScaledVector(Jr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},us=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ss.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ss.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ss.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ss):ss.fromBufferAttribute(r,o),ss.applyMatrix4(t.matrixWorld),this.expandByPoint(ss);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nc.copy(n.boundingBox)),nc.applyMatrix4(t.matrixWorld),this.union(nc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ss),ss.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oa),ic.subVectors(this.max,oa),jr.subVectors(t.a,oa),Qr.subVectors(t.b,oa),to.subVectors(t.c,oa),Js.subVectors(Qr,jr),js.subVectors(to,Qr),br.subVectors(jr,to);let e=[0,-Js.z,Js.y,0,-js.z,js.y,0,-br.z,br.y,Js.z,0,-Js.x,js.z,0,-js.x,br.z,0,-br.x,-Js.y,Js.x,0,-js.y,js.x,0,-br.y,br.x,0];return!uf(e,jr,Qr,to,ic)||(e=[1,0,0,0,1,0,0,0,1],!uf(e,jr,Qr,to,ic))?!1:(sc.crossVectors(Js,js),e=[sc.x,sc.y,sc.z],uf(e,jr,Qr,to,ic))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ss).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ss).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ts=[new W,new W,new W,new W,new W,new W,new W,new W],ss=new W,nc=new us,jr=new W,Qr=new W,to=new W,Js=new W,js=new W,br=new W,oa=new W,ic=new W,sc=new W,Sr=new W;function uf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Sr.fromArray(i,r);let a=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),l=t.dot(Sr),c=e.dot(Sr),u=n.dot(Sr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Vn=new W,rc=new ne,Dx=0,Wn=class extends rs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ed,this.updateRanges=[],this.gpuType=Ji,this.version=0,this._normalizationScale=t!==void 0?Qu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)rc.fromBufferAttribute(this,e),rc.applyMatrix3(t),this.setXY(e,rc.x,rc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix3(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):od(t,this.array)}};var Ea=class extends Wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ca=class extends Wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ke=class extends Wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Nx=new us,aa=new W,hf=new W,Is=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Nx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(aa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(hf)),this.expandByPoint(aa.copy(t.center).sub(hf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fx=0,Vi=new Ne,ff=new tn,eo=new W,Ii=new us,la=new us,Qn=new W,vn=class i extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ox(t)?Ca:Ea)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,n){return Vi.makeTranslation(t,e,n),this.applyMatrix4(Vi),this}scale(t,e,n){return Vi.makeScale(t,e,n),this.applyMatrix4(Vi),this}lookAt(t){return ff.lookAt(t),ff.updateMatrix(),this.applyMatrix4(ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Qn.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(Qn),Qn.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Qn)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];la.setFromBufferAttribute(a),this.morphTargetsRelative?(Qn.addVectors(Ii.min,la.min),Ii.expandByPoint(Qn),Qn.addVectors(Ii.max,la.max),Ii.expandByPoint(Qn)):(Ii.expandByPoint(la.min),Ii.expandByPoint(la.max))}Ii.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Qn.fromBufferAttribute(a,c),l&&(eo.fromBufferAttribute(t,c),Qn.add(eo)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new W,l[R]=new W;let u=new W,f=new W,d=new W,h=new ne,m=new ne,x=new ne,g=new W,v=new W;function b(R,A,I){c[R]=c[A]=c[I]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,I),h.fromBufferAttribute(r,R),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),f.sub(u),d.sub(u),m.sub(h),x.sub(h);let B=1/(m.x*x.y-x.x*m.y);isFinite(B)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(B),v.copy(d).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(B),a[R].add(g),a[A].add(g),a[I].add(g),l[R].add(v),l[A].add(v),l[I].add(v))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,A=T.length;R<A;++R){let I=T[R],B=I.start,k=I.count;for(let L=B,X=B+k;L<X;L+=3)b(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new W,S=new W,p=new W,y=new W;function _(R){p.fromBufferAttribute(s,R),y.copy(p);let A=a[R];M.copy(A),M.sub(p.multiplyScalar(p.dot(A))).normalize(),S.crossVectors(y,A);let B=S.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,B)}for(let R=0,A=n.count;R<A;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,u=new W,f=new W;if(t)for(let d=0,h=t.count;d<h;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),h=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?h=l[x]*a.data.stride+a.offset:h=l[x]*u;for(let v=0;v<u;v++)d[m++]=c[h++]}return new Wn(d,u,f)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=t(d,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ed,this.updateRanges=[],this.version=0,this.uuid=Os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$p(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$p(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $p(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Os()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vi=new W,Ra=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Qu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vi.fromBufferAttribute(this,e),vi.applyMatrix4(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vi.fromBufferAttribute(this,e),vi.applyNormalMatrix(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vi.fromBufferAttribute(this,e),vi.transformDirection(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):od(t,this.data.array)}},df=new W,Ux=new W,Ox=new ze,Li=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=df.subVectors(n,e).cross(Ux.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(df),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ox.getNormalMatrix(t),s=this.coplanarPoint(df).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zx=0,qi=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Po,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Of,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=X0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cc,this.stencilZFail=Cc,this.stencilZPass=Cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){De(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){De(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ni=class extends qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},no,ca=new W,io=new W,so=new W,ro=new ne,ua=new ne,nm=new Ne,oc=new W,ha=new W,ac=new W,Jp=new ne,pf=new ne,jp=new ne,Ki=class extends tn{constructor(t=new Ni){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new vn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hc(e,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new Ra(n,3,0,!1)),no.setAttribute("uv",new Ra(n,2,3,!1))}this.geometry=no,this.material=t,this.center=new ne(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),nm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-so.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;lc(oc.set(-.5,-.5,0),so,o,io,s,r),lc(ha.set(.5,-.5,0),so,o,io,s,r),lc(ac.set(.5,.5,0),so,o,io,s,r),Jp.set(0,0),pf.set(1,0),jp.set(1,1);let a=t.ray.intersectTriangle(oc,ha,ac,!1,ca);if(a===null&&(lc(ha.set(-.5,.5,0),so,o,io,s,r),pf.set(0,1),a=t.ray.intersectTriangle(oc,ac,ha,!1,ca),a===null))return;let l=t.ray.origin.distanceTo(ca);l<t.near||l>t.far||e.push({distance:l,point:ca.clone(),uv:Es.getInterpolation(ca,oc,ha,ac,Jp,pf,jp,new ne),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function lc(i,t,e,n,s,r){ro.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ua.x=r*ro.x-s*ro.y,ua.y=s*ro.x+r*ro.y):ua.copy(ro),i.copy(t),i.x+=ua.x,i.y+=ua.y,i.applyMatrix4(nm)}var As=new W,mf=new W,cc=new W,uc=new W,tr=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,As)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=As.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(As.copy(this.origin).addScaledVector(this.direction,e),As.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mf.copy(t).add(e).multiplyScalar(.5),cc.copy(e).sub(t).normalize(),uc.copy(this.origin).sub(mf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(cc),a=uc.dot(this.direction),l=-uc.dot(cc),c=uc.lengthSq(),u=Math.abs(1-o*o),f,d,h,m;if(u>0)if(f=o*l-a,d=o*a-l,m=r*u,f>=0)if(d>=-m)if(d<=m){let x=1/u;f*=x,d*=x,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(mf).addScaledVector(cc,d),h}intersectSphere(t,e){if(t.radius<0)return null;As.subVectors(t.center,this.origin);let n=As.dot(this.direction),s=As.dot(As)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,As)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,d=t.y-o.y,h=t.z-o.z,m=e.x-o.x,x=e.y-o.y,g=e.z-o.z,v=n.x-o.x,b=n.y-o.y,T=n.z-o.z,M=Math.abs(l),S=Math.abs(c),p=Math.abs(u),y,_,R,A,I,B,k,L,X,H,q,vt;if(M>=S&&M>=p?(R=l,B=f,X=m,vt=v,l>=0?(y=c,_=u,A=d,I=h,k=x,L=g,H=b,q=T):(y=u,_=c,A=h,I=d,k=g,L=x,H=T,q=b)):S>=p?(R=c,B=d,X=x,vt=b,c>=0?(y=u,_=l,A=h,I=f,k=g,L=m,H=T,q=v):(y=l,_=u,A=f,I=h,k=m,L=g,H=v,q=T)):(R=u,B=h,X=g,vt=T,u>=0?(y=l,_=c,A=f,I=d,k=m,L=x,H=v,q=b):(y=c,_=l,A=d,I=f,k=x,L=m,H=b,q=v)),R===0)return null;let et=y/R,U=_/R,P=1/R,ht=A-et*B,xt=I-U*B,$=k-et*X,K=L-U*X,Z=H-et*vt,Et=q-U*vt,ot=Z*K-Et*$,Bt=ht*Et-xt*Z,Jt=$*xt-K*ht;if(s){if(ot<0||Bt<0||Jt<0)return null}else if((ot<0||Bt<0||Jt<0)&&(ot>0||Bt>0||Jt>0))return null;let Vt=ot+Bt+Jt;if(Vt===0)return null;let Nt=P*(ot*B+Bt*X+Jt*vt);return(Vt>0?Nt<0:Nt>0)?null:this.at(Nt/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qp=new Ne,wr=new tr,hc=new Is,t0=new W,fc=new W,dc=new W,pc=new W,gf=new W,mc=new W,e0=new W,gc=new W,ie=class extends tn{constructor(t=new vn,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){mc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(gf.fromBufferAttribute(f,t),o?mc.addScaledVector(gf,u):mc.addScaledVector(gf.sub(e),u))}e.add(mc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(r),wr.copy(t.ray).recast(t.near),!(hc.containsPoint(wr.origin)===!1&&(wr.intersectSphere(hc,t0)===null||wr.origin.distanceToSquared(t0)>(t.far-t.near)**2))&&(Qp.copy(r).invert(),wr.copy(t.ray).applyMatrix4(Qp),!(n.boundingBox!==null&&wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],v=o[g.materialIndex],b=Math.max(g.start,h.start),T=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let M=b,S=T;M<S;M+=3){let p=a.getX(M),y=a.getX(M+1),_=a.getX(M+2);s=vc(this,v,t,n,c,u,f,p,y,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let g=m,v=x;g<v;g+=3){let b=a.getX(g),T=a.getX(g+1),M=a.getX(g+2);s=vc(this,o,t,n,c,u,f,b,T,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],v=o[g.materialIndex],b=Math.max(g.start,h.start),T=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let M=b,S=T;M<S;M+=3){let p=M,y=M+1,_=M+2;s=vc(this,v,t,n,c,u,f,p,y,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let g=m,v=x;g<v;g+=3){let b=g,T=g+1,M=g+2;s=vc(this,o,t,n,c,u,f,b,T,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Bx(i,t,e,n,s,r,o,a){let l;if(t.side===Xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Zn,a),l===null)return null;gc.copy(a),gc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gc);return c<e.near||c>e.far?null:{distance:c,point:gc.clone(),object:i}}function vc(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,fc),i.getVertexPosition(l,dc),i.getVertexPosition(c,pc);let u=Bx(i,t,e,n,fc,dc,pc,e0);if(u){let f=new W;Es.getBarycoord(e0,fc,dc,pc,f),s&&(u.uv=Es.getInterpolatedAttribute(s,a,l,c,f,new ne)),r&&(u.uv1=Es.getInterpolatedAttribute(r,a,l,c,f,new ne)),o&&(u.normal=Es.getInterpolatedAttribute(o,a,l,c,f,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new W,materialIndex:0};Es.getNormal(fc,dc,pc,d.normal),u.face=d,u.barycoord=f}return u}var Ar=class extends si{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ti,u=ti,f,d){super(null,o,a,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class extends Wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},oo=new Ne,n0=new Ne,xc=[],i0=new us,kx=new Ne,fa=new ie,da=new Is,en=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new us),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),i0.copy(t.boundingBox).applyMatrix4(oo),this.boundingBox.union(i0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),da.copy(t.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(n),t.ray.intersectsSphere(da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oo),n0.multiplyMatrices(n,oo),fa.matrixWorld=n0,fa.raycast(t,xc);for(let o=0,a=xc.length;o<a;o++){let l=xc[o];l.instanceId=r,l.object=this,e.push(l)}xc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,yu,Ji));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tr=new Is,Hx=new ne(.5,.5),yc=new W,hs=class{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],h=r[7],m=r[8],x=r[9],g=r[10],v=r[11],b=r[12],T=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,h-u,v-m,S-b).normalize(),s[1].setComponents(c+o,h+u,v+m,S+b).normalize(),s[2].setComponents(c+a,h+f,v+x,S+T).normalize(),s[3].setComponents(c-a,h-f,v-x,S-T).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,h-d,v-g,S-M).normalize();else if(s[4].setComponents(c-l,h-d,v-g,S-M).normalize(),e===Wi)s[5].setComponents(c+l,h+d,v+g,S+M).normalize();else if(e===po)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(t){Tr.center.set(0,0,0);let e=Hx.distanceTo(t.center);return Tr.radius=.7071067811865476+e,Tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yc.x=s.normal.x>0?t.max.x:t.min.x,yc.y=s.normal.y>0?t.max.y:t.min.y,yc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},s0=new Ne,Gc=class i{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];s0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hs),n[s].setFromProjectionMatrix(s0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _o=class extends qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},r0=new Ne,Tf=new tr,_c=new Is,Mc=new W,Er=class extends tn{constructor(t=new vn,e=new _o){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,t.ray.intersectsSphere(_c)===!1)return;r0.copy(s).invert(),Tf.copy(t.ray).applyMatrix4(r0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let m=d,x=h;m<x;m++){let g=c.getX(m);Mc.fromBufferAttribute(f,g),o0(Mc,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let m=d,x=h;m<x;m++)Mc.fromBufferAttribute(f,m),o0(Mc,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function o0(i,t,e,n,s,r,o){let a=Tf.distanceSqToPoint(i);if(a<e){let l=new W;Tf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pa=class extends si{constructor(t=[],e=Ir,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yn=class extends si{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ls=class extends si{constructor(t,e,n=os,s,r,o,a=ti,l=ti,c,u=Rs,f=1){if(u!==Rs&&u!==Fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ia=class extends Ls{constructor(t,e=os,n=Ir,s,r,o=ti,a=ti,l,c=Rs){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},La=class extends si{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Re=class i extends vn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,h=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(f,2));function m(x,g,v,b,T,M,S,p,y,_,R){let A=M/y,I=S/_,B=M/2,k=S/2,L=p/2,X=y+1,H=_+1,q=0,vt=0,et=new W;for(let U=0;U<H;U++){let P=U*I-k;for(let ht=0;ht<X;ht++){let xt=ht*A-B;et[x]=xt*b,et[g]=P*T,et[v]=L,c.push(et.x,et.y,et.z),et[x]=0,et[g]=0,et[v]=p>0?1:-1,u.push(et.x,et.y,et.z),f.push(ht/y),f.push(1-U/_),q+=1}}for(let U=0;U<_;U++)for(let P=0;P<y;P++){let ht=d+P+X*U,xt=d+P+X*(U+1),$=d+(P+1)+X*(U+1),K=d+(P+1)+X*U;l.push(ht,xt,K),l.push(xt,$,K),vt+=6}a.addGroup(h,vt,R),h+=vt,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ln=class i extends vn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],m=0,x=[],g=n/2,v=0;b(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new ke(f,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(h,2));function b(){let M=new W,S=new W,p=0,y=(e-t)/n;for(let _=0;_<=r;_++){let R=[],A=_/r,I=A*(e-t)+t;for(let B=0;B<=s;B++){let k=B/s,L=k*l+a,X=Math.sin(L),H=Math.cos(L);S.x=I*X,S.y=-A*n+g,S.z=I*H,f.push(S.x,S.y,S.z),M.set(X,y,H).normalize(),d.push(M.x,M.y,M.z),h.push(k,1-A),R.push(m++)}x.push(R)}for(let _=0;_<s;_++)for(let R=0;R<r;R++){let A=x[R][_],I=x[R+1][_],B=x[R+1][_+1],k=x[R][_+1];(t>0||R!==0)&&(u.push(A,I,k),p+=3),(e>0||R!==r-1)&&(u.push(I,B,k),p+=3)}c.addGroup(v,p,0),v+=p}function T(M){let S=m,p=new ne,y=new W,_=0,R=M===!0?t:e,A=M===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,g*A,0),d.push(0,A,0),h.push(.5,.5),m++;let I=m;for(let B=0;B<=s;B++){let L=B/s*l+a,X=Math.cos(L),H=Math.sin(L);y.x=R*H,y.y=g*A,y.z=R*X,f.push(y.x,y.y,y.z),d.push(0,A,0),p.x=X*.5+.5,p.y=H*.5*A+.5,h.push(p.x,p.y),m++}for(let B=0;B<s;B++){let k=S+B,L=I+B;M===!0?u.push(L,L+1,k):u.push(L+1,L,k),_+=3}c.addGroup(v,_,M===!0?1:2),v+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Da=class i extends ln{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,h=(o-u)/d;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ne:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new Ne;for(let h=0;h<=t;h++){let m=h/t;s[h]=this.getTangentAt(m,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(We(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,m))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(We(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],h*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mo=class extends Fi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ne){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vc=class extends Mo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ad(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,s(o,a,d,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var a0=new W,l0=new W,vf=new ad,xf=new ad,yf=new ad,Wc=class extends Fi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(l0.subVectors(s[0],s[1]).add(s[0]),c=l0);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(a0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=a0),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(u),h);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),vf.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,m,x,g),xf.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,m,x,g),yf.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(vf.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),xf.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),yf.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(vf.calc(l),xf.calc(l),yf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function c0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Gx(i,t){let e=1-i;return e*e*t}function Vx(i,t){return 2*(1-i)*i*t}function Wx(i,t){return i*i*t}function xa(i,t,e,n){return Gx(i,t)+Vx(i,e)+Wx(i,n)}function Xx(i,t){let e=1-i;return e*e*e*t}function Yx(i,t){let e=1-i;return 3*e*e*i*t}function qx(i,t){return 3*(1-i)*i*i*t}function Kx(i,t){return i*i*i*t}function ya(i,t,e,n,s){return Xx(i,t)+Yx(i,e)+qx(i,n)+Kx(i,s)}var Na=class extends Fi{constructor(t=new ne,e=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ne){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ya(t,s.x,r.x,o.x,a.x),ya(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xc=class extends Fi{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ya(t,s.x,r.x,o.x,a.x),ya(t,s.y,r.y,o.y,a.y),ya(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends Fi{constructor(t=new ne,e=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ne){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ne){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yc=class extends Fi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Fi{constructor(t=new ne,e=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ne){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xa(t,s.x,r.x,o.x),xa(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qc=class extends Fi{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xa(t,s.x,r.x,o.x),xa(t,s.y,r.y,o.y),xa(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ne){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(c0(a,l.x,c.x,u.x,f.x),c0(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ne().fromArray(s))}return this}},u0=Object.freeze({__proto__:null,ArcCurve:Vc,CatmullRomCurve3:Wc,CubicBezierCurve:Na,CubicBezierCurve3:Xc,EllipseCurve:Mo,LineCurve:Fa,LineCurve3:Yc,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:qc,SplineCurve:Oa}),Kc=class extends Fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new u0[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new u0[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},za=class extends Kc{constructor(t){super(),this.type="Path",this.currentPoint=new ne,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fa(this.currentPoint.clone(),new ne(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ua(this.currentPoint.clone(),new ne(t,e),new ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Na(this.currentPoint.clone(),new ne(t,e),new ne(n,s),new ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Mo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bo=class extends za{constructor(t){super(t),this.uuid=Os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new za().fromJSON(s))}return this}};function Zx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=im(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=t1(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,f=l;for(let d=e;d<s;d+=e){let h=i[d],m=i[d+1];h<a&&(a=h),m<l&&(l=m),h>u&&(u=h),m>f&&(f=m)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Ba(r,o,e,a,l,c,0),o}function im(i,t,e,n,s){let r;if(s===h1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=h0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=h0(o/n|0,i[o],i[o+1],r);return r&&So(r,r.next)&&(Ha(r),r=r.next),r}function Cr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(So(e,e.next)||Ln(e.prev,e,e.next)===0)){if(Ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ba(i,t,e,n,s,r,o){if(!i)return;!o&&r&&r1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Jx(i,n,s,r):$x(i)){t.push(l.i,i.i,c.i),Ha(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=jx(Cr(i),t),Ba(i,t,e,n,s,r,2)):o===2&&Qx(i,t,e,n,s,r):Ba(Cr(i),t,e,n,s,r,1);break}}}function $x(i){let t=i.prev,e=i,n=i.next;if(Ln(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),h=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=f&&m.y<=h&&pa(s,a,r,l,o,c,m.x,m.y)&&Ln(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Jx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ln(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,d=o.y,h=Math.min(a,l,c),m=Math.min(u,f,d),x=Math.max(a,l,c),g=Math.max(u,f,d),v=Af(h,m,t,e,n),b=Af(x,g,t,e,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=v&&M&&M.z<=b;){if(T.x>=h&&T.x<=x&&T.y>=m&&T.y<=g&&T!==s&&T!==o&&pa(a,u,l,f,c,d,T.x,T.y)&&Ln(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=h&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&pa(a,u,l,f,c,d,M.x,M.y)&&Ln(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=v;){if(T.x>=h&&T.x<=x&&T.y>=m&&T.y<=g&&T!==s&&T!==o&&pa(a,u,l,f,c,d,T.x,T.y)&&Ln(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=b;){if(M.x>=h&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&pa(a,u,l,f,c,d,M.x,M.y)&&Ln(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function jx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!So(n,s)&&rm(n,e,e.next,s)&&ka(n,s)&&ka(s,n)&&(t.push(n.i,e.i,s.i),Ha(e),Ha(e.next),e=i=s),e=e.next}while(e!==i);return Cr(e)}function Qx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&l1(o,a)){let l=om(o,a);o=Cr(o,o.next),l=Cr(l,l.next),Ba(o,t,e,n,s,r,0),Ba(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function t1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=im(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(a1(c))}s.sort(e1);for(let r=0;r<s.length;r++)e=n1(s[r],e);return e}function e1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function n1(i,t){let e=i1(i,t);if(!e)return t;let n=om(e,i);return Cr(n,n.next),Cr(e,e.next)}function i1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(So(i,e))return e;do{if(So(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&sm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ka(e,i)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&s1(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function s1(i,t){return Ln(i.prev,i,t.prev)<0&&Ln(t.next,i,i.next)<0}function r1(i,t,e,n){let s=i;do s.z===0&&(s.z=Af(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,o1(s)}function o1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Af(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function a1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function sm(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function pa(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&sm(i,t,e,n,s,r,o,a)}function l1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!c1(i,t)&&(ka(i,t)&&ka(t,i)&&u1(i,t)&&(Ln(i.prev,i,t.prev)||Ln(i,t.prev,t))||So(i,t)&&Ln(i.prev,i,i.next)>0&&Ln(t.prev,t,t.next)>0)}function Ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function So(i,t){return i.x===t.x&&i.y===t.y}function rm(i,t,e,n){let s=Sc(Ln(i,t,e)),r=Sc(Ln(i,t,n)),o=Sc(Ln(e,n,i)),a=Sc(Ln(e,n,t));return!!(s!==r&&o!==a||s===0&&bc(i,e,t)||r===0&&bc(i,n,t)||o===0&&bc(e,i,n)||a===0&&bc(e,t,n))}function bc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sc(i){return i>0?1:i<0?-1:0}function c1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ka(i,t){return Ln(i.prev,i,i.next)<0?Ln(i,t,i.next)>=0&&Ln(i,i.prev,t)>=0:Ln(i,t,i.prev)<0||Ln(i,i.next,t)<0}function u1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function om(i,t){let e=Ef(i.i,i.x,i.y),n=Ef(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function h0(i,t,e,n){let s=Ef(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ef(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cf=class{static triangulate(t,e,n=2){return Zx(t,e,n)}},ho=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];f0(t),d0(n,t);let o=t.length;e.forEach(f0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,d0(n,e[l]);let a=Cf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function f0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function d0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ga=class i extends vn{constructor(t=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=We(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,f=new W,d=new ne,h=new W,m=new W,x=new W,g=0,v=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,v=t[b+1].y-t[b].y,h.x=v*1,h.y=-g,h.z=v*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[b+1].x-t[b].x,v=t[b+1].y-t[b].y,h.x=v*1,h.y=-g,h.z=v*0,m.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(m)}for(let b=0;b<=e;b++){let T=n+b*u*s,M=Math.sin(T),S=Math.cos(T);for(let p=0;p<=t.length-1;p++){f.x=t[p].x*M,f.y=t[p].y,f.z=t[p].x*S,o.push(f.x,f.y,f.z),d.x=b/e,d.y=p/(t.length-1),a.push(d.x,d.y);let y=l[3*p+0]*M,_=l[3*p+1],R=l[3*p+0]*S;c.push(y,_,R)}}for(let b=0;b<e;b++)for(let T=0;T<t.length-1;T++){let M=T+b*t.length,S=M,p=M+t.length,y=M+t.length+1,_=M+1;r.push(S,p,_),r.push(y,_,p)}this.setIndex(r),this.setAttribute("position",new ke(o,3)),this.setAttribute("uv",new ke(a,2)),this.setAttribute("normal",new ke(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Be=class i extends vn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,d=e/l,h=[],m=[],x=[],g=[];for(let v=0;v<u;v++){let b=v*d-o;for(let T=0;T<c;T++){let M=T*f-r;m.push(M,-b,0),x.push(0,0,1),g.push(T/a),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let b=0;b<a;b++){let T=b+c*v,M=b+c*(v+1),S=b+1+c*(v+1),p=b+1+c*v;h.push(T,M,p),h.push(M,S,p)}this.setIndex(h),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Va=class i extends vn{constructor(t=new bo([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(r,3)),this.setAttribute("uv",new ke(o,2));function c(u){let f=s.length/3,d=u.extractPoints(e),h=d.shape,m=d.holes;ho.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,v=m.length;g<v;g++){let b=m[g];ho.isClockWise(b)===!0&&(m[g]=b.reverse())}let x=ho.triangulateShape(h,m);for(let g=0,v=m.length;g<v;g++){let b=m[g];h=h.concat(b)}for(let g=0,v=h.length;g<v;g++){let b=h[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,v=x.length;g<v;g++){let b=x[g],T=b[0]+f,M=b[1]+f,S=b[2]+f;n.push(T,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return f1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function f1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ui=class i extends vn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new W,d=new W,h=[],m=[],x=[],g=[];for(let v=0;v<=n;v++){let b=[],T=v/n,M=o+T*a,S=t*Math.cos(M),p=Math.sqrt(t*t-S*S),y=0;v===0&&o===0?y=.5/e:v===n&&l===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){let R=_/e,A=s+R*r;f.x=-p*Math.cos(A),f.y=S,f.z=p*Math.sin(A),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(R+y,1-T),b.push(c++)}u.push(b)}for(let v=0;v<n;v++)for(let b=0;b<e;b++){let T=u[v][b+1],M=u[v][b],S=u[v+1][b],p=u[v+1][b+1];(v!==0||o>0)&&h.push(T,M,p),(v!==n-1||l<Math.PI)&&h.push(M,S,p)}this.setIndex(h),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(p0(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(p0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function di(i){let t={};for(let e=0;e<i.length;e++){let n=Dr(i[e]);for(let s in n)t[s]=n[s]}return t}function p0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function d1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ld(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:nn.workingColorSpace}var am={clone:Dr,merge:di},p1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p1,this.fragmentShader=m1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=d1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new un().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zc=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_e=class extends qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rn=class extends qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=fu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$c=class extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jc=class extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Rr=class extends qi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new $t(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ao(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jc=class extends er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bf,endingEnd:bf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sf:r=t,a=2*e-n;break;case wf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sf:o=t,l=2*n-e;break;case wf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,v=-d*g+2*d*x-d*m,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,T=(-1-h)*g+(1.5+h)*x+.5*m,M=h*g-h*x;for(let S=0;S!==a;++S)r[S]=v*o[u+S]+b*o[c+S]+T*o[l+S]+M*o[f+S];return r}},Qc=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*u;return r}},tu=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},eu=class extends er{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-e)/(s-e),x=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*m;return r}let d=a*2,h=t-1;for(let m=0;m!==a;++m){let x=o[c+m],g=o[l+m],v=h*d+m*2,b=f[v],T=f[v+1],M=t*d+m*2,S=u[M],p=u[M+1],y=v1(n,e,b,S,s);r[m]=lm(y,x,T,p,g)}return r}};function lm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function g1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function v1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=lm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=g1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(e,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wc(t.settings)&&(n.settings={inTangents:ao(t.settings.inTangents,Array),outTangents:ao(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _a:e=this.InterpolantFactoryMethodDiscrete;break;case Oc:e=this.InterpolantFactoryMethodLinear;break;case Ec:e=this.InterpolantFactoryMethodSmooth;break;case Mf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return Oc;case this.InterpolantFactoryMethodSmooth:return Ec;case this.InterpolantFactoryMethodBezier:return Mf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wc(this.settings)&&(m0(this.settings.inTangents,t),m0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wc(this.settings)&&(g0(this.settings.inTangents,t),g0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Fe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ax(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ec,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,h=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[d+m]||x!==e[h+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function m0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function g0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Oc;var nr=class extends Oi{constructor(t,e,n){super(t,e,n)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=_a;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}};nu.prototype.ValueTypeName="color";var iu=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}};iu.prototype.ValueTypeName="number";var su=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)En.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wa=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new su(this.times,this.values,this.getValueSize(),t)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Oi{constructor(t,e,n){super(t,e,n)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=_a;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}};ru.prototype.ValueTypeName="vector";var ou=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],m=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cm=new ou,au=class{constructor(t){this.manager=t!==void 0?t:cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};au.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xa=class extends wo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},_f=new Ne,v0=new W,x0=new W,Ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;v0.setFromMatrixPosition(t.matrixWorld),e.position.copy(v0),x0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(x0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){_f.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(_f,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===po||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(_f)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Tc=new W,Ac=new En,cs=new W,qa=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Tc,Ac,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ac,cs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Tc,Ac,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ac,cs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qs=new W,y0=new ne,_0=new ne,Kn=class extends qa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z)}getViewSize(t,e){return this.getViewBounds(t,y0,_0),e.subVectors(_0,y0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rf=class extends Ya{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0}},To=class extends wo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Pr=class extends qa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pf=class extends Ya{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ao=class extends wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Pf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zi=class extends vn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var lo=-90,co=1,Eo=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(lo,co,t,e);s.layers=this.layers,this.add(s);let r=new Kn(lo,co,t,e);r.layers=this.layers,this.add(r);let o=new Kn(lo,co,t,e);o.layers=this.layers,this.add(o);let a=new Kn(lo,co,t,e);a.layers=this.layers,this.add(a);let l=new Kn(lo,co,t,e);l.layers=this.layers,this.add(l);let c=new Kn(lo,co,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},lu=class extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cd="\\[\\]\\.:\\/",x1=new RegExp("["+cd+"]","g"),ud="[^"+cd+"]",y1="[^"+cd.replace("\\.","")+"]",_1=/((?:WC+[\/:])*)/.source.replace("WC",ud),M1=/(WCOD+)?/.source.replace("WCOD",y1),b1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),S1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),w1=new RegExp("^"+_1+M1+b1+S1+"$"),T1=["material","materials","bones","map"],If=class{constructor(t,e,n){let s=n||An.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},An=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(x1,"")}static parseTrackName(t){let e=w1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};An.Composite=If;An.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};An.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};An.prototype.GetterByBindingType=[An.prototype._getValue_direct,An.prototype._getValue_array,An.prototype._getValue_arrayElement,An.prototype._getValue_toArray];An.prototype.SetterByBindingTypeAndVersioning=[[An.prototype._setValue_direct,An.prototype._setValue_direct_setNeedsUpdate,An.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[An.prototype._setValue_array,An.prototype._setValue_array_setNeedsUpdate,An.prototype._setValue_array_setMatrixWorldNeedsUpdate],[An.prototype._setValue_arrayElement,An.prototype._setValue_arrayElement_setNeedsUpdate,An.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[An.prototype._setValue_fromArray,An.prototype._setValue_fromArray_setNeedsUpdate,An.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p3=new Float32Array(1);var M0=new Ne,Ka=class{constructor(t,e,n=0,s=1/0){this.ray=new tr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return M0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(M0),this}intersectObject(t,e=!0,n=[]){return Lf(t,this,n,e),n.sort(b0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Lf(t[s],this,n,e);return n.sort(b0),n}};function b0(i,t){return i.distance-t.distance}function Lf(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Lf(r[o],t,e,!0)}}var Co=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=We(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(We(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var gd=class gd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};gd.prototype.isMatrix2=!0;var Df=gd;var Za=class extends rs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function hd(i,t,e,n){let s=A1(n);switch(e){case $f:return i*t;case yu:return i*t/s.components*s.byteLength;case _u:return i*t/s.components*s.byteLength;case or:return i*t*2/s.components*s.byteLength;case Mu:return i*t*2/s.components*s.byteLength;case Jf:return i*t*3/s.components*s.byteLength;case as:return i*t*4/s.components*s.byteLength;case bu:return i*t*4/s.components*s.byteLength;case el:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case il:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wu:case Au:return Math.max(i,16)*Math.max(t,8)/4;case Su:case Tu:return Math.max(i,8)*Math.max(t,8)/2;case Eu:case Cu:case Pu:case Iu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ru:case rl:case Lu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Du:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ou:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ku:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qu:case Ku:case Zu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $u:case Ju:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ol:case ju:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function A1(i){switch(i){case fi:case Yf:return{byteLength:1,components:1};case Lo:case qf:case zi:return{byteLength:2,components:1};case vu:case xu:return{byteLength:2,components:4};case os:case gu:case Ji:return{byteLength:4,components:1};case Kf:case Zf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Im(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function C1(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<f.length;h++){let m=f[d],x=f[h];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let h=0,m=f.length;h<m;h++){let x=f[h];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var R1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P1=`#ifdef USE_ALPHAHASH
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
#endif`,I1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F1=`#ifdef USE_AOMAP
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
#endif`,U1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O1=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G1=`#ifdef USE_IRIDESCENCE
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
#endif`,V1=`#ifdef USE_BUMPMAP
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
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,j1=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Q1=`vec3 transformedNormal = objectNormal;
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
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ry=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,my=`#ifdef USE_GRADIENTMAP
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
}`,gy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yy=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,_y=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,My=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ty=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Ay=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ey=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Py=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zy=`#if defined( USE_POINTS_UV )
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
#endif`,By=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ky=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gy=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`#ifdef USE_MORPHTARGETS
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
#endif`,Xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jy=`#ifdef USE_NORMALMAP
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
#endif`,jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,s2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,h2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,f2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,d2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,p2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m2=`#ifdef USE_SKINNING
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
#endif`,g2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v2=`#ifdef USE_SKINNING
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
#endif`,x2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b2=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,S2=`#ifdef USE_TRANSMISSION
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
#endif`,w2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,E2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R2=`uniform sampler2D t2D;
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
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N2=`#include <common>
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
}`,F2=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,U2=`#define DISTANCE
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
}`,O2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k2=`uniform float scale;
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
}`,H2=`uniform vec3 diffuse;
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
}`,G2=`#include <common>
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
}`,V2=`uniform vec3 diffuse;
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
}`,W2=`#define LAMBERT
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
}`,X2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Y2=`#define MATCAP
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
}`,q2=`#define MATCAP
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
}`,K2=`#define NORMAL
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
}`,Z2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$2=`#define PHONG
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
}`,J2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,j2=`#define STANDARD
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
}`,Q2=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,t_=`#define TOON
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
}`,e_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,o_=`uniform float rotation;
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
}`,a_=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:R1,alphahash_pars_fragment:P1,alphamap_fragment:I1,alphamap_pars_fragment:L1,alphatest_fragment:D1,alphatest_pars_fragment:N1,aomap_fragment:F1,aomap_pars_fragment:U1,batching_pars_vertex:O1,batching_vertex:z1,begin_vertex:B1,beginnormal_vertex:k1,bsdfs:H1,iridescence_fragment:G1,bumpmap_pars_fragment:V1,clipping_planes_fragment:W1,clipping_planes_pars_fragment:X1,clipping_planes_pars_vertex:Y1,clipping_planes_vertex:q1,color_fragment:K1,color_pars_fragment:Z1,color_pars_vertex:$1,color_vertex:J1,common:j1,defaultnormal_vertex:Q1,displacementmap_pars_vertex:ty,displacementmap_vertex:ey,emissivemap_fragment:ny,emissivemap_pars_fragment:iy,colorspace_fragment:sy,colorspace_pars_fragment:ry,envmap_fragment:oy,envmap_common_pars_fragment:ay,envmap_pars_fragment:ly,envmap_pars_vertex:cy,envmap_physical_pars_fragment:_y,envmap_vertex:uy,fog_vertex:hy,fog_pars_vertex:fy,fog_fragment:dy,fog_pars_fragment:py,gradientmap_pars_fragment:my,lightmap_pars_fragment:gy,lights_lambert_fragment:vy,lights_lambert_pars_fragment:xy,lights_pars_begin:yy,lights_toon_fragment:My,lights_toon_pars_fragment:by,lights_phong_fragment:Sy,lights_phong_pars_fragment:wy,lights_physical_fragment:Ty,lights_physical_pars_fragment:Ay,lights_fragment_begin:Ey,lights_fragment_maps:Cy,lights_fragment_end:Ry,lightprobes_pars_fragment:Py,logdepthbuf_fragment:Iy,logdepthbuf_pars_fragment:Ly,logdepthbuf_pars_vertex:Dy,logdepthbuf_vertex:Ny,map_fragment:Fy,map_pars_fragment:Uy,map_particle_fragment:Oy,map_particle_pars_fragment:zy,metalnessmap_fragment:By,metalnessmap_pars_fragment:ky,morphinstance_vertex:Hy,morphcolor_vertex:Gy,morphnormal_vertex:Vy,morphtarget_pars_vertex:Wy,morphtarget_vertex:Xy,normal_fragment_begin:Yy,normal_fragment_maps:qy,normal_pars_fragment:Ky,normal_pars_vertex:Zy,normal_vertex:$y,normalmap_pars_fragment:Jy,clearcoat_normal_fragment_begin:jy,clearcoat_normal_fragment_maps:Qy,clearcoat_pars_fragment:t2,iridescence_pars_fragment:e2,opaque_fragment:n2,packing:i2,premultiplied_alpha_fragment:s2,project_vertex:r2,dithering_fragment:o2,dithering_pars_fragment:a2,roughnessmap_fragment:l2,roughnessmap_pars_fragment:c2,shadowmap_pars_fragment:u2,shadowmap_pars_vertex:h2,shadowmap_vertex:f2,shadowmask_pars_fragment:d2,skinbase_vertex:p2,skinning_pars_vertex:m2,skinning_vertex:g2,skinnormal_vertex:v2,specularmap_fragment:x2,specularmap_pars_fragment:y2,tonemapping_fragment:_2,tonemapping_pars_fragment:M2,transmission_fragment:b2,transmission_pars_fragment:S2,uv_pars_fragment:w2,uv_pars_vertex:T2,uv_vertex:A2,worldpos_vertex:E2,background_vert:C2,background_frag:R2,backgroundCube_vert:P2,backgroundCube_frag:I2,cube_vert:L2,cube_frag:D2,depth_vert:N2,depth_frag:F2,distance_vert:U2,distance_frag:O2,equirect_vert:z2,equirect_frag:B2,linedashed_vert:k2,linedashed_frag:H2,meshbasic_vert:G2,meshbasic_frag:V2,meshlambert_vert:W2,meshlambert_frag:X2,meshmatcap_vert:Y2,meshmatcap_frag:q2,meshnormal_vert:K2,meshnormal_frag:Z2,meshphong_vert:$2,meshphong_frag:J2,meshphysical_vert:j2,meshphysical_frag:Q2,meshtoon_vert:t_,meshtoon_frag:e_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:o_,sprite_frag:a_},ve={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},ps={basic:{uniforms:di([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:di([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:di([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:di([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:di([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:di([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:di([ve.points,ve.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:di([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:di([ve.common,ve.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:di([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:di([ve.sprite,ve.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:di([ve.common,ve.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:di([ve.lights,ve.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ps.physical={uniforms:di([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var th={r:0,b:0,g:0},l_=new Ne,Lm=new ze;Lm.set(-1,0,0,0,1,0,0,0,1);function c_(i,t,e,n,s,r){let o=new $t(0),a=s===!0?0:1,l,c,u=null,f=0,d=null;function h(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let M=b.backgroundBlurriness>0;T=t.get(T,M)}return T}function m(b){let T=!1,M=h(b);M===null?g(o,a):M&&M.isColor&&(g(M,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,T){let M=h(T);M&&M.isCubeTexture?(c===void 0&&(c=new ie(new Re(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Dr(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,p,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lm),c.material.toneMapped=nn.getTransfer(M.colorSpace)!==gn,(u!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ie(new Be(2,2),new Le({name:"BackgroundMaterial",uniforms:Dr(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=nn.getTransfer(M.colorSpace)!==gn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,T){b.getRGB(th,ld(i)),e.buffers.color.setClear(th.r,th.g,th.b,T,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,T=1){o.set(b),a=T,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,g(o,a)},render:m,addToRenderList:x,dispose:v}}function u_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(I,B,k,L,X){let H=!1,q=f(I,L,k,B);r!==q&&(r=q,c(r.object)),H=h(I,L,k,X),H&&m(I,L,k,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(I,B,k,L),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,B,k,L){let X=L.wireframe===!0,H=n[B.id];H===void 0&&(H={},n[B.id]=H);let q=I.isInstancedMesh===!0?I.id:0,vt=H[q];vt===void 0&&(vt={},H[q]=vt);let et=vt[k.id];et===void 0&&(et={},vt[k.id]=et);let U=et[X];return U===void 0&&(U=d(l()),et[X]=U),U}function d(I){let B=[],k=[],L=[];for(let X=0;X<e;X++)B[X]=0,k[X]=0,L[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:k,attributeDivisors:L,object:I,attributes:{},index:null}}function h(I,B,k,L){let X=r.attributes,H=B.attributes,q=0,vt=k.getAttributes();for(let et in vt)if(vt[et].location>=0){let P=X[et],ht=H[et];if(ht===void 0&&(et==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),et==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor)),P===void 0||P.attribute!==ht||ht&&P.data!==ht.data)return!0;q++}return r.attributesNum!==q||r.index!==L}function m(I,B,k,L){let X={},H=B.attributes,q=0,vt=k.getAttributes();for(let et in vt)if(vt[et].location>=0){let P=H[et];P===void 0&&(et==="instanceMatrix"&&I.instanceMatrix&&(P=I.instanceMatrix),et==="instanceColor"&&I.instanceColor&&(P=I.instanceColor));let ht={};ht.attribute=P,P&&P.data&&(ht.data=P.data),X[et]=ht,q++}r.attributes=X,r.attributesNum=q,r.index=L}function x(){let I=r.newAttributes;for(let B=0,k=I.length;B<k;B++)I[B]=0}function g(I){v(I,0)}function v(I,B){let k=r.newAttributes,L=r.enabledAttributes,X=r.attributeDivisors;k[I]=1,L[I]===0&&(i.enableVertexAttribArray(I),L[I]=1),X[I]!==B&&(i.vertexAttribDivisor(I,B),X[I]=B)}function b(){let I=r.newAttributes,B=r.enabledAttributes;for(let k=0,L=B.length;k<L;k++)B[k]!==I[k]&&(i.disableVertexAttribArray(k),B[k]=0)}function T(I,B,k,L,X,H,q){q===!0?i.vertexAttribIPointer(I,B,k,X,H):i.vertexAttribPointer(I,B,k,L,X,H)}function M(I,B,k,L){x();let X=L.attributes,H=k.getAttributes(),q=B.defaultAttributeValues;for(let vt in H){let et=H[vt];if(et.location>=0){let U=X[vt];if(U===void 0&&(vt==="instanceMatrix"&&I.instanceMatrix&&(U=I.instanceMatrix),vt==="instanceColor"&&I.instanceColor&&(U=I.instanceColor)),U!==void 0){let P=U.normalized,ht=U.itemSize,xt=t.get(U);if(xt===void 0)continue;let $=xt.buffer,K=xt.type,Z=xt.bytesPerElement,Et=K===i.INT||K===i.UNSIGNED_INT||U.gpuType===gu;if(U.isInterleavedBufferAttribute){let ot=U.data,Bt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Jt=U.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Vt=0;Vt<et.locationSize;Vt++)v(et.location+Vt,ot.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Vt=0;Vt<et.locationSize;Vt++)g(et.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Vt=0;Vt<et.locationSize;Vt++)T(et.location+Vt,ht/et.locationSize,K,P,Bt*Z,(Jt+ht/et.locationSize*Vt)*Z,Et)}else{if(U.isInstancedBufferAttribute){for(let ot=0;ot<et.locationSize;ot++)v(et.location+ot,U.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ot=0;ot<et.locationSize;ot++)g(et.location+ot);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ot=0;ot<et.locationSize;ot++)T(et.location+ot,ht/et.locationSize,K,P,ht*Z,ht/et.locationSize*ot*Z,Et)}}else if(q!==void 0){let P=q[vt];if(P!==void 0)switch(P.length){case 2:i.vertexAttrib2fv(et.location,P);break;case 3:i.vertexAttrib3fv(et.location,P);break;case 4:i.vertexAttrib4fv(et.location,P);break;default:i.vertexAttrib1fv(et.location,P)}}}}b()}function S(){R();for(let I in n){let B=n[I];for(let k in B){let L=B[k];for(let X in L){let H=L[X];for(let q in H)u(H[q].object),delete H[q];delete L[X]}}delete n[I]}}function p(I){if(n[I.id]===void 0)return;let B=n[I.id];for(let k in B){let L=B[k];for(let X in L){let H=L[X];for(let q in H)u(H[q].object),delete H[q];delete L[X]}}delete n[I.id]}function y(I){for(let B in n){let k=n[B];for(let L in k){let X=k[L];if(X[I.id]===void 0)continue;let H=X[I.id];for(let q in H)u(H[q].object),delete H[q];delete X[I.id]}}}function _(I){for(let B in n){let k=n[B],L=I.isInstancedMesh===!0?I.id:0,X=k[L];if(X!==void 0){for(let H in X){let q=X[H];for(let vt in q)u(q[vt].object),delete q[vt];delete X[H]}delete k[L],Object.keys(k).length===0&&delete n[B]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:p,releaseStatesOfObject:_,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function h_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function f_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==as&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let _=y===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==fi&&y!==Ji&&!_&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(De("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),p=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:M,maxSamples:S,samples:p}}function d_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Li,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||s;return s=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,v=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let b=r?0:n,T=b*4,M=v.clippingState||null;l.value=M,M=u(m,d,T,h);for(let S=0;S!==T;++S)M[S]=e[S];v.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let v=h+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<v)&&(g=new Float32Array(v));for(let T=0,M=h;T!==x;++T,M+=4)o.copy(f[T]).applyMatrix4(b,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var cl=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:Ds});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===Ns&&(e.minFilter=kn),new Eo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},um=256,p_=3,m_=20,Dm=256,Nm=16,g_=3,v_=new W,x_=new $t,Fo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Eo(1,10,null),this._boxMesh=new ie(new Re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=v_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(x_));let g=new Eo(n,s,u);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=m,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(um,sd(t))}_fromTexture(t,e){t.mapping===Ir||t.mapping===Io?this._setSize(t.image.length===0?um:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hm(t,!1,!1),n=Math.log2(t)-p_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ir||t.mapping===Io?(this._cubemapMaterial===null&&(this._cubemapMaterial=dm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=y_(),this._integrationMaterial=__());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-g_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Dm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=M_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function hm(i,t,e){return new cl(i,{minFilter:Ns,generateMipmaps:t,type:zi,colorSpace:Ma,depthBuffer:e})}function ul(i,t,e){return new Le({name:i,uniforms:t,vertexShader:Ke.cube_vert,fragmentShader:e,side:Xn,blending:Ds,depthTest:!1,depthWrite:!1})}function y_(){return ul("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function __(){return ul("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function M_(){return ul("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function fm(){return ul("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dm(){return ul("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function b_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?o(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===du||h===pu)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new cl(m.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,m=h===du||h===pu,x=h===Ir||h===Io;if(m||x){let g=e.get(d),v=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return n===null&&(n=new Fo(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let b=d.image;return m&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new Fo(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,h){return h===du?d.mapping=Ir:h===pu&&(d.mapping=Io),d}function l(d){let h=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&h++;return h===m}function c(d){let h=d.target;h.removeEventListener("dispose",c);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function S_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ma("WebGLRenderer: "+n+" extension not supported."),s}}}function w_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(m){let x=m.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function f(m){let x=m.index,g=m.attributes.position,v=0;if(g===void 0)return;let b=x!==null?x.array.length:g.array.length/3-1,T=g.count>=65535?Ca:Ea,M=new T(Math.ceil(b/3)*6,1),S=M.array;if(x!==null){let y=x.array;v=x.version;for(let _=0,R=0;_<b;_+=3){let A=y[_+0],I=y[_+1],B=y[_+2];S[R++]=A,S[R++]=I,S[R++]=I,S[R++]=B,S[R++]=B,S[R++]=A}}else{v=g.version;for(let y=0,_=0;y<b;y+=3){let R=y+0,A=y+1,I=y+2;S[_++]=R,S[_++]=A,S[_++]=A,S[_++]=I,S[_++]=I,S[_++]=R}}M.version=v;let p=r.get(m);p&&t.remove(p),r.set(m,M)}function d(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&f(m)}else f(m);return r.get(m)}function h(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function T_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,h){h!==0&&(i.drawElementsInstanced(n,d,r,f*o,h),e.update(d,n,h))}function u(f,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,h);let x=0;for(let g=0;g<h;g++)x+=d[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function A_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function E_(i,t,e){let n=new WeakMap,s=new un;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let R=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;h===!0&&(T=1),m===!0&&(T=2),x===!0&&(T=3);let M=a.attributes.position.count*T,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let p=new Float32Array(M*S*4*f),y=new Ta(p,M,S,f);y.type=Ji,y.needsUpdate=!0;let _=T*4;for(let A=0;A<f;A++){let I=g[A],B=v[A],k=b[A],L=M*S*4*A;for(let X=0;X<I.count;X++){let H=X*_;h===!0&&(s.fromBufferAttribute(I,X),p[L+H+0]=s.x,p[L+H+1]=s.y,p[L+H+2]=s.z,p[L+H+3]=0),m===!0&&(s.fromBufferAttribute(B,X),p[L+H+4]=s.x,p[L+H+5]=s.y,p[L+H+6]=s.z,p[L+H+7]=0),x===!0&&(s.fromBufferAttribute(k,X),p[L+H+8]=s.x,p[L+H+9]=s.y,p[L+H+10]=s.z,p[L+H+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:y,size:new ne(M,S)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let m=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function C_(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var R_={[Bf]:"LINEAR_TONE_MAPPING",[kf]:"REINHARD_TONE_MAPPING",[Hf]:"CINEON_TONE_MAPPING",[Gf]:"ACES_FILMIC_TONE_MAPPING",[Qa]:"AGX_TONE_MAPPING",[Wf]:"NEUTRAL_TONE_MAPPING",[Vf]:"CUSTOM_TONE_MAPPING"};function P_(i,t,e,n,s,r){let o=new ri(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new vn;u.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ke([0,2,0,0,2,0],2));let f=new Zc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ie(u,f),h=new Pr(-1,1,1,-1,0,1),m=null,x=null,g=!1,v,b=null,T=[],M=!1;this.setSize=function(S,p){o.setSize(S,p),a!==null&&a.setSize(S,p),l!==null&&l.setSize(S,p);for(let y=0;y<T.length;y++){let _=T[y];_.setSize&&_.setSize(S,p)}},this.setEffects=function(S){T=S,M=T.length>0&&T[0].isRenderPass===!0;let p=o.width,y=o.height;T.length>0&&a===null&&(a=new ri(p,y,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new ri(p,y,{type:zi,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&T.some(R=>R.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&c===null&&(c=new Ls(p,y),r===!0&&(c.format=Fs,c.type=Lr)),o.dispose(),o.depthTexture=_?c:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let R=0;R<T.length;R++){let A=T[R];A.setSize&&A.setSize(p,y),_&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,p){if(g||S.toneMapping===$i&&T.length===0)return!1;if(b=p,p!==null){let y=p.width,_=p.height;(o.width!==y||o.height!==_)&&this.setSize(y,_)}return M===!1&&S.setRenderTarget(o),v=S.toneMapping,S.toneMapping=$i,!0},this.hasRenderPass=function(){return M},this.end=function(S,p){S.toneMapping=v,g=!0;let y=o,_=a;for(let R=0;R<T.length;R++){let A=T[R];A.enabled!==!1&&(A.render(S,_,y,p),A.needsSwap!==!1&&(y=_,_=_===a?l:a))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,f.defines={},nn.getTransfer(m)===gn&&(f.defines.SRGB_TRANSFER="");let R=R_[x];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(b),S.render(d,h),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Fm=new si,Um=new Ls(1,1),Om=new Ia(1),zm=new Ta,Bm=new kc,km=new Pa,pm=[],mm=[],gm=new Float32Array(16),vm=new Float32Array(9),xm=new Float32Array(4);function Uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pm[s];if(r===void 0&&(r=new Float32Array(s),pm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Jn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ih(i,t){let e=mm[t];e===void 0&&(e=new Int32Array(t),mm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;i.uniform2fv(this.addr,t),Jn(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($n(e,t))return;i.uniform3fv(this.addr,t),Jn(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;i.uniform4fv(this.addr,t),Jn(e,t)}}function F_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Jn(e,t)}else{if($n(e,n))return;xm.set(n),i.uniformMatrix2fv(this.addr,!1,xm),Jn(e,n)}}function U_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Jn(e,t)}else{if($n(e,n))return;vm.set(n),i.uniformMatrix3fv(this.addr,!1,vm),Jn(e,n)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Jn(e,t)}else{if($n(e,n))return;gm.set(n),i.uniformMatrix4fv(this.addr,!1,gm),Jn(e,n)}}function z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;i.uniform2iv(this.addr,t),Jn(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($n(e,t))return;i.uniform3iv(this.addr,t),Jn(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;i.uniform4iv(this.addr,t),Jn(e,t)}}function G_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;i.uniform2uiv(this.addr,t),Jn(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($n(e,t))return;i.uniform3uiv(this.addr,t),Jn(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;i.uniform4uiv(this.addr,t),Jn(e,t)}}function sh(i){return i.version===0&&(i.compareFunction=td,i.needsUpdate=!0),i}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sh(Um):r=Fm,e.setTexture2D(t||r,s)}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bm,s)}function K_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sh(Om):r=km,e.setTextureCube(t||r,s)}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zm,s)}function $_(i){switch(i){case 5126:return I_;case 35664:return L_;case 35665:return D_;case 35666:return N_;case 35674:return F_;case 35675:return U_;case 35676:return O_;case 5124:case 35670:return z_;case 35667:case 35671:return B_;case 35668:case 35672:return k_;case 35669:case 35673:return H_;case 5125:return G_;case 36294:return V_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return Z_}}function J_(i,t){i.uniform1fv(this.addr,t)}function j_(i,t){let e=Uo(t,this.size,2);i.uniform2fv(this.addr,e)}function Q_(i,t){let e=Uo(t,this.size,3);i.uniform3fv(this.addr,e)}function tM(i,t){let e=Uo(t,this.size,4);i.uniform4fv(this.addr,e)}function eM(i,t){let e=Uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nM(i,t){let e=Uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iM(i,t){let e=Uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sM(i,t){i.uniform1iv(this.addr,t)}function rM(i,t){i.uniform2iv(this.addr,t)}function oM(i,t){i.uniform3iv(this.addr,t)}function aM(i,t){i.uniform4iv(this.addr,t)}function lM(i,t){i.uniform1uiv(this.addr,t)}function cM(i,t){i.uniform2uiv(this.addr,t)}function uM(i,t){i.uniform3uiv(this.addr,t)}function hM(i,t){i.uniform4uiv(this.addr,t)}function fM(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);$n(n,r)||(i.uniform1iv(this.addr,r),Jn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sh(Um):o=Fm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function dM(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);$n(n,r)||(i.uniform1iv(this.addr,r),Jn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bm,r[o])}function pM(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);$n(n,r)||(i.uniform1iv(this.addr,r),Jn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sh(Om):o=km;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function mM(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);$n(n,r)||(i.uniform1iv(this.addr,r),Jn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zm,r[o])}function gM(i){switch(i){case 5126:return J_;case 35664:return j_;case 35665:return Q_;case 35666:return tM;case 35674:return eM;case 35675:return nM;case 35676:return iM;case 5124:case 35670:return sM;case 35667:case 35671:return rM;case 35668:case 35672:return oM;case 35669:case 35673:return aM;case 5125:return lM;case 36294:return cM;case 36295:return uM;case 36296:return hM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return dM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return mM}}var yd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$_(e.type)}},_d=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gM(e.type)}},Md=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},vd=/(\w+)(\])?(\[|\.)?/g;function ym(i,t){i.seq.push(t),i.map[t.id]=t}function vM(i,t,e){let n=i.name,s=n.length;for(vd.lastIndex=0;;){let r=vd.exec(n),o=vd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ym(e,c===void 0?new yd(a,i,t):new _d(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Md(a),ym(e,f)),e=f}}}var No=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);vM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function _m(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xM=37297,yM=0;function _M(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Mm=new ze;function MM(i){nn._getMatrix(Mm,nn.workingColorSpace,i);let t=`mat3( ${Mm.elements.map(e=>e.toFixed(4))} )`;switch(nn.getTransfer(i)){case ba:return[t,"LinearTransferOETF"];case gn:return[t,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_M(i.getShaderSource(t),a)}else return r}function bM(i,t){let e=MM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var SM={[Bf]:"Linear",[kf]:"Reinhard",[Hf]:"Cineon",[Gf]:"ACESFilmic",[Qa]:"AgX",[Wf]:"Neutral",[Vf]:"Custom"};function wM(i,t){let e=SM[t];return e===void 0?(De("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eh=new W;function TM(){nn.getLuminanceCoefficients(eh);let i=eh.x.toFixed(4),t=eh.y.toFixed(4),e=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function EM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function CM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ll(i){return i!==""}function Sm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var RM=/^[ \t]*#include +<([\w\d./]+)>/gm;function bd(i){return i.replace(RM,PM)}function PM(i,t){let e=Ke[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bd(e)}var IM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tm(i){return i.replace(IM,LM)}function LM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Am(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var DM={[$a]:"SHADOWMAP_TYPE_PCF",[Ro]:"SHADOWMAP_TYPE_VSM"};function NM(i){return DM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var FM={[Io]:"ENVMAP_MODE_REFRACTION"};function UM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":FM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var OM={[fu]:"ENVMAP_BLENDING_MULTIPLY",[k0]:"ENVMAP_BLENDING_MIX",[H0]:"ENVMAP_BLENDING_ADD"};function zM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":OM[i.combine]||"ENVMAP_BLENDING_NONE"}function BM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=NM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=UM(e),f=zM(e),d=AM(e),h=EM(r),m=s.createProgram(),x,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(ll).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(ll).join(`
`),g.length>0&&(g+=`
`)):(x=[Am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),g=[Am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?Ke.tonemapping_pars_fragment:"",e.toneMapping!==$i?wM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,bM("linearToOutputTexel",e.outputColorSpace),TM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ll).join(`
`)),o=bd(o),o=Sm(o,e),o=wm(o,e),a=bd(a),a=Sm(a,e),a=wm(a,e),o=Tm(o),a=Tm(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=v+x+o,T=v+g+a,M=_m(s,s.VERTEX_SHADER,b),S=_m(s,s.FRAGMENT_SHADER,T);s.attachShader(m,M),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function p(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(S)||"",L=I.trim(),X=B.trim(),H=k.trim(),q=!0,vt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,S);else{let et=bm(s,M,"vertex"),U=bm(s,S,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+et+`
`+U)}else L!==""?De("WebGLProgram: Program Info Log:",L):(X===""||H==="")&&(vt=!1);vt&&(A.diagnostics={runnable:q,programLog:L,vertexShader:{log:X,prefix:x},fragmentShader:{log:H,prefix:g}})}s.deleteShader(M),s.deleteShader(S),y=new No(s,m),_=CM(s,m)}let y;this.getUniforms=function(){return y===void 0&&p(this),y};let _;this.getAttributes=function(){return _===void 0&&p(this),_};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,xM)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var kM=0,Sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wd(t),e.set(t,n)),n}},wd=class{constructor(t){this.id=kM++,this.code=t,this.usedTimes=0}};function HM(i){return i===or||i===rl||i===ol}function GM(i,t,e,n,s,r){let o=new xo,a=new Sd,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,_,R,A,I,B){let k=A.fog,L=I.geometry,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,q=t.get(y.envMap||X,H),vt=d[y.type],et=n.precision;y.precision!==null&&(et=n.getMaxPrecision(y.precision),et!==y.precision&&De("WebGLProgram.getParameters:",y.precision,"not supported, using",et,"instead."));let U=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,P=U!==void 0?U.length:0,ht=0;L.morphAttributes.position!==void 0&&(ht=1),L.morphAttributes.normal!==void 0&&(ht=2),L.morphAttributes.color!==void 0&&(ht=3);let xt,$,K,Z;if(vt){let ft=ps[vt];xt=ft.vertexShader,$=ft.fragmentShader}else{xt=y.vertexShader,$=y.fragmentShader;let ft=a.getVertexShaderStage(y),Q=a.getFragmentShaderStage(y);a.update(y,ft,Q),K=ft.id,Z=Q.id}let Et=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),Bt=I.isInstancedMesh===!0,Jt=I.isBatchedMesh===!0,Vt=!!y.map,Nt=!!y.matcap,le=!!q,Ot=le&&q.isPMREMTexture===!0,Xt=!!y.aoMap,Kt=!!y.lightMap,ue=!!y.bumpMap&&y.wireframe===!1,qt=!!y.normalMap,me=!!y.displacementMap,Wt=!!y.emissiveMap,de=!!y.metalnessMap,se=!!y.roughnessMap,Se=y.anisotropy>0,j=y.clearcoat>0,we=y.diffuseRoughness>0,xe=y.dispersion>0,re=y.retroreflectivity>0,Gt=y.iridescence>0,It=y.sheen>0,Ft=y.transmission>0,jt=Se&&!!y.anisotropyMap,N=j&&!!y.clearcoatMap,w=j&&!!y.clearcoatNormalMap,V=j&&!!y.clearcoatRoughnessMap,ct=we&&!!y.diffuseRoughnessMap,pt=Gt&&!!y.iridescenceMap,Ct=Gt&&!!y.iridescenceThicknessMap,zt=It&&!!y.sheenColorMap,gt=It&&!!y.sheenRoughnessMap,Tt=!!y.specularMap,Dt=!!y.specularColorMap,G=!!y.specularIntensityMap,wt=Ft&&!!y.transmissionMap,Lt=Ft&&!!y.thicknessMap,D=!!y.gradientMap,z=!!y.alphaMap,Y=y.alphaTest>0,F=!!y.alphaHash,lt=!!y.extensions,nt=$i;y.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(nt=i.toneMapping);let mt=Ot?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ut={shaderID:vt,shaderType:y.type,shaderName:y.name,vertexShader:xt,fragmentShader:$,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:et,batching:Jt,batchingColor:Jt&&I._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&I.instanceColor!==null,instancingMorph:Bt&&I.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:nn.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Vt,matcap:Nt,envMap:le,envMapMode:le&&q.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?mt.length-1:null,envMapSize:Ot?mt[0].width:null,aoMap:Xt,lightMap:Kt,bumpMap:ue,normalMap:qt,displacementMap:me,emissiveMap:Wt,normalMapObjectSpace:qt&&y.normalMapType===W0,normalMapTangentSpace:qt&&y.normalMapType===Do,packedNormalMap:qt&&y.normalMapType===Do&&HM(y.normalMap.format),metalnessMap:de,roughnessMap:se,anisotropy:Se,anisotropyMap:jt,clearcoat:j,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:we,diffuseRoughnessMap:ct,dispersion:xe,retroreflection:re,iridescence:Gt,iridescenceMap:pt,iridescenceThicknessMap:Ct,sheen:It,sheenColorMap:zt,sheenRoughnessMap:gt,specularMap:Tt,specularColorMap:Dt,specularIntensityMap:G,transmission:Ft,transmissionMap:wt,thicknessMap:Lt,gradientMap:D,opaque:y.transparent===!1&&y.blending===Po&&y.alphaToCoverage===!1,alphaMap:z,alphaTest:Y,alphaHash:F,combine:y.combine,mapUv:Vt&&h(y.map.channel),aoMapUv:Xt&&h(y.aoMap.channel),lightMapUv:Kt&&h(y.lightMap.channel),bumpMapUv:ue&&h(y.bumpMap.channel),normalMapUv:qt&&h(y.normalMap.channel),displacementMapUv:me&&h(y.displacementMap.channel),emissiveMapUv:Wt&&h(y.emissiveMap.channel),metalnessMapUv:de&&h(y.metalnessMap.channel),roughnessMapUv:se&&h(y.roughnessMap.channel),anisotropyMapUv:jt&&h(y.anisotropyMap.channel),clearcoatMapUv:N&&h(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&h(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&h(y.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&h(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&h(y.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&h(y.sheenColorMap.channel),sheenRoughnessMapUv:gt&&h(y.sheenRoughnessMap.channel),specularMapUv:Tt&&h(y.specularMap.channel),specularColorMapUv:Dt&&h(y.specularColorMap.channel),specularIntensityMapUv:G&&h(y.specularIntensityMap.channel),transmissionMapUv:wt&&h(y.transmissionMap.channel),thicknessMapUv:Lt&&h(y.thicknessMap.channel),alphaMapUv:z&&h(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(qt||Se),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Vt||z),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&qt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ot,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:ht,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:B.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Vt&&y.map.isVideoTexture===!0&&nn.getTransfer(y.map.colorSpace)===gn,decodeVideoTextureEmissive:Wt&&y.emissiveMap.isVideoTexture===!0&&nn.getTransfer(y.emissiveMap.colorSpace)===gn,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qe,flipSided:y.side===Xn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:lt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&y.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function x(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)_.push(R),_.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(g(_,y),v(_,y),_.push(i.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function g(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapPMREM),y.push(_.envMapMaxLod),y.push(_.envMapSize),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.diffuseRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.numSunLights),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numSunLightShadows),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.numLightProbeGrids),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function v(y,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function b(y){let _=d[y.type],R;if(_){let A=ps[_];R=am.clone(A.uniforms)}else R=y.uniforms;return R}function T(y,_){let R=u.get(_);return R!==void 0?++R.usedTimes:(R=new BM(i,_,y,s),c.push(R),u.set(_,R)),R}function M(y){if(--y.usedTimes===0){let _=c.indexOf(y);c[_]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function S(y){a.remove(y)}function p(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:b,acquireProgram:T,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:p}}function VM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function WM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Em(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,m,x,g,v){let b=i[t];return b===void 0?(b={id:d.id,object:d,geometry:h,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:v},i[t]=b):(b.id=d.id,b.object=d,b.geometry=h,b.material=m,b.materialVariant=o(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=g,b.group=v),t++,b}function l(d,h,m,x,g,v,b){b.reversedDepth===!0&&(g=-g);let T=a(d,h,m,x,g,v);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):e.push(T)}function c(d,h,m,x,g,v){let b=a(d,h,m,x,g,v);m.transmission>0?n.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function u(d,h){e.length>1&&e.sort(d||WM),n.length>1&&n.sort(h||Em),s.length>1&&s.sort(h||Em)}function f(){for(let d=t,h=i.length;d<h;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function XM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Cm,i.set(n,[o])):s>=r.length?(o=new Cm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function YM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new $t};break;case"SpotLight":e={position:new W,direction:new W,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function qM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var KM=0;function ZM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $M(i){let t=new YM,e=qM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new Ne,o=new Ne;function a(c){let u=0,f=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let h=0,m=0,x=0,g=0,v=0,b=0,T=0,M=0,S=0,p=0,y=0,_=0,R=0,A=0;c.sort(ZM);for(let B=0,k=c.length;B<k;B++){let L=c[B],X=L.color,H=L.intensity,q=L.distance,vt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===or?vt=L.shadow.map.texture:vt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=X.r*H,f+=X.g*H,d+=X.b*H;else if(L.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(L.sh.coefficients[et],H);A++}else if(L.isSunLight){let et=t.get(L);if(et.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let U=L.shadow,P=e.get(L);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[m]=P,n.sunShadowMap[m]=vt;let ht=U.getViewportCount();for(let xt=0;xt<ht;xt++)n.sunShadowMatrix[x+xt]=U.getMatrix(xt),n.sunShadowCascade[x+xt]=U._cascadeData[xt];x+=ht,m++}n.sun[h]=et,h++}else if(L.isDirectionalLight){let et=t.get(L);if(et.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let U=L.shadow,P=e.get(L);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,n.directionalShadow[g]=P,n.directionalShadowMap[g]=vt,n.directionalShadowMatrix[g]=L.shadow.matrix,S++}n.directional[g]=et,g++}else if(L.isSpotLight){let et=t.get(L);et.position.setFromMatrixPosition(L.matrixWorld),et.color.copy(X).multiplyScalar(H),et.distance=q,et.coneCos=Math.cos(L.angle),et.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),et.decay=L.decay,n.spot[b]=et;let U=L.shadow;if(L.map&&(n.spotLightMap[_]=L.map,_++,U.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[b]=U.matrix,L.castShadow){let P=e.get(L);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,n.spotShadow[b]=P,n.spotShadowMap[b]=vt,y++}b++}else if(L.isRectAreaLight){let et=t.get(L);et.color.copy(X).multiplyScalar(H),et.halfWidth.set(L.width*.5,0,0),et.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=et,T++}else if(L.isPointLight){let et=t.get(L);if(et.color.copy(L.color).multiplyScalar(L.intensity),et.distance=L.distance,et.decay=L.decay,L.castShadow){let U=L.shadow,P=e.get(L);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,P.shadowCameraNear=U.camera.near,P.shadowCameraFar=U.camera.far,n.pointShadow[v]=P,n.pointShadowMap[v]=vt,n.pointShadowMatrix[v]=L.shadow.matrix,p++}n.point[v]=et,v++}else if(L.isHemisphereLight){let et=t.get(L);et.skyColor.copy(L.color).multiplyScalar(H),et.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[M]=et,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let I=n.hash;(I.sunLength!==h||I.directionalLength!==g||I.pointLength!==v||I.spotLength!==b||I.rectAreaLength!==T||I.hemiLength!==M||I.numSunShadows!==m||I.numDirectionalShadows!==S||I.numPointShadows!==p||I.numSpotShadows!==y||I.numSpotMaps!==_||I.numLightProbes!==A)&&(n.sun.length=h,n.directional.length=g,n.spot.length=b,n.rectArea.length=T,n.point.length=v,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=p,n.pointShadowMap.length=p,n.pointShadowMatrix.length=p,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,I.sunLength=h,I.directionalLength=g,I.pointLength=v,I.spotLength=b,I.rectAreaLength=T,I.hemiLength=M,I.numSunShadows=m,I.numDirectionalShadows=S,I.numPointShadows=p,I.numSpotShadows=y,I.numSpotMaps=_,I.numLightProbes=A,n.version=KM++)}function l(c,u){let f=0,d=0,h=0,m=0,x=0,g=0,v=u.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){let M=c[b];if(M.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(v),f++}else if(M.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),d++}else if(M.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),m++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(v),o.identity(),r.copy(M.matrixWorld),r.premultiply(v),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=n.point[h];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(v),h++}else if(M.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(v),g++}}}return{setup:a,setupView:l,state:n}}function Rm(i){let t=new $M(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function JM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Rm(i),t.set(s,[a])):r>=o.length?(a=new Rm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var jM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tb=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],eb=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Pm=new Ne,al=new W,xd=new W;function nb(i,t,e){let n=new hs,s=new ne,r=new ne,o=new un,a=new $c,l=new Jc,c={},u=e.maxTextureSize,f={[Zn]:Xn,[Xn]:Zn,[qe]:qe},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:jM,fragmentShader:QM}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let m=new vn;m.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ie(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$a;let v=this.type;this.render=function(p,y,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||p.length===0)return;this.type===T0&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$a);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ds),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=v!==this.type;k&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(X=>X.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,X=p.length;L<X;L++){let H=p[L],q=H.shadow;if(q===void 0){De("WebGLShadowMap:",H,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let vt=q.getFrameExtents();s.multiply(vt),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/vt.x),s.x=r.x*vt.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/vt.y),s.y=r.y*vt.y,q.mapSize.y=r.y));let et=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=et,q.map===null||k===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ro){if(H.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ri(s.x,s.y,{format:or,type:zi,minFilter:kn,magFilter:kn,generateMipmaps:!1}),q.map.texture.name=H.name+".shadowMap",q.map.depthTexture=new Ls(s.x,s.y,Ji),q.map.depthTexture.name=H.name+".shadowMapDepth",q.map.depthTexture.format=Rs,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ti,q.map.depthTexture.magFilter=ti}else H.isPointLight?(q.map=new cl(s.x),q.map.depthTexture=new Ia(s.x,os)):(q.map=new ri(s.x,s.y),q.map.depthTexture=new Ls(s.x,s.y,os)),q.map.depthTexture.name=H.name+".shadowMap",q.map.depthTexture.format=Rs,this.type===$a?(q.map.depthTexture.compareFunction=et?Qf:jf,q.map.depthTexture.minFilter=kn,q.map.depthTexture.magFilter=kn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ti,q.map.depthTexture.magFilter=ti);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let U=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();H.isPointLight!==!0&&q.updateMatrices(H,_);let P=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:_.layers;for(let ht=0;ht<U;ht++){let xt=q.getCamera(ht);if(H.isPointLight){let $=q.camera,K=q.matrix,Z=H.distance||$.far;Z!==$.far&&($.far=Z,$.updateProjectionMatrix()),al.setFromMatrixPosition(H.matrixWorld),$.position.copy(al),xd.copy($.position),xd.add(tb[ht]),$.up.copy(eb[ht]),$.lookAt(xd),$.updateMatrixWorld(),K.makeTranslation(-al.x,-al.y,-al.z),Pm.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Pm,$.coordinateSystem,$.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(q.map),i.clear());let $=q.getViewport(ht);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),B.viewport(o)}n=q.getFrustum(ht),M(y,_,xt,H,P,this.type)}q.isPointLightShadow!==!0&&this.type===Ro&&b(q,_),q.needsUpdate=!1}v=this.type,g.needsUpdate=!1,i.setRenderTarget(R,A,I)};function b(p,y){let _=t.update(x);d.defines.VSM_SAMPLES!==p.blurSamples&&(d.defines.VSM_SAMPLES=p.blurSamples,h.defines.VSM_SAMPLES=p.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),p.mapPass===null?p.mapPass=new ri(s.x,s.y,{format:or,type:zi}):(p.mapPass.width!==p.map.width||p.mapPass.height!==p.map.height)&&p.mapPass.setSize(p.map.width,p.map.height),d.uniforms.shadow_pass.value=p.map.depthTexture,d.uniforms.resolution.value.set(p.map.width,p.map.height),d.uniforms.radius.value=p.radius,i.setRenderTarget(p.mapPass),i.clear(),i.renderBufferDirect(y,null,_,d,x,null),h.uniforms.shadow_pass.value=p.mapPass.texture,h.uniforms.resolution.value.set(p.map.width,p.map.height),h.uniforms.radius.value=p.radius,i.setRenderTarget(p.map),i.clear(),i.renderBufferDirect(y,null,_,h,x,null)}function T(p,y,_,R){let A=null,I=_.isPointLight===!0?p.customDistanceMaterial:p.customDepthMaterial;if(I!==void 0)A=I;else if(A=_.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let B=A.uuid,k=y.uuid,L=c[B];L===void 0&&(L={},c[B]=L);let X=L[k];X===void 0&&(X=A.clone(),L[k]=X,y.addEventListener("dispose",S)),A=X}if(A.visible=y.visible,A.wireframe=y.wireframe,R===Ro?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:f[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=i.properties.get(A);B.light=_}return A}function M(p,y,_,R,A,I){if(p.visible===!1)return;if(p.layers.test(A)&&(p.isMesh||p.isLine||p.isPoints)&&(p.castShadow||p.receiveShadow&&I===Ro)&&(!p.frustumCulled||p.intersectsFrustum(n))){p.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,p.matrixWorld);let L=t.update(p),X=p.material;if(Array.isArray(X)){let H=L.groups;for(let q=0,vt=H.length;q<vt;q++){let et=H[q],U=X[et.materialIndex];if(U&&U.visible){let P=T(p,U,R,I);p.onBeforeShadow(i,p,y,_,L,P,et),i.renderBufferDirect(_,null,L,P,p,et),p.onAfterShadow(i,p,y,_,L,P,et)}}}else if(X.visible){let H=T(p,X,R,I);p.onBeforeShadow(i,p,y,_,L,H,null),i.renderBufferDirect(_,null,L,H,p,null),p.onAfterShadow(i,p,y,_,L,H,null)}}let k=p.children;for(let L=0,X=k.length;L<X;L++)M(k[L],y,_,R,A,I)}function S(p){p.target.removeEventListener("dispose",S);for(let _ in c){let R=c[_],A=p.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function ib(i,t){function e(){let G=!1,wt=new un,Lt=null,D=new un(0,0,0,0);return{setMask:function(z){Lt!==z&&!G&&(i.colorMask(z,z,z,z),Lt=z)},setLocked:function(z){G=z},setClear:function(z,Y,F,lt,nt){nt===!0&&(z*=lt,Y*=lt,F*=lt),wt.set(z,Y,F,lt),D.equals(wt)===!1&&(i.clearColor(z,Y,F,lt),D.copy(wt))},reset:function(){G=!1,Lt=null,D.set(-1,0,0,0)}}}function n(){let G=!1,wt=!1,Lt=null,D=null,z=null;return{setReversed:function(Y){if(wt!==Y){let F=t.get("EXT_clip_control");Y?F.clipControlEXT(F.LOWER_LEFT_EXT,F.ZERO_TO_ONE_EXT):F.clipControlEXT(F.LOWER_LEFT_EXT,F.NEGATIVE_ONE_TO_ONE_EXT),wt=Y;let lt=z;z=null,this.setClear(lt)}},getReversed:function(){return wt},setTest:function(Y){Y?ot(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(Y){Lt!==Y&&!G&&(i.depthMask(Y),Lt=Y)},setFunc:function(Y){if(wt&&(Y=tm[Y]),D!==Y){switch(Y){case Rc:i.depthFunc(i.NEVER);break;case Pc:i.depthFunc(i.ALWAYS);break;case Ic:i.depthFunc(i.LESS);break;case fo:i.depthFunc(i.LEQUAL);break;case Lc:i.depthFunc(i.EQUAL);break;case Dc:i.depthFunc(i.GEQUAL);break;case Nc:i.depthFunc(i.GREATER);break;case Fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}D=Y}},setLocked:function(Y){G=Y},setClear:function(Y){z!==Y&&(z=Y,wt&&(Y=1-Y),i.clearDepth(Y))},reset:function(){G=!1,Lt=null,D=null,z=null,wt=!1}}}function s(){let G=!1,wt=null,Lt=null,D=null,z=null,Y=null,F=null,lt=null,nt=null;return{setTest:function(mt){G||(mt?ot(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(mt){wt!==mt&&!G&&(i.stencilMask(mt),wt=mt)},setFunc:function(mt,Ut,ft){(Lt!==mt||D!==Ut||z!==ft)&&(i.stencilFunc(mt,Ut,ft),Lt=mt,D=Ut,z=ft)},setOp:function(mt,Ut,ft){(Y!==mt||F!==Ut||lt!==ft)&&(i.stencilOp(mt,Ut,ft),Y=mt,F=Ut,lt=ft)},setLocked:function(mt){G=mt},setClear:function(mt){nt!==mt&&(i.clearStencil(mt),nt=mt)},reset:function(){G=!1,wt=null,Lt=null,D=null,z=null,Y=null,F=null,lt=null,nt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,m=[],x=null,g=!1,v=null,b=null,T=null,M=null,S=null,p=null,y=null,_=new $t(0,0,0),R=0,A=!1,I=null,B=null,k=null,L=null,X=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,vt=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(vt=parseFloat(/^WebGL (\d)/.exec(et)[1]),q=vt>=1):et.indexOf("OpenGL ES")!==-1&&(vt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),q=vt>=2);let U=null,P={},ht=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),$=new un().fromArray(ht),K=new un().fromArray(xt);function Z(G,wt,Lt,D){let z=new Uint8Array(4),Y=i.createTexture();i.bindTexture(G,Y),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let F=0;F<Lt;F++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,D,0,i.RGBA,i.UNSIGNED_BYTE,z):i.texImage2D(wt+F,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,z);return Y}let Et={};Et[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(fo),ue(!1),qt(Nf),ot(i.CULL_FACE),Xt(Ds);function ot(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function Bt(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Jt(G,wt){return d[G]!==wt?(i.bindFramebuffer(G,wt),d[G]=wt,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=wt),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function Vt(G,wt){let Lt=m,D=!1;if(G){Lt=h.get(wt),Lt===void 0&&(Lt=[],h.set(wt,Lt));let z=G.textures;if(Lt.length!==z.length||Lt[0]!==i.COLOR_ATTACHMENT0){for(let Y=0,F=z.length;Y<F;Y++)Lt[Y]=i.COLOR_ATTACHMENT0+Y;Lt.length=z.length,D=!0}}else Lt[0]!==i.BACK&&(Lt[0]=i.BACK,D=!0);D&&i.drawBuffers(Lt)}function Nt(G){return x!==G?(i.useProgram(G),x=G,!0):!1}let le={[fs]:i.FUNC_ADD,[A0]:i.FUNC_SUBTRACT,[E0]:i.FUNC_REVERSE_SUBTRACT};le[C0]=i.MIN,le[R0]=i.MAX;let Ot={[hu]:i.ZERO,[Ja]:i.ONE,[P0]:i.SRC_COLOR,[ja]:i.SRC_ALPHA,[F0]:i.SRC_ALPHA_SATURATE,[N0]:i.DST_COLOR,[L0]:i.DST_ALPHA,[I0]:i.ONE_MINUS_SRC_COLOR,[Of]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[D0]:i.ONE_MINUS_DST_ALPHA,[U0]:i.CONSTANT_COLOR,[O0]:i.ONE_MINUS_CONSTANT_COLOR,[z0]:i.CONSTANT_ALPHA,[B0]:i.ONE_MINUS_CONSTANT_ALPHA};function Xt(G,wt,Lt,D,z,Y,F,lt,nt,mt){if(G===Ds){g===!0&&(Bt(i.BLEND),g=!1);return}if(g===!1&&(ot(i.BLEND),g=!0),G!==uu){if(G!==v||mt!==A){if((b!==fs||S!==fs)&&(i.blendEquation(i.FUNC_ADD),b=fs,S=fs),mt)switch(G){case Po:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFunc(i.ONE,i.ONE);break;case Ff:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Fe("WebGLState: Invalid blending: ",G);break}else switch(G){case Po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ff:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uf:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",G);break}T=null,M=null,p=null,y=null,_.set(0,0,0),R=0,v=G,A=mt}return}z=z||wt,Y=Y||Lt,F=F||D,(wt!==b||z!==S)&&(i.blendEquationSeparate(le[wt],le[z]),b=wt,S=z),(Lt!==T||D!==M||Y!==p||F!==y)&&(i.blendFuncSeparate(Ot[Lt],Ot[D],Ot[Y],Ot[F]),T=Lt,M=D,p=Y,y=F),(lt.equals(_)===!1||nt!==R)&&(i.blendColor(lt.r,lt.g,lt.b,nt),_.copy(lt),R=nt),v=G,A=!1}function Kt(G,wt){G.side===qe?Bt(i.CULL_FACE):ot(i.CULL_FACE);let Lt=G.side===Xn;wt&&(Lt=!Lt),ue(Lt),G.blending===Po&&G.transparent===!1?Xt(Ds):Xt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let D=G.stencilWrite;a.setTest(D),D&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Wt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(G){I!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),I=G)}function qt(G){G!==S0?(ot(i.CULL_FACE),G!==B&&(G===Nf?i.cullFace(i.BACK):G===w0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),B=G}function me(G){G!==k&&(q&&i.lineWidth(G),k=G)}function Wt(G,wt,Lt){G?(ot(i.POLYGON_OFFSET_FILL),(L!==wt||X!==Lt)&&(L=wt,X=Lt,o.getReversed()&&(wt=-wt,Lt=-Lt),i.polygonOffset(wt,Lt))):Bt(i.POLYGON_OFFSET_FILL)}function de(G){G?ot(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function se(G){G===void 0&&(G=i.TEXTURE0+H-1),U!==G&&(i.activeTexture(G),U=G)}function Se(G,wt,Lt){Lt===void 0&&(U===null?Lt=i.TEXTURE0+H-1:Lt=U);let D=P[Lt];D===void 0&&(D={type:void 0,texture:void 0},P[Lt]=D),(D.type!==G||D.texture!==wt)&&(U!==Lt&&(i.activeTexture(Lt),U=Lt),i.bindTexture(G,wt||Et[G]),D.type=G,D.texture=wt)}function j(){let G=P[U];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function re(){try{i.texSubImage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function Gt(){try{i.texSubImage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function jt(){try{i.texStorage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function N(){try{i.texStorage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function w(){try{i.texImage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function V(){try{i.texImage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function ct(G){return f[G]!==void 0?f[G]:i.getParameter(G)}function pt(G,wt){f[G]!==wt&&(i.pixelStorei(G,wt),f[G]=wt)}function Ct(G){$.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),$.copy(G))}function zt(G){K.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),K.copy(G))}function gt(G,wt){let Lt=c.get(wt);Lt===void 0&&(Lt=new WeakMap,c.set(wt,Lt));let D=Lt.get(G);D===void 0&&(D=i.getUniformBlockIndex(wt,G.name),i.uniformBlockBinding(wt,D,D),Lt.set(G,D))}function Tt(G,wt,Lt){let z=c.get(wt).get(G);l[z]!==Lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,z,Lt),l[z]=Lt)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},U=null,P={},d={},l={},h=new WeakMap,m=[],x=null,g=!1,v=null,b=null,T=null,M=null,S=null,p=null,y=null,_=new $t(0,0,0),R=0,A=!1,I=null,B=null,k=null,L=null,X=null,$.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Bt,bindFramebuffer:Jt,drawBuffers:Vt,useProgram:Nt,setBlending:Xt,setMaterial:Kt,setFlipSided:ue,setCullFace:qt,setLineWidth:me,setPolygonOffset:Wt,setScissorTest:de,activeTexture:se,bindTexture:Se,unbindTexture:j,compressedTexImage2D:we,compressedTexImage3D:xe,texImage2D:w,texImage3D:V,pixelStorei:pt,getParameter:ct,updateUBOMapping:gt,uniformBlockBinding:Tt,texStorage2D:jt,texStorage3D:N,texSubImage2D:re,texSubImage3D:Gt,compressedTexSubImage2D:It,compressedTexSubImage3D:Ft,scissor:Ct,viewport:zt,reset:Dt}}function sb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,u=new WeakMap,f=new Set,d,h=new WeakMap,m=new Set,x=new FinalizationRegistry(N=>m.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,w){return g?new OffscreenCanvas(N,w):Sa("canvas")}function b(N,w,V){let ct=1,pt=jt(N);if((pt.width>V||pt.height>V)&&(ct=V/Math.max(pt.width,pt.height)),ct<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Ct=Math.floor(ct*pt.width),zt=Math.floor(ct*pt.height);d===void 0&&(d=v(Ct,zt));let gt=w?v(Ct,zt):d;return gt.width=Ct,gt.height=zt,gt.getContext("2d").drawImage(N,0,0,Ct,zt),De("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Ct+"x"+zt+")."),gt}else return"data"in N&&De("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),N;return N}function T(N){return N.generateMipmaps}function M(N){i.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function p(N,w,V,ct,pt,Ct=!1){if(N!==null){if(i[N]!==void 0)return i[N];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let zt;ct&&(zt=t.get("EXT_texture_norm16"),zt||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=w;if(w===i.RED&&(V===i.FLOAT&&(gt=i.R32F),V===i.HALF_FLOAT&&(gt=i.R16F),V===i.UNSIGNED_BYTE&&(gt=i.R8),V===i.UNSIGNED_SHORT&&zt&&(gt=zt.R16_EXT),V===i.SHORT&&zt&&(gt=zt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(gt=i.R8UI),V===i.UNSIGNED_SHORT&&(gt=i.R16UI),V===i.UNSIGNED_INT&&(gt=i.R32UI),V===i.BYTE&&(gt=i.R8I),V===i.SHORT&&(gt=i.R16I),V===i.INT&&(gt=i.R32I)),w===i.RG&&(V===i.FLOAT&&(gt=i.RG32F),V===i.HALF_FLOAT&&(gt=i.RG16F),V===i.UNSIGNED_BYTE&&(gt=i.RG8),V===i.UNSIGNED_SHORT&&zt&&(gt=zt.RG16_EXT),V===i.SHORT&&zt&&(gt=zt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(gt=i.RG8UI),V===i.UNSIGNED_SHORT&&(gt=i.RG16UI),V===i.UNSIGNED_INT&&(gt=i.RG32UI),V===i.BYTE&&(gt=i.RG8I),V===i.SHORT&&(gt=i.RG16I),V===i.INT&&(gt=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(gt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(gt=i.RGB16UI),V===i.UNSIGNED_INT&&(gt=i.RGB32UI),V===i.BYTE&&(gt=i.RGB8I),V===i.SHORT&&(gt=i.RGB16I),V===i.INT&&(gt=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(gt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(gt=i.RGBA16UI),V===i.UNSIGNED_INT&&(gt=i.RGBA32UI),V===i.BYTE&&(gt=i.RGBA8I),V===i.SHORT&&(gt=i.RGBA16I),V===i.INT&&(gt=i.RGBA32I)),w===i.RGB&&(V===i.UNSIGNED_SHORT&&zt&&(gt=zt.RGB16_EXT),V===i.SHORT&&zt&&(gt=zt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(gt=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(gt=i.R11F_G11F_B10F)),w===i.RGBA){let Tt=Ct?ba:nn.getTransfer(pt);V===i.FLOAT&&(gt=i.RGBA32F),V===i.HALF_FLOAT&&(gt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(gt=Tt===gn?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&zt&&(gt=zt.RGBA16_EXT),V===i.SHORT&&zt&&(gt=zt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(gt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(gt=i.RGB5_A1)}return(gt===i.R16F||gt===i.R32F||gt===i.RG16F||gt===i.RG32F||gt===i.RGBA16F||gt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function y(N,w){let V;return N?w===null||w===os||w===Lr?V=i.DEPTH24_STENCIL8:w===Ji?V=i.DEPTH32F_STENCIL8:w===Lo&&(V=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===os||w===Lr?V=i.DEPTH_COMPONENT24:w===Ji?V=i.DEPTH_COMPONENT32F:w===Lo&&(V=i.DEPTH_COMPONENT16),V}function _(N,w){return T(N)===!0||N.isFramebufferTexture&&N.minFilter!==ti&&N.minFilter!==kn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function R(N){let w=new WeakRef(N);n.get(N).__ref=w,m.add(w),x.register(N,w,w)}function A(N){let w=n.get(N).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function I(N){k(N.target)}function B(N){L(N.target)}function k(N){N.removeEventListener("dispose",I),A(N),H(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function L(N){N.removeEventListener("dispose",B),A(N),vt(N)}function X(){for(let N of m){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):k(w))}m.clear(),f.clear()}function H(N){let w=n.get(N);if(w.__webglInit===void 0)return;let V=N.source,ct=h.get(V);if(ct){let pt=ct[w.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&q(N),Object.keys(ct).length===0&&h.delete(V)}n.remove(N)}function q(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let V=N.source,ct=h.get(V);delete ct[w.__cacheKey],o.memory.textures--}function vt(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=N.depthTexture;if(V&&V.renderTarget===N&&k(V),N.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(w.__webglFramebuffer[pt]))for(let Ct=0;Ct<w.__webglFramebuffer[pt].length;Ct++)i.deleteFramebuffer(w.__webglFramebuffer[pt][Ct]);else i.deleteFramebuffer(w.__webglFramebuffer[pt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[pt])}else{if(Array.isArray(w.__webglFramebuffer))for(let pt=0;pt<w.__webglFramebuffer.length;pt++)i.deleteFramebuffer(w.__webglFramebuffer[pt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let pt=0;pt<w.__webglColorRenderbuffer.length;pt++)w.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[pt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ct=N.textures;for(let pt=0,Ct=ct.length;pt<Ct;pt++){let zt=n.get(ct[pt]);zt.__webglTexture&&(i.deleteTexture(zt.__webglTexture),o.memory.textures--),n.remove(ct[pt])}n.remove(N)}let et=0;function U(){et=0}function P(){return et}function ht(N){et=N}function xt(){let N=et;return N>=s.maxTextures&&De("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),et+=1,N}function $(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function K(N,w){let V=n.get(N);if(N.isVideoTexture&&It(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&V.__version!==N.version){let ct=N.image;if(ct===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(V,N,w);return}}else N.isExternalTexture&&(V.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function Z(N,w){let V=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){Kt(V,N,w);return}else N.isExternalTexture&&(V.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function Et(N,w){let V=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){Kt(V,N,w);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function ot(N,w){let V=n.get(N);if(N.version>0&&V.__version!==N.version){ue(V,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let Bt={[Xi]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[Uc]:i.MIRRORED_REPEAT},Jt={[ti]:i.NEAREST,[G0]:i.NEAREST_MIPMAP_NEAREST,[tl]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[mu]:i.LINEAR_MIPMAP_NEAREST,[Ns]:i.LINEAR_MIPMAP_LINEAR},Vt={[Y0]:i.NEVER,[td]:i.ALWAYS,[q0]:i.LESS,[jf]:i.LEQUAL,[K0]:i.EQUAL,[Qf]:i.GEQUAL,[Z0]:i.GREATER,[$0]:i.NOTEQUAL};function Nt(N,w){if(w.type===Ji&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===kn||w.magFilter===mu||w.magFilter===tl||w.magFilter===Ns||w.minFilter===kn||w.minFilter===mu||w.minFilter===tl||w.minFilter===Ns)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Bt[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Bt[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Bt[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Jt[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Jt[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Vt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ti||w.minFilter!==tl&&w.minFilter!==Ns||w.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function le(N,w){let V=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",I),R(w));let ct=w.source,pt=h.get(ct);pt===void 0&&(pt={},h.set(ct,pt));let Ct=$(w);if(Ct!==N.__cacheKey){pt[Ct]===void 0&&(pt[Ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),pt[Ct].usedTimes++;let zt=pt[N.__cacheKey];zt!==void 0&&(pt[N.__cacheKey].usedTimes--,zt.usedTimes===0&&q(w)),N.__cacheKey=Ct,N.__webglTexture=pt[Ct].texture}return V}function Ot(N,w,V){return Math.floor(Math.floor(N/V)/w)}function Xt(N,w,V,ct){let Ct=N.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,V,ct,w.data);else{Ct.sort((G,wt)=>G.start-wt.start);let zt=0;for(let G=1;G<Ct.length;G++){let wt=Ct[zt],Lt=Ct[G],D=wt.start+wt.count,z=Ot(Lt.start,w.width,4),Y=Ot(wt.start,w.width,4);Lt.start<=D+1&&z===Y&&Ot(Lt.start+Lt.count-1,w.width,4)===z?wt.count=Math.max(wt.count,Lt.start+Lt.count-wt.start):(++zt,Ct[zt]=Lt)}Ct.length=zt+1;let gt=e.getParameter(i.UNPACK_ROW_LENGTH),Tt=e.getParameter(i.UNPACK_SKIP_PIXELS),Dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let G=0,wt=Ct.length;G<wt;G++){let Lt=Ct[G],D=Math.floor(Lt.start/4),z=Math.ceil(Lt.count/4),Y=D%w.width,F=Math.floor(D/w.width),lt=z,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Y,F,lt,nt,V,ct,w.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,gt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function Kt(N,w,V){let ct=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ct=i.TEXTURE_3D);let pt=le(N,w),Ct=w.source;e.bindTexture(ct,N.__webglTexture,i.TEXTURE0+V);let zt=n.get(Ct);if(Ct.version!==zt.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let nt=nn.getPrimaries(nn.workingColorSpace),mt=w.colorSpace===Us?null:nn.getPrimaries(w.colorSpace),Ut=w.colorSpace===Us||nt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Tt=b(w.image,!1,s.maxTextureSize);Tt=Ft(w,Tt);let Dt=r.convert(w.format,w.colorSpace),G=r.convert(w.type),wt=p(w.internalFormat,Dt,G,w.normalized,w.colorSpace,w.isVideoTexture);Nt(ct,w);let Lt,D=w.mipmaps,z=w.isVideoTexture!==!0,Y=zt.__version===void 0||pt===!0,F=Ct.dataReady,lt=_(w,Tt);if(w.isDepthTexture)wt=y(w.format===Fs,w.type),Y&&(z?e.texStorage2D(i.TEXTURE_2D,1,wt,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,wt,Tt.width,Tt.height,0,Dt,G,null));else if(w.isDataTexture)if(D.length>0){z&&Y&&e.texStorage2D(i.TEXTURE_2D,lt,wt,D[0].width,D[0].height);for(let nt=0,mt=D.length;nt<mt;nt++)Lt=D[nt],z?F&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Lt.width,Lt.height,Dt,G,Lt.data):e.texImage2D(i.TEXTURE_2D,nt,wt,Lt.width,Lt.height,0,Dt,G,Lt.data);w.generateMipmaps=!1}else z?(Y&&e.texStorage2D(i.TEXTURE_2D,lt,wt,Tt.width,Tt.height),F&&Xt(w,Tt,Dt,G)):e.texImage2D(i.TEXTURE_2D,0,wt,Tt.width,Tt.height,0,Dt,G,Tt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){z&&Y&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,wt,D[0].width,D[0].height,Tt.depth);for(let nt=0,mt=D.length;nt<mt;nt++)if(Lt=D[nt],w.format!==as)if(Dt!==null)if(z){if(F)if(w.layerUpdates.size>0){let Ut=hd(Lt.width,Lt.height,w.format,w.type);for(let ft of w.layerUpdates){let Q=Lt.data.subarray(ft*Ut/Lt.data.BYTES_PER_ELEMENT,(ft+1)*Ut/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,ft,Lt.width,Lt.height,1,Dt,Q)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Lt.width,Lt.height,Tt.depth,Dt,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,wt,Lt.width,Lt.height,Tt.depth,0,Lt.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Lt.width,Lt.height,Tt.depth,Dt,G,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,wt,Lt.width,Lt.height,Tt.depth,0,Dt,G,Lt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{z&&Y&&e.texStorage2D(i.TEXTURE_2D,lt,wt,D[0].width,D[0].height);for(let nt=0,mt=D.length;nt<mt;nt++)Lt=D[nt],w.format!==as?Dt!==null?z?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Lt.width,Lt.height,Dt,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,wt,Lt.width,Lt.height,0,Lt.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?F&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Lt.width,Lt.height,Dt,G,Lt.data):e.texImage2D(i.TEXTURE_2D,nt,wt,Lt.width,Lt.height,0,Dt,G,Lt.data)}else if(w.isDataArrayTexture)if(z){if(Y&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,wt,Tt.width,Tt.height,Tt.depth),F)if(w.layerUpdates.size>0){let nt=hd(Tt.width,Tt.height,w.format,w.type);for(let mt of w.layerUpdates){let Ut=Tt.data.subarray(mt*nt/Tt.data.BYTES_PER_ELEMENT,(mt+1)*nt/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,Tt.width,Tt.height,1,Dt,G,Ut)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Dt,G,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,Tt.width,Tt.height,Tt.depth,0,Dt,G,Tt.data);else if(w.isData3DTexture)z?(Y&&e.texStorage3D(i.TEXTURE_3D,lt,wt,Tt.width,Tt.height,Tt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Dt,G,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,wt,Tt.width,Tt.height,Tt.depth,0,Dt,G,Tt.data);else if(w.isFramebufferTexture){if(Y)if(z)e.texStorage2D(i.TEXTURE_2D,lt,wt,Tt.width,Tt.height);else{let nt=Tt.width,mt=Tt.height;for(let Ut=0;Ut<lt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,wt,nt,mt,0,Dt,G,null),nt>>=1,mt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let nt=i.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),Tt.parentNode!==nt){nt.appendChild(Tt),f.add(w),nt.onpaint=mt=>{let Ut=mt.changedElements;for(let ft of f)Ut.includes(ft.image)&&(ft.needsUpdate=!0)},nt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Tt);else{let Ut=i.RGBA,ft=i.RGBA,Q=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ut,ft,Q,Tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(D.length>0){if(z&&Y){let nt=jt(D[0]);e.texStorage2D(i.TEXTURE_2D,lt,wt,nt.width,nt.height)}for(let nt=0,mt=D.length;nt<mt;nt++)Lt=D[nt],z?F&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Dt,G,Lt):e.texImage2D(i.TEXTURE_2D,nt,wt,Dt,G,Lt);w.generateMipmaps=!1}else if(z){if(Y){let nt=jt(Tt);e.texStorage2D(i.TEXTURE_2D,lt,wt,nt.width,nt.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,G,Tt)}else e.texImage2D(i.TEXTURE_2D,0,wt,Dt,G,Tt);T(w)&&w.mipmapsAutoUpdate===!0&&M(ct),zt.__version=Ct.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function ue(N,w,V){if(w.image.length!==6)return;let ct=le(N,w),pt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+V);let Ct=n.get(pt);if(pt.version!==Ct.__version||ct===!0){e.activeTexture(i.TEXTURE0+V);let zt=nn.getPrimaries(nn.workingColorSpace),gt=w.colorSpace===Us?null:nn.getPrimaries(w.colorSpace),Tt=w.colorSpace===Us||zt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Dt=w.isCompressedTexture||w.image[0].isCompressedTexture,G=w.image[0]&&w.image[0].isDataTexture,wt=[];for(let ft=0;ft<6;ft++)!Dt&&!G?wt[ft]=b(w.image[ft],!0,s.maxCubemapSize):wt[ft]=G?w.image[ft].image:w.image[ft],wt[ft]=Ft(w,wt[ft]);let Lt=wt[0],D=r.convert(w.format,w.colorSpace),z=r.convert(w.type),Y=p(w.internalFormat,D,z,w.normalized,w.colorSpace),F=w.isVideoTexture!==!0,lt=Ct.__version===void 0||ct===!0,nt=pt.dataReady,mt=_(w,Lt);Nt(i.TEXTURE_CUBE_MAP,w);let Ut;if(w.isDepthTexture){if(Y=y(w.format===Fs,w.type),lt)if(F)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Y,Lt.width,Lt.height);else for(let ft=0;ft<6;ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Y,Lt.width,Lt.height,0,D,z,null)}else if(Dt){F&&lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Y,Lt.width,Lt.height);for(let ft=0;ft<6;ft++){Ut=wt[ft].mipmaps;for(let Q=0;Q<Ut.length;Q++){let _t=Ut[Q];w.format!==as?D!==null?F?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Q,0,0,_t.width,_t.height,D,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Q,Y,_t.width,_t.height,0,_t.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Q,0,0,_t.width,_t.height,D,z,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Q,Y,_t.width,_t.height,0,D,z,_t.data)}}}else{if(Ut=w.mipmaps,F&&lt){Ut.length>0&&mt++;let ft=jt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Y,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(G){F?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,wt[ft].width,wt[ft].height,D,z,wt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Y,wt[ft].width,wt[ft].height,0,D,z,wt[ft].data);for(let Q=0;Q<Ut.length;Q++){let st=Ut[Q].image[ft].image;F?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Q+1,0,0,st.width,st.height,D,z,st.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Q+1,Y,st.width,st.height,0,D,z,st.data)}}else{F?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,D,z,wt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Y,D,z,wt[ft]);for(let Q=0;Q<Ut.length;Q++){let _t=Ut[Q];F?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Q+1,0,0,D,z,_t.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Q+1,Y,D,z,_t.image[ft])}}}T(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Ct.__version=pt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function qt(N,w,V,ct,pt,Ct){let zt=r.convert(V.format,V.colorSpace),gt=r.convert(V.type),Tt=p(V.internalFormat,zt,gt,V.normalized,V.colorSpace),Dt=n.get(w),G=n.get(V);if(G.__renderTarget=w,!Dt.__hasExternalTextures){let wt=Math.max(1,w.width>>Ct),Lt=Math.max(1,w.height>>Ct);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Ct,Tt,wt,Lt,w.depth,0,zt,gt,null):e.texImage2D(pt,Ct,Tt,wt,Lt,0,zt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,pt,G.__webglTexture,0,re(w)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,pt,G.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(N,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let ct=w.depthTexture,pt=ct&&ct.isDepthTexture?ct.type:null,Ct=y(w.stencilBuffer,pt),zt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Gt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(w),Ct,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(w),Ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,N)}else{let ct=w.textures;for(let pt=0;pt<ct.length;pt++){let Ct=ct[pt],zt=r.convert(Ct.format,Ct.colorSpace),gt=r.convert(Ct.type),Tt=p(Ct.internalFormat,zt,gt,Ct.normalized,Ct.colorSpace);Gt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(w),Tt,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(w),Tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(N,w,V){let ct=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(w.depthTexture);pt.__renderTarget=w;let Ct=ct?w.depthTexture.image[0]:w.depthTexture.image;(!pt.__webglTexture||Ct.width!==w.width||Ct.height!==w.height)&&(Ct.width=w.width,Ct.height=w.height,w.depthTexture.needsUpdate=!0),ct?ot(w.depthTexture,0):K(w.depthTexture,0);let zt=pt.__webglTexture,gt=re(w),Tt=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Dt=w.depthTexture.format===Fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Rs)Gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,Tt,zt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,Tt,zt,0);else if(w.depthTexture.format===Fs)Gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,Tt,zt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,Tt,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(N){let w=n.get(N),V=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let ct=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ct){let pt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ct.removeEventListener("dispose",pt)};ct.addEventListener("dispose",pt),w.__depthDisposeCallback=pt}w.__boundDepthTexture=ct}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let ct=0;ct<6;ct++)Wt(w.__webglFramebuffer[ct],N,ct);else N.texture.mipmaps.length>0?Wt(w.__webglFramebuffer[0],N,0):Wt(w.__webglFramebuffer,N,0);else if(V){w.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ct]),w.__webglDepthbuffer[ct]===void 0)w.__webglDepthbuffer[ct]=i.createRenderbuffer(),me(w.__webglDepthbuffer[ct],N,!1);else{let pt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=w.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Ct)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),me(w.__webglDepthbuffer,N,!1);else{let pt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(N,w,V){let ct=n.get(N);w!==void 0&&qt(ct.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&de(N)}function Se(N){let w=N.texture,V=n.get(N),ct=n.get(w);N.addEventListener("dispose",B),R(N);let pt=N.textures,Ct=N.isWebGLCubeRenderTarget===!0,zt=pt.length>1;if(zt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=w.version,o.memory.textures++),Ct){V.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(w.mipmaps.length>0){V.__webglFramebuffer[gt]=[];for(let Tt=0;Tt<w.mipmaps.length;Tt++)V.__webglFramebuffer[gt][Tt]=i.createFramebuffer()}else V.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let gt=0;gt<w.mipmaps.length;gt++)V.__webglFramebuffer[gt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(zt)for(let gt=0,Tt=pt.length;gt<Tt;gt++){let Dt=n.get(pt[gt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Gt(N)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let gt=0;gt<pt.length;gt++){let Tt=pt[gt];V.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[gt]);let Dt=r.convert(Tt.format,Tt.colorSpace),G=r.convert(Tt.type),wt=p(Tt.internalFormat,Dt,G,Tt.normalized,Tt.colorSpace,N.isXRRenderTarget===!0),Lt=re(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,wt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,V.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),me(V.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,w);for(let gt=0;gt<6;gt++)if(w.mipmaps.length>0)for(let Tt=0;Tt<w.mipmaps.length;Tt++)qt(V.__webglFramebuffer[gt][Tt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Tt);else qt(V.__webglFramebuffer[gt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);T(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(zt){for(let gt=0,Tt=pt.length;gt<Tt;gt++){let Dt=pt[gt],G=n.get(Dt),wt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(wt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,G.__webglTexture),Nt(wt,Dt),qt(V.__webglFramebuffer,N,Dt,i.COLOR_ATTACHMENT0+gt,wt,0),T(Dt)&&M(wt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(gt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,ct.__webglTexture),Nt(gt,w),w.mipmaps.length>0)for(let Tt=0;Tt<w.mipmaps.length;Tt++)qt(V.__webglFramebuffer[Tt],N,w,i.COLOR_ATTACHMENT0,gt,Tt);else qt(V.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,gt,0);T(w)?M(gt):w.mipmaps.length>0&&i.texParameteri(gt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&de(N)}function j(N){let w=N.textures;for(let V=0,ct=w.length;V<ct;V++){let pt=w[V];if(T(pt)&&pt.mipmapsAutoUpdate===!0){let Ct=S(N),zt=n.get(pt).__webglTexture;e.bindTexture(Ct,zt),M(Ct),e.unbindTexture()}}}let we=[];function xe(N){if(N.samples>0){if(Gt(N)===!1){let w=N.textures,V=N.width,ct=N.height,pt=i.COLOR_BUFFER_BIT,Ct=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(N),gt=w.length>1;if(gt)for(let Dt=0;Dt<w.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Dt=0;Dt<w.length;Dt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Dt]);let G=n.get(w[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,V,ct,0,0,V,ct,pt,i.NEAREST),l===!0&&(we.length=0,we.push(i.COLOR_ATTACHMENT0+Dt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&we.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Dt=0;Dt<w.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Dt]);let G=n.get(w[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function re(N){return Math.min(s.maxSamples,N.samples)}function Gt(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function It(N){let w=o.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function Ft(N,w){let V=N.colorSpace,ct=N.format,pt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||V!==Ma&&V!==Us&&(nn.getTransfer(V)===gn?(ct!==as||pt!==fi)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",V)),w}function jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=U,this.getTextureUnits=P,this.setTextureUnits=ht,this.setTexture2D=K,this.setTexture2DArray=Z,this.setTexture3D=Et,this.setTextureCube=ot,this.rebindTextures=se,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=Gt,this.dispose=X}function rb(i,t){function e(n,s=Us){let r,o=nn.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===vu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yf)return i.BYTE;if(n===qf)return i.SHORT;if(n===Lo)return i.UNSIGNED_SHORT;if(n===gu)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===Ji)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===$f)return i.ALPHA;if(n===Jf)return i.RGB;if(n===as)return i.RGBA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===Fs)return i.DEPTH_STENCIL;if(n===yu)return i.RED;if(n===_u)return i.RED_INTEGER;if(n===or)return i.RG;if(n===Mu)return i.RG_INTEGER;if(n===bu)return i.RGBA_INTEGER;if(n===el||n===nl||n===il||n===sl)if(o===gn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===el)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===el)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===il)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Su||n===wu||n===Tu||n===Au)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Su)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Au)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eu||n===Cu||n===Ru||n===Pu||n===Iu||n===rl||n===Lu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eu||n===Cu)return o===gn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ru)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pu)return r.COMPRESSED_R11_EAC;if(n===Iu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===rl)return r.COMPRESSED_RG11_EAC;if(n===Lu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Du||n===Nu||n===Fu||n===Uu||n===Ou||n===zu||n===Bu||n===ku||n===Hu||n===Gu||n===Vu||n===Wu||n===Xu||n===Yu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Du)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ou)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ku)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qu||n===Ku||n===Zu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qu)return o===gn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ku)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$u||n===Ju||n===ol||n===ju)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$u)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ju)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ju)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ab=`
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

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new La(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:ob,fragmentShader:ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ad=class extends rs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,m=null,x=typeof XRWebGLBinding<"u",g=new Td,v={},b=e.getContextAttributes(),T=null,M=null,S=[],p=[],y=new ne,_=null,R=null,A=new Kn;A.viewport=new un;let I=new Kn;I.viewport=new un;let B=[A,I],k=new lu,L=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let K=S[$];return K===void 0&&(K=new yo,S[$]=K),K.getTargetRaySpace()},this.getControllerGrip=function($){let K=S[$];return K===void 0&&(K=new yo,S[$]=K),K.getGripSpace()},this.getHand=function($){let K=S[$];return K===void 0&&(K=new yo,S[$]=K),K.getHandSpace()};function H($){let K=p.indexOf($.inputSource);if(K===-1)return;let Z=S[K];Z!==void 0&&(Z.update($.inputSource,$.frame,c||o),Z.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",vt);for(let $=0;$<S.length;$++){let K=p[$];K!==null&&(p[$]=null,S[$].disconnect(K))}L=null,X=null,g.reset();for(let $ in v)delete v[$];if(t.setRenderTarget(T),h=null,d=null,f=null,s=null,M=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(y.width,y.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",q),s.addEventListener("inputsourceschange",vt),b.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,Et=null,ot=null;b.depth&&(ot=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=b.stencil?Fs:Rs,Et=b.stencil?Lr:os);let Bt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ri(d.textureWidth,d.textureHeight,{format:as,type:fi,depthTexture:new Ls(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new ri(h.framebufferWidth,h.framebufferHeight,{format:as,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function vt($){for(let K=0;K<$.removed.length;K++){let Z=$.removed[K],Et=p.indexOf(Z);Et>=0&&(p[Et]=null,S[Et].disconnect(Z))}for(let K=0;K<$.added.length;K++){let Z=$.added[K],Et=p.indexOf(Z);if(Et===-1){for(let Bt=0;Bt<S.length;Bt++)if(Bt>=p.length){p.push(Z),Et=Bt;break}else if(p[Bt]===null){p[Bt]=Z,Et=Bt;break}if(Et===-1)break}let ot=S[Et];ot&&ot.connect(Z)}}function et($,K){K===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(K.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let K=$.near,Z=$.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),k.near=I.near=A.near=K,k.far=I.far=A.far=Z,(L!==k.near||X!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,X=k.far),k.layers.mask=$.layers.mask|6,A.layers.mask=k.layers.mask&-5,I.layers.mask=k.layers.mask&-3;let Et=$.parent,ot=k.cameras;et(k,Et);for(let Bt=0;Bt<ot.length;Bt++)et(ot[Bt],Et);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),U($,k,Et)};function U($,K,Z){Z===null?$.matrix.copy(K.matrixWorld):($.matrix.copy(Z.matrixWorld),$.matrix.invert(),$.matrix.multiply(K.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=go*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function($){return v[$]};let P=null;function ht($,K){if(u=K.getViewerPose(c||o),m=K,u!==null){let Z=u.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let Et=!1;Z.length!==k.cameras.length&&(k.cameras.length=0,Et=!0);for(let Vt=0;Vt<Z.length;Vt++){let Nt=Z[Vt],le=null;if(h!==null)le=h.getViewport(Nt);else{let Xt=f.getViewSubImage(d,Nt);le=Xt.viewport,Vt===0&&(t.setRenderTargetTextures(M,Xt.colorTexture,Xt.depthStencilTexture),t.setRenderTarget(M))}let Ot=B[Vt];Ot===void 0&&(Ot=new Kn,Ot.layers.enable(Vt),Ot.viewport=new un,B[Vt]=Ot),Ot.matrix.fromArray(Nt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Nt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(le.x,le.y,le.width,le.height),Vt===0&&(k.matrix.copy(Ot.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Et===!0&&k.cameras.push(Ot)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Vt=f.getDepthInformation(Z[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(Vt,s.renderState)}if(ot&&ot.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Vt=0;Vt<Z.length;Vt++){let Nt=Z[Vt].camera;if(Nt){let le=v[Nt];le||(le=new La,v[Nt]=le);let Ot=f.getCameraImage(Nt);le.sourceTexture=Ot}}}}for(let Z=0;Z<S.length;Z++){let Et=p[Z],ot=S[Z];Et!==null&&ot!==void 0&&ot.update(Et,K,c||o)}P&&P($,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let xt=new Im;xt.setAnimationLoop(ht),this.setAnimationLoop=function($){P=$},this.dispose=function(){}}},lb=new Ne,Hm=new ze;Hm.set(-1,0,0,0,1,0,0,0,1);function cb(i,t){function e(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function n(g,v){v.color.getRGB(g.fogColor.value,ld(i)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function s(g,v,b,T,M){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(g,v):v.isMeshLambertMaterial?(r(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(g,v),f(g,v)):v.isMeshPhongMaterial?(r(g,v),u(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(g,v),d(g,v),v.isMeshPhysicalMaterial&&h(g,v,M)):v.isMeshMatcapMaterial?(r(g,v),m(g,v)):v.isMeshDepthMaterial?r(g,v):v.isMeshDistanceMaterial?(r(g,v),x(g,v)):v.isMeshNormalMaterial?r(g,v):v.isLineBasicMaterial?(o(g,v),v.isLineDashedMaterial&&a(g,v)):v.isPointsMaterial?l(g,v,b,T):v.isSpriteMaterial?c(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,e(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,e(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===Xn&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,e(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===Xn&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,e(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,e(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let b=t.get(v),T=b.envMap,M=b.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(lb.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hm),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,g.aoMapTransform))}function o(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,e(v.map,g.mapTransform))}function a(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function l(g,v,b,T){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*b,g.scale.value=T*.5,v.map&&(g.map.value=v.map,e(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,e(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function u(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function f(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function d(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function h(g,v,b){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Xn&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,v){v.matcap&&(g.matcap.value=v.matcap)}function x(g,v){let b=t.get(v).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ub(i,t,e,n){let s={},r={};function o(b,T){let M=T.program;n.uniformBlockBinding(b,M,s[b.id])}function a(b,T){let M=s[b.id];M===void 0&&(m(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",g));let S=T.program;n.updateUBOMapping(b,S);let p=t.render.frame;r[b.id]!==p&&(c(b),r[b.id]=p)}function l(b){let T=i.createBuffer(),M=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(b){let T=s[b.id],M=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let p=0,y=M.length;p<y;p++){let _=M[p];if(Array.isArray(_))for(let R=0,A=_.length;R<A;R++)u(_[R],p,R,S);else u(_,p,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,T,M,S){if(d(b,T,M,S)===!0){let p=b.__offset,y=b.value;if(Array.isArray(y)){let _=0;for(let R=0;R<y.length;R++){let A=y[R],I=x(A,!0);f(A,b.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,p,b.__data)}}function f(b,T,M){typeof b=="number"||typeof b=="boolean"?T[M]=b:b.isMatrix3?(T[M]=b.elements[0],T[M+1]=b.elements[1],T[M+2]=b.elements[2],T[M+3]=0,T[M+4]=b.elements[3],T[M+5]=b.elements[4],T[M+6]=b.elements[5],T[M+7]=0,T[M+8]=b.elements[6],T[M+9]=b.elements[7],T[M+10]=b.elements[8],T[M+11]=0):ArrayBuffer.isView(b)?T.set(b.subarray(0,T.length-M),M):b.toArray(T,M)}function d(b,T,M,S){let p=b.value,y=T+"_"+M;if(Array.isArray(p)){S[y]===void 0&&(S[y]=[]);let _=S[y],R=!1;for(let A=0;A<p.length;A++)h(p[A],_,A)===!0&&(R=!0);return R}return h(p,S,y)}function h(b,T,M){if(T[M]===void 0)return typeof b=="number"||typeof b=="boolean"?T[M]=b:ArrayBuffer.isView(b)?T[M]=b.slice():T[M]=b.clone(),!0;{let S=T[M];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return T[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function m(b){let T=b.uniforms,M=0,S=16;for(let y=0,_=T.length;y<_;y++){let R=Array.isArray(T[y])?T[y]:[T[y]];for(let A=0,I=R.length;A<I;A++){let B=R[A],k=Array.isArray(B.value)?B.value:[B.value],L=Array.isArray(T[y])||Array.isArray(B.value),X=M;for(let q=0,vt=k.length;q<vt;q++){let et=k[q],U=x(et,L),P=M%S,ht=P%U.boundary,xt=P+ht;M+=ht,xt!==0&&S-xt<U.storage&&(M+=S-xt),q===0&&(X=M),M+=U.storage}let H=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new H((M-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}let p=M%S;return p>0&&(M+=S-p),b.__size=M,b.__cache={},this}function x(b,T){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):De("WebGLRenderer: Unsupported uniform value type.",b),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(b){let T=b.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function v(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:v}}var hb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ds=null;function fb(){return ds===null&&(ds=new Ar(hb,16,16,or,zi),ds.name="DFG_LUT",ds.minFilter=kn,ds.magFilter=kn,ds.wrapS=Di,ds.wrapT=Di,ds.generateMipmaps=!1,ds.needsUpdate=!0),ds}var nh=class{constructor(t={}){let{canvas:e=J0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=fi}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=h,g=new Set([bu,Mu,_u]),v=new Set([fi,os,Lo,Lr,vu,xu]),b=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,p=null,y=[],_=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,B=null,k=null,L=null,X=null;this._outputColorSpace=on;let H=0,q=0,vt=null,et=-1,U=null,P=new un,ht=new un,xt=null,$=new $t(0),K=0,Z=e.width,Et=e.height,ot=1,Bt=null,Jt=null,Vt=new un(0,0,Z,Et),Nt=new un(0,0,Z,Et),le=!1,Ot=new hs,Xt=new Gc,Kt=!1,ue=!1,qt=new Ne,me=new W,Wt=new un,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function Se(){return vt===null?ot:1}let j=n;function we(C,it){return e.getContext(C,it)}let xe,re,Gt,It,Ft,jt,N,w,V,ct,pt,Ct,zt,gt,Tt,Dt,G,wt,Lt,D,z,Y,F;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",ft,!1),j===null){let it="webgl2";if(j=we(it,C),j===null)throw we(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(C){throw e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Fe("WebGLRenderer: "+C.message),C}function lt(){xe=new S_(j),xe.init(),z=new rb(j,xe),re=new f_(j,xe,t,z),Gt=new ib(j,xe),re.reversedDepthBuffer&&d&&Gt.buffers.depth.setReversed(!0),k=j.createFramebuffer(),L=j.createFramebuffer(),X=j.createFramebuffer(),It=new A_(j),Ft=new VM,jt=new sb(j,xe,Gt,Ft,re,z,It),N=new b_(A),w=new C1(j),Y=new u_(j,w),V=new w_(j,w,It,Y),ct=new C_(j,V,w,Y,It),wt=new E_(j,re,jt),Tt=new d_(Ft),pt=new GM(A,N,xe,re,Y,Tt),Ct=new cb(A,Ft),zt=new XM,gt=new JM(xe),G=new c_(A,N,Gt,ct,m,l),Dt=new nb(A,ct,re),F=new ub(j,It,re,Gt),Lt=new h_(j,xe,It),D=new T_(j,xe,It),It.programs=pt.programs,A.capabilities=re,A.extensions=xe,A.properties=Ft,A.renderLists=zt,A.shadowMap=Dt,A.state=Gt,A.info=It}x!==fi&&(R=new P_(x,e.width,e.height,a,s,r));let nt=new Ad(A,j);this.xr=nt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let C=xe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=xe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(C){C!==void 0&&(ot=C,this.setSize(Z,Et,!1))},this.getSize=function(C){return C.set(Z,Et)},this.setSize=function(C,it,Rt=!0){if(nt.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=C,Et=it,e.width=Math.floor(C*ot),e.height=Math.floor(it*ot),Rt===!0&&(e.style.width=C+"px",e.style.height=it+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,it)},this.getDrawingBufferSize=function(C){return C.set(Z*ot,Et*ot).floor()},this.setDrawingBufferSize=function(C,it,Rt){Z=C,Et=it,ot=Rt,e.width=Math.floor(C*Rt),e.height=Math.floor(it*Rt),this.setViewport(0,0,C,it)},this.setEffects=function(C){if(x===fi){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let it=0;it<C.length;it++)if(C[it].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(Vt)},this.setViewport=function(C,it,Rt,Mt){C.isVector4?Vt.set(C.x,C.y,C.z,C.w):Vt.set(C,it,Rt,Mt),Gt.viewport(P.copy(Vt).multiplyScalar(Se()).round())},this.getScissor=function(C){return C.copy(Nt)},this.setScissor=function(C,it,Rt,Mt){C.isVector4?Nt.set(C.x,C.y,C.z,C.w):Nt.set(C,it,Rt,Mt),Gt.scissor(ht.copy(Nt).multiplyScalar(Se()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(C){Gt.setScissorTest(le=C)},this.setOpaqueSort=function(C){Bt=C},this.setTransparentSort=function(C){Jt=C},this.getClearColor=function(C){return C.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(C=!0,it=!0,Rt=!0){let Mt=0;if(C){let At=!1;if(vt!==null){let oe=vt.texture.format;At=g.has(oe)}if(At){let oe=vt.texture.type,ye=v.has(oe),he=G.getClearColor(),pe=G.getClearAlpha(),Ee=he.r,ge=he.g,Xe=he.b;ye?(b[0]=Ee,b[1]=ge,b[2]=Xe,b[3]=pe,j.clearBufferuiv(j.COLOR,0,b)):(T[0]=Ee,T[1]=ge,T[2]=Xe,T[3]=pe,j.clearBufferiv(j.COLOR,0,T))}else Mt|=j.COLOR_BUFFER_BIT}it&&(Mt|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Rt&&(Mt|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Mt!==0&&j.clear(Mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),B=C},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),G.dispose(),zt.dispose(),gt.dispose(),jt.dispose(),Ft.dispose(),N.dispose(),ct.dispose(),V.dispose(),Y.dispose(),F.dispose(),pt.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",rt),nt.removeEventListener("sessionend",St),yt.stop()};function mt(C){C.preventDefault(),wa("WebGLRenderer: Context Lost."),I=!0}function Ut(){wa("WebGLRenderer: Context Restored."),I=!1;let C=It.autoReset,it=Dt.enabled,Rt=Dt.autoUpdate,Mt=Dt.needsUpdate,At=Dt.type;lt(),It.autoReset=C,Dt.enabled=it,Dt.autoUpdate=Rt,Dt.needsUpdate=Mt,Dt.type=At}function ft(C){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Q(C){let it=C.target;it.removeEventListener("dispose",Q),_t(it)}function _t(C){st(C),Ft.remove(C)}function st(C){let it=Ft.get(C).programs;it!==void 0&&(it.forEach(function(Rt){pt.releaseProgram(Rt)}),C.isShaderMaterial&&pt.releaseShaderCache(C))}this.renderBufferDirect=function(C,it,Rt,Mt,At,oe){it===null&&(it=de);let ye=At.isMesh&&At.matrixWorld.determinantAffine()<0,he=Je(C,it,Rt,Mt,At);Gt.setMaterial(Mt,ye);let pe=Rt.index,Ee=1;if(Mt.wireframe===!0){if(pe=V.getWireframeAttribute(Rt),pe===void 0)return;Ee=2}let ge=Rt.drawRange,Xe=Rt.attributes.position,Me=ge.start*Ee,Ze=(ge.start+ge.count)*Ee;oe!==null&&(Me=Math.max(Me,oe.start*Ee),Ze=Math.min(Ze,(oe.start+oe.count)*Ee)),pe!==null?(Me=Math.max(Me,0),Ze=Math.min(Ze,pe.count)):Xe!=null&&(Me=Math.max(Me,0),Ze=Math.min(Ze,Xe.count));let In=Ze-Me;if(In<0||In===1/0)return;Y.setup(At,Mt,he,Rt,pe);let xn,dn=Lt;if(pe!==null&&(xn=w.get(pe),dn=D,dn.setIndex(xn)),At.isMesh)Mt.wireframe===!0?(Gt.setLineWidth(Mt.wireframeLinewidth*Se()),dn.setMode(j.LINES)):dn.setMode(j.TRIANGLES);else if(At.isLine){let On=Mt.linewidth;On===void 0&&(On=1),Gt.setLineWidth(On*Se()),At.isLineSegments?dn.setMode(j.LINES):At.isLineLoop?dn.setMode(j.LINE_LOOP):dn.setMode(j.LINE_STRIP)}else At.isPoints?dn.setMode(j.POINTS):At.isSprite&&dn.setMode(j.TRIANGLES);if(At.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))dn.renderMultiDraw(At._multiDrawStarts,At._multiDrawCounts,At._multiDrawCount);else{let On=At._multiDrawStarts,Te=At._multiDrawCounts,ei=At._multiDrawCount,Qe=pe?w.get(pe).bytesPerElement:1,mi=Ft.get(Mt).currentProgram.getUniforms();for(let qn=0;qn<ei;qn++)mi.setValue(j,"_gl_DrawID",qn),dn.render(On[qn]/Qe,Te[qn])}else if(At.isInstancedMesh)dn.renderInstances(Me,In,At.count);else if(Rt.isInstancedBufferGeometry){let On=Rt._maxInstanceCount!==void 0?Rt._maxInstanceCount:1/0,Te=Math.min(Rt.instanceCount,On);dn.renderInstances(Me,In,Te)}else dn.render(Me,In)};function ut(C,it,Rt,Mt){B!==null&&C.isNodeMaterial&&B.setObject(Mt,C),Kt===!0&&Tt.setState(C,Rt,!1),C.transparent===!0&&C.side===qe&&C.forceSinglePass===!1?(C.side=Xn,C.needsUpdate=!0,ce(C,it,Mt),C.side=Zn,C.needsUpdate=!0,ce(C,it,Mt),C.side=qe):ce(C,it,Mt)}this.compile=function(C,it,Rt=null){Rt===null&&(Rt=C),B!==null&&B.renderStart(C,it,Rt),p=gt.get(Rt),p.init(it),_.push(p),Rt.traverseVisible(function(At){At.isLight&&At.layers.test(it.layers)&&(p.pushLight(At),At.castShadow&&p.pushShadow(At))}),C!==Rt&&C.traverseVisible(function(At){At.isLight&&At.layers.test(it.layers)&&(p.pushLight(At),At.castShadow&&p.pushShadow(At))}),p.setupLights(),B!==null&&B.updateLights(p.state.lightsArray),ue=this.localClippingEnabled,Kt=Tt.init(this.clippingPlanes,ue),Kt===!0&&Tt.setGlobalState(this.clippingPlanes,it),B!==null&&Dt.render(p.state.shadowsArray,Rt,it);let Mt=new Set;return C.traverse(function(At){if(!(At.isMesh||At.isPoints||At.isLine||At.isSprite))return;let oe=At.material;if(oe)if(Array.isArray(oe))for(let ye=0;ye<oe.length;ye++){let he=oe[ye];ut(he,Rt,it,At),Mt.add(he)}else ut(oe,Rt,it,At),Mt.add(oe)}),p=_.pop(),B!==null&&B.renderEnd(),Mt},this.compileAsync=function(C,it,Rt=null){let Mt=this.compile(C,it,Rt);return new Promise(At=>{function oe(){if(Mt.forEach(function(ye){let pe=Ft.get(ye).currentProgram;(pe===void 0||pe.isReady())&&Mt.delete(ye)}),Mt.size===0){At(C);return}setTimeout(oe,10)}xe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let at=null;function tt(C){at&&at(C)}function rt(){yt.stop()}function St(){yt.start()}let yt=new Im;yt.setAnimationLoop(tt),typeof self<"u"&&yt.setContext(self),this.setAnimationLoop=function(C){at=C,nt.setAnimationLoop(C),C===null?yt.stop():yt.start()},nt.addEventListener("sessionstart",rt),nt.addEventListener("sessionend",St),this.render=function(C,it){if(it!==void 0&&it.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;B!==null&&B.renderStart(C,it);let Rt=nt.enabled===!0&&nt.isPresenting===!0,Mt=R!==null&&(vt===null||Rt)&&R.begin(A,vt);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(it),it=nt.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,it,vt),p=gt.get(C,_.length),p.init(it),p.state.textureUnits=jt.getTextureUnits(),_.push(p),qt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?Xt.setFromArrayCamera(it):Ot.setFromProjectionMatrix(qt,Wi,it.reversedDepth),ue=this.localClippingEnabled,Kt=Tt.init(this.clippingPlanes,ue),S=zt.get(C,y.length),S.init(),y.push(S),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let ye=A.xr.getDepthSensingMesh();ye!==null&&Zt(ye,it,-1/0,A.sortObjects)}Zt(C,it,0,A.sortObjects),S.finish(),B!==null&&B.updateLights(p.state.lightsArray),A.sortObjects===!0&&S.sort(Bt,Jt),se=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,se&&G.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),Kt===!0&&Tt.beginShadows();let At=p.state.shadowsArray;if(Dt.render(At,C,it),Kt===!0&&Tt.endShadows(),(Mt&&R.hasRenderPass())===!1){let ye=S.opaque,he=S.transmissive;if(p.setupLights(),it.isArrayCamera){let pe=it.cameras;if(he.length>0)for(let Ee=0,ge=pe.length;Ee<ge;Ee++){let Xe=pe[Ee];Qt(ye,he,C,Xe)}se&&G.render(C);for(let Ee=0,ge=pe.length;Ee<ge;Ee++){let Xe=pe[Ee];Yt(S,C,Xe,Xe.viewport)}}else he.length>0&&Qt(ye,he,C,it),se&&G.render(C),Yt(S,C,it)}vt!==null&&q===0&&(jt.updateMultisampleRenderTarget(vt),jt.updateRenderTargetMipmap(vt)),Mt&&R.end(A),C.isScene===!0&&C.onAfterRender(A,C,it),Y.resetDefaultState(),et=-1,U=null,_.pop(),_.length>0?(p=_[_.length-1],jt.setTextureUnits(p.state.textureUnits),Kt===!0&&Tt.setGlobalState(A.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,B!==null&&B.renderEnd()};function Zt(C,it,Rt,Mt){if(C.visible===!1)return;if(C.layers.test(it.layers)){if(C.isGroup)Rt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(it);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){let ye=it.isArrayCamera?Xt:Ot;if(!C.frustumCulled||C.intersectsFrustum(ye)){Mt&&Wt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(qt);let he=ct.update(C),pe=C.material;pe.visible&&S.push(C,he,pe,Rt,Wt.z,null,it)}}else if(C.isMesh||C.isLine||C.isPoints){let ye=it.isArrayCamera?Xt:Ot;if(!C.frustumCulled||C.intersectsFrustum(ye)){let he=ct.update(C),pe=C.material;if(Mt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Wt.copy(C.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Wt.copy(he.boundingSphere.center)),Wt.applyMatrix4(C.matrixWorld).applyMatrix4(qt)),Array.isArray(pe)){let Ee=he.groups;for(let ge=0,Xe=Ee.length;ge<Xe;ge++){let Me=Ee[ge],Ze=pe[Me.materialIndex];Ze&&Ze.visible&&S.push(C,he,Ze,Rt,Wt.z,Me,it)}}else pe.visible&&S.push(C,he,pe,Rt,Wt.z,null,it)}}}let oe=C.children;for(let ye=0,he=oe.length;ye<he;ye++)Zt(oe[ye],it,Rt,Mt)}function Yt(C,it,Rt,Mt){let{opaque:At,transmissive:oe,transparent:ye}=C;p.setupLightsView(Rt),Kt===!0&&Tt.setGlobalState(A.clippingPlanes,Rt),Mt&&Gt.viewport(P.copy(Mt)),At.length>0&&ee(At,it,Rt),oe.length>0&&ee(oe,it,Rt),ye.length>0&&ee(ye,it,Rt),Gt.buffers.depth.setTest(!0),Gt.buffers.depth.setMask(!0),Gt.buffers.color.setMask(!0),Gt.setPolygonOffset(!1)}function Qt(C,it,Rt,Mt){if((Rt.isScene===!0?Rt.overrideMaterial:null)!==null)return;if(p.state.transmissionRenderTarget[Mt.id]===void 0){let Me=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");p.state.transmissionRenderTarget[Mt.id]=new ri(1,1,{generateMipmaps:!0,type:Me?zi:fi,minFilter:Ns,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nn.workingColorSpace})}let oe=p.state.transmissionRenderTarget[Mt.id],ye=Mt.viewport||P;oe.setSize(ye.z*A.transmissionResolutionScale,ye.w*A.transmissionResolutionScale);let he=A.getRenderTarget(),pe=A.getActiveCubeFace(),Ee=A.getActiveMipmapLevel();A.setRenderTarget(oe),A.getClearColor($),K=A.getClearAlpha(),K<1&&A.setClearColor(16777215,.5),A.clear(),se&&G.render(Rt);let ge=A.toneMapping;A.toneMapping=$i;let Xe=Mt.viewport;if(Mt.viewport!==void 0&&(Mt.viewport=void 0),p.setupLightsView(Mt),Kt===!0&&Tt.setGlobalState(A.clippingPlanes,Mt),ee(C,Rt,Mt),jt.updateMultisampleRenderTarget(oe),jt.updateRenderTargetMipmap(oe),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Ze=0,In=it.length;Ze<In;Ze++){let xn=it[Ze],{object:dn,geometry:On,material:Te,group:ei}=xn;if(Te.side===qe&&dn.layers.test(Mt.layers)){let Qe=Te.side;Te.side=Xn,Te.needsUpdate=!0,te(dn,Rt,Mt,On,Te,ei),Te.side=Qe,Te.needsUpdate=!0,Me=!0}}Me===!0&&(jt.updateMultisampleRenderTarget(oe),jt.updateRenderTargetMipmap(oe))}A.setRenderTarget(he,pe,Ee),A.setClearColor($,K),Xe!==void 0&&(Mt.viewport=Xe),A.toneMapping=ge}function ee(C,it,Rt){let Mt=it.isScene===!0?it.overrideMaterial:null;for(let At=0,oe=C.length;At<oe;At++){let ye=C[At],{object:he,geometry:pe,group:Ee}=ye,ge=ye.material;ge.allowOverride===!0&&Mt!==null&&(ge=Mt),he.layers.test(Rt.layers)&&te(he,it,Rt,pe,ge,Ee)}}function te(C,it,Rt,Mt,At,oe){B!==null&&At.isNodeMaterial&&B.setObject(C,At),C.onBeforeRender(A,it,Rt,Mt,At,oe),C.modelViewMatrix.multiplyMatrices(Rt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),At.onBeforeRender(A,it,Rt,Mt,C,oe),At.transparent===!0&&At.side===qe&&At.forceSinglePass===!1?(At.side=Xn,At.needsUpdate=!0,A.renderBufferDirect(Rt,it,Mt,At,C,oe),At.side=Zn,At.needsUpdate=!0,A.renderBufferDirect(Rt,it,Mt,At,C,oe),At.side=qe):A.renderBufferDirect(Rt,it,Mt,At,C,oe),C.onAfterRender(A,it,Rt,Mt,At,oe)}function ae(C){let it=0;for(let Rt of C)Rt.texture!==null&&it++;return it}function ce(C,it,Rt){it.isScene!==!0&&(it=de);let Mt=Ft.get(C),At=p.state.lights,oe=p.state.shadowsArray,ye=At.state.version,he=pt.getParameters(C,At.state,oe,it,Rt,p.state.lightProbeGridArray),pe=pt.getProgramCacheKey(he),Ee=Mt.programs;Mt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?it.environment:null,Mt.fog=it.fog;let ge=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Mt.envMap=N.get(C.envMap||Mt.environment,ge),Mt.envMapRotation=Mt.environment!==null&&C.envMap===null?it.environmentRotation:C.envMapRotation,Ee===void 0&&(C.addEventListener("dispose",Q),Ee=new Map,Mt.programs=Ee,Mt.programVariants=new Map);let Xe=Ee.get(pe);if(Xe!==void 0){if(Mt.currentProgram===Xe&&Mt.lightsStateVersion===ye)return He(C,he),Xe}else he.uniforms=pt.getUniforms(C),B!==null&&C.isNodeMaterial&&B.build(C,Rt,he),C.onBeforeCompile(he,A),Xe=pt.acquireProgram(he,pe),Ee.set(pe,Xe),Mt.uniforms=he.uniforms;let Me=Mt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Me.clippingPlanes=Tt.uniform),He(C,he),Mt.needsLights=_n(C),Mt.lightsStateVersion=ye,Mt.needsLights&&(Me.ambientLightColor.value=At.state.ambient,Me.lightProbe.value=At.state.probe,Me.sunLights.value=At.state.sun,Me.sunLightShadows.value=At.state.sunShadow,Me.directionalLights.value=At.state.directional,Me.directionalLightShadows.value=At.state.directionalShadow,Me.spotLights.value=At.state.spot,Me.spotLightShadows.value=At.state.spotShadow,Me.rectAreaLights.value=At.state.rectArea,Me.ltc_1.value=At.state.rectAreaLTC1,Me.ltc_2.value=At.state.rectAreaLTC2,Me.pointLights.value=At.state.point,Me.pointLightShadows.value=At.state.pointShadow,Me.hemisphereLights.value=At.state.hemi,Me.sunShadowMatrix.value=At.state.sunShadowMatrix,Me.sunShadowCascade.value=At.state.sunShadowCascade,Me.directionalShadowMatrix.value=At.state.directionalShadowMatrix,Me.spotLightMatrix.value=At.state.spotLightMatrix,Me.spotLightMap.value=At.state.spotLightMap,Me.pointShadowMatrix.value=At.state.pointShadowMatrix),Mt.numLightProbeGrids=ae(p.state.lightProbeGridArray),Mt.currentProgram=Xe,Mt.uniformsList=null,Xe}function fe(C,it,Rt,Mt,At){let oe=Ft.get(C),ye=oe.currentProgram.id+","+Mt+","+At,he=oe.programVariants.get(ye);return he===void 0?(he=ce(C,it,Rt),oe.programVariants.set(ye,he)):(oe.currentProgram=he,oe.uniformsList=null,oe.outputColorSpace=Mt,oe.toneMapping=At),he}function kt(C){if(C.uniformsList===null){let it=C.currentProgram.getUniforms();C.uniformsList=No.seqWithValue(it.seq,C.uniforms)}return C.uniformsList}function He(C,it){let Rt=Ft.get(C);Rt.outputColorSpace=it.outputColorSpace,Rt.batching=it.batching,Rt.batchingColor=it.batchingColor,Rt.instancing=it.instancing,Rt.instancingColor=it.instancingColor,Rt.instancingMorph=it.instancingMorph,Rt.skinning=it.skinning,Rt.morphTargets=it.morphTargets,Rt.morphNormals=it.morphNormals,Rt.morphColors=it.morphColors,Rt.morphTargetsCount=it.morphTargetsCount,Rt.numClippingPlanes=it.numClippingPlanes,Rt.numIntersection=it.numClipIntersection,Rt.vertexAlphas=it.vertexAlphas,Rt.vertexTangents=it.vertexTangents,Rt.toneMapping=it.toneMapping}function Je(C,it,Rt,Mt,At){it.isScene!==!0&&(it=de),jt.resetTextureUnits();let oe=it.fog,ye=Mt.isMeshStandardMaterial||Mt.isMeshLambertMaterial||Mt.isMeshPhongMaterial?it.environment:null,he=vt===null?A.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:nn.workingColorSpace,pe=Mt.isMeshStandardMaterial||Mt.isMeshLambertMaterial&&!Mt.envMap||Mt.isMeshPhongMaterial&&!Mt.envMap,Ee=N.get(Mt.envMap||ye,pe),ge=Mt.vertexColors===!0&&!!Rt.attributes.color&&Rt.attributes.color.itemSize===4,Xe=!!Rt.attributes.tangent&&(!!Mt.normalMap||Mt.anisotropy>0),Me=!!Rt.morphAttributes.position,Ze=!!Rt.morphAttributes.normal,In=!!Rt.morphAttributes.color,xn=$i;Mt.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(xn=A.toneMapping);let dn=Rt.morphAttributes.position||Rt.morphAttributes.normal||Rt.morphAttributes.color,On=dn!==void 0?dn.length:0,Te=Ft.get(Mt),ei=p.state.lights;if(Kt===!0&&(ue===!0||C!==U)){let bn=C===U&&Mt.id===et;Tt.setState(Mt,C,bn)}let Qe=!1,mi=!1;Mt.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==ei.state.version||At.isBatchedMesh&&Te.batching===!1||!At.isBatchedMesh&&Te.batching===!0||At.isBatchedMesh&&Te.batchingColor===!0&&At._colorsTexture===null||At.isBatchedMesh&&Te.batchingColor===!1&&At._colorsTexture!==null||At.isInstancedMesh&&Te.instancing===!1||!At.isInstancedMesh&&Te.instancing===!0||At.isSkinnedMesh&&Te.skinning===!1||!At.isSkinnedMesh&&Te.skinning===!0||At.isInstancedMesh&&Te.instancingColor===!0&&At.instanceColor===null||At.isInstancedMesh&&Te.instancingColor===!1&&At.instanceColor!==null||At.isInstancedMesh&&Te.instancingMorph===!0&&At.morphTexture===null||At.isInstancedMesh&&Te.instancingMorph===!1&&At.morphTexture!==null||Te.envMap!==Ee||Mt.fog===!0&&Te.fog!==oe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Tt.numPlanes||Te.numIntersection!==Tt.numIntersection)||Te.vertexAlphas!==ge||Te.vertexTangents!==Xe||Te.morphTargets!==Me||Te.morphNormals!==Ze||Te.morphColors!==In||Te.morphTargetsCount!==On||Te.numLightProbeGrids!==ae(p.state.lightProbeGridArray)?Qe=!0:(Te.outputColorSpace!==he||Te.toneMapping!==xn)&&(mi=!0):(Qe=!0,Te.__version=Mt.version);let qn=Te.currentProgram;(Qe===!0||mi===!0)&&(qn=mi===!0?fe(Mt,it,At,he,xn):ce(Mt,it,At),B&&Mt.isNodeMaterial&&B.onUpdateProgram(Mt,qn,Te));let dr=!1,Mn=!1,gs=!1,Ye=qn.getUniforms(),zn=Te.uniforms;if(Gt.useProgram(qn.program)&&(dr=!0,Mn=!0,gs=!0),Mt.id!==et&&(et=Mt.id,Mn=!0),dr||U!==C){Gt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ye.setValue(j,"projectionMatrix",C.projectionMatrix),Ye.setValue(j,"viewMatrix",C.matrixWorldInverse);let Bn=Ye.map.cameraPosition;Bn!==void 0&&Bn.setValue(j,me.setFromMatrixPosition(C.matrixWorld)),re.logarithmicDepthBuffer&&Ye.setValue(j,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Mt.isMeshPhongMaterial||Mt.isMeshToonMaterial||Mt.isMeshLambertMaterial||Mt.isMeshBasicMaterial||Mt.isMeshStandardMaterial||Mt.isShaderMaterial)&&Ye.setValue(j,"isOrthographic",C.isOrthographicCamera===!0),U!==C&&(U=C,Mn=!0,gs=!0)}if(Te.needsLights&&(ei.state.sunShadowMap.length>0&&Ye.setValue(j,"sunShadowMap",ei.state.sunShadowMap,jt),ei.state.directionalShadowMap.length>0&&Ye.setValue(j,"directionalShadowMap",ei.state.directionalShadowMap,jt),ei.state.spotShadowMap.length>0&&Ye.setValue(j,"spotShadowMap",ei.state.spotShadowMap,jt),ei.state.pointShadowMap.length>0&&Ye.setValue(j,"pointShadowMap",ei.state.pointShadowMap,jt)),At.isSkinnedMesh){Ye.setOptional(j,At,"bindMatrix"),Ye.setOptional(j,At,"bindMatrixInverse");let bn=At.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ye.setValue(j,"boneTexture",bn.boneTexture,jt))}At.isBatchedMesh&&(Ye.setOptional(j,At,"batchingTexture"),Ye.setValue(j,"batchingTexture",At._matricesTexture,jt),Ye.setOptional(j,At,"batchingIdTexture"),Ye.setValue(j,"batchingIdTexture",At._indirectTexture,jt),Ye.setOptional(j,At,"batchingColorTexture"),At._colorsTexture!==null&&Ye.setValue(j,"batchingColorTexture",At._colorsTexture,jt));let Hn=Rt.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&wt.update(At,Rt,qn),(Mn||Te.receiveShadow!==At.receiveShadow)&&(Te.receiveShadow=At.receiveShadow,Ye.setValue(j,"receiveShadow",At.receiveShadow)),(Mt.isMeshStandardMaterial||Mt.isMeshLambertMaterial||Mt.isMeshPhongMaterial)&&Mt.envMap===null&&it.environment!==null&&(zn.envMapIntensity.value=it.environmentIntensity),zn.dfgLUT!==void 0&&(zn.dfgLUT.value=fb()),Mn){if(Ye.setValue(j,"toneMappingExposure",A.toneMappingExposure),Te.needsLights&&fn(zn,gs),oe&&Mt.fog===!0&&Ct.refreshFogUniforms(zn,oe),Ct.refreshMaterialUniforms(zn,Mt,ot,Et,p.state.transmissionRenderTarget[C.id]),Te.needsLights&&Te.numLightProbeGrids>0){let bn=M,Bn=0;for(let Ei of p.state.lightProbeGridArray)Ei.texture!==null&&(bn.textures[Bn]=Ei.texture,bn.min[Bn]=Ei.boundingBox.min,bn.max[Bn]=Ei.boundingBox.max,bn.resolution[Bn]=Ei.resolution,Bn++);for(let Ei in bn)bn[Ei].length=Bn;zn.probesSH.value=bn.textures,zn.probesMin.value=bn.min,zn.probesMax.value=bn.max,zn.probesResolution.value=bn.resolution}No.upload(j,kt(Te),zn,jt)}if(Mt.isShaderMaterial&&Mt.uniformsNeedUpdate===!0&&(No.upload(j,kt(Te),zn,jt),Mt.uniformsNeedUpdate=!1),Mt.isSpriteMaterial&&Ye.setValue(j,"center",At.center),Ye.setValue(j,"modelViewMatrix",At.modelViewMatrix),Ye.setValue(j,"normalMatrix",At.normalMatrix),Ye.setValue(j,"modelMatrix",At.matrixWorld),Mt.uniformsGroups!==void 0){let bn=Mt.uniformsGroups;for(let Bn=0,Ei=bn.length;Bn<Ei;Bn++){let Mi=bn[Bn];F.update(Mi,qn),F.bind(Mi,qn)}}return qn}function fn(C,it){C.ambientLightColor.needsUpdate=it,C.lightProbe.needsUpdate=it,C.sunLights.needsUpdate=it,C.sunLightShadows.needsUpdate=it,C.directionalLights.needsUpdate=it,C.directionalLightShadows.needsUpdate=it,C.pointLights.needsUpdate=it,C.pointLightShadows.needsUpdate=it,C.spotLights.needsUpdate=it,C.spotLightShadows.needsUpdate=it,C.rectAreaLights.needsUpdate=it,C.hemisphereLights.needsUpdate=it}function _n(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return vt},this.setRenderTargetTextures=function(C,it,Rt){let Mt=Ft.get(C);Mt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Mt.__autoAllocateDepthBuffer===!1&&(Mt.__useRenderToTexture=!1),Ft.get(C.texture).__webglTexture=it,Ft.get(C.depthTexture).__webglTexture=Mt.__autoAllocateDepthBuffer?void 0:Rt,Mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,it){let Rt=Ft.get(C);Rt.__webglFramebuffer=it,Rt.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(C,it=0,Rt=0){vt=C,H=it,q=Rt;let Mt=null,At=!1,oe=!1;if(C){let he=Ft.get(C);if(he.__useDefaultFramebuffer!==void 0){Gt.bindFramebuffer(j.FRAMEBUFFER,he.__webglFramebuffer),P.copy(C.viewport),ht.copy(C.scissor),xt=C.scissorTest,Gt.viewport(P),Gt.scissor(ht),Gt.setScissorTest(xt),et=-1;return}else if(he.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(he.__hasExternalTextures)jt.rebindTextures(C,Ft.get(C.texture).__webglTexture,Ft.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ge=C.depthTexture;if(he.__boundDepthTexture!==ge){if(ge!==null&&Ft.has(ge)&&(C.width!==ge.image.width||C.height!==ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}let pe=C.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(oe=!0);let Ee=Ft.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ee[it])?Mt=Ee[it][Rt]:Mt=Ee[it],At=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?Mt=Ft.get(C).__webglMultisampledFramebuffer:Array.isArray(Ee)?Mt=Ee[Rt]:Mt=Ee,P.copy(C.viewport),ht.copy(C.scissor),xt=C.scissorTest}else P.copy(Vt).multiplyScalar(ot).floor(),ht.copy(Nt).multiplyScalar(ot).floor(),xt=le;if(Rt!==0&&(Mt=k),Gt.bindFramebuffer(j.FRAMEBUFFER,Mt)&&Gt.drawBuffers(C,Mt),Gt.viewport(P),Gt.scissor(ht),Gt.setScissorTest(xt),At){let he=Ft.get(C.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+it,he.__webglTexture,Rt)}else if(oe){let he=it;for(let pe=0;pe<C.textures.length;pe++){let Ee=Ft.get(C.textures[pe]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+pe,Ee.__webglTexture,Rt,he)}}else if(C!==null&&Rt!==0){let he=Ft.get(C.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,he.__webglTexture,Rt)}et=-1};function ai(C){let it=Ft.get(C);return(it.__readFormat!==C.format||it.__readType!==C.type)&&(it.__readFormat=C.format,it.__readType=C.type,it.__formatReadable=re.textureFormatReadable(C.format),it.__typeReadable=re.textureTypeReadable(C.type)),it}this.readRenderTargetPixels=function(C,it,Rt,Mt,At,oe,ye,he=0){if(!(C&&C.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(pe=pe[ye],Array.isArray(pe)&&(pe=pe[0])),pe){Gt.bindFramebuffer(j.FRAMEBUFFER,pe);try{let Ee=C.textures[he],ge=Ee.format,Xe=Ee.type;C.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+he);let Me=ai(Ee);if(Me.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=C.width-Mt&&Rt>=0&&Rt<=C.height-At&&j.readPixels(it,Rt,Mt,At,z.convert(ge),z.convert(Xe),oe)}finally{let Ee=vt!==null?Ft.get(vt).__webglFramebuffer:null;Gt.bindFramebuffer(j.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(C,it,Rt,Mt,At,oe,ye,he=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(pe=pe[ye],Array.isArray(pe)&&(pe=pe[0])),pe)if(it>=0&&it<=C.width-Mt&&Rt>=0&&Rt<=C.height-At){Gt.bindFramebuffer(j.FRAMEBUFFER,pe);let Ee=C.textures[he],ge=Ee.format,Xe=Ee.type;C.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+he);let Me=ai(Ee);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Ze),j.bufferData(j.PIXEL_PACK_BUFFER,oe.byteLength,j.STREAM_READ),j.readPixels(it,Rt,Mt,At,z.convert(ge),z.convert(Xe),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);let In=vt!==null?Ft.get(vt).__webglFramebuffer:null;Gt.bindFramebuffer(j.FRAMEBUFFER,In);let xn=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Q0(j,xn,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Ze),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,oe),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Ze),j.deleteSync(xn),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,it=null,Rt=0){let Mt=Math.pow(2,-Rt),At=Math.floor(C.image.width*Mt),oe=Math.floor(C.image.height*Mt),ye=it!==null?it.x:0,he=it!==null?it.y:0;jt.setTexture2D(C,0),j.copyTexSubImage2D(j.TEXTURE_2D,Rt,0,0,ye,he,At,oe),Gt.unbindTexture()},this.copyTextureToTexture=function(C,it,Rt=null,Mt=null,At=0,oe=0){let ye,he,pe,Ee,ge,Xe,Me,Ze,In,xn=C.isCompressedTexture?C.mipmaps[oe]:C.image;if(Rt!==null)ye=Rt.max.x-Rt.min.x,he=Rt.max.y-Rt.min.y,pe=Rt.isBox3?Rt.max.z-Rt.min.z:1,Ee=Rt.min.x,ge=Rt.min.y,Xe=Rt.isBox3?Rt.min.z:0;else{let Ye=Math.pow(2,-At);ye=Math.floor(xn.width*Ye),he=Math.floor(xn.height*Ye),C.isDataArrayTexture?pe=xn.depth:C.isData3DTexture?pe=Math.floor(xn.depth*Ye):pe=1,Ee=0,ge=0,Xe=0}Mt!==null?(Me=Mt.x,Ze=Mt.y,In=Mt.z):(Me=0,Ze=0,In=0);let dn=z.convert(it.format),On=z.convert(it.type),Te;it.isData3DTexture?(jt.setTexture3D(it,0),Te=j.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(jt.setTexture2DArray(it,0),Te=j.TEXTURE_2D_ARRAY):(jt.setTexture2D(it,0),Te=j.TEXTURE_2D),Gt.activeTexture(j.TEXTURE0),Gt.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,it.flipY),Gt.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),Gt.pixelStorei(j.UNPACK_ALIGNMENT,it.unpackAlignment);let ei=Gt.getParameter(j.UNPACK_ROW_LENGTH),Qe=Gt.getParameter(j.UNPACK_IMAGE_HEIGHT),mi=Gt.getParameter(j.UNPACK_SKIP_PIXELS),qn=Gt.getParameter(j.UNPACK_SKIP_ROWS),dr=Gt.getParameter(j.UNPACK_SKIP_IMAGES);Gt.pixelStorei(j.UNPACK_ROW_LENGTH,xn.width),Gt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,xn.height),Gt.pixelStorei(j.UNPACK_SKIP_PIXELS,Ee),Gt.pixelStorei(j.UNPACK_SKIP_ROWS,ge),Gt.pixelStorei(j.UNPACK_SKIP_IMAGES,Xe);let Mn=C.isDataArrayTexture||C.isData3DTexture,gs=it.isDataArrayTexture||it.isData3DTexture;if(C.isDepthTexture){let Ye=Ft.get(C),zn=Ft.get(it),Hn=Ft.get(Ye.__renderTarget),bn=Ft.get(zn.__renderTarget);Gt.bindFramebuffer(j.READ_FRAMEBUFFER,Hn.__webglFramebuffer),Gt.bindFramebuffer(j.DRAW_FRAMEBUFFER,bn.__webglFramebuffer);for(let Bn=0;Bn<pe;Bn++)Mn&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ft.get(C).__webglTexture,At,Xe+Bn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ft.get(it).__webglTexture,oe,In+Bn)),j.blitFramebuffer(Ee,ge,Ee+ye,ge+he,Me,Ze,Me+ye,Ze+he,j.DEPTH_BUFFER_BIT,j.NEAREST);Gt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(At!==0||C.isRenderTargetTexture||Ft.has(C)){let Ye=Ft.get(C),zn=Ft.get(it);Gt.bindFramebuffer(j.READ_FRAMEBUFFER,L),Gt.bindFramebuffer(j.DRAW_FRAMEBUFFER,X);for(let Hn=0;Hn<pe;Hn++)Mn?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ye.__webglTexture,At,Xe+Hn):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ye.__webglTexture,At),gs?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,zn.__webglTexture,oe,In+Hn):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,zn.__webglTexture,oe),At!==0?j.blitFramebuffer(Ee,ge,Ee+ye,ge+he,Me,Ze,Me+ye,Ze+he,j.COLOR_BUFFER_BIT,j.NEAREST):gs?j.copyTexSubImage3D(Te,oe,Me,Ze,In+Hn,Ee,ge,ye,he):j.copyTexSubImage2D(Te,oe,Me,Ze,Ee,ge,ye,he);Gt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else gs?C.isDataTexture||C.isData3DTexture?j.texSubImage3D(Te,oe,Me,Ze,In,ye,he,pe,dn,On,xn.data):it.isCompressedArrayTexture?j.compressedTexSubImage3D(Te,oe,Me,Ze,In,ye,he,pe,dn,xn.data):j.texSubImage3D(Te,oe,Me,Ze,In,ye,he,pe,dn,On,xn):C.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,oe,Me,Ze,ye,he,dn,On,xn.data):C.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,oe,Me,Ze,xn.width,xn.height,dn,xn.data):j.texSubImage2D(j.TEXTURE_2D,oe,Me,Ze,ye,he,dn,On,xn);Gt.pixelStorei(j.UNPACK_ROW_LENGTH,ei),Gt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Qe),Gt.pixelStorei(j.UNPACK_SKIP_PIXELS,mi),Gt.pixelStorei(j.UNPACK_SKIP_ROWS,qn),Gt.pixelStorei(j.UNPACK_SKIP_IMAGES,dr),oe===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&j.generateMipmap(Te),Gt.unbindTexture()},this.initRenderTarget=function(C){Ft.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),Gt.unbindTexture()},this.resetState=function(){H=0,q=0,vt=null,Gt.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=nn._getDrawingBufferColorSpace(t),e.unpackColorSpace=nn._getUnpackColorSpace()}};var Gm={type:"change"},Cd={type:"start"},Wm={type:"end"},rh=new tr,Vm=new Li,db=Math.cos(70*Cn.DEG2RAD),jn=new W,wi=2*Math.PI,hn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ed=1e-6,oh=class extends Za{constructor(t,e=null){super(t,e),this.state=hn.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:sr.ROTATE,MIDDLE:sr.DOLLY,RIGHT:sr.PAN},this.touches={ONE:rr.ROTATE,TWO:rr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new En,this._lastTargetPosition=new W,this._quat=new En().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Co,this._sphericalDelta=new Co,this._scale=1,this._panOffset=new W,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new W,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=mb.bind(this),this._onPointerDown=pb.bind(this),this._onPointerUp=gb.bind(this),this._onContextMenu=Sb.bind(this),this._onMouseWheel=yb.bind(this),this._onKeyDown=_b.bind(this),this._onTouchStart=Mb.bind(this),this._onTouchMove=bb.bind(this),this._onMouseDown=vb.bind(this),this._onMouseMove=xb.bind(this),this._interceptControlDown=wb.bind(this),this._interceptControlUp=Tb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=hn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gm),this.update(),this.state=hn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;jn.copy(e).sub(this.target),jn.applyQuaternion(this._quat),this._spherical.setFromVector3(jn),this.autoRotate&&this.state===hn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=wi:n>Math.PI&&(n-=wi),s<-Math.PI?s+=wi:s>Math.PI&&(s-=wi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(jn.setFromSpherical(this._spherical),jn.applyQuaternion(this._quatInverse),e.copy(this.target).add(jn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=jn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new W(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=jn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(rh.origin.copy(this.object.position),rh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rh.direction))<db?this.object.lookAt(this.target):(Vm.setFromNormalAndCoplanarPoint(this.object.up,this.target),rh.intersectPlane(Vm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ed||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ed||this._lastTargetPosition.distanceToSquared(this.target)>Ed?(this.dispatchEvent(Gm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?wi/60*this.autoRotateSpeed*t:wi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){jn.setFromMatrixColumn(e,0),jn.multiplyScalar(-t),this._panOffset.add(jn)}_panUp(t,e){this.screenSpacePanning===!0?jn.setFromMatrixColumn(e,1):(jn.setFromMatrixColumn(e,0),jn.crossVectors(this.object.up,jn)),jn.multiplyScalar(t),this._panOffset.add(jn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;jn.copy(s).sub(this.target);let r=jn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wi*this._rotateDelta.x/e.clientHeight),this._rotateUp(wi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wi*this._rotateDelta.x/e.clientHeight),this._rotateUp(wi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ne,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function pb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function mb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function gb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wm),this.state=hn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function vb(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case sr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=hn.DOLLY;break;case sr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=hn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=hn.ROTATE}break;case sr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=hn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=hn.PAN}break;default:this.state=hn.NONE}this.state!==hn.NONE&&this.dispatchEvent(Cd)}function xb(i){switch(this.state){case hn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case hn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function yb(i){this.enabled===!1||this.enableZoom===!1||this.state!==hn.NONE||(i.preventDefault(),this.dispatchEvent(Cd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wm))}function _b(i){this.enabled!==!1&&this._handleKeyDown(i)}function Mb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case rr.ROTATE:if(this.enableRotate===!1){this.state=hn.NONE;break}this._handleTouchStartRotate(i),this.state=hn.TOUCH_ROTATE;break;case rr.PAN:if(this.enablePan===!1){this.state=hn.NONE;break}this._handleTouchStartPan(i),this.state=hn.TOUCH_PAN;break;default:this.state=hn.NONE}break;case 2:switch(this.touches.TWO){case rr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=hn.TOUCH_DOLLY_PAN;break;case rr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=hn.TOUCH_DOLLY_ROTATE;break;default:this.state=hn.NONE}break;default:this.state=hn.NONE}this.state!==hn.NONE&&this.dispatchEvent(Cd)}function bb(i){switch(this._trackPointer(i),this.state){case hn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case hn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case hn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case hn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=hn.NONE}}function Sb(i){this.enabled!==!1&&i.preventDefault()}function wb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var sv=Up(Ym(),1);var oi=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;var Ti={transparent:!0,depthWrite:!1,blending:uu,blendEquation:fs,blendSrc:ja,blendDst:Ja,blendEquationAlpha:fs,blendSrcAlpha:hu,blendDstAlpha:Ja},hl=`
  // \u8584\u9727\u7684 Mie \u6563\u5C04\uFF1Ac \u662F\u5149\u8D70\u7684\u65B9\u5411\u548C\u300C\u5F80\u93E1\u982D\u300D\u65B9\u5411\u7684\u593E\u89D2\u9918\u5F26\uFF0C\u5149\u671D\u4F60\u4F86\u6700\u4EAE\uFF0C\u5074\u9762\u8207\u5F8C\u65B9\u5EA7\u4F4D\u4ECD\u770B\u5F97\u5230\u67D4\u548C\u5149\u67F1
  // \u4E09\u9805\u6B0A\u91CD\u5408\u8A08 1\uFF08\u80FD\u91CF\u5B88\u6046\uFF09\uFF1A\u524D\u5411 HG\uFF08g = 0.62\uFF090.72\uFF0B\u5FAE\u5F31\u80CC\u5411 HG\uFF08g = -0.25\uFF090.16\uFF0B\u5747\u52FB\u6D6E\u5875 0.12
  // \u6700\u5F8C\u4E00\u884C\u5C0D\u9F4A\u539F\u672C\u5074\u770B\u7684\u4EAE\u5EA6\uFF08c = 0 \u7D04 0.61\uFF09\uFF0C\u4E26\u7528\u5E73\u6ED1\u80A9\u90E8\u53D6\u4EE3\u786C\u622A\u65B7\uFF0C\u5149\u675F\u6383\u904E\u93E1\u982D\u6642\u4E0D\u6703\u7A81\u7136\u8DF3\u4EAE
  float hazePhase(float c) {
    c = clamp(c, -1.0, 1.0);
    float fwd = 0.6156 / pow(max(1.3844 - 1.24 * c, 1e-4), 1.5);
    float back = 0.9375 / pow(max(1.0625 + 0.5 * c, 1e-4), 1.5);
    float p = 0.72 * fwd + 0.16 * back + 0.12;
    return 1.27 * p / (1.0 + 0.2 * p);
  }
  // \u76F4\u8996\u5149\u675F\u7684\u8EF8\u6642\u5713\u9310\u5074\u9762\u6703\u584C\u6210\u7A7A\u5FC3\u74B0\uFF1A\u6DE1\u6389\uFF0C\u4EA4\u7D66\u71C8\u53E3\u7729\u5149
  float axialFade(float c) { return 1.0 - smoothstep(0.84, 0.988, abs(c)); }
  // \u96D9\u5C64\u96FB\u5149\u8272\u5F69\uFF1A\u5916\u5C64\u7DAD\u6301\u6975\u9AD8\u98FD\u548C\u96FB\u5149\u7D14\u8272\uFF0C\u53EA\u6709\u6700\u7A84\u6838\u5FC3\u63A8\u5411\u71BE\u4EAE\uFF0C\u907F\u514D\u591A\u675F\u4EA4\u932F\u767C\u767D\u6D17\u6DE1
  vec3 beamColor(vec3 col, float core, float hdrGain) {
    float hot = pow(max(clamp(core, 0.0, 1.0), 1e-4), 4.5);
    vec3 vivid = pow(max(col, vec3(1e-4)), vec3(1.12)) * 1.32;
    vec3 c = mix(vivid, mix(col * 1.55, vec3(1.08), 0.38), hot * 0.58);
    return mix(c / (1.0 + 0.32 * max(c.r, max(c.g, c.b))) * 1.38, c * 1.24, hdrGain);
  }
`;function qm(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new $t("#02b4f5")},uC2:{value:new $t("#f8fafc")},uC3:{value:new $t("#02b4f5")},uPal:{value:Array.from({length:8},()=>new $t("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStageCol:{value:new $t("#02b4f5")},uWarmHeat:{value:0},uBeamSweep:{value:0},uStrobeK:{value:0},uBlackout:{value:0},uHdr:{value:0},uReduce:{value:0},uStand:{value:1},uHouse:{value:0},uSkipA:{value:[1e9,1e9,1e9]},uSkipB:{value:[1e9,1e9,1e9]}}}function Km(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function Zm(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function Ab(){let i=new vn;return i.setAttribute("position",new ke([-1,-1,0,3,-1,0,-1,3,0],3)),i.setAttribute("uv",new ke([0,0,2,0,0,2],2)),i}var fl=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Eb=`
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  uniform float uThreshold, uKnee;
  varying vec2 vUv;
  vec3 sampleSafe(vec2 uv) {
    vec4 s = texture2D(tSrc, uv);
    // \u6316\u6D1E\uFF08YouTube \u900F\u660E\u8655\uFF09\u4E0D\u8CA2\u737B\u6CDB\u5149\uFF0C\u907F\u514D\u87A2\u5E55\u9ED1\u6D1E\u7522\u751F\u786C\u908A
    return min(s.rgb * s.a, vec3(14.0));
  }
  void main() {
    // 4-tap box filter \u6291\u5236\u7D30\u624B\u71C8\uFF0F\u71C8\u53E3\u9583\u720D\uFF08firefly suppression\uFF09
    vec3 c = (
      sampleSafe(vUv + uTexel * vec2(-0.5, -0.5)) +
      sampleSafe(vUv + uTexel * vec2( 0.5, -0.5)) +
      sampleSafe(vUv + uTexel * vec2(-0.5,  0.5)) +
      sampleSafe(vUv + uTexel * vec2( 0.5,  0.5))
    ) * 0.25;
    float br = max(c.r, max(c.g, c.b));
    float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
    soft = (soft * soft) / max(4.0 * uKnee, 1e-4);
    float contrib = max(soft, br - uThreshold) / max(br, 1e-4);
    // \u7A0D\u5FAE\u62C9\u9AD8\u5F69\u5EA6\uFF0C\u907F\u514D\u6DF1\u85CD\uFF0F\u9752\uFF0F\u7D05\u5149\u6CDB\u958B\u5F8C\u892A\u8272\u6210\u7070\u767D
    vec3 outC = c * max(0.0, contrib);
    float l = dot(outC, vec3(0.2126, 0.7152, 0.0722));
    outC = mix(vec3(l), outC, 1.18);
    gl_FragColor = vec4(max(outC, vec3(0.0)), 1.0);
  }
`,Cb=`
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 sum = texture2D(tSrc, vUv).rgb * 4.0;
    sum += texture2D(tSrc, vUv - uTexel).rgb;
    sum += texture2D(tSrc, vUv + uTexel).rgb;
    sum += texture2D(tSrc, vUv + vec2(uTexel.x, -uTexel.y)).rgb;
    sum += texture2D(tSrc, vUv + vec2(-uTexel.x, uTexel.y)).rgb;
    gl_FragColor = vec4(sum * 0.125, 1.0);
  }
`,Rb=`
  uniform sampler2D tSrc;
  uniform sampler2D tPrev;
  uniform vec2 uTexel;
  uniform float uWeight;
  varying vec2 vUv;
  void main() {
    vec2 h = uTexel;
    vec3 sum = texture2D(tSrc, vUv + vec2(-h.x * 2.0, 0.0)).rgb;
    sum += texture2D(tSrc, vUv + vec2(-h.x,  h.y)).rgb * 2.0;
    sum += texture2D(tSrc, vUv + vec2(0.0,   h.y * 2.0)).rgb;
    sum += texture2D(tSrc, vUv + vec2( h.x,  h.y)).rgb * 2.0;
    sum += texture2D(tSrc, vUv + vec2( h.x * 2.0, 0.0)).rgb;
    sum += texture2D(tSrc, vUv + vec2( h.x, -h.y)).rgb * 2.0;
    sum += texture2D(tSrc, vUv + vec2(0.0,  -h.y * 2.0)).rgb;
    sum += texture2D(tSrc, vUv + vec2(-h.x, -h.y)).rgb * 2.0;
    vec3 prev = texture2D(tPrev, vUv).rgb;
    gl_FragColor = vec4(prev + (sum / 12.0) * uWeight, 1.0);
  }
`,Pb=`
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  uniform float uPass;
  varying vec2 vUv;
  void main() {
    float stepX = uTexel.x * (uPass < 0.5 ? 2.4 : 7.5);
    vec3 acc = vec3(0.0);
    float wSum = 0.0;
    for (int i = -4; i <= 4; i++) {
      float fi = float(i);
      float w = exp(-abs(fi) * 0.42);
      vec3 c = texture2D(tSrc, vUv + vec2(fi * stepX, 0.0)).rgb;
      if (uPass < 0.5) {
        float br = max(c.r, max(c.g, c.b));
        c *= smoothstep(0.65, 1.65, br);
      }
      acc += c * w;
      wSum += w;
    }
    gl_FragColor = vec4(acc / wSum, 1.0);
  }
`,Ib=`
  uniform sampler2D tScene;
  uniform sampler2D tBloom;
  uniform sampler2D tStreak;
  uniform float uBloomStrength, uStreakStrength, uExposure, uVignette, uShow, uTime, uReduce;
  uniform vec2 uStageUv;
  uniform vec3 uHazeCol;
  uniform float uStageFacing, uHazeAmt, uAspect;
  varying vec2 vUv;

  // AgX \u98A8\u683C\u7684\u4FDD\u5F69\u5EA6\u9AD8\u5149\u6EFE\u964D\uFF1A\u4EAE\u90E8\u5148\u6CBF\u8457\u539F\u672C\u7684\u8272\u76F8\u8B8A\u4EAE\uFF0C\u53EA\u6709\u758A\u4E86\u5F88\u591A\u675F\u7684\u6700\u6838\u5FC3\u624D\u5E73\u9806\u5730\u892A\u6210\u767D
  float curve(float x) { return clamp(x * (2.51 * x + 0.03) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
  vec3 filmic(vec3 x) {
    x = clamp(x * uExposure, 0.0, 64.0);
    float peak = max(max(x.r, max(x.g, x.b)), 1e-4);
    float tp = curve(peak);
    // \u9010\u901A\u9053\u66F2\u7DDA\uFF08\u4E2D\u9593\u8ABF\u8DDF\u539F\u672C\u4E00\u6A23\uFF09\u6DF7\u5165\u4FDD\u8272\u76F8\u66F2\u7DDA\uFF1A\u4EAE\u90E8\u7684\u85CD\uFF0F\u9752\uFF0F\u7D05\uFF0F\u91D1\u4E0D\u6703\u6B6A\u8272\u3001\u4E5F\u4E0D\u6703\u4E09\u500B\u901A\u9053\u4E00\u8D77\u649E\u9802
    vec3 perCh = vec3(curve(x.r), curve(x.g), curve(x.b));
    vec3 col = mix(perCh, x / peak * tp, 0.55 * smoothstep(0.25, 1.4, peak));
    // \u4E2D\u9AD8\u4EAE\u5EA6\u88DC\u4E00\u9EDE\u98FD\u548C\u5EA6\uFF0C\u8D8A\u63A5\u8FD1\u9802\u7AEF\u88DC\u5F97\u8D8A\u5C11\uFF0C\u907F\u514D\u786C\u908A\u88C1\u5207
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(vec3(l), col, 1.0 + 0.16 * uShow * (1.0 - tp * tp));
    // \u4EE5\u5C0D\u6578\u4EAE\u5EA6\uFF08\u66DD\u5149\u6A94\u6578\uFF09\u6C7A\u5B9A\u892A\u767D\uFF1A\u7D04 1.3 \u6A94\u958B\u59CB\u30014 \u6A94\u4EE5\u4E0A\u5E7E\u4E4E\u5168\u767D
    float white = smoothstep(1.3, 4.2, log2(peak));
    return clamp(mix(col, vec3(tp), white * 0.94), 0.0, 1.0);
  }

  // \u4E09\u89D2\u5206\u5E03\u96DC\u8A0A\uFF08-1 \u5230 1\uFF09\uFF0C\u6BCF\u79D2\u63DB 24 \u6B21\uFF0C\u50CF\u5E95\u7247\u9846\u7C92
  float h12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float grain() {
    vec2 p = gl_FragCoord.xy + floor(uTime * 24.0) * vec2(5.3, 9.7);
    return h12(p) - h12(p + 47.13);
  }

  // \u8584\u9727\u7684\u524D\u5411\u6563\u5C04\uFF1A\u770B\u5411\u821E\u53F0\u6642\u7A7A\u6C23\u5FAE\u5FAE\u767C\u4EAE\uFF0C\u96E2\u821E\u53F0\u5149\u4E2D\u5FC3\u8D8A\u9060\u8D8A\u6DE1\uFF08Henyey-Greenstein \u98A8\u683C\u7684\u5BEC\u7DE9\u8870\u6E1B\uFF0C\u6C92\u6709\u5713\u5F62\u908A\u754C\uFF09
  // \u4E58\u4E0A\u9577\u5BEC\u6BD4\uFF0C\u5149\u6688\u5728\u756B\u9762\u4E0A\u662F\u6B63\u5713\uFF1B0.25 \u628A\u6B63\u4E2D\u592E\u5CF0\u503C\u58D3\u5728\u7D04 0.09\uFF0C\u6697\u90E8\u4FDD\u6301\u6DF1\u9ED1
  float hazeScatter() {
    vec2 d = (vUv - uStageUv) * vec2(uAspect, 1.0);
    float r2 = dot(d, d);
    return 0.25 * (0.045 / (0.14 + r2 * 2.2) + 0.022 / (0.55 + r2 * 0.8)) * uStageFacing * uHazeAmt * uShow;
  }

  void main() {
    vec4 sc = texture2D(tScene, vUv);
    vec3 bloom = texture2D(tBloom, vUv).rgb * uBloomStrength;
    vec3 streak = texture2D(tStreak, vUv).rgb * uStreakStrength;
    vec3 glow = bloom + streak;
    vec3 veil = uHazeCol * hazeScatter();

    // \u8F15\u5FAE\u96FB\u5F71\u6697\u89D2\uFF08\u53EA\u5728\u958B\u6F14\u6642\u958B\u555F\uFF0C\u805A\u7126\u4E2D\u592E\u821E\u53F0\u8207\u5149\u675F\uFF09
    vec2 q = vUv * 2.0 - 1.0;
    float vig = 1.0 - dot(q * vec2(0.85, 0.95), q * vec2(0.85, 0.95)) * uVignette * uShow;

    if (sc.a < 0.02) {
      // YouTube \u6316\u6D1E\u5340\uFF1A\u4FDD\u7559 alpha = 0 \u8B93\u5E95\u5C64\u5F71\u7247\u5B8C\u6574\u986F\u793A\uFF0C\u540C\u6642\u628A\u524D\u666F\u5149\u675F\uFF0F\u8584\u9727\u8207\u6CDB\u5149\u4EE5 premultiplied additive \u758A\u5728\u5F71\u7247\u4E0A
      vec3 spill = filmic(sc.rgb + glow * 0.42 + veil * 0.25);
      gl_FragColor = vec4(spill, 1.0);
      #include <colorspace_fragment>
      gl_FragColor = vec4(gl_FragColor.rgb * 0.55, 0.0);
      return;
    }

    vec3 hdr = (sc.rgb + glow + veil) * vig;
    vec3 col = filmic(hdr);
    gl_FragColor = vec4(col, sc.a);
    #include <colorspace_fragment>
    // \u9846\u7C92\u52A0\u5728 sRGB \u8F38\u51FA\u4E0A\u624D\u5C0D\u5F97\u5230 8-bit \u8272\u968E\uFF1B\u6697\u90E8\u8272\u5E36\u6700\u660E\u986F\u6240\u4EE5\u6700\u5F37\uFF0C\u6E1B\u5C11\u52D5\u614B\u6642\u95DC\u6389
    if (uReduce < 0.5) {
      float luma = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
      float amp = 0.009 * mix(1.0, 0.3, smoothstep(0.05, 0.6, luma)) * sc.a;
      gl_FragColor.rgb = clamp(gl_FragColor.rgb + grain() * amp, 0.0, 1.0);
    }
  }
`,$m=new $t("#38b6ff"),Jm=i=>Number.isFinite(i)?Math.min(1,Math.max(0,i)):0;function jm(i,{mobile:t=!1}={}){let e=i.getContext(),n=!!i.capabilities.isWebGL2,s=!1;try{let H=e.getExtension("WEBGL_debug_renderer_info"),q=String(H?e.getParameter(H.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)||"");s=/swiftshader|llvmpipe|software|mesa offscreen/i.test(q)}catch{}let r=n&&!!(e.getExtension("EXT_color_buffer_half_float")||e.getExtension("EXT_color_buffer_float")),o=!s&&r,a=r?zi:fi,l=0;if(o&&!t&&typeof e.getInternalformatParameter=="function"&&e.RGBA16F)try{let H=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES);H&&H.length&&H[0]>=2&&(l=2)}catch{}let c=new ne,u=new Pr(-1,1,1,-1,0,1),f=new Ps,d=Ab(),h=new Le({uniforms:{tSrc:{value:null},uTexel:{value:new ne},uThreshold:{value:.88},uKnee:{value:.36}},vertexShader:fl,fragmentShader:Eb,depthTest:!1,depthWrite:!1}),m=new Le({uniforms:{tSrc:{value:null},uTexel:{value:new ne}},vertexShader:fl,fragmentShader:Cb,depthTest:!1,depthWrite:!1}),x=new Le({uniforms:{tSrc:{value:null},tPrev:{value:null},uTexel:{value:new ne},uWeight:{value:.85}},vertexShader:fl,fragmentShader:Rb,depthTest:!1,depthWrite:!1}),g=new Le({uniforms:{tSrc:{value:null},uTexel:{value:new ne},uPass:{value:0}},vertexShader:fl,fragmentShader:Pb,depthTest:!1,depthWrite:!1}),v=new Le({uniforms:{tScene:{value:null},tBloom:{value:null},tStreak:{value:null},uBloomStrength:{value:.58},uStreakStrength:{value:.32},uExposure:{value:1.12},uVignette:{value:.14},uShow:{value:1},uTime:{value:0},uReduce:{value:0},uStageUv:{value:new ne(.5,.5)},uStageFacing:{value:0},uHazeCol:{value:$m.clone()},uHazeAmt:{value:0},uAspect:{value:1.6}},vertexShader:fl,fragmentShader:Ib,depthTest:!1,depthWrite:!1}),b=new ie(d,v);b.frustumCulled=!1,f.add(b);let T=null,M=[],S=[],p=null,y=null,_=0,R=0,A=1;function I(H,q,vt={}){return new ri(Math.max(1,H),Math.max(1,q),{type:a,minFilter:kn,magFilter:kn,wrapS:Di,wrapT:Di,depthBuffer:!!vt.depth,stencilBuffer:!1,samples:vt.samples||0})}function B(H){return Number.isFinite(H)&&(A=Math.min(1,Math.max(.65,H))),A}function k(H,q){if(!o||(H=Math.max(2,Math.round(H*A)),q=Math.max(2,Math.round(q*A)),H===_&&q===R&&T))return;L(),_=H,R=q,T=I(H,q,{depth:!0,samples:l}),M=[],S=[];let vt=Math.max(2,H>>1),et=Math.max(2,q>>1);for(let ht=0;ht<4;ht++)M.push(I(vt,et)),ht<3&&S.push(I(vt,et)),vt=Math.max(2,vt>>1),et=Math.max(2,et>>1);let U=Math.max(2,H>>2),P=Math.max(2,q>>2);p=I(U,P),y=I(U,P)}function L(){T&&(T.dispose(),T=null),M.forEach(H=>H.dispose()),M=[],S.forEach(H=>H.dispose()),S=[],p&&(p.dispose(),p=null),y&&(y.dispose(),y=null)}function X(H,q,{tier:vt=2,showK:et=1,energy:U=.5,thermal:P=0,strobe:ht=0,time:xt=0,reduce:$=!1,renderScale:K,stageUv:Z,stageFacing:Et=0,hazeCol:ot,hazeAmt:Bt=0}={}){if(!o||vt<=0||et<.04)return i.render(H,q),!1;B(K);let Jt=i.getDrawingBufferSize(c);if(k(Jt.x,Jt.y),!T)return i.render(H,q),!1;let Vt=i.toneMapping,Nt=i.autoClear;try{i.toneMapping=$i,i.autoClear=!0,i.setRenderTarget(T),i.render(H,q),b.material=h,h.uniforms.tSrc.value=T.texture,h.uniforms.uTexel.value.set(1/_,1/R),h.uniforms.uThreshold.value=.88-.08*Math.min(1,P+ht*.5),i.setRenderTarget(M[0]),i.render(f,u);let le=vt>=2?4:3;b.material=m;for(let qt=1;qt<le;qt++){let me=M[qt-1];m.uniforms.tSrc.value=me.texture,m.uniforms.uTexel.value.set(1/me.width,1/me.height),i.setRenderTarget(M[qt]),i.render(f,u)}b.material=x;let Ot=M[le-1];for(let qt=le-2;qt>=0;qt--)x.uniforms.tSrc.value=Ot.texture,x.uniforms.tPrev.value=M[qt].texture,x.uniforms.uTexel.value.set(1/Ot.width,1/Ot.height),x.uniforms.uWeight.value=qt===0?.92:.82,i.setRenderTarget(S[qt]),i.render(f,u),Ot=S[qt];let Xt=S[0].texture,Kt=0;vt>=2&&(b.material=g,g.uniforms.tSrc.value=M[1].texture,g.uniforms.uTexel.value.set(1/M[1].width,1/M[1].height),g.uniforms.uPass.value=0,i.setRenderTarget(p),i.render(f,u),g.uniforms.tSrc.value=p.texture,g.uniforms.uTexel.value.set(1/p.width,1/p.height),g.uniforms.uPass.value=1,i.setRenderTarget(y),i.render(f,u),Xt=y.texture,Kt=(.14+U*.09+P*.14+ht*.16)*et),b.material=v,v.uniforms.tScene.value=T.texture,v.uniforms.tBloom.value=S[0].texture,v.uniforms.tStreak.value=Xt,v.uniforms.uBloomStrength.value=(.26+U*.12+P*.1+ht*.1)*et,v.uniforms.uStreakStrength.value=Kt,v.uniforms.uShow.value=et,v.uniforms.uTime.value=xt%60,v.uniforms.uReduce.value=$?1:0;let ue=!Z||Number.isFinite(Z.x)&&Number.isFinite(Z.y);Z&&ue?v.uniforms.uStageUv.value.set(Math.min(5,Math.max(-4,Z.x)),Math.min(5,Math.max(-4,Z.y))):v.uniforms.uStageUv.value.set(.5,.5),v.uniforms.uStageFacing.value=ue?Jm(Et):0,v.uniforms.uHazeCol.value.set(ot??$m),v.uniforms.uHazeAmt.value=Jm(Bt),v.uniforms.uAspect.value=_/R,i.setRenderTarget(null),i.render(f,u)}finally{i.setRenderTarget(null),i.toneMapping=Vt,i.autoClear=Nt}return!0}return{supported:o,render:X,setScale:B,resize(H,q){T&&k(H,q)},dispose(){L(),d.dispose(),h.dispose(),m.dispose(),x.dispose(),g.dispose(),v.dispose()}}}var Qm=()=>({house:null,show:null,texture:null,dispose(){}});function Lb(i){let t=i.getContext();if(!t||t.isContextLost())return!1;let e=t.getExtension("WEBGL_debug_renderer_info"),n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER)||"");return/swiftshader|llvmpipe|software|mesa offscreen/i.test(n)?!1:!!(t.getExtension("EXT_color_buffer_half_float")||t.getExtension("EXT_color_buffer_float"))}function Db(i){let t=new Ps,e=new Re(1,1,1),n=[];return i((r,o,[a,l,c],[u,f,d],h)=>{let m=new Ce({color:new $t(r).multiplyScalar(o),fog:!1,toneMapped:!1});h!==void 0&&(m.side=h),n.push(m);let x=new ie(e,m);x.scale.set(a,l,c),x.position.set(u,f,d),t.add(x)}),{scene:t,dispose(){e.dispose(),n.forEach(r=>r.dispose())}}}function Nb(i,t){if(i(t?"#0d1528":"#2b2d32",1,[24,12,24],[0,3,0],Xn),t)i("#1e3560",.9,[20,.1,20],[0,8.8,0]),i("#1e3560",1.6,[9,.1,9],[0,8.6,0]);else for(let e of[-7,-2.4,2.4,7])i("#ffe8cc",2.8,[15,.1,.55],[0,8.6,e]);for(let e of[-1,1])i("#85868a",.62,[.1,2.8,19],[e*11.5,1.2,1]),i("#77797e",.38,[.1,2,19],[e*11.3,3.8,1]);i("#85868a",.62,[20,2.8,.1],[0,1.2,11.5]),i("#77797e",.38,[20,2,.1],[0,3.8,11.3]),i("#606267",.4,[22,.1,22],[0,-2.8,0]),i("#1c3c74",.7,[12,3.2,.1],[0,1.8,-10.5])}function Fb(i,t){i(t?"#050912":"#040509",1,[24,12,24],[0,3,0],Xn),t&&i("#1e3560",.3,[18,.1,18],[0,8.8,0]),i("#8ad8ff",4.2,[5.4,3.2,.1],[0,1.8,-10.5]),i("#d6ecff",5,[13,.18,.3],[0,6.2,-9.4]);for(let s of[-1,1])i("#38b6ff",2.6,[3.6,2.6,.1],[s*5.4,1.6,-10.3]),i("#38b6ff",2,[.35,6,.35],[s*8.4,2.4,-9.6]);let e="#3f62c8",n="#b8703e";for(let s of[-1,1])[-5,0,5,10].forEach((r,o)=>{i((o+(s>0?1:0))%2?n:e,.42,[.1,1.7,4.6],[s*11.4,.35,r-.8])});[-8,-4,0,4,8].forEach((s,r)=>i(r%2?e:n,.42,[3.7,1.7,.1],[s,.35,11.4]))}function tg(i,{open:t=!1}={}){let e=null,n=null,s=null,r=[],o=()=>{r.splice(0).forEach(l=>l.dispose())},a=l=>{let c=Db(u=>l(u,t));try{let u=e.fromScene(c.scene,.04);return r.push(u),u.texture}finally{c.dispose()}};try{if(!Lb(i))return Qm();n=i.getRenderTarget(),s=[i.autoClear,i.autoClearColor,i.autoClearDepth,i.autoClearStencil],e=new Fo(i);let l=a(Nb),c=a(Fb);return{house:l,show:c,texture:l,dispose:o}}catch{return o(),s&&([i.autoClear,i.autoClearColor,i.autoClearDepth,i.autoClearStencil]=s,i.setRenderTarget(n)),Qm()}finally{e&&e.dispose()}}function eg(i){return new Le({uniforms:{...i,uMono:{value:0},uBarMode:{value:0},uBarAccent:{value:new $t("#eef6ff")},uBarHalfW:{value:18}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying float vX;
      uniform vec3 uC1, uC2, uC3, uStageCol, uBarAccent;
      uniform float uTime, uSwing, uHit, uRaise, uMono, uBarMode, uBarHalfW, uStrobeK, uWarmHeat, uHouse, uBlackout, uHdr, uReduce;
      vec3 hue(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
      void main() {
        float t = uReduce > 0.5 ? 0.0 : uTime;
        float sw = uReduce > 0.5 ? 0.0 : uSwing;
        float seg = floor(vX / .5), f = fract(vX / .5);
        float gap = smoothstep(.0, .09, f) * smoothstep(1.0, .91, f);
        float nx = clamp(abs(vX) / max(uBarHalfW, 1.0), 0.0, 1.0);
        vec3 c; float lvl;
        if (uHouse > 0.85 || uBarMode < 0.5) {
          // 0. \u7D93\u5178\u6D41\u52D5\u624B\u71C8\u8272\u5E36\uFF08\u5F85\u6A5F\uFF0F\u6292\u60C5\uFF09
          float ph = fract(seg * .035 - t * .22);
          vec3 pen = ph < .3333 ? mix(uC1, uC2, ph * 3.0) : ph < .6667 ? mix(uC2, uC3, ph * 3.0 - 1.0) : mix(uC3, uC1, ph * 3.0 - 2.0);
          c = mix(pen, hue(fract(seg * .025 - t * .1)), uMono);
          float cs = .5 + .5 * sin(seg * .55 - t * 3.2);
          float cs2 = cs * cs;
          float chase = .55 + .45 * cs2 * cs2 * cs2;
          lvl = chase * (.45 + uHit * .55 + uRaise * .3) * (1.0 - uBlackout * .96);
        } else if (uBarMode > 3.5) {
          // 4. \u786C\u9ED1\u5834\u62DB\u724C\u7D30\u7D05\u6C34\u5E73\u50CF\u7D20\u7DDA\uFF08That Band 0:42\uFF09\uFF1A\u5168\u5834\u6F06\u9ED1\u53EA\u7559\u5E7E\u6BB5\u4F4E\u8ABF\u8D64\u7D05\u9918\u706B
          float sparseSeg = step(0.55, fract(sin(seg * 12.9898) * 43758.5453));
          float pulse = 0.72 + 0.28 * sin(t * 2.4 + seg * 0.7);
          c = mix(uStageCol, vec3(1.0, 0.08, 0.12), 0.65);
          lvl = sparseSeg * pulse * 0.68;
        } else if (uBarMode < 1.5) {
          // 1. \u7D05\u767D\uFF0F\u4E3B\u526F\u8272\u4EA4\u932F\u50CF\u7D20\u8FFD\u9010\uFF08That Band 0:22 \u821E\u53F0\u524D\u7DE3\u689D\u71C8\uFF09
          float beatStep = floor(sw * 2.0);
          float alt = mod(seg + beatStep, 2.0);
          float activeCell = step(0.35, fract((seg * 0.22 - sw * 0.55)));
          c = mix(uStageCol * 1.2, uBarAccent * 1.15, alt);
          lvl = (0.28 + 0.95 * activeCell) * (0.65 + uHit * 0.55);
        } else if (uBarMode < 2.5) {
          // 2. grandMA3 Wings=2 \u4E2D\u5FC3\u5C0D\u7A31\u5916\u64F4\u50CF\u7D20\u6CE2\uFF08\u5F9E Ado \u7C60\u5B50\u6B63\u524D\u65B9\u5F80\u5169\u7FFC\u5954\u6D41\uFF09
          float ph = fract(sw * 0.5 - nx * 2.4);
          float wave = ph < 0.34 ? sin((ph / 0.34) * 3.14159265) : 0.0;
          c = mix(uStageCol * 1.25, uBarAccent * 1.25, wave * 0.72);
          lvl = 0.26 + wave * 1.15 + uHit * 0.38;
        } else {
          // 3. GLP JDC1 \u6DF7\u5408\u767D\u71B1\u983B\u9583\u689D\uFF0B\u9AD8\u98FD\u548C RGB \u5E95\u677F
          float ph = fract(sw * 1.0 - nx * 3.0);
          float pulse = ph < 0.4 ? 1.0 : 0.28;
          c = mix(uStageCol * 1.25, vec3(1.18, 1.2, 1.25), clamp(uStrobeK * 0.92 + uWarmHeat * 0.25 + pulse * 0.35, 0.0, 1.0));
          lvl = (0.55 + pulse * 0.75 + uStrobeK * 1.35 + uHit * 0.45);
        }
        c = mix(c, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.35 * (1.0 - step(3.5, uBarMode)));
        float gain = mix(min(1.0, lvl), min(2.4, lvl * 1.35), uHdr);
        gl_FragColor = vec4(c * gap * gain, 1.0);
        #include <colorspace_fragment>
      }`})}function ng(i,t,e){return new Le({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:Pn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec2 vUv; uniform vec3 uC1, uC2; uniform float uN, uSwing, uHit, uRaise, uFireK; uniform vec2 uSize;
      void main() {
        float x = vUv.x * uN, seg = floor(x);
        vec2 p = vec2((fract(x) - .5) * uSize.x / uN, (vUv.y - .5) * uSize.y);
        float r = length(p);
        vec2 h = fract(p / .055) - .5;                       // \u71C8\u9762\u4E0A\u4E00\u9846\u9846\u7684 LED
        float dots = smoothstep(.5, .2, length(h));
        float disc = smoothstep(.3, .27, r);
        float on = mod(seg + floor(uSwing), 2.0);            // \u6BCF\u62CD\u55AE\u96D9\u865F\u8F2A\u6D41
        float k = .22 + uHit * on * 1.1 + uRaise * .35 + uFireK * .6;
        vec3 c = mix(mod(seg, 2.0) < 1.0 ? uC1 : uC2, vec3(1.0), .25);
        float a = (disc * (.35 + .65 * dots) + exp(-r * r * 30.0) * .35) * k;
        gl_FragColor = vec4(c, a);
        #include <colorspace_fragment>
      }`})}var ar=Up(sg(),1),rg={flow:0,crowd:1,chart:2,lyric:3,vj:4},Ub=["flow","crowd","chart","lyric","vj"],og={cut:0,glitch:1,flash:2,wipe:3,fade:4},Ob=[0,280,420,480,700],zb={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},ch=16,Nr='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',Bb=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,dl=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function lg({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:o}){let a=[],l=new Ar(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new un(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:ch},()=>new un(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},u=ag(.6,!0,l),f=ag(5,!1,l),d=Gb(Q=>{c.uPopTex.value=Q}),h=Vb(Q=>{c.uYouTex.value=Q}),m=!1,x=!1;function g(){m||(m=!0,c.uIcons.value=Wb())}function v(Q,_t,st){let ut=st.w/st.h,at=ut<1?u:f,tt=new Le({uniforms:{...e,...c,uLyTex:at.u.tex,uLyG:at.u.g,uLyN:at.u.n,uLyS:at.u.s,uLyT:at.u.t,uFrame:{value:new un(0,0,1,1)},uGAsp:{value:ut},uAsp:{value:ut},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:_t==="side"||_t==="wall"?1:0},uDots:{value:_t==="side"?0:1},uSeed:{value:a.length*1.7}},vertexShader:Yb,fragmentShader:qb});Q.material=tt,Q.layers.set(2);let rt={mesh:Q,mat:tt,role:_t,typo:at,side:st.side||(st.x>.5?"R":"L"),w:st.w,h:st.h,x:st.x,y:st.y,group:st.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return a.push(rt),tt}function b(){let Q=new Map;for(let st of a)st.group&&(Q.has(st.group)||Q.set(st.group,[]),Q.get(st.group).push(st));for(let st of Q.values()){let ut=Math.min(...st.map(St=>St.x-St.w/2)),at=Math.max(...st.map(St=>St.x+St.w/2)),tt=Math.min(...st.map(St=>St.y-St.h/2)),rt=Math.max(...st.map(St=>St.y+St.h/2));for(let St of st)St.mat.uniforms.uFrame.value.set((St.x-St.w/2-ut)/(at-ut),(St.y-St.h/2-tt)/(rt-tt),St.w/(at-ut),St.h/(rt-tt)),St.mat.uniforms.uGAsp.value=(at-ut)/(rt-tt)}for(let st of a)st.mat.uniforms.uMirror.value=!st.group&&st.x>.5?1:0,st.delay=st.role==="side"?0:Math.min(260,Math.abs(st.x)*5);let _t=a.find(st=>st.role==="side");c.uCrowdAsp.value=K.aspect=_t?_t.w/_t.h:.6,K.updateProjectionMatrix()}let T=null,M=[],S=null,p={},y="",_="";function R(Q){if(!Q||!Q.lines){T=null,M=[],S=null,ct=null;return}S={lines:Q.lines,beat:Q.beat||null,climax:Q.climax!=null?+Q.climax:null,ballad:!!Q.ballad},T=ar.default.plan(S,{dur:Q.dur}),M=ar.default.notes(S,T.dur);let _t=S.beat?60/S.beat[0]:0;c.uSpan.value=_t?Math.min(3.2,Math.max(1.6,4*_t)):2.5,ct=null}function A(Q){Q=Q||{},Q.cues&&(p=Q.cues),Q.youTitle!=null&&(y=Q.youTitle,x=!0),Q.you!=null&&(_=Q.you,x=!0),c.uYouAsp.value=h.asp,vt=""}let I="",B=0,k=4,L="",X=null,H=!1,q=!1,vt="",et=!1,U="",P=-1e9;function ht(){if(!X||!H&&!q)return;let Q=!1,_t=!1;for(let st=0;st<a.length;st++){let ut=a[st];(ut.cur.m==="lyric"||ut.trDur&&ut.from.m==="lyric")&&(ut.typo===u?Q=!0:_t=!0)}H&&Q&&(u.draw(X.text,X.sub,X.style),H=!1),q&&_t&&(f.draw(X.text,X.sub,X.style),q=!1)}function xt(Q){if(Q&&Q.line){let _t=(Q.idx!=null?Q.idx:"")+"|"+Q.line+"|"+(Q.sub||"");if(_t!==I){I=_t,L=Q.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let st=S&&Q.idx!=null&&S.lines[Q.idx];B=st?st.t:0,k=st?Math.max(.8,ar.default.lineEnd(S,Q.idx,T?T.dur:1e9)-st.t):4;let ut=S&&(S.ballad||ar.default.kindOf(st)==="listen"),at=n||ut?3:Math.floor(dl((Q.idx||0)*13+5)*3);X={text:L,sub:Q.sub||"",style:at},H=!0,q=!0,ht()}}et=!!(Q&&Q.pop),et&&$(Q.pop,Q.popLabel||"",1)}function $(Q,_t,st){let ut=Q+"|"+_t+"|"+st;ut!==vt&&(vt=ut,U=Q,d.draw(Q,_t),c.uPopDim.value=st,st>=1&&(P=performance.now()))}let K=new Kn(60,.6,.5,900);K.layers.set(0),K.layers.enable(3);let Z=null,Et=0,ot=0,Bt=0,Jt=-1e9,Vt=0,Nt=0,le=16.7,Ot="",Xt=0,Kt=8,ue=0,qt=!1,me=!1,Wt=new W,de=new W,se=new W,Se=new W,j=new W,we=o&&o.cage?new W(o.cage.x,o.cage.y,o.cage.z):new W(0,5,(o?o.front:-20)-8),xe=null,re=null;function Gt(){return re||(re=new Ki(new Ni({map:Xb(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:Pn})),re.layers.set(3),re.visible=!!xe,re.scale.set(2.2,2.2,1),xe&&re.position.copy(Se),t.add(re),re)}function It(Q){xe=Q||null,Q&&Se.set(Q.x,Q.y+1.25,Q.z),re&&(re.visible=!!Q,Q&&re.position.copy(Se))}let Ft=r.length?Array.from({length:6},(Q,_t)=>r[Math.floor(dl(_t*97+11)*r.length)]):[];function jt(Q,_t,st){let ut=o,at=(ut.front+ut.back)/2,tt=ut.back-ut.front,rt=ut.width,St=Zt=>Bb(Math.min(1,Math.max(0,Zt))),yt=60;if(Q==="cageLow"){let Zt=ue>.5?1:-1,Yt=St(_t/Math.max(3.5,st));Wt.set(we.x+Zt*(3.2-Yt*1.4),we.y+(o.drum?.5:-.6)+Yt*.4,we.z+6.5-Yt*1.2),de.set(we.x,we.y+1.15,we.z),yt=38-6*Yt}else if(Q==="cageOrbit"){let Zt=ue>.5?1:-1,Yt=Zt*(.42+_t*.09),Qt=7.4;Wt.set(we.x+Math.sin(Yt)*Qt,we.y+1.2+Math.sin(_t*.25)*.3,we.z+Math.cos(Yt)*Qt),de.set(we.x,we.y+1.12,we.z),yt=36}else if(Q==="bandLow"){let Zt=ue>.5?1:-1,Yt=St(_t/Math.max(4,st));Wt.set(Zt*(8.5-Yt*5),ut.top+1.35,ut.front-.6),de.set(-Zt*3.5,ut.top+1.9,we.z+2.5),yt=44}else if(Q==="crane"){let Zt=St(_t/3.5);Wt.set(Math.sin(_t*.12)*4,ut.top+3+(ut.truss+6-ut.top-3)*Zt,ut.front-1-4*Zt),de.set(0,0,ut.front+tt*(.35+.15*Zt)),yt=72-8*Zt}else if(Q==="low"){let Zt=ue>.5?1:-1;Wt.set(Zt*(5+_t*.4),1.25,ut.front+1.2),de.set(-Zt*(2+_t*.6),2.4,ut.front+Math.min(28,tt*.4)),yt=74}else if(Q==="push"&&Ft.length){let Zt=Ft[Math.floor(ue*Ft.length)],Yt=St(_t/Math.max(4,st));Wt.set(Zt.x*.15,ut.top+2.6+Yt*.5,ut.front+.5+3*Yt),de.set(Zt.x,Zt.y+1.2,Zt.z),yt=46-18*Yt}else{let Zt=Math.sin(ue*6.28+_t*.16);Wt.set(0,ut.top+2.4,ut.front+.6),de.set(Zt*rt*.32,2.5+tt*.04,at),yt=58}if(Q==="you"&&xe){jt("pan",_t,st),j.copy(de);let Zt=St((_t-.6)/1.1),Yt=St((_t-1.2)/1.8),Qt=Wt.distanceTo(Se);return de.lerpVectors(j,Se,Zt),yt=58+(2*Math.atan(3.5/Qt)*180/Math.PI-58)*Yt,N=Yt,yt}return yt}let N=0;function w(Q,_t,st){let ut=Math.max(0,_t-Xt);N=0;let at=jt(Ot,n?4:ut,Kt);if(n||(Wt.x+=Math.sin(Q*.0011)*.05,Wt.y+=Math.sin(Q*.0017)*.04+st*.04,de.x+=Math.sin(Q*7e-4)*.15),K.position.copy(Wt),K.fov=at,K.updateProjectionMatrix(),K.lookAt(de),Ot==="you"&&xe&&N>.05){(x||!h.ready())&&(x=!1,h.draw(y,_)),se.copy(Se).project(K);let tt=se.z<1&&Math.abs(se.x)<1.2&&Math.abs(se.y)<1.2;c.uYou.value.set((se.x+1)/2,(se.y+1)/2,N,tt?1:0)}else c.uYou.value.w=0}let V=["cageLow","cageOrbit","bandLow"],ct=null,pt=null,Ct=-1;function zt(Q,_t){let st=Q.role==="side"?Q.side==="R"?_t.R:_t.L:_t.looks&&_t.looks[Q.role]||{m:"flow"};return!me&&st.m==="chart"&&(Q.role==="side"?st=Q.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:Q.role==="wall"?st={m:"vj",vj:2}:Q.role==="riser"?st={m:"vj",vj:0}:st={m:"flow"}),st}function gt(Q){if(!Q)return"";if(!me&&Q.type==="chart")return V[Math.floor(dl(Math.round(Q.t0*10)+17)*V.length)];if(!me&&Q.cam&&Q.cam!=="you"&&Q.cam!=="crane"){let _t=dl(Math.round(Q.t0*10)+29);if(_t<.55)return V[Math.floor(_t/.55*V.length)]}return Q.cam||""}function Tt(Q,_t,st){pt=Q;let ut=gt(Q);ut&&(Ot!==ut||Xt!==Q.t0)&&(Ot=ut,Xt=Q.t0,Kt=Q.t1-Q.t0,ue=dl(Math.round(Q.t0*10)+3)),ut||(Ot="");let at=og[Q.tr]||0;n&&at&&(at=og.fade);for(let tt of a){let rt=zt(tt,Q);if(rt.m===tt.cur.m&&(rt.vj||0)===(tt.cur.vj||0))continue;tt.from=tt.cur,tt.cur=rt;let St=tt.mat.uniforms;St.uModeA.value=rg[tt.from.m],St.uVjA.value=tt.from.vj||0,St.uModeB.value=rg[rt.m],St.uVjB.value=rt.vj||0,St.uTrType.value=at,tt.trAt=_t,tt.trDur=Ob[at],St.uTr.value=tt.trDur?0:1}}function Dt(Q){me=!!Q,me&&g(),ct=null}function G(Q,_t,st,ut){let at=st&&st.t!=null?st.t:Q/1e3,tt,rt;ut?T&&st?(Ct=ar.default.at(T,at),tt=T.segs[Ct],rt="b"+Ct):(tt=ar.default.idle(Q/1e3),rt="i"+tt.key,Ct=-1):(tt=ar.default.standby(),rt="standby",Ct=-1),rt!==ct&&(ct=rt,Tt(tt,Q,at));for(let Qt of a){if(!Qt.trDur)continue;let ee=(Q-Qt.trAt-Qt.delay)/Qt.trDur;Qt.mat.uniforms.uTr.value=Math.min(1,Math.max(0,ee)),ee>=1&&(Qt.trDur=0)}qt=a.some(Qt=>Qt.cur.m==="crowd"||Qt.trDur&&Qt.from.m==="crowd"),qt?(Gt(),w(Q,T&&st?at:Q/1e3,st&&st.hit||0)):c.uYou.value.w=0;let St=S&&S.beat;c.uBeatX.value=St?(at-St[1])/(60/St[0]):-1,c.uBeatP.value=St?60/St[0]:.5;let yt=0,Zt=null;if(M.length&&T&&st){let Qt=0,ee=M.length;for(;Qt<ee;){let te=Qt+ee>>1;M[te].t+M[te].len<at-.35?Qt=te+1:ee=te}for(let te=Qt;te<M.length&&yt<ch;te++){let ae=M[te];if(ae.t>at+c.uSpan.value*1.05)break;c.uNotes.value[yt++].set(ae.t-at,zb[ae.kind]||0,ae.len,ae.first?1:0),!Zt&&ae.t>at&&(Zt=ae)}}c.uNoteN.value=yt,!et&&Zt&&p[Zt.kind]&&$(Zt.kind==="call"&&Zt.label?Zt.label:p[Zt.kind],"NEXT",.55);let Yt=et?1:Zt?.85:0;c.uPop.value+=(Yt-c.uPop.value)*Math.min(1,_t*(Yt>c.uPop.value?12:5)),!n&&et&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(Q-P)/300))),ht(),u.u.t.value.x=f.u.t.value.x=T&&st?at-B:99,u.u.t.value.y=f.u.t.value.y=k}let wt=new hs,Lt=new Ne,D=new W,z=s?[160,240,360]:[160,240,360,480,640];function Y(Q,_t,st,ut){if(le+=((st||16.7)-le)*.08,!qt)return;Lt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),wt.setFromProjectionMatrix(Lt);let at=0;for(let St of a){if(St.cur.m!=="crowd"&&!(St.trDur&&St.from.m==="crowd"))continue;St.mesh.getWorldPosition(D),St.mesh.geometry.boundingSphere||St.mesh.geometry.computeBoundingSphere();let yt=St.mesh.geometry.boundingSphere.radius*Math.max(St.mesh.scale.x,St.mesh.scale.y);if(!wt.intersectsSphere({center:D,radius:yt}))continue;let Zt=Math.max(1,Q.position.distanceTo(D));at=Math.max(at,St.h/(2*Zt*Math.tan(Q.fov*Math.PI/360))*_t)}if(at<24)return;let tt=z.find(St=>St>=at*1.1)||z[z.length-1];if(tt!==ot&&(ot=tt,Bt=ut),!Z||tt!==Et&&ut-Bt>1e3){Et=tt;let St=Math.round(Et*c.uCrowdAsp.value);Z?Z.setSize(St,Et):(Z=new ri(St,Et,{minFilter:kn,magFilter:kn,depthBuffer:!0}),c.uCrowd.value=Z.texture)}if(Nt=le<18?s?20:30:le<24?s?15:24:le<33?12:8,at<140&&(Nt=Math.min(Nt,15)),ut-Jt<1e3/Nt-2)return;Jt=ut;let rt=i.getRenderTarget();i.setRenderTarget(Z),i.render(t,K),i.setRenderTarget(rt),Vt++}let F={type:"standby",tr:"fade",key:"standby",t0:0,next:null};function lt(){return pt&&(F.type=pt.type,F.tr=pt.tr,F.t0=pt.t0,F.key=Ct>=0?ct:pt.key),F.next=T&&Ct>=0&&T.segs[Ct+1]||null,F}function nt(Q){c.uLvl.value=Q}let mt=()=>c.uLvl.value;function Ut(){let Q=st=>a.filter(ut=>ut.role===st),_t={};for(let st of a)st.role!=="side"&&!(st.role in _t)&&(_t[st.role]=st.cur.m+(st.cur.m==="vj"?st.cur.vj:""));return{seg:Ct,type:pt?pt.type:"",cam:Ot,chartMode:me,side:Q("side").map(st=>st.cur.m+(st.cur.m==="vj"?st.cur.vj:"")),roles:_t,count:a.length,tr:a.map(st=>+st.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:Vt,hz:Nt,res:Z?[Z.width,Z.height]:null},notes:c.uNoteN.value,pop:U,popLvl:+c.uPop.value.toFixed(2),lyric:L,segs:T?T.segs.length:0,board:T?T.segs.map(st=>[+st.t0.toFixed(2),st.type,st.cam]):null}}function ft(){Z&&(Z.dispose(),Z=null),u.dispose(),f.dispose(),d.dispose(),h.dispose(),m&&c.uIcons.value&&c.uIcons.value!==l&&(c.uIcons.value.dispose(),c.uIcons.value=l),l.dispose(),re&&(re.material.map&&re.material.map.dispose(),re.material.dispose(),t.remove(re),re=null);for(let Q of a)Q.mat.dispose()}return{add:v,finalize:b,setSong:R,setInfo:A,setLine:xt,setSeat:It,setLevel:nt,level:mt,setChartMode:Dt,currentSeg:lt,update:G,render:Y,state:Ut,dispose:ft,MODE_NAME:Ub}}function pl(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var kb=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),Hb=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function ag(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,o=null,a=null,l={tex:{value:e},g:{value:new un(1,1,0,0)},n:{value:new un(0,0,0,0)},s:{value:new W(n,s,t?1:0)},t:{value:new un(99,4,0,0)}};function c(){a||([r,o]=pl(n,s),a=new yn(r),a.anisotropy=4,l.tex.value=a)}function u(h){let m=h.trim().split(/\s+/).filter(Boolean),x=Array.from(m.join("")),g=x.length;if(t){if(m.length>=2&&m.length<=4&&Math.max(...m.map(y=>Array.from(y).length))<=11)return m.map(y=>Array.from(y));let M=g<=7?1:g<=16?2:g<=27?3:4,S=Math.ceil(g/M),p=[];for(let y=0;y<g;y+=S)p.push(x.slice(y,y+S));return p}if(g<=12||m.length<2&&g<=16)return[x];let v=Math.ceil(g/2),b=0,T=1e9;for(let M=0;M<m.length-1;M++)b+=Array.from(m[M]).length,Math.abs(b-g/2)<T&&(T=Math.abs(b-g/2),v=b);return T>g*.25&&(v=Math.ceil(g/2)),[x.slice(0,v),x.slice(v)]}function f(h,m,x){c(),o.clearRect(0,0,n,s);let g=u(h).slice(0,4),v=g.reduce((p,y)=>p+y.length,0),b=Math.max(1,...g.map(p=>p.length)),T,M,S;if(t?(T=Math.min(s*.8/b,n*.9/(g.length*1.16),n*.42),M=T*1.16,S=s*.06):(T=Math.min(s*.66/g.length/1.1,n*.94/b),M=T*1.1,S=Math.max(s*.04,(s*.8-g.length*M)/2+(M-T)/2)),o.textAlign="center",o.textBaseline="middle",o.font=`800 ${Math.round(T*.86)}px ${Nr}`,o.fillStyle="#fff",g.forEach((p,y)=>p.forEach((_,R)=>{let A,I;t?(A=n/2+(g.length-1)/2*M-y*M,I=S+(R+.5)*T):(A=(n-p.length*T)/2+(R+.5)*T,I=S+y*M+T/2),o.save(),o.translate(A,I),t&&kb.has(_)&&o.rotate(Math.PI/2),t&&Hb.has(_)&&o.translate(T*.3,-T*.3),o.fillText(_,0,T*.04),o.restore()})),m){let p=Math.round(t?n*.06:s*.11);for(;o.font=`700 ${p}px ${Nr}`,!(o.measureText(m).width<=n*.92||p<=14);)p-=2;o.fillStyle="rgba(226,232,240,.92)",o.fillText(m,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(T,M,S,g.length),l.n.value.set(g[0]?g[0].length:0,g[1]?g[1].length:0,g[2]?g[2].length:0,g[3]?g[3].length:0),l.t.value.z=x,l.t.value.w=v,a.needsUpdate=!0}function d(){a&&(a.dispose(),a=null)}return{u:l,draw:f,dispose:d}}function Gb(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=pl(1024,256),r=new yn(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let u=150;for(;s.font=`900 ${u}px ${Nr}`,!(s.measureText(l).width<=1024*.94||u<=40);)u-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=u*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(l,1024/2,256*.62),s.fillStyle="#fff",s.fillText(l,1024/2,256*.62),c&&(s.font=`800 46px ${Nr}`,s.fillStyle="#ffe08a",s.fillText(c,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{tex:r,draw:o,dispose:a}}function Vb(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=pl(640,200),r=new yn(n),r.colorSpace=on,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let u=40;s.beginPath(),s.moveTo(u,8),s.arcTo(632,8,632,192,u),s.arcTo(632,192,8,192,u),s.arcTo(8,192,8,8,u),s.arcTo(8,8,632,8,u),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${Nr}`,s.fillText(l||"YOU",640/2,c?200*.38:200/2,640*.9),c&&(s.font=`700 44px ${Nr}`,s.fillText(c,640/2,200*.74,640*.9)),r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{draw:o,ready:()=>!!r,asp:640/200,dispose:a}}function Wb(){let[t,e]=pl(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,o,a=78)=>{e.font=`${a}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,o*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${Nr}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new yn(t);return s.colorSpace=on,s}function Xb(){let[i,t]=pl(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new yn(i);return n.colorSpace=on,n}var Yb=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    vec4 mv = viewMatrix * wp;
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,qb=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
  uniform vec3 uPal[8], uC1, uC2, uC3, uStageCol;
  uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uBlackout, uHdr;
  uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${ch}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
  uniform sampler2D uLyTex; uniform vec4 uLyG, uLyN, uLyT; uniform vec3 uLyS;

  float h11(float n) { return fract(sin(n * 127.1) * 43758.5453); }
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  vec3 palAt(float i) {
    int k = int(mod(floor(i + .5), max(uNCol, 1.0)));
    vec3 c = uPal[0];
    for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
    return c;
  }
  // \u821E\u53F0\u8272\u8207\u624B\u71C8\u8272\u878D\u5408\uFF1A\u55AE\u66F2\u8173\u672C\u6216\u7FFB\u8272\u6642\u8B93\u5168\u5834 LED \u7246\u8207\u5149\u675F\u3001\u96F7\u5C04\u5B8C\u5168\u7D71\u4E00\u8272\u7CFB
  vec3 stagePrimary() {
    float sLen = dot(uStageCol, uStageCol);
    return sLen > 0.01 ? mix(uC1, uStageCol, 0.72) : uC1;
  }
  float inside(vec2 q) { return step(0.0, q.x) * step(q.x, 1.0) * step(0.0, q.y) * step(q.y, 1.0); }
  // \u8CBC\u5716\u7167\u6BD4\u4F8B\u653E\u9032\u9019\u584A\uFF08contain\uFF09\u3001\u586B\u6EFF\uFF08cover\uFF09\uFF1BunCover \u662F\u53CD\u904E\u4F86
  vec2 fitIn(vec2 uv, float a, float ta) { vec2 p = uv - .5; if (a > ta) p.x *= a / ta; else p.y *= ta / a; return p + .5; }
  float sq(float x) { return x * x; }
  vec2 fitCover(vec2 uv, float a, float ta) { vec2 p = uv - .5; if (a > ta) p.y *= ta / a; else p.x *= a / ta; return p + .5; }
  vec2 unCover(vec2 q, float a, float ta) { vec2 p = q - .5; if (a > ta) p.y /= ta / a; else p.x /= a / ta; return p + .5; }

  // \u5E73\u5E38\u7684 LED \u756B\u9762\uFF1A\u6DF1\u9083\u9ED1\u66DC\u77F3\u821E\u53F0\u57FA\u5E95\uFF0B\u5EFA\u7BC9\u611F\u659C\u5411\u6D41\u52D5\u5149\u5E55\uFF0B\u547C\u5438\u5730\u5E73\u7DDA\uFF0B\u63A7\u53F0\u523B\u5EA6\u7DDA\uFF08\u4E16\u754C\u5EA7\u6A19\uFF0C\u76F8\u9130\u677F\u5B50\u9023\u6210\u4E00\u6574\u9762\uFF09
  vec3 flow() {
    vec2 p = vW.xy - uCen;
    float t = uReduce > 0.5 ? 0.0 : uTime;
    vec3 pri = stagePrimary();
    vec3 acc = mix(uC2, vec3(0.88, 0.96, 1.0), 0.45);
    float n1 = noise(p * 0.13 + vec2(t * 0.16, -t * 0.09));
    float n2 = noise(p * 0.28 + vec2(n1 * 1.1 - t * 0.12, n1 * 0.9 + t * 0.15));
    float silk = smoothstep(0.3, 0.86, n1 * 0.52 + n2 * 0.48);
    float contour = smoothstep(0.56, 0.62, n2) * smoothstep(0.71, 0.63, n2);
    float horizon = exp(-sq(p.y * 0.13 + sin(p.x * 0.11 - t * 0.52) * 0.65) * 4.2);
    float h2 = horizon * horizon;
    // \u6975\u7D30\u5EFA\u7BC9\u683C\u7DDA\uFF08\u4E16\u754C\u5EA7\u6A19 2m \u9593\u9694\uFF09\u589E\u52A0\u5DE8\u578B\u821E\u53F0\u5DE5\u7A0B\u611F
    vec2 gLine = abs(fract(p * 0.5) - 0.5);
    float grid = smoothstep(0.492, 0.475, max(gLine.x, gLine.y));
    vec3 c = vec3(0.005, 0.009, 0.018) + pri * (silk * 0.18 + horizon * 0.34 + (1.0 - grid) * 0.045);
    c += acc * (contour * 0.42 + h2 * h2 * (0.35 + uHit * 0.55 + uRaise * 0.35));
    c = mix(c, vec3(1.0, 0.38, 0.1), uFireK * 0.65);
    return c * (0.68 + uHit * 0.42 + uRaise * 0.32 + uFireK * 0.48);
  }

  // \u73FE\u4EE3\u65E5\u7CFB\u5927\u578B Arena\uFF0F\u5DE8\u86CB\u6F14\u5531\u6703 LED \u8996\u89BA\uFF08\u540C\u6B65 uStageCol\u3001uSwing \u62CD\u9EDE\u8207 grandMA3 \u5C0D\u7A31\u7F8E\u5B78\uFF09\uFF1A
  //   0 \u5EFA\u7BC9\u611F\u5C0D\u7A31\u983B\u9583\u5149\u67F1\uFF08Kinetic Monoliths\uFF09  1 \u6C34\u58A8\u51B7\u7159\uFF0B\u96D9\u5C64\u96FB\u5149\u7B49\u9AD8\u7DDA\uFF08Smoked Ink Topography\uFF09
  //   2 \u900F\u8996\u7DDA\u6846\u96A7\u9053\uFF0B\u6383\u63CF\u5149\u5203\uFF08Lattice Corridor\uFF09 3 \u9AD8\u6F6E\u8755\u65E5\u653E\u5C04\u5149\u7206\uFF0B\u7BC0\u62CD\u885D\u64CA\u6CE2\uFF08Eclipse Nova\uFF09
  //   4 \u5C0D\u7A31\u7ACB\u9AD4\u8072\u6CE2\u983B\u8B5C\uFF0B\u5CF0\u503C\u767D\u9EDE\uFF08Spectrum Telemetry\uFF09
  vec3 vj(float k, vec2 g) {
    vec2 p = (g - .5) * vec2(uGAsp, 1.0);
    float t = uReduce > .5 ? 0.0 : uTime, hit = uReduce > .5 ? 0.0 : uHit;
    float sw = uReduce > .5 ? 0.0 : uSwing;
    vec3 pri = stagePrimary();
    vec3 c1 = mix(palAt(uColIdx), pri, 0.68);
    vec3 c2 = mix(palAt(uColIdx + 1.0), vec3(0.92, 0.97, 1.0), 0.48);
    vec3 bg = vec3(0.004, 0.007, 0.016), c = bg;
    float r = length(p) + 1e-3, a = atan(p.y, p.x + 1e-6);
    if (k < .5) {
      // 0: Kinetic Strobe Monoliths \u2014 grandMA3 Wings=2 \u4E2D\u5FC3\u5C0D\u7A31\u983B\u9583\u5EFA\u7BC9\u5149\u67F1\uFF0B\u767D\u71B1\u9802\u7DE3
      float cols = max(6.0, floor(8.0 * uGAsp + 4.0));
      float cx = floor(g.x * cols), fx = fract(g.x * cols);
      float bar = smoothstep(0.09, 0.2, fx) * smoothstep(0.91, 0.8, fx);
      float distC = abs((cx + 0.5) / cols - 0.5) * 2.0;
      float ph = fract(sw * 0.5 - distC * 1.15);
      float wingWave = ph < 0.36 ? sin((ph / 0.36) * 3.14159265) : 0.0;
      float hCol = 0.28 + 0.62 * (0.4 + 0.6 * wingWave + 0.22 * sin(cx * 1.7 + t * 2.4));
      float yDist = abs(g.y - 0.5) * 2.0;
      float body = smoothstep(hCol, hCol - 0.14, yDist);
      float cap = exp(-sq((yDist - hCol) * 36.0));
      float strobe = step(0.68, h11(cx * 4.3 + floor(sw * 2.0))) * hit;
      float scan = 0.82 + 0.18 * step(0.4, fract(g.y * 36.0 - t * 2.5));
      c += c1 * bar * body * scan * (0.28 + wingWave * 0.82);
      c += c2 * bar * (cap * 1.15 + strobe * 1.25 * smoothstep(1.0, 0.2, yDist));
      c += c1 * exp(-abs(g.y - 0.5) * 22.0) * (0.28 + hit * 0.65);
    } else if (k < 1.5) {
      // 1: Smoked Ink & Electric Contours \u2014 Ado \u98A8\u683C\u9ED1\u66DC\u77F3\u6C34\u58A8\uFF0B\u96D9\u5C64\u92B3\u5229\u96FB\u5149\u7B49\u9AD8\u7DDA
      vec2 q = p * 1.75;
      float w1 = noise(q + vec2(t * 0.15, -t * 0.11));
      float w2 = noise(q * 1.9 + vec2(w1 * 1.85 - t * 0.14, w1 * 1.35 + t * 0.09));
      float w3 = noise(q * 3.4 - vec2(w2 * 1.2 + t * 0.18, -t * 0.12));
      float ink = smoothstep(0.28, 0.82, w2 * 0.72 + w3 * 0.28);
      float ring1 = smoothstep(0.51, 0.555, w2) * smoothstep(0.61, 0.56, w2);
      float ring2 = smoothstep(0.68, 0.71, w2) * smoothstep(0.75, 0.715, w2);
      float vig = 1.0 - smoothstep(0.22, 1.25, r) * 0.55;
      c += c1 * ink * 0.36 * vig + c1 * ring1 * (0.95 + hit * 0.85) + c2 * ring2 * (1.2 + hit * 1.15);
    } else if (k < 2.5) {
      // 2: Perspective Lattice Corridor \u2014 \u900F\u8996\u7DDA\u6846\u5E7E\u4F55\u96A7\u9053\uFF08\u547C\u61C9 That Band \u9435\u5854\u5E7E\u4F55\u8996\u89BA\uFF09\uFF0B\u4EA4\u53C9\u6383\u63CF\u5149\u5203
      vec2 zUv = p / max(0.14, r);
      float depth = fract(0.65 / max(0.08, r) - sw * 0.28 - t * 0.35);
      float boxR = max(abs(p.x / max(uGAsp * 0.5, 0.35)), abs(p.y * 2.0));
      float frames = exp(-sq((fract(log(max(0.05, boxR)) * 1.9 - sw * 0.35 - t * 0.3) - 0.5) * 18.0));
      float spokes = exp(-sq(sin(a * 6.0 + sin(t * 0.4) * 0.4) * 14.0)) * smoothstep(0.06, 0.28, r);
      c += c1 * (frames * 0.65 + spokes * 0.42) * smoothstep(0.05, 0.35, r) * (0.7 + hit * 0.65);
      c += c2 * frames * depth * 0.55 * smoothstep(0.12, 0.55, r);
      for (int i = 0; i < 4; i++) {
        float fi = float(i);
        float ang = sin(t * (0.42 + fi * 0.11) + fi * 1.7 + uSeed) * 0.72;
        vec2 o = vec2((fi / 3.0 - 0.5) * uGAsp * 0.76, -0.56);
        vec2 d = vec2(sin(ang), cos(ang)), rel = p - o;
        float along = dot(rel, d), dist = abs(rel.x * d.y - rel.y * d.x);
        float beam = exp(-dist * dist * 680.0) * step(0.0, along) * (1.0 - smoothstep(0.45, 1.65, along));
        c += mix(c1, c2, step(1.5, fi)) * beam * (1.15 + hit * 0.95);
      }
      c += c1 * exp(-abs(g.y - 0.16) * 20.0) * (0.28 + hit * 0.52);
    } else if (k < 3.5) {
      // 3: Climax Eclipse Nova \u2014 \u6697\u9ED1\u65E5\u8755\u6838\u5FC3\uFF0B\u96D9\u5C64\u53CD\u5411\u65CB\u8F49\u653E\u5C04\u5149\u675F\uFF0B\u7BC0\u62CD\u64F4\u6563\u885D\u64CA\u6CE2\u74B0
      float rc1 = 0.5 + 0.5 * cos(a * 14.0 - t * 2.1), rc1_2 = rc1 * rc1, rc1_4 = rc1_2 * rc1_2;
      float rays1 = rc1_4 * rc1_4 * rc1_2 * exp(-r * 0.88);
      float rc2 = 0.5 + 0.5 * cos(a * 7.0 + t * 1.3), rc2_2 = rc2 * rc2, rc2_4 = rc2_2 * rc2_2, rc2_8 = rc2_4 * rc2_4;
      float rays2 = rc2_8 * rc2_8 * exp(-r * 0.58);
      float ringPh = fract(sw * 0.5);
      float shock = exp(-sq((r - ringPh * 1.15) * 26.0)) * (1.0 - ringPh);
      float eclipse = smoothstep(0.075, 0.11, r);
      float corona = exp(-sq((r - 0.11) * 22.0));
      c += (c1 * rays1 * (0.95 + hit * 1.15) + c2 * rays2 * 0.9) * eclipse;
      c += c2 * (corona * (1.1 + hit * 1.25) + shock * 1.25);
      c += vec3(1.0, 0.44, 0.14) * uFireK * (0.38 + rays1 * 0.9 + corona * 0.8);
    } else {
      // 4: Symmetrical Audio Spectrum & Telemetry \u2014 \u9AD8\u53CD\u5DEE\u5C0D\u7A31\u591A\u6BB5\u983B\u8B5C\uFF0B\u767D\u71B1\u5CF0\u503C\u9396\u5B9A\u9EDE\uFF0B\u63A7\u53F0\u523B\u5EA6
      float bands = max(12.0, floor(16.0 * uGAsp + 6.0));
      float bi = floor(g.x * bands), bf = fract(g.x * bands);
      float bMask = smoothstep(0.12, 0.24, bf) * smoothstep(0.88, 0.76, bf);
      float sym = abs((bi + 0.5) / bands - 0.5) * 2.0;
      float envS = 0.5 + 0.5 * sin(sym * 9.0 - sw * 1.5 - t * 2.2);
      float env = 0.16 + 0.62 * envS * envS * (1.0 - sym * 0.45);
      env += 0.24 * h11(bi * 2.7 + floor(sw * 2.0)) * (0.45 + 0.55 * hit);
      env = clamp(env * (0.72 + hit * 0.45 + uRaise * 0.25), 0.08, 0.92);
      float ySym = abs(g.y - 0.5) * 2.0;
      float segs = smoothstep(0.14, 0.34, fract(ySym * 14.0));
      float fill = step(ySym, env) * segs;
      float peak = exp(-sq((ySym - min(0.95, env + 0.055)) * 42.0));
      c += mix(c1, c2, ySym) * bMask * fill * (0.85 + hit * 0.65);
      c += c2 * bMask * peak * 1.35;
      // \u4E0A\u4E0B\u6975\u7D30\u523B\u5EA6\u7DDA\uFF08\u5C0E\u64AD\u6642\u9593\u78BC\u8996\u89BA\u611F\uFF09
      float tick = step(0.82, fract(g.x * 24.0)) * (step(0.955, g.y) + step(g.y, 0.045));
      c += c2 * tick * 0.38;
    }
    return c;
  }

  // \u821E\u53F0\uFF0F\u89C0\u773E\u5373\u6642\u8F49\u64AD\u93E1\u982D\uFF08IMAG\uFF09\uFF1A\u96FB\u5F71\u7D1A\u9AD8\u53CD\u5DEE\u8ABF\u8272\uFF0B\u8B8A\u5F62\u93E1\u982D\u6A6B\u5411\u9AD8\u5149\u7D72\uFF0B\u5FAE\u7D30\u8F49\u64AD\u53D6\u666F\u6846\u8207 LIVE \u6307\u793A\u9EDE
  vec3 crowd(vec2 uv) {
    vec2 q = fitCover(uv, uAsp, uCrowdAsp);
    vec3 raw = texture2D(uCrowd, q).rgb;
    // \u6A6B\u5411\u8B8A\u5F62\u93E1\u982D\u9AD8\u5149\u62C9\u7D72\uFF08Anamorphic streak\uFF09
    vec3 sL = texture2D(uCrowd, q - vec2(0.014, 0.0)).rgb;
    vec3 sR = texture2D(uCrowd, q + vec2(0.014, 0.0)).rgb;
    float hi = smoothstep(0.45, 1.0, max(raw.r, max(raw.g, raw.b)));
    vec3 pri = stagePrimary();
    vec3 streak = max(vec3(0.0), (sL + sR) * 0.5 - 0.34) * mix(pri, vec3(0.6, 0.88, 1.0), 0.5) * 0.72;
    // \u96FB\u5F71 S-curve \u9AD8\u53CD\u5DEE\uFF0B\u6697\u90E8\u58D3\u6DF1\u540C\u6B65\u7576\u524D\u821E\u53F0\u8272\u8ABF\uFF0B\u4EAE\u90E8\u6E05\u900F\u767D\u71B1
    vec3 c = raw * 1.32;
    c = smoothstep(vec3(0.022), vec3(0.95), c);
    vec3 gradeTint = mix(pri * 0.08 + vec3(0.008, 0.015, 0.032), vec3(0.96, 0.98, 1.0), c);
    c = mix(c, gradeTint, 0.34) + streak + pri * hi * 0.16;
    // \u7D30\u7DFB\u93E1\u982D\u6697\u89D2\uFF0B\u6975\u5FAE\u6709\u6A5F\u81A0\u7247\u9846\u7C92
    float vig = 1.0 - smoothstep(0.32, 0.86, length((uv - 0.5) * vec2(1.0, 1.12)));
    c *= 0.58 + 0.42 * vig;
    float grain = (h21(floor(uv * 320.0) + floor(uTime * (uReduce > 0.5 ? 0.0 : 18.0))) - 0.5) * 0.028;
    c += grain;
    // \u5DE8\u86CB\u5BE6\u6CC1\u8F49\u64AD\uFF08IMAG\uFF09\u6975\u7D30\u53D6\u666F\u56DB\u89D2\u7DDA\u8207\u5DE6\u4E0A\u89D2\u5FAE\u5C0F\u7D05\u9EDE LIVE \u6307\u793A\u71C8
    vec2 bDist = min(uv, 1.0 - uv) * vec2(uAsp, 1.0);
    float inM = step(0.026, min(bDist.x, bDist.y));
    float cornerBox = (1.0 - step(0.031, min(bDist.x, bDist.y))) * step(max(bDist.x, bDist.y), 0.095) * inM;
    c = mix(c, vec3(0.9, 0.95, 1.0), cornerBox * 0.32);
    vec2 recP = (uv - vec2(0.065, 0.945)) * vec2(uAsp, 1.0);
    float recBlink = uReduce > 0.5 ? 0.85 : (0.55 + 0.45 * sin(uTime * 4.5));
    float recDot = smoothstep(0.013, 0.008, length(recP)) * recBlink;
    c = mix(c, vec3(1.0, 0.16, 0.18), recDot * 0.85);
    if (uYou.w > .5) {
      vec2 f = unCover(uYou.xy, uAsp, uCrowdAsp);
      float k = uYou.z, h0 = .075 + .12 * (1.0 - k);
      vec2 half_ = vec2(h0 / uAsp, h0), d = abs(uv - f) / half_;
      float inBox = step(max(d.x, d.y), 1.0);
      c *= mix(1.0, .45, (1.0 - inBox) * k);
      float edge = step(.86, max(d.x, d.y)) * inBox * step(.55, min(d.x, d.y));
      vec3 amber = vec3(1.0, .78, .25);
      c = mix(c, amber * (uReduce > 0.5 ? 1.15 : (1.1 + .4 * sin(uTime * 8.0))), edge * smoothstep(.2, .6, k));
      // \u6A19\u7C64\uFF1A\u6846\u7684\u6B63\u4E0A\u65B9\uFF08\u592A\u4E0A\u9762\u5C31\u653E\u4E0B\u9762\uFF09
      float th = .065, tw = th * uYouAsp / uAsp;
      vec2 tc = vec2(clamp(f.x, tw * .5 + .02, 1.0 - tw * .5 - .02), f.y + h0 + th * .75);
      if (tc.y > 1.0 - th * .6) tc.y = f.y - h0 - th * .75;
      vec2 tu = (uv - tc) / vec2(tw, th) + .5;
      vec4 tg = texture2D(uYouTex, tu) * inside(tu);
      c = mix(c, tg.rgb, tg.a * smoothstep(.5, .9, k));
    }
    return max(vec3(0.0), c);
  }

  // \u61C9\u63F4\u8B5C\u9762\uFF1A\u76F4\u7684\u87A2\u5E55\u97F3\u7B26\u5F80\u4E0B\u6389\u3001\u6A6B\u7684\u5F80\u5DE6\u8DD1\uFF1B\u4E09\u8ECC\uFF08\u62CD\u624B\u985E\uFF0F\u558A\u8072\u3001\u52D5\u4F5C\uFF0F\u8DF3\u3001\u63EE\u624B\u71C8\uFF09\uFF0C\u5224\u5B9A\u7DDA\u78B0\u5230\u6642\u9583
  vec3 chart(vec2 uv) {
    bool vert = uAsp < 1.0;
    vec2 P = vec2(uv.x * uAsp, uv.y);
    float Al = vert ? 1.0 : uAsp, Bl = vert ? uAsp : 1.0;
    float A = vert ? P.y : P.x, B = vert ? P.x : P.y;
    float Aj = Al * (vert ? .34 : .12), As = Al * (vert ? .8 : .98);
    vec3 c1 = palAt(uColIdx), c2 = palAt(uColIdx + 1.0);
    vec3 col = vec3(.01, .012, .03) + c1 * .05;
    float lb = fract(B / Bl * 3.0);
    float lane = smoothstep(.0, .02, lb) * smoothstep(1.0, .98, lb);
    col += c1 * .035 * lane * step(Aj - .02, A) * step(A, As);
    col += c1 * .25 * (1.0 - lane) * step(A, As);
    // \u62CD\u7DDA\uFF1A\u5C0F\u7BC0\u7DDA\u4EAE\u4E00\u9EDE
    if (uBeatX > -.5) {
      float kb = ceil(uBeatX);
      for (int i = 0; i < 12; i++) {
        float kk = kb + float(i), Ak = Aj + (kk - uBeatX) * uBeatP / uSpan * (As - Aj);
        if (Ak > As) break;
        float bar = mod(kk, 4.0) < .5 ? 1.0 : .35;
        col += c2 * bar * .25 * exp(-sq((A - Ak) * 180.0));
      }
    }
    float R = min(Bl / 3.0 * .34, (As - Aj) * .1), hitK = 0.0;
    for (int i = 0; i < ${ch}; i++) {
      if (float(i) >= uNoteN) break;
      vec4 nt = uNotes[i];
      float kind = nt.y, ln = kind > .5 && kind < 2.5 ? 0.0 : kind > 2.5 && kind < 4.5 ? 2.0 : 1.0;
      float Bc = Bl * (ln + .5) / 3.0, An = Aj + nt.x / uSpan * (As - Aj);
      vec2 cc = vert ? vec2(Bc, An) : vec2(An, Bc);
      vec3 nc = kind < .5 ? vec3(1.0, .8, .3) : kind > 2.5 && kind < 3.5 ? vec3(1.0, .45, .55) : mix(c1, vec3(1.0), .25);
      if (nt.x < 0.0) {
        hitK = max(hitK, exp(nt.x * 10.0) * step(-.3, nt.x));
        float rr = R * (1.0 + -nt.x * 7.0), dd = abs(length(P - (vert ? vec2(Bc, Aj) : vec2(Aj, Bc))) - rr);
        col += nc * exp(-dd * dd * 9000.0) * max(0.0, 1.0 + nt.x * 3.3) * 1.5;
      }
      // \u9577\u6309\uFF08\u558A\u8072\u3001\u52D5\u4F5C\uFF09\uFF1A\u62D6\u4E00\u689D\u5C3E\u5DF4
      if (nt.z > 0.05) {
        float a0 = max(An, Aj), a1 = Aj + (nt.x + nt.z) / uSpan * (As - Aj);
        float on = step(a0, A) * step(A, min(a1, As)) * step(abs(B - Bc), R * .32);
        col = mix(col, nc * .55, on * .8);
      }
      if (nt.x < -.06 || An > As + R) continue;
      float d = length(P - cc), fade = smoothstep(As + R, As - R * .5, An);
      float disc = smoothstep(R, R * .9, d), ring = smoothstep(R * .14, .0, abs(d - R * .93));
      vec2 iu = (P - cc) / (R * 1.5) + .5;
      vec4 ic = texture2D(uIcons, vec2((kind + clamp(iu.x, 0.0, 1.0)) / 6.0, clamp(iu.y, 0.0, 1.0))) * inside(iu);
      vec3 nb = mix(vec3(.02, .025, .05), nc * .35, .7) * (kind > 1.5 && kind < 2.5 ? .4 : 1.0);
      col = mix(col, nb, disc * fade);
      col = mix(col, ic.rgb, ic.a * disc * fade);
      col += nc * ring * fade * 1.3 + nc * exp(-sq(d / R - 1.0) * 6.0) * .25 * fade;
    }
    // \u5224\u5B9A\u7DDA
    float jl = exp(-sq((A - Aj) * 120.0));
    col += mix(c1, vec3(1.0), .35 + hitK * .5) * jl * (.8 + hitK * 2.0);
    col += c1 * hitK * .25 * exp(-abs(A - Aj) * 12.0);
    // \u76F4\u7684\u87A2\u5E55\uFF1A\u6700\u4E0A\u9762\u4E00\u689D\u653E\u63D0\u793A\u5927\u5B57
    if (vert) {
      vec2 band0 = vec2(0.02, As + .015), band1 = vec2(.98, .99);
      vec2 bu = (uv - band0) / (band1 - band0);
      float bAsp = (band1.x - band0.x) * uAsp / (band1.y - band0.y);
      vec2 pu = fitIn(bu, bAsp, 4.0);
      vec4 p = texture2D(uPopTex, pu) * inside(pu) * inside(bu);
      col = mix(col, p.rgb * uPopDim, p.a * min(uPop, 1.0));
      col += c1 * p.a * max(0.0, uPop - 1.0) * 2.0;
    }
    return col;
  }

  // \u6B4C\u8A5E\u52D5\u614B\u6392\u7248\uFF1A\u540C\u6B65\u821E\u53F0\u4E3B\u8272\u3001\u63DB\u53E5\u659C\u5207\u5149\u5203\u6383\u904E\u3001\u6DF1\u9083\u58A8\u8272\u80CC\u666F\uFF0B\u9713\u8679\u5B57\u7DE3\u767C\u5149
  vec3 lyric(vec2 uv) {
    vec3 pri = stagePrimary();
    vec3 c1 = mix(palAt(uColIdx), pri, 0.65), c2 = mix(palAt(uColIdx + 1.0), vec3(0.92, 0.97, 1.0), 0.45);
    float vig = 1.0 - smoothstep(0.25, 0.92, length(uv - 0.5));
    vec3 bg = vec3(.007, .009, .018) + mix(c1, c2, uv.y) * (.14 * (1.0 - uv.y) + .06 * vig);
    // \u63DB\u53E5\u77AC\u9593\u4E00\u9053\u659C\u5207\u96FB\u5149\u6383\u904E\u80CC\u666F
    float el0 = uLyT.x;
    if (el0 < 0.65 && uReduce < 0.5) {
      float slash = exp(-sq((uv.x * 0.8 + uv.y * 0.5 - el0 * 2.1 + 0.2) * 18.0)) * (1.0 - el0 / 0.65);
      bg += c2 * slash * 0.55;
    }
    bg *= .88 + uHit * .28;
    vec2 q = fitIn(uv, uAsp, uLyS.x / uLyS.y);
    if (inside(q) < .5) return bg;
    vec2 px = vec2(q.x * uLyS.x, (1.0 - q.y) * uLyS.y);
    float cell = uLyG.x, pitch = uLyG.y, ngr = uLyG.w, grp, idx, gN = 0.0, pre = 0.0;
    vec2 o;
    bool ok;
    if (uLyS.z > .5) {
      float right = uLyS.x * .5 + (ngr - 1.0) * .5 * pitch;
      grp = floor((right - px.x) / pitch + .5);
      float cx = right - grp * pitch;
      idx = floor((px.y - uLyG.z) / cell);
      o = vec2(cx - cell * .5, uLyG.z + idx * cell);
      ok = abs(px.x - cx) < cell * .5;
    } else {
      grp = floor((px.y - uLyG.z + (pitch - cell) * .5) / pitch);
      o.y = uLyG.z + grp * pitch;
      ok = px.y >= o.y && px.y < o.y + cell;
    }
    if (grp > -.5 && grp < 3.5) {
      gN = grp < .5 ? uLyN.x : grp < 1.5 ? uLyN.y : grp < 2.5 ? uLyN.z : uLyN.w;
      pre = grp < .5 ? 0.0 : grp < 1.5 ? uLyN.x : grp < 2.5 ? uLyN.x + uLyN.y : uLyN.x + uLyN.y + uLyN.z;
    }
    if (uLyS.z < .5) { float x0 = (uLyS.x - gN * cell) * .5; idx = floor((px.x - x0) / cell); o.x = x0 + idx * cell; }
    float echo = texture2D(uLyTex, (q - .5) * .42 + vec2(.5, .62)).a;
    bg += c1 * echo * .09;
    ok = ok && grp > -.5 && grp < ngr - .5 && idx > -.5 && idx < gN - .5;
    if (!ok) { vec4 tr = texture2D(uLyTex, q); return mix(bg, tr.rgb, tr.a * clamp(uLyT.x * 2.0, 0.0, 1.0)); }
    float k = pre + idx, N = max(uLyT.w, 1.0), el = uLyT.x, du = max(uLyT.y, .6), style = uLyT.z;
    vec2 L = (px - o) / cell - .5;
    float stag = min(.09, du * .55 / N), r = clamp((el - k * stag) / .32, 0.0, 1.0);
    float fill = clamp(el / (du * .92) * N - k, 0.0, 1.0);
    float e = clamp((el - du + .25) / .35, 0.0, 1.0) * step(el, 98.0);
    float a = r, s = 1.0;
    float ir = max(0.0, 1.0 - r), ir3 = ir * ir * ir;
    if (uReduce > .5 || style > 2.5) { a = r; }
    else if (style < .5) { s = r < 1.0 ? mix(.15, 1.0, 1.0 - ir3) * (1.0 + .12 * sin(r * 3.1416)) : 1.0; }
    else if (style < 1.5) { L.y += ir3; a = step(.01, r); }
    else { L.x += (h21(vec2(k, floor(uTime * 24.0))) - .5) * .45 * (1.0 - r); a = step(h21(vec2(k * 3.1, floor(uTime * 30.0))), r * 1.4); }
    if (uReduce < .5) { L += vec2(h11(k) - .5, h11(k + 7.0) - .9) * e * .9; s *= 1.0 - e * .4; }
    a *= 1.0 - e;
    L /= s * (1.0 + uHit * .05 * (1.0 - uReduce));
    if (abs(L.x) > .5 || abs(L.y) > .5) return bg;
    vec2 tp = (o + (L + .5) * cell) / uLyS.xy;
    tp.y = 1.0 - tp.y;
    float gA = texture2D(uLyTex, tp).a, glow = texture2D(uLyTex, tp, 3.5).a;
    vec3 txt = mix(vec3(.66, .7, .78), vec3(1.08), fill);
    vec3 col = bg + mix(c1, c2, .35) * glow * a * (.42 + 1.05 * fill);
    return mix(col, txt, gA * a);
  }

  vec3 content(float m, float k, vec2 uv, vec2 g) {
    vec3 c;
    if (m < .5) c = flow();
    else if (m < 1.5) c = crowd(uv);
    else if (m < 2.5) c = chart(uv);
    else if (m < 3.5) c = lyric(uv);
    else c = vj(k, g);
    return c * (uScreen > .5 ? uLvl : .84);
  }

  void main() {
    vec2 g = uFrame.xy + vUv * uFrame.zw;
    if (uMirror > .5) g.x = 1.0 - g.x;
    vec3 c = content(uModeB, uVjB, vUv, g);
    if (uTr < 1.0) {
      float t = uTr;
      if (uTrType < 1.5) {
        // \u6545\u969C\uFF1A\u65B9\u584A\u932F\u4F4D\u3001\u6A6B\u5411\u6383\u63CF\u689D\u88C2\u958B\u8207 RGB \u8272\u5DEE
        vec2 blk = floor(vUv * vec2(10.0, 16.0));
        float rnd = h21(blk + floor(uTime * 30.0)), w = 1.0 - abs(t * 2.0 - 1.0);
        vec2 off = vec2((rnd - .5) * .22 * w, 0.0);
        vec3 a = content(uModeA, uVjA, vUv + off, g + off), b = content(uModeB, uVjB, vUv - off, g - off);
        c = h21(blk) < t ? b : a;
        c.r = mix(c.r, content(uModeB, uVjB, vUv + vec2(.014 * w, 0.0), g).r, w * .65);
        c.b = mix(c.b, content(uModeA, uVjA, vUv - vec2(.012 * w, 0.0), g).b, w * .5);
      } else if (uTrType < 2.5) {
        vec3 a = content(uModeA, uVjA, vUv, g);
        c = mix(a, c, step(.45, t)) + vec3(1.15) * (1.0 - abs(t * 2.2 - 1.0)) * 1.35 * (uScreen > .5 ? uLvl : .65);
      } else if (uTrType < 3.5) {
        float e = vUv.x * .7 + vUv.y * .3, x = t * 1.25 - .1;
        vec3 a = content(uModeA, uVjA, vUv, g);
        c = e < x ? c : a;
        c += mix(stagePrimary(), vec3(1.0), 0.45) * exp(-sq((e - x) * 64.0)) * 1.45 * (uScreen > .5 ? uLvl : .68);
      } else c = mix(content(uModeA, uVjA, vUv, g), c, t);
    }

    // \u540C\u6B65\u786C\u9ED1\u5834\u8207 JDC1 \u51B7\u767D\u983B\u9583\uFF0F\u6696\u76F2\u9583\u908A\u7DE3\u6688\u67D3
    float borderEdge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    if (uBlackout > 0.5 && uHouse < 0.5) {
      float rimLine = (1.0 - smoothstep(0.008, 0.025, borderEdge)) * 0.22;
      c = c * 0.05 + stagePrimary() * rimLine;
    } else if (uHouse < 0.5) {
      c += vec3(0.95, 0.98, 1.05) * uStrobeK * (0.28 + 0.35 * (1.0 - smoothstep(0.0, 0.12, borderEdge)));
      c += vec3(1.0, 0.68, 0.28) * uWarmHeat * 0.08 * (1.0 - smoothstep(0.0, 0.35, borderEdge));
    }

    // \u5BE6\u9AD4\u5DE1\u6F14 LED \u6A21\u7D44\u7BB1\u9AD4\uFF081.0m \xD7 0.5m ROE Cabinet\uFF09\uFF1A\u6975\u7D30\u62FC\u63A5\u9ED1\u7E2B\uFF0B\u6BCF\u7BB1 \xB12.5% \u5FAE\u6821\u8272\u5DEE
    vec2 cabIdx = floor(vec2(vW.x, vW.y * 2.0));
    vec2 cabUV = abs(fract(vec2(vW.x, vW.y * 2.0)) - 0.5);
    float seam = smoothstep(0.496, 0.472, max(cabUV.x, cabUV.y));
    float binJitter = 0.975 + 0.05 * h21(cabIdx + vec2(3.1, 7.3));
    vec3 binTint = mix(vec3(0.985, 0.995, 1.015), vec3(1.015, 0.995, 0.985), h21(cabIdx + vec2(11.7, 2.3)));
    c *= binJitter * binTint * (0.78 + 0.22 * seam);

    // \u8DDD\u96E2\u81EA\u9069\u61C9 SMD LED \u71C8\u73E0\uFF0B\u6297\u53CD\u5149\u6C34\u5E73\u767E\u8449\u906E\u5149\u689D\uFF08\u8FD1\u770B\u6E05\u695A\u3001\u9060\u770B\u5E73\u6ED1\u4E0D\u9583\u6469\u723E\u7D0B\uFF09
    float nearPx = smoothstep(52.0, 14.0, vD);
    if (uDots > .5) {
      float led = smoothstep(.48, .22, length(fract(vW.xy / .12) - .5));
      c *= mix(0.86, .34 + .66 * led, 0.45 + 0.55 * nearPx);
    } else if (nearPx > 0.02) {
      float louver = 0.88 + 0.12 * smoothstep(0.18, 0.52, fract(vW.y * 22.0));
      float pitch = 0.91 + 0.09 * smoothstep(0.46, 0.24, length(fract(vW.xy * 18.0) - 0.5));
      c *= mix(1.0, louver * pitch, nearPx * 0.72);
    }

    // \u659C\u89D2\u89C0\u770B\u7684 LED \u767E\u8449\u58D3\u6697\uFF08\u771F\u5BE6\u767E\u8449\u5728\u6975\u659C\u8996\u89D2\u6703\u7A0D\u5FAE\u5403\u6389\u4EAE\u5EA6\uFF09
    float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 1e-4, 0.9999);
    float viewK = 0.68 + 0.32 * pow(ndv, 0.48);
    c *= viewK;

    // \u5834\u71C8\u4EAE\u6642\u7684\u9727\u9762\u78B3\u9ED1 LED \u767E\u8449\u74B0\u5883\u53CD\u5149\uFF08\u5E36\u9802\u71C8\u65B9\u5411\u6027\u67D4\u548C\u5149\u6FA4\uFF0C\u907F\u514D\u5F85\u6A5F\u87A2\u5E55\u50CF\u5E73\u7070\u65B9\u584A\uFF09
    if (uHouse > 0.01) {
      float carbonSpec = pow(1.0 - ndv, 2.2) * 0.65 + (0.35 + 0.65 * vUv.y) * 0.35;
      c += vec3(0.036, 0.044, 0.058) * uHouse * (0.55 + 0.45 * seam) * (0.45 + 0.75 * carbonSpec);
    }

    // \u87A2\u5E55\u6700\u5916\u7DE3 1.2% \u58D3\u6697\u5D4C\u5165\u6697\u9ED1\u92C1\u6846\u5167\u51F9\u69FD\uFF08bezel shadow reveal\uFF09
    c *= smoothstep(0.0, .014, borderEdge);

    // \u7D71\u4E00\u7DDA\u6027\u8272\u57DF\u8F49\u63DB\uFF08HDR \u8207 SDR \u7686\u7D93 colorspace_fragment \u8F38\u51FA sRGB\uFF0C\u78BA\u4FDD\u5F85\u6A5F\uFF0F\u4E26\u6392\uFF0F\u7121 Bloom \u88DD\u7F6E\u8207 HDR \u6A21\u5F0F\u540C\u6A23\u6DF1\u9ED1\u92B3\u5229\uFF09
    c = pow(max(c, vec3(1e-5)), vec3(2.15)) * (uHdr > 0.5 ? (1.18 + uStrobeK * 0.35) : 1.0);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`;var Kb=()=>{};function cg(i,t){let e=typeof t=="number"?Array.from({length:t},()=>({x:0,y:0,z:0,sx:1,sy:1})):t,n=e.length,s=new Be(1,1);s.translate(0,.5,0);let r=new Float32Array(n);for(let d=0;d<n;d++)r[d]=d;s.setAttribute("aSeed",new rn(r,1));let o=new Le({uniforms:{...i},transparent:!0,depthWrite:!1,blending:Pn,side:qe,vertexShader:`
      attribute float aSeed;
      varying vec2 vUv;
      varying float vS;
      void main() {
        vUv = uv;
        vS = aSeed;
        vec3 base = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float sx = length(instanceMatrix[0].xyz);
        float sy = length(instanceMatrix[1].xyz);
        vec3 toCam = cameraPosition - base;
        vec2 h = normalize(vec2(toCam.z, -toCam.x) + vec2(1e-5, 0.0));
        vec3 right = vec3(h.x, 0.0, h.y);
        vec3 worldPos = base + right * (position.x * sx) + vec3(0.0, position.y * sy, 0.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }`,fragmentShader:`
      varying vec2 vUv;
      varying float vS;
      uniform float uFireT, uTime, uHdr, uReduce;
      void main() {
        float life = uFireT - mod(vS, 3.0) * .07;               // \u6BCF\u652F\u932F\u958B\u4E00\u9EDE\u9EDE\u5674
        if (life < 0.0 || life > 2.2) discard;
        float h = smoothstep(0.0, .15, life) * (1.0 - smoothstep(1.0, 1.9, life));
        float y = vUv.y / max(h, .01);
        if (y > 1.0) discard;
        float t = uReduce > 0.5 ? 0.0 : uTime;
        float n = sin(y * 11.0 - t * 18.0 + vS * 3.0) * .06 + sin(y * 27.0 - t * 29.0 + vS) * .03;
        float x = abs(vUv.x - .5 + n * y);
        float w = mix(.3, .03, pow(max(y, 1e-4), .8));
        float a = smoothstep(w, w * .25, x) * pow(max(1.0 - y, 1e-4), .5) * smoothstep(1.9, 1.2, life + y * .3);
        vec3 c = mix(vec3(1.0, .93, .72), vec3(1.0, .42, .08), smoothstep(.05, .55, y));
        c = mix(c, vec3(.75, .12, .02), smoothstep(.6, 1.0, y));
        float hdr = mix(1.0, 2.75, uHdr);
        gl_FragColor = vec4(c * hdr, a * .92);
        #include <colorspace_fragment>
      }`}),a=new en(s,o,Math.max(1,n));a.count=n;let l=new Ne,c=new W,u=new En,f=new W;for(let d=0;d<n;d++){let h=e[d];l.compose(c.set(h.x,h.y,h.z),u,f.set(h.sx,h.sy,1)),a.setMatrixAt(d,l)}return a.instanceMatrix.needsUpdate=!0,a.renderOrder=3,a.frustumCulled=!1,a.raycast=Kb,a}function ug(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var Zb=["truss","pod","mh","up","back","boom","follow"],Rd={truss:28,pod:26,mh:34,up:26,back:30,boom:26,follow:44},Pd={truss:.92,pod:1.05,mh:1.25,up:1.05,back:1.35,boom:.88,follow:.55},lr={truss:[.11,2],pod:[.09,1.65],mh:[.045,.52],up:[.045,.72],back:[.045,.48],boom:[.06,.88],follow:[.12,1.3]},$b={truss:.62,pod:.58,mh:.64,up:.44,back:.58,boom:.58},hg={truss:[6,1],pod:[5,.9],mh:[3,.85],up:[4,.65],back:[3,.2],boom:[4,.8],follow:[3,0]},ml=32,Jb=new $t("#ffeed6"),gl=new $t("#f2f6ff"),uh=()=>{},fg=(i,t,e)=>Math.min(e,Math.max(t,i));function dg(i,t,e,{scale:n=1,tier:s=2,reduce:r=!1}={}){let o=[],a=[];for(let w of Zb){let V=e[w]||0;for(let ct=0;ct<V;ct++){let pt=o.length,Ct=w!=="follow"?a.length:-1;Ct>=0&&a.push(pt),o.push({position:new W,dir:new W(0,w==="truss"||w==="pod"?-1:1,0),userData:{kind:w,i:ct,n:V,x:V>1?ct/(V-1)*2-1:0,side:ct%2?1:-1,ph:ct*1.7,col:ct%3,idx:pt,lensIdx:Ct}})}}let l=o.length,c=a.length,u={uTier:{value:s},uSpread:{value:1},uGobo:{value:0},uSpin:{value:0},uPrism:{value:0},uFloorY:{value:0}},f=new ln(1,1,1,24,1,!0);f.translate(0,-.5,0);let d=new Float32Array(l*4),h=new Float32Array(l*3),m=new Float32Array(l*2),x=new Float32Array(l*3);o.forEach(({userData:{kind:w,ph:V,side:ct}},pt)=>{d.set([lr[w][0],lr[w][1]*n,Rd[w]*n,Pd[w]],pt*4),x.set([hg[w][0],hg[w][1],V*ct],pt*3),m[pt*2]=Rd[w]*n});let g=new rn(h,3),v=new rn(m,2);f.setAttribute("aGeom",new rn(d,4)),f.setAttribute("aGobo",new rn(x,3)),f.setAttribute("aCol",g),f.setAttribute("aDyn",v);let b=new Le({uniforms:{...t,...u},...Ti,side:Zn,vertexShader:`
      attribute vec4 aGeom; attribute vec3 aCol; attribute vec2 aDyn; attribute vec3 aGobo;
      uniform float uSpread;
      varying float vT; varying vec3 vN; varying vec3 vV; varying float vD; varying vec3 vAxis;
      varying vec3 vCol; varying float vI; varying float vAng; varying vec3 vW; varying vec3 vGobo; varying float vTau;
      void main() {
        if (aDyn.y * aGeom.w < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float t = -position.y, len = aDyn.x;
        float slope = (aGeom.y * uSpread - aGeom.x) / aGeom.z;
        float r = aGeom.x + slope * t * len;
        vec4 w = modelMatrix * instanceMatrix * vec4(position.x * r, position.y * len, position.z * r, 1.0);
        vec4 mv = viewMatrix * w;
        mat3 nm = mat3(viewMatrix) * mat3(modelMatrix) * mat3(instanceMatrix);
        vT = t;
        vTau = 0.018 * t * len;                                       // \u5149\u5B78\u6DF1\u5EA6\uFF1A\u9727\u7684\u6D88\u5149\u4FC2\u6578 \xD7 \u96E2\u71C8\u53E3\u7684\u516C\u5C3A\u6578
        vN = nm * normalize(vec3(normal.x, slope, normal.z));
        vAxis = nm * vec3(0.0, -1.0, 0.0);
        vV = -mv.xyz;
        vD = -mv.z;
        vW = w.xyz;
        vAng = uv.x * 6.28318;
        vCol = aCol; vI = aDyn.y * aGeom.w; vGobo = aGobo;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying float vT; varying vec3 vN; varying vec3 vV; varying float vD; varying vec3 vAxis;
      varying vec3 vCol; varying float vI; varying float vAng; varying vec3 vW; varying vec3 vGobo; varying float vTau;
      uniform float uTime, uTier, uSpread, uGobo, uSpin, uPrism, uFloorY, uHdr;
      ${oi}
      ${hl}
      float h21(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 91.7); }
      float vn(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        vec3 V = normalize(vV), A = normalize(vAxis);
        float c = dot(A, V);
        float ndv = max(dot(normalize(vN), V), 1e-4);
        // \u96D9\u5C64\u8F2A\u5ED3\uFF1A\u7A84\u5149\u675F\uFF08uSpread < 0.65\uFF0C\u5982 Sharpy \u5243\u5200\u5149\uFF09\u6536\u7DCA\u5916\u6688\u4E26\u62C9\u9AD8\u767D\u71B1\u6838\u5FC3\u92B3\u5229\u5EA6
        float razorK = 1.0 - smoothstep(0.36, 0.68, uSpread);
        // \u5916\u6688\u5F80\u908A\u7DE3\u7DE9\u7DE9\u5316\u958B\u3001\u6838\u5FC3\u6536\u7D30\uFF1A\u4E09\u56DB\u675F\u4EA4\u932F\u6642\u758A\u8D77\u4F86\u4ECD\u662F\u7A7A\u6C23\u611F\u7684\u8584\u5149\uFF0C\u4E0D\u6703\u8B8A\u6210\u5BE6\u5FC3\u767D\u68CD
        float sheath = pow(ndv, mix(1.8, 2.15, razorK));
        float core = pow(ndv, mix(6.2, 8.0, razorK));
        float profile = sheath * mix(0.46, 0.28, razorK) + core * mix(0.94, 1.36, razorK);
        // \u71C8\u53E3\u51FA\u5149\u71B1\u9EDE\uFF08throat\uFF09\uFF0B\u5149\u675F\u64F4\u6563\u8870\u6E1B\uFF0BBeer-Lambert \u9727\u6C23\u6D88\u5149\uFF0B\u67D4\u5207\u5730\u677F
        // \u9060\u7AEF\u8B8A\u6697\u4E3B\u8981\u4EA4\u7D66\u6D88\u5149\uFF08\u8DDF\u5BE6\u969B\u516C\u5C3A\u6578\u6709\u95DC\uFF09\uFF0C\u64F4\u6563\u9805\u653E\u8F15\uFF0C\u534A\u7A7A\u4E2D\u7684\u5149\u67F1\u624D\u4E0D\u6703\u88AB\u6263\u5169\u6B21
        float throat = 1.1 + 1.25 * exp(-vT * 14.0);
        float fall = (1.0 - smoothstep(0.76, 1.0, vT)) * smoothstep(0.0, 0.014, vT) * throat * exp(-vTau) / (1.0 + vT * vT * 0.6);
        float ground = smoothstep(uFloorY - 0.15, uFloorY + 1.4, vW.y);
        // \u8584\u9727\u9AD8\u5EA6\uFF1A\u821E\u53F0\u5230\u6841\u67B6\u4E00\u5E36\u8F03\u6FC3\uFF0C\u8D8A\u5F80\u5C4B\u9802\u8D8A\u6DE1
        float air = mix(1.06, 0.72, smoothstep(10.0, 42.0, vW.y - uFloorY));
        float a = vI * profile * fall * ground * air * hazePhase(c) * axialFade(c) * mix(0.45, 1.0, fogK(vD)) * smoothstep(0.4, 2.8, vD);
        if (a < 0.004) discard;
        if (uTier > 0.5) {
          float dir = vGobo.z < 0.0 ? -1.0 : 1.0;
          float bars = smoothstep(0.16, 0.82, 0.5 + 0.5 * cos(vAng * vGobo.x + vGobo.z + uSpin * dir));
          a *= mix(1.0, 0.22 + 1.12 * bars, uGobo * vGobo.y * smoothstep(0.03, 0.18, vT));
          // Claypaky Sharpy / MegaPointe 6-8 \u9762\u65CB\u8F49\u7A1C\u93E1\u5206\u5149\uFF1A\u9AD8\u6F6E\u8207\u7368\u594F\u6642\u5C07\u55AE\u675F\u5149\u5206\u88C2\u6210\u65CB\u8F49\u661F\u8292\u591A\u9053\u7D30\u675F
          if (uPrism > 0.01 && vGobo.y > 0.1) {
            float facets = vGobo.x < 4.5 ? 6.0 : 8.0;
            float pWave = 0.5 + 0.5 * cos(vAng * facets + vGobo.z * 1.3 + uSpin * 1.65 * dir + vT * 2.2);
            float pRay = pWave * pWave * pWave * pWave;
            a *= mix(1.0, 0.24 + 1.62 * pRay, uPrism * vGobo.y * smoothstep(0.05, 0.24, vT));
          }
        }
        if (uTier > 1.5) {
          // \u96D9\u5C64\u6372\u52D5\u7159\u9727\u6CE2\u7D0B\uFF1A\u8B93\u7A7A\u6C23\u4E2D\u7684\u8584\u9727\u6D41\u52D5\u771F\u5BE6\u5728\u5149\u675F\u88E1\u6D6E\u73FE
          vec2 q1 = vec2(vW.x * 0.22 + vW.z * 0.14, vW.y * 0.2);
          float h1 = vn(q1 + vec2(uTime * 0.11, -uTime * 0.06));
          float h2 = vn(q1 * 2.25 + vec2(-uTime * 0.09, -uTime * 0.14) + h1 * 0.8);
          float haze = h1 * 0.58 + h2 * 0.42;
          a *= 0.58 + 0.92 * haze;
        }
        // HDR \u6A21\u5F0F\u4E0B\u8B93\u6838\u5FC3\u53EF\u7A81\u7834 1.0 \u89F8\u767C Bloom\uFF0C\u540C\u6642\u7DAD\u6301\u5916\u6688\u901A\u900F\u4E0D\u7CCA\u767D
        // \u53EA\u6709\u5916\u6688\u7684\u5730\u65B9\u589E\u76CA\u518D\u4F4E\u4E00\u9EDE\uFF08\u5F88\u591A\u675F\u91CD\u758A\u7684\u5C31\u662F\u5916\u6688\uFF09\uFF0C\u6838\u5FC3\u548C\u71C8\u53E3\u5589\u90E8\u7DAD\u6301\u539F\u672C\u7684\u529B\u9053
        float hotK = clamp(core + exp(-vT * 14.0), 0.0, 1.0);
        float gain = mix(min(a * mix(0.84, 1.0, hotK), 0.66), min(a * mix(0.5, 0.66, hotK), 1.46), uHdr);
        vec3 col = beamColor(vCol, pow(ndv, 1.35), uHdr);
        gl_FragColor = vec4(col * gain, gain);
        #include <colorspace_fragment>
      }`}),T=new en(f,b,Math.max(1,l));T.count=l,T.frustumCulled=!1,T.raycast=uh,l>0&&i.add(T);let M=new ln(.18,.24,.52,8);M.translate(0,.24,0);let S=new _e({color:"#151923",metalness:.78,roughness:.32}),p=new en(M,S,Math.max(1,c));p.count=c,p.frustumCulled=!1,p.raycast=uh,c>0&&i.add(p);let y=new Be(1,1),_=new Float32Array(Math.max(1,c)*3),R=new Float32Array(Math.max(1,c)*4),A=new rn(_,3),I=new rn(R,4);y.setAttribute("aCol",A),y.setAttribute("aDir",I);let B=new Le({uniforms:{...t,...u},...Ti,vertexShader:`
      attribute vec3 aCol; attribute vec4 aDir;
      varying vec2 vP; varying vec3 vCol; varying float vI; varying float vFlare; varying float vD;
      void main() {
        float I = min(1.6, aDir.w);
        if (I < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        vec4 c = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float size = length(instanceMatrix[0].xyz);
        float align = max(0.0, dot(normalize(aDir.xyz + vec3(0.0, -1e-5, 0.0)), normalize(cameraPosition - c.xyz)));
        float a2 = align * align, a4 = a2 * a2;
        vFlare = a4 * a4 * I;
        vI = I * (0.38 + 0.62 * align);
        float grow = 1.0 + 5.2 * vFlare;
        vP = position.xy * 2.0 * grow;
        vCol = aCol;
        vec4 mv = viewMatrix * c;
        vD = -mv.z;
        mv.xyz += normalize(-mv.xyz) * 0.35;
        mv.xy += position.xy * size * grow;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vP; varying vec3 vCol; varying float vI; varying float vFlare; varying float vD;
      uniform float uTier, uHdr;
      ${oi}
      void main() {
        float r = length(vP), core = 1.0 - smoothstep(0.24, 0.4, r), halo = exp(-r * r * 5.2);
        float edge = 1.0 - smoothstep(0.72, 1.0, r / (1.0 + 5.2 * vFlare));
        float a = (core * 1.15 + halo * 0.55) * vI + exp(-r * 1.35) * vFlare * 0.95;
        if (uTier > 0.5 && vFlare > 0.01) {
          float ang = atan(vP.y, vP.x + 1e-6);
          float ray = pow(max(abs(cos(ang * 3.0)), 1e-4), 44.0) * exp(-r * 0.95);
          float streak = exp(-abs(vP.y) * 8.5) * exp(-abs(vP.x) * 0.62);
          a += (ray * 0.72 + streak * 0.75) * vFlare;
        }
        a *= edge * mix(0.55, 1.0, fogK(vD));
        float gain = mix(min(1.0, a), min(3.4, a * 1.65), uHdr);
        vec3 col = mix(vCol * 1.25, vec3(1.15), clamp(core * 0.68 + vFlare * exp(-r * 1.9), 0.0, 0.94));
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`}),k=new en(y,B,Math.max(1,c));k.count=c,k.renderOrder=3,k.frustumCulled=!1,k.raycast=uh,c>0&&i.add(k);let L=new Be(2,2),X=new Float32Array(ml*4),H=new Float32Array(ml*3),q=new rn(X,4),vt=new rn(H,3);L.setAttribute("aCol",q),L.setAttribute("aGobo",vt);let et=new Le({uniforms:{...t,...u},...Ti,side:qe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
      attribute vec4 aCol; attribute vec3 aGobo;
      varying vec2 vP; varying vec4 vCol; varying vec3 vGobo; varying float vD;
      void main() {
        vP = uv * 2.0 - 1.0; vCol = aCol; vGobo = aGobo;
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vP; varying vec4 vCol; varying vec3 vGobo; varying float vD;
      uniform float uTier, uGobo, uSpin, uPrism, uHdr;
      ${oi}
      ${hl}
      void main() {
        float r = length(vP);
        if (r > 1.0) discard;
        float body = 1.0 - smoothstep(0.45, 1.0, r), core = exp(-r * r * 3.8);
        float a = vCol.a * (body * 0.72 + core * 0.65);
        if (uTier > 1.5) {
          float dir = vGobo.z < 0.0 ? -1.0 : 1.0;
          float ang = atan(vP.y, vP.x + 1e-6);
          float bars = smoothstep(0.16, 0.82, 0.5 + 0.5 * cos(ang * vGobo.x + vGobo.z + uSpin * dir));
          a *= mix(1.0, 0.22 + 1.12 * bars, uGobo * vGobo.y * smoothstep(0.06, 0.32, r));
          if (uPrism > 0.01 && vGobo.y > 0.1) {
            float facets = vGobo.x < 4.5 ? 6.0 : 8.0;
            float pw = 0.5 + 0.5 * cos(ang * facets + vGobo.z * 1.3 + uSpin * 1.65 * dir);
            a *= mix(1.0, 0.28 + 1.55 * pw * pw * pw * pw, uPrism * vGobo.y * smoothstep(0.12, 0.42, r));
          }
        }
        a *= mix(0.45, 1.0, fogK(vD));
        float gain = mix(min(0.85, a), min(1.8, a * 1.15), uHdr);
        vec3 col = beamColor(vCol.rgb, core, uHdr);
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`}),U=new en(L,et,ml);U.count=0,U.visible=!1,U.frustumCulled=!1,U.raycast=uh,i.add(U);let P=new W,ht=new W,xt=new Ne,$=new En,K=new En,Z=new W(1,1,1),Et=new W(0,-1,0),ot=new W,Bt=new W,Jt=new W,Vt=new W,Nt=new W(0,1,0);function le(){let w=Math.sqrt(n);a.forEach((V,ct)=>{let pt=o[V],Ct=$b[pt.userData.kind]*w;P.copy(pt.position),(pt.userData.kind==="truss"||pt.userData.kind==="pod")&&(P.y-=.26),k.setMatrixAt(ct,xt.compose(P,K,ht.set(Ct,Ct,Ct)))}),k.instanceMatrix.needsUpdate=!0}let Ot=new $t("#02b4f5"),Xt=new $t("#ff2e7e"),Kt=Ot.clone(),ue=Xt.clone(),qt=gl.clone(),me="",Wt=!0,de="",se={};function Se(w){let V=new $t(w);return V.getHSL(se),se.s>.3&&se.l<.93?V.setHSL(se.h,Math.min(1,se.s*1.25),fg(se.l,.42,.54)):V}function j(w){let V=(w&&w.length?w:["#02b4f5"]).map(Se),ct=Ct=>Ct.getHSL(se).s>.3&&se.l>.12&&se.l<.93;Ot=V.find(ct)||V[0];let pt=V.find(Ct=>ct(Ct)&&Math.abs(Ct.r-Ot.r)+Math.abs(Ct.g-Ot.g)+Math.abs(Ct.b-Ot.b)>.24);pt?Xt=pt:(Ot.getHSL(se),Xt=new $t().setHSL((se.h+.09)%1,.95,.56)),de||(Kt.copy(Ot),ue.copy(Xt),qt.copy(gl),Wt=!0)}function we(w,V){let ct=w?`${w}|${V||""}`:"";ct!==de&&(de=ct,w?(Kt.copy(Se(w)),ue.copy(V?Se(V):gl),qt.copy(V?new $t(V):gl)):(Kt.copy(Ot),ue.copy(Xt),qt.copy(gl)),Wt=!0)}function xe(w){if(!(!Wt&&w===me)){me=w,Wt=!1;for(let V=0;V<l;V++){let{kind:ct,i:pt,x:Ct,lensIdx:zt}=o[V].userData,gt=Kt;ct==="follow"?gt=Jb:ct==="back"?gt=pt%2&&w!=="primary"?qt:Kt:w==="whiteAccent"?gt=ct==="mh"||ct==="pod"&&pt%2===1||ct==="truss"&&pt%4===1?qt:Kt:w==="splitLR"?gt=Ct<0?Kt:ue:w==="dual"&&(gt=ct==="mh"||ct==="boom"||ct==="pod"?ue:Kt),h.set([gt.r,gt.g,gt.b],V*3),zt>=0&&_.set([gt.r,gt.g,gt.b],zt*3)}g.needsUpdate=A.needsUpdate=!0}}function re(w,V,ct,pt,Ct,zt){let{kind:gt,i:Tt,x:Dt,side:G,ph:wt}=V.userData,Lt=r?0:Math.sin(Ct.swing*Math.PI*.5+wt)*.045;if(gt==="truss"||gt==="pod"){let lt=gt==="pod",nt=0,mt=lt?.28:.16;if(ct==="apex"){w.set(-Dt*.35,-.78,.52).normalize();return}ct==="curtain"||ct==="standby"?(nt=lt?Dt*.12:0,mt=lt?.24:.16):ct==="razor"?(nt=G*(Tt%3===0?.76:.34),mt=lt?.42:Tt%2?.52:.24):ct==="lattice"?(nt=G*(lt?1.08:1.26)+Dt*.12,mt=(lt?.62:.56)+.08*Math.sin(pt*1.1+wt)):ct==="xcross"?(nt=G*(lt?.92:1.18),mt=lt?.56:.52):ct==="chase"?(nt=G*.55,mt=Tt%2?.66:.24):ct==="fanout"?(nt=Dt*(lt?1.05:.88),mt=(lt?.88:.8)+.12*Math.sin(pt*1.3+wt)):ct==="wave"?(nt=.4*Math.sin(pt*.85+Dt*2.2),mt=.56+.38*Math.sin(pt+Dt*2.4+(lt?1.2:0))):(nt=.85*Math.sin(pt*1.9+wt),mt=.58+.42*Math.sin(pt*1.15+wt*.85)),nt+=Lt,w.set(Math.sin(nt)*Math.sin(mt),-Math.cos(mt),Math.cos(nt)*Math.sin(mt));return}if(gt==="boom"){let lt=Math.floor(Tt/2),nt=.04-lt*.1,mt=.12;if(ct==="razor")nt=lt%2?.14:-.18,mt=.28;else if(ct==="lattice")nt=-.22+lt*.18,mt=.68+.22*Math.sin(pt*1.15+lt);else if(ct==="xcross")nt=lt%2?.32:-.18;else if(ct==="chase")nt=-.22+lt*.24;else if(ct==="fanout")nt=.18+lt*.11,mt=.95;else if(ct==="wave")nt=.16*Math.sin(pt+lt*1.1);else if(ct==="apex"){w.subVectors(zt,V.position).normalize();return}else ct==="ballyhoo"&&(nt=.32*Math.sin(pt*1.7+wt),mt=.38+.42*Math.sin(pt*1.2+lt));w.set(-G,nt+Lt,mt).normalize();return}let D=gt==="back",z=gt==="up",Y=0,F=D?.48:z?.28:.26;if(ct==="apex"){let lt=Bt.set(zt.x,zt.y+(gt==="mh"?9:6),Math.max(zt.z+8,V.position.z+4));w.subVectors(lt,V.position).normalize();return}ct==="curtain"||ct==="standby"?Y=D?Dt*.22:z?Dt*.08:Dt*.12:ct==="razor"?(Y=(Tt%3===0?0:G*(D?.34:.46))+Dt*.08,F+=Tt%2?.14:.05):ct==="lattice"?(Y=G*(D?.52:.66)+Dt*.14,F+=.18+.08*Math.sin(pt*1.2+wt)):ct==="xcross"?(Y=G*(D?.38:.54),F+=.1):ct==="chase"?(Y=G*(D?.22:.34)+Dt*.14,F+=.14):ct==="fanout"?(Y=Dt*(D?.68:.86),F+=(D?.24:.44)+.08*Math.sin(pt*1.3+wt)):ct==="wave"?(Y=.3*Math.sin(pt+Dt*2.8),F+=.16+.16*Math.sin(pt*.75+Dt)):(Y=G*(.24+.46*(.5+.5*Math.sin(pt*1.65+Math.floor(Tt/2)*.7)))+Dt*.2,F+=.28+.32*Math.sin(pt*1.15+wt)),Y+=Lt,w.set(Math.sin(Y),Math.cos(Y)*Math.cos(F),Math.sin(F)).normalize()}let Gt=0;function It(w,V,ct,pt){for(let Ct of pt){let zt=(w.y-Ct.y)/-V.y,gt=w.x+V.x*zt,Tt=w.z+V.z*zt;if(zt>0&&gt>Ct.x0&&gt<Ct.x1&&Tt>Ct.z0&&Tt<Ct.z1)return Gt=Ct.y,zt}return Gt=ct,(w.y-ct)/-V.y}function Ft(w,V,ct,pt,Ct,zt,gt,Tt,Dt,G=!1){let wt=Math.min(4.2,1/Math.max(.24,Math.abs(Ct.y)));Jt.set(Ct.x,0,Ct.z),Jt.lengthSq()<1e-4&&Jt.set(1,0,0),Jt.normalize(),Vt.crossVectors(Nt,Jt),xt.makeBasis(Jt.multiplyScalar(zt*wt),Vt.multiplyScalar(zt),Nt),xt.setPosition(V,ct+(G?-.18-w*.002:.035+w*.0012),pt),U.setMatrixAt(w,xt),X.set([h[gt],h[gt+1],h[gt+2],Tt],w*4),H.set([x[Dt],x[Dt+1],x[Dt+2]],w*3)}function jt(w,{light:V,dt:ct=.016,floorY:pt=0,decks:Ct=[],apex:zt,follow:gt,roofY:Tt=null,roofBounds:Dt=null}){u.uSpread.value=V.beamSpread,u.uGobo.value=V.goboDepth,u.uSpin.value=V.spinPhase,u.uPrism.value=V.prism||0,u.uFloorY.value=pt,we(V.c1||null,V.c2||null),xe(V.colorMode);let G=V.preset==="ballyhoo"||V.preset==="razor"||V.preset==="lattice",wt=r?1:1-Math.exp(-ct/(G?.1:.26)),Lt=w.hit||0,D=Math.floor(w.swing*(V.preset==="ballyhoo"?2:1)),z=V.phaser||0,Y=V.preset==="ballyhoo"?.85:.5,F=V.sparse>0?.3:.44,lt=s>=2?18:s>=1?8:0,nt=Tt&&s>=1?s>=2?14:6:0,mt=0,Ut=0,ft=0;for(let Q=0;Q<l;Q++){let _t=o[Q],{kind:st,i:ut,x:at,lensIdx:tt}=_t.userData,rt=Rd[st]*n,St=V[st]!=null?V[st]:V.truss,yt=rt,Zt=St*(st==="follow"||st==="back"?.88+Lt*.18:.78+Lt*.55);if(V.sparse>0&&(st==="mh"||st==="up"||st==="truss"||st==="pod")){let Qt=((D>>1)+ut)%3,ee=Math.abs(at),te=((w.swing*Y-ee*1.1)%1+1)%1,ae=te<F?Math.sin(te/F*Math.PI):0,ce=Qt===0?1.15+.35*ae*z:1-V.sparse*(.94-.38*ae*z);Zt*=ce}else if(z>.05&&(st==="mh"||st==="up"||st==="truss"||st==="pod"||st==="boom")){let Qt=Math.abs(at),ee=((w.swing*Y-Qt*1.15)%1+1)%1,te=ee<F?Math.sin(ee/F*Math.PI):0,ae=1-z*.56+z*.96*te;if(V.chase){let ce=(D+(st==="boom"?ut>>1:ut)&1)===0;ae*=V.preset==="chase"?ce?1.2:.14:ce?1.1:.62}Zt*=ae}else if(V.chase&&(st==="mh"||st==="up"||st==="truss"||st==="pod"||st==="boom")){let Qt=(D+(st==="boom"?ut>>1:ut)&1)===0;Zt*=V.preset==="chase"?Qt?1.25:.08:Qt?1.12:.52}st==="follow"?(gt(_t,w,Bt),_t.dir.subVectors(Bt,_t.position),yt=_t.dir.length()*1.12,_t.dir.normalize()):(re(ot,_t,V.preset,V.sweep,w,zt),_t.dir.lerp(ot,wt),_t.dir.lengthSq()<1e-6&&_t.dir.copy(ot),_t.dir.normalize());let Yt=_t.dir;if(Yt.y<-.08&&Zt>.004){let Qt=It(_t.position,Yt,pt,Ct);if(st!=="follow"&&(yt=Math.min(rt*1.55,Qt*1.24)),Ut<lt&&mt<ml&&Qt<rt*1.55&&!(_t.userData.n>lt&&ut%2)){let ee=lr[st][0]+(lr[st][1]*n*V.beamSpread-lr[st][0])*Qt/rt,te=Zt*Pd[st]*1.35*(.38+.62*-Yt.y)/(.55+.38*ee/2);Ft(mt,_t.position.x+Yt.x*Qt,Gt,_t.position.z+Yt.z*Qt,Yt,ee,Q*3,te,Q*3,!1),mt++,Ut++}}else if(Tt&&Yt.y>.18&&Zt>.08&&(st==="mh"||st==="up"||st==="back")){let Qt=Tt(_t.position.x,_t.position.z),ee=(Qt-_t.position.y)/Yt.y;if(ee>4&&ee<rt*2.4){let te=_t.position.x+Yt.x*ee,ae=_t.position.z+Yt.z*ee;if(Qt=Tt(te,ae),ee=(Qt-_t.position.y)/Yt.y,te=_t.position.x+Yt.x*ee,ae=_t.position.z+Yt.z*ee,(!Dt||(Dt.r?Math.hypot(te-(Dt.cx||0),ae-(Dt.cz||0))<Dt.r:Math.abs(te)<Dt.x&&Math.abs(ae)<Dt.z))&&ee>4&&ee<rt*2.4&&(yt=Math.min(yt,ee*1.06),ft<nt&&mt<ml&&(ut%2===0||s>=2))){let fe=Math.min(6.5*n,Math.max(1.2,(lr[st][0]+(lr[st][1]*n*V.beamSpread-lr[st][0])*ee/rt)*1.35)),kt=Zt*Pd[st]*.68*(.3+.7*Yt.y)*Math.max(.2,1-ee/(rt*2.6));Ft(mt,te,Qt,ae,Yt,fe,Q*3,kt,Q*3,!0),mt++,ft++}}}$.setFromUnitVectors(Et,Yt),T.setMatrixAt(Q,xt.compose(_t.position,$,Z)),m[Q*2]=yt,m[Q*2+1]=Zt,tt>=0&&(R.set([Yt.x,Yt.y,Yt.z,Zt],tt*4),p.setMatrixAt(tt,xt.compose(_t.position,$,Z)))}T.instanceMatrix.needsUpdate=v.needsUpdate=I.needsUpdate=!0,c>0&&(p.instanceMatrix.needsUpdate=!0),U.count=mt,U.visible=mt>0,mt&&(U.instanceMatrix.needsUpdate=q.needsUpdate=vt.needsUpdate=!0)}function N(w){s=fg(w,0,2),u.uTier.value=s,s||(U.visible=!1)}return{beams:o,beamMesh:T,headMesh:p,lensMesh:k,poolMesh:U,placeLenses:le,setColors:j,setTier:N,update:jt,state:()=>({beams:l,pools:U.visible?U.count:0,tier:s})}}var hh=()=>{},jb=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec3 base = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    float sx = length(instanceMatrix[0].xyz);
    float sy = length(instanceMatrix[1].xyz);
    vec3 toCam = cameraPosition - base;
    vec2 h = normalize(vec2(toCam.z, -toCam.x) + vec2(1e-5, 0.0));
    vec3 right = vec3(h.x, 0.0, h.y);
    vec3 worldPos = base + right * (position.x * sx) + vec3(0.0, position.y * sy, 0.0);
    vec4 mv = viewMatrix * vec4(worldPos, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,Qb=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit, uHdr, uReduce;
  ${oi}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    if (uWater <= 0.01) discard;
    float t = uReduce > 0.5 ? 0.0 : uTime;
    float x = abs(vUv.x - 0.5) * 2.0;
    float h = vUv.y;
    float maxH = 0.25 + 0.75 * uWater;
    float width = mix(0.24, 0.72, h) * (0.85 + 0.25 * uWater);
    float core = smoothstep(width, width * 0.18, x);
    float topFade = smoothstep(maxH, maxH * 0.55, h);
    float botFade = smoothstep(0.0, 0.08, h);
    float spray = noise(vec2(vUv.x * 10.0, h * 9.0 - t * 7.5)) * 0.65 + noise(vec2(vUv.x * 22.0, h * 18.0 - t * 12.0)) * 0.35;
    float a = core * topFade * botFade * (0.35 + 0.65 * spray) * uWater * 0.85 * mix(0.45, 1.0, fogK(vD));
    vec3 col = mix(mix(uC1, vec3(0.72, 0.92, 1.0), 0.55), vec3(1.15), smoothstep(0.45, 0.95, spray) * 0.72 + uHit * 0.22);
    float hdr = mix(1.0, 1.65, uHdr);
    gl_FragColor = vec4(col * hdr, a);
    #include <colorspace_fragment>
  }`,tS=`
  attribute float aAlt;
  varying float vT; varying float vD; varying float vAlt; varying float vCore;
  void main() {
    vT = clamp(-position.y / 140.0, 0.0, 1.0);
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vec3 n = normalize(normalMatrix * (mat3(instanceMatrix) * normal));
    vCore = abs(dot(n, normalize(-mv.xyz)));
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,eS=`
  varying float vT; varying float vD; varying float vAlt; varying float vCore;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix, uReduce;
  ${oi}
  void main() {
    // \u771F\u5BE6\u540C\u8ABF\u96F7\u5C04\uFF1A\u6975\u92B3\u5229\u767D\u71B1\u82AF\uFF0B\u9AD8\u98FD\u548C\u96FB\u5149\u8272\u908A\u7DE3\uFF1B\u652F\u63F4\u55AE\u66F2\u8173\u672C\u7368\u7ACB\u6307\u5B9A\u96F7\u5C04\u8272\uFF08\u5982\u7329\u7D05\u821E\u53F0\u4E0A\u7684\u51B0\u767D\u5E7E\u4F55\u96F7\u5C04\u7DB2\uFF09
    vec3 defCol = mix(uC1 * 1.35, mix(uC2 * 1.35, vec3(0.3, 0.92, 1.0), 0.35), vAlt);
    vec3 scriptCol = mix(uLaserCol * 1.35, vec3(1.12, 1.16, 1.22), vAlt * 0.38);
    vec3 base = mix(defCol, scriptCol, uLaserMix);
    float core = pow(max(clamp(vCore, 0.0, 1.0), 1e-4), 2.2);
    vec3 col = mix(base, vec3(1.15, 1.18, 1.25), core * 0.65);
    float shimmer = uReduce > 0.5 ? 0.93 : (0.86 + 0.14 * sin(vT * 38.0 - uTime * 14.0 + vAlt * 6.28));
    float a = uI * (0.45 + 0.85 * core) * shimmer * pow(max(1e-4, 1.0 - vT), 1.05) * smoothstep(0.0, 0.015, vT) * mix(0.45, 1.0, fogK(vD));
    float gain = mix(min(0.95, a), min(3.2, a * 2.35), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`,pg=`
  attribute float aAlt;
  varying vec2 vUv; varying float vD; varying float vAlt;
  void main() {
    vUv = uv;
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,nS=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix, uReduce;
  ${oi}
  void main() {
    // \u6247\u5F62\u5E7E\u4F55\uFF08\u5E95\u908A\u7A84\u3001\u4E0A\u908A\u5C55\u958B\uFF09\uFF1AvUv.y = 0 \u5728\u767C\u5C04\u7AEF\uFF0C1 \u5728\u9060\u7AEF
    float t = uReduce > 0.5 ? 0.0 : uTime;
    float spread = mix(0.06, 1.0, vUv.y);
    float x = (vUv.x - 0.5) * 2.0;
    if (abs(x) > spread) discard;
    float nx = x / max(spread, 0.01);
    float edge = 1.0 - smoothstep(0.75, 1.0, abs(nx));
    // \u9AD8\u983B\u6383\u63CF\u96F7\u5C04\u5149\u7DDA\u7D0B\uFF08\u591A\u9053\u7D30\u5C04\u7DDA\u5728\u8584\u9727\u6247\u9762\u4E2D\u9583\u52D5\uFF09
    float r1 = 0.5 + 0.5 * sin(nx * 28.0 + t * (1.8 + vAlt) + vAlt * 4.0), r1_2 = r1 * r1;
    float rays = r1_2 * r1_2;
    float f1 = 0.5 + 0.5 * sin(nx * 74.0 - t * 3.6), f1_2 = f1 * f1;
    float fine = f1_2 * f1_2 * f1_2;
    float fall = smoothstep(0.0, 0.04, vUv.y) * pow(max(1e-4, 1.0 - vUv.y), 1.25);
    vec3 defCol = mix(uC1 * 1.3, mix(uC2, vec3(0.25, 0.95, 1.0), 0.4), vAlt * 0.5);
    vec3 base = mix(defCol, uLaserCol * 1.28, uLaserMix);
    vec3 col = mix(base, vec3(1.15), fine * 0.55);
    float a = uI * edge * fall * (0.09 + 0.28 * rays + 0.32 * fine) * mix(0.45, 1.0, fogK(vD));
    float gain = mix(min(0.65, a), min(1.9, a * 1.45), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`,iS=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uHdr, uLaserMix;
  ${oi}
  void main() {
    float r = length(vUv * 2.0 - 1.0);
    if (r > 1.0) discard;
    float core = exp(-r * r * 14.0), halo = exp(-r * r * 3.2);
    vec3 base = mix(mix(uC1 * 1.35, vec3(0.4, 0.95, 1.0), vAlt), uLaserCol * 1.35, uLaserMix);
    vec3 col = mix(base, vec3(1.3), core * 0.85);
    float a = uI * (core * 1.25 + halo * 0.45) * mix(0.5, 1.0, fogK(vD));
    float gain = mix(min(1.0, a), min(3.4, a * 2.4), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`;function sS({venue:i,seats:t=[],front:e,zBack:n}){let s=i&&i.floor&&i.floor.w?i.floor.w/2:48,r=i&&i.floor&&i.floor.d?i.floor.d/2:Math.abs(n||90),o=Math.max(0,r-s),a=1/0,l=0,c=!1;for(let M=0;M<t.length;M++){let S=t[M];if(S.kind!=="floor")continue;c=!0,S.z<a&&(a=S.z);let p=Math.max(-o,Math.min(o,S.z)),y=Math.hypot(S.x,S.z-p);y>l&&(l=y)}c||(l=s*.84,a=e+5);let u=Math.min(s-1.5,Math.max(l+1.5,(l+s)/2)),f=Math.min(a-2.2,(e+a)/2),d=Math.max(0,-o-f),h=Math.sqrt(Math.max(1,u*u-d*d)),m=Math.asin(Math.min(.95,d/u)),x=[],g=(M,S,p,y,_,R)=>{for(let A=0;A<R;A++){let I=y+(_-y)*(A/R);x.push([M+Math.cos(I)*p,S+Math.sin(I)*p])}};for(let M=0;M<24;M++)x.push([-h+2*h*M/24,f]);m>.01&&g(0,-o,u,-m,0,10);for(let M=0;M<24;M++)x.push([u,-o+2*o*M/24]);g(0,o,u,0,Math.PI,48);for(let M=0;M<24;M++)x.push([-u,o-2*o*M/24]);m>.01&&g(0,-o,u,Math.PI,Math.PI+m,10);let v=[0];for(let M=0;M<x.length;M++){let S=x[M],p=x[(M+1)%x.length];v.push(v[M]+Math.hypot(p[0]-S[0],p[1]-S[1]))}let b=v[x.length]||1;function T(M){let S=(M%1+1)%1*b,p=0,y=x.length;for(;y-p>1;){let B=p+y>>1;v[B]<=S?p=B:y=B}let _=x[p],R=x[(p+1)%x.length],A=v[p+1]-v[p]||1,I=(S-v[p])/A;return{x:_[0]+(R[0]-_[0])*I,z:_[1]+(R[1]-_[1])*I,yaw:Math.atan2(R[0]-_[0],R[1]-_[1])}}return{rx:u,zFront:f,total:b,at:T}}function rS({venue:i,front:t,zBack:e}){let n=Math.min(48,i.floor.w*.42),s=Math.min(54,(e-t)*.42),r=t+s+8;return{rx:n,rz:s,cz:r,at(o){let a=o*Math.PI*2;return{x:Math.sin(a)*n,y:22+Math.sin(a*2)*1.8,z:r-Math.cos(a)*s}}}}function mg({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:o,trussY:a,zBack:l,venue:c,seats:u=[],fxCfg:f={},roofY:d=null,roofBounds:h=null,mobile:m=!1,reduce:x=!1,silhouetteTex:g,glowTex:v}){let b=f||{},T=new sn;i.add(T);let M=new tn,S=null,p=0;if(b.splitScreen&&s){let{sc:Ot,pos:Xt}=s,Kt=Ot.w/2+.15,ue=new _e({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),qt=new Ce({color:"#5fd4ff",transparent:!0,opacity:.8,blending:Pn}),me=Wt=>{let de=new sn,se=new ie(new Re(Kt,Ot.h+.2,.14),ue);de.add(se);let Se=new ie(new Be(.18,Ot.h),qt);return Se.position.set(-Wt*(Kt/2-.09),0,.09),de.add(Se),de.position.set(Xt.x+Wt*(Kt/2),Xt.y,Xt.z+.12),t.add(de),{g:de,side:Wt,x0:Xt.x+Wt*(Kt/2),travel:Kt+1.4}};S={list:[me(-1),me(1)],seamMat:qt,doorMat:ue}}let y={uWater:{value:0}},_=null,R=!1,A=0,I=0;function B(){if(R||!b.water)return;R=!0;let Ot=new Le({uniforms:{...e,...y},transparent:!0,depthWrite:!1,blending:Pn,side:qe,vertexShader:jb,fragmentShader:Qb}),Xt=new Be(1,1);Xt.translate(0,.5,0);let Kt=m?4:6;_=new en(Xt,Ot,Kt);for(let ue=0;ue<Kt;ue++){let qt=(ue+.5)/Kt-.5;M.position.set(qt*(n.w*.78),n.h,o-.45),M.rotation.set(0,0,0),M.scale.set(2.8,12.5,1),M.updateMatrix(),_.setMatrixAt(ue,M.matrix)}_.instanceMatrix.needsUpdate=!0,_.visible=!1,_.frustumCulled=!1,_.raycast=hh,T.add(_)}let k={uI:{value:0},uLaserCol:{value:new $t("#dceeff")},uLaserMix:{value:0}},L=null,X=null,H=null,q=[],vt=!1;function et(){if(vt||!b.lasers)return;vt=!0;let Ot=m?16:24,Xt=new ln(.04,.22,140,6,1,!0);Xt.translate(0,-70,0);let Kt=new Float32Array(Ot);for(let Wt=0;Wt<Ot;Wt++){let de=Wt/(Ot-1)*2-1;Kt[Wt]=Wt%2?1:0,q.push({k:de,x:de*(n.w*.48),y:a-.15,z:r.z+1.5})}Xt.setAttribute("aAlt",new rn(Kt,1));let ue=new Le({uniforms:{...e,...k},...Ti,side:qe,vertexShader:tS,fragmentShader:eS});L=new en(Xt,ue,Ot),L.visible=!1,L.frustumCulled=!1,L.raycast=hh,T.add(L);let qt=new Be(110,125);qt.translate(0,62.5,0),qt.setAttribute("aAlt",new rn(new Float32Array([0,.5,1]),1));let me=new Le({uniforms:{...e,...k},...Ti,side:qe,vertexShader:pg,fragmentShader:nS});if(X=new en(qt,me,3),X.visible=!1,X.frustumCulled=!1,X.raycast=hh,T.add(X),d){let Wt=new Be(2.6,2.6);Wt.rotateX(Math.PI/2),Wt.setAttribute("aAlt",new rn(Kt.slice(),1));let de=new Le({uniforms:{...e,...k},...Ti,side:qe,vertexShader:pg,fragmentShader:iS});H=new en(Wt,de,Ot),H.visible=!1,H.frustumCulled=!1,H.raycast=hh,T.add(H)}}let U=null,P=!1,ht=!1,xt=0,$=null,K=null,Z=null,Et=null,ot=b.roam||"";function Bt(){if(!(P||!ot)){if(P=!0,ot==="balloon"){U=new sn,K=new _e({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let Ot=new ie(new Ui(4.2,20,14),K);Ot.position.y=6.2,U.add(Ot),$=new Ki(new Ni({map:v,color:"#5fd4ff",transparent:!0,opacity:.5,blending:Pn,depthWrite:!1})),$.scale.set(14,14,1),$.position.y=6.2,U.add($);let Xt=new Ce({color:"#cbd5e1"});for(let[qt,me]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let Wt=new ie(new ln(.03,.03,3.2,4),Xt);Wt.position.set(qt,2.5,me),U.add(Wt)}let Kt=new ie(new Re(2.1,1.1,2.1),new _e({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));Kt.position.y=.55,U.add(Kt);let ue=new Ki(new Ni({map:g,transparent:!0,depthWrite:!1}));ue.scale.set(1.12,1.68,1),ue.position.set(0,1.48,0),U.add(ue),U.visible=!1,i.add(U)}else if(ot==="cart"){Z=sS({venue:c,seats:u,front:o,zBack:l}),U=new sn,K=new _e({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let Ot=new ie(new Re(2.2,1.4,3.4),K);Ot.position.y=.7,U.add(Ot);let Xt=new ie(new Re(2.35,.16,3.55),new Ce({color:"#7dd3fc"}));Xt.position.y=1.42,U.add(Xt),$=new Ki(new Ni({map:v,color:"#5fd4ff",transparent:!0,opacity:.45,blending:Pn,depthWrite:!1})),$.scale.set(8,8,1),$.position.y=2.4,U.add($);let Kt=new Ki(new Ni({map:g,transparent:!0,depthWrite:!1}));Kt.scale.set(1.12,1.68,1),Kt.position.set(0,2.25,0),U.add(Kt),U.visible=!1,i.add(U)}}}function Jt(Ot){if(U){if(ot==="balloon"){Et=Et||rS({venue:c,front:o,zBack:l});let Xt=Et.at(Ot);U.position.set(Xt.x,Xt.y,Xt.z)}else if(ot==="cart"&&Z){let Xt=Z.at(Ot);U.position.set(Xt.x,.05,Xt.z),U.rotation.y=Xt.yaw}}}function Vt(Ot){return ot?(ht=!!Ot,ht&&(Bt(),Jt(xt)),ht):!1}function Nt(Ot,Xt,Kt,ue,qt=1,me=null){if(S){p+=((Xt?1:0)-p)*Math.min(1,Ot*(x?40:1.8));let se=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;S.list.forEach(Se=>{Se.g.position.x=Se.x0+Se.side*Se.travel*se,Se.g.visible=p<.995}),S.seamMat.color.copy(e.uC1.value),S.seamMat.opacity=(1-se)*(.45+.45*(1-ue))}let Wt=Xt||ue<.98;if(b.water&&(Wt||A>.02)){B(),Wt&&e.uFireK.value>.1&&(I=Math.max(I,2.4)),I>0&&(I=Math.max(0,I-Ot));let de=Wt&&Kt?Math.max(e.uFireK.value,I>0?Math.min(1,I*.8):0,Kt.raise>.65?(Kt.raise-.55)*1.6:0):0;A+=(de-A)*Math.min(1,Ot*(de>A?7:2.6)),y.uWater.value=A,_&&(_.visible=A>.02)}if(b.lasers&&(Wt||vt)){Wt&&et();let de=Wt&&Kt,se=Kt&&Kt.t||0,Se=Kt&&Kt.hit||0,j=Kt&&Kt.raise||0,we=e.uFireK.value,xe=de?Cn.clamp(.24+Se*.36+j*.36+we*.45,0,1)*qt:0;if(L){let re=xe>.04;if(L.visible=re,X&&(X.visible=re),H&&(H.visible=re),k.uI.value=xe,me&&me.laserCol?(k.uLaserCol.value.set(me.laserCol),k.uLaserMix.value=1):k.uLaserMix.value=0,re){let Gt=!!(me&&me.preset==="lattice");M.scale.set(1,1,1);for(let It=0;It<q.length;It++){let Ft=q[It],jt=x?0:Math.sin(se*(Gt?1.15:.95)+Ft.k*2.2)*(Gt?.16:.32),N=It%2?1:-1,w=Gt?-Math.PI*.61-It%3*.085-Math.cos((x?0:se*.7)+It)*.06:-Math.PI*.68-Math.cos((x?0:se*.58)+Math.abs(Ft.k)*1.6)*.16,V=Gt?N*(.72+Math.abs(Ft.k)*.34)+jt:Ft.k*.58+jt,ct=Gt?N*.52+Ft.k*.18:Ft.k*.4;if(M.position.set(Ft.x,Ft.y,Ft.z),M.rotation.set(w,V,ct),M.updateMatrix(),L.setMatrixAt(It,M.matrix),H&&d){let pt=-M.matrix.elements[4],Ct=-M.matrix.elements[5],zt=-M.matrix.elements[6],gt=!1;if(Ct>.08){let Tt=d(Ft.x,Ft.z+35),Dt=Math.min(130,Math.max(10,(Tt-Ft.y)/Ct)),G=Ft.x+pt*Dt,wt=Ft.z+zt*Dt;Tt=d(G,wt),Dt=Math.min(130,Math.max(10,(Tt-Ft.y)/Ct)),G=Ft.x+pt*Dt,wt=Ft.z+zt*Dt,(!h||(h.r?Math.hypot(G-(h.cx||0),wt-(h.cz||0))<h.r:Math.abs(G)<h.x&&Math.abs(wt)<h.z))&&(M.position.set(G,d(G,wt)-.25,wt),M.rotation.set(0,0,0),M.scale.setScalar(1+Se*.5),M.updateMatrix(),H.setMatrixAt(It,M.matrix),gt=!0)}gt||(M.position.set(0,-999,0),M.scale.setScalar(0),M.updateMatrix(),H.setMatrixAt(It,M.matrix)),M.scale.set(1,1,1)}}if(L.instanceMatrix.needsUpdate=!0,H&&(H.instanceMatrix.needsUpdate=!0),X){let It=x?0:se;for(let Ft=0;Ft<3;Ft++){let jt=Ft-1;M.position.set(jt*(n.w*.22),a-.3,r.z+1.8),M.rotation.set(Math.PI*.41+Math.sin(It*.52+Ft*2.1)*.09,jt*.24+Math.cos(It*.38+Ft)*.14,Math.sin(It*.45+Ft*1.7)*.18),M.scale.set(1,1,1),M.updateMatrix(),X.setMatrixAt(Ft,M.matrix)}X.instanceMatrix.needsUpdate=!0}}}}if(ot&&(ht||P)){let de=ht&&Wt;if(de&&Bt(),U&&(U.visible=de,de)){x||(xt=(xt+Ot/46)%1),Jt(xt);let se=e.uC1.value;K&&K.emissive.copy(se),$&&$.material.color.copy(se)}}}function le(){b.water&&B(),b.lasers&&et()}return{update:Nt,setRoam:Vt,prewarm:le,triggerWater(){b.water&&(B(),I=2.4)},isRoam:()=>ht&&!!ot,roamKind:()=>ot,state:()=>({doors:S?+p.toFixed(2):null,water:b.water?+A.toFixed(2):null,lasers:L&&L.visible?q.length:0,roam:ht&&ot?ot:null})}}var oS=`
  attribute vec3 aSeed;
  uniform float uTime, uHit, uRaise, uHouse, uPR;
  uniform vec2 uSpan;
  varying float vAlpha; varying float vD;
  void main() {
    vec3 p = position;
    float t = uTime * (0.28 + aSeed.x * 0.35) + aSeed.y * 6.2831;
    p.x += sin(t * 0.7 + aSeed.z * 6.28) * 1.8;
    p.y = mod(p.y + uTime * (0.22 + aSeed.z * 0.25), uSpan.y) + 0.6;
    p.z += cos(t * 0.5 + aSeed.x * 6.28) * 1.4;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vD = -mv.z;
    float tw = 0.55 + 0.45 * sin(uTime * (1.8 + aSeed.x * 2.5) + aSeed.y * 12.0);
    vAlpha = tw * (0.28 + uHit * 0.36 + uRaise * 0.22) * (1.0 - uHouse * 0.85);
    gl_PointSize = clamp((18.0 + aSeed.z * 26.0) * uPR / max(2.5, vD), 1.5, 9.0);
    gl_Position = projectionMatrix * mv;
  }`,aS=`
  uniform vec3 uStageCol; uniform float uFireK, uWarmHeat, uHdr;
  varying float vAlpha; varying float vD;
  ${oi}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uStageCol, vec3(0.84, 0.95, 1.0), 0.45), vec3(1.0, 0.72, 0.35), uWarmHeat * 0.65);
    col = mix(col, vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    float gain = mix(1.0, 1.6, uHdr);
    gl_FragColor = vec4(col * gain, g * vAlpha * fogK(vD));
    #include <colorspace_fragment>
  }`,gg=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,lS=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer, uWarmHeat, uBlackout, uHdr;
  ${oi}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float edge = smoothstep(1.0, 0.2, length(p * vec2(0.95, 1.05)));
    vec2 q = vUv * vec2(4.2, 3.0) + vec2(uTime * (0.045 + uLayer * 0.028), -uTime * 0.032);
    float m = vn(q) * 0.6 + vn(q * 2.2 - vec2(uTime * 0.065, uTime * 0.025)) * 0.4;
    float wisps = smoothstep(0.28, 0.86, m);
    vec3 col = mix(uStageCol, mix(uStageCol, uC2, 0.38), smoothstep(0.2, 0.8, vUv.x));
    col = mix(col, vec3(1.0, 0.68, 0.3), uWarmHeat * 0.55);
    col = mix(col, vec3(1.0, 0.46, 0.16), uFireK * 0.72);
    float a = edge * wisps * (0.16 + uHit * 0.09 + uRaise * 0.09 + uWarmHeat * 0.1 + uFireK * 0.16) * (1.0 - uHouse * 0.88) * (1.0 - uBlackout * 0.85);
    float gain = mix(1.0, 1.15, uHdr);
    gl_FragColor = vec4(col * gain, a * mix(0.45, 1.0, fogK(vD)));
    #include <colorspace_fragment>
  }`,cS=`
  attribute vec3 aOrigin;
  attribute vec3 aVel;
  attribute vec4 aMisc; // x: phase, y: spin, z: hueMix, w: delay
  uniform float uAge;
  varying float vGlint; varying float vAlpha; varying float vHue;
  void main() {
    float age = uAge - aMisc.w;
    if (age <= 0.0 || age > 10.5) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      vAlpha = 0.0; vGlint = 0.0; vHue = 0.0;
      return;
    }
    // \u524D 0.9 \u79D2\u9AD8\u901F\u5C04\u51FA\uFF0C\u63A5\u8457\u7A7A\u6C23\u963B\u529B\u6E1B\u901F\u3001\u7DE9\u6162\u98C4\u843D\u4E26\u5DE6\u53F3\u6416\u64FA
    float burst = 1.0 - exp(-age * 2.1);
    float drift = max(0.0, age - 0.55);
    vec3 pos = aOrigin;
    pos.x += aVel.x * burst * 0.95 + sin(age * 1.9 + aMisc.x) * (0.4 + drift * 0.32);
    pos.z += aVel.z * burst * 1.15 + cos(age * 1.5 + aMisc.x * 1.7) * (0.3 + drift * 0.25);
    // \u62CB\u7269\u7DDA\u4E0A\u5347\u5F8C\u8F49\u70BA\u7D42\u7AEF\u901F\u5EA6\u7DE9\u6162\u98C4\u964D
    float up = aVel.y * (1.0 - exp(-age * 1.65)) * 0.82;
    float fall = 1.38 * drift + 0.045 * drift * drift;
    pos.y = max(0.18, pos.y + up - fall);

    // \u7D72\u5E36\u81EA\u8EAB\u7FFB\u6EFE\u65CB\u8F49\uFF08\u5728\u4E16\u754C\u7A7A\u9593\u7E5E X/Y/Z \u65CB\u8F49\u9802\u9EDE\uFF09
    float ang = age * aMisc.y + aMisc.x;
    float c1 = cos(ang), s1 = sin(ang);
    float c2 = cos(ang * 0.67 + aMisc.x), s2 = sin(ang * 0.67 + aMisc.x);
    // \u4FEE\u9577\u91D1\u5C6C\u5F69\u5E36\uFF08\u5BEC\u7D04 9.5cm \u517C\u9867\u4E2D\u9060\u666F\u5E73\u6ED1\u4E0D\u788E\u88C2\u3001\u9577 1.25m\uFF09\uFF0B\u6CBF\u5E36\u8EAB S \u578B\u98C4\u52D5\u6CE2\u6D6A
    float wave = sin(position.y * 5.0 + age * 8.2 + aMisc.x);
    vec3 lp = position * vec3(0.095, 1.25, 1.0);
    lp.x += wave * 0.11;
    lp.z += cos(position.y * 4.2 + age * 6.5 + aMisc.x) * 0.09;
    lp = vec3(lp.x * c1 - lp.z * s1, lp.y, lp.x * s1 + lp.z * c1);
    lp = vec3(lp.x, lp.y * c2 - lp.z * s2, lp.y * s2 + lp.z * c2);

    vec4 mv = modelViewMatrix * vec4(pos + lp, 1.0);
    // \u7528\u7D14\u4E58\u6CD5\u8A08\u7B97\u93E1\u9762\u9583\u5149\uFF0C\u5B8C\u5168\u907F\u514D GLSL pow(0.0, y) \u5728 Apple Metal \u7522\u751F NaN \u9ED1\u689D
    float gBase = clamp(abs(c1 * c2 + wave * 0.22), 0.0, 1.0);
    vGlint = gBase * gBase * gBase;
    vHue = aMisc.z;
    vAlpha = smoothstep(0.0, 0.12, age) * (1.0 - smoothstep(7.8, 10.4, age)) * smoothstep(0.18, 0.65, pos.y);
    gl_Position = projectionMatrix * mv;
  }`,uS=`
  uniform vec3 uC1; uniform float uHdr;
  varying float vGlint; varying float vAlpha; varying float vHue;
  void main() {
    if (vAlpha <= 0.01) discard;
    // \u9280\u8272\u91D1\u5C6C\u7B94\u57FA\u5E95\uFF0B\u90E8\u5206 Ado \u51B7\u85CD\u5F69\u5E36\uFF0C\u7FFB\u8F49\u53D7\u5149\u6642\u7206\u51FA\u92B3\u5229\u9280\u767D\u9583\u5149\uFF1Balpha \u56B4\u683C\u593E\u5728 [0, 1] \u9632\u6B62 HalfFloat \u6DF7\u5408\u53CD\u8F49
    vec3 silver = vec3(0.84, 0.91, 1.0);
    vec3 tint = mix(silver, mix(uC1, vec3(0.35, 0.86, 1.0), 0.45), step(0.55, vHue));
    vec3 col = mix(tint * 0.62, vec3(1.12, 1.16, 1.24), clamp(0.28 + vGlint * 0.72, 0.0, 1.0));
    float hdr = mix(1.0, 1.38 + vGlint * 0.95, uHdr);
    gl_FragColor = vec4(col * hdr, clamp(vAlpha * (0.72 + vGlint * 0.28), 0.0, 1.0));
    #include <colorspace_fragment>
  }`,hS=`
  attribute vec3 aPos;
  attribute float aMode;
  uniform float uSize, uThermal, uStrobe;
  varying vec2 vP; varying float vMode; varying float vD; varying float vDir;
  void main() {
    vP = position.xy;
    vMode = aMode;
    if ((aMode < 0.5 ? uThermal : uStrobe) < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    vec4 w = modelMatrix * vec4(aPos, 1.0);
    vec4 mv = viewMatrix * w;
    vD = -mv.z;
    // \u71C8\u671D\u89C0\u773E\u5E2D\u5FAE\u5FAE\u5F80\u4E0B\u7167\uFF1A\u6B63\u5C0D\u8457\u7684\u6700\u523A\u773C\uFF0C\u5074\u9762\u3001\u80CC\u5F8C\u770B\u4E0D\u5230\u4EC0\u9EBC
    vDir = pow(max(1e-4, dot(vec3(0.0, -0.25, 0.97), normalize(cameraPosition - w.xyz))), 1.5);
    mv.xy += position.xy * (aMode < 0.5 ? vec2(uSize * 2.15, uSize * 1.65) : vec2(uSize * 1.75, uSize * 0.72));
    gl_Position = projectionMatrix * mv;
  }`,fS=`
  varying vec2 vP; varying float vMode; varying float vD; varying float vDir;
  uniform vec3 uStageCol; uniform float uHouse, uThermal, uStrobe, uHdr;
  ${oi}
  // \u93A2\u7D72\u8272\u6EAB\uFF08\u7DDA\u6027 HDR \u8868\u73FE\uFF09\uFF1A\u5FEB\u7184\u6EC5\u6642\u6DF1\u7425\u73C0\u7D05 1800K \u2192 \u6696\u91D1 2400K \u2192 \u5168\u4EAE\u7099\u767D\u6696\u93A2\u7D72 3200K
  vec3 tungsten(float k) {
    vec3 ember = vec3(1.0, 0.22, 0.015);
    vec3 warm  = vec3(1.0, 0.62, 0.18);
    vec3 full  = vec3(1.0, 0.89, 0.72);
    return k < 0.5 ? mix(ember, warm, k * 2.0) : mix(warm, full, k * 2.0 - 1.0);
  }
  void main() {
    float a; vec3 col;
    float rr = dot(vP, vP), edge = 1.0 - smoothstep(0.76, 1.0, max(abs(vP.x), abs(vP.y)));
    if (vMode < 0.5) {
      // \u4E00\u5EA7 4\xD72 \u9846 Molefay \u93A2\u7D72\u71C8\u6CE1\uFF1A\u6E05\u6670\u7368\u7ACB\u6696\u91D1\u71C8\u7D72\u9EDE\uFF0B\u6536\u6582\u7425\u73C0\u5149\u6688\uFF0B\u8B8A\u5F62\u6C34\u5E73\u5149\u7D72\uFF0B\u5411\u4E0B\u50BE\u7009\u6696\u5149\u9727
      vec2 q = vP / vec2(0.32, 0.21);
      vec2 cell = (fract((q * 0.5 + 0.5) * vec2(4.0, 2.0)) - 0.5) * 2.0;
      float bulb = max(abs(q.x), abs(q.y)) < 1.0 ? exp(-dot(cell, cell) * 3.6) : 0.0;
      float halo = exp(-dot(vP * vec2(2.3, 2.6), vP * vec2(2.3, 2.6)));
      float streak = exp(-abs(vP.y) * 18.0) * exp(-vP.x * vP.x * 3.2);
      float wash = smoothstep(0.05, -0.78, vP.y) * exp(-vP.x * vP.x * 2.8) * (1.0 - smoothstep(-0.45, -1.0, vP.y));
      float power = pow(max(uThermal, 1e-4), 1.5) * (0.14 + 0.86 * vDir);
      vec3 baseT = tungsten(uThermal);
      col = mix(baseT, vec3(1.0, 0.86, 0.56), bulb * uThermal * 0.65);
      a = bulb * min(1.15, power * 1.65 + uThermal * 0.22) + (halo * 0.48 + streak * 0.28 + wash * 0.24) * power;
      float hdrBoost = mix(1.0, 1.48, uHdr);
      a *= edge * (1.0 - uHouse) * mix(0.45, 1.0, fogK(vD));
      float gain = mix(min(1.0, a), min(2.15, a * hdrBoost), uHdr);
      gl_FragColor = vec4(col * gain, min(1.0, gain));
    } else {
      // JDC1 \u6DF7\u5408\u51B7\u767D\u983B\u9583\u689D\uFF1A\u8D85\u9AD8\u80FD\u6A6B\u5411\u9583\u5149\u7BA1\uFF0B\u96FB\u5149\u8272\u908A\u6688
      float by = vP.y * 8.5;
      float bar = exp(-by * by) * (1.0 - smoothstep(0.44, 0.58, abs(vP.x)));
      float halo = exp(-rr * 4.5);
      col = mix(mix(uStageCol, vec3(0.86, 0.94, 1.0), 0.55), vec3(1.15), bar);
      a = (bar * 1.35 + halo * 0.5) * uStrobe * (0.3 + 0.7 * vDir) * edge * (1.0 - uHouse) * mix(0.45, 1.0, fogK(vD));
      float gain = mix(min(1.0, a), min(3.6, a * 2.5), uHdr);
      gl_FragColor = vec4(col * gain, min(1.0, gain));
    }
    #include <colorspace_fragment>
  }`,dS=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uFireK, uHouse, uBack, uWarmHeat, uHdr;
  ${oi}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 p = vec2(vUv.x * 2.0 - 1.0, vUv.y);
    float shape = exp(-p.x * p.x * 2.8) * smoothstep(0.0, 0.05, p.y) * pow(max(1e-4, 1.0 - p.y), 1.15) * (1.0 - smoothstep(0.82, 1.0, abs(p.x)));
    if (shape < 0.004) discard;
    // \u5F9E\u7C60\u5B50\u5F8C\u65B9\u4E2D\u5FC3\uFF08Ado \u80CC\u5F8C\uFF09\u5411\u5916\u767C\u6563\u7684\u4E01\u9054\u723E\u5149\u67F1\uFF08God Rays\uFF09
    vec2 fromAdo = vec2(p.x * 1.4, p.y - 0.16);
    float ang = atan(fromAdo.x, max(0.04, fromAdo.y));
    float rs = 0.5 + 0.5 * sin(ang * 14.0 + sin(uTime * 0.45) * 0.8);
    float rays = 0.65 + 0.35 * rs * rs;
    float coreBack = exp(-dot(fromAdo * vec2(2.2, 2.6), fromAdo * vec2(2.2, 2.6)));
    float m = vn(vec2(vUv.x * 5.0 + uTime * 0.06, vUv.y * 3.0 - uTime * 0.16)) * 0.62 + vn(vUv * vec2(11.0, 6.0) - uTime * vec2(0.08, 0.22)) * 0.38;
    vec3 col = mix(uStageCol * 1.25, vec3(1.05, 0.98, 0.94), coreBack * 0.55);
    col = mix(col, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.25);
    col = mix(col, vec3(1.0, 0.5, 0.2), uFireK * 0.62);
    float a = (shape * (0.36 + 0.62 * m) * rays + coreBack * 0.34) * uBack * (0.36 + uHit * 0.1) * (1.0 - uHouse) * mix(0.5, 1.0, fogK(vD));
    float gain = mix(min(0.75, a), min(1.25, a * 1.05), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`;function vg({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:o,venue:a,towers:l=[],backHaze:c=null,mobile:u=!1,reduce:f=!1,glowTex:d}){let h=u?180:380,m=u?140:280,x=!1,g=null,v=null,b=null,T=[],M=null,S=null,p=null,y=null,_=null,R=null,A=null,I=null,B=null,k=null,L=u?1:2,X=99,H=0,q="wave",vt=0,et=9,U=0,P=9,ht=9,xt=.34,$=0,K=0,Z=9,Et=0,ot=0,Bt=0,Jt={dy:0,dYaw:0,dPitch:0},Vt=-99,Nt=new $t,le=new $t("#ffffff");function Ot(){x&&(g.visible=!f&&L>=1,v.setDrawRange(0,L>=2?h:Math.round(h*.55)),T[0].visible=L>=1,T[1].visible=L>=2,L<1&&R&&(R.visible=!1),M.instanceCount=L>=2?m:Math.round(m*.6))}function Xt(){if(x)return;x=!0;let Wt=new sn;i.add(Wt);let de=a.floor.w,se=Math.min(95,Math.abs(o-s)+18),Se=Math.max(16,r+4);v=new vn;let j=new Float32Array(h*3),we=new Float32Array(h*3),xe=1337,re=()=>(xe=xe*16807%2147483647)/2147483647;for(let rt=0;rt<h;rt++)j[rt*3]=(re()-.5)*de*1.15,j[rt*3+1]=re()*Se,j[rt*3+2]=s-6+re()*se,we[rt*3]=re(),we[rt*3+1]=re(),we[rt*3+2]=re();v.setAttribute("position",new Wn(j,3)),v.setAttribute("aSeed",new Wn(we,3)),b={uPR:{value:1},uSpan:{value:[de,Se]}};let Gt=new Le({uniforms:{...e,...b},transparent:!0,depthWrite:!1,blending:Pn,vertexShader:oS,fragmentShader:aS});g=new Er(v,Gt),g.frustumCulled=!1,g.layers.set(2),Wt.add(g);let It=Math.min(de*.95,n.w*1.85),Ft=Math.min(36,Math.max(20,se*.42)),jt=new Be(It,Ft);for(let rt=0;rt<2;rt++){let St=new Le({uniforms:{...e,uLayer:{value:rt}},transparent:!0,depthWrite:!1,blending:Pn,side:qe,vertexShader:gg,fragmentShader:lS}),yt=new ie(jt,St);yt.rotation.x=-Math.PI/2,yt.position.set(0,n.h+.35+rt*1.75,s+Ft*.32-4),yt.layers.set(2),Wt.add(yt),T.push(yt)}let N=new Be(1,1,1,6);M=new Zi,M.index=N.index,M.attributes.position=N.attributes.position;let w=new Float32Array(m*3),V=new Float32Array(m*3),ct=new Float32Array(m*4);for(let rt=0;rt<m;rt++){let St=rt%4-1.5;w[rt*3]=St*(n.w*.24)+(re()-.5)*1.4,w[rt*3+1]=n.h+.3,w[rt*3+2]=s-.3,V[rt*3]=St*3.8+(re()-.5)*14,V[rt*3+1]=14+re()*13,V[rt*3+2]=9+re()*24,ct[rt*4]=re()*Math.PI*2,ct[rt*4+1]=3.2+re()*5.5,ct[rt*4+2]=re(),ct[rt*4+3]=re()*.28}M.setAttribute("aOrigin",new rn(w,3)),M.setAttribute("aVel",new rn(V,3)),M.setAttribute("aMisc",new rn(ct,4)),M.instanceCount=m,S={uAge:{value:99}};let pt=new Le({uniforms:{...e,...S},transparent:!0,depthWrite:!1,side:qe,vertexShader:cS,fragmentShader:uS});p=new ie(M,pt),p.frustumCulled=!1,p.visible=!1,Wt.add(p);let Ct=u?6:8,zt=u?3:5,gt=Ct+zt+l.length,Tt=new Be(2,2),Dt=new Zi;Dt.index=Tt.index,Dt.attributes.position=Tt.attributes.position,Dt.attributes.uv=Tt.attributes.uv;let G=new Float32Array(gt*3),wt=new Float32Array(gt);for(let rt=0;rt<Ct;rt++)G.set([((rt+.5)/Ct-.5)*n.w*.88,r+.12,s+.2],rt*3);for(let rt=0;rt<zt;rt++)G.set([((rt+.5)/zt-.5)*n.w*.7,r+.28,s-.15],(Ct+rt)*3);l.forEach((rt,St)=>G.set(rt,(Ct+zt+St)*3)),wt.fill(1,Ct),Dt.setAttribute("aPos",new rn(G,3)),Dt.setAttribute("aMode",new rn(wt,1)),Dt.instanceCount=gt,_={uSize:{value:Math.max(1.8,Math.min(3,n.w*.06))},uThermal:{value:0},uStrobe:{value:0}};let Lt=new Le({uniforms:{...e,..._},...Ti,vertexShader:hS,fragmentShader:fS});y=new ie(Dt,Lt),y.frustumCulled=!1,y.renderOrder=4,y.layers.set(2),Wt.add(y),c&&(A={uBack:{value:0}},R=new ie(new Be(c.w,c.h),new Le({uniforms:{...e,...A},...Ti,side:qe,vertexShader:gg,fragmentShader:dS})),R.position.set(c.x,c.y+c.h/2,c.z),R.visible=!1,R.raycast=()=>{},Wt.add(R)),I=new sn,I.visible=!1,I.layers.set(2);let D=new ie(new ln(.0165,.0145,.13,24),new _e({color:"#121622",roughness:.55,metalness:.4}));D.position.y=.065;let z=new ie(new ln(.0205,.0175,.022,28),new _e({color:"#cbd5e1",roughness:.24,metalness:.88}));z.position.y=.134;let Y={uStickCol:{value:new $t("#02b4f5")},uBoost:{value:0},uHdr:e.uHdr};B=new Le({uniforms:Y,vertexShader:`
        varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        uniform vec3 uStickCol; uniform float uBoost, uHdr;
        float h21(vec2 p) { vec3 q = fract(p.xyx * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        float frost(vec2 p) {
          vec2 i = floor(p), f = p - i;
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        void main() {
          float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 1e-4, 0.9999);
          float y = clamp(vUv.y, 0.0, 1.0);
          // \u5E95\u90E8 LED \u71B1\u9EDE\u5F80\u4E0A\u67D4\u548C\u64F4\u6563\uFF1B\u7BA1\u82AF\u4EAE\u3001\u908A\u7DE3\u4E00\u5708\u78E8\u7802\u58D3\u514B\u529B\u7684\u83F2\u6D85\u723E\u5149
          float led = exp(-y * y * 42.0);
          float grad = 0.80 + 0.32 * exp(-y * 2.6) + 0.20 * led;
          float core = pow(max(ndv, 1e-4), 3.2);
          float edge = pow(max(1.0 - ndv, 1e-4), 3.0);
          // \u7D04 0.7mm \u7684\u78E8\u7802\u9846\u7C92\uFF0C\u5C0F\u65BC\u4E00\u500B\u50CF\u7D20\u5C31\u6DE1\u51FA\uFF0C\u63EE\u52D5\u6642\u4E0D\u9583
          vec2 g = vUv * vec2(170.0, 330.0);
          float grain = (frost(g) - 0.5) * 0.07 * (1.0 - smoothstep(0.6, 1.4, fwidth(g.y)));
          float white = min(core * (0.40 + uBoost * 0.28) + led * ndv * 0.28, 0.92);
          vec3 col = mix(uStickCol * mix(0.84, 1.14, ndv), vec3(1.0), white) * grad * (1.0 + grain)
            + mix(uStickCol, vec3(1.0), 0.55) * edge * 0.42;
          float gain = mix(1.0, 1.38 + uBoost * 0.45, uHdr);
          gl_FragColor = vec4(col * gain, 1.0);
          #include <colorspace_fragment>
        }`}),B.userData={u:Y};let F=.236,lt=.0175,nt=.0188,mt=.024,Ut=[new ne(lt,0),new ne(lt+6e-4,.03),new ne(nt-2e-4,.09),new ne(nt,.15)];for(let rt=0;rt<=10;rt++){let St=rt/10*Math.PI/2;Ut.push(new ne(rt===10?0:nt*Math.cos(St),F-mt+mt*Math.sin(St)))}let ft=new Ga(Ut,28),Q=ft.attributes.position,_t=ft.attributes.uv;for(let rt=0;rt<Q.count;rt++)_t.setY(rt,Q.getY(rt)/F);let st=new ie(ft,B);st.position.y=.1445,I.add(D,z,st),I.traverse(rt=>{rt.layers.set(2),rt.renderOrder=8}),t.add(I),k=new sn,k.visible=!1;let ut=new _e({color:"#151a28",roughness:.72,metalness:.12}),at=new ie(new ln(.036,.032,.11,12),ut);at.scale.set(1,1,.45),at.position.y=.055;let tt=new ie(new ln(.026,.03,.14,10),ut);tt.position.y=-.06,k.add(at,tt),k.traverse(rt=>{rt.layers.set(2),rt.renderOrder=8}),t.add(k),t.parent||i.add(t),Ot()}function Kt(){f||(Xt(),X=0,S.uAge.value=0,p.visible=!0)}function ue(Wt="wave",de={}){let se=Wt||"wave";q=se,vt=1,H=Math.min(1,H+(se==="sway"?.35:.78)),se==="clap"?P=0:se==="jump"?(xt=de.stand===!1?.11:.34,ht>.24&&(ht=0),$=Math.min(1,$+.85)):se==="raise"?$=1:se==="call"?(Z=0,$=Math.min(1,$+.65)):se==="sway"?ot=1:et=0}function qt(){ue("wave")}function me(Wt,de,se,{house:Se,mode:j,cmp:we,pr:xe,light:re}){let Gt=de&&Se<.92;if(Jt.dy=Jt.dYaw=Jt.dPitch=0,!x){if(!Gt&&X>=11)return;Xt()}b.uPR.value=xe||1,H=Math.max(0,H-Wt*3),vt=Math.max(0,vt-Wt*1.9),$=Math.max(0,$-Wt*1.4),ot=Math.max(0,ot-Wt*.85),et<2&&(et+=Wt),P<2&&(P+=Wt),ht<2&&(ht+=Wt),Z<2&&(Z+=Wt);let It=et<.44?et<.13?Math.sin(et/.13*(Math.PI/2)):Math.cos((et-.13)/.31*(Math.PI/2)):0;U+=(It-U)*Math.min(1,Wt*22),K+=($-K)*Math.min(1,Wt*8),Bt+=(ot-Bt)*Math.min(1,Wt*6),X<11?(X+=Wt,S.uAge.value=X,p.visible=X<10.6):p.visible=!1,_.uThermal.value=Gt&&re?re.blinderThermal:0,_.uStrobe.value=Gt&&re&&!f?re.strobe:0,y.visible=_.uThermal.value>0||_.uStrobe.value>0,R&&(A.uBack.value=re?re.back:0,R.visible=Gt&&L>=1&&A.uBack.value>.02),L>=1&&(T[0].visible=Gt,T[1].visible=Gt&&L>=2),g.visible=Gt&&!f&&L>=1,se&&se.t<Vt-1&&(Vt=-99),Gt&&se&&(se.fire||se.raise>.88&&se.hit>.72)&&se.t-Vt>15&&X>10.5&&(Vt=se.t,Kt());let Ft=Gt&&j==="seat"&&!we;if(I.visible=Ft,Ft&&se){let jt=f?0:Math.sin(se.swing*Math.PI),N=se.hit||0,w=se.raise||0,V=.23,ct=-.305+jt*.016+w*.022,pt=-.52-jt*.008,Ct=-.1-jt*.11-w*.06,zt=-.08,gt=.12-jt*.025;if(f)k.visible=!1;else{U>.002&&(V-=U*.014,ct+=U*.085,pt-=U*.055,Ct-=U*.38,gt+=U*.035);let Tt=ht<.48?ht<.39?Math.pow(Math.max(0,Math.sin(ht/.39*Math.PI)),.88):-Math.sin((ht-.39)/.09*Math.PI)*.12:0,Dt=K*.13+Math.max(0,Tt)*.11;if(Dt>.002&&(ct+=Dt,V-=Dt*.14,pt-=Dt*.12,Ct-=Dt*.95),ht<.48&&(Jt.dy+=Tt*xt,Jt.dPitch+=Tt*.022),Z<.4){let wt=Math.sin(Z/.4*Math.PI);V-=wt*.018,ct+=wt*.105,pt-=wt*.09,Ct-=wt*.48,Jt.dy+=wt*.015}if(Bt>.004){Et+=Wt*2.8;let wt=Math.sin(Et)*Bt;V+=wt*.075,ct+=Math.abs(wt)*.02,gt-=wt*.24}let G=P<.38?Math.sin(Math.min(1,P/.065)*(Math.PI/2))*(1-Math.max(0,(P-.1)/.28)):0;if(G>.01){if(V+=(.055-V)*G,ct+=(-.255-ct)*G,pt+=(-.46-pt)*G,Ct+=(.26-Ct)*G,zt+=(.26-zt)*G,gt+=(.68-gt)*G,k.visible=!0,k.position.set(-.32+.275*G,-.34+.105*G,-.49+.03*G),k.rotation.set(.24,-.24,-.3-.4*G),P<.22){let wt=Math.exp(-P*20)*Math.sin(P*36);Jt.dPitch-=wt*.006,Jt.dy-=wt*.012}}else k.visible=!1}I.position.set(V,ct,pt),I.rotation.set(Ct,zt,gt),Nt.copy(e.uC1.value),B.userData.u.uStickCol.value.copy(Nt),B.userData.u.uBoost.value=Math.min(1,N*.35+U*.45+H*.45+K*.25)}else k&&(k.visible=!1)}return{update:me,launchConfetti:Kt,cheer:ue,pump:qt,getCamOffset:()=>Jt,cheerEnergy:()=>vt,setTier(Wt){L=Math.max(0,Math.min(2,Wt)),Ot()},state(){return{tier:L,confetti:x?p.visible:!1,blinders:x?y.visible:!1,thermal:x?+_.uThermal.value.toFixed(2):0,penlight:x?I.visible:!1,haze:x?T.filter(Wt=>Wt.visible).length:0,cheer:{action:q,energy:+vt.toFixed(2),jumping:ht<.48,clapping:P<.38}}}}}var Id=new Be(1,1);function Dd(i,t){let e=new Zi;return e.index=Id.index,e.setAttribute("position",Id.getAttribute("position")),e.setAttribute("uv",Id.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new rn(new Float32Array(t*s),s))),e}var Ld=`
  uniform vec3 uPal[8];
  uniform float uNCol, uColIdx, uSwing, uAmp, uRaise, uJump, uClap, uClapPulse, uStand;
  vec3 palAt(float i) {
    int k = int(mod(i + .5, uNCol));
    vec3 c = uPal[0];
    for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
    return c;
  }
  float bounce(float ph) { return uJump * abs(sin((uSwing + ph * .12) * 3.14159265)); }
  // \u53F3\u624B\u70BA\u4E3B\uFF08\u7D04 80% \u53F3\u624B\u300120% \u5DE6\u624B\uFF09\uFF0C\u81EA\u7136\u5982\u771F\u5BE6\u6F14\u5531\u6703\u73FE\u5834
  float handSide(float ph) { return ph > .2 ? 1.0 : -1.0; }
  // \u62F3\u982D\u5728\u4EBA\u7269\u5C40\u90E8\u5EA7\u6A19\uFF08\u516C\u5C3A\uFF0C\u982D\u9802 y = .69\u3001\u80A9\u8180 y = .32\uFF09\u7684\u7CBE\u6E96\u4F4D\u7F6E\uFF1B\u982D\u80A9\u8457\u8272\u5668\u8207\u624B\u71C8\u8457\u8272\u5668\u5171\u7528
  vec2 handLocal(float ph, float lit) {
    float side = handSide(ph);
    float sw = sin(uSwing * 3.14159265 + ph * .5);
    // \u65E5\u672C\u6F14\u5531\u6703\u771F\u5BE6\u61C9\u63F4\u9AD8\u5EA6\uFF1A\u5E73\u5E38\u80F8\u524D\uFF5E\u8033\u969B\uFF08\u4E0D\u64CB\u5F8C\u65B9\u8996\u7DDA\uFF09\uFF0C\u5927\u5408\u5531\u6642\u81EA\u7136\u8209\u5230\u982D\u9802\u65C1
    float lift = uRaise * mix(.14, .22, uStand) + (lit - .5) * .05;
    float waveX = side * (.245 + .018 * uRaise - .022 * sw * uAmp);
    float waveY = .45 + lift + sw * uAmp * .075;
    float open = uClap * (1.0 - uClapPulse);
    float clapX = side * (.055 + open * .105);
    float clapY = .46 + open * .025;
    return mix(vec2(waveX, waveY), vec2(clapX, clapY), uClap);
  }
`,xg=`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
  float bodySize() { return aMeta.y / 1.65; }                   // \u8207 headGeoC \u7684 aSeed.w \u4E00\u81F4\uFF0C\u78BA\u4FDD\u624B\u71C8\u8207\u624B\u81C2 1:1 \u9396\u5408
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`,pS=`
  float sdE(vec2 p, vec2 r) { return (length(p / r) - 1.0) * min(r.x, r.y); }
  float sdR(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  float sdSeg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0); return length(pa - ba * h); }
  float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * .25; }
  float hairKind(float seed) { return floor(fract(seed * 7.31) * 4.0); }   // 0 \u77ED\u9AEE\u30011 \u9B91\u4F2F\u30012 \u9577\u76F4\u9AEE\u30013 \u99AC\u5C3E
  // \u99AC\u5C3E\u5782\u4E0B\u4F86\u7684\u90A3\u4E00\u675F\uFF08\u5FAE\u6372\uFF0C\u5F80\u5DE6\u6216\u5F80\u53F3\u504F\u4E00\u9EDE\uFF09
  float tailSd(vec2 p, float seed) {
    float cx = (fract(seed * 3.7) > .5 ? .013 : -.013) + .008 * sin(p.y * 38.0 + seed * 6.3);
    return sdR(vec2(p.x - cx, p.y - .45), vec2(mix(.016, .037, smoothstep(.32, .46, p.y)) * mix(1.0, .5, smoothstep(.49, .55, p.y)), .125), .012);
  }
  float hairSd(vec2 p, float kind, float seed) {
    float h;
    if (kind < .5) h = sdE(p - vec2(0.0, .568), vec2(.098, .122));
    else if (kind < 1.5) h = min(sdE(p - vec2(0.0, .56), vec2(.103, .13)), sdR(p - vec2(0.0, .5), vec2(.105 - .022 * smoothstep(.45, .395, p.y), .105), .05));
    else if (kind < 2.5) h = min(sdE(p - vec2(0.0, .56), vec2(.105, .13)), sdR(p - vec2(0.0, .42), vec2(.103 - .026 * smoothstep(.42, .25, p.y), .175), .05));
    else h = min(sdE(vec2(p.x * (1.0 + .015 * sin(p.y * 90.0 + seed * 20.0)), p.y - .568), vec2(.103, .122)), tailSd(p, seed));
    return max(h, max(abs(p.x) - .105, p.y - .69));
  }
  // \u982D\u9AEE\u84CB\u4E0D\u5230\u7684\u76AE\u819A\uFF1A\u5F8C\u8166\u4E0B\u7DE3\uFF0C\u77ED\u9AEE\u548C\u99AC\u5C3E\u518D\u52A0\u5169\u908A\u7684\u8033\u6735
  float skinSd(vec2 p, float kind) {
    float s = sdE(p - vec2(0.0, .545), vec2(.084, .115));
    return kind < .5 || kind > 2.5 ? min(s, sdE(vec2(abs(p.x) - .092, p.y - .545), vec2(.013, .029))) : s;
  }
  // \u8116\u5B50\uFF08\u534A\u5BEC .038\u2013.042\uFF09\u9806\u8457\u63A5\u5230\u659C\u80A9\uFF0C\u80A9\u5BEC\u6BCF\u500B\u4EBA\u5DEE\u4E00\u9EDE\uFF08\u534A\u5BEC .252\u2013.264\uFF09
  float torsoSd(vec2 p, float lit) {
    float x = abs(p.x);
    float neck = max(x - .042 + .004 * smoothstep(.36, .45, p.y), abs(p.y - .385) - .085);
    vec2 q = vec2(dot(vec2(x - .04, p.y - .352), vec2(.3872, .922)), x - .252 - .012 * lit + .02 * smoothstep(.2, 0.0, p.y)) + .06;
    return smin(neck, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - .06, .03);
  }
  // \u6F38\u7D30\u7DDA\u6BB5\u8DDD\u96E2\uFF08\u8B93\u4E0A\u81C2\u81EA\u7136\u6536\u7D30\u5230\u524D\u81C2\u3001\u624B\u8155\uFF0C\u8FD1\u770B\u6BD4\u4F8B\u4FEE\u9577\u771F\u5BE6\u4E0D\u7C97\u58EF\uFF09
  float sdTaper(vec2 p, vec2 a, vec2 b, float ra, float rb) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
    return length(pa - ba * h) - mix(ra, rb, h);
  }
  // \u55AE\u652F\u624B\u81C2\uFF08\u6F38\u7D30\u8863\u8896\u4E0A\u81C2\uFF0B\u81EA\u7136\u5FAE\u5F4E\u624B\u8098\uFF0B\u4FEE\u9577\u524D\u81C2\uFF0B\u63E1\u7DCA\u624B\u71C8\u7684\u62F3\u982D\uFF0B\u63E1\u628A\u5C3E\u7AEF\uFF09
  float oneArmSd(vec2 p, float side, vec2 hand) {
    vec2 sh = vec2(side * .202, .312);
    float high = smoothstep(.46, .72, hand.y);
    vec2 mid = .5 * (sh + hand);
    vec2 elbow = mid + vec2(side * mix(.052, .022, high), -mix(.078, .03, high));
    float upper = sdTaper(p, sh, elbow, .032, .026);
    float fore = sdTaper(p, elbow, hand, .025, .018);
    float fist = sdE(p - hand, vec2(.022, .024));
    // \u63E1\u628A\u53EA\u5F9E\u62F3\u982D\u4E0B\u65B9\u5FAE\u5FAE\u9732\u51FA\u5C3E\u7AEF\uFF0C\u4E0D\u5F80\u4E0A\u5192\u51FA\u907F\u514D\u9060\u8FD1\u770B\u90FD\u50CF\u591A\u4E86\u4E00\u6839\u624B\u6307
    float gripTail = sdTaper(p, hand + vec2(-side * .002, -.036), hand + vec2(0.0, -.010), .010, .011);
    return min(min(smin(upper, fore, .014), fist), gripTail);
  }
`,mS=`
  float hairFar(vec2 p, float kind) {
    float h = sdE(p - vec2(0.0, .565), vec2(kind < .5 ? .098 : .105, .125));
    if (kind > .5) {
      // \u9B91\u4F2F\u3001\u9577\u76F4\u9AEE\u3001\u99AC\u5C3E\u90FD\u7528\u4E00\u584A\u5713\u89D2\u65B9\u7247\u4EE3\u8868\u5782\u4E0B\u4F86\u7684\u982D\u9AEE
      vec3 k = kind < 1.5 ? vec3(.5, .098, .105) : kind < 2.5 ? vec3(.42, .092, .175) : vec3(.45, .030, .125);
      h = min(h, sdR(p - vec2(0.0, k.x), k.yz, min(.05, k.y)));
    }
    return max(h, max(abs(p.x) - .105, p.y - .69));
  }
  float torsoFar(vec2 p, float lit) {
    float x = abs(p.x);
    vec2 q = vec2(dot(vec2(x - .04, p.y - .352), vec2(.3872, .922)), x - .250 - .012 * lit + .02 * clamp(1.0 - p.y * 5.0, 0.0, 1.0)) + .06;
    return min(max(x - .040, abs(p.y - .385) - .085), length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - .06);
  }
  float armFar(vec2 p, float side, vec2 hand) {
    vec2 sh = vec2(side * .202, .312), elbow = .5 * (sh + hand) + vec2(side * .037, -.054);
    return min(min(sdSeg(p, sh, elbow) - .028, sdSeg(p, elbow, hand) - .021), length(p - hand) - .023);
  }
`,gS=`
  vec3 wardrobe(float k) {
    if (k < .20) return vec3(.137, .149, .169);   // \u70AD\u7070
    if (k < .42) return vec3(.075, .082, .098);   // \u9ED1
    if (k < .58) return vec3(.090, .122, .192);   // \u6DF1\u85CD
    if (k < .70) return vec3(.180, .220, .263);   // \u77F3\u677F\u7070
    if (k < .79) return vec3(.176, .188, .149);   // \u6A44\u6B16
    if (k < .88) return vec3(.208, .106, .133);   // \u9152\u7D05
    if (k < .92) return vec3(.114, .306, .471);   // Ado \u85CD
    if (k < .96) return vec3(.157, .376, .565);
    return vec3(.541, .557, .580);                // \u7070\u767D
  }
  vec3 dressed(vec2 p, float kind, float hair, float skin, float torso, float seed, float lit, float dist, vec3 amb) {
    float x = abs(p.x);
    vec3 hairCol = mix(vec3(.063, .071, .094), vec3(.145, .118, .102), fract(seed * 13.7 + lit * 3.1));
    if (hair < 0.0) {
      // \u9AEE\u7D72\u9806\u8457\u982D\u578B\u5F80\u982D\u9802\u6536\uFF1B\u9060\u4E86\u770B\u4E0D\u51FA\u4F86\u5C31\u6DE1\u6389\uFF0C\u514D\u5F97\u9583
      float up = max(p.y - .57, 0.0) / .13, u = p.x / sqrt(max(.08, 1.0 - up * up));
      float strand = (sin(u * 430.0 + sin(p.y * 23.0 + seed * 40.0) * 1.3) * .6 + sin(u * 797.0 + p.y * 17.0 + seed * 60.0) * .4) * smoothstep(9.0, 2.5, dist);
      float band = (p.y - .635 + p.x * p.x * 3.2) / .017;
      float sheen = exp(-band * band) * smoothstep(.095, .03, x);
      vec3 c = hairCol * (.62 + .5 * smoothstep(0.0, -.055, hair) + .17 * strand) + amb * sheen * (.32 + .16 * strand);
      if (kind > 2.5) {
        float tail = tailSd(p, seed);
        c *= mix(.55, 1.0, smoothstep(0.0, .012, abs(tail)));   // \u99AC\u5C3E\u7684\u908A\u58D3\u6697\uFF0C\u8DDF\u5F8C\u8166\u5206\u958B
        if (tail < 0.0) c = mix(c, mix(vec3(.03), vec3(.08, .17, .26), step(.7, lit)), smoothstep(.0065, .003, abs(p.y - .552 + p.x * p.x * 6.0)));   // \u9AEE\u5708
      }
      return c;
    }
    float collar = .372 + 5.0 * x * x;
    if (p.y > collar) {
      // \u9B91\u4F2F\u548C\u9577\u9AEE\u84CB\u4F4F\u5F8C\u9838\uFF1A\u9732\u51FA\u4F86\u7684\u7E2B\u662F\u982D\u9AEE\u7684\u9670\u5F71
      if (kind > .5 && kind < 2.5) return hairCol * .6;
      vec3 c = mix(vec3(.40, .285, .225), vec3(.56, .425, .345), fract(seed * 5.3 + lit));
      return c * mix(.6, 1.0, smoothstep(0.0, .025, hair)) * mix(.75, 1.0, smoothstep(0.0, -.02, min(skin, torso)));
    }
    vec3 c = wardrobe(fract(seed * 53.17 + lit * 17.9)) * (.9 + .2 * lit);
    c *= mix(.58, 1.04, smoothstep(0.0, .33, p.y));
    c += amb * smoothstep(-.05, 0.0, torso) * smoothstep(.15, .3, p.y) * .14;       // \u80A9\u8180\u4E0A\u7DE3\u63A5\u5230\u5834\u71C8
    c *= mix(.6, 1.0, smoothstep(.006, .013, collar - p.y));                        // \u9818\u53E3
    c *= 1.0 - .22 * smoothstep(.012, 0.0, abs(x - .188 - .05 * p.y)) * smoothstep(.24, .14, p.y);   // \u624B\u81C2\u548C\u8EAB\u9AD4\u7684\u7E2B
    return c * mix(.62, 1.0, smoothstep(0.0, .035, hair));                          // \u982D\u9AEE\u843D\u5728\u8863\u670D\u4E0A\u7684\u5F71\u5B50
  }
  // \u9060\u666F\uFF1A\u540C\u4E00\u5957\u9AEE\u8272\u3001\u819A\u8272\u3001\u8863\u670D\u984F\u8272\uFF0C\u7701\u6389\u9AEE\u7D72\u3001\u5149\u6FA4\u3001\u9818\u53E3\u8207\u7E2B\u7DDA
  vec3 dressedFar(vec2 p, float kind, float hair, float seed, float lit, vec3 amb) {
    vec3 hairCol = mix(vec3(.063, .071, .094), vec3(.145, .118, .102), fract(seed * 13.7 + lit * 3.1));
    if (hair < 0.0) return hairCol * (.62 + .5 * smoothstep(0.0, -.055, hair)) + amb * .05;
    if (p.y > .372 + 5.0 * p.x * p.x) return kind > .5 && kind < 2.5 ? hairCol * .6 : mix(vec3(.34, .242, .191), vec3(.476, .361, .293), fract(seed * 5.3 + lit));
    return wardrobe(fract(seed * 53.17 + lit * 17.9)) * (.9 + .2 * lit) * mix(.58, 1.04, smoothstep(0.0, .33, p.y)) + amb * smoothstep(.15, .3, p.y) * .05;
  }
`;function yg(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=a=>`vec3(${a.map(l=>l.toFixed(3)).join(", ")})`,r=`
      void farMain(float kind) {
        float ax = abs(vP.x);
        float armShow = ${n?"1.0 - smoothstep(.35, .85, uHouse)":"1.0"};
        bool armOn = armShow > .02;
        // \u982D\u8207\u80A9\u8180\u7684\u5916\u6846\uFF08\u659C\u80A9\u5F80\u5916\u4E00\u8DEF\u964D\u4F4E\uFF09\u3001\u624B\u81C2\u7684\u5916\u6846
        bool inBody = vP.y < .694 && (ax < .108 || (ax < .272 && vP.y < .46 - .42 * ax));
        float side = handSide(vSeed);
        vec2 hand = mix(vec2(side * .24, .18), vHand, armShow);
        bool inArm = armOn && vP.y < hand.y + .027 && vP.y > .10 && (uClap > .05 || vP.x * side > min(hand.x * side, .17) - .04);
        if (!inBody && !inArm) { discard; return; }
        float hair = hairFar(vP, kind), body = min(hair, torsoFar(vP, vLit)), arm = 1.0;
        if (inArm) {
          arm = armFar(vP, side, hand);
          if (uClap > .05) arm = min(arm, armFar(vP, -side, mix(vec2(-side * .24, .18), vec2(-vHand.x, vHand.y), uClap * armShow)));
        }
        float d = min(body, arm);
        // \u9019\u9EBC\u9060\u67D4\u908A\u4E0D\u5230\u4E00\u500B\u50CF\u7D20\uFF0C\u53C8\u6703\u5BEB\u5165\u6DF1\u5EA6\u5728\u4EBA\u7FA4\u88E1\u7559\u4E0B\u9ED1\u9EDE\uFF0C\u6240\u4EE5\u76F4\u63A5\u786C\u5207
        if (d > 0.0) { discard; return; }
        vec3 col = vec3(0.0);
        ${n?"if (uHouse < 1.0) {":"{"}
          float edge = smoothstep(.5, .7, vP.y) + .5 * smoothstep(.18, .3, vP.y) * smoothstep(.4, .33, vP.y);
          float rim = clamp(1.0 + d * 33.0, 0.0, 1.0) * edge;
          float top = clamp(1.0 + d * 22.0, 0.0, 1.0) * clamp((vP.y - .35) * 2.94, 0.0, 1.0);
          vec2 hd = vP - vHand;
          float nearHand = max(0.0, 1.0 - dot(hd, hd) * 90.0) * armShow * clamp(1.0 + d * 55.0, 0.0, 1.0);
          if (arm < body + .01) top += clamp(1.0 + arm * 71.0, 0.0, 1.0) * .32;
          float wv = .5 + .5 * sin(vW.x * .085 + vW.z * .04 - uBeamSweep * 1.6);
          wv *= wv; wv *= wv;
          float stageFade = exp(-max(0.0, vW.z + 40.0) * .0085);
          vec3 wash = uStageCol * top * (.12 + .32 * wv + uHit * .12) * stageFade
            + vec3(1.0, .64, .24) * (top * .38 + rim * .14) * uWarmHeat * (.45 + .55 * stageFade)
            + vec3(.92, .96, 1.0) * top * uStrobeK * .52;
          col = ${s(e)} + vCol * (rim * (.16 + uRaise * .26 + uHit * .1) + nearHand * (.34 + uHit * .18)) * uBright * fogK(vD)
            + wash * (1.0 - uBlackout)${n?" * (1.0 - uHouse)":""};
        }
        ${n?`if (uHouse > 0.0) col = mix(col, body < arm ? dressedFar(vP, kind, hair, vSeed, vLit, ${s(n)}) : vec3(.10, .11, .14), uHouse);`:""}
        if (uHdr > 0.5) col = pow(max(col, vec3(1e-5)), vec3(2.2));
        gl_FragColor = vec4(col, 1.0);
      }`,o=t?`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec2 o = localP * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec3 w = aBase + vec3(localP, 0.0) * aSeed.w;`;return new Le({uniforms:i,...t?{transparent:!0,depthWrite:!0}:{},vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      varying vec2 vHand;
      ${Ld}
      ${t?xg:""}
      void main() {
        ${t?"if (isSkipped(aBase)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }":""}
        ${o}
        w.y += bounce(aSeed.x);
        vP = localP;
        vHand = handLocal(aSeed.x, aSeed.z);
        vCol = palAt(uColIdx + aSeed.y);
        vSeed = aSeed.x; vLit = aSeed.z; vW = w;
        vec4 mv = modelViewMatrix * vec4(w, 1.0); vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      varying vec2 vHand;
      uniform float uHit, uBright, uWarmHeat, uBeamSweep, uStrobeK, uBlackout, uHdr${n?", uHouse":""};
      uniform vec3 uStageCol;
      ${oi}
      ${Ld}
      ${pS}
      ${t?mS:""}
      ${n?gS:""}
      ${t?r:""}
      void main() {
        float kind = hairKind(vSeed);
        ${t?"if (vD > 13.0) { farMain(kind); return; }":""}
        float hair = hairSd(vP, kind, vSeed), skin = skinSd(vP, kind), torso = torsoSd(vP, vLit);
        float body = min(min(hair, skin), torso);
        // \u8209\u624B\u63E1\u71C8\u624B\u81C2\uFF1A\u5834\u71C8\u7184\u6389\u958B\u6F14\u6642\u5E73\u6ED1\u5347\u8D77\uFF0C\u5F85\u6A5F\u958B\u71C8\u6642\u653E\u4E0B\u4E0D\u5E72\u64FE\u5EA7\u4F4D\u906E\u64CB\u756B\u9762
        float armShow = ${n?"1.0 - smoothstep(.35, .85, uHouse)":"1.0"};
        float arm = 1.0;
        if (armShow > .02) {
          float side = handSide(vSeed);
          vec2 restHand = vec2(side * .24, .18);
          vec2 curHand = mix(restHand, vHand, armShow);
          arm = oneArmSd(vP, side, curHand);
          // \u62CD\u624B\u6642\u53E6\u4E00\u96BB\u624B\u4E5F\u8209\u8D77\u4F86\u5408\u638C
          if (uClap > .05) {
            vec2 otherHand = mix(vec2(-side * .24, .18), vec2(-vHand.x, vHand.y), uClap * armShow);
            arm = min(arm, oneArmSd(vP, -side, otherHand));
          }
        }
        float d = smin(body, arm, .022);
        ${t?`// \u67D4\u908A\u5BEC\u5EA6\u8DDF\u8457\u8DDD\u96E2\u8D70\uFF1A\u8CBC\u8FD1\u93E1\u982D\u7D04 1.3cm\uFF08\u5931\u7126\uFF09\uFF0C3m \u5916\u6536\u5230 2.2mm\uFF1B\u5834\u71C8\u4EAE\u6642\u4E00\u5F8B\u4FDD\u6301\u4E7E\u6DE8\u7D30\u908A
        float show = ${n?"1.0 - uHouse":"1.0"};
        float fw = mix(.0025, mix(.013, .0022, smoothstep(.5, 3.0, vD)), show);
        float alpha = 1.0 - smoothstep(-fw, fw, d);
        if (alpha < .02) { discard; return; }
        float nearK = (1.0 - smoothstep(1.2, 3.5, vD)) * show;`:"if (d > 0.0) discard;"}
        // \u52FE\u908A\uFF1A\u982D\u9802\u3001\u80A9\u8180\u4E0A\u7DE3\u8207\u624B\u81C2\u5916\u5074\u8F2A\u5ED3
        float edge = smoothstep(.5, .7, vP.y) + .5 * smoothstep(.18, .3, vP.y) * smoothstep(.4, .33, vP.y);
        float rim = smoothstep(${t?"mix(-.03, -.022, nearK)":"-.03"}, 0.0, d) * edge;
        float closeGuard = smoothstep(0.6, 2.2, vD);
        float topEdge = smoothstep(${t?"mix(-.045, -.020, nearK)":"-.045"}, 0.0, d) * smoothstep(.35, .69, vP.y);
        // 1. \u81EA\u5DF1\u624B\u71C8\u7167\u4EAE\u5074\u81C9\u3001\u624B\u81C2\u5916\u7DE3\uFF08\u53EA\u52FE\u908A\uFF0C\u907F\u514D\u624B\u81C2\u4E2D\u9593\u6CDB\u6210\u5BE6\u5FC3\u4EAE\u584A\uFF09
        float nearHand = exp(-length(vP - vHand) * 16.0) * armShow;
        float outlineRim = smoothstep(-.018, 0.0, d);
        // \u62F3\u982D\u53EA\u6709 2cm \u5927\uFF0C\u52FE\u908A\u6703\u8B8A\u6210\u7A7A\u5FC3\u7684\u751C\u751C\u5708\uFF1A\u6539\u6210\u7531\u4E0A\u5F80\u4E0B\u3001\u6574\u9846\u67D4\u548C\u53D7\u5149\u3002
        // \u5F80\u624B\u8155\u65B9\u5411\u300112m \u524D\u90FD\u6DE1\u56DE\u52FE\u908A\uFF08\u63A5\u5F97\u4E0A\u624B\u81C2\u8207\u9060\u666F\u7C21\u5316\u7248\uFF09\uFF1B\u8EAB\u9AD4\u64CB\u4F4F\u7684\u90E8\u5206\u4E0D\u7B97
        float fistK = (1.0 - smoothstep(.022, .042, length(vP - vHand))) * smoothstep(-.034, -.006, vP.y - vHand.y) * smoothstep(-.004, .008, body) * armShow * (1.0 - smoothstep(6.0, 12.0, vD));
        float handSoft = mix(.35, 1.0, smoothstep(-.026, 0.0, d)) * smoothstep(-.03, .02, vP.y - vHand.y + .015) * (.55 + .45 * closeGuard);
        outlineRim = mix(outlineRim, handSoft, fistK);
        rim = mix(rim, handSoft * edge * .5, fistK);
        topEdge = mix(topEdge, handSoft * smoothstep(.35, .69, vP.y) * .5, fistK);
        vec3 glow = vCol * (rim * (.16 + uRaise * .26 + uHit * .1) + nearHand * (.34 + uHit * .18) * outlineRim) * uBright * fogK(vD);
        // 2. \u821E\u53F0\u5149\u8207\u6696\u93A2\u7D72\u76F2\u9583\u6383\u904E\u5168\u5834\u89C0\u773E\u5E2D\u982D\u9802\u3001\u80A9\u8180\u8207\u624B\u81C2\u6700\u5916\u7DE3\u8F2A\u5ED3\u7DDA
        float live = (1.0 - uBlackout)${n?" * (1.0 - uHouse)":""};
        float wv = 0.5 + 0.5 * sin(vW.x * 0.085 + vW.z * 0.04 - uBeamSweep * 1.6);
        float wave = wv * wv * wv * wv;
        float stageFade = exp(-max(0.0, vW.z + 40.0) * 0.0085);
        float armRim = smoothstep(-.014, 0.0, arm) * step(arm, body + .01) * .32 * (0.35 + 0.65 * closeGuard) * (1.0 - fistK * .7);
        vec3 stageWash = uStageCol * (topEdge + armRim) * (0.12 + 0.32 * wave + uHit * 0.12) * stageFade;
        vec3 warmWash = vec3(1.0, 0.64, 0.24) * ((topEdge + armRim * .45) * 0.38 + rim * 0.14) * uWarmHeat * (0.45 + 0.55 * stageFade) * (0.28 + 0.72 * closeGuard);
        vec3 strobeRim = vec3(0.92, 0.96, 1.0) * (topEdge + armRim) * uStrobeK * 0.52;
        ${t?`// \u8FD1\u8655\u7684\u4EBA\uFF1A\u8EAB\u9AD4\u5167\u5074\u58D3\u6697\u6210\u771F\u6B63\u7684\u526A\u5F71\uFF0C\u53EA\u7559\u9AEE\u969B\u8207\u80A9\u7DDA\u4E00\u9053\u7A84\u7A84\u7684\u821E\u53F0\u8272\u8F2A\u5ED3\u5149
        vec3 fill = ${s(e)} * mix(1.0, .38, nearK);
        stageWash += uStageCol * smoothstep(-.012, -.001, d) * edge * nearK * (1.0 - fistK * .7) * (.16 + .16 * wave + uHit * .1) * stageFade;`:`vec3 fill = ${s(e)};`}
        vec3 col = fill + glow + (stageWash + warmWash + strobeRim) * live;
        ${n?`if (uHouse > 0.0) { vec3 dr = body < arm ? dressed(vP, kind, hair, skin, torso, vSeed, vLit, vD, ${s(n)}) : vec3(.10, .11, .14); col = mix(col, dr, uHouse); }`:""}
        if (uHdr > 0.5) col = pow(max(col, vec3(1e-5)), vec3(2.2));
        gl_FragColor = vec4(col, ${t?"alpha":"1.0"});
      }`})}function _g(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
        float sz = bodySize();
        vec3 bodyB = aBase + vec3(0.0, headTop() - .69 * sz, 0.0);
        vec3 R = billR(bodyB), F = faceF();
        vec2 hand = handLocal(aSeed.x, aSeed.z);
        // \u63E1\u67C4\u652F\u9EDE\uFF1A\u7DCA\u8CBC\u5728\u8A72\u89C0\u773E\u81EA\u5DF1\u7684\u62F3\u982D\u4E0A\uFF08\u6975\u5C0F\u524D\u504F\u79FB 2cm\uFF0C\u5C31\u7B97\u96E2\u93E1\u982D\u53EA\u6709 0.9m \u4E5F\u56B4\u683C\u9396\u6B7B\u5728\u638C\u5FC3\u4E0D\u812B\u4F4D\uFF09
        vec3 grip = bodyB + R * (hand.x * sz) + vec3(0.0, hand.y * sz + bounce(aSeed.x), 0.0) + F * (.02 * sz);
        // \u4EE5\u624B\u8155\u70BA\u8EF8\u81EA\u7136\u524D\u5F8C\u63EE\u821E\uFF0B\u5FAE\u5411\u5916\u659C\uFF1B\u62CD\u624B\u6642\u5F80\u4E2D\u9593\u5FAE\u50BE
        float tilt = side * (.10 + open * .22);
        vec3 axis = normalize(R * sin(tilt) + vec3(0.0, cos(a) * cos(tilt), 0.0) + F * sin(a));
        // 24m \u5167\u56B4\u683C 1:1 \u63E1\u5728\u624B\u88E1\uFF1B\u9060\u8655\u770B\u53F0\u4EE5\u71C8\u7BA1\u4E2D\u6BB5\u70BA\u4E2D\u5FC3\u9069\u5EA6\u653E\u5927\uFF08\u4E0D\u5F80\u4E0A\u62C9\u96E2\u62F3\u982D\uFF09
        float distC = distance(cameraPosition, grip);
        float growX = max(1.0, distC / 24.0);
        float growY = max(1.0, distC / 34.0);
        float stickLen = sz * (.90 + aSeed.z * .14);
        float my = mix(m.y, (m.y - .13) * growY + .13, step(1.001, growY));
        vec3 w = grip + R * (m.x * stickLen * growX) + axis * (my * stickLen);`:`
        vec2 hand = handLocal(aSeed.x, aSeed.z);
        float tilt = side * (.12 + open * .22);
        vec3 axis = normalize(vec3(sin(tilt), cos(a) * cos(tilt), -sin(a)));
        vec3 grip = aBase + vec3(hand.x * aSeed.w, hand.y * aSeed.w + bounce(aSeed.x), 0.0);
        vec3 w = grip + vec3(m.x * aSeed.w, 0.0, 0.0) + axis * (m.y * aSeed.w);`,s=t?" varying float vFar;":"";return new Le({uniforms:i,transparent:!0,depthWrite:!1,blending:Pn,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      const vec2 SIZE = vec2(.36, .36);
      ${oi}
      ${Ld}
      ${t?xg:""}
      void main() {
        ${t?"if (isSkipped(aBase)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }":""}
        vec2 m = vec2(position.x, position.y + .5) * SIZE;
        vM = m;
        float free = 1.0 - uClap;
        float a = (uAmp * sin(uSwing * 3.14159265 + aSeed.x * .5) + .18 + (aSeed.x - .5) * .18) * free;
        float side = handSide(aSeed.x);
        float open = uClap * (1.0 - uClapPulse);
        ${n}
        vec4 mv = modelViewMatrix * vec4(w, 1.0);
        float d = -mv.z;
        gl_Position = projectionMatrix * mv;
        vCol = palAt(uColIdx + aSeed.y);
        ${t?"vFar = smoothstep(20.0, 95.0, d);":""}
        vA = ${t?"pow(growX, -0.58) * mix(1.05, 0.92, smoothstep(20.0, 95.0, d)) *":""} mix(.3, 1.0, fogK(d)) * mix(.38, 1.0, smoothstep(${e[0].toFixed(1)}, ${e[1].toFixed(1)}, d)) * (.58 + aSeed.z * .42) * uBright * (1.0 + uClapPulse * uClapPulse * uClap * .7);
      }`,fragmentShader:`
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      uniform float uRaise, uHit, uHdr;
      void main() {
        // \u71C8\u7BA1\u76F4\u63A5\u5F9E\u62F3\u982D\u4E0A\u7DE3\uFF08y = .018 \u5230 .218\uFF09\u4EAE\u8D77\uFF1B\u56DB\u908A\u52A0\u67D4\u908A\u8870\u6E1B\u78BA\u4FDD\u8FD1\u770B\u7D55\u5C0D\u4E0D\u6703\u51FA\u73FE\u65B9\u5F62\u622A\u65B7\u908A
        float boxFade = smoothstep(.18, .08, abs(vM.x)) * smoothstep(0.0, .022, vM.y) * smoothstep(.36, .235, vM.y);
        if (boxFade < .004) discard;
        vec2 q = vec2(abs(vM.x), max(0.0, max(.018 - vM.y, vM.y - .218)));
        float d = length(q);
        float core = smoothstep(.0155, .0075, d);
        float r = length(vM - vec2(0.0, .12));
        // \u8FD1\u8655\uFF08vFar=0\uFF09\u5149\u6688\u7DCA\u8CBC\u71C8\u7BA1\u8868\u9762\uFF0C\u907F\u514D\u5728\u9694\u58C1\u4EBA\u982D\u4E0A\u7CCA\u51FA\u5DE8\u5927\u767D\u9727\u7403\uFF1B\u9060\u8655\uFF08vFar=1\uFF09\u4FDD\u7559\u842C\u4EBA\u661F\u6D77\u64F4\u6563\u611F
        float wideHalo = exp(-r * r * ${t?"mix(540.0, 195.0, vFar)":"420.0"}) * ${t?"mix(.085, .28, vFar)":".14"};
        float tightHalo = exp(-d * d * ${t?"mix(2100.0, 820.0, vFar)":"1400.0"}) * ${t?"mix(.24, .26, vFar)":".25"};
        float halo = (wideHalo + tightHalo) * boxFade;
        // \u7D14\u767D\u8272\u624B\u71C8\u80FD\u91CF\u7565\u5FAE\u6536\u6582\uFF0C\u907F\u514D\u6BD4\u5F69\u8272\u624B\u71C8\u986F\u5F97\u7C97\u80D6\u523A\u773C
        float whiteDamp = mix(1.0, 0.70, smoothstep(0.75, 0.95, min(vCol.r, min(vCol.g, vCol.b))));
        float a = (core * .92 + halo) * vA * whiteDamp * (.42 + uRaise * .24 + uHit * .2);
        if (a < .004) discard;
        vec3 col = mix(vCol, vec3(1.0), core * ${t?".34":".42"});
        if (uHdr > 0.5) { col = pow(max(col, vec3(1e-5)), vec3(1.75)) * (0.95 + core * 0.34 * ${t?"smoothstep(0.0, 0.25, vFar)":"1.0"}); a *= 0.84; }
        gl_FragColor = vec4(col, a);
      }`})}var vS=`
varying vec3 vTriW;
varying vec3 vTriN;
`,xS=`
vec4 triW = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
  triW = batchingMatrix * triW;
#endif
#ifdef USE_INSTANCING
  triW = instanceMatrix * triW;
#endif
vTriW = ( modelMatrix * triW ).xyz;
vTriN = inverseTransformDirection( transformedNormal, viewMatrix );
`,yS=`
varying vec3 vTriW;
varying vec3 vTriN;
// \u5E73\u6ED1 value noise\uFF080\u20131\uFF09\uFF1A\u56DB\u500B\u89D2\u7684\u96DC\u6E4A\u4E00\u6B21\u7528 vec4 \u7B97\u5B8C\uFF0C\u4E0D\u7528 sin\uFF0C\u5404\u5BB6\u986F\u5361\u7D50\u679C\u4E00\u81F4
float triNoise( vec2 p ) {
  vec2 i = floor( p ), f = p - i;
  f = f * f * ( 3.0 - 2.0 * f );
  vec4 a = fract( ( i.x + vec4( 0.0, 1.0, 0.0, 1.0 ) ) * 0.1031 );
  vec4 b = fract( ( i.y + vec4( 0.0, 0.0, 1.0, 1.0 ) ) * 0.1031 );
  vec4 d = a * ( b + 33.33 ) + b * ( a + 33.33 ) + a * ( a + 33.33 );
  vec4 h = fract( ( a + b + 2.0 * d ) * ( a + d ) );
  vec2 m = mix( h.xz, h.yw, f.x );
  return mix( m.x, m.y, f.y );
}
// \u6BCF\u9694 gap \u516C\u5C3A\u4E00\u689D\u534A\u5BEC hw \u7684\u7D30\u7E2B\uFF1Bfw \u662F\u4E00\u500B\u50CF\u7D20\u5E7E\u516C\u5C3A\uFF0C\u7E2B\u6BD4\u50CF\u7D20\u7D30\u6642\u6309\u6BD4\u4F8B\u8B8A\u6DE1\uFF0C\u9060\u770B\u4E0D\u9583
float triSeam( float x, float gap, float hw, float fw ) {
  float d = abs( fract( x / gap + 0.5 ) - 0.5 ) * gap;
  return ( 1.0 - smoothstep( hw, hw + fw, d ) ) * min( 1.0, 2.0 * hw / fw );
}
`,_S=(i,t,e)=>`
{
  vec3 triA = abs( vTriN );
  // \u6C34\u5E73\u8EF8\u523B\u610F\u504F\u4E00\u9EDE\uFF1A45 \u5EA6\u7684\u5E73\u7246\u624D\u4E0D\u6703\u56E0\u70BA\u5169\u8EF8\u4E00\u6A23\u5927\u800C\u9010\u50CF\u7D20\u8DF3\u8EF8
  bool triFloor = triA.y > max( triA.x, triA.z );
  vec2 triUv = triFloor ? vTriW.xz : ( triA.x * 1.037 > triA.z ? vTriW.zy : vTriW.xy );
  vec2 triFw = max( fwidth( triUv ), vec2( 1e-4 ) );
  float triPx = max( triFw.x, triFw.y );
  vec2 triP = triUv * ${i};
  // \u5927\u7247\u8272\u5DEE\uFF0B\u4E2D\u7B49\u6C34\u75D5\uFF0B\u7D30\u9846\u7C92\uFF1B\u7D30\u7684\u5169\u5C64\u5C0F\u65BC\u4E00\u500B\u50CF\u7D20\u524D\u5148\u6DE1\u51FA
  float triD = ( triNoise( triP ) - 0.5 ) * 0.9
    + ( triNoise( triP * 7.3 + 17.0 ) - 0.5 ) * 0.6 * ( 1.0 - smoothstep( 0.35, 0.9, triPx * ${i} * 7.3 ) )
    + ( triNoise( triP * 61.0 + 5.0 ) - 0.5 ) * 0.5 * ( 1.0 - smoothstep( 0.35, 0.9, triPx * ${i} * 61.0 ) );
  // \u6A21\u677F\u7E2B\u53EA\u756B\u5728\u7246\u9762\uFF1A\u6C34\u5E73\u7E2B\u6E05\u695A\u3001\u5782\u76F4\u63A5\u7E2B\u6DE1
  if ( ! triFloor ) triD -= triSeam( triUv.y, ${t}, 0.012, triFw.y ) * 1.5 + triSeam( triUv.x, 4.8, 0.008, triFw.x ) * 0.7;
  diffuseColor.rgb *= max( 0.0, 1.0 + triD * ${e} );
}
`;function Fr(i,{scale:t=.35,seamY:e=2.4,strength:n=.14}={}){let s=[t,e,n].map(r=>r.toFixed(4));return i.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>${vS}`).replace("#include <project_vertex>",`#include <project_vertex>${xS}`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>${yS}`).replace("#include <color_fragment>",`#include <color_fragment>${_S(...s)}`)},i.customProgramCacheKey=()=>`world-concrete-${s.join("-")}`,i.needsUpdate=!0,i}function Oo(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],o=e-s[1],a=r*r+o*o;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(a,c*c)))}}return n.y0+(n.k||0)*a}var vl=(i,t)=>i*65536+t;function fh(){let i=new Map;return{map:i,add(t,e,n){let s=vl(Math.floor(t/4),Math.floor(e/4)),r=i.get(s);r?(r.list.push(n),n.y<r.minY&&(r.minY=n.y),n.y>r.maxY&&(r.maxY=n.y)):i.set(s,{list:[n],minY:n.y,maxY:n.y})},near(t,e,n,s){let r=Math.floor((t-n)/4),o=Math.floor((t+n)/4),a=Math.floor((e-n)/4),l=Math.floor((e+n)/4);for(let c=r;c<=o;c++)for(let u=a;u<=l;u++){let f=i.get(vl(c,u));if(f){let d=f.list;for(let h=0;h<d.length;h++)if(s(d[h]))return!0}}return!1}}}var Mg=i=>`${i.block}|${i.yaw.toFixed(2)}`;function dh(i){let t=fh(),e=new Map;for(let p=0;p<i.length;p++){let y=i[p];if(t.add(y.x,y.z,y),y.kind==="floor")continue;let _=Mg(y),R=e.get(_);R||e.set(_,R=new Map);let A=R.get(y.row);A||R.set(y.row,A={block:y.block,row:y.row,y:y.y,yaw:y.yaw,ax:Math.cos(y.yaw),az:-Math.sin(y.yaw),nx:Math.sin(y.yaw),nz:Math.cos(y.yaw),t0:1/0,t1:-1/0,v:0,n:0});let I=y.x*A.ax+y.z*A.az;I<A.t0&&(A.t0=I),I>A.t1&&(A.t1=I),A.v+=y.x*A.nx+y.z*A.nz,A.n++}let n=[],s=[];for(let[p,y]of e){let _=[...y.values()].sort((A,I)=>A.y-I.y),R={key:p,rows:_};_.forEach((A,I)=>{A.v/=A.n,A.i=I,A.part=R,A.link=[null,null],A.grounded=!1,s.push(A)}),n.push(R)}let r=new Map;for(let p of s){let y=`${p.yaw.toFixed(2)}|${p.y.toFixed(1)}`,_=r.get(y);_?_.push(p):r.set(y,[p])}for(let p of s)p.inside=r.get(`${p.yaw.toFixed(2)}|${p.y.toFixed(1)}`).some(y=>y.part!==p.part&&Math.abs(y.v-p.v)<.25&&y.t0<p.t0&&y.t1>p.t1);for(let p of n)p.inside=p.rows.every(y=>y.inside);let o=(p,y,_=0)=>[p.ax*y+p.nx*(p.v+_),p.az*y+p.nz*(p.v+_)];function a(p,y,_,R,A,I){let B=Math.cos(_),k=-Math.sin(_),L=Math.sin(_),X=Math.cos(_),H=Math.hypot(R,A)+.3,q=I-.4,vt=Math.floor((p-H)/4),et=Math.floor((p+H)/4),U=Math.floor((y-H)/4),P=Math.floor((y+H)/4),ht=t.map,xt=R+.25,$=A+.25,K=-1/0;for(let Z=vt;Z<=et;Z++)for(let Et=U;Et<=P;Et++){let ot=ht.get(vl(Z,Et));if(!ot||ot.minY>q||ot.maxY<=K)continue;let Bt=ot.list;for(let Jt=0;Jt<Bt.length;Jt++){let Vt=Bt[Jt];if(Vt.y>q||Vt.y<=K)continue;let Nt=Vt.x-p,le=Vt.z-y;Math.abs(Nt*B+le*k)<xt&&Math.abs(Nt*L+le*X)<$&&(K=Vt.y)}}return K}function l(p,y,_,R,A,I,B){let k=Math.cos(_),L=-Math.sin(_),X=Math.sin(_),H=Math.cos(_),q=Math.hypot(R,A)+.3,vt=Math.floor((p-q)/4),et=Math.floor((p+q)/4),U=Math.floor((y-q)/4),P=Math.floor((y+q)/4),ht=t.map,xt=R+.23,$=A+.2;for(let K=vt;K<=et;K++)for(let Z=U;Z<=P;Z++){let Et=ht.get(vl(K,Z));if(!Et||Et.maxY+2.1<=I||Et.minY>=B)continue;let ot=Et.list;for(let Bt=0;Bt<ot.length;Bt++){let Jt=ot[Bt];if(Jt.y+2.1<=I||Jt.y>=B)continue;let Vt=Jt.x-p,Nt=Jt.z-y;if(Math.abs(Vt*k+Nt*L)<xt&&Math.abs(Vt*X+Nt*H)<$)return!0}}return!1}let c=fh(),u=1/0;for(let p of s){p.y<u&&(u=p.y);let y=Math.max(1,Math.ceil((p.t1-p.t0)/2));for(let _=0;_<=y;_++){let[R,A]=o(p,p.t0+(p.t1-p.t0)*_/y);c.add(R,A,{x:R,z:A,y:p.y})}}function f(p,y,_,R,A){let I=A-.4;if(u>I)return!1;let B=Math.cos(_),k=-Math.sin(_),L=Math.sin(_),X=Math.cos(_),H=36,q=H/2,vt=p-L*q,et=y-X*q,U=Math.abs(B)*R+Math.abs(L)*q,P=Math.abs(k)*R+Math.abs(X)*q,ht=Math.floor((vt-U)/4),xt=Math.floor((vt+U)/4),$=Math.floor((et-P)/4),K=Math.floor((et+P)/4),Z=c.map;for(let Et=ht;Et<=xt;Et++)for(let ot=$;ot<=K;ot++){let Bt=Z.get(vl(Et,ot));if(!Bt||Bt.minY>I)continue;let Jt=Bt.list;for(let Vt=0;Vt<Jt.length;Vt++){let Nt=Jt[Vt];if(Nt.y>I)continue;let le=Nt.x-p,Ot=Nt.z-y,Xt=-(le*L+Ot*X);if(Xt>.3&&Xt<H&&Math.abs(le*B+Ot*k)<R)return!0}}return!1}let d=p=>p.part.rows[0].y>=9;function h(p,y,_,R,A,I,B,k,L=!0){if(L&&a(p,y,_,R,A,I)===-1/0&&!f(p,y,_,R+(k?2.5:0),I))return{grounded:!0,h:I+.05};let X=a(p-Math.sin(_)*3,y-Math.cos(_)*3,_,R,A+3,I);return{grounded:!1,h:Math.min(I+.05,X===-1/0?2.2:Math.max(.35,B+.08,Math.min(2.2,I-X-2.1)))}}let m=[fh(),fh()];for(let p of s)p.end=[o(p,p.t0),o(p,p.t1)],m[0].add(p.end[0][0],p.end[0][1],p),m[1].add(p.end[1][0],p.end[1][1],p);function x(p,y){let[_,R]=p.end[y],A=y?1:-1,I=null,B=1/0;return m[1-y].near(_,R,11,k=>{if(k.part===p.part||Math.abs(k.y-p.y)>.36||k.nx*p.nx+k.nz*p.nz<.45)return!1;let L=k.end[1-y][0]-_,X=k.end[1-y][1]-R,H=Math.hypot(L,X),q=A*(L*p.ax+X*p.az),vt=Math.abs(L*p.nx+X*p.nz);if(H>11||q<.25||vt>.5+q*.6||H>9&&k.nx*p.nx+k.nz*p.nz>.995)return!1;let et=H+Math.abs(k.y-p.y)*3;return et<B&&(B=et,I=k),!1}),I}let g=[],v=new Map;for(let p of s)v.set(p,x(p,0));for(let p of s){let y=x(p,1);if(!y||v.get(y)!==p)continue;let[_,R]=p.end[1],[A,I]=y.end[0],B=A-_,k=I-R,L=Math.hypot(B,k),X=Math.atan2(-k,B),H=Math.min(p.y,y.y),q={a:p,b:y,x:(_+A)/2,z:(R+I)/2,yaw:X,ax:Math.cos(X),az:-Math.sin(X),nx:Math.sin(X),nz:Math.cos(X),dist:L,y:H,grounded:!1,next:null,prev:null};L>.7&&l(q.x,q.z,X,L/2-.3,.2,H-.3,H-.01)||(p.link[1]=y.link[0]=q,g.push(q))}for(let p of g){let y=p.a.part.rows[p.a.i+1],_=p.b.part.rows[p.b.i+1],R=y&&y.link[1]||null;R&&R.b.part===p.b.part?(p.next=R,R.prev=p):_&&_.link[0]&&_.link[0].a.part===p.a.part&&(p.next=_.link[0],_.link[0].prev=p)}let b=(p,y)=>p.i===0&&p.y>y.y+.1;for(let p of s)p.open=[0,1].map(y=>{if(p.link[y])return!1;let[_,R]=p.end[y],A=y?1:-1;return!m.some(I=>I.near(_,R,2.2,B=>B.part!==p.part&&Math.abs(B.y-p.y)<=1.2&&!b(B,p)&&B.end.some(k=>{let L=k[0]-_,X=k[1]-R,H=A*(L*p.ax+X*p.az);return H>.3&&H<2.05&&Math.abs(L*p.nx+X*p.nz)<.65})))});function T(p,y){let[_,R]=p.end[y],A=y?1:-1,I=1/0;for(let X of m)X.near(_,R,2.6,H=>{if(H.part===p.part||Math.abs(H.y-p.y)>7||b(H,p))return!1;for(let q of H.end){let vt=q[0]-_,et=q[1]-R,U=A*(vt*p.ax+et*p.az);U>.2&&U<2.6&&Math.abs(vt*p.nx+et*p.nz)<.7&&U<I&&(I=U)}return!1});let B=I<2.6?Math.max(0,I/2+.12-.35):0;if(B<.05)return 0;let[k,L]=o(p,y?p.hi+B/2:p.lo-B/2);return l(k,L,p.yaw,B/2,.3,p.y-.35,p.y-.01)?0:B}let M=[],S=(p,y,_,R,A,I,B)=>{let k=.375+A,L=(.375-A)/2;M.push({x:y+p.nx*L,y:I-B.h/2,z:_+p.nz*L,yaw:p.yaw,w:R,h:B.h,d:k,grounded:B.grounded})};for(let p of s){let y=p.part.rows,_=y[p.i-1],R=y[p.i+1];p.lo=p.t0-.35,p.hi=p.t1+.35;let A=R?p.v-R.v:0,I=A>.575+.375-.03&&A<=1.35?A-.375+.03:.575;if(_&&_.v-p.v<1.35)for(let[H,q,vt]of[[0,p.t0,_.t0],[1,p.t1,_.t1]]){let et=H?vt-q:q-vt;if(et<.3||et>4)continue;let U=(q+vt)/2+(H?.4:-.4),[P,ht]=o(p,U);l(P,ht,p.yaw,Math.max(.05,et/2-.1),.4,p.y-.5,p.y-.01)||l(P,ht,p.yaw,et/2,.25,p.y-.01,p.y+.05)||(H?p.hi=vt+.35:p.lo=vt-.35)}p.link[0]||(p.lo-=T(p,0)),p.link[1]||(p.hi+=T(p,1));let B=p.hi-p.lo,[k,L]=o(p,(p.lo+p.hi)/2),X=h(k,L,p.yaw,B/2,.45,p.y,R?R.y-p.y:0,d(p));p.grounded=X.grounded,p.bottom=p.y-X.h,S(p,k,L,B,I,p.y,X)}for(let p of g){if(p.dist<.72){p.grounded=p.a.grounded&&p.b.grounded,p.bottom=Math.max(p.a.bottom,p.b.bottom);continue}let y=.575;p.next&&(y=Math.max(y,Math.min(9,-((p.next.x-p.x)*p.nx+(p.next.z-p.z)*p.nz)-.375+.06)));let _=p.dist-.2,R=(.375-y)/2,A=(.375+y)/2;for(;_>.3&&l(p.x+p.nx*R,p.z+p.nz*R,p.yaw,_/2,A-.2,p.y-.35,p.y-.01);)_-=.2;if(_<=.3)continue;let I=p.a.grounded&&p.b.grounded,B=h(p.x,p.z,p.yaw,_/2,.45,p.y,p.next?p.next.y-p.y:0,d(p.a),I);I||(B.h=Math.min(B.h,Math.max(.35,p.y-Math.max(p.a.bottom,p.b.bottom)))),p.grounded=B.grounded,p.bottom=p.y-B.h,S(p,p.x,p.z,_,y,p.y-.004,B)}return{rows:s,parts:n,links:g,treads:M,at:o,rowOf:new Map(s.map(p=>[`${p.part.key}|${p.row}`,p]))}}function bg(i){let t=new Map,e=[];for(let n of i){if(n.kind==="floor")continue;let s=`${Mg(n)}|${n.row}`,r=t.get(s);r?r.push(n):t.set(s,[n])}for(let n of t.values()){let s=n[0].yaw,r=Math.cos(s),o=-Math.sin(s),a=1/0,l=-1/0,c=0,u=0;for(let m of n){let x=m.x*r+m.z*o;a=Math.min(a,x),l=Math.max(l,x),c+=m.x,u+=m.z}let f=c/n.length,d=u/n.length,h=(a+l)/2-(f*r+d*o);e.push({x:f+r*h-Math.sin(s)*.1,y:n[0].y-2.2/2,z:d+o*h-Math.cos(s)*.1,yaw:s,w:l-a+.7,h:2.2,d:.95})}return e}var Bo=[0,23.5],ph=4,Nd=()=>{};function MS(i){let t=i.pts,e=t.length,n=i.step,s=[];for(let r=0;r<e;r++){let o=t[Math.max(0,r-1)],a=t[Math.min(e-1,r+1)],l=a[0]-o[0],c=a[1]-o[1],u=Math.hypot(l,c)||1;l/=u,c/=u;let f=-c,d=l;f*(Bo[0]-t[r][0])+d*(Bo[1]-t[r][1])<0&&(f=-f,d=-d),s.push([f,d])}return{len:i.len,pose(r,o){let a=Math.max(0,Math.min(i.len,r)),l=Math.min(e-1.000001,a/n),c=Math.floor(l),u=l-c,f=t[c],d=t[Math.min(e-1,c+1)],h=s[c],m=s[Math.min(e-1,c+1)],x=h[0]+(m[0]-h[0])*u,g=h[1]+(m[1]-h[1])*u,v=Math.hypot(x,g)||1;return x/=v,g/=v,{x:f[0]+(d[0]-f[0])*u+x*o,z:f[1]+(d[1]-f[1])*u+g*o,nx:x,nz:g,yaw:Math.atan2(x,g)}}}}var mh=[4.89,4.89,6.62,10.29,13.45,16.55,19.62,22.09,23.96,26.15,27.17,28.21,30.1,30.58,31.83,32.7,32.55,32.55,32.55,32.64,32.45,32.35,32.35,32.33,32.4,32.3,32.34,32.38,32.41,32.45,32.45,32.52,32.58,31.9,31.32,30.8,30.41,29.9,29.1,29.4,29.45,29.4,29.22,30.05,30.47,30.88,31.39,32.04,32.57,32.46,32.45,32.44,32.39,32.33,32.28,32.3,32.38,32.38,32.35,32.35,32.42,32.48,32.55,32.55,32.55,32.68,31.72,30.53,29.99,28.07,27.12,26.03,23.8,22,19.38,16.33,13.23,10.03,6.33,4.88];function zo(i){let t=Math.max(0,Math.min(mh.length-1.0001,i/4)),e=Math.floor(t),n=t-e;return mh[e]+(mh[e+1]-mh[e])*n}var bS=[[5.3,3.34],[6.46,3.34],[9,5.78],[12.46,8.83],[18.5,10.12],[25.5,11.44],[32.5,12.15]],SS=[[287.22,12.15],[294.5,11.39],[301,10.12],[307.24,8.83],[310.5,5.96],[313.24,3.34],[314.4,3.34]];function Sg(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let[n,s]=i[e],[r,o]=i[e+1];if(t<=r)return s+(t-n)/(r-n)*(o-s)}return i[i.length-1][1]}function wS(i){return i<32.5?Sg(bS,i):i>287.22?Sg(SS,i):12.05}var TS=[[76.17,90.5,6],[90.5,104.4,10],[104.4,116.7,13],[116.7,129.4,15],[129.4,141.8,17],[141.8,178.1,18],[178.1,190.4,17],[190.4,203.1,15],[203.1,215.4,13],[215.4,229.3,10],[229.3,243.78,6]];function AS(i){let t=6;for(let[e,n,s]of TS)if(i>=e&&i<=n){t=s;break}return-27.26+(18-t)*.87-.65}function ES(i){let t=Math.min(i-4.35,230.84-i);return t<12.8?5.8-t/12.8*3.8:t<22?2-(t-12.8)/9.2*2.2:-.25}function CS(i){let t=Math.min(i-37.95,197.57-i);return t<8.2?-8.2-t/8.2*4.6:-12.85}var wg=[24.62,28.51,31.61,33.88,37,42.78,45.32,47.84,53.84,56.34,62.03,65.48,67.92,70.87,75.22,77.37,242.29,244.42,248.83,251.78,254.21,257.59,263.35,265.86,271.84,274.4,276.94,282.68,285.85,288.11,291.93],RS=[53.35,60.45,67.55,74.65,81.75,88.85,95.95,103.05,110.15,117.25,124.35,131.45,138.55,145.65,152.75,159.85,166.95,174.05,181.15],PS=[53.6,61,68.1,75.7,82.2,89.4,96.6,103.4,110.7,117.2,123.7,131,138.1,145.4,152.4,159.4,165.9,173.3,180.9];function IS(i){let t={};for(let[U,P]of Object.entries(i.frames||{}))t[U]=MS(P);if(!t.IN2||!t.IN||!t.OUT||!t.OUTB||!t.C201||!t.C225)return null;let e=new tn;e.rotation.order="YXZ";let n=(U,P,ht,xt,$,K,Z,Et,ot=0)=>{e.position.set(P,ht,xt),e.rotation.set(ot,$,0),e.scale.set(K,Z,Et),e.updateMatrix(),U.push(e.matrix.clone())},s=[],r=[],o=[],a=[],l=[],c=[],u=[],f=[],d=[],h=[],m=[],x=[],g=[],v=[],b=[],T=(U,P,ht,xt,$)=>{let K=new $t($),Z=g.length/3;for(let Et of[U,P,ht,xt])g.push(Et[0],Et[1],Et[2]),v.push(K.r,K.g,K.b);b.push(Z,Z+1,Z+2,Z,Z+2,Z+3)};function M({frame:U,u0:P,u1:ht,vFrontFn:xt,vBackFn:$,yOfV:K,ground:Z,soffitThick:Et=.85,rearTopY:ot,step:Bt=2,topCol:Jt="#5a5e66",wallCol:Vt="#4a4e57",fasciaCol:Nt="#7d828c"}){let le=Math.max(2,Math.ceil((ht-P)/Bt)),Ot=[];for(let ue=0;ue<=le;ue++){let qt=P+(ht-P)*ue/le,me=xt(qt),Wt=$(qt);if(me<=Wt+.3){Ot.push(null);continue}let de=U.pose(qt,me),se=U.pose(qt,Wt),Se=K(me)-.16,j=K(Wt)-.16,we=Z?0:Se-Et,xe=Z?0:j-Et;Ot.push({u:qt,vf:me,vb:Wt,pf:de,pb:se,yf:Se,yb:j,yfBot:we,ybBot:xe,ft:[de.x,Se,de.z],fb:[de.x,we,de.z],bt:[se.x,j,se.z],bb:[se.x,xe,se.z],rt:[se.x,Math.max(j+1.2,ot||j+2.4),se.z]})}for(let ue=0;ue<Ot.length-1;ue++){let qt=Ot[ue],me=Ot[ue+1];!qt||!me||(T(qt.ft,me.ft,me.bt,qt.bt,Jt),Z||T(qt.bb,me.bb,me.fb,qt.fb,"#4e535d"),T(qt.fb,me.fb,me.ft,qt.ft,Z?Vt:Nt),T(me.bb,qt.bb,qt.rt,me.rt,Vt),Math.abs(me.vb-qt.vb)>.6&&T(qt.bb,me.bb,me.rt,qt.rt,Vt))}let Xt=Ot.find(Boolean),Kt=Ot.slice().reverse().find(Boolean);Xt&&(T(Xt.fb,Xt.ft,Xt.bt,Xt.bb,Vt),T(Xt.bb,Xt.bt,Xt.rt,[Xt.pb.x,Xt.ybBot,Xt.pb.z],Vt)),Kt&&T(Kt.bt,Kt.ft,Kt.fb,Kt.bb,Vt)}function S({frame:U,u0:P,u1:ht,vFrontFn:xt,yOfV:$,ledgeH:K=.62,topH:Z=1.14,bars:Et=4,step:ot=2.6,withLedge:Bt=!0,wallDown:Jt=!1}){let Vt=Math.max(1,Math.ceil((ht-P)/ot)),Nt=0;for(let le=0;le<Vt;le++){let Ot=P+(ht-P)*le/Vt,Xt=P+(ht-P)*(le+1)/Vt,Kt=xt(Ot),ue=xt(Xt),qt=U.pose(Ot,Kt),me=U.pose(Xt,ue),Wt=$(Kt),de=$(ue),se=me.x-qt.x,Se=me.z-qt.z,j=de-Wt,we=Math.hypot(se,Se);if(we<.05)continue;let xe=(qt.x+me.x)/2,re=(qt.z+me.z)/2,Gt=(Wt+de)/2,It=-Se/we,Ft=se/we;It*qt.nx+Ft*qt.nz<0&&(It=-It,Ft=-Ft);let jt=Math.atan2(It,Ft),N=we+.06,w=Math.hypot(we,j)+.05;if(Bt)if(Jt){let V=Gt+K;n(a,xe,V/2,re,jt,N,V,.28),n(o,xe,Gt+K+.04,re,jt,N,.08,.32)}else n(r,xe,Gt+K/2-.06,re,jt,N,K+.12,.22),n(o,xe,Gt+K+.03,re,jt,N,.06,.25);if(Et>0){let V=K+.11;for(let ct=0;ct<Et;ct++){let pt=Gt+V+ct*(Z-V)/Math.max(1,Et-1),Ct=ct===Et-1?.032:.016;n(u,xe,pt,re,jt,w,Ct,Ct)}}else Z>K+.05&&n(u,xe,Gt+Z,re,jt,w,.034,.034);if(Nt+=we,le===0||le===Vt-1||Nt>=1.8){Nt=0;let V=Math.max(.14,Z-K+.04);n(f,qt.x,Wt+K+V/2-.02,qt.z,jt,.038,V,.038)}}}let p=(U,P,ht,xt,$,K,Z,Et,ot=4.5)=>{let Bt=Math.max(1,Math.ceil(Math.abs(xt-ht)/ot));for(let Jt=0;Jt<Bt;Jt++){let Vt=ht+(xt-ht)*Jt/Bt,Nt=ht+(xt-ht)*(Jt+1)/Bt,le=P.pose(Vt,$),Ot=P.pose(Nt,$),Xt=P.pose((Vt+Nt)/2,$),Kt=Math.hypot(Ot.x-le.x,Ot.z-le.z)+.08;n(U,Xt.x,K,Xt.z,Xt.yaw,Kt,Z,Et)}},y=U=>.12+(Math.max(1,Math.min(38,38-(U-.35)/.855))-1)/37*(6.53-.12),_=U=>U>=79.8&&U<=128||U>=190.9&&U<=239.9?27.6:U>=128&&U<=140.6||U>=178.8&&U<=190.9?16.5:U>140.6&&U<178.8?28.4:zo(U);M({frame:t.IN2,u0:6.26,u1:79.8,vFrontFn:zo,vBackFn:()=>-.35,yOfV:y,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:y,ground:!0,rearTopY:10.65,step:2.5}),M({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:y,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,vBackFn:()=>-.35,yOfV:y,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:y,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:y,ground:!0,rearTopY:10.65,step:2.5}),M({frame:t.IN2,u0:239.9,u1:313.44,vFrontFn:zo,vBackFn:()=>-.35,yOfV:y,ground:!0,rearTopY:10.65,step:2});let R=U=>{let P=[[0,1.3],[4.37,1.42],[11.06,1.59],[22.09,2.39],[29.7,2.91],[55.13,6.55]];if(U<=0)return P[0][1];for(let ht=0;ht<P.length-1;ht++)if(U<=P[ht+1][0])return P[ht][1]+(U-P[ht][0])/(P[ht+1][0]-P[ht][0])*(P[ht+1][1]-P[ht][1]);return P[P.length-1][1]};for(let U of[1,-1]){let P=[[U*38,29.09],[U*54.91,4.67],[U*72.9,-13.3]],ht=[0,29.7033,55.1308];for(let xt=0;xt<2;xt++){let $=P[xt],K=P[xt+1],Z=ht[xt],Et=ht[xt+1],ot=10;for(let Bt=0;Bt<ot;Bt++){let Jt=Bt/ot,Vt=(Bt+1)/ot,Nt=(Jt+Vt)/2,le=$[0]+(K[0]-$[0])*Jt,Ot=$[1]+(K[1]-$[1])*Jt,Xt=$[0]+(K[0]-$[0])*Vt,Kt=$[1]+(K[1]-$[1])*Vt,ue=Z+(Et-Z)*Nt,qt=R(ue),me=Xt-le,Wt=Kt-Ot,de=Math.hypot(me,Wt)+.06,se=-Wt/de,Se=me/de;se*(Bo[0]-(le+Xt)/2)+Se*(Bo[1]-(Ot+Kt)/2)<0&&(se=-se,Se=-Se);let j=Math.atan2(se,Se),we=(le+Xt)/2,xe=(Ot+Kt)/2;n(a,we,qt/2,xe,j,de,qt,.34),n(o,we,qt+.04,xe,j,de,.08,.38),ue>=20&&(n(u,we,qt+.24,xe,j,de,.045,.045),Bt%2===0&&n(f,le,qt+.14,Ot,j,.036,.22,.036))}}}S({frame:t.IN2,u0:62.1,u1:79.8,vFrontFn:zo,yOfV:y,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),S({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,yOfV:y,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),S({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,yOfV:y,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),S({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,yOfV:y,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),S({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,yOfV:y,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),S({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,yOfV:y,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),S({frame:t.IN2,u0:239.9,u1:257.5,vFrontFn:zo,yOfV:y,ledgeH:.9,topH:1.08,bars:0,wallDown:!0});let A=U=>11.32+(Math.max(1,Math.min(19,19-(U- -4.005)/.845))-1)/18*(18.35-11.32),I=U=>wS(U)+.3;M({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:I,vBackFn:()=>-4.65,yOfV:A,ground:!1,soffitThick:.88,rearTopY:20.6,step:2.2}),S({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:I,yOfV:A,ledgeH:.56,topH:1.08,bars:4,step:2.8});let B=U=>15.62+(Math.max(12,Math.min(15,15-U/.845))-12)/3*(16.79-15.62);M({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:B,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),S({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,yOfV:B,ledgeH:.56,topH:1.08,bars:4,step:2}),M({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:B,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),S({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,yOfV:B,ledgeH:.56,topH:1.08,bars:4,step:2});let k=U=>20.64+(Math.max(1,Math.min(8,8-(U- -4.01)/.87))-1)/7*(24.14-20.64);for(let[U,P]of[[61.8,113.4],[206.1,257.6]])M({frame:t.IN,u0:U,u1:P,vFrontFn:()=>3.12,vBackFn:()=>-4.65,yOfV:k,ground:!1,soffitThick:.6,rearTopY:26.8,step:2.5}),S({frame:t.IN,u0:U,u1:P,vFrontFn:()=>3.12,yOfV:k,ledgeH:.56,topH:1.08,bars:4,step:2.8});let L=U=>26.84+(Math.max(1,Math.min(7,7-(U- -9.74)/.87))-1)/6*(30.32-26.84);M({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,vBackFn:()=>-10.5,yOfV:L,ground:!1,soffitThick:.85,rearTopY:32.8,step:2.5}),S({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,yOfV:L,ledgeH:.56,topH:1.08,bars:4,step:2.8});let X=U=>33.11+(Math.max(1,Math.min(18,18-(U- -27.26)/.87))-1)/17*(42.49-33.11);M({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,vBackFn:AS,yOfV:X,ground:!1,soffitThick:.9,rearTopY:48,step:2.4}),S({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,yOfV:X,ledgeH:.56,topH:1.08,bars:4,step:2.8});let H=U=>2.83+(Math.max(1,Math.min(14,14-(U-.26)/.87))-1)/13*(6.73-2.83);M({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,vBackFn:ES,yOfV:H,ground:!0,rearTopY:9.6,step:2.5}),S({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,yOfV:H,ledgeH:.9,topH:1.14,bars:0,step:3,wallDown:!0});let q=U=>9.5+(Math.max(1,Math.min(19,19-(U- -12.33)/.87))-1)/18*(18.77-9.5);M({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,vBackFn:CS,yOfV:q,ground:!1,soffitThick:.85,rearTopY:24.1,step:2.5}),S({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,yOfV:q,ledgeH:.5,topH:1.2,bars:4,step:3});let vt=[4.09,5.36,8.42,11.48,14.54,17.6,20.63];for(let U of[1,-1]){let P=U*72.39,ht=-19.12;n(s,P,10.325,ht,0,.32,20.65,.32);let xt=U>0?Math.PI*.25:-Math.PI*.25,$=P-U*.28,K=ht-.28,Z=P-U*.54,Et=ht-.54;n(s,Z,12.36,Et,xt,.06,16.54,.06);for(let ot of vt)n(s,$,ot,K,xt,.72,.08,.06);n(d,$,12.36,K,xt,.68,16.4,.02)}let et=null;for(let U=0;U<wg.length;U++){let P=wg[U],ht=zo(P)+.12,xt=t.IN2.pose(P,ht);if(n(l,xt.x,3.02,xt.z,xt.yaw,.075,5.15,.075),U%2===0&&n(l,xt.x+xt.nx*.2,5.15,xt.z+xt.nz*.2,xt.yaw,.22,.58,.2),et&&Math.abs(P-et.u)<12){let $=(xt.x+et.x)/2,K=(xt.z+et.z)/2,Z=Math.hypot(xt.x-et.x,xt.z-et.z),Et=Math.atan2(xt.nx+et.nx,xt.nz+et.nz);n(l,$,5.58,K,Et,Z,.03,.03),n(x,$,3.25,K,Et,Z,4.6,.02)}et={u:P,x:xt.x,z:xt.z,nx:xt.nx,nz:xt.nz}}for(let[U,P]of[[79.8,128],[190.9,239.9]])p(a,t.IN2,U,P,32,.78,1.56,.34,4),p(o,t.IN2,U,P,32,1.58,.08,.38,4),p(l,t.IN2,U,P,29.8,.32,.64,4.2,5);for(let U of[128.05,140.55,178.85,190.85])for(let ht=0;ht<6;ht++){let xt=ht/6,$=(ht+1)/6,K=32.2-(xt+$)/2*15.6,Z=1.48+(xt+$)/2*2.15,Et=t.IN2.pose(U,K);n(a,Et.x,Z/2,Et.z,Et.yaw,.3,Z,15.6/6+.08)}p(a,t.IN2,14,306,6.2,10.6,.28,12,5.5);for(let U=16;U<=304;U+=3.6){let P=t.IN2.pose(U,6.4);n(a,P.x,10.22,P.z,P.yaw,.46,.48,10.8)}for(let U=22;U<=298;U+=9.5){let P=t.IN2.pose(U,11.2);n(l,P.x,9.92,P.z,P.yaw,.5,.45,.95)}p(r,t.IN,113.4,206.1,-6.8,21.82,.34,7.1,5),p(r,t.IN,113.4,206.1,-6.8,26.42,.38,7.1,5),p(r,t.IN,113.4,206.1,-3.28,22.34,.68,.22,4.5),p(o,t.IN,113.4,206.1,-3.28,22.72,.08,.26,4.5),p(u,t.IN,113.4,206.1,-3.28,22.98,.05,.05,4.5),p(d,t.IN,113.4,206.1,-7.25,24.15,4.1,.08,4.5),p(l,t.IN,113.4,206.1,-10.3,24.15,4.3,.32,5.5),p(h,t.IN,115,204.5,-5.8,26.18,.12,.38,5);for(let U=0;U<=18;U++){let P=113.4+92.69999999999999*U/18,ht=t.IN.pose(P,-7.25);n(r,ht.x,24.15,ht.z,ht.yaw,.26,4.25,.42);let xt=t.IN.pose(P,-3.28);n(f,xt.x,22.84,xt.z,xt.yaw,.04,.28,.04)}p(r,t.OUT,22,212.5,-12.6,24.12,.72,9.6,6),p(l,t.OUT,38,197.5,-17.4,25.3,12.2,.45,7),p(d,t.OUT,38,197.5,-10,25.8,2.55,.08,6),p(r,t.OUT,37,191,-8.2,29.35,4.25,.65,6),p(o,t.OUT,37,191,-7.85,31.42,.24,.78,6);for(let U of RS){let P=t.OUT.pose(U,-15);n(r,P.x,21.75,P.z,P.yaw,.54,5.2,.54);let ht=t.OUT.pose(U,-12);n(h,ht.x,21.35,ht.z,ht.yaw,1.4,.14,.28)}for(let U of PS){let P=t.OUT.pose(U,-9.4);n(r,P.x,25.85,P.z,P.yaw,.42,2.85,.95)}for(let U of[1,-1]){let P=U*(50.2*Math.PI/180),ht=104.5,xt=Bo[0]+Math.sin(P)*ht,$=Bo[1]-Math.cos(P)*ht,K=Math.atan2(-Math.sin(P),Math.cos(P));n(r,xt,18.6,$,K,19.5,17.5,2.2),n(o,xt-Math.sin(P)*1.18,18.35,$+Math.cos(P)*1.18,K,20,.48,.55),n(o,xt-Math.sin(P)*1.18,23.85,$+Math.cos(P)*1.18,K,20,.48,.55),n(l,xt,31.1,$,K,14.2,7.5,1.4);for(let Z of[-1,1]){let Et=Math.cos(P)*(Z*8.4),ot=Math.sin(P)*(Z*8.4);n(r,xt+Et,31.1,$+ot,K,2.8,7.5,2.2)}}return n(l,-71.39,20.1,-46.25,Math.atan2(.917,.4),5.9,19.3,4.5),p(m,t.IN2,32.3,287,12.46,11.25,.96,.14,5),p(m,t.IN,62,110,3.22,20.68,.88,.14,5),p(m,t.IN,209.5,257.5,3.22,20.68,.88,.14,5),p(m,t.IN,116.3,203.4,-3.12,22.34,.58,.12,5),p(c,t.OUTB,6,230,12.15,1.61,3.22,.36,5),p(s,t.OUTB,6,230,12.15,3.31,.18,.4,5),p(l,t.OUTB,103,133,.1,8.9,4.4,.42,6),{bowl:{pos:g,col:v,idx:b},yellow:s,concrete:r,ledge:o,soffit:a,darkMetal:l,greenPad:c,rails:u,posts:f,glass:d,warmGlow:h,ribbon:m,netMesh:x}}function Tg(i,t,e,n){let s=0;for(let l=0;l<e.length;l++)s+=e[l][1].length;if(!s)return null;let r=new en(i,t,s),o=new $t,a=0;for(let l=0;l<e.length;l++){o.set(e[l][0]);let c=e[l][1];for(let u=0;u<c.length;u++)r.setMatrixAt(a,c[u]),r.setColorAt(a,o),a++}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.raycast=Nd,r.frustumCulled=!1,n!=null&&r.layers.set(n),r}function xl(i,t,e,n){if(!e.length)return null;let s=new en(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=Nd,s.frustumCulled=!1,n!=null&&s.layers.set(n),s}function Ag({scene:i,venue:t}){let e=IS(t);if(!e)return null;let n=new vn;n.setAttribute("position",new ke(e.bowl.pos,3)),n.setAttribute("color",new ke(e.bowl.col,3)),n.setIndex(e.bowl.idx),n.computeVertexNormals();let s=new ie(n,Fr(new _e({vertexColors:!0,roughness:.88,metalness:.02,envMapIntensity:.78,side:qe}),{strength:.08}));s.raycast=Nd,s.frustumCulled=!1,i.add(s);let r=new Re(1,1,1),o=new Re(1,1,1),a=o.attributes.position,l=new Float32Array(a.count*3);for(let f=0;f<a.count;f++){let d=a.getY(f)>0?1.1:.5;l[f*3]=l[f*3+1]=l[f*3+2]=d}o.setAttribute("color",new Wn(l,3));let c=Fr(new _e({vertexColors:!0,roughness:.84,metalness:.04,envMapIntensity:.82}),{strength:.12}),u=[Tg(o,c,[["#d4cec0",e.concrete],["#ebe7de",e.ledge],["#6d7178",e.soffit],["#32363e",e.darkMetal],["#24362b",e.greenPad]]),Tg(o,c,[["#a8adb8",e.rails],["#7e8490",e.posts]],ph),xl(r,new Rn({color:"#f2c21a",emissive:"#523e04",emissiveIntensity:.28}),e.yellow),xl(r,new Ce({color:"#5e1c26"}),e.ribbon),xl(r,new Ce({color:"#ffe3b8",transparent:!0,opacity:.65}),e.warmGlow,ph),xl(r,new _e({color:"#1c2a3d",roughness:.14,metalness:.18,transparent:!0,opacity:.54,depthWrite:!1,side:qe,envMapIntensity:1.1}),e.glass,ph),xl(r,new Ce({color:"#14181e",transparent:!0,opacity:.08,depthWrite:!1,side:qe}),e.netMesh,ph)];for(let f of u)f&&i.add(f);return[s,...u]}var ko=4,LS=()=>{},gh=[0,53.5],Fd=100,yl=122,Ud=Math.SQRT1_2;function DS(){let i=Fd*Ud,t=(i*i+i*i-yl*yl)/(2*(i-yl)),e=yl-t,n=gh[1]-(yl-e),s=[-i,gh[1]-i],r=[i,gh[1]-i],o=Math.atan2(s[1]-n,s[0]),a=Math.atan2(r[1]-n,r[0]);return{r:e,cx:0,cz:n,lf:s,rf:r,aL:o,aR:a}}var _l=new tn;function pi(i,t,e,n,s,r,o,a,l=0){_l.position.set(t,e,n),_l.rotation.set(l,s,0,"YXZ"),_l.scale.set(r,o,a),_l.updateMatrix(),i.push(_l.matrix.clone())}function NS(i){let[t,e]=i.dir,n=[e,-t];return n[0]*i.c[0]+n[1]*i.c[1]>=0?n:[-e,t]}function Ml(i,t,e){let n=[];for(let s of i.blocks||[]){if(!s.id||!s.id.startsWith(t)||e&&!e(s))continue;let r=s.parts&&s.parts[0];if(!r||!r.bands||!r.bands.length)continue;let o=r.bands[0],[a,l]=NS(r),c=o.d0||0,u=r.c[0]+a*c,f=r.c[1]+l*c,[d,h]=r.slots,m=(h-d+1)*(r.pitch||.55),x=Math.atan2(-a,-l);n.push({id:s.id,x:u,y:o.y0,z:f,nx:a,nz:l,w:m,yaw:x})}return n}function FS(i){let t={greenPad:[],yellow:[],poleWing:[],backscreen:[],fascia:[],suiteFrame:[],suiteGlass:[],suiteGlow:[],concrete:[],netPosts:[]},e=DS(),n=e.r+.55,s=44,r=e.aL+.035,a=e.aR-.035-r,l=Math.abs(a)*n/s+.14;for(let x=0;x<s;x++){let g=r+(x+.5)/s*a,v=e.cx+n*Math.cos(g),b=e.cz+n*Math.sin(g),T=-Math.cos(g),M=-Math.sin(g),S=Math.atan2(T,M);Math.abs(v)<12.2&&b<-64?(pi(t.backscreen,v-T*.45,4.3,b-M*.45,S,l,8.6,.55),pi(t.yellow,v,3.92,b,S,l,.14,.14)):(pi(t.greenPad,v,1.92,b,S,l,3.84,.36),pi(t.yellow,v,3.9,b,S,l,.14,.14))}for(let x of[-1,1]){let g=x*Fd*Ud,v=gh[1]-Fd*Ud;pi(t.yellow,g,10,v,0,.34,20,.34);let b=x>0?Math.PI*.25:-Math.PI*.25;pi(t.poleWing,g-x*.42,12,v+.42,b,1.05,15.6,.06)}let c=Ml(i,"C",x=>x.id==="C48")[0],u=Ml(i,"C",x=>x.id==="C50")[0];if(c&&u){let g=Math.hypot(c.x,c.z-38)+.45,v=Math.atan2(c.z-38,c.x)+.045,b=Math.atan2(u.z-38,u.x)-.045,T=16,M=(b-v)/T,S=Math.abs(M)*g+.16;for(let p=0;p<T;p++){let y=v+(p+.5)*M,_=g*Math.cos(y),R=38+g*Math.sin(y),A=-Math.cos(y),I=-Math.sin(y),B=Math.atan2(A,I);if(pi(t.fascia,_,13.85,R,B,S,.9,.42),pi(t.suiteFrame,_,17.3,R,B,S,.34,.58),pi(t.suiteGlass,_-A*.18,15.72,R-I*.18,B,S-.14,2.82,.12),pi(t.suiteGlow,_-A*.55,16.55,R-I*.55,B,S*.72,.42,.1),p>0){let k=v+p*M,L=g*Math.cos(k),X=38+g*Math.sin(k);pi(t.suiteFrame,L-A*.14,15.72,X-I*.14,B,.22,3,.32)}}}let f=Ml(i,"C");for(let x of f)pi(t.fascia,x.x,x.y-.48,x.z,x.yaw,x.w+.35,.86,.36);let d=Ml(i,"D");for(let x of d)pi(t.fascia,x.x,x.y-.31,x.z,x.yaw,x.w+.4,.6,.38);let h=Ml(i,"A");for(let x of h){let g=Number(x.id.slice(1)),v=-x.nx,b=-x.nz;(g>=15&&g<=22||g>=28&&g<=35)&&pi(t.concrete,x.x+v*1.45,.52,x.z+b*1.45,x.yaw,x.w+.15,1.04,2.2),(g>=7&&g<=21&&g%2===1||g>=29&&g<=43&&g%2===1)&&pi(t.netPosts,x.x+v*.35,x.y+2.4,x.z+b*.35,x.yaw,.07,5.2,.07)}let m=i.shell&&i.shell.plan;if(m&&m.r){let x=m.center?m.center[0]:0,g=m.center?m.center[1]:8.5,v=m.r-1,b=24;for(let T=0;T<b;T++){let M=T/b*Math.PI*2,S=x+v*Math.cos(M),p=g+v*Math.sin(M),y=Math.atan2(-Math.cos(M),-Math.sin(M));pi(t.concrete,S,27.5,p,y,.95,22,.95)}}return t}function US(i,t,e,n){if(!e||!e.length)return null;let s=new en(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=LS,n!=null&&s.layers.set(n),s}function Eg({scene:i,venue:t}){let e=FS(t),n=new Re(1,1,1),s=[[n,new _e({color:"#173c2a",roughness:.78,metalness:.02,envMapIntensity:.6}),e.greenPad,null],[n,new _e({color:"#151923",roughness:.9,metalness:.04,envMapIntensity:.5}),e.backscreen,null],[n,new Ce({color:"#f6cf33"}),e.yellow,null],[n,new Ce({color:"#f6cf33",transparent:!0,opacity:.34,side:qe,depthWrite:!1}),e.poleWing,ko],[n,new _e({color:"#8c93a0",roughness:.84,metalness:.04,envMapIntensity:.8}),e.fascia,null],[n,new _e({color:"#3b414d",roughness:.48,metalness:.48,envMapIntensity:.85}),e.suiteFrame,ko],[n,new _e({color:"#7aa4cc",roughness:.12,metalness:.15,transparent:!0,opacity:.28,depthWrite:!1,envMapIntensity:1.1}),e.suiteGlass,ko],[n,new Ce({color:"#f6cf94",transparent:!0,opacity:.42}),e.suiteGlow,ko],[n,new _e({color:"#525864",roughness:.86,metalness:.02,envMapIntensity:.8}),e.concrete,ko],[n,new _e({color:"#222730",roughness:.46,metalness:.55,envMapIntensity:.85}),e.netPosts,ko]];for(let[r,o,a,l]of s){let c=US(r,o,a,l);c&&i.add(c)}return e}var Ho=4,OS=()=>{},cr=Math.PI/180,Od=77.3,vh=43.75,bl=new tn;function xi(i,t,e,n,s,r,o,a,l=0){bl.position.set(t,e,n),bl.rotation.set(l,s,0,"YXZ"),bl.scale.set(r,o,a),bl.updateMatrix(),i.push(bl.matrix.clone())}function zS(){let t=-2*vh,e=vh*vh-Od*Od,n=(-t+Math.sqrt(t*t-8*e))/4,s=vh-n,r=Math.atan2(n,-s)/cr;return{x:n,z:s,degFromCF:r}}function BS(i){let t={bluePad:[],yellow:[],poleWing:[],backscreen:[],fascia:[],suiteFrame:[],suiteGlass:[],suiteGlow:[],concrete:[],netPosts:[]},e=zS(),n=Od-.15,s=48,r=e.degFromCF-2.2,a=r*2*cr*n/s+.14;for(let y=0;y<s;y++){let _=-r+(y+.5)/s*(r*2),R=_*cr,A=n*Math.sin(R),I=-n*Math.cos(R),B=-Math.sin(R),k=Math.cos(R),L=Math.atan2(B,k);Math.abs(_)<9.5?(xi(t.backscreen,A-B*.25,3.3,I-k*.25,L,a,6.6,.45),xi(t.yellow,A,4.02,I,L,a,.15,.15)):(xi(t.bluePad,A,1.98,I,L,a,3.96,.36),xi(t.yellow,A,4.03,I,L,a,.15,.15))}for(let y of[-1,1]){let _=y*e.x,R=e.z;xi(t.yellow,_,10,R,0,.34,20,.34);let A=y>0?Math.PI*.25:-Math.PI*.25;xi(t.poleWing,_-y*.42,12,R+.42,A,1.05,15.6,.06)}let l=i.shell&&i.shell.plan,c=l&&l.center?l.center[0]:0,u=l&&l.center?l.center[1]:-1,f=94.1,d=[{yBase:24.45,h:2.35},{yBase:27.05,h:2.35},{yBase:29.65,h:2.15}],h=44,x=224/h,g=x*cr*f+.12;for(let y=0;y<h;y++){let _=-112+(y+.5)*x,R=Math.abs(_);if(R<6.8||Math.abs(R-62)<8.5)continue;let A=_*cr,I=c+f*Math.sin(A),B=u+f*Math.cos(A),k=-Math.sin(A),L=-Math.cos(A),X=Math.atan2(k,L);for(let H of d)xi(t.fascia,I,H.yBase,B,X,g,.34,.52),xi(t.suiteGlass,I-k*.16,H.yBase+H.h*.52,B-L*.16,X,g-.14,H.h-.38,.1),xi(t.suiteGlow,I-k*.48,H.yBase+H.h*.74,B-L*.48,X,g*.68,.28,.08),xi(t.suiteFrame,I+Math.cos(A)*(g*.48)-k*.1,H.yBase+H.h*.52,B-Math.sin(A)*(g*.48)-L*.1,X,.18,H.h,.26);xi(t.suiteFrame,I,31.88,B,X,g,.26,.55)}let v=64,b=Math.PI*2*77.7/v+.12;for(let y=0;y<v;y++){let _=(y+.5)/v*Math.PI*2,R=77.7*Math.sin(_),A=-77.7*Math.cos(_),I=Math.atan2(-Math.sin(_),Math.cos(_));xi(t.fascia,R,14.12,A,I,b,.72,.36)}let T=36,M=72.5*cr,S=287.5*cr,p=(S-M)*63.85/T+.12;for(let y=0;y<T;y++){let _=M+(y+.5)/T*(S-M),R=63.85*Math.sin(_),A=-63.85*Math.cos(_),I=Math.atan2(-Math.sin(_),Math.cos(_));xi(t.fascia,R,3.12,A,I,p,.52,.34)}for(let[y,_]of[[84,162],[198,276]])for(let R=y;R<=_;R+=13){let A=R*cr,I=51.4*Math.sin(A),B=-51.4*Math.cos(A);xi(t.netPosts,I,2.75,B,0,.07,5.5,.07)}if(l&&l.r){let y=l.r-.9,_=24;for(let R=0;R<_;R++){let A=R/_*Math.PI*2,I=c+y*Math.cos(A),B=u+y*Math.sin(A),k=Math.atan2(-Math.cos(A),-Math.sin(A));xi(t.concrete,I,20.5,B,k,.9,23,.9)}}return t}function kS(i,t,e,n){if(!e||!e.length)return null;let s=new en(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=OS,n!=null&&s.layers.set(n),s}function Cg({scene:i,venue:t}){let e=BS(t),n=new Re(1,1,1),s=[[n,new _e({color:"#193668",roughness:.78,metalness:.02,envMapIntensity:.6}),e.bluePad,null],[n,new _e({color:"#141924",roughness:.9,metalness:.04,envMapIntensity:.5}),e.backscreen,null],[n,new Ce({color:"#f6cf33"}),e.yellow,null],[n,new Ce({color:"#f6cf33",transparent:!0,opacity:.34,side:qe,depthWrite:!1}),e.poleWing,Ho],[n,new _e({color:"#8e95a3",roughness:.84,metalness:.04,envMapIntensity:.8}),e.fascia,null],[n,new _e({color:"#3d4350",roughness:.48,metalness:.48,envMapIntensity:.85}),e.suiteFrame,Ho],[n,new _e({color:"#7aa8d6",roughness:.12,metalness:.15,transparent:!0,opacity:.28,depthWrite:!1,envMapIntensity:1.1}),e.suiteGlass,Ho],[n,new Ce({color:"#f7d49c",transparent:!0,opacity:.44}),e.suiteGlow,Ho],[n,new _e({color:"#525866",roughness:.86,metalness:.02,envMapIntensity:.8}),e.concrete,Ho],[n,new _e({color:"#222730",roughness:.46,metalness:.55,envMapIntensity:.85}),e.netPosts,Ho]];for(let[r,o,a,l]of s){let c=kS(r,o,a,l);c&&i.add(c)}return e}var xh=4,HS=()=>{},GS=new W(0,1,0),Sl=new tn;function ms(i,t,e,n,s,r,o,a,l=0){Sl.position.set(t,e,n),Sl.rotation.set(l,s,0,"YXZ"),Sl.scale.set(r,o,a),Sl.updateMatrix(),i.push(Sl.matrix.clone())}var zd=new W,Bd=new W,yh=new W,Rg=new W,Pg=new En,Ig=new W;function kd(i,t,e,n,s,r,o,a,l){zd.set(t,e,n),Bd.set(s,r,o),yh.subVectors(Bd,zd);let c=yh.length();c<1e-4||(yh.divideScalar(c),Rg.addVectors(zd,Bd).multiplyScalar(.5),Pg.setFromUnitVectors(GS,yh),Ig.set(a,c,l),i.push(new Ne().compose(Rg,Pg,Ig)))}function VS(i){let[t,e]=i.dir,n=[e,-t];return n[0]*i.c[0]+n[1]*i.c[1]>=0?n:[-e,t]}function WS(i){let t={vCols:[],clerestory:[],bandY:[],bandO:[],bandL:[],blackDrape:[],rigDark:[],rigGlow:[]},e=i.shell&&i.shell.plan,n=e&&e.r?e.r-1.4:64.6,s=24,r=Math.PI*2*n/s+.18;for(let h=0;h<s;h++){let m=h/s*Math.PI*2,x=Math.PI/s*.82,g=n*Math.cos(m),v=n*Math.sin(m),b=m-x,T=m+x;kd(t.vCols,g,11.2,v,n*Math.cos(b),21.6,n*Math.sin(b),.72,.85),kd(t.vCols,g,11.2,v,n*Math.cos(T),21.6,n*Math.sin(T),.72,.85),ms(t.vCols,g,5.6,v,Math.atan2(-Math.cos(m),-Math.sin(m)),1.05,11.2,.95);let M=(h+.5)/s*Math.PI*2,S=(n+.2)*Math.cos(M),p=(n+.2)*Math.sin(M),y=Math.atan2(-Math.cos(M),-Math.sin(M));ms(t.vCols,S,21.65,p,y,r,1.05,1.15);let _=(n+.7)*Math.cos(M),R=(n+.7)*Math.sin(M);ms(t.clerestory,_,19.95,R,y,r-.2,2.15,.14)}for(let h of i.blocks||[]){let m=h.parts&&h.parts[0];if(!m||!m.bands||!m.bands.length)continue;let x=m.bands[0],[g,v]=VS(m),b=x.d0||0,T=m.c[0]+g*b,M=m.c[1]+v*b,[S,p]=m.slots,y=(p-S+1)*(m.pitch||.52)+.25,_=Math.atan2(-g,-v),R=h.id.startsWith("Y")?t.bandY:h.id.startsWith("O")?t.bandO:t.bandL,A=x.y0-.28;ms(R,T-g*.22,A,M-v*.22,_,y,.26,.18)}let o=7,a=52,l=a/o;for(let h=0;h<o;h++){let m=-a/2+(h+.5)*l,x=h%2===0?0:.18;ms(t.blackDrape,m,9.75,-38.8+x,0,l+.08,19.5,.22)}let c=26.8,u=8.6,f=8,d=2*u*Math.tan(Math.PI/f)+.25;for(let h=0;h<f;h++){let m=(h+.5)/f*Math.PI*2,x=u*Math.cos(m),g=2+u*Math.sin(m),v=Math.atan2(-Math.cos(m),-Math.sin(m));ms(t.rigDark,x,c,g,v,d,.55,.55),ms(t.rigDark,x*.94,c-1.25,2+(g-2)*.94,v,1.45,1.35,.95,.22),ms(t.rigGlow,x,c-.32,g,v,.42,.08,.22);let b=h/f*Math.PI*2,T=u*Math.cos(b),M=2+u*Math.sin(b);kd(t.rigDark,T,c+.25,M,T,31.4,M,.06,.06)}return ms(t.rigDark,0,c,2,0,u*1.95,.38,.38),ms(t.rigDark,0,c,2,Math.PI/2,u*1.95,.38,.38),t}function XS(i,t,e,n){if(!e||!e.length)return null;let s=new en(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=HS,n!=null&&s.layers.set(n),s}function Lg({scene:i,venue:t}){let e=WS(t),n=new Re(1,1,1),s=[[n,new Rn({color:"#787f8c"}),e.vCols,xh],[n,new Ce({color:"#7fa7cc",transparent:!0,opacity:.22,depthWrite:!1}),e.clerestory,xh],[n,new Rn({color:"#c9a227"}),e.bandY,null],[n,new Rn({color:"#c86a2b"}),e.bandO,null],[n,new Rn({color:"#2f5f9e"}),e.bandL,null],[n,new Rn({color:"#101319"}),e.blackDrape,null],[n,new Rn({color:"#1f242e"}),e.rigDark,xh],[n,new Ce({color:"#d8e6f8",transparent:!0,opacity:.55}),e.rigGlow,xh]];for(let[r,o,a,l]of s){let c=XS(r,o,a,l);c&&i.add(c)}return e}var Ur=4,YS=()=>{},ur=84.39/2,wl=new tn;function yi(i,t,e,n,s,r,o,a,l=0){wl.position.set(t,e,n),wl.rotation.set(l,s,0,"YXZ"),wl.scale.set(r,o,a),wl.updateMatrix(),i.push(wl.matrix.clone())}function Hd(i,t,e){let n=[];for(let s=0;s<t;s++){let r=-ur+(s+.5)/t*(2*ur);n.push({x:-i,z:r,nx:1,nz:0,len:2*ur/t,straight:"E"})}for(let s=0;s<e;s++){let r=Math.PI-(s+.5)/e*Math.PI;n.push({x:i*Math.cos(r),z:ur+i*Math.sin(r),nx:-Math.cos(r),nz:-Math.sin(r),len:Math.PI*i/e,straight:null})}for(let s=0;s<t;s++){let r=ur-(s+.5)/t*(2*ur);n.push({x:i,z:r,nx:-1,nz:0,len:2*ur/t,straight:"W"})}for(let s=0;s<e;s++){let r=-((s+.5)/e)*Math.PI;n.push({x:i*Math.cos(r),z:-ur+i*Math.sin(r),nx:-Math.cos(r),nz:-Math.sin(r),len:Math.PI*i/e,straight:null})}return n}function qS(i){let t={boardFrame:[],boardFace:[],lightHousing:[],lightGlow:[],vipFrame:[],vipGlass:[],vipGlow:[],fascia:[],ribbon:[]};for(let l of[-1,1]){let c=l*139.2,u=l>0?Math.PI:0,f=22.53,d=8.96,h=29.6+d/2;yi(t.boardFrame,0,h,c,u,f+1.2,d+1.2,.9),yi(t.boardFace,0,h,c-l*.48,u,f,d,.12);for(let m of[-8.2,8.2])yi(t.boardFrame,m,28,c+l*.35,u,.9,3.6,.9),yi(t.boardFrame,m,40.3,c+l*.35,u,.65,3.4,.65)}let e=Hd(70.5,12,16);for(let l of e){let c=Math.atan2(l.nx,l.nz);yi(t.lightHousing,l.x,41.45,l.z,c,Math.min(4.6,l.len*.68),.55,.85,.42),yi(t.lightGlow,l.x+l.nx*.38,41.22,l.z+l.nz*.38,c,Math.min(4.2,l.len*.62),.28,.14,.42)}let n=16,s=76,r=s/n;for(let l=0;l<n;l++){let c=-s/2+(l+.5)*r,u=-Math.PI/2;yi(t.vipGlass,80.6,10.25,c,u,r-.12,2.35,.12),yi(t.vipFrame,80.5,9,c,u,r+.08,.24,.45),yi(t.vipFrame,80.5,11.52,c,u,r+.08,.26,.45),yi(t.vipFrame,80.45,10.25,-s/2+l*r,u,.18,2.6,.32),yi(t.vipGlow,81.05,10.95,c,u,r*.72,.28,.08),yi(t.vipFrame,79.1,11.74,c,u,r+.1,.18,2.4)}let o=Hd(69.1,14,18);for(let l of o){let c=Math.atan2(l.nx,l.nz);yi(t.fascia,l.x,11.68,l.z,c,l.len+.16,.76,.38),l.straight&&yi(t.ribbon,l.x+l.nx*.22,11.72,l.z+l.nz*.22,c,l.len+.1,.42,.08)}let a=Hd(51.6,12,16);for(let l of a){let c=Math.atan2(l.nx,l.nz);yi(t.fascia,l.x,.54,l.z,c,l.len+.14,1.08,.32)}return t}function KS(i,t,e,n){if(!e||!e.length)return null;let s=new en(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=YS,n!=null&&s.layers.set(n),s}function Dg({scene:i,venue:t}){let e=qS(t),n=new Re(1,1,1),s=[[n,new Rn({color:"#202530"}),e.boardFrame,Ur],[n,new Ce({color:"#1c3352"}),e.boardFace,Ur],[n,new Rn({color:"#242933"}),e.lightHousing,Ur],[n,new Ce({color:"#e8f3ff",transparent:!0,opacity:.85}),e.lightGlow,Ur],[n,new Rn({color:"#434956"}),e.vipFrame,Ur],[n,new Ce({color:"#7aa6d4",transparent:!0,opacity:.25,depthWrite:!1}),e.vipGlass,Ur],[n,new Ce({color:"#f6d49b",transparent:!0,opacity:.42}),e.vipGlow,Ur],[n,new Rn({color:"#8a919e"}),e.fascia,null],[n,new Ce({color:"#1c4a8a"}),e.ribbon,null]];for(let[r,o,a,l]of s){let c=KS(r,o,a,l);c&&i.add(c)}return e}var Un=4,ZS=()=>{},Tl=new tn;function Ae(i,t,e,n,s,r,o,a,l=0){Tl.position.set(t,e,n),Tl.rotation.set(l,s,0,"YXZ"),Tl.scale.set(r,o,a),Tl.updateMatrix(),i.push(Tl.matrix.clone())}function Gd(i,t,e,n){if(!e||!e.length)return null;let s=new en(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=ZS,n!=null&&s.layers.set(n),s}function $S(){let i={bezel:[],catwalk:[],ribbon:[],cedar:[],concrete:[],cornerWall:[],upperWall:[],vipFrame:[],vipGlass:[],vipGlow:[],lightGlow:[]},t=(r,o)=>23+98e-5*(r*r+o*o),e=Math.SQRT1_2;for(let r of[-1,1]){let o=r>0?-Math.PI/2:Math.PI/2;Ae(i.bezel,r*27.38,5.05,0,o,69.6,.56,.16),Ae(i.ribbon,r*27.28,5.05,0,o,69.2,.34,.06),Ae(i.bezel,r*41.28,14.96,0,o,76.6,.56,.16),Ae(i.ribbon,r*41.18,14.96,0,o,76.2,.34,.06),r>0&&(Ae(i.bezel,0,10.58,38.38,Math.PI,61,.56,.16),Ae(i.ribbon,0,10.58,38.28,Math.PI,60.6,.34,.06));let a=10,l=58,c=l/a;for(let u=0;u<a;u++){let f=-l/2+(u+.5)*c;Ae(i.vipGlass,r*40.95,13.65,f,o,c-.14,1.85,.1),Ae(i.vipFrame,r*40.85,12.68,f,o,c+.06,.2,.38),Ae(i.vipFrame,r*40.85,14.62,f,o,c+.06,.2,.38),Ae(i.vipFrame,r*40.82,13.65,-l/2+u*c,o,.16,2,.28),Ae(i.vipGlow,r*41.35,14.15,f,o,c*.68,.24,.08)}}for(let r of[-1,1])for(let o of[-1,1]){let a=Math.atan2(-r,-o),l=r*e,c=o*e,u=r*o<0,f=r*25.3,d=o*36.5;Ae(i.concrete,f+l*.4,5.2,d+c*.4,a,7.6,.72,1.4),Ae(i.cornerWall,f+l*1.4,2.45,d+c*1.4,a,7.4,4.9,1.2),Ae(i.bezel,f-l*.32,5.05,d-c*.32,a,7.4,.54,.14),Ae(i.ribbon,f-l*.39,5.05,d-c*.39,a,7.1,.32,.06),Ae(i.vipGlass,f-l*.2,6.02,d-c*.2,a,7.3,.96,.08),Ae(i.vipFrame,f-l*.2,6.52,d-c*.2,a,7.4,.08,.12),Ae(i.cornerWall,r*35,5.25,o*40.5,a,11.5,10.5,2.2);let h=r*37.9,m=o*42.6;if(Ae(i.concrete,h+l*2,15.18,m+c*2,a,12.6,.64,4.4),Ae(i.bezel,h-l*.3,14.96,m-c*.3,a,12.6,.56,.16),Ae(i.ribbon,h-l*.38,14.96,m-c*.38,a,12.2,.34,.06),Ae(i.vipGlass,h-l*.16,15.96,m-c*.16,a,12.4,.94,.08),Ae(i.vipFrame,h-l*.16,16.45,m-c*.16,a,12.5,.08,.12),Ae(i.cornerWall,h+l*3.8,12.75,m+c*3.8,a,11.4,4.5,1.4),u){let x=r*40.2,g=o*50;Ae(i.concrete,x+l*2.8,19.15,g+c*2.8,a,10.6,7.6,5.6),Ae(i.vipFrame,x-l*.08,19.8,g-c*.08,a,10.8,.28,.34),Ae(i.vipFrame,x-l*.08,22.85,g-c*.08,a,10.8,.34,.38),Ae(i.vipGlass,x-l*.06,21.15,g-c*.06,a,7.6,1.45,.12),Ae(i.vipFrame,x-l*.12,20.38,g-c*.12,a,7.8,.16,.22),Ae(i.vipFrame,x-l*.12,21.92,g-c*.12,a,7.8,.16,.22),Ae(i.vipGlow,x+l*.35,21.45,g+c*.35,a,6,.24,.08);let v=r*46.8,b=o*41.8;Ae(i.concrete,v+l*1.4,17.65,b+c*1.4,a,5.2,4.5,3.2)}else{let x=r*40.4,g=o*45.8;Ae(i.concrete,x+l*1.2,17.15,g+c*1.2,a,16,3.5,2.8),Ae(i.concrete,r*38.4,19.2,o*58.6,0,2.2,7.6,3.4)}}let n=21.8,s=1.3;for(let r of[-1,1]){let o=r>0?-Math.PI/2:Math.PI/2,a=r>0?Math.PI:0;for(let l=-42.2;l<=42.2;l+=s){let c=t(r*55.6,l)+.45;Ae(i.cedar,r*55.55,(n+c)/2,l,o,.26,c-n,.24)}Ae(i.upperWall,r*56.05,24.5,0,o,85.4,10.5,.55),Ae(i.upperWall,r*55.45,n-.16,0,o,85.6,.42,.38);for(let l=-37.2;l<=37.2;l+=s){let c=t(l,r*60.6)+.45;Ae(i.cedar,l,(n+c)/2,r*60.55,a,.26,c-n,.24)}Ae(i.upperWall,0,24.5,r*61.05,a,75.4,10.5,.55),Ae(i.upperWall,0,n-.16,r*60.45,a,75.6,.42,.38)}for(let r of[-1,1])for(let o of[-1,1]){let a=Math.atan2(-r,-o),l=r*e,c=o*e,u=r*46.6,f=o*51.6;Ae(i.upperWall,u+l*.55,22.8,f+c*.55,a,26.2,16.5,.65),Ae(i.upperWall,u-l*.12,n-.16,f-c*.12,a,26,.42,.38);let h=Math.floor(25.4/s);for(let m=0;m<=h;m++){let x=m/h,g=r*(55.6-18*x),v=o*(42.6+18*x),b=t(g,v)+.45;Ae(i.cedar,g,(n+b)/2,v,a,.26,b-n,.24)}}for(let r of[-15,15]){Ae(i.catwalk,r,22.95,2,0,1,.34,62);for(let o=-26;o<=30;o+=8)Ae(i.catwalk,r,22.6,o,0,1.35,.24,.72),Ae(i.lightGlow,r,22.45,o,0,1.1,.1,.46)}for(let r of[-22,26])Ae(i.catwalk,0,23,r,0,31,.32,.85);return i}function Ng({scene:i,ceilingGroup:t=null}){let e=$S(),n=new Re(1,1,1),s=t||i,r=Fr(new _e({color:"#5c6472",roughness:.84,metalness:.04,envMapIntensity:.8}),{scale:.34,seamY:2.4,strength:.13}),o=[[i,n,new _e({color:"#181b22",roughness:.46,metalness:.55,envMapIntensity:.85}),e.bezel,Un],[s,n,new _e({color:"#181b22",roughness:.46,metalness:.55,envMapIntensity:.85}),e.catwalk,Un],[i,n,new Ce({color:"#2563a8"}),e.ribbon,null],[s,n,new _e({color:"#846243",roughness:.76,metalness:0,envMapIntensity:.72}),e.cedar,Un],[i,n,r,e.concrete,Un],[i,n,new _e({color:"#242830",roughness:.9,metalness:.04,envMapIntensity:.58}),e.cornerWall,Un],[s,n,new _e({color:"#242830",roughness:.9,metalness:.04,envMapIntensity:.58}),e.upperWall,Un],[i,n,new _e({color:"#3b414e",roughness:.48,metalness:.48,envMapIntensity:.85}),e.vipFrame,Un],[i,n,new _e({color:"#7aa6d4",roughness:.12,metalness:.15,transparent:!0,opacity:.28,depthWrite:!1,envMapIntensity:1.1}),e.vipGlass,Un],[i,n,new Ce({color:"#f6d49b",transparent:!0,opacity:.42}),e.vipGlow,Un],[s,n,new Ce({color:"#eef6ff",transparent:!0,opacity:.82}),e.lightGlow,Un]];for(let[a,l,c,u,f]of o){let d=Gd(l,c,u,f);d&&a.add(d)}return e}function JS(){let i={catwalk:[],lightGlow:[],concrete:[],boardFrame:[],boardFace:[],vipGlass:[],vipGlow:[]},t=[{r:7.2,y:25.35,n:16,w:.45,h:.35,glow:!0,glowOp:"oculus"},{r:18.5,y:23.65,n:24,w:.85,h:.42,glow:!0,glowOp:"lamp"},{r:33.5,y:21.35,n:32,w:.85,h:.42,glow:!0,glowOp:"lamp"}];for(let n of t){let s=Math.PI*2*n.r/n.n+.12;for(let r=0;r<n.n;r++){let o=(r+.5)/n.n*Math.PI*2,a=n.r*Math.cos(o),l=n.r*Math.sin(o),c=Math.atan2(-Math.cos(o),-Math.sin(o));Ae(i.catwalk,a,n.y,l,c,s,n.h,n.w),(n.glowOp==="oculus"||r%2===0)&&Ae(i.lightGlow,a,n.y-n.h*.62,l,c,s*.68,.12,.36)}}let e=24;for(let n=0;n<e;n++){let s=n/e*Math.PI*2,r=52.1*Math.cos(s),o=52.1*Math.sin(s),a=Math.atan2(-Math.cos(s),-Math.sin(s));Ae(i.concrete,r,13.5,o,a,.85,11.4,.95)}for(let n of[-1,1]){let s=n>0?Math.PI:0;Ae(i.boardFrame,0,14.5,n*50.4,s,12.8,4.4,.65),Ae(i.boardFace,0,14.5,n*50.04,s,12,3.8,.1)}for(let n of[-14.5,-10,10,14.5])Ae(i.vipGlass,n,10.2,50.3,Math.PI,4.1,2,.1),Ae(i.boardFrame,n,9.15,50.25,Math.PI,4.4,.22,.36),Ae(i.boardFrame,n,11.25,50.25,Math.PI,4.4,.22,.36),Ae(i.vipGlow,n,10.65,50.7,Math.PI,3,.24,.08);return i}function Fg({scene:i,ceilingGroup:t=null}){let e=JS(),n=new Re(1,1,1),s=t||i,r=[[s,n,new _e({color:"#2b303a",roughness:.44,metalness:.58,envMapIntensity:.88}),e.catwalk,Un],[s,n,new Ce({color:"#e6f2ff",transparent:!0,opacity:.78}),e.lightGlow,Un],[i,n,new _e({color:"#6a717e",roughness:.86,metalness:.02,envMapIntensity:.8}),e.concrete,Un],[i,n,new _e({color:"#232833",roughness:.46,metalness:.52,envMapIntensity:.85}),e.boardFrame,Un],[i,n,new Ce({color:"#1c3352"}),e.boardFace,Un],[i,n,new _e({color:"#7aa6d4",roughness:.12,metalness:.15,transparent:!0,opacity:.28,depthWrite:!1,envMapIntensity:1.1}),e.vipGlass,Un],[i,n,new Ce({color:"#f6d49b",transparent:!0,opacity:.42}),e.vipGlow,Un]];for(let[o,a,l,c,u]of r){let f=Gd(a,l,c,u);f&&o.add(f)}return e}function jS(){let i={steel:[],lightGlow:[],cedar:[],doorDark:[],doorGlow:[],blackDrape:[]};for(let r of[-36,-18,0,18,36])Ae(i.lightGlow,r,19.82,34,0,.36,.12,130);for(let r of[-1,1])for(let o=-87.5;o<=87.5;o+=17.5)Ae(i.steel,r*47.58,10,o,0,.48,20,1.05);for(let r of[-35,0,35])Ae(i.steel,0,13.02,r,0,95.4,.42,.55);let t=[-55,-17,18,55,92];for(let r of t){let o=-Math.PI/2;Ae(i.doorDark,47.62,1.35,r,o,5.2,2.7,.24),Ae(i.cedar,47.42,3.05,r,o,6.4,.72,.36),Ae(i.cedar,47.42,1.35,r-2.9,o,.56,2.7,.36),Ae(i.cedar,47.42,1.35,r+2.9,o,.56,2.7,.36),Ae(i.doorGlow,47.38,2.76,r,o,4.6,.12,.12)}let e=9,n=92,s=n/e;for(let r=0;r<e;r++){let o=-n/2+(r+.5)*s;Ae(i.blackDrape,o,6.5,-31.5+(r%2===0?0:.18),0,s+.08,13,.22)}return i}function Ug({scene:i,ceilingGroup:t=null}){let e=jS(),n=new Re(1,1,1),s=t||i,r=[[i,n,new _e({color:"#3a404c",roughness:.44,metalness:.62,envMapIntensity:.88}),e.steel,Un],[s,n,new Ce({color:"#ebf4ff",transparent:!0,opacity:.72}),e.lightGlow,Un],[i,n,new _e({color:"#9c744c",roughness:.76,metalness:0,envMapIntensity:.7}),e.cedar,Un],[i,n,new Ce({color:"#0b0d12"}),e.doorDark,Un],[i,n,new Ce({color:"#f6d79c",transparent:!0,opacity:.65}),e.doorGlow,Un],[i,n,new _e({color:"#11141b",roughness:.94,metalness:0,envMapIntensity:.4}),e.blackDrape,null]];for(let[o,a,l,c,u]of r){let f=Gd(a,l,c,u);f&&o.add(f)}return e}var Og=()=>{};function Al(i,t,e,n=0){if(!e.length)return null;let s=new en(i,t,e.length);s.raycast=Og;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function Vd(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new en(i,t,s);r.raycast=Og;let o=new $t,a=0;for(let[l,c]of e){o.set(l);for(let u of c)r.setMatrixAt(a,u),r.setColorAt(a++,o)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function QS(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var tw=[1.15,1.55],zs=1440;function ew({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(x,g,v,b,T,M)=>M;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),o=[],a=t.cage;a&&o.push([a.at[0],a.at[1]+1.5,n(a.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(x=>x.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];o.push([c[0],c[1],n(c[2])]);let u=r.size?e.filter(x=>!r.has(x.block)):e,f=u.length,d=Math.PI*2,h=x=>Math.min(zs-1,Math.floor((x+Math.PI)/d*zs)),m=o.map(([x,g,v])=>{let b=new Uint16Array(f),T=new Uint32Array(zs+1),M=new Uint32Array(f);for(let p=0;p<f;p++)T[(b[p]=h(Math.atan2(u[p].x-x,u[p].z-v)))+1]++;for(let p=0;p<zs;p++)T[p+1]+=T[p];let S=T.slice();for(let p=0;p<f;p++)M[S[b[p]]++]=p;return{x,y:g,z:v,start:T,order:M}});return(x,g,v,b,T,M,S,p=1.2)=>{let y=Math.cos(v),_=-Math.sin(v),R=Math.sin(v),A=Math.cos(v),I=S-p,B=b+.02,k=T+.02,L=M;for(let X of m){let H=(X.x-x)*y+(X.z-g)*_,q=(X.x-x)*R+(X.z-g)*A,vt=Math.atan2(x-X.x,g-X.z),et=0,U=0;for(let xt of[-B,B])for(let $ of[-k,k]){let K=Math.atan2(x+y*xt+R*$-X.x,g+_*xt+A*$-X.z)-vt;K>Math.PI?K-=d:K<-Math.PI&&(K+=d),K<et&&(et=K),K>U&&(U=K)}let P=Math.floor((vt+et+Math.PI)/d*zs),ht=Math.floor((vt+U+Math.PI)/d*zs);for(let xt=P;xt<=ht;xt++){let $=(xt%zs+zs)%zs;for(let K=X.start[$];K<X.start[$+1];K++){let Z=u[X.order[K]],Et=(Z.x-x)*y+(Z.z-g)*_-H,ot=(Z.x-x)*R+(Z.z-g)*A-q,Bt=0,Jt=1;if(Math.abs(Et)>1e-9){let Vt=(-B-H)/Et,Nt=(B-H)/Et;Bt=Math.max(Bt,Math.min(Vt,Nt)),Jt=Math.min(Jt,Math.max(Vt,Nt))}else if(Math.abs(H)>B)continue;if(Math.abs(ot)>1e-9){let Vt=(-k-q)/ot,Nt=(k-q)/ot;Bt=Math.max(Bt,Math.min(Vt,Nt)),Jt=Math.min(Jt,Math.max(Vt,Nt))}else if(Math.abs(q)>k)continue;if(!(Bt>Jt))for(let Vt of tw){let Nt=Z.y+Vt-X.y,le=X.y+Nt*Bt,Ot=X.y+Nt*Jt;if(!(Math.min(le,Ot)>S)){for(;Math.max(le,Ot)>=L;)if(L+=.5,L>I)return null}}}}}return L}}function nw({venue:i,prod:t,seats:e,zStage:n,big:s,bowl:r=null}){let a=(D,z)=>D*65536+z,l=new Map,c=new Map,u=0,f=1/0,d=1/0,h=-1/0,m=!1,x=new Set,g=new Set;for(let D=0;D<e.length;D++){let z=e[D],Y=a(Math.floor(z.x/2),Math.floor(z.z/2)),F=l.get(Y);if(F||(F=[],l.set(Y,F)),F.push(z),z.kind==="floor"){m=!0,z.z<d&&(d=z.z),z.z>h&&(h=z.z),x.add(Math.round(z.x*10)/10),g.add(Math.round(z.z*10)/10);continue}z.y>u&&(u=z.y),z.y<f&&(f=z.y);let lt=`${z.block}|${z.yaw.toFixed(2)}`,nt=c.get(lt);nt||(nt=new Map,c.set(lt,nt));let mt=nt.get(z.row);if(!mt){let ft=z.yaw,Q=Math.cos(ft),_t=-Math.sin(ft);mt={rowNum:z.row,y:z.y,yaw:ft,ax:Q,az:_t,nx:Math.sin(ft),nz:Math.cos(ft),ts:[],sx:0,sz:0,n:0},nt.set(z.row,mt)}let Ut=z.x*mt.ax+z.z*mt.az;mt.ts.push(Ut),mt.sx+=z.x,mt.sz+=z.z,mt.n++}function v(D,z,Y,F,lt,nt,mt){let Ut=Math.cos(Y),ft=-Math.sin(Y),Q=Math.sin(Y),_t=Math.cos(Y),st=Math.hypot(F,lt)+.35,ut=Math.floor((D-st)/2),at=Math.floor((D+st)/2),tt=Math.floor((z-st)/2),rt=Math.floor((z+st)/2);for(let St=ut;St<=at;St++)for(let yt=tt;yt<=rt;yt++){let Zt=l.get(a(St,yt));if(Zt)for(let Yt=0;Yt<Zt.length;Yt++){let Qt=Zt[Yt];if(Qt.y+2.1<=nt||Qt.y>=mt)continue;let ee=Qt.x-D,te=Qt.z-z,ae=ee*Ut+te*ft,ce=ee*Q+te*_t;if(Math.abs(ae)<F+.23&&Math.abs(ce)<lt+.22)return!1}}return!0}let b=ew({venue:i,prod:t,seats:e,zStage:n});function T(D){let z=D.px+D.ax*(D.t1-D.mid+.23),Y=D.pz+D.az*(D.t1-D.mid+.23),F=z+D.ax*.6,lt=Y+D.az*.6,nt=Math.floor((F-1.6)/2),mt=Math.floor((F+1.6)/2),Ut=Math.floor((lt-1.6)/2),ft=Math.floor((lt+1.6)/2),Q=.85;for(let _t=nt;_t<=mt;_t++)for(let st=Ut;st<=ft;st++){let ut=l.get(a(_t,st));if(ut)for(let at=0;at<ut.length;at++){let tt=ut[at];if(Math.abs(tt.y-D.y)>.8)continue;let rt=tt.x-z,St=tt.z-Y,yt=rt*D.ax+St*D.az,Zt=rt*D.nx+St*D.nz;if(yt>.05&&Math.abs(Zt)<.65){let Yt=yt-.23;Yt<Q&&(Q=Yt)}}}return{eX:z,eZ:Y,gap:Math.max(0,Q)}}let M=[];for(let D of c.values()){let z=[];for(let Y of D.values()){Y.ts.sort((Q,_t)=>Q-_t);let F=Y.ts[0],lt=Y.ts[Y.ts.length-1],nt=Y.sx/Y.n,mt=Y.sz/Y.n,Ut=nt*Y.ax+mt*Y.az,ft=(F+lt)/2;z.push({rowNum:Y.rowNum,y:Y.y,yaw:Y.yaw,ax:Y.ax,az:Y.az,nx:Y.nx,nz:Y.nz,ts:Y.ts,t0:F,t1:lt,tc:Ut,mid:ft,width:lt-F,px:nt+Y.ax*(ft-Ut),pz:mt+Y.az*(ft-Ut)})}if(z.sort((Y,F)=>Y.y-F.y),z.length){let Y=1/0,F=-1/0;for(let lt of z)lt.t0<Y&&(Y=lt.t0),lt.t1>F&&(F=lt.t1);M.push({rows:z,partT0:Y,partT1:F,partMid:(Y+F)/2,partW:F-Y})}}let S=new tn;S.rotation.order="YXZ";let p=(D,z,Y,F,lt,nt,mt,Ut,ft=0)=>{S.position.set(z,Y,F),S.rotation.set(ft,lt,0),S.scale.set(nt,mt,Ut),S.updateMatrix(),D.push(S.matrix.clone())},y=[],_=[],R=[],A=[],I=[],B=[],k=[],L=[],X=[],H=[],q=[],vt=[],et=[],U=[],P=[],ht=[],xt=[],$=[],K=[],Z=[],Et=[],ot=[],Bt=[],Jt=[],Vt=[],Nt=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},le=Nt.roof||{y0:25,k:0},Ot=(D,z)=>Oo(i,D,z),Xt=!!le.open,Kt=le.y0?le.y0-3:u+14,ue=Math.min(Kt,u+13),qt=u<8?0:u*.65,me=0,Wt=Nt.canopy||{depth:28,outerY:ue,innerY:ue},de=2.2,se=D=>{let z=D.rows[D.rows.length-1];return!M.some(Y=>{let F=Y.rows[Y.rows.length-1];if(F.y<=z.y||F.nx*z.nx+F.nz*z.nz<.9)return!1;let lt=F.px-z.px,nt=F.pz-z.pz,mt=-(lt*z.nx+nt*z.nz),Ut=Math.abs(lt*z.ax+nt*z.az);return mt>1&&mt<40&&Ut<D.partW/2})},Se=[],j=i.railStyle==="bars4",we=i.id==="taipei-dome"&&!!i.frames;!we&&!r&&(r=dh(e));function xe(D,z,Y,F,lt,nt,mt){if(j){if(mt>=8){if(nt<.4||!v(D,z,Y,nt/2-.02,.12,mt,mt+.72))return;p(_,D,mt+.085,z,Y,nt,.17,.2);for(let _t=0;_t<4;_t++){let st=mt+.25+_t*.44/3;p(A,D,st,z,Y,nt,_t===3?.048:.026,_t===3?.048:.026)}let Q=Math.max(2,Math.round(nt/1.8)+1);for(let _t=0;_t<Q;_t++){let st=-nt/2+.08+(nt-.16)*_t/Math.max(1,Q-1);p(I,D+F*st,mt+.43,z+lt*st,Y,.04,.54,.04)}return}if(nt<.4||!v(D,z,Y,nt/2-.02,.12,mt,mt+.65))return;p(y,D,mt+.225,z,Y,nt,.45,.24),p(A,D,mt+.58,z,Y,nt,.045,.045);let ft=Math.max(2,Math.round(nt/2.2)+1);for(let Q=0;Q<ft;Q++){let _t=-nt/2+.08+(nt-.16)*Q/Math.max(1,ft-1);p(I,D+F*_t,mt+.515,z+lt*_t,Y,.036,.14,.036)}return}if(nt<.4||!v(D,z,Y,nt/2-.02,.12,mt,mt+.55))return;p(R,D,mt+.23,z,Y,nt,.46,.03),p(A,D,mt+.47,z,Y,nt,.05,.05);let Ut=Math.max(2,Math.round(nt/2.2)+1);for(let ft=0;ft<Ut;ft++){let Q=-nt/2+.08+(nt-.16)*ft/Math.max(1,Ut-1);p(I,D+F*Q,mt+.235,z+lt*Q,Y,.045,.47,.045)}}function re(D,z,Y,F,lt,nt,mt,Ut=!0){return we?lt<.34||!v(D,Y,F.yaw,lt/2,.44,z-nt-.1,z+.35)?!1:(p(q,D+F.nx*.2,z-nt*.55,Y+F.nz*.2,F.yaw,lt,.22,.44),p(q,D-F.nx*.2,z-nt*.12,Y-F.nz*.2,F.yaw,lt,.22,.44),mt&&(p(vt,D+F.nx*.41,z-nt*.44,Y+F.nz*.41,F.yaw,lt-.06,.03,.04),p(vt,D+F.nx*.01,z-nt*.01,Y+F.nz*.01,F.yaw,lt-.06,.03,.04)),!0):lt<.34||!v(D,Y,F.yaw,lt/2,.38,z-nt-.1,z+.35)?!1:(Ut&&(Ut=v(D+F.nx*.55,Y+F.nz*.55,F.yaw,lt/2,.18,z-nt-.1,z)),p(q,D,z-.045,Y,F.yaw,lt,.12,.77),Ut&&p(q,D+F.nx*.55,z-nt*.75-.03,Y+F.nz*.55,F.yaw,lt,nt*.5+.06,.36),mt&&(p(vt,D+F.nx*.37,z+.005,Y+F.nz*.37,F.yaw,lt-.06,.03,.04),Ut&&p(vt,D+F.nx*.72,z-nt*.5-.01,Y+F.nz*.72,F.yaw,lt-.06,.03,.04)),!0)}let Gt=(D,z,Y)=>({x:D.px+D.ax*(Y-D.mid),z:D.pz+D.az*(Y-D.mid)}),It=(D,z,Y,F,lt,nt)=>{let mt=[0];for(let Ut=.5;Ut<=nt-1.2;Ut+=.5)mt.push(Ut);for(let Ut of mt)if(v(D,z,Y,F,lt,Ut+.08,nt))return Ut;return null},Ft=i.floor||{w:54,d:76},jt=!we&&!Xt&&f>=5&&f<=7?Ft.w/2+Ft.d/2-(Ft.chamfer||0):null,N=[];for(let D=0;D<=4;D++)for(let z=0;z<=4;z++)N.push([D*.25,z*.25]);N.sort((D,z)=>D[0]+D[1]-z[0]-z[1]||Math.max(...D)-Math.max(...z));function w(D,z,Y,F,lt){for(let[nt,mt]of N){let Ut=F-nt-mt;if(Ut<.4)continue;let ft=(nt-mt)/2,Q=z+D.ax*ft,_t=Y+D.az*ft;if(lt(Q,_t,Ut))return{x:Q,z:_t,w:Ut}}return null}function V(D,z,Y,F,lt,nt,mt=0,Ut=0,ft=0){let _t=w(D,z,Y,F,(Zt,Yt,Qt)=>v(Zt+D.nx*.5,Yt+D.nz*.5,D.yaw,Qt/2-.02,.14,lt-.2,lt+1));if(!_t)return null;let{x:st,z:ut,w:at}=_t,tt=st+D.nx*.5,rt=ut+D.nz*.5,St=at/2,yt=null;if(lt<=6.5&&v(tt,rt,D.yaw,St-.02,.2,.2,lt-.1))p(y,tt,(lt+.44)/2,rt,D.yaw,at,lt+.44,.28),v(tt,rt,D.yaw,St-.02,.18,lt+.1,lt+.55)&&p(_,tt,lt+.29,rt,D.yaw,at,.32,.34);else{let Zt=tt-D.nx*1.25,Yt=rt-D.nz*1.25,Qt=(te,ae)=>v(tt,rt,D.yaw,St-.02,.14,ae,lt+1)&&v(Zt,Yt,D.yaw,St-.02,1.35,ae,lt+.45)?te:0,ee=lt>6.5&&Qt(2.2,lt-1.75)||lt>4&&Qt(1.5,lt-1.05)||.65;if(p(_,tt,lt+.45-ee/2,rt,D.yaw,at,ee,.24),lt>=4&&Ut!==null&&ft!==null){let te=nt?.26:.14,ae=st+D.nx*te,ce=ut+D.nz*te,fe=lt-.35;yt=It(ae,ce,D.yaw,St-.05+mt,.24,fe),yt!==null&&(yt=Math.max(yt,Ut,ft)),yt!==null&&(yt=b(ae,ce,D.yaw,St,.22,yt,fe)),yt!==null&&fe-yt>=1.2?p(B,ae,yt+(fe-yt)/2,ce,D.yaw,at,fe-yt,.44):yt=null}}return xe(tt,rt,D.yaw,D.ax,D.az,at,lt+.45),Se.push({x:tt,z:rt,nx:D.nx,nz:D.nz,hw:St}),yt}function ct(D,z,Y,F,lt,nt,mt,Ut){for(let ft=nt;ft-lt>=.2;ft-=Math.max(.3,(nt-lt)*.25)){let Q=(lt+ft)/2,_t=(ft-lt)/2,st=mt-Ut,ut=w(D,z-D.nx*Q,Y-D.nz*Q,F,(at,tt,rt)=>v(at,tt,D.yaw,rt/2-.06,Math.max(.05,_t-.12),st+.05,mt+.25));if(ut)return b(ut.x,ut.z,D.yaw,ut.w/2,_t,st,mt,0)!==st?!1:(p(X,ut.x,mt-Ut/2,ut.z,D.yaw,ut.w,Ut,_t*2),!0)}return!1}function pt(D,z,Y,F,lt){let nt=1/0,mt=0,Ut=9,ft=Math.hypot(F/2,Ut/2),Q=z-D.nx*Ut/2,_t=Y-D.nz*Ut/2;for(let st=Math.floor((Q-ft)/2);st<=Math.floor((Q+ft)/2);st++)for(let ut=Math.floor((_t-ft)/2);ut<=Math.floor((_t+ft)/2);ut++){let at=l.get(a(st,ut));if(at)for(let tt=0;tt<at.length;tt++){let rt=at[tt];if(rt.y<lt-.6||rt.y>lt+7)continue;let St=rt.x-z,yt=rt.z-Y,Zt=-(St*D.nx+yt*D.nz);Zt>.7&&Zt<nt&&Math.abs(St*D.ax+yt*D.az)<F/2&&(nt=Zt,mt=rt.y)}}return nt<Ut?{g:nt,y:mt}:null}function Ct(D,z,Y,F,lt,nt=0){let mt=Math.max(0,lt+1.4-(Xt?4.5:6)),Ut=.8,ft=pt(D,z,Y,F,lt),Q=ft&&ft.y>lt-.1?Math.max(lt+.15,ft.y+.44):1/0,_t=(ut,at,tt)=>{for(let rt of[1.4,.9,.45,.15]){let St=Math.min(lt+rt,Q),yt=mt;for(;yt<St-.6&&!(v(ut,at,D.yaw,tt/2-.04,.25,yt+.08,St+.2)&&(!nt||v(ut,at,D.yaw,tt/2+nt,.25,yt+.08,lt-1)));)yt+=.5;if(!(yt>=St-.6)&&(yt=b(ut,at,D.yaw,tt/2,.23,yt,St,.6),yt!==null))return p(H,ut,(St+yt)/2,at,D.yaw,tt,St-yt,.46),!0}return!1},st=!!w(D,z-D.nx*Ut,Y-D.nz*Ut,F,_t);return ft?ft.g>1.1&&ct(D,z,Y,F,.55,ft.g-.38,lt+.05,.8):lt<u-1&&!ct(D,z,Y,F,.55,3.3,lt+.05,lt+.05)&&ct(D,z,Y,F,.55,3.3,lt+.05,.8),st}let zt=(D,z,Y,F)=>{let lt=Math.max(1,Math.round((Y-z)/7.5)),nt=(Y-z)/lt;for(let mt=0;mt<lt;mt++){let[Ut,ft]=r.at(D,z+(mt+.5)*nt);F(Ut,ft,nt,mt,lt)}return lt},gt=(D,z)=>D.open[z],Tt=(D,z)=>z>0&&Math.abs((D[z].px-D[z-1].px)*D[z].nx+(D[z].pz-D[z-1].pz)*D[z].nz)<=1.35;function Dt(D){let z=D[0],Y=D[D.length-1],F=at=>D[at-1].v-D[at].v,lt=(at,tt)=>tt?at.hi-.35:at.lo+.35,nt=(at,tt,rt)=>rt?at-tt:tt-at,mt=[z.t0,z.t1],Ut=[0,0];for(let at of[0,1]){let tt=!1;for(let rt=1;rt<=Math.min(3,D.length-1);rt++){tt=tt||F(rt)>1.35;let St=at?D[rt].t1:D[rt].t0;if(!tt||z.link[at]||nt(St,mt[at],at)<2.5)continue;let yt=Math.min(St,mt[at]),Zt=Math.max(St,mt[at]),Yt=z.v-D[rt].v,Qt=!0;zt(z,yt,Zt,(ee,te,ae)=>{let ce=Yt/2-.1;Qt=Qt&&v(ee-z.nx*ce,te-z.nz*ce,z.yaw,ae/2-.3,Yt/2-.3,z.y-1.5,z.y+.4)}),Qt&&(zt(z,yt,Zt,(ee,te,ae)=>ct(z,ee,te,ae+.04,-.4,Yt-.35,z.y+.01,z.grounded?z.y:1.6)),mt[at]=St,Ut[at]=rt);break}}if(jt)for(let at of[0,1]){let tt=at?z.t1:z.t0,rt=at?-.25:.25,St=te=>{let[ae,ce]=r.at(z,te,.5);return Math.abs(ae)+Math.abs(ce)>jt+.1};if(Ut[at]){for(;nt(mt[at],tt,at)>.3&&St(mt[at]-rt);)mt[at]+=rt;continue}let yt=tt;for(;Math.abs(yt-tt)<1.6&&!St(yt);)yt-=rt;if(yt===tt||!St(yt))continue;let Zt=Math.min(yt,tt)+(at?.44:-.21),Yt=Math.max(yt,tt)+(at?.21:-.44),[Qt,ee]=r.at(z,(Zt+Yt)/2);Yt-Zt>.3&&ct(z,Qt,ee,Yt-Zt,-.4,3,z.y-.02,.8),mt[at]=yt}let ft=mt[0]-.21,Q=mt[1]+.21,_t=[],st=zt(z,ft,Q,(at,tt,rt)=>_t.push(V(z,at,tt,rt,z.y,z.grounded))),ut=_t.filter(at=>at!==null);z.part.wallBot=z.y<4||!ut.length?null:Math.max(...ut);for(let at=0;at<=st;at++){if(at===st&&z.link[1]&&z.link[1].dist<4)continue;let tt=[_t[at-1],_t[at]].filter(Qt=>Qt!=null);if(!tt.length)continue;let rt=Math.max(...tt),[St,yt]=r.at(z,ft+(Q-ft)*at/st,z.grounded?.32:.22),Zt=z.y-.35,Yt=b(St,yt,z.yaw,.26,.25,rt,Zt);Yt!==null&&Yt<=rt+.05&&Zt-Yt>=1.2&&v(St,yt,z.yaw,.28,.28,Yt+.08,Zt)&&p(k,St,Yt+(Zt-Yt)/2,yt,z.yaw,.52,Zt-Yt,.5)}for(let at=1;at<D.length;at++){let tt=D[at],rt=D[at-1],St=F(at);if(St>1.35){let yt=Math.min(rt.lo,tt.lo),Zt=Math.max(rt.hi,tt.hi);zt(rt,yt,Zt,(Yt,Qt,ee)=>ct(rt,Yt,Qt,ee+.04,.5,St-.33,rt.y+.01,rt.grounded?rt.y:1.6)),zt(tt,tt.t0-.21,tt.t1+.21,(Yt,Qt,ee)=>{let te=w(tt,Yt,Qt,ee,(kt,He,Je)=>v(kt+tt.nx*.5,He+tt.nz*.5,tt.yaw,Je/2-.04,.14,tt.y-.65,tt.y+.95));if(!te)return;let ae=te.x+tt.nx*.5,ce=te.z+tt.nz*.5,fe=Math.min(tt.y-.36,rt.y);p(_,ae,(tt.y+.46+fe)/2,ce,tt.yaw,te.w,tt.y+.46-fe,.22),xe(ae,ce,tt.yaw,tt.ax,tt.az,te.w,tt.y+.45)})}for(let yt of[0,1]){let Zt=yt?tt.t1:tt.t0,Yt=lt(rt,yt),Qt=nt(Zt,Yt,yt),ee=yt?1:-1;if(Qt<=.35||rt.link[yt]||St>1.35)continue;if(Qt<=1.3&&gt(tt,yt)&&gt(rt,yt)){let[fe,kt]=r.at(rt,Yt+ee*.42,.42),[He,Je]=r.at(tt,Zt+ee*.42,.42),fn=Math.hypot(He-fe,Je-kt),_n=ee*(kt-Je)/fn,ai=ee*(He-fe)/fn,C=Math.atan2(_n,ai),it=(fe+He)/2,Rt=(kt+Je)/2,Mt=tt.y+.45,At=It(it,Rt,C,fn/2-.1,.1,Mt),oe=At===null?tt.y-.65:Math.max(At,rt.bottom);if(v(it,Rt,C,fn/2-.12,.08,oe+.08,Mt+.5)){p(y,it,(Mt+oe)/2,Rt,C,fn+.12,Mt-oe,.2),xe(it,Rt,C,Math.cos(C),-Math.sin(C),fn,Mt);let[ye,he]=[it-_n*.28,Rt-ai*.28],pe=Math.max(.4,rt.y-oe);v(ye,he,C,fn/2-.25,.05,rt.y-pe,rt.y)&&p(X,ye,rt.y-.01-pe/2,he,C,fn,pe,.44)}continue}let te=yt?Yt+.21:Zt-.21,ae=yt?Zt+.21:Yt-.21;if(ae-te<.4)continue;zt(tt,te,ae,(fe,kt,He)=>V(tt,fe,kt,He,tt.y,tt.grounded));let ce=at-1;for(;ce>=0&&nt(Zt,lt(D[ce],yt),yt)>.6;)ce--;if(!(ce<0&&!Ut[yt])&&ce>=0){let fe=D[ce],kt=fe.v-tt.v;kt>1.35&&zt(fe,te,ae,(He,Je,fn)=>ct(fe,He,Je,fn,.5,kt-.33,fe.y+.01,fe.grounded?fe.y:1.6))}}}for(let at of[0,1]){let tt=at?1:-1,rt=null;for(let St=0;St<D.length;St++){let yt=D[St];if(!gt(yt,at)){rt=null;continue}let Zt=St+1<D.length&&F(St+1)<=1.35?Math.max(.48,F(St+1)-.42):.56,Yt=at?yt.hi+.09:yt.lo-.09,Qt=(.46-Zt)/2,ee=(.46+Zt)/2,[te,ae]=r.at(yt,Yt,Qt),ce=It(te,ae,yt.yaw,.17,ee-.02,yt.y+.2),fe=yt.i===0&&yt.part.wallBot!==null?Math.min(yt.bottom,yt.part.wallBot):yt.bottom,kt=ce===null?yt.y-1:Math.max(ce,fe),He=_n=>b(te,ae,yt.yaw,.17,ee,kt,yt.y+_n,0)===kt,Je=He(.25)?.25:He(.01)?.01:-9,fn=yt.y+Je-kt;if(fn<.3||!v(te,ae,yt.yaw,.17,ee-.02,kt+.08,yt.y+.45)){rt=null;continue}if(p(L,te,kt+fn/2,ae,yt.yaw,.34,fn,ee*2),rt&&Math.abs(rt.t-Yt)<.3&&rt.i===St-1&&F(St)<=1.35){let _n=F(St),ai=yt.y-rt.r.y,[C,it]=r.at(yt,Yt,_n/2);if(v(C,it,yt.yaw,.03,_n/2,yt.y-ai+.7,yt.y+.95)&&(p(A,C,yt.y-ai/2+.88,it,yt.yaw,.045,.045,Math.hypot(_n,ai)+.05,Math.atan2(ai,_n)),St%2===0)){let[Rt,Mt]=r.at(yt,Yt);p(I,Rt,yt.y+.56,Mt,yt.yaw,.04,.64,.04)}}rt={t:Yt,i:St,r:yt}}for(let St=1;St<D.length;St++){let yt=D[St-1];if(nt(lt(yt,at),lt(D[St],at),at)<2||yt.link[at])continue;let Yt=lt(yt,at),Qt=lt(D[St],at);zt(yt,Math.min(Yt,Qt)+(at?.4:-.35),Math.max(Yt,Qt)+(at?.35:-.4),(ee,te,ae)=>Ct(yt,ee,te,ae,yt.y))}}zt(Y,Y.lo-.15,Y.hi+.15,(at,tt,rt)=>Ct(Y,at,tt,rt,Y.y))}for(let D=0;D<M.length;D++){let z=M[D],{rows:Y,partT0:F,partT1:lt,partMid:nt,partW:mt}=z,Ut=Y[0],ft=Y[Y.length-1],Q=mt+.42,_t=we?null:r.parts[D].rows;if(!we)r.parts[D].inside||Dt(_t);else for(let at=0;at<Y.length-1;at++){let tt=Y[at],rt=Y[at+1],St=-((rt.px-tt.px)*tt.nx+(rt.pz-tt.pz)*tt.nz);if(St<=1.35)continue;let yt=Gt(tt,nt,nt),Zt=Gt(rt,nt,nt),Yt=St-.65;if(Yt>.3){let te=Math.max(1,Math.round((mt+.6)/7.5)),ae=(mt+.6)/te,ce=(yt.x+Zt.x)/2,fe=(yt.z+Zt.z)/2;for(let kt=0;kt<te;kt++){let He=-(mt+.6)/2+(kt+.5)*ae,Je=ce+tt.ax*He,fn=fe+tt.az*He;if(v(Je,fn,tt.yaw,ae/2-.04,Yt/2,tt.y-1.55,tt.y+.3)&&p(X,Je,tt.y+.02-.8,fn,tt.yaw,ae,1.6,Yt),at<=2){let _n=-((tt.px-Ut.px)*tt.nx+(tt.pz-Ut.pz)*tt.nz)+.8;if(_n>.7){let ai=Gt(Ut,nt,Ut.t0-.21+(kt+.5)*ae),C=ai.x-Ut.nx*(_n/2-.35),it=ai.z-Ut.nz*(_n/2-.35);v(C,it,Ut.yaw,ae/2-.08,_n/2,Ut.y-1.55,Ut.y+.4)&&p(X,C,Ut.y+.02-.8,it,Ut.yaw,ae,1.6,_n)}}}}let Qt=Math.max(1,Math.round((rt.width+.42)/7.5)),ee=(rt.width+.42)/Qt;for(let te=0;te<Qt;te++){let ae=-(rt.width+.42)/2+(te+.5)*ee,ce=rt.px+rt.ax*ae+rt.nx*.5,fe=rt.pz+rt.az*ae+rt.nz*.5;v(ce,fe,rt.yaw,ee/2-.04,.14,rt.y-.65,rt.y+.5)&&p(_,ce,rt.y+.05,fe,rt.yaw,ee,.82,.22),xe(ce,fe,rt.yaw,rt.ax,rt.az,ee,rt.y+.45)}}let st=[],ut=[];for(let at=0;at<Y.length;at++){let tt=Y[at],rt=at>0?Math.max(.28,Math.min(.65,tt.y-Y[at-1].y)):.42,St=[];for(let ee=0;ee<tt.ts.length-1;ee++){let te=tt.ts[ee+1]-tt.ts[ee],ae=(tt.ts[ee]+tt.ts[ee+1])/2;if(te>1.15&&te<3.2){let ce=Math.min(.88,te-.54),fe=tt.px+tt.ax*(ae-tt.mid),kt=tt.pz+tt.az*(ae-tt.mid);re(fe,tt.y,kt,tt,ce,rt,at%2===0,Tt(Y,at))}else te>=2.4&&te<=12&&St.push({ri:at,tMid:ae,gap:te,y:tt.y,r:tt})}for(let ee of St){let te=null;for(let ae of ut)if(Math.abs(ee.tMid-ae.tMid)<1.2&&Math.abs(ee.gap-ae.gap)<1.8){te=ae;break}if(te)te.rows.push(ee),te.tMid=(te.tMid*(te.rows.length-1)+ee.tMid)/te.rows.length;else{let ae={tMid:ee.tMid,gap:ee.gap,rows:[ee]};st.push(ae),St._groups=St._groups||[]}ee._group=te||st[st.length-1]}ut=St.map(ee=>ee._group);let{eX:yt,eZ:Zt,gap:Yt}=T(tt),Qt=!we&&gt(_t[at],1)?0:Math.min(.76,Yt-.08);if(Qt>=.34){let ee=yt+tt.ax*(Yt/2),te=Zt+tt.az*(Yt/2),ae=Tt(Y,at)&&(we||!_t[at].link[1]||!!_t[at].link[1].prev);if(re(ee,tt.y,te,tt,Qt,rt,at%2===0,ae)&&j&&tt.y>=26&&Qt>=.5&&(at%2===0&&v(ee,te,tt.yaw,.05,.05,tt.y,tt.y+.92)&&p(I,ee,tt.y+.45,te,tt.yaw,.036,.9,.036),at>0)){let fe=Y[at-1],kt=Math.max(.7,Math.hypot((tt.px-fe.px)*tt.nx+(tt.pz-fe.pz)*tt.nz,.01)),He=Math.hypot(kt,rt),Je=Math.atan2(rt,kt),fn=ee+tt.nx*(kt/2),_n=te+tt.nz*(kt/2);v(fn,_n,tt.yaw,.05,kt/2-.05,tt.y-rt+.78,tt.y+.95)&&p(A,fn,tt.y-rt/2+.88,_n,tt.yaw,.042,.042,He+.06,Je)}}}for(let at of st){if(at.rows.length<2)continue;let tt=at.rows[0],rt=at.rows[at.rows.length-1],St=tt.r,yt=rt.r,Zt=St.px+St.ax*(at.tMid-St.mid),Yt=St.pz+St.az*(at.tMid-St.mid),Qt=yt.px+yt.ax*(at.tMid-yt.mid),ee=yt.pz+yt.az*(at.tMid-yt.mid);if(at.gap<=5.8){let te=Math.min(at.gap-.85,2.8);if(te>=1.2){let ae=Qt-yt.nx*.25,ce=ee-yt.nz*.25;v(ae,ce,yt.yaw,te/2+.25,.7,yt.y-.1,yt.y+2.5)&&(p(et,ae,yt.y+1,ce,yt.yaw,te,2,1),p(_,ae,yt.y+2.15,ce,yt.yaw,te+.5,.28,1.15),p(P,ae+yt.nx*.62,yt.y+2.15,ce+yt.nz*.62,yt.yaw,.52,.15,.06));for(let fe of[-1,1])for(let kt of at.rows){let He=kt.r.px+kt.r.ax*(at.tMid+fe*(te/2+.15)-kt.r.mid),Je=kt.r.pz+kt.r.az*(at.tMid+fe*(te/2+.15)-kt.r.mid);v(He,Je,kt.r.yaw,.08,.42,kt.y,kt.y+.95)&&p(I,He,kt.y+.42,Je,kt.r.yaw,.04,.84,.04)}}}else{let te=Math.min(at.gap-1,8.2),ae=(Zt+Qt)/2,ce=(Yt+ee)/2,fe=Math.max(1.8,Math.hypot(Qt-Zt,ee-Yt)+.5),kt=Math.max(2.2,yt.y-St.y+2);for(;te>=3&&b(ae,ce,yt.yaw,te/2+.15,fe/2+.125,St.y,St.y+kt+.28)!==St.y;)te-=.5;te>=3&&v(ae,ce,yt.yaw,te/2,fe/2,St.y-.1,St.y+kt+.4)&&(p(B,ae,St.y+kt/2,ce,yt.yaw,te,kt,fe),p(_,ae,St.y+kt+.14,ce,yt.yaw,te+.3,.28,fe+.25),p(Jt,ae+yt.nx*(fe/2+.02),St.y+kt*.58,ce+yt.nz*(fe/2+.02),yt.yaw,te*.72,.22,.05))}}if(Ut.y>5&&Ut.width>9){let at=ft.px-ft.nx*1.35,tt=ft.pz-ft.nz*1.35;v(at,tt,ft.yaw,1.5,.75,ft.y-.2,ft.y+2.6)&&(p(et,at,ft.y+1.05,tt,ft.yaw,2.4,2.1,1.1),p(U,at,ft.y+2.22,tt,ft.yaw,2.9,.32,1.3),p(P,ft.px-ft.nx*.66,ft.y+2.22,ft.pz-ft.nz*.66,ft.yaw,.52,.14,.06))}if(Xt&&ft.y>=qt&&se(z)){let at=Gt(ft,nt,nt),[tt,rt]=Nt.plan&&Nt.plan.center||[0,0],St=Wt.openDeg||0,yt=Math.abs(Math.atan2(at.x-tt,-(at.z-rt)))*180/Math.PI;if(St>0&&yt<St)continue;let{depth:Zt,outerY:Yt,innerY:Qt}=Wt,ee=Math.atan2(Yt-Qt,Zt),te=Math.hypot(Zt,Yt-Qt),ae=(Yt+Qt)/2,ce=Zt/2-de,fe=Zt-de;if(Q>15||me%2===0){let He=ft.px-ft.nx*de,Je=ft.pz-ft.nz*de;v(He,Je,ft.yaw,.7,.8,0,Yt)&&(p(ht,He,Yt/2,Je,ft.yaw,1.15,Yt,1.35),p(xt,ft.px+ft.nx*ce,ae+.35,ft.pz+ft.nz*ce,ft.yaw,.55,.75,te,ee))}let kt=Q+2.6;p($,at.x+ft.nx*ce,ae,at.z+ft.nz*ce,ft.yaw,kt,1,te,ee),p(K,at.x+ft.nx*fe,Qt-.35,at.z+ft.nz*fe,ft.yaw,kt,.9,.45),me++}}let G=D=>D.i>0?0:D.part.wallBot;if(!we)for(let D of r.links)D.dist<.76||(D.prev||V(D,D.x,D.z,D.dist-.36,D.y,D.grounded,1.5,G(D.a),G(D.b)),D.next||Ct(D,D.x,D.z,D.dist-.5,D.y,1.5));if(!Xt&&isFinite(f)&&f>=3&&f<=7){let D=QS(i),z=t&&t.stage,Y=z&&n?n(z.setback)-.6:1e9,F=z&&n?n(z.setback+z.d)+.6:-1e9,lt=z?z.w/2+.6:0,nt=(mt,Ut,ft,Q)=>{for(let _t=0;_t<Se.length;_t++){let st=Se[_t];if(st.nx*ft+st.nz*Q<.7)continue;let ut=mt-st.x,at=Ut-st.z,tt=Math.abs(ut*st.nx+at*st.nz),rt=Math.abs(ut*-st.nz+at*st.nx);if(tt<1.25&&rt<st.hw+.3)return!0}return!1};for(let mt=0;mt<D.length;mt++){let Ut=D[mt],ft=D[(mt+1)%D.length],Q=ft[0]-Ut[0],_t=ft[1]-Ut[1],st=Math.hypot(Q,_t);if(st<.5)continue;let ut=Q/st,tt=-(_t/st),rt=ut,St=(Ut[0]+ft[0])/2,yt=(Ut[1]+ft[1])/2;tt*-St+rt*-yt<0&&(tt=-tt,rt=-rt);let Zt=Math.atan2(tt,rt),Yt=Math.max(1,Math.round(st/5)),Qt=st/Yt;for(let ee=0;ee<Yt;ee++){let te=(ee+.5)/Yt,ae=Ut[0]+Q*te-tt*.32,ce=Ut[1]+_t*te-rt*.32;if(Math.abs(ae)<lt&&ce>Y&&ce<F||nt(ae,ce,tt,rt)||!v(ae,ce,Zt,Qt/2-.04,.24,.1,f+1))continue;let fe=f+.44;if(p(y,ae,fe/2,ce,Zt,Qt+.25,fe,.28),p(_,ae,f+.29,ce,Zt,Qt+.25,.32,.34),xe(ae,ce,Zt,Math.cos(Zt),-Math.sin(Zt),Qt+.2,f+.45),Math.abs(tt)>.3&&Math.abs(rt)>.3){let He=ae-tt*1.4,Je=ce-rt*1.4;v(He,Je,Zt,Qt/2,1.1,f-.6,f+.4)&&p(X,He,f-.35,Je,Zt,Qt+1.2,.8,2.4)}}}}if(jt){let D=Ft,z=Nt.walls,Y=3,F=D.chamfer||0,lt=Math.floor((z.x-D.w/2+F)/Y),nt=Math.floor((z.z-D.d/2+F)/Y),mt=f-.02;for(let Ut of[-1,1])for(let ft of[-1,1])for(let Q=0;Q<lt;Q++)for(let _t=0;_t<nt;_t++){let st=z.x-(Q+.5)*Y,ut=z.z-(_t+.5)*Y;st-Y/2+ut-Y/2<jt+.6||v(Ut*st,ft*ut,0,Y/2-.02,Y/2-.02,mt-.7,mt+.2)&&p(X,Ut*st,mt-.4,ft*ut,0,Y,.8,Y)}}let wt=!1;if(s>1.2&&u>12&&m){let D=[...x].sort((ut,at)=>ut-at),z=[...g].sort((ut,at)=>ut-at),Y=[],F=[];for(let ut=1;ut<D.length;ut++)D[ut]-D[ut-1]>=1.4&&Y.push((D[ut]+D[ut-1])/2);for(let ut=1;ut<z.length;ut++)z[ut]-z[ut-1]>=2.2&&F.push((z[ut]+z[ut-1])/2);let lt=(ut,at)=>ut.length?ut.reduce((tt,rt)=>Math.abs(tt-at)<Math.abs(rt-at)?tt:rt):at,nt=(i.floor&&i.floor.d||160)/2,mt=lt(Y,-20),Ut=lt(Y,20),ft=lt(F,d+(h-d)*.48),Q=Math.min(h+3,nt-3.5),_t=[[mt,ft],[Ut,ft],[mt,Q],[Ut,Q]];for(let[ut,at]of _t)if(v(ut,at,0,.55,.55,-.5,5)){for(let tt of[-.36,.36])for(let rt of[-.36,.36])p(Z,ut+tt,7.25,at+rt,0,.12,14.5,.12);for(let tt of[4.5,9,13.8])p(Z,ut,tt,at,0,.92,.11,.92);for(let tt=0;tt<6;tt++)p(Et,ut,11.2+tt*.46,at+.46,0,1,.38,.62,.18+tt*.03);p(ot,ut,14.75,at,0,.18,.18,.18)}let st=n&&t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(!st||!st.low){let ut=st?st.at[0]:0,at=st?n(st.at[1]):Math.min(h+4.5,nt-3.5),tt=st?st.w-.6:9,rt=st?st.d-.4:5,St=st&&st.h||3;v(ut,at,0,tt/2+.2,rt/2+.2,-.5,St+1)&&(wt=!!st,p(Bt,ut,St/2,at,0,tt,St,rt),p(Bt,ut,St+.15,at,0,tt+.6,.24,rt+.4),p(Jt,ut,Math.min(1.35,St*.55),at-(st?rt/2-.1:1.6),0,Math.min(5.5,tt*.72),.18,.35))}}let Lt=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(Lt&&n&&!wt){let[D,z]=[Lt.at[0],n(Lt.at[1])],Y=Math.min(Lt.w,8.8),F=Math.min(Lt.d,4.4);if(v(D,z,0,Y/2,F/2,-.5,1.4)){p(Bt,D,.08,z,0,Y,.16,F),p(Bt,D,.56,z-F/2+.45,0,Y*.86,.8,.7);for(let lt of[-1,1])p(Bt,D+lt*Y*.36,.7,z+F/2-.35,0,Y*.2,1.08,.55);for(let lt of[-.28,0,.28])p(Bt,D+lt*Y,1.12,z-F/2+.4,0,.72,.34,.05),p(Jt,D+lt*Y,1.12,z-F/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let D=t.stage,z=Array.isArray(t.screens)?t.screens:[],Y=16;for(let _t of z)Math.abs(_t.at[0])-_t.w/2<D.w/2+2&&(Y=Math.max(Y,_t.at[1]+_t.h/2+1));Xt||(Y=Math.min(Y,Ot(0,n(D.setback+D.d))-2.2));let F=n(D.setback+3),lt=n(D.setback+D.d-1.5),nt=(F+lt)/2,mt=Math.max(2,Math.abs(lt-F));p(Vt,0,Y+.3,lt,0,D.w+2,.45,.45);for(let _t of[-1,1]){let st=_t*(D.w*.38);if(p(Vt,st,Y+.3,nt,0,.42,.42,mt),!Xt){let ut=Math.max(.5,Ot(st,lt)-(Y+.5));p(Vt,st,Y+.5+ut/2,lt,0,.09,ut,.09)}}let Ut=Math.min(D.w*.44,(i.floor&&i.floor.w||54)*.36),ft=lt-.3,Q=Math.min(Y-.5,14.5*Math.max(1,s*.85));for(let _t of[-1,1]){let st=_t*Ut;if(!v(st,ft,0,.85,.85,Q-5.2,Q+1))continue;p(Vt,st,Q,ft,0,1.35,.22,.95);let ut=Math.max(.3,Y-Q);p(Vt,st,Q+ut/2,ft,0,.1,ut,.1);for(let at=0;at<8;at++)p(Et,st,Q-.45-at*.42,ft+Math.pow(at,1.4)*.03,0,1.25,.34,.72,.08+at*.055)}}return{parapets:y,fascia:_,glassPanels:R,rails:A,posts:I,underWalls:B,pilasters:k,sideCaps:L,concourses:X,rearWalls:H,stairs:q,strips:vt,vomTunnels:et,vomHeaders:U,vomSigns:P,cols:ht,trusses:xt,canopies:$,canopyLips:K,darkMetal:Z,spkBoxes:Et,beacons:ot,fohParts:Bt,fohGlow:Jt,stageRig:Vt}}var _h=4;function zg({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:o=null,bowl:a=null}){let l=nw({venue:t,prod:e,seats:n,zStage:s,big:r,bowl:a}),c=new Re(1,1,1),u=new Be(1,1,2,2);u.rotateX(Math.PI/2);{let S=u.attributes.position,p=new Float32Array(S.count*3);for(let y=0;y<S.count;y++){let _=S.getZ(y)+.5,R=Math.abs(S.getX(y))>.25?.9:1,A=(.68+.42*_)*R;p[y*3]=p[y*3+1]=p[y*3+2]=A}u.setAttribute("color",new Wn(p,3))}let f=new Re(1,1,1),d=f.attributes.position,h=new Float32Array(d.count*3);for(let S=0;S<d.count;S++){let p=d.getY(S)>0?1.12:.42;h[S*3]=h[S*3+1]=h[S*3+2]=p}f.setAttribute("color",new Wn(h,3));let m=Fr(new _e({vertexColors:!0,roughness:.86,metalness:.02,envMapIntensity:.82})),x=[Vd(f,m,[["#585d68",l.parapets],["#8c9099",l.fascia],["#2c303a",l.underWalls],["#707580",l.pilasters],["#4a4f5a",l.sideCaps],["#545964",l.concourses],["#42464f",l.rearWalls],["#606570",l.vomHeaders],["#4c515c",l.cols],["#282c34",l.darkMetal],["#181b22",l.spkBoxes],["#242832",l.fohParts],["#565c68",l.stageRig]]),Vd(f,m,[["#7c818c",l.stairs],["#a8adb8",l.rails],["#7e8490",l.posts]],_h),Vd(c,new Ce({}),[["#0b0d12",l.vomTunnels],["#ef4444",l.beacons]]),Al(c,new _e({color:"#cfe0f2",roughness:.14,metalness:.12,transparent:!0,opacity:.22,depthWrite:!1}),l.glassPanels,_h),Al(c,new Ce({color:"#38bdf8",transparent:!0,opacity:.72}),l.fohGlow)];for(let S of x)S&&i.add(S);let g=new Ce({color:"#247a58",toneMapped:!1}),v=Al(c,g,l.vomSigns);v&&i.add(v);let b=new Ce({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),T=Al(c,b,l.strips,_h);T&&i.add(T),o||(o=new sn,i.add(o));let M=[[c,new _e({color:"#5a606c",roughness:.42,metalness:.65,envMapIntensity:.9}),l.trusses],[u,new _e({color:"#505766",vertexColors:!0,roughness:.68,metalness:.14,envMapIntensity:.8,side:Zn}),l.canopies],[c,new _e({color:"#3a3f4a",roughness:.46,metalness:.55,envMapIntensity:.85}),l.canopyLips]];for(let[S,p,y]of M){let _=Al(S,p,y,_h);_&&o.add(_)}return t.id==="taipei-dome"&&t.frames?Ag({scene:i,venue:t}):t.id==="tokyo-dome"?Eg({scene:i,venue:t}):t.id==="kyocera-dome-osaka"?Cg({scene:i,venue:t}):t.id==="ntsu-arena"?Lg({scene:i,venue:t}):t.id==="nissan-stadium"?Dg({scene:i,venue:t}):t.id==="ariake-arena"?Ng({scene:i,ceilingGroup:o}):t.id==="asue-arena-osaka"?Fg({scene:i,ceilingGroup:o}):t.id==="port-messe-nagoya"&&Ug({scene:i,ceilingGroup:o}),{ceilingGroup:o,stripsMat:T?b:null,exitMat:v?g:null}}var Wd=1024,Xd=1024,iw={half:84.39/2,r:36.5,lane:1.22},sw={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},rw={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},ow={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},aw={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},El=27.43,Bs=1.4;function kg({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,o=s.d/2,a=s.chamfer||0,l=s.shape||[[-r+a,-o],[r-a,-o],[r,-o+a],[r,o-a],[r-a,o],[-r+a,o],[-r,o-a],[-r,-o+a]],c=new bo;l.forEach(([S,p],y)=>y?c.lineTo(S,-p):c.moveTo(S,-p));let u=new Va(c),f=u.attributes.position,d=u.attributes.uv,h=-r,m=r,x=-o,g=o;for(let S=0;S<f.count;S++)h=Math.min(h,f.getX(S)),m=Math.max(m,f.getX(S)),x=Math.min(x,f.getY(S)),g=Math.max(g,f.getY(S));for(let S=0;S<f.count;S++)d.setXY(S,(f.getX(S)-h)/(m-h),(f.getY(S)-x)/(g-x));let{map:v,roughnessMap:b}=lw({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:h,x1:m,y0:x,y1:g}),T=new _e({color:"#c4c8d0",map:v,roughnessMap:b,roughness:1,metalness:.04,envMapIntensity:.85}),M=new ie(u,T);return M.rotation.x=-Math.PI/2,M.raycast=()=>{},{mesh:M}}function lw({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:o,y0:a,y1:l}){let c=document.createElement("canvas");c.width=Wd,c.height=Xd;let u=c.getContext("2d"),f=Wd/(o-r),d=Xd/(l-a),h=K=>(K-r)*f,m=K=>(K+l)*d,x=-a,g=(K,Z,Et,ot,Bt)=>{u.fillStyle=K,u.fillRect(h(Z),m(Et),(ot-Z)*f,(Bt-Et)*d)},v=(K,Z,Et,ot,Bt)=>{let Jt=Math.max(1,Math.round(Bt*f));u.fillStyle=K,u.fillRect(Math.round(h(Z)-Jt/2),m(Et),Jt,(ot-Et)*d)},b=(K,Z,Et,ot,Bt)=>{let Jt=Math.max(1,Math.round(Bt*d));u.fillStyle=K,u.fillRect(h(Et),Math.round(m(Z)-Jt/2),(ot-Et)*f,Jt)},T=K=>{u.save(),u.setTransform(f,0,0,d,h(0),m(0)),K(),u.restore()},M=(K,Z)=>T(()=>{u.beginPath(),s.forEach(([Et,ot],Bt)=>Bt?u.lineTo(Et,ot):u.moveTo(Et,ot)),u.closePath(),u.lineJoin="round",u.strokeStyle=K,u.lineWidth=Z*2,u.stroke()}),S={g:u,x0:r,x1:o,zMin:-l,zMax:x,rect:g,vLine:v,hLine:b,inMetres:T,strokePoly:M},p=i.floor.d/2,y=e&&e.stage,_=y&&n?n(y.setback+y.d):-p,R=y?y.w:24,A=(t||[]).filter(K=>K.kind==="floor"),I=null;if(A.length){I={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let K of A)I.x0=Math.min(I.x0,K.x),I.x1=Math.max(I.x1,K.x),I.z0=Math.min(I.z0,K.z),I.z1=Math.max(I.z1,K.z)}let B=cw(i);if(B==="hall"?fw(S):(B==="track"?dw(S,{...rw,...sw[i.id]}):mw(S,ow[i.id]??p*.78,aw[i.id]),I&&Hg(S,"#3e414a",I.x0-Bs,_,I.x1+Bs,Math.min(x,I.z1+Bs),!0)),hw(u),uw(S,{stage:y,zStage:n,zFront:_,stW:R,box:I,zMax:x,toCX:h,toCY:m}),I){let K=Math.max(_+1.2,I.z0-.5);g("#262932",-R/2,_,R/2,K),b("#5a606e",K,-R/2,R/2,.12),b("rgba(4,6,12,0.34)",K+.14,-R/2,R/2,.22);let{x:Z,w:Et}=Bg(A),ot=_+1,Bt=Math.min(x,I.z1+3);g("rgba(4,6,12,0.26)",Z-Et/2-.14,ot,Z+Et/2+.14,Bt),g("#282b33",Z-Et/2,ot,Z+Et/2,Bt);for(let Jt of[-1,1])v("#6e6a56",Z+Jt*(Et/2-.06),ot,Bt,.1)}let k=new yn(c);k.colorSpace=on,k.anisotropy=4;let L=512,X=512,H=document.createElement("canvas");H.width=L,H.height=X;let q=H.getContext("2d"),vt=L/(o-r),et=X/(l-a),U=K=>(K-r)*vt,P=K=>(K+l)*et,ht=(K,Z,Et,ot,Bt)=>{let Jt=Math.round(K*255);q.fillStyle=`rgb(${Jt},${Jt},${Jt})`,q.fillRect(U(Z),P(Et),(ot-Z)*vt,(Bt-Et)*et)},xt=(K,Z,Et,ot,Bt,Jt,Vt)=>{let le=Math.ceil((Et-K)/2),Ot=Math.ceil((ot-Z)/2);ht(Bt+Jt*.5,K,Z,Et,ot);for(let Kt=0;Kt<le;Kt++)for(let ue=0;ue<Ot;ue++){let qt=Bt+Mh(Kt+11,ue+17)*Jt;ht(qt,K+Kt*2,Z+ue*2,Math.min(Et,K+(Kt+1)*2),Math.min(ot,Z+(ue+1)*2))}let Xt=Math.round(Vt*255);q.fillStyle=`rgb(${Xt},${Xt},${Xt})`;for(let Kt=1;Kt<le;Kt++)q.fillRect(Math.round(U(K+Kt*2)),P(Z),1,(ot-Z)*et);for(let Kt=1;Kt<Ot;Kt++)q.fillRect(U(K),Math.round(P(Z+Kt*2)),(Et-K)*vt,1)};if(B==="hall"?xt(r,-l,o,x,.7,.14,.88):(ht(B==="track"?.82:.94,r,-l,o,x),I&&xt(I.x0-Bs,_,I.x1+Bs,Math.min(x,I.z1+Bs),.74,.12,.9)),I){let K=Math.max(_+1.2,I.z0-.5);ht(.72,-R/2,_,R/2,K);let{x:Z,w:Et}=Bg(A),ot=_+1,Bt=Math.min(x,I.z1+3);ht(.76,Z-Et/2,ot,Z+Et/2,Bt)}let $=new yn(H);return $.anisotropy=4,{map:k,roughnessMap:$}}function cw(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function Bg(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function Mh(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function uw({g:i,strokePoly:t},{stage:e,zStage:n,zFront:s,stW:r,box:o,zMax:a,toCX:l,toCY:c}){if(t("rgba(4,6,12,0.16)",4.6),t("rgba(4,6,12,0.34)",1.9),o){let u=l(o.x0-Bs),f=l(o.x1+Bs),d=c(s),h=c(Math.min(a,o.z1+Bs));i.save(),i.strokeStyle="rgba(4,6,12,0.28)",i.lineWidth=Math.max(2,(f-u)*.008),i.strokeRect(u,d,f-u,h-d),i.restore()}if(e&&n){let u=n(e.setback),f=l(-r/2),d=l(r/2),h=c(u),m=c(s),x=Math.max(6,c(s+3.4)-m),g=Math.max(5,l(r/2+2.8)-d);i.save();let v=i.createLinearGradient(0,m,0,m+x);v.addColorStop(0,"rgba(4,6,12,0.46)"),v.addColorStop(.45,"rgba(4,6,12,0.18)"),v.addColorStop(1,"rgba(4,6,12,0)"),i.fillStyle=v,i.fillRect(f-g*.4,m,d-f+g*.8,x);let b=i.createLinearGradient(f,0,f-g,0);b.addColorStop(0,"rgba(4,6,12,0.42)"),b.addColorStop(1,"rgba(4,6,12,0)"),i.fillStyle=b,i.fillRect(f-g,h,g,m-h+x*.35);let T=i.createLinearGradient(d,0,d+g,0);T.addColorStop(0,"rgba(4,6,12,0.42)"),T.addColorStop(1,"rgba(4,6,12,0)"),i.fillStyle=T,i.fillRect(d,h,g,m-h+x*.35),i.fillStyle="rgba(4,6,12,0.52)",i.fillRect(f,h,d-f,m-h),i.restore()}}function hw(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor(Mh(t,1)*Wd),Math.floor(Mh(t,2)*Xd),1+(t%3===0),1)}function Hg({rect:i,vLine:t,hLine:e},n,s,r,o,a,l){let u="rgba(12,14,20,.34)",f="rgba(12,14,20,.55)";i(n,s,r,o,a);let d=Math.ceil((o-s)/2),h=Math.ceil((a-r)/2);for(let m=0;m<d;m++)for(let x=0;x<h;x++){let g=Mh(m+1,x+1)-.5,v=s+m*2,b=r+x*2;i(g>0?`rgba(255,255,255,${(g*.07).toFixed(3)})`:`rgba(0,0,0,${(-g*.2).toFixed(3)})`,v,b,Math.min(o,v+2),Math.min(a,b+2))}for(let m=1;m<d;m++)t(m%4?u:f,s+m*2,r,a,.05);for(let m=1;m<h;m++)e(m%4?u:f,r+m*2,s,o,.05);if(l){for(let m of[s,o])t("#2c2f37",m,r,a,.3);e("#2c2f37",a,s,o,.3)}}function fw(i){Hg(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function dw({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o},{lanes:a,pitch:l,track:c,line:u,outer:f,turf:d}){let{half:h,r:m,lane:x}=iw,g=v=>{i.beginPath(),i.moveTo(-v,-h),i.arc(0,-h,v,Math.PI,Math.PI*2),i.lineTo(v,h),i.arc(0,h,v,0,Math.PI),i.closePath()};r(f,t,n,e,s),o(()=>{g(m+a*x),i.fillStyle=c,i.fill(),i.strokeStyle=u,i.lineWidth=.14;for(let T=0;T<=a;T++)g(m+T*x),i.stroke();g(m-.3),i.clip();let v=26,b=(h+m)*2/v;for(let T=0;T<v;T++)i.fillStyle=d[T%2?0:1],i.fillRect(-m,-h-m+T*b,m*2,b+.1);l&&(i.beginPath(),i.rect(-m,-h-m,m*2,(h+m)*2),pw(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function pw(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function mw({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o,strokePoly:a},l,{turf:c="#293832",warn:u="#3c3834"}={}){r(c,t,n,e,s);let f=6;for(let d=n,h=0;d<s;d+=f,h++)h%2&&r("rgba(0,0,0,.13)",t,d,e,Math.min(s,d+f));o(()=>{let d=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(El*d,l-El*d),i.lineTo(0,l-El*d*2),i.lineTo(-El*d,l-El*d),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*d,l-130*d),i.lineTo(0,l),i.lineTo(130*d,l-130*d),i.stroke()}),a("#322f2c",4.7),a(u,4.5)}var Yd=192,Go=72,gw=.69,Vg=6.5,Gg="system-ui, -apple-system, sans-serif";function vw(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),o=e.get(r);o?o.push(s):e.set(r,[s])}return function(r,o,a,l,c,u,f){let d=Math.cos(a),h=Math.sin(a),m=Math.hypot(l,c)+.35;for(let x=Math.floor((r-m)/2);x<=Math.floor((r+m)/2);x++)for(let g=Math.floor((o-m)/2);g<=Math.floor((o+m)/2);g++)for(let v of e.get(n(x,g))||[]){if(v.y+2.1<=u||v.y>=f)continue;let b=v.x-r,T=v.z-o;if(Math.abs(b*d-T*h)<l+.23&&Math.abs(b*h+T*d)<c+.22)return!1}return!0}}function xw(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let a=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-a,nx:a,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let o=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,o),r.t1=Math.max(r.t1,o),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((a,l)=>a.y-l.y),r=1/0,o=-1/0;for(let a of s){r=Math.min(r,a.t0),o=Math.max(o,a.t1),a.width=a.t1-a.t0,a.mid=(a.t0+a.t1)/2;let l=a.sx/a.n,c=a.sz/a.n,u=a.mid-(l*a.ax+c*a.az);a.px=l+a.ax*u,a.pz=c+a.az*u}return{n:e,t0:r,t1:o,r0:s[0],rb:s[s.length-1]}})}function yw({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,o=Math.max(1,Math.round(r/7.5)),a=r/o;for(let l=0;l<o;l++){let c=t-.21+(l+.5)*a-i.mid;if(Math.abs(c)>=(a+n)/2)continue;let u=i.px+i.ax*c+i.nx*.5,f=i.pz+i.az*c+i.nz*.5,d=a/2-.02;if(!(i.y<=Vg&&s(u,f,i.yaw,d,.2,.2,i.y-.1))&&!s(u,f,i.yaw,d,.14,i.y-.2,i.y+1))return!1}return!0}function _w({seats:i,behind:t,big:e,openRoof:n}){let s=xw(i),r=vw(i),o=Math.sqrt(e),a=new Map;for(let l of s){let{n:c,r0:u}=l,{block:f,y:d,yaw:h,width:m}=u;if(t.has(f)||c<4||!(m>=2.2)||!(d>=.45))continue;let x=`${f}|${u.level}`,g=a.get(x);if(g&&g.width>=m)continue;let v=d<=Vg,b=d+(v?.29:.12),T=Math.min(Math.max(1.15,m*.16),2.2*o),M=Math.min(v?.3:.62,.44*o);if(!yw(l,T,r))continue;let S=gw;for(let{rb:_,t0:R,t1:A}of s){let I=_.nx*u.nx+_.nz*u.nz;if(I<.96)continue;let B=(R+A)/2-_.mid,k=_.px+_.ax*B-_.nx*.675-u.px,L=_.pz+_.az*B-_.nz*.675-u.pz,X=(k*_.nx+L*_.nz)/I+Math.sqrt(Math.max(0,1-I*I))/I*T/2;if(X+.02<=S||X>1.2||Math.abs(k*_.ax+L*_.az)>(A-R+1.02+T)/2)continue;let H=_.y+1.4,q=n?Math.min(4.5,_.y+1.2):Math.min(6,_.y+2.4);if(H<=b-M/2||H-q>=b+M/2)continue;let vt=A-R+1.02,et=Math.max(1,Math.round(vt/7.5)),U=vt/et;for(let P=0;P<et;P++){let ht=(P+.5)*U-vt/2;if(Math.abs(ht+k*_.ax+L*_.az)>=(U+T)/2)continue;let xt=u.px+k+_.ax*ht-_.nx*.175,$=u.pz+L+_.az*ht-_.nz*.175;if(r(xt,$,_.yaw,U/2-.04,.25,H-q,H+.2)){S=X+.02;break}}}let p=u.px+u.nx*S,y=u.pz+u.nz*S;r(p,y,h,T/2,.02,b-M/2,b+M/2)&&a.set(x,{block:f,yaw:h,width:m,x:p,y:b,z:y,w:T,h:M})}return[...a.values()]}function Mw(i,t,e,n){let s=document.createElement("canvas");s.width=e*Yd,s.height=n*Go;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:a,w:l,h:c},u)=>{let f=Go*l/c;r.setTransform(Yd/f,0,0,1,u%e*Yd,Math.floor(u/e)*Go),r.fillStyle="#171b24",r.fillRect(0,0,f,Go),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,f-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,f-5,Go-5);let d=String(t&&t[a]||a),h=f-24,m=46;r.font=`700 ${m}px ${Gg}`;let x=r.measureText(d).width;x>h&&(m=Math.floor(m*h/x),r.font=`700 ${m}px ${Gg}`),r.fillStyle="#eef2f8",r.fillText(d,f/2,Go/2+3)});let o=new yn(s);return o.colorSpace=on,o.anisotropy=4,o}function Wg({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let o=_w({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),a=o.length;if(!a)return{mesh:null};let l=Math.ceil(Math.sqrt(a)),c=Math.ceil(a/l),u=new Float32Array(a*3),f=new Float32Array(a),d=new Float32Array(a*2),h=new Float32Array(a*2);o.forEach((b,T)=>{u.set([b.x,b.y,b.z],T*3),f[T]=b.yaw,d.set([b.w,b.h],T*2),h.set([T%l,Math.floor(T/l)],T*2)});let m=new Be(1,1),x=new Zi;x.index=m.index,x.setAttribute("position",m.getAttribute("position")),x.setAttribute("uv",m.getAttribute("uv")),x.setAttribute("aPos",new rn(u,3)),x.setAttribute("aYaw",new rn(f,1)),x.setAttribute("aSize",new rn(d,2)),x.setAttribute("aCell",new rn(h,2)),x.instanceCount=a;let g=new Le({uniforms:{uMap:{value:Mw(o,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:Zn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
      attribute vec3 aPos;
      attribute float aYaw;
      attribute vec2 aSize;
      attribute vec2 aCell;
      uniform vec2 uGrid;
      varying vec2 vUv;
      void main() {
        vUv = vec2((aCell.x + uv.x) / uGrid.x, 1.0 - (aCell.y + (1.0 - uv.y)) / uGrid.y);
        vec2 local = position.xy * aSize;
        float c = cos(aYaw), s = sin(aYaw);
        vec3 world = aPos + vec3(c * local.x, local.y, -s * local.x);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.0);
      }`,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uHouse;
      varying vec2 vUv;
      void main() {
        gl_FragColor = vec4(texture2D(uMap, vUv).rgb, 1.0);
        #include <colorspace_fragment>
        gl_FragColor.rgb *= mix(0.20, 1.0, uHouse);
      }`}),v=new ie(x,g);return v.layers.set(4),v.raycast=()=>{},v.frustumCulled=!1,i.add(v),{mesh:v}}var qd=()=>{},Yg=4,Vo=.25,bw=new W(0,1,0),Sw=new W(0,0,1);function qg({scene:i,venue:t,roofY:e=(a,l)=>Oo(t,a,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:o}){let a=t.shell||{},l=a.roof||{};if(l.open)return i.add(ww(n,s)),{lightsMat:null};let c=a.walls.x,u=a.walls.z,f=a.plan||{shape:"rect"},d=a.structure||{type:"none"},h=a.finish||{},m={wx:c,wz:u,roof:l,plan:f,struct:d,finish:h,big:n,center:f.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:d.depth||2.4,yAt:e},x=Tw(m,o());x.raycast=qd,i.add(x);let g=[],v=[];d.type==="trusses"?(m.profile==="flat"?Dw:Lw)(m,g,v):d.type==="trigrid"?Nw(m,g,v):d.type==="crossed"?Fw(m,g,v):d.type==="rings"?zw(m,g,v):(Wo(m,v,12,f.r*.35),Wo(m,v,18,f.r*.68));let b=v.length?new Ce({color:"#fff4e0",transparent:!0,opacity:.92}):null,T=[Ew(m),Xg(Iw(),new _e({color:d.color||"#626873",roughness:.44,metalness:.62,envMapIntensity:.9}),g),Xg(new ln(.5,.5,1,12),b,v)];for(let M of T)M&&(M.raycast=qd,M.layers.set(Yg),r.add(M));return{lightsMat:b}}function ww(i,t){let e=[],n=210*i;for(let o=0;o<(t?180:320);o++){let a=Math.sin(o*12.9898)*43758.5453,l=Math.sin(o*78.233)*43758.5453,c=(a-Math.floor(a))*Math.PI*2,u=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(u)*n,Math.sin(u)*n+20,Math.sin(c)*Math.cos(u)*n)}let s=new vn;s.setAttribute("position",new ke(e,3));let r=new Er(s,new _o({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=qd,r.layers.set(Yg),r}function Tw({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[o,a],profile:l,depth:c,yAt:u},f){let d=e.shape==="circle",h=e.r,m;d?m=Math.max(u(o,a),u(o+h,a),u(o,a+h))+1.5:(m=Math.max(u(i,t),u(0,0),u(i,0),u(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(m=Math.max(m,r.y0+c+1.2))),f.repeat.set(d?Math.max(12,Math.round(2*Math.PI*h/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(m/8)));let x=new ie(d?new ln(h,h,m,64,1,!0):new Re(i*2,m,t*2),new _e({color:d&&s.wall==="concrete"?"#56585e":"#4a4c52",map:f,roughness:.9,metalness:.05,side:Xn}));return x.position.set(d?o:0,m/2-.05,d?a:0),x}var Aw={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function Ew({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:o,profile:a,depth:l,yAt:c}){if(a==="cap"){let x=Aw[s.roof]||"#646874",g=n.type==="rings",v=s.roof==="membrane",b=new _e({color:x,vertexColors:!0,roughness:v?.64:s.roof==="steel"||s.roof==="lattice"?.62:.84,metalness:s.roof==="steel"||s.roof==="lattice"?.25:.02,envMapIntensity:.78,side:g?qe:Zn}),T=Cw(o,e.r+.5,c,g?(M,S,p)=>Ow({plan:e,center:o,yAt:c},M,S,p):null);if(v){let{pitch:M,offset:S}=Kg(e,n),p=T.attributes.position,y=[];for(let _=0;_<p.count;_++){let R=p.getX(_)-o[0],A=p.getZ(_)-o[1];y.push((R+A)*Math.SQRT1_2/M-S,(A-R)*Math.SQRT1_2/M-S)}T.setAttribute("uv",new ke(y,2)),b.map=Rw()}return new ie(T,b)}let u=a==="flat",f=u?2:28,d=new Be(i*2,t*2,f,f);if(d.rotateX(Math.PI/2),u){let x=new ie(d,new _e({color:"#42464e",roughness:.86,metalness:.08,envMapIntensity:.75,side:Zn}));return x.position.y=r.y0+(n.side==="above"?l:0)+.15,x}let h=d.attributes.position;for(let x=0;x<h.count;x++)h.setY(x,c(h.getX(x),h.getZ(x))+Vo);if(d.computeVertexNormals(),s.roof!=="timber-louver")return new ie(d,new _e({color:"#42464e",roughness:.84,metalness:.08,envMapIntensity:.75,side:Zn}));let m=Pw();return m.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new ie(d,new _e({color:"#c4b4a0",map:m,roughness:.76,metalness:0,envMapIntensity:.72,side:Zn}))}function Cw([i,t],e,n,s){let a=[],l=[],c=[],u=(h,m,x)=>{a.push(h,n(h,m)+Vo,m);let g=1.05-.33*(x/10);l.push(g,g,g)};u(i,t,0);for(let h=1;h<=10;h++)for(let m=0;m<48;m++){let x=m/48*Math.PI*2,g=e*h/10;u(i+Math.cos(x)*g,t+Math.sin(x)*g,h)}let f=(h,m)=>h?1+(h-1)*48+m%48:0;for(let h=0;h<10;h++)for(let m=0;m<48;m++){let x=f(h,m),g=f(h+1,m),v=f(h+1,m+1),b=f(h,m+1);c.push(x,g,v),h&&c.push(x,v,b)}s&&s(a,l,c);let d=new vn;return d.setAttribute("position",new ke(a,3)),d.setAttribute("color",new ke(l,3)),d.setIndex(c),d.computeVertexNormals(),d}function Rw(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=Math.min(o,127-o)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-a,4)-.17*Math.pow(1-l,4),u=Math.abs(o-128/2)<1||Math.abs(r-128/2)<1?.95:1,f=Math.round(255*c*u),d=(r*128+o)*4;n.data[d]=f,n.data[d+1]=f,n.data[d+2]=Math.round(f*.985),n.data[d+3]=255}e.putImageData(n,0,0);let s=new yn(t);return s.wrapS=s.wrapT=Xi,s.colorSpace=on,s.anisotropy=4,s}function Pw(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let o=Math.sin((r+1)*12.9898)*43758.5453,a=o-Math.floor(o);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*a)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new yn(i);return s.wrapS=s.wrapT=Xi,s.colorSpace=on,s.anisotropy=4,s}function Iw(){let i=new Re(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function Xg(i,t,e){if(!e.length)return null;let n=new en(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function Ai(i,t,e,n,s){let r=new W(...t),o=new W(...e),a=o.clone().sub(r),l=a.length();l<1e-4||(a.divideScalar(l),a.z<0&&a.negate(),i.push(new Ne().compose(r.add(o).multiplyScalar(.5),new En().setFromUnitVectors(Sw,a),new W(n,s,l))))}function Kd(i,t,e,n,s,r){let a=new W((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new Ne().compose(new W(e,t(e,n)+s,n),new En().setFromUnitVectors(bw,a),new W(r,.08,r)))}function Wo({center:[i,t],yAt:e,big:n},s,r,o){for(let a=0;a<r;a++){let l=(a+.5)/r*Math.PI*2;Kd(s,e,i+Math.cos(l)*o,t+Math.sin(l)*o,-.15,.9*n)}}function Lw({wx:i,wz:t,struct:e,big:n,yAt:s},r,o){let a=e.count||22,l=8,c=i-.6;for(let u=0;u<a;u++){let f=-t+3+(t*2-6)*u/(a-1),d=(h,m)=>{let x=-c+c*2*h/l;return[x,s(x,f)+m,f]};for(let h=0;h<=l&&(Ai(r,d(h,-.25),d(h,.9),.2,.2),h!==l);h++)Ai(r,d(h,-.25),d(h+1,-.25),.34,.16),Ai(r,d(h,.9),d(h+1,.9),.3,.16);if(u%3===1)for(let h=-2;h<=2;h++)Kd(o,s,h/2*i*.74,f,-.32,.9*n)}}function Dw({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:o},a,l){let c=n.count||16,u=8,f=i-.5,d=.24,h=e.y0+d/2,m=e.y0+s;for(let x=0;x<c;x++){let g=-t+6+(t*2-12)*x/(c-1),v=(b,T)=>[-f+f*2*b/u,T,g];for(let b=0;b<=u&&(Ai(a,v(b,h),v(b,m),.14,.14),b!==u);b++){Ai(a,v(b,h),v(b+1,h),d,d),Ai(a,v(b,m),v(b+1,m),d,d);let T=b%2===0;Ai(a,v(b,T?h:m),v(b+1,T?m:h),.16,.16)}if(x%2===0)for(let b=0;b<6;b++)Kd(l,o,i*(-.85+.34*b),g,-.04,1.1*r)}}function Nw({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let l=t.rings||5,c=t.segments||24,u=i.r-.4,f=.2,d=(h,m)=>{let x=m/c*Math.PI*2,g=u*h/l,v=e+Math.cos(x)*g,b=n+Math.sin(x)*g;return[v,s(v,b)-.35,b]};for(let h=1;h<=l;h++)for(let m=0;m<c;m++){if(Ai(o,d(h,m),d(h,m+1),f,f),Ai(o,d(h-1,m),d(h,m),f,f),h===1)continue;let x=(h+m)%2;Ai(o,d(h-1,m+x),d(h,m+1-x),f*.8,f*.8)}Wo({center:[e,n],yAt:s,big:r},a,8,u*1.5/l),Wo({center:[e,n],yAt:s,big:r},a,24,u*(l-1.5)/l)}function Kg(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function Fw({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let{n:l,pitch:c}=Kg(i,t),u=i.r-.4,f=t.thick,d=Math.SQRT1_2;for(let h=0;h<l;h++){let m=(h-(l-1)/2)*c,x=Math.sqrt(u*u-m*m),g=[-x];for(let v=0;v<l;v++){let b=(v-(l-1)/2)*c;Math.abs(b)<x-.5&&g.push(b)}g.push(x);for(let v of[1,-1]){let b=T=>{let M=e+(v>0?m-T:T-m)*d,S=n+(m+T)*d;return[M,s(M,S)+Vo-f/2,S]};for(let T=1;T<g.length;T++)Ai(o,b(g[T-1]),b(g[T]),f,f)}}Wo({center:[e,n],yAt:(h,m)=>s(h,m)-f,big:r},a,36,i.r*.94)}var Uw=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],Zg=.21,Cl=48;function Ow({plan:i,center:[t,e],yAt:n},s,r,o){let a=d=>n(t+d,e),l=(d,h,m,x,g,v)=>{let b=s.length/3;for(let T=0;T<Cl;T++){let M=T/Cl*Math.PI*2,S=Math.cos(M),p=Math.sin(M);s.push(t+S*d,h,e+p*d,t+S*m,x,e+p*m),r.push(g,g,g,v,v,v)}for(let T=0;T<Cl;T++){let M=b+T*2,S=M+1,p=(T+1)%Cl,y=b+p*2,_=y+1;o.push(M,S,_,M,_,y)}};for(let[d,h]of Uw){let m=d*i.r,x=h*i.r,g=a(x)-.45,v=g+(a(m)-a(x))*.45;l(m,v,x,g,2.9*.82,2.9),l(m,a(m)+Vo,m,v,2.9*.3,2.9*.55),l(x,g,x,a(x)+Vo,2.9*.6,2.9*.35)}let u=Zg*i.r,f=a(u)-.45;l(.02,f+1.1,u*.5,f+.8,2.9*.75,2.9*.85),l(u*.5,f+.8,u,f,2.9*.85,2.9),l(u,f,u,a(u)+Vo,2.9*.6,2.9*.35)}function zw({plan:i,center:[t,e],yAt:n,big:s},r,o){let a=Cl,l=(u,f,d)=>{let h=f/a*Math.PI*2,m=t+Math.cos(h)*u*i.r,x=e+Math.sin(h)*u*i.r;return[m,n(m,x)+d,x]};for(let[u,f]of[[Zg,.24],[.36,.405],[.525,.565]])for(let d=0;d<a;d++)Ai(r,l(d%2?u:f,d,-.3),l(d%2?f:u,d+1,-.3),.22,.22);let c=[.7,.845,.99];for(let u=1;u<c.length;u++)for(let f=0;f<a;f++){let d=(u+f)%2;Ai(r,l(c[u],f,-.45),l(c[u],f+1,-.45),.4,.4),Ai(r,l(c[u-1],f+d,-.45),l(c[u],f+1-d,-.45),.36,.36)}Wo({center:[t,e],yAt:(u,f)=>n(u,f)-.6,big:s},o,36,i.r*.712)}var $g=.45,Bw=.3,kw=6,Hw=new $t("#15171c"),Gw=new $t("#101824"),Vw=new $t("#263850");function Ww(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,o]=s.c||e;for(let a of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/kw)):1,c=s.w/s.r;for(let u=0;u<l;u++){let f=a*(s.a*Math.PI/180)+(s.curve?((u+.5)/l-.5)*c:0),d=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:d,h:s.h,pad:s.pad??Bw,single:l===1,yaw:f+Math.PI,x:r+Math.sin(f)*s.r,y:s.y0+s.h/2,z:o+Math.cos(f)*s.r})}}}return n}function Xw(i){return new Ne().compose(new W(i.x,i.y,i.z),new En().setFromEuler(new Yi(0,i.yaw,0)),new W(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,$g))}function Jg({venue:i,ceilingGroup:t}){let e=Ww(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],o=(d,h,m)=>{d.applyMatrix4(h);let x=d.attributes.position,g=n.length/3;for(let v=0;v<x.count;v++){let b=m(x.getY(v));n.push(x.getX(v),x.getY(v),x.getZ(v)),s.push(b.r,b.g,b.b)}for(let v of d.index.array)r.push(g+v)},a=new W,l=new $t;for(let d of e){o(new Re(1,1,1),Xw(d),()=>Hw),a.set(Math.sin(d.yaw),0,Math.cos(d.yaw)).multiplyScalar($g/2+.03);let h=new Ne().makeRotationY(d.yaw).setPosition(d.x+a.x,d.y,d.z+a.z);o(new Be(d.w,d.h),h,m=>l.lerpColors(Gw,Vw,(m-d.y)/d.h+.5))}let c=new vn;c.setAttribute("position",new ke(n,3)),c.setAttribute("color",new ke(s,3)),c.setIndex(r);let u=new Ce({vertexColors:!0}),f=new ie(c,u);return f.raycast=()=>{},f.layers.set(4),t.add(f),{boardsMat:u}}function Yw(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function jg(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,o=new Map;for(let a of t){if(a.kind==="floor")continue;let l=r.get(a.block);l?(l[0]+=a.x,l[1]+=a.z,l[2]++):r.set(a.block,[a.x,a.z,1])}for(let[a,[l,c,u]]of r){let f=Math.abs(Math.atan2(l/u-n,c/u-s))*180/Math.PI;o.set(a,e.rules.find(d=>(!d.prefix||a.startsWith(d.prefix))&&(!d.a||f>=d.a[0]&&f<=d.a[1])))}return a=>{if(a.kind==="floor")return null;let l=o.get(a.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,u]=l.patch||[1,1];return l.colors[Math.floor(Yw(`${a.block}|${Math.floor(a.row/c)}|${Math.floor(a.num/u)}`)*l.colors.length)]}}var ev=1.51;function Rl(i,t=18,e=!0,n=!1){let s=[],r=[],o=i.length;for(let c=0;c<o;c++){let[u,f,d,h=0,m=0,x=0]=i[c];for(let g=0;g<=t;g++){let v=g/t*Math.PI*2,b=x?1+x*Math.sin(v*5+.6):1;s.push(h+Math.cos(v)*f*b,u,m+Math.sin(v)*d*b)}}let a=t+1;for(let c=0;c<o-1;c++)for(let u=0;u<t;u++){let f=c*a+u,d=f+1,h=f+a,m=h+1;r.push(f,h,d,d,h,m)}if(e){let c=i[o-1],u=s.length/3;s.push(c[3]||0,c[0],c[4]||0);let f=(o-1)*a;for(let d=0;d<t;d++)r.push(u,f+d+1,f+d)}if(n){let c=i[0],u=s.length/3;s.push(c[3]||0,c[0],c[4]||0);for(let f=0;f<t;f++)r.push(u,f,f+1)}let l=new vn;return l.setAttribute("position",new ke(s,3)),l.setIndex(r),l.computeVertexNormals(),l}function qw(i,t){return new Le({uniforms:{...i,uRimCol:t,uRimStr:{value:.42}},vertexShader:`
      varying vec3 vN;
      varying vec3 vV;
      varying float vLocalY;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        vLocalY = position.y;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uRimCol;
      uniform float uRimStr, uHit, uRaise, uFireK, uHouse, uWarmHeat, uBlackout, uHdr;
      varying vec3 vN;
      varying vec3 vV;
      varying float vLocalY;
      void main() {
        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
        float inv = 1.0 - ndv;
        // 5 \u6B21\u65B9\u7D14\u4E58\u6CD5\u6975\u7D30\u8F2A\u5ED3\u908A\u7DE3\u5149\uFF1A\u672C\u9AD4\u7DAD\u6301 Bad Apple!! \u822C\u7D14\u9ED1\u526A\u5F71\uFF0C\u4E0D\u66B4\u9732\u96F6\u4EF6\u63A5\u7E2B
        float inv2 = inv * inv;
        float rim = inv2 * inv2 * inv;
        float topBias = 0.38 + 0.62 * smoothstep(-0.35, 0.85, vLocalY);
        float houseK = mix(1.0, 0.22, uHouse);
        float blk = 1.0 - uBlackout * 0.82;
        float energy = (0.52 + uHit * 0.44 + uRaise * 0.26 + uFireK * 0.55) * houseK * blk;
        vec3 baseCol = mix(vec3(0.004, 0.006, 0.012), vec3(0.016, 0.020, 0.032), uHouse);
        vec3 rimCol = mix(uRimCol, vec3(1.0, 0.76, 0.42), uWarmHeat * 0.35);
        rimCol = mix(rimCol, vec3(1.0, 0.52, 0.2), uFireK * 0.55);
        float hdrBoost = mix(1.0, 1.25, uHdr);
        vec3 col = baseCol + rimCol * rim * topBias * uRimStr * energy * hdrBoost;
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`})}function Qg(i,t){let e=new sn,n=new ie(Rl([[.075,.068,.074,0,.008,.03],[.18,.056,.062,0,.004,.02],[.34,.052,.058,0,0],[.52,.064,.068,0,0],[.64,.074,.078,0,0]],14,!1,!0),i);e.add(n);let s=new ie(new ln(.038,.044,.09,12),i);s.position.set(0,.085,.005),e.add(s);let r=new ie(new Re(.076,.048,.145),i);r.position.set(0,.036,.055),r.rotation.x=.12,e.add(r);let o=new ie(new Ui(.038,10,8),i);o.scale.set(1,.62,1.35),o.position.set(0,.024,.118),e.add(o);let a=new ie(new Re(.056,.052,.048),i);a.position.set(0,.026,-.026),e.add(a);let l=new ie(new Re(.078,.022,.115),i);return l.position.set(0,.011,.068),e.add(l),e.rotation.y=t*.16,e}function tv(i,t=!1){let e=new sn,n=new ie(new Ui(.056,12,10),i);n.scale.set(1,1.05,.96),e.add(n);let s=new ie(Rl([[-.27,.042,.044],[-.14,.049,.05],[-.02,.055,.055],[.015,.046,.046]],12,!0,!0),i);e.add(s);let r=new sn;r.position.set(0,-.265,0),e.add(r);let o=new ie(new Ui(.042,10,8),i);r.add(o);let a=new ie(Rl([[-.235,.044,.044],[-.18,.036,.038],[-.06,.04,.041],[.01,.039,.04]],12,!0,!0),i);r.add(a);let l=new sn;l.position.set(0,-.25,.01),r.add(l);let c=new ie(new Ui(.031,10,8),i);if(c.scale.set(.75,1.35,.62),c.position.set(0,-.028,0),l.add(c),t){let u=new sn;u.position.set(0,-.02,.01),u.rotation.set(-.72,0,-.45);let f=new ie(new ln(.013,.011,.165,10),i);f.position.y=-.015;let d=new ie(new Ui(.027,12,10),i);d.position.y=-.112,u.add(f,d),l.add(u)}else for(let u=-1;u<=1;u++){let f=new ie(new ln(.006,.008,.065,6),i);f.position.set(u*.014,-.072,u===0?.006:0),f.rotation.z=u*.16,l.add(f)}return{shoulder:e,elbow:r,hand:l}}function nv({U:i,rimColU:t,reduce:e=!1}){let n=qw(i,t),s=new sn,r=new sn;s.add(r);let o=Qg(n,-1);o.position.set(-.095,0,.04);let a=Qg(n,1);a.position.set(.105,0,-.035),r.add(o,a);let l=new sn;l.position.set(0,.92,0),r.add(l);let c=new ie(Rl([[-.48,.255,.155,0,-.012,.045],[-.3,.215,.135,0,-.008,.03],[-.12,.172,.112,0,-.004,.015],[.06,.128,.092,0,0,0],[.22,.148,.102,0,.005,0],[.37,.186,.092,0,0,0],[.405,.145,.075,0,0,0],[.43,.068,.062,0,0,0]],22,!0,!1),n);l.add(c);let u=new sn;u.position.set(0,.41,.005),l.add(u);let f=new ie(new ln(.043,.05,.11,12),n);f.position.set(0,.045,0),u.add(f);let d=new ie(new Ui(.098,20,16),n);d.scale.set(.92,1.08,1.02),d.position.set(0,.182,.002),u.add(d);let h=new ie(new Ui(.064,14,10),n);h.scale.set(.84,1.04,.96),h.position.set(0,.116,.022),u.add(h);let m=new sn;m.position.set(0,.19,-.015),u.add(m);let x=new ie(Rl([[-.41,.132,.036,0,-.068,.06],[-.26,.12,.048,0,-.052,.04],[-.12,.106,.066,0,-.028,.02],[-.02,.092,.086,0,-.004,0],[.055,.07,.076,0,.006,0],[.09,.025,.03,0,.01,0]],20,!0,!1),n);m.add(x);let g=tv(n,!1);g.shoulder.position.set(-.166,.348,0),l.add(g.shoulder);let v=tv(n,!0);v.shoulder.position.set(.166,.348,0),l.add(v.shoulder);let b=.25,T=0;function M(S,p,y){let _=y&&!e,R=_&&p&&p.hit||0,A=_&&p&&p.raise||0,I=_&&p&&p.jump||0,B=_&&p&&p.swing||0,k=_&&p&&p.cue||"",L=!!(_&&p&&p.playing&&k!=="listen"),X=_&&p&&p.playing&&(A>.62||p.climax||k==="sing"||k==="call"||k==="jump")?1:0,H=_?Math.min(1,.25+A*.45+R*.35+(p&&p.climax?.3:0)):.12;b+=(H-b)*.08,T+=(X-T)*.06;let q=_?Math.sin(B*Math.PI*.5)*(.045+A*.04):0,vt=_?Math.max(0,R*.026+I*Math.abs(Math.sin(B*Math.PI))*.14):0;r.position.set(q,vt,0),r.rotation.y=_?Math.sin(S*.45)*.16-.12:-.14,l.rotation.x=_?.04+b*.07+R*.03:.03,l.rotation.z=_?Math.sin(B*Math.PI*.5)*.045:0,u.rotation.x=_?-.05-T*.12+R*.06:-.03,u.rotation.y=_?Math.sin(S*.72)*.12:.08,m.rotation.x=_?.06+b*.12+R*.07:.04,m.rotation.z=_?-Math.sin(B*Math.PI*.5)*(.06+b*.07):0;let et=y?L?1:.9:.94;v.shoulder.rotation.set(-1.08*et-R*.04,-.12,.32+(1-et)*.06),v.elbow.rotation.set(-2.08*et-R*.04,0,-.42*et);let U=T,P=_?Math.sin(B*Math.PI*.5+.8)*.1:0;g.shoulder.rotation.set(-.08*(1-U)+(-.55+P)*U,0,-.42*(1-U)+(-2.12-R*.12)*U),g.elbow.rotation.set(-.32*(1-U)+-.18*U,0,.86*(1-U)+-.12*U)}return M(0,null,!1),{group:s,material:n,update:M,reset(){M(0,null,!1)}}}var Kw={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},iv=new $t("#f59e0b"),hr=60,bh=28,Zw=new W(46,52,78),$w=new W(0,4,-6),Sh=()=>{},Pl=new tn;function Yn(i,t,e,n=1,s=1,r=1,o=0,a=0){return Pl.position.set(i,t,e),Pl.rotation.set(a,o,0),Pl.scale.set(n,s,r),Pl.updateMatrix(),Pl.matrix.clone()}function fr(i,t,e,n){if(!n.length)return;let s=new en(t,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.raycast=Sh,i.add(s)}function J5(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:o,area:a,screenText:l=null,reduce:c=!1,mobile:u=!1,arrive:f=!0,canvas:d=null,context:h=null,initialSeat:m=null,initialEye:x=1.55,initialStand:g=!0,initialCompare:v=null,onPick:b,onZoom:T,onContextLost:M=null,onContextRestored:S=null}={}){let p=e.venues&&e.venues[t.id]||{},y=new Set(p.behind||[]),_=a?a.z0:-t.floor.d/2,R=_>-t.floor.d/2+.5,A=E=>_+E,I=((e.venues||{})[t.id]||{}).partition,B=I!=null?A(I):null,k=a?a.z1:t.floor.d/2,L=k-_,X=B!=null||R,H=Math.max(1,t.shell.walls.x/57),q=!X||H>1,vt=q?Zw.clone().multiplyScalar(H>1?H*1.1:1):new W(t.shell.walls.x*.9,L*.42,k-L*.05),et=q?$w.clone().multiplyScalar(H):new W(0,0,_+L*.45),U=o||e.screens||[],P=(E,O=0)=>new W(E[0],E[1]+O,A(E[2])),ht={antialias:!u,alpha:!0,powerPreference:"high-performance"};d&&h&&(ht.canvas=d,ht.context=h);let xt=new nh(ht);xt.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let $=Math.min(devicePixelRatio||1,u?1.5:2),K=$;xt.setPixelRatio(K),xt.outputColorSpace=on,xt.toneMapping=Qa,xt.toneMappingExposure=1.04,xt.domElement.setAttribute("aria-hidden","true"),xt.domElement.tabIndex=-1,i.prepend(xt.domElement);let Z=new Ps,Et=tg(xt,{open:!!t.shell.roof.open}),ot="house";Et.house&&(Z.environment=Et.house,Z.environmentIntensity=.44);let Bt=t.shell.roof.open?"#090f1d":"#15161a",Jt=.0019/H,Vt=.0042/H;Z.background=new $t(Bt),Z.fog=new Aa(Bt,Jt);let Nt=new Kn(50,1,m?.2:1.5,500*H);Nt.position.copy(vt),Nt.lookAt(et);let le=new Xa("#fff3e2","#a89f92",1.25);Z.add(le);let Ot=new Ao("#fff6ea",1.5);Ot.position.set(-30,60,40),Z.add(Ot);let Xt=new Ao("#7cc8ff",1.2);Xt.position.set(0,20,-40),Z.add(Xt);let Kt=t.floor,{mesh:ue}=kg({venue:t,seats:n,prod:e,zStage:A});Z.add(ue);let qt=t.shell.plan||{},[me,Wt]=qt.center||[0,0],de=Math.max(t.shell.walls.x,(qt.r||0)+Math.abs(me))+4,se=Math.max(t.shell.walls.z,(qt.r||0)+Math.abs(Wt))+4,Se=new ie(new Be(de*2,se*2),new Rn({color:t.id==="taipei-dome"?"#1a1c22":"#34373e"}));Se.rotation.x=-Math.PI/2,Se.position.y=-.02,Z.add(Se);let j=t.shell.walls.x,we=t.shell.walls.z,xe=t.shell.roof,re=(E,O)=>Oo(t,E,O),Gt=new sn;Z.add(Gt);let It=qg({scene:Z,venue:t,roofY:re,big:H,mobile:u,ceilingGroup:Gt,wallPanelTexture:a3}),{boardsMat:Ft}=Jg({venue:t,ceilingGroup:Gt});{let E=new Rn({color:"#121829"}),O=new Rn({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),dt=t.shell.dropWalls;if(dt)for(let J of dt.z){if(B!=null&&J>=B-.5||R&&J<=_+.5)continue;let bt=re(0,J),Pt=new ie(new Re(j*2,bt-dt.y,.4),O);Pt.position.set(0,(bt+dt.y)/2,J),Z.add(Pt)}if(R){let J=xe.open||!!Kt.shape,bt=J?Math.min(e.stage.header?e.stage.header.y:28,re(0,_)):re(0,_),Pt=new ie(new Be(J?Math.min(j*2,e.stage.w):j*2,bt),new Rn({color:"#05070c"}));Pt.position.set(0,bt/2,_),Z.add(Pt)}if(B!=null){let J=re(0,B),bt=new ie(new Be(j*2,J),E);bt.rotation.y=Math.PI,bt.position.set(0,J/2,B),Z.add(bt)}}let jt=new tn,N=t.id==="taipei-dome"&&t.frames?null:dh(n);{let E=N?N.treads:bg(n),O=new Re(1,1,1);{let J=O.attributes.position,bt=new Float32Array(J.count*3);for(let Pt=0;Pt<J.count;Pt++){let Ht=J.getY(Pt)>0?J.getZ(Pt)>0?1.15:.6:.25;bt[Pt*3]=bt[Pt*3+1]=bt[Pt*3+2]=Ht}O.setAttribute("color",new ke(bt,3))}let dt=new en(O,new _e({color:"#6b6e76",vertexColors:!0,roughness:.88,metalness:0,envMapIntensity:.75}),E.length);E.forEach((J,bt)=>{jt.position.set(J.x,J.y,J.z),jt.rotation.set(0,J.yaw,0),jt.scale.set(J.w,J.h,J.d),jt.updateMatrix(),dt.setMatrixAt(bt,jt.matrix)}),Z.add(dt)}let{stripsMat:w,exitMat:V}=zg({scene:Z,venue:t,prod:e,seats:n,zStage:A,big:H,ceilingGroup:Gt,bowl:N}),ct=i3(),pt=u?new Rn({color:"#ffffff",vertexColors:!0}):new _e({color:"#ffffff",vertexColors:!0,roughness:.54,metalness:.02,envMapIntensity:.85}),Ct=[],zt=new Array(n.length),gt=new Array(n.length),Tt=new Map,Dt=gt,G="level",wt=jg(t,n),Lt=null;{let E=new Map,O=(J,bt)=>{let Pt=J+(bt?"|b":""),Ht=E.get(Pt);return Ht||(Ht=new $t(Kw[J]||"#556"),bt&&Ht.multiplyScalar(.45),E.set(Pt,Ht)),Ht},dt=Array.from({length:9},()=>[]);for(let J=0;J<n.length;J++){let bt=n[J];dt[bt.kind==="floor"?0:1+(Math.floor((Math.atan2(bt.x,bt.z)+Math.PI)/(Math.PI*2)*8)&7)].push(J)}for(let J of dt){let bt=J.length;if(!bt)continue;let Pt=new en(ct,pt,bt),Ht=Pt.instanceMatrix.array,be=new Uint32Array(bt);for(let Pe=0;Pe<bt;Pe++){let Ge=J[Pe],Ue=n[Ge],Ie=Pe*16,an=Math.cos(Ue.yaw),Ve=Math.sin(Ue.yaw);Ht[Ie]=an,Ht[Ie+1]=0,Ht[Ie+2]=-Ve,Ht[Ie+3]=0,Ht[Ie+4]=0,Ht[Ie+5]=1,Ht[Ie+6]=0,Ht[Ie+7]=0,Ht[Ie+8]=Ve,Ht[Ie+9]=0,Ht[Ie+10]=an,Ht[Ie+11]=0,Ht[Ie+12]=Ue.x,Ht[Ie+13]=Ue.y,Ht[Ie+14]=Ue.z,Ht[Ie+15]=1;let je=O(Ue.kind==="floor"?"1F":Ue.level,y.has(Ue.block));Pt.setColorAt(Pe,je),be[Pe]=Ge,zt[Ge]={mesh:Pt,localIdx:Pe},Tt.set(Ue,Ge),gt[Ge]=je}Pt.instanceMatrix.needsUpdate=!0,Pt.instanceColor&&(Pt.instanceColor.needsUpdate=!0),Pt.computeBoundingBox(),Pt.computeBoundingSphere(),Pt.frustumCulled=!0,Pt.layers.set(4),Pt.userData.globalIndices=be,Z.add(Pt),Ct.push(Pt)}}let D=new sn;D.visible=!1,Z.add(D);let z=!1;function Y(){if(z)return;z=!0;let E=new Map;for(let O=0;O<n.length;O++){let dt=n[O],J=E.get(dt.block);J||(J={n:0,x:0,y:0,z:0,floor:dt.kind==="floor"},E.set(dt.block,J)),J.n++,J.x+=dt.x,dt.y>J.y&&(J.y=dt.y),J.z+=dt.z}E.size&&D.add(Jw(E,t.names))}let F=e.stage,lt=new sn;Z.add(lt);let{map:nt,roughnessMap:mt,bumpMap:Ut}=o3(),ft=Math.max(4,Math.round(F.w/4)),Q=Math.max(2,Math.round(F.d/4));for(let E of[nt,mt,Ut])E.repeat.set(ft,Q);let _t=new _e({color:"#1a2030",map:nt,roughnessMap:mt,bumpMap:Ut,bumpScale:.015,roughness:1,metalness:.62,envMapIntensity:1.15}),st=new ie(new Re(F.w,F.h,F.d),_t);st.position.set(0,F.h/2,A(F.setback+F.d/2)),lt.add(st);let ut=qm(),at={uVidCol:{value:new $t("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},tt=new Le({uniforms:{...ut,...at},...Ti,vertexShader:"varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }",fragmentShader:`
      varying vec2 vUv; varying vec3 vW;
      uniform vec3 uStageCol, uC2, uVidCol; uniform float uTime, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uHouse, uBlackout, uHdr, uVidMix, uVidLuma;
      void main() {
        float x = (vUv.x - 0.5) * 2.0, z = vUv.y;
        // \u7269\u7406 Schlick \u83F2\u6D85\u723E\u63A0\u5C04\uFF1A\u4F4E\u89D2\u5EA6\uFF08\u5730\u677F\uFF0F\u4E0B\u5C64\u770B\u53F0\uFF09\u821E\u53F0\u5012\u5F71\u66F4\u5F37\u70C8\uFF0C\u9AD8\u8655\u4FEF\u770B\u81EA\u7136\u6536\u6582
        float ndv = clamp(abs(normalize(cameraPosition - vW).y), 0.0, 1.0);
        float fresnel = 0.28 + 0.72 * pow(max(1.0 - ndv, 1e-4), 2.5);
        // \u77E9\u5F62\u4E3B\u87A2\u5E55\u9762\u5149\u6E90\uFF08RectArea\uFF09\u5728\u6FD5\u9ED1\u5730\u677F\u4E0A\u62C9\u51FA\u7684\u5BEC\u5E73\u93E1\u9762\u53CD\u5C04\u5E36\uFF08\u9760\u5F8C\u7DE3\u6700\u4EAE\u3001\u5F80\u524D\u5E73\u6ED1\u8870\u6E1B\uFF09
        float screenRect = (1.0 - smoothstep(0.28, 0.54, abs(x))) * smoothstep(0.0, 0.14, z) * pow(max(1e-4, 1.0 - z), 1.15);
        // \u4E2D\u592E\u7C60\u5B50\u8207\u4E3B\u87A2\u5E55\u7684\u62C9\u9577\u6838\u5FC3\u5012\u5F71\uFF0B\u5169\u5074\u526F\u87A2\u5E55\u5149\u5E36\uFF0B\u7D30\u5FAE\u821E\u53F0\u63A5\u7E2B\u7D0B\u7406
        float center = exp(-x * x * 5.2) * smoothstep(0.0, 0.15, z) * (1.0 - smoothstep(0.55, 1.0, z));
        float wx2 = (abs(x) - 0.64) * 3.4;
        float wings = (exp(-wx2 * wx2) * 0.55) * smoothstep(0.05, 0.25, z) * (1.0 - smoothstep(0.65, 1.0, z));
        float micro = 0.84 + 0.16 * sin(vUv.x * 160.0) * sin(vUv.y * 55.0 + uTime * 0.2);
        vec3 screenCol = mix(uStageCol * 1.18, uVidCol * 1.25, uVidMix * 0.65);
        vec3 col = mix(screenCol, uC2, wings * 0.42);
        col = mix(col, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.55);
        col = mix(col, vec3(1.0, 0.48, 0.16), uFireK * 0.78);
        col = mix(col, vec3(1.15, 1.18, 1.25), uStrobeK * 0.45);
        float screenPow = mix(0.42, 0.22 + uVidLuma * 0.85, uVidMix);
        float a = (screenRect * screenPow + center * 0.46 + wings * 0.32) * micro * fresnel * (0.42 + uHit * 0.26 + uRaise * 0.20 + uWarmHeat * 0.30 + uFireK * 0.48 + uStrobeK * 0.38) * (1.0 - uHouse) * (1.0 - uBlackout * 0.92);
        float gain = mix(min(0.65, a), min(1.38, a * 1.18), uHdr);
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`}),rt=new ie(new Be(F.w*.98,F.d*.96),tt);rt.rotation.x=-Math.PI/2,rt.position.set(0,F.h+.016,A(F.setback+F.d/2)),rt.raycast=Sh,lt.add(rt);let St=new Be(1,1),yt={value:new $t("#5fd4ff")};function Zt(E,O=1,dt=.65){let J=new Le({uniforms:{...ut,uMap:{value:E},uRimCol:yt,uOp:{value:O},uRim:{value:dt},uStep:{value:[1/(E.image?E.image.width:160),1/(E.image?E.image.height:180)]}},transparent:!0,depthWrite:!1,side:qe,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 center = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          float sx = length(modelMatrix[0].xyz);
          float sy = length(modelMatrix[1].xyz);
          vec3 toCam = cameraPosition - center;
          vec2 h = normalize(vec2(toCam.z, -toCam.x) + vec2(1e-5, 0.0));
          vec3 right = vec3(h.x, 0.0, h.y);
          vec3 worldPos = center + right * (position.x * sx) + vec3(0.0, position.y * sy, 0.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
        }`,fragmentShader:`
        uniform sampler2D uMap;
        uniform vec3 uRimCol;
        uniform vec2 uStep;
        uniform float uOp, uRim, uHit, uRaise, uFireK, uHouse;
        varying vec2 vUv;
        void main() {
          vec4 c = texture2D(uMap, vUv);
          if (c.a < 0.03) discard;
          // \u4EE5\u76F8\u9130\u50CF\u7D20\u900F\u660E\u5EA6\u5DEE\u5075\u6E2C\u526A\u5F71\u5916\u8F2A\u5ED3\uFF0C\u758A\u52A0\u7D30\u5FAE\u821E\u53F0\u80CC\u5149\u52FE\u908A\uFF08\u5834\u71C8\u4EAE\u6642\u6DE1\u51FA\uFF09
          float aL = texture2D(uMap, vUv - vec2(uStep.x * 2.0, 0.0)).a;
          float aR = texture2D(uMap, vUv + vec2(uStep.x * 2.0, 0.0)).a;
          float aU = texture2D(uMap, vUv + vec2(0.0, uStep.y * 2.0)).a;
          float edge = clamp(c.a - min(min(aL, aR), aU), 0.0, 1.0) * smoothstep(0.12, 0.65, vUv.y);
          float rimK = uRim * (1.0 - uHouse * 0.65) * (0.55 + uHit * 0.45 + uRaise * 0.25 + uFireK * 0.6);
          vec3 col = c.rgb + uRimCol * edge * rimK;
          gl_FragColor = vec4(col, c.a * uOp);
        }`}),bt=new ie(St,J);return bt.raycast=Sh,bt.frustumCulled=!1,bt}let Yt={guitar:null,bass:null,list:[]};{let{map:E,bumpMap:O,roughnessMap:dt}=l3(),J=new _e({color:"#161b26",map:E,bumpMap:O,bumpScale:.012,roughnessMap:dt,roughness:1,metalness:.42,envMapIntensity:.95}),bt=new Re(.95,.36,.55),Pt=A(F.setback+F.d-.7),Ht=F.w>45?8:6,be=[];for(let an=0;an<Ht;an++)be.push(Yn(((an+.5)/Ht-.5)*(F.w*.72),F.h+.18,Pt,1,1,1,0,.28));fr(lt,bt,J,be);let Pe=e.cage&&e.cage.baseH?e.cage:null,Ge=A(F.setback+Math.min(F.d-2,Pe?Pe.at[2]-F.setback+Pe.d/2+1.4:F.riser?(F.riser.z||0)+F.riser.d+2.2:F.d*.55)),Ue=Pe?Math.max(Pe.w*.76,8.6):Math.min(F.w*.36,14),Ie=[["guitar",-Ue],["drums",-Ue*.34],["bass",Ue*.34],["keys",Ue]];for(let[an,Ve]of Ie){let je=Zt(c3(an),.94,.62);je.scale.set(an==="drums"?2.4:an==="keys"?1.85:1.55,1.92,1),je.position.set(Ve,F.h+.96,Ge),lt.add(je);let wn={role:an,mesh:je,x:Ve,z:Ge,baseRim:.62};Yt.list.push(wn),(an==="guitar"||an==="bass")&&(Yt[an]=wn)}}let Qt=Wg({scene:Z,venue:t,seats:n,behind:y,big:H,U:ut});ut.uFog.value=.011,ut.uCen.value=[0,7],ut.uReduce.value=c?1:0;let ee=eg(ut);ee.uniforms.uBarHalfW.value=F.w*.5;let te=new ie(new Re(F.w,.14,.06),ee);te.position.set(0,F.h-.08,A(F.setback+F.d)+.03),lt.add(te);let ae={front:A(F.setback+F.d),top:F.h,truss:16,back:k,width:t.floor.w,cage:P(e.cage.at),drum:!!(e.cage.shape==="round"&&e.cage.baseH)},ce=lg({renderer:xt,scene:Z,U:ut,reduce:c,mobile:u,seats:n,stage:ae}),fe=F.riser;if(fe){let E=F.setback+(fe.z||0),O=new ie(new Re(fe.w,fe.h,fe.d),_t);O.position.set(0,F.h+fe.h/2,A(E+fe.d/2)),lt.add(O);let dt=new ie(new Be(fe.w,fe.h));ce.add(dt,"riser",{w:fe.w,h:fe.h,x:0,y:F.h+fe.h/2}),dt.position.set(0,F.h+fe.h/2,A(E+fe.d)+.03),lt.add(dt);for(let J of fe.boxes||[]){let bt=E+(J.z==null?(fe.d-J.d)/2:J.z)+J.d/2,Pt=F.h+fe.h,Ht=new ie(new Re(J.w,J.h,J.d),_t);Ht.position.set(J.x,Pt+J.h/2,A(bt)),lt.add(Ht);let be=new ie(new Be(J.w,J.h));ce.add(be,"box",{w:J.w,h:J.h,x:J.x,y:Pt+J.h/2}),be.position.set(J.x,Pt+J.h/2,A(bt+J.d/2)+.03),lt.add(be)}}for(let[E,O,dt,J]of F.hang||[]){let bt=new ie(new Re(dt,J,1.2),new Rn({color:"#07090f"}));bt.position.set(E,O+J/2,A(F.setback+1)),lt.add(bt)}let kt=e.cage,He=P(kt.at),Je=new sn;Je.position.copy(He),lt.add(Je);let fn=new _e({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),_n=new To("#5fd4ff",48,95*H,2);_n.position.set(He.x,He.y+3.2,He.z+5),Z.add(_n);let ai=Math.min(34,Math.max(18,L*.42)),C={uVidCol:{value:new $t("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},it=new Le({uniforms:{...ut,...C},transparent:!0,depthWrite:!1,blending:Pn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec2 vUv;
      uniform vec3 uC1, uC2, uVidCol; uniform float uHit, uRaise, uFireK, uHouse, uVidMix, uVidLuma;
      void main() {
        vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
        float glow = exp(-p.x * p.x * 2.2) * pow(max(1e-4, 1.0 - p.y), 1.85) * smoothstep(0.0, 0.08, p.y);
        vec3 baseCol = mix(uC1, uC2, smoothstep(0.15, 0.85, vUv.x));
        vec3 col = mix(baseCol, uVidCol, uVidMix * 0.85);
        col = mix(col, vec3(1.0, 0.44, 0.12), uFireK * 0.72);
        float lumaMul = mix(1.0, 0.45 + uVidLuma * 0.95, uVidMix);
        float k = mix((0.28 + uHit * 0.24 + uRaise * 0.18 + uFireK * 0.42) * lumaMul, 0.08, uHouse);
        gl_FragColor = vec4(col, glow * k);
      }`}),Rt=new ie(new Be(F.w*1.45,ai),it);Rt.rotation.x=-Math.PI/2,Rt.position.set(0,.025,A(F.setback+F.d)+ai/2-1),Z.add(Rt);{let E=2*(kt.w+kt.d),O=kt.bars,dt=new ln(kt.bar,kt.bar,kt.h,6),J=[];if(kt.shape==="round")for(let bt=0;bt<O;bt++){let Pt=bt/O*Math.PI*2;J.push(Yn(Math.cos(Pt)*kt.w/2,kt.h/2,Math.sin(Pt)*kt.d/2))}else for(let bt=0;bt<O;bt++){let Pt=bt/O*E,Ht,be;Pt<kt.w?(Ht=-kt.w/2+Pt,be=-kt.d/2):(Pt-=kt.w)<kt.d?(Ht=kt.w/2,be=-kt.d/2+Pt):(Pt-=kt.d)<kt.w?(Ht=kt.w/2-Pt,be=kt.d/2):(Pt-=kt.w,Ht=-kt.w/2,be=kt.d/2-Pt),J.push(Yn(Ht,kt.h/2,be))}if(fr(Je,dt,fn,J),kt.shape==="round"){if(kt.baseH){let Ht=new Le({uniforms:{...ut},side:qe,vertexShader:"varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
            varying vec2 vUv; varying vec3 vN;
            uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse;
            void main() {
              vec3 showCol = mix(uC1, uC2, 0.5 + 0.5 * sin(vUv.x * 12.566 + uTime * 0.8));
              showCol = mix(showCol, vec3(1.0, 0.55, 0.25), uFireK * 0.55);
              // \u5E95\u5EA7\u767C\u767D\u4EAE\u5149\u5E36\uFF08\u6771\u4EAC\u5DE8\u86CB\u5EE3\u89D2\u7167\u88E1\u821E\u53F0\u4E2D\u592E\u6700\u6436\u773C\u7684\u767D\u8272\u5713\u5F27\uFF09
              float band = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.84, vUv.y);
              // \u4EAE\u5EA6\u58D3\u5728\u5168\u767D\u4EE5\u4E0B\uFF1A\u592A\u4EAE\u6703\u7CCA\u6210\u4E00\u584A\u767D\uFF0C\u770B\u4E0D\u5230\u624B\u71C8\u8272\u6CBF\u8457\u5713\u5F27\u6D41\u52D5\uFF0C\u8F49\u64AD\u93E1\u982D\u4E5F\u6703\u904E\u66DD
              vec3 col = mix(vec3(0.92, 0.96, 1.0), showCol, 0.52) * (0.55 + 0.27 * band + uHit * 0.12 + uRaise * 0.06);
              col = mix(col, vec3(0.18, 0.21, 0.28), uHouse * 0.78);
              gl_FragColor = vec4(col, 1.0);
            }`}),be=new ie(new ln(kt.w/2,kt.w/2,kt.baseH,48,1,!0),Ht);be.position.y=-kt.baseH/2,Je.add(be);let Pe=new ie(new ln(kt.w/2,kt.w/2,.08,48),_t);Pe.position.y=-.04,Je.add(Pe)}if(kt.ledMesh){let Ht=new Le({uniforms:{...ut},transparent:!0,depthWrite:!1,side:qe,vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
            varying vec2 vUv; varying vec3 vN; varying vec3 vV;
            uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse;
            void main() {
              float gx = smoothstep(0.76, 0.96, abs(cos(vUv.x * 3.14159 * 72.0)));
              float gy = smoothstep(0.78, 0.96, abs(cos(vUv.y * 3.14159 * 28.0)));
              float grid = max(gx, gy);
              float rim = pow(max(1e-4, 1.0 - abs(dot(normalize(vN), normalize(vV)))), 1.35);
              float topGlow = smoothstep(0.18, 0.88, vUv.y);
              vec3 showCol = mix(uC1, uC2, smoothstep(0.15, 0.85, vUv.y) + 0.15 * sin(vUv.x * 6.283 + uTime * 0.7));
              showCol = mix(showCol, vec3(1.0, 0.45, 0.18), uFireK * 0.65);
              vec3 col = mix(showCol * 0.85, vec3(0.95, 0.97, 1.0), topGlow * 0.35 * (0.4 + uHit * 0.6));
              col = mix(col, vec3(0.22, 0.26, 0.35), uHouse * 0.82);
              // \u4E2D\u592E\u4E0B\u6BB5\uFF08Ado \u7AD9\u7ACB\u8655\uFF09\u964D\u4F4E\u906E\u7F69\u4E0D\u900F\u660E\u5EA6\uFF0C\u78BA\u4FDD\u526A\u5F71\u6E05\u6670\u92B3\u5229\uFF1B\u4E0A\u6BB5\u8207\u5169\u5074\u8F2A\u5ED3\u8F03\u4EAE
              float centerClear = mix(0.24, 1.0, smoothstep(0.05, 0.42, vUv.y));
              float alpha = (grid * 0.38 + rim * 0.34 + topGlow * 0.16) * centerClear * mix(0.92 + uHit * 0.18 + uRaise * 0.12, 0.32, uHouse);
              gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
            }`}),be=new ie(new ln(kt.w/2-.03,kt.w/2-.03,kt.h,48,1,!0),Ht);be.position.y=kt.h/2,be.renderOrder=2,Je.add(be)}let bt=Math.max(2,Math.round(kt.h/2.2)+1),Pt=kt.ledMesh?Array.from({length:bt},(Ht,be)=>be===0?.04:be===bt-1?kt.h:be/(bt-1)*kt.h):[.04,kt.h];for(let Ht of Pt){let be=new ie(new ln(kt.w/2,kt.w/2,Ht===kt.h||Ht<.1?.12:.04,40,1,!0),fn);be.position.y=Ht,Je.add(be)}}else{let bt=[];for(let Pt of[.04,kt.h])for(let[Ht,be,Pe,Ge]of[[kt.w,.08,0,-kt.d/2],[kt.w,.08,0,kt.d/2],[.08,kt.d,-kt.w/2,0],[.08,kt.d,kt.w/2,0]])bt.push(Yn(Pe,Pt,Ge,Ht,.08,be));fr(Je,new Re(1,1,1),fn,bt)}if(kt.roof==="flat"){let bt=new ie(kt.shape==="round"?new ln(kt.w/2,kt.w/2,.04,32).toNonIndexed():new Be(kt.w,kt.d),new Ce({color:"#101522",transparent:!0,opacity:.6,side:qe}));kt.shape!=="round"&&(bt.rotation.x=-Math.PI/2),bt.position.y=kt.h,Je.add(bt)}var Mt=n3(),At=e3(),oe=new Ki(new Ni({map:Mt,color:"#5fd4ff",transparent:!0,opacity:.55,blending:Pn,depthWrite:!1,toneMapped:!1}));oe.scale.set(2.3,2.5,1),oe.position.set(0,.95,-.18),Je.add(oe);var ye=nv({U:ut,rimColU:yt,reduce:c}),he=ye.group;he.position.set(0,0,0),Je.add(he);var pe=new Le({uniforms:{...ut,uCol:{value:new $t("#7cc8ff")},uI:{value:.22}},...Ti,vertexShader:`
        varying float vT; varying vec3 vN; varying vec3 vV; varying vec3 vAxis;
        void main() {
          vT = clamp((6.0 - position.y) / 12.0, 0.0, 1.0);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalMatrix * normal;
          vV = -mv.xyz;
          vAxis = normalMatrix * vec3(0.0, -1.0, 0.0);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying float vT; varying vec3 vN; varying vec3 vV; varying vec3 vAxis;
        uniform vec3 uCol; uniform float uI, uHdr;
        ${hl}
        void main() {
          vec3 V = normalize(vV);
          float c = dot(normalize(vAxis), V), ndv = max(dot(normalize(vN), V), 1e-4);
          float profile = pow(ndv, 1.5) * 0.6 + pow(ndv, 4.4) * 0.9;
          float fall = (1.0 - smoothstep(0.74, 1.0, vT)) * smoothstep(0.0, 0.06, vT) / (1.0 + vT * vT * 2.2);
          float a = uI * 1.35 * profile * fall * hazePhase(c) * axialFade(c);
          float gain = mix(min(0.8, a), min(1.85, a * 1.15), uHdr);
          gl_FragColor = vec4(beamColor(uCol, ndv, uHdr) * gain, min(1.0, gain));
          #include <colorspace_fragment>
        }`}),Ee=new ie(new Da(kt.w*.75,12,24,1,!0),pe);Ee.position.set(0,6,0),Je.add(Ee)}let ge=null,Xe=[],Me=s3(),Ze=new $t("#1d222c"),In=new $t("#8892a6"),xn=new $t("#6e788e"),dn=new Rr({matcap:Me,color:Ze}),On=new Rr({matcap:Me,color:In}),Te=new Ce({color:"#28324a"}),ei=Mt,Qe=[],mi=[],qn=[];for(let E of U){let O=P(E.at),dt=(E.yaw||0)*Math.PI/180,J=Math.sin(dt),bt=Math.cos(dt);if(Qe.push(Yn(O.x-J*.24,O.y,O.z-bt*.24,E.w+.28,E.h+.28,.36,dt)),E.w>=4.5){let Ue=Math.min(9,Math.max(2,Math.round(E.w/2.6)));for(let Ie=0;Ie<Ue;Ie++){let an=((Ie+.5)/Ue-.5)*(E.w*.92),Ve=O.x+bt*an-J*.48,je=O.z-J*an-bt*.48;Qe.push(Yn(Ve,O.y,je,.14,E.h+.16,.24,dt))}for(let Ie of[-E.h*.32,E.h*.32])Qe.push(Yn(O.x-J*.52,O.y+Ie,O.z-bt*.52,E.w*.96,.16,.18,dt))}for(let Ue of[-1,1])for(let Ie of[-1,1]){let an=O.x+bt*(Ue*(E.w/2+.12))-J*.18,Ve=O.z-J*(Ue*(E.w/2+.12))-bt*.18;mi.push(Yn(an,O.y+Ie*(E.h/2+.12),Ve,.28,.28,.44,dt))}let Pt=E.feed==="penlight",Ht=Pt?Qw(ut,jw(E.w/E.h,l),E.w/E.h,c):void 0,be=new ie(new Be(E.w,E.h),Ht);Pt||ce.add(be,E.role||(E.feed==="cam"?"side":E.w/E.h<.3?"strip":"wall"),{w:E.w,h:E.h,x:O.x,y:O.y}),be.position.copy(O),be.rotation.y=dt,Z.add(be),Pt&&!ge&&(ge={sc:E,mesh:be,pos:O,art:be.material});let Pe=O.y+E.h/2+.34;mi.push(Yn(O.x-J*.22,Pe,O.z-bt*.22,E.w+.48,.24,.46,dt)),mi.push(Yn(O.x-J*.22,Pe+.24,O.z-bt*.22,E.w+.32,.14,.34,dt));let Ge=Math.max(.55,E.w*.34);for(let Ue of[-1,1]){let Ie=O.x+bt*(Ue*Ge)-J*.24,an=O.z-J*(Ue*Ge)-bt*.24;if(xe.open){let Ve=O.y+E.h/2;if(Ve>.4){let je=O.x+bt*(Ue*Ge)-J*.58,wn=O.z-J*(Ue*Ge)-bt*.58;mi.push(Yn(je,Ve/2,wn,.38,Ve,.38,dt))}}else{Qe.push(Yn(Ie,Pe+.54,an,.46,.52,.42,dt));let je=re(Ie,an)-(Pe+.78);je>.4&&qn.push(Yn(Ie,Pe+.78+je/2,an,1,je,1))}}if(E.w>=3&&E.h>=2.5){let Ue=new Ce({map:ei,color:"#3898e8",transparent:!0,opacity:.06,blending:Pn,depthWrite:!1,side:qe,toneMapped:!1}),Ie=new ie(new Be(E.w*1.48,E.h*1.42),Ue);Ie.position.set(O.x-J*.52,O.y,O.z-bt*.52),Ie.rotation.y=dt,Ie.layers.set(2),Z.add(Ie),Xe.push({mat:Ue,isMain:E.feed==="penlight"})}}fr(Z,new Re(1,1,1),dn,Qe);let dr=(E,O,dt,J,bt)=>n.some(Pt=>Pt.kind!=="floor"&&Pt.y<bt&&Pt.x>E-.4&&Pt.x<O+.4&&Pt.z>dt-.4&&Pt.z<J+.4),Mn=A(F.setback+F.d),gs=[2.5,5.5,8.5],Ye=Mn-1.2,zn=[-1,1].map(E=>{let O=E*(F.w/2+1.2);return dr(O-.5,O+.5,Ye-.5,Ye+.5,F.h+10)?E*(F.w/2-.8):O});for(let E of zn){let O=Math.abs(E)>F.w/2?0:F.h,dt=F.h+9.1;for(let J of[-.28,.28])mi.push(Yn(E,(O+dt)/2,Ye+J,.07,dt-O,.07));for(let J=O+.6;J<dt;J+=1.1)mi.push(Yn(E,J,Ye,.05,.05,.56))}fr(Z,new Re(1,1,1),On,mi),fr(Z,new ln(.04,.04,1,5),Te,qn);let Hn=new sn;Hn.visible=!1,Z.add(Hn);let bn=F.w+4,Bn=r3(bn),Ei=new Rr({matcap:Me,color:xn,alphaMap:Bn,alphaTest:.45,side:qe}),Mi=Math.max(16,...U.filter(E=>Math.abs(E.at[0])-E.w/2<F.w/2+2).map(E=>E.at[1]+E.h/2+1));ae.truss=Mi;let Zd=new ie(new Re(bn,.65,.65),Ei);Zd.position.set(0,Mi+.3,A(F.setback+3)),lt.add(Zd);let $d=new ie(new Re(bn,.52,.52),Ei);$d.position.set(0,Mi+.35,Mn-.3),lt.add($d);let pr=F.w>=50?5:3,Jd=Mi+.45,jd=Mn+2.2,Xo=Math.min(8.5,F.w*.16),wh=[],Yo=[],Qd=[];for(let E=0;E<pr;E++){let O=pr>1?E/(pr-1)*2-1:0,dt=O*(F.w*.38),J=Math.min(xe.open?Jd+1.2:re(dt,jd)-1.2,Jd+Math.abs(O)*.35),bt=jd+(1-Math.abs(O))*1.1,Pt=-O*.22;wh.push({x:dt,y:J,z:bt,yaw:Pt,w:Xo}),Yo.push(Yn(dt,J+.24,bt,Xo,.34,.42,Pt));let Ht=new ie(new Re(Xo*.94,.1,.06),ee);if(Ht.position.set(dt,J+.04,bt+.22),Ht.rotation.y=Pt,Ht.raycast=Sh,lt.add(Ht),xe.open){let be=Math.max(1.2,bt-(Mn-.3));Yo.push(Yn(dt,J+.35,(bt+Mn-.3)/2,.22,.24,be))}else for(let be of[-1,1]){let Pe=dt+Math.cos(Pt)*be*(Xo*.36),Ge=bt-Math.sin(Pt)*be*(Xo*.36),Ue=re(Pe,Ge)-(J+.4);Ue>.5&&Qd.push(Yn(Pe,J+.4+Ue/2,Ge,1,Ue,1))}}if(xe.open){let E=Mi+.35;for(let O of[-1,1])Yo.push(Yn(O*(F.w/2+.4),E/2,Mn-.3,.38,E,.38)),Yo.push(Yn(O*(F.w/2+.4),Mi+.35,(A(F.setback+3)+Mn-.3)/2,.32,.34,Math.abs(Mn-.3-A(F.setback+3))))}if(fr(lt,new Re(1,1,1),On,Yo),fr(lt,new ln(.035,.035,1,5),Te,Qd),F.header){let E=A(F.setback+(F.header.z||1.8)),O=F.header.y||Mi-.2,dt=new ie(new Re(F.header.w,.36,.42),On);dt.position.set(0,O+.22,E),lt.add(dt);let J=new ie(new Re(F.header.w,.16,.08),ee);J.position.set(0,O,E+.24),lt.add(J)}let rv=u?10:14,Th=new ie(new Be(1,1),ng(ut,rv,[F.w-2,F.h*.8]));Th.scale.set(F.w-2,F.h*.8,1),Th.position.set(0,F.h/2,Mn+.04),Hn.add(Th);let Il=ge?ge.sc.w:20,Ah=ge?ge.pos.y+ge.sc.h/2:12.6,ov=ge?ge.pos.z:A(1);ge&&(ut.uCen.value=[ge.pos.x,ge.pos.y]);let av=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]];for(let E of F.panels===!1?[]:[-1,1]){let O=Il/2+.8;for(let[dt,J,bt]of av){let Pt=E*(O+dt/2),Ht=ov-.4-bt;if(dr(Pt-dt/2,Pt+dt/2,Ht-.2,Ht+.2,Ah+J))break;let be=xe.open?Ah+J:Math.min(Ah+J,re(Pt,Ht)-1),Pe=new ie(new Be(1,1));ce.add(Pe,"panel",{w:dt,h:be-F.h,x:Pt,y:(F.h+be)/2,group:"panels"}),Pe.scale.set(dt,be-F.h,1),Pe.position.set(Pt,(F.h+be)/2,Ht),Hn.add(Pe),O+=dt+.4}}ce.finalize();let qo=new To("#5fd4ff",0,160*H,2);qo.position.set(0,Math.min(20,Mi+2),Mn+Math.min(18,L*.2)),Z.add(qo);let lv=[[-(F.w/2-1.5),1],[F.w/2-1.5,1],[-(F.w/2-6),1],[F.w/2-6,1],[-(Il/2+1),0],[Il/2+1,0]],Eh=cg(ut,lv.map(([E,O])=>({x:E,y:F.h+(!O&&fe&&Math.abs(E)<fe.w/2+.5?fe.h:0),z:O?Mn-1:A(F.setback+1),sx:O?2.2:1.8,sy:O?10:8})));Eh.visible=!1,Hn.add(Eh);let Ch=u?pr*2:pr*3,ks=dg(Hn,ut,u?{truss:8,pod:Ch,mh:8,up:8,back:6,boom:4,follow:2}:{truss:14,pod:Ch,mh:14,up:14,back:10,boom:6,follow:2},{scale:1.65,tier:u?1:2,reduce:c}),cv=kt.at[2]-kt.d/2,uv=Math.min(1/0,...(fe&&fe.boxes||[]).map(E=>Math.abs(E.x)-E.w/2-.2)),hv=A(Math.min(F.setback+1.2,cv-.35)),h3=Math.min(kt.w/2+2.2,uv,fe?fe.w/2-.4:1/0),Rh=[];if(fe){let E=F.setback+(fe.z||0);Rh.push({x0:-fe.w/2,x1:fe.w/2,z0:A(E),z1:A(E+fe.d),y:F.h+fe.h})}Rh.push({x0:-F.w/2,x1:F.w/2,z0:A(F.setback),z1:Mn,y:F.h});let fv=new W(He.x,He.y+kt.h+1.2,He.z),Ll=Math.max(1,Math.round(Ch/pr));ks.beams.forEach(E=>{let{kind:O,i:dt,n:J}=E.userData,bt=(dt-(J-1)/2)/Math.max(1,(J-1)/2);if(O==="truss")E.position.set(bt*(F.w/2),Mi,Mn-.3);else if(O==="pod"){let Pt=Math.min(pr-1,Math.floor(dt/Ll)),Ht=Ll>1?dt%Ll/(Ll-1)*2-1:0,be=wh[Pt];E.position.set(be.x+Math.cos(be.yaw)*Ht*(be.w*.38),be.y,be.z-Math.sin(be.yaw)*Ht*(be.w*.38))}else if(O==="mh")E.position.set(bt*(F.w/2-1.4),F.h+.14,Mn+.08);else if(O==="up")E.position.set(bt*(F.w/2-.8),.16,Mn+.55);else if(O==="back"){let Pt=Math.max(1,J/2),Ht=dt>=Pt,be=Pt>1?dt%Pt/(Pt-1):.5,Pe=Math.min(F.w*.42,Math.max(Il*.46,kt.w*.7)),Ge=F.w/2-.6,Ue=(Ht?1:-1)*(Pe+be*Math.max(1.5,Ge-Pe));E.position.set(Ue,.16,Mn+.95)}else if(O==="boom")E.position.set(zn[dt%2],F.h+gs[Math.floor(dt/2)],Ye);else{let Pt=Math.min(k-6,we-4),Ht=(dt?1:-1)*Math.min(30,j-8);E.position.set(Ht,Math.min(20,re(Ht,Pt)-2),Pt)}}),ks.placeLenses();let tp=qt.shape==="circle"&&qt.r?{x:j,z:we,r:qt.r-2,cx:me,cz:Wt}:{x:j,z:we},Hs=mg({scene:Z,stage:lt,U:ut,st:F,mainScreen:ge,cagePos:He,front:Mn,trussY:Mi,zBack:k,venue:t,seats:n,fxCfg:p.fx,roofY:xe.open?null:re,roofBounds:tp,mobile:u,reduce:c,silhouetteTex:At,glowTex:Mt}),Bi=vg({scene:Z,camera:Nt,U:ut,st:F,front:Mn,trussY:Mi,zBack:k,venue:t,towers:[...zn.flatMap(E=>[4,7].map(O=>[E,F.h+O,Ye+.3])),...wh.map(E=>[E.x,E.y-.05,E.z+.25])],backHaze:{x:He.x,y:He.y,z:hv+.12,w:Math.max(7,kt.w*1.45),h:Math.max(5.5,kt.h*1.15)},mobile:u,reduce:c,glowTex:Mt}),ji=jm(xt,{mobile:u}),Dl=[1,.85,.7],Or=u?1:0,zr=Dl[Or],ni=sv.default.createLighting({reduce:c}),dv=new $t("#ffb45e"),mr=new $t,pv=Math.min(F.w*.3,kt.w/2+7),mv=A(F.setback+Math.min(F.d-2,kt.at[2]-F.setback+kt.d/2+1.4)),Nl=-99,Br=99,Ph=0,cn=1,ep=1,gi=!1,Ih=null,Lh=-1,Dh=u?1:2,vs=0,Dn=Dh,xs=null,Ko=!1;function np(E){let O=Km(ut,E&&E.length?E:["#02b4f5","#f8fafc"]);ee.uniforms.uMono.value=new Set(O.map(dt=>dt.toLowerCase())).size<2?1:0,ks.setColors(O)}np(["#02b4f5","#f8fafc"]);function gv(E){let O=c?0:E*2,dt=O-Math.floor(O);return{t:E,swing:O,amp:.42,hit:c?0:Math.exp(-dt*3.2),raise:.35,colIdx:Math.floor(O/2),bright:1,clap:0,clapPulse:0,jump:0}}let vv=new $t("#fff3e2"),xv=new $t("#7f93d8"),yv=new $t("#a89f92"),_v=new $t("#1d202b"),Mv=new $t(xe.open?"#090f1d":"#15161a"),bv=new $t("#020308"),Sv=new $t("#c8b078"),wv=new $t("#f5c86b"),Tv=new $t("#247a58"),Av=new $t("#34e09e"),Ev=new $t("#ff6b2b"),ip=new $t("#101c32"),bi=new $t,sp=new $t,Cv=new $t,$e={active:!1,c1:new $t("#02b4f5"),c2:new $t("#5fd4ff"),hex1:null,hex2:null,luma:.6,vivid:!1},Fl={},Ul={};function Rv(E,O,dt){if(!E){$e.active=!1,$e.vivid=!1,$e.hex1=$e.hex2=null,C.uVidMix.value=0,at.uVidMix.value=0;return}$e.active=!0,$e.c1.setRGB(E[0],E[1],E[2]),O?$e.c2.setRGB(O[0],O[1],O[2]):$e.c2.copy($e.c1),$e.luma=Cn.clamp(dt??.6,0,1),$e.c1.getHSL(Fl),$e.c2.getHSL(Ul);let J=Ul.l>Fl.l?$e.c2:$e.c1,bt=Ul.l>Fl.l?Ul:Fl;$e.vivid=bt.s>.52&&bt.l>.24&&$e.luma>.24,$e.hex1="#"+J.getHexString(),$e.hex2="#"+(J===$e.c2?$e.c1:$e.c2).getHexString(),C.uVidCol.value.copy(J),C.uVidMix.value=1,C.uVidLuma.value=$e.luma,at.uVidCol.value.copy(J),at.uVidMix.value=1,at.uVidLuma.value=$e.luma}function Pv(E,O){if(cn+=(ep-cn)*Math.min(1,O*(c?60:2.5)),Et.house&&Et.show){let Oe=cn<.5;Oe!==(ot==="show")&&(ot=Oe?"show":"house",Z.environment=Oe?Et.show:Et.house);let Tn=Math.min(1,Math.abs(cn-.5)*4),Fn=Oe?.48+(xs?(xs.hit||0)*.14:0):.44;Z.environmentIntensity=Fn*(.18+.82*Tn)}le.intensity=.16+1.48*cn,le.color.copy(xv).lerp(vv,cn),le.groundColor.copy(_v).lerp(yv,cn),It&&It.lightsMat&&(It.lightsMat.opacity=.05+.87*cn),Ft&&Ft.color.setScalar(.1+.9*cn),w&&(w.color.copy(wv).lerp(Sv,cn),w.opacity=.72-.47*cn),V&&V.color.copy(Av).lerp(Tv,cn),ut.uHouse.value=cn,Ot.intensity=1.5*cn,Z.background.copy(bv).lerp(Mv,cn),Z.fog.color.copy(Z.background),Z.fog.density=Jt+(Vt-Jt)*(1-cn);let dt=.32+.68*cn;if(dn.color.copy(Ze).multiplyScalar(dt),On.color.copy(In).multiplyScalar(dt),Ei.color.copy(xn).multiplyScalar(dt),ge){let Oe=Lh<0?1:Math.min(1,(E-Lh)/900),Tn=gi&&!c&&Oe<1?Oe<.35?Math.floor(Oe*26)%2?.85:.12:.35+.65*(Oe-.35)/.65:.22+.78*(1-cn),Fn=gi&&Oe>=1?Math.max(Tn,1-cn*.78):Tn;ge.art.uniforms&&ge.art.uniforms.uLvl?ge.art.uniforms.uLvl.value=Fn:ge.art.color&&ge.art.color.setScalar(Fn),ce.setLevel(Fn)}if(ys>=0&&zh(O),Ol.visible=!(Nn==="over"&&G!=="level"&&!gi),Hn.visible=jo.visible=gi||cn<.98,!Hn.visible){Xt.color.set("#7cc8ff"),Xt.intensity=.45,_n.color.set("#5fd4ff"),_n.intensity=44,qo.intensity=0,yt.value.set("#5fd4ff"),fn.emissive.copy(ip),fn.emissiveIntensity=.24,pe.uniforms.uCol.value.set("#7cc8ff"),pe.uniforms.uI.value=.22,oe.material.color.set("#5fd4ff"),oe.material.opacity=.45,oe.position.set(0,.95,-.18),ye.reset();let Oe=.055*(.4+.6*ce.level());for(let Fn of Xe)Fn.mat.color.set("#3898e8"),Fn.mat.opacity=Oe;Hs.update(O,gi,null,cn);let Tn=K*(ji.supported&&Dn>0&&1-cn>=.04?zr:1);Bi.update(O,!1,null,{house:cn,mode:Nn,cmp:Sn,pr:Tn}),xs=null,vs=0,ni.reset(),ut.uWarmHeat.value=0,ut.uStrobeK.value=0,ut.uBlackout.value=0,ut.uHdr.value=0,Ko&&Nn==="seat"&&mn&&!Gn&&!ci&&(Ko=!1,Ys()),Nn!=="ado"&&(he.visible=!0,oe.visible=!0),ce.update(E,O,null,!1);return}let J=E/1e3,bt=Ih&&Ih(J)||gv(J);xs=bt,Zm(ut,bt),ce.update(E,O,bt,gi),bt.fire?(Nl=bt.t,Br=.02,vs=Math.max(vs,.95)):Nl>bt.t+.5?(Nl=-99,Br=99):Br<3&&(Br+=O),vs=Math.max(0,vs-O*1.9),Ph=bt.t,Eh.visible=ug(ut,Br);let Pt=$e.active?{active:!0,c1:$e.hex1,c2:$e.hex2,luma:$e.luma,vivid:$e.vivid}:null,Ht=ni.step(bt,ce.currentSeg(),ut.uFireK.value,O,Pt);Hs.update(O,gi,bt,cn,Ht.laserGain,Ht);let be=K*(ji.supported&&Dn>0&&1-cn>=.04?zr:1);Bi.update(O,gi,bt,{house:cn,mode:Nn,cmp:Sn,pr:be,light:Ht}),ee.uniforms.uBarMode.value=Ht.barMode||0,ee.uniforms.uBarAccent.value.set(Ht.c2||"#eef6ff");for(let Oe of Yt.list){let Tn=Ht.solo<0&&Oe.role==="guitar"||Ht.solo>0&&Oe.role==="bass";Oe.mesh.material.uniforms.uRim.value=Tn?1.45:Oe.baseRim}if(Nn!=="ado"){let Oe=!Hs.isRoam();he.visible=Oe,oe.visible=Oe}let Pe=ut.uFireK.value,Ge=bt.hit||0,Ue=bt.raise||0,Ie=$e.active?.8+Math.min(.38,$e.luma*.68):1;bi.copy(ut.uC1.value),Ht.c1?(sp.set(Ht.c1),bi.copy(sp),$e.active&&bi.lerp($e.c2,.2)):$e.active&&bi.lerp($e.c2,.45),bi.lerp(Ev,Pe*.78),yt.value.copy(bi);let an=1-cn,Ve=Ht.blackout?.12:.42+Ht.energy,je=Ht.blinderThermal;ut.uStageCol.value.copy(bi),ut.uWarmHeat.value=je,ut.uBeamSweep.value=Ht.sweep,ut.uStrobeK.value=Ht.strobe,ut.uBlackout.value=Ht.blackout,mr.copy(bi).lerp(dv,Math.min(.82,je*1.15)),Z.fog.color.lerp(mr,an*Math.min(.14,.09*Ve+Pe*.08+je*.05)),Z.fog.density=Jt+(Vt*(.9+.25*Ve+Pe*.32)-Jt)*an,le.groundColor.lerp(mr,an*(.24+Ge*.14+Pe*.32)*Math.min(1,Ve)),le.color.lerp(mr,an*(.16+Ge*.1+Pe*.22+je*.2)*Math.min(1.2,Ve)),le.intensity+=an*((Ge*.08+Ue*.05+Pe*.14)*Ie*Ve+je*.12),Xt.color.copy(bi),Xt.intensity=(.95+Ge*.95+Ue*.55+Pe*1.4)*Ie*Ve,_n.color.copy(bi),_n.intensity=(56+Ge*56+Ue*32+Pe*88)*Ie*Ve,qo.color.copy(mr),qo.intensity=an*((38+Ge*42+Ue*24+Pe*78)*Ie*Ve+je*110+Ht.strobe*46),fn.emissive.copy(ip).lerp(bi,.55+Ge*.35+Pe*.4),fn.emissiveIntensity=(.42+Ge*.45+Ue*.22+Pe*.75)*Ie*Ve,Ht.c2||Ht.c1?pe.uniforms.uCol.value.copy(Cv.set(Ht.c2||Ht.c1)):pe.uniforms.uCol.value.copy($e.active?$e.c2:bi),pe.uniforms.uI.value=Ht.cageCone*(.85+Ge*.35+Pe*.4)*Ie,oe.material.color.copy(bi),oe.material.opacity=(.12+Ht.back*.62+Ge*.2+Pe*.3)*Math.min(1.25,Ie)*(Ht.blackout?.2:1);let wn=ce.level();for(let Oe of Xe)Oe.mat.color.copy(Oe.isMain&&$e.active?$e.c1:bi),Oe.mat.opacity=((Oe.isMain?.24:.28)*wn+Ge*.14+Ue*.07+Pe*.12)*Ie;if(ye.update(J,bt,gi),!c){let Oe=Math.sin(bt.swing*Math.PI*.5)*(.045+Ue*.04),Tn=Ge*.026+(bt.jump||0)*Math.abs(Math.sin(bt.swing*Math.PI))*.14;oe.position.set(Oe,.95+Tn,-.18)}ks.update(bt,{light:Ht,dt:O,floorY:0,decks:Rh,apex:fv,roofY:xe.open?null:re,roofBounds:tp,follow:(Oe,Tn,Fn)=>Ht.solo<0&&Yt.guitar?Fn.set(Yt.guitar.x+Math.sin(Tn.t*.4+Oe.userData.ph)*.5,F.h+1,Yt.guitar.z):Ht.solo>0&&Yt.bass?Fn.set(Yt.bass.x+Math.sin(Tn.t*.4+Oe.userData.ph)*.5,F.h+1,Yt.bass.z):Fn.set((Oe.userData.i?1:-1)*pv+Math.sin(Tn.t*.21+Oe.userData.ph)*1.2,F.h+.9,mv+Math.sin(Tn.t*.17+Oe.userData.ph)*.6)})}let Nh=1280,Zo=new Ce({color:0,transparent:!1,opacity:0,blending:Ds,fog:!1}),$o="art",li=null,Gs=null,Fh=0,Vs=null,rp=new Ne,op=new Ne,ap=new Ne,Iv=new Ne,lp=new W;function Lv(){li||(li=document.createElement("div"),li.className="venue-css3d",li.setAttribute("aria-hidden","true"),Object.assign(li.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(li,xt.domElement))}function Dv(E,O={}){if(!ge)return;let{sc:dt,mesh:J}=ge;if(Gs&&(Gs.remove(),Gs=null),$o=E,E==="video"&&O.el){Lv();let bt=O.el;Fh=Math.round(Nh*dt.h/dt.w),Object.assign(bt.style,{position:"absolute",left:"0",top:"0",width:Nh+"px",height:Fh+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),li.appendChild(bt),Gs=bt,J.material=Zo,li.hidden=!1}else li&&(li.hidden=!0),E==="lyrics"?(Vs||(Vs=t3(dt.w/dt.h)),Vs.draw(O),J.material=Vs.material):J.material=ge.art}function Nv(){let{sc:E,mesh:O}=ge,dt=i.clientWidth,J=i.clientHeight;O.updateMatrixWorld(),Nt.updateMatrixWorld(),lp.setFromMatrixPosition(Nt.matrixWorld).applyMatrix4(Iv.copy(O.matrixWorld).invert());let bt=lp.z>.05;if(O.material=bt?Zo:ge.art,!bt||!dt||!J){Gs.style.visibility="hidden";return}rp.set(E.w/Nh,0,0,-E.w/2,0,-E.h/Fh,0,E.h/2,0,0,1,0,0,0,0,1),ap.set(dt/2,0,0,dt/2,0,-J/2,0,J/2,0,0,1,0,0,0,0,1),op.multiplyMatrices(Nt.projectionMatrix,Nt.matrixWorldInverse).multiply(O.matrixWorld).multiply(rp).premultiply(ap);let Pt=op.elements;Pt[2]=0,Pt[6]=0,Pt[10]=1,Pt[14]=0,Gs.style.transform="matrix3d("+Pt.map(Ht=>+Ht.toPrecision(9)).join(",")+")",Gs.style.visibility="visible"}function Fv(E){$o==="lyrics"&&Vs&&Vs.draw(E)}let Qi=[];for(let E=0;E<n.length;E++)y.has(n[E].block)||Qi.push(E);let Uh=u?6e3:3e4,cp=u?14:22,up=cp*cp,Uv=u?16:36,Jo=Math.min(Uh,Qi.length),ts=Dd({aBase:3,aSeed:4,aMeta:2},Jo),kr=Dd({aSeed:4},Jo);kr.setAttribute("aBase",ts.attributes.aBase),kr.setAttribute("aMeta",ts.attributes.aMeta);let Ol=new ie(ts,yg(ut,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),jo=new ie(kr,_g(ut,{billboard:!0,near:[.45,.95]}));Ol.frustumCulled=jo.frustumCulled=!1,Ol.renderOrder=-1,jo.renderOrder=2,jo.visible=!1,Z.add(Ol,jo);let Hr=E=>{let O=Math.imul(E^2654435769,2246822507);return O^=O>>>13,O=Math.imul(O,3266489909),O^=O>>>16,(O>>>0)/4294967296};Qi.sort((E,O)=>Hr(E*7+5)-Hr(O*7+5));let Oh=0,ys=-1,hp=!1,Qo=null,Ov=7e3;function zh(E=0){let O=Oh;if(ys>=0&&!c&&!gi){ys+=Math.max(0,E)*1e3;let dt=Math.min(1,ys/Ov);O=Math.round(Oh*(1-Math.pow(1-dt,2))),dt>=1&&(ys=-1)}else ys=-1;ts.instanceCount=kr.instanceCount=O}function zv(E,O){let dt=ut.uSkipA.value,J=ut.uSkipB.value;E?(dt[0]=E.x,dt[1]=E.y,dt[2]=E.z):dt[0]=dt[1]=dt[2]=1e9,O?(J[0]=O.x,J[1]=O.y,J[2]=O.z):J[0]=J[1]=J[2]=1e9}function zl(E,O){zv(E,O);let dt=Qi.length>Uh;if(hp){if(!E&&!Qo)return;if(E&&Qo){let Ve=E.x-Qo[0],je=E.z-Qo[1];if(Ve*Ve+je*je<Uv)return}}hp=!0,Qo=E?[E.x,E.z]:null;let J=ts.attributes.aBase.array,bt=ts.attributes.aSeed.array,Pt=ts.attributes.aMeta.array,Ht=kr.attributes.aSeed.array,Pe=Math.max(.05,(Uh-(u?600:2800))/Math.max(1,Qi.length)),Ge=E?E.x:0,Ue=E?E.z:0,Ie=0,an=(Ve,je)=>{let wn=r?r[Ve]:1.65,Oe=wn/1.65,Tn=Hr(Ve*3+1),Fn=Hr(Ve*3+2),qs=je.row+je.num,sa=Ie*2,Zh=Ie*3,Ks=Ie*4;J[Zh]=je.x,J[Zh+1]=je.y,J[Zh+2]=je.z,Pt[sa]=je.yaw,Pt[sa+1]=wn,bt[Ks]=Tn,bt[Ks+1]=qs,bt[Ks+2]=Fn,bt[Ks+3]=Oe,Ht[Ks]=Tn,Ht[Ks+1]=qs,Ht[Ks+2]=Fn,Ht[Ks+3]=.7+Fn*.2,Ie++};if(E){let Ve=[];for(let wn=0;wn<Qi.length;wn++){let Oe=Qi[wn],Tn=n[Oe],Fn=Tn.x-Ge,qs=Tn.z-Ue,sa=Fn*Fn+qs*qs;sa<up&&Ve.push([Oe,sa])}Ve.sort((wn,Oe)=>Oe[1]-wn[1]);let je=Math.max(0,Jo-Ve.length);for(let wn=0;wn<Qi.length&&Ie<je;wn++){let Oe=Qi[wn],Tn=n[Oe],Fn=Tn.x-Ge,qs=Tn.z-Ue;Fn*Fn+qs*qs<up||dt&&Hr(Oe)>=Pe||an(Oe,Tn)}for(let wn=0;wn<Ve.length&&Ie<Jo;wn++){let Oe=Ve[wn][0];an(Oe,n[Oe])}}else for(let Ve=0;Ve<Qi.length&&Ie<Jo;Ve++){let je=Qi[Ve],wn=n[je];dt&&Hr(je)>=Pe||an(je,wn)}Oh=Ie,zh(0),ts.attributes.aBase.needsUpdate=!0,ts.attributes.aSeed.needsUpdate=!0,ts.attributes.aMeta.needsUpdate=!0,kr.attributes.aSeed.needsUpdate=!0}f&&(ys=0);let Ci=new sn,fp=new ie(new ln(.25,.25,30,12,1,!0),new Ce({color:"#f59e0b",transparent:!0,opacity:.35,blending:Pn,depthWrite:!1,toneMapped:!1}));fp.position.y=15,Ci.add(fp);let dp=new ie(new ln(.9,.9,.06,24),new Ce({color:"#f59e0b",toneMapped:!1}));dp.position.y=.05,Ci.add(dp),Ci.visible=!1,Z.add(Ci);let Sn=null,ls=new Kn(50,1,.2,500*H),gr=Ci.clone(!0);gr.traverse(E=>{E.material&&(E.material=E.material.clone(),E.material.color.set("#5fd4ff"))}),gr.traverse(E=>E.layers.set(1)),Nt.layers.enable(1),Nt.layers.enable(2),ls.layers.enable(2),Nt.layers.enable(4),ls.layers.enable(4),Z.add(gr);let ta=()=>i.clientHeight>i.clientWidth*1.05,ii=new oh(Nt,xt.domElement);ii.target.copy(et),ii.enableDamping=!0,ii.dampingFactor=.08,ii.minDistance=12,ii.maxDistance=170*H,ii.maxPolarAngle=Math.PI/2-.04,ii.update();let Bh=performance.now()+1400,pp=0,pn=(E=800)=>{Bh=Math.max(Bh,performance.now()+E)};ii.addEventListener("change",()=>pn(650));let Nn="over",mn=null,vr=-1,Gr=1.55,xr=0,Ws=0,Ri=hr,Bl=0,Gn=null,_s=new W(...s.cage),kh=He.clone().add(new W(0,ev,0)),mp=80,Hh=()=>Nn==="ado"?kh.clone():new W(mn.x,mn.y+Gr,mn.z),Xs=()=>Nn==="seat"||Nn==="ado",yr=()=>Nn==="ado"?mp:hr,kl=()=>Xs()?+(yr()/Ri).toFixed(2):1,Ms=null,Bv=()=>{let E=(Sn&&!ta()?i.clientWidth/2:i.clientWidth)*Ms.mm;return Cn.clamp(Cn.radToDeg(2*Math.atan(E/2/Ms.dist)),3,yr())},Gh=()=>{Ms&&(Ms=null,Hl=null)},Hl=null;function ki(){Ms&&Xs()&&(Ri=Bv());let E=Nt.aspect||1,O=Xs()?Ri:62;Nt.near=Nn==="over"?1.5:.2,Nt.fov=Math.min(80,Cn.radToDeg(2*Math.atan(Math.tan(Cn.degToRad(O)/2)/E))),Nt.updateProjectionMatrix();let dt=kl();T&&dt!==Hl&&(Hl=dt,T(dt,!!Ms))}function kv(){return new W(Math.sin(xr)*Math.cos(Ws),Math.sin(Ws),Math.cos(xr)*Math.cos(Ws))}function Gl(E){let O=E.clone().sub(Nt.position);xr=Math.atan2(O.x,O.z),Ws=Math.atan2(O.y,Math.hypot(O.x,O.z))}let Hv=E=>Math.atan2(Math.sin(E),Math.cos(E));function Vl(){let E=Hv(xr-Bl),O=Cn.degToRad(150);xr=Bl+Cn.clamp(E,-O,O),Ws=Cn.clamp(Ws,-Cn.degToRad(60),Cn.degToRad(60))}function Ys(E=0,O=0,dt=0){let J=Hh();E&&(J.y+=E),Nt.position.copy(J);let bt=xr+O,Pt=Ws+dt;Nt.lookAt(J.x+Math.sin(bt)*Math.cos(Pt),J.y+Math.sin(Pt),J.z+Math.cos(bt)*Math.cos(Pt))}function Vh(E,O,dt){let J=Nt.position.clone(),bt=Nt.position.clone().add(Nt.getWorldDirection(new W).multiplyScalar(20));if(c){Nt.position.copy(E),Nt.lookAt(O),dt();return}let Pt=J.clone().lerp(E,.5),Ht=new W(Pt.x*.5,Math.max(J.y,E.y)+Math.min(30,J.distanceTo(E)*.35),Pt.z*.5);Gn={t0:performance.now(),dur:1200,fromPos:J,toPos:E,fromLook:bt,toLook:O,ctrl:Ht,done:dt}}function Gv(E){let O=Math.min(1,(E-Gn.t0)/Gn.dur),dt=O<.5?4*O*O*O:1-Math.pow(-2*O+2,3)/2,J=Gn.fromPos.clone().lerp(Gn.ctrl,dt),bt=Gn.ctrl.clone().lerp(Gn.toPos,dt);if(Nt.position.copy(J.lerp(bt,dt)),Nt.lookAt(Gn.fromLook.clone().lerp(Gn.toLook,dt)),O>=1){let Pt=Gn.done;Gn=null,Pt()}}function Wl(E){he.visible=E,oe.visible=E,Ee.visible=E}function Vv(E={}){ci=null,Nn="ado",ea(!1),ii.enabled=!1,D.visible=!1,Gt&&(Gt.visible=!0),Qt&&Qt.mesh&&(Qt.mesh.visible=!0),Ci.visible=!!mn,Wl(!1),Bl=0,Ri=mp;let O=mn?new W(mn.x,mn.y+1,mn.z):new W(0,6,k),dt=()=>{Nt.position.copy(kh),Gl(O),Vl(),Ys(),ki()};E.fly?Vh(kh,O,dt):dt()}let ci=null;function Wv(E,O,dt){let J=E.map(Ht=>new W(Ht.at[0],Ht.at[1]+O,Ht.at[2])),bt=[0];for(let Ht=1;Ht<J.length;Ht++)bt.push(bt[Ht-1]+J[Ht].distanceTo(J[Ht-1]));let Pt=bt[bt.length-1];Nn="walk",ea(!1),Gn=null,ii.enabled=!1,D.visible=!1,Gt&&(Gt.visible=!0),Qt&&Qt.mesh&&(Qt.mesh.visible=!0),Ci.visible=!0,Wl(!0),Ri=hr,ki(),ci={P:J,cum:bt,L:Pt,t0:performance.now(),speed:Math.max(3,Pt/14),done:dt,look:null},vp(ci.t0)}function gp(E){let{P:O,cum:dt}=ci,J=1;for(;J<O.length-1&&dt[J]<E;)J++;let bt=dt[J]>dt[J-1]?(E-dt[J-1])/(dt[J]-dt[J-1]):1;return O[J-1].clone().lerp(O[J],Cn.clamp(bt,0,1))}function vp(E){let O=ci,dt;if(c){let be=Math.min(O.P.length-1,Math.floor((E-O.t0)/1200));dt=O.cum[be]}else dt=Math.min(O.L,(E-O.t0)/1e3*O.speed);let J=gp(dt),bt=gp(Math.min(O.L,dt+5)).setY(J.y),Pt=Cn.clamp(1-(O.L-dt)/6,0,1),Ht=bt.distanceTo(J)<.3?_s.clone():bt.lerp(_s,Pt*Pt);O.look=O.look?O.look.lerp(Ht,c?1:.12):Ht,Nt.position.copy(J),Nt.lookAt(O.look),dt>=O.L&&(!c||E-O.t0>=1200*O.P.length)&&xp()}function xp(){let E=ci&&ci.done;ci=null,Xl({fly:!1}),E&&E()}function Xl(E={}){ci=null,Wl(!0),Nn="seat",ea(!1),ii.enabled=!1,D.visible=!1,Gt&&(Gt.visible=!0),Qt&&Qt.mesh&&(Qt.mesh.visible=!0),Ci.visible=!1,Bl=mn.yaw;let O=Hh(),dt=()=>{Nt.position.copy(O),Gl(_s),Vl(),Ys(),ki()};Ri=hr,E.fly?Vh(O,_s,dt):dt()}function Xv(E={}){ci=null,Wl(!0),Nn="over",ea(!0),Y(),D.visible=!0,Gt&&(Gt.visible=!1),Qt&&Qt.mesh&&(Qt.mesh.visible=!1),Ci.visible=!!mn,ki();let O=vt.clone(),dt=et.clone();if(mn){let bt=new W(mn.x,mn.y,mn.z),Pt=new W(mn.x-_s.x,0,mn.z-_s.z).normalize();O=bt.clone().add(Pt.multiplyScalar(22)).add(new W(0,24,0)),dt=bt.clone().lerp(_s,.45)}let J=()=>{Nt.position.copy(O),ii.target.copy(dt),ii.enabled=!0,ii.update()};E.fly?(ii.enabled=!1,Vh(O,dt,J)):J()}let yp=new $t("#ffffff");function _p(E){if(vr>=0&&zt[vr]){let O=zt[vr];O.mesh.setColorAt(O.localIdx,Dt[vr]||gt[vr]),O.mesh.instanceColor.needsUpdate=!0}if(vr=E,E>=0&&zt[E]){let O=zt[E];O.mesh.setColorAt(O.localIdx,G==="level"?iv:yp),O.mesh.instanceColor.needsUpdate=!0}}function ea(E){G==="level"&&Mp(E||!wt?gt:Lt=Lt||Yv())}function Yv(){let E=new Map;return n.map((O,dt)=>{let J=wt(O);if(!J)return gt[dt];let bt=y.has(O.block),Pt=bt?J+"|b":J;return E.has(Pt)||E.set(Pt,new $t(J).multiplyScalar(bt?.45:1)),E.get(Pt)})}function Mp(E){if(E!==Dt){Dt=E;for(let O=0;O<n.length;O++){let{mesh:dt,localIdx:J}=zt[O];dt.setColorAt(J,O===vr?G==="level"?iv:yp:E[O])}for(let O of Ct)O.instanceColor.needsUpdate=!0}}function qv(E,O){G=O?E||"custom":"level",O?Mp(O.map((dt,J)=>dt?new $t(dt):gt[J])):ea(Nn==="over")}let Si=xt.domElement,Hi=new Map,es=null,Yl=0,bp=hr,na=!1;Si.addEventListener("pointerdown",E=>{if(pn(1e3),ci){xp();return}if(Hi.set(E.pointerId,{x:E.clientX,y:E.clientY}),Hi.size===1&&!na)es={x:E.clientX,y:E.clientY,t:performance.now(),moved:!1};else if(Hi.size>=2){na=!0,es&&(es.moved=!0);let[O,dt]=[...Hi.values()];Yl=Math.hypot(O.x-dt.x,O.y-dt.y),bp=Ri}Xs()&&Si.setPointerCapture(E.pointerId)}),Si.addEventListener("pointermove",E=>{let O=Hi.get(E.pointerId);if(!O)return;pn(800);let dt=E.clientX-O.x,J=E.clientY-O.y;if(O.x=E.clientX,O.y=E.clientY,es&&Math.hypot(E.clientX-es.x,E.clientY-es.y)>6&&(es.moved=!0),!Xs()||Gn)return;if(Hi.size===2){na=!0;let[Pt,Ht]=[...Hi.values()],be=Math.hypot(Pt.x-Ht.x,Pt.y-Ht.y);Yl>0&&be>0&&(Gh(),Ri=Cn.clamp(bp*Yl/be,bh,yr()),ki());return}let bt=Cn.degToRad(Nt.fov)/(Sn&&ta()?Si.clientHeight/2:Si.clientHeight);xr+=dt*bt,Ws+=J*bt,Vl(),Ys()});let Sp=E=>{pn(700),Hi.delete(E.pointerId),Hi.size<2&&(Yl=0),!na&&Hi.size===0&&es&&!es.moved&&performance.now()-es.t<500&&E.type==="pointerup"&&Kv(E),Hi.size||(es=null,na=!1)};Si.addEventListener("pointerup",Sp),Si.addEventListener("pointercancel",Sp),Si.addEventListener("wheel",E=>{pn(800),Xs()&&(E.preventDefault(),Gh(),Ri=Cn.clamp(Ri*Math.exp(E.deltaY*.0015),bh,yr()),ki())},{passive:!1});let Wh=new Ka,wp=new ne;Wh.layers.enable(4);function Kv(E){let O=Si.getBoundingClientRect(),dt=(E.clientX-O.left)/O.width,J=(E.clientY-O.top)/O.height;if(Sn)if(ta()){if(J>.5)return;J*=2}else{if(dt>.5)return;dt*=2}wp.set(dt*2-1,-J*2+1),Wh.setFromCamera(wp,Nt);let bt=Wh.intersectObjects(Ct,!1)[0],Pt=bt&&bt.instanceId!=null?bt.object.userData.globalIndices[bt.instanceId]:-1;Pt>=0&&b&&b(n[Pt])}function Zv(){let E=i.clientWidth,O=i.clientHeight;return ta()?{a:[0,O/2,E,O/2],b:[0,0,E,O/2]}:{a:[0,0,E/2,O],b:[E/2,0,E/2,O]}}function $v(){let{a:E,b:O}=Zv();xt.setScissorTest(!0),Nt.aspect=E[2]/E[3],ki(),xt.setViewport(...E),xt.setScissor(...E),xt.render(Z,Nt),ls.aspect=O[2]/O[3],ls.fov=Math.min(80,Cn.radToDeg(2*Math.atan(Math.tan(Cn.degToRad(hr)/2)/ls.aspect))),ls.updateProjectionMatrix(),xt.setViewport(...O),xt.setScissor(...O),xt.render(Z,ls),xt.setScissorTest(!1),xt.setViewport(0,0,i.clientWidth,i.clientHeight)}function ql(){Sn&&(ls.position.set(Sn.seat.x,Sn.seat.y+Gr,Sn.seat.z),ls.lookAt(_s))}function _r(){pn(600);let E=i.clientWidth,O=i.clientHeight;!E||!O||(xt.setSize(E,O,!1),ji.resize(Math.round(E*K),Math.round(O*K)),Nt.aspect=E/O,ki())}let Tp=new ResizeObserver(_r);Tp.observe(i),_r();let Ap=new W(0,F.h+4.5,A(F.setback+F.d*.45)),Ep=new W,Cp=new W,Xh=new W,Yh=new ne(.5,.5);function Rp(E,O){Ep.copy(Ap).sub(E.position).normalize(),E.getWorldDirection(Cp);let dt=Cp.dot(Ep);if(dt<=.05||ni.state.blackout)return{stageUv:Yh,stageFacing:0,hazeCol:mr,hazeAmt:0};Xh.copy(Ap).project(E),Yh.set(Xh.x*.5+.5,Xh.y*.5+.5);let J=Cn.smoothstep(dt,.05,.72),bt=Math.min(.85,(.42+ni.state.energy*.28+ni.state.blinderThermal*.22+ut.uFireK.value*.28)*O);return{stageUv:Yh,stageFacing:J,hazeCol:mr,hazeAmt:bt}}let qh=!1,Vr=!1,Wr=!1,Kl=!0,Gi=0,Zl=0,$l=0,Jl=0,jl=90,ia=performance.now(),Pp=new IntersectionObserver(E=>{Kl=E[0].isIntersecting,Kl&&!Gi&&Xr()});Pp.observe(i);function Xr(){if(Gi=0,!qh||Vr||Wr||!Kl||document.hidden)return;let E=performance.now(),O=!gi&&cn>.995&&!Gn&&!ci&&ys<0&&!Hi.size&&E>Bh;if(O&&E-pp<90){Gi=requestAnimationFrame(Xr);return}let dt=E-ia;if(ia=E,pp=E,Pv(E,Math.min(.1,Math.max(0,dt)/1e3)),Gn)Gv(E);else if(ci)vp(E);else if(Nn==="over")ii.update();else if(Nn==="seat"&&mn&&gi&&!c&&xs){let J=E/1e3,bt=xs.hit||0,Pt=xs.raise||0,Ht=Bi.getCamOffset(),be=Math.sin(J*1.15)*.0022+Math.sin(J*2.7)*9e-4,Pe=Math.sin(J*1.75)*.014+bt*.012+(xs.jump||0)*Math.abs(Math.sin(xs.swing*Math.PI))*.045+Ht.dy,Ge=vs>.01?vs*vs:0,Ue=be+(Ge?Math.sin(J*48)*.009*Ge:0)+Ht.dYaw,Ie=Math.cos(J*.92)*.0016+bt*.0018*(.5+Pt*.5)+(Ge?Math.cos(J*54)*.008*Ge:0)+Ht.dPitch;Ys(Pe,Ue,Ie),Ko=!0}else Ko&&Nn==="seat"&&mn&&!Gn&&!ci&&(Ko=!1,Ys());if(Ci.visible){let J=Bi.cheerEnergy(),bt=1+J*.45;Ci.scale.set(bt,1+J*.25,bt)}if(ut.uHdr.value=0,ce.render(Nt,i.clientHeight*K,Math.min(100,Math.max(0,dt)),E),Sn){let J=$o==="video"&&ge;J&&(ge.mesh.material=ge.art),li&&(li.style.visibility="hidden"),ut.uHdr.value=0,$v(),J&&(ge.mesh.material=Zo)}else{li&&(li.style.visibility=""),Gs&&Nv();let J=1-cn,bt=ji.supported&&Dn>0&&J>=.04;ut.uHdr.value=bt?1:0,bt?ji.render(Z,Nt,{tier:Dn,showK:J,energy:ni.state.energy,thermal:ni.state.blinderThermal,strobe:ni.state.strobe,time:E/1e3,reduce:c,renderScale:zr,...Rp(Nt,J)}):xt.render(Z,Nt)}if(O)Zl=0,$l=0;else if(jl>0)jl--;else if(dt>0&&dt<=250&&($l+=Math.min(100,dt),++Zl===60)){let J=$l/Zl,bt=ji.supported&&Dn>0&&1-cn>=.04;J>28?(Jl=0,bt&&Or<Dl.length-1?zr=Dl[++Or]:K>1.25?(K=Math.max(1,K-.25),xt.setPixelRatio(K),_r()):J>34&&Dn>1?(Dn=1,Bi.setTier(Dn),ks.setTier(Dn)):J>48&&Dn>0&&(Dn=0,Bi.setTier(Dn),ks.setTier(Dn))):J<24&&(Dn<Dh||K<$||Or>(u?1:0))?++Jl>=2&&(Jl=0,Dn<Dh?(Dn++,Bi.setTier(Dn),ks.setTier(Dn)):K<$?(K=Math.min($,K+.25),xt.setPixelRatio(K),_r()):Or>(u?1:0)&&(zr=Dl[--Or])):Jl=0,Zl=0,$l=0}Gi=requestAnimationFrame(Xr)}let Ip=()=>{!document.hidden&&!Wr&&!Gi&&(ia=performance.now(),Xr())};document.addEventListener("visibilitychange",Ip);let Lp=E=>{E.preventDefault(),Wr=!0,Gi&&(cancelAnimationFrame(Gi),Gi=0),M&&M(E)},Dp=E=>{Wr=!1,ia=performance.now(),_r(),S&&S(E),qh&&!Vr&&Kl&&!document.hidden&&!Gi&&Xr()};if(Si.addEventListener("webglcontextlost",Lp,!1),Si.addEventListener("webglcontextrestored",Dp,!1),v&&(Sn={seat:v},gr.visible=!0,gr.position.set(v.x,v.y,v.z)),m){mn=m,Gr=x,ut.uStand.value=g?1:0;let E=Tt.has(m)?Tt.get(m):n.indexOf(m);_p(E),zl(m,Sn&&Sn.seat),ce.setSeat(m),Ci.position.set(m.x,m.y,m.z),Sn&&ql(),Xl({fly:!1})}else Gr=x,ut.uStand.value=g?1:0,zl(null,Sn&&Sn.seat),Sn&&ql(),Y(),D.visible=!0,Gt&&(Gt.visible=!1),Qt&&Qt.mesh&&(Qt.mesh.visible=!1);function Jv(){return xt.getContext().isContextLost()||xt.info.programs.every(E=>E.isReady())}xt.compile(Z,Nt);let jv=performance.now(),Mr=0,Kh=!1;function Qv(){if(Vr||Wr||c||!ji.supported||!Hs.prewarm)return;let E=()=>{if(Mr=0,!(Vr||Wr)){Hs.prewarm();try{xt.compile(Z,Nt)}catch{}}};typeof requestIdleCallback=="function"?(Kh=!0,Mr=requestIdleCallback(E,{timeout:2500})):(Kh=!1,Mr=setTimeout(E,450))}return{ready:new Promise((E,O)=>{(function dt(){if(Vr){E(!1);return}if(!Jv()&&performance.now()-jv<15e3){setTimeout(dt,10);return}try{qh=!0,ia=performance.now(),pn(1200),Gi||Xr(),Qv(),E(!0)}catch(J){O(J)}})()}),setSeat(E,O,dt={}){pn(1400),mn=E,Gr=O,ut.uStand.value=dt.stand??O>1.3?1:0,_p(Tt.has(E)?Tt.get(E):n.indexOf(E)),zl(E,Sn&&Sn.seat),ce.setSeat(E),Ci.position.set(E.x,E.y,E.z),Xl({fly:!!dt.fly})},setEye(E,O=E>1.3){if(pn(600),Gr=E,ql(),ut.uStand.value=O?1:0,Nn==="seat"&&mn&&!Gn){let dt=kv();Nt.position.copy(Hh()),Gl(Nt.position.clone().add(dt)),Ys()}},setMode(E,O={}){pn(1400),E==="seat"&&mn?Xl(O):E==="over"?Xv(O):E==="ado"&&Vv(O)},getState(){return{mode:Nn,flying:!!Gn||!!ci,crowd:ts.instanceCount,compare:Sn&&`${Sn.seat.block}-${Sn.seat.row}-${Sn.seat.num}`,split:Sn?ta()?"v":"h":null,cam2:Sn?ls.position.toArray().map(E=>+E.toFixed(2)):null,seat:mn&&`${mn.block}-${mn.row}-${mn.num}`,camera:Nt.position.toArray().map(E=>+E.toFixed(2)),fov:+Nt.fov.toFixed(1),pixelRatio:K,show:gi,house:+cn.toFixed(2),fire:ut.uFireK.value>0,screen:$o,heat:G,venueFx:Hs.state(),immersion:Bi.state(),lighting:{cue:ni.state.cue,preset:ni.state.preset,thermal:+ni.state.blinderThermal.toFixed(2),laser:+ni.state.laserGain.toFixed(2),energy:+ni.state.energy.toFixed(2),blackout:ni.state.blackout,bloom:ji.supported&&Dn>0&&1-cn>=.04,...ks.state()},draw:xt.info.render.calls,perf:{tier:Dn,pixelRatio:K,bloomScale:zr},videoColor:$e.active,led:ce.state(),sides:ce.state().side.map(()=>+ce.level().toFixed(2)),dir:Nt.getWorldDirection(new W).toArray().map(E=>+E.toFixed(2))}},setShow(E,O){pn(1500),E&&!gi&&(Lh=performance.now(),ys=-1,zh(0),jl=Math.max(jl,45)),gi=!!E,ep=E?0:1,O!==void 0&&(Ih=O)},setCompare(E){pn(800),Sn=E?{seat:E}:null,gr.visible=!!E,E&&(gr.position.set(E.x,E.y,E.z),ql()),zl(mn,E),E||_r()},snapshot(E=1200){let O=xt.domElement;if(!O.width||!O.height)return null;let dt=$o==="video"&&ge;dt&&(ge.mesh.material=ge.art);try{Sn&&(Nt.aspect=i.clientWidth/i.clientHeight,ki());let J=1-cn;ji.supported&&Dn>0&&J>=.04?(ut.uHdr.value=1,ji.render(Z,Nt,{tier:Dn,showK:J,energy:ni.state.energy,thermal:ni.state.blinderThermal,strobe:ni.state.strobe,reduce:c,...Rp(Nt,J)})):(ut.uHdr.value=0,xt.render(Z,Nt));let bt=Math.min(1,E/O.width),Pt=document.createElement("canvas");Pt.width=Math.round(O.width*bt),Pt.height=Math.round(O.height*bt);let Ht=Pt.getContext("2d");return Ht.fillStyle="#020308",Ht.fillRect(0,0,Pt.width,Pt.height),Ht.drawImage(O,0,0,Pt.width,Pt.height),Pt}finally{dt&&(ge.mesh.material=Zo)}},zoom(E){return pn(600),Gh(),Xs()?(Ri=Cn.clamp(yr()/Math.max(1,E),bh,yr()),ki(),kl()):1},zoomMax:()=>+(hr/bh).toFixed(2),lifeSize(E){return pn(600),Ms=E&&E.mm>0&&E.dist>0?{mm:E.mm,dist:E.dist}:null,!Ms&&Xs()&&(Ri=yr()),Hl=null,ki(),kl()},isLife:()=>!!Ms,getZoom:kl,walk(E,O,dt){pn(1200),mn&&E&&E.length>1&&Wv(E,O,dt)},look(E){pn(600),!(Nn!=="seat"||!mn||Gn)&&(Gl(E==="screen"&&s.screen?new W(...s.screen):_s),Vl(),Ri=hr,Ys(),ki())},setPen:E=>(pn(600),np(E)),setVideoColor:(E,O,dt)=>(pn(600),Rv(E,O,dt)),setHeat:(E,O)=>(pn(600),qv(E,O)),setRoam:E=>(pn(800),Hs.setRoam(E)),setLedChart:E=>(pn(600),ce.setChartMode(E)),setScreen:(E,O)=>(pn(600),Dv(E,O)),setScreenText:E=>(pn(600),Fv(E)),setSideText:E=>(pn(600),ce.setLine(E)),setSideSong:E=>(pn(600),ce.setSong(E)),setSideInfo:E=>(pn(600),ce.setInfo(E)),fire(){pn(1200),Nl=Ph>0?Ph:performance.now()/1e3,Br=.02,vs=1,Hs.triggerWater(),Bi.launchConfetti()},cheer:(E,O)=>(pn(800),Bi.cheer(E,O)),pump:()=>(pn(800),Bi.pump()),confetti:()=>(pn(1200),Bi.launchConfetti()),resize:_r,dispose(){Vr=!0,cancelAnimationFrame(Gi),Gi=0,Mr&&(Kh&&typeof cancelIdleCallback=="function"?cancelIdleCallback(Mr):clearTimeout(Mr),Mr=0),document.removeEventListener("visibilitychange",Ip),Si.removeEventListener("webglcontextlost",Lp),Si.removeEventListener("webglcontextrestored",Dp),Tp.disconnect(),Pp.disconnect(),ii.dispose(),ce.dispose(),ji.dispose(),Z.environment=null,Et.dispose();let E=new Set,O=new Set,dt=new Set,J=Pt=>{Pt&&Pt instanceof si&&!dt.has(Pt)&&(dt.add(Pt),Pt.dispose())},bt=Pt=>{if(!(!Pt||O.has(Pt))){O.add(Pt);for(let Ht of["map","alphaMap","matcap","emissiveMap","normalMap","bumpMap","roughnessMap","metalnessMap","aoMap","envMap"])J(Pt[Ht]);if(Pt.uniforms)for(let Ht of Object.values(Pt.uniforms))Ht&&Ht.value&&J(Ht.value);Pt.dispose()}};Z.traverse(Pt=>{Pt.geometry&&!E.has(Pt.geometry)&&(E.add(Pt.geometry),Pt.geometry.dispose()),Array.isArray(Pt.material)?Pt.material.forEach(bt):bt(Pt.material)}),bt(Zo),ge&&bt(ge.art),Vs&&bt(Vs.material),J(Me),J(Bn),J(nt),J(mt),J(Ut),J(Mt),J(At),xt.dispose(),Si.remove(),li&&li.remove()}}}function _i(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Jw(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),o=Math.ceil(n/r),[a,l]=_i(r*s,o*s),c=s/2,u=s*(56/128),f=s*(104/128),d=new Float32Array(n*3),h=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let T=0;T<n;T++){let[M,S]=e[T],p=T%r,y=Math.floor(T/r),_=p*s+c,R=y*s+c,A=t&&t[M]||M;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(_,R,u,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let I=Math.round(s*(A.length>1?50:64)/128);l.font=`700 ${I}px system-ui, sans-serif`;let B=l.measureText(A).width;B>f&&(I=Math.floor(I*f/B),l.font=`700 ${I}px system-ui, sans-serif`),l.fillText(A,_,R+s*(4/128)),d[T*3]=S.x/S.n,d[T*3+1]=S.y+(S.floor?3:5),d[T*3+2]=S.z/S.n,h[T*3]=p,h[T*3+1]=y,h[T*3+2]=S.floor?2.6:4}let m=new yn(a),x=new Be(1,1),g=new Zi;g.index=x.index,g.setAttribute("position",x.getAttribute("position")),g.setAttribute("uv",x.getAttribute("uv")),g.setAttribute("aPos",new rn(d,3)),g.setAttribute("aCell",new rn(h,3)),g.instanceCount=n;let v=new Le({uniforms:{uMap:{value:m},uGrid:{value:[r,o]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
      attribute vec3 aPos;
      attribute vec3 aCell;
      uniform vec2 uGrid;
      varying vec2 vUv;
      void main() {
        vUv = vec2((aCell.x + uv.x) / uGrid.x, 1.0 - (aCell.y + (1.0 - uv.y)) / uGrid.y);
        vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
        mv.xy += position.xy * aCell.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform sampler2D uMap;
      varying vec2 vUv;
      void main() {
        vec4 c = texture2D(uMap, vUv);
        if (c.a < 0.02) discard;
        gl_FragColor = c;
      }`}),b=new ie(g,v);return b.frustumCulled=!1,b.renderOrder=10,b}function jw(i,t=null){let n=Math.round(1024/i),[s,r]=_i(1024,n);r.clearRect(0,0,1024,n),r.textAlign="center",r.textBaseline="middle",r.shadowColor="rgba(2,180,245,0.65)",r.shadowBlur=Math.round(n*.045),r.fillStyle="#f8fafc",r.font=`900 ${Math.round(n*.165)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36),r.shadowBlur=0;let o='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.056)}px ${o}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.5),r.font=`500 ${Math.round(n*.034)}px ${o}`,r.fillStyle="rgba(248,250,252,.78)",r.fillText(t.sub,1024/2,n*.58),r.strokeStyle="rgba(251,207,232,.52)",r.lineWidth=Math.max(2,n*.005);let l=n*.06,c=n*.11;for(let[u,f,d,h]of[[l,l,1,1],[1024-l,l,-1,1],[l,n-l,1,-1],[1024-l,n-l,-1,-1]])r.beginPath(),r.moveTo(u,f+h*c),r.lineTo(u,f),r.lineTo(u+d*c,f),r.stroke()}else r.font=`700 ${Math.round(n*.044)}px system-ui, sans-serif`,r.fillStyle="rgba(224,242,254,.88)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.49),r.strokeStyle="rgba(125,211,252,.45)",r.lineWidth=Math.max(2,n*.0035),r.beginPath(),r.moveTo(1024*.32,n*.55),r.lineTo(1024*.68,n*.55),r.stroke();let a=new yn(s);return a.colorSpace=on,a.anisotropy=4,a}function Qw(i,t,e,n){return new Le({uniforms:{...i,uLabel:{value:t},uAsp:{value:e},uLvl:{value:.22},uReduce:{value:n?1:0}},vertexShader:`
      varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vW = wp.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        vV = normalize(cameraPosition - wp.xyz);
        vec4 mv = viewMatrix * wp;
        vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
      uniform sampler2D uLabel;
      uniform vec3 uC1, uC2, uStageCol;
      uniform float uTime, uSwing, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uBlackout, uHouse, uHdr, uAsp, uLvl, uReduce;
      float sq(float x) { return x * x; }
      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        float t = uReduce > 0.5 ? 0.0 : uTime;
        float sw = uReduce > 0.5 ? 0.0 : uSwing;
        float showK = 1.0 - uHouse;
        vec3 pri = dot(uStageCol, uStageCol) > 0.01 ? mix(uC1, uStageCol, 0.72) : uC1;
        vec3 acc = mix(uC2, vec3(0.92, 0.97, 1.0), 0.52);

        // 1. \u6DF1\u9ED1\u66DC\u77F3\u5E95\uFF0B\u6975\u7D30\u591A\u5C64\u6697\u58A8\u51B7\u7159\uFF08\u4F4E\u8ABF\u896F\u6258\u4E2D\u592E\u8755\u65E5\u8207\u6392\u7248\uFF0C\u4E0D\u6436\u6232\uFF09
        vec2 p = (vUv - vec2(0.5, 0.46)) * vec2(uAsp, 1.0);
        float r = length(p) + 1e-4, ang = atan(p.y, p.x + 1e-6);
        float n1 = noise(p * 2.4 + vec2(t * 0.11, -t * 0.08));
        float n2 = noise(p * 5.2 + vec2(n1 * 1.4 - t * 0.09, n1 * 1.1 + t * 0.07));
        float n3 = noise(p * 10.5 - vec2(t * 0.14, n2 * 0.8));
        float mist = smoothstep(0.30, 0.88, n1 * 0.48 + n2 * 0.36 + n3 * 0.16);
        float hair = smoothstep(0.60, 0.625, n2) * smoothstep(0.66, 0.63, n2) * smoothstep(0.22, 0.72, r);
        // \u5EFA\u7BC9\u611F\u7D30\u5FAE\u80CC\u666F\u5EA7\u6A19\u7DB2\u683C\uFF08\u6975\u4F4E\u8ABF\uFF0C\u589E\u52A0\u5DE8\u578B\u821E\u53F0\u5DE5\u7A0B\u8CEA\u611F\uFF09
        vec2 archG = abs(fract(p * 3.0) - 0.5);
        float gridLine = (1.0 - smoothstep(0.494, 0.482, max(archG.x, archG.y))) * smoothstep(0.18, 0.55, r);
        vec3 c = vec3(0.005, 0.009, 0.020) + pri * (mist * (0.13 + 0.15 * showK) + gridLine * 0.055 * showK);
        c += acc * hair * (0.08 + 0.18 * showK + uHit * 0.12);

        // 2. Ado \u7C60\u5F8C\u5DE8\u578B\u8755\u65E5\u5149\u74B0\uFF08Eclipse Corona\uFF09\uFF1A\u5916\u74B0\u92B3\u5229\u767C\u5149\u3001\u4E2D\u592E\u4FDD\u7559\u6DF1\u9083\u6697\u5FC3\u8B93 Ado \u6A19\u984C\u8207\u7C60\u5B50\u526A\u5F71\u6975\u81F4\u6E05\u6670
        float ringR = 0.285 + uHit * 0.012 + uRaise * 0.018;
        float corona = exp(-sq((r - ringR) * 18.0)) * (0.38 + 0.62 * showK);
        float outerHalo = exp(-sq((r - ringR) * 5.2)) * (0.16 + 0.22 * showK + uHit * 0.14);
        float innerMask = smoothstep(0.04, ringR * 0.92, r);
        float ticks = step(0.66, fract((ang / 6.283185 + t * 0.016) * 60.0)) * exp(-sq((r - (ringR + 0.048)) * 68.0));
        float shockPh = fract(sw * 0.25);
        float shock = exp(-sq((r - (ringR + shockPh * 0.72)) * 30.0)) * (1.0 - shockPh) * showK * (0.28 + uHit * 0.55);
        c *= 0.45 + 0.55 * innerMask;
        c += pri * (outerHalo * 0.92 + corona * 0.85) + acc * (corona * 0.58 + ticks * 0.48 * showK + shock * 0.58);

        // 3. \u5E95\u90E8\u5C0D\u7A31\u7ACB\u9AD4\u983B\u8B5C\u5730\u5E73\u7DDA\uFF08\u958B\u6F14\u6642\u96A8\u7BC0\u62CD\u8DF3\u52D5\uFF0C\u4E0D\u64CB\u4E2D\u592E\u6A19\u984C\uFF09
        if (showK > 0.02 && vUv.y < 0.30) {
          float bands = 42.0;
          float bi = floor(vUv.x * bands), bf = fract(vUv.x * bands);
          float bm = smoothstep(0.14, 0.28, bf) * smoothstep(0.86, 0.72, bf);
          float sym = abs((bi + 0.5) / bands - 0.5) * 2.0;
          float bs = 0.5 + 0.5 * sin(sym * 11.0 - sw * 1.4 - t * 2.0);
          float barH = (0.04 + 0.16 * bs * bs * (1.0 - sym * 0.35)) * (0.65 + uHit * 0.65 + uRaise * 0.25);
          float fill = step(vUv.y, barH) * smoothstep(0.12, 0.35, fract(vUv.y * 55.0));
          float cap = exp(-sq((vUv.y - (barH + 0.012)) * 110.0));
          c += (mix(pri, acc, vUv.y / 0.25) * fill * 0.62 + acc * cap * 0.95) * bm * showK;
        }

        // 4. \u7D71\u4E00\u5C07\u7A0B\u5E8F\u5316\u80CC\u666F\u8F49\u5165\u7DDA\u6027\u7A7A\u9593\uFF0C\u518D\u758A\u5408\u5DF2\u7531 WebGL \u89E3\u78BC\u70BA\u7DDA\u6027\u7684 uLabel\uFF08\u907F\u514D\u6587\u5B57\u4E8C\u6B21 gamma \u58D3\u6697\uFF09
        c = pow(max(c, vec3(1e-5)), vec3(2.15));
        vec4 lbl = texture2D(uLabel, vUv);
        float sheen = uReduce > 0.5 ? 0.0 : exp(-sq((vUv.x * 1.1 + vUv.y * 0.4 - fract(t * 0.16) * 2.4 + 0.4) * 14.0)) * 0.35;
        vec3 lblCol = lbl.rgb * (0.95 + sheen + uHit * 0.18);
        c = mix(c, lblCol, lbl.a * (0.72 + 0.28 * showK));

        // 5. \u540C\u6B65\u786C\u9ED1\u5834\u3001\u706B\u67F1\u8207\u51B7\u767D\u983B\u9583
        c = mix(c, vec3(1.0, 0.22, 0.03), uFireK * 0.55);
        c *= uLvl * uLvl;
        float border = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        if (uBlackout > 0.5 && showK > 0.5) {
          c = c * 0.04 + pri * (1.0 - smoothstep(0.006, 0.02, border)) * 0.12;
        } else if (showK > 0.5) {
          c += vec3(0.95, 0.98, 1.05) * uStrobeK * 0.32 + vec3(1.0, 0.52, 0.12) * uWarmHeat * 0.06;
        }

        // 6. \u5BE6\u9AD4 ROE 1.0m\xD70.5m LED \u7BB1\u9AD4\u9ED1\u7E2B\uFF0B\u6BCF\u7BB1\u5FAE\u6821\u8272\u5DEE\uFF0B\u8DDD\u96E2\u81EA\u9069\u61C9\u6297\u53CD\u5149\u767E\u8449
        vec2 cabIdx = floor(vec2(vW.x, vW.y * 2.0));
        vec2 cabUV = abs(fract(vec2(vW.x, vW.y * 2.0)) - 0.5);
        float seam = smoothstep(0.496, 0.472, max(cabUV.x, cabUV.y));
        float binJ = 0.978 + 0.044 * h21(cabIdx + vec2(5.3, 9.1));
        c *= binJ * (0.72 + 0.28 * seam);
        float nearPx = smoothstep(54.0, 14.0, vD);
        if (nearPx > 0.02) {
          float louver = 0.84 + 0.16 * smoothstep(0.18, 0.52, fract(vW.y * 22.0));
          float pitch = 0.88 + 0.12 * smoothstep(0.46, 0.24, length(fract(vW.xy * 18.0) - 0.5));
          c *= mix(1.0, louver * pitch, nearPx * 0.72);
        }
        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 1e-4, 0.9999);
        c *= 0.65 + 0.35 * pow(ndv, 0.65);
        if (uHouse > 0.01) {
          float carbonSpec = pow(1.0 - ndv, 2.2) * 0.65 + (0.35 + 0.65 * vUv.y) * 0.35;
          c += vec3(0.004, 0.006, 0.011) * uHouse * (0.55 + 0.45 * seam) * (0.45 + 0.75 * carbonSpec);
        }
        c *= smoothstep(0.0, 0.012, border);
        if (uHdr > 0.5) c *= 1.18 + uStrobeK * 0.32;
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`})}function t3(i){let e=Math.round(1024/i),[n,s]=_i(1024,e),r=new yn(n);r.colorSpace=on,r.anisotropy=4;let o=new Ce({map:r,toneMapped:!1,fog:!1});function a({line:l="",cue:c="",pen:u=[]}={}){let f=u&&u.length?u:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),f.slice(0,4).forEach((h,m,x)=>{let g=1024*(m+.5)/x.length,v=s.createRadialGradient(g,e*1.05,0,g,e*1.05,e*.9);v.addColorStop(0,h),v.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=v,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=f[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let d=Math.round(e*.11);for(s.font=`700 ${d}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;d>24&&s.measureText(l).width>1024*.9;)d-=4,s.font=`700 ${d}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:o,draw:a}}function e3(){let[i,t]=_i(512,768);u3(t,256,36,704,"#020308");let e=new yn(i);return e.colorSpace=on,e}function n3(){let[i,t]=_i(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new yn(i);return n.colorSpace=on,n}function i3(){let i=[],t=[],e=(o,a,l,c,u,f)=>{i.push(...o,...a,...l,...o,...l,...c);for(let d of[u,u,f,u,f,f])t.push(d,d,d)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new vn;return r.setAttribute("position",new ke(i,3)),r.setAttribute("color",new ke(t,3)),r.computeVertexNormals(),r}function s3(){let[t,e]=_i(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let o=0;o<128;o+=2){let a=Math.sin(o*12.9898)*43758.5453;e.fillStyle=a-Math.floor(a)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,o,128,1)}let r=new yn(t);return r.colorSpace=on,r}function r3(i){let[t,e]=_i(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new yn(t);return n.wrapS=Xi,n.wrapT=Xi,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function o3(){let[t,e]=_i(256,256),[n,s]=_i(256,256),[r,o]=_i(256,256);e.fillStyle="#b2bdd4",e.fillRect(0,0,256,256),s.fillStyle="rgb(52,52,52)",s.fillRect(0,0,256,256),o.fillStyle="rgb(148,148,148)",o.fillRect(0,0,256,256);let a=c=>{let u=Math.sin(c*12.9898+78.233)*43758.5453;return u-Math.floor(u)};for(let c=0;c<256;c+=32)e.fillStyle=c/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",e.fillRect(0,c,256,32);for(let c=0;c<4;c++)for(let u=0;u<4;u++){let f=Math.round((.17+a(c*7+u*13+3)*.1)*255);s.fillStyle=`rgb(${f},${f},${f})`,s.fillRect(c*64,u*64,64,64)}for(let c=0;c<240;c++){let u=a(c*3+1)*256,f=a(c*3+2)*256,d=6+a(c*3+3)*26,h=1+a(c*3+4)*4,m=Math.round((.24+a(c*3+5)*.18)*255);s.fillStyle=`rgba(${m},${m},${m},0.35)`,s.fillRect(u,f,d,h),o.fillStyle=c%2?"rgba(170,170,170,0.22)":"rgba(126,126,126,0.22)",o.fillRect(u,f,d,h)}e.strokeStyle="rgba(6,8,16,.45)",e.lineWidth=2,s.strokeStyle="rgb(146,146,146)",s.lineWidth=4,o.strokeStyle="rgb(72,72,72)",o.lineWidth=2;for(let c=0;c<256;c+=64)for(let u of[e,s,o])u.beginPath(),u.moveTo(c,0),u.lineTo(c,256),u.stroke(),u.beginPath(),u.moveTo(0,c),u.lineTo(256,c),u.stroke();let l=(c,u)=>{let f=new yn(c);return f.wrapS=f.wrapT=Xi,u&&(f.colorSpace=on),f.anisotropy=4,f};return{map:l(t,!0),roughnessMap:l(n,!1),bumpMap:l(r,!1)}}function a3(){let[i,t]=_i(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new yn(i);return e.wrapS=e.wrapT=Xi,e.colorSpace=on,e}function l3(){let[t,e]=_i(128,128),[n,s]=_i(128,128),[r,o]=_i(128,128);e.fillStyle="#c8d0dc",e.fillRect(0,0,128,128),s.fillStyle="rgb(185,185,185)",s.fillRect(0,0,128,128),o.fillStyle="rgb(160,160,160)",o.fillRect(0,0,128,128),e.fillStyle="#7a8496",e.fillRect(10,12,108,104),s.fillStyle="rgb(112,112,112)",s.fillRect(10,12,108,104),o.fillStyle="rgb(128,128,128)",o.fillRect(10,12,108,104),e.fillStyle="rgba(0,0,0,0.42)",e.beginPath(),e.arc(46,64,24,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(88,64,15,0,Math.PI*2),e.fill(),e.fillStyle="rgba(0,0,0,0.48)",o.fillStyle="rgb(64,64,64)";for(let l=16;l<114;l+=6){let c=l/6%2*3;for(let u=14+c;u<114;u+=6)e.fillRect(u,l,3,3),o.fillRect(u,l,3,3)}let a=(l,c)=>{let u=new yn(l);return c&&(u.colorSpace=on),u.anisotropy=4,u};return{map:a(t,!0),roughnessMap:a(n,!1),bumpMap:a(r,!1)}}function c3(i){let[n,s]=_i(256,288);if(s.clearRect(0,0,256,288),s.fillStyle="#05070e",s.strokeStyle="#05070e",s.lineJoin="round",s.lineCap="round",i==="drums"){s.lineWidth=3.2;for(let[a,l,c]of[[42,108,48],[68,86,72],[192,90,186],[218,114,210]])s.beginPath(),s.moveTo(a,274),s.lineTo(c,l),s.stroke(),s.beginPath(),s.moveTo(a-12,274),s.lineTo(a,248),s.lineTo(a+12,274),s.stroke();let o=(a,l,c,u,f)=>{s.save(),s.translate(a,l),s.rotate(f),s.beginPath(),s.ellipse(0,0,c,u,0,0,Math.PI*2),s.fill(),s.restore()};o(44,108,22,4.5,-.14),o(72,86,26,4.5,.22),o(186,90,27,4.5,-.2),o(212,116,23,4.5,.16),s.beginPath(),s.ellipse(128,104,14,17,.08,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(108,128),s.quadraticCurveTo(128,118,148,128),s.lineTo(154,184),s.lineTo(102,184),s.closePath(),s.fill(),s.lineWidth=10,s.beginPath(),s.moveTo(108,134),s.lineTo(88,162),s.lineTo(104,174),s.stroke(),s.beginPath(),s.moveTo(148,134),s.lineTo(168,158),s.lineTo(154,172),s.stroke(),s.lineWidth=2.6,s.beginPath(),s.moveTo(104,174),s.lineTo(84,142),s.moveTo(154,172),s.lineTo(176,140),s.stroke(),s.beginPath(),s.roundRect(88,160,36,26,5),s.fill(),s.beginPath(),s.roundRect(132,160,36,26,5),s.fill(),s.beginPath(),s.roundRect(58,198,36,46,5),s.fill(),s.beginPath(),s.roundRect(162,194,42,54,5),s.fill(),s.beginPath(),s.arc(128,224,48,0,Math.PI*2),s.fill(),s.fillRect(78,264,100,12)}else if(i==="keys")s.beginPath(),s.ellipse(128,66,15,18,-.06,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(100,96),s.quadraticCurveTo(128,86,156,96),s.lineTo(152,176),s.lineTo(104,176),s.closePath(),s.fill(),s.lineWidth=11,s.beginPath(),s.moveTo(102,104),s.lineTo(84,138),s.lineTo(104,150),s.stroke(),s.beginPath(),s.moveTo(154,104),s.lineTo(172,138),s.lineTo(152,150),s.stroke(),s.fillRect(106,176,18,98),s.fillRect(132,176,18,98),s.beginPath(),s.roundRect(46,146,164,16,4),s.fill(),s.beginPath(),s.roundRect(36,170,184,18,4),s.fill(),s.lineWidth=7.5,s.beginPath(),s.moveTo(64,188),s.lineTo(186,274),s.moveTo(192,188),s.lineTo(70,274),s.stroke(),s.lineWidth=5,s.beginPath(),s.moveTo(66,156),s.lineTo(72,172),s.moveTo(190,156),s.lineTo(184,172),s.stroke();else{let o=i==="guitar"?1:-1,a=i==="bass";s.beginPath(),s.ellipse(128-o*4,54,15,19,-o*.1,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(128-o*18,48),s.quadraticCurveTo(128-o*26,68,128-o*16,86),s.lineTo(128+o*10,76),s.closePath(),s.fill(),s.beginPath(),s.moveTo(98,86),s.quadraticCurveTo(128,76,158,86),s.lineTo(152,168),s.lineTo(104,168),s.closePath(),s.fill(),s.beginPath(),s.moveTo(104,164),s.lineTo(126,164),s.lineTo(110,274),s.lineTo(86,274),s.closePath(),s.fill(),s.beginPath(),s.moveTo(130,164),s.lineTo(152,164),s.lineTo(170,274),s.lineTo(146,274),s.closePath(),s.fill(),s.save(),s.translate(128,144),s.rotate(o*(a?-.46:-.36)),s.beginPath(),s.ellipse(-o*22,6,30,21,0,0,Math.PI*2),s.ellipse(o*6,2,16,14,0,0,Math.PI*2),s.fill();let l=a?96:76;s.fillRect(o>0?12:-12-l,-4.5,l,9),s.beginPath(),s.ellipse(o*(16+l),-2,13,6.5,o*.12,0,Math.PI*2),s.fill(),s.restore(),s.lineWidth=11,s.beginPath(),s.moveTo(128+o*26,92),s.lineTo(128+o*48,118),s.lineTo(128+o*(a?62:52),a?104:112),s.stroke(),s.beginPath(),s.moveTo(128-o*26,92),s.lineTo(128-o*36,128),s.lineTo(128-o*10,148),s.stroke()}let r=new yn(n);return r.colorSpace=on,r.anisotropy=4,r}function u3(i,t,e,n,s){let r=n/100,o=l=>t+l*r,a=l=>e+l*r;i.fillStyle=s,i.strokeStyle=s,i.lineJoin="round",i.lineCap="round",i.beginPath(),i.ellipse(o(1),a(6.8),5*r,6.4*r,.08,0,Math.PI*2),i.fill(),i.fillRect(o(-2.4),a(11.8),5*r,5.2*r),i.beginPath(),i.moveTo(o(-4.2),a(3.6)),i.bezierCurveTo(o(-8.8),a(8.5),o(-10.5),a(18.5),o(-11.8),a(24.5)),i.lineTo(o(-4.5),a(24.5)),i.lineTo(o(4.2),a(19.5)),i.bezierCurveTo(o(6.2),a(13),o(6.8),a(6.5),o(4.2),a(2.4)),i.bezierCurveTo(o(1.2),a(-.4),o(-2.2),a(.4),o(-4.2),a(3.6)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(-9.8),a(17.4)),i.lineTo(o(-3.5),a(15.6)),i.lineTo(o(3.8),a(15.6)),i.lineTo(o(9.4),a(17.6)),i.lineTo(o(8.6),a(35)),i.quadraticCurveTo(o(12.2),a(53),o(15.4),a(72)),i.quadraticCurveTo(o(0),a(73.6),o(-15.6),a(72.2)),i.quadraticCurveTo(o(-11.8),a(53),o(-8.8),a(35)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(-10.5),a(70.5)),i.lineTo(o(-2.4),a(70.5)),i.lineTo(o(-4),a(94)),i.lineTo(o(-12.6),a(94.2)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(2.2),a(70.5)),i.lineTo(o(10),a(70.5)),i.lineTo(o(12.4),a(93.5)),i.lineTo(o(4.4),a(93.5)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(-12.2),a(93.5)),i.lineTo(o(-4.6),a(93.5)),i.lineTo(o(-3.2),a(98.2)),i.lineTo(o(-5.4),a(99.6)),i.lineTo(o(-13.2),a(99.4)),i.lineTo(o(-13),a(97)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(4.6),a(93)),i.lineTo(o(11.8),a(93)),i.lineTo(o(15.6),a(98)),i.lineTo(o(14.8),a(99.6)),i.lineTo(o(9.4),a(99.5)),i.lineTo(o(8.2),a(97.4)),i.lineTo(o(6.8),a(97.4)),i.lineTo(o(6.4),a(99.6)),i.lineTo(o(4.2),a(99.6)),i.closePath(),i.fill(),i.lineWidth=4.2*r,i.beginPath(),i.moveTo(o(-9.2),a(19)),i.lineTo(o(-13.8),a(33.5)),i.lineTo(o(-8.8),a(43.5)),i.stroke(),i.beginPath(),i.moveTo(o(8.8),a(19)),i.lineTo(o(14.2),a(30.5)),i.lineTo(o(17.8),a(17.8)),i.stroke(),i.lineWidth=1.9*r,i.beginPath(),i.moveTo(o(20.6),a(15)),i.lineTo(o(10.6),a(14.4)),i.stroke(),i.beginPath(),i.arc(o(9.8),a(14.3),1.9*r,0,Math.PI*2),i.fill()}export{J5 as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
