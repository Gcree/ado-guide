var Ig=Object.create;var Pd=Object.defineProperty;var Lg=Object.getOwnPropertyDescriptor;var Dg=Object.getOwnPropertyNames;var Ng=Object.getPrototypeOf,Ug=Object.prototype.hasOwnProperty;var Id=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Fg=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Dg(t))!Ug.call(i,s)&&s!==e&&Pd(i,s,{get:()=>t[s],enumerable:!(n=Lg(t,s))||n.enumerable});return i};var Ld=(i,t,e)=>(e=i!=null?Ig(Ng(i)):{},Fg(t||!i||!i.__esModule?Pd(e,"default",{value:i,enumerable:!0}):e,i));var V0=Id((G0,bu)=>{(function(i,t){typeof bu=="object"&&bu.exports?bu.exports=t():i.ADO_LIGHTING=t()})(typeof globalThis<"u"?globalThis:G0,function(){"use strict";var i=["truss","mh","up","back","boom","follow","cageCone"],t={standby:{lv:[0,0,0,.1,0,0,.22],preset:"standby",spread:.9,gobo:0,spin:0,speed:.15,color:"primary",laser:0,blind:0,phaser:0,prism:0,bar:0},idle:{lv:[.34,.42,.2,.6,.2,.15,.42],preset:"xcross",spread:.85,gobo:.3,spin:.2,speed:.5,color:"whiteAccent",laser:.5,blind:0,phaser:.35,prism:.25,bar:2},intro:{lv:[.42,.56,.32,.86,.24,.12,.54],preset:"apex",spread:.66,gobo:.28,spin:.22,speed:.44,color:"whiteAccent",laser:.36,blind:0,phaser:.48,prism:.15,bar:2},calm:{lv:[.3,0,0,.55,.04,0,.44],preset:"wave",spread:1.3,gobo:.5,spin:.1,speed:.28,color:"primary",laser:0,blind:0,phaser:0,prism:0,bar:0},lyric:{lv:[.54,.22,.08,.78,.18,.14,.52],preset:"curtain",spread:.88,gobo:.24,spin:.2,speed:.42,color:"whiteAccent",laser:0,blind:0,phaser:.34,prism:0,bar:1},build:{lv:[.56,.54,.24,.88,.24,.1,.58],preset:"apex",spread:.58,gobo:.22,spin:.45,speed:.64,color:"primary",laser:.18,blind:0,phaser:.76,prism:.22,bar:2},chart:{lv:[.66,.82,.62,.74,.56,.22,.5],preset:"chase",spread:.62,gobo:.2,spin:.65,speed:.84,color:"splitLR",laser:.68,blind:0,phaser:.86,prism:.36,bar:1},gap:{lv:[.42,.8,.42,.72,.58,.24,.46],preset:"xcross",spread:.58,gobo:.35,spin:.72,speed:.74,color:"dual",laser:.78,blind:0,phaser:.65,prism:.78,bar:2},sing:{lv:[.82,.78,.56,.88,.58,.42,.6],preset:"fanout",spread:1,gobo:.32,spin:.4,speed:.58,color:"whiteAccent",laser:.55,blind:.52,phaser:.56,prism:.38,bar:2},climax:{lv:[1,1,.9,1,.95,.6,.75],preset:"ballyhoo",spread:.85,gobo:.35,spin:1.2,speed:1.25,color:"dual",laser:1,blind:.72,phaser:.88,prism:.86,bar:3},outro:{lv:[.42,.12,.05,.6,.1,.2,.42],preset:"wave",spread:1.35,gobo:.4,spin:.12,speed:.3,color:"whiteAccent",laser:0,blind:.4,phaser:.2,prism:.15,bar:0},balladLift:{lv:[.55,.1,0,.9,.1,.1,.62],preset:"wave",spread:1.35,gobo:.5,spin:.12,speed:.35,color:"whiteAccent",laser:0,blind:0,phaser:0,prism:0,bar:0}},e=[{lv:[.58,.72,.42,.88,.48,.25,.56],preset:"xcross",spread:.72,gobo:.36,spin:.45,speed:.62,color:"dual",laser:.72,blind:0,phaser:.65,prism:.35,bar:2},{lv:[.78,.72,.52,.92,.52,.4,.62],preset:"fanout",spread:1,gobo:.32,spin:.35,speed:.55,color:"whiteAccent",laser:.52,blind:.52,phaser:.45,prism:.2,bar:2},{lv:[.46,.38,.68,.95,.34,.2,.6],preset:"razor",spread:.44,gobo:.2,spin:.28,speed:.52,color:"primary",laser:.4,blind:0,phaser:.78,prism:.15,bar:1,sparse:.55},{lv:[.64,.82,.48,.84,.62,.32,.54],preset:"lattice",spread:.56,gobo:.32,spin:.78,speed:.76,color:"splitLR",laser:.86,blind:.24,phaser:.82,prism:.82,bar:3}],n={anobando:[{t0:0,cue:"intro",lv:[.68,.56,.48,.94,.22,.12,.58],preset:"apex",spread:.48,gobo:.12,spin:.2,speed:.45,color:"whiteAccent",c1:"#ff1624",c2:"#f0f7ff",laser:.45,laserCol:"#eef6ff",blind:.18,phaser:.5,prism:0,bar:2},{t0:9.5,cue:"blackout",lv:[0,0,0,.08,0,0,.12],preset:"standby",spread:.4,gobo:0,spin:0,speed:.1,color:"primary",c1:"#c8101c",c2:"#f0f7ff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:13.8,cue:"lyric",lv:[.22,.62,.46,.72,.14,.16,.42],preset:"razor",spread:.36,gobo:.08,spin:.18,speed:.58,color:"dual",c1:"#ff1624",c2:"#cbe8ff",laser:0,blind:0,sparse:.78,phaser:.72,prism:0,bar:1},{t0:35.2,cue:"build",lv:[.5,.58,.76,.92,.26,.14,.62],preset:"apex",spread:.46,gobo:.15,spin:.45,speed:.72,color:"dual",c1:"#ff1810",c2:"#ff8c2e",laser:0,blind:.28,phaser:.85,prism:.2,bar:2},{t0:41.5,cue:"blackout",lv:[0,0,0,.06,0,0,.08],preset:"standby",spread:.38,gobo:0,spin:0,speed:.1,color:"primary",c1:"#ff1420",c2:"#f0f7ff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:43.2,cue:"climax",lv:[.84,.92,.74,.98,.82,.32,.66],preset:"lattice",spread:.42,gobo:.18,spin:.65,speed:.92,color:"whiteAccent",c1:"#ff1224",c2:"#f2f8ff",laser:.96,laserCol:"#dceeff",blind:.36,flash:1,strobe:"bar",phaser:.82,prism:.45,bar:2},{t0:57.5,cue:"climax",lv:[.92,.96,.82,1,.88,.36,.72],preset:"lattice",spread:.46,gobo:.22,spin:.85,speed:1.05,color:"dual",c1:"#ff1428",c2:"#ff3ca6",laser:1,laserCol:"#e8f2ff",blind:.56,flash:1,strobe:"bar",phaser:.88,prism:.72,bar:3},{t0:64.8,cue:"gap",lv:[.68,.82,.64,.96,.58,.26,.64],preset:"xcross",spread:.56,gobo:.24,spin:.6,speed:.82,color:"dual",c1:"#ff2414",c2:"#ffbe6b",laser:.62,laserCol:"#ff3b2e",blind:.52,phaser:.65,prism:.55,bar:2},{t0:74.6,cue:"lyric",lv:[.46,.58,.38,.78,.28,.24,.48],preset:"razor",spread:.42,gobo:.14,spin:.28,speed:.62,color:"splitLR",c1:"#ff1428",c2:"#7ec8ff",laser:.18,laserCol:"#b8e2ff",blind:0,sparse:.62,phaser:.64,prism:0,bar:1},{t0:89.5,cue:"build",lv:[.62,.72,.58,.92,.42,.2,.6],preset:"apex",spread:.44,gobo:.15,spin:.5,speed:.78,color:"whiteAccent",c1:"#ff1630",c2:"#ffffff",laser:.35,laserCol:"#ffffff",blind:.32,phaser:.86,prism:.25,bar:2},{t0:94.1,cue:"climax",lv:[.88,.94,.78,.98,.8,.32,.68],preset:"lattice",spread:.44,gobo:.2,spin:.72,speed:.95,color:"whiteAccent",c1:"#1ee848",c2:"#ecfff2",laser:1,laserCol:"#2eff5c",blind:.24,flash:1,strobe:"bar",phaser:.84,prism:.62,bar:2},{t0:113.5,cue:"sing",lv:[.76,.8,.58,.92,.54,.3,.62],preset:"fanout",spread:.62,gobo:.25,spin:.42,speed:.68,color:"whiteAccent",c1:"#f59d2a",c2:"#fff0c8",laser:.58,laserCol:"#ffcf66",blind:.48,phaser:.45,prism:.35,bar:2},{t0:118.5,cue:"gap",lv:[.64,.72,.52,.86,.46,.28,.58],preset:"xcross",spread:.52,gobo:.22,spin:.48,speed:.62,color:"whiteAccent",c1:"#18d4e8",c2:"#cff8ff",laser:.52,laserCol:"#48f0ff",blind:.14,phaser:.52,prism:.4,bar:1},{t0:124.2,cue:"gap",lv:[.26,.64,.42,.7,.32,.72,.45],preset:"razor",spread:.38,gobo:.12,spin:.55,speed:.66,color:"dual",c1:"#d81228",c2:"#ff48a0",laser:.28,laserCol:"#ff5cb0",blind:0,sparse:.55,phaser:.68,prism:.92,bar:1,solo:-1},{t0:130.5,cue:"chart",lv:[.72,.86,.66,.94,.64,.66,.62],preset:"fanout",spread:.5,gobo:.2,spin:.82,speed:.88,color:"whiteAccent",c1:"#ff2e84",c2:"#fff2f8",laser:.68,laserCol:"#ff74b8",blind:.34,flash:1,phaser:.76,prism:.88,bar:2,solo:-1},{t0:136.5,cue:"calm",lv:[.46,.34,.22,.96,.16,.2,.66],preset:"curtain",spread:.66,gobo:.18,spin:.12,speed:.3,color:"whiteAccent",c1:"#7d9fe0",c2:"#eef4ff",laser:0,blind:0,flash:1,phaser:0,prism:0,bar:0},{t0:150.5,cue:"build",lv:[.14,.2,.16,.82,.06,.12,.52],preset:"apex",spread:.42,gobo:.08,spin:.1,speed:.22,color:"whiteAccent",c1:"#a8c0f0",c2:"#ffffff",laser:0,blind:0,phaser:.25,prism:0,bar:4},{t0:154.8,cue:"chart",lv:[.48,.68,.52,.94,.38,.22,.58],preset:"razor",spread:.4,gobo:.1,spin:.45,speed:.72,color:"whiteAccent",c1:"#c8dcff",c2:"#ffffff",laser:.32,laserCol:"#e6f2ff",blind:.2,flash:1,strobe:"beat",sparse:.45,phaser:.8,prism:.25,bar:3},{t0:160.2,cue:"build",lv:[.76,.84,.74,.96,.62,.28,.66],preset:"apex",spread:.46,gobo:.18,spin:.65,speed:.9,color:"whiteAccent",c1:"#ff1424",c2:"#ffffff",laser:.58,laserCol:"#ffd8e0",blind:.48,flash:1,phaser:.9,prism:.5,bar:2},{t0:164.7,cue:"climax",lv:[.96,1,.88,1,.94,.44,.76],preset:"lattice",spread:.44,gobo:.22,spin:.95,speed:1.15,color:"dual",c1:"#ff1224",c2:"#ff3098",laser:1,laserCol:"#dceeff",blind:.68,flash:1,strobe:"bar",phaser:.92,prism:.85,bar:2},{t0:178,cue:"climax",lv:[1,1,.96,1,1,.55,.84],preset:"ballyhoo",spread:.54,gobo:.28,spin:1.25,speed:1.32,color:"whiteAccent",c1:"#ff1c68",c2:"#ffffff",laser:1,laserCol:"#f2f8ff",blind:.92,flash:1,strobe:"half",phaser:1,prism:.95,bar:3},{t0:185.5,cue:"blackout",lv:[.1,.14,.12,.22,.08,0,.2],preset:"standby",spread:.4,gobo:0,spin:.1,speed:.2,color:"primary",c1:"#d0101c",c2:"#ff7040",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:187.2,cue:"outro",lv:[.84,.9,.82,.98,.74,.34,.68],preset:"xcross",spread:.48,gobo:.2,spin:.75,speed:.96,color:"dual",c1:"#ff1418",c2:"#ff8c38",laser:.72,laserCol:"#ff3828",blind:.62,flash:1,strobe:"bar",phaser:.78,prism:.45,bar:2},{t0:206.2,cue:"blackout",lv:[0,0,0,0,0,0,0],preset:"standby",spread:.4,gobo:0,spin:0,speed:0,color:"primary",c1:"#ff1418",c2:"#ffffff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:0}]};function s(d,m){for(var y=d[0],x=1;x<d.length&&m>=d[x].t0;x++)y=d[x];return y}var r=[{preset:"curtain",spread:.88,phaser:.26,sparse:0},{preset:"razor",spread:.52,phaser:.56,sparse:.5},{preset:"wave",spread:1.02,phaser:.32,sparse:0},{preset:"apex",spread:.68,phaser:.44,sparse:0}],a=.06,o=.55,l=.34,c=function(d,m,y){return d<m?m:d>y?y:d},u=function(d,m){return d<=0?1:1-Math.exp(-m/d)};function p(d,m){var y=m&&m.type||"idle";if(y==="standby")return"standby";if(d&&d.ballad)return y==="sing"||y==="climax"||d.climax?"balladLift":"calm";if(d&&d.climax)return"climax";if(y==="lyric"||y==="calm"||y==="gap"||y==="intro"){var x=m.next&&d?m.next.t0-d.t:1/0,g=d&&d.beatP?8*d.beatP:3;if(y!=="calm"&&x>0&&x<=g&&(m.next.type==="sing"||m.next.type==="climax"))return"build";if(y==="lyric"&&d&&d.cue==="listen")return"calm"}return t[y]?y:"idle"}function h(d){var m=!!(d&&d.reduce),y={cue:"standby",preset:"standby",colorMode:"primary",truss:0,mh:0,up:0,back:0,boom:0,follow:0,cageCone:0,pod:0,beamSpread:1,goboDepth:0,goboSpin:0,spinPhase:0,sweep:0,chase:0,sparse:0,phaser:0,prism:0,barMode:0,solo:0,blinderThermal:0,strobe:0,laserGain:0,blackout:0,energy:0,c1:null,c2:null,laserCol:null},x=i.map(function(){return 0}),g=0,w=0,b=null,S=-99,T=null,f=null,v=0,_=0,D=null,C=null;function N(){for(var O=0;O<x.length;O++)x[O]=0,y[i[O]]=0;y.cue="standby",y.preset="standby",y.colorMode="primary",y.pod=y.blinderThermal=y.strobe=y.laserGain=y.blackout=y.energy=y.chase=y.sparse=0,y.phaser=y.prism=y.barMode=y.solo=0,y.c1=y.c2=y.laserCol=null,b=null,S=-99,T=null,f=null,v=0,_=0,D=null,C=null}function U(O,R,z,V,K){O=O||{},R=R||{type:"idle"},z=z||0,V=c(V||0,0,.1);var xt=O.t||0,j=O.playing===!1,G=R.type!=="standby"&&O.songId&&n[O.songId]?n[O.songId]:null,P=G?s(G,xt):null,yt=P?P.cue:p(O,R),mt=!P&&yt==="idle"&&typeof R.key=="number"?(R.key%e.length+e.length)%e.length:-1,nt=P||(mt>=0?e[mt]:t[yt]);T!=null&&xt<T-.05&&(S=-99,b=null,D=null,C=null),T=xt;var ot=P?O.songId+"@"+P.t0:R.key!=null?R.key:R.type+"@"+(R.t0||0);ot!==f&&(f!=null&&!O.ballad&&(P&&P.flash?_=.42:!P&&R.tr==="flash"&&(_=.9)),f=ot,v=0),v+=V,_=Math.max(0,_-V);var lt=!P&&!j&&!O.ballad&&yt!=="standby"&&K&&K.active,Pt=0,J=0;if(lt){var Vt=c(+K.luma||0,0,1);Vt<.024&&!O.climax&&yt!=="climax"&&(Pt=1),C!=null&&Vt-C>.24&&!m&&xt-S>=l&&(J=1,_=Math.max(_,.36)),C=Vt}else C=null;if(P)y.blackout=!j&&P.blackout?1:0;else{var ne=R.next&&R.next.tr==="flash"?R.next.t0-xt:-1;ne>0&&O.toClimax>0&&(ne=Math.min(ne,O.toClimax));var Ht=!j&&!O.ballad&&!O.climax&&ne>0&&ne<=c(O.beatP||.35,.25,.6);y.blackout=Ht||Pt?1:0}for(var Ft=0,Xt=yt==="climax"||_>0||P&&P.flash||J>0,Dt=0;Dt<i.length;Dt++){var Jt=nt.lv[Dt];x[Dt]+=(Jt-x[Dt])*u(Jt>x[Dt]?Xt?.05:.22:P?.26:.45,V),Math.abs(x[Dt]-Jt)<.002&&(x[Dt]=Jt),y[i[Dt]]=y.blackout?0:x[Dt],Ft+=y[i[Dt]]}y.energy=Ft/i.length,y.pod=y.blackout?0:c(y.truss*.55+y.mh*.6,0,1);var ae=!P&&yt==="lyric"&&typeof R.key=="number"?r[(R.key%r.length+r.length)%r.length]:null;y.cue=yt,y.colorMode=nt.color,y.preset=ae?ae.preset:nt.preset,P&&P.c1?(y.c1=P.c1,y.c2=P.c2||null,y.laserCol=P.laserCol||null):lt&&K.vivid&&(+K.luma||0)>.24&&K.c1?(y.c1=K.c1,y.c2=K.c2||null,y.laserCol=nt.laser>.2?K.c2||K.c1:null):y.c1=y.c2=y.laserCol=null,y.sparse=ae?ae.sparse:nt.sparse?nt.sparse:0,y.phaser=m||j||y.blackout?0:ae?ae.phaser:nt.phaser||0;var fe=m||y.blackout?0:nt.prism||0;y.prism+=(fe-y.prism)*u(.28,V),fe===0&&y.prism<.01&&(y.prism=0),y.solo=P&&P.solo?P.solo:yt==="gap"&&!O.ballad?-1:0,y.barMode=y.blackout?P&&P.bar===0?0:4:nt.bar!=null?nt.bar:0,y.beamSpread+=((ae?ae.spread:nt.spread)-y.beamSpread)*u(P?.18:.35,V),y.goboDepth+=(nt.gobo-y.goboDepth)*u(.4,V),y.goboSpin=m?0:nt.spin,m||(w+=V*nt.speed*(j?.4:1),g+=V*nt.spin),y.sweep=w,y.spinPhase=g,y.chase=!m&&!j&&(y.preset==="chase"||y.preset==="ballyhoo"||y.preset==="razor")?1:0;var Wt=!O.ballad&&yt!=="calm"&&yt!=="standby"&&yt!=="blackout",te=0;Wt&&(te=nt.blind,!P&&yt==="sing"?te=c(.5+(O.hit||0)*.13,.45,.65):!P&&yt==="climax"?te=v<1.2||O.down&&!m?1:nt.blind:!P&&yt==="outro"&&(te=nt.blind*Math.exp(-v/5)),j&&(te*=.4),te=Math.max(te,_>0?P||J?.72:1:0,c(z*1.2,0,1)),y.blackout&&(te=0)),y.blinderThermal+=(te-y.blinderThermal)*u(te>y.blinderThermal?a:o,V),te===0&&y.blinderThermal<.004&&(y.blinderThermal=0),y.strobe*=Math.exp(-V/.055),y.strobe<.02&&(y.strobe=0);var re=O.beatP>0,he=null;!m&&!j&&!y.blackout&&Wt&&((J||P&&P.flash&&ot!==D)&&xt-S>=l&&(y.strobe=1,S=xt),re&&(P&&P.strobe?P.strobe==="half"?he=Math.floor(O.swing*2):P.strobe==="beat"?he=Math.floor(O.swing):P.strobe==="bar"&&(he=Math.floor(O.swing/4)):P||(yt==="climax"?he=Math.floor(O.swing*2):yt==="chart"&&(he=O.cue==="jump"?Math.floor(O.swing):Math.floor(O.swing/4))))),D=ot,he!==null&&b!==null&&he!==b&&xt-S>=l&&(y.strobe=1,S=xt),b=he,(m||!Wt||y.blackout)&&(y.strobe=0);var de=!Wt||y.blackout?0:nt.laser;return y.laserGain+=(de-y.laserGain)*u(de>y.laserGain?.12:.25,V),de===0&&(y.laserGain<.01||y.blackout)&&(y.laserGain=0),y}return{step:U,reset:N,state:y}}return{GROUPS:i,CUES:t,SONG_SCRIPTS:n,FLASH_GAP:l,cueName:p,createLighting:h}})});var J0=Id(($0,Su)=>{(function(i,t){typeof Su=="object"&&Su.exports?Su.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:$0,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},a=function(T){return{m:"vj",vj:T}},o={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:a(4),box:e},intro:{wall:a(1),strip:e,panel:a(4),riser:a(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:a(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:a(4),panel:a(1),riser:r,box:e},chart:{wall:s,strip:a(4),panel:a(2),riser:s,box:a(3)},climax:{wall:n,strip:a(3),panel:a(3),riser:a(3),box:a(3)},gap:{wall:a(0),strip:a(4),panel:a(2),riser:a(4),box:e},outro:{wall:n,strip:e,panel:a(1),riser:a(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(T,f){return(T%f+f)%f},u=function(T){var f=Math.imul((T|0)^2654435769,2246822507);return f^=f>>>13,f=Math.imul(f,3266489909),(f^f>>>16)>>>0};function p(T){if(!T)return"";if(T.listen)return"listen";var f=T.acts&&T.acts.length?T.acts[0]:"";return f==="clap"&&T.call&&String(T.call).indexOf("\u53CD\u62CD")>=0?"offbeat":f}function h(T,f,v){var _=T.lines[f],D=T.lines[f+1];return _.dur!=null?_.t+_.dur:D?Math.min(D.t,_.t+10):Math.min(v,_.t+6)}function d(T){return T.beat?{P:60/T.beat[0],b0:+T.beat[1]||0,bars:!!T.beat[2]}:null}function m(T){return function(f){if(!T)return f;var v=Math.round((f-T.b0)/T.P),_=T.b0+v*T.P;if(T.bars){var D=Math.round((f-T.b0)/(4*T.P))*4,C=T.b0+D*T.P;Math.abs(C-f)<=.75*T.P&&(_=C)}return Math.max(0,_)}}function y(T,f){var v=d(T),_=[];return f=f||1e9,T.lines.forEach(function(D,C){var N=p(D);if(i[N]){var U=h(T,C,f),O=_.length;if(v&&(N==="clap"||N==="offbeat"||N==="jump"||N==="wave"))for(var R=Math.ceil((D.t-v.b0)/v.P-.3),z=Math.floor((U-.05-v.b0)/v.P),V=R;V<=z&&_.length-O<64;V++)N==="offbeat"&&c(V,2)!==1||N==="wave"&&c(V,2)!==0||_.push({t:v.b0+V*v.P,kind:N,len:0,label:"",line:C,first:_.length===O});_.length===O&&_.push({t:D.t,kind:N,len:Math.max(0,Math.min(U-D.t,6)),label:N==="call"?String(D.call||""):"",line:C,first:!0})}}),_.sort(function(D,C){return D.t-C.t})}function x(T,f){f=f||{};var v=T.lines||[],_=v.length,D=d(T),C=m(D),N=_?h(T,_-1,1/0):0,U=f.dur>0?f.dur:_?N+6:60,O=function(It){return D?It*D.P:It*.5},R=D?Math.min(3,Math.max(1.5,O(4))):2,z=D?Math.max(3,O(8)):3.5,V=D?Math.max(6,O(16)):8,K=[];v.forEach(function(It,Yt){var jt=p(It),L=h(T,Yt,U);i[jt]?K.push({t0:Math.max(0,It.t-R),t1:L+.3,type:"chart",pri:3,line:Yt}):K.push({t0:It.t,t1:L,type:jt==="sing"?"sing":jt==="listen"||T.ballad?"calm":"lyric",pri:jt==="sing"?2:1,line:Yt})}),T.climax!=null&&T.climax<U&&K.push({t0:T.climax,t1:Math.min(U,T.climax+Math.max(4,O(8))),type:"climax",pri:4,line:-1});var xt=[0,U];K.forEach(function(It){xt.push(Math.min(U,Math.max(0,It.t0)),Math.min(U,Math.max(0,It.t1)))}),xt.sort(function(It,Yt){return It-Yt});for(var j=_?v[0].t:U,G=[],P=0;P<xt.length-1;P++){var yt=xt[P],mt=xt[P+1];if(!(mt-yt<.001)){var nt=(yt+mt)/2,ot=null;K.forEach(function(It){nt>=It.t0&&nt<It.t1&&(!ot||It.pri>ot.pri||It.pri===ot.pri&&It.t0>ot.t0)&&(ot=It)});var lt=ot?ot.type:nt<j?"intro":nt>=N?"outro":"gap";G.push({t0:yt,t1:mt,type:lt,line:ot?ot.line:-1,starts:ot&&ot.type!=="chart"&&ot.type!=="climax"&&Math.abs(yt-v[ot.line].t)<.001?[yt]:[]})}}var Pt=Math.max(2.5,O(4)),J=[];G.forEach(function(It){var Yt=J[J.length-1];if(Yt&&Yt.type===It.type){Yt.t1=It.t1,Yt.starts=Yt.starts.concat(It.starts);return}J.push({t0:It.t0,t1:It.t1,type:It.type,line:It.line,starts:It.starts.slice()})});var Vt=function(It){return It.type==="chart"||It.type==="climax"};for(P=1;P<J.length-1;P++)!Vt(J[P])&&J[P-1].type==="chart"&&J[P+1].type==="chart"&&J[P].t1-J[P].t0<Pt&&(J[P-1].t1=J[P+1].t1,J.splice(P,2),P--);var ne=function(It){return It&&(It.type==="lyric"||It.type==="calm"||It.type==="sing")};for(P=0;P<J.length;P++){var Ht=J[P];Ht.type!=="gap"||Ht.t1-Ht.t0>=z||(ne(J[P-1])?(J[P-1].t1=Ht.t1,J.splice(P,1),P--):ne(J[P+1])&&(J[P+1].t0=Ht.t0,J.splice(P,1),P--))}for(P=1;P<J.length;P++)J[P].type===J[P-1].type&&J[P].type!=="climax"&&(J[P-1].t1=J[P].t1,J[P-1].starts=J[P-1].starts.concat(J[P].starts),J.splice(P,1),P--);for(var Ft=0,Xt=!0;Xt&&Ft<200;Ft++){for(Xt=!1,P=0;P<J.length;P++){var Dt=J[P];if(!(Vt(Dt)||Dt.t1-Dt.t0>=z||J.length===1)){var Jt=J[P-1],ae=J[P+1];Jt&&!Vt(Jt)?(Jt.t1=Dt.t1,Jt.starts=Jt.starts.concat(Dt.starts)):ae&&!Vt(ae)?(ae.t0=Dt.t0,ae.starts=Dt.starts.concat(ae.starts)):Jt?Jt.t1=Dt.t1:ae.t0=Dt.t0,J.splice(P,1),Xt=!0;break}}for(P=1;P<J.length;P++)J[P].type===J[P-1].type&&J[P].type!=="climax"&&(J[P-1].t1=J[P].t1,J[P-1].starts=J[P-1].starts.concat(J[P].starts),J.splice(P,1),P--,Xt=!0)}for(P=1;P<J.length;P++){var fe=C(J[P].t0);fe>J[P-1].t0+.2&&fe<J[P].t1-.2?(J[P-1].t1=fe,J[P].t0=fe):J[P].t0=J[P-1].t1}var Wt=[];J.forEach(function(It){if(Vt(It)||It.t1-It.t0<=V){Wt.push(te(It,It.t0,It.t1,0));return}for(var Yt=It.starts.map(C).filter(function(ut){return ut>It.t0+z-.001&&ut<It.t1-z+.001}),jt=It.t0,L=0;It.t1-jt>V;){var M=Yt.filter(function(ut){return ut>=jt+z-.001&&ut<=jt+V+.001}),k=M.length?M[M.length-1]:C(jt+V);if(k<=jt+.5||It.t1-k<z*.75)break;Wt.push(te(It,jt,k,L++)),jt=k}Wt.push(te(It,jt,It.t1,L))});function te(It,Yt,jt,L){return{t0:Yt,t1:jt,type:It.type,line:It.line,part:L}}var re=0,he="",de=["pan","push","low"],be=[t.tunnel,t.lasers,t.eq,t.kaleido];Wt.forEach(function(It,Yt){var jt,L,M="",k=(re>>1)%2,ut;if(It.type==="chart")jt=L={m:"chart"};else if(It.type==="climax"){var tt=K.some(function(Mt){return Mt.type==="chart"&&Mt.t0<It.t1&&Mt.t1>It.t0});jt={m:"crowd"},L=tt?{m:"chart"}:{m:"vj",vj:t.burst},M="crane"}else if(It.type==="sing")ut={m:"crowd"},M=It.part%2?"pan":"crane",jt=k?ut:{m:"lyric"},L=k?{m:"lyric"}:ut,re++;else if(It.type==="lyric"||It.type==="calm")ut=re%2?{m:"vj",vj:It.type==="calm"?t.kaleido:be[(re>>1)%4]}:{m:"crowd"},jt=k?ut:{m:"lyric"},L=k?{m:"lyric"}:ut,re++;else if(It.type==="outro")jt={m:"crowd"},L={m:"vj",vj:t.eq},M="crane",It.part%2&&(jt={m:"vj",vj:t.kaleido},L={m:"crowd"},M="pan");else{var Rt=It.type==="intro"?It.part%2?t.tunnel:t.kaleido:It.part%2?t.lasers:t.eq;jt=It.part%2?{m:"crowd"}:{m:"vj",vj:Rt},L=It.part%2?{m:"vj",vj:Rt}:{m:"crowd"}}(jt.m==="crowd"||L.m==="crowd")&&!M&&(M=de[u(Yt*31+re)%3],M===he&&(M=de[(de.indexOf(M)+1)%3])),M&&(he=M);var Ot=Wt[Yt-1];It.tr=Ot?It.type==="climax"?"flash":It.type==="chart"?"glitch":Ot.type==="chart"||Ot.type==="climax"?"wipe":It.type==="calm"||T.ballad?"fade":re%4===3?"wipe":"cut":"cut",It.L=jt,It.R=L,It.cam=M,It.looks=o[It.type==="lyric"&&(re>>1)%2?"lyric2":It.type]||o.idle});var $=[],_e=Math.min(20,U*.15),ge=function(It){var Yt={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[It.type]||0,jt=(It.t0+It.t1)/2/U;return Yt+(jt>.3&&jt<.75?1:0)+Math.min(1,(It.t1-It.t0)/V)*.5},oe=Wt.map(function(It,Yt){return{s:It,idx:Yt}}).filter(function(It){var Yt=It.s;return Yt.type!=="climax"&&(Yt.L.m==="crowd"||Yt.R.m==="crowd")&&Yt.t1-Yt.t0>=Math.min(z,4)&&Yt.t0>=_e}).sort(function(It,Yt){return ge(Yt.s)-ge(It.s)||It.s.t0-Yt.s.t0});if(oe[0]&&$.push(oe[0].idx),U>150){var zt=oe.filter(function(It){return Math.abs(It.s.t0-oe[0].s.t0)>=60})[0];zt&&$.push(zt.idx)}return $.forEach(function(It){Wt[It].cam="you"}),{dur:U,segs:Wt,you:$.sort(function(It,Yt){return It-Yt})}}function g(T,f){var v=T.segs,_=0,D=v.length-1;if(!v.length)return-1;if(f<v[0].t0)return 0;for(;_<D;){var C=_+D+1>>1;v[C].t0<=f?_=C:D=C-1}return _}var w=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function b(T){var f=Math.floor(T/8),v=w[c(f,w.length)];return{key:f,t0:f*8,t1:f*8+8,type:"idle",L:v.L,R:v.R,cam:v.cam,tr:v.tr,line:-1,looks:o.idle}}function S(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:a(1),R:a(1),cam:"",tr:"fade",line:-1,looks:o.standby}}return{POP:i,VJ:t,LOOK:o,ROLES:l,lineEnd:h,kindOf:p,notes:y,plan:x,at:g,idle:b,standby:S}})});var Gs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yp=0,Gh=1,_p=2;var bo=1,Mp=2,sa=3,Gn=0,Jn=1,qe=2,ys=0,ra=1,vn=2,Vh=3,Wh=4,Xh=5;var Ws=100,bp=101,Sp=102,wp=103,Tp=104,Ap=200,So=201,Ep=202,Cp=203,Yh=204,qh=205,Rp=206,Pp=207,Ip=208,Kh=209,Lp=210,Dp=211,Np=212,Up=213,Fp=214,Xl=0,Yl=1,ql=2,Gr=3,Kl=4,Zl=5,$l=6,Jl=7,Ac=0,Op=1,Bp=2,Ui=0,Zh=1,$h=2,Jh=3,wo=4,jh=5,Qh=6,tf=7;var ef=300,dr=301,aa=302,Ec=303,Cc=304,Pi=1e3,bi=1001,jl=1002,Kn=1003,zp=1004;var To=1005;var Ln=1006,Rc=1007;var _s=1008;var ri=1009,nf=1010,sf=1011,oa=1012,Pc=1013,Ki=1014,Fi=1015,Ai=1016,Ic=1017,Lc=1018,pr=1020,rf=35902,af=35899,of=1021,lf=1022,Zi=1023,gs=1026,Ms=1027,Dc=1028,Nc=1029,Xs=1030,Uc=1031;var Fc=1033,Ao=33776,Eo=33777,Co=33778,Ro=33779,Oc=35840,Bc=35841,zc=35842,kc=35843,Hc=36196,Gc=37492,Vc=37496,Wc=37488,Xc=37489,Po=37490,Yc=37491,qc=37808,Kc=37809,Zc=37810,$c=37811,Jc=37812,jc=37813,Qc=37814,tu=37815,eu=37816,nu=37817,iu=37818,su=37819,ru=37820,au=37821,ou=36492,lu=36494,cu=36495,uu=36283,hu=36284,Io=36285,fu=36286;var Xa=2300,Ql=2301,Vl=2302,Rh=2303,Ph=2400,Ih=2401,Lh=2402;var kp=3200;var la=0,Hp=1,bs="",Qe="srgb",Ya="srgb-linear",qa="linear",ln="srgb";var Wl=7680;var Gp=519,Vp=512,Wp=513,Xp=514,cf=515,Yp=516,qp=517,uf=518,hf=519,ff=35044;var df="300 es",Ri=2e3,Vr=2001;function Og(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Bg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kp(){let i=Ka("canvas");return i.style.display="block",i}var Dd={},Wr=null;function Za(...i){let t="THREE."+i.shift();Wr?Wr("log",t,...i):console.log(t,...i)}function Zp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=Zp(i);let t="THREE."+i.shift();if(Wr)Wr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Re(...i){i=Zp(i);let t="THREE."+i.shift();if(Wr)Wr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ka(...i){let t=i.join(" ");t in Dd||(Dd[t]=!0,Ce(...i))}function $p(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jp={[Xl]:Xl,[ql]:$l,[Kl]:Kl,[Gr]:Zl,[Yl]:Yl,[$l]:ql,[Jl]:Jl,[Zl]:Gr},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nd=1234567,Ha=Math.PI/180,Xr=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[e&63|128]+ii[e>>8&255]+"-"+ii[e>>16&255]+ii[e>>24&255]+ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function pf(i,t){return(i%t+t)%t}function zg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function kg(i,t,e){return i!==t?(e-i)/(t-i):0}function Ga(i,t,e){return(1-e)*i+e*t}function Hg(i,t,e,n){return Ga(i,t,1-Math.exp(-e*n))}function Gg(i,t=1){return t-Math.abs(pf(i,t*2)-t)}function Vg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yg(i,t){return i+Math.random()*(t-i)}function qg(i){return i*(.5-Math.random())}function Kg(i){i!==void 0&&(Nd=i);let t=Nd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zg(i){return i*Ha}function $g(i){return i*Xr}function Jg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qg(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),p=r((t-n)/2),h=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*p,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*p,o*c);break;case"ZXZ":i.set(l*p,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*u,o*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function du(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gf(i,t){if(t.constructor===Float32Array)return i;let e=du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function vf(i,t){if(t.constructor===Float32Array)return i;let e=du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wn={DEG2RAD:Ha,RAD2DEG:Xr,generateUUID:Ss,clamp:ke,euclideanModulo:pf,mapLinear:zg,inverseLerp:kg,lerp:Ga,damp:Hg,pingpong:Gg,smoothstep:Vg,smootherstep:Wg,randInt:Xg,randFloat:Yg,randFloatSpread:qg,seededRandom:Kg,degToRad:Zg,radToDeg:$g,isPowerOfTwo:Jg,ceilPowerOfTwo:jg,floorPowerOfTwo:mf,setQuaternionFromProperEuler:Qg,normalize:vf,denormalize:gf},Sf=class Sf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ke(this.x,t.x,e.x),this.y=ke(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ke(this.x,t,e),this.y=ke(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sf.prototype.isVector2=!0;var ee=Sf,Rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],h=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(p!==y||l!==h||c!==d||u!==m){let x=l*h+c*d+u*m+p*y;x<0&&(h=-h,d=-d,m=-m,y=-y,x=-x);let g=1-o;if(x<.9995){let w=Math.acos(x),b=Math.sin(w);g=Math.sin(g*w)/b,o=Math.sin(o*w)/b,l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,p=p*g+y*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,p=p*g+y*o;let w=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=w,c*=w,u*=w,p*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*p+l*d-c*h,t[e+1]=l*m+u*h+c*p-o*d,t[e+2]=c*m+u*d+o*h-l*p,t[e+3]=u*m-o*p-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),h=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*p+c*d*m,this._y=c*d*p-h*u*m,this._z=c*u*m+h*d*p,this._w=c*u*p-h*d*m;break;case"YXZ":this._x=h*u*p+c*d*m,this._y=c*d*p-h*u*m,this._z=c*u*m-h*d*p,this._w=c*u*p+h*d*m;break;case"ZXY":this._x=h*u*p-c*d*m,this._y=c*d*p+h*u*m,this._z=c*u*m+h*d*p,this._w=c*u*p-h*d*m;break;case"ZYX":this._x=h*u*p-c*d*m,this._y=c*d*p+h*u*m,this._z=c*u*m-h*d*p,this._w=c*u*p+h*d*m;break;case"YZX":this._x=h*u*p+c*d*m,this._y=c*d*p+h*u*m,this._z=c*u*m-h*d*p,this._w=c*u*p-h*d*m;break;case"XZY":this._x=h*u*p-c*d*m,this._y=c*d*p-h*u*m,this._z=c*u*m+h*d*p,this._w=c*u*p+h*d*m;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],p=e[10],h=n+o+p;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wf=class wf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ke(this.x,t.x,e.x),this.y=ke(this.y,t.y,e.y),this.z=ke(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ke(this.x,t,e),this.y=ke(this.y,t,e),this.z=ke(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wf.prototype.isVector3=!0;var Y=wf,rh=new Y,Ud=new Rn,Tf=class Tf{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],h=n[2],d=n[5],m=n[8],y=s[0],x=s[3],g=s[6],w=s[1],b=s[4],S=s[7],T=s[2],f=s[5],v=s[8];return r[0]=a*y+o*w+l*T,r[3]=a*x+o*b+l*f,r[6]=a*g+o*S+l*v,r[1]=c*y+u*w+p*T,r[4]=c*x+u*b+p*f,r[7]=c*g+u*S+p*v,r[2]=h*y+d*w+m*T,r[5]=h*x+d*b+m*f,r[8]=h*g+d*S+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=e*p+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=p*y,t[1]=(s*c-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ka("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(t,e)),this}rotate(t){return ka("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-t)),this}translate(t,e){return ka("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Tf.prototype.isMatrix3=!0;var Le=Tf,ah=new Le,Fd=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Od=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tv(){let i={enabled:!0,workingColorSpace:Ya,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ln&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ln&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ya]:{primaries:t,whitePoint:n,transfer:qa,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:ln,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var Ze=tv();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,tc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=Ka("canvas")),br.width=t.width,br.height=t.height;let s=br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ev=0,Yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oh(s[a].image)):r.push(oh(s[a]))}else r=oh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var nv=0,lh=new Y,Zn=class i extends qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=Ln,a=_s,o=Zi,l=ri,c=i.DEFAULT_ANISOTROPY,u=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Ss(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ef)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pi:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pi:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=ef;Zn.DEFAULT_ANISOTROPY=1;var Af=class Af{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],p=l[8],h=l[1],d=l[5],m=l[9],y=l[2],x=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-y)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+y)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(d+1)/2,T=(g+1)/2,f=(u+h)/4,v=(p+y)/4,_=(m+x)/4;return b>S&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=f/n,r=v/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=f/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=_/r),this.set(n,s,r,e),this}let w=Math.sqrt((x-m)*(x-m)+(p-y)*(p-y)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(x-m)/w,this.y=(p-y)/w,this.z=(h-u)/w,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ke(this.x,t.x,e.x),this.y=ke(this.y,t.y,e.y),this.z=ke(this.z,t.z,e.z),this.w=ke(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ke(this.x,t,e),this.y=ke(this.y,t,e),this.z=ke(this.z,t,e),this.w=ke(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Af.prototype.isVector4=!0;var sn=Af,ec=class extends qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends ec{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$a=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nc=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Tc=class Tc{constructor(t,e,n,s,r,a,o,l,c,u,p,h,d,m,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,p,h,d,m,y,x)}set(t,e,n,s,r,a,o,l,c,u,p,h,d,m,y,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=p,g[14]=h,g[3]=d,g[7]=m,g[11]=y,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),a=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*p,m=o*u,y=o*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=d+m*c,e[5]=h-y*c,e[9]=-o*l,e[2]=y-h*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*p,m=c*u,y=c*p;e[0]=h+y*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*p,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=y+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*p,m=c*u,y=c*p;e[0]=h-y*o,e[4]=-a*p,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=y-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*p,m=o*u,y=o*p;e[0]=l*u,e[4]=m*c-d,e[8]=h*c+y,e[1]=l*p,e[5]=y*c+h,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=y-h*p,e[8]=m*p+d,e[1]=p,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*p+m,e[10]=h-y*p}else if(t.order==="XZY"){let h=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=h*p+y,e[5]=a*u,e[9]=d*p-m,e[2]=m*p-d,e[6]=o*u,e[10]=y*p+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iv,t,sv)}lookAt(t,e,n){let s=this.elements;return yi.subVectors(t,e),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Ds.crossVectors(n,yi),Ds.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Ds.crossVectors(n,yi)),Ds.normalize(),ml.crossVectors(yi,Ds),s[0]=Ds.x,s[4]=ml.x,s[8]=yi.x,s[1]=Ds.y,s[5]=ml.y,s[9]=yi.y,s[2]=Ds.z,s[6]=ml.z,s[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],h=n[9],d=n[13],m=n[2],y=n[6],x=n[10],g=n[14],w=n[3],b=n[7],S=n[11],T=n[15],f=s[0],v=s[4],_=s[8],D=s[12],C=s[1],N=s[5],U=s[9],O=s[13],R=s[2],z=s[6],V=s[10],K=s[14],xt=s[3],j=s[7],G=s[11],P=s[15];return r[0]=a*f+o*C+l*R+c*xt,r[4]=a*v+o*N+l*z+c*j,r[8]=a*_+o*U+l*V+c*G,r[12]=a*D+o*O+l*K+c*P,r[1]=u*f+p*C+h*R+d*xt,r[5]=u*v+p*N+h*z+d*j,r[9]=u*_+p*U+h*V+d*G,r[13]=u*D+p*O+h*K+d*P,r[2]=m*f+y*C+x*R+g*xt,r[6]=m*v+y*N+x*z+g*j,r[10]=m*_+y*U+x*V+g*G,r[14]=m*D+y*O+x*K+g*P,r[3]=w*f+b*C+S*R+T*xt,r[7]=w*v+b*N+S*z+T*j,r[11]=w*_+b*U+S*V+T*G,r[15]=w*D+b*O+S*K+T*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],p=t[6],h=t[10],d=t[14],m=t[3],y=t[7],x=t[11],g=t[15],w=l*d-c*h,b=o*d-c*p,S=o*h-l*p,T=a*d-c*u,f=a*h-l*u,v=a*p-o*u;return e*(y*w-x*b+g*S)-n*(m*w-x*T+g*f)+s*(m*b-y*T+g*v)-r*(m*S-y*f+x*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=t[9],h=t[10],d=t[11],m=t[12],y=t[13],x=t[14],g=t[15],w=e*o-n*a,b=e*l-s*a,S=e*c-r*a,T=n*l-s*o,f=n*c-r*o,v=s*c-r*l,_=u*y-p*m,D=u*x-h*m,C=u*g-d*m,N=p*x-h*y,U=p*g-d*y,O=h*g-d*x,R=w*O-b*U+S*N+T*C-f*D+v*_;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/R;return t[0]=(o*O-l*U+c*N)*z,t[1]=(s*U-n*O-r*N)*z,t[2]=(y*v-x*f+g*T)*z,t[3]=(h*f-p*v-d*T)*z,t[4]=(l*C-a*O-c*D)*z,t[5]=(e*O-s*C+r*D)*z,t[6]=(x*S-m*v-g*b)*z,t[7]=(u*v-h*S+d*b)*z,t[8]=(a*U-o*C+c*_)*z,t[9]=(n*C-e*U-r*_)*z,t[10]=(m*f-y*S+g*w)*z,t[11]=(p*S-u*f-d*w)*z,t[12]=(o*D-a*N-l*_)*z,t[13]=(e*N-n*D+s*_)*z,t[14]=(y*b-m*T-x*w)*z,t[15]=(u*T-p*b+h*w)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,p=o+o,h=r*c,d=r*u,m=r*p,y=a*u,x=a*p,g=o*p,w=l*c,b=l*u,S=l*p,T=n.x,f=n.y,v=n.z;return s[0]=(1-(y+g))*T,s[1]=(d+S)*T,s[2]=(m-b)*T,s[3]=0,s[4]=(d-S)*f,s[5]=(1-(h+g))*f,s[6]=(x+w)*f,s[7]=0,s[8]=(m+b)*v,s[9]=(x-w)*v,s[10]=(1-(h+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Sr.set(s[0],s[1],s[2]).length(),o=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wi.copy(this);let c=1/a,u=1/o,p=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=u,Wi.elements[5]*=u,Wi.elements[6]*=u,Wi.elements[8]*=p,Wi.elements[9]*=p,Wi.elements[10]*=p,e.setFromRotationMatrix(Wi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ri,l=!1){let c=this.elements,u=2*r/(e-t),p=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Ri)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Vr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ri,l=!1){let c=this.elements,u=2/(e-t),p=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Ri)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Vr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Tc.prototype.isMatrix4=!0;var Pe=Tc,Sr=new Y,Wi=new Pe,iv=new Y(0,0,0),sv=new Y(1,1,1),Ds=new Y,ml=new Y,yi=new Y,Bd=new Pe,zd=new Rn,Ii=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zd.setFromEuler(this),this.setFromQuaternion(zd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rv=0,kd=new Y,wr=new Rn,cs=new Pe,gl=new Y,Pa=new Y,av=new Y,ov=new Rn,Hd=new Y(1,0,0),Gd=new Y(0,1,0),Vd=new Y(0,0,1),Wd={type:"added"},lv={type:"removed"},Tr={type:"childadded",child:null},ch={type:"childremoved",child:null},dn=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Ii,n=new Rn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Le}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(Hd,t)}rotateY(t){return this.rotateOnAxis(Gd,t)}rotateZ(t){return this.rotateOnAxis(Vd,t)}translateOnAxis(t,e){return kd.copy(t).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hd,t)}translateY(t){return this.translateOnAxis(Gd,t)}translateZ(t){return this.translateOnAxis(Vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gl.copy(t):gl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Pa,gl,this.up):cs.lookAt(gl,Pa,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(cs),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lv),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,t,av),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,ov,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),p=a(t.shapes),h=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new Y(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cv={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),g=this._getHandJoint(c,y);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},vl={h:0,s:0,l:0};function uh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ze.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ze.workingColorSpace){if(t=pf(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=uh(a,r,t+1/3),this.g=uh(a,r,t),this.b=uh(a,r,t-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=jp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=kr(t.r),this.g=kr(t.g),this.b=kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Ze.workingToColorSpace(si.copy(this),t),Math.round(ke(si.r*255,0,255))*65536+Math.round(ke(si.g*255,0,255))*256+Math.round(ke(si.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ze.workingColorSpace){Ze.workingToColorSpace(si.copy(this),e);let n=si.r,s=si.g,r=si.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ze.workingColorSpace){return Ze.workingToColorSpace(si.copy(this),e),t.r=si.r,t.g=si.g,t.b=si.b,t}getStyle(t=Qe){Ze.workingToColorSpace(si.copy(this),t);let e=si.r,n=si.g,s=si.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ns),this.setHSL(Ns.h+t,Ns.s+e,Ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ns),t.getHSL(vl);let n=Ga(Ns.h,vl.h,e),s=Ga(Ns.s,vl.s,e),r=Ga(Ns.l,vl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new Zt;Zt.NAMES=jp;var Ja=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},or=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xi=new Y,us=new Y,hh=new Y,hs=new Y,Ar=new Y,Er=new Y,Xd=new Y,fh=new Y,dh=new Y,ph=new Y,mh=new sn,gh=new sn,vh=new sn,ps=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xi.subVectors(t,e),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xi.subVectors(s,e),us.subVectors(n,e),hh.subVectors(t,e);let a=Xi.dot(Xi),o=Xi.dot(us),l=Xi.dot(hh),c=us.dot(us),u=us.dot(hh),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let h=1/p,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hs.x),l.addScaledVector(a,hs.y),l.addScaledVector(o,hs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return mh.setScalar(0),gh.setScalar(0),vh.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,n),vh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mh,r.x),a.addScaledVector(gh,r.y),a.addScaledVector(vh,r.z),a}static isFrontFacing(t,e,n,s){return Xi.subVectors(n,e),us.subVectors(t,e),Xi.cross(us).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Xi.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ar.subVectors(s,n),Er.subVectors(r,n),fh.subVectors(t,n);let l=Ar.dot(fh),c=Er.dot(fh);if(l<=0&&c<=0)return e.copy(n);dh.subVectors(t,s);let u=Ar.dot(dh),p=Er.dot(dh);if(u>=0&&p<=u)return e.copy(s);let h=l*p-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Ar,a);ph.subVectors(t,r);let d=Ar.dot(ph),m=Er.dot(ph);if(m>=0&&d<=m)return e.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Er,o);let x=u*m-d*p;if(x<=0&&p-u>=0&&d-m>=0)return Xd.subVectors(r,s),o=(p-u)/(p-u+(d-m)),e.copy(s).addScaledVector(Xd,o);let g=1/(x+y+h);return a=y*g,o=h*g,e.copy(n).addScaledVector(Ar,a).addScaledVector(Er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ts=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xl.copy(n.boundingBox)),xl.applyMatrix4(t.matrixWorld),this.union(xl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ia),yl.subVectors(this.max,Ia),Cr.subVectors(t.a,Ia),Rr.subVectors(t.b,Ia),Pr.subVectors(t.c,Ia),Us.subVectors(Rr,Cr),Fs.subVectors(Pr,Rr),ir.subVectors(Cr,Pr);let e=[0,-Us.z,Us.y,0,-Fs.z,Fs.y,0,-ir.z,ir.y,Us.z,0,-Us.x,Fs.z,0,-Fs.x,ir.z,0,-ir.x,-Us.y,Us.x,0,-Fs.y,Fs.x,0,-ir.y,ir.x,0];return!xh(e,Cr,Rr,Pr,yl)||(e=[1,0,0,0,1,0,0,0,1],!xh(e,Cr,Rr,Pr,yl))?!1:(_l.crossVectors(Us,Fs),e=[_l.x,_l.y,_l.z],xh(e,Cr,Rr,Pr,yl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fs=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Yi=new Y,xl=new ts,Cr=new Y,Rr=new Y,Pr=new Y,Us=new Y,Fs=new Y,ir=new Y,Ia=new Y,yl=new Y,_l=new Y,sr=new Y;function xh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){sr.fromArray(i,r);let o=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),u=n.dot(sr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var On=new Y,Ml=new ee,uv=0,Bn=class extends qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ff,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=t!==void 0?du(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ml.fromBufferAttribute(this,e),Ml.applyMatrix3(t),this.setXY(e,Ml.x,Ml.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix3(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vf(t,this.array)}};var ja=class extends Bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qa=class extends Bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xe=class extends Bn{constructor(t,e,n){super(new Float32Array(t),e,n)}},hv=new ts,La=new Y,yh=new Y,vs=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(La,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(yh)),this.expandByPoint(La.copy(t.center).sub(yh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fv=0,Ci=new Pe,_h=new dn,Ir=new Y,_i=new ts,Da=new ts,qn=new Y,pn=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Og(t)?Qa:ja)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,n){return Ci.makeTranslation(t,e,n),this.applyMatrix4(Ci),this}scale(t,e,n){return Ci.makeScale(t,e,n),this.applyMatrix4(Ci),this}lookAt(t){return _h.lookAt(t),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(qn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(qn),qn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(qn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(qn.addVectors(_i.min,Da.min),_i.expandByPoint(qn),qn.addVectors(_i.max,Da.max),_i.expandByPoint(qn)):(_i.expandByPoint(Da.min),_i.expandByPoint(Da.max))}_i.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)qn.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(t,c),qn.add(Ir)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new Y,l[D]=new Y;let u=new Y,p=new Y,h=new Y,d=new ee,m=new ee,y=new ee,x=new Y,g=new Y;function w(D,C,N){c[D]=c[C]=c[N]=1,u.fromBufferAttribute(n,D),p.fromBufferAttribute(n,C),h.fromBufferAttribute(n,N),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,N),p.sub(u),h.sub(u),m.sub(d),y.sub(d);let U=1/(m.x*y.y-y.x*m.y);isFinite(U)&&(x.copy(p).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(U),g.copy(h).multiplyScalar(m.x).addScaledVector(p,-y.x).multiplyScalar(U),o[D].add(x),o[C].add(x),o[N].add(x),l[D].add(g),l[C].add(g),l[N].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,C=b.length;D<C;++D){let N=b[D],U=N.start,O=N.count;for(let R=U,z=U+O;R<z;R+=3)w(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let S=new Y,T=new Y,f=new Y,v=new Y;function _(D){f.fromBufferAttribute(s,D),v.copy(f);let C=o[D];S.copy(C),S.sub(f.multiplyScalar(f.dot(C))).normalize(),T.crossVectors(v,C);let U=T.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,U)}for(let D=0,C=n.count;D<C;++D)c[D]&&_(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,u=new Y,p=new Y;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),y=t.getX(h+1),x=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,x),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,p=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let y=0,x=l.length;y<x;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let g=0;g<u;g++)h[m++]=c[d++]}return new Bn(h,u,p)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){let d=c[p];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let h=0,d=p.length;h<d;h++)u.push(p[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ic=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ff,this.updateRanges=[],this.version=0,this.uuid=Ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ci=new Y,to=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?du(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ci.fromBufferAttribute(this,e),ci.applyMatrix4(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ci.fromBufferAttribute(this,e),ci.applyNormalMatrix(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ci.fromBufferAttribute(this,e),ci.transformDirection(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Bn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vf(t,this.data.array)}},Mh=new Y,dv=new Y,pv=new Le,Mi=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mh.subVectors(n,e).cross(dv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pv.getNormalMatrix(t),s=this.coplanarPoint(Mh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mv=0,Li=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=ra,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yh,this.blendDst=qh,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wl,this.stencilZFail=Wl,this.stencilZPass=Wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Si=class extends Li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lr,Na=new Y,Dr=new Y,Nr=new Y,Ur=new ee,Ua=new ee,Qp=new Pe,bl=new Y,Fa=new Y,Sl=new Y,qd=new ee,bh=new ee,Kd=new ee,Di=class extends dn{constructor(t=new Si){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new pn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ic(e,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new to(n,3,0,!1)),Lr.setAttribute("uv",new to(n,2,3,!1))}this.geometry=Lr,this.material=t,this.center=new ee(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),Qp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;wl(bl.set(-.5,-.5,0),Nr,a,Dr,s,r),wl(Fa.set(.5,-.5,0),Nr,a,Dr,s,r),wl(Sl.set(.5,.5,0),Nr,a,Dr,s,r),qd.set(0,0),bh.set(1,0),Kd.set(1,1);let o=t.ray.intersectTriangle(bl,Fa,Sl,!1,Na);if(o===null&&(wl(Fa.set(-.5,.5,0),Nr,a,Dr,s,r),bh.set(0,1),o=t.ray.intersectTriangle(bl,Sl,Fa,!1,Na),o===null))return;let l=t.ray.origin.distanceTo(Na);l<t.near||l>t.far||e.push({distance:l,point:Na.clone(),uv:ps.getInterpolation(Na,bl,Fa,Sl,qd,bh,Kd,new ee),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function wl(i,t,e,n,s,r){Ur.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ua.x=r*Ur.x-s*Ur.y,Ua.y=s*Ur.x+r*Ur.y):Ua.copy(Ur),i.copy(t),i.x+=Ua.x,i.y+=Ua.y,i.applyMatrix4(Qp)}var ds=new Y,Sh=new Y,Tl=new Y,Al=new Y,Bs=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ds.copy(this.origin).addScaledVector(this.direction,e),ds.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sh.copy(t).add(e).multiplyScalar(.5),Tl.copy(e).sub(t).normalize(),Al.copy(this.origin).sub(Sh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Tl),o=Al.dot(this.direction),l=-Al.dot(Tl),c=Al.lengthSq(),u=Math.abs(1-a*a),p,h,d,m;if(u>0)if(p=a*l-o,h=a*o-l,m=r*u,p>=0)if(h>=-m)if(h<=m){let y=1/u;p*=y,h*=y,d=p*(p+a*h+2*o)+h*(a*p+h+2*l)+c}else h=r,p=Math.max(0,-(a*h+o)),d=-p*p+h*(h+2*l)+c;else h=-r,p=Math.max(0,-(a*h+o)),d=-p*p+h*(h+2*l)+c;else h<=-m?(p=Math.max(0,-(-a*r+o)),h=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+h*(h+2*l)+c):h<=m?(p=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(p=Math.max(0,-(a*r+o)),h=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+h*(h+2*l)+c);else h=a>0?-r:r,p=Math.max(0,-(a*h+o)),d=-p*p+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Sh).addScaledVector(Tl,h),d}intersectSphere(t,e){if(t.radius<0)return null;ds.subVectors(t.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-h.z)*p,l=(t.max.z-h.z)*p):(o=(t.max.z-h.z)*p,l=(t.min.z-h.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ds)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=t.x-a.x,h=t.y-a.y,d=t.z-a.z,m=e.x-a.x,y=e.y-a.y,x=e.z-a.z,g=n.x-a.x,w=n.y-a.y,b=n.z-a.z,S=Math.abs(l),T=Math.abs(c),f=Math.abs(u),v,_,D,C,N,U,O,R,z,V,K,xt;if(S>=T&&S>=f?(D=l,U=p,z=m,xt=g,l>=0?(v=c,_=u,C=h,N=d,O=y,R=x,V=w,K=b):(v=u,_=c,C=d,N=h,O=x,R=y,V=b,K=w)):T>=f?(D=c,U=h,z=y,xt=w,c>=0?(v=u,_=l,C=d,N=p,O=x,R=m,V=b,K=g):(v=l,_=u,C=p,N=d,O=m,R=x,V=g,K=b)):(D=u,U=d,z=x,xt=b,u>=0?(v=l,_=c,C=p,N=h,O=m,R=y,V=g,K=w):(v=c,_=l,C=h,N=p,O=y,R=m,V=w,K=g)),D===0)return null;let j=v/D,G=_/D,P=1/D,yt=C-j*U,mt=N-G*U,nt=O-j*z,ot=R-G*z,lt=V-j*xt,Pt=K-G*xt,J=lt*ot-Pt*nt,Vt=yt*Pt-mt*lt,ne=nt*mt-ot*yt;if(s){if(J<0||Vt<0||ne<0)return null}else if((J<0||Vt<0||ne<0)&&(J>0||Vt>0||ne>0))return null;let Ht=J+Vt+ne;if(Ht===0)return null;let Ft=P*(J*U+Vt*z+ne*xt);return(Ht>0?Ft<0:Ft>0)?null:this.at(Ft/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zd=new Pe,rr=new Bs,El=new vs,$d=new Y,Cl=new Y,Rl=new Y,Pl=new Y,wh=new Y,Il=new Y,Jd=new Y,Ll=new Y,ue=class extends dn{constructor(t=new pn,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Il.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],p=r[l];u!==0&&(wh.fromBufferAttribute(p,t),a?Il.addScaledVector(wh,u):Il.addScaledVector(wh.sub(e),u))}e.add(Il)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(El.containsPoint(rr.origin)===!1&&(rr.intersectSphere(El,$d)===null||rr.origin.distanceToSquared($d)>(t.far-t.near)**2))&&(Zd.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Zd),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let x=h[m],g=a[x.materialIndex],w=Math.max(x.start,d.start),b=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let S=w,T=b;S<T;S+=3){let f=o.getX(S),v=o.getX(S+1),_=o.getX(S+2);s=Dl(this,g,t,n,c,u,p,f,v,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let x=m,g=y;x<g;x+=3){let w=o.getX(x),b=o.getX(x+1),S=o.getX(x+2);s=Dl(this,a,t,n,c,u,p,w,b,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let x=h[m],g=a[x.materialIndex],w=Math.max(x.start,d.start),b=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let S=w,T=b;S<T;S+=3){let f=S,v=S+1,_=S+2;s=Dl(this,g,t,n,c,u,p,f,v,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let x=m,g=y;x<g;x+=3){let w=x,b=x+1,S=x+2;s=Dl(this,a,t,n,c,u,p,w,b,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function gv(i,t,e,n,s,r,a,o){let l;if(t.side===Jn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gn,o),l===null)return null;Ll.copy(o),Ll.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ll);return c<e.near||c>e.far?null:{distance:c,point:Ll.clone(),object:i}}function Dl(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Cl),i.getVertexPosition(l,Rl),i.getVertexPosition(c,Pl);let u=gv(i,t,e,n,Cl,Rl,Pl,Jd);if(u){let p=new Y;ps.getBarycoord(Jd,Cl,Rl,Pl,p),s&&(u.uv=ps.getInterpolatedAttribute(s,o,l,c,p,new ee)),r&&(u.uv1=ps.getInterpolatedAttribute(r,o,l,c,p,new ee)),a&&(u.normal=ps.getInterpolatedAttribute(a,o,l,c,p,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new Y,materialIndex:0};ps.getNormal(Cl,Rl,Pl,h.normal),u.face=h,u.barycoord=p}return u}var lr=class extends Zn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Kn,u=Kn,p,h){super(null,a,o,l,c,u,s,r,p,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class extends Bn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new Pe,jd=new Pe,Nl=[],Qd=new ts,vv=new Pe,Oa=new ue,Ba=new vs,mn=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $e(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),Qd.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Qd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),Ba.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(n),t.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),jd.multiplyMatrices(n,Fr),Oa.matrixWorld=jd,Oa.raycast(t,Nl);for(let a=0,o=Nl.length;a<o;a++){let l=Nl[a];l.instanceId=r,l.object=this,e.push(l)}Nl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $e(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,Dc,Fi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ar=new vs,xv=new ee(.5,.5),Ul=new Y,es=class{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ri,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],h=r[6],d=r[7],m=r[8],y=r[9],x=r[10],g=r[11],w=r[12],b=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,d-u,g-m,T-w).normalize(),s[1].setComponents(c+a,d+u,g+m,T+w).normalize(),s[2].setComponents(c+o,d+p,g+y,T+b).normalize(),s[3].setComponents(c-o,d-p,g-y,T-b).normalize(),n)s[4].setComponents(l,h,x,S).normalize(),s[5].setComponents(c-l,d-h,g-x,T-S).normalize();else if(s[4].setComponents(c-l,d-h,g-x,T-S).normalize(),e===Ri)s[5].setComponents(c+l,d+h,g+x,T+S).normalize();else if(e===Vr)s[5].setComponents(l,h,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=xv.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ul.x=s.normal.x>0?t.max.x:t.min.x,Ul.y=s.normal.y>0?t.max.y:t.min.y,Ul.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tp=new Pe,sc=class i{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];tp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(tp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Zr=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ep=new Pe,Dh=new Bs,Fl=new vs,Ol=new Y,cr=class extends dn{constructor(t=new pn,e=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fl.copy(n.boundingSphere),Fl.applyMatrix4(s),Fl.radius+=r,t.ray.intersectsSphere(Fl)===!1)return;ep.copy(s).invert(),Dh.copy(t.ray).applyMatrix4(ep);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,y=d;m<y;m++){let x=c.getX(m);Ol.fromBufferAttribute(p,x),np(Ol,x,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let m=h,y=d;m<y;m++)Ol.fromBufferAttribute(p,m),np(Ol,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function np(i,t,e,n,s,r,a){let o=Dh.distanceSqToPoint(i);if(o<e){let l=new Y;Dh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var eo=class extends Zn{constructor(t=[],e=dr,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gn=class extends Zn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xs=class extends Zn{constructor(t,e,n=Ki,s,r,a,o=Kn,l=Kn,c,u=gs,p=1){if(u!==gs&&u!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:p};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},no=class extends xs{constructor(t,e=Ki,n=dr,s,r,a=Kn,o=Kn,l,c=gs){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},io=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class i extends pn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],h=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2));function m(y,x,g,w,b,S,T,f,v,_,D){let C=S/v,N=T/_,U=S/2,O=T/2,R=f/2,z=v+1,V=_+1,K=0,xt=0,j=new Y;for(let G=0;G<V;G++){let P=G*N-O;for(let yt=0;yt<z;yt++){let mt=yt*C-U;j[y]=mt*w,j[x]=P*b,j[g]=R,c.push(j.x,j.y,j.z),j[y]=0,j[x]=0,j[g]=f>0?1:-1,u.push(j.x,j.y,j.z),p.push(yt/v),p.push(1-G/_),K+=1}}for(let G=0;G<_;G++)for(let P=0;P<v;P++){let yt=h+P+z*G,mt=h+P+z*(G+1),nt=h+(P+1)+z*(G+1),ot=h+(P+1)+z*G;l.push(yt,mt,ot),l.push(mt,nt,ot),xt+=6}o.addGroup(d,xt,D),d+=xt,h+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hn=class i extends pn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],h=[],d=[],m=0,y=[],x=n/2,g=0;w(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function w(){let S=new Y,T=new Y,f=0,v=(e-t)/n;for(let _=0;_<=r;_++){let D=[],C=_/r,N=C*(e-t)+t;for(let U=0;U<=s;U++){let O=U/s,R=O*l+o,z=Math.sin(R),V=Math.cos(R);T.x=N*z,T.y=-C*n+x,T.z=N*V,p.push(T.x,T.y,T.z),S.set(z,v,V).normalize(),h.push(S.x,S.y,S.z),d.push(O,1-C),D.push(m++)}y.push(D)}for(let _=0;_<s;_++)for(let D=0;D<r;D++){let C=y[D][_],N=y[D+1][_],U=y[D+1][_+1],O=y[D][_+1];(t>0||D!==0)&&(u.push(C,N,O),f+=3),(e>0||D!==r-1)&&(u.push(N,U,O),f+=3)}c.addGroup(g,f,0),g+=f}function b(S){let T=m,f=new ee,v=new Y,_=0,D=S===!0?t:e,C=S===!0?1:-1;for(let U=1;U<=s;U++)p.push(0,x*C,0),h.push(0,C,0),d.push(.5,.5),m++;let N=m;for(let U=0;U<=s;U++){let R=U/s*l+o,z=Math.cos(R),V=Math.sin(R);v.x=D*V,v.y=x*C,v.z=D*z,p.push(v.x,v.y,v.z),h.push(0,C,0),f.x=z*.5+.5,f.y=V*.5*C+.5,d.push(f.x,f.y),m++}for(let U=0;U<s;U++){let O=T+U,R=N+U;S===!0?u.push(R,R+1,O):u.push(R+1,R,O),_+=3}c.addGroup(g,_,S===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},so=class i extends hn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ee:new Y);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,s=[],r=[],a=[],o=new Y,l=new Pe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new Y)}r[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ke(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends wi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ee){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*p+this.aX,c=h*p+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rc=class extends $r{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,p){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+p)+(l-o)/p;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ip=new Y,sp=new Y,Th=new xf,Ah=new xf,Eh=new xf,ac=class extends wi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(sp.subVectors(s[0],s[1]).add(s[0]),c=sp);let p=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ip.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ip),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(p),d),y=Math.pow(p.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d);y<1e-4&&(y=1),m<1e-4&&(m=y),x<1e-4&&(x=y),Th.initNonuniformCatmullRom(c.x,p.x,h.x,u.x,m,y,x),Ah.initNonuniformCatmullRom(c.y,p.y,h.y,u.y,m,y,x),Eh.initNonuniformCatmullRom(c.z,p.z,h.z,u.z,m,y,x)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(c.x,p.x,h.x,u.x,this.tension),Ah.initCatmullRom(c.y,p.y,h.y,u.y,this.tension),Eh.initCatmullRom(c.z,p.z,h.z,u.z,this.tension));return n.set(Th.calc(l),Ah.calc(l),Eh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function yv(i,t){let e=1-i;return e*e*t}function _v(i,t){return 2*(1-i)*i*t}function Mv(i,t){return i*i*t}function Va(i,t,e,n){return yv(i,t)+_v(i,e)+Mv(i,n)}function bv(i,t){let e=1-i;return e*e*e*t}function Sv(i,t){let e=1-i;return 3*e*e*i*t}function wv(i,t){return 3*(1-i)*i*i*t}function Tv(i,t){return i*i*i*t}function Wa(i,t,e,n,s){return bv(i,t)+Sv(i,e)+wv(i,n)+Tv(i,s)}var ro=class extends wi{constructor(t=new ee,e=new ee,n=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ee){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wa(t,s.x,r.x,a.x,o.x),Wa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oc=class extends wi{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wa(t,s.x,r.x,a.x,o.x),Wa(t,s.y,r.y,a.y,o.y),Wa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ao=class extends wi{constructor(t=new ee,e=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ee){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ee){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends wi{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends wi{constructor(t=new ee,e=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ee){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Va(t,s.x,r.x,a.x),Va(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends wi{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Va(t,s.x,r.x,a.x),Va(t,s.y,r.y,a.y),Va(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ee){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(rp(o,l.x,c.x,u.x,p.x),rp(o,l.y,c.y,u.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ee().fromArray(s))}return this}},ap=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:ac,CubicBezierCurve:ro,CubicBezierCurve3:oc,EllipseCurve:$r,LineCurve:ao,LineCurve3:lc,QuadraticBezierCurve:oo,QuadraticBezierCurve3:cc,SplineCurve:lo}),uc=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ap[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ap[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},co=class extends uc{constructor(t){super(),this.type="Path",this.currentPoint=new ee,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ao(this.currentPoint.clone(),new ee(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new oo(this.currentPoint.clone(),new ee(t,e),new ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ro(this.currentPoint.clone(),new ee(t,e),new ee(n,s),new ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new lo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new $r(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Jr=class extends co{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new co().fromJSON(s))}return this}};function Av(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=t0(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Iv(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,p=l;for(let h=e;h<s;h+=e){let d=i[h],m=i[h+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>p&&(p=m)}c=Math.max(u-o,p-l),c=c!==0?32767/c:0}return uo(r,a,e,o,l,c,0),a}function t0(i,t,e,n,s){let r;if(s===Gv(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=op(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=op(a/n|0,i[a],i[a+1],r);return r&&jr(r,r.next)&&(fo(r),r=r.next),r}function ur(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(jr(e,e.next)||Cn(e.prev,e,e.next)===0)){if(fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function uo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Fv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Cv(i,n,s,r):Ev(i)){t.push(l.i,i.i,c.i),fo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Rv(ur(i),t),uo(i,t,e,n,s,r,2)):a===2&&Pv(i,t,e,n,s,r):uo(ur(i),t,e,n,s,r,1);break}}}function Ev(i){let t=i.prev,e=i,n=i.next;if(Cn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),p=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=p&&m.y<=d&&za(s,o,r,l,a,c,m.x,m.y)&&Cn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Cv(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,p=r.y,h=a.y,d=Math.min(o,l,c),m=Math.min(u,p,h),y=Math.max(o,l,c),x=Math.max(u,p,h),g=Nh(d,m,t,e,n),w=Nh(y,x,t,e,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=g&&S&&S.z<=w;){if(b.x>=d&&b.x<=y&&b.y>=m&&b.y<=x&&b!==s&&b!==a&&za(o,u,l,p,c,h,b.x,b.y)&&Cn(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=d&&S.x<=y&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&za(o,u,l,p,c,h,S.x,S.y)&&Cn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=y&&b.y>=m&&b.y<=x&&b!==s&&b!==a&&za(o,u,l,p,c,h,b.x,b.y)&&Cn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=w;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&za(o,u,l,p,c,h,S.x,S.y)&&Cn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Rv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!jr(n,s)&&n0(n,e,e.next,s)&&ho(n,s)&&ho(s,n)&&(t.push(n.i,e.i,s.i),fo(e),fo(e.next),e=i=s),e=e.next}while(e!==i);return ur(e)}function Pv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zv(a,o)){let l=i0(a,o);a=ur(a,a.next),l=ur(l,l.next),uo(a,t,e,n,s,r,0),uo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Iv(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=t0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bv(c))}s.sort(Lv);for(let r=0;r<s.length;r++)e=Dv(s[r],e);return e}function Lv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Dv(i,t){let e=Nv(i,t);if(!e)return t;let n=i0(e,i);return ur(n,n.next),ur(e,e.next)}function Nv(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(jr(i,e))return e;do{if(jr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&e0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);ho(e,i)&&(p<u||p===u&&(e.x>a.x||e.x===a.x&&Uv(a,e)))&&(a=e,u=p)}e=e.next}while(e!==o);return a}function Uv(i,t){return Cn(i.prev,i,t.prev)<0&&Cn(t.next,i,i.next)<0}function Fv(i,t,e,n){let s=i;do s.z===0&&(s.z=Nh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ov(s)}function Ov(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Nh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function e0(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function za(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&e0(i,t,e,n,s,r,a,o)}function zv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!kv(i,t)&&(ho(i,t)&&ho(t,i)&&Hv(i,t)&&(Cn(i.prev,i,t.prev)||Cn(i,t.prev,t))||jr(i,t)&&Cn(i.prev,i,i.next)>0&&Cn(t.prev,t,t.next)>0)}function Cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function jr(i,t){return i.x===t.x&&i.y===t.y}function n0(i,t,e,n){let s=zl(Cn(i,t,e)),r=zl(Cn(i,t,n)),a=zl(Cn(e,n,i)),o=zl(Cn(e,n,t));return!!(s!==r&&a!==o||s===0&&Bl(i,e,t)||r===0&&Bl(i,n,t)||a===0&&Bl(e,i,n)||o===0&&Bl(e,t,n))}function Bl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zl(i){return i>0?1:i<0?-1:0}function kv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&n0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ho(i,t){return Cn(i.prev,i,i.next)<0?Cn(i,t,i.next)>=0&&Cn(i,i.prev,t)>=0:Cn(i,t,i.prev)<0||Cn(i,i.next,t)<0}function Hv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function i0(i,t){let e=Uh(i.i,i.x,i.y),n=Uh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function op(i,t,e,n){let s=Uh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Fh=class{static triangulate(t,e,n=2){return Av(t,e,n)}},Hr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];lp(t),cp(n,t);let a=t.length;e.forEach(lp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,cp(n,e[l]);let o=Fh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function cp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var De=class i extends pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=t/o,h=e/l,d=[],m=[],y=[],x=[];for(let g=0;g<u;g++){let w=g*h-a;for(let b=0;b<c;b++){let S=b*p-r;m.push(S,-w,0),y.push(0,0,1),x.push(b/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){let b=w+c*g,S=w+c*(g+1),T=w+1+c*(g+1),f=w+1+c*g;d.push(b,S,f),d.push(S,T,f)}this.setIndex(d),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var po=class i extends pn{constructor(t=new Jr([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(a,2));function c(u){let p=s.length/3,h=u.extractPoints(e),d=h.shape,m=h.holes;Hr.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,g=m.length;x<g;x++){let w=m[x];Hr.isClockWise(w)===!0&&(m[x]=w.reverse())}let y=Hr.triangulateShape(d,m);for(let x=0,g=m.length;x<g;x++){let w=m[x];d=d.concat(w)}for(let x=0,g=d.length;x<g;x++){let w=d[x];s.push(w.x,w.y,0),r.push(0,0,1),a.push(w.x,w.y)}for(let x=0,g=y.length;x<g;x++){let w=y[x],b=w[0]+p,S=w[1]+p,T=w[2]+p;n.push(b,S,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Vv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Vv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var mo=class i extends pn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],p=new Y,h=new Y,d=[],m=[],y=[],x=[];for(let g=0;g<=n;g++){let w=[],b=g/n,S=a+b*o,T=t*Math.cos(S),f=Math.sqrt(t*t-T*T),v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let _=0;_<=e;_++){let D=_/e,C=s+D*r;p.x=-f*Math.cos(C),p.y=T,p.z=f*Math.sin(C),m.push(p.x,p.y,p.z),h.copy(p).normalize(),y.push(h.x,h.y,h.z),x.push(D+v,1-b),w.push(c++)}u.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){let b=u[g][w+1],S=u[g][w],T=u[g+1][w],f=u[g+1][w+1];(g!==0||a>0)&&d.push(b,S,f),(g!==n-1||l<Math.PI)&&d.push(S,T,f)}this.setIndex(d),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(up(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(up(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ai(i){let t={};for(let e=0;e<i.length;e++){let n=mr(i[e]);for(let s in n)t[s]=n[s]}return t}function up(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ze.workingColorSpace}var s0={clone:mr,merge:ai},Xv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xv,this.fragmentShader=Yv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=Wv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hc=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dn=class extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _n=class extends Li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Ac,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fc=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dc=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},hr=class extends Li{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Zt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function kl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,o=2*e-n;break;case Lh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:a=t,l=2*n-e;break;case Lh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),y=m*m,x=y*m,g=-h*x+2*h*y-h*m,w=(1+h)*x+(-1.5-2*h)*y+(-.5+h)*m+1,b=(-1-d)*x+(1.5+d)*y+.5*m,S=d*x-d*y;for(let T=0;T!==o;++T)r[T]=g*a[u+T]+w*a[c+T]+b*a[l+T]+S*a[p+T];return r}},mc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),p=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*p+a[l+h]*u;return r}},gc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vc=class extends zs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let m=(n-e)/(s-e),y=1-m;for(let x=0;x!==o;++x)r[x]=a[c+x]*y+a[l+x]*m;return r}let h=o*2,d=t-1;for(let m=0;m!==o;++m){let y=a[c+m],x=a[l+m],g=d*h+m*2,w=p[g],b=p[g+1],S=t*h+m*2,T=u[S],f=u[S+1],v=Kv(n,e,w,T,s);r[m]=r0(v,y,b,f,x)}return r}};function r0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function qv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Kv(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=r0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=qv(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),kl(t.settings)&&(n.settings={inTangents:Or(t.settings.inTangents,Array),outTangents:Or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xa:e=this.InterpolantFactoryMethodDiscrete;break;case Ql:e=this.InterpolantFactoryMethodLinear;break;case Vl:e=this.InterpolantFactoryMethodSmooth;break;case Rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return Vl;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;kl(this.settings)&&(hp(this.settings.inTangents,t),hp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;kl(this.settings)&&(fp(this.settings.inTangents,t),fp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Bg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,h=p-n,d=p+n;for(let m=0;m!==n;++m){let y=e[p+m];if(y!==e[h+m]||y!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,kl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function fp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=Ql;var ks=class extends Ti{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Xa;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}};xc.prototype.ValueTypeName="color";var yc=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}};yc.prototype.ValueTypeName="number";var _c=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},go=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends Ti{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Xa;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}};Mc.prototype.ValueTypeName="vector";var bc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=c.length;p<h;p+=2){let d=c[p],m=c[p+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},a0=new bc,Sc=class{constructor(t){this.manager=t!==void 0?t:a0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},vo=class extends Qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ch=new Pe,dp=new Y,pp=new Y,xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dp.setFromMatrixPosition(t.matrixWorld),e.position.copy(dp),pp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Hl=new Y,Gl=new Rn,Qi=new Y,yo=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hl,Gl,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Gl,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Hl,Gl,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Gl,Qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new Y,mp=new ee,gp=new ee,Hn=class extends yo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Os.x,Os.y).multiplyScalar(-t/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-t/Os.z)}getViewSize(t,e){return this.getViewBounds(t,mp,gp),e.subVectors(gp,mp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Oh=class extends xo{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}},ta=class extends Qr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fr=class extends yo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bh=class extends xo{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Bh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ni=class extends pn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Br=-90,zr=1,na=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(Br,zr,t,e);s.layers=this.layers,this.add(s);let r=new Hn(Br,zr,t,e);r.layers=this.layers,this.add(r);let a=new Hn(Br,zr,t,e);a.layers=this.layers,this.add(a);let o=new Hn(Br,zr,t,e);o.layers=this.layers,this.add(o);let l=new Hn(Br,zr,t,e);l.layers=this.layers,this.add(l);let c=new Hn(Br,zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,h,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},wc=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _f="\\[\\]\\.:\\/",Zv=new RegExp("["+_f+"]","g"),Mf="[^"+_f+"]",$v="[^"+_f.replace("\\.","")+"]",Jv=/((?:WC+[\/:])*)/.source.replace("WC",Mf),jv=/(WCOD+)?/.source.replace("WCOD",$v),Qv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mf),tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mf),ex=new RegExp("^"+Jv+jv+Qv+tx+"$"),nx=["material","materials","bones","map"],zh=class{constructor(t,e,n){let s=n||Mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Mn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zv,"")}static parseTrackName(t){let e=ex.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mn.Composite=zh;Mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mn.prototype.GetterByBindingType=[Mn.prototype._getValue_direct,Mn.prototype._getValue_array,Mn.prototype._getValue_arrayElement,Mn.prototype._getValue_toArray];Mn.prototype.SetterByBindingTypeAndVersioning=[[Mn.prototype._setValue_direct,Mn.prototype._setValue_direct_setNeedsUpdate,Mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_array,Mn.prototype._setValue_array_setNeedsUpdate,Mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_arrayElement,Mn.prototype._setValue_arrayElement_setNeedsUpdate,Mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_fromArray,Mn.prototype._setValue_fromArray_setNeedsUpdate,Mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dS=new Float32Array(1);var vp=new Pe,_o=class{constructor(t,e,n=0,s=1/0){this.ray=new Bs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vp),this}intersectObject(t,e=!0,n=[]){return kh(t,this,n,e),n.sort(xp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)kh(t[s],this,n,e);return n.sort(xp),n}};function xp(i,t){return i.distance-t.distance}function kh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)kh(r[a],t,e,!0)}}var ia=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ke(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ef=class Ef{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ef.prototype.isMatrix2=!0;var Hh=Ef;var Mo=class extends qi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function bf(i,t,e,n){let s=ix(n);switch(e){case of:return i*t;case Dc:return i*t/s.components*s.byteLength;case Nc:return i*t/s.components*s.byteLength;case Xs:return i*t*2/s.components*s.byteLength;case Uc:return i*t*2/s.components*s.byteLength;case lf:return i*t*3/s.components*s.byteLength;case Zi:return i*t*4/s.components*s.byteLength;case Fc:return i*t*4/s.components*s.byteLength;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bc:case kc:return Math.max(i,16)*Math.max(t,8)/4;case Oc:case zc:return Math.max(i,8)*Math.max(t,8)/2;case Hc:case Gc:case Wc:case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vc:case Po:case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case eu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case iu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case su:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ru:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case au:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ou:case lu:case cu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uu:case hu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Io:case fu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ix(i){switch(i){case ri:case nf:return{byteLength:1,components:1};case oa:case sf:case Ai:return{byteLength:2,components:1};case Ic:case Lc:return{byteLength:2,components:4};case Ki:case Pc:case Fi:return{byteLength:4,components:1};case rf:case af:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function C0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rx(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,p=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let u=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,u);else{p.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<p.length;d++){let m=p[h],y=p[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++h,p[h]=y)}p.length=h+1;for(let d=0,m=p.length;d<m;d++){let y=p[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ox=`#ifdef USE_ALPHAHASH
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
#endif`,lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fx=`#ifdef USE_AOMAP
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
#endif`,dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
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
#endif`,mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yx=`#ifdef USE_IRIDESCENCE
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rx=`#define PI 3.141592653589793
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
} // validated`,Px=`vec3 transformedNormal = objectNormal;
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
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yx=`#ifdef USE_GRADIENTMAP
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
}`,qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$x=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jx=`#ifdef USE_ENVMAP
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
#endif`,jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n1=`PhysicalMaterial material;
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
#endif`,i1=`uniform sampler2D dfgLUT;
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
}`,s1=`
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m1=`#if defined( USE_POINTS_UV )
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
#endif`,g1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y1=`#if defined( USE_MORPHCOLORS )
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
#endif`,_1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C1=`#ifdef USE_NORMALMAP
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
#endif`,R1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W1=`float getShadowMask() {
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
}`,X1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,Z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q1=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ry=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ay=`uniform sampler2D t2D;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`uniform float backgroundBlurriness;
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`#include <common>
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
}`,fy=`#if DEPTH_PACKING == 3200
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
}`,dy=`#define DISTANCE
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
}`,py=`#define DISTANCE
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`uniform float scale;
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
}`,xy=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,_y=`uniform vec3 diffuse;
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
}`,My=`#define LAMBERT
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
}`,by=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,wy=`#define MATCAP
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
}`,Ty=`#define NORMAL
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
}`,Ay=`#define NORMAL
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
}`,Ey=`#define PHONG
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
}`,Cy=`#define PHONG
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
}`,Ry=`#define STANDARD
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
}`,Py=`#define STANDARD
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
}`,Iy=`#define TOON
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
}`,Ly=`#define TOON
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
}`,Dy=`uniform float size;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Fy=`uniform vec3 color;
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
}`,Oy=`uniform float rotation;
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
}`,By=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:ax,alphahash_pars_fragment:ox,alphamap_fragment:lx,alphamap_pars_fragment:cx,alphatest_fragment:ux,alphatest_pars_fragment:hx,aomap_fragment:fx,aomap_pars_fragment:dx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:gx,beginnormal_vertex:vx,bsdfs:xx,iridescence_fragment:yx,bumpmap_pars_fragment:_x,clipping_planes_fragment:Mx,clipping_planes_pars_fragment:bx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:wx,color_fragment:Tx,color_pars_fragment:Ax,color_pars_vertex:Ex,color_vertex:Cx,common:Rx,defaultnormal_vertex:Px,displacementmap_pars_vertex:Ix,displacementmap_vertex:Lx,emissivemap_fragment:Dx,emissivemap_pars_fragment:Nx,colorspace_fragment:Ux,colorspace_pars_fragment:Fx,envmap_fragment:Ox,envmap_common_pars_fragment:Bx,envmap_pars_fragment:zx,envmap_pars_vertex:kx,envmap_physical_pars_fragment:Jx,envmap_vertex:Hx,fog_vertex:Gx,fog_pars_vertex:Vx,fog_fragment:Wx,fog_pars_fragment:Xx,gradientmap_pars_fragment:Yx,lightmap_pars_fragment:qx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:Zx,lights_pars_begin:$x,lights_toon_fragment:jx,lights_toon_pars_fragment:Qx,lights_phong_fragment:t1,lights_phong_pars_fragment:e1,lights_physical_fragment:n1,lights_physical_pars_fragment:i1,lights_fragment_begin:s1,lights_fragment_maps:r1,lights_fragment_end:a1,lightprobes_pars_fragment:o1,logdepthbuf_fragment:l1,logdepthbuf_pars_fragment:c1,logdepthbuf_pars_vertex:u1,logdepthbuf_vertex:h1,map_fragment:f1,map_pars_fragment:d1,map_particle_fragment:p1,map_particle_pars_fragment:m1,metalnessmap_fragment:g1,metalnessmap_pars_fragment:v1,morphinstance_vertex:x1,morphcolor_vertex:y1,morphnormal_vertex:_1,morphtarget_pars_vertex:M1,morphtarget_vertex:b1,normal_fragment_begin:S1,normal_fragment_maps:w1,normal_pars_fragment:T1,normal_pars_vertex:A1,normal_vertex:E1,normalmap_pars_fragment:C1,clearcoat_normal_fragment_begin:R1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:I1,iridescence_pars_fragment:L1,opaque_fragment:D1,packing:N1,premultiplied_alpha_fragment:U1,project_vertex:F1,dithering_fragment:O1,dithering_pars_fragment:B1,roughnessmap_fragment:z1,roughnessmap_pars_fragment:k1,shadowmap_pars_fragment:H1,shadowmap_pars_vertex:G1,shadowmap_vertex:V1,shadowmask_pars_fragment:W1,skinbase_vertex:X1,skinning_pars_vertex:Y1,skinning_vertex:q1,skinnormal_vertex:K1,specularmap_fragment:Z1,specularmap_pars_fragment:$1,tonemapping_fragment:J1,tonemapping_pars_fragment:j1,transmission_fragment:Q1,transmission_pars_fragment:ty,uv_pars_fragment:ey,uv_pars_vertex:ny,uv_vertex:iy,worldpos_vertex:sy,background_vert:ry,background_frag:ay,backgroundCube_vert:oy,backgroundCube_frag:ly,cube_vert:cy,cube_frag:uy,depth_vert:hy,depth_frag:fy,distance_vert:dy,distance_frag:py,equirect_vert:my,equirect_frag:gy,linedashed_vert:vy,linedashed_frag:xy,meshbasic_vert:yy,meshbasic_frag:_y,meshlambert_vert:My,meshlambert_frag:by,meshmatcap_vert:Sy,meshmatcap_frag:wy,meshnormal_vert:Ty,meshnormal_frag:Ay,meshphong_vert:Ey,meshphong_frag:Cy,meshphysical_vert:Ry,meshphysical_frag:Py,meshtoon_vert:Iy,meshtoon_frag:Ly,points_vert:Dy,points_frag:Ny,shadow_vert:Uy,shadow_frag:Fy,sprite_vert:Oy,sprite_frag:By},me={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},is={basic:{uniforms:ai([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:ai([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:ai([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:ai([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:ai([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:ai([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:ai([me.points,me.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:ai([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:ai([me.common,me.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:ai([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:ai([me.sprite,me.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:ai([me.common,me.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:ai([me.lights,me.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};is.physical={uniforms:ai([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var pu={r:0,b:0,g:0},zy=new Pe,R0=new Le;R0.set(-1,0,0,0,1,0,0,0,1);function ky(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,u=null,p=0,h=null;function d(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let S=w.backgroundBlurriness>0;b=t.get(b,S)}return b}function m(w){let b=!1,S=d(w);S===null?x(a,o):S&&S.isColor&&(x(S,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,b){let S=d(b);S&&S.isCubeTexture?(c===void 0&&(c=new ue(new He(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:mr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,f,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zy.makeRotationFromEuler(b.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(R0),c.material.toneMapped=Ze.getTransfer(S.colorSpace)!==ln,(u!==S||p!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,p=S.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ue(new De(2,2),new Ae({name:"BackgroundMaterial",uniforms:mr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(S.colorSpace)!==ln,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||p!==S.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,p=S.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function x(w,b){w.getRGB(pu,yf(i)),e.buffers.color.setClear(pu.r,pu.g,pu.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,x(a,o)},render:m,addToRenderList:y,dispose:g}}function Hy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(N,U,O,R,z){let V=!1,K=p(N,R,O,U);r!==K&&(r=K,c(r.object)),V=d(N,R,O,z),V&&m(N,R,O,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(N,U,O,R),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function p(N,U,O,R){let z=R.wireframe===!0,V=n[U.id];V===void 0&&(V={},n[U.id]=V);let K=N.isInstancedMesh===!0?N.id:0,xt=V[K];xt===void 0&&(xt={},V[K]=xt);let j=xt[O.id];j===void 0&&(j={},xt[O.id]=j);let G=j[z];return G===void 0&&(G=h(l()),j[z]=G),G}function h(N){let U=[],O=[],R=[];for(let z=0;z<e;z++)U[z]=0,O[z]=0,R[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:R,object:N,attributes:{},index:null}}function d(N,U,O,R){let z=r.attributes,V=U.attributes,K=0,xt=O.getAttributes();for(let j in xt)if(xt[j].location>=0){let P=z[j],yt=V[j];if(yt===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(yt=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(yt=N.instanceColor)),P===void 0||P.attribute!==yt||yt&&P.data!==yt.data)return!0;K++}return r.attributesNum!==K||r.index!==R}function m(N,U,O,R){let z={},V=U.attributes,K=0,xt=O.getAttributes();for(let j in xt)if(xt[j].location>=0){let P=V[j];P===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(P=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(P=N.instanceColor));let yt={};yt.attribute=P,P&&P.data&&(yt.data=P.data),z[j]=yt,K++}r.attributes=z,r.attributesNum=K,r.index=R}function y(){let N=r.newAttributes;for(let U=0,O=N.length;U<O;U++)N[U]=0}function x(N){g(N,0)}function g(N,U){let O=r.newAttributes,R=r.enabledAttributes,z=r.attributeDivisors;O[N]=1,R[N]===0&&(i.enableVertexAttribArray(N),R[N]=1),z[N]!==U&&(i.vertexAttribDivisor(N,U),z[N]=U)}function w(){let N=r.newAttributes,U=r.enabledAttributes;for(let O=0,R=U.length;O<R;O++)U[O]!==N[O]&&(i.disableVertexAttribArray(O),U[O]=0)}function b(N,U,O,R,z,V,K){K===!0?i.vertexAttribIPointer(N,U,O,z,V):i.vertexAttribPointer(N,U,O,R,z,V)}function S(N,U,O,R){y();let z=R.attributes,V=O.getAttributes(),K=U.defaultAttributeValues;for(let xt in V){let j=V[xt];if(j.location>=0){let G=z[xt];if(G===void 0&&(xt==="instanceMatrix"&&N.instanceMatrix&&(G=N.instanceMatrix),xt==="instanceColor"&&N.instanceColor&&(G=N.instanceColor)),G!==void 0){let P=G.normalized,yt=G.itemSize,mt=t.get(G);if(mt===void 0)continue;let nt=mt.buffer,ot=mt.type,lt=mt.bytesPerElement,Pt=ot===i.INT||ot===i.UNSIGNED_INT||G.gpuType===Pc;if(G.isInterleavedBufferAttribute){let J=G.data,Vt=J.isInterleavedBuffer===!0?J.stride:J.itemSize,ne=G.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let Ht=0;Ht<j.locationSize;Ht++)g(j.location+Ht,J.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ht=0;Ht<j.locationSize;Ht++)x(j.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Ht=0;Ht<j.locationSize;Ht++)b(j.location+Ht,yt/j.locationSize,ot,P,Vt*lt,(ne+yt/j.locationSize*Ht)*lt,Pt)}else{if(G.isInstancedBufferAttribute){for(let J=0;J<j.locationSize;J++)g(j.location+J,G.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let J=0;J<j.locationSize;J++)x(j.location+J);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let J=0;J<j.locationSize;J++)b(j.location+J,yt/j.locationSize,ot,P,yt*lt,yt/j.locationSize*J*lt,Pt)}}else if(K!==void 0){let P=K[xt];if(P!==void 0)switch(P.length){case 2:i.vertexAttrib2fv(j.location,P);break;case 3:i.vertexAttrib3fv(j.location,P);break;case 4:i.vertexAttrib4fv(j.location,P);break;default:i.vertexAttrib1fv(j.location,P)}}}}w()}function T(){D();for(let N in n){let U=n[N];for(let O in U){let R=U[O];for(let z in R){let V=R[z];for(let K in V)u(V[K].object),delete V[K];delete R[z]}}delete n[N]}}function f(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let O in U){let R=U[O];for(let z in R){let V=R[z];for(let K in V)u(V[K].object),delete V[K];delete R[z]}}delete n[N.id]}function v(N){for(let U in n){let O=n[U];for(let R in O){let z=O[R];if(z[N.id]===void 0)continue;let V=z[N.id];for(let K in V)u(V[K].object),delete V[K];delete z[N.id]}}}function _(N){for(let U in n){let O=n[U],R=N.isInstancedMesh===!0?N.id:0,z=O[R];if(z!==void 0){for(let V in z){let K=z[V];for(let xt in K)u(K[xt].object),delete K[xt];delete z[V]}delete O[R],Object.keys(O).length===0&&delete n[U]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:f,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:x,disableUnusedAttributes:w}}function Gy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Zi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ri&&v!==Fi&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ce("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),f=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:S,maxSamples:T,samples:f}}function Wy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Mi,o=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let d=p.length!==0||h||n!==0||s;return s=h,n=p.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){e=u(p,h,0)},this.setState=function(p,h,d){let m=p.clippingPlanes,y=p.clipIntersection,x=p.clipShadows,g=i.get(p);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{let w=r?0:n,b=w*4,S=g.clippingState||null;l.value=S,S=u(m,h,b,d);for(let T=0;T!==b;++T)S[T]=e[T];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,h,d,m){let y=p!==null?p.length:0,x=null;if(y!==0){if(x=l.value,m!==!0||x===null){let g=d+y*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(x===null||x.length<g)&&(x=new Float32Array(g));for(let b=0,S=d;b!==y;++b,S+=4)a.copy(p[b]).applyMatrix4(w,o),a.normal.toArray(x,S),x[S+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var No=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new eo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:ys});r.uniforms.tEquirect.value=e;let a=new ue(s,r),o=e.minFilter;return e.minFilter===_s&&(e.minFilter=Ln),new na(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},o0=256,Xy=3,Yy=20,P0=256,I0=16,qy=3,Ky=new Y,Zy=new Zt,gu=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new na(1,10,null),this._boxMesh=new ue(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ky}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Zy));let x=new na(n,s,u);return x.position.copy(o),x.update(l,t),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(o0,mf(t))}_fromTexture(t,e){t.mapping===dr||t.mapping===aa?this._setSize(t.image.length===0?o0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=l0(t,!1,!1),n=Math.log2(t)-Xy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=l0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===dr||t.mapping===aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=u0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=c0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$y(),this._integrationMaterial=Jy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/I0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-qy)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(P0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function l0(i,t,e){return new No(i,{minFilter:_s,generateMipmaps:t,type:Ai,colorSpace:Ya,depthBuffer:e})}function Uo(i,t,e){return new Ae({name:i,uniforms:t,vertexShader:Ge.cube_vert,fragmentShader:e,side:Jn,blending:ys,depthTest:!1,depthWrite:!1})}function $y(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${P0}u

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
	`)}function Jy(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:I0}},`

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
	`)}function jy(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yy}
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
	`)}function c0(){return Uo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function u0(){return Uo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ec||d===Cc)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let y=new No(m.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===Ec||d===Cc,y=d===dr||d===aa;if(m||y){let x=e.get(h),g=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new gu(i)),x=m?n.fromEquirectangular(h,x):n.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),x.texture;if(x!==void 0)return x.texture;{let w=h.image;return m&&w&&w.height>0||y&&w&&l(w)?(n===null&&(n=new gu(i)),x=m?n.fromEquirectangular(h):n.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),h.addEventListener("dispose",u),x.texture):null}}}return h}function o(h,d){return d===Ec?h.mapping=dr:d===Cc&&(h.mapping=aa),h}function l(h){let d=0,m=6;for(let y=0;y<m;y++)h[y]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function t_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ka("WebGLRenderer: "+n+" extension not supported."),s}}}function e_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(m){let y=m.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function p(m){let y=m.index,x=m.attributes.position,g=0;if(x===void 0)return;let w=y!==null?y.array.length:x.array.length/3-1,b=x.count>=65535?Qa:ja,S=new b(Math.ceil(w/3)*6,1),T=S.array;if(y!==null){let v=y.array;g=y.version;for(let _=0,D=0;_<w;_+=3){let C=v[_+0],N=v[_+1],U=v[_+2];T[D++]=C,T[D++]=N,T[D++]=N,T[D++]=U,T[D++]=U,T[D++]=C}}else{g=x.version;for(let v=0,_=0;v<w;v+=3){let D=v+0,C=v+1,N=v+2;T[_++]=D,T[_++]=C,T[_++]=C,T[_++]=N,T[_++]=N,T[_++]=D}}S.version=g;let f=r.get(m);f&&t.remove(f),r.set(m,S)}function h(m){let y=r.get(m);if(y){let x=m.index;x!==null&&y.version<x.version&&p(m)}else p(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function n_(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){i.drawElements(n,h,r,p*a),e.update(h,n,1)}function c(p,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,p*a,d),e.update(h,n,d))}function u(p,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,d);let y=0;for(let x=0;x<d;x++)y+=h[x];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function i_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function s_(i,t,e){let n=new WeakMap,s=new sn;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==p){let D=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let S=o.attributes.position.count*b,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let f=new Float32Array(S*T*4*p),v=new $a(f,S,T,p);v.type=Fi,v.needsUpdate=!0;let _=b*4;for(let C=0;C<p;C++){let N=x[C],U=g[C],O=w[C],R=S*T*4*C;for(let z=0;z<N.count;z++){let V=z*_;d===!0&&(s.fromBufferAttribute(N,z),f[R+V+0]=s.x,f[R+V+1]=s.y,f[R+V+2]=s.z,f[R+V+3]=0),m===!0&&(s.fromBufferAttribute(U,z),f[R+V+4]=s.x,f[R+V+5]=s.y,f[R+V+6]=s.z,f[R+V+7]=0),y===!0&&(s.fromBufferAttribute(O,z),f[R+V+8]=s.x,f[R+V+9]=s.y,f[R+V+10]=s.z,f[R+V+11]=O.itemSize===4?s.w:1)}}h={count:p,texture:v,size:new ee(S,T)},n.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function r_(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,h=t.get(c,p);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var a_={[Zh]:"LINEAR_TONE_MAPPING",[$h]:"REINHARD_TONE_MAPPING",[Jh]:"CINEON_TONE_MAPPING",[wo]:"ACES_FILMIC_TONE_MAPPING",[Qh]:"AGX_TONE_MAPPING",[tf]:"NEUTRAL_TONE_MAPPING",[jh]:"CUSTOM_TONE_MAPPING"};function o_(i,t,e,n,s,r){let a=new $n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new pn;u.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let p=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ue(u,p),d=new fr(-1,1,1,-1,0,1),m=null,y=null,x=!1,g,w=null,b=[],S=!1;this.setSize=function(T,f){a.setSize(T,f),o!==null&&o.setSize(T,f),l!==null&&l.setSize(T,f);for(let v=0;v<b.length;v++){let _=b[v];_.setSize&&_.setSize(T,f)}},this.setEffects=function(T){b=T,S=b.length>0&&b[0].isRenderPass===!0;let f=a.width,v=a.height;b.length>0&&o===null&&(o=new $n(f,v,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new $n(f,v,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&b.some(D=>D.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new xs(f,v),r===!0&&(c.format=Ms,c.type=pr)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let D=0;D<b.length;D++){let C=b[D];C.setSize&&C.setSize(f,v),_&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,f){if(x||T.toneMapping===Ui&&b.length===0)return!1;if(w=f,f!==null){let v=f.width,_=f.height;(a.width!==v||a.height!==_)&&this.setSize(v,_)}return S===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Ui,!0},this.hasRenderPass=function(){return S},this.end=function(T,f){T.toneMapping=g,x=!0;let v=a,_=o;for(let D=0;D<b.length;D++){let C=b[D];C.enabled!==!1&&(C.render(T,_,v,f),C.needsSwap!==!1&&(v=_,_=_===o?l:o))}if(m!==T.outputColorSpace||y!==T.toneMapping){m=T.outputColorSpace,y=T.toneMapping,p.defines={},Ze.getTransfer(m)===ln&&(p.defines.SRGB_TRANSFER="");let D=a_[y];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(w),T.render(h,d),w=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var L0=new Zn,D0=new xs(1,1),N0=new no(1),U0=new $a,F0=new nc,O0=new eo,h0=[],f0=[],d0=new Float32Array(16),p0=new Float32Array(9),m0=new Float32Array(4);function ua(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=h0[s];if(r===void 0&&(r=new Float32Array(s),h0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xu(i,t){let e=f0[t];e===void 0&&(e=new Int32Array(t),f0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function l_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2fv(this.addr,t),Wn(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Vn(e,t))return;i.uniform3fv(this.addr,t),Wn(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4fv(this.addr,t),Wn(e,t)}}function f_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;m0.set(n),i.uniformMatrix2fv(this.addr,!1,m0),Wn(e,n)}}function d_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;p0.set(n),i.uniformMatrix3fv(this.addr,!1,p0),Wn(e,n)}}function p_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;d0.set(n),i.uniformMatrix4fv(this.addr,!1,d0),Wn(e,n)}}function m_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2iv(this.addr,t),Wn(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3iv(this.addr,t),Wn(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4iv(this.addr,t),Wn(e,t)}}function y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2uiv(this.addr,t),Wn(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3uiv(this.addr,t),Wn(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4uiv(this.addr,t),Wn(e,t)}}function yu(i){return i.version===0&&(i.compareFunction=hf,i.needsUpdate=!0),i}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yu(D0):r=L0,e.setTexture2D(t||r,s)}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||F0,s)}function T_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yu(N0):r=O0,e.setTextureCube(t||r,s)}function A_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||U0,s)}function E_(i){switch(i){case 5126:return l_;case 35664:return c_;case 35665:return u_;case 35666:return h_;case 35674:return f_;case 35675:return d_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return v_;case 35669:case 35673:return x_;case 5125:return y_;case 36294:return __;case 36295:return M_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}function C_(i,t){i.uniform1fv(this.addr,t)}function R_(i,t){let e=ua(t,this.size,2);i.uniform2fv(this.addr,e)}function P_(i,t){let e=ua(t,this.size,3);i.uniform3fv(this.addr,e)}function I_(i,t){let e=ua(t,this.size,4);i.uniform4fv(this.addr,e)}function L_(i,t){let e=ua(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function D_(i,t){let e=ua(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N_(i,t){let e=ua(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function U_(i,t){i.uniform1iv(this.addr,t)}function F_(i,t){i.uniform2iv(this.addr,t)}function O_(i,t){i.uniform3iv(this.addr,t)}function B_(i,t){i.uniform4iv(this.addr,t)}function z_(i,t){i.uniform1uiv(this.addr,t)}function k_(i,t){i.uniform2uiv(this.addr,t)}function H_(i,t){i.uniform3uiv(this.addr,t)}function G_(i,t){i.uniform4uiv(this.addr,t)}function V_(i,t,e){let n=this.cache,s=t.length,r=xu(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=yu(D0):a=L0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function W_(i,t,e){let n=this.cache,s=t.length,r=xu(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||F0,r[a])}function X_(i,t,e){let n=this.cache,s=t.length,r=xu(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=yu(N0):a=O0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Y_(i,t,e){let n=this.cache,s=t.length,r=xu(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||U0,r[a])}function q_(i){switch(i){case 5126:return C_;case 35664:return R_;case 35665:return P_;case 35666:return I_;case 35674:return L_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return k_;case 36295:return H_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return Y_}}var Pf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E_(e.type)}},If=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q_(e.type)}},Lf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Cf=/(\w+)(\])?(\[|\.)?/g;function g0(i,t){i.seq.push(t),i.map[t.id]=t}function K_(i,t,e){let n=i.name,s=n.length;for(Cf.lastIndex=0;;){let r=Cf.exec(n),a=Cf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){g0(e,c===void 0?new Pf(o,i,t):new If(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Lf(o),g0(e,p)),e=p}}}var ca=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);K_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function v0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Z_=37297,$_=0;function J_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var x0=new Le;function j_(i){Ze._getMatrix(x0,Ze.workingColorSpace,i);let t=`mat3( ${x0.elements.map(e=>e.toFixed(4))} )`;switch(Ze.getTransfer(i)){case qa:return[t,"LinearTransferOETF"];case ln:return[t,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function y0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+J_(i.getShaderSource(t),o)}else return r}function Q_(i,t){let e=j_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tM={[Zh]:"Linear",[$h]:"Reinhard",[Jh]:"Cineon",[wo]:"ACESFilmic",[Qh]:"AgX",[tf]:"Neutral",[jh]:"Custom"};function eM(i,t){let e=tM[t];return e===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mu=new Y;function nM(){Ze.getLuminanceCoefficients(mu);let i=mu.x.toFixed(4),t=mu.y.toFixed(4),e=mu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function sM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Do(i){return i!==""}function _0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function M0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Df(i){return i.replace(aM,oM)}function oM(i,t){let e=Ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Df(e)}var lM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b0(i){return i.replace(lM,cM)}function cM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function S0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var uM={[bo]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function hM(i){return uM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fM={[aa]:"ENVMAP_MODE_REFRACTION"};function dM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pM={[Ac]:"ENVMAP_BLENDING_MULTIPLY",[Op]:"ENVMAP_BLENDING_MIX",[Bp]:"ENVMAP_BLENDING_ADD"};function mM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pM[i.combine]||"ENVMAP_BLENDING_NONE"}function gM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=hM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=dM(e),p=mM(e),h=iM(e),d=sM(r),m=s.createProgram(),y,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Do).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Do).join(`
`),x.length>0&&(x+=`
`)):(y=[S0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),x=[S0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Ge.tonemapping_pars_fragment:"",e.toneMapping!==Ui?eM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Q_("linearToOutputTexel",e.outputColorSpace),nM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Do).join(`
`)),a=Df(a),a=_0(a,e),a=M0(a,e),o=Df(o),o=_0(o,e),o=M0(o,e),a=b0(a),o=b0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===df?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let w=g+y+a,b=g+x+o,S=v0(s,s.VERTEX_SHADER,w),T=v0(s,s.FRAGMENT_SHADER,b);s.attachShader(m,S),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function f(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(S)||"",O=s.getShaderInfoLog(T)||"",R=N.trim(),z=U.trim(),V=O.trim(),K=!0,xt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,T);else{let j=y0(s,S,"vertex"),G=y0(s,T,"fragment");Re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+j+`
`+G)}else R!==""?Ce("WebGLProgram: Program Info Log:",R):(z===""||V==="")&&(xt=!1);xt&&(C.diagnostics={runnable:K,programLog:R,vertexShader:{log:z,prefix:y},fragmentShader:{log:V,prefix:x}})}s.deleteShader(S),s.deleteShader(T),v=new ca(s,m),_=rM(s,m)}let v;this.getUniforms=function(){return v===void 0&&f(this),v};let _;this.getAttributes=function(){return _===void 0&&f(this),_};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,Z_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}var vM=0,Nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uf(t),e.set(t,n)),n}},Uf=class{constructor(t){this.id=vM++,this.code=t,this.usedTimes=0}};function xM(i){return i===Xs||i===Po||i===Io}function yM(i,t,e,n,s,r){let a=new qr,o=new Nf,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,_,D,C,N,U){let O=C.fog,R=N.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,K=t.get(v.envMap||z,V),xt=h[v.type],j=n.precision;v.precision!==null&&(j=n.getMaxPrecision(v.precision),j!==v.precision&&Ce("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let G=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,P=G!==void 0?G.length:0,yt=0;R.morphAttributes.position!==void 0&&(yt=1),R.morphAttributes.normal!==void 0&&(yt=2),R.morphAttributes.color!==void 0&&(yt=3);let mt,nt,ot,lt;if(xt){let pt=is[xt];mt=pt.vertexShader,nt=pt.fragmentShader}else{mt=v.vertexShader,nt=v.fragmentShader;let pt=o.getVertexShaderStage(v),et=o.getFragmentShaderStage(v);o.update(v,pt,et),ot=pt.id,lt=et.id}let Pt=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),Vt=N.isInstancedMesh===!0,ne=N.isBatchedMesh===!0,Ht=!!v.map,Ft=!!v.matcap,Xt=!!K,Dt=Xt&&K.isPMREMTexture===!0,Jt=!!v.aoMap,ae=!!v.lightMap,fe=!!v.bumpMap&&v.wireframe===!1,Wt=!!v.normalMap,te=!!v.displacementMap,re=!!v.emissiveMap,he=!!v.metalnessMap,de=!!v.roughnessMap,be=v.anisotropy>0,$=v.clearcoat>0,_e=v.diffuseRoughness>0,ge=v.dispersion>0,oe=v.retroreflectivity>0,zt=v.iridescence>0,It=v.sheen>0,Yt=v.transmission>0,jt=be&&!!v.anisotropyMap,L=$&&!!v.clearcoatMap,M=$&&!!v.clearcoatNormalMap,k=$&&!!v.clearcoatRoughnessMap,ut=_e&&!!v.diffuseRoughnessMap,tt=zt&&!!v.iridescenceMap,Rt=zt&&!!v.iridescenceThicknessMap,Ot=It&&!!v.sheenColorMap,Mt=It&&!!v.sheenRoughnessMap,Ct=!!v.specularMap,Gt=!!v.specularColorMap,q=!!v.specularIntensityMap,Lt=Yt&&!!v.transmissionMap,H=Yt&&!!v.thicknessMap,I=!!v.gradientMap,F=!!v.alphaMap,W=v.alphaTest>0,dt=!!v.alphaHash,Z=!!v.extensions,st=Ui;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(st=i.toneMapping);let gt=Dt?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Nt={shaderID:xt,shaderType:v.type,shaderName:v.name,vertexShader:mt,fragmentShader:nt,defines:v.defines,customVertexShaderID:ot,customFragmentShaderID:lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:ne,batchingColor:ne&&N._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&N.instanceColor!==null,instancingMorph:Vt&&N.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ht,matcap:Ft,envMap:Xt,envMapMode:Xt&&K.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?gt.length-1:null,envMapSize:Dt?gt[0].width:null,aoMap:Jt,lightMap:ae,bumpMap:fe,normalMap:Wt,displacementMap:te,emissiveMap:re,normalMapObjectSpace:Wt&&v.normalMapType===Hp,normalMapTangentSpace:Wt&&v.normalMapType===la,packedNormalMap:Wt&&v.normalMapType===la&&xM(v.normalMap.format),metalnessMap:he,roughnessMap:de,anisotropy:be,anisotropyMap:jt,clearcoat:$,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:_e,diffuseRoughnessMap:ut,dispersion:ge,retroreflection:oe,iridescence:zt,iridescenceMap:tt,iridescenceThicknessMap:Rt,sheen:It,sheenColorMap:Ot,sheenRoughnessMap:Mt,specularMap:Ct,specularColorMap:Gt,specularIntensityMap:q,transmission:Yt,transmissionMap:Lt,thicknessMap:H,gradientMap:I,opaque:v.transparent===!1&&v.blending===ra&&v.alphaToCoverage===!1,alphaMap:F,alphaTest:W,alphaHash:dt,combine:v.combine,mapUv:Ht&&d(v.map.channel),aoMapUv:Jt&&d(v.aoMap.channel),lightMapUv:ae&&d(v.lightMap.channel),bumpMapUv:fe&&d(v.bumpMap.channel),normalMapUv:Wt&&d(v.normalMap.channel),displacementMapUv:te&&d(v.displacementMap.channel),emissiveMapUv:re&&d(v.emissiveMap.channel),metalnessMapUv:he&&d(v.metalnessMap.channel),roughnessMapUv:de&&d(v.roughnessMap.channel),anisotropyMapUv:jt&&d(v.anisotropyMap.channel),clearcoatMapUv:L&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&d(v.sheenRoughnessMap.channel),specularMapUv:Ct&&d(v.specularMap.channel),specularColorMapUv:Gt&&d(v.specularColorMap.channel),specularIntensityMapUv:q&&d(v.specularIntensityMap.channel),transmissionMapUv:Lt&&d(v.transmissionMap.channel),thicknessMapUv:H&&d(v.thicknessMap.channel),alphaMapUv:F&&d(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Wt||be),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!R.attributes.uv&&(Ht||F),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&Wt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:J,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:yt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:U.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Ht&&v.map.isVideoTexture===!0&&Ze.getTransfer(v.map.colorSpace)===ln,decodeVideoTextureEmissive:re&&v.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(v.emissiveMap.colorSpace)===ln,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===qe,flipSided:v.side===Jn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Z&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Z&&v.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function y(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)_.push(D),_.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(x(_,v),g(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function x(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function g(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function w(v){let _=h[v.type],D;if(_){let C=is[_];D=s0.clone(C.uniforms)}else D=v.uniforms;return D}function b(v,_){let D=u.get(_);return D!==void 0?++D.usedTimes:(D=new gM(i,_,v,s),c.push(D),u.set(_,D)),D}function S(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function f(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:w,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:f}}function _M(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function MM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function w0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function T0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,y,x,g){let w=i[t];return w===void 0?(w={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:x,group:g},i[t]=w):(w.id=h.id,w.object=h,w.geometry=d,w.material=m,w.materialVariant=a(h),w.groupOrder=y,w.renderOrder=h.renderOrder,w.z=x,w.group=g),t++,w}function l(h,d,m,y,x,g,w){w.reversedDepth===!0&&(x=-x);let b=o(h,d,m,y,x,g);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(h,d,m,y,x,g){let w=o(h,d,m,y,x,g);m.transmission>0?n.unshift(w):m.transparent===!0?s.unshift(w):e.unshift(w)}function u(h,d){e.length>1&&e.sort(h||MM),n.length>1&&n.sort(d||w0),s.length>1&&s.sort(d||w0)}function p(){for(let h=t,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function bM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new T0,i.set(n,[a])):s>=r.length?(a=new T0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function SM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Zt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function wM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var TM=0;function AM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function EM(i){let t=new SM,e=wM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);let s=new Y,r=new Pe,a=new Pe;function o(c){let u=0,p=0,h=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,m=0,y=0,x=0,g=0,w=0,b=0,S=0,T=0,f=0,v=0,_=0,D=0,C=0;c.sort(AM);for(let U=0,O=c.length;U<O;U++){let R=c[U],z=R.color,V=R.intensity,K=R.distance,xt=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Xs?xt=R.shadow.map.texture:xt=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=z.r*V,p+=z.g*V,h+=z.b*V;else if(R.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(R.sh.coefficients[j],V);C++}else if(R.isSunLight){let j=t.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,P=e.get(R);P.shadowIntensity=G.intensity,P.shadowBias=G.bias,P.shadowNormalBias=G.normalBias,P.shadowRadius=G.radius,P.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=P,n.sunShadowMap[m]=xt;let yt=G.getViewportCount();for(let mt=0;mt<yt;mt++)n.sunShadowMatrix[y+mt]=G.getMatrix(mt),n.sunShadowCascade[y+mt]=G._cascadeData[mt];y+=yt,m++}n.sun[d]=j,d++}else if(R.isDirectionalLight){let j=t.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,P=e.get(R);P.shadowIntensity=G.intensity,P.shadowBias=G.bias,P.shadowNormalBias=G.normalBias,P.shadowRadius=G.radius,P.shadowMapSize=G.mapSize,n.directionalShadow[x]=P,n.directionalShadowMap[x]=xt,n.directionalShadowMatrix[x]=R.shadow.matrix,T++}n.directional[x]=j,x++}else if(R.isSpotLight){let j=t.get(R);j.position.setFromMatrixPosition(R.matrixWorld),j.color.copy(z).multiplyScalar(V),j.distance=K,j.coneCos=Math.cos(R.angle),j.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),j.decay=R.decay,n.spot[w]=j;let G=R.shadow;if(R.map&&(n.spotLightMap[_]=R.map,_++,G.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[w]=G.matrix,R.castShadow){let P=e.get(R);P.shadowIntensity=G.intensity,P.shadowBias=G.bias,P.shadowNormalBias=G.normalBias,P.shadowRadius=G.radius,P.shadowMapSize=G.mapSize,n.spotShadow[w]=P,n.spotShadowMap[w]=xt,v++}w++}else if(R.isRectAreaLight){let j=t.get(R);j.color.copy(z).multiplyScalar(V),j.halfWidth.set(R.width*.5,0,0),j.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=j,b++}else if(R.isPointLight){let j=t.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),j.distance=R.distance,j.decay=R.decay,R.castShadow){let G=R.shadow,P=e.get(R);P.shadowIntensity=G.intensity,P.shadowBias=G.bias,P.shadowNormalBias=G.normalBias,P.shadowRadius=G.radius,P.shadowMapSize=G.mapSize,P.shadowCameraNear=G.camera.near,P.shadowCameraFar=G.camera.far,n.pointShadow[g]=P,n.pointShadowMap[g]=xt,n.pointShadowMatrix[g]=R.shadow.matrix,f++}n.point[g]=j,g++}else if(R.isHemisphereLight){let j=t.get(R);j.skyColor.copy(R.color).multiplyScalar(V),j.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[S]=j,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=h;let N=n.hash;(N.sunLength!==d||N.directionalLength!==x||N.pointLength!==g||N.spotLength!==w||N.rectAreaLength!==b||N.hemiLength!==S||N.numSunShadows!==m||N.numDirectionalShadows!==T||N.numPointShadows!==f||N.numSpotShadows!==v||N.numSpotMaps!==_||N.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=x,n.spot.length=w,n.rectArea.length=b,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=f,n.pointShadowMap.length=f,n.pointShadowMatrix.length=f,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-D,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,N.sunLength=d,N.directionalLength=x,N.pointLength=g,N.spotLength=w,N.rectAreaLength=b,N.hemiLength=S,N.numSunShadows=m,N.numDirectionalShadows=T,N.numPointShadows=f,N.numSpotShadows=v,N.numSpotMaps=_,N.numLightProbes=C,n.version=TM++)}function l(c,u){let p=0,h=0,d=0,m=0,y=0,x=0,g=u.matrixWorldInverse;for(let w=0,b=c.length;w<b;w++){let S=c[w];if(S.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),p++}else if(S.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(S.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let T=n.hemi[x];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function A0(i){let t=new EM(i),e=[],n=[],s=[];function r(p){u.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function CM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new A0(i),t.set(s,[o])):r>=a.length?(o=new A0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PM=`uniform sampler2D shadow_pass;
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
}`,IM=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],LM=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],E0=new Pe,Lo=new Y,Rf=new Y;function DM(i,t,e){let n=new es,s=new ee,r=new ee,a=new sn,o=new fc,l=new dc,c={},u=e.maxTextureSize,p={[Gn]:Jn,[Jn]:Gn,[qe]:qe},h=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:RM,fragmentShader:PM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new pn;m.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ue(m,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let g=this.type;this.render=function(f,v,_){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||f.length===0)return;this.type===Mp&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ys),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=g!==this.type;O&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(z=>z.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,z=f.length;R<z;R++){let V=f[R],K=V.shadow;if(K===void 0){Ce("WebGLShadowMap:",V,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let xt=K.getFrameExtents();s.multiply(xt),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/xt.x),s.x=r.x*xt.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/xt.y),s.y=r.y*xt.y,K.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=j,K.map===null||O===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===sa){if(V.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new $n(s.x,s.y,{format:Xs,type:Ai,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),K.map.texture.name=V.name+".shadowMap",K.map.depthTexture=new xs(s.x,s.y,Fi),K.map.depthTexture.name=V.name+".shadowMapDepth",K.map.depthTexture.format=gs,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Kn,K.map.depthTexture.magFilter=Kn}else V.isPointLight?(K.map=new No(s.x),K.map.depthTexture=new no(s.x,Ki)):(K.map=new $n(s.x,s.y),K.map.depthTexture=new xs(s.x,s.y,Ki)),K.map.depthTexture.name=V.name+".shadowMap",K.map.depthTexture.format=gs,this.type===bo?(K.map.depthTexture.compareFunction=j?uf:cf,K.map.depthTexture.minFilter=Ln,K.map.depthTexture.magFilter=Ln):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Kn,K.map.depthTexture.magFilter=Kn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let G=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();V.isPointLight!==!0&&K.updateMatrices(V,_);let P=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:_.layers;for(let yt=0;yt<G;yt++){let mt=K.getCamera(yt);if(V.isPointLight){let nt=K.camera,ot=K.matrix,lt=V.distance||nt.far;lt!==nt.far&&(nt.far=lt,nt.updateProjectionMatrix()),Lo.setFromMatrixPosition(V.matrixWorld),nt.position.copy(Lo),Rf.copy(nt.position),Rf.add(IM[yt]),nt.up.copy(LM[yt]),nt.lookAt(Rf),nt.updateMatrixWorld(),ot.makeTranslation(-Lo.x,-Lo.y,-Lo.z),E0.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),K._frustum.setFromProjectionMatrix(E0,nt.coordinateSystem,nt.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(K.map),i.clear());let nt=K.getViewport(yt);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),U.viewport(a)}n=K.getFrustum(yt),S(v,_,mt,V,P,this.type)}K.isPointLightShadow!==!0&&this.type===sa&&w(K,_),K.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(D,C,N)};function w(f,v){let _=t.update(y);h.defines.VSM_SAMPLES!==f.blurSamples&&(h.defines.VSM_SAMPLES=f.blurSamples,d.defines.VSM_SAMPLES=f.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),f.mapPass===null?f.mapPass=new $n(s.x,s.y,{format:Xs,type:Ai}):(f.mapPass.width!==f.map.width||f.mapPass.height!==f.map.height)&&f.mapPass.setSize(f.map.width,f.map.height),h.uniforms.shadow_pass.value=f.map.depthTexture,h.uniforms.resolution.value.set(f.map.width,f.map.height),h.uniforms.radius.value=f.radius,i.setRenderTarget(f.mapPass),i.clear(),i.renderBufferDirect(v,null,_,h,y,null),d.uniforms.shadow_pass.value=f.mapPass.texture,d.uniforms.resolution.value.set(f.map.width,f.map.height),d.uniforms.radius.value=f.radius,i.setRenderTarget(f.map),i.clear(),i.renderBufferDirect(v,null,_,d,y,null)}function b(f,v,_,D){let C=null,N=_.isPointLight===!0?f.customDistanceMaterial:f.customDepthMaterial;if(N!==void 0)C=N;else if(C=_.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=C.uuid,O=v.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let z=R[O];z===void 0&&(z=C.clone(),R[O]=z,v.addEventListener("dispose",T)),C=z}if(C.visible=v.visible,C.wireframe=v.wireframe,D===sa?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:p[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=_}return C}function S(f,v,_,D,C,N){if(f.visible===!1)return;if(f.layers.test(C)&&(f.isMesh||f.isLine||f.isPoints)&&(f.castShadow||f.receiveShadow&&N===sa)&&(!f.frustumCulled||f.intersectsFrustum(n))){f.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,f.matrixWorld);let R=t.update(f),z=f.material;if(Array.isArray(z)){let V=R.groups;for(let K=0,xt=V.length;K<xt;K++){let j=V[K],G=z[j.materialIndex];if(G&&G.visible){let P=b(f,G,D,N);f.onBeforeShadow(i,f,v,_,R,P,j),i.renderBufferDirect(_,null,R,P,f,j),f.onAfterShadow(i,f,v,_,R,P,j)}}}else if(z.visible){let V=b(f,z,D,N);f.onBeforeShadow(i,f,v,_,R,V,null),i.renderBufferDirect(_,null,R,V,f,null),f.onAfterShadow(i,f,v,_,R,V,null)}}let O=f.children;for(let R=0,z=O.length;R<z;R++)S(O[R],v,_,D,C,N)}function T(f){f.target.removeEventListener("dispose",T);for(let _ in c){let D=c[_],C=f.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function NM(i,t){function e(){let q=!1,Lt=new sn,H=null,I=new sn(0,0,0,0);return{setMask:function(F){H!==F&&!q&&(i.colorMask(F,F,F,F),H=F)},setLocked:function(F){q=F},setClear:function(F,W,dt,Z,st){st===!0&&(F*=Z,W*=Z,dt*=Z),Lt.set(F,W,dt,Z),I.equals(Lt)===!1&&(i.clearColor(F,W,dt,Z),I.copy(Lt))},reset:function(){q=!1,H=null,I.set(-1,0,0,0)}}}function n(){let q=!1,Lt=!1,H=null,I=null,F=null;return{setReversed:function(W){if(Lt!==W){let dt=t.get("EXT_clip_control");W?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),Lt=W;let Z=F;F=null,this.setClear(Z)}},getReversed:function(){return Lt},setTest:function(W){W?J(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(W){H!==W&&!q&&(i.depthMask(W),H=W)},setFunc:function(W){if(Lt&&(W=Jp[W]),I!==W){switch(W){case Xl:i.depthFunc(i.NEVER);break;case Yl:i.depthFunc(i.ALWAYS);break;case ql:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case Kl:i.depthFunc(i.EQUAL);break;case Zl:i.depthFunc(i.GEQUAL);break;case $l:i.depthFunc(i.GREATER);break;case Jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}I=W}},setLocked:function(W){q=W},setClear:function(W){F!==W&&(F=W,Lt&&(W=1-W),i.clearDepth(W))},reset:function(){q=!1,H=null,I=null,F=null,Lt=!1}}}function s(){let q=!1,Lt=null,H=null,I=null,F=null,W=null,dt=null,Z=null,st=null;return{setTest:function(gt){q||(gt?J(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(gt){Lt!==gt&&!q&&(i.stencilMask(gt),Lt=gt)},setFunc:function(gt,Nt,pt){(H!==gt||I!==Nt||F!==pt)&&(i.stencilFunc(gt,Nt,pt),H=gt,I=Nt,F=pt)},setOp:function(gt,Nt,pt){(W!==gt||dt!==Nt||Z!==pt)&&(i.stencilOp(gt,Nt,pt),W=gt,dt=Nt,Z=pt)},setLocked:function(gt){q=gt},setClear:function(gt){st!==gt&&(i.clearStencil(gt),st=gt)},reset:function(){q=!1,Lt=null,H=null,I=null,F=null,W=null,dt=null,Z=null,st=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},p={},h={},d=new WeakMap,m=[],y=null,x=!1,g=null,w=null,b=null,S=null,T=null,f=null,v=null,_=new Zt(0,0,0),D=0,C=!1,N=null,U=null,O=null,R=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,xt=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(j)[1]),K=xt>=1):j.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),K=xt>=2);let G=null,P={},yt=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),nt=new sn().fromArray(yt),ot=new sn().fromArray(mt);function lt(q,Lt,H,I){let F=new Uint8Array(4),W=i.createTexture();i.bindTexture(q,W),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<H;dt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,I,0,i.RGBA,i.UNSIGNED_BYTE,F):i.texImage2D(Lt+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,F);return W}let Pt={};Pt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Gr),fe(!1),Wt(Gh),J(i.CULL_FACE),Jt(ys);function J(q){u[q]!==!0&&(i.enable(q),u[q]=!0)}function Vt(q){u[q]!==!1&&(i.disable(q),u[q]=!1)}function ne(q,Lt){return h[q]!==Lt?(i.bindFramebuffer(q,Lt),h[q]=Lt,q===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Lt),q===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Ht(q,Lt){let H=m,I=!1;if(q){H=d.get(Lt),H===void 0&&(H=[],d.set(Lt,H));let F=q.textures;if(H.length!==F.length||H[0]!==i.COLOR_ATTACHMENT0){for(let W=0,dt=F.length;W<dt;W++)H[W]=i.COLOR_ATTACHMENT0+W;H.length=F.length,I=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,I=!0);I&&i.drawBuffers(H)}function Ft(q){return y!==q?(i.useProgram(q),y=q,!0):!1}let Xt={[Ws]:i.FUNC_ADD,[bp]:i.FUNC_SUBTRACT,[Sp]:i.FUNC_REVERSE_SUBTRACT};Xt[wp]=i.MIN,Xt[Tp]=i.MAX;let Dt={[Ap]:i.ZERO,[So]:i.ONE,[Ep]:i.SRC_COLOR,[Yh]:i.SRC_ALPHA,[Lp]:i.SRC_ALPHA_SATURATE,[Ip]:i.DST_COLOR,[Rp]:i.DST_ALPHA,[Cp]:i.ONE_MINUS_SRC_COLOR,[qh]:i.ONE_MINUS_SRC_ALPHA,[Kh]:i.ONE_MINUS_DST_COLOR,[Pp]:i.ONE_MINUS_DST_ALPHA,[Dp]:i.CONSTANT_COLOR,[Np]:i.ONE_MINUS_CONSTANT_COLOR,[Up]:i.CONSTANT_ALPHA,[Fp]:i.ONE_MINUS_CONSTANT_ALPHA};function Jt(q,Lt,H,I,F,W,dt,Z,st,gt){if(q===ys){x===!0&&(Vt(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),q!==Xh){if(q!==g||gt!==C){if((w!==Ws||T!==Ws)&&(i.blendEquation(i.FUNC_ADD),w=Ws,T=Ws),gt)switch(q){case ra:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vn:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Re("WebGLState: Invalid blending: ",q);break}else switch(q){case ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vh:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",q);break}b=null,S=null,f=null,v=null,_.set(0,0,0),D=0,g=q,C=gt}return}F=F||Lt,W=W||H,dt=dt||I,(Lt!==w||F!==T)&&(i.blendEquationSeparate(Xt[Lt],Xt[F]),w=Lt,T=F),(H!==b||I!==S||W!==f||dt!==v)&&(i.blendFuncSeparate(Dt[H],Dt[I],Dt[W],Dt[dt]),b=H,S=I,f=W,v=dt),(Z.equals(_)===!1||st!==D)&&(i.blendColor(Z.r,Z.g,Z.b,st),_.copy(Z),D=st),g=q,C=!1}function ae(q,Lt){q.side===qe?Vt(i.CULL_FACE):J(i.CULL_FACE);let H=q.side===Jn;Lt&&(H=!H),fe(H),q.blending===ra&&q.transparent===!1?Jt(ys):Jt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let I=q.stencilWrite;o.setTest(I),I&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),re(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(q){N!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),N=q)}function Wt(q){q!==yp?(J(i.CULL_FACE),q!==U&&(q===Gh?i.cullFace(i.BACK):q===_p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),U=q}function te(q){q!==O&&(K&&i.lineWidth(q),O=q)}function re(q,Lt,H){q?(J(i.POLYGON_OFFSET_FILL),(R!==Lt||z!==H)&&(R=Lt,z=H,a.getReversed()&&(Lt=-Lt,H=-H),i.polygonOffset(Lt,H))):Vt(i.POLYGON_OFFSET_FILL)}function he(q){q?J(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function de(q){q===void 0&&(q=i.TEXTURE0+V-1),G!==q&&(i.activeTexture(q),G=q)}function be(q,Lt,H){H===void 0&&(G===null?H=i.TEXTURE0+V-1:H=G);let I=P[H];I===void 0&&(I={type:void 0,texture:void 0},P[H]=I),(I.type!==q||I.texture!==Lt)&&(G!==H&&(i.activeTexture(H),G=H),i.bindTexture(q,Lt||Pt[q]),I.type=q,I.texture=Lt)}function $(){let q=P[G];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(q){Re("WebGLState:",q)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(q){Re("WebGLState:",q)}}function oe(){try{i.texSubImage2D(...arguments)}catch(q){Re("WebGLState:",q)}}function zt(){try{i.texSubImage3D(...arguments)}catch(q){Re("WebGLState:",q)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(q){Re("WebGLState:",q)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(q){Re("WebGLState:",q)}}function jt(){try{i.texStorage2D(...arguments)}catch(q){Re("WebGLState:",q)}}function L(){try{i.texStorage3D(...arguments)}catch(q){Re("WebGLState:",q)}}function M(){try{i.texImage2D(...arguments)}catch(q){Re("WebGLState:",q)}}function k(){try{i.texImage3D(...arguments)}catch(q){Re("WebGLState:",q)}}function ut(q){return p[q]!==void 0?p[q]:i.getParameter(q)}function tt(q,Lt){p[q]!==Lt&&(i.pixelStorei(q,Lt),p[q]=Lt)}function Rt(q){nt.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),nt.copy(q))}function Ot(q){ot.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),ot.copy(q))}function Mt(q,Lt){let H=c.get(Lt);H===void 0&&(H=new WeakMap,c.set(Lt,H));let I=H.get(q);I===void 0&&(I=i.getUniformBlockIndex(Lt,q.name),i.uniformBlockBinding(Lt,I,I),H.set(q,I))}function Ct(q,Lt,H){let F=c.get(Lt).get(q);l[F]!==H&&(i.bindBufferBase(i.UNIFORM_BUFFER,F,H),l[F]=H)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},G=null,P={},h={},l={},d=new WeakMap,m=[],y=null,x=!1,g=null,w=null,b=null,S=null,T=null,f=null,v=null,_=new Zt(0,0,0),D=0,C=!1,N=null,U=null,O=null,R=null,z=null,nt.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:Vt,bindFramebuffer:ne,drawBuffers:Ht,useProgram:Ft,setBlending:Jt,setMaterial:ae,setFlipSided:fe,setCullFace:Wt,setLineWidth:te,setPolygonOffset:re,setScissorTest:he,activeTexture:de,bindTexture:be,unbindTexture:$,compressedTexImage2D:_e,compressedTexImage3D:ge,texImage2D:M,texImage3D:k,pixelStorei:tt,getParameter:ut,updateUBOMapping:Mt,uniformBlockBinding:Ct,texStorage2D:jt,texStorage3D:L,texSubImage2D:oe,texSubImage3D:zt,compressedTexSubImage2D:It,compressedTexSubImage3D:Yt,scissor:Rt,viewport:Ot,reset:Gt}}function UM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,u=new WeakMap,p=new Set,h,d=new WeakMap,m=new Set,y=new FinalizationRegistry(L=>m.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,M){return x?new OffscreenCanvas(L,M):Ka("canvas")}function w(L,M,k){let ut=1,tt=jt(L);if((tt.width>k||tt.height>k)&&(ut=k/Math.max(tt.width,tt.height)),ut<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Rt=Math.floor(ut*tt.width),Ot=Math.floor(ut*tt.height);h===void 0&&(h=g(Rt,Ot));let Mt=M?g(Rt,Ot):h;return Mt.width=Rt,Mt.height=Ot,Mt.getContext("2d").drawImage(L,0,0,Rt,Ot),Ce("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Rt+"x"+Ot+")."),Mt}else return"data"in L&&Ce("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),L;return L}function b(L){return L.generateMipmaps}function S(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function f(L,M,k,ut,tt,Rt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ot;ut&&(Ot=t.get("EXT_texture_norm16"),Ot||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Mt=M;if(M===i.RED&&(k===i.FLOAT&&(Mt=i.R32F),k===i.HALF_FLOAT&&(Mt=i.R16F),k===i.UNSIGNED_BYTE&&(Mt=i.R8),k===i.UNSIGNED_SHORT&&Ot&&(Mt=Ot.R16_EXT),k===i.SHORT&&Ot&&(Mt=Ot.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Mt=i.R8UI),k===i.UNSIGNED_SHORT&&(Mt=i.R16UI),k===i.UNSIGNED_INT&&(Mt=i.R32UI),k===i.BYTE&&(Mt=i.R8I),k===i.SHORT&&(Mt=i.R16I),k===i.INT&&(Mt=i.R32I)),M===i.RG&&(k===i.FLOAT&&(Mt=i.RG32F),k===i.HALF_FLOAT&&(Mt=i.RG16F),k===i.UNSIGNED_BYTE&&(Mt=i.RG8),k===i.UNSIGNED_SHORT&&Ot&&(Mt=Ot.RG16_EXT),k===i.SHORT&&Ot&&(Mt=Ot.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Mt=i.RG8UI),k===i.UNSIGNED_SHORT&&(Mt=i.RG16UI),k===i.UNSIGNED_INT&&(Mt=i.RG32UI),k===i.BYTE&&(Mt=i.RG8I),k===i.SHORT&&(Mt=i.RG16I),k===i.INT&&(Mt=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Mt=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Mt=i.RGB16UI),k===i.UNSIGNED_INT&&(Mt=i.RGB32UI),k===i.BYTE&&(Mt=i.RGB8I),k===i.SHORT&&(Mt=i.RGB16I),k===i.INT&&(Mt=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Mt=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Mt=i.RGBA16UI),k===i.UNSIGNED_INT&&(Mt=i.RGBA32UI),k===i.BYTE&&(Mt=i.RGBA8I),k===i.SHORT&&(Mt=i.RGBA16I),k===i.INT&&(Mt=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&Ot&&(Mt=Ot.RGB16_EXT),k===i.SHORT&&Ot&&(Mt=Ot.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Mt=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Mt=i.R11F_G11F_B10F)),M===i.RGBA){let Ct=Rt?qa:Ze.getTransfer(tt);k===i.FLOAT&&(Mt=i.RGBA32F),k===i.HALF_FLOAT&&(Mt=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Mt=Ct===ln?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&Ot&&(Mt=Ot.RGBA16_EXT),k===i.SHORT&&Ot&&(Mt=Ot.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Mt=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Mt=i.RGB5_A1)}return(Mt===i.R16F||Mt===i.R32F||Mt===i.RG16F||Mt===i.RG32F||Mt===i.RGBA16F||Mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function v(L,M){let k;return L?M===null||M===Ki||M===pr?k=i.DEPTH24_STENCIL8:M===Fi?k=i.DEPTH32F_STENCIL8:M===oa&&(k=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ki||M===pr?k=i.DEPTH_COMPONENT24:M===Fi?k=i.DEPTH_COMPONENT32F:M===oa&&(k=i.DEPTH_COMPONENT16),k}function _(L,M){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==Kn&&L.minFilter!==Ln?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function D(L){let M=new WeakRef(L);n.get(L).__ref=M,m.add(M),y.register(L,M,M)}function C(L){let M=n.get(L).__ref;M!==void 0&&(m.delete(M),y.unregister(M))}function N(L){O(L.target)}function U(L){R(L.target)}function O(L){L.removeEventListener("dispose",N),C(L),V(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&p.delete(L)}function R(L){L.removeEventListener("dispose",U),C(L),xt(L)}function z(){for(let L of m){let M=L.deref();M!==void 0&&(M.isRenderTarget===!0?R(M):O(M))}m.clear(),p.clear()}function V(L){let M=n.get(L);if(M.__webglInit===void 0)return;let k=L.source,ut=d.get(k);if(ut){let tt=ut[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&K(L),Object.keys(ut).length===0&&d.delete(k)}n.remove(L)}function K(L){let M=n.get(L);i.deleteTexture(M.__webglTexture);let k=L.source,ut=d.get(k);delete ut[M.__cacheKey],a.memory.textures--}function xt(L){let M=n.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=L.depthTexture;if(k&&k.renderTarget===L&&O(k),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(M.__webglFramebuffer[tt]))for(let Rt=0;Rt<M.__webglFramebuffer[tt].length;Rt++)i.deleteFramebuffer(M.__webglFramebuffer[tt][Rt]);else i.deleteFramebuffer(M.__webglFramebuffer[tt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[tt])}else{if(Array.isArray(M.__webglFramebuffer))for(let tt=0;tt<M.__webglFramebuffer.length;tt++)i.deleteFramebuffer(M.__webglFramebuffer[tt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let tt=0;tt<M.__webglColorRenderbuffer.length;tt++)M.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[tt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ut=L.textures;for(let tt=0,Rt=ut.length;tt<Rt;tt++){let Ot=n.get(ut[tt]);Ot.__webglTexture&&(i.deleteTexture(Ot.__webglTexture),a.memory.textures--),n.remove(ut[tt])}n.remove(L)}let j=0;function G(){j=0}function P(){return j}function yt(L){j=L}function mt(){let L=j;return L>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,L}function nt(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function ot(L,M){let k=n.get(L);if(L.isVideoTexture&&It(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&k.__version!==L.version){let ut=L.image;if(ut===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(k,L,M);return}}else L.isExternalTexture&&(k.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function lt(L,M){let k=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){ae(k,L,M);return}else L.isExternalTexture&&(k.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function Pt(L,M){let k=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){ae(k,L,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function J(L,M){let k=n.get(L);if(L.version>0&&k.__version!==L.version){fe(k,L,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let Vt={[Pi]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[jl]:i.MIRRORED_REPEAT},ne={[Kn]:i.NEAREST,[zp]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Rc]:i.LINEAR_MIPMAP_NEAREST,[_s]:i.LINEAR_MIPMAP_LINEAR},Ht={[Vp]:i.NEVER,[hf]:i.ALWAYS,[Wp]:i.LESS,[cf]:i.LEQUAL,[Xp]:i.EQUAL,[uf]:i.GEQUAL,[Yp]:i.GREATER,[qp]:i.NOTEQUAL};function Ft(L,M){if(M.type===Fi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ln||M.magFilter===Rc||M.magFilter===To||M.magFilter===_s||M.minFilter===Ln||M.minFilter===Rc||M.minFilter===To||M.minFilter===_s)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Vt[M.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Vt[M.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Vt[M.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ne[M.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ne[M.minFilter]),M.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ht[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Kn||M.minFilter!==To&&M.minFilter!==_s||M.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Xt(L,M){let k=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",N),D(M));let ut=M.source,tt=d.get(ut);tt===void 0&&(tt={},d.set(ut,tt));let Rt=nt(M);if(Rt!==L.__cacheKey){tt[Rt]===void 0&&(tt[Rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),tt[Rt].usedTimes++;let Ot=tt[L.__cacheKey];Ot!==void 0&&(tt[L.__cacheKey].usedTimes--,Ot.usedTimes===0&&K(M)),L.__cacheKey=Rt,L.__webglTexture=tt[Rt].texture}return k}function Dt(L,M,k){return Math.floor(Math.floor(L/k)/M)}function Jt(L,M,k,ut){let Rt=L.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,ut,M.data);else{Rt.sort((q,Lt)=>q.start-Lt.start);let Ot=0;for(let q=1;q<Rt.length;q++){let Lt=Rt[Ot],H=Rt[q],I=Lt.start+Lt.count,F=Dt(H.start,M.width,4),W=Dt(Lt.start,M.width,4);H.start<=I+1&&F===W&&Dt(H.start+H.count-1,M.width,4)===F?Lt.count=Math.max(Lt.count,H.start+H.count-Lt.start):(++Ot,Rt[Ot]=H)}Rt.length=Ot+1;let Mt=e.getParameter(i.UNPACK_ROW_LENGTH),Ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let q=0,Lt=Rt.length;q<Lt;q++){let H=Rt[q],I=Math.floor(H.start/4),F=Math.ceil(H.count/4),W=I%M.width,dt=Math.floor(I/M.width),Z=F,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(i.TEXTURE_2D,0,W,dt,Z,st,k,ut,M.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt)}}function ae(L,M,k){let ut=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ut=i.TEXTURE_3D);let tt=Xt(L,M),Rt=M.source;e.bindTexture(ut,L.__webglTexture,i.TEXTURE0+k);let Ot=n.get(Rt);if(Rt.version!==Ot.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let st=Ze.getPrimaries(Ze.workingColorSpace),gt=M.colorSpace===bs?null:Ze.getPrimaries(M.colorSpace),Nt=M.colorSpace===bs||st===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Ct=w(M.image,!1,s.maxTextureSize);Ct=Yt(M,Ct);let Gt=r.convert(M.format,M.colorSpace),q=r.convert(M.type),Lt=f(M.internalFormat,Gt,q,M.normalized,M.colorSpace,M.isVideoTexture);Ft(ut,M);let H,I=M.mipmaps,F=M.isVideoTexture!==!0,W=Ot.__version===void 0||tt===!0,dt=Rt.dataReady,Z=_(M,Ct);if(M.isDepthTexture)Lt=v(M.format===Ms,M.type),W&&(F?e.texStorage2D(i.TEXTURE_2D,1,Lt,Ct.width,Ct.height):e.texImage2D(i.TEXTURE_2D,0,Lt,Ct.width,Ct.height,0,Gt,q,null));else if(M.isDataTexture)if(I.length>0){F&&W&&e.texStorage2D(i.TEXTURE_2D,Z,Lt,I[0].width,I[0].height);for(let st=0,gt=I.length;st<gt;st++)H=I[st],F?dt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,H.width,H.height,Gt,q,H.data):e.texImage2D(i.TEXTURE_2D,st,Lt,H.width,H.height,0,Gt,q,H.data);M.generateMipmaps=!1}else F?(W&&e.texStorage2D(i.TEXTURE_2D,Z,Lt,Ct.width,Ct.height),dt&&Jt(M,Ct,Gt,q)):e.texImage2D(i.TEXTURE_2D,0,Lt,Ct.width,Ct.height,0,Gt,q,Ct.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&W&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Z,Lt,I[0].width,I[0].height,Ct.depth);for(let st=0,gt=I.length;st<gt;st++)if(H=I[st],M.format!==Zi)if(Gt!==null)if(F){if(dt)if(M.layerUpdates.size>0){let Nt=bf(H.width,H.height,M.format,M.type);for(let pt of M.layerUpdates){let et=H.data.subarray(pt*Nt/H.data.BYTES_PER_ELEMENT,(pt+1)*Nt/H.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,pt,H.width,H.height,1,Gt,et)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,H.width,H.height,Ct.depth,Gt,H.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Lt,H.width,H.height,Ct.depth,0,H.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,H.width,H.height,Ct.depth,Gt,q,H.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Lt,H.width,H.height,Ct.depth,0,Gt,q,H.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{F&&W&&e.texStorage2D(i.TEXTURE_2D,Z,Lt,I[0].width,I[0].height);for(let st=0,gt=I.length;st<gt;st++)H=I[st],M.format!==Zi?Gt!==null?F?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,H.width,H.height,Gt,H.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Lt,H.width,H.height,0,H.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?dt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,H.width,H.height,Gt,q,H.data):e.texImage2D(i.TEXTURE_2D,st,Lt,H.width,H.height,0,Gt,q,H.data)}else if(M.isDataArrayTexture)if(F){if(W&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Z,Lt,Ct.width,Ct.height,Ct.depth),dt)if(M.layerUpdates.size>0){let st=bf(Ct.width,Ct.height,M.format,M.type);for(let gt of M.layerUpdates){let Nt=Ct.data.subarray(gt*st/Ct.data.BYTES_PER_ELEMENT,(gt+1)*st/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,Ct.width,Ct.height,1,Gt,q,Nt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Gt,q,Ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,Ct.width,Ct.height,Ct.depth,0,Gt,q,Ct.data);else if(M.isData3DTexture)F?(W&&e.texStorage3D(i.TEXTURE_3D,Z,Lt,Ct.width,Ct.height,Ct.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Gt,q,Ct.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,Ct.width,Ct.height,Ct.depth,0,Gt,q,Ct.data);else if(M.isFramebufferTexture){if(W)if(F)e.texStorage2D(i.TEXTURE_2D,Z,Lt,Ct.width,Ct.height);else{let st=Ct.width,gt=Ct.height;for(let Nt=0;Nt<Z;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,Lt,st,gt,0,Gt,q,null),st>>=1,gt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),Ct.parentNode!==st){st.appendChild(Ct),p.add(M),st.onpaint=gt=>{let Nt=gt.changedElements;for(let pt of p)Nt.includes(pt.image)&&(pt.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Ct);else{let Nt=i.RGBA,pt=i.RGBA,et=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Nt,pt,et,Ct)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(I.length>0){if(F&&W){let st=jt(I[0]);e.texStorage2D(i.TEXTURE_2D,Z,Lt,st.width,st.height)}for(let st=0,gt=I.length;st<gt;st++)H=I[st],F?dt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Gt,q,H):e.texImage2D(i.TEXTURE_2D,st,Lt,Gt,q,H);M.generateMipmaps=!1}else if(F){if(W){let st=jt(Ct);e.texStorage2D(i.TEXTURE_2D,Z,Lt,st.width,st.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Gt,q,Ct)}else e.texImage2D(i.TEXTURE_2D,0,Lt,Gt,q,Ct);b(M)&&M.mipmapsAutoUpdate===!0&&S(ut),Ot.__version=Rt.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function fe(L,M,k){if(M.image.length!==6)return;let ut=Xt(L,M),tt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+k);let Rt=n.get(tt);if(tt.version!==Rt.__version||ut===!0){e.activeTexture(i.TEXTURE0+k);let Ot=Ze.getPrimaries(Ze.workingColorSpace),Mt=M.colorSpace===bs?null:Ze.getPrimaries(M.colorSpace),Ct=M.colorSpace===bs||Ot===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Gt=M.isCompressedTexture||M.image[0].isCompressedTexture,q=M.image[0]&&M.image[0].isDataTexture,Lt=[];for(let pt=0;pt<6;pt++)!Gt&&!q?Lt[pt]=w(M.image[pt],!0,s.maxCubemapSize):Lt[pt]=q?M.image[pt].image:M.image[pt],Lt[pt]=Yt(M,Lt[pt]);let H=Lt[0],I=r.convert(M.format,M.colorSpace),F=r.convert(M.type),W=f(M.internalFormat,I,F,M.normalized,M.colorSpace),dt=M.isVideoTexture!==!0,Z=Rt.__version===void 0||ut===!0,st=tt.dataReady,gt=_(M,H);Ft(i.TEXTURE_CUBE_MAP,M);let Nt;if(M.isDepthTexture){if(W=v(M.format===Ms,M.type),Z)if(dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,W,H.width,H.height);else for(let pt=0;pt<6;pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,W,H.width,H.height,0,I,F,null)}else if(Gt){dt&&Z&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,W,H.width,H.height);for(let pt=0;pt<6;pt++){Nt=Lt[pt].mipmaps;for(let et=0;et<Nt.length;et++){let bt=Nt[et];M.format!==Zi?I!==null?dt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et,0,0,bt.width,bt.height,I,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et,W,bt.width,bt.height,0,bt.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et,0,0,bt.width,bt.height,I,F,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et,W,bt.width,bt.height,0,I,F,bt.data)}}}else{if(Nt=M.mipmaps,dt&&Z){Nt.length>0&&gt++;let pt=jt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,W,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(q){dt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Lt[pt].width,Lt[pt].height,I,F,Lt[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,W,Lt[pt].width,Lt[pt].height,0,I,F,Lt[pt].data);for(let et=0;et<Nt.length;et++){let it=Nt[et].image[pt].image;dt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et+1,0,0,it.width,it.height,I,F,it.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et+1,W,it.width,it.height,0,I,F,it.data)}}else{dt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,I,F,Lt[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,W,I,F,Lt[pt]);for(let et=0;et<Nt.length;et++){let bt=Nt[et];dt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et+1,0,0,I,F,bt.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et+1,W,I,F,bt.image[pt])}}}b(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Rt.__version=tt.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Wt(L,M,k,ut,tt,Rt){let Ot=r.convert(k.format,k.colorSpace),Mt=r.convert(k.type),Ct=f(k.internalFormat,Ot,Mt,k.normalized,k.colorSpace),Gt=n.get(M),q=n.get(k);if(q.__renderTarget=M,!Gt.__hasExternalTextures){let Lt=Math.max(1,M.width>>Rt),H=Math.max(1,M.height>>Rt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Rt,Ct,Lt,H,M.depth,0,Ot,Mt,null):e.texImage2D(tt,Rt,Ct,Lt,H,0,Ot,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),zt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,tt,q.__webglTexture,0,oe(M)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,tt,q.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(L,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,L),M.depthBuffer){let ut=M.depthTexture,tt=ut&&ut.isDepthTexture?ut.type:null,Rt=v(M.stencilBuffer,tt),Ot=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;zt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(M),Rt,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(M),Rt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,L)}else{let ut=M.textures;for(let tt=0;tt<ut.length;tt++){let Rt=ut[tt],Ot=r.convert(Rt.format,Rt.colorSpace),Mt=r.convert(Rt.type),Ct=f(Rt.internalFormat,Ot,Mt,Rt.normalized,Rt.colorSpace);zt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(M),Ct,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(M),Ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(L,M,k){let ut=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(M.depthTexture);tt.__renderTarget=M;let Rt=ut?M.depthTexture.image[0]:M.depthTexture.image;(!tt.__webglTexture||Rt.width!==M.width||Rt.height!==M.height)&&(Rt.width=M.width,Rt.height=M.height,M.depthTexture.needsUpdate=!0),ut?J(M.depthTexture,0):ot(M.depthTexture,0);let Ot=tt.__webglTexture,Mt=oe(M),Ct=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,Gt=M.depthTexture.format===Ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===gs)zt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,Ct,Ot,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,Gt,Ct,Ot,0);else if(M.depthTexture.format===Ms)zt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,Ct,Ot,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,Gt,Ct,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(L){let M=n.get(L),k=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let ut=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ut){let tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ut.removeEventListener("dispose",tt)};ut.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=ut}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let ut=0;ut<6;ut++)re(M.__webglFramebuffer[ut],L,ut);else L.texture.mipmaps.length>0?re(M.__webglFramebuffer[0],L,0):re(M.__webglFramebuffer,L,0);else if(k){M.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ut]),M.__webglDepthbuffer[ut]===void 0)M.__webglDepthbuffer[ut]=i.createRenderbuffer(),te(M.__webglDepthbuffer[ut],L,!1);else{let tt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=M.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Rt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),te(M.__webglDepthbuffer,L,!1);else{let tt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(L,M,k){let ut=n.get(L);M!==void 0&&Wt(ut.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&he(L)}function be(L){let M=L.texture,k=n.get(L),ut=n.get(M);L.addEventListener("dispose",U),D(L);let tt=L.textures,Rt=L.isWebGLCubeRenderTarget===!0,Ot=tt.length>1;if(Ot||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=M.version,a.memory.textures++),Rt){k.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(M.mipmaps.length>0){k.__webglFramebuffer[Mt]=[];for(let Ct=0;Ct<M.mipmaps.length;Ct++)k.__webglFramebuffer[Mt][Ct]=i.createFramebuffer()}else k.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Mt=0;Mt<M.mipmaps.length;Mt++)k.__webglFramebuffer[Mt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let Mt=0,Ct=tt.length;Mt<Ct;Mt++){let Gt=n.get(tt[Mt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&zt(L)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Mt=0;Mt<tt.length;Mt++){let Ct=tt[Mt];k.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Mt]);let Gt=r.convert(Ct.format,Ct.colorSpace),q=r.convert(Ct.type),Lt=f(Ct.internalFormat,Gt,q,Ct.normalized,Ct.colorSpace,L.isXRRenderTarget===!0),H=oe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,Lt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,k.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),te(k.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,M);for(let Mt=0;Mt<6;Mt++)if(M.mipmaps.length>0)for(let Ct=0;Ct<M.mipmaps.length;Ct++)Wt(k.__webglFramebuffer[Mt][Ct],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ct);else Wt(k.__webglFramebuffer[Mt],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);b(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Ot){for(let Mt=0,Ct=tt.length;Mt<Ct;Mt++){let Gt=tt[Mt],q=n.get(Gt),Lt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Lt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,q.__webglTexture),Ft(Lt,Gt),Wt(k.__webglFramebuffer,L,Gt,i.COLOR_ATTACHMENT0+Mt,Lt,0),b(Gt)&&S(Lt)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Mt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ut.__webglTexture),Ft(Mt,M),M.mipmaps.length>0)for(let Ct=0;Ct<M.mipmaps.length;Ct++)Wt(k.__webglFramebuffer[Ct],L,M,i.COLOR_ATTACHMENT0,Mt,Ct);else Wt(k.__webglFramebuffer,L,M,i.COLOR_ATTACHMENT0,Mt,0);b(M)?S(Mt):M.mipmaps.length>0&&i.texParameteri(Mt,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&he(L)}function $(L){let M=L.textures;for(let k=0,ut=M.length;k<ut;k++){let tt=M[k];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let Rt=T(L),Ot=n.get(tt).__webglTexture;e.bindTexture(Rt,Ot),S(Rt),e.unbindTexture()}}}let _e=[];function ge(L){if(L.samples>0){if(zt(L)===!1){let M=L.textures,k=L.width,ut=L.height,tt=i.COLOR_BUFFER_BIT,Rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(L),Mt=M.length>1;if(Mt)for(let Gt=0;Gt<M.length;Gt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Gt=0;Gt<M.length;Gt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Gt]);let q=n.get(M[Gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,k,ut,0,0,k,ut,tt,i.NEAREST),l===!0&&(_e.length=0,_e.push(i.COLOR_ATTACHMENT0+Gt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&_e.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Gt=0;Gt<M.length;Gt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Gt]);let q=n.get(M[Gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let M=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function oe(L){return Math.min(s.maxSamples,L.samples)}function zt(L){let M=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function It(L){let M=a.render.frame;u.get(L)!==M&&(u.set(L,M),L.update())}function Yt(L,M){let k=L.colorSpace,ut=L.format,tt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||k!==Ya&&k!==bs&&(Ze.getTransfer(k)===ln?(ut!==Zi||tt!==ri)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",k)),M}function jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=mt,this.resetTextureUnits=G,this.getTextureUnits=P,this.setTextureUnits=yt,this.setTexture2D=ot,this.setTexture2DArray=lt,this.setTexture3D=Pt,this.setTextureCube=J,this.rebindTextures=de,this.setupRenderTarget=be,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=zt,this.dispose=z}function FM(i,t){function e(n,s=bs){let r,a=Ze.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===af)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nf)return i.BYTE;if(n===sf)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===Ki)return i.UNSIGNED_INT;if(n===Fi)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===of)return i.ALPHA;if(n===lf)return i.RGB;if(n===Zi)return i.RGBA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===Dc)return i.RED;if(n===Nc)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===Fc)return i.RGBA_INTEGER;if(n===Ao||n===Eo||n===Co||n===Ro)if(a===ln)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oc||n===Bc||n===zc||n===kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===Po||n===Yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===Gc)return a===ln?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wc)return r.COMPRESSED_R11_EAC;if(n===Xc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return r.COMPRESSED_RG11_EAC;if(n===Yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qc||n===Kc||n===Zc||n===$c||n===Jc||n===jc||n===Qc||n===tu||n===eu||n===nu||n===iu||n===su||n===ru||n===au)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$c)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tu)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eu)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nu)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===iu)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===su)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ru)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===au)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ou||n===lu||n===cu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ou)return a===ln?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uu||n===hu||n===Io||n===fu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BM=`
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

}`,Ff=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new io(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:OM,fragmentShader:BM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Of=class extends qi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,h=null,d=null,m=null,y=typeof XRWebGLBinding<"u",x=new Ff,g={},w=e.getContextAttributes(),b=null,S=null,T=[],f=[],v=new ee,_=null,D=null,C=new Hn;C.viewport=new sn;let N=new Hn;N.viewport=new sn;let U=[C,N],O=new wc,R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ot=T[nt];return ot===void 0&&(ot=new Kr,T[nt]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(nt){let ot=T[nt];return ot===void 0&&(ot=new Kr,T[nt]=ot),ot.getGripSpace()},this.getHand=function(nt){let ot=T[nt];return ot===void 0&&(ot=new Kr,T[nt]=ot),ot.getHandSpace()};function V(nt){let ot=f.indexOf(nt.inputSource);if(ot===-1)return;let lt=T[ot];lt!==void 0&&(lt.update(nt.inputSource,nt.frame,c||a),lt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function K(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",xt);for(let nt=0;nt<T.length;nt++){let ot=f[nt];ot!==null&&(f[nt]=null,T[nt].disconnect(ot))}R=null,z=null,x.reset();for(let nt in g)delete g[nt];if(t.setRenderTarget(b),d=null,h=null,p=null,s=null,S=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(v.width,v.height,!1),D!==null){let nt=D.camera;nt.fov=D.fov,nt.zoom=D.zoom,nt.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",K),s.addEventListener("inputsourceschange",xt),w.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,Pt=null,J=null;w.depth&&(J=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=w.stencil?Ms:gs,Pt=w.stencil?pr:Ki);let Vt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(Vt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new $n(h.textureWidth,h.textureHeight,{format:Zi,type:ri,depthTexture:new xs(h.textureWidth,h.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let lt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new $n(d.framebufferWidth,d.framebufferHeight,{format:Zi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function xt(nt){for(let ot=0;ot<nt.removed.length;ot++){let lt=nt.removed[ot],Pt=f.indexOf(lt);Pt>=0&&(f[Pt]=null,T[Pt].disconnect(lt))}for(let ot=0;ot<nt.added.length;ot++){let lt=nt.added[ot],Pt=f.indexOf(lt);if(Pt===-1){for(let Vt=0;Vt<T.length;Vt++)if(Vt>=f.length){f.push(lt),Pt=Vt;break}else if(f[Vt]===null){f[Vt]=lt,Pt=Vt;break}if(Pt===-1)break}let J=T[Pt];J&&J.connect(lt)}}function j(nt,ot){ot===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ot.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let ot=nt.near,lt=nt.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(lt=x.depthFar)),O.near=N.near=C.near=ot,O.far=N.far=C.far=lt,(R!==O.near||z!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),R=O.near,z=O.far),O.layers.mask=nt.layers.mask|6,C.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let Pt=nt.parent,J=O.cameras;j(O,Pt);for(let Vt=0;Vt<J.length;Vt++)j(J[Vt],Pt);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&nt.isPerspectiveCamera&&(D={camera:nt,fov:nt.fov,zoom:nt.zoom}),G(nt,O,Pt)};function G(nt,ot,lt){lt===null?nt.matrix.copy(ot.matrixWorld):(nt.matrix.copy(lt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ot.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ot.projectionMatrix),nt.projectionMatrixInverse.copy(ot.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Xr*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(nt){l=nt,h!==null&&(h.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)},this.getCameraTexture=function(nt){return g[nt]};let P=null;function yt(nt,ot){if(u=ot.getViewerPose(c||a),m=ot,u!==null){let lt=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Pt=!1;lt.length!==O.cameras.length&&(O.cameras.length=0,Pt=!0);for(let Ht=0;Ht<lt.length;Ht++){let Ft=lt[Ht],Xt=null;if(d!==null)Xt=d.getViewport(Ft);else{let Jt=p.getViewSubImage(h,Ft);Xt=Jt.viewport,Ht===0&&(t.setRenderTargetTextures(S,Jt.colorTexture,Jt.depthStencilTexture),t.setRenderTarget(S))}let Dt=U[Ht];Dt===void 0&&(Dt=new Hn,Dt.layers.enable(Ht),Dt.viewport=new sn,U[Ht]=Dt),Dt.matrix.fromArray(Ft.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Ft.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Ht===0&&(O.matrix.copy(Dt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Pt===!0&&O.cameras.push(Dt)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let Ht=p.getDepthInformation(lt[0]);Ht&&Ht.isValid&&Ht.texture&&x.init(Ht,s.renderState)}if(J&&J.includes("camera-access")&&y){t.state.unbindTexture(),p=n.getBinding();for(let Ht=0;Ht<lt.length;Ht++){let Ft=lt[Ht].camera;if(Ft){let Xt=g[Ft];Xt||(Xt=new io,g[Ft]=Xt);let Dt=p.getCameraImage(Ft);Xt.sourceTexture=Dt}}}}for(let lt=0;lt<T.length;lt++){let Pt=f[lt],J=T[lt];Pt!==null&&J!==void 0&&J.update(Pt,ot,c||a)}P&&P(nt,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),m=null}let mt=new C0;mt.setAnimationLoop(yt),this.setAnimationLoop=function(nt){P=nt},this.dispose=function(){}}},zM=new Pe,B0=new Le;B0.set(-1,0,0,0,1,0,0,0,1);function kM(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,yf(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,w,b,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),p(x,g)):g.isMeshPhongMaterial?(r(x,g),u(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),h(x,g),g.isMeshPhysicalMaterial&&d(x,g,S)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),y(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,w,b):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Jn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Jn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let w=t.get(g),b=w.envMap,S=w.envMapRotation;b&&(x.envMap.value=b,x.envMapRotation.value.setFromMatrix4(zM.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(B0),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,w,b){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*w,x.scale.value=b*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function p(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function h(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function d(x,g,w){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Jn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function y(x,g){let w=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function HM(i,t,e,n){let s={},r={};function a(w,b){let S=b.program;n.uniformBlockBinding(w,S,s[w.id])}function o(w,b){let S=s[w.id];S===void 0&&(m(w),S=l(w),s[w.id]=S,w.addEventListener("dispose",x));let T=b.program;n.updateUBOMapping(w,T);let f=t.render.frame;r[w.id]!==f&&(c(w),r[w.id]=f)}function l(w){let b=i.createBuffer(),S=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(w){let b=s[w.id],S=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let f=0,v=S.length;f<v;f++){let _=S[f];if(Array.isArray(_))for(let D=0,C=_.length;D<C;D++)u(_[D],f,D,T);else u(_,f,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,b,S,T){if(h(w,b,S,T)===!0){let f=w.__offset,v=w.value;if(Array.isArray(v)){let _=0;for(let D=0;D<v.length;D++){let C=v[D],N=y(C,!0);p(C,w.__data,_),_+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,f,w.__data)}}function p(w,b,S){typeof w=="number"||typeof w=="boolean"?b[S]=w:w.isMatrix3?(b[S]=w.elements[0],b[S+1]=w.elements[1],b[S+2]=w.elements[2],b[S+3]=0,b[S+4]=w.elements[3],b[S+5]=w.elements[4],b[S+6]=w.elements[5],b[S+7]=0,b[S+8]=w.elements[6],b[S+9]=w.elements[7],b[S+10]=w.elements[8],b[S+11]=0):ArrayBuffer.isView(w)?b.set(w.subarray(0,b.length-S),S):w.toArray(b,S)}function h(w,b,S,T){let f=w.value,v=b+"_"+S;if(Array.isArray(f)){T[v]===void 0&&(T[v]=[]);let _=T[v],D=!1;for(let C=0;C<f.length;C++)d(f[C],_,C)===!0&&(D=!0);return D}return d(f,T,v)}function d(w,b,S){if(b[S]===void 0)return typeof w=="number"||typeof w=="boolean"?b[S]=w:ArrayBuffer.isView(w)?b[S]=w.slice():b[S]=w.clone(),!0;{let T=b[S];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return b[S]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(T.equals(w)===!1)return T.copy(w),!0}}return!1}function m(w){let b=w.uniforms,S=0,T=16;for(let v=0,_=b.length;v<_;v++){let D=Array.isArray(b[v])?b[v]:[b[v]];for(let C=0,N=D.length;C<N;C++){let U=D[C],O=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(b[v])||Array.isArray(U.value),z=S;for(let K=0,xt=O.length;K<xt;K++){let j=O[K],G=y(j,R),P=S%T,yt=P%G.boundary,mt=P+yt;S+=yt,mt!==0&&T-mt<G.storage&&(S+=T-mt),K===0&&(z=S),S+=G.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((S-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}let f=S%T;return f>0&&(S+=T-f),w.__size=S,w.__cache={},this}function y(w,b){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=16,S.storage=48):w.isMatrix4?(S.boundary=16,S.storage=64):w.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(S.boundary=16,S.storage=w.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",w),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(w){let b=w.target;b.removeEventListener("dispose",x),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:g}}var GM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function VM(){return ns===null&&(ns=new lr(GM,16,16,Xs,Ai),ns.name="DFG_LUT",ns.minFilter=Ln,ns.magFilter=Ln,ns.wrapS=bi,ns.wrapT=bi,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var vu=class{constructor(t={}){let{canvas:e=Kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ri}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=d,x=new Set([Fc,Uc,Nc]),g=new Set([ri,Ki,oa,pr,Ic,Lc]),w=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,f=null,v=[],_=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,U=null,O=null,R=null,z=null;this._outputColorSpace=Qe;let V=0,K=0,xt=null,j=-1,G=null,P=new sn,yt=new sn,mt=null,nt=new Zt(0),ot=0,lt=e.width,Pt=e.height,J=1,Vt=null,ne=null,Ht=new sn(0,0,lt,Pt),Ft=new sn(0,0,lt,Pt),Xt=!1,Dt=new es,Jt=new sc,ae=!1,fe=!1,Wt=new Pe,te=new Y,re=new sn,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function be(){return xt===null?J:1}let $=n;function _e(E,X){return e.getContext(E,X)}let ge,oe,zt,It,Yt,jt,L,M,k,ut,tt,Rt,Ot,Mt,Ct,Gt,q,Lt,H,I,F,W,dt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),$===null){let X="webgl2";if($=_e(X,E),$===null)throw _e(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Z()}catch(E){throw e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Re("WebGLRenderer: "+E.message),E}function Z(){ge=new t_($),ge.init(),F=new FM($,ge),oe=new Vy($,ge,t,F),zt=new NM($,ge),oe.reversedDepthBuffer&&h&&zt.buffers.depth.setReversed(!0),O=$.createFramebuffer(),R=$.createFramebuffer(),z=$.createFramebuffer(),It=new i_($),Yt=new _M,jt=new UM($,ge,zt,Yt,oe,F,It),L=new Qy(C),M=new rx($),W=new Hy($,M),k=new e_($,M,It,W),ut=new r_($,k,M,W,It),Lt=new s_($,oe,jt),Ct=new Wy(Yt),tt=new yM(C,L,ge,oe,W,Ct),Rt=new kM(C,Yt),Ot=new bM,Mt=new CM(ge),q=new ky(C,L,zt,ut,m,l),Gt=new DM(C,ut,oe),dt=new HM($,It,oe,zt),H=new Gy($,ge,It),I=new n_($,ge,It),It.programs=tt.programs,C.capabilities=oe,C.extensions=ge,C.properties=Yt,C.renderLists=Ot,C.shadowMap=Gt,C.state=zt,C.info=It}y!==ri&&(D=new o_(y,e.width,e.height,o,s,r));let st=new Of(C,$);this.xr=st,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let E=ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(E){E!==void 0&&(J=E,this.setSize(lt,Pt,!1))},this.getSize=function(E){return E.set(lt,Pt)},this.setSize=function(E,X,Et=!0){if(st.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=E,Pt=X,e.width=Math.floor(E*J),e.height=Math.floor(X*J),Et===!0&&(e.style.width=E+"px",e.style.height=X+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(lt*J,Pt*J).floor()},this.setDrawingBufferSize=function(E,X,Et){lt=E,Pt=X,J=Et,e.width=Math.floor(E*Et),e.height=Math.floor(X*Et),this.setViewport(0,0,E,X)},this.setEffects=function(E){if(y===ri){Re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let X=0;X<E.length;X++)if(E[X].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(Ht)},this.setViewport=function(E,X,Et,_t){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,X,Et,_t),zt.viewport(P.copy(Ht).multiplyScalar(be()).round())},this.getScissor=function(E){return E.copy(Ft)},this.setScissor=function(E,X,Et,_t){E.isVector4?Ft.set(E.x,E.y,E.z,E.w):Ft.set(E,X,Et,_t),zt.scissor(yt.copy(Ft).multiplyScalar(be()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(E){zt.setScissorTest(Xt=E)},this.setOpaqueSort=function(E){Vt=E},this.setTransparentSort=function(E){ne=E},this.getClearColor=function(E){return E.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(E=!0,X=!0,Et=!0){let _t=0;if(E){let St=!1;if(xt!==null){let ie=xt.texture.format;St=x.has(ie)}if(St){let ie=xt.texture.type,xe=g.has(ie),se=q.getClearColor(),ce=q.getClearAlpha(),Me=se.r,Ie=se.g,Oe=se.b;xe?(w[0]=Me,w[1]=Ie,w[2]=Oe,w[3]=ce,$.clearBufferuiv($.COLOR,0,w)):(b[0]=Me,b[1]=Ie,b[2]=Oe,b[3]=ce,$.clearBufferiv($.COLOR,0,b))}else _t|=$.COLOR_BUFFER_BIT}X&&(_t|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Et&&(_t|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_t!==0&&$.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),q.dispose(),Ot.dispose(),Mt.dispose(),jt.dispose(),Yt.dispose(),L.dispose(),ut.dispose(),k.dispose(),W.dispose(),dt.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",At),st.removeEventListener("sessionend",vt),Q.stop()};function gt(E){E.preventDefault(),Za("WebGLRenderer: Context Lost."),N=!0}function Nt(){Za("WebGLRenderer: Context Restored."),N=!1;let E=It.autoReset,X=Gt.enabled,Et=Gt.autoUpdate,_t=Gt.needsUpdate,St=Gt.type;Z(),It.autoReset=E,Gt.enabled=X,Gt.autoUpdate=Et,Gt.needsUpdate=_t,Gt.type=St}function pt(E){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function et(E){let X=E.target;X.removeEventListener("dispose",et),bt(X)}function bt(E){it(E),Yt.remove(E)}function it(E){let X=Yt.get(E).programs;X!==void 0&&(X.forEach(function(Et){tt.releaseProgram(Et)}),E.isShaderMaterial&&tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,Et,_t,St,ie){X===null&&(X=he);let xe=St.isMesh&&St.matrixWorld.determinantAffine()<0,se=nn(E,X,Et,_t,St);zt.setMaterial(_t,xe);let ce=Et.index,Me=1;if(_t.wireframe===!0){if(ce=k.getWireframeAttribute(Et),ce===void 0)return;Me=2}let Ie=Et.drawRange,Oe=Et.attributes.position,ve=Ie.start*Me,Ve=(Ie.start+Ie.count)*Me;ie!==null&&(ve=Math.max(ve,ie.start*Me),Ve=Math.min(Ve,(ie.start+ie.count)*Me)),ce!==null?(ve=Math.max(ve,0),Ve=Math.min(Ve,ce.count)):Oe!=null&&(ve=Math.max(ve,0),Ve=Math.min(Ve,Oe.count));let Tn=Ve-ve;if(Tn<0||Tn===1/0)return;W.setup(St,_t,se,Et,ce);let Ne,cn=H;if(ce!==null&&(Ne=M.get(ce),cn=I,cn.setIndex(Ne)),St.isMesh)_t.wireframe===!0?(zt.setLineWidth(_t.wireframeLinewidth*be()),cn.setMode($.LINES)):cn.setMode($.TRIANGLES);else if(St.isLine){let An=_t.linewidth;An===void 0&&(An=1),zt.setLineWidth(An*be()),St.isLineSegments?cn.setMode($.LINES):St.isLineLoop?cn.setMode($.LINE_LOOP):cn.setMode($.LINE_STRIP)}else St.isPoints?cn.setMode($.POINTS):St.isSprite&&cn.setMode($.TRIANGLES);if(St.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))cn.renderMultiDraw(St._multiDrawStarts,St._multiDrawCounts,St._multiDrawCount);else{let An=St._multiDrawStarts,ye=St._multiDrawCounts,bn=St._multiDrawCount,Je=ce?M.get(ce).bytesPerElement:1,$i=Yt.get(_t).currentProgram.getUniforms();for(let Nn=0;Nn<bn;Nn++)$i.setValue($,"_gl_DrawID",Nn),cn.render(An[Nn]/Je,ye[Nn])}else if(St.isInstancedMesh)cn.renderInstances(ve,Tn,St.count);else if(Et.isInstancedBufferGeometry){let An=Et._maxInstanceCount!==void 0?Et._maxInstanceCount:1/0,ye=Math.min(Et.instanceCount,An);cn.renderInstances(ve,Tn,ye)}else cn.render(ve,Tn)};function Ut(E,X,Et,_t){U!==null&&E.isNodeMaterial&&U.setObject(_t,E),ae===!0&&Ct.setState(E,Et,!1),E.transparent===!0&&E.side===qe&&E.forceSinglePass===!1?(E.side=Jn,E.needsUpdate=!0,pe(E,X,_t),E.side=Gn,E.needsUpdate=!0,pe(E,X,_t),E.side=qe):pe(E,X,_t)}this.compile=function(E,X,Et=null){Et===null&&(Et=E),U!==null&&U.renderStart(E,X,Et),f=Mt.get(Et),f.init(X),_.push(f),Et.traverseVisible(function(St){St.isLight&&St.layers.test(X.layers)&&(f.pushLight(St),St.castShadow&&f.pushShadow(St))}),E!==Et&&E.traverseVisible(function(St){St.isLight&&St.layers.test(X.layers)&&(f.pushLight(St),St.castShadow&&f.pushShadow(St))}),f.setupLights(),U!==null&&U.updateLights(f.state.lightsArray),fe=this.localClippingEnabled,ae=Ct.init(this.clippingPlanes,fe),ae===!0&&Ct.setGlobalState(this.clippingPlanes,X),U!==null&&Gt.render(f.state.shadowsArray,Et,X);let _t=new Set;return E.traverse(function(St){if(!(St.isMesh||St.isPoints||St.isLine||St.isSprite))return;let ie=St.material;if(ie)if(Array.isArray(ie))for(let xe=0;xe<ie.length;xe++){let se=ie[xe];Ut(se,Et,X,St),_t.add(se)}else Ut(ie,Et,X,St),_t.add(ie)}),f=_.pop(),U!==null&&U.renderEnd(),_t},this.compileAsync=function(E,X,Et=null){let _t=this.compile(E,X,Et);return new Promise(St=>{function ie(){if(_t.forEach(function(xe){let ce=Yt.get(xe).currentProgram;(ce===void 0||ce.isReady())&&_t.delete(xe)}),_t.size===0){St(E);return}setTimeout(ie,10)}ge.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let ht=null;function at(E){ht&&ht(E)}function At(){Q.stop()}function vt(){Q.start()}let Q=new C0;Q.setAnimationLoop(at),typeof self<"u"&&Q.setContext(self),this.setAnimationLoop=function(E){ht=E,st.setAnimationLoop(E),E===null?Q.stop():Q.start()},st.addEventListener("sessionstart",At),st.addEventListener("sessionend",vt),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(E,X);let Et=st.enabled===!0&&st.isPresenting===!0,_t=D!==null&&(xt===null||Et)&&D.begin(C,xt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(X),X=st.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,X,xt),f=Mt.get(E,_.length),f.init(X),f.state.textureUnits=jt.getTextureUnits(),_.push(f),Wt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Jt.setFromArrayCamera(X):Dt.setFromProjectionMatrix(Wt,Ri,X.reversedDepth),fe=this.localClippingEnabled,ae=Ct.init(this.clippingPlanes,fe),T=Ot.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let xe=C.xr.getDepthSensingMesh();xe!==null&&ct(xe,X,-1/0,C.sortObjects)}ct(E,X,0,C.sortObjects),T.finish(),U!==null&&U.updateLights(f.state.lightsArray),C.sortObjects===!0&&T.sort(Vt,ne),de=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,de&&q.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),ae===!0&&Ct.beginShadows();let St=f.state.shadowsArray;if(Gt.render(St,E,X),ae===!0&&Ct.endShadows(),(_t&&D.hasRenderPass())===!1){let xe=T.opaque,se=T.transmissive;if(f.setupLights(),X.isArrayCamera){let ce=X.cameras;if(se.length>0)for(let Me=0,Ie=ce.length;Me<Ie;Me++){let Oe=ce[Me];Kt(xe,se,E,Oe)}de&&q.render(E);for(let Me=0,Ie=ce.length;Me<Ie;Me++){let Oe=ce[Me];kt(T,E,Oe,Oe.viewport)}}else se.length>0&&Kt(xe,se,E,X),de&&q.render(E),kt(T,E,X)}xt!==null&&K===0&&(jt.updateMultisampleRenderTarget(xt),jt.updateRenderTargetMipmap(xt)),_t&&D.end(C),E.isScene===!0&&E.onAfterRender(C,E,X),W.resetDefaultState(),j=-1,G=null,_.pop(),_.length>0?(f=_[_.length-1],jt.setTextureUnits(f.state.textureUnits),ae===!0&&Ct.setGlobalState(C.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,U!==null&&U.renderEnd()};function ct(E,X,Et,_t){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)Et=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){let xe=X.isArrayCamera?Jt:Dt;if(!E.frustumCulled||E.intersectsFrustum(xe)){_t&&re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Wt);let se=ut.update(E),ce=E.material;ce.visible&&T.push(E,se,ce,Et,re.z,null,X)}}else if(E.isMesh||E.isLine||E.isPoints){let xe=X.isArrayCamera?Jt:Dt;if(!E.frustumCulled||E.intersectsFrustum(xe)){let se=ut.update(E),ce=E.material;if(_t&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),re.copy(E.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),re.copy(se.boundingSphere.center)),re.applyMatrix4(E.matrixWorld).applyMatrix4(Wt)),Array.isArray(ce)){let Me=se.groups;for(let Ie=0,Oe=Me.length;Ie<Oe;Ie++){let ve=Me[Ie],Ve=ce[ve.materialIndex];Ve&&Ve.visible&&T.push(E,se,Ve,Et,re.z,ve,X)}}else ce.visible&&T.push(E,se,ce,Et,re.z,null,X)}}}let ie=E.children;for(let xe=0,se=ie.length;xe<se;xe++)ct(ie[xe],X,Et,_t)}function kt(E,X,Et,_t){let{opaque:St,transmissive:ie,transparent:xe}=E;f.setupLightsView(Et),ae===!0&&Ct.setGlobalState(C.clippingPlanes,Et),_t&&zt.viewport(P.copy(_t)),St.length>0&&$t(St,X,Et),ie.length>0&&$t(ie,X,Et),xe.length>0&&$t(xe,X,Et),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function Kt(E,X,Et,_t){if((Et.isScene===!0?Et.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[_t.id]===void 0){let ve=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");f.state.transmissionRenderTarget[_t.id]=new $n(1,1,{generateMipmaps:!0,type:ve?Ai:ri,minFilter:_s,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let ie=f.state.transmissionRenderTarget[_t.id],xe=_t.viewport||P;ie.setSize(xe.z*C.transmissionResolutionScale,xe.w*C.transmissionResolutionScale);let se=C.getRenderTarget(),ce=C.getActiveCubeFace(),Me=C.getActiveMipmapLevel();C.setRenderTarget(ie),C.getClearColor(nt),ot=C.getClearAlpha(),ot<1&&C.setClearColor(16777215,.5),C.clear(),de&&q.render(Et);let Ie=C.toneMapping;C.toneMapping=Ui;let Oe=_t.viewport;if(_t.viewport!==void 0&&(_t.viewport=void 0),f.setupLightsView(_t),ae===!0&&Ct.setGlobalState(C.clippingPlanes,_t),$t(E,Et,_t),jt.updateMultisampleRenderTarget(ie),jt.updateRenderTargetMipmap(ie),ge.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Ve=0,Tn=X.length;Ve<Tn;Ve++){let Ne=X[Ve],{object:cn,geometry:An,material:ye,group:bn}=Ne;if(ye.side===qe&&cn.layers.test(_t.layers)){let Je=ye.side;ye.side=Jn,ye.needsUpdate=!0,qt(cn,Et,_t,An,ye,bn),ye.side=Je,ye.needsUpdate=!0,ve=!0}}ve===!0&&(jt.updateMultisampleRenderTarget(ie),jt.updateRenderTargetMipmap(ie))}C.setRenderTarget(se,ce,Me),C.setClearColor(nt,ot),Oe!==void 0&&(_t.viewport=Oe),C.toneMapping=Ie}function $t(E,X,Et){let _t=X.isScene===!0?X.overrideMaterial:null;for(let St=0,ie=E.length;St<ie;St++){let xe=E[St],{object:se,geometry:ce,group:Me}=xe,Ie=xe.material;Ie.allowOverride===!0&&_t!==null&&(Ie=_t),se.layers.test(Et.layers)&&qt(se,X,Et,ce,Ie,Me)}}function qt(E,X,Et,_t,St,ie){U!==null&&St.isNodeMaterial&&U.setObject(E,St),E.onBeforeRender(C,X,Et,_t,St,ie),E.modelViewMatrix.multiplyMatrices(Et.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),St.onBeforeRender(C,X,Et,_t,E,ie),St.transparent===!0&&St.side===qe&&St.forceSinglePass===!1?(St.side=Jn,St.needsUpdate=!0,C.renderBufferDirect(Et,X,_t,St,E,ie),St.side=Gn,St.needsUpdate=!0,C.renderBufferDirect(Et,X,_t,St,E,ie),St.side=qe):C.renderBufferDirect(Et,X,_t,St,E,ie),E.onAfterRender(C,X,Et,_t,St,ie)}function Qt(E){let X=0;for(let Et of E)Et.texture!==null&&X++;return X}function pe(E,X,Et){X.isScene!==!0&&(X=he);let _t=Yt.get(E),St=f.state.lights,ie=f.state.shadowsArray,xe=St.state.version,se=tt.getParameters(E,St.state,ie,X,Et,f.state.lightProbeGridArray),ce=tt.getProgramCacheKey(se),Me=_t.programs;_t.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?X.environment:null,_t.fog=X.fog;let Ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;_t.envMap=L.get(E.envMap||_t.environment,Ie),_t.envMapRotation=_t.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,Me===void 0&&(E.addEventListener("dispose",et),Me=new Map,_t.programs=Me,_t.programVariants=new Map);let Oe=Me.get(ce);if(Oe!==void 0){if(_t.currentProgram===Oe&&_t.lightsStateVersion===xe)return je(E,se),Oe}else se.uniforms=tt.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,Et,se),E.onBeforeCompile(se,C),Oe=tt.acquireProgram(se,ce),Me.set(ce,Oe),_t.uniforms=se.uniforms;let ve=_t.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ve.clippingPlanes=Ct.uniform),je(E,se),_t.needsLights=an(E),_t.lightsStateVersion=xe,_t.needsLights&&(ve.ambientLightColor.value=St.state.ambient,ve.lightProbe.value=St.state.probe,ve.sunLights.value=St.state.sun,ve.sunLightShadows.value=St.state.sunShadow,ve.directionalLights.value=St.state.directional,ve.directionalLightShadows.value=St.state.directionalShadow,ve.spotLights.value=St.state.spot,ve.spotLightShadows.value=St.state.spotShadow,ve.rectAreaLights.value=St.state.rectArea,ve.ltc_1.value=St.state.rectAreaLTC1,ve.ltc_2.value=St.state.rectAreaLTC2,ve.pointLights.value=St.state.point,ve.pointLightShadows.value=St.state.pointShadow,ve.hemisphereLights.value=St.state.hemi,ve.sunShadowMatrix.value=St.state.sunShadowMatrix,ve.sunShadowCascade.value=St.state.sunShadowCascade,ve.directionalShadowMatrix.value=St.state.directionalShadowMatrix,ve.spotLightMatrix.value=St.state.spotLightMatrix,ve.spotLightMap.value=St.state.spotLightMap,ve.pointShadowMatrix.value=St.state.pointShadowMatrix),_t.numLightProbeGrids=Qt(f.state.lightProbeGridArray),_t.currentProgram=Oe,_t.uniformsList=null,Oe}function Se(E,X,Et,_t,St){let ie=Yt.get(E),xe=ie.currentProgram.id+","+_t+","+St,se=ie.programVariants.get(xe);return se===void 0?(se=pe(E,X,Et),ie.programVariants.set(xe,se)):(ie.currentProgram=se,ie.uniformsList=null,ie.outputColorSpace=_t,ie.toneMapping=St),se}function we(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=ca.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function je(E,X){let Et=Yt.get(E);Et.outputColorSpace=X.outputColorSpace,Et.batching=X.batching,Et.batchingColor=X.batchingColor,Et.instancing=X.instancing,Et.instancingColor=X.instancingColor,Et.instancingMorph=X.instancingMorph,Et.skinning=X.skinning,Et.morphTargets=X.morphTargets,Et.morphNormals=X.morphNormals,Et.morphColors=X.morphColors,Et.morphTargetsCount=X.morphTargetsCount,Et.numClippingPlanes=X.numClippingPlanes,Et.numIntersection=X.numClipIntersection,Et.vertexAlphas=X.vertexAlphas,Et.vertexTangents=X.vertexTangents,Et.toneMapping=X.toneMapping}function nn(E,X,Et,_t,St){X.isScene!==!0&&(X=he),jt.resetTextureUnits();let ie=X.fog,xe=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial?X.environment:null,se=xt===null?C.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ze.workingColorSpace,ce=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial&&!_t.envMap||_t.isMeshPhongMaterial&&!_t.envMap,Me=L.get(_t.envMap||xe,ce),Ie=_t.vertexColors===!0&&!!Et.attributes.color&&Et.attributes.color.itemSize===4,Oe=!!Et.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),ve=!!Et.morphAttributes.position,Ve=!!Et.morphAttributes.normal,Tn=!!Et.morphAttributes.color,Ne=Ui;_t.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Ne=C.toneMapping);let cn=Et.morphAttributes.position||Et.morphAttributes.normal||Et.morphAttributes.color,An=cn!==void 0?cn.length:0,ye=Yt.get(_t),bn=f.state.lights;if(ae===!0&&(fe===!0||E!==G)){let un=E===G&&_t.id===j;Ct.setState(_t,E,un)}let Je=!1,$i=!1;_t.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==bn.state.version||St.isBatchedMesh&&ye.batching===!1||!St.isBatchedMesh&&ye.batching===!0||St.isBatchedMesh&&ye.batchingColor===!0&&St._colorsTexture===null||St.isBatchedMesh&&ye.batchingColor===!1&&St._colorsTexture!==null||St.isInstancedMesh&&ye.instancing===!1||!St.isInstancedMesh&&ye.instancing===!0||St.isSkinnedMesh&&ye.skinning===!1||!St.isSkinnedMesh&&ye.skinning===!0||St.isInstancedMesh&&ye.instancingColor===!0&&St.instanceColor===null||St.isInstancedMesh&&ye.instancingColor===!1&&St.instanceColor!==null||St.isInstancedMesh&&ye.instancingMorph===!0&&St.morphTexture===null||St.isInstancedMesh&&ye.instancingMorph===!1&&St.morphTexture!==null||ye.envMap!==Me||_t.fog===!0&&ye.fog!==ie||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Ct.numPlanes||ye.numIntersection!==Ct.numIntersection)||ye.vertexAlphas!==Ie||ye.vertexTangents!==Oe||ye.morphTargets!==ve||ye.morphNormals!==Ve||ye.morphColors!==Tn||ye.morphTargetsCount!==An||ye.numLightProbeGrids!==Qt(f.state.lightProbeGridArray)?Je=!0:(ye.outputColorSpace!==se||ye.toneMapping!==Ne)&&($i=!0):(Je=!0,ye.__version=_t.version);let Nn=ye.currentProgram;(Je===!0||$i===!0)&&(Nn=$i===!0?Se(_t,X,St,se,Ne):pe(_t,X,St),U&&_t.isNodeMaterial&&U.onUpdateProgram(_t,Nn,ye));let Qn=!1,Oi=!1,Ji=!1,Be=Nn.getUniforms(),Un=ye.uniforms;if(zt.useProgram(Nn.program)&&(Qn=!0,Oi=!0,Ji=!0),_t.id!==j&&(j=_t.id,Oi=!0),Qn||G!==E){zt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Be.setValue($,"projectionMatrix",E.projectionMatrix),Be.setValue($,"viewMatrix",E.matrixWorldInverse);let Pn=Be.map.cameraPosition;Pn!==void 0&&Pn.setValue($,te.setFromMatrixPosition(E.matrixWorld)),oe.logarithmicDepthBuffer&&Be.setValue($,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&Be.setValue($,"isOrthographic",E.isOrthographicCamera===!0),G!==E&&(G=E,Oi=!0,Ji=!0)}if(ye.needsLights&&(bn.state.sunShadowMap.length>0&&Be.setValue($,"sunShadowMap",bn.state.sunShadowMap,jt),bn.state.directionalShadowMap.length>0&&Be.setValue($,"directionalShadowMap",bn.state.directionalShadowMap,jt),bn.state.spotShadowMap.length>0&&Be.setValue($,"spotShadowMap",bn.state.spotShadowMap,jt),bn.state.pointShadowMap.length>0&&Be.setValue($,"pointShadowMap",bn.state.pointShadowMap,jt)),St.isSkinnedMesh){Be.setOptional($,St,"bindMatrix"),Be.setOptional($,St,"bindMatrixInverse");let un=St.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Be.setValue($,"boneTexture",un.boneTexture,jt))}St.isBatchedMesh&&(Be.setOptional($,St,"batchingTexture"),Be.setValue($,"batchingTexture",St._matricesTexture,jt),Be.setOptional($,St,"batchingIdTexture"),Be.setValue($,"batchingIdTexture",St._indirectTexture,jt),Be.setOptional($,St,"batchingColorTexture"),St._colorsTexture!==null&&Be.setValue($,"batchingColorTexture",St._colorsTexture,jt));let ui=Et.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&Lt.update(St,Et,Nn),(Oi||ye.receiveShadow!==St.receiveShadow)&&(ye.receiveShadow=St.receiveShadow,Be.setValue($,"receiveShadow",St.receiveShadow)),(_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial)&&_t.envMap===null&&X.environment!==null&&(Un.envMapIntensity.value=X.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=VM()),Oi){if(Be.setValue($,"toneMappingExposure",C.toneMappingExposure),ye.needsLights&&Ye(Un,Ji),ie&&_t.fog===!0&&Rt.refreshFogUniforms(Un,ie),Rt.refreshMaterialUniforms(Un,_t,J,Pt,f.state.transmissionRenderTarget[E.id]),ye.needsLights&&ye.numLightProbeGrids>0){let un=S,Pn=0;for(let oi of f.state.lightProbeGridArray)oi.texture!==null&&(un.textures[Pn]=oi.texture,un.min[Pn]=oi.boundingBox.min,un.max[Pn]=oi.boundingBox.max,un.resolution[Pn]=oi.resolution,Pn++);for(let oi in un)un[oi].length=Pn;Un.probesSH.value=un.textures,Un.probesMin.value=un.min,Un.probesMax.value=un.max,Un.probesResolution.value=un.resolution}ca.upload($,we(ye),Un,jt)}if(_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(ca.upload($,we(ye),Un,jt),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&Be.setValue($,"center",St.center),Be.setValue($,"modelViewMatrix",St.modelViewMatrix),Be.setValue($,"normalMatrix",St.normalMatrix),Be.setValue($,"modelMatrix",St.matrixWorld),_t.uniformsGroups!==void 0){let un=_t.uniformsGroups;for(let Pn=0,oi=un.length;Pn<oi;Pn++){let va=un[Pn];dt.update(va,Nn),dt.bind(va,Nn)}}return Nn}function Ye(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.sunLights.needsUpdate=X,E.sunLightShadows.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function an(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return xt},this.setRenderTargetTextures=function(E,X,Et){let _t=Yt.get(E);_t.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,_t.__autoAllocateDepthBuffer===!1&&(_t.__useRenderToTexture=!1),Yt.get(E.texture).__webglTexture=X,Yt.get(E.depthTexture).__webglTexture=_t.__autoAllocateDepthBuffer?void 0:Et,_t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,X){let Et=Yt.get(E);Et.__webglFramebuffer=X,Et.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,Et=0){xt=E,V=X,K=Et;let _t=null,St=!1,ie=!1;if(E){let se=Yt.get(E);if(se.__useDefaultFramebuffer!==void 0){zt.bindFramebuffer($.FRAMEBUFFER,se.__webglFramebuffer),P.copy(E.viewport),yt.copy(E.scissor),mt=E.scissorTest,zt.viewport(P),zt.scissor(yt),zt.setScissorTest(mt),j=-1;return}else if(se.__webglFramebuffer===void 0)jt.setupRenderTarget(E);else if(se.__hasExternalTextures)jt.rebindTextures(E,Yt.get(E.texture).__webglTexture,Yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ie=E.depthTexture;if(se.__boundDepthTexture!==Ie){if(Ie!==null&&Yt.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(E)}}let ce=E.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(ie=!0);let Me=Yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Me[X])?_t=Me[X][Et]:_t=Me[X],St=!0):E.samples>0&&jt.useMultisampledRTT(E)===!1?_t=Yt.get(E).__webglMultisampledFramebuffer:Array.isArray(Me)?_t=Me[Et]:_t=Me,P.copy(E.viewport),yt.copy(E.scissor),mt=E.scissorTest}else P.copy(Ht).multiplyScalar(J).floor(),yt.copy(Ft).multiplyScalar(J).floor(),mt=Xt;if(Et!==0&&(_t=O),zt.bindFramebuffer($.FRAMEBUFFER,_t)&&zt.drawBuffers(E,_t),zt.viewport(P),zt.scissor(yt),zt.setScissorTest(mt),St){let se=Yt.get(E.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+X,se.__webglTexture,Et)}else if(ie){let se=X;for(let ce=0;ce<E.textures.length;ce++){let Me=Yt.get(E.textures[ce]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+ce,Me.__webglTexture,Et,se)}}else if(E!==null&&Et!==0){let se=Yt.get(E.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,se.__webglTexture,Et)}j=-1};function Yn(E){let X=Yt.get(E);return(X.__readFormat!==E.format||X.__readType!==E.type)&&(X.__readFormat=E.format,X.__readType=E.type,X.__formatReadable=oe.textureFormatReadable(E.format),X.__typeReadable=oe.textureTypeReadable(E.type)),X}this.readRenderTargetPixels=function(E,X,Et,_t,St,ie,xe,se=0){if(!(E&&E.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ce=Yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(ce=ce[xe],Array.isArray(ce)&&(ce=ce[0])),ce){zt.bindFramebuffer($.FRAMEBUFFER,ce);try{let Me=E.textures[se],Ie=Me.format,Oe=Me.type;E.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+se);let ve=Yn(Me);if(ve.__formatReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-_t&&Et>=0&&Et<=E.height-St&&$.readPixels(X,Et,_t,St,F.convert(Ie),F.convert(Oe),ie)}finally{let Me=xt!==null?Yt.get(xt).__webglFramebuffer:null;zt.bindFramebuffer($.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(E,X,Et,_t,St,ie,xe,se=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ce=Yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(ce=ce[xe],Array.isArray(ce)&&(ce=ce[0])),ce)if(X>=0&&X<=E.width-_t&&Et>=0&&Et<=E.height-St){zt.bindFramebuffer($.FRAMEBUFFER,ce);let Me=E.textures[se],Ie=Me.format,Oe=Me.type;E.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+se);let ve=Yn(Me);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Ve),$.bufferData($.PIXEL_PACK_BUFFER,ie.byteLength,$.STREAM_READ),$.readPixels(X,Et,_t,St,F.convert(Ie),F.convert(Oe),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Tn=xt!==null?Yt.get(xt).__webglFramebuffer:null;zt.bindFramebuffer($.FRAMEBUFFER,Tn);let Ne=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await $p($,Ne,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Ve),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,ie),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Ve),$.deleteSync(Ne),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,X=null,Et=0){let _t=Math.pow(2,-Et),St=Math.floor(E.image.width*_t),ie=Math.floor(E.image.height*_t),xe=X!==null?X.x:0,se=X!==null?X.y:0;jt.setTexture2D(E,0),$.copyTexSubImage2D($.TEXTURE_2D,Et,0,0,xe,se,St,ie),zt.unbindTexture()},this.copyTextureToTexture=function(E,X,Et=null,_t=null,St=0,ie=0){let xe,se,ce,Me,Ie,Oe,ve,Ve,Tn,Ne=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(Et!==null)xe=Et.max.x-Et.min.x,se=Et.max.y-Et.min.y,ce=Et.isBox3?Et.max.z-Et.min.z:1,Me=Et.min.x,Ie=Et.min.y,Oe=Et.isBox3?Et.min.z:0;else{let Be=Math.pow(2,-St);xe=Math.floor(Ne.width*Be),se=Math.floor(Ne.height*Be),E.isDataArrayTexture?ce=Ne.depth:E.isData3DTexture?ce=Math.floor(Ne.depth*Be):ce=1,Me=0,Ie=0,Oe=0}_t!==null?(ve=_t.x,Ve=_t.y,Tn=_t.z):(ve=0,Ve=0,Tn=0);let cn=F.convert(X.format),An=F.convert(X.type),ye;X.isData3DTexture?(jt.setTexture3D(X,0),ye=$.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(jt.setTexture2DArray(X,0),ye=$.TEXTURE_2D_ARRAY):(jt.setTexture2D(X,0),ye=$.TEXTURE_2D),zt.activeTexture($.TEXTURE0),zt.pixelStorei($.UNPACK_FLIP_Y_WEBGL,X.flipY),zt.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),zt.pixelStorei($.UNPACK_ALIGNMENT,X.unpackAlignment);let bn=zt.getParameter($.UNPACK_ROW_LENGTH),Je=zt.getParameter($.UNPACK_IMAGE_HEIGHT),$i=zt.getParameter($.UNPACK_SKIP_PIXELS),Nn=zt.getParameter($.UNPACK_SKIP_ROWS),Qn=zt.getParameter($.UNPACK_SKIP_IMAGES);zt.pixelStorei($.UNPACK_ROW_LENGTH,Ne.width),zt.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ne.height),zt.pixelStorei($.UNPACK_SKIP_PIXELS,Me),zt.pixelStorei($.UNPACK_SKIP_ROWS,Ie),zt.pixelStorei($.UNPACK_SKIP_IMAGES,Oe);let Oi=E.isDataArrayTexture||E.isData3DTexture,Ji=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){let Be=Yt.get(E),Un=Yt.get(X),ui=Yt.get(Be.__renderTarget),un=Yt.get(Un.__renderTarget);zt.bindFramebuffer($.READ_FRAMEBUFFER,ui.__webglFramebuffer),zt.bindFramebuffer($.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let Pn=0;Pn<ce;Pn++)Oi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Yt.get(E).__webglTexture,St,Oe+Pn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Yt.get(X).__webglTexture,ie,Tn+Pn)),$.blitFramebuffer(Me,Ie,Me+xe,Ie+se,ve,Ve,ve+xe,Ve+se,$.DEPTH_BUFFER_BIT,$.NEAREST);zt.bindFramebuffer($.READ_FRAMEBUFFER,null),zt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(St!==0||E.isRenderTargetTexture||Yt.has(E)){let Be=Yt.get(E),Un=Yt.get(X);zt.bindFramebuffer($.READ_FRAMEBUFFER,R),zt.bindFramebuffer($.DRAW_FRAMEBUFFER,z);for(let ui=0;ui<ce;ui++)Oi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Be.__webglTexture,St,Oe+ui):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Be.__webglTexture,St),Ji?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Un.__webglTexture,ie,Tn+ui):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Un.__webglTexture,ie),St!==0?$.blitFramebuffer(Me,Ie,Me+xe,Ie+se,ve,Ve,ve+xe,Ve+se,$.COLOR_BUFFER_BIT,$.NEAREST):Ji?$.copyTexSubImage3D(ye,ie,ve,Ve,Tn+ui,Me,Ie,xe,se):$.copyTexSubImage2D(ye,ie,ve,Ve,Me,Ie,xe,se);zt.bindFramebuffer($.READ_FRAMEBUFFER,null),zt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Ji?E.isDataTexture||E.isData3DTexture?$.texSubImage3D(ye,ie,ve,Ve,Tn,xe,se,ce,cn,An,Ne.data):X.isCompressedArrayTexture?$.compressedTexSubImage3D(ye,ie,ve,Ve,Tn,xe,se,ce,cn,Ne.data):$.texSubImage3D(ye,ie,ve,Ve,Tn,xe,se,ce,cn,An,Ne):E.isDataTexture?$.texSubImage2D($.TEXTURE_2D,ie,ve,Ve,xe,se,cn,An,Ne.data):E.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,ie,ve,Ve,Ne.width,Ne.height,cn,Ne.data):$.texSubImage2D($.TEXTURE_2D,ie,ve,Ve,xe,se,cn,An,Ne);zt.pixelStorei($.UNPACK_ROW_LENGTH,bn),zt.pixelStorei($.UNPACK_IMAGE_HEIGHT,Je),zt.pixelStorei($.UNPACK_SKIP_PIXELS,$i),zt.pixelStorei($.UNPACK_SKIP_ROWS,Nn),zt.pixelStorei($.UNPACK_SKIP_IMAGES,Qn),ie===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&$.generateMipmap(ye),zt.unbindTexture()},this.initRenderTarget=function(E){Yt.get(E).__webglFramebuffer===void 0&&jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?jt.setTextureCube(E,0):E.isData3DTexture?jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?jt.setTexture2DArray(E,0):jt.setTexture2D(E,0),zt.unbindTexture()},this.resetState=function(){V=0,K=0,xt=null,zt.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ze._getUnpackColorSpace()}};var z0={type:"change"},zf={type:"start"},H0={type:"end"},_u=new Bs,k0=new Mi,WM=Math.cos(70*wn.DEG2RAD),Xn=new Y,pi=2*Math.PI,rn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bf=1e-6,Mu=class extends Mo{constructor(t,e=null){super(t,e),this.state=rn.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gs.ROTATE,MIDDLE:Gs.DOLLY,RIGHT:Gs.PAN},this.touches={ONE:Vs.ROTATE,TWO:Vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new Rn,this._lastTargetPosition=new Y,this._quat=new Rn().setFromUnitVectors(t.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ia,this._sphericalDelta=new ia,this._scale=1,this._panOffset=new Y,this._rotateStart=new ee,this._rotateEnd=new ee,this._rotateDelta=new ee,this._panStart=new ee,this._panEnd=new ee,this._panDelta=new ee,this._dollyStart=new ee,this._dollyEnd=new ee,this._dollyDelta=new ee,this._dollyDirection=new Y,this._mouse=new ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=YM.bind(this),this._onPointerDown=XM.bind(this),this._onPointerUp=qM.bind(this),this._onContextMenu=t2.bind(this),this._onMouseWheel=$M.bind(this),this._onKeyDown=JM.bind(this),this._onTouchStart=jM.bind(this),this._onTouchMove=QM.bind(this),this._onMouseDown=KM.bind(this),this._onMouseMove=ZM.bind(this),this._interceptControlDown=e2.bind(this),this._interceptControlUp=n2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=rn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(z0),this.update(),this.state=rn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Xn.copy(e).sub(this.target),Xn.applyQuaternion(this._quat),this._spherical.setFromVector3(Xn),this.autoRotate&&this.state===rn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=pi:n>Math.PI&&(n-=pi),s<-Math.PI?s+=pi:s>Math.PI&&(s-=pi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Xn.setFromSpherical(this._spherical),Xn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Xn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new Y(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new Y(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(_u.origin.copy(this.object.position),_u.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_u.direction))<WM?this.object.lookAt(this.target):(k0.setFromNormalAndCoplanarPoint(this.object.up,this.target),_u.intersectPlane(k0,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Bf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bf||this._lastTargetPosition.distanceToSquared(this.target)>Bf?(this.dispatchEvent(z0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pi/60*this.autoRotateSpeed*t:pi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xn.setFromMatrixColumn(e,0),Xn.multiplyScalar(-t),this._panOffset.add(Xn)}_panUp(t,e){this.screenSpacePanning===!0?Xn.setFromMatrixColumn(e,1):(Xn.setFromMatrixColumn(e,0),Xn.crossVectors(this.object.up,Xn)),Xn.multiplyScalar(t),this._panOffset.add(Xn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xn.copy(s).sub(this.target);let r=Xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ee,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function XM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function YM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function qM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(H0),this.state=rn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function KM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=rn.DOLLY;break;case Gs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=rn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=rn.ROTATE}break;case Gs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=rn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=rn.PAN}break;default:this.state=rn.NONE}this.state!==rn.NONE&&this.dispatchEvent(zf)}function ZM(i){switch(this.state){case rn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case rn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case rn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function $M(i){this.enabled===!1||this.enableZoom===!1||this.state!==rn.NONE||(i.preventDefault(),this.dispatchEvent(zf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(H0))}function JM(i){this.enabled!==!1&&this._handleKeyDown(i)}function jM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Vs.ROTATE:if(this.enableRotate===!1){this.state=rn.NONE;break}this._handleTouchStartRotate(i),this.state=rn.TOUCH_ROTATE;break;case Vs.PAN:if(this.enablePan===!1){this.state=rn.NONE;break}this._handleTouchStartPan(i),this.state=rn.TOUCH_PAN;break;default:this.state=rn.NONE}break;case 2:switch(this.touches.TWO){case Vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=rn.TOUCH_DOLLY_PAN;break;case Vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=rn.TOUCH_DOLLY_ROTATE;break;default:this.state=rn.NONE}break;default:this.state=rn.NONE}this.state!==rn.NONE&&this.dispatchEvent(zf)}function QM(i){switch(this._trackPointer(i),this.state){case rn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case rn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case rn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case rn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=rn.NONE}}function t2(i){this.enabled!==!1&&i.preventDefault()}function e2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function n2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Fm=Ld(V0(),1);var jn=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;var mi={transparent:!0,depthWrite:!1,blending:vn,blendSrcAlpha:So,blendDstAlpha:So},Fo=`
  // \u8584\u9727\u7684 Mie \u524D\u5411\u6563\u5C04\uFF08Henyey-Greenstein\uFF0Cg = 0.64\uFF09\uFF1Ac \u662F\u5149\u8D70\u7684\u65B9\u5411\u548C\u300C\u5F80\u93E1\u982D\u300D\u65B9\u5411\u7684\u593E\u89D2\u9918\u5F26\uFF0C\u5149\u671D\u4F60\u4F86\u6700\u4EAE\u3001\u80CC\u8457\u4F60\u6700\u6697
  float hazePhase(float c) { return clamp(0.46 + 0.44 * 0.5904 / pow(max(0.08, 1.4096 - 1.28 * c), 1.5), 0.55, 2.95); }
  // \u76F4\u8996\u5149\u675F\u7684\u8EF8\u6642\u5713\u9310\u5074\u9762\u6703\u584C\u6210\u7A7A\u5FC3\u74B0\uFF1A\u6DE1\u6389\uFF0C\u4EA4\u7D66\u71C8\u53E3\u7729\u5149
  float axialFade(float c) { return 1.0 - smoothstep(0.84, 0.988, abs(c)); }
  // \u96D9\u5C64\u96FB\u5149\u8272\u5F69\uFF1A\u5916\u5C64\u7DAD\u6301\u6975\u9AD8\u98FD\u548C\u96FB\u5149\u7D14\u8272\uFF0C\u53EA\u6709\u6700\u7A84\u6838\u5FC3\u63A8\u5411\u71BE\u4EAE\uFF0C\u907F\u514D\u591A\u675F\u4EA4\u932F\u767C\u767D\u6D17\u6DE1
  vec3 beamColor(vec3 col, float core, float hdrGain) {
    float hot = pow(clamp(core, 0.0, 1.0), 4.5);
    vec3 vivid = pow(max(col, vec3(0.0)), vec3(1.12)) * 1.32;
    vec3 c = mix(vivid, mix(col * 1.55, vec3(1.08), 0.38), hot * 0.58);
    return mix(c / (1.0 + 0.32 * max(c.r, max(c.g, c.b))) * 1.38, c * 1.24, hdrGain);
  }
`;function W0(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new Zt("#02b4f5")},uC2:{value:new Zt("#f8fafc")},uC3:{value:new Zt("#02b4f5")},uPal:{value:Array.from({length:8},()=>new Zt("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStageCol:{value:new Zt("#02b4f5")},uWarmHeat:{value:0},uBeamSweep:{value:0},uStrobeK:{value:0},uBlackout:{value:0},uHdr:{value:0},uStand:{value:1},uHouse:{value:0},uSkipA:{value:[1e9,1e9,1e9]},uSkipB:{value:[1e9,1e9,1e9]}}}function X0(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function Y0(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function i2(){let i=new pn;return i.setAttribute("position",new Xe([-1,-1,0,3,-1,0,-1,3,0],3)),i.setAttribute("uv",new Xe([0,0,2,0,0,2],2)),i}var Oo=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,s2=`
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
`,r2=`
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
`,a2=`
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
`,o2=`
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
`,l2=`
  uniform sampler2D tScene;
  uniform sampler2D tBloom;
  uniform sampler2D tStreak;
  uniform float uBloomStrength, uStreakStrength, uExposure, uVignette, uShow;
  varying vec2 vUv;

  // \u8FD1\u4F3C ACES Filmic\uFF0C\u4F46\u5728\u6975\u9AD8\u4EAE\u5EA6\u85CD\uFF0F\u9752\uFF0F\u7D05\u4E0A\u7A0D\u5FAE\u4FDD\u7559\u5F69\u5EA6\uFF08\u907F\u514D\u5168\u8B8A\u6B7B\u767D\uFF09
  vec3 filmic(vec3 x) {
    x *= uExposure;
    // \u8F15\u5FAE\u8272\u76F8\u4FDD\u8B77\uFF1A\u628A\u6975\u4EAE\u901A\u9053\u505A\u67D4\u548C\u6EFE\u964D
    vec3 a = x * (2.51 * x + 0.03);
    vec3 b = x * (2.43 * x + 0.59) + 0.14;
    vec3 mapped = clamp(a / b, 0.0, 1.0);
    // \u5728\u4E2D\u9593\u8ABF\u4EE5\u4E0A\u88DC\u56DE\u4E00\u9EDE\u98FD\u548C\u5EA6\uFF0C\u8B93\u6F14\u5531\u6703\u85CD\uFF0F\u7D05\uFF0F\u91D1\u5149\u67F1\u66F4\u6709\u96FB\u5149\u611F
    float l = dot(mapped, vec3(0.2126, 0.7152, 0.0722));
    return clamp(mix(vec3(l), mapped, 1.0 + 0.14 * uShow), 0.0, 1.0);
  }

  void main() {
    vec4 sc = texture2D(tScene, vUv);
    vec3 bloom = texture2D(tBloom, vUv).rgb * uBloomStrength;
    vec3 streak = texture2D(tStreak, vUv).rgb * uStreakStrength;
    vec3 glow = bloom + streak;

    // \u8F15\u5FAE\u96FB\u5F71\u6697\u89D2\uFF08\u53EA\u5728\u958B\u6F14\u6642\u958B\u555F\uFF0C\u805A\u7126\u4E2D\u592E\u821E\u53F0\u8207\u5149\u675F\uFF09
    vec2 q = vUv * 2.0 - 1.0;
    float vig = 1.0 - dot(q * vec2(0.85, 0.95), q * vec2(0.85, 0.95)) * uVignette * uShow;

    if (sc.a < 0.02) {
      // YouTube \u6316\u6D1E\u5340\uFF1A\u4FDD\u7559 alpha = 0 \u8B93\u5E95\u5C64\u5F71\u7247\u5B8C\u6574\u986F\u793A\uFF0C\u540C\u6642\u4EE5 premultiplied additive \u8B93\u908A\u7DE3\u5149\u6688\u67D4\u548C\u6EA2\u904E\u87A2\u5E55\u908A\u6846
      vec3 spill = filmic(glow * 0.42);
      gl_FragColor = vec4(spill, 1.0);
      #include <colorspace_fragment>
      gl_FragColor = vec4(gl_FragColor.rgb * 0.55, 0.0);
      return;
    }

    vec3 hdr = (sc.rgb + glow) * vig;
    vec3 col = filmic(hdr);
    gl_FragColor = vec4(col, sc.a);
    #include <colorspace_fragment>
  }
`;function q0(i,{mobile:t=!1}={}){let e=i.getContext(),n=!!i.capabilities.isWebGL2,s=!1;try{let U=e.getExtension("WEBGL_debug_renderer_info"),O=String(U?e.getParameter(U.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)||"");s=/swiftshader|llvmpipe|software|mesa offscreen/i.test(O)}catch{}let r=n&&!!(e.getExtension("EXT_color_buffer_half_float")||e.getExtension("EXT_color_buffer_float")),a=!s&&r,o=r?Ai:ri,l=new fr(-1,1,1,-1,0,1),c=new or,u=i2(),p=new Ae({uniforms:{tSrc:{value:null},uTexel:{value:new ee},uThreshold:{value:.88},uKnee:{value:.36}},vertexShader:Oo,fragmentShader:s2,depthTest:!1,depthWrite:!1}),h=new Ae({uniforms:{tSrc:{value:null},uTexel:{value:new ee}},vertexShader:Oo,fragmentShader:r2,depthTest:!1,depthWrite:!1}),d=new Ae({uniforms:{tSrc:{value:null},tPrev:{value:null},uTexel:{value:new ee},uWeight:{value:.85}},vertexShader:Oo,fragmentShader:a2,depthTest:!1,depthWrite:!1}),m=new Ae({uniforms:{tSrc:{value:null},uTexel:{value:new ee},uPass:{value:0}},vertexShader:Oo,fragmentShader:o2,depthTest:!1,depthWrite:!1}),y=new Ae({uniforms:{tScene:{value:null},tBloom:{value:null},tStreak:{value:null},uBloomStrength:{value:.58},uStreakStrength:{value:.32},uExposure:{value:1.12},uVignette:{value:.14},uShow:{value:1}},vertexShader:Oo,fragmentShader:l2,depthTest:!1,depthWrite:!1}),x=new ue(u,y);x.frustumCulled=!1,c.add(x);let g=null,w=[],b=[],S=null,T=null,f=0,v=0;function _(U,O,R={}){return new $n(Math.max(1,U),Math.max(1,O),{type:o,minFilter:Ln,magFilter:Ln,wrapS:bi,wrapT:bi,depthBuffer:!!R.depth,stencilBuffer:!1,samples:R.samples||0})}function D(U,O){if(!a||(U=Math.max(2,Math.floor(U)),O=Math.max(2,Math.floor(O)),U===f&&O===v&&g))return;C(),f=U,v=O,g=_(U,O,{depth:!0,samples:t?0:2}),w=[],b=[];let R=Math.max(2,U>>1),z=Math.max(2,O>>1);for(let xt=0;xt<4;xt++)w.push(_(R,z)),xt<3&&b.push(_(R,z)),R=Math.max(2,R>>1),z=Math.max(2,z>>1);let V=Math.max(2,U>>2),K=Math.max(2,O>>2);S=_(V,K),T=_(V,K)}function C(){g&&(g.dispose(),g=null),w.forEach(U=>U.dispose()),w=[],b.forEach(U=>U.dispose()),b=[],S&&(S.dispose(),S=null),T&&(T.dispose(),T=null)}function N(U,O,{tier:R=2,showK:z=1,energy:V=.5,thermal:K=0,strobe:xt=0}={}){if(!a||R<=0||z<.04)return i.render(U,O),!1;let j=i.getDrawingBufferSize(new ee);if(D(j.x,j.y),!g)return i.render(U,O),!1;let G=i.toneMapping,P=i.autoClear;i.toneMapping=Ui,i.autoClear=!0,i.setRenderTarget(g),i.render(U,O),x.material=p,p.uniforms.tSrc.value=g.texture,p.uniforms.uTexel.value.set(1/f,1/v),p.uniforms.uThreshold.value=.88-.08*Math.min(1,K+xt*.5),i.setRenderTarget(w[0]),i.render(c,l);let yt=R>=2?4:3;x.material=h;for(let lt=1;lt<yt;lt++){let Pt=w[lt-1];h.uniforms.tSrc.value=Pt.texture,h.uniforms.uTexel.value.set(1/Pt.width,1/Pt.height),i.setRenderTarget(w[lt]),i.render(c,l)}x.material=d;let mt=w[yt-1];for(let lt=yt-2;lt>=0;lt--)d.uniforms.tSrc.value=mt.texture,d.uniforms.tPrev.value=w[lt].texture,d.uniforms.uTexel.value.set(1/mt.width,1/mt.height),d.uniforms.uWeight.value=lt===0?.92:.82,i.setRenderTarget(b[lt]),i.render(c,l),mt=b[lt];let nt=b[0].texture,ot=0;return R>=2&&(x.material=m,m.uniforms.tSrc.value=w[1].texture,m.uniforms.uTexel.value.set(1/w[1].width,1/w[1].height),m.uniforms.uPass.value=0,i.setRenderTarget(S),i.render(c,l),m.uniforms.tSrc.value=S.texture,m.uniforms.uTexel.value.set(1/S.width,1/S.height),m.uniforms.uPass.value=1,i.setRenderTarget(T),i.render(c,l),nt=T.texture,ot=(.14+V*.09+K*.14+xt*.16)*z),x.material=y,y.uniforms.tScene.value=g.texture,y.uniforms.tBloom.value=b[0].texture,y.uniforms.tStreak.value=nt,y.uniforms.uBloomStrength.value=(.26+V*.12+K*.1+xt*.1)*z,y.uniforms.uStreakStrength.value=ot,y.uniforms.uShow.value=z,i.setRenderTarget(null),i.render(c,l),i.toneMapping=G,i.autoClear=P,!0}return{supported:a,render:N,resize(U,O){f&&(U!==f||O!==v)&&D(U,O)},dispose(){C(),u.dispose(),p.dispose(),h.dispose(),d.dispose(),m.dispose(),y.dispose()}}}function K0(i){return new Ae({uniforms:{...i,uMono:{value:0},uBarMode:{value:0},uBarAccent:{value:new Zt("#eef6ff")},uBarHalfW:{value:18}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying float vX;
      uniform vec3 uC1, uC2, uC3, uStageCol, uBarAccent;
      uniform float uTime, uSwing, uHit, uRaise, uMono, uBarMode, uBarHalfW, uStrobeK, uWarmHeat, uHouse, uBlackout, uHdr;
      vec3 hue(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
      void main() {
        float seg = floor(vX / .5), f = fract(vX / .5);
        float gap = smoothstep(.0, .09, f) * smoothstep(1.0, .91, f);
        float nx = clamp(abs(vX) / max(uBarHalfW, 1.0), 0.0, 1.0);
        vec3 c; float lvl;
        if (uHouse > 0.85 || uBarMode < 0.5) {
          // 0. \u7D93\u5178\u6D41\u52D5\u624B\u71C8\u8272\u5E36\uFF08\u5F85\u6A5F\uFF0F\u6292\u60C5\uFF09
          float ph = fract(seg * .035 - uTime * .22);
          vec3 pen = ph < .3333 ? mix(uC1, uC2, ph * 3.0) : ph < .6667 ? mix(uC2, uC3, ph * 3.0 - 1.0) : mix(uC3, uC1, ph * 3.0 - 2.0);
          c = mix(pen, hue(fract(seg * .025 - uTime * .1)), uMono);
          float chase = .55 + .45 * pow(.5 + .5 * sin(seg * .55 - uTime * 3.2), 6.0);
          lvl = chase * (.45 + uHit * .55 + uRaise * .3) * (1.0 - uBlackout * .96);
        } else if (uBarMode > 3.5) {
          // 4. \u786C\u9ED1\u5834\u62DB\u724C\u7D30\u7D05\u6C34\u5E73\u50CF\u7D20\u7DDA\uFF08That Band 0:42\uFF09\uFF1A\u5168\u5834\u6F06\u9ED1\u53EA\u7559\u5E7E\u6BB5\u4F4E\u8ABF\u8D64\u7D05\u9918\u706B
          float sparseSeg = step(0.55, fract(sin(seg * 12.9898) * 43758.5453));
          float pulse = 0.72 + 0.28 * sin(uTime * 2.4 + seg * 0.7);
          c = mix(uStageCol, vec3(1.0, 0.08, 0.12), 0.65);
          lvl = sparseSeg * pulse * 0.68;
        } else if (uBarMode < 1.5) {
          // 1. \u7D05\u767D\uFF0F\u4E3B\u526F\u8272\u4EA4\u932F\u50CF\u7D20\u8FFD\u9010\uFF08That Band 0:22 \u821E\u53F0\u524D\u7DE3\u689D\u71C8\uFF09
          float beatStep = floor(uSwing * 2.0);
          float alt = mod(seg + beatStep, 2.0);
          float activeCell = step(0.35, fract((seg * 0.22 - uSwing * 0.55)));
          c = mix(uStageCol * 1.2, uBarAccent * 1.15, alt);
          lvl = (0.28 + 0.95 * activeCell) * (0.65 + uHit * 0.55);
        } else if (uBarMode < 2.5) {
          // 2. grandMA3 Wings=2 \u4E2D\u5FC3\u5C0D\u7A31\u5916\u64F4\u50CF\u7D20\u6CE2\uFF08\u5F9E Ado \u7C60\u5B50\u6B63\u524D\u65B9\u5F80\u5169\u7FFC\u5954\u6D41\uFF09
          float ph = fract(uSwing * 0.5 - nx * 2.4);
          float wave = ph < 0.34 ? sin((ph / 0.34) * 3.14159265) : 0.0;
          c = mix(uStageCol * 1.25, uBarAccent * 1.25, wave * 0.72);
          lvl = 0.26 + wave * 1.15 + uHit * 0.38;
        } else {
          // 3. GLP JDC1 \u6DF7\u5408\u767D\u71B1\u983B\u9583\u689D\uFF0B\u9AD8\u98FD\u548C RGB \u5E95\u677F
          float ph = fract(uSwing * 1.0 - nx * 3.0);
          float pulse = ph < 0.4 ? 1.0 : 0.28;
          c = mix(uStageCol * 1.25, vec3(1.18, 1.2, 1.25), clamp(uStrobeK * 0.92 + uWarmHeat * 0.25 + pulse * 0.35, 0.0, 1.0));
          lvl = (0.55 + pulse * 0.75 + uStrobeK * 1.35 + uHit * 0.45);
        }
        c = mix(c, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.35 * (1.0 - step(3.5, uBarMode)));
        float gain = mix(min(1.0, lvl), min(2.4, lvl * 1.35), uHdr);
        gl_FragColor = vec4(c * gap * gain, 1.0);
        #include <colorspace_fragment>
      }`})}function Z0(i,t,e){return new Ae({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:vn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}var Ys=Ld(J0(),1),j0={flow:0,crowd:1,chart:2,lyric:3,vj:4},c2=["flow","crowd","chart","lyric","vj"],Q0={cut:0,glitch:1,flash:2,wipe:3,fade:4},u2=[0,280,420,480,700],h2={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},wu=16,gr='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',f2=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Bo=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function em({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:a}){let o=[],l=new lr(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new sn(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:wu},()=>new sn(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},u=tm(.6,!0,l),p=tm(5,!1,l),h=m2(et=>{c.uPopTex.value=et}),d=g2(et=>{c.uYouTex.value=et}),m=!1,y=!1;function x(){m||(m=!0,c.uIcons.value=v2())}function g(et,bt,it){let Ut=it.w/it.h,ht=Ut<1?u:p,at=new Ae({uniforms:{...e,...c,uLyTex:ht.u.tex,uLyG:ht.u.g,uLyN:ht.u.n,uLyS:ht.u.s,uLyT:ht.u.t,uFrame:{value:new sn(0,0,1,1)},uGAsp:{value:Ut},uAsp:{value:Ut},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:bt==="side"||bt==="wall"?1:0},uDots:{value:bt==="side"?0:1},uSeed:{value:o.length*1.7}},vertexShader:y2,fragmentShader:_2});et.material=at,et.layers.set(2);let At={mesh:et,mat:at,role:bt,typo:ht,side:it.side||(it.x>.5?"R":"L"),w:it.w,h:it.h,x:it.x,y:it.y,group:it.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return o.push(At),at}function w(){let et=new Map;for(let it of o)it.group&&(et.has(it.group)||et.set(it.group,[]),et.get(it.group).push(it));for(let it of et.values()){let Ut=Math.min(...it.map(vt=>vt.x-vt.w/2)),ht=Math.max(...it.map(vt=>vt.x+vt.w/2)),at=Math.min(...it.map(vt=>vt.y-vt.h/2)),At=Math.max(...it.map(vt=>vt.y+vt.h/2));for(let vt of it)vt.mat.uniforms.uFrame.value.set((vt.x-vt.w/2-Ut)/(ht-Ut),(vt.y-vt.h/2-at)/(At-at),vt.w/(ht-Ut),vt.h/(At-at)),vt.mat.uniforms.uGAsp.value=(ht-Ut)/(At-at)}for(let it of o)it.mat.uniforms.uMirror.value=!it.group&&it.x>.5?1:0,it.delay=it.role==="side"?0:Math.min(260,Math.abs(it.x)*5);let bt=o.find(it=>it.role==="side");c.uCrowdAsp.value=ot.aspect=bt?bt.w/bt.h:.6,ot.updateProjectionMatrix()}let b=null,S=[],T=null,f={},v="",_="";function D(et){if(!et||!et.lines){b=null,S=[],T=null,ut=null;return}T={lines:et.lines,beat:et.beat||null,climax:et.climax!=null?+et.climax:null,ballad:!!et.ballad},b=Ys.default.plan(T,{dur:et.dur}),S=Ys.default.notes(T,b.dur);let bt=T.beat?60/T.beat[0]:0;c.uSpan.value=bt?Math.min(3.2,Math.max(1.6,4*bt)):2.5,ut=null}function C(et){et=et||{},et.cues&&(f=et.cues),et.youTitle!=null&&(v=et.youTitle,y=!0),et.you!=null&&(_=et.you,y=!0),c.uYouAsp.value=d.asp,xt=""}let N="",U=0,O=4,R="",z=null,V=!1,K=!1,xt="",j=!1,G="",P=-1e9;function yt(){if(!z||!V&&!K)return;let et=!1,bt=!1;for(let it=0;it<o.length;it++){let Ut=o[it];(Ut.cur.m==="lyric"||Ut.trDur&&Ut.from.m==="lyric")&&(Ut.typo===u?et=!0:bt=!0)}V&&et&&(u.draw(z.text,z.sub,z.style),V=!1),K&&bt&&(p.draw(z.text,z.sub,z.style),K=!1)}function mt(et){if(et&&et.line){let bt=(et.idx!=null?et.idx:"")+"|"+et.line+"|"+(et.sub||"");if(bt!==N){N=bt,R=et.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let it=T&&et.idx!=null&&T.lines[et.idx];U=it?it.t:0,O=it?Math.max(.8,Ys.default.lineEnd(T,et.idx,b?b.dur:1e9)-it.t):4;let Ut=T&&(T.ballad||Ys.default.kindOf(it)==="listen"),ht=n||Ut?3:Math.floor(Bo((et.idx||0)*13+5)*3);z={text:R,sub:et.sub||"",style:ht},V=!0,K=!0,yt()}}j=!!(et&&et.pop),j&&nt(et.pop,et.popLabel||"",1)}function nt(et,bt,it){let Ut=et+"|"+bt+"|"+it;Ut!==xt&&(xt=Ut,G=et,h.draw(et,bt),c.uPopDim.value=it,it>=1&&(P=performance.now()))}let ot=new Hn(60,.6,.5,900);ot.layers.set(0),ot.layers.enable(3);let lt=null,Pt=0,J=0,Vt=0,ne=-1e9,Ht=0,Ft=0,Xt=16.7,Dt="",Jt=0,ae=8,fe=0,Wt=!1,te=!1,re=new Y,he=new Y,de=new Y,be=new Y,$=new Y,_e=a&&a.cage?new Y(a.cage.x,a.cage.y,a.cage.z):new Y(0,5,(a?a.front:-20)-8),ge=null,oe=null;function zt(){return oe||(oe=new Di(new Si({map:x2(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:vn})),oe.layers.set(3),oe.visible=!!ge,oe.scale.set(2.2,2.2,1),ge&&oe.position.copy(be),t.add(oe),oe)}function It(et){ge=et||null,et&&be.set(et.x,et.y+1.25,et.z),oe&&(oe.visible=!!et,et&&oe.position.copy(be))}let Yt=r.length?Array.from({length:6},(et,bt)=>r[Math.floor(Bo(bt*97+11)*r.length)]):[];function jt(et,bt,it){let Ut=a,ht=(Ut.front+Ut.back)/2,at=Ut.back-Ut.front,At=Ut.width,vt=ct=>f2(Math.min(1,Math.max(0,ct))),Q=60;if(et==="cageLow"){let ct=fe>.5?1:-1,kt=vt(bt/Math.max(3.5,it));re.set(_e.x+ct*(3.2-kt*1.4),_e.y+(a.drum?.5:-.6)+kt*.4,_e.z+6.5-kt*1.2),he.set(_e.x,_e.y+1.65,_e.z),Q=40-6*kt}else if(et==="cageOrbit"){let ct=fe>.5?1:-1,kt=ct*(.42+bt*.09),Kt=7.4;re.set(_e.x+Math.sin(kt)*Kt,_e.y+1.4+Math.sin(bt*.25)*.35,_e.z+Math.cos(kt)*Kt),he.set(_e.x,_e.y+1.55,_e.z),Q=38}else if(et==="bandLow"){let ct=fe>.5?1:-1,kt=vt(bt/Math.max(4,it));re.set(ct*(8.5-kt*5),Ut.top+1.35,Ut.front-.6),he.set(-ct*3.5,Ut.top+1.9,_e.z+2.5),Q=44}else if(et==="crane"){let ct=vt(bt/3.5);re.set(Math.sin(bt*.12)*4,Ut.top+3+(Ut.truss+6-Ut.top-3)*ct,Ut.front-1-4*ct),he.set(0,0,Ut.front+at*(.35+.15*ct)),Q=72-8*ct}else if(et==="low"){let ct=fe>.5?1:-1;re.set(ct*(5+bt*.4),1.25,Ut.front+1.2),he.set(-ct*(2+bt*.6),2.4,Ut.front+Math.min(28,at*.4)),Q=74}else if(et==="push"&&Yt.length){let ct=Yt[Math.floor(fe*Yt.length)],kt=vt(bt/Math.max(4,it));re.set(ct.x*.15,Ut.top+2.6+kt*.5,Ut.front+.5+3*kt),he.set(ct.x,ct.y+1.2,ct.z),Q=46-18*kt}else{let ct=Math.sin(fe*6.28+bt*.16);re.set(0,Ut.top+2.4,Ut.front+.6),he.set(ct*At*.32,2.5+at*.04,ht),Q=58}if(et==="you"&&ge){jt("pan",bt,it),$.copy(he);let ct=vt((bt-.6)/1.1),kt=vt((bt-1.2)/1.8),Kt=re.distanceTo(be);return he.lerpVectors($,be,ct),Q=58+(2*Math.atan(3.5/Kt)*180/Math.PI-58)*kt,L=kt,Q}return Q}let L=0;function M(et,bt,it){let Ut=Math.max(0,bt-Jt);L=0;let ht=jt(Dt,n?4:Ut,ae);if(n||(re.x+=Math.sin(et*.0011)*.05,re.y+=Math.sin(et*.0017)*.04+it*.04,he.x+=Math.sin(et*7e-4)*.15),ot.position.copy(re),ot.fov=ht,ot.updateProjectionMatrix(),ot.lookAt(he),Dt==="you"&&ge&&L>.05){(y||!d.ready())&&(y=!1,d.draw(v,_)),de.copy(be).project(ot);let at=de.z<1&&Math.abs(de.x)<1.2&&Math.abs(de.y)<1.2;c.uYou.value.set((de.x+1)/2,(de.y+1)/2,L,at?1:0)}else c.uYou.value.w=0}let k=["cageLow","cageOrbit","bandLow"],ut=null,tt=null,Rt=-1;function Ot(et,bt){let it=et.role==="side"?et.side==="R"?bt.R:bt.L:bt.looks&&bt.looks[et.role]||{m:"flow"};return!te&&it.m==="chart"&&(et.role==="side"?it=et.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:et.role==="wall"?it={m:"vj",vj:2}:et.role==="riser"?it={m:"vj",vj:0}:it={m:"flow"}),it}function Mt(et){if(!et)return"";if(!te&&et.type==="chart")return k[Math.floor(Bo(Math.round(et.t0*10)+17)*k.length)];if(!te&&et.cam&&et.cam!=="you"&&et.cam!=="crane"){let bt=Bo(Math.round(et.t0*10)+29);if(bt<.55)return k[Math.floor(bt/.55*k.length)]}return et.cam||""}function Ct(et,bt,it){tt=et;let Ut=Mt(et);Ut&&(Dt!==Ut||Jt!==et.t0)&&(Dt=Ut,Jt=et.t0,ae=et.t1-et.t0,fe=Bo(Math.round(et.t0*10)+3)),Ut||(Dt="");let ht=Q0[et.tr]||0;n&&ht&&(ht=Q0.fade);for(let at of o){let At=Ot(at,et);if(At.m===at.cur.m&&(At.vj||0)===(at.cur.vj||0))continue;at.from=at.cur,at.cur=At;let vt=at.mat.uniforms;vt.uModeA.value=j0[at.from.m],vt.uVjA.value=at.from.vj||0,vt.uModeB.value=j0[At.m],vt.uVjB.value=At.vj||0,vt.uTrType.value=ht,at.trAt=bt,at.trDur=u2[ht],vt.uTr.value=at.trDur?0:1}}function Gt(et){te=!!et,te&&x(),ut=null}function q(et,bt,it,Ut){let ht=it&&it.t!=null?it.t:et/1e3,at,At;Ut?b&&it?(Rt=Ys.default.at(b,ht),at=b.segs[Rt],At="b"+Rt):(at=Ys.default.idle(et/1e3),At="i"+at.key,Rt=-1):(at=Ys.default.standby(),At="standby",Rt=-1),At!==ut&&(ut=At,Ct(at,et,ht));for(let Kt of o){if(!Kt.trDur)continue;let $t=(et-Kt.trAt-Kt.delay)/Kt.trDur;Kt.mat.uniforms.uTr.value=Math.min(1,Math.max(0,$t)),$t>=1&&(Kt.trDur=0)}Wt=o.some(Kt=>Kt.cur.m==="crowd"||Kt.trDur&&Kt.from.m==="crowd"),Wt?(zt(),M(et,b&&it?ht:et/1e3,it&&it.hit||0)):c.uYou.value.w=0;let vt=T&&T.beat;c.uBeatX.value=vt?(ht-vt[1])/(60/vt[0]):-1,c.uBeatP.value=vt?60/vt[0]:.5;let Q=0,ct=null;if(S.length&&b&&it){let Kt=0,$t=S.length;for(;Kt<$t;){let qt=Kt+$t>>1;S[qt].t+S[qt].len<ht-.35?Kt=qt+1:$t=qt}for(let qt=Kt;qt<S.length&&Q<wu;qt++){let Qt=S[qt];if(Qt.t>ht+c.uSpan.value*1.05)break;c.uNotes.value[Q++].set(Qt.t-ht,h2[Qt.kind]||0,Qt.len,Qt.first?1:0),!ct&&Qt.t>ht&&(ct=Qt)}}c.uNoteN.value=Q,!j&&ct&&f[ct.kind]&&nt(ct.kind==="call"&&ct.label?ct.label:f[ct.kind],"NEXT",.55);let kt=j?1:ct?.85:0;c.uPop.value+=(kt-c.uPop.value)*Math.min(1,bt*(kt>c.uPop.value?12:5)),!n&&j&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(et-P)/300))),yt(),u.u.t.value.x=p.u.t.value.x=b&&it?ht-U:99,u.u.t.value.y=p.u.t.value.y=O}let Lt=new es,H=new Pe,I=new Y,F=s?[160,240,360]:[160,240,360,480,640];function W(et,bt,it,Ut){if(Xt+=((it||16.7)-Xt)*.08,!Wt)return;H.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),Lt.setFromProjectionMatrix(H);let ht=0;for(let vt of o){if(vt.cur.m!=="crowd"&&!(vt.trDur&&vt.from.m==="crowd"))continue;vt.mesh.getWorldPosition(I),vt.mesh.geometry.boundingSphere||vt.mesh.geometry.computeBoundingSphere();let Q=vt.mesh.geometry.boundingSphere.radius*Math.max(vt.mesh.scale.x,vt.mesh.scale.y);if(!Lt.intersectsSphere({center:I,radius:Q}))continue;let ct=Math.max(1,et.position.distanceTo(I));ht=Math.max(ht,vt.h/(2*ct*Math.tan(et.fov*Math.PI/360))*bt)}if(ht<24)return;let at=F.find(vt=>vt>=ht*1.1)||F[F.length-1];if(at!==J&&(J=at,Vt=Ut),!lt||at!==Pt&&Ut-Vt>1e3){Pt=at;let vt=Math.round(Pt*c.uCrowdAsp.value);lt?lt.setSize(vt,Pt):(lt=new $n(vt,Pt,{minFilter:Ln,magFilter:Ln,depthBuffer:!0}),c.uCrowd.value=lt.texture)}if(Ft=Xt<18?s?20:30:Xt<24?s?15:24:Xt<33?12:8,ht<140&&(Ft=Math.min(Ft,15)),Ut-ne<1e3/Ft-2)return;ne=Ut;let At=i.getRenderTarget();i.setRenderTarget(lt),i.render(t,ot),i.setRenderTarget(At),Ht++}let dt={type:"standby",tr:"fade",key:"standby",t0:0,next:null};function Z(){return tt&&(dt.type=tt.type,dt.tr=tt.tr,dt.t0=tt.t0,dt.key=Rt>=0?ut:tt.key),dt.next=b&&Rt>=0&&b.segs[Rt+1]||null,dt}function st(et){c.uLvl.value=et}let gt=()=>c.uLvl.value;function Nt(){let et=it=>o.filter(Ut=>Ut.role===it),bt={};for(let it of o)it.role!=="side"&&!(it.role in bt)&&(bt[it.role]=it.cur.m+(it.cur.m==="vj"?it.cur.vj:""));return{seg:Rt,type:tt?tt.type:"",cam:Dt,chartMode:te,side:et("side").map(it=>it.cur.m+(it.cur.m==="vj"?it.cur.vj:"")),roles:bt,count:o.length,tr:o.map(it=>+it.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:Ht,hz:Ft,res:lt?[lt.width,lt.height]:null},notes:c.uNoteN.value,pop:G,popLvl:+c.uPop.value.toFixed(2),lyric:R,segs:b?b.segs.length:0,board:b?b.segs.map(it=>[+it.t0.toFixed(2),it.type,it.cam]):null}}function pt(){lt&&(lt.dispose(),lt=null),u.dispose(),p.dispose(),h.dispose(),d.dispose(),m&&c.uIcons.value&&c.uIcons.value!==l&&(c.uIcons.value.dispose(),c.uIcons.value=l),l.dispose(),oe&&(oe.material.map&&oe.material.map.dispose(),oe.material.dispose(),t.remove(oe),oe=null);for(let et of o)et.mat.dispose()}return{add:g,finalize:w,setSong:D,setInfo:C,setLine:mt,setSeat:It,setLevel:st,level:gt,setChartMode:Gt,currentSeg:Z,update:q,render:W,state:Nt,dispose:pt,MODE_NAME:c2}}function zo(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var d2=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),p2=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function tm(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,a=null,o=null,l={tex:{value:e},g:{value:new sn(1,1,0,0)},n:{value:new sn(0,0,0,0)},s:{value:new Y(n,s,t?1:0)},t:{value:new sn(99,4,0,0)}};function c(){o||([r,a]=zo(n,s),o=new gn(r),o.anisotropy=4,l.tex.value=o)}function u(d){let m=d.trim().split(/\s+/).filter(Boolean),y=Array.from(m.join("")),x=y.length;if(t){if(m.length>=2&&m.length<=4&&Math.max(...m.map(v=>Array.from(v).length))<=11)return m.map(v=>Array.from(v));let S=x<=7?1:x<=16?2:x<=27?3:4,T=Math.ceil(x/S),f=[];for(let v=0;v<x;v+=T)f.push(y.slice(v,v+T));return f}if(x<=12||m.length<2&&x<=16)return[y];let g=Math.ceil(x/2),w=0,b=1e9;for(let S=0;S<m.length-1;S++)w+=Array.from(m[S]).length,Math.abs(w-x/2)<b&&(b=Math.abs(w-x/2),g=w);return b>x*.25&&(g=Math.ceil(x/2)),[y.slice(0,g),y.slice(g)]}function p(d,m,y){c(),a.clearRect(0,0,n,s);let x=u(d).slice(0,4),g=x.reduce((f,v)=>f+v.length,0),w=Math.max(1,...x.map(f=>f.length)),b,S,T;if(t?(b=Math.min(s*.8/w,n*.9/(x.length*1.16),n*.42),S=b*1.16,T=s*.06):(b=Math.min(s*.66/x.length/1.1,n*.94/w),S=b*1.1,T=Math.max(s*.04,(s*.8-x.length*S)/2+(S-b)/2)),a.textAlign="center",a.textBaseline="middle",a.font=`800 ${Math.round(b*.86)}px ${gr}`,a.fillStyle="#fff",x.forEach((f,v)=>f.forEach((_,D)=>{let C,N;t?(C=n/2+(x.length-1)/2*S-v*S,N=T+(D+.5)*b):(C=(n-f.length*b)/2+(D+.5)*b,N=T+v*S+b/2),a.save(),a.translate(C,N),t&&d2.has(_)&&a.rotate(Math.PI/2),t&&p2.has(_)&&a.translate(b*.3,-b*.3),a.fillText(_,0,b*.04),a.restore()})),m){let f=Math.round(t?n*.06:s*.11);for(;a.font=`700 ${f}px ${gr}`,!(a.measureText(m).width<=n*.92||f<=14);)f-=2;a.fillStyle="rgba(226,232,240,.92)",a.fillText(m,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(b,S,T,x.length),l.n.value.set(x[0]?x[0].length:0,x[1]?x[1].length:0,x[2]?x[2].length:0,x[3]?x[3].length:0),l.t.value.z=y,l.t.value.w=g,o.needsUpdate=!0}function h(){o&&(o.dispose(),o=null)}return{u:l,draw:p,dispose:h}}function m2(i){let n=null,s=null,r=null;function a(l,c){r||([n,s]=zo(1024,256),r=new gn(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let u=150;for(;s.font=`900 ${u}px ${gr}`,!(s.measureText(l).width<=1024*.94||u<=40);)u-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=u*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(l,1024/2,256*.62),s.fillStyle="#fff",s.fillText(l,1024/2,256*.62),c&&(s.font=`800 46px ${gr}`,s.fillStyle="#ffe08a",s.fillText(c,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}function o(){r&&(r.dispose(),r=null)}return{tex:r,draw:a,dispose:o}}function g2(i){let n=null,s=null,r=null;function a(l,c){r||([n,s]=zo(640,200),r=new gn(n),r.colorSpace=Qe,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let u=40;s.beginPath(),s.moveTo(u,8),s.arcTo(632,8,632,192,u),s.arcTo(632,192,8,192,u),s.arcTo(8,192,8,8,u),s.arcTo(8,8,632,8,u),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${gr}`,s.fillText(l||"YOU",640/2,c?200*.38:200/2,640*.9),c&&(s.font=`700 44px ${gr}`,s.fillText(c,640/2,200*.74,640*.9)),r.needsUpdate=!0}function o(){r&&(r.dispose(),r=null)}return{draw:a,ready:()=>!!r,asp:640/200,dispose:o}}function v2(){let[t,e]=zo(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,a,o=78)=>{e.font=`${o}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,a*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${gr}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new gn(t);return s.colorSpace=Qe,s}function x2(){let[i,t]=zo(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new gn(i);return n.colorSpace=Qe,n}var y2=`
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
  }`,_2=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
  uniform vec3 uPal[8], uC1, uC2, uC3, uStageCol;
  uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uBlackout, uHdr;
  uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${wu}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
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
  vec2 fitCover(vec2 uv, float a, float ta) { vec2 p = uv - .5; if (a > ta) p.y *= ta / a; else p.x *= a / ta; return p + .5; }
  vec2 unCover(vec2 q, float a, float ta) { vec2 p = q - .5; if (a > ta) p.y /= ta / a; else p.x /= a / ta; return p + .5; }

  // \u5E73\u5E38\u7684 LED \u756B\u9762\uFF1A\u6DF1\u9083\u9ED1\u66DC\u77F3\u821E\u53F0\u57FA\u5E95\uFF0B\u5EFA\u7BC9\u611F\u659C\u5411\u6D41\u52D5\u5149\u5E55\uFF0B\u547C\u5438\u5730\u5E73\u7DDA\uFF0B\u63A7\u53F0\u523B\u5EA6\u7DDA\uFF08\u4E16\u754C\u5EA7\u6A19\uFF0C\u76F8\u9130\u677F\u5B50\u9023\u6210\u4E00\u6574\u9762\uFF09
  vec3 flow() {
    vec2 p = vW.xy - uCen;
    float t = uTime * (uReduce > 0.5 ? 0.25 : 1.0);
    vec3 pri = stagePrimary();
    vec3 acc = mix(uC2, vec3(0.88, 0.96, 1.0), 0.45);
    float n1 = noise(p * 0.13 + vec2(t * 0.16, -t * 0.09));
    float n2 = noise(p * 0.28 + vec2(n1 * 1.1 - t * 0.12, n1 * 0.9 + t * 0.15));
    float silk = smoothstep(0.3, 0.86, n1 * 0.52 + n2 * 0.48);
    float contour = smoothstep(0.56, 0.62, n2) * smoothstep(0.71, 0.63, n2);
    float horizon = exp(-pow((p.y * 0.13 + sin(p.x * 0.11 - t * 0.52) * 0.65), 2.0) * 4.2);
    // \u6975\u7D30\u5EFA\u7BC9\u683C\u7DDA\uFF08\u4E16\u754C\u5EA7\u6A19 2m \u9593\u9694\uFF09\u589E\u52A0\u5DE8\u578B\u821E\u53F0\u5DE5\u7A0B\u611F
    vec2 gLine = abs(fract(p * 0.5) - 0.5);
    float grid = smoothstep(0.492, 0.475, max(gLine.x, gLine.y));
    vec3 c = vec3(0.005, 0.009, 0.018) + pri * (silk * 0.18 + horizon * 0.34 + (1.0 - grid) * 0.045);
    c += acc * (contour * 0.42 + pow(horizon, 4.0) * (0.35 + uHit * 0.55 + uRaise * 0.35));
    c = mix(c, vec3(1.0, 0.38, 0.1), uFireK * 0.65);
    return c * (0.68 + uHit * 0.42 + uRaise * 0.32 + uFireK * 0.48);
  }

  // \u73FE\u4EE3\u65E5\u7CFB\u5927\u578B Arena\uFF0F\u5DE8\u86CB\u6F14\u5531\u6703 LED \u8996\u89BA\uFF08\u540C\u6B65 uStageCol\u3001uSwing \u62CD\u9EDE\u8207 grandMA3 \u5C0D\u7A31\u7F8E\u5B78\uFF09\uFF1A
  //   0 \u5EFA\u7BC9\u611F\u5C0D\u7A31\u983B\u9583\u5149\u67F1\uFF08Kinetic Monoliths\uFF09  1 \u6C34\u58A8\u51B7\u7159\uFF0B\u96D9\u5C64\u96FB\u5149\u7B49\u9AD8\u7DDA\uFF08Smoked Ink Topography\uFF09
  //   2 \u900F\u8996\u7DDA\u6846\u96A7\u9053\uFF0B\u6383\u63CF\u5149\u5203\uFF08Lattice Corridor\uFF09 3 \u9AD8\u6F6E\u8755\u65E5\u653E\u5C04\u5149\u7206\uFF0B\u7BC0\u62CD\u885D\u64CA\u6CE2\uFF08Eclipse Nova\uFF09
  //   4 \u5C0D\u7A31\u7ACB\u9AD4\u8072\u6CE2\u983B\u8B5C\uFF0B\u5CF0\u503C\u767D\u9EDE\uFF08Spectrum Telemetry\uFF09
  vec3 vj(float k, vec2 g) {
    vec2 p = (g - .5) * vec2(uGAsp, 1.0);
    float t = uTime * (uReduce > .5 ? .2 : 1.0), hit = uReduce > .5 ? 0.0 : uHit;
    float sw = uReduce > .5 ? 0.0 : uSwing;
    vec3 pri = stagePrimary();
    vec3 c1 = mix(palAt(uColIdx), pri, 0.68);
    vec3 c2 = mix(palAt(uColIdx + 1.0), vec3(0.92, 0.97, 1.0), 0.48);
    vec3 bg = vec3(0.004, 0.007, 0.016), c = bg;
    float r = length(p) + 1e-3, a = atan(p.y, p.x);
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
      float cap = exp(-pow((yDist - hCol) * 36.0, 2.0));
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
      float frames = exp(-pow((fract(log(max(0.05, boxR)) * 1.9 - sw * 0.35 - t * 0.3) - 0.5) * 18.0, 2.0));
      float spokes = exp(-pow(sin(a * 6.0 + sin(t * 0.4) * 0.4) * 14.0, 2.0)) * smoothstep(0.06, 0.28, r);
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
      float rays1 = pow(0.5 + 0.5 * cos(a * 14.0 - t * 2.1), 10.0) * exp(-r * 0.88);
      float rays2 = pow(0.5 + 0.5 * cos(a * 7.0 + t * 1.3), 16.0) * exp(-r * 0.58);
      float ringPh = fract(sw * 0.5);
      float shock = exp(-pow((r - ringPh * 1.15) * 26.0, 2.0)) * (1.0 - ringPh);
      float eclipse = smoothstep(0.075, 0.11, r);
      float corona = exp(-pow((r - 0.11) * 22.0, 2.0));
      c += (c1 * rays1 * (0.95 + hit * 1.15) + c2 * rays2 * 0.9) * eclipse;
      c += c2 * (corona * (1.1 + hit * 1.25) + shock * 1.25);
      c += vec3(1.0, 0.44, 0.14) * uFireK * (0.38 + rays1 * 0.9 + corona * 0.8);
    } else {
      // 4: Symmetrical Audio Spectrum & Telemetry \u2014 \u9AD8\u53CD\u5DEE\u5C0D\u7A31\u591A\u6BB5\u983B\u8B5C\uFF0B\u767D\u71B1\u5CF0\u503C\u9396\u5B9A\u9EDE\uFF0B\u63A7\u53F0\u523B\u5EA6
      float bands = max(12.0, floor(16.0 * uGAsp + 6.0));
      float bi = floor(g.x * bands), bf = fract(g.x * bands);
      float bMask = smoothstep(0.12, 0.24, bf) * smoothstep(0.88, 0.76, bf);
      float sym = abs((bi + 0.5) / bands - 0.5) * 2.0;
      float env = 0.16 + 0.62 * pow(0.5 + 0.5 * sin(sym * 9.0 - sw * 1.5 - t * 2.2), 2.0) * (1.0 - sym * 0.45);
      env += 0.24 * h11(bi * 2.7 + floor(sw * 2.0)) * (0.45 + 0.55 * hit);
      env = clamp(env * (0.72 + hit * 0.45 + uRaise * 0.25), 0.08, 0.92);
      float ySym = abs(g.y - 0.5) * 2.0;
      float segs = smoothstep(0.14, 0.34, fract(ySym * 14.0));
      float fill = step(ySym, env) * segs;
      float peak = exp(-pow((ySym - min(0.95, env + 0.055)) * 42.0, 2.0));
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
    float recDot = smoothstep(0.013, 0.008, length(recP)) * (0.55 + 0.45 * sin(uTime * 4.5));
    c = mix(c, vec3(1.0, 0.16, 0.18), recDot * 0.85);
    if (uYou.w > .5) {
      vec2 f = unCover(uYou.xy, uAsp, uCrowdAsp);
      float k = uYou.z, h0 = .075 + .12 * (1.0 - k);
      vec2 half_ = vec2(h0 / uAsp, h0), d = abs(uv - f) / half_;
      float inBox = step(max(d.x, d.y), 1.0);
      c *= mix(1.0, .45, (1.0 - inBox) * k);
      float edge = step(.86, max(d.x, d.y)) * inBox * step(.55, min(d.x, d.y));
      vec3 amber = vec3(1.0, .78, .25);
      c = mix(c, amber * (1.1 + .4 * sin(uTime * 8.0)), edge * smoothstep(.2, .6, k));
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
        col += c2 * bar * .25 * exp(-pow((A - Ak) * 180.0, 2.0));
      }
    }
    float R = min(Bl / 3.0 * .34, (As - Aj) * .1), hitK = 0.0;
    for (int i = 0; i < ${wu}; i++) {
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
      col += nc * ring * fade * 1.3 + nc * exp(-pow(d / R - 1.0, 2.0) * 6.0) * .25 * fade;
    }
    // \u5224\u5B9A\u7DDA
    float jl = exp(-pow((A - Aj) * 120.0, 2.0));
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
      float slash = exp(-pow((uv.x * 0.8 + uv.y * 0.5 - el0 * 2.1 + 0.2) * 18.0, 2.0)) * (1.0 - el0 / 0.65);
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
    if (uReduce > .5 || style > 2.5) { a = r; }
    else if (style < .5) { s = r < 1.0 ? mix(.15, 1.0, 1.0 - pow(1.0 - r, 3.0)) * (1.0 + .12 * sin(r * 3.1416)) : 1.0; }
    else if (style < 1.5) { L.y += (1.0 - (1.0 - pow(1.0 - r, 3.0))) * 1.0; a = step(.01, r); }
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
        c += mix(stagePrimary(), vec3(1.0), 0.45) * exp(-pow((e - x) * 64.0, 2.0)) * 1.45 * (uScreen > .5 ? uLvl : .68);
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
    float ndv = abs(dot(normalize(vN), normalize(vV)));
    float viewK = 0.68 + 0.32 * pow(ndv, 0.48);
    c *= viewK;

    // \u5834\u71C8\u4EAE\u6642\u7684\u9727\u9762\u78B3\u9ED1 LED \u767E\u8449\u74B0\u5883\u53CD\u5149\uFF08\u5E36\u9802\u71C8\u65B9\u5411\u6027\u67D4\u548C\u5149\u6FA4\uFF0C\u907F\u514D\u5F85\u6A5F\u87A2\u5E55\u50CF\u5E73\u7070\u65B9\u584A\uFF09
    if (uHouse > 0.01) {
      float carbonSpec = pow(1.0 - ndv, 2.2) * 0.65 + (0.35 + 0.65 * vUv.y) * 0.35;
      c += vec3(0.036, 0.044, 0.058) * uHouse * (0.55 + 0.45 * seam) * (0.45 + 0.75 * carbonSpec);
    }

    // \u87A2\u5E55\u6700\u5916\u7DE3 1.2% \u58D3\u6697\u5D4C\u5165\u6697\u9ED1\u92C1\u6846\u5167\u51F9\u69FD\uFF08bezel shadow reveal\uFF09
    c *= smoothstep(0.0, .014, borderEdge);

    // \u95DC\u9375 HDR \u7DDA\u6027\u8F49\u63DB\uFF1A\u628A sRGB \u8A2D\u8A08\u7684 LED \u756B\u9762\u8F49\u9032\u7DDA\u6027 HDR \u7A7A\u9593\uFF0C\u9ED1\u5E95\u66F4\u6C89\u3001\u4EAE\u5B57\u8207\u9AD8\u6F6E\u5149\u7206\u89F8\u767C\u771F\u6CDB\u5149\uFF01
    if (uHdr > 0.5) {
      c = pow(max(c, vec3(0.0)), vec3(2.15)) * (1.18 + uStrobeK * 0.35);
    }
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`;var M2=()=>{};function nm(i,t){let e=typeof t=="number"?Array.from({length:t},()=>({x:0,y:0,z:0,sx:1,sy:1})):t,n=e.length,s=new De(1,1);s.translate(0,.5,0);let r=new Float32Array(n);for(let h=0;h<n;h++)r[h]=h;s.setAttribute("aSeed",new $e(r,1));let a=new Ae({uniforms:{...i},transparent:!0,depthWrite:!1,blending:vn,side:qe,vertexShader:`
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
      uniform float uFireT, uTime, uHdr;
      void main() {
        float life = uFireT - mod(vS, 3.0) * .07;               // \u6BCF\u652F\u932F\u958B\u4E00\u9EDE\u9EDE\u5674
        if (life < 0.0 || life > 2.2) discard;
        float h = smoothstep(0.0, .15, life) * (1.0 - smoothstep(1.0, 1.9, life));
        float y = vUv.y / max(h, .01);
        if (y > 1.0) discard;
        float n = sin(y * 11.0 - uTime * 18.0 + vS * 3.0) * .06 + sin(y * 27.0 - uTime * 29.0 + vS) * .03;
        float x = abs(vUv.x - .5 + n * y);
        float w = mix(.3, .03, pow(y, .8));
        float a = smoothstep(w, w * .25, x) * pow(1.0 - y, .5) * smoothstep(1.9, 1.2, life + y * .3);
        vec3 c = mix(vec3(1.0, .93, .72), vec3(1.0, .42, .08), smoothstep(.05, .55, y));
        c = mix(c, vec3(.75, .12, .02), smoothstep(.6, 1.0, y));
        float hdr = mix(1.0, 2.75, uHdr);
        gl_FragColor = vec4(c * hdr, a * .92);
        #include <colorspace_fragment>
      }`}),o=new mn(s,a,Math.max(1,n));o.count=n;let l=new Pe,c=new Y,u=new Rn,p=new Y;for(let h=0;h<n;h++){let d=e[h];l.compose(c.set(d.x,d.y,d.z),u,p.set(d.sx,d.sy,1)),o.setMatrixAt(h,l)}return o.instanceMatrix.needsUpdate=!0,o.renderOrder=3,o.frustumCulled=!1,o.raycast=M2,o}function im(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var b2=["truss","pod","mh","up","back","boom","follow"],kf={truss:28,pod:26,mh:34,up:26,back:30,boom:26,follow:44},Hf={truss:.92,pod:1.05,mh:1.25,up:1.05,back:1.35,boom:.88,follow:.55},qs={truss:[.11,2],pod:[.09,1.65],mh:[.045,.52],up:[.045,.72],back:[.045,.48],boom:[.06,.88],follow:[.12,1.3]},S2={truss:.62,pod:.58,mh:.64,up:.44,back:.58,boom:.58},sm={truss:[6,1],pod:[5,.9],mh:[3,.85],up:[4,.65],back:[3,.2],boom:[4,.8],follow:[3,0]},ko=32,w2=new Zt("#ffeed6"),Ho=new Zt("#f2f6ff"),Tu=()=>{},rm=(i,t,e)=>Math.min(e,Math.max(t,i));function am(i,t,e,{scale:n=1,tier:s=2,reduce:r=!1}={}){let a=[],o=[];for(let M of b2){let k=e[M]||0;for(let ut=0;ut<k;ut++){let tt=a.length,Rt=M!=="follow"?o.length:-1;Rt>=0&&o.push(tt),a.push({position:new Y,dir:new Y(0,M==="truss"||M==="pod"?-1:1,0),userData:{kind:M,i:ut,n:k,x:k>1?ut/(k-1)*2-1:0,side:ut%2?1:-1,ph:ut*1.7,col:ut%3,idx:tt,lensIdx:Rt}})}}let l=a.length,c=o.length,u={uTier:{value:s},uSpread:{value:1},uGobo:{value:0},uSpin:{value:0},uPrism:{value:0},uFloorY:{value:0}},p=new hn(1,1,1,24,1,!0);p.translate(0,-.5,0);let h=new Float32Array(l*4),d=new Float32Array(l*3),m=new Float32Array(l*2),y=new Float32Array(l*3);a.forEach(({userData:{kind:M,ph:k,side:ut}},tt)=>{h.set([qs[M][0],qs[M][1]*n,kf[M]*n,Hf[M]],tt*4),y.set([sm[M][0],sm[M][1],k*ut],tt*3),m[tt*2]=kf[M]*n});let x=new $e(d,3),g=new $e(m,2);p.setAttribute("aGeom",new $e(h,4)),p.setAttribute("aGobo",new $e(y,3)),p.setAttribute("aCol",x),p.setAttribute("aDyn",g);let w=new Ae({uniforms:{...t,...u},...mi,side:Gn,vertexShader:`
      attribute vec4 aGeom; attribute vec3 aCol; attribute vec2 aDyn; attribute vec3 aGobo;
      uniform float uSpread;
      varying float vT; varying vec3 vN; varying vec3 vV; varying float vD; varying vec3 vAxis;
      varying vec3 vCol; varying float vI; varying float vAng; varying vec3 vW; varying vec3 vGobo;
      void main() {
        if (aDyn.y * aGeom.w < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float t = -position.y, len = aDyn.x;
        float slope = (aGeom.y * uSpread - aGeom.x) / aGeom.z;
        float r = aGeom.x + slope * t * len;
        vec4 w = modelMatrix * instanceMatrix * vec4(position.x * r, position.y * len, position.z * r, 1.0);
        vec4 mv = viewMatrix * w;
        mat3 nm = mat3(viewMatrix) * mat3(modelMatrix) * mat3(instanceMatrix);
        vT = t;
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
      varying vec3 vCol; varying float vI; varying float vAng; varying vec3 vW; varying vec3 vGobo;
      uniform float uTime, uTier, uSpread, uGobo, uSpin, uPrism, uFloorY, uHdr;
      ${jn}
      ${Fo}
      float h21(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 91.7); }
      float vn(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        vec3 V = normalize(vV), A = normalize(vAxis);
        float c = dot(A, V);
        float ndv = max(dot(normalize(vN), V), 0.0);
        // \u96D9\u5C64\u8F2A\u5ED3\uFF1A\u7A84\u5149\u675F\uFF08uSpread < 0.65\uFF0C\u5982 Sharpy \u5243\u5200\u5149\uFF09\u6536\u7DCA\u5916\u6688\u4E26\u62C9\u9AD8\u767D\u71B1\u6838\u5FC3\u92B3\u5229\u5EA6
        float razorK = smoothstep(0.68, 0.36, uSpread);
        float sheath = pow(ndv, mix(1.45, 1.85, razorK));
        float core = pow(ndv, mix(4.6, 5.8, razorK));
        float profile = sheath * mix(0.56, 0.34, razorK) + core * mix(0.92, 1.38, razorK);
        // \u71C8\u53E3\u51FA\u5149\u71B1\u9EDE\uFF08throat\uFF09\uFF0B\u8DDD\u96E2\u53CD\u5E73\u65B9\u8870\u6E1B\uFF0B\u67D4\u5207\u5730\u677F
        float throat = 1.0 + 1.35 * exp(-vT * 14.0);
        float fall = (1.0 - smoothstep(0.76, 1.0, vT)) * smoothstep(0.0, 0.014, vT) * throat / (1.0 + vT * vT * 2.2);
        float ground = smoothstep(uFloorY - 0.15, uFloorY + 1.4, vW.y);
        float a = vI * profile * fall * ground * hazePhase(c) * axialFade(c) * mix(0.45, 1.0, fogK(vD)) * smoothstep(0.4, 2.8, vD);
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
        float gain = mix(min(a, 0.68), min(a * 0.64, 1.48), uHdr);
        vec3 col = beamColor(vCol, ndv, uHdr);
        gl_FragColor = vec4(col * gain, gain);
        #include <colorspace_fragment>
      }`}),b=new mn(p,w,Math.max(1,l));b.count=l,b.frustumCulled=!1,b.raycast=Tu,l>0&&i.add(b);let S=new hn(.18,.24,.52,8);S.translate(0,.24,0);let T=new Dn({color:"#151923",metalness:.72,roughness:.36}),f=new mn(S,T,Math.max(1,c));f.count=c,f.frustumCulled=!1,f.raycast=Tu,c>0&&i.add(f);let v=new De(1,1),_=new Float32Array(Math.max(1,c)*3),D=new Float32Array(Math.max(1,c)*4),C=new $e(_,3),N=new $e(D,4);v.setAttribute("aCol",C),v.setAttribute("aDir",N);let U=new Ae({uniforms:{...t,...u},...mi,vertexShader:`
      attribute vec3 aCol; attribute vec4 aDir;
      varying vec2 vP; varying vec3 vCol; varying float vI; varying float vFlare; varying float vD;
      void main() {
        vec4 c = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float size = length(instanceMatrix[0].xyz);
        float align = max(0.0, dot(normalize(aDir.xyz), normalize(cameraPosition - c.xyz)));
        float I = min(1.6, aDir.w);
        vFlare = pow(align, 8.0) * I;
        vI = I * (0.38 + 0.62 * align);
        if (I < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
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
      ${jn}
      void main() {
        float r = length(vP), core = 1.0 - smoothstep(0.24, 0.4, r), halo = exp(-r * r * 5.2);
        float edge = 1.0 - smoothstep(0.72, 1.0, r / (1.0 + 5.2 * vFlare));
        float a = (core * 1.15 + halo * 0.55) * vI + exp(-r * 1.35) * vFlare * 0.95;
        if (uTier > 0.5 && vFlare > 0.01) {
          float ang = atan(vP.y, vP.x);
          float ray = pow(abs(cos(ang * 3.0)), 44.0) * exp(-r * 0.95);
          float streak = exp(-abs(vP.y) * 8.5) * exp(-abs(vP.x) * 0.62);
          a += (ray * 0.72 + streak * 0.75) * vFlare;
        }
        a *= edge * mix(0.55, 1.0, fogK(vD));
        float gain = mix(min(1.0, a), min(3.4, a * 1.65), uHdr);
        vec3 col = mix(vCol * 1.25, vec3(1.15), clamp(core * 0.68 + vFlare * exp(-r * 1.9), 0.0, 0.94));
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`}),O=new mn(v,U,Math.max(1,c));O.count=c,O.renderOrder=3,O.frustumCulled=!1,O.raycast=Tu,c>0&&i.add(O);let R=new De(2,2),z=new Float32Array(ko*4),V=new Float32Array(ko*3),K=new $e(z,4),xt=new $e(V,3);R.setAttribute("aCol",K),R.setAttribute("aGobo",xt);let j=new Ae({uniforms:{...t,...u},...mi,side:qe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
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
      ${jn}
      ${Fo}
      void main() {
        float r = length(vP);
        if (r > 1.0) discard;
        float body = 1.0 - smoothstep(0.45, 1.0, r), core = exp(-r * r * 3.8);
        float a = vCol.a * (body * 0.72 + core * 0.65);
        if (uTier > 1.5) {
          float dir = vGobo.z < 0.0 ? -1.0 : 1.0;
          float ang = atan(vP.y, vP.x);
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
      }`}),G=new mn(R,j,ko);G.count=0,G.visible=!1,G.frustumCulled=!1,G.raycast=Tu,i.add(G);let P=new Y,yt=new Y,mt=new Pe,nt=new Rn,ot=new Rn,lt=new Y(1,1,1),Pt=new Y(0,-1,0),J=new Y,Vt=new Y,ne=new Y,Ht=new Y,Ft=new Y(0,1,0);function Xt(){let M=Math.sqrt(n);o.forEach((k,ut)=>{let tt=a[k],Rt=S2[tt.userData.kind]*M;P.copy(tt.position),(tt.userData.kind==="truss"||tt.userData.kind==="pod")&&(P.y-=.26),O.setMatrixAt(ut,mt.compose(P,ot,yt.set(Rt,Rt,Rt)))}),O.instanceMatrix.needsUpdate=!0}let Dt=new Zt("#02b4f5"),Jt=new Zt("#ff2e7e"),ae=Dt.clone(),fe=Jt.clone(),Wt=Ho.clone(),te="",re=!0,he="",de={};function be(M){let k=new Zt(M);return k.getHSL(de),de.s>.3&&de.l<.93?k.setHSL(de.h,Math.min(1,de.s*1.25),rm(de.l,.42,.54)):k}function $(M){let k=(M&&M.length?M:["#02b4f5"]).map(be),ut=Rt=>Rt.getHSL(de).s>.3&&de.l>.12&&de.l<.93;Dt=k.find(ut)||k[0];let tt=k.find(Rt=>ut(Rt)&&Math.abs(Rt.r-Dt.r)+Math.abs(Rt.g-Dt.g)+Math.abs(Rt.b-Dt.b)>.24);tt?Jt=tt:(Dt.getHSL(de),Jt=new Zt().setHSL((de.h+.09)%1,.95,.56)),he||(ae.copy(Dt),fe.copy(Jt),Wt.copy(Ho),re=!0)}function _e(M,k){let ut=M?`${M}|${k||""}`:"";ut!==he&&(he=ut,M?(ae.copy(be(M)),fe.copy(k?be(k):Ho),Wt.copy(k?new Zt(k):Ho)):(ae.copy(Dt),fe.copy(Jt),Wt.copy(Ho)),re=!0)}function ge(M){if(!(!re&&M===te)){te=M,re=!1;for(let k=0;k<l;k++){let{kind:ut,i:tt,x:Rt,lensIdx:Ot}=a[k].userData,Mt=ae;ut==="follow"?Mt=w2:ut==="back"?Mt=tt%2&&M!=="primary"?Wt:ae:M==="whiteAccent"?Mt=ut==="mh"||ut==="pod"&&tt%2===1||ut==="truss"&&tt%4===1?Wt:ae:M==="splitLR"?Mt=Rt<0?ae:fe:M==="dual"&&(Mt=ut==="mh"||ut==="boom"||ut==="pod"?fe:ae),d.set([Mt.r,Mt.g,Mt.b],k*3),Ot>=0&&_.set([Mt.r,Mt.g,Mt.b],Ot*3)}x.needsUpdate=C.needsUpdate=!0}}function oe(M,k,ut,tt,Rt,Ot){let{kind:Mt,i:Ct,x:Gt,side:q,ph:Lt}=k.userData,H=r?0:Math.sin(Rt.swing*Math.PI*.5+Lt)*.045;if(Mt==="truss"||Mt==="pod"){let Z=Mt==="pod",st=0,gt=Z?.28:.16;if(ut==="apex"){M.set(-Gt*.35,-.78,.52).normalize();return}ut==="curtain"||ut==="standby"?(st=Z?Gt*.12:0,gt=Z?.24:.16):ut==="razor"?(st=q*(Ct%3===0?.76:.34),gt=Z?.42:Ct%2?.52:.24):ut==="lattice"?(st=q*(Z?1.08:1.26)+Gt*.12,gt=(Z?.62:.56)+.08*Math.sin(tt*1.1+Lt)):ut==="xcross"?(st=q*(Z?.92:1.18),gt=Z?.56:.52):ut==="chase"?(st=q*.55,gt=Ct%2?.66:.24):ut==="fanout"?(st=Gt*(Z?1.05:.88),gt=(Z?.88:.8)+.12*Math.sin(tt*1.3+Lt)):ut==="wave"?(st=.4*Math.sin(tt*.85+Gt*2.2),gt=.56+.38*Math.sin(tt+Gt*2.4+(Z?1.2:0))):(st=.85*Math.sin(tt*1.9+Lt),gt=.58+.42*Math.sin(tt*1.15+Lt*.85)),st+=H,M.set(Math.sin(st)*Math.sin(gt),-Math.cos(gt),Math.cos(st)*Math.sin(gt));return}if(Mt==="boom"){let Z=Math.floor(Ct/2),st=.04-Z*.1,gt=.12;if(ut==="razor")st=Z%2?.14:-.18,gt=.28;else if(ut==="lattice")st=-.22+Z*.18,gt=.68+.22*Math.sin(tt*1.15+Z);else if(ut==="xcross")st=Z%2?.32:-.18;else if(ut==="chase")st=-.22+Z*.24;else if(ut==="fanout")st=.18+Z*.11,gt=.95;else if(ut==="wave")st=.16*Math.sin(tt+Z*1.1);else if(ut==="apex"){M.subVectors(Ot,k.position).normalize();return}else ut==="ballyhoo"&&(st=.32*Math.sin(tt*1.7+Lt),gt=.38+.42*Math.sin(tt*1.2+Z));M.set(-q,st+H,gt).normalize();return}let I=Mt==="back",F=Mt==="up",W=0,dt=I?.48:F?.28:.26;if(ut==="apex"){let Z=Vt.set(Ot.x,Ot.y+(Mt==="mh"?9:6),Math.max(Ot.z+8,k.position.z+4));M.subVectors(Z,k.position).normalize();return}ut==="curtain"||ut==="standby"?W=I?Gt*.22:F?Gt*.08:Gt*.12:ut==="razor"?(W=(Ct%3===0?0:q*(I?.34:.46))+Gt*.08,dt+=Ct%2?.14:.05):ut==="lattice"?(W=q*(I?.52:.66)+Gt*.14,dt+=.18+.08*Math.sin(tt*1.2+Lt)):ut==="xcross"?(W=q*(I?.38:.54),dt+=.1):ut==="chase"?(W=q*(I?.22:.34)+Gt*.14,dt+=.14):ut==="fanout"?(W=Gt*(I?.68:.86),dt+=(I?.24:.44)+.08*Math.sin(tt*1.3+Lt)):ut==="wave"?(W=.3*Math.sin(tt+Gt*2.8),dt+=.16+.16*Math.sin(tt*.75+Gt)):(W=q*(.24+.46*(.5+.5*Math.sin(tt*1.65+Math.floor(Ct/2)*.7)))+Gt*.2,dt+=.28+.32*Math.sin(tt*1.15+Lt)),W+=H,M.set(Math.sin(W),Math.cos(W)*Math.cos(dt),Math.sin(dt)).normalize()}let zt=0;function It(M,k,ut,tt){for(let Rt of tt){let Ot=(M.y-Rt.y)/-k.y,Mt=M.x+k.x*Ot,Ct=M.z+k.z*Ot;if(Ot>0&&Mt>Rt.x0&&Mt<Rt.x1&&Ct>Rt.z0&&Ct<Rt.z1)return zt=Rt.y,Ot}return zt=ut,(M.y-ut)/-k.y}function Yt(M,k,ut,tt,Rt,Ot,Mt,Ct,Gt,q=!1){let Lt=Math.min(4.2,1/Math.max(.24,Math.abs(Rt.y)));ne.set(Rt.x,0,Rt.z),ne.lengthSq()<1e-4&&ne.set(1,0,0),ne.normalize(),Ht.crossVectors(Ft,ne),mt.makeBasis(ne.multiplyScalar(Ot*Lt),Ht.multiplyScalar(Ot),Ft),mt.setPosition(k,ut+(q?-.18-M*.002:.035+M*.0012),tt),G.setMatrixAt(M,mt),z.set([d[Mt],d[Mt+1],d[Mt+2],Ct],M*4),V.set([y[Gt],y[Gt+1],y[Gt+2]],M*3)}function jt(M,{light:k,dt:ut=.016,floorY:tt=0,decks:Rt=[],apex:Ot,follow:Mt,roofY:Ct=null,roofBounds:Gt=null}){u.uSpread.value=k.beamSpread,u.uGobo.value=k.goboDepth,u.uSpin.value=k.spinPhase,u.uPrism.value=k.prism||0,u.uFloorY.value=tt,_e(k.c1||null,k.c2||null),ge(k.colorMode);let q=k.preset==="ballyhoo"||k.preset==="razor"||k.preset==="lattice",Lt=r?1:1-Math.exp(-ut/(q?.1:.26)),H=M.hit||0,I=Math.floor(M.swing*(k.preset==="ballyhoo"?2:1)),F=k.phaser||0,W=k.preset==="ballyhoo"?.85:.5,dt=k.sparse>0?.3:.44,Z=s>=2?18:s>=1?8:0,st=Ct&&s>=1?s>=2?14:6:0,gt=0,Nt=0,pt=0;for(let et=0;et<l;et++){let bt=a[et],{kind:it,i:Ut,x:ht,lensIdx:at}=bt.userData,At=kf[it]*n,vt=k[it]!=null?k[it]:k.truss,Q=At,ct=vt*(it==="follow"||it==="back"?.88+H*.18:.78+H*.55);if(k.sparse>0&&(it==="mh"||it==="up"||it==="truss"||it==="pod")){let Kt=((I>>1)+Ut)%3,$t=Math.abs(ht),qt=((M.swing*W-$t*1.1)%1+1)%1,Qt=qt<dt?Math.sin(qt/dt*Math.PI):0,pe=Kt===0?1.15+.35*Qt*F:1-k.sparse*(.94-.38*Qt*F);ct*=pe}else if(F>.05&&(it==="mh"||it==="up"||it==="truss"||it==="pod"||it==="boom")){let Kt=Math.abs(ht),$t=((M.swing*W-Kt*1.15)%1+1)%1,qt=$t<dt?Math.sin($t/dt*Math.PI):0,Qt=1-F*.56+F*.96*qt;if(k.chase){let pe=(I+(it==="boom"?Ut>>1:Ut)&1)===0;Qt*=k.preset==="chase"?pe?1.2:.14:pe?1.1:.62}ct*=Qt}else if(k.chase&&(it==="mh"||it==="up"||it==="truss"||it==="pod"||it==="boom")){let Kt=(I+(it==="boom"?Ut>>1:Ut)&1)===0;ct*=k.preset==="chase"?Kt?1.25:.08:Kt?1.12:.52}it==="follow"?(Mt(bt,M,Vt),bt.dir.subVectors(Vt,bt.position),Q=bt.dir.length()*1.12,bt.dir.normalize()):(oe(J,bt,k.preset,k.sweep,M,Ot),bt.dir.lerp(J,Lt).normalize());let kt=bt.dir;if(kt.y<-.08&&ct>.004){let Kt=It(bt.position,kt,tt,Rt);if(it!=="follow"&&(Q=Math.min(At*1.55,Kt*1.24)),Nt<Z&&gt<ko&&Kt<At*1.55&&!(bt.userData.n>Z&&Ut%2)){let $t=qs[it][0]+(qs[it][1]*n*k.beamSpread-qs[it][0])*Kt/At,qt=ct*Hf[it]*1.35*(.38+.62*-kt.y)/(.55+.38*$t/2);Yt(gt,bt.position.x+kt.x*Kt,zt,bt.position.z+kt.z*Kt,kt,$t,et*3,qt,et*3,!1),gt++,Nt++}}else if(Ct&&kt.y>.18&&ct>.08&&(it==="mh"||it==="up"||it==="back")){let Kt=Ct(bt.position.x,bt.position.z),$t=(Kt-bt.position.y)/kt.y;if($t>4&&$t<At*2.4){let qt=bt.position.x+kt.x*$t,Qt=bt.position.z+kt.z*$t;if(Kt=Ct(qt,Qt),$t=(Kt-bt.position.y)/kt.y,qt=bt.position.x+kt.x*$t,Qt=bt.position.z+kt.z*$t,(!Gt||Math.abs(qt)<Gt.x&&Math.abs(Qt)<Gt.z)&&$t>4&&$t<At*2.4&&(Q=Math.min(Q,$t*1.06),pt<st&&gt<ko&&(Ut%2===0||s>=2))){let Se=Math.min(6.5*n,Math.max(1.2,(qs[it][0]+(qs[it][1]*n*k.beamSpread-qs[it][0])*$t/At)*1.35)),we=ct*Hf[it]*.68*(.3+.7*kt.y)*Math.max(.2,1-$t/(At*2.6));Yt(gt,qt,Kt,Qt,kt,Se,et*3,we,et*3,!0),gt++,pt++}}}nt.setFromUnitVectors(Pt,kt),b.setMatrixAt(et,mt.compose(bt.position,nt,lt)),m[et*2]=Q,m[et*2+1]=ct,at>=0&&(D.set([kt.x,kt.y,kt.z,ct],at*4),f.setMatrixAt(at,mt.compose(bt.position,nt,lt)))}b.instanceMatrix.needsUpdate=g.needsUpdate=N.needsUpdate=!0,c>0&&(f.instanceMatrix.needsUpdate=!0),G.count=gt,G.visible=gt>0,gt&&(G.instanceMatrix.needsUpdate=K.needsUpdate=xt.needsUpdate=!0)}function L(M){s=rm(M,0,2),u.uTier.value=s,s||(G.visible=!1)}return{beams:a,beamMesh:b,headMesh:f,lensMesh:O,poolMesh:G,placeLenses:Xt,setColors:$,setTier:L,update:jt,state:()=>({beams:l,pools:G.visible?G.count:0,tier:s})}}var Au=()=>{},T2=`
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
  }`,A2=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit, uHdr;
  ${jn}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    if (uWater <= 0.01) discard;
    float x = abs(vUv.x - 0.5) * 2.0;
    float h = vUv.y;
    float maxH = 0.25 + 0.75 * uWater;
    float width = mix(0.24, 0.72, h) * (0.85 + 0.25 * uWater);
    float core = smoothstep(width, width * 0.18, x);
    float topFade = smoothstep(maxH, maxH * 0.55, h);
    float botFade = smoothstep(0.0, 0.08, h);
    float spray = noise(vec2(vUv.x * 10.0, h * 9.0 - uTime * 7.5)) * 0.65 + noise(vec2(vUv.x * 22.0, h * 18.0 - uTime * 12.0)) * 0.35;
    float a = core * topFade * botFade * (0.35 + 0.65 * spray) * uWater * 0.85 * mix(0.45, 1.0, fogK(vD));
    vec3 col = mix(mix(uC1, vec3(0.72, 0.92, 1.0), 0.55), vec3(1.15), smoothstep(0.45, 0.95, spray) * 0.72 + uHit * 0.22);
    float hdr = mix(1.0, 1.65, uHdr);
    gl_FragColor = vec4(col * hdr, a);
    #include <colorspace_fragment>
  }`,E2=`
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
  }`,C2=`
  varying float vT; varying float vD; varying float vAlt; varying float vCore;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix;
  ${jn}
  void main() {
    // \u771F\u5BE6\u540C\u8ABF\u96F7\u5C04\uFF1A\u6975\u92B3\u5229\u767D\u71B1\u82AF\uFF0B\u9AD8\u98FD\u548C\u96FB\u5149\u8272\u908A\u7DE3\uFF1B\u652F\u63F4\u55AE\u66F2\u8173\u672C\u7368\u7ACB\u6307\u5B9A\u96F7\u5C04\u8272\uFF08\u5982\u7329\u7D05\u821E\u53F0\u4E0A\u7684\u51B0\u767D\u5E7E\u4F55\u96F7\u5C04\u7DB2\uFF09
    vec3 defCol = mix(uC1 * 1.35, mix(uC2 * 1.35, vec3(0.3, 0.92, 1.0), 0.35), vAlt);
    vec3 scriptCol = mix(uLaserCol * 1.35, vec3(1.12, 1.16, 1.22), vAlt * 0.38);
    vec3 base = mix(defCol, scriptCol, uLaserMix);
    float core = pow(clamp(vCore, 0.0, 1.0), 2.2);
    vec3 col = mix(base, vec3(1.15, 1.18, 1.25), core * 0.65);
    float shimmer = 0.86 + 0.14 * sin(vT * 38.0 - uTime * 14.0 + vAlt * 6.28);
    float a = uI * (0.45 + 0.85 * core) * shimmer * pow(1.0 - vT, 1.05) * smoothstep(0.0, 0.015, vT) * mix(0.45, 1.0, fogK(vD));
    float gain = mix(min(0.95, a), min(3.2, a * 2.35), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`,om=`
  attribute float aAlt;
  varying vec2 vUv; varying float vD; varying float vAlt;
  void main() {
    vUv = uv;
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,R2=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix;
  ${jn}
  void main() {
    // \u6247\u5F62\u5E7E\u4F55\uFF08\u5E95\u908A\u7A84\u3001\u4E0A\u908A\u5C55\u958B\uFF09\uFF1AvUv.y = 0 \u5728\u767C\u5C04\u7AEF\uFF0C1 \u5728\u9060\u7AEF
    float spread = mix(0.06, 1.0, vUv.y);
    float x = (vUv.x - 0.5) * 2.0;
    if (abs(x) > spread) discard;
    float nx = x / max(spread, 0.01);
    float edge = 1.0 - smoothstep(0.75, 1.0, abs(nx));
    // \u9AD8\u983B\u6383\u63CF\u96F7\u5C04\u5149\u7DDA\u7D0B\uFF08\u591A\u9053\u7D30\u5C04\u7DDA\u5728\u8584\u9727\u6247\u9762\u4E2D\u9583\u52D5\uFF09
    float rays = pow(0.5 + 0.5 * sin(nx * 28.0 + uTime * (1.8 + vAlt) + vAlt * 4.0), 4.0);
    float fine = pow(0.5 + 0.5 * sin(nx * 74.0 - uTime * 3.6), 6.0);
    float fall = smoothstep(0.0, 0.04, vUv.y) * pow(1.0 - vUv.y, 1.25);
    vec3 defCol = mix(uC1 * 1.3, mix(uC2, vec3(0.25, 0.95, 1.0), 0.4), vAlt * 0.5);
    vec3 base = mix(defCol, uLaserCol * 1.28, uLaserMix);
    vec3 col = mix(base, vec3(1.15), fine * 0.55);
    float a = uI * edge * fall * (0.09 + 0.28 * rays + 0.32 * fine) * mix(0.45, 1.0, fogK(vD));
    float gain = mix(min(0.65, a), min(1.9, a * 1.45), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`,P2=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uHdr, uLaserMix;
  ${jn}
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
  }`;function I2({venue:i,seats:t=[],front:e,zBack:n}){let s=i&&i.floor&&i.floor.w?i.floor.w/2:48,r=i&&i.floor&&i.floor.d?i.floor.d/2:Math.abs(n||90),a=Math.max(0,r-s),o=1/0,l=0,c=!1;for(let S=0;S<t.length;S++){let T=t[S];if(T.kind!=="floor")continue;c=!0,T.z<o&&(o=T.z);let f=Math.max(-a,Math.min(a,T.z)),v=Math.hypot(T.x,T.z-f);v>l&&(l=v)}c||(l=s*.84,o=e+5);let u=Math.min(s-1.5,Math.max(l+1.5,(l+s)/2)),p=Math.min(o-2.2,(e+o)/2),h=Math.max(0,-a-p),d=Math.sqrt(Math.max(1,u*u-h*h)),m=Math.asin(Math.min(.95,h/u)),y=[],x=(S,T,f,v,_,D)=>{for(let C=0;C<D;C++){let N=v+(_-v)*(C/D);y.push([S+Math.cos(N)*f,T+Math.sin(N)*f])}};for(let S=0;S<24;S++)y.push([-d+2*d*S/24,p]);m>.01&&x(0,-a,u,-m,0,10);for(let S=0;S<24;S++)y.push([u,-a+2*a*S/24]);x(0,a,u,0,Math.PI,48);for(let S=0;S<24;S++)y.push([-u,a-2*a*S/24]);m>.01&&x(0,-a,u,Math.PI,Math.PI+m,10);let g=[0];for(let S=0;S<y.length;S++){let T=y[S],f=y[(S+1)%y.length];g.push(g[S]+Math.hypot(f[0]-T[0],f[1]-T[1]))}let w=g[y.length]||1;function b(S){let T=(S%1+1)%1*w,f=0,v=y.length;for(;v-f>1;){let U=f+v>>1;g[U]<=T?f=U:v=U}let _=y[f],D=y[(f+1)%y.length],C=g[f+1]-g[f]||1,N=(T-g[f])/C;return{x:_[0]+(D[0]-_[0])*N,z:_[1]+(D[1]-_[1])*N,yaw:Math.atan2(D[0]-_[0],D[1]-_[1])}}return{rx:u,zFront:p,total:w,at:b}}function L2({venue:i,front:t,zBack:e}){let n=Math.min(48,i.floor.w*.42),s=Math.min(54,(e-t)*.42),r=t+s+8;return{rx:n,rz:s,cz:r,at(a){let o=a*Math.PI*2;return{x:Math.sin(o)*n,y:22+Math.sin(o*2)*1.8,z:r-Math.cos(o)*s}}}}function lm({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:a,trussY:o,zBack:l,venue:c,seats:u=[],fxCfg:p={},roofY:h=null,mobile:d=!1,reduce:m=!1,silhouetteTex:y,glowTex:x}){let g=p||{},w=new Sn;i.add(w);let b=new dn,S=null,T=0;if(g.splitScreen&&s){let{sc:Ft,pos:Xt}=s,Dt=Ft.w/2+.15,Jt=new Dn({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),ae=new en({color:"#5fd4ff",transparent:!0,opacity:.8,blending:vn}),fe=Wt=>{let te=new Sn,re=new ue(new He(Dt,Ft.h+.2,.14),Jt);te.add(re);let he=new ue(new De(.18,Ft.h),ae);return he.position.set(-Wt*(Dt/2-.09),0,.09),te.add(he),te.position.set(Xt.x+Wt*(Dt/2),Xt.y,Xt.z+.12),t.add(te),{g:te,side:Wt,x0:Xt.x+Wt*(Dt/2),travel:Dt+1.4}};S={list:[fe(-1),fe(1)],seamMat:ae,doorMat:Jt}}let f={uWater:{value:0}},v=null,_=!1,D=0,C=0;function N(){if(_||!g.water)return;_=!0;let Ft=new Ae({uniforms:{...e,...f},transparent:!0,depthWrite:!1,blending:vn,side:qe,vertexShader:T2,fragmentShader:A2}),Xt=new De(1,1);Xt.translate(0,.5,0);let Dt=d?4:6;v=new mn(Xt,Ft,Dt);for(let Jt=0;Jt<Dt;Jt++){let ae=(Jt+.5)/Dt-.5;b.position.set(ae*(n.w*.78),n.h,a-.45),b.rotation.set(0,0,0),b.scale.set(2.8,12.5,1),b.updateMatrix(),v.setMatrixAt(Jt,b.matrix)}v.instanceMatrix.needsUpdate=!0,v.visible=!1,v.frustumCulled=!1,v.raycast=Au,w.add(v)}let U={uI:{value:0},uLaserCol:{value:new Zt("#dceeff")},uLaserMix:{value:0}},O=null,R=null,z=null,V=[],K=!1;function xt(){if(K||!g.lasers)return;K=!0;let Ft=d?16:24,Xt=new hn(.04,.22,140,6,1,!0);Xt.translate(0,-70,0);let Dt=new Float32Array(Ft);for(let Wt=0;Wt<Ft;Wt++){let te=Wt/(Ft-1)*2-1;Dt[Wt]=Wt%2?1:0,V.push({k:te,x:te*(n.w*.48),y:o-.15,z:r.z+1.5})}Xt.setAttribute("aAlt",new $e(Dt,1));let Jt=new Ae({uniforms:{...e,...U},...mi,side:qe,vertexShader:E2,fragmentShader:C2});O=new mn(Xt,Jt,Ft),O.visible=!1,O.frustumCulled=!1,O.raycast=Au,w.add(O);let ae=new De(110,125);ae.translate(0,62.5,0),ae.setAttribute("aAlt",new $e(new Float32Array([0,.5,1]),1));let fe=new Ae({uniforms:{...e,...U},...mi,side:qe,vertexShader:om,fragmentShader:R2});if(R=new mn(ae,fe,3),R.visible=!1,R.frustumCulled=!1,R.raycast=Au,w.add(R),h){let Wt=new De(2.6,2.6);Wt.rotateX(Math.PI/2),Wt.setAttribute("aAlt",new $e(Dt.slice(),1));let te=new Ae({uniforms:{...e,...U},...mi,side:qe,vertexShader:om,fragmentShader:P2});z=new mn(Wt,te,Ft),z.visible=!1,z.frustumCulled=!1,z.raycast=Au,w.add(z)}}let j=null,G=!1,P=!1,yt=0,mt=null,nt=null,ot=null,lt=null,Pt=g.roam||"";function J(){if(!(G||!Pt)){if(G=!0,Pt==="balloon"){j=new Sn,nt=new Dn({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let Ft=new ue(new mo(4.2,20,14),nt);Ft.position.y=6.2,j.add(Ft),mt=new Di(new Si({map:x,color:"#5fd4ff",transparent:!0,opacity:.5,blending:vn,depthWrite:!1})),mt.scale.set(14,14,1),mt.position.y=6.2,j.add(mt);let Xt=new en({color:"#cbd5e1"});for(let[ae,fe]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let Wt=new ue(new hn(.03,.03,3.2,4),Xt);Wt.position.set(ae,2.5,fe),j.add(Wt)}let Dt=new ue(new He(2.1,1.1,2.1),new Dn({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));Dt.position.y=.55,j.add(Dt);let Jt=new Di(new Si({map:y,transparent:!0,depthWrite:!1}));Jt.scale.set(1.25,2.1,1),Jt.position.set(0,1.55,0),j.add(Jt),j.visible=!1,i.add(j)}else if(Pt==="cart"){ot=I2({venue:c,seats:u,front:a,zBack:l}),j=new Sn,nt=new Dn({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let Ft=new ue(new He(2.2,1.4,3.4),nt);Ft.position.y=.7,j.add(Ft);let Xt=new ue(new He(2.35,.16,3.55),new en({color:"#7dd3fc"}));Xt.position.y=1.42,j.add(Xt),mt=new Di(new Si({map:x,color:"#5fd4ff",transparent:!0,opacity:.45,blending:vn,depthWrite:!1})),mt.scale.set(8,8,1),mt.position.y=2.4,j.add(mt);let Dt=new Di(new Si({map:y,transparent:!0,depthWrite:!1}));Dt.scale.set(1.25,2.1,1),Dt.position.set(0,2.45,0),j.add(Dt),j.visible=!1,i.add(j)}}}function Vt(Ft){if(j){if(Pt==="balloon"){lt=lt||L2({venue:c,front:a,zBack:l});let Xt=lt.at(Ft);j.position.set(Xt.x,Xt.y,Xt.z)}else if(Pt==="cart"&&ot){let Xt=ot.at(Ft);j.position.set(Xt.x,.05,Xt.z),j.rotation.y=Xt.yaw}}}function ne(Ft){return Pt?(P=!!Ft,P&&(J(),Vt(yt)),P):!1}function Ht(Ft,Xt,Dt,Jt,ae=1,fe=null){if(S){T+=((Xt?1:0)-T)*Math.min(1,Ft*(m?40:1.8));let re=T<.5?2*T*T:1-Math.pow(-2*T+2,2)/2;S.list.forEach(he=>{he.g.position.x=he.x0+he.side*he.travel*re,he.g.visible=T<.995}),S.seamMat.color.copy(e.uC1.value),S.seamMat.opacity=(1-re)*(.45+.45*(1-Jt))}let Wt=Xt||Jt<.98;if(g.water&&(Wt||D>.02)){N(),Wt&&e.uFireK.value>.1&&(C=Math.max(C,2.4)),C>0&&(C=Math.max(0,C-Ft));let te=Wt&&Dt?Math.max(e.uFireK.value,C>0?Math.min(1,C*.8):0,Dt.raise>.65?(Dt.raise-.55)*1.6:0):0;D+=(te-D)*Math.min(1,Ft*(te>D?7:2.6)),f.uWater.value=D,v&&(v.visible=D>.02)}if(g.lasers&&(Wt||K)){Wt&&xt();let te=Wt&&Dt,re=Dt&&Dt.t||0,he=Dt&&Dt.hit||0,de=Dt&&Dt.raise||0,be=e.uFireK.value,$=te?wn.clamp(.24+he*.36+de*.36+be*.45,0,1)*ae:0;if(O){let _e=$>.04;if(O.visible=_e,R&&(R.visible=_e),z&&(z.visible=_e),U.uI.value=$,fe&&fe.laserCol?(U.uLaserCol.value.set(fe.laserCol),U.uLaserMix.value=1):U.uLaserMix.value=0,_e){let ge=!!(fe&&fe.preset==="lattice");b.scale.set(1,1,1);for(let oe=0;oe<V.length;oe++){let zt=V[oe],It=m?0:Math.sin(re*(ge?1.15:.95)+zt.k*2.2)*(ge?.16:.32),Yt=oe%2?1:-1,jt=ge?-Math.PI*.61-oe%3*.085-Math.cos((m?0:re*.7)+oe)*.06:-Math.PI*.68-Math.cos((m?0:re*.58)+Math.abs(zt.k)*1.6)*.16,L=ge?Yt*(.72+Math.abs(zt.k)*.34)+It:zt.k*.58+It,M=ge?Yt*.52+zt.k*.18:zt.k*.4;if(b.position.set(zt.x,zt.y,zt.z),b.rotation.set(jt,L,M),b.updateMatrix(),O.setMatrixAt(oe,b.matrix),z&&h){let k=-b.matrix.elements[4],ut=-b.matrix.elements[5],tt=-b.matrix.elements[6];if(ut>.08){let Rt=h(zt.x,zt.z+35),Ot=Math.min(130,Math.max(10,(Rt-zt.y)/ut)),Mt=zt.x+k*Ot,Ct=zt.z+tt*Ot;Rt=h(Mt,Ct),b.position.set(Mt,Rt-.25,Ct),b.rotation.set(0,0,0),b.scale.setScalar(1+he*.5),b.updateMatrix(),z.setMatrixAt(oe,b.matrix),b.scale.set(1,1,1)}}}if(O.instanceMatrix.needsUpdate=!0,z&&(z.instanceMatrix.needsUpdate=!0),R){let oe=m?0:re;for(let zt=0;zt<3;zt++){let It=zt-1;b.position.set(It*(n.w*.22),o-.3,r.z+1.8),b.rotation.set(Math.PI*.41+Math.sin(oe*.52+zt*2.1)*.09,It*.24+Math.cos(oe*.38+zt)*.14,Math.sin(oe*.45+zt*1.7)*.18),b.scale.set(1,1,1),b.updateMatrix(),R.setMatrixAt(zt,b.matrix)}R.instanceMatrix.needsUpdate=!0}}}}if(Pt&&(P||G)){let te=P&&Wt;if(te&&J(),j&&(j.visible=te,te)){m||(yt=(yt+Ft/46)%1),Vt(yt);let re=e.uC1.value;nt&&nt.emissive.copy(re),mt&&mt.material.color.copy(re)}}}return{update:Ht,setRoam:ne,triggerWater(){g.water&&(N(),C=2.4)},isRoam:()=>P&&!!Pt,roamKind:()=>Pt,state:()=>({doors:S?+T.toFixed(2):null,water:g.water?+D.toFixed(2):null,lasers:O&&O.visible?V.length:0,roam:P&&Pt?Pt:null})}}var D2=`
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
  }`,N2=`
  uniform vec3 uStageCol; uniform float uFireK, uWarmHeat, uHdr;
  varying float vAlpha; varying float vD;
  ${jn}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uStageCol, vec3(0.84, 0.95, 1.0), 0.45), vec3(1.0, 0.72, 0.35), uWarmHeat * 0.65);
    col = mix(col, vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    float gain = mix(1.0, 1.6, uHdr);
    gl_FragColor = vec4(col * gain, g * vAlpha * fogK(vD));
    #include <colorspace_fragment>
  }`,cm=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,U2=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer, uWarmHeat, uBlackout, uHdr;
  ${jn}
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
  }`,F2=`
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
  }`,O2=`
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
  }`,B2=`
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
    vDir = pow(max(0.0, dot(vec3(0.0, -0.25, 0.97), normalize(cameraPosition - w.xyz))), 1.5);
    mv.xy += position.xy * (aMode < 0.5 ? vec2(uSize * 2.15, uSize * 1.65) : vec2(uSize * 1.75, uSize * 0.72));
    gl_Position = projectionMatrix * mv;
  }`,z2=`
  varying vec2 vP; varying float vMode; varying float vD; varying float vDir;
  uniform vec3 uStageCol; uniform float uHouse, uThermal, uStrobe, uHdr;
  ${jn}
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
      float power = pow(uThermal, 1.5) * (0.14 + 0.86 * vDir);
      vec3 baseT = tungsten(uThermal);
      col = mix(baseT, vec3(1.0, 0.86, 0.56), bulb * uThermal * 0.65);
      a = bulb * min(1.15, power * 1.65 + uThermal * 0.22) + (halo * 0.48 + streak * 0.28 + wash * 0.24) * power;
      float hdrBoost = mix(1.0, 1.48, uHdr);
      a *= edge * (1.0 - uHouse) * mix(0.45, 1.0, fogK(vD));
      float gain = mix(min(1.0, a), min(2.15, a * hdrBoost), uHdr);
      gl_FragColor = vec4(col * gain, min(1.0, gain));
    } else {
      // JDC1 \u6DF7\u5408\u51B7\u767D\u983B\u9583\u689D\uFF1A\u8D85\u9AD8\u80FD\u6A6B\u5411\u9583\u5149\u7BA1\uFF0B\u96FB\u5149\u8272\u908A\u6688
      float bar = exp(-pow(abs(vP.y) * 8.5, 2.0)) * (1.0 - smoothstep(0.44, 0.58, abs(vP.x)));
      float halo = exp(-rr * 4.5);
      col = mix(mix(uStageCol, vec3(0.86, 0.94, 1.0), 0.55), vec3(1.15), bar);
      a = (bar * 1.35 + halo * 0.5) * uStrobe * (0.3 + 0.7 * vDir) * edge * (1.0 - uHouse) * mix(0.45, 1.0, fogK(vD));
      float gain = mix(min(1.0, a), min(3.6, a * 2.5), uHdr);
      gl_FragColor = vec4(col * gain, min(1.0, gain));
    }
    #include <colorspace_fragment>
  }`,k2=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uFireK, uHouse, uBack, uWarmHeat, uHdr;
  ${jn}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 p = vec2(vUv.x * 2.0 - 1.0, vUv.y);
    float shape = exp(-p.x * p.x * 2.8) * smoothstep(0.0, 0.05, p.y) * pow(1.0 - p.y, 1.15) * (1.0 - smoothstep(0.82, 1.0, abs(p.x)));
    if (shape < 0.004) discard;
    // \u5F9E\u7C60\u5B50\u5F8C\u65B9\u4E2D\u5FC3\uFF08Ado \u80CC\u5F8C\uFF09\u5411\u5916\u767C\u6563\u7684\u4E01\u9054\u723E\u5149\u67F1\uFF08God Rays\uFF09
    vec2 fromAdo = vec2(p.x * 1.4, p.y - 0.16);
    float ang = atan(fromAdo.x, max(0.04, fromAdo.y));
    float rays = 0.65 + 0.35 * pow(0.5 + 0.5 * sin(ang * 14.0 + sin(uTime * 0.45) * 0.8), 2.0);
    float coreBack = exp(-dot(fromAdo * vec2(2.2, 2.6), fromAdo * vec2(2.2, 2.6)));
    float m = vn(vec2(vUv.x * 5.0 + uTime * 0.06, vUv.y * 3.0 - uTime * 0.16)) * 0.62 + vn(vUv * vec2(11.0, 6.0) - uTime * vec2(0.08, 0.22)) * 0.38;
    vec3 col = mix(uStageCol * 1.25, vec3(1.05, 0.98, 0.94), coreBack * 0.55);
    col = mix(col, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.25);
    col = mix(col, vec3(1.0, 0.5, 0.2), uFireK * 0.62);
    float a = (shape * (0.36 + 0.62 * m) * rays + coreBack * 0.34) * uBack * (0.36 + uHit * 0.1) * (1.0 - uHouse) * mix(0.5, 1.0, fogK(vD));
    float gain = mix(min(0.75, a), min(1.25, a * 1.05), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`;function um({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:a,venue:o,towers:l=[],backHaze:c=null,mobile:u=!1,reduce:p=!1,glowTex:h}){let d=u?180:380,m=u?140:280,y=!1,x=null,g=null,w=null,b=[],S=null,T=null,f=null,v=null,_=null,D=null,C=null,N=null,U=null,O=null,R=u?1:2,z=99,V=0,K=-99,xt=new Zt,j=new Zt("#ffffff");function G(){y&&(x.visible=!p&&R>=1,g.setDrawRange(0,R>=2?d:Math.round(d*.55)),b[0].visible=R>=1,b[1].visible=R>=2,R<1&&D&&(D.visible=!1),S.instanceCount=R>=2?m:Math.round(m*.6))}function P(){if(y)return;y=!0;let ot=new Sn;i.add(ot);let lt=o.floor.w,Pt=Math.min(95,Math.abs(a-s)+18),J=Math.max(16,r+4);g=new pn;let Vt=new Float32Array(d*3),ne=new Float32Array(d*3),Ht=1337,Ft=()=>(Ht=Ht*16807%2147483647)/2147483647;for(let tt=0;tt<d;tt++)Vt[tt*3]=(Ft()-.5)*lt*1.15,Vt[tt*3+1]=Ft()*J,Vt[tt*3+2]=s-6+Ft()*Pt,ne[tt*3]=Ft(),ne[tt*3+1]=Ft(),ne[tt*3+2]=Ft();g.setAttribute("position",new Bn(Vt,3)),g.setAttribute("aSeed",new Bn(ne,3)),w={uPR:{value:1},uSpan:{value:[lt,J]}};let Xt=new Ae({uniforms:{...e,...w},transparent:!0,depthWrite:!1,blending:vn,vertexShader:D2,fragmentShader:N2});x=new cr(g,Xt),x.frustumCulled=!1,x.layers.set(2),ot.add(x);let Dt=Math.min(lt*.95,n.w*1.85),Jt=Math.min(36,Math.max(20,Pt*.42)),ae=new De(Dt,Jt);for(let tt=0;tt<2;tt++){let Rt=new Ae({uniforms:{...e,uLayer:{value:tt}},transparent:!0,depthWrite:!1,blending:vn,side:qe,vertexShader:cm,fragmentShader:U2}),Ot=new ue(ae,Rt);Ot.rotation.x=-Math.PI/2,Ot.position.set(0,n.h+.35+tt*1.75,s+Jt*.32-4),Ot.layers.set(2),ot.add(Ot),b.push(Ot)}let fe=new De(1,1,1,6);S=new Ni,S.index=fe.index,S.attributes.position=fe.attributes.position;let Wt=new Float32Array(m*3),te=new Float32Array(m*3),re=new Float32Array(m*4);for(let tt=0;tt<m;tt++){let Rt=tt%4-1.5;Wt[tt*3]=Rt*(n.w*.24)+(Ft()-.5)*1.4,Wt[tt*3+1]=n.h+.3,Wt[tt*3+2]=s-.3,te[tt*3]=Rt*3.8+(Ft()-.5)*14,te[tt*3+1]=14+Ft()*13,te[tt*3+2]=9+Ft()*24,re[tt*4]=Ft()*Math.PI*2,re[tt*4+1]=3.2+Ft()*5.5,re[tt*4+2]=Ft(),re[tt*4+3]=Ft()*.28}S.setAttribute("aOrigin",new $e(Wt,3)),S.setAttribute("aVel",new $e(te,3)),S.setAttribute("aMisc",new $e(re,4)),S.instanceCount=m,T={uAge:{value:99}};let he=new Ae({uniforms:{...e,...T},transparent:!0,depthWrite:!1,side:qe,vertexShader:F2,fragmentShader:O2});f=new ue(S,he),f.frustumCulled=!1,f.visible=!1,ot.add(f);let de=u?6:8,be=u?3:5,$=de+be+l.length,_e=new De(2,2),ge=new Ni;ge.index=_e.index,ge.attributes.position=_e.attributes.position,ge.attributes.uv=_e.attributes.uv;let oe=new Float32Array($*3),zt=new Float32Array($);for(let tt=0;tt<de;tt++)oe.set([((tt+.5)/de-.5)*n.w*.88,r+.12,s+.2],tt*3);for(let tt=0;tt<be;tt++)oe.set([((tt+.5)/be-.5)*n.w*.7,r+.28,s-.15],(de+tt)*3);l.forEach((tt,Rt)=>oe.set(tt,(de+be+Rt)*3)),zt.fill(1,de),ge.setAttribute("aPos",new $e(oe,3)),ge.setAttribute("aMode",new $e(zt,1)),ge.instanceCount=$,_={uSize:{value:Math.max(1.8,Math.min(3,n.w*.06))},uThermal:{value:0},uStrobe:{value:0}};let It=new Ae({uniforms:{...e,..._},...mi,vertexShader:B2,fragmentShader:z2});v=new ue(ge,It),v.frustumCulled=!1,v.renderOrder=4,v.layers.set(2),ot.add(v),c&&(C={uBack:{value:0}},D=new ue(new De(c.w,c.h),new Ae({uniforms:{...e,...C},...mi,side:qe,vertexShader:cm,fragmentShader:k2})),D.position.set(c.x,c.y+c.h/2,c.z),D.visible=!1,D.raycast=()=>{},ot.add(D)),N=new Sn,N.visible=!1,N.layers.set(2);let Yt=new ue(new hn(.0165,.0145,.13,14),new Dn({color:"#121622",roughness:.48,metalness:.4}));Yt.position.y=.065;let jt=new ue(new hn(.0205,.0175,.022,14),new Dn({color:"#cbd5e1",roughness:.22,metalness:.88}));jt.position.y=.134;let L={uStickCol:{value:new Zt("#02b4f5")},uBoost:{value:0},uHdr:e.uHdr};U=new Ae({uniforms:L,vertexShader:`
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
        void main() {
          float ndv = abs(dot(normalize(vN), normalize(vV)));
          // \u4E2D\u5FC3\u9AD8\u4EAE LED \u5C0E\u5149\u82AF\uFF0B\u5916\u5C64\u78E8\u7802\u58D3\u514B\u529B\u98FD\u548C\u8272\uFF0B\u83F2\u6D85\u723E\u73BB\u7483\u53CD\u5149\u908A
          float core = pow(ndv, 2.8);
          float rim = pow(1.0 - ndv, 2.6);
          float grad = mix(1.15, 0.82, smoothstep(0.0, 1.0, vUv.y));
          vec3 col = mix(uStickCol * 1.15, vec3(1.0), core * (0.42 + uBoost * 0.28)) * grad + mix(uStickCol, vec3(1.0), 0.5) * rim * 0.35;
          float gain = mix(1.0, 1.38 + uBoost * 0.45, uHdr);
          gl_FragColor = vec4(col * gain, 1.0);
          #include <colorspace_fragment>
        }`}),U.userData={u:L};let M=new ue(new hn(.0185,.0175,.215,16),U);M.position.y=.252;let k=new ue(new hn(.013,.0185,.022,16),U);k.position.y=.37,O=new en({map:h,color:"#02b4f5",transparent:!0,opacity:.42,blending:vn,depthWrite:!1,side:qe});let ut=new ue(new De(.28,.4),O);ut.position.set(0,.255,-.012),N.add(Yt,jt,M,k,ut),N.traverse(tt=>{tt.layers.set(2),tt.renderOrder=8}),t.add(N),t.parent||i.add(t),G()}function yt(){p||(P(),z=0,T.uAge.value=0,f.visible=!0)}function mt(){V=Math.min(1,V+.85)}function nt(ot,lt,Pt,{house:J,mode:Vt,cmp:ne,pr:Ht,light:Ft}){let Xt=lt&&J<.92;if(!y){if(!Xt&&z>=11)return;P()}w.uPR.value=Ht||1,V=Math.max(0,V-ot*3.4),z<11?(z+=ot,T.uAge.value=z,f.visible=z<10.6):f.visible=!1,_.uThermal.value=Xt&&Ft?Ft.blinderThermal:0,_.uStrobe.value=Xt&&Ft&&!p?Ft.strobe:0,v.visible=_.uThermal.value>0||_.uStrobe.value>0,D&&(C.uBack.value=Ft?Ft.back:0,D.visible=Xt&&R>=1&&C.uBack.value>.02),R>=1&&(b[0].visible=Xt,b[1].visible=Xt&&R>=2),x.visible=Xt&&!p&&R>=1,Xt&&Pt&&(Pt.fire||Pt.raise>.88&&Pt.hit>.72)&&(Pt.t-K>15||z>10.5)&&(K=Pt.t,yt());let Dt=Xt&&Vt==="seat"&&!ne;if(N.visible=Dt,Dt&&Pt){let Jt=p?0:Math.sin(Pt.swing*Math.PI),ae=Pt.hit||0,fe=Pt.raise||0,Wt=V*.11+fe*.04;N.position.set(.24-Jt*.018,-.34+Math.abs(Jt)*.038+ae*.016+Wt,-.52),N.rotation.set(.18-Jt*.34-V*.45-fe*.14,-.14,.24-Jt*.18),xt.copy(e.uC1.value),U.userData.u.uStickCol.value.copy(xt),U.userData.u.uBoost.value=Math.min(1,ae*.45+V*.75),O.color.copy(xt),O.opacity=.34+ae*.2+fe*.14+V*.24}}return{update:nt,launchConfetti:yt,pump:mt,setTier(ot){R=Math.max(0,Math.min(2,ot)),G()},state(){return{tier:R,confetti:y?f.visible:!1,blinders:y?v.visible:!1,thermal:y?+_.uThermal.value.toFixed(2):0,penlight:y?N.visible:!1,haze:y?b.filter(ot=>ot.visible).length:0}}}}var Gf=new De(1,1);function Wf(i,t){let e=new Ni;return e.index=Gf.index,e.setAttribute("position",Gf.getAttribute("position")),e.setAttribute("uv",Gf.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new $e(new Float32Array(t*s),s))),e}var Vf=`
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
`,hm=`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
  float bodySize() { return aMeta.y / 1.65; }                   // \u8207 headGeoC \u7684 aSeed.w \u4E00\u81F4\uFF0C\u78BA\u4FDD\u624B\u71C8\u8207\u624B\u81C2 1:1 \u9396\u5408
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`,H2=`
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
`,G2=`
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
`;function fm(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=a=>`vec3(${a.map(o=>o.toFixed(3)).join(", ")})`,r=t?`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec2 o = localP * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec3 w = aBase + vec3(localP, 0.0) * aSeed.w;`;return new Ae({uniforms:i,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      varying vec2 vHand;
      ${Vf}
      ${t?hm:""}
      void main() {
        ${t?"if (isSkipped(aBase)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }":""}
        ${r}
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
      ${jn}
      ${Vf}
      ${H2}
      ${n?G2:""}
      void main() {
        float kind = hairKind(vSeed);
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
        if (d > 0.0) discard;
        // \u52FE\u908A\uFF1A\u982D\u9802\u3001\u80A9\u8180\u4E0A\u7DE3\u8207\u624B\u81C2\u5916\u5074\u8F2A\u5ED3
        float edge = smoothstep(.5, .7, vP.y) + .5 * smoothstep(.18, .3, vP.y) * smoothstep(.4, .33, vP.y);
        float rim = smoothstep(-.03, 0.0, d) * edge;
        float topEdge = smoothstep(-.045, 0.0, d) * smoothstep(.35, .69, vP.y);
        // 1. \u81EA\u5DF1\u624B\u71C8\u7167\u4EAE\u62F3\u982D\u908A\u7DE3\u8207\u5074\u81C9\u8F2A\u5ED3\uFF08\u50C5\u52FE\u52D2\u5916\u7DE3\uFF0C\u907F\u514D\u624B\u81C2\u4E2D\u9593\u6CDB\u6210\u5BE6\u5FC3\u4EAE\u584A\uFF09
        float nearHand = exp(-length(vP - vHand) * 16.0) * armShow;
        float outlineRim = smoothstep(-.018, 0.0, d);
        vec3 glow = vCol * (rim * (.16 + uRaise * .26 + uHit * .1) + nearHand * (.34 + uHit * .18) * outlineRim) * uBright * fogK(vD);
        // 2. \u821E\u53F0\u5149\u8207\u6696\u93A2\u7D72\u76F2\u9583\u6383\u904E\u5168\u5834\u89C0\u773E\u5E2D\u982D\u9802\u3001\u80A9\u8180\u8207\u624B\u81C2\u6700\u5916\u7DE3\u8F2A\u5ED3\u7DDA
        float live = (1.0 - uBlackout)${n?" * (1.0 - uHouse)":""};
        float closeGuard = smoothstep(0.6, 2.2, vD);
        float wave = pow(0.5 + 0.5 * sin(vW.x * 0.085 + vW.z * 0.04 - uBeamSweep * 1.6), 4.0);
        float stageFade = exp(-max(0.0, vW.z + 40.0) * 0.0085);
        float armRim = smoothstep(-.014, 0.0, arm) * step(arm, body + .01) * .32 * (0.35 + 0.65 * closeGuard);
        vec3 stageWash = uStageCol * (topEdge + armRim) * (0.12 + 0.32 * wave + uHit * 0.12) * stageFade;
        vec3 warmWash = vec3(1.0, 0.64, 0.24) * ((topEdge + armRim * .45) * 0.38 + rim * 0.14) * uWarmHeat * (0.45 + 0.55 * stageFade) * (0.28 + 0.72 * closeGuard);
        vec3 strobeRim = vec3(0.92, 0.96, 1.0) * (topEdge + armRim) * uStrobeK * 0.52;
        vec3 col = ${s(e)} + glow + (stageWash + warmWash + strobeRim) * live;
        ${n?`if (uHouse > 0.0) { vec3 dr = body < arm ? dressed(vP, kind, hair, skin, torso, vSeed, vLit, vD, ${s(n)}) : vec3(.10, .11, .14); col = mix(col, dr, uHouse); }`:""}
        if (uHdr > 0.5) col = pow(max(col, vec3(0.0)), vec3(2.2));
        gl_FragColor = vec4(col, 1.0);
      }`})}function dm(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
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
        vec3 w = grip + vec3(m.x * aSeed.w, 0.0, 0.0) + axis * (m.y * aSeed.w);`,s=t?" varying float vFar;":"";return new Ae({uniforms:i,transparent:!0,depthWrite:!1,blending:vn,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      const vec2 SIZE = vec2(.36, .36);
      ${jn}
      ${Vf}
      ${t?hm:""}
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
        if (uHdr > 0.5) { col = pow(max(col, vec3(0.0)), vec3(1.75)) * (0.95 + core * 0.34 * ${t?"smoothstep(0.0, 0.25, vFar)":"1.0"}); a *= 0.84; }
        gl_FragColor = vec4(col, a);
      }`})}function ha(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],a=e-s[1],o=r*r+a*a;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(o,c*c)))}}return n.y0+(n.k||0)*o}var Go=(i,t)=>i*65536+t;function Eu(){let i=new Map;return{map:i,add(t,e,n){let s=Go(Math.floor(t/4),Math.floor(e/4)),r=i.get(s);r?(r.list.push(n),n.y<r.minY&&(r.minY=n.y),n.y>r.maxY&&(r.maxY=n.y)):i.set(s,{list:[n],minY:n.y,maxY:n.y})},near(t,e,n,s){let r=Math.floor((t-n)/4),a=Math.floor((t+n)/4),o=Math.floor((e-n)/4),l=Math.floor((e+n)/4);for(let c=r;c<=a;c++)for(let u=o;u<=l;u++){let p=i.get(Go(c,u));if(p){let h=p.list;for(let d=0;d<h.length;d++)if(s(h[d]))return!0}}return!1}}}var pm=i=>`${i.block}|${i.yaw.toFixed(2)}`;function Cu(i){let t=Eu(),e=new Map;for(let f=0;f<i.length;f++){let v=i[f];if(t.add(v.x,v.z,v),v.kind==="floor")continue;let _=pm(v),D=e.get(_);D||e.set(_,D=new Map);let C=D.get(v.row);C||D.set(v.row,C={block:v.block,row:v.row,y:v.y,yaw:v.yaw,ax:Math.cos(v.yaw),az:-Math.sin(v.yaw),nx:Math.sin(v.yaw),nz:Math.cos(v.yaw),t0:1/0,t1:-1/0,v:0,n:0});let N=v.x*C.ax+v.z*C.az;N<C.t0&&(C.t0=N),N>C.t1&&(C.t1=N),C.v+=v.x*C.nx+v.z*C.nz,C.n++}let n=[],s=[];for(let[f,v]of e){let _=[...v.values()].sort((C,N)=>C.y-N.y),D={key:f,rows:_};_.forEach((C,N)=>{C.v/=C.n,C.i=N,C.part=D,C.link=[null,null],C.grounded=!1,s.push(C)}),n.push(D)}let r=new Map;for(let f of s){let v=`${f.yaw.toFixed(2)}|${f.y.toFixed(1)}`,_=r.get(v);_?_.push(f):r.set(v,[f])}for(let f of s)f.inside=r.get(`${f.yaw.toFixed(2)}|${f.y.toFixed(1)}`).some(v=>v.part!==f.part&&Math.abs(v.v-f.v)<.25&&v.t0<f.t0&&v.t1>f.t1);for(let f of n)f.inside=f.rows.every(v=>v.inside);let a=(f,v,_=0)=>[f.ax*v+f.nx*(f.v+_),f.az*v+f.nz*(f.v+_)];function o(f,v,_,D,C,N){let U=Math.cos(_),O=-Math.sin(_),R=Math.sin(_),z=Math.cos(_),V=Math.hypot(D,C)+.3,K=N-.4,xt=Math.floor((f-V)/4),j=Math.floor((f+V)/4),G=Math.floor((v-V)/4),P=Math.floor((v+V)/4),yt=t.map,mt=D+.25,nt=C+.25,ot=-1/0;for(let lt=xt;lt<=j;lt++)for(let Pt=G;Pt<=P;Pt++){let J=yt.get(Go(lt,Pt));if(!J||J.minY>K||J.maxY<=ot)continue;let Vt=J.list;for(let ne=0;ne<Vt.length;ne++){let Ht=Vt[ne];if(Ht.y>K||Ht.y<=ot)continue;let Ft=Ht.x-f,Xt=Ht.z-v;Math.abs(Ft*U+Xt*O)<mt&&Math.abs(Ft*R+Xt*z)<nt&&(ot=Ht.y)}}return ot}function l(f,v,_,D,C,N,U){let O=Math.cos(_),R=-Math.sin(_),z=Math.sin(_),V=Math.cos(_),K=Math.hypot(D,C)+.3,xt=Math.floor((f-K)/4),j=Math.floor((f+K)/4),G=Math.floor((v-K)/4),P=Math.floor((v+K)/4),yt=t.map,mt=D+.23,nt=C+.2;for(let ot=xt;ot<=j;ot++)for(let lt=G;lt<=P;lt++){let Pt=yt.get(Go(ot,lt));if(!Pt||Pt.maxY+2.1<=N||Pt.minY>=U)continue;let J=Pt.list;for(let Vt=0;Vt<J.length;Vt++){let ne=J[Vt];if(ne.y+2.1<=N||ne.y>=U)continue;let Ht=ne.x-f,Ft=ne.z-v;if(Math.abs(Ht*O+Ft*R)<mt&&Math.abs(Ht*z+Ft*V)<nt)return!0}}return!1}let c=Eu(),u=1/0;for(let f of s){f.y<u&&(u=f.y);let v=Math.max(1,Math.ceil((f.t1-f.t0)/2));for(let _=0;_<=v;_++){let[D,C]=a(f,f.t0+(f.t1-f.t0)*_/v);c.add(D,C,{x:D,z:C,y:f.y})}}function p(f,v,_,D,C){let N=C-.4;if(u>N)return!1;let U=Math.cos(_),O=-Math.sin(_),R=Math.sin(_),z=Math.cos(_),V=36,K=V/2,xt=f-R*K,j=v-z*K,G=Math.abs(U)*D+Math.abs(R)*K,P=Math.abs(O)*D+Math.abs(z)*K,yt=Math.floor((xt-G)/4),mt=Math.floor((xt+G)/4),nt=Math.floor((j-P)/4),ot=Math.floor((j+P)/4),lt=c.map;for(let Pt=yt;Pt<=mt;Pt++)for(let J=nt;J<=ot;J++){let Vt=lt.get(Go(Pt,J));if(!Vt||Vt.minY>N)continue;let ne=Vt.list;for(let Ht=0;Ht<ne.length;Ht++){let Ft=ne[Ht];if(Ft.y>N)continue;let Xt=Ft.x-f,Dt=Ft.z-v,Jt=-(Xt*R+Dt*z);if(Jt>.3&&Jt<V&&Math.abs(Xt*U+Dt*O)<D)return!0}}return!1}let h=f=>f.part.rows[0].y>=9;function d(f,v,_,D,C,N,U,O,R=!0){if(R&&o(f,v,_,D,C,N)===-1/0&&!p(f,v,_,D+(O?2.5:0),N))return{grounded:!0,h:N+.05};let z=o(f-Math.sin(_)*3,v-Math.cos(_)*3,_,D,C+3,N);return{grounded:!1,h:Math.min(N+.05,z===-1/0?2.2:Math.max(.35,U+.08,Math.min(2.2,N-z-2.1)))}}let m=[Eu(),Eu()];for(let f of s)f.end=[a(f,f.t0),a(f,f.t1)],m[0].add(f.end[0][0],f.end[0][1],f),m[1].add(f.end[1][0],f.end[1][1],f);function y(f,v){let[_,D]=f.end[v],C=v?1:-1,N=null,U=1/0;return m[1-v].near(_,D,11,O=>{if(O.part===f.part||Math.abs(O.y-f.y)>.36||O.nx*f.nx+O.nz*f.nz<.45)return!1;let R=O.end[1-v][0]-_,z=O.end[1-v][1]-D,V=Math.hypot(R,z),K=C*(R*f.ax+z*f.az),xt=Math.abs(R*f.nx+z*f.nz);if(V>11||K<.25||xt>.5+K*.6||V>9&&O.nx*f.nx+O.nz*f.nz>.995)return!1;let j=V+Math.abs(O.y-f.y)*3;return j<U&&(U=j,N=O),!1}),N}let x=[],g=new Map;for(let f of s)g.set(f,y(f,0));for(let f of s){let v=y(f,1);if(!v||g.get(v)!==f)continue;let[_,D]=f.end[1],[C,N]=v.end[0],U=C-_,O=N-D,R=Math.hypot(U,O),z=Math.atan2(-O,U),V=Math.min(f.y,v.y),K={a:f,b:v,x:(_+C)/2,z:(D+N)/2,yaw:z,ax:Math.cos(z),az:-Math.sin(z),nx:Math.sin(z),nz:Math.cos(z),dist:R,y:V,grounded:!1,next:null,prev:null};R>.7&&l(K.x,K.z,z,R/2-.3,.2,V-.3,V-.01)||(f.link[1]=v.link[0]=K,x.push(K))}for(let f of x){let v=f.a.part.rows[f.a.i+1],_=f.b.part.rows[f.b.i+1],D=v&&v.link[1]||null;D&&D.b.part===f.b.part?(f.next=D,D.prev=f):_&&_.link[0]&&_.link[0].a.part===f.a.part&&(f.next=_.link[0],_.link[0].prev=f)}let w=(f,v)=>f.i===0&&f.y>v.y+.1;for(let f of s)f.open=[0,1].map(v=>{if(f.link[v])return!1;let[_,D]=f.end[v],C=v?1:-1;return!m.some(N=>N.near(_,D,2.2,U=>U.part!==f.part&&Math.abs(U.y-f.y)<=1.2&&!w(U,f)&&U.end.some(O=>{let R=O[0]-_,z=O[1]-D,V=C*(R*f.ax+z*f.az);return V>.3&&V<2.05&&Math.abs(R*f.nx+z*f.nz)<.65})))});function b(f,v){let[_,D]=f.end[v],C=v?1:-1,N=1/0;for(let z of m)z.near(_,D,2.6,V=>{if(V.part===f.part||Math.abs(V.y-f.y)>7||w(V,f))return!1;for(let K of V.end){let xt=K[0]-_,j=K[1]-D,G=C*(xt*f.ax+j*f.az);G>.2&&G<2.6&&Math.abs(xt*f.nx+j*f.nz)<.7&&G<N&&(N=G)}return!1});let U=N<2.6?Math.max(0,N/2+.12-.35):0;if(U<.05)return 0;let[O,R]=a(f,v?f.hi+U/2:f.lo-U/2);return l(O,R,f.yaw,U/2,.3,f.y-.35,f.y-.01)?0:U}let S=[],T=(f,v,_,D,C,N,U)=>{let O=.375+C,R=(.375-C)/2;S.push({x:v+f.nx*R,y:N-U.h/2,z:_+f.nz*R,yaw:f.yaw,w:D,h:U.h,d:O,grounded:U.grounded})};for(let f of s){let v=f.part.rows,_=v[f.i-1],D=v[f.i+1];f.lo=f.t0-.35,f.hi=f.t1+.35;let C=D?f.v-D.v:0,N=C>.575+.375-.03&&C<=1.35?C-.375+.03:.575;if(_&&_.v-f.v<1.35)for(let[V,K,xt]of[[0,f.t0,_.t0],[1,f.t1,_.t1]]){let j=V?xt-K:K-xt;if(j<.3||j>4)continue;let G=(K+xt)/2+(V?.4:-.4),[P,yt]=a(f,G);l(P,yt,f.yaw,Math.max(.05,j/2-.1),.4,f.y-.5,f.y-.01)||l(P,yt,f.yaw,j/2,.25,f.y-.01,f.y+.05)||(V?f.hi=xt+.35:f.lo=xt-.35)}f.link[0]||(f.lo-=b(f,0)),f.link[1]||(f.hi+=b(f,1));let U=f.hi-f.lo,[O,R]=a(f,(f.lo+f.hi)/2),z=d(O,R,f.yaw,U/2,.45,f.y,D?D.y-f.y:0,h(f));f.grounded=z.grounded,f.bottom=f.y-z.h,T(f,O,R,U,N,f.y,z)}for(let f of x){if(f.dist<.72){f.grounded=f.a.grounded&&f.b.grounded,f.bottom=Math.max(f.a.bottom,f.b.bottom);continue}let v=.575;f.next&&(v=Math.max(v,Math.min(9,-((f.next.x-f.x)*f.nx+(f.next.z-f.z)*f.nz)-.375+.06)));let _=f.dist-.2,D=(.375-v)/2,C=(.375+v)/2;for(;_>.3&&l(f.x+f.nx*D,f.z+f.nz*D,f.yaw,_/2,C-.2,f.y-.35,f.y-.01);)_-=.2;if(_<=.3)continue;let N=f.a.grounded&&f.b.grounded,U=d(f.x,f.z,f.yaw,_/2,.45,f.y,f.next?f.next.y-f.y:0,h(f.a),N);N||(U.h=Math.min(U.h,Math.max(.35,f.y-Math.max(f.a.bottom,f.b.bottom)))),f.grounded=U.grounded,f.bottom=f.y-U.h,T(f,f.x,f.z,_,v,f.y-.004,U)}return{rows:s,parts:n,links:x,treads:S,at:a,rowOf:new Map(s.map(f=>[`${f.part.key}|${f.row}`,f]))}}function mm(i){let t=new Map,e=[];for(let n of i){if(n.kind==="floor")continue;let s=`${pm(n)}|${n.row}`,r=t.get(s);r?r.push(n):t.set(s,[n])}for(let n of t.values()){let s=n[0].yaw,r=Math.cos(s),a=-Math.sin(s),o=1/0,l=-1/0,c=0,u=0;for(let m of n){let y=m.x*r+m.z*a;o=Math.min(o,y),l=Math.max(l,y),c+=m.x,u+=m.z}let p=c/n.length,h=u/n.length,d=(o+l)/2-(p*r+h*a);e.push({x:p+r*d-Math.sin(s)*.1,y:n[0].y-2.2/2,z:h+a*d-Math.cos(s)*.1,yaw:s,w:l-o+.7,h:2.2,d:.95})}return e}var da=[0,23.5],Ru=4,Xf=()=>{};function V2(i){let t=i.pts,e=t.length,n=i.step,s=[];for(let r=0;r<e;r++){let a=t[Math.max(0,r-1)],o=t[Math.min(e-1,r+1)],l=o[0]-a[0],c=o[1]-a[1],u=Math.hypot(l,c)||1;l/=u,c/=u;let p=-c,h=l;p*(da[0]-t[r][0])+h*(da[1]-t[r][1])<0&&(p=-p,h=-h),s.push([p,h])}return{len:i.len,pose(r,a){let o=Math.max(0,Math.min(i.len,r)),l=Math.min(e-1.000001,o/n),c=Math.floor(l),u=l-c,p=t[c],h=t[Math.min(e-1,c+1)],d=s[c],m=s[Math.min(e-1,c+1)],y=d[0]+(m[0]-d[0])*u,x=d[1]+(m[1]-d[1])*u,g=Math.hypot(y,x)||1;return y/=g,x/=g,{x:p[0]+(h[0]-p[0])*u+y*a,z:p[1]+(h[1]-p[1])*u+x*a,nx:y,nz:x,yaw:Math.atan2(y,x)}}}}var Pu=[4.89,4.89,6.62,10.29,13.45,16.55,19.62,22.09,23.96,26.15,27.17,28.21,30.1,30.58,31.83,32.7,32.55,32.55,32.55,32.64,32.45,32.35,32.35,32.33,32.4,32.3,32.34,32.38,32.41,32.45,32.45,32.52,32.58,31.9,31.32,30.8,30.41,29.9,29.1,29.4,29.45,29.4,29.22,30.05,30.47,30.88,31.39,32.04,32.57,32.46,32.45,32.44,32.39,32.33,32.28,32.3,32.38,32.38,32.35,32.35,32.42,32.48,32.55,32.55,32.55,32.68,31.72,30.53,29.99,28.07,27.12,26.03,23.8,22,19.38,16.33,13.23,10.03,6.33,4.88];function fa(i){let t=Math.max(0,Math.min(Pu.length-1.0001,i/4)),e=Math.floor(t),n=t-e;return Pu[e]+(Pu[e+1]-Pu[e])*n}var W2=[[5.3,3.34],[6.46,3.34],[9,5.78],[12.46,8.83],[18.5,10.12],[25.5,11.44],[32.5,12.15]],X2=[[287.22,12.15],[294.5,11.39],[301,10.12],[307.24,8.83],[310.5,5.96],[313.24,3.34],[314.4,3.34]];function gm(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let[n,s]=i[e],[r,a]=i[e+1];if(t<=r)return s+(t-n)/(r-n)*(a-s)}return i[i.length-1][1]}function Y2(i){return i<32.5?gm(W2,i):i>287.22?gm(X2,i):12.05}var q2=[[76.17,90.5,6],[90.5,104.4,10],[104.4,116.7,13],[116.7,129.4,15],[129.4,141.8,17],[141.8,178.1,18],[178.1,190.4,17],[190.4,203.1,15],[203.1,215.4,13],[215.4,229.3,10],[229.3,243.78,6]];function K2(i){let t=6;for(let[e,n,s]of q2)if(i>=e&&i<=n){t=s;break}return-27.26+(18-t)*.87-.65}function Z2(i){let t=Math.min(i-4.35,230.84-i);return t<12.8?5.8-t/12.8*3.8:t<22?2-(t-12.8)/9.2*2.2:-.25}function $2(i){let t=Math.min(i-37.95,197.57-i);return t<8.2?-8.2-t/8.2*4.6:-12.85}var vm=[24.62,28.51,31.61,33.88,37,42.78,45.32,47.84,53.84,56.34,62.03,65.48,67.92,70.87,75.22,77.37,242.29,244.42,248.83,251.78,254.21,257.59,263.35,265.86,271.84,274.4,276.94,282.68,285.85,288.11,291.93],J2=[53.35,60.45,67.55,74.65,81.75,88.85,95.95,103.05,110.15,117.25,124.35,131.45,138.55,145.65,152.75,159.85,166.95,174.05,181.15],j2=[53.6,61,68.1,75.7,82.2,89.4,96.6,103.4,110.7,117.2,123.7,131,138.1,145.4,152.4,159.4,165.9,173.3,180.9];function Q2(i){let t={};for(let[G,P]of Object.entries(i.frames||{}))t[G]=V2(P);if(!t.IN2||!t.IN||!t.OUT||!t.OUTB||!t.C201||!t.C225)return null;let e=new dn;e.rotation.order="YXZ";let n=(G,P,yt,mt,nt,ot,lt,Pt,J=0)=>{e.position.set(P,yt,mt),e.rotation.set(J,nt,0),e.scale.set(ot,lt,Pt),e.updateMatrix(),G.push(e.matrix.clone())},s=[],r=[],a=[],o=[],l=[],c=[],u=[],p=[],h=[],d=[],m=[],y=[],x=[],g=[],w=[],b=(G,P,yt,mt,nt)=>{let ot=new Zt(nt),lt=x.length/3;for(let Pt of[G,P,yt,mt])x.push(Pt[0],Pt[1],Pt[2]),g.push(ot.r,ot.g,ot.b);w.push(lt,lt+1,lt+2,lt,lt+2,lt+3)};function S({frame:G,u0:P,u1:yt,vFrontFn:mt,vBackFn:nt,yOfV:ot,ground:lt,soffitThick:Pt=.85,rearTopY:J,step:Vt=2,topCol:ne="#5a5e66",wallCol:Ht="#4a4e57",fasciaCol:Ft="#7d828c"}){let Xt=Math.max(2,Math.ceil((yt-P)/Vt)),Dt=[];for(let fe=0;fe<=Xt;fe++){let Wt=P+(yt-P)*fe/Xt,te=mt(Wt),re=nt(Wt);if(te<=re+.3){Dt.push(null);continue}let he=G.pose(Wt,te),de=G.pose(Wt,re),be=ot(te)-.16,$=ot(re)-.16,_e=lt?0:be-Pt,ge=lt?0:$-Pt;Dt.push({u:Wt,vf:te,vb:re,pf:he,pb:de,yf:be,yb:$,yfBot:_e,ybBot:ge,ft:[he.x,be,he.z],fb:[he.x,_e,he.z],bt:[de.x,$,de.z],bb:[de.x,ge,de.z],rt:[de.x,Math.max($+1.2,J||$+2.4),de.z]})}for(let fe=0;fe<Dt.length-1;fe++){let Wt=Dt[fe],te=Dt[fe+1];!Wt||!te||(b(Wt.ft,te.ft,te.bt,Wt.bt,ne),lt||b(Wt.bb,te.bb,te.fb,Wt.fb,"#4e535d"),b(Wt.fb,te.fb,te.ft,Wt.ft,lt?Ht:Ft),b(te.bb,Wt.bb,Wt.rt,te.rt,Ht),Math.abs(te.vb-Wt.vb)>.6&&b(Wt.bb,te.bb,te.rt,Wt.rt,Ht))}let Jt=Dt.find(Boolean),ae=Dt.slice().reverse().find(Boolean);Jt&&(b(Jt.fb,Jt.ft,Jt.bt,Jt.bb,Ht),b(Jt.bb,Jt.bt,Jt.rt,[Jt.pb.x,Jt.ybBot,Jt.pb.z],Ht)),ae&&b(ae.bt,ae.ft,ae.fb,ae.bb,Ht)}function T({frame:G,u0:P,u1:yt,vFrontFn:mt,yOfV:nt,ledgeH:ot=.62,topH:lt=1.14,bars:Pt=4,step:J=2.6,withLedge:Vt=!0,wallDown:ne=!1}){let Ht=Math.max(1,Math.ceil((yt-P)/J)),Ft=0;for(let Xt=0;Xt<Ht;Xt++){let Dt=P+(yt-P)*Xt/Ht,Jt=P+(yt-P)*(Xt+1)/Ht,ae=mt(Dt),fe=mt(Jt),Wt=G.pose(Dt,ae),te=G.pose(Jt,fe),re=nt(ae),he=nt(fe),de=te.x-Wt.x,be=te.z-Wt.z,$=he-re,_e=Math.hypot(de,be);if(_e<.05)continue;let ge=(Wt.x+te.x)/2,oe=(Wt.z+te.z)/2,zt=(re+he)/2,It=-be/_e,Yt=de/_e;It*Wt.nx+Yt*Wt.nz<0&&(It=-It,Yt=-Yt);let jt=Math.atan2(It,Yt),L=_e+.06,M=Math.hypot(_e,$)+.05;if(Vt)if(ne){let k=zt+ot;n(o,ge,k/2,oe,jt,L,k,.28),n(a,ge,zt+ot+.04,oe,jt,L,.08,.32)}else n(r,ge,zt+ot/2-.06,oe,jt,L,ot+.12,.22),n(a,ge,zt+ot+.03,oe,jt,L,.06,.25);if(Pt>0){let k=ot+.11;for(let ut=0;ut<Pt;ut++){let tt=zt+k+ut*(lt-k)/Math.max(1,Pt-1),Rt=ut===Pt-1?.032:.016;n(u,ge,tt,oe,jt,M,Rt,Rt)}}else lt>ot+.05&&n(u,ge,zt+lt,oe,jt,M,.034,.034);if(Ft+=_e,Xt===0||Xt===Ht-1||Ft>=1.8){Ft=0;let k=Math.max(.14,lt-ot+.04);n(p,Wt.x,re+ot+k/2-.02,Wt.z,jt,.038,k,.038)}}}let f=(G,P,yt,mt,nt,ot,lt,Pt,J=4.5)=>{let Vt=Math.max(1,Math.ceil(Math.abs(mt-yt)/J));for(let ne=0;ne<Vt;ne++){let Ht=yt+(mt-yt)*ne/Vt,Ft=yt+(mt-yt)*(ne+1)/Vt,Xt=P.pose(Ht,nt),Dt=P.pose(Ft,nt),Jt=P.pose((Ht+Ft)/2,nt),ae=Math.hypot(Dt.x-Xt.x,Dt.z-Xt.z)+.08;n(G,Jt.x,ot,Jt.z,Jt.yaw,ae,lt,Pt)}},v=G=>.12+(Math.max(1,Math.min(38,38-(G-.35)/.855))-1)/37*(6.53-.12),_=G=>G>=79.8&&G<=128||G>=190.9&&G<=239.9?27.6:G>=128&&G<=140.6||G>=178.8&&G<=190.9?16.5:G>140.6&&G<178.8?28.4:fa(G);S({frame:t.IN2,u0:6.26,u1:79.8,vFrontFn:fa,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2.5}),S({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2.5}),S({frame:t.IN2,u0:239.9,u1:313.44,vFrontFn:fa,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2});let D=G=>{let P=[[0,1.3],[4.37,1.42],[11.06,1.59],[22.09,2.39],[29.7,2.91],[55.13,6.55]];if(G<=0)return P[0][1];for(let yt=0;yt<P.length-1;yt++)if(G<=P[yt+1][0])return P[yt][1]+(G-P[yt][0])/(P[yt+1][0]-P[yt][0])*(P[yt+1][1]-P[yt][1]);return P[P.length-1][1]};for(let G of[1,-1]){let P=[[G*38,29.09],[G*54.91,4.67],[G*72.9,-13.3]],yt=[0,29.7033,55.1308];for(let mt=0;mt<2;mt++){let nt=P[mt],ot=P[mt+1],lt=yt[mt],Pt=yt[mt+1],J=10;for(let Vt=0;Vt<J;Vt++){let ne=Vt/J,Ht=(Vt+1)/J,Ft=(ne+Ht)/2,Xt=nt[0]+(ot[0]-nt[0])*ne,Dt=nt[1]+(ot[1]-nt[1])*ne,Jt=nt[0]+(ot[0]-nt[0])*Ht,ae=nt[1]+(ot[1]-nt[1])*Ht,fe=lt+(Pt-lt)*Ft,Wt=D(fe),te=Jt-Xt,re=ae-Dt,he=Math.hypot(te,re)+.06,de=-re/he,be=te/he;de*(da[0]-(Xt+Jt)/2)+be*(da[1]-(Dt+ae)/2)<0&&(de=-de,be=-be);let $=Math.atan2(de,be),_e=(Xt+Jt)/2,ge=(Dt+ae)/2;n(o,_e,Wt/2,ge,$,he,Wt,.34),n(a,_e,Wt+.04,ge,$,he,.08,.38),fe>=20&&(n(u,_e,Wt+.24,ge,$,he,.045,.045),Vt%2===0&&n(p,Xt,Wt+.14,Dt,$,.036,.22,.036))}}}T({frame:t.IN2,u0:62.1,u1:79.8,vFrontFn:fa,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),T({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,yOfV:v,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),T({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,yOfV:v,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),T({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),T({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,yOfV:v,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),T({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,yOfV:v,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),T({frame:t.IN2,u0:239.9,u1:257.5,vFrontFn:fa,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0});let C=G=>11.32+(Math.max(1,Math.min(19,19-(G- -4.005)/.845))-1)/18*(18.35-11.32),N=G=>Y2(G)+.3;S({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:N,vBackFn:()=>-4.65,yOfV:C,ground:!1,soffitThick:.88,rearTopY:20.6,step:2.2}),T({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:N,yOfV:C,ledgeH:.56,topH:1.08,bars:4,step:2.8});let U=G=>15.62+(Math.max(12,Math.min(15,15-G/.845))-12)/3*(16.79-15.62);S({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:U,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),T({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,yOfV:U,ledgeH:.56,topH:1.08,bars:4,step:2}),S({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:U,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),T({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,yOfV:U,ledgeH:.56,topH:1.08,bars:4,step:2});let O=G=>20.64+(Math.max(1,Math.min(8,8-(G- -4.01)/.87))-1)/7*(24.14-20.64);for(let[G,P]of[[61.8,113.4],[206.1,257.6]])S({frame:t.IN,u0:G,u1:P,vFrontFn:()=>3.12,vBackFn:()=>-4.65,yOfV:O,ground:!1,soffitThick:.6,rearTopY:26.8,step:2.5}),T({frame:t.IN,u0:G,u1:P,vFrontFn:()=>3.12,yOfV:O,ledgeH:.56,topH:1.08,bars:4,step:2.8});let R=G=>26.84+(Math.max(1,Math.min(7,7-(G- -9.74)/.87))-1)/6*(30.32-26.84);S({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,vBackFn:()=>-10.5,yOfV:R,ground:!1,soffitThick:.85,rearTopY:32.8,step:2.5}),T({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,yOfV:R,ledgeH:.56,topH:1.08,bars:4,step:2.8});let z=G=>33.11+(Math.max(1,Math.min(18,18-(G- -27.26)/.87))-1)/17*(42.49-33.11);S({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,vBackFn:K2,yOfV:z,ground:!1,soffitThick:.9,rearTopY:48,step:2.4}),T({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,yOfV:z,ledgeH:.56,topH:1.08,bars:4,step:2.8});let V=G=>2.83+(Math.max(1,Math.min(14,14-(G-.26)/.87))-1)/13*(6.73-2.83);S({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,vBackFn:Z2,yOfV:V,ground:!0,rearTopY:9.6,step:2.5}),T({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,yOfV:V,ledgeH:.9,topH:1.14,bars:0,step:3,wallDown:!0});let K=G=>9.5+(Math.max(1,Math.min(19,19-(G- -12.33)/.87))-1)/18*(18.77-9.5);S({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,vBackFn:$2,yOfV:K,ground:!1,soffitThick:.85,rearTopY:24.1,step:2.5}),T({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,yOfV:K,ledgeH:.5,topH:1.2,bars:4,step:3});let xt=[4.09,5.36,8.42,11.48,14.54,17.6,20.63];for(let G of[1,-1]){let P=G*72.39,yt=-19.12;n(s,P,10.325,yt,0,.32,20.65,.32);let mt=G>0?Math.PI*.25:-Math.PI*.25,nt=P-G*.28,ot=yt-.28,lt=P-G*.54,Pt=yt-.54;n(s,lt,12.36,Pt,mt,.06,16.54,.06);for(let J of xt)n(s,nt,J,ot,mt,.72,.08,.06);n(h,nt,12.36,ot,mt,.68,16.4,.02)}let j=null;for(let G=0;G<vm.length;G++){let P=vm[G],yt=fa(P)+.12,mt=t.IN2.pose(P,yt);if(n(l,mt.x,3.02,mt.z,mt.yaw,.075,5.15,.075),G%2===0&&n(l,mt.x+mt.nx*.2,5.15,mt.z+mt.nz*.2,mt.yaw,.22,.58,.2),j&&Math.abs(P-j.u)<12){let nt=(mt.x+j.x)/2,ot=(mt.z+j.z)/2,lt=Math.hypot(mt.x-j.x,mt.z-j.z),Pt=Math.atan2(mt.nx+j.nx,mt.nz+j.nz);n(l,nt,5.58,ot,Pt,lt,.03,.03),n(y,nt,3.25,ot,Pt,lt,4.6,.02)}j={u:P,x:mt.x,z:mt.z,nx:mt.nx,nz:mt.nz}}for(let[G,P]of[[79.8,128],[190.9,239.9]])f(o,t.IN2,G,P,32,.78,1.56,.34,4),f(a,t.IN2,G,P,32,1.58,.08,.38,4),f(l,t.IN2,G,P,29.8,.32,.64,4.2,5);for(let G of[128.05,140.55,178.85,190.85])for(let yt=0;yt<6;yt++){let mt=yt/6,nt=(yt+1)/6,ot=32.2-(mt+nt)/2*15.6,lt=1.48+(mt+nt)/2*2.15,Pt=t.IN2.pose(G,ot);n(o,Pt.x,lt/2,Pt.z,Pt.yaw,.3,lt,15.6/6+.08)}f(o,t.IN2,14,306,6.2,10.6,.28,12,5.5);for(let G=16;G<=304;G+=3.6){let P=t.IN2.pose(G,6.4);n(o,P.x,10.22,P.z,P.yaw,.46,.48,10.8)}for(let G=22;G<=298;G+=9.5){let P=t.IN2.pose(G,11.2);n(l,P.x,9.92,P.z,P.yaw,.5,.45,.95)}f(r,t.IN,113.4,206.1,-6.8,21.82,.34,7.1,5),f(r,t.IN,113.4,206.1,-6.8,26.42,.38,7.1,5),f(r,t.IN,113.4,206.1,-3.28,22.34,.68,.22,4.5),f(a,t.IN,113.4,206.1,-3.28,22.72,.08,.26,4.5),f(u,t.IN,113.4,206.1,-3.28,22.98,.05,.05,4.5),f(h,t.IN,113.4,206.1,-7.25,24.15,4.1,.08,4.5),f(l,t.IN,113.4,206.1,-10.3,24.15,4.3,.32,5.5),f(d,t.IN,115,204.5,-5.8,26.18,.12,.38,5);for(let G=0;G<=18;G++){let P=113.4+92.69999999999999*G/18,yt=t.IN.pose(P,-7.25);n(r,yt.x,24.15,yt.z,yt.yaw,.26,4.25,.42);let mt=t.IN.pose(P,-3.28);n(p,mt.x,22.84,mt.z,mt.yaw,.04,.28,.04)}f(r,t.OUT,22,212.5,-12.6,24.12,.72,9.6,6),f(l,t.OUT,38,197.5,-17.4,25.3,12.2,.45,7),f(h,t.OUT,38,197.5,-10,25.8,2.55,.08,6),f(r,t.OUT,37,191,-8.2,29.35,4.25,.65,6),f(a,t.OUT,37,191,-7.85,31.42,.24,.78,6);for(let G of J2){let P=t.OUT.pose(G,-15);n(r,P.x,21.75,P.z,P.yaw,.54,5.2,.54);let yt=t.OUT.pose(G,-12);n(d,yt.x,21.35,yt.z,yt.yaw,1.4,.14,.28)}for(let G of j2){let P=t.OUT.pose(G,-9.4);n(r,P.x,25.85,P.z,P.yaw,.42,2.85,.95)}for(let G of[1,-1]){let P=G*(50.2*Math.PI/180),yt=104.5,mt=da[0]+Math.sin(P)*yt,nt=da[1]-Math.cos(P)*yt,ot=Math.atan2(-Math.sin(P),Math.cos(P));n(r,mt,18.6,nt,ot,19.5,17.5,2.2),n(a,mt-Math.sin(P)*1.18,18.35,nt+Math.cos(P)*1.18,ot,20,.48,.55),n(a,mt-Math.sin(P)*1.18,23.85,nt+Math.cos(P)*1.18,ot,20,.48,.55),n(l,mt,31.1,nt,ot,14.2,7.5,1.4);for(let lt of[-1,1]){let Pt=Math.cos(P)*(lt*8.4),J=Math.sin(P)*(lt*8.4);n(r,mt+Pt,31.1,nt+J,ot,2.8,7.5,2.2)}}return n(l,-71.39,20.1,-46.25,Math.atan2(.917,.4),5.9,19.3,4.5),f(m,t.IN2,32.3,287,12.46,11.25,.96,.14,5),f(m,t.IN,62,110,3.22,20.68,.88,.14,5),f(m,t.IN,209.5,257.5,3.22,20.68,.88,.14,5),f(m,t.IN,116.3,203.4,-3.12,22.34,.58,.12,5),f(c,t.OUTB,6,230,12.15,1.61,3.22,.36,5),f(s,t.OUTB,6,230,12.15,3.31,.18,.4,5),f(l,t.OUTB,103,133,.1,8.9,4.4,.42,6),{bowl:{pos:x,col:g,idx:w},yellow:s,concrete:r,ledge:a,soffit:o,darkMetal:l,greenPad:c,rails:u,posts:p,glass:h,warmGlow:d,ribbon:m,netMesh:y}}function xm(i,t,e,n){let s=0;for(let l=0;l<e.length;l++)s+=e[l][1].length;if(!s)return null;let r=new mn(i,t,s),a=new Zt,o=0;for(let l=0;l<e.length;l++){a.set(e[l][0]);let c=e[l][1];for(let u=0;u<c.length;u++)r.setMatrixAt(o,c[u]),r.setColorAt(o,a),o++}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.raycast=Xf,r.frustumCulled=!1,n!=null&&r.layers.set(n),r}function Vo(i,t,e,n){if(!e.length)return null;let s=new mn(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=Xf,s.frustumCulled=!1,n!=null&&s.layers.set(n),s}function ym({scene:i,venue:t}){let e=Q2(t);if(!e)return null;let n=new pn;n.setAttribute("position",new Xe(e.bowl.pos,3)),n.setAttribute("color",new Xe(e.bowl.col,3)),n.setIndex(e.bowl.idx),n.computeVertexNormals();let s=new ue(n,new _n({vertexColors:!0,side:qe}));s.raycast=Xf,s.frustumCulled=!1,i.add(s);let r=new He(1,1,1),a=new He(1,1,1),o=a.attributes.position,l=new Float32Array(o.count*3);for(let p=0;p<o.count;p++){let h=o.getY(p)>0?1.1:.5;l[p*3]=l[p*3+1]=l[p*3+2]=h}a.setAttribute("color",new Bn(l,3));let c=new _n({vertexColors:!0}),u=[xm(a,c,[["#d4cec0",e.concrete],["#ebe7de",e.ledge],["#6d7178",e.soffit],["#32363e",e.darkMetal],["#24362b",e.greenPad]]),xm(a,c,[["#a8adb8",e.rails],["#7e8490",e.posts]],Ru),Vo(r,new _n({color:"#f2c21a",emissive:"#523e04",emissiveIntensity:.28}),e.yellow),Vo(r,new en({color:"#5e1c26"}),e.ribbon),Vo(r,new en({color:"#ffe3b8",transparent:!0,opacity:.65}),e.warmGlow,Ru),Vo(r,new en({color:"#1c2a3d",transparent:!0,opacity:.52,depthWrite:!1,side:qe}),e.glass,Ru),Vo(r,new en({color:"#14181e",transparent:!0,opacity:.08,depthWrite:!1,side:qe}),e.netMesh,Ru)];for(let p of u)p&&i.add(p);return[s,...u]}var _m=()=>{};function Wo(i,t,e,n=0){if(!e.length)return null;let s=new mn(i,t,e.length);s.raycast=_m;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function Yf(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new mn(i,t,s);r.raycast=_m;let a=new Zt,o=0;for(let[l,c]of e){a.set(l);for(let u of c)r.setMatrixAt(o,u),r.setColorAt(o++,a)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function tb(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var eb=[1.15,1.55],ws=1440;function nb({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(y,x,g,w,b,S)=>S;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),a=[],o=t.cage;o&&a.push([o.at[0],o.at[1]+1.5,n(o.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(y=>y.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];a.push([c[0],c[1],n(c[2])]);let u=r.size?e.filter(y=>!r.has(y.block)):e,p=u.length,h=Math.PI*2,d=y=>Math.min(ws-1,Math.floor((y+Math.PI)/h*ws)),m=a.map(([y,x,g])=>{let w=new Uint16Array(p),b=new Uint32Array(ws+1),S=new Uint32Array(p);for(let f=0;f<p;f++)b[(w[f]=d(Math.atan2(u[f].x-y,u[f].z-g)))+1]++;for(let f=0;f<ws;f++)b[f+1]+=b[f];let T=b.slice();for(let f=0;f<p;f++)S[T[w[f]]++]=f;return{x:y,y:x,z:g,start:b,order:S}});return(y,x,g,w,b,S,T,f=1.2)=>{let v=Math.cos(g),_=-Math.sin(g),D=Math.sin(g),C=Math.cos(g),N=T-f,U=w+.02,O=b+.02,R=S;for(let z of m){let V=(z.x-y)*v+(z.z-x)*_,K=(z.x-y)*D+(z.z-x)*C,xt=Math.atan2(y-z.x,x-z.z),j=0,G=0;for(let mt of[-U,U])for(let nt of[-O,O]){let ot=Math.atan2(y+v*mt+D*nt-z.x,x+_*mt+C*nt-z.z)-xt;ot>Math.PI?ot-=h:ot<-Math.PI&&(ot+=h),ot<j&&(j=ot),ot>G&&(G=ot)}let P=Math.floor((xt+j+Math.PI)/h*ws),yt=Math.floor((xt+G+Math.PI)/h*ws);for(let mt=P;mt<=yt;mt++){let nt=(mt%ws+ws)%ws;for(let ot=z.start[nt];ot<z.start[nt+1];ot++){let lt=u[z.order[ot]],Pt=(lt.x-y)*v+(lt.z-x)*_-V,J=(lt.x-y)*D+(lt.z-x)*C-K,Vt=0,ne=1;if(Math.abs(Pt)>1e-9){let Ht=(-U-V)/Pt,Ft=(U-V)/Pt;Vt=Math.max(Vt,Math.min(Ht,Ft)),ne=Math.min(ne,Math.max(Ht,Ft))}else if(Math.abs(V)>U)continue;if(Math.abs(J)>1e-9){let Ht=(-O-K)/J,Ft=(O-K)/J;Vt=Math.max(Vt,Math.min(Ht,Ft)),ne=Math.min(ne,Math.max(Ht,Ft))}else if(Math.abs(K)>O)continue;if(!(Vt>ne))for(let Ht of eb){let Ft=lt.y+Ht-z.y,Xt=z.y+Ft*Vt,Dt=z.y+Ft*ne;if(!(Math.min(Xt,Dt)>T)){for(;Math.max(Xt,Dt)>=R;)if(R+=.5,R>N)return null}}}}}return R}}function ib({venue:i,prod:t,seats:e,zStage:n,big:s,bowl:r=null}){let o=(I,F)=>I*65536+F,l=new Map,c=new Map,u=0,p=1/0,h=1/0,d=-1/0,m=!1,y=new Set,x=new Set;for(let I=0;I<e.length;I++){let F=e[I],W=o(Math.floor(F.x/2),Math.floor(F.z/2)),dt=l.get(W);if(dt||(dt=[],l.set(W,dt)),dt.push(F),F.kind==="floor"){m=!0,F.z<h&&(h=F.z),F.z>d&&(d=F.z),y.add(Math.round(F.x*10)/10),x.add(Math.round(F.z*10)/10);continue}F.y>u&&(u=F.y),F.y<p&&(p=F.y);let Z=`${F.block}|${F.yaw.toFixed(2)}`,st=c.get(Z);st||(st=new Map,c.set(Z,st));let gt=st.get(F.row);if(!gt){let pt=F.yaw,et=Math.cos(pt),bt=-Math.sin(pt);gt={rowNum:F.row,y:F.y,yaw:pt,ax:et,az:bt,nx:Math.sin(pt),nz:Math.cos(pt),ts:[],sx:0,sz:0,n:0},st.set(F.row,gt)}let Nt=F.x*gt.ax+F.z*gt.az;gt.ts.push(Nt),gt.sx+=F.x,gt.sz+=F.z,gt.n++}function g(I,F,W,dt,Z,st,gt){let Nt=Math.cos(W),pt=-Math.sin(W),et=Math.sin(W),bt=Math.cos(W),it=Math.hypot(dt,Z)+.35,Ut=Math.floor((I-it)/2),ht=Math.floor((I+it)/2),at=Math.floor((F-it)/2),At=Math.floor((F+it)/2);for(let vt=Ut;vt<=ht;vt++)for(let Q=at;Q<=At;Q++){let ct=l.get(o(vt,Q));if(ct)for(let kt=0;kt<ct.length;kt++){let Kt=ct[kt];if(Kt.y+2.1<=st||Kt.y>=gt)continue;let $t=Kt.x-I,qt=Kt.z-F,Qt=$t*Nt+qt*pt,pe=$t*et+qt*bt;if(Math.abs(Qt)<dt+.23&&Math.abs(pe)<Z+.22)return!1}}return!0}let w=nb({venue:i,prod:t,seats:e,zStage:n});function b(I){let F=I.px+I.ax*(I.t1-I.mid+.23),W=I.pz+I.az*(I.t1-I.mid+.23),dt=F+I.ax*.6,Z=W+I.az*.6,st=Math.floor((dt-1.6)/2),gt=Math.floor((dt+1.6)/2),Nt=Math.floor((Z-1.6)/2),pt=Math.floor((Z+1.6)/2),et=.85;for(let bt=st;bt<=gt;bt++)for(let it=Nt;it<=pt;it++){let Ut=l.get(o(bt,it));if(Ut)for(let ht=0;ht<Ut.length;ht++){let at=Ut[ht];if(Math.abs(at.y-I.y)>.8)continue;let At=at.x-F,vt=at.z-W,Q=At*I.ax+vt*I.az,ct=At*I.nx+vt*I.nz;if(Q>.05&&Math.abs(ct)<.65){let kt=Q-.23;kt<et&&(et=kt)}}}return{eX:F,eZ:W,gap:Math.max(0,et)}}let S=[];for(let I of c.values()){let F=[];for(let W of I.values()){W.ts.sort((et,bt)=>et-bt);let dt=W.ts[0],Z=W.ts[W.ts.length-1],st=W.sx/W.n,gt=W.sz/W.n,Nt=st*W.ax+gt*W.az,pt=(dt+Z)/2;F.push({rowNum:W.rowNum,y:W.y,yaw:W.yaw,ax:W.ax,az:W.az,nx:W.nx,nz:W.nz,ts:W.ts,t0:dt,t1:Z,tc:Nt,mid:pt,width:Z-dt,px:st+W.ax*(pt-Nt),pz:gt+W.az*(pt-Nt)})}if(F.sort((W,dt)=>W.y-dt.y),F.length){let W=1/0,dt=-1/0;for(let Z of F)Z.t0<W&&(W=Z.t0),Z.t1>dt&&(dt=Z.t1);S.push({rows:F,partT0:W,partT1:dt,partMid:(W+dt)/2,partW:dt-W})}}let T=new dn;T.rotation.order="YXZ";let f=(I,F,W,dt,Z,st,gt,Nt,pt=0)=>{T.position.set(F,W,dt),T.rotation.set(pt,Z,0),T.scale.set(st,gt,Nt),T.updateMatrix(),I.push(T.matrix.clone())},v=[],_=[],D=[],C=[],N=[],U=[],O=[],R=[],z=[],V=[],K=[],xt=[],j=[],G=[],P=[],yt=[],mt=[],nt=[],ot=[],lt=[],Pt=[],J=[],Vt=[],ne=[],Ht=[],Ft=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},Xt=Ft.roof||{y0:25,k:0},Dt=(I,F)=>ha(i,I,F),Jt=!!Xt.open,ae=Xt.y0?Xt.y0-3:u+14,fe=Math.min(ae,u+13),Wt=u<8?0:u*.65,te=0,re=Ft.canopy||{depth:28,outerY:fe,innerY:fe},he=2.2,de=I=>{let F=I.rows[I.rows.length-1];return!S.some(W=>{let dt=W.rows[W.rows.length-1];if(dt.y<=F.y||dt.nx*F.nx+dt.nz*F.nz<.9)return!1;let Z=dt.px-F.px,st=dt.pz-F.pz,gt=-(Z*F.nx+st*F.nz),Nt=Math.abs(Z*F.ax+st*F.az);return gt>1&&gt<40&&Nt<I.partW/2})},be=[],$=i.railStyle==="bars4",_e=i.id==="taipei-dome"&&!!i.frames;!_e&&!r&&(r=Cu(e));function ge(I,F,W,dt,Z,st,gt){if($){if(gt>=8){if(st<.4||!g(I,F,W,st/2-.02,.12,gt,gt+.72))return;f(_,I,gt+.085,F,W,st,.17,.2);for(let bt=0;bt<4;bt++){let it=gt+.25+bt*.44/3;f(C,I,it,F,W,st,bt===3?.048:.026,bt===3?.048:.026)}let et=Math.max(2,Math.round(st/1.8)+1);for(let bt=0;bt<et;bt++){let it=-st/2+.08+(st-.16)*bt/Math.max(1,et-1);f(N,I+dt*it,gt+.43,F+Z*it,W,.04,.54,.04)}return}if(st<.4||!g(I,F,W,st/2-.02,.12,gt,gt+.65))return;f(v,I,gt+.225,F,W,st,.45,.24),f(C,I,gt+.58,F,W,st,.045,.045);let pt=Math.max(2,Math.round(st/2.2)+1);for(let et=0;et<pt;et++){let bt=-st/2+.08+(st-.16)*et/Math.max(1,pt-1);f(N,I+dt*bt,gt+.515,F+Z*bt,W,.036,.14,.036)}return}if(st<.4||!g(I,F,W,st/2-.02,.12,gt,gt+.55))return;f(D,I,gt+.23,F,W,st,.46,.03),f(C,I,gt+.47,F,W,st,.05,.05);let Nt=Math.max(2,Math.round(st/2.2)+1);for(let pt=0;pt<Nt;pt++){let et=-st/2+.08+(st-.16)*pt/Math.max(1,Nt-1);f(N,I+dt*et,gt+.235,F+Z*et,W,.045,.47,.045)}}function oe(I,F,W,dt,Z,st,gt,Nt=!0){return _e?Z<.34||!g(I,W,dt.yaw,Z/2,.44,F-st-.1,F+.35)?!1:(f(K,I+dt.nx*.2,F-st*.55,W+dt.nz*.2,dt.yaw,Z,.22,.44),f(K,I-dt.nx*.2,F-st*.12,W-dt.nz*.2,dt.yaw,Z,.22,.44),gt&&(f(xt,I+dt.nx*.41,F-st*.44,W+dt.nz*.41,dt.yaw,Z-.06,.03,.04),f(xt,I+dt.nx*.01,F-st*.01,W+dt.nz*.01,dt.yaw,Z-.06,.03,.04)),!0):Z<.34||!g(I,W,dt.yaw,Z/2,.38,F-st-.1,F+.35)?!1:(Nt&&(Nt=g(I+dt.nx*.55,W+dt.nz*.55,dt.yaw,Z/2,.18,F-st-.1,F)),f(K,I,F-.045,W,dt.yaw,Z,.12,.77),Nt&&f(K,I+dt.nx*.55,F-st*.75-.03,W+dt.nz*.55,dt.yaw,Z,st*.5+.06,.36),gt&&(f(xt,I+dt.nx*.37,F+.005,W+dt.nz*.37,dt.yaw,Z-.06,.03,.04),Nt&&f(xt,I+dt.nx*.72,F-st*.5-.01,W+dt.nz*.72,dt.yaw,Z-.06,.03,.04)),!0)}let zt=(I,F,W)=>({x:I.px+I.ax*(W-I.mid),z:I.pz+I.az*(W-I.mid)}),It=(I,F,W,dt,Z,st)=>{let gt=[0];for(let Nt=.5;Nt<=st-1.2;Nt+=.5)gt.push(Nt);for(let Nt of gt)if(g(I,F,W,dt,Z,Nt+.08,st))return Nt;return null},Yt=i.floor||{w:54,d:76},jt=!_e&&!Jt&&p>=5&&p<=7?Yt.w/2+Yt.d/2-(Yt.chamfer||0):null,L=[];for(let I=0;I<=4;I++)for(let F=0;F<=4;F++)L.push([I*.25,F*.25]);L.sort((I,F)=>I[0]+I[1]-F[0]-F[1]||Math.max(...I)-Math.max(...F));function M(I,F,W,dt,Z){for(let[st,gt]of L){let Nt=dt-st-gt;if(Nt<.4)continue;let pt=(st-gt)/2,et=F+I.ax*pt,bt=W+I.az*pt;if(Z(et,bt,Nt))return{x:et,z:bt,w:Nt}}return null}function k(I,F,W,dt,Z,st,gt=0,Nt=0,pt=0){let bt=M(I,F,W,dt,(ct,kt,Kt)=>g(ct+I.nx*.5,kt+I.nz*.5,I.yaw,Kt/2-.02,.14,Z-.2,Z+1));if(!bt)return null;let{x:it,z:Ut,w:ht}=bt,at=it+I.nx*.5,At=Ut+I.nz*.5,vt=ht/2,Q=null;if(Z<=6.5&&g(at,At,I.yaw,vt-.02,.2,.2,Z-.1))f(v,at,(Z+.44)/2,At,I.yaw,ht,Z+.44,.28),g(at,At,I.yaw,vt-.02,.18,Z+.1,Z+.55)&&f(_,at,Z+.29,At,I.yaw,ht,.32,.34);else{let ct=at-I.nx*1.25,kt=At-I.nz*1.25,Kt=(qt,Qt)=>g(at,At,I.yaw,vt-.02,.14,Qt,Z+1)&&g(ct,kt,I.yaw,vt-.02,1.35,Qt,Z+.45)?qt:0,$t=Z>6.5&&Kt(2.2,Z-1.75)||Z>4&&Kt(1.5,Z-1.05)||.65;if(f(_,at,Z+.45-$t/2,At,I.yaw,ht,$t,.24),Z>=4&&Nt!==null&&pt!==null){let qt=st?.26:.14,Qt=it+I.nx*qt,pe=Ut+I.nz*qt,Se=Z-.35;Q=It(Qt,pe,I.yaw,vt-.05+gt,.24,Se),Q!==null&&(Q=Math.max(Q,Nt,pt)),Q!==null&&(Q=w(Qt,pe,I.yaw,vt,.22,Q,Se)),Q!==null&&Se-Q>=1.2?f(U,Qt,Q+(Se-Q)/2,pe,I.yaw,ht,Se-Q,.44):Q=null}}return ge(at,At,I.yaw,I.ax,I.az,ht,Z+.45),be.push({x:at,z:At,nx:I.nx,nz:I.nz,hw:vt}),Q}function ut(I,F,W,dt,Z,st,gt,Nt){for(let pt=st;pt-Z>=.2;pt-=Math.max(.3,(st-Z)*.25)){let et=(Z+pt)/2,bt=(pt-Z)/2,it=gt-Nt,Ut=M(I,F-I.nx*et,W-I.nz*et,dt,(ht,at,At)=>g(ht,at,I.yaw,At/2-.06,Math.max(.05,bt-.12),it+.05,gt+.25));if(Ut)return w(Ut.x,Ut.z,I.yaw,Ut.w/2,bt,it,gt,0)!==it?!1:(f(z,Ut.x,gt-Nt/2,Ut.z,I.yaw,Ut.w,Nt,bt*2),!0)}return!1}function tt(I,F,W,dt,Z){let st=1/0,gt=0,Nt=9,pt=Math.hypot(dt/2,Nt/2),et=F-I.nx*Nt/2,bt=W-I.nz*Nt/2;for(let it=Math.floor((et-pt)/2);it<=Math.floor((et+pt)/2);it++)for(let Ut=Math.floor((bt-pt)/2);Ut<=Math.floor((bt+pt)/2);Ut++){let ht=l.get(o(it,Ut));if(ht)for(let at=0;at<ht.length;at++){let At=ht[at];if(At.y<Z-.6||At.y>Z+7)continue;let vt=At.x-F,Q=At.z-W,ct=-(vt*I.nx+Q*I.nz);ct>.7&&ct<st&&Math.abs(vt*I.ax+Q*I.az)<dt/2&&(st=ct,gt=At.y)}}return st<Nt?{g:st,y:gt}:null}function Rt(I,F,W,dt,Z,st=0){let gt=Math.max(0,Z+1.4-(Jt?4.5:6)),Nt=.8,pt=tt(I,F,W,dt,Z),et=pt&&pt.y>Z-.1?Math.max(Z+.15,pt.y+.44):1/0,bt=(Ut,ht,at)=>{for(let At of[1.4,.9,.45,.15]){let vt=Math.min(Z+At,et),Q=gt;for(;Q<vt-.6&&!(g(Ut,ht,I.yaw,at/2-.04,.25,Q+.08,vt+.2)&&(!st||g(Ut,ht,I.yaw,at/2+st,.25,Q+.08,Z-1)));)Q+=.5;if(!(Q>=vt-.6)&&(Q=w(Ut,ht,I.yaw,at/2,.23,Q,vt,.6),Q!==null))return f(V,Ut,(vt+Q)/2,ht,I.yaw,at,vt-Q,.46),!0}return!1},it=!!M(I,F-I.nx*Nt,W-I.nz*Nt,dt,bt);return pt?pt.g>1.1&&ut(I,F,W,dt,.55,pt.g-.38,Z+.05,.8):Z<u-1&&!ut(I,F,W,dt,.55,3.3,Z+.05,Z+.05)&&ut(I,F,W,dt,.55,3.3,Z+.05,.8),it}let Ot=(I,F,W,dt)=>{let Z=Math.max(1,Math.round((W-F)/7.5)),st=(W-F)/Z;for(let gt=0;gt<Z;gt++){let[Nt,pt]=r.at(I,F+(gt+.5)*st);dt(Nt,pt,st,gt,Z)}return Z},Mt=(I,F)=>I.open[F],Ct=(I,F)=>F>0&&Math.abs((I[F].px-I[F-1].px)*I[F].nx+(I[F].pz-I[F-1].pz)*I[F].nz)<=1.35;function Gt(I){let F=I[0],W=I[I.length-1],dt=ht=>I[ht-1].v-I[ht].v,Z=(ht,at)=>at?ht.hi-.35:ht.lo+.35,st=(ht,at,At)=>At?ht-at:at-ht,gt=[F.t0,F.t1],Nt=[0,0];for(let ht of[0,1]){let at=!1;for(let At=1;At<=Math.min(3,I.length-1);At++){at=at||dt(At)>1.35;let vt=ht?I[At].t1:I[At].t0;if(!at||F.link[ht]||st(vt,gt[ht],ht)<2.5)continue;let Q=Math.min(vt,gt[ht]),ct=Math.max(vt,gt[ht]),kt=F.v-I[At].v,Kt=!0;Ot(F,Q,ct,($t,qt,Qt)=>{let pe=kt/2-.1;Kt=Kt&&g($t-F.nx*pe,qt-F.nz*pe,F.yaw,Qt/2-.3,kt/2-.3,F.y-1.5,F.y+.4)}),Kt&&(Ot(F,Q,ct,($t,qt,Qt)=>ut(F,$t,qt,Qt+.04,-.4,kt-.35,F.y+.01,F.grounded?F.y:1.6)),gt[ht]=vt,Nt[ht]=At);break}}if(jt)for(let ht of[0,1]){let at=ht?F.t1:F.t0,At=ht?-.25:.25,vt=qt=>{let[Qt,pe]=r.at(F,qt,.5);return Math.abs(Qt)+Math.abs(pe)>jt+.1};if(Nt[ht]){for(;st(gt[ht],at,ht)>.3&&vt(gt[ht]-At);)gt[ht]+=At;continue}let Q=at;for(;Math.abs(Q-at)<1.6&&!vt(Q);)Q-=At;if(Q===at||!vt(Q))continue;let ct=Math.min(Q,at)+(ht?.44:-.21),kt=Math.max(Q,at)+(ht?.21:-.44),[Kt,$t]=r.at(F,(ct+kt)/2);kt-ct>.3&&ut(F,Kt,$t,kt-ct,-.4,3,F.y-.02,.8),gt[ht]=Q}let pt=gt[0]-.21,et=gt[1]+.21,bt=[],it=Ot(F,pt,et,(ht,at,At)=>bt.push(k(F,ht,at,At,F.y,F.grounded))),Ut=bt.filter(ht=>ht!==null);F.part.wallBot=F.y<4||!Ut.length?null:Math.max(...Ut);for(let ht=0;ht<=it;ht++){if(ht===it&&F.link[1]&&F.link[1].dist<4)continue;let at=[bt[ht-1],bt[ht]].filter(kt=>kt!=null);if(!at.length)continue;let[At,vt]=r.at(F,pt+(et-pt)*ht/it,F.grounded?.32:.22),Q=F.y-.35,ct=w(At,vt,F.yaw,.26,.25,Math.max(...at),Q);ct!==null&&Q-ct>=1.2&&g(At,vt,F.yaw,.28,.28,ct+.08,Q)&&f(O,At,ct+(Q-ct)/2,vt,F.yaw,.52,Q-ct,.5)}for(let ht=1;ht<I.length;ht++){let at=I[ht],At=I[ht-1],vt=dt(ht);if(vt>1.35){let Q=Math.min(At.lo,at.lo),ct=Math.max(At.hi,at.hi);Ot(At,Q,ct,(kt,Kt,$t)=>ut(At,kt,Kt,$t+.04,.5,vt-.33,At.y+.01,At.grounded?At.y:1.6)),Ot(at,at.t0-.21,at.t1+.21,(kt,Kt,$t)=>{let qt=M(at,kt,Kt,$t,(we,je,nn)=>g(we+at.nx*.5,je+at.nz*.5,at.yaw,nn/2-.04,.14,at.y-.65,at.y+.95));if(!qt)return;let Qt=qt.x+at.nx*.5,pe=qt.z+at.nz*.5,Se=Math.min(at.y-.36,At.y);f(_,Qt,(at.y+.46+Se)/2,pe,at.yaw,qt.w,at.y+.46-Se,.22),ge(Qt,pe,at.yaw,at.ax,at.az,qt.w,at.y+.45)})}for(let Q of[0,1]){let ct=Q?at.t1:at.t0,kt=Z(At,Q),Kt=st(ct,kt,Q),$t=Q?1:-1;if(Kt<=.35||At.link[Q]||vt>1.35)continue;if(Kt<=1.3&&Mt(at,Q)&&Mt(At,Q)){let[Se,we]=r.at(At,kt+$t*.42,.42),[je,nn]=r.at(at,ct+$t*.42,.42),Ye=Math.hypot(je-Se,nn-we),an=$t*(we-nn)/Ye,Yn=$t*(je-Se)/Ye,E=Math.atan2(an,Yn),X=(Se+je)/2,Et=(we+nn)/2,_t=at.y+.45,St=It(X,Et,E,Ye/2-.1,.1,_t),ie=St===null?at.y-.65:Math.max(St,At.bottom);if(g(X,Et,E,Ye/2-.12,.08,ie+.08,_t+.5)){f(v,X,(_t+ie)/2,Et,E,Ye+.12,_t-ie,.2),ge(X,Et,E,Math.cos(E),-Math.sin(E),Ye,_t);let[xe,se]=[X-an*.28,Et-Yn*.28],ce=Math.max(.4,At.y-ie);g(xe,se,E,Ye/2-.25,.05,At.y-ce,At.y)&&f(z,xe,At.y-.01-ce/2,se,E,Ye,ce,.44)}continue}let qt=Q?kt+.21:ct-.21,Qt=Q?ct+.21:kt-.21;if(Qt-qt<.4)continue;Ot(at,qt,Qt,(Se,we,je)=>k(at,Se,we,je,at.y,at.grounded));let pe=ht-1;for(;pe>=0&&st(ct,Z(I[pe],Q),Q)>.6;)pe--;if(!(pe<0&&!Nt[Q])&&pe>=0){let Se=I[pe],we=Se.v-at.v;we>1.35&&Ot(Se,qt,Qt,(je,nn,Ye)=>ut(Se,je,nn,Ye,.5,we-.33,Se.y+.01,Se.grounded?Se.y:1.6))}}}for(let ht of[0,1]){let at=ht?1:-1,At=null;for(let vt=0;vt<I.length;vt++){let Q=I[vt];if(!Mt(Q,ht)){At=null;continue}let ct=vt+1<I.length&&dt(vt+1)<=1.35?Math.max(.48,dt(vt+1)-.42):.56,kt=ht?Q.hi+.09:Q.lo-.09,Kt=(.46-ct)/2,$t=(.46+ct)/2,[qt,Qt]=r.at(Q,kt,Kt),pe=It(qt,Qt,Q.yaw,.17,$t-.02,Q.y+.2),Se=pe===null?Q.y-1:Math.max(pe,Q.bottom),we=Ye=>w(qt,Qt,Q.yaw,.17,$t,Se,Q.y+Ye,0)===Se,je=we(.25)?.25:we(.01)?.01:-9,nn=Q.y+je-Se;if(nn<.3||!g(qt,Qt,Q.yaw,.17,$t-.02,Se+.08,Q.y+.45)){At=null;continue}if(f(R,qt,Se+nn/2,Qt,Q.yaw,.34,nn,$t*2),At&&Math.abs(At.t-kt)<.3&&At.i===vt-1&&dt(vt)<=1.35){let Ye=dt(vt),an=Q.y-At.r.y,[Yn,E]=r.at(Q,kt,Ye/2);if(g(Yn,E,Q.yaw,.03,Ye/2,Q.y-an+.7,Q.y+.95)&&(f(C,Yn,Q.y-an/2+.88,E,Q.yaw,.045,.045,Math.hypot(Ye,an)+.05,Math.atan2(an,Ye)),vt%2===0)){let[X,Et]=r.at(Q,kt);f(N,X,Q.y+.56,Et,Q.yaw,.04,.64,.04)}}At={t:kt,i:vt,r:Q}}for(let vt=1;vt<I.length;vt++){let Q=I[vt-1];if(st(Z(Q,ht),Z(I[vt],ht),ht)<2||Q.link[ht])continue;let kt=Z(Q,ht),Kt=Z(I[vt],ht);Ot(Q,Math.min(kt,Kt)+(ht?.4:-.35),Math.max(kt,Kt)+(ht?.35:-.4),($t,qt,Qt)=>Rt(Q,$t,qt,Qt,Q.y))}}Ot(W,W.lo-.15,W.hi+.15,(ht,at,At)=>Rt(W,ht,at,At,W.y))}for(let I=0;I<S.length;I++){let F=S[I],{rows:W,partT0:dt,partT1:Z,partMid:st,partW:gt}=F,Nt=W[0],pt=W[W.length-1],et=gt+.42,bt=_e?null:r.parts[I].rows;if(!_e)r.parts[I].inside||Gt(bt);else for(let ht=0;ht<W.length-1;ht++){let at=W[ht],At=W[ht+1],vt=-((At.px-at.px)*at.nx+(At.pz-at.pz)*at.nz);if(vt<=1.35)continue;let Q=zt(at,st,st),ct=zt(At,st,st),kt=vt-.65;if(kt>.3){let qt=Math.max(1,Math.round((gt+.6)/7.5)),Qt=(gt+.6)/qt,pe=(Q.x+ct.x)/2,Se=(Q.z+ct.z)/2;for(let we=0;we<qt;we++){let je=-(gt+.6)/2+(we+.5)*Qt,nn=pe+at.ax*je,Ye=Se+at.az*je;if(g(nn,Ye,at.yaw,Qt/2-.04,kt/2,at.y-1.55,at.y+.3)&&f(z,nn,at.y+.02-.8,Ye,at.yaw,Qt,1.6,kt),ht<=2){let an=-((at.px-Nt.px)*at.nx+(at.pz-Nt.pz)*at.nz)+.8;if(an>.7){let Yn=zt(Nt,st,Nt.t0-.21+(we+.5)*Qt),E=Yn.x-Nt.nx*(an/2-.35),X=Yn.z-Nt.nz*(an/2-.35);g(E,X,Nt.yaw,Qt/2-.08,an/2,Nt.y-1.55,Nt.y+.4)&&f(z,E,Nt.y+.02-.8,X,Nt.yaw,Qt,1.6,an)}}}}let Kt=Math.max(1,Math.round((At.width+.42)/7.5)),$t=(At.width+.42)/Kt;for(let qt=0;qt<Kt;qt++){let Qt=-(At.width+.42)/2+(qt+.5)*$t,pe=At.px+At.ax*Qt+At.nx*.5,Se=At.pz+At.az*Qt+At.nz*.5;g(pe,Se,At.yaw,$t/2-.04,.14,At.y-.65,At.y+.5)&&f(_,pe,At.y+.05,Se,At.yaw,$t,.82,.22),ge(pe,Se,At.yaw,At.ax,At.az,$t,At.y+.45)}}let it=[],Ut=[];for(let ht=0;ht<W.length;ht++){let at=W[ht],At=ht>0?Math.max(.28,Math.min(.65,at.y-W[ht-1].y)):.42,vt=[];for(let $t=0;$t<at.ts.length-1;$t++){let qt=at.ts[$t+1]-at.ts[$t],Qt=(at.ts[$t]+at.ts[$t+1])/2;if(qt>1.15&&qt<3.2){let pe=Math.min(.88,qt-.54),Se=at.px+at.ax*(Qt-at.mid),we=at.pz+at.az*(Qt-at.mid);oe(Se,at.y,we,at,pe,At,ht%2===0,Ct(W,ht))}else qt>=2.4&&qt<=12&&vt.push({ri:ht,tMid:Qt,gap:qt,y:at.y,r:at})}for(let $t of vt){let qt=null;for(let Qt of Ut)if(Math.abs($t.tMid-Qt.tMid)<1.2&&Math.abs($t.gap-Qt.gap)<1.8){qt=Qt;break}if(qt)qt.rows.push($t),qt.tMid=(qt.tMid*(qt.rows.length-1)+$t.tMid)/qt.rows.length;else{let Qt={tMid:$t.tMid,gap:$t.gap,rows:[$t]};it.push(Qt),vt._groups=vt._groups||[]}$t._group=qt||it[it.length-1]}Ut=vt.map($t=>$t._group);let{eX:Q,eZ:ct,gap:kt}=b(at),Kt=!_e&&Mt(bt[ht],1)?0:Math.min(.76,kt-.08);if(Kt>=.34){let $t=Q+at.ax*(kt/2),qt=ct+at.az*(kt/2),Qt=Ct(W,ht)&&(_e||!bt[ht].link[1]||!!bt[ht].link[1].prev);if(oe($t,at.y,qt,at,Kt,At,ht%2===0,Qt)&&$&&at.y>=26&&Kt>=.5&&(ht%2===0&&g($t,qt,at.yaw,.05,.05,at.y,at.y+.92)&&f(N,$t,at.y+.45,qt,at.yaw,.036,.9,.036),ht>0)){let Se=W[ht-1],we=Math.max(.7,Math.hypot((at.px-Se.px)*at.nx+(at.pz-Se.pz)*at.nz,.01)),je=Math.hypot(we,At),nn=Math.atan2(At,we),Ye=$t+at.nx*(we/2),an=qt+at.nz*(we/2);g(Ye,an,at.yaw,.05,we/2-.05,at.y-At+.78,at.y+.95)&&f(C,Ye,at.y-At/2+.88,an,at.yaw,.042,.042,je+.06,nn)}}}for(let ht of it){if(ht.rows.length<2)continue;let at=ht.rows[0],At=ht.rows[ht.rows.length-1],vt=at.r,Q=At.r,ct=vt.px+vt.ax*(ht.tMid-vt.mid),kt=vt.pz+vt.az*(ht.tMid-vt.mid),Kt=Q.px+Q.ax*(ht.tMid-Q.mid),$t=Q.pz+Q.az*(ht.tMid-Q.mid);if(ht.gap<=5.8){let qt=Math.min(ht.gap-.85,2.8);if(qt>=1.2){let Qt=Kt-Q.nx*.25,pe=$t-Q.nz*.25;g(Qt,pe,Q.yaw,qt/2+.25,.7,Q.y-.1,Q.y+2.5)&&(f(j,Qt,Q.y+1,pe,Q.yaw,qt,2,1),f(_,Qt,Q.y+2.15,pe,Q.yaw,qt+.5,.28,1.15),f(P,Qt+Q.nx*.62,Q.y+2.15,pe+Q.nz*.62,Q.yaw,.52,.15,.06));for(let Se of[-1,1])for(let we of ht.rows){let je=we.r.px+we.r.ax*(ht.tMid+Se*(qt/2+.15)-we.r.mid),nn=we.r.pz+we.r.az*(ht.tMid+Se*(qt/2+.15)-we.r.mid);g(je,nn,we.r.yaw,.08,.42,we.y,we.y+.95)&&f(N,je,we.y+.42,nn,we.r.yaw,.04,.84,.04)}}}else{let qt=Math.min(ht.gap-1,8.2),Qt=(ct+Kt)/2,pe=(kt+$t)/2,Se=Math.max(1.8,Math.hypot(Kt-ct,$t-kt)+.5),we=Math.max(2.2,Q.y-vt.y+2);for(;qt>=3&&w(Qt,pe,Q.yaw,qt/2+.15,Se/2+.125,vt.y,vt.y+we+.28)!==vt.y;)qt-=.5;qt>=3&&g(Qt,pe,Q.yaw,qt/2,Se/2,vt.y-.1,vt.y+we+.4)&&(f(U,Qt,vt.y+we/2,pe,Q.yaw,qt,we,Se),f(_,Qt,vt.y+we+.14,pe,Q.yaw,qt+.3,.28,Se+.25),f(ne,Qt+Q.nx*(Se/2+.02),vt.y+we*.58,pe+Q.nz*(Se/2+.02),Q.yaw,qt*.72,.22,.05))}}if(Nt.y>5&&Nt.width>9){let ht=pt.px-pt.nx*1.35,at=pt.pz-pt.nz*1.35;g(ht,at,pt.yaw,1.5,.75,pt.y-.2,pt.y+2.6)&&(f(j,ht,pt.y+1.05,at,pt.yaw,2.4,2.1,1.1),f(G,ht,pt.y+2.22,at,pt.yaw,2.9,.32,1.3),f(P,pt.px-pt.nx*.66,pt.y+2.22,pt.pz-pt.nz*.66,pt.yaw,.52,.14,.06))}if(Jt&&pt.y>=Wt&&de(F)){let ht=zt(pt,st,st),[at,At]=Ft.plan&&Ft.plan.center||[0,0],vt=re.openDeg||0,Q=Math.abs(Math.atan2(ht.x-at,-(ht.z-At)))*180/Math.PI;if(vt>0&&Q<vt)continue;let{depth:ct,outerY:kt,innerY:Kt}=re,$t=Math.atan2(kt-Kt,ct),qt=Math.hypot(ct,kt-Kt),Qt=(kt+Kt)/2,pe=ct/2-he,Se=ct-he;if(et>15||te%2===0){let je=pt.px-pt.nx*he,nn=pt.pz-pt.nz*he;g(je,nn,pt.yaw,.7,.8,0,kt)&&(f(yt,je,kt/2,nn,pt.yaw,1.15,kt,1.35),f(mt,pt.px+pt.nx*pe,Qt+.35,pt.pz+pt.nz*pe,pt.yaw,.55,.75,qt,$t))}let we=et+2.6;f(nt,ht.x+pt.nx*pe,Qt,ht.z+pt.nz*pe,pt.yaw,we,1,qt,$t),f(ot,ht.x+pt.nx*Se,Kt-.35,ht.z+pt.nz*Se,pt.yaw,we,.9,.45),te++}}let q=I=>I.i>0?0:I.part.wallBot;if(!_e)for(let I of r.links)I.dist<.76||(I.prev||k(I,I.x,I.z,I.dist-.36,I.y,I.grounded,1.5,q(I.a),q(I.b)),I.next||Rt(I,I.x,I.z,I.dist-.5,I.y,1.5));if(!Jt&&isFinite(p)&&p>=3&&p<=7){let I=tb(i),F=t&&t.stage,W=F&&n?n(F.setback)-.6:1e9,dt=F&&n?n(F.setback+F.d)+.6:-1e9,Z=F?F.w/2+.6:0,st=(gt,Nt,pt,et)=>{for(let bt=0;bt<be.length;bt++){let it=be[bt];if(it.nx*pt+it.nz*et<.7)continue;let Ut=gt-it.x,ht=Nt-it.z,at=Math.abs(Ut*it.nx+ht*it.nz),At=Math.abs(Ut*-it.nz+ht*it.nx);if(at<1.25&&At<it.hw+.3)return!0}return!1};for(let gt=0;gt<I.length;gt++){let Nt=I[gt],pt=I[(gt+1)%I.length],et=pt[0]-Nt[0],bt=pt[1]-Nt[1],it=Math.hypot(et,bt);if(it<.5)continue;let Ut=et/it,at=-(bt/it),At=Ut,vt=(Nt[0]+pt[0])/2,Q=(Nt[1]+pt[1])/2;at*-vt+At*-Q<0&&(at=-at,At=-At);let ct=Math.atan2(at,At),kt=Math.max(1,Math.round(it/5)),Kt=it/kt;for(let $t=0;$t<kt;$t++){let qt=($t+.5)/kt,Qt=Nt[0]+et*qt-at*.32,pe=Nt[1]+bt*qt-At*.32;if(Math.abs(Qt)<Z&&pe>W&&pe<dt||st(Qt,pe,at,At)||!g(Qt,pe,ct,Kt/2-.04,.24,.1,p+1))continue;let Se=p+.44;if(f(v,Qt,Se/2,pe,ct,Kt+.25,Se,.28),f(_,Qt,p+.29,pe,ct,Kt+.25,.32,.34),ge(Qt,pe,ct,Math.cos(ct),-Math.sin(ct),Kt+.2,p+.45),Math.abs(at)>.3&&Math.abs(At)>.3){let je=Qt-at*1.4,nn=pe-At*1.4;g(je,nn,ct,Kt/2,1.1,p-.6,p+.4)&&f(z,je,p-.35,nn,ct,Kt+1.2,.8,2.4)}}}}if(jt){let I=Yt,F=Ft.walls,W=3,dt=I.chamfer||0,Z=Math.floor((F.x-I.w/2+dt)/W),st=Math.floor((F.z-I.d/2+dt)/W),gt=p-.02;for(let Nt of[-1,1])for(let pt of[-1,1])for(let et=0;et<Z;et++)for(let bt=0;bt<st;bt++){let it=F.x-(et+.5)*W,Ut=F.z-(bt+.5)*W;it-W/2+Ut-W/2<jt+.6||g(Nt*it,pt*Ut,0,W/2-.02,W/2-.02,gt-.7,gt+.2)&&f(z,Nt*it,gt-.4,pt*Ut,0,W,.8,W)}}let Lt=!1;if(s>1.2&&u>12&&m){let I=[...y].sort((Q,ct)=>Q-ct),F=[...x].sort((Q,ct)=>Q-ct),W=[],dt=[];for(let Q=1;Q<I.length;Q++)I[Q]-I[Q-1]>=1.4&&W.push((I[Q]+I[Q-1])/2);for(let Q=1;Q<F.length;Q++)F[Q]-F[Q-1]>=2.2&&dt.push((F[Q]+F[Q-1])/2);let Z=(Q,ct)=>Q.length?Q.reduce((kt,Kt)=>Math.abs(kt-ct)<Math.abs(Kt-ct)?kt:Kt):ct,st=(i.floor&&i.floor.d||160)/2,gt=Z(W,-20),Nt=Z(W,20),pt=Z(dt,h+(d-h)*.48),et=Math.min(d+3,st-3.5),bt=[[gt,pt],[Nt,pt],[gt,et],[Nt,et]];for(let[Q,ct]of bt)if(g(Q,ct,0,.55,.55,-.5,5)){for(let kt of[-.36,.36])for(let Kt of[-.36,.36])f(lt,Q+kt,7.25,ct+Kt,0,.12,14.5,.12);for(let kt of[4.5,9,13.8])f(lt,Q,kt,ct,0,.92,.11,.92);for(let kt=0;kt<6;kt++)f(Pt,Q,11.2+kt*.46,ct+.46,0,1,.38,.62,.18+kt*.03);f(J,Q,14.75,ct,0,.18,.18,.18)}let it=n&&t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh,Ut=it?it.at[0]:0,ht=it?n(it.at[1]):Math.min(d+4.5,st-3.5),at=it?it.w-.6:9,At=it?it.d-.4:5,vt=it&&it.h||3;g(Ut,ht,0,at/2+.2,At/2+.2,-.5,vt+1)&&(Lt=!!it,f(Vt,Ut,vt/2,ht,0,at,vt,At),f(Vt,Ut,vt+.15,ht,0,at+.6,.24,At+.4),f(ne,Ut,Math.min(1.35,vt*.55),ht-(it?At/2-.1:1.6),0,Math.min(5.5,at*.72),.18,.35))}let H=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(H&&n&&!Lt){let[I,F]=[H.at[0],n(H.at[1])],{w:W,d:dt}=H;if(g(I,F,0,W/2,dt/2,-.5,1.4)){f(Vt,I,.08,F,0,W,.16,dt),f(Vt,I,.56,F-dt/2+.45,0,W*.86,.8,.7);for(let Z of[-1,1])f(Vt,I+Z*W*.36,.7,F+dt/2-.35,0,W*.2,1.08,.55);for(let Z of[-.28,0,.28])f(Vt,I+Z*W,1.12,F-dt/2+.4,0,.72,.34,.05),f(ne,I+Z*W,1.12,F-dt/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let I=t.stage,F=Array.isArray(t.screens)?t.screens:[],W=16;for(let bt of F)Math.abs(bt.at[0])-bt.w/2<I.w/2+2&&(W=Math.max(W,bt.at[1]+bt.h/2+1));Jt||(W=Math.min(W,Dt(0,n(I.setback+I.d))-2.2));let dt=n(I.setback+3),Z=n(I.setback+I.d-1.5),st=(dt+Z)/2,gt=Math.max(2,Math.abs(Z-dt));f(Ht,0,W+.3,Z,0,I.w+2,.45,.45);for(let bt of[-1,1]){let it=bt*(I.w*.38);if(f(Ht,it,W+.3,st,0,.42,.42,gt),!Jt){let Ut=Math.max(.5,Dt(it,Z)-(W+.5));f(Ht,it,W+.5+Ut/2,Z,0,.09,Ut,.09)}}let Nt=Math.min(I.w*.44,(i.floor&&i.floor.w||54)*.36),pt=Z-.3,et=Math.min(W-.5,14.5*Math.max(1,s*.85));for(let bt of[-1,1]){let it=bt*Nt;if(!g(it,pt,0,.85,.85,et-5.2,et+1))continue;f(Ht,it,et,pt,0,1.35,.22,.95);let Ut=Math.max(.3,W-et);f(Ht,it,et+Ut/2,pt,0,.1,Ut,.1);for(let ht=0;ht<8;ht++)f(Pt,it,et-.45-ht*.42,pt+Math.pow(ht,1.4)*.03,0,1.25,.34,.72,.08+ht*.055)}}return{parapets:v,fascia:_,glassPanels:D,rails:C,posts:N,underWalls:U,pilasters:O,sideCaps:R,concourses:z,rearWalls:V,stairs:K,strips:xt,vomTunnels:j,vomHeaders:G,vomSigns:P,cols:yt,trusses:mt,canopies:nt,canopyLips:ot,darkMetal:lt,spkBoxes:Pt,beacons:J,fohParts:Vt,fohGlow:ne,stageRig:Ht}}var Iu=4;function Mm({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:a=null,bowl:o=null}){let l=ib({venue:t,prod:e,seats:n,zStage:s,big:r,bowl:o}),c=new He(1,1,1),u=new De(1,1,2,2);u.rotateX(Math.PI/2);{let T=u.attributes.position,f=new Float32Array(T.count*3);for(let v=0;v<T.count;v++){let _=T.getZ(v)+.5,D=Math.abs(T.getX(v))>.25?.9:1,C=(.68+.42*_)*D;f[v*3]=f[v*3+1]=f[v*3+2]=C}u.setAttribute("color",new Bn(f,3))}let p=new He(1,1,1),h=p.attributes.position,d=new Float32Array(h.count*3);for(let T=0;T<h.count;T++){let f=h.getY(T)>0?1.12:.42;d[T*3]=d[T*3+1]=d[T*3+2]=f}p.setAttribute("color",new Bn(d,3));let m=new _n({vertexColors:!0}),y=[Yf(p,m,[["#585d68",l.parapets],["#8c9099",l.fascia],["#2c303a",l.underWalls],["#707580",l.pilasters],["#4a4f5a",l.sideCaps],["#545964",l.concourses],["#42464f",l.rearWalls],["#606570",l.vomHeaders],["#4c515c",l.cols],["#282c34",l.darkMetal],["#181b22",l.spkBoxes],["#242832",l.fohParts],["#565c68",l.stageRig]]),Yf(p,m,[["#7c818c",l.stairs],["#a8adb8",l.rails],["#7e8490",l.posts]],Iu),Yf(c,new en({}),[["#0b0d12",l.vomTunnels],["#ef4444",l.beacons]]),Wo(c,new en({color:"#cfe0f2",transparent:!0,opacity:.2,depthWrite:!1}),l.glassPanels,Iu),Wo(c,new en({color:"#38bdf8",transparent:!0,opacity:.72}),l.fohGlow)];for(let T of y)T&&i.add(T);let x=new en({color:"#247a58",toneMapped:!1}),g=Wo(c,x,l.vomSigns);g&&i.add(g);let w=new en({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),b=Wo(c,w,l.strips,Iu);b&&i.add(b),a||(a=new Sn,i.add(a));let S=[[c,new _n({color:"#5a606c"}),l.trusses],[u,new _n({color:"#505766",vertexColors:!0,side:Gn}),l.canopies],[c,new _n({color:"#3a3f4a"}),l.canopyLips]];for(let[T,f,v]of S){let _=Wo(T,f,v,Iu);_&&a.add(_)}return t.id==="taipei-dome"&&t.frames&&ym({scene:i,venue:t}),{ceilingGroup:a,stripsMat:b?w:null,exitMat:g?x:null}}var Kf=1024,Zf=1024,sb={half:84.39/2,r:36.5,lane:1.22},rb={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},ab={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},ob={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},lb={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},Xo=27.43,qf=1.4;function bm({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,a=s.d/2,o=s.chamfer||0,l=s.shape||[[-r+o,-a],[r-o,-a],[r,-a+o],[r,a-o],[r-o,a],[-r+o,a],[-r,a-o],[-r,-a+o]],c=new Jr;l.forEach(([b,S],T)=>T?c.lineTo(b,-S):c.moveTo(b,-S));let u=new po(c),p=u.attributes.position,h=u.attributes.uv,d=-r,m=r,y=-a,x=a;for(let b=0;b<p.count;b++)d=Math.min(d,p.getX(b)),m=Math.max(m,p.getX(b)),y=Math.min(y,p.getY(b)),x=Math.max(x,p.getY(b));for(let b=0;b<p.count;b++)h.setXY(b,(p.getX(b)-d)/(m-d),(p.getY(b)-y)/(x-y));let g=new Dn({color:"#c4c8d0",map:cb({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:d,x1:m,y0:y,y1:x}),roughness:.88,metalness:.04}),w=new ue(u,g);return w.rotation.x=-Math.PI/2,w.raycast=()=>{},{mesh:w}}function cb({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:a,y0:o,y1:l}){let c=document.createElement("canvas");c.width=Kf,c.height=Zf;let u=c.getContext("2d"),p=Kf/(a-r),h=Zf/(l-o),d=R=>(R-r)*p,m=R=>(R+l)*h,y=-o,x=(R,z,V,K,xt)=>{u.fillStyle=R,u.fillRect(d(z),m(V),(K-z)*p,(xt-V)*h)},g=(R,z,V,K,xt)=>{let j=Math.max(1,Math.round(xt*p));u.fillStyle=R,u.fillRect(Math.round(d(z)-j/2),m(V),j,(K-V)*h)},w=(R,z,V,K,xt)=>{let j=Math.max(1,Math.round(xt*h));u.fillStyle=R,u.fillRect(d(V),Math.round(m(z)-j/2),(K-V)*p,j)},b=R=>{u.save(),u.setTransform(p,0,0,h,d(0),m(0)),R(),u.restore()},S=(R,z)=>b(()=>{u.beginPath(),s.forEach(([V,K],xt)=>xt?u.lineTo(V,K):u.moveTo(V,K)),u.closePath(),u.lineJoin="round",u.strokeStyle=R,u.lineWidth=z*2,u.stroke()}),T={g:u,x0:r,x1:a,zMin:-l,zMax:y,rect:x,vLine:g,hLine:w,inMetres:b,strokePoly:S},f=i.floor.d/2,v=e&&e.stage,_=v&&n?n(v.setback+v.d):-f,D=v?v.w:24,C=(t||[]).filter(R=>R.kind==="floor"),N=null;if(C.length){N={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let R of C)N.x0=Math.min(N.x0,R.x),N.x1=Math.max(N.x1,R.x),N.z0=Math.min(N.z0,R.z),N.z1=Math.max(N.z1,R.z)}let U=ub(i);if(U==="hall"?db(T):(U==="track"?pb(T,{...ab,...rb[i.id]}):gb(T,ob[i.id]??f*.78,lb[i.id]),N&&Sm(T,"#3e414a",N.x0-qf,_,N.x1+qf,Math.min(y,N.z1+qf),!0)),fb(u),N){let R=Math.max(_+1.2,N.z0-.5);x("#262932",-D/2,_,D/2,R),w("#5a606e",R,-D/2,D/2,.12);let{x:z,w:V}=hb(C),K=_+1,xt=Math.min(y,N.z1+3);x("#282b33",z-V/2,K,z+V/2,xt);for(let j of[-1,1])g("#6e6a56",z+j*(V/2-.06),K,xt,.1)}let O=new gn(c);return O.colorSpace=Qe,O.anisotropy=4,O}function ub(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function hb(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function $f(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function fb(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor($f(t,1)*Kf),Math.floor($f(t,2)*Zf),1+(t%3===0),1)}function Sm({rect:i,vLine:t,hLine:e},n,s,r,a,o,l){let u="rgba(12,14,20,.34)",p="rgba(12,14,20,.55)";i(n,s,r,a,o);let h=Math.ceil((a-s)/2),d=Math.ceil((o-r)/2);for(let m=0;m<h;m++)for(let y=0;y<d;y++){let x=$f(m+1,y+1)-.5,g=s+m*2,w=r+y*2;i(x>0?`rgba(255,255,255,${(x*.07).toFixed(3)})`:`rgba(0,0,0,${(-x*.2).toFixed(3)})`,g,w,Math.min(a,g+2),Math.min(o,w+2))}for(let m=1;m<h;m++)t(m%4?u:p,s+m*2,r,o,.05);for(let m=1;m<d;m++)e(m%4?u:p,r+m*2,s,a,.05);if(l){for(let m of[s,a])t("#2c2f37",m,r,o,.3);e("#2c2f37",o,s,a,.3)}}function db(i){Sm(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function pb({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:a},{lanes:o,pitch:l,track:c,line:u,outer:p,turf:h}){let{half:d,r:m,lane:y}=sb,x=g=>{i.beginPath(),i.moveTo(-g,-d),i.arc(0,-d,g,Math.PI,Math.PI*2),i.lineTo(g,d),i.arc(0,d,g,0,Math.PI),i.closePath()};r(p,t,n,e,s),a(()=>{x(m+o*y),i.fillStyle=c,i.fill(),i.strokeStyle=u,i.lineWidth=.14;for(let b=0;b<=o;b++)x(m+b*y),i.stroke();x(m-.3),i.clip();let g=26,w=(d+m)*2/g;for(let b=0;b<g;b++)i.fillStyle=h[b%2?0:1],i.fillRect(-m,-d-m+b*w,m*2,w+.1);l&&(i.beginPath(),i.rect(-m,-d-m,m*2,(d+m)*2),mb(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function mb(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function gb({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:a,strokePoly:o},l,{turf:c="#293832",warn:u="#3c3834"}={}){r(c,t,n,e,s);let p=6;for(let h=n,d=0;h<s;h+=p,d++)d%2&&r("rgba(0,0,0,.13)",t,h,e,Math.min(s,h+p));a(()=>{let h=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(Xo*h,l-Xo*h),i.lineTo(0,l-Xo*h*2),i.lineTo(-Xo*h,l-Xo*h),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*h,l-130*h),i.lineTo(0,l),i.lineTo(130*h,l-130*h),i.stroke()}),o("#322f2c",4.7),o(u,4.5)}var Jf=192,pa=72,vb=.69,Tm=6.5,wm="system-ui, -apple-system, sans-serif";function xb(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),a=e.get(r);a?a.push(s):e.set(r,[s])}return function(r,a,o,l,c,u,p){let h=Math.cos(o),d=Math.sin(o),m=Math.hypot(l,c)+.35;for(let y=Math.floor((r-m)/2);y<=Math.floor((r+m)/2);y++)for(let x=Math.floor((a-m)/2);x<=Math.floor((a+m)/2);x++)for(let g of e.get(n(y,x))||[]){if(g.y+2.1<=u||g.y>=p)continue;let w=g.x-r,b=g.z-a;if(Math.abs(w*h-b*d)<l+.23&&Math.abs(w*d+b*h)<c+.22)return!1}return!0}}function yb(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let o=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-o,nx:o,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let a=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,a),r.t1=Math.max(r.t1,a),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((o,l)=>o.y-l.y),r=1/0,a=-1/0;for(let o of s){r=Math.min(r,o.t0),a=Math.max(a,o.t1),o.width=o.t1-o.t0,o.mid=(o.t0+o.t1)/2;let l=o.sx/o.n,c=o.sz/o.n,u=o.mid-(l*o.ax+c*o.az);o.px=l+o.ax*u,o.pz=c+o.az*u}return{n:e,t0:r,t1:a,r0:s[0],rb:s[s.length-1]}})}function _b({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,a=Math.max(1,Math.round(r/7.5)),o=r/a;for(let l=0;l<a;l++){let c=t-.21+(l+.5)*o-i.mid;if(Math.abs(c)>=(o+n)/2)continue;let u=i.px+i.ax*c+i.nx*.5,p=i.pz+i.az*c+i.nz*.5,h=o/2-.02;if(!(i.y<=Tm&&s(u,p,i.yaw,h,.2,.2,i.y-.1))&&!s(u,p,i.yaw,h,.14,i.y-.2,i.y+1))return!1}return!0}function Mb({seats:i,behind:t,big:e,openRoof:n}){let s=yb(i),r=xb(i),a=Math.sqrt(e),o=new Map;for(let l of s){let{n:c,r0:u}=l,{block:p,y:h,yaw:d,width:m}=u;if(t.has(p)||c<4||!(m>=2.2)||!(h>=.45))continue;let y=`${p}|${u.level}`,x=o.get(y);if(x&&x.width>=m)continue;let g=h<=Tm,w=h+(g?.29:.12),b=Math.min(Math.max(1.15,m*.16),2.2*a),S=Math.min(g?.3:.62,.44*a);if(!_b(l,b,r))continue;let T=vb;for(let{rb:_,t0:D,t1:C}of s){let N=_.nx*u.nx+_.nz*u.nz;if(N<.96)continue;let U=(D+C)/2-_.mid,O=_.px+_.ax*U-_.nx*.675-u.px,R=_.pz+_.az*U-_.nz*.675-u.pz,z=(O*_.nx+R*_.nz)/N+Math.sqrt(Math.max(0,1-N*N))/N*b/2;if(z+.02<=T||z>1.2||Math.abs(O*_.ax+R*_.az)>(C-D+1.02+b)/2)continue;let V=_.y+1.4,K=n?Math.min(4.5,_.y+1.2):Math.min(6,_.y+2.4);if(V<=w-S/2||V-K>=w+S/2)continue;let xt=C-D+1.02,j=Math.max(1,Math.round(xt/7.5)),G=xt/j;for(let P=0;P<j;P++){let yt=(P+.5)*G-xt/2;if(Math.abs(yt+O*_.ax+R*_.az)>=(G+b)/2)continue;let mt=u.px+O+_.ax*yt-_.nx*.175,nt=u.pz+R+_.az*yt-_.nz*.175;if(r(mt,nt,_.yaw,G/2-.04,.25,V-K,V+.2)){T=z+.02;break}}}let f=u.px+u.nx*T,v=u.pz+u.nz*T;r(f,v,d,b/2,.02,w-S/2,w+S/2)&&o.set(y,{block:p,yaw:d,width:m,x:f,y:w,z:v,w:b,h:S})}return[...o.values()]}function bb(i,t,e,n){let s=document.createElement("canvas");s.width=e*Jf,s.height=n*pa;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:o,w:l,h:c},u)=>{let p=pa*l/c;r.setTransform(Jf/p,0,0,1,u%e*Jf,Math.floor(u/e)*pa),r.fillStyle="#171b24",r.fillRect(0,0,p,pa),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,p-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,p-5,pa-5);let h=String(t&&t[o]||o),d=p-24,m=46;r.font=`700 ${m}px ${wm}`;let y=r.measureText(h).width;y>d&&(m=Math.floor(m*d/y),r.font=`700 ${m}px ${wm}`),r.fillStyle="#eef2f8",r.fillText(h,p/2,pa/2+3)});let a=new gn(s);return a.colorSpace=Qe,a.anisotropy=4,a}function Am({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let a=Mb({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),o=a.length;if(!o)return{mesh:null};let l=Math.ceil(Math.sqrt(o)),c=Math.ceil(o/l),u=new Float32Array(o*3),p=new Float32Array(o),h=new Float32Array(o*2),d=new Float32Array(o*2);a.forEach((w,b)=>{u.set([w.x,w.y,w.z],b*3),p[b]=w.yaw,h.set([w.w,w.h],b*2),d.set([b%l,Math.floor(b/l)],b*2)});let m=new De(1,1),y=new Ni;y.index=m.index,y.setAttribute("position",m.getAttribute("position")),y.setAttribute("uv",m.getAttribute("uv")),y.setAttribute("aPos",new $e(u,3)),y.setAttribute("aYaw",new $e(p,1)),y.setAttribute("aSize",new $e(h,2)),y.setAttribute("aCell",new $e(d,2)),y.instanceCount=o;let x=new Ae({uniforms:{uMap:{value:bb(a,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:Gn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),g=new ue(y,x);return g.layers.set(4),g.raycast=()=>{},g.frustumCulled=!1,i.add(g),{mesh:g}}var jf=()=>{},Cm=4,ma=.25,Sb=new Y(0,1,0),wb=new Y(0,0,1);function Rm({scene:i,venue:t,roofY:e=(o,l)=>ha(t,o,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:a}){let o=t.shell||{},l=o.roof||{};if(l.open)return i.add(Tb(n,s)),{lightsMat:null};let c=o.walls.x,u=o.walls.z,p=o.plan||{shape:"rect"},h=o.structure||{type:"none"},d=o.finish||{},m={wx:c,wz:u,roof:l,plan:p,struct:h,finish:d,big:n,center:p.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:h.depth||2.4,yAt:e},y=Ab(m,a());y.raycast=jf,i.add(y);let x=[],g=[];h.type==="trusses"?(m.profile==="flat"?Nb:Db)(m,x,g):h.type==="trigrid"?Ub(m,x,g):h.type==="crossed"?Fb(m,x,g):h.type==="rings"?zb(m,x,g):(ga(m,g,12,p.r*.35),ga(m,g,18,p.r*.68));let w=g.length?new en({color:"#fff4e0",transparent:!0,opacity:.92}):null,b=[Cb(m),Em(Lb(),new _n({color:h.color||"#626873"}),x),Em(new hn(.5,.5,1,12),w,g)];for(let S of b)S&&(S.raycast=jf,S.layers.set(Cm),r.add(S));return{lightsMat:w}}function Tb(i,t){let e=[],n=210*i;for(let a=0;a<(t?180:320);a++){let o=Math.sin(a*12.9898)*43758.5453,l=Math.sin(a*78.233)*43758.5453,c=(o-Math.floor(o))*Math.PI*2,u=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(u)*n,Math.sin(u)*n+20,Math.sin(c)*Math.cos(u)*n)}let s=new pn;s.setAttribute("position",new Xe(e,3));let r=new cr(s,new Zr({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=jf,r.layers.set(Cm),r}function Ab({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[a,o],profile:l,depth:c,yAt:u},p){let h=e.shape==="circle",d=e.r,m;h?m=Math.max(u(a,o),u(a+d,o),u(a,o+d))+1.5:(m=Math.max(u(i,t),u(0,0),u(i,0),u(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(m=Math.max(m,r.y0+c+1.2))),p.repeat.set(h?Math.max(12,Math.round(2*Math.PI*d/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(m/8)));let y=new ue(h?new hn(d,d,m,64,1,!0):new He(i*2,m,t*2),new Dn({color:h&&s.wall==="concrete"?"#56585e":"#4a4c52",map:p,roughness:.9,metalness:.05,side:Jn}));return y.position.set(h?a:0,m/2-.05,h?o:0),y}var Eb={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function Cb({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:a,profile:o,depth:l,yAt:c}){if(o==="cap"){let y=Eb[s.roof]||"#646874",x=n.type==="rings",g=new _n({color:y,vertexColors:!0,side:x?qe:Gn}),w=Rb(a,e.r+.5,c,x?(b,S,T)=>Bb({plan:e,center:a,yAt:c},b,S,T):null);if(s.roof==="membrane"){let{pitch:b,offset:S}=Pm(e,n),T=w.attributes.position,f=[];for(let v=0;v<T.count;v++){let _=T.getX(v)-a[0],D=T.getZ(v)-a[1];f.push((_+D)*Math.SQRT1_2/b-S,(D-_)*Math.SQRT1_2/b-S)}w.setAttribute("uv",new Xe(f,2)),g.map=Pb()}return new ue(w,g)}let u=o==="flat",p=u?2:28,h=new De(i*2,t*2,p,p);if(h.rotateX(Math.PI/2),u){let y=new ue(h,new _n({color:"#42464e",side:Gn}));return y.position.y=r.y0+(n.side==="above"?l:0)+.15,y}let d=h.attributes.position;for(let y=0;y<d.count;y++)d.setY(y,c(d.getX(y),d.getZ(y))+ma);if(h.computeVertexNormals(),s.roof!=="timber-louver")return new ue(h,new _n({color:"#42464e",side:Gn}));let m=Ib();return m.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new ue(h,new _n({color:"#c4b4a0",map:m,side:Gn}))}function Rb([i,t],e,n,s){let o=[],l=[],c=[],u=(d,m,y)=>{o.push(d,n(d,m)+ma,m);let x=1.05-.33*(y/10);l.push(x,x,x)};u(i,t,0);for(let d=1;d<=10;d++)for(let m=0;m<48;m++){let y=m/48*Math.PI*2,x=e*d/10;u(i+Math.cos(y)*x,t+Math.sin(y)*x,d)}let p=(d,m)=>d?1+(d-1)*48+m%48:0;for(let d=0;d<10;d++)for(let m=0;m<48;m++){let y=p(d,m),x=p(d+1,m),g=p(d+1,m+1),w=p(d,m+1);c.push(y,x,g),d&&c.push(y,g,w)}s&&s(o,l,c);let h=new pn;return h.setAttribute("position",new Xe(o,3)),h.setAttribute("color",new Xe(l,3)),h.setIndex(c),h.computeVertexNormals(),h}function Pb(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=Math.min(a,127-a)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-o,4)-.17*Math.pow(1-l,4),u=Math.abs(a-128/2)<1||Math.abs(r-128/2)<1?.95:1,p=Math.round(255*c*u),h=(r*128+a)*4;n.data[h]=p,n.data[h+1]=p,n.data[h+2]=Math.round(p*.985),n.data[h+3]=255}e.putImageData(n,0,0);let s=new gn(t);return s.wrapS=s.wrapT=Pi,s.colorSpace=Qe,s.anisotropy=4,s}function Ib(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let a=Math.sin((r+1)*12.9898)*43758.5453,o=a-Math.floor(a);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*o)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new gn(i);return s.wrapS=s.wrapT=Pi,s.colorSpace=Qe,s.anisotropy=4,s}function Lb(){let i=new He(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function Em(i,t,e){if(!e.length)return null;let n=new mn(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function gi(i,t,e,n,s){let r=new Y(...t),a=new Y(...e),o=a.clone().sub(r),l=o.length();l<1e-4||(o.divideScalar(l),o.z<0&&o.negate(),i.push(new Pe().compose(r.add(a).multiplyScalar(.5),new Rn().setFromUnitVectors(wb,o),new Y(n,s,l))))}function Qf(i,t,e,n,s,r){let o=new Y((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new Pe().compose(new Y(e,t(e,n)+s,n),new Rn().setFromUnitVectors(Sb,o),new Y(r,.08,r)))}function ga({center:[i,t],yAt:e,big:n},s,r,a){for(let o=0;o<r;o++){let l=(o+.5)/r*Math.PI*2;Qf(s,e,i+Math.cos(l)*a,t+Math.sin(l)*a,-.15,.9*n)}}function Db({wx:i,wz:t,struct:e,big:n,yAt:s},r,a){let o=e.count||22,l=8,c=i-.6;for(let u=0;u<o;u++){let p=-t+3+(t*2-6)*u/(o-1),h=(d,m)=>{let y=-c+c*2*d/l;return[y,s(y,p)+m,p]};for(let d=0;d<=l&&(gi(r,h(d,-.25),h(d,.9),.2,.2),d!==l);d++)gi(r,h(d,-.25),h(d+1,-.25),.34,.16),gi(r,h(d,.9),h(d+1,.9),.3,.16);if(u%3===1)for(let d=-2;d<=2;d++)Qf(a,s,d/2*i*.74,p,-.32,.9*n)}}function Nb({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:a},o,l){let c=n.count||16,u=8,p=i-.5,h=.24,d=e.y0+h/2,m=e.y0+s;for(let y=0;y<c;y++){let x=-t+6+(t*2-12)*y/(c-1),g=(w,b)=>[-p+p*2*w/u,b,x];for(let w=0;w<=u&&(gi(o,g(w,d),g(w,m),.14,.14),w!==u);w++){gi(o,g(w,d),g(w+1,d),h,h),gi(o,g(w,m),g(w+1,m),h,h);let b=w%2===0;gi(o,g(w,b?d:m),g(w+1,b?m:d),.16,.16)}if(y%2===0)for(let w=0;w<6;w++)Qf(l,a,i*(-.85+.34*w),x,-.04,1.1*r)}}function Ub({plan:i,struct:t,center:[e,n],yAt:s,big:r},a,o){let l=t.rings||5,c=t.segments||24,u=i.r-.4,p=.2,h=(d,m)=>{let y=m/c*Math.PI*2,x=u*d/l,g=e+Math.cos(y)*x,w=n+Math.sin(y)*x;return[g,s(g,w)-.35,w]};for(let d=1;d<=l;d++)for(let m=0;m<c;m++){if(gi(a,h(d,m),h(d,m+1),p,p),gi(a,h(d-1,m),h(d,m),p,p),d===1)continue;let y=(d+m)%2;gi(a,h(d-1,m+y),h(d,m+1-y),p*.8,p*.8)}ga({center:[e,n],yAt:s,big:r},o,8,u*1.5/l),ga({center:[e,n],yAt:s,big:r},o,24,u*(l-1.5)/l)}function Pm(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function Fb({plan:i,struct:t,center:[e,n],yAt:s,big:r},a,o){let{n:l,pitch:c}=Pm(i,t),u=i.r-.4,p=t.thick,h=Math.SQRT1_2;for(let d=0;d<l;d++){let m=(d-(l-1)/2)*c,y=Math.sqrt(u*u-m*m),x=[-y];for(let g=0;g<l;g++){let w=(g-(l-1)/2)*c;Math.abs(w)<y-.5&&x.push(w)}x.push(y);for(let g of[1,-1]){let w=b=>{let S=e+(g>0?m-b:b-m)*h,T=n+(m+b)*h;return[S,s(S,T)+ma-p/2,T]};for(let b=1;b<x.length;b++)gi(a,w(x[b-1]),w(x[b]),p,p)}}ga({center:[e,n],yAt:(d,m)=>s(d,m)-p,big:r},o,36,i.r*.94)}var Ob=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],Im=.21,Yo=48;function Bb({plan:i,center:[t,e],yAt:n},s,r,a){let o=h=>n(t+h,e),l=(h,d,m,y,x,g)=>{let w=s.length/3;for(let b=0;b<Yo;b++){let S=b/Yo*Math.PI*2,T=Math.cos(S),f=Math.sin(S);s.push(t+T*h,d,e+f*h,t+T*m,y,e+f*m),r.push(x,x,x,g,g,g)}for(let b=0;b<Yo;b++){let S=w+b*2,T=S+1,f=(b+1)%Yo,v=w+f*2,_=v+1;a.push(S,T,_,S,_,v)}};for(let[h,d]of Ob){let m=h*i.r,y=d*i.r,x=o(y)-.45,g=x+(o(m)-o(y))*.45;l(m,g,y,x,2.9*.82,2.9),l(m,o(m)+ma,m,g,2.9*.3,2.9*.55),l(y,x,y,o(y)+ma,2.9*.6,2.9*.35)}let u=Im*i.r,p=o(u)-.45;l(.02,p+1.1,u*.5,p+.8,2.9*.75,2.9*.85),l(u*.5,p+.8,u,p,2.9*.85,2.9),l(u,p,u,o(u)+ma,2.9*.6,2.9*.35)}function zb({plan:i,center:[t,e],yAt:n,big:s},r,a){let o=Yo,l=(u,p,h)=>{let d=p/o*Math.PI*2,m=t+Math.cos(d)*u*i.r,y=e+Math.sin(d)*u*i.r;return[m,n(m,y)+h,y]};for(let[u,p]of[[Im,.24],[.36,.405],[.525,.565]])for(let h=0;h<o;h++)gi(r,l(h%2?u:p,h,-.3),l(h%2?p:u,h+1,-.3),.22,.22);let c=[.7,.845,.99];for(let u=1;u<c.length;u++)for(let p=0;p<o;p++){let h=(u+p)%2;gi(r,l(c[u],p,-.45),l(c[u],p+1,-.45),.4,.4),gi(r,l(c[u-1],p+h,-.45),l(c[u],p+1-h,-.45),.36,.36)}ga({center:[t,e],yAt:(u,p)=>n(u,p)-.6,big:s},a,36,i.r*.712)}var Lm=.45,kb=.3,Hb=6,Gb=new Zt("#15171c"),Vb=new Zt("#101824"),Wb=new Zt("#263850");function Xb(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,a]=s.c||e;for(let o of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/Hb)):1,c=s.w/s.r;for(let u=0;u<l;u++){let p=o*(s.a*Math.PI/180)+(s.curve?((u+.5)/l-.5)*c:0),h=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:h,h:s.h,pad:s.pad??kb,single:l===1,yaw:p+Math.PI,x:r+Math.sin(p)*s.r,y:s.y0+s.h/2,z:a+Math.cos(p)*s.r})}}}return n}function Yb(i){return new Pe().compose(new Y(i.x,i.y,i.z),new Rn().setFromEuler(new Ii(0,i.yaw,0)),new Y(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,Lm))}function Dm({venue:i,ceilingGroup:t}){let e=Xb(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],a=(h,d,m)=>{h.applyMatrix4(d);let y=h.attributes.position,x=n.length/3;for(let g=0;g<y.count;g++){let w=m(y.getY(g));n.push(y.getX(g),y.getY(g),y.getZ(g)),s.push(w.r,w.g,w.b)}for(let g of h.index.array)r.push(x+g)},o=new Y,l=new Zt;for(let h of e){a(new He(1,1,1),Yb(h),()=>Gb),o.set(Math.sin(h.yaw),0,Math.cos(h.yaw)).multiplyScalar(Lm/2+.03);let d=new Pe().makeRotationY(h.yaw).setPosition(h.x+o.x,h.y,h.z+o.z);a(new De(h.w,h.h),d,m=>l.lerpColors(Vb,Wb,(m-h.y)/h.h+.5))}let c=new pn;c.setAttribute("position",new Xe(n,3)),c.setAttribute("color",new Xe(s,3)),c.setIndex(r);let u=new en({vertexColors:!0}),p=new ue(c,u);return p.raycast=()=>{},p.layers.set(4),t.add(p),{boardsMat:u}}function qb(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function Nm(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,a=new Map;for(let o of t){if(o.kind==="floor")continue;let l=r.get(o.block);l?(l[0]+=o.x,l[1]+=o.z,l[2]++):r.set(o.block,[o.x,o.z,1])}for(let[o,[l,c,u]]of r){let p=Math.abs(Math.atan2(l/u-n,c/u-s))*180/Math.PI;a.set(o,e.rules.find(h=>(!h.prefix||o.startsWith(h.prefix))&&(!h.a||p>=h.a[0]&&p<=h.a[1])))}return o=>{if(o.kind==="floor")return null;let l=a.get(o.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,u]=l.patch||[1,1];return l.colors[Math.floor(qb(`${o.block}|${Math.floor(o.row/c)}|${Math.floor(o.num/u)}`)*l.colors.length)]}}var Kb={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},Um=new Zt("#f59e0b"),Ks=60,Lu=28,Zb=new Y(46,52,78),$b=new Y(0,4,-6),Du=()=>{},qo=new dn;function zn(i,t,e,n=1,s=1,r=1,a=0,o=0){return qo.position.set(i,t,e),qo.rotation.set(o,a,0),qo.scale.set(n,s,r),qo.updateMatrix(),qo.matrix.clone()}function Zs(i,t,e,n){if(!n.length)return;let s=new mn(t,e,n.length);n.forEach((r,a)=>s.setMatrixAt(a,r)),s.raycast=Du,i.add(s)}function w3(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:a,area:o,screenText:l=null,reduce:c=!1,mobile:u=!1,arrive:p=!0,canvas:h=null,context:d=null,initialSeat:m=null,initialEye:y=1.55,initialStand:x=!0,initialCompare:g=null,onPick:w,onZoom:b,onContextLost:S=null,onContextRestored:T=null}={}){let f=e.venues&&e.venues[t.id]||{},v=new Set(f.behind||[]),_=o?o.z0:-t.floor.d/2,D=_>-t.floor.d/2+.5,C=A=>_+A,N=((e.venues||{})[t.id]||{}).partition,U=N!=null?C(N):null,O=o?o.z1:t.floor.d/2,R=O-_,z=U!=null||D,V=Math.max(1,t.shell.walls.x/57),K=!z||V>1,xt=K?Zb.clone().multiplyScalar(V>1?V*1.1:1):new Y(t.shell.walls.x*.9,R*.42,O-R*.05),j=K?$b.clone().multiplyScalar(V):new Y(0,0,_+R*.45),G=a||e.screens||[],P=(A,B=0)=>new Y(A[0],A[1]+B,C(A[2])),yt={antialias:!u,alpha:!0,powerPreference:"high-performance"};h&&d&&(yt.canvas=h,yt.context=d);let mt=new vu(yt);mt.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let nt=Math.min(devicePixelRatio||1,u?1.5:2),ot=nt;mt.setPixelRatio(ot),mt.outputColorSpace=Qe,mt.toneMapping=wo,mt.toneMappingExposure=1.12,mt.domElement.setAttribute("aria-hidden","true"),mt.domElement.tabIndex=-1,i.prepend(mt.domElement);let lt=new or,Pt=t.shell.roof.open?"#090f1d":"#15161a";lt.background=new Zt(Pt),lt.fog=new Ja(Pt,90*V,220*V);let J=new Hn(50,1,m?.2:1.5,500*V);J.position.copy(xt),J.lookAt(j);let Vt=new vo("#fff3e2","#a89f92",1.6);lt.add(Vt);let ne=new ea("#fff6ea",1.4);ne.position.set(-30,60,40),lt.add(ne);let Ht=new ea("#7cc8ff",1.2);Ht.position.set(0,20,-40),lt.add(Ht);let Ft=t.floor,{mesh:Xt}=bm({venue:t,seats:n,prod:e,zStage:C});lt.add(Xt);let Dt=t.shell.plan||{},[Jt,ae]=Dt.center||[0,0],fe=Math.max(t.shell.walls.x,(Dt.r||0)+Math.abs(Jt))+4,Wt=Math.max(t.shell.walls.z,(Dt.r||0)+Math.abs(ae))+4,te=new ue(new De(fe*2,Wt*2),new _n({color:t.id==="taipei-dome"?"#1a1c22":"#34373e"}));te.rotation.x=-Math.PI/2,te.position.y=-.02,lt.add(te);let re=t.shell.walls.x,he=t.shell.walls.z,de=t.shell.roof,be=(A,B)=>ha(t,A,B),$=new Sn;lt.add($);let _e=Rm({scene:lt,venue:t,roofY:be,big:V,mobile:u,ceilingGroup:$,wallPanelTexture:oS}),{boardsMat:ge}=Dm({venue:t,ceilingGroup:$});{let A=new _n({color:"#121829"}),B=new _n({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),ft=t.shell.dropWalls;if(ft)for(let rt of ft.z){if(U!=null&&rt>=U-.5||D&&rt<=_+.5)continue;let wt=be(0,rt),Tt=new ue(new He(re*2,wt-ft.y,.4),B);Tt.position.set(0,(wt+ft.y)/2,rt),lt.add(Tt)}if(D){let rt=de.open||!!Ft.shape,wt=rt?Math.min(e.stage.header?e.stage.header.y:28,be(0,_)):be(0,_),Tt=new ue(new De(rt?Math.min(re*2,e.stage.w):re*2,wt),new _n({color:"#05070c"}));Tt.position.set(0,wt/2,_),lt.add(Tt)}if(U!=null){let rt=be(0,U),wt=new ue(new De(re*2,rt),A);wt.rotation.y=Math.PI,wt.position.set(0,rt/2,U),lt.add(wt)}}let oe=new dn,zt=t.id==="taipei-dome"&&t.frames?null:Cu(n);{let A=zt?zt.treads:mm(n),B=new He(1,1,1);{let rt=B.attributes.position,wt=new Float32Array(rt.count*3);for(let Tt=0;Tt<rt.count;Tt++){let Bt=rt.getY(Tt)>0?rt.getZ(Tt)>0?1.15:.6:.25;wt[Tt*3]=wt[Tt*3+1]=wt[Tt*3+2]=Bt}B.setAttribute("color",new Xe(wt,3))}let ft=new mn(B,new _n({color:"#6b6e76",vertexColors:!0}),A.length);A.forEach((rt,wt)=>{oe.position.set(rt.x,rt.y,rt.z),oe.rotation.set(0,rt.yaw,0),oe.scale.set(rt.w,rt.h,rt.d),oe.updateMatrix(),ft.setMatrixAt(wt,oe.matrix)}),lt.add(ft)}let{stripsMat:It,exitMat:Yt}=Mm({scene:lt,venue:t,prod:e,seats:n,zStage:C,big:V,ceilingGroup:$,bowl:zt}),jt=iS(),L=new _n({color:"#ffffff",vertexColors:!0}),M=[],k=new Array(n.length),ut=new Array(n.length),tt=new Map,Rt=ut,Ot="level",Mt=Nm(t,n),Ct=null;{let A=new Map,B=(rt,wt)=>{let Tt=rt+(wt?"|b":""),Bt=A.get(Tt);return Bt||(Bt=new Zt(Kb[rt]||"#556"),wt&&Bt.multiplyScalar(.45),A.set(Tt,Bt)),Bt},ft=Array.from({length:9},()=>[]);for(let rt=0;rt<n.length;rt++){let wt=n[rt];ft[wt.kind==="floor"?0:1+(Math.floor((Math.atan2(wt.x,wt.z)+Math.PI)/(Math.PI*2)*8)&7)].push(rt)}for(let rt of ft){let wt=rt.length;if(!wt)continue;let Tt=new mn(jt,L,wt),Bt=Tt.instanceMatrix.array,le=new Uint32Array(wt);for(let Ee=0;Ee<wt;Ee++){let ze=rt[Ee],Ue=n[ze],Te=Ee*16,yn=Math.cos(Ue.yaw),Ke=Math.sin(Ue.yaw);Bt[Te]=yn,Bt[Te+1]=0,Bt[Te+2]=-Ke,Bt[Te+3]=0,Bt[Te+4]=0,Bt[Te+5]=1,Bt[Te+6]=0,Bt[Te+7]=0,Bt[Te+8]=Ke,Bt[Te+9]=0,Bt[Te+10]=yn,Bt[Te+11]=0,Bt[Te+12]=Ue.x,Bt[Te+13]=Ue.y,Bt[Te+14]=Ue.z,Bt[Te+15]=1;let tn=B(Ue.kind==="floor"?"1F":Ue.level,v.has(Ue.block));Tt.setColorAt(Ee,tn),le[Ee]=ze,k[ze]={mesh:Tt,localIdx:Ee},tt.set(Ue,ze),ut[ze]=tn}Tt.instanceMatrix.needsUpdate=!0,Tt.instanceColor&&(Tt.instanceColor.needsUpdate=!0),Tt.computeBoundingBox(),Tt.computeBoundingSphere(),Tt.frustumCulled=!0,Tt.layers.set(4),Tt.userData.globalIndices=le,lt.add(Tt),M.push(Tt)}}let Gt=new Sn;Gt.visible=!1,lt.add(Gt);let q=!1;function Lt(){if(q)return;q=!0;let A=new Map;for(let B=0;B<n.length;B++){let ft=n[B],rt=A.get(ft.block);rt||(rt={n:0,x:0,y:0,z:0,floor:ft.kind==="floor"},A.set(ft.block,rt)),rt.n++,rt.x+=ft.x,ft.y>rt.y&&(rt.y=ft.y),rt.z+=ft.z}A.size&&Gt.add(Jb(A,t.names))}let H=e.stage,I=new Sn;lt.add(I);let F=aS();F.repeat.set(Math.max(4,Math.round(H.w/4)),Math.max(2,Math.round(H.d/4)));let W=new Dn({color:"#1a2030",map:F,roughness:.16,metalness:.62}),dt=new ue(new He(H.w,H.h,H.d),W);dt.position.set(0,H.h/2,C(H.setback+H.d/2)),I.add(dt);let Z=W0(),st={uVidCol:{value:new Zt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},gt=new Ae({uniforms:{...Z,...st},...mi,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec2 vUv;
      uniform vec3 uStageCol, uC2, uVidCol; uniform float uTime, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uHouse, uBlackout, uHdr, uVidMix, uVidLuma;
      void main() {
        float x = (vUv.x - 0.5) * 2.0, z = vUv.y;
        // \u77E9\u5F62\u4E3B\u87A2\u5E55\u9762\u5149\u6E90\uFF08RectArea\uFF09\u5728\u6FD5\u9ED1\u5730\u677F\u4E0A\u62C9\u51FA\u7684\u5BEC\u5E73\u93E1\u9762\u53CD\u5C04\u5E36\uFF08\u9760\u5F8C\u7DE3\u6700\u4EAE\u3001\u5F80\u524D\u5E73\u6ED1\u8870\u6E1B\uFF09
        float screenRect = (1.0 - smoothstep(0.28, 0.54, abs(x))) * smoothstep(0.0, 0.14, z) * pow(1.0 - z, 1.15);
        // \u4E2D\u592E\u7C60\u5B50\u8207\u4E3B\u87A2\u5E55\u7684\u62C9\u9577\u6838\u5FC3\u5012\u5F71\uFF0B\u5169\u5074\u526F\u87A2\u5E55\u5149\u5E36\uFF0B\u7D30\u5FAE\u821E\u53F0\u63A5\u7E2B\u7D0B\u7406
        float center = exp(-x * x * 5.2) * smoothstep(0.0, 0.15, z) * (1.0 - smoothstep(0.55, 1.0, z));
        float wings = (exp(-pow((abs(x) - 0.64) * 3.4, 2.0)) * 0.55) * smoothstep(0.05, 0.25, z) * (1.0 - smoothstep(0.65, 1.0, z));
        float micro = 0.84 + 0.16 * sin(vUv.x * 160.0) * sin(vUv.y * 55.0 + uTime * 0.2);
        vec3 screenCol = mix(uStageCol * 1.18, uVidCol * 1.25, uVidMix * 0.65);
        vec3 col = mix(screenCol, uC2, wings * 0.42);
        col = mix(col, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.55);
        col = mix(col, vec3(1.0, 0.48, 0.16), uFireK * 0.78);
        col = mix(col, vec3(1.15, 1.18, 1.25), uStrobeK * 0.45);
        float screenPow = mix(0.42, 0.22 + uVidLuma * 0.85, uVidMix);
        float a = (screenRect * screenPow + center * 0.46 + wings * 0.32) * micro * (0.36 + uHit * 0.24 + uRaise * 0.18 + uWarmHeat * 0.28 + uFireK * 0.45 + uStrobeK * 0.35) * (1.0 - uHouse) * (1.0 - uBlackout * 0.92);
        float gain = mix(min(0.65, a), min(1.38, a * 1.18), uHdr);
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`}),Nt=new ue(new De(H.w*.98,H.d*.96),gt);Nt.rotation.x=-Math.PI/2,Nt.position.set(0,H.h+.016,C(H.setback+H.d/2)),Nt.raycast=Du,I.add(Nt);let pt=new De(1,1),et={value:new Zt("#5fd4ff")};function bt(A,B=1,ft=.65){let rt=new Ae({uniforms:{...Z,uMap:{value:A},uRimCol:et,uOp:{value:B},uRim:{value:ft},uStep:{value:[1/(A.image?A.image.width:160),1/(A.image?A.image.height:180)]}},transparent:!0,depthWrite:!1,side:qe,vertexShader:`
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
        }`}),wt=new ue(pt,rt);return wt.raycast=Du,wt.frustumCulled=!1,wt}let it={guitar:null,bass:null,list:[]};{let A=new Dn({color:"#10141f",roughness:.65,metalness:.25}),B=new He(.95,.36,.55),ft=C(H.setback+H.d-.7),rt=H.w>45?8:6,wt=[];for(let ze=0;ze<rt;ze++)wt.push(zn(((ze+.5)/rt-.5)*(H.w*.72),H.h+.18,ft,1,1,1,0,.28));Zs(I,B,A,wt);let Tt=e.cage&&e.cage.baseH?e.cage:null,Bt=C(H.setback+Math.min(H.d-2,Tt?Tt.at[2]-H.setback+Tt.d/2+1.4:H.riser?(H.riser.z||0)+H.riser.d+2.2:H.d*.55)),le=Tt?Math.max(Tt.w*.76,8.6):Math.min(H.w*.36,14),Ee=[["guitar",-le],["drums",-le*.34],["bass",le*.34],["keys",le]];for(let[ze,Ue]of Ee){let Te=bt(lS(ze),.9,.55);Te.scale.set(ze==="drums"?2.1:1.4,1.95,1),Te.position.set(Ue,H.h+.98,Bt),I.add(Te);let yn={role:ze,mesh:Te,x:Ue,z:Bt,baseRim:.55};it.list.push(yn),(ze==="guitar"||ze==="bass")&&(it[ze]=yn)}}let Ut=Am({scene:lt,venue:t,seats:n,behind:v,big:V,U:Z});Z.uFog.value=.011,Z.uCen.value=[0,7];let ht=K0(Z);ht.uniforms.uBarHalfW.value=H.w*.5;let at=new ue(new He(H.w,.14,.06),ht);at.position.set(0,H.h-.08,C(H.setback+H.d)+.03),I.add(at);let At={front:C(H.setback+H.d),top:H.h,truss:16,back:O,width:t.floor.w,cage:P(e.cage.at),drum:!!(e.cage.shape==="round"&&e.cage.baseH)},vt=em({renderer:mt,scene:lt,U:Z,reduce:c,mobile:u,seats:n,stage:At}),Q=H.riser;if(Q){let A=H.setback+(Q.z||0),B=new ue(new He(Q.w,Q.h,Q.d),W);B.position.set(0,H.h+Q.h/2,C(A+Q.d/2)),I.add(B);let ft=new ue(new De(Q.w,Q.h));vt.add(ft,"riser",{w:Q.w,h:Q.h,x:0,y:H.h+Q.h/2}),ft.position.set(0,H.h+Q.h/2,C(A+Q.d)+.03),I.add(ft);for(let rt of Q.boxes||[]){let wt=A+(rt.z==null?(Q.d-rt.d)/2:rt.z)+rt.d/2,Tt=H.h+Q.h,Bt=new ue(new He(rt.w,rt.h,rt.d),W);Bt.position.set(rt.x,Tt+rt.h/2,C(wt)),I.add(Bt);let le=new ue(new De(rt.w,rt.h));vt.add(le,"box",{w:rt.w,h:rt.h,x:rt.x,y:Tt+rt.h/2}),le.position.set(rt.x,Tt+rt.h/2,C(wt+rt.d/2)+.03),I.add(le)}}for(let[A,B,ft,rt]of H.hang||[]){let wt=new ue(new He(ft,rt,1.2),new _n({color:"#07090f"}));wt.position.set(A,B+rt/2,C(H.setback+1)),I.add(wt)}let ct=e.cage,kt=P(ct.at),Kt=new Sn;Kt.position.copy(kt),I.add(Kt);let $t=new Dn({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),qt=new ta("#5fd4ff",16,95*V,1.35);qt.position.set(kt.x,kt.y+3.2,kt.z+5),lt.add(qt);let Qt=Math.min(34,Math.max(18,R*.42)),pe={uVidCol:{value:new Zt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},Se=new Ae({uniforms:{...Z,...pe},transparent:!0,depthWrite:!1,blending:vn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec2 vUv;
      uniform vec3 uC1, uC2, uVidCol; uniform float uHit, uRaise, uFireK, uHouse, uVidMix, uVidLuma;
      void main() {
        vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
        float glow = exp(-p.x * p.x * 2.2) * pow(1.0 - p.y, 1.85) * smoothstep(0.0, 0.08, p.y);
        vec3 baseCol = mix(uC1, uC2, smoothstep(0.15, 0.85, vUv.x));
        vec3 col = mix(baseCol, uVidCol, uVidMix * 0.85);
        col = mix(col, vec3(1.0, 0.44, 0.12), uFireK * 0.72);
        float lumaMul = mix(1.0, 0.45 + uVidLuma * 0.95, uVidMix);
        float k = mix((0.28 + uHit * 0.24 + uRaise * 0.18 + uFireK * 0.42) * lumaMul, 0.08, uHouse);
        gl_FragColor = vec4(col, glow * k);
      }`}),we=new ue(new De(H.w*1.45,Qt),Se);we.rotation.x=-Math.PI/2,we.position.set(0,.025,C(H.setback+H.d)+Qt/2-1),lt.add(we);{let A=2*(ct.w+ct.d),B=ct.bars,ft=new hn(ct.bar,ct.bar,ct.h,6),rt=[];if(ct.shape==="round")for(let wt=0;wt<B;wt++){let Tt=wt/B*Math.PI*2;rt.push(zn(Math.cos(Tt)*ct.w/2,ct.h/2,Math.sin(Tt)*ct.d/2))}else for(let wt=0;wt<B;wt++){let Tt=wt/B*A,Bt,le;Tt<ct.w?(Bt=-ct.w/2+Tt,le=-ct.d/2):(Tt-=ct.w)<ct.d?(Bt=ct.w/2,le=-ct.d/2+Tt):(Tt-=ct.d)<ct.w?(Bt=ct.w/2-Tt,le=ct.d/2):(Tt-=ct.w,Bt=-ct.w/2,le=ct.d/2-Tt),rt.push(zn(Bt,ct.h/2,le))}if(Zs(Kt,ft,$t,rt),ct.shape==="round"){if(ct.baseH){let Bt=new Ae({uniforms:{...Z},side:qe,vertexShader:"varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
            }`}),le=new ue(new hn(ct.w/2,ct.w/2,ct.baseH,48,1,!0),Bt);le.position.y=-ct.baseH/2,Kt.add(le);let Ee=new ue(new hn(ct.w/2,ct.w/2,.08,48),W);Ee.position.y=-.04,Kt.add(Ee)}if(ct.ledMesh){let Bt=new Ae({uniforms:{...Z},transparent:!0,depthWrite:!1,side:qe,vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
            varying vec2 vUv; varying vec3 vN; varying vec3 vV;
            uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse;
            void main() {
              float gx = smoothstep(0.76, 0.96, abs(cos(vUv.x * 3.14159 * 72.0)));
              float gy = smoothstep(0.78, 0.96, abs(cos(vUv.y * 3.14159 * 28.0)));
              float grid = max(gx, gy);
              float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.35);
              float topGlow = smoothstep(0.18, 0.88, vUv.y);
              vec3 showCol = mix(uC1, uC2, smoothstep(0.15, 0.85, vUv.y) + 0.15 * sin(vUv.x * 6.283 + uTime * 0.7));
              showCol = mix(showCol, vec3(1.0, 0.45, 0.18), uFireK * 0.65);
              vec3 col = mix(showCol * 0.85, vec3(0.95, 0.97, 1.0), topGlow * 0.35 * (0.4 + uHit * 0.6));
              col = mix(col, vec3(0.22, 0.26, 0.35), uHouse * 0.82);
              // \u4E2D\u592E\u4E0B\u6BB5\uFF08Ado \u7AD9\u7ACB\u8655\uFF09\u964D\u4F4E\u906E\u7F69\u4E0D\u900F\u660E\u5EA6\uFF0C\u78BA\u4FDD\u526A\u5F71\u6E05\u6670\u92B3\u5229\uFF1B\u4E0A\u6BB5\u8207\u5169\u5074\u8F2A\u5ED3\u8F03\u4EAE
              float centerClear = mix(0.24, 1.0, smoothstep(0.05, 0.42, vUv.y));
              float alpha = (grid * 0.38 + rim * 0.34 + topGlow * 0.16) * centerClear * mix(0.92 + uHit * 0.18 + uRaise * 0.12, 0.32, uHouse);
              gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
            }`}),le=new ue(new hn(ct.w/2-.03,ct.w/2-.03,ct.h,48,1,!0),Bt);le.position.y=ct.h/2,le.renderOrder=2,Kt.add(le)}let wt=Math.max(2,Math.round(ct.h/2.2)+1),Tt=ct.ledMesh?Array.from({length:wt},(Bt,le)=>le===0?.04:le===wt-1?ct.h:le/(wt-1)*ct.h):[.04,ct.h];for(let Bt of Tt){let le=new ue(new hn(ct.w/2,ct.w/2,Bt===ct.h||Bt<.1?.12:.04,40,1,!0),$t);le.position.y=Bt,Kt.add(le)}}else{let wt=[];for(let Tt of[.04,ct.h])for(let[Bt,le,Ee,ze]of[[ct.w,.08,0,-ct.d/2],[ct.w,.08,0,ct.d/2],[.08,ct.d,-ct.w/2,0],[.08,ct.d,ct.w/2,0]])wt.push(zn(Ee,Tt,ze,Bt,.08,le));Zs(Kt,new He(1,1,1),$t,wt)}if(ct.roof==="flat"){let wt=new ue(ct.shape==="round"?new hn(ct.w/2,ct.w/2,.04,32).toNonIndexed():new De(ct.w,ct.d),new en({color:"#101522",transparent:!0,opacity:.6,side:qe}));ct.shape!=="round"&&(wt.rotation.x=-Math.PI/2),wt.position.y=ct.h,Kt.add(wt)}var je=nS(),nn=eS(),Ye=new Di(new Si({map:je,color:"#5fd4ff",transparent:!0,opacity:.55,blending:vn,depthWrite:!1,toneMapped:!1}));Ye.scale.set(2.8,3.2,1),Ye.position.set(0,1.25,-.05),Kt.add(Ye);var an=bt(nn,1,.85);an.scale.set(1.25,2.1,1),an.position.set(0,1.05,0),an.renderOrder=1,Kt.add(an);var Yn=new Ae({uniforms:{...Z,uCol:{value:new Zt("#7cc8ff")},uI:{value:.22}},...mi,vertexShader:`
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
        ${Fo}
        void main() {
          vec3 V = normalize(vV);
          float c = dot(normalize(vAxis), V), ndv = max(dot(normalize(vN), V), 0.0);
          float profile = pow(ndv, 1.5) * 0.6 + pow(ndv, 4.4) * 0.9;
          float fall = (1.0 - smoothstep(0.74, 1.0, vT)) * smoothstep(0.0, 0.06, vT) / (1.0 + vT * vT * 2.2);
          float a = uI * 1.35 * profile * fall * hazePhase(c) * axialFade(c);
          float gain = mix(min(0.8, a), min(1.85, a * 1.15), uHdr);
          gl_FragColor = vec4(beamColor(uCol, ndv, uHdr) * gain, min(1.0, gain));
          #include <colorspace_fragment>
        }`}),E=new ue(new so(ct.w*.75,12,24,1,!0),Yn);E.position.set(0,6,0),Kt.add(E)}let X=null,Et=[],_t=sS(),St=new Zt("#1d222c"),ie=new Zt("#8892a6"),xe=new Zt("#6e788e"),se=new hr({matcap:_t,color:St}),ce=new hr({matcap:_t,color:ie}),Me=new en({color:"#28324a"}),Ie=je,Oe=[],ve=[],Ve=[];for(let A of G){let B=P(A.at),ft=(A.yaw||0)*Math.PI/180,rt=Math.sin(ft),wt=Math.cos(ft);if(Oe.push(zn(B.x-rt*.24,B.y,B.z-wt*.24,A.w+.28,A.h+.28,.36,ft)),A.w>=4.5){let Ue=Math.min(9,Math.max(2,Math.round(A.w/2.6)));for(let Te=0;Te<Ue;Te++){let yn=((Te+.5)/Ue-.5)*(A.w*.92),Ke=B.x+wt*yn-rt*.48,tn=B.z-rt*yn-wt*.48;Oe.push(zn(Ke,B.y,tn,.14,A.h+.16,.24,ft))}for(let Te of[-A.h*.32,A.h*.32])Oe.push(zn(B.x-rt*.52,B.y+Te,B.z-wt*.52,A.w*.96,.16,.18,ft))}for(let Ue of[-1,1])for(let Te of[-1,1]){let yn=B.x+wt*(Ue*(A.w/2+.12))-rt*.18,Ke=B.z-rt*(Ue*(A.w/2+.12))-wt*.18;ve.push(zn(yn,B.y+Te*(A.h/2+.12),Ke,.28,.28,.44,ft))}let Tt=A.feed==="penlight",Bt=Tt?Qb(Z,jb(A.w/A.h,l),A.w/A.h,c):void 0,le=new ue(new De(A.w,A.h),Bt);Tt||vt.add(le,A.role||(A.feed==="cam"?"side":A.w/A.h<.3?"strip":"wall"),{w:A.w,h:A.h,x:B.x,y:B.y}),le.position.copy(B),le.rotation.y=ft,lt.add(le),Tt&&!X&&(X={sc:A,mesh:le,pos:B,art:le.material});let Ee=B.y+A.h/2+.34;ve.push(zn(B.x-rt*.22,Ee,B.z-wt*.22,A.w+.48,.24,.46,ft)),ve.push(zn(B.x-rt*.22,Ee+.24,B.z-wt*.22,A.w+.32,.14,.34,ft));let ze=Math.max(.55,A.w*.34);for(let Ue of[-1,1]){let Te=B.x+wt*(Ue*ze)-rt*.24,yn=B.z-rt*(Ue*ze)-wt*.24;if(de.open){let Ke=B.y+A.h/2;if(Ke>.4){let tn=B.x+wt*(Ue*ze)-rt*.58,Fe=B.z-rt*(Ue*ze)-wt*.58;ve.push(zn(tn,Ke/2,Fe,.38,Ke,.38,ft))}}else{Oe.push(zn(Te,Ee+.54,yn,.46,.52,.42,ft));let tn=be(Te,yn)-(Ee+.78);tn>.4&&Ve.push(zn(Te,Ee+.78+tn/2,yn,1,tn,1))}}if(A.w>=3&&A.h>=2.5){let Ue=new en({map:Ie,color:"#3898e8",transparent:!0,opacity:.06,blending:vn,depthWrite:!1,side:qe,toneMapped:!1}),Te=new ue(new De(A.w*1.48,A.h*1.42),Ue);Te.position.set(B.x-rt*.52,B.y,B.z-wt*.52),Te.rotation.y=ft,Te.layers.set(2),lt.add(Te),Et.push({mat:Ue,isMain:A.feed==="penlight"})}}Zs(lt,new He(1,1,1),se,Oe);let Tn=(A,B,ft,rt,wt)=>n.some(Tt=>Tt.kind!=="floor"&&Tt.y<wt&&Tt.x>A-.4&&Tt.x<B+.4&&Tt.z>ft-.4&&Tt.z<rt+.4),Ne=C(H.setback+H.d),cn=[2.5,5.5,8.5],An=Ne-1.2,ye=[-1,1].map(A=>{let B=A*(H.w/2+1.2);return Tn(B-.5,B+.5,An-.5,An+.5,H.h+10)?A*(H.w/2-.8):B});for(let A of ye){let B=Math.abs(A)>H.w/2?0:H.h,ft=H.h+9.1;for(let rt of[-.28,.28])ve.push(zn(A,(B+ft)/2,An+rt,.07,ft-B,.07));for(let rt=B+.6;rt<ft;rt+=1.1)ve.push(zn(A,rt,An,.05,.05,.56))}Zs(lt,new He(1,1,1),ce,ve),Zs(lt,new hn(.04,.04,1,5),Me,Ve);let bn=new Sn;bn.visible=!1,lt.add(bn);let Je=H.w+4,$i=rS(Je),Nn=new hr({matcap:_t,color:xe,alphaMap:$i,alphaTest:.45,side:qe}),Qn=Math.max(16,...G.filter(A=>Math.abs(A.at[0])-A.w/2<H.w/2+2).map(A=>A.at[1]+A.h/2+1));At.truss=Qn;let Oi=new ue(new He(Je,.65,.65),Nn);Oi.position.set(0,Qn+.3,C(H.setback+3)),I.add(Oi);let Ji=new ue(new He(Je,.52,.52),Nn);Ji.position.set(0,Qn+.35,Ne-.3),I.add(Ji);let Be=H.w>=50?5:3,Un=Qn+.45,ui=Ne+2.2,un=Math.min(8.5,H.w*.16),Pn=[],oi=[],va=[];for(let A=0;A<Be;A++){let B=Be>1?A/(Be-1)*2-1:0,ft=B*(H.w*.38),rt=Math.min(de.open?Un+1.2:be(ft,ui)-1.2,Un+Math.abs(B)*.35),wt=ui+(1-Math.abs(B))*1.1,Tt=-B*.22;Pn.push({x:ft,y:rt,z:wt,yaw:Tt,w:un}),oi.push(zn(ft,rt+.24,wt,un,.34,.42,Tt));let Bt=new ue(new He(un*.94,.1,.06),ht);if(Bt.position.set(ft,rt+.04,wt+.22),Bt.rotation.y=Tt,Bt.raycast=Du,I.add(Bt),de.open){let le=Math.max(1.2,wt-(Ne-.3));oi.push(zn(ft,rt+.35,(wt+Ne-.3)/2,.22,.24,le))}else for(let le of[-1,1]){let Ee=ft+Math.cos(Tt)*le*(un*.36),ze=wt-Math.sin(Tt)*le*(un*.36),Ue=be(Ee,ze)-(rt+.4);Ue>.5&&va.push(zn(Ee,rt+.4+Ue/2,ze,1,Ue,1))}}if(de.open){let A=Qn+.35-H.h;for(let B of[-1,1])oi.push(zn(B*(H.w/2+.4),H.h+A/2,Ne-.3,.38,A,.38)),oi.push(zn(B*(H.w/2+.4),Qn+.35,(C(H.setback+3)+Ne-.3)/2,.32,.34,Math.abs(Ne-.3-C(H.setback+3))))}if(Zs(I,new He(1,1,1),ce,oi),Zs(I,new hn(.035,.035,1,5),Me,va),H.header){let A=C(H.setback+(H.header.z||1.8)),B=H.header.y||Qn-.2,ft=new ue(new He(H.header.w,.36,.42),ce);ft.position.set(0,B+.22,A),I.add(ft);let rt=new ue(new He(H.header.w,.16,.08),ht);rt.position.set(0,B,A+.24),I.add(rt)}let Om=u?10:14,Nu=new ue(new De(1,1),Z0(Z,Om,[H.w-2,H.h*.8]));Nu.scale.set(H.w-2,H.h*.8,1),Nu.position.set(0,H.h/2,Ne+.04),bn.add(Nu);let Ko=X?X.sc.w:20,Uu=X?X.pos.y+X.sc.h/2:12.6,Bm=X?X.pos.z:C(1);X&&(Z.uCen.value=[X.pos.x,X.pos.y]);let zm=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]];for(let A of H.panels===!1?[]:[-1,1]){let B=Ko/2+.8;for(let[ft,rt,wt]of zm){let Tt=A*(B+ft/2),Bt=Bm-.4-wt;if(Tn(Tt-ft/2,Tt+ft/2,Bt-.2,Bt+.2,Uu+rt))break;let le=de.open?Uu+rt:Math.min(Uu+rt,be(Tt,Bt)-1),Ee=new ue(new De(1,1));vt.add(Ee,"panel",{w:ft,h:le-H.h,x:Tt,y:(H.h+le)/2,group:"panels"}),Ee.scale.set(ft,le-H.h,1),Ee.position.set(Tt,(H.h+le)/2,Bt),bn.add(Ee),B+=ft+.4}}vt.finalize();let xa=new ta("#5fd4ff",0,145*V,1.4);xa.position.set(0,Math.min(20,Qn+2),Ne+Math.min(18,R*.2)),lt.add(xa);let km=[[-(H.w/2-1.5),1],[H.w/2-1.5,1],[-(H.w/2-6),1],[H.w/2-6,1],[-(Ko/2+1),0],[Ko/2+1,0]],Fu=nm(Z,km.map(([A,B])=>({x:A,y:H.h+(!B&&Q&&Math.abs(A)<Q.w/2+.5?Q.h:0),z:B?Ne-1:C(H.setback+1),sx:B?2.2:1.8,sy:B?10:8})));Fu.visible=!1,bn.add(Fu);let Ou=u?Be*2:Be*3,Ts=am(bn,Z,u?{truss:8,pod:Ou,mh:8,up:8,back:6,boom:4,follow:2}:{truss:14,pod:Ou,mh:14,up:14,back:10,boom:6,follow:2},{scale:1.65,tier:u?1:2,reduce:c}),Hm=ct.at[2]-ct.d/2,Gm=Math.min(1/0,...(Q&&Q.boxes||[]).map(A=>Math.abs(A.x)-A.w/2-.2)),Vm=C(Math.min(H.setback+1.2,Hm-.35)),uS=Math.min(ct.w/2+2.2,Gm,Q?Q.w/2-.4:1/0),Bu=[];if(Q){let A=H.setback+(Q.z||0);Bu.push({x0:-Q.w/2,x1:Q.w/2,z0:C(A),z1:C(A+Q.d),y:H.h+Q.h})}Bu.push({x0:-H.w/2,x1:H.w/2,z0:C(H.setback),z1:Ne,y:H.h});let Wm=new Y(kt.x,kt.y+ct.h+1.2,kt.z),Zo=Math.max(1,Math.round(Ou/Be));Ts.beams.forEach(A=>{let{kind:B,i:ft,n:rt}=A.userData,wt=(ft-(rt-1)/2)/Math.max(1,(rt-1)/2);if(B==="truss")A.position.set(wt*(H.w/2),Qn,Ne-.3);else if(B==="pod"){let Tt=Math.min(Be-1,Math.floor(ft/Zo)),Bt=Zo>1?ft%Zo/(Zo-1)*2-1:0,le=Pn[Tt];A.position.set(le.x+Math.cos(le.yaw)*Bt*(le.w*.38),le.y,le.z-Math.sin(le.yaw)*Bt*(le.w*.38))}else if(B==="mh")A.position.set(wt*(H.w/2-1.4),H.h+.14,Ne+.08);else if(B==="up")A.position.set(wt*(H.w/2-.8),.16,Ne+.55);else if(B==="back"){let Tt=Math.max(1,rt/2),Bt=ft>=Tt,le=Tt>1?ft%Tt/(Tt-1):.5,Ee=Math.min(H.w*.42,Math.max(Ko*.46,ct.w*.7)),ze=H.w/2-.6,Ue=(Bt?1:-1)*(Ee+le*Math.max(1.5,ze-Ee));A.position.set(Ue,.16,Ne+.95)}else if(B==="boom")A.position.set(ye[ft%2],H.h+cn[Math.floor(ft/2)],An);else{let Tt=Math.min(O-6,he-4),Bt=(ft?1:-1)*Math.min(30,re-8);A.position.set(Bt,Math.min(20,be(Bt,Tt)-2),Tt)}}),Ts.placeLenses();let vr=lm({scene:lt,stage:I,U:Z,st:H,mainScreen:X,cagePos:kt,front:Ne,trussY:Qn,zBack:O,venue:t,seats:n,fxCfg:f.fx,roofY:de.open?null:be,mobile:u,reduce:c,silhouetteTex:nn,glowTex:je}),rs=um({scene:lt,camera:J,U:Z,st:H,front:Ne,trussY:Qn,zBack:O,venue:t,towers:[...ye.flatMap(A=>[4,7].map(B=>[A,H.h+B,An+.3])),...Pn.map(A=>[A.x,A.y-.05,A.z+.25])],backHaze:{x:kt.x,y:kt.y,z:Vm+.12,w:Math.max(7,ct.w*1.45),h:Math.max(5.5,ct.h*1.15)},mobile:u,reduce:c,glowTex:je}),$s=q0(mt,{mobile:u}),hi=Fm.default.createLighting({reduce:c}),Xm=new Zt("#ffb45e"),$o=new Zt,Ym=Math.min(H.w*.3,ct.w/2+7),qm=C(H.setback+Math.min(H.d-2,ct.at[2]-H.setback+ct.d/2+1.4)),Jo=-99,xr=99,zu=0,xn=1,td=1,vi=!1,ku=null,Hu=-1,Gu=u?1:2,as=0,Fn=Gu,Js=null,ya=!1;function ed(A){let B=X0(Z,A&&A.length?A:["#02b4f5","#f8fafc"]);ht.uniforms.uMono.value=new Set(B.map(ft=>ft.toLowerCase())).size<2?1:0,Ts.setColors(B)}ed(["#02b4f5","#f8fafc"]);function Km(A){let B=c?0:A*2,ft=B-Math.floor(B);return{t:A,swing:B,amp:.42,hit:c?0:Math.exp(-ft*3.2),raise:.35,colIdx:Math.floor(B/2),bright:1,clap:0,clapPulse:0,jump:0}}let Zm=new Zt("#fff3e2"),$m=new Zt("#7f93d8"),Jm=new Zt("#a89f92"),jm=new Zt("#1d202b"),Qm=new Zt(de.open?"#090f1d":"#15161a"),tg=new Zt("#020308"),eg=new Zt("#c8b078"),ng=new Zt("#f5c86b"),ig=new Zt("#247a58"),sg=new Zt("#34e09e"),rg=new Zt("#ff6b2b"),nd=new Zt("#101c32"),fi=new Zt,id=new Zt,ag=new Zt,We={active:!1,c1:new Zt("#02b4f5"),c2:new Zt("#5fd4ff"),hex1:null,hex2:null,luma:.6,vivid:!1},jo={},Qo={};function og(A,B,ft){if(!A){We.active=!1,We.vivid=!1,We.hex1=We.hex2=null,pe.uVidMix.value=0,st.uVidMix.value=0;return}We.active=!0,We.c1.setRGB(A[0],A[1],A[2]),B?We.c2.setRGB(B[0],B[1],B[2]):We.c2.copy(We.c1),We.luma=wn.clamp(ft??.6,0,1),We.c1.getHSL(jo),We.c2.getHSL(Qo);let rt=Qo.l>jo.l?We.c2:We.c1,wt=Qo.l>jo.l?Qo:jo;We.vivid=wt.s>.52&&wt.l>.24&&We.luma>.24,We.hex1="#"+rt.getHexString(),We.hex2="#"+(rt===We.c2?We.c1:We.c2).getHexString(),pe.uVidCol.value.copy(rt),pe.uVidMix.value=1,pe.uVidLuma.value=We.luma,st.uVidCol.value.copy(rt),st.uVidMix.value=1,st.uVidLuma.value=We.luma}function lg(A,B){xn+=(td-xn)*Math.min(1,B*(c?60:2.5)),Vt.intensity=.18+2.1*xn,Vt.color.copy($m).lerp(Zm,xn),Vt.groundColor.copy(jm).lerp(Jm,xn),_e&&_e.lightsMat&&(_e.lightsMat.opacity=.05+.87*xn),ge&&ge.color.setScalar(.1+.9*xn),It&&(It.color.copy(ng).lerp(eg,xn),It.opacity=.72-.47*xn),Yt&&Yt.color.copy(sg).lerp(ig,xn),Z.uHouse.value=xn,ne.intensity=1.4*xn,lt.background.copy(tg).lerp(Qm,xn),lt.fog.color.copy(lt.background);let ft=.32+.68*xn;if(se.color.copy(St).multiplyScalar(ft),ce.color.copy(ie).multiplyScalar(ft),Nn.color.copy(xe).multiplyScalar(ft),X){let Fe=Hu<0?1:Math.min(1,(A-Hu)/900),En=vi&&!c&&Fe<1?Fe<.35?Math.floor(Fe*26)%2?.85:.12:.35+.65*(Fe-.35)/.65:.22+.78*(1-xn),ni=vi&&Fe>=1?Math.max(En,1-xn*.78):En;X.art.uniforms&&X.art.uniforms.uLvl?X.art.uniforms.uLvl.value=ni:X.art.color&&X.art.color.setScalar(ni),vt.setLevel(ni)}if(Cs>=0&&Ku(B),Yu.visible=!(In==="over"&&Ot!=="level"&&!vi),bn.visible=Sa.visible=vi||xn<.98,!bn.visible){Ht.color.set("#7cc8ff"),Ht.intensity=.45,qt.color.set("#5fd4ff"),qt.intensity=14,xa.intensity=0,et.value.set("#5fd4ff"),$t.emissive.copy(nd),$t.emissiveIntensity=.24,Yn.uniforms.uCol.value.set("#7cc8ff"),Yn.uniforms.uI.value=.22,Ye.material.color.set("#5fd4ff"),Ye.material.opacity=.45,an.position.set(0,1.05,0),an.scale.set(1.25,2.1,1);let Fe=.055*(.4+.6*vt.level());for(let En of Et)En.mat.color.set("#3898e8"),En.mat.opacity=Fe;vr.update(B,vi,null,xn),rs.update(B,!1,null,{house:xn,mode:In,cmp:fn,pr:ot}),Js=null,as=0,hi.reset(),Z.uWarmHeat.value=0,Z.uStrobeK.value=0,Z.uBlackout.value=0,Z.uHdr.value=0,ya&&In==="seat"&&on&&!kn&&!li&&(ya=!1,Is()),In!=="ado"&&(an.visible=!0,Ye.visible=!0),vt.update(A,B,null,!1);return}let rt=A/1e3,wt=ku&&ku(rt)||Km(rt);Js=wt,Y0(Z,wt),vt.update(A,B,wt,vi),wt.fire?(Jo=wt.t,xr=.02,as=Math.max(as,.95)):Jo>wt.t+.5?(Jo=-99,xr=99):xr<3&&(xr+=B),as=Math.max(0,as-B*1.9),zu=wt.t,Fu.visible=im(Z,xr);let Tt=We.active?{active:!0,c1:We.hex1,c2:We.hex2,luma:We.luma,vivid:We.vivid}:null,Bt=hi.step(wt,vt.currentSeg(),Z.uFireK.value,B,Tt);vr.update(B,vi,wt,xn,Bt.laserGain,Bt),rs.update(B,vi,wt,{house:xn,mode:In,cmp:fn,pr:ot,light:Bt}),ht.uniforms.uBarMode.value=Bt.barMode||0,ht.uniforms.uBarAccent.value.set(Bt.c2||"#eef6ff");for(let Fe of it.list){let En=Bt.solo<0&&Fe.role==="guitar"||Bt.solo>0&&Fe.role==="bass";Fe.mesh.material.uniforms.uRim.value=En?1.45:Fe.baseRim}if(In!=="ado"){let Fe=!vr.isRoam();an.visible=Fe,Ye.visible=Fe}let le=Z.uFireK.value,Ee=wt.hit||0,ze=wt.raise||0,Ue=We.active?.8+Math.min(.38,We.luma*.68):1;fi.copy(Z.uC1.value),Bt.c1?(id.set(Bt.c1),fi.copy(id),We.active&&fi.lerp(We.c2,.2)):We.active&&fi.lerp(We.c2,.45),fi.lerp(rg,le*.78),et.value.copy(fi);let Te=1-xn,yn=Bt.blackout?.12:.42+Bt.energy,Ke=Bt.blinderThermal;Z.uStageCol.value.copy(fi),Z.uWarmHeat.value=Ke,Z.uBeamSweep.value=Bt.sweep,Z.uStrobeK.value=Bt.strobe,Z.uBlackout.value=Bt.blackout,Z.uHdr.value=$s.supported&&Fn>0&&!fn&&Te>=.04?1:0,$o.copy(fi).lerp(Xm,Math.min(.82,Ke*1.15)),Vt.groundColor.lerp($o,Te*(.24+Ee*.14+le*.32)*Math.min(1,yn)),Vt.color.lerp($o,Te*(.16+Ee*.1+le*.22+Ke*.2)*Math.min(1.2,yn)),Vt.intensity+=Te*((Ee*.08+ze*.05+le*.14)*Ue*yn+Ke*.12),Ht.color.copy(fi),Ht.intensity=(.95+Ee*.95+ze*.55+le*1.4)*Ue*yn,qt.color.copy(fi),qt.intensity=(18+Ee*18+ze*10+le*28)*Ue*yn,xa.color.copy($o),xa.intensity=Te*((11+Ee*12+ze*7+le*22)*Ue*yn+Ke*34+Bt.strobe*14),$t.emissive.copy(nd).lerp(fi,.55+Ee*.35+le*.4),$t.emissiveIntensity=(.42+Ee*.45+ze*.22+le*.75)*Ue*yn,Bt.c2||Bt.c1?Yn.uniforms.uCol.value.copy(ag.set(Bt.c2||Bt.c1)):Yn.uniforms.uCol.value.copy(We.active?We.c2:fi),Yn.uniforms.uI.value=Bt.cageCone*(.85+Ee*.35+le*.4)*Ue,Ye.material.color.copy(fi),Ye.material.opacity=(.12+Bt.back*.62+Ee*.2+le*.3)*Math.min(1.25,Ue)*(Bt.blackout?.2:1);let tn=vt.level();for(let Fe of Et)Fe.mat.color.copy(Fe.isMain&&We.active?We.c1:fi),Fe.mat.opacity=((Fe.isMain?.24:.28)*tn+Ee*.14+ze*.07+le*.12)*Ue;if(!c){let Fe=Math.sin(wt.swing*Math.PI*.5)*(.06+ze*.05),En=Ee*.055+(wt.jump||0)*Math.abs(Math.sin(wt.swing*Math.PI))*.14;an.position.set(Fe,1.05+En,0),an.scale.set(1.25*(1+Ee*.025),2.1*(1+Ee*.03),1),Ye.position.set(Fe,1.25+En,-.05)}Ts.update(wt,{light:Bt,dt:B,floorY:0,decks:Bu,apex:Wm,roofY:de.open?null:be,roofBounds:{x:re,z:he},follow:(Fe,En,ni)=>Bt.solo<0&&it.guitar?ni.set(it.guitar.x+Math.sin(En.t*.4+Fe.userData.ph)*.5,H.h+1,it.guitar.z):Bt.solo>0&&it.bass?ni.set(it.bass.x+Math.sin(En.t*.4+Fe.userData.ph)*.5,H.h+1,it.bass.z):ni.set((Fe.userData.i?1:-1)*Ym+Math.sin(En.t*.21+Fe.userData.ph)*1.2,H.h+.9,qm+Math.sin(En.t*.17+Fe.userData.ph)*.6)})}let Vu=1280,_a=new en({color:0,transparent:!1,opacity:0,blending:ys,fog:!1}),Ma="art",ti=null,As=null,Wu=0,Es=null,sd=new Pe,rd=new Pe,ad=new Pe,cg=new Pe,od=new Y;function ug(){ti||(ti=document.createElement("div"),ti.className="venue-css3d",ti.setAttribute("aria-hidden","true"),Object.assign(ti.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(ti,mt.domElement))}function hg(A,B={}){if(!X)return;let{sc:ft,mesh:rt}=X;if(As&&(As.remove(),As=null),Ma=A,A==="video"&&B.el){ug();let wt=B.el;Wu=Math.round(Vu*ft.h/ft.w),Object.assign(wt.style,{position:"absolute",left:"0",top:"0",width:Vu+"px",height:Wu+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),ti.appendChild(wt),As=wt,rt.material=_a,ti.hidden=!1}else ti&&(ti.hidden=!0),A==="lyrics"?(Es||(Es=tS(ft.w/ft.h)),Es.draw(B),rt.material=Es.material):rt.material=X.art}function fg(){let{sc:A,mesh:B}=X,ft=i.clientWidth,rt=i.clientHeight;B.updateMatrixWorld(),J.updateMatrixWorld(),od.setFromMatrixPosition(J.matrixWorld).applyMatrix4(cg.copy(B.matrixWorld).invert());let wt=od.z>.05;if(B.material=wt?_a:X.art,!wt||!ft||!rt){As.style.visibility="hidden";return}sd.set(A.w/Vu,0,0,-A.w/2,0,-A.h/Wu,0,A.h/2,0,0,1,0,0,0,0,1),ad.set(ft/2,0,0,ft/2,0,-rt/2,0,rt/2,0,0,1,0,0,0,0,1),rd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse).multiply(B.matrixWorld).multiply(sd).premultiply(ad);let Tt=rd.elements;Tt[2]=0,Tt[6]=0,Tt[10]=1,Tt[14]=0,As.style.transform="matrix3d("+Tt.map(Bt=>+Bt.toPrecision(9)).join(",")+")",As.style.visibility="visible"}function dg(A){Ma==="lyrics"&&Es&&Es.draw(A)}let Bi=[];for(let A=0;A<n.length;A++)v.has(n[A].block)||Bi.push(A);let Xu=u?6e3:3e4,ld=u?14:22,cd=ld*ld,pg=u?16:36,ba=Math.min(Xu,Bi.length),zi=Wf({aBase:3,aSeed:4,aMeta:2},ba),yr=Wf({aSeed:4},ba);yr.setAttribute("aBase",zi.attributes.aBase),yr.setAttribute("aMeta",zi.attributes.aMeta);let Yu=new ue(zi,fm(Z,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),Sa=new ue(yr,dm(Z,{billboard:!0,near:[.45,.95]}));Yu.frustumCulled=Sa.frustumCulled=!1,Sa.renderOrder=2,Sa.visible=!1,lt.add(Yu,Sa);let _r=A=>{let B=Math.imul(A^2654435769,2246822507);return B^=B>>>13,B=Math.imul(B,3266489909),B^=B>>>16,(B>>>0)/4294967296};Bi.sort((A,B)=>_r(A*7+5)-_r(B*7+5));let qu=0,Cs=-1,ud=!1,wa=null,mg=7e3;function Ku(A=0){let B=qu;if(Cs>=0&&!c&&!vi){Cs+=Math.max(0,A)*1e3;let ft=Math.min(1,Cs/mg);B=Math.round(qu*(1-Math.pow(1-ft,2))),ft>=1&&(Cs=-1)}else Cs=-1;zi.instanceCount=yr.instanceCount=B}function gg(A,B){let ft=Z.uSkipA.value,rt=Z.uSkipB.value;A?(ft[0]=A.x,ft[1]=A.y,ft[2]=A.z):ft[0]=ft[1]=ft[2]=1e9,B?(rt[0]=B.x,rt[1]=B.y,rt[2]=B.z):rt[0]=rt[1]=rt[2]=1e9}function tl(A,B){gg(A,B);let ft=Bi.length>Xu;if(ud){if(!ft||!A&&!wa)return;if(A&&wa){let Ke=A.x-wa[0],tn=A.z-wa[1];if(Ke*Ke+tn*tn<pg)return}}ud=!0,wa=A?[A.x,A.z]:null;let rt=zi.attributes.aBase.array,wt=zi.attributes.aSeed.array,Tt=zi.attributes.aMeta.array,Bt=yr.attributes.aSeed.array,Ee=Math.max(.05,(Xu-(u?600:2800))/Math.max(1,Bi.length)),ze=A?A.x:0,Ue=A?A.z:0,Te=0,yn=(Ke,tn)=>{let Fe=r?r[Ke]:1.65,En=Fe/1.65,ni=_r(Ke*3+1),ih=_r(Ke*3+2),Cd=tn.row+tn.num,Rd=Te*2,sh=Te*3,Ls=Te*4;rt[sh]=tn.x,rt[sh+1]=tn.y,rt[sh+2]=tn.z,Tt[Rd]=tn.yaw,Tt[Rd+1]=Fe,wt[Ls]=ni,wt[Ls+1]=Cd,wt[Ls+2]=ih,wt[Ls+3]=En,Bt[Ls]=ni,Bt[Ls+1]=Cd,Bt[Ls+2]=ih,Bt[Ls+3]=.7+ih*.2,Te++};if(ft&&A){for(let Ke=0;Ke<Bi.length&&Te<ba;Ke++){let tn=Bi[Ke],Fe=n[tn],En=Fe.x-ze,ni=Fe.z-Ue;En*En+ni*ni<cd&&yn(tn,Fe)}for(let Ke=0;Ke<Bi.length&&Te<ba;Ke++){let tn=Bi[Ke],Fe=n[tn],En=Fe.x-ze,ni=Fe.z-Ue;En*En+ni*ni<cd||_r(tn)<Ee&&yn(tn,Fe)}}else for(let Ke=0;Ke<Bi.length&&Te<ba;Ke++){let tn=Bi[Ke],Fe=n[tn];ft&&_r(tn)>=Ee||yn(tn,Fe)}qu=Te,Ku(0),zi.attributes.aBase.needsUpdate=!0,zi.attributes.aSeed.needsUpdate=!0,zi.attributes.aMeta.needsUpdate=!0,yr.attributes.aSeed.needsUpdate=!0}p&&(Cs=0);let ki=new Sn,hd=new ue(new hn(.25,.25,30,12,1,!0),new en({color:"#f59e0b",transparent:!0,opacity:.35,blending:vn,depthWrite:!1,toneMapped:!1}));hd.position.y=15,ki.add(hd);let fd=new ue(new hn(.9,.9,.06,24),new en({color:"#f59e0b",toneMapped:!1}));fd.position.y=.05,ki.add(fd),ki.visible=!1,lt.add(ki);let fn=null,ji=new Hn(50,1,.2,500*V),js=ki.clone(!0);js.traverse(A=>{A.material&&(A.material=A.material.clone(),A.material.color.set("#5fd4ff"))}),js.traverse(A=>A.layers.set(1)),J.layers.enable(1),J.layers.enable(2),ji.layers.enable(2),J.layers.enable(4),ji.layers.enable(4),lt.add(js);let Ta=()=>i.clientHeight>i.clientWidth*1.05,ei=new Mu(J,mt.domElement);ei.target.copy(j),ei.enableDamping=!0,ei.dampingFactor=.08,ei.minDistance=12,ei.maxDistance=170*V,ei.maxPolarAngle=Math.PI/2-.04,ei.update();let In="over",on=null,Qs=-1,Mr=1.55,tr=0,Rs=0,xi=Ks,el=0,kn=null,os=new Y(...s.cage),Zu=kt.clone().add(new Y(0,1.5,0)),dd=80,$u=()=>In==="ado"?Zu.clone():new Y(on.x,on.y+Mr,on.z),Ps=()=>In==="seat"||In==="ado",er=()=>In==="ado"?dd:Ks,nl=()=>Ps()?+(er()/xi).toFixed(2):1,ls=null,vg=()=>{let A=(fn&&!Ta()?i.clientWidth/2:i.clientWidth)*ls.mm;return wn.clamp(wn.radToDeg(2*Math.atan(A/2/ls.dist)),3,er())},Ju=()=>{ls&&(ls=null,il=null)},il=null;function Ei(){ls&&Ps()&&(xi=vg());let A=J.aspect||1,B=Ps()?xi:62;J.near=In==="over"?1.5:.2,J.fov=Math.min(80,wn.radToDeg(2*Math.atan(Math.tan(wn.degToRad(B)/2)/A))),J.updateProjectionMatrix();let ft=nl();b&&ft!==il&&(il=ft,b(ft,!!ls))}function xg(){return new Y(Math.sin(tr)*Math.cos(Rs),Math.sin(Rs),Math.cos(tr)*Math.cos(Rs))}function sl(A){let B=A.clone().sub(J.position);tr=Math.atan2(B.x,B.z),Rs=Math.atan2(B.y,Math.hypot(B.x,B.z))}let yg=A=>Math.atan2(Math.sin(A),Math.cos(A));function rl(){let A=yg(tr-el),B=wn.degToRad(150);tr=el+wn.clamp(A,-B,B),Rs=wn.clamp(Rs,-wn.degToRad(60),wn.degToRad(60))}function Is(A=0,B=0,ft=0){let rt=$u();A&&(rt.y+=A),J.position.copy(rt);let wt=tr+B,Tt=Rs+ft;J.lookAt(rt.x+Math.sin(wt)*Math.cos(Tt),rt.y+Math.sin(Tt),rt.z+Math.cos(wt)*Math.cos(Tt))}function ju(A,B,ft){let rt=J.position.clone(),wt=J.position.clone().add(J.getWorldDirection(new Y).multiplyScalar(20));if(c){J.position.copy(A),J.lookAt(B),ft();return}let Tt=rt.clone().lerp(A,.5),Bt=new Y(Tt.x*.5,Math.max(rt.y,A.y)+Math.min(30,rt.distanceTo(A)*.35),Tt.z*.5);kn={t0:performance.now(),dur:1200,fromPos:rt,toPos:A,fromLook:wt,toLook:B,ctrl:Bt,done:ft}}function _g(A){let B=Math.min(1,(A-kn.t0)/kn.dur),ft=B<.5?4*B*B*B:1-Math.pow(-2*B+2,3)/2,rt=kn.fromPos.clone().lerp(kn.ctrl,ft),wt=kn.ctrl.clone().lerp(kn.toPos,ft);if(J.position.copy(rt.lerp(wt,ft)),J.lookAt(kn.fromLook.clone().lerp(kn.toLook,ft)),B>=1){let Tt=kn.done;kn=null,Tt()}}function al(A){an.visible=A,Ye.visible=A,E.visible=A}function Mg(A={}){li=null,In="ado",Aa(!1),ei.enabled=!1,Gt.visible=!1,$&&($.visible=!0),Ut&&Ut.mesh&&(Ut.mesh.visible=!0),ki.visible=!!on,al(!1),el=0,xi=dd;let B=on?new Y(on.x,on.y+1,on.z):new Y(0,6,O),ft=()=>{J.position.copy(Zu),sl(B),rl(),Is(),Ei()};A.fly?ju(Zu,B,ft):ft()}let li=null;function bg(A,B,ft){let rt=A.map(Bt=>new Y(Bt.at[0],Bt.at[1]+B,Bt.at[2])),wt=[0];for(let Bt=1;Bt<rt.length;Bt++)wt.push(wt[Bt-1]+rt[Bt].distanceTo(rt[Bt-1]));let Tt=wt[wt.length-1];In="walk",Aa(!1),kn=null,ei.enabled=!1,Gt.visible=!1,$&&($.visible=!0),Ut&&Ut.mesh&&(Ut.mesh.visible=!0),ki.visible=!0,al(!0),xi=Ks,Ei(),li={P:rt,cum:wt,L:Tt,t0:performance.now(),speed:Math.max(3,Tt/14),done:ft,look:null},md(li.t0)}function pd(A){let{P:B,cum:ft}=li,rt=1;for(;rt<B.length-1&&ft[rt]<A;)rt++;let wt=ft[rt]>ft[rt-1]?(A-ft[rt-1])/(ft[rt]-ft[rt-1]):1;return B[rt-1].clone().lerp(B[rt],wn.clamp(wt,0,1))}function md(A){let B=li,ft;if(c){let le=Math.min(B.P.length-1,Math.floor((A-B.t0)/1200));ft=B.cum[le]}else ft=Math.min(B.L,(A-B.t0)/1e3*B.speed);let rt=pd(ft),wt=pd(Math.min(B.L,ft+5)).setY(rt.y),Tt=wn.clamp(1-(B.L-ft)/6,0,1),Bt=wt.distanceTo(rt)<.3?os.clone():wt.lerp(os,Tt*Tt);B.look=B.look?B.look.lerp(Bt,c?1:.12):Bt,J.position.copy(rt),J.lookAt(B.look),ft>=B.L&&(!c||A-B.t0>=1200*B.P.length)&&gd()}function gd(){let A=li&&li.done;li=null,ol({fly:!1}),A&&A()}function ol(A={}){li=null,al(!0),In="seat",Aa(!1),ei.enabled=!1,Gt.visible=!1,$&&($.visible=!0),Ut&&Ut.mesh&&(Ut.mesh.visible=!0),ki.visible=!1,el=on.yaw;let B=$u(),ft=()=>{J.position.copy(B),sl(os),rl(),Is(),Ei()};xi=Ks,A.fly?ju(B,os,ft):ft()}function Sg(A={}){li=null,al(!0),In="over",Aa(!0),Lt(),Gt.visible=!0,$&&($.visible=!1),Ut&&Ut.mesh&&(Ut.mesh.visible=!1),ki.visible=!!on,Ei();let B=xt.clone(),ft=j.clone();if(on){let wt=new Y(on.x,on.y,on.z),Tt=new Y(on.x-os.x,0,on.z-os.z).normalize();B=wt.clone().add(Tt.multiplyScalar(22)).add(new Y(0,24,0)),ft=wt.clone().lerp(os,.45)}let rt=()=>{J.position.copy(B),ei.target.copy(ft),ei.enabled=!0,ei.update()};A.fly?(ei.enabled=!1,ju(B,ft,rt)):rt()}let vd=new Zt("#ffffff");function xd(A){if(Qs>=0&&k[Qs]){let B=k[Qs];B.mesh.setColorAt(B.localIdx,Rt[Qs]||ut[Qs]),B.mesh.instanceColor.needsUpdate=!0}if(Qs=A,A>=0&&k[A]){let B=k[A];B.mesh.setColorAt(B.localIdx,Ot==="level"?Um:vd),B.mesh.instanceColor.needsUpdate=!0}}function Aa(A){Ot==="level"&&yd(A||!Mt?ut:Ct=Ct||wg())}function wg(){let A=new Map;return n.map((B,ft)=>{let rt=Mt(B);if(!rt)return ut[ft];let wt=v.has(B.block),Tt=wt?rt+"|b":rt;return A.has(Tt)||A.set(Tt,new Zt(rt).multiplyScalar(wt?.45:1)),A.get(Tt)})}function yd(A){if(A!==Rt){Rt=A;for(let B=0;B<n.length;B++){let{mesh:ft,localIdx:rt}=k[B];ft.setColorAt(rt,B===Qs?Ot==="level"?Um:vd:A[B])}for(let B of M)B.instanceColor.needsUpdate=!0}}function Tg(A,B){Ot=B?A||"custom":"level",B?yd(B.map((ft,rt)=>ft?new Zt(ft):ut[rt])):Aa(In==="over")}let di=mt.domElement,Hi=new Map,Gi=null,ll=0,_d=Ks,Ea=!1;di.addEventListener("pointerdown",A=>{if(li){gd();return}if(Hi.set(A.pointerId,{x:A.clientX,y:A.clientY}),Hi.size===1&&!Ea)Gi={x:A.clientX,y:A.clientY,t:performance.now(),moved:!1};else if(Hi.size>=2){Ea=!0,Gi&&(Gi.moved=!0);let[B,ft]=[...Hi.values()];ll=Math.hypot(B.x-ft.x,B.y-ft.y),_d=xi}Ps()&&di.setPointerCapture(A.pointerId)}),di.addEventListener("pointermove",A=>{let B=Hi.get(A.pointerId);if(!B)return;let ft=A.clientX-B.x,rt=A.clientY-B.y;if(B.x=A.clientX,B.y=A.clientY,Gi&&Math.hypot(A.clientX-Gi.x,A.clientY-Gi.y)>6&&(Gi.moved=!0),!Ps()||kn)return;if(Hi.size===2){Ea=!0;let[Tt,Bt]=[...Hi.values()],le=Math.hypot(Tt.x-Bt.x,Tt.y-Bt.y);ll>0&&le>0&&(Ju(),xi=wn.clamp(_d*ll/le,Lu,er()),Ei());return}let wt=wn.degToRad(J.fov)/(fn&&Ta()?di.clientHeight/2:di.clientHeight);tr+=ft*wt,Rs+=rt*wt,rl(),Is()});let Md=A=>{Hi.delete(A.pointerId),Hi.size<2&&(ll=0),!Ea&&Hi.size===0&&Gi&&!Gi.moved&&performance.now()-Gi.t<500&&A.type==="pointerup"&&Ag(A),Hi.size||(Gi=null,Ea=!1)};di.addEventListener("pointerup",Md),di.addEventListener("pointercancel",Md),di.addEventListener("wheel",A=>{Ps()&&(A.preventDefault(),Ju(),xi=wn.clamp(xi*Math.exp(A.deltaY*.0015),Lu,er()),Ei())},{passive:!1});let Qu=new _o,bd=new ee;Qu.layers.enable(4);function Ag(A){let B=di.getBoundingClientRect(),ft=(A.clientX-B.left)/B.width,rt=(A.clientY-B.top)/B.height;if(fn)if(Ta()){if(rt>.5)return;rt*=2}else{if(ft>.5)return;ft*=2}bd.set(ft*2-1,-rt*2+1),Qu.setFromCamera(bd,J);let wt=Qu.intersectObjects(M,!1)[0],Tt=wt&&wt.instanceId!=null?wt.object.userData.globalIndices[wt.instanceId]:-1;Tt>=0&&w&&w(n[Tt])}function Eg(){let A=i.clientWidth,B=i.clientHeight;return Ta()?{a:[0,B/2,A,B/2],b:[0,0,A,B/2]}:{a:[0,0,A/2,B],b:[A/2,0,A/2,B]}}function Cg(){let{a:A,b:B}=Eg();mt.setScissorTest(!0),J.aspect=A[2]/A[3],Ei(),mt.setViewport(...A),mt.setScissor(...A),mt.render(lt,J),ji.aspect=B[2]/B[3],ji.fov=Math.min(80,wn.radToDeg(2*Math.atan(Math.tan(wn.degToRad(Ks)/2)/ji.aspect))),ji.updateProjectionMatrix(),mt.setViewport(...B),mt.setScissor(...B),mt.render(lt,ji),mt.setScissorTest(!1),mt.setViewport(0,0,i.clientWidth,i.clientHeight)}function cl(){fn&&(ji.position.set(fn.seat.x,fn.seat.y+Mr,fn.seat.z),ji.lookAt(os))}function nr(){let A=i.clientWidth,B=i.clientHeight;!A||!B||(mt.setSize(A,B,!1),J.aspect=A/B,Ei())}let Sd=new ResizeObserver(nr);Sd.observe(i),nr();let th=!1,ul=!1,hl=!1,fl=!0,Vi=0,eh=0,nh=0,dl=0,pl=90,Ca=performance.now(),wd=new IntersectionObserver(A=>{fl=A[0].isIntersecting,fl&&!Vi&&Ra()});wd.observe(i);function Ra(){if(Vi=0,!th||ul||hl||!fl||document.hidden)return;let A=performance.now(),B=A-Ca;if(Ca=A,lg(A,Math.min(.1,Math.max(0,B)/1e3)),kn)_g(A);else if(li)md(A);else if(In==="over")ei.update();else if(In==="seat"&&on&&vi&&!c&&Js){let ft=A/1e3,rt=Js.hit||0,wt=Js.raise||0,Tt=Math.sin(ft*1.15)*.0022+Math.sin(ft*2.7)*9e-4,Bt=Math.sin(ft*1.75)*.014+rt*.012+(Js.jump||0)*Math.abs(Math.sin(Js.swing*Math.PI))*.045,le=as>.01?as*as:0,Ee=Tt+(le?Math.sin(ft*48)*.009*le:0),ze=Math.cos(ft*.92)*.0016+rt*.0018*(.5+wt*.5)+(le?Math.cos(ft*54)*.008*le:0);Is(Bt,Ee,ze),ya=!0}else ya&&In==="seat"&&on&&!kn&&!li&&(ya=!1,Is());if(vt.render(J,i.clientHeight*ot,Math.min(100,Math.max(0,B)),A),fn){let ft=Ma==="video"&&X;ft&&(X.mesh.material=X.art),ti&&(ti.style.visibility="hidden"),Z.uHdr.value=0,Cg(),ft&&(X.mesh.material=_a)}else{ti&&(ti.style.visibility=""),As&&fg();let ft=1-xn,rt=$s.supported&&Fn>0&&ft>=.04;Z.uHdr.value=rt?1:0,rt?$s.render(lt,J,{tier:Fn,showK:ft,energy:hi.state.energy,thermal:hi.state.blinderThermal,strobe:hi.state.strobe}):mt.render(lt,J)}if(pl>0)pl--;else if(B>0&&B<=250&&(nh+=Math.min(100,B),++eh===60)){let ft=nh/eh;ft>28?(dl=0,ot>1.25?(ot=Math.max(1,ot-.25),mt.setPixelRatio(ot),nr()):ft>34&&Fn>1?(Fn=1,rs.setTier(Fn),Ts.setTier(Fn)):ft>48&&Fn>0&&(Fn=0,rs.setTier(Fn),Ts.setTier(Fn))):ft<24&&(Fn<Gu||ot<nt)?++dl>=2&&(dl=0,Fn<Gu?(Fn++,rs.setTier(Fn),Ts.setTier(Fn)):ot<nt&&(ot=Math.min(nt,ot+.25),mt.setPixelRatio(ot),nr())):dl=0,eh=0,nh=0}Vi=requestAnimationFrame(Ra)}let Td=()=>{!document.hidden&&!hl&&!Vi&&(Ca=performance.now(),Ra())};document.addEventListener("visibilitychange",Td);let Ad=A=>{A.preventDefault(),hl=!0,Vi&&(cancelAnimationFrame(Vi),Vi=0),S&&S(A)},Ed=A=>{hl=!1,Ca=performance.now(),nr(),T&&T(A),th&&!ul&&fl&&!document.hidden&&!Vi&&Ra()};if(di.addEventListener("webglcontextlost",Ad,!1),di.addEventListener("webglcontextrestored",Ed,!1),g&&(fn={seat:g},js.visible=!0,js.position.set(g.x,g.y,g.z)),m){on=m,Mr=y,Z.uStand.value=x?1:0;let A=tt.has(m)?tt.get(m):n.indexOf(m);xd(A),tl(m,fn&&fn.seat),vt.setSeat(m),ki.position.set(m.x,m.y,m.z),fn&&cl(),ol({fly:!1})}else Mr=y,Z.uStand.value=x?1:0,tl(null,fn&&fn.seat),fn&&cl(),Lt(),Gt.visible=!0,$&&($.visible=!1),Ut&&Ut.mesh&&(Ut.mesh.visible=!1);function Rg(){return mt.getContext().isContextLost()||mt.info.programs.every(A=>A.isReady())}mt.compile(lt,J);let Pg=performance.now();return{ready:new Promise((A,B)=>{(function ft(){if(ul){A(!1);return}if(!Rg()&&performance.now()-Pg<15e3){setTimeout(ft,10);return}try{th=!0,Ca=performance.now(),Vi||Ra(),A(!0)}catch(rt){B(rt)}})()}),setSeat(A,B,ft={}){on=A,Mr=B,Z.uStand.value=ft.stand??B>1.3?1:0,xd(tt.has(A)?tt.get(A):n.indexOf(A)),tl(A,fn&&fn.seat),vt.setSeat(A),ki.position.set(A.x,A.y,A.z),ol({fly:!!ft.fly})},setEye(A,B=A>1.3){if(Mr=A,cl(),Z.uStand.value=B?1:0,In==="seat"&&on&&!kn){let ft=xg();J.position.copy($u()),sl(J.position.clone().add(ft)),Is()}},setMode(A,B={}){A==="seat"&&on?ol(B):A==="over"?Sg(B):A==="ado"&&Mg(B)},getState(){return{mode:In,flying:!!kn||!!li,crowd:zi.instanceCount,compare:fn&&`${fn.seat.block}-${fn.seat.row}-${fn.seat.num}`,split:fn?Ta()?"v":"h":null,cam2:fn?ji.position.toArray().map(A=>+A.toFixed(2)):null,seat:on&&`${on.block}-${on.row}-${on.num}`,camera:J.position.toArray().map(A=>+A.toFixed(2)),fov:+J.fov.toFixed(1),pixelRatio:ot,show:vi,house:+xn.toFixed(2),fire:Z.uFireK.value>0,screen:Ma,heat:Ot,venueFx:vr.state(),immersion:rs.state(),lighting:{cue:hi.state.cue,preset:hi.state.preset,thermal:+hi.state.blinderThermal.toFixed(2),laser:+hi.state.laserGain.toFixed(2),energy:+hi.state.energy.toFixed(2),blackout:hi.state.blackout,bloom:$s.supported&&Fn>0&&1-xn>=.04,...Ts.state()},draw:mt.info.render.calls,perf:{tier:Fn,pixelRatio:ot},videoColor:We.active,led:vt.state(),sides:vt.state().side.map(()=>+vt.level().toFixed(2)),dir:J.getWorldDirection(new Y).toArray().map(A=>+A.toFixed(2))}},setShow(A,B){A&&!vi&&(Hu=performance.now(),Cs=-1,Ku(0),pl=Math.max(pl,45)),vi=!!A,td=A?0:1,B!==void 0&&(ku=B)},setCompare(A){fn=A?{seat:A}:null,js.visible=!!A,A&&(js.position.set(A.x,A.y,A.z),cl()),tl(on,A),A||nr()},snapshot(A=1200){let B=Ma==="video"&&X;B&&(X.mesh.material=X.art),fn&&(J.aspect=i.clientWidth/i.clientHeight,Ei());let ft=1-xn;$s.supported&&Fn>0&&ft>=.04?(Z.uHdr.value=1,$s.render(lt,J,{tier:Fn,showK:ft,energy:hi.state.energy,thermal:hi.state.blinderThermal,strobe:hi.state.strobe})):(Z.uHdr.value=0,mt.render(lt,J));let rt=mt.domElement,wt=Math.min(1,A/rt.width),Tt=document.createElement("canvas");Tt.width=Math.round(rt.width*wt),Tt.height=Math.round(rt.height*wt);let Bt=Tt.getContext("2d");return Bt.fillStyle="#020308",Bt.fillRect(0,0,Tt.width,Tt.height),Bt.drawImage(rt,0,0,Tt.width,Tt.height),B&&(X.mesh.material=_a),Tt},zoom(A){return Ju(),Ps()?(xi=wn.clamp(er()/Math.max(1,A),Lu,er()),Ei(),nl()):1},zoomMax:()=>+(Ks/Lu).toFixed(2),lifeSize(A){return ls=A&&A.mm>0&&A.dist>0?{mm:A.mm,dist:A.dist}:null,!ls&&Ps()&&(xi=er()),il=null,Ei(),nl()},isLife:()=>!!ls,getZoom:nl,walk(A,B,ft){on&&A&&A.length>1&&bg(A,B,ft)},look(A){In!=="seat"||!on||kn||(sl(A==="screen"&&s.screen?new Y(...s.screen):os),rl(),xi=Ks,Is(),Ei())},setPen:ed,setVideoColor:og,setHeat:Tg,setRoam:A=>vr.setRoam(A),setLedChart:A=>vt.setChartMode(A),setScreen:hg,setScreenText:dg,setSideText:A=>vt.setLine(A),setSideSong:A=>vt.setSong(A),setSideInfo:A=>vt.setInfo(A),fire(){Jo=zu>0?zu:performance.now()/1e3,xr=.02,as=1,vr.triggerWater(),rs.launchConfetti()},pump:()=>rs.pump(),confetti:()=>rs.launchConfetti(),resize:nr,dispose(){ul=!0,cancelAnimationFrame(Vi),Vi=0,document.removeEventListener("visibilitychange",Td),di.removeEventListener("webglcontextlost",Ad),di.removeEventListener("webglcontextrestored",Ed),Sd.disconnect(),wd.disconnect(),ei.dispose(),vt.dispose(),$s.dispose();let A=new Set,B=new Set,ft=new Set,rt=Tt=>{Tt&&Tt instanceof Zn&&!ft.has(Tt)&&(ft.add(Tt),Tt.dispose())},wt=Tt=>{if(!(!Tt||B.has(Tt))){B.add(Tt);for(let Bt of["map","alphaMap","matcap","emissiveMap","normalMap","roughnessMap","metalnessMap","aoMap","envMap"])rt(Tt[Bt]);if(Tt.uniforms)for(let Bt of Object.values(Tt.uniforms))Bt&&Bt.value&&rt(Bt.value);Tt.dispose()}};lt.traverse(Tt=>{Tt.geometry&&!A.has(Tt.geometry)&&(A.add(Tt.geometry),Tt.geometry.dispose()),Array.isArray(Tt.material)?Tt.material.forEach(wt):wt(Tt.material)}),wt(_a),X&&wt(X.art),Es&&wt(Es.material),rt(_t),rt($i),rt(F),rt(je),rt(nn),mt.dispose(),di.remove(),ti&&ti.remove()}}}function ss(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Jb(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),a=Math.ceil(n/r),[o,l]=ss(r*s,a*s),c=s/2,u=s*(56/128),p=s*(104/128),h=new Float32Array(n*3),d=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let b=0;b<n;b++){let[S,T]=e[b],f=b%r,v=Math.floor(b/r),_=f*s+c,D=v*s+c,C=t&&t[S]||S;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(_,D,u,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let N=Math.round(s*(C.length>1?50:64)/128);l.font=`700 ${N}px system-ui, sans-serif`;let U=l.measureText(C).width;U>p&&(N=Math.floor(N*p/U),l.font=`700 ${N}px system-ui, sans-serif`),l.fillText(C,_,D+s*(4/128)),h[b*3]=T.x/T.n,h[b*3+1]=T.y+(T.floor?3:5),h[b*3+2]=T.z/T.n,d[b*3]=f,d[b*3+1]=v,d[b*3+2]=T.floor?2.6:4}let m=new gn(o),y=new De(1,1),x=new Ni;x.index=y.index,x.setAttribute("position",y.getAttribute("position")),x.setAttribute("uv",y.getAttribute("uv")),x.setAttribute("aPos",new $e(h,3)),x.setAttribute("aCell",new $e(d,3)),x.instanceCount=n;let g=new Ae({uniforms:{uMap:{value:m},uGrid:{value:[r,a]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),w=new ue(x,g);return w.frustumCulled=!1,w.renderOrder=10,w}function jb(i,t=null){let n=Math.round(1024/i),[s,r]=ss(1024,n);r.clearRect(0,0,1024,n),r.textAlign="center",r.textBaseline="middle",r.shadowColor="rgba(2,180,245,0.65)",r.shadowBlur=Math.round(n*.045),r.fillStyle="#f8fafc",r.font=`900 ${Math.round(n*.165)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36),r.shadowBlur=0;let a='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.056)}px ${a}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.5),r.font=`500 ${Math.round(n*.034)}px ${a}`,r.fillStyle="rgba(248,250,252,.78)",r.fillText(t.sub,1024/2,n*.58),r.strokeStyle="rgba(251,207,232,.52)",r.lineWidth=Math.max(2,n*.005);let l=n*.06,c=n*.11;for(let[u,p,h,d]of[[l,l,1,1],[1024-l,l,-1,1],[l,n-l,1,-1],[1024-l,n-l,-1,-1]])r.beginPath(),r.moveTo(u,p+d*c),r.lineTo(u,p),r.lineTo(u+h*c,p),r.stroke()}else r.font=`700 ${Math.round(n*.044)}px system-ui, sans-serif`,r.fillStyle="rgba(224,242,254,.88)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.49),r.strokeStyle="rgba(125,211,252,.45)",r.lineWidth=Math.max(2,n*.0035),r.beginPath(),r.moveTo(1024*.32,n*.55),r.lineTo(1024*.68,n*.55),r.stroke();let o=new gn(s);return o.colorSpace=Qe,o.anisotropy=4,o}function Qb(i,t,e,n){return new Ae({uniforms:{...i,uLabel:{value:t},uAsp:{value:e},uLvl:{value:.22},uReduce:{value:n?1:0}},vertexShader:`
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
      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        float t = uTime * (uReduce > 0.5 ? 0.15 : 1.0);
        float sw = uReduce > 0.5 ? 0.0 : uSwing;
        float showK = 1.0 - uHouse;
        vec3 pri = dot(uStageCol, uStageCol) > 0.01 ? mix(uC1, uStageCol, 0.72) : uC1;
        vec3 acc = mix(uC2, vec3(0.92, 0.97, 1.0), 0.52);

        // 1. \u6DF1\u9ED1\u66DC\u77F3\u5E95\uFF0B\u6975\u7D30\u591A\u5C64\u6697\u58A8\u51B7\u7159\uFF08\u4F4E\u8ABF\u896F\u6258\u4E2D\u592E\u8755\u65E5\u8207\u6392\u7248\uFF0C\u4E0D\u6436\u6232\uFF09
        vec2 p = (vUv - vec2(0.5, 0.46)) * vec2(uAsp, 1.0);
        float r = length(p) + 1e-4, ang = atan(p.y, p.x);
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
        float corona = exp(-pow((r - ringR) * 18.0, 2.0)) * (0.38 + 0.62 * showK);
        float outerHalo = exp(-pow((r - ringR) * 5.2, 2.0)) * (0.16 + 0.22 * showK + uHit * 0.14);
        float innerMask = smoothstep(0.04, ringR * 0.92, r);
        float ticks = step(0.66, fract((ang / 6.283185 + t * 0.016) * 60.0)) * exp(-pow((r - (ringR + 0.048)) * 68.0, 2.0));
        float shockPh = fract(sw * 0.25);
        float shock = exp(-pow((r - (ringR + shockPh * 0.72)) * 30.0, 2.0)) * (1.0 - shockPh) * showK * (0.28 + uHit * 0.55);
        c *= 0.45 + 0.55 * innerMask;
        c += pri * (outerHalo * 0.92 + corona * 0.85) + acc * (corona * 0.58 + ticks * 0.48 * showK + shock * 0.58);

        // 3. \u5E95\u90E8\u5C0D\u7A31\u7ACB\u9AD4\u983B\u8B5C\u5730\u5E73\u7DDA\uFF08\u958B\u6F14\u6642\u96A8\u7BC0\u62CD\u8DF3\u52D5\uFF0C\u4E0D\u64CB\u4E2D\u592E\u6A19\u984C\uFF09
        if (showK > 0.02 && vUv.y < 0.30) {
          float bands = 42.0;
          float bi = floor(vUv.x * bands), bf = fract(vUv.x * bands);
          float bm = smoothstep(0.14, 0.28, bf) * smoothstep(0.86, 0.72, bf);
          float sym = abs((bi + 0.5) / bands - 0.5) * 2.0;
          float barH = (0.04 + 0.16 * pow(0.5 + 0.5 * sin(sym * 11.0 - sw * 1.4 - t * 2.0), 2.0) * (1.0 - sym * 0.35)) * (0.65 + uHit * 0.65 + uRaise * 0.25);
          float fill = step(vUv.y, barH) * smoothstep(0.12, 0.35, fract(vUv.y * 55.0));
          float cap = exp(-pow((vUv.y - (barH + 0.012)) * 110.0, 2.0));
          c += (mix(pri, acc, vUv.y / 0.25) * fill * 0.62 + acc * cap * 0.95) * bm * showK;
        }

        // 4. \u758A\u5408\u9AD8\u89E3\u6790 Ado / \u5DE1\u6F14\u4E3B\u8996\u89BA\u6392\u7248\uFF0B\u6DE1\u6DE1\u6383\u63CF\u6D41\u5149
        vec4 lbl = texture2D(uLabel, vUv);
        float sheen = exp(-pow((vUv.x * 1.1 + vUv.y * 0.4 - fract(t * 0.16) * 2.4 + 0.4) * 14.0, 2.0)) * 0.35;
        vec3 lblCol = lbl.rgb * (0.95 + sheen + uHit * 0.18);
        c = mix(c, lblCol, lbl.a * (0.72 + 0.28 * showK));

        // 5. \u540C\u6B65\u786C\u9ED1\u5834\u3001\u706B\u67F1\u8207\u51B7\u767D\u983B\u9583
        c = mix(c, vec3(1.0, 0.42, 0.14), uFireK * 0.55);
        c *= uLvl;
        float border = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        if (uBlackout > 0.5 && showK > 0.5) {
          c = c * 0.04 + pri * (1.0 - smoothstep(0.006, 0.02, border)) * 0.25;
        } else if (showK > 0.5) {
          c += vec3(0.95, 0.98, 1.05) * uStrobeK * 0.35 + vec3(1.0, 0.68, 0.28) * uWarmHeat * 0.07;
        }

        // 6. \u5BE6\u9AD4 ROE 1.0m\xD70.5m LED \u7BB1\u9AD4\u9ED1\u7E2B\uFF0B\u6BCF\u7BB1\u5FAE\u6821\u8272\u5DEE\uFF0B\u8DDD\u96E2\u81EA\u9069\u61C9\u6297\u53CD\u5149\u767E\u8449
        vec2 cabIdx = floor(vec2(vW.x, vW.y * 2.0));
        vec2 cabUV = abs(fract(vec2(vW.x, vW.y * 2.0)) - 0.5);
        float seam = smoothstep(0.496, 0.472, max(cabUV.x, cabUV.y));
        float binJ = 0.978 + 0.044 * h21(cabIdx + vec2(5.3, 9.1));
        c *= binJ * (0.80 + 0.20 * seam);
        float nearPx = smoothstep(54.0, 14.0, vD);
        if (nearPx > 0.02) {
          float louver = 0.88 + 0.12 * smoothstep(0.18, 0.52, fract(vW.y * 22.0));
          float pitch = 0.92 + 0.08 * smoothstep(0.46, 0.24, length(fract(vW.xy * 18.0) - 0.5));
          c *= mix(1.0, louver * pitch, nearPx * 0.7);
        }
        float ndv = abs(dot(normalize(vN), normalize(vV)));
        c *= 0.72 + 0.28 * pow(ndv, 0.45);
        if (uHouse > 0.01) {
          float carbonSpec = pow(1.0 - ndv, 2.2) * 0.65 + (0.35 + 0.65 * vUv.y) * 0.35;
          c += vec3(0.032, 0.038, 0.052) * uHouse * (0.55 + 0.45 * seam) * (0.45 + 0.75 * carbonSpec);
        }
        c *= smoothstep(0.0, 0.012, border);
        if (uHdr > 0.5) c = pow(max(c, vec3(0.0)), vec3(2.15)) * (1.18 + uStrobeK * 0.32);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`})}function tS(i){let e=Math.round(1024/i),[n,s]=ss(1024,e),r=new gn(n);r.colorSpace=Qe,r.anisotropy=4;let a=new en({map:r,toneMapped:!1,fog:!1});function o({line:l="",cue:c="",pen:u=[]}={}){let p=u&&u.length?u:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),p.slice(0,4).forEach((d,m,y)=>{let x=1024*(m+.5)/y.length,g=s.createRadialGradient(x,e*1.05,0,x,e*1.05,e*.9);g.addColorStop(0,d),g.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=g,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=p[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let h=Math.round(e*.11);for(s.font=`700 ${h}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;h>24&&s.measureText(l).width>1024*.9;)h-=4,s.font=`700 ${h}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:a,draw:o}}function eS(){let[i,t]=ss(256,432);cS(t,128,20,400,"#020308");let e=new gn(i);return e.colorSpace=Qe,e}function nS(){let[i,t]=ss(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new gn(i);return n.colorSpace=Qe,n}function iS(){let i=[],t=[],e=(a,o,l,c,u,p)=>{i.push(...a,...o,...l,...a,...l,...c);for(let h of[u,u,p,u,p,p])t.push(h,h,h)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new pn;return r.setAttribute("position",new Xe(i,3)),r.setAttribute("color",new Xe(t,3)),r.computeVertexNormals(),r}function sS(){let[t,e]=ss(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let a=0;a<128;a+=2){let o=Math.sin(a*12.9898)*43758.5453;e.fillStyle=o-Math.floor(o)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,a,128,1)}let r=new gn(t);return r.colorSpace=Qe,r}function rS(i){let[t,e]=ss(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new gn(t);return n.wrapS=Pi,n.wrapT=Pi,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function aS(){let[i,t]=ss(256,256);t.fillStyle="#b2bdd4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle=n/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",t.fillRect(0,n,256,32);t.strokeStyle="rgba(6,8,16,.45)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new gn(i);return e.wrapS=e.wrapT=Pi,e.colorSpace=Qe,e.anisotropy=4,e}function oS(){let[i,t]=ss(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new gn(i);return e.wrapS=e.wrapT=Pi,e.colorSpace=Qe,e}function lS(i){let[t,e]=ss(160,180),n=e.createRadialGradient(80,110,8,80,110,74);if(n.addColorStop(0,"rgba(110,180,255,.28)"),n.addColorStop(1,"rgba(110,180,255,0)"),e.fillStyle=n,e.fillRect(0,0,160,180),e.fillStyle="#060912",e.strokeStyle="#060912",e.lineCap="round",i==="drums")e.beginPath(),e.arc(80,140,26,0,Math.PI*2),e.fill(),e.fillRect(42,118,22,44),e.fillRect(96,118,22,44),e.lineWidth=5,e.beginPath(),e.moveTo(32,92),e.lineTo(54,96),e.moveTo(106,94),e.lineTo(128,90),e.stroke(),e.beginPath(),e.arc(80,78,11,0,Math.PI*2),e.fill(),e.fillRect(66,92,28,30);else if(i==="keys")e.beginPath(),e.arc(80,56,11,0,Math.PI*2),e.fill(),e.fillRect(66,70,28,52),e.fillRect(36,106,88,12),e.lineWidth=6,e.beginPath(),e.moveTo(46,118),e.lineTo(66,168),e.moveTo(114,118),e.lineTo(94,168),e.stroke();else{e.beginPath(),e.arc(80,48,11,0,Math.PI*2),e.fill(),e.fillRect(67,62,26,54),e.lineWidth=9,e.beginPath(),e.moveTo(73,116),e.lineTo(66,168),e.moveTo(87,116),e.lineTo(96,168),e.stroke(),e.lineWidth=6;let r=i==="guitar"?1:-1;e.beginPath(),e.moveTo(80-r*18,98),e.lineTo(80+r*34,72),e.stroke()}let s=new gn(t);return s.colorSpace=Qe,s}function cS(i,t,e,n,s){let r=n/100;i.fillStyle=s,i.beginPath(),i.ellipse(t,e+9*r,6.5*r,8*r,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(t-7*r,e+8*r),i.quadraticCurveTo(t-10*r,e+26*r,t-8*r,e+30*r),i.lineTo(t+8*r,e+30*r),i.quadraticCurveTo(t+10*r,e+26*r,t+7*r,e+8*r),i.fill(),i.beginPath(),i.moveTo(t-12*r,e+22*r),i.lineTo(t+12*r,e+22*r),i.lineTo(t+9*r,e+52*r),i.lineTo(t+19*r,e+98*r),i.lineTo(t-19*r,e+98*r),i.lineTo(t-9*r,e+52*r),i.closePath(),i.fill(),i.lineWidth=5*r,i.lineCap="round",i.strokeStyle=s,i.beginPath(),i.moveTo(t-11*r,e+24*r),i.lineTo(t-15*r,e+42*r),i.lineTo(t-13*r,e+58*r),i.stroke(),i.beginPath(),i.moveTo(t+11*r,e+24*r),i.lineTo(t+15*r,e+34*r),i.lineTo(t+7*r,e+15*r),i.stroke(),i.lineWidth=3*r,i.beginPath(),i.moveTo(t+7*r,e+15*r),i.lineTo(t+4*r,e+11*r),i.stroke()}export{w3 as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
