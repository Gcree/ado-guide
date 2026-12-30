var Pg=Object.create;var Rd=Object.defineProperty;var Ig=Object.getOwnPropertyDescriptor;var Lg=Object.getOwnPropertyNames;var Dg=Object.getPrototypeOf,Ng=Object.prototype.hasOwnProperty;var Pd=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Ug=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Lg(t))!Ng.call(i,s)&&s!==e&&Rd(i,s,{get:()=>t[s],enumerable:!(n=Ig(t,s))||n.enumerable});return i};var Id=(i,t,e)=>(e=i!=null?Pg(Dg(i)):{},Ug(t||!i||!i.__esModule?Rd(e,"default",{value:i,enumerable:!0}):e,i));var H0=Pd((G0,_u)=>{(function(i,t){typeof _u=="object"&&_u.exports?_u.exports=t():i.ADO_LIGHTING=t()})(typeof globalThis<"u"?globalThis:G0,function(){"use strict";var i=["truss","mh","up","back","boom","follow","cageCone"],t={standby:{lv:[0,0,0,.1,0,0,.22],preset:"standby",spread:.9,gobo:0,spin:0,speed:.15,color:"primary",laser:0,blind:0,phaser:0,prism:0,bar:0},idle:{lv:[.34,.42,.2,.6,.2,.15,.42],preset:"xcross",spread:.85,gobo:.3,spin:.2,speed:.5,color:"whiteAccent",laser:.5,blind:0,phaser:.35,prism:.25,bar:2},intro:{lv:[.12,.3,.08,.75,.06,0,.4],preset:"apex",spread:.7,gobo:.25,spin:.15,speed:.3,color:"primary",laser:.25,blind:0,phaser:.2,prism:0,bar:1},calm:{lv:[.26,0,0,.5,.04,0,.42],preset:"wave",spread:1.3,gobo:.5,spin:.1,speed:.28,color:"primary",laser:0,blind:0,phaser:0,prism:0,bar:0},lyric:{lv:[.4,.06,0,.62,.08,.1,.42],preset:"curtain",spread:.95,gobo:.2,spin:.1,speed:.35,color:"whiteAccent",laser:0,blind:0,phaser:.15,prism:0,bar:1},build:{lv:[.45,.42,.12,.85,.12,0,.55],preset:"apex",spread:.6,gobo:.2,spin:.4,speed:.6,color:"primary",laser:0,blind:0,phaser:.72,prism:.18,bar:2},chart:{lv:[.4,.68,.5,.55,.4,.15,.4],preset:"chase",spread:.65,gobo:.15,spin:.6,speed:.8,color:"splitLR",laser:.55,blind:0,phaser:.82,prism:.28,bar:1},gap:{lv:[.22,.72,.3,.6,.5,.15,.36],preset:"xcross",spread:.6,gobo:.35,spin:.7,speed:.7,color:"dual",laser:.75,blind:0,phaser:.6,prism:.78,bar:2},sing:{lv:[.72,.68,.46,.8,.45,.4,.52],preset:"fanout",spread:1.05,gobo:.3,spin:.35,speed:.55,color:"whiteAccent",laser:.35,blind:.5,phaser:.42,prism:.32,bar:2},climax:{lv:[1,1,.9,1,.95,.6,.75],preset:"ballyhoo",spread:.85,gobo:.35,spin:1.2,speed:1.25,color:"dual",laser:1,blind:.72,phaser:.88,prism:.86,bar:3},outro:{lv:[.42,.12,.05,.6,.1,.2,.42],preset:"wave",spread:1.35,gobo:.4,spin:.12,speed:.3,color:"whiteAccent",laser:0,blind:.4,phaser:.2,prism:.15,bar:0},balladLift:{lv:[.55,.1,0,.9,.1,.1,.62],preset:"wave",spread:1.35,gobo:.5,spin:.12,speed:.35,color:"whiteAccent",laser:0,blind:0,phaser:0,prism:0,bar:0}},e=[{lv:[.58,.72,.42,.88,.48,.25,.56],preset:"xcross",spread:.72,gobo:.36,spin:.45,speed:.62,color:"dual",laser:.72,blind:0,phaser:.65,prism:.35,bar:2},{lv:[.78,.72,.52,.92,.52,.4,.62],preset:"fanout",spread:1,gobo:.32,spin:.35,speed:.55,color:"whiteAccent",laser:.52,blind:.52,phaser:.45,prism:.2,bar:2},{lv:[.46,.38,.68,.95,.34,.2,.6],preset:"razor",spread:.44,gobo:.2,spin:.28,speed:.52,color:"primary",laser:.4,blind:0,phaser:.78,prism:.15,bar:1,sparse:.55},{lv:[.64,.82,.48,.84,.62,.32,.54],preset:"lattice",spread:.56,gobo:.32,spin:.78,speed:.76,color:"splitLR",laser:.86,blind:.24,phaser:.82,prism:.82,bar:3}],n={anobando:[{t0:0,cue:"intro",lv:[.68,.56,.48,.94,.22,.12,.58],preset:"apex",spread:.48,gobo:.12,spin:.2,speed:.45,color:"whiteAccent",c1:"#ff1624",c2:"#f0f7ff",laser:.45,laserCol:"#eef6ff",blind:.18,phaser:.5,prism:0,bar:2},{t0:9.5,cue:"blackout",lv:[0,0,0,.08,0,0,.12],preset:"standby",spread:.4,gobo:0,spin:0,speed:.1,color:"primary",c1:"#c8101c",c2:"#f0f7ff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:13.8,cue:"lyric",lv:[.22,.62,.46,.72,.14,.16,.42],preset:"razor",spread:.36,gobo:.08,spin:.18,speed:.58,color:"dual",c1:"#ff1624",c2:"#cbe8ff",laser:0,blind:0,sparse:.78,phaser:.72,prism:0,bar:1},{t0:35.2,cue:"build",lv:[.5,.58,.76,.92,.26,.14,.62],preset:"apex",spread:.46,gobo:.15,spin:.45,speed:.72,color:"dual",c1:"#ff1810",c2:"#ff8c2e",laser:0,blind:.28,phaser:.85,prism:.2,bar:2},{t0:41.5,cue:"blackout",lv:[0,0,0,.06,0,0,.08],preset:"standby",spread:.38,gobo:0,spin:0,speed:.1,color:"primary",c1:"#ff1420",c2:"#f0f7ff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:43.2,cue:"climax",lv:[.84,.92,.74,.98,.82,.32,.66],preset:"lattice",spread:.42,gobo:.18,spin:.65,speed:.92,color:"whiteAccent",c1:"#ff1224",c2:"#f2f8ff",laser:.96,laserCol:"#dceeff",blind:.36,flash:1,strobe:"bar",phaser:.82,prism:.45,bar:2},{t0:57.5,cue:"climax",lv:[.92,.96,.82,1,.88,.36,.72],preset:"lattice",spread:.46,gobo:.22,spin:.85,speed:1.05,color:"dual",c1:"#ff1428",c2:"#ff3ca6",laser:1,laserCol:"#e8f2ff",blind:.56,flash:1,strobe:"bar",phaser:.88,prism:.72,bar:3},{t0:64.8,cue:"gap",lv:[.68,.82,.64,.96,.58,.26,.64],preset:"xcross",spread:.56,gobo:.24,spin:.6,speed:.82,color:"dual",c1:"#ff2414",c2:"#ffbe6b",laser:.62,laserCol:"#ff3b2e",blind:.52,phaser:.65,prism:.55,bar:2},{t0:74.6,cue:"lyric",lv:[.46,.58,.38,.78,.28,.24,.48],preset:"razor",spread:.42,gobo:.14,spin:.28,speed:.62,color:"splitLR",c1:"#ff1428",c2:"#7ec8ff",laser:.18,laserCol:"#b8e2ff",blind:0,sparse:.62,phaser:.64,prism:0,bar:1},{t0:89.5,cue:"build",lv:[.62,.72,.58,.92,.42,.2,.6],preset:"apex",spread:.44,gobo:.15,spin:.5,speed:.78,color:"whiteAccent",c1:"#ff1630",c2:"#ffffff",laser:.35,laserCol:"#ffffff",blind:.32,phaser:.86,prism:.25,bar:2},{t0:94.1,cue:"climax",lv:[.88,.94,.78,.98,.8,.32,.68],preset:"lattice",spread:.44,gobo:.2,spin:.72,speed:.95,color:"whiteAccent",c1:"#1ee848",c2:"#ecfff2",laser:1,laserCol:"#2eff5c",blind:.24,flash:1,strobe:"bar",phaser:.84,prism:.62,bar:2},{t0:113.5,cue:"sing",lv:[.76,.8,.58,.92,.54,.3,.62],preset:"fanout",spread:.62,gobo:.25,spin:.42,speed:.68,color:"whiteAccent",c1:"#f59d2a",c2:"#fff0c8",laser:.58,laserCol:"#ffcf66",blind:.48,phaser:.45,prism:.35,bar:2},{t0:118.5,cue:"gap",lv:[.64,.72,.52,.86,.46,.28,.58],preset:"xcross",spread:.52,gobo:.22,spin:.48,speed:.62,color:"whiteAccent",c1:"#18d4e8",c2:"#cff8ff",laser:.52,laserCol:"#48f0ff",blind:.14,phaser:.52,prism:.4,bar:1},{t0:124.2,cue:"gap",lv:[.26,.64,.42,.7,.32,.72,.45],preset:"razor",spread:.38,gobo:.12,spin:.55,speed:.66,color:"dual",c1:"#d81228",c2:"#ff48a0",laser:.28,laserCol:"#ff5cb0",blind:0,sparse:.55,phaser:.68,prism:.92,bar:1,solo:-1},{t0:130.5,cue:"chart",lv:[.72,.86,.66,.94,.64,.66,.62],preset:"fanout",spread:.5,gobo:.2,spin:.82,speed:.88,color:"whiteAccent",c1:"#ff2e84",c2:"#fff2f8",laser:.68,laserCol:"#ff74b8",blind:.34,flash:1,phaser:.76,prism:.88,bar:2,solo:-1},{t0:136.5,cue:"calm",lv:[.46,.34,.22,.96,.16,.2,.66],preset:"curtain",spread:.66,gobo:.18,spin:.12,speed:.3,color:"whiteAccent",c1:"#7d9fe0",c2:"#eef4ff",laser:0,blind:0,flash:1,phaser:0,prism:0,bar:0},{t0:150.5,cue:"build",lv:[.14,.2,.16,.82,.06,.12,.52],preset:"apex",spread:.42,gobo:.08,spin:.1,speed:.22,color:"whiteAccent",c1:"#a8c0f0",c2:"#ffffff",laser:0,blind:0,phaser:.25,prism:0,bar:4},{t0:154.8,cue:"chart",lv:[.48,.68,.52,.94,.38,.22,.58],preset:"razor",spread:.4,gobo:.1,spin:.45,speed:.72,color:"whiteAccent",c1:"#c8dcff",c2:"#ffffff",laser:.32,laserCol:"#e6f2ff",blind:.2,flash:1,strobe:"beat",sparse:.45,phaser:.8,prism:.25,bar:3},{t0:160.2,cue:"build",lv:[.76,.84,.74,.96,.62,.28,.66],preset:"apex",spread:.46,gobo:.18,spin:.65,speed:.9,color:"whiteAccent",c1:"#ff1424",c2:"#ffffff",laser:.58,laserCol:"#ffd8e0",blind:.48,flash:1,phaser:.9,prism:.5,bar:2},{t0:164.7,cue:"climax",lv:[.96,1,.88,1,.94,.44,.76],preset:"lattice",spread:.44,gobo:.22,spin:.95,speed:1.15,color:"dual",c1:"#ff1224",c2:"#ff3098",laser:1,laserCol:"#dceeff",blind:.68,flash:1,strobe:"bar",phaser:.92,prism:.85,bar:2},{t0:178,cue:"climax",lv:[1,1,.96,1,1,.55,.84],preset:"ballyhoo",spread:.54,gobo:.28,spin:1.25,speed:1.32,color:"whiteAccent",c1:"#ff1c68",c2:"#ffffff",laser:1,laserCol:"#f2f8ff",blind:.92,flash:1,strobe:"half",phaser:1,prism:.95,bar:3},{t0:185.5,cue:"blackout",lv:[.1,.14,.12,.22,.08,0,.2],preset:"standby",spread:.4,gobo:0,spin:.1,speed:.2,color:"primary",c1:"#d0101c",c2:"#ff7040",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:187.2,cue:"outro",lv:[.84,.9,.82,.98,.74,.34,.68],preset:"xcross",spread:.48,gobo:.2,spin:.75,speed:.96,color:"dual",c1:"#ff1418",c2:"#ff8c38",laser:.72,laserCol:"#ff3828",blind:.62,flash:1,strobe:"bar",phaser:.78,prism:.45,bar:2},{t0:206.2,cue:"blackout",lv:[0,0,0,0,0,0,0],preset:"standby",spread:.4,gobo:0,spin:0,speed:0,color:"primary",c1:"#ff1418",c2:"#ffffff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:0}]};function s(f,p){for(var h=f[0],y=1;y<f.length&&p>=f[y].t0;y++)h=f[y];return h}var r=.06,a=.55,o=.34,l=function(f,p,h){return f<p?p:f>h?h:f},c=function(f,p){return f<=0?1:1-Math.exp(-p/f)};function u(f,p){var h=p&&p.type||"idle";if(h==="standby")return"standby";if(f&&f.ballad)return h==="sing"||h==="climax"||f.climax?"balladLift":"calm";if(f&&f.climax)return"climax";if(h==="lyric"||h==="calm"||h==="gap"||h==="intro"){var y=p.next&&f?p.next.t0-f.t:1/0,x=f&&f.beatP?8*f.beatP:3;if(h!=="calm"&&y>0&&y<=x&&(p.next.type==="sing"||p.next.type==="climax"))return"build";if(h==="lyric"&&f&&f.cue==="listen")return"calm"}return t[h]?h:"idle"}function m(f){var p=!!(f&&f.reduce),h={cue:"standby",preset:"standby",colorMode:"primary",truss:0,mh:0,up:0,back:0,boom:0,follow:0,cageCone:0,pod:0,beamSpread:1,goboDepth:0,goboSpin:0,spinPhase:0,sweep:0,chase:0,sparse:0,phaser:0,prism:0,barMode:0,solo:0,blinderThermal:0,strobe:0,laserGain:0,blackout:0,energy:0,c1:null,c2:null,laserCol:null},y=i.map(function(){return 0}),x=0,g=0,w=null,M=-99,S=null,T=null,d=0,v=0,_=null,D=null;function C(){for(var I=0;I<y.length;I++)y[I]=0,h[i[I]]=0;h.cue="standby",h.preset="standby",h.colorMode="primary",h.pod=h.blinderThermal=h.strobe=h.laserGain=h.blackout=h.energy=h.chase=h.sparse=0,h.phaser=h.prism=h.barMode=h.solo=0,h.c1=h.c2=h.laserCol=null,w=null,M=-99,S=null,T=null,d=0,v=0,_=null,D=null}function U(I,k,P,B,V){I=I||{},k=k||{type:"idle"},P=P||0,B=l(B||0,0,.1);var K=I.t||0,xt=I.playing===!1,et=k.type!=="standby"&&I.songId&&n[I.songId]?n[I.songId]:null,F=et?s(et,K):null,L=F?F.cue:u(I,k),wt=!F&&L==="idle"&&typeof k.key=="number"?(k.key%e.length+e.length)%e.length:-1,lt=F||(wt>=0?e[wt]:t[L]);S!=null&&K<S-.05&&(M=-99,w=null,_=null,D=null),S=K;var rt=F?I.songId+"@"+F.t0:k.key!=null?k.key:k.type+"@"+(k.t0||0);rt!==T&&(T!=null&&!I.ballad&&(F&&F.flash?v=.42:!F&&k.tr==="flash"&&(v=.9)),T=rt,d=0),d+=B,v=Math.max(0,v-B);var at=!F&&!xt&&!I.ballad&&L!=="standby"&&V&&V.active,ot=0,Pt=0;if(at){var J=l(+V.luma||0,0,1);J<.048&&!I.climax&&L!=="climax"&&(ot=1),D!=null&&J-D>.24&&!p&&K-M>=o&&(Pt=1,v=Math.max(v,.36)),D=J}else D=null;if(F)h.blackout=!xt&&F.blackout?1:0;else{var Wt=k.next&&k.next.tr==="flash"?k.next.t0-K:-1;Wt>0&&I.toClimax>0&&(Wt=Math.min(Wt,I.toClimax));var re=!xt&&!I.ballad&&!I.climax&&Wt>0&&Wt<=l(I.beatP||.35,.25,.6);h.blackout=re||ot?1:0}for(var Gt=0,Ot=L==="climax"||v>0||F&&F.flash||Pt>0,Ht=0;Ht<i.length;Ht++){var Dt=lt.lv[Ht];y[Ht]+=(Dt-y[Ht])*c(Dt>y[Ht]?Ot?.05:.22:F?.26:.45,B),Math.abs(y[Ht]-Dt)<.002&&(y[Ht]=Dt),h[i[Ht]]=h.blackout?0:y[Ht],Gt+=h[i[Ht]]}h.energy=Gt/i.length,h.pod=h.blackout?0:l(h.truss*.55+h.mh*.6,0,1),h.cue=L,h.colorMode=lt.color,h.preset=lt.preset,F&&F.c1?(h.c1=F.c1,h.c2=F.c2||null,h.laserCol=F.laserCol||null):at&&V.vivid&&V.c1?(h.c1=V.c1,h.c2=V.c2||null,h.laserCol=lt.laser>.2?V.c2||V.c1:null):h.c1=h.c2=h.laserCol=null,h.sparse=lt.sparse?lt.sparse:0,h.phaser=p||xt||h.blackout?0:lt.phaser||0;var jt=p||h.blackout?0:lt.prism||0;h.prism+=(jt-h.prism)*c(.28,B),jt===0&&h.prism<.01&&(h.prism=0),h.solo=F&&F.solo?F.solo:L==="gap"&&!I.ballad?-1:0,h.barMode=h.blackout?F&&F.bar===0?0:4:lt.bar!=null?lt.bar:0,h.beamSpread+=(lt.spread-h.beamSpread)*c(F?.18:.35,B),h.goboDepth+=(lt.gobo-h.goboDepth)*c(.4,B),h.goboSpin=p?0:lt.spin,p||(g+=B*lt.speed*(xt?.4:1),x+=B*lt.spin),h.sweep=g,h.spinPhase=x,h.chase=!p&&!xt&&(h.preset==="chase"||h.preset==="ballyhoo"||h.preset==="razor")?1:0;var ue=!I.ballad&&L!=="calm"&&L!=="standby"&&L!=="blackout",ae=0;ue&&(ae=lt.blind,!F&&L==="sing"?ae=l(.5+(I.hit||0)*.13,.45,.65):!F&&L==="climax"?ae=d<1.2||I.down&&!p?1:lt.blind:!F&&L==="outro"&&(ae=lt.blind*Math.exp(-d/5)),xt&&(ae*=.4),ae=Math.max(ae,v>0?F||Pt?.72:1:0,l(P*1.2,0,1)),h.blackout&&(ae=0)),h.blinderThermal+=(ae-h.blinderThermal)*c(ae>h.blinderThermal?r:a,B),ae===0&&h.blinderThermal<.004&&(h.blinderThermal=0),h.strobe*=Math.exp(-B/.055),h.strobe<.02&&(h.strobe=0);var Xt=I.beatP>0,te=null;!p&&!xt&&!h.blackout&&ue&&((Pt||F&&F.flash&&rt!==_)&&K-M>=o&&(h.strobe=1,M=K),Xt&&(F&&F.strobe?F.strobe==="half"?te=Math.floor(I.swing*2):F.strobe==="beat"?te=Math.floor(I.swing):F.strobe==="bar"&&(te=Math.floor(I.swing/4)):F||(L==="climax"?te=Math.floor(I.swing*2):L==="chart"&&(te=I.cue==="jump"?Math.floor(I.swing):Math.floor(I.swing/4))))),_=rt,te!==null&&w!==null&&te!==w&&K-M>=o&&(h.strobe=1,M=K),w=te,(p||!ue||h.blackout)&&(h.strobe=0);var ne=!ue||h.blackout?0:lt.laser;return h.laserGain+=(ne-h.laserGain)*c(ne>h.laserGain?.12:.25,B),ne===0&&(h.laserGain<.01||h.blackout)&&(h.laserGain=0),h}return{step:U,reset:C,state:h}}return{GROUPS:i,CUES:t,SONG_SCRIPTS:n,FLASH_GAP:o,cueName:u,createLighting:m}})});var $0=Pd((Z0,Mu)=>{(function(i,t){typeof Mu=="object"&&Mu.exports?Mu.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:Z0,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},a=function(T){return{m:"vj",vj:T}},o={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:a(4),box:e},intro:{wall:a(1),strip:e,panel:a(4),riser:a(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:a(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:a(4),panel:a(1),riser:r,box:e},chart:{wall:s,strip:a(4),panel:a(2),riser:s,box:a(3)},climax:{wall:n,strip:a(3),panel:a(3),riser:a(3),box:a(3)},gap:{wall:a(0),strip:a(4),panel:a(2),riser:a(4),box:e},outro:{wall:n,strip:e,panel:a(1),riser:a(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(T,d){return(T%d+d)%d},u=function(T){var d=Math.imul((T|0)^2654435769,2246822507);return d^=d>>>13,d=Math.imul(d,3266489909),(d^d>>>16)>>>0};function m(T){if(!T)return"";if(T.listen)return"listen";var d=T.acts&&T.acts.length?T.acts[0]:"";return d==="clap"&&T.call&&String(T.call).indexOf("\u53CD\u62CD")>=0?"offbeat":d}function f(T,d,v){var _=T.lines[d],D=T.lines[d+1];return _.dur!=null?_.t+_.dur:D?Math.min(D.t,_.t+10):Math.min(v,_.t+6)}function p(T){return T.beat?{P:60/T.beat[0],b0:+T.beat[1]||0,bars:!!T.beat[2]}:null}function h(T){return function(d){if(!T)return d;var v=Math.round((d-T.b0)/T.P),_=T.b0+v*T.P;if(T.bars){var D=Math.round((d-T.b0)/(4*T.P))*4,C=T.b0+D*T.P;Math.abs(C-d)<=.75*T.P&&(_=C)}return Math.max(0,_)}}function y(T,d){var v=p(T),_=[];return d=d||1e9,T.lines.forEach(function(D,C){var U=m(D);if(i[U]){var I=f(T,C,d),k=_.length;if(v&&(U==="clap"||U==="offbeat"||U==="jump"||U==="wave"))for(var P=Math.ceil((D.t-v.b0)/v.P-.3),B=Math.floor((I-.05-v.b0)/v.P),V=P;V<=B&&_.length-k<64;V++)U==="offbeat"&&c(V,2)!==1||U==="wave"&&c(V,2)!==0||_.push({t:v.b0+V*v.P,kind:U,len:0,label:"",line:C,first:_.length===k});_.length===k&&_.push({t:D.t,kind:U,len:Math.max(0,Math.min(I-D.t,6)),label:U==="call"?String(D.call||""):"",line:C,first:!0})}}),_.sort(function(D,C){return D.t-C.t})}function x(T,d){d=d||{};var v=T.lines||[],_=v.length,D=p(T),C=h(D),U=_?f(T,_-1,1/0):0,I=d.dur>0?d.dur:_?U+6:60,k=function(It){return D?It*D.P:It*.5},P=D?Math.min(3,Math.max(1.5,k(4))):2,B=D?Math.max(3,k(8)):3.5,V=D?Math.max(6,k(16)):8,K=[];v.forEach(function(It,Yt){var Jt=m(It),N=f(T,Yt,I);i[Jt]?K.push({t0:Math.max(0,It.t-P),t1:N+.3,type:"chart",pri:3,line:Yt}):K.push({t0:It.t,t1:N,type:Jt==="sing"?"sing":Jt==="listen"||T.ballad?"calm":"lyric",pri:Jt==="sing"?2:1,line:Yt})}),T.climax!=null&&T.climax<I&&K.push({t0:T.climax,t1:Math.min(I,T.climax+Math.max(4,k(8))),type:"climax",pri:4,line:-1});var xt=[0,I];K.forEach(function(It){xt.push(Math.min(I,Math.max(0,It.t0)),Math.min(I,Math.max(0,It.t1)))}),xt.sort(function(It,Yt){return It-Yt});for(var et=_?v[0].t:I,F=[],L=0;L<xt.length-1;L++){var wt=xt[L],lt=xt[L+1];if(!(lt-wt<.001)){var rt=(wt+lt)/2,at=null;K.forEach(function(It){rt>=It.t0&&rt<It.t1&&(!at||It.pri>at.pri||It.pri===at.pri&&It.t0>at.t0)&&(at=It)});var ot=at?at.type:rt<et?"intro":rt>=U?"outro":"gap";F.push({t0:wt,t1:lt,type:ot,line:at?at.line:-1,starts:at&&at.type!=="chart"&&at.type!=="climax"&&Math.abs(wt-v[at.line].t)<.001?[wt]:[]})}}var Pt=Math.max(2.5,k(4)),J=[];F.forEach(function(It){var Yt=J[J.length-1];if(Yt&&Yt.type===It.type){Yt.t1=It.t1,Yt.starts=Yt.starts.concat(It.starts);return}J.push({t0:It.t0,t1:It.t1,type:It.type,line:It.line,starts:It.starts.slice()})});var Wt=function(It){return It.type==="chart"||It.type==="climax"};for(L=1;L<J.length-1;L++)!Wt(J[L])&&J[L-1].type==="chart"&&J[L+1].type==="chart"&&J[L].t1-J[L].t0<Pt&&(J[L-1].t1=J[L+1].t1,J.splice(L,2),L--);var re=function(It){return It&&(It.type==="lyric"||It.type==="calm"||It.type==="sing")};for(L=0;L<J.length;L++){var Gt=J[L];Gt.type!=="gap"||Gt.t1-Gt.t0>=B||(re(J[L-1])?(J[L-1].t1=Gt.t1,J.splice(L,1),L--):re(J[L+1])&&(J[L+1].t0=Gt.t0,J.splice(L,1),L--))}for(L=1;L<J.length;L++)J[L].type===J[L-1].type&&J[L].type!=="climax"&&(J[L-1].t1=J[L].t1,J[L-1].starts=J[L-1].starts.concat(J[L].starts),J.splice(L,1),L--);for(var Ot=0,Ht=!0;Ht&&Ot<200;Ot++){for(Ht=!1,L=0;L<J.length;L++){var Dt=J[L];if(!(Wt(Dt)||Dt.t1-Dt.t0>=B||J.length===1)){var jt=J[L-1],ue=J[L+1];jt&&!Wt(jt)?(jt.t1=Dt.t1,jt.starts=jt.starts.concat(Dt.starts)):ue&&!Wt(ue)?(ue.t0=Dt.t0,ue.starts=Dt.starts.concat(ue.starts)):jt?jt.t1=Dt.t1:ue.t0=Dt.t0,J.splice(L,1),Ht=!0;break}}for(L=1;L<J.length;L++)J[L].type===J[L-1].type&&J[L].type!=="climax"&&(J[L-1].t1=J[L].t1,J[L-1].starts=J[L-1].starts.concat(J[L].starts),J.splice(L,1),L--,Ht=!0)}for(L=1;L<J.length;L++){var ae=C(J[L].t0);ae>J[L-1].t0+.2&&ae<J[L].t1-.2?(J[L-1].t1=ae,J[L].t0=ae):J[L].t0=J[L-1].t1}var Xt=[];J.forEach(function(It){if(Wt(It)||It.t1-It.t0<=V){Xt.push(te(It,It.t0,It.t1,0));return}for(var Yt=It.starts.map(C).filter(function(ut){return ut>It.t0+B-.001&&ut<It.t1-B+.001}),Jt=It.t0,N=0;It.t1-Jt>V;){var b=Yt.filter(function(ut){return ut>=Jt+B-.001&&ut<=Jt+V+.001}),G=b.length?b[b.length-1]:C(Jt+V);if(G<=Jt+.5||It.t1-G<B*.75)break;Xt.push(te(It,Jt,G,N++)),Jt=G}Xt.push(te(It,Jt,It.t1,N))});function te(It,Yt,Jt,N){return{t0:Yt,t1:Jt,type:It.type,line:It.line,part:N}}var ne=0,xe="",pe=["pan","push","low"],be=[t.tunnel,t.lasers,t.eq,t.kaleido];Xt.forEach(function(It,Yt){var Jt,N,b="",G=(ne>>1)%2,ut;if(It.type==="chart")Jt=N={m:"chart"};else if(It.type==="climax"){var Q=K.some(function(_t){return _t.type==="chart"&&_t.t0<It.t1&&_t.t1>It.t0});Jt={m:"crowd"},N=Q?{m:"chart"}:{m:"vj",vj:t.burst},b="crane"}else if(It.type==="sing")ut={m:"crowd"},b=It.part%2?"pan":"crane",Jt=G?ut:{m:"lyric"},N=G?{m:"lyric"}:ut,ne++;else if(It.type==="lyric"||It.type==="calm")ut=ne%2?{m:"vj",vj:It.type==="calm"?t.kaleido:be[(ne>>1)%4]}:{m:"crowd"},Jt=G?ut:{m:"lyric"},N=G?{m:"lyric"}:ut,ne++;else if(It.type==="outro")Jt={m:"crowd"},N={m:"vj",vj:t.eq},b="crane",It.part%2&&(Jt={m:"vj",vj:t.kaleido},N={m:"crowd"},b="pan");else{var Rt=It.type==="intro"?It.part%2?t.tunnel:t.kaleido:It.part%2?t.lasers:t.eq;Jt=It.part%2?{m:"crowd"}:{m:"vj",vj:Rt},N=It.part%2?{m:"vj",vj:Rt}:{m:"crowd"}}(Jt.m==="crowd"||N.m==="crowd")&&!b&&(b=pe[u(Yt*31+ne)%3],b===xe&&(b=pe[(pe.indexOf(b)+1)%3])),b&&(xe=b);var Bt=Xt[Yt-1];It.tr=Bt?It.type==="climax"?"flash":It.type==="chart"?"glitch":Bt.type==="chart"||Bt.type==="climax"?"wipe":It.type==="calm"||T.ballad?"fade":ne%4===3?"wipe":"cut":"cut",It.L=Jt,It.R=N,It.cam=b,It.looks=o[It.type==="lyric"&&(ne>>1)%2?"lyric2":It.type]||o.idle});var Z=[],_e=Math.min(20,I*.15),me=function(It){var Yt={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[It.type]||0,Jt=(It.t0+It.t1)/2/I;return Yt+(Jt>.3&&Jt<.75?1:0)+Math.min(1,(It.t1-It.t0)/V)*.5},oe=Xt.map(function(It,Yt){return{s:It,idx:Yt}}).filter(function(It){var Yt=It.s;return Yt.type!=="climax"&&(Yt.L.m==="crowd"||Yt.R.m==="crowd")&&Yt.t1-Yt.t0>=Math.min(B,4)&&Yt.t0>=_e}).sort(function(It,Yt){return me(Yt.s)-me(It.s)||It.s.t0-Yt.s.t0});if(oe[0]&&Z.push(oe[0].idx),I>150){var zt=oe.filter(function(It){return Math.abs(It.s.t0-oe[0].s.t0)>=60})[0];zt&&Z.push(zt.idx)}return Z.forEach(function(It){Xt[It].cam="you"}),{dur:I,segs:Xt,you:Z.sort(function(It,Yt){return It-Yt})}}function g(T,d){var v=T.segs,_=0,D=v.length-1;if(!v.length)return-1;if(d<v[0].t0)return 0;for(;_<D;){var C=_+D+1>>1;v[C].t0<=d?_=C:D=C-1}return _}var w=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function M(T){var d=Math.floor(T/8),v=w[c(d,w.length)];return{key:d,t0:d*8,t1:d*8+8,type:"idle",L:v.L,R:v.R,cam:v.cam,tr:v.tr,line:-1,looks:o.idle}}function S(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:a(1),R:a(1),cam:"",tr:"fade",line:-1,looks:o.standby}}return{POP:i,VJ:t,LOOK:o,ROLES:l,lineEnd:f,kindOf:m,notes:y,plan:x,at:g,idle:M,standby:S}})});var Hs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xp=0,kh=1,yp=2;var bo=1,_p=2,sa=3,Gn=0,$n=1,Ye=2,ys=0,ra=1,gn=2,Gh=3,Hh=4,Vh=5;var Ws=100,Mp=101,bp=102,Sp=103,wp=104,Tp=200,So=201,Ap=202,Ep=203,Wh=204,Xh=205,Cp=206,Rp=207,Pp=208,Yh=209,Ip=210,Lp=211,Dp=212,Np=213,Up=214,Vl=0,Wl=1,Xl=2,Hr=3,Yl=4,ql=5,Kl=6,Zl=7,wc=0,Fp=1,Op=2,Ui=0,qh=1,Kh=2,Zh=3,wo=4,$h=5,Jh=6,jh=7;var Qh=300,dr=301,aa=302,Tc=303,Ac=304,Pi=1e3,bi=1001,$l=1002,qn=1003,Bp=1004;var To=1005;var Ln=1006,Ec=1007;var _s=1008;var ii=1009,tf=1010,ef=1011,oa=1012,Cc=1013,Ki=1014,Fi=1015,Ai=1016,Rc=1017,Pc=1018,pr=1020,nf=35902,sf=35899,rf=1021,af=1022,Zi=1023,gs=1026,Ms=1027,Ic=1028,Lc=1029,Xs=1030,Dc=1031;var Nc=1033,Ao=33776,Eo=33777,Co=33778,Ro=33779,Uc=35840,Fc=35841,Oc=35842,Bc=35843,zc=36196,kc=37492,Gc=37496,Hc=37488,Vc=37489,Po=37490,Wc=37491,Xc=37808,Yc=37809,qc=37810,Kc=37811,Zc=37812,$c=37813,Jc=37814,jc=37815,Qc=37816,tu=37817,eu=37818,nu=37819,iu=37820,su=37821,ru=36492,au=36494,ou=36495,lu=36283,cu=36284,Io=36285,uu=36286;var Xa=2300,Jl=2301,Gl=2302,Eh=2303,Ch=2400,Rh=2401,Ph=2402;var zp=3200;var la=0,kp=1,bs="",Je="srgb",Ya="srgb-linear",qa="linear",an="srgb";var Hl=7680;var Gp=519,Hp=512,Vp=513,Wp=514,of=515,Xp=516,Yp=517,lf=518,cf=519,uf=35044;var hf="300 es",Ri=2e3,Vr=2001;function Fg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Og(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qp(){let i=Ka("canvas");return i.style.display="block",i}var Ld={},Wr=null;function Za(...i){let t="THREE."+i.shift();Wr?Wr("log",t,...i):console.log(t,...i)}function Kp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=Kp(i);let t="THREE."+i.shift();if(Wr)Wr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ce(...i){i=Kp(i);let t="THREE."+i.shift();if(Wr)Wr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ka(...i){let t=i.join(" ");t in Ld||(Ld[t]=!0,Ee(...i))}function Zp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $p={[Vl]:Vl,[Xl]:Kl,[Yl]:Yl,[Hr]:ql,[Wl]:Wl,[Kl]:Xl,[Zl]:Zl,[ql]:Hr},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,Ga=Math.PI/180,Xr=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[e&63|128]+ei[e>>8&255]+"-"+ei[e>>16&255]+ei[e>>24&255]+ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function ff(i,t){return(i%t+t)%t}function Bg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function zg(i,t,e){return i!==t?(e-i)/(t-i):0}function Ha(i,t,e){return(1-e)*i+e*t}function kg(i,t,e,n){return Ha(i,t,1-Math.exp(-e*n))}function Gg(i,t=1){return t-Math.abs(ff(i,t*2)-t)}function Hg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Vg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Wg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Xg(i,t){return i+Math.random()*(t-i)}function Yg(i){return i*(.5-Math.random())}function qg(i){i!==void 0&&(Dd=i);let t=Dd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kg(i){return i*Ga}function Zg(i){return i*Xr}function $g(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function df(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jg(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),m=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),h=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*m,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*m,o*c);break;case"ZXZ":i.set(l*m,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*h,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*h,o*c);break;case"ZYZ":i.set(l*h,l*p,o*u,o*c);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pf(i,t){if(t.constructor===Float32Array)return i;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function mf(i,t){if(t.constructor===Float32Array)return i;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Sn={DEG2RAD:Ga,RAD2DEG:Xr,generateUUID:Ss,clamp:Be,euclideanModulo:ff,mapLinear:Bg,inverseLerp:zg,lerp:Ha,damp:kg,pingpong:Gg,smoothstep:Hg,smootherstep:Vg,randInt:Wg,randFloat:Xg,randFloatSpread:Yg,seededRandom:qg,degToRad:Kg,radToDeg:Zg,isPowerOfTwo:$g,ceilPowerOfTwo:Jg,floorPowerOfTwo:df,setQuaternionFromProperEuler:jg,normalize:mf,denormalize:pf},Mf=class Mf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mf.prototype.isVector2=!0;var ee=Mf,Rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],m=n[s+3],f=r[a+0],p=r[a+1],h=r[a+2],y=r[a+3];if(m!==y||l!==f||c!==p||u!==h){let x=l*f+c*p+u*h+m*y;x<0&&(f=-f,p=-p,h=-h,y=-y,x=-x);let g=1-o;if(x<.9995){let w=Math.acos(x),M=Math.sin(w);g=Math.sin(g*w)/M,o=Math.sin(o*w)/M,l=l*g+f*o,c=c*g+p*o,u=u*g+h*o,m=m*g+y*o}else{l=l*g+f*o,c=c*g+p*o,u=u*g+h*o,m=m*g+y*o;let w=1/Math.sqrt(l*l+c*c+u*u+m*m);l*=w,c*=w,u*=w,m*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],m=r[a],f=r[a+1],p=r[a+2],h=r[a+3];return t[e]=o*h+u*m+l*p-c*f,t[e+1]=l*h+u*f+c*m-o*p,t[e+2]=c*h+u*p+o*f-l*m,t[e+3]=u*h-o*m-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),m=o(r/2),f=l(n/2),p=l(s/2),h=l(r/2);switch(a){case"XYZ":this._x=f*u*m+c*p*h,this._y=c*p*m-f*u*h,this._z=c*u*h+f*p*m,this._w=c*u*m-f*p*h;break;case"YXZ":this._x=f*u*m+c*p*h,this._y=c*p*m-f*u*h,this._z=c*u*h-f*p*m,this._w=c*u*m+f*p*h;break;case"ZXY":this._x=f*u*m-c*p*h,this._y=c*p*m+f*u*h,this._z=c*u*h+f*p*m,this._w=c*u*m-f*p*h;break;case"ZYX":this._x=f*u*m-c*p*h,this._y=c*p*m+f*u*h,this._z=c*u*h-f*p*m,this._w=c*u*m+f*p*h;break;case"YZX":this._x=f*u*m+c*p*h,this._y=c*p*m+f*u*h,this._z=c*u*h-f*p*m,this._w=c*u*m-f*p*h;break;case"XZY":this._x=f*u*m-c*p*h,this._y=c*p*m-f*u*h,this._z=c*u*h+f*p*m,this._w=c*u*m+f*p*h;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],m=e[10],f=n+o+m;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>m){let p=2*Math.sqrt(1+n-o-m);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>m){let p=2*Math.sqrt(1+o-n-m);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+m-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bf=class bf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*u,this.y=n+l*u+o*c-r*m,this.z=s+l*m+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this.z=Be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this.z=Be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ih.copy(this).projectOnVector(t),this.sub(ih)}reflect(t){return this.sub(ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bf.prototype.isVector3=!0;var X=bf,ih=new X,Nd=new Rn,Sf=class Sf{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],m=n[7],f=n[2],p=n[5],h=n[8],y=s[0],x=s[3],g=s[6],w=s[1],M=s[4],S=s[7],T=s[2],d=s[5],v=s[8];return r[0]=a*y+o*w+l*T,r[3]=a*x+o*M+l*d,r[6]=a*g+o*S+l*v,r[1]=c*y+u*w+m*T,r[4]=c*x+u*M+m*d,r[7]=c*g+u*S+m*v,r[2]=f*y+p*w+h*T,r[5]=f*x+p*M+h*d,r[8]=f*g+p*S+h*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],m=u*a-o*c,f=o*l-u*r,p=c*r-a*l,h=e*m+n*f+s*p;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/h;return t[0]=m*y,t[1]=(s*c-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ka("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sh.makeScale(t,e)),this}rotate(t){return ka("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sh.makeRotation(-t)),this}translate(t,e){return ka("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sf.prototype.isMatrix3=!0;var Ie=Sf,sh=new Ie,Ud=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qg(){let i={enabled:!0,workingColorSpace:Ya,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===an&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===an&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ya]:{primaries:t,whitePoint:n,transfer:qa,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:an,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var qe=Qg();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,jl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=Ka("canvas")),br.width=t.width,br.height=t.height;let s=br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tv=0,Yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rh(s[a].image)):r.push(rh(s[a]))}else r=rh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var ev=0,ah=new X,Kn=class i extends qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=Ln,a=_s,o=Zi,l=ii,c=i.DEFAULT_ANISOTROPY,u=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Ss(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pi:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case $l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pi:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case $l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Qh;Kn.DEFAULT_ANISOTROPY=1;var wf=class wf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],m=l[8],f=l[1],p=l[5],h=l[9],y=l[2],x=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(m-y)<.01&&Math.abs(h-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(m+y)<.1&&Math.abs(h+x)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,S=(p+1)/2,T=(g+1)/2,d=(u+f)/4,v=(m+y)/4,_=(h+x)/4;return M>S&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=d/n,r=v/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=d/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=_/r),this.set(n,s,r,e),this}let w=Math.sqrt((x-h)*(x-h)+(m-y)*(m-y)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(x-h)/w,this.y=(m-y)/w,this.z=(f-u)/w,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this.z=Be(this.z,t.z,e.z),this.w=Be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this.z=Be(this.z,t,e),this.w=Be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wf.prototype.isVector4=!0;var en=wf,Ql=class extends qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Ql{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$a=class extends Kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends Kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Sc=class Sc{constructor(t,e,n,s,r,a,o,l,c,u,m,f,p,h,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,m,f,p,h,y,x)}set(t,e,n,s,r,a,o,l,c,u,m,f,p,h,y,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=m,g[14]=f,g[3]=p,g[7]=h,g[11]=y,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),a=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let f=a*u,p=a*m,h=o*u,y=o*m;e[0]=l*u,e[4]=-l*m,e[8]=c,e[1]=p+h*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=h+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,p=l*m,h=c*u,y=c*m;e[0]=f+y*o,e[4]=h*o-p,e[8]=a*c,e[1]=a*m,e[5]=a*u,e[9]=-o,e[2]=p*o-h,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,p=l*m,h=c*u,y=c*m;e[0]=f-y*o,e[4]=-a*m,e[8]=h+p*o,e[1]=p+h*o,e[5]=a*u,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,p=a*m,h=o*u,y=o*m;e[0]=l*u,e[4]=h*c-p,e[8]=f*c+y,e[1]=l*m,e[5]=y*c+f,e[9]=p*c-h,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,h=o*l,y=o*c;e[0]=l*u,e[4]=y-f*m,e[8]=h*m+p,e[1]=m,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*m+h,e[10]=f-y*m}else if(t.order==="XZY"){let f=a*l,p=a*c,h=o*l,y=o*c;e[0]=l*u,e[4]=-m,e[8]=c*u,e[1]=f*m+y,e[5]=a*u,e[9]=p*m-h,e[2]=h*m-p,e[6]=o*u,e[10]=y*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nv,t,iv)}lookAt(t,e,n){let s=this.elements;return yi.subVectors(t,e),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Ds.crossVectors(n,yi),Ds.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Ds.crossVectors(n,yi)),Ds.normalize(),dl.crossVectors(yi,Ds),s[0]=Ds.x,s[4]=dl.x,s[8]=yi.x,s[1]=Ds.y,s[5]=dl.y,s[9]=yi.y,s[2]=Ds.z,s[6]=dl.z,s[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],m=n[5],f=n[9],p=n[13],h=n[2],y=n[6],x=n[10],g=n[14],w=n[3],M=n[7],S=n[11],T=n[15],d=s[0],v=s[4],_=s[8],D=s[12],C=s[1],U=s[5],I=s[9],k=s[13],P=s[2],B=s[6],V=s[10],K=s[14],xt=s[3],et=s[7],F=s[11],L=s[15];return r[0]=a*d+o*C+l*P+c*xt,r[4]=a*v+o*U+l*B+c*et,r[8]=a*_+o*I+l*V+c*F,r[12]=a*D+o*k+l*K+c*L,r[1]=u*d+m*C+f*P+p*xt,r[5]=u*v+m*U+f*B+p*et,r[9]=u*_+m*I+f*V+p*F,r[13]=u*D+m*k+f*K+p*L,r[2]=h*d+y*C+x*P+g*xt,r[6]=h*v+y*U+x*B+g*et,r[10]=h*_+y*I+x*V+g*F,r[14]=h*D+y*k+x*K+g*L,r[3]=w*d+M*C+S*P+T*xt,r[7]=w*v+M*U+S*B+T*et,r[11]=w*_+M*I+S*V+T*F,r[15]=w*D+M*k+S*K+T*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],m=t[6],f=t[10],p=t[14],h=t[3],y=t[7],x=t[11],g=t[15],w=l*p-c*f,M=o*p-c*m,S=o*f-l*m,T=a*p-c*u,d=a*f-l*u,v=a*m-o*u;return e*(y*w-x*M+g*S)-n*(h*w-x*T+g*d)+s*(h*M-y*T+g*v)-r*(h*S-y*d+x*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],m=t[9],f=t[10],p=t[11],h=t[12],y=t[13],x=t[14],g=t[15],w=e*o-n*a,M=e*l-s*a,S=e*c-r*a,T=n*l-s*o,d=n*c-r*o,v=s*c-r*l,_=u*y-m*h,D=u*x-f*h,C=u*g-p*h,U=m*x-f*y,I=m*g-p*y,k=f*g-p*x,P=w*k-M*I+S*U+T*C-d*D+v*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(o*k-l*I+c*U)*B,t[1]=(s*I-n*k-r*U)*B,t[2]=(y*v-x*d+g*T)*B,t[3]=(f*d-m*v-p*T)*B,t[4]=(l*C-a*k-c*D)*B,t[5]=(e*k-s*C+r*D)*B,t[6]=(x*S-h*v-g*M)*B,t[7]=(u*v-f*S+p*M)*B,t[8]=(a*I-o*C+c*_)*B,t[9]=(n*C-e*I-r*_)*B,t[10]=(h*d-y*S+g*w)*B,t[11]=(m*S-u*d-p*w)*B,t[12]=(o*D-a*U-l*_)*B,t[13]=(e*U-n*D+s*_)*B,t[14]=(y*M-h*T-x*w)*B,t[15]=(u*T-m*M+f*w)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,m=o+o,f=r*c,p=r*u,h=r*m,y=a*u,x=a*m,g=o*m,w=l*c,M=l*u,S=l*m,T=n.x,d=n.y,v=n.z;return s[0]=(1-(y+g))*T,s[1]=(p+S)*T,s[2]=(h-M)*T,s[3]=0,s[4]=(p-S)*d,s[5]=(1-(f+g))*d,s[6]=(x+w)*d,s[7]=0,s[8]=(h+M)*v,s[9]=(x-w)*v,s[10]=(1-(f+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Sr.set(s[0],s[1],s[2]).length(),o=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wi.copy(this);let c=1/a,u=1/o,m=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=u,Wi.elements[5]*=u,Wi.elements[6]*=u,Wi.elements[8]*=m,Wi.elements[9]*=m,Wi.elements[10]*=m,e.setFromRotationMatrix(Wi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ri,l=!1){let c=this.elements,u=2*r/(e-t),m=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),h,y;if(l)h=r/(a-r),y=a*r/(a-r);else if(o===Ri)h=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Vr)h=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ri,l=!1){let c=this.elements,u=2/(e-t),m=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),h,y;if(l)h=1/(a-r),y=a/(a-r);else if(o===Ri)h=-2/(a-r),y=-(a+r)/(a-r);else if(o===Vr)h=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=h,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Sc.prototype.isMatrix4=!0;var Re=Sc,Sr=new X,Wi=new Re,nv=new X(0,0,0),iv=new X(1,1,1),Ds=new X,dl=new X,yi=new X,Od=new Re,Bd=new Rn,Ii=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],m=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sv=0,zd=new X,wr=new Rn,cs=new Re,pl=new X,Pa=new X,rv=new X,av=new Rn,kd=new X(1,0,0),Gd=new X(0,1,0),Hd=new X(0,0,1),Vd={type:"added"},ov={type:"removed"},Tr={type:"childadded",child:null},oh={type:"childremoved",child:null},fn=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Ii,n=new Rn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new Ie}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(kd,t)}rotateY(t){return this.rotateOnAxis(Gd,t)}rotateZ(t){return this.rotateOnAxis(Hd,t)}translateOnAxis(t,e){return zd.copy(t).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kd,t)}translateY(t){return this.translateOnAxis(Gd,t)}translateZ(t){return this.translateOnAxis(Hd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pl.copy(t):pl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Pa,pl,this.up):cs.lookAt(pl,Pa,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(cs),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):Ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ov),oh.child=t,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,t,rv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,av,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),m=a(t.shapes),f=a(t.skeletons),p=a(t.animations),h=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),h.length>0&&(n.nodes=h)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fn.DEFAULT_UP=new X(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},lv={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),g=this._getHandJoint(c,y);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=u.position.distanceTo(m.position),p=.02,h=.005;c.inputState.pinching&&f>p+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},ml={h:0,s:0,l:0};function lh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qe.workingColorSpace){return this.r=t,this.g=e,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qe.workingColorSpace){if(t=ff(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=lh(a,r,t+1/3),this.g=lh(a,r,t),this.b=lh(a,r,t-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&Ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Jp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=kr(t.r),this.g=kr(t.g),this.b=kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return qe.workingToColorSpace(ni.copy(this),t),Math.round(Be(ni.r*255,0,255))*65536+Math.round(Be(ni.g*255,0,255))*256+Math.round(Be(ni.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qe.workingColorSpace){qe.workingToColorSpace(ni.copy(this),e);let n=ni.r,s=ni.g,r=ni.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=u<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=qe.workingColorSpace){return qe.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=Je){qe.workingToColorSpace(ni.copy(this),t);let e=ni.r,n=ni.g,s=ni.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ns),this.setHSL(Ns.h+t,Ns.s+e,Ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ns),t.getHSL(ml);let n=Ha(Ns.h,ml.h,e),s=Ha(Ns.s,ml.s,e),r=Ha(Ns.l,ml.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new Zt;Zt.NAMES=Jp;var Ja=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},or=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xi=new X,us=new X,ch=new X,hs=new X,Ar=new X,Er=new X,Wd=new X,uh=new X,hh=new X,fh=new X,dh=new en,ph=new en,mh=new en,ps=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xi.subVectors(t,e),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xi.subVectors(s,e),us.subVectors(n,e),ch.subVectors(t,e);let a=Xi.dot(Xi),o=Xi.dot(us),l=Xi.dot(ch),c=us.dot(us),u=us.dot(ch),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let f=1/m,p=(c*l-o*u)*f,h=(a*u-o*l)*f;return r.set(1-p-h,h,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hs.x),l.addScaledVector(a,hs.y),l.addScaledVector(o,hs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return dh.setScalar(0),ph.setScalar(0),mh.setScalar(0),dh.fromBufferAttribute(t,e),ph.fromBufferAttribute(t,n),mh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dh,r.x),a.addScaledVector(ph,r.y),a.addScaledVector(mh,r.z),a}static isFrontFacing(t,e,n,s){return Xi.subVectors(n,e),us.subVectors(t,e),Xi.cross(us).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Xi.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ar.subVectors(s,n),Er.subVectors(r,n),uh.subVectors(t,n);let l=Ar.dot(uh),c=Er.dot(uh);if(l<=0&&c<=0)return e.copy(n);hh.subVectors(t,s);let u=Ar.dot(hh),m=Er.dot(hh);if(u>=0&&m<=u)return e.copy(s);let f=l*m-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Ar,a);fh.subVectors(t,r);let p=Ar.dot(fh),h=Er.dot(fh);if(h>=0&&p<=h)return e.copy(r);let y=p*c-l*h;if(y<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Er,o);let x=u*h-p*m;if(x<=0&&m-u>=0&&p-h>=0)return Wd.subVectors(r,s),o=(m-u)/(m-u+(p-h)),e.copy(s).addScaledVector(Wd,o);let g=1/(x+y+f);return a=y*g,o=f*g,e.copy(n).addScaledVector(Ar,a).addScaledVector(Er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},es=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gl.copy(n.boundingBox)),gl.applyMatrix4(t.matrixWorld),this.union(gl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ia),vl.subVectors(this.max,Ia),Cr.subVectors(t.a,Ia),Rr.subVectors(t.b,Ia),Pr.subVectors(t.c,Ia),Us.subVectors(Rr,Cr),Fs.subVectors(Pr,Rr),ir.subVectors(Cr,Pr);let e=[0,-Us.z,Us.y,0,-Fs.z,Fs.y,0,-ir.z,ir.y,Us.z,0,-Us.x,Fs.z,0,-Fs.x,ir.z,0,-ir.x,-Us.y,Us.x,0,-Fs.y,Fs.x,0,-ir.y,ir.x,0];return!gh(e,Cr,Rr,Pr,vl)||(e=[1,0,0,0,1,0,0,0,1],!gh(e,Cr,Rr,Pr,vl))?!1:(xl.crossVectors(Us,Fs),e=[xl.x,xl.y,xl.z],gh(e,Cr,Rr,Pr,vl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fs=[new X,new X,new X,new X,new X,new X,new X,new X],Yi=new X,gl=new es,Cr=new X,Rr=new X,Pr=new X,Us=new X,Fs=new X,ir=new X,Ia=new X,vl=new X,xl=new X,sr=new X;function gh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){sr.fromArray(i,r);let o=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),u=n.dot(sr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var On=new X,yl=new ee,cv=0,Bn=class extends qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uf,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=t!==void 0?hu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yl.fromBufferAttribute(this,e),yl.applyMatrix3(t),this.setXY(e,yl.x,yl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix3(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mf(t,this.array)}};var ja=class extends Bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qa=class extends Bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ve=class extends Bn{constructor(t,e,n){super(new Float32Array(t),e,n)}},uv=new es,La=new X,vh=new X,vs=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):uv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(La,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(vh)),this.expandByPoint(La.copy(t.center).sub(vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hv=0,Ci=new Re,xh=new fn,Ir=new X,_i=new es,Da=new es,Yn=new X,dn=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fg(t)?Qa:ja)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,n){return Ci.makeTranslation(t,e,n),this.applyMatrix4(Ci),this}scale(t,e,n){return Ci.makeScale(t,e,n),this.applyMatrix4(Ci),this}lookAt(t){return xh.lookAt(t),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(Yn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(Yn),Yn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Yn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(Yn.addVectors(_i.min,Da.min),_i.expandByPoint(Yn),Yn.addVectors(_i.max,Da.max),_i.expandByPoint(Yn)):(_i.expandByPoint(Da.min),_i.expandByPoint(Da.max))}_i.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Yn.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(t,c),Yn.add(Ir)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new X,l[D]=new X;let u=new X,m=new X,f=new X,p=new ee,h=new ee,y=new ee,x=new X,g=new X;function w(D,C,U){c[D]=c[C]=c[U]=1,u.fromBufferAttribute(n,D),m.fromBufferAttribute(n,C),f.fromBufferAttribute(n,U),p.fromBufferAttribute(r,D),h.fromBufferAttribute(r,C),y.fromBufferAttribute(r,U),m.sub(u),f.sub(u),h.sub(p),y.sub(p);let I=1/(h.x*y.y-y.x*h.y);isFinite(I)&&(x.copy(m).multiplyScalar(y.y).addScaledVector(f,-h.y).multiplyScalar(I),g.copy(f).multiplyScalar(h.x).addScaledVector(m,-y.x).multiplyScalar(I),o[D].add(x),o[C].add(x),o[U].add(x),l[D].add(g),l[C].add(g),l[U].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,C=M.length;D<C;++D){let U=M[D],I=U.start,k=U.count;for(let P=I,B=I+k;P<B;P+=3)w(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new X,T=new X,d=new X,v=new X;function _(D){d.fromBufferAttribute(s,D),v.copy(d);let C=o[D];S.copy(C),S.sub(d.multiplyScalar(d.dot(C))).normalize(),T.crossVectors(v,C);let I=T.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,I)}for(let D=0,C=n.count;D<C;++D)c[D]&&_(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,u=new X,m=new X;if(t)for(let f=0,p=t.count;f<p;f+=3){let h=t.getX(f+0),y=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,h),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,x),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),o.fromBufferAttribute(n,h),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),o.add(u),l.add(u),c.add(u),n.setXYZ(h,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,m=o.normalized,f=new c.constructor(l.length*u),p=0,h=0;for(let y=0,x=l.length;y<x;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let g=0;g<u;g++)f[h++]=c[p++]}return new Bn(f,u,m)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,m=c.length;u<m;u++){let f=c[u],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let m=0,f=c.length;m<f;m++){let p=c[m];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],m=r[c];for(let f=0,p=m.length;f<p;f++)u.push(m[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ec=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uf,this.updateRanges=[],this.version=0,this.uuid=Ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Xd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Xd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Xd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var li=new X,to=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?hu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyMatrix4(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyNormalMatrix(t),this.setXYZ(e,li.x,li.y,li.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.transformDirection(t),this.setXYZ(e,li.x,li.y,li.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Bn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mf(t,this.data.array)}},yh=new X,fv=new X,dv=new Ie,Mi=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yh.subVectors(n,e).cross(fv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dv.getNormalMatrix(t),s=this.coplanarPoint(yh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pv=0,Li=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=ra,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=Xh,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hl,this.stencilZFail=Hl,this.stencilZPass=Hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Si=class extends Li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lr,Na=new X,Dr=new X,Nr=new X,Ur=new ee,Ua=new ee,jp=new Re,_l=new X,Fa=new X,Ml=new X,Yd=new ee,_h=new ee,qd=new ee,Di=class extends fn{constructor(t=new Si){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new dn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ec(e,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new to(n,3,0,!1)),Lr.setAttribute("uv",new to(n,2,3,!1))}this.geometry=Lr,this.material=t,this.center=new ee(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),jp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;bl(_l.set(-.5,-.5,0),Nr,a,Dr,s,r),bl(Fa.set(.5,-.5,0),Nr,a,Dr,s,r),bl(Ml.set(.5,.5,0),Nr,a,Dr,s,r),Yd.set(0,0),_h.set(1,0),qd.set(1,1);let o=t.ray.intersectTriangle(_l,Fa,Ml,!1,Na);if(o===null&&(bl(Fa.set(-.5,.5,0),Nr,a,Dr,s,r),_h.set(0,1),o=t.ray.intersectTriangle(_l,Ml,Fa,!1,Na),o===null))return;let l=t.ray.origin.distanceTo(Na);l<t.near||l>t.far||e.push({distance:l,point:Na.clone(),uv:ps.getInterpolation(Na,_l,Fa,Ml,Yd,_h,qd,new ee),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function bl(i,t,e,n,s,r){Ur.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ua.x=r*Ur.x-s*Ur.y,Ua.y=s*Ur.x+r*Ur.y):Ua.copy(Ur),i.copy(t),i.x+=Ua.x,i.y+=Ua.y,i.applyMatrix4(jp)}var ds=new X,Mh=new X,Sl=new X,wl=new X,Bs=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ds.copy(this.origin).addScaledVector(this.direction,e),ds.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mh.copy(t).add(e).multiplyScalar(.5),Sl.copy(e).sub(t).normalize(),wl.copy(this.origin).sub(Mh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Sl),o=wl.dot(this.direction),l=-wl.dot(Sl),c=wl.lengthSq(),u=Math.abs(1-a*a),m,f,p,h;if(u>0)if(m=a*l-o,f=a*o-l,h=r*u,m>=0)if(f>=-h)if(f<=h){let y=1/u;m*=y,f*=y,p=m*(m+a*f+2*o)+f*(a*m+f+2*l)+c}else f=r,m=Math.max(0,-(a*f+o)),p=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(a*f+o)),p=-m*m+f*(f+2*l)+c;else f<=-h?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-l),r),p=-m*m+f*(f+2*l)+c):f<=h?(m=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-l),r),p=-m*m+f*(f+2*l)+c);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),p=-m*m+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Mh).addScaledVector(Sl,f),p}intersectSphere(t,e){if(t.radius<0)return null;ds.subVectors(t.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-f.z)*m,l=(t.max.z-f.z)*m):(o=(t.max.z-f.z)*m,l=(t.min.z-f.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ds)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,m=t.x-a.x,f=t.y-a.y,p=t.z-a.z,h=e.x-a.x,y=e.y-a.y,x=e.z-a.z,g=n.x-a.x,w=n.y-a.y,M=n.z-a.z,S=Math.abs(l),T=Math.abs(c),d=Math.abs(u),v,_,D,C,U,I,k,P,B,V,K,xt;if(S>=T&&S>=d?(D=l,I=m,B=h,xt=g,l>=0?(v=c,_=u,C=f,U=p,k=y,P=x,V=w,K=M):(v=u,_=c,C=p,U=f,k=x,P=y,V=M,K=w)):T>=d?(D=c,I=f,B=y,xt=w,c>=0?(v=u,_=l,C=p,U=m,k=x,P=h,V=M,K=g):(v=l,_=u,C=m,U=p,k=h,P=x,V=g,K=M)):(D=u,I=p,B=x,xt=M,u>=0?(v=l,_=c,C=m,U=f,k=h,P=y,V=g,K=w):(v=c,_=l,C=f,U=m,k=y,P=h,V=w,K=g)),D===0)return null;let et=v/D,F=_/D,L=1/D,wt=C-et*I,lt=U-F*I,rt=k-et*B,at=P-F*B,ot=V-et*xt,Pt=K-F*xt,J=ot*at-Pt*rt,Wt=wt*Pt-lt*ot,re=rt*lt-at*wt;if(s){if(J<0||Wt<0||re<0)return null}else if((J<0||Wt<0||re<0)&&(J>0||Wt>0||re>0))return null;let Gt=J+Wt+re;if(Gt===0)return null;let Ot=L*(J*I+Wt*B+re*xt);return(Gt>0?Ot<0:Ot>0)?null:this.at(Ot/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kd=new Re,rr=new Bs,Tl=new vs,Zd=new X,Al=new X,El=new X,Cl=new X,bh=new X,Rl=new X,$d=new X,Pl=new X,he=class extends fn{constructor(t=new dn,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],m=r[l];u!==0&&(bh.fromBufferAttribute(m,t),a?Rl.addScaledVector(bh,u):Rl.addScaledVector(bh.sub(e),u))}e.add(Rl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(Tl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Tl,Zd)===null||rr.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&(Kd.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Kd),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let h=0,y=f.length;h<y;h++){let x=f[h],g=a[x.materialIndex],w=Math.max(x.start,p.start),M=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let S=w,T=M;S<T;S+=3){let d=o.getX(S),v=o.getX(S+1),_=o.getX(S+2);s=Il(this,g,t,n,c,u,m,d,v,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let h=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let x=h,g=y;x<g;x+=3){let w=o.getX(x),M=o.getX(x+1),S=o.getX(x+2);s=Il(this,a,t,n,c,u,m,w,M,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let h=0,y=f.length;h<y;h++){let x=f[h],g=a[x.materialIndex],w=Math.max(x.start,p.start),M=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let S=w,T=M;S<T;S+=3){let d=S,v=S+1,_=S+2;s=Il(this,g,t,n,c,u,m,d,v,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let h=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let x=h,g=y;x<g;x+=3){let w=x,M=x+1,S=x+2;s=Il(this,a,t,n,c,u,m,w,M,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function mv(i,t,e,n,s,r,a,o){let l;if(t.side===$n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gn,o),l===null)return null;Pl.copy(o),Pl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pl);return c<e.near||c>e.far?null:{distance:c,point:Pl.clone(),object:i}}function Il(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Al),i.getVertexPosition(l,El),i.getVertexPosition(c,Cl);let u=mv(i,t,e,n,Al,El,Cl,$d);if(u){let m=new X;ps.getBarycoord($d,Al,El,Cl,m),s&&(u.uv=ps.getInterpolatedAttribute(s,o,l,c,m,new ee)),r&&(u.uv1=ps.getInterpolatedAttribute(r,o,l,c,m,new ee)),a&&(u.normal=ps.getInterpolatedAttribute(a,o,l,c,m,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new X,materialIndex:0};ps.getNormal(Al,El,Cl,f.normal),u.face=f,u.barycoord=m}return u}var lr=class extends Kn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=qn,u=qn,m,f){super(null,a,o,l,c,u,s,r,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ke=class extends Bn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new Re,Jd=new Re,Ll=[],jd=new es,gv=new Re,Oa=new he,Ba=new vs,pn=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ke(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),jd.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(jd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),Ba.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(n),t.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),Jd.multiplyMatrices(n,Fr),Oa.matrixWorld=Jd,Oa.raycast(t,Ll);for(let a=0,o=Ll.length;a<o;a++){let l=Ll[a];l.instanceId=r,l.object=this,e.push(l)}Ll.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ke(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,Ic,Fi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ar=new vs,vv=new ee(.5,.5),Dl=new X,ns=class{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ri,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],m=r[5],f=r[6],p=r[7],h=r[8],y=r[9],x=r[10],g=r[11],w=r[12],M=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,p-u,g-h,T-w).normalize(),s[1].setComponents(c+a,p+u,g+h,T+w).normalize(),s[2].setComponents(c+o,p+m,g+y,T+M).normalize(),s[3].setComponents(c-o,p-m,g-y,T-M).normalize(),n)s[4].setComponents(l,f,x,S).normalize(),s[5].setComponents(c-l,p-f,g-x,T-S).normalize();else if(s[4].setComponents(c-l,p-f,g-x,T-S).normalize(),e===Ri)s[5].setComponents(c+l,p+f,g+x,T+S).normalize();else if(e===Vr)s[5].setComponents(l,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=vv.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dl.x=s.normal.x>0?t.max.x:t.min.x,Dl.y=s.normal.y>0?t.max.y:t.min.y,Dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qd=new Re,nc=class i{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(Qd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Zr=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tp=new Re,Ih=new Bs,Nl=new vs,Ul=new X,cr=class extends fn{constructor(t=new dn,e=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,t.ray.intersectsSphere(Nl)===!1)return;tp.copy(s).invert(),Ih.copy(t.ray).applyMatrix4(tp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let h=f,y=p;h<y;h++){let x=c.getX(h);Ul.fromBufferAttribute(m,x),ep(Ul,x,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(m.count,a.start+a.count);for(let h=f,y=p;h<y;h++)Ul.fromBufferAttribute(m,h),ep(Ul,h,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ep(i,t,e,n,s,r,a){let o=Ih.distanceSqToPoint(i);if(o<e){let l=new X;Ih.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var eo=class extends Kn{constructor(t=[],e=dr,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mn=class extends Kn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xs=class extends Kn{constructor(t,e,n=Ki,s,r,a,o=qn,l=qn,c,u=gs,m=1){if(u!==gs&&u!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},no=class extends xs{constructor(t,e=Ki,n=dr,s,r,a=qn,o=qn,l,c=gs){let u={width:t,height:t,depth:1},m=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},io=class extends Kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ze=class i extends dn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],m=[],f=0,p=0;h("z","y","x",-1,-1,n,e,t,a,r,0),h("z","y","x",1,-1,n,e,-t,a,r,1),h("x","z","y",1,1,t,n,e,s,a,2),h("x","z","y",1,-1,t,n,-e,s,a,3),h("x","y","z",1,-1,t,e,n,s,r,4),h("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(m,2));function h(y,x,g,w,M,S,T,d,v,_,D){let C=S/v,U=T/_,I=S/2,k=T/2,P=d/2,B=v+1,V=_+1,K=0,xt=0,et=new X;for(let F=0;F<V;F++){let L=F*U-k;for(let wt=0;wt<B;wt++){let lt=wt*C-I;et[y]=lt*w,et[x]=L*M,et[g]=P,c.push(et.x,et.y,et.z),et[y]=0,et[x]=0,et[g]=d>0?1:-1,u.push(et.x,et.y,et.z),m.push(wt/v),m.push(1-F/_),K+=1}}for(let F=0;F<_;F++)for(let L=0;L<v;L++){let wt=f+L+B*F,lt=f+L+B*(F+1),rt=f+(L+1)+B*(F+1),at=f+(L+1)+B*F;l.push(wt,lt,at),l.push(lt,rt,at),xt+=6}o.addGroup(p,xt,D),p+=xt,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var un=class i extends dn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],m=[],f=[],p=[],h=0,y=[],x=n/2,g=0;w(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(p,2));function w(){let S=new X,T=new X,d=0,v=(e-t)/n;for(let _=0;_<=r;_++){let D=[],C=_/r,U=C*(e-t)+t;for(let I=0;I<=s;I++){let k=I/s,P=k*l+o,B=Math.sin(P),V=Math.cos(P);T.x=U*B,T.y=-C*n+x,T.z=U*V,m.push(T.x,T.y,T.z),S.set(B,v,V).normalize(),f.push(S.x,S.y,S.z),p.push(k,1-C),D.push(h++)}y.push(D)}for(let _=0;_<s;_++)for(let D=0;D<r;D++){let C=y[D][_],U=y[D+1][_],I=y[D+1][_+1],k=y[D][_+1];(t>0||D!==0)&&(u.push(C,U,k),d+=3),(e>0||D!==r-1)&&(u.push(U,I,k),d+=3)}c.addGroup(g,d,0),g+=d}function M(S){let T=h,d=new ee,v=new X,_=0,D=S===!0?t:e,C=S===!0?1:-1;for(let I=1;I<=s;I++)m.push(0,x*C,0),f.push(0,C,0),p.push(.5,.5),h++;let U=h;for(let I=0;I<=s;I++){let P=I/s*l+o,B=Math.cos(P),V=Math.sin(P);v.x=D*V,v.y=x*C,v.z=D*B,m.push(v.x,v.y,v.z),f.push(0,C,0),d.x=B*.5+.5,d.y=V*.5*C+.5,p.push(d.x,d.y),h++}for(let I=0;I<s;I++){let k=T+I,P=U+I;S===!0?u.push(P,P+1,k):u.push(P+1,P,k),_+=3}c.addGroup(g,_,S===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},so=class i extends un{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ee:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],a=[],o=new X,l=new Re;for(let p=0;p<=t;p++){let h=p/t;s[p]=this.getTangentAt(h,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let h=Math.acos(Be(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,h))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Be(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let h=1;h<=t;h++)r[h].applyMatrix4(l.makeRotationAxis(s[h],p*h)),a[h].crossVectors(s[h],r[h])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends wi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ee){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*m+this.aX,c=f*m+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ic=class extends $r{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,m){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+m)+(l-o)/m;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var np=new X,ip=new X,Sh=new gf,wh=new gf,Th=new gf,sc=class extends wi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ip.subVectors(s[0],s[1]).add(s[0]),c=ip);let m=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(np.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=np),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,h=Math.pow(c.distanceToSquared(m),p),y=Math.pow(m.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p);y<1e-4&&(y=1),h<1e-4&&(h=y),x<1e-4&&(x=y),Sh.initNonuniformCatmullRom(c.x,m.x,f.x,u.x,h,y,x),wh.initNonuniformCatmullRom(c.y,m.y,f.y,u.y,h,y,x),Th.initNonuniformCatmullRom(c.z,m.z,f.z,u.z,h,y,x)}else this.curveType==="catmullrom"&&(Sh.initCatmullRom(c.x,m.x,f.x,u.x,this.tension),wh.initCatmullRom(c.y,m.y,f.y,u.y,this.tension),Th.initCatmullRom(c.z,m.z,f.z,u.z,this.tension));return n.set(Sh.calc(l),wh.calc(l),Th.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function xv(i,t){let e=1-i;return e*e*t}function yv(i,t){return 2*(1-i)*i*t}function _v(i,t){return i*i*t}function Va(i,t,e,n){return xv(i,t)+yv(i,e)+_v(i,n)}function Mv(i,t){let e=1-i;return e*e*e*t}function bv(i,t){let e=1-i;return 3*e*e*i*t}function Sv(i,t){return 3*(1-i)*i*i*t}function wv(i,t){return i*i*i*t}function Wa(i,t,e,n,s){return Mv(i,t)+bv(i,e)+Sv(i,n)+wv(i,s)}var ro=class extends wi{constructor(t=new ee,e=new ee,n=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ee){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wa(t,s.x,r.x,a.x,o.x),Wa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rc=class extends wi{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wa(t,s.x,r.x,a.x,o.x),Wa(t,s.y,r.y,a.y,o.y),Wa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ao=class extends wi{constructor(t=new ee,e=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ee){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ee){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ac=class extends wi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends wi{constructor(t=new ee,e=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ee){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Va(t,s.x,r.x,a.x),Va(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends wi{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Va(t,s.x,r.x,a.x),Va(t,s.y,r.y,a.y),Va(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ee){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(sp(o,l.x,c.x,u.x,m.x),sp(o,l.y,c.y,u.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ee().fromArray(s))}return this}},rp=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:sc,CubicBezierCurve:ro,CubicBezierCurve3:rc,EllipseCurve:$r,LineCurve:ao,LineCurve3:ac,QuadraticBezierCurve:oo,QuadraticBezierCurve3:oc,SplineCurve:lo}),lc=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rp[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new rp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},co=class extends lc{constructor(t){super(),this.type="Path",this.currentPoint=new ee,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ao(this.currentPoint.clone(),new ee(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new oo(this.currentPoint.clone(),new ee(t,e),new ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ro(this.currentPoint.clone(),new ee(t,e),new ee(n,s),new ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new lo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new $r(t,e,n,s,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Jr=class extends co{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new co().fromJSON(s))}return this}};function Tv(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Qp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Pv(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,m=l;for(let f=e;f<s;f+=e){let p=i[f],h=i[f+1];p<o&&(o=p),h<l&&(l=h),p>u&&(u=p),h>m&&(m=h)}c=Math.max(u-o,m-l),c=c!==0?32767/c:0}return uo(r,a,e,o,l,c,0),a}function Qp(i,t,e,n,s){let r;if(s===Gv(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=ap(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ap(a/n|0,i[a],i[a+1],r);return r&&jr(r,r.next)&&(fo(r),r=r.next),r}function ur(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(jr(e,e.next)||Cn(e.prev,e,e.next)===0)){if(fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function uo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Uv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ev(i,n,s,r):Av(i)){t.push(l.i,i.i,c.i),fo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Cv(ur(i),t),uo(i,t,e,n,s,r,2)):a===2&&Rv(i,t,e,n,s,r):uo(ur(i),t,e,n,s,r,1);break}}}function Av(i){let t=i.prev,e=i,n=i.next;if(Cn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),m=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),h=n.next;for(;h!==t;){if(h.x>=u&&h.x<=f&&h.y>=m&&h.y<=p&&za(s,o,r,l,a,c,h.x,h.y)&&Cn(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function Ev(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,m=r.y,f=a.y,p=Math.min(o,l,c),h=Math.min(u,m,f),y=Math.max(o,l,c),x=Math.max(u,m,f),g=Lh(p,h,t,e,n),w=Lh(y,x,t,e,n),M=i.prevZ,S=i.nextZ;for(;M&&M.z>=g&&S&&S.z<=w;){if(M.x>=p&&M.x<=y&&M.y>=h&&M.y<=x&&M!==s&&M!==a&&za(o,u,l,m,c,f,M.x,M.y)&&Cn(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=p&&S.x<=y&&S.y>=h&&S.y<=x&&S!==s&&S!==a&&za(o,u,l,m,c,f,S.x,S.y)&&Cn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=y&&M.y>=h&&M.y<=x&&M!==s&&M!==a&&za(o,u,l,m,c,f,M.x,M.y)&&Cn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=w;){if(S.x>=p&&S.x<=y&&S.y>=h&&S.y<=x&&S!==s&&S!==a&&za(o,u,l,m,c,f,S.x,S.y)&&Cn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Cv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!jr(n,s)&&e0(n,e,e.next,s)&&ho(n,s)&&ho(s,n)&&(t.push(n.i,e.i,s.i),fo(e),fo(e.next),e=i=s),e=e.next}while(e!==i);return ur(e)}function Rv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bv(a,o)){let l=n0(a,o);a=ur(a,a.next),l=ur(l,l.next),uo(a,t,e,n,s,r,0),uo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Pv(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Qp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ov(c))}s.sort(Iv);for(let r=0;r<s.length;r++)e=Lv(s[r],e);return e}function Iv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Lv(i,t){let e=Dv(i,t);if(!e)return t;let n=n0(e,i);return ur(n,n.next),ur(e,e.next)}function Dv(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(jr(i,e))return e;do{if(jr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&t0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);ho(e,i)&&(m<u||m===u&&(e.x>a.x||e.x===a.x&&Nv(a,e)))&&(a=e,u=m)}e=e.next}while(e!==o);return a}function Nv(i,t){return Cn(i.prev,i,t.prev)<0&&Cn(t.next,i,i.next)<0}function Uv(i,t,e,n){let s=i;do s.z===0&&(s.z=Lh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fv(s)}function Fv(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Lh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ov(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function t0(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function za(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&t0(i,t,e,n,s,r,a,o)}function Bv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zv(i,t)&&(ho(i,t)&&ho(t,i)&&kv(i,t)&&(Cn(i.prev,i,t.prev)||Cn(i,t.prev,t))||jr(i,t)&&Cn(i.prev,i,i.next)>0&&Cn(t.prev,t,t.next)>0)}function Cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function jr(i,t){return i.x===t.x&&i.y===t.y}function e0(i,t,e,n){let s=Ol(Cn(i,t,e)),r=Ol(Cn(i,t,n)),a=Ol(Cn(e,n,i)),o=Ol(Cn(e,n,t));return!!(s!==r&&a!==o||s===0&&Fl(i,e,t)||r===0&&Fl(i,n,t)||a===0&&Fl(e,i,n)||o===0&&Fl(e,t,n))}function Fl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ol(i){return i>0?1:i<0?-1:0}function zv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&e0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ho(i,t){return Cn(i.prev,i,i.next)<0?Cn(i,t,i.next)>=0&&Cn(i,i.prev,t)>=0:Cn(i,t,i.prev)<0||Cn(i,i.next,t)<0}function kv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function n0(i,t){let e=Dh(i.i,i.x,i.y),n=Dh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ap(i,t,e,n){let s=Dh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Nh=class{static triangulate(t,e,n=2){return Tv(t,e,n)}},Gr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];op(t),lp(n,t);let a=t.length;e.forEach(op);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,lp(n,e[l]);let o=Nh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function op(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function lp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Le=class i extends dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,m=t/o,f=e/l,p=[],h=[],y=[],x=[];for(let g=0;g<u;g++){let w=g*f-a;for(let M=0;M<c;M++){let S=M*m-r;h.push(S,-w,0),y.push(0,0,1),x.push(M/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){let M=w+c*g,S=w+c*(g+1),T=w+1+c*(g+1),d=w+1+c*g;p.push(M,S,d),p.push(S,T,d)}this.setIndex(p),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(y,3)),this.setAttribute("uv",new Ve(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var po=class i extends dn{constructor(t=new Jr([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(r,3)),this.setAttribute("uv",new Ve(a,2));function c(u){let m=s.length/3,f=u.extractPoints(e),p=f.shape,h=f.holes;Gr.isClockWise(p)===!1&&(p=p.reverse());for(let x=0,g=h.length;x<g;x++){let w=h[x];Gr.isClockWise(w)===!0&&(h[x]=w.reverse())}let y=Gr.triangulateShape(p,h);for(let x=0,g=h.length;x<g;x++){let w=h[x];p=p.concat(w)}for(let x=0,g=p.length;x<g;x++){let w=p[x];s.push(w.x,w.y,0),r.push(0,0,1),a.push(w.x,w.y)}for(let x=0,g=y.length;x<g;x++){let w=y[x],M=w[0]+m,S=w[1]+m,T=w[2]+m;n.push(M,S,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Hv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Hv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var mo=class i extends dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],m=new X,f=new X,p=[],h=[],y=[],x=[];for(let g=0;g<=n;g++){let w=[],M=g/n,S=a+M*o,T=t*Math.cos(S),d=Math.sqrt(t*t-T*T),v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let _=0;_<=e;_++){let D=_/e,C=s+D*r;m.x=-d*Math.cos(C),m.y=T,m.z=d*Math.sin(C),h.push(m.x,m.y,m.z),f.copy(m).normalize(),y.push(f.x,f.y,f.z),x.push(D+v,1-M),w.push(c++)}u.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){let M=u[g][w+1],S=u[g][w],T=u[g+1][w],d=u[g+1][w+1];(g!==0||a>0)&&p.push(M,S,d),(g!==n-1||l<Math.PI)&&p.push(S,T,d)}this.setIndex(p),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(y,3)),this.setAttribute("uv",new Ve(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(cp(s))s.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(cp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function si(i){let t={};for(let e=0;e<i.length;e++){let n=mr(i[e]);for(let s in n)t[s]=n[s]}return t}function cp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}var i0={clone:mr,merge:si},Wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wv,this.fragmentShader=Xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=Vv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cc=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dn=class extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xn=class extends Li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=wc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},uc=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hc=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},hr=class extends Li{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Zt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fc=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,o=2*e-n;break;case Ph:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:a=t,l=2*n-e;break;case Ph:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,p=this._weightNext,h=(n-e)/(s-e),y=h*h,x=y*h,g=-f*x+2*f*y-f*h,w=(1+f)*x+(-1.5-2*f)*y+(-.5+f)*h+1,M=(-1-p)*x+(1.5+p)*y+.5*h,S=p*x-p*y;for(let T=0;T!==o;++T)r[T]=g*a[u+T]+w*a[c+T]+M*a[l+T]+S*a[m+T];return r}},dc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),m=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*m+a[l+f]*u;return r}},pc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mc=class extends zs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,m=this.outTangents;if(!u||!m){let h=(n-e)/(s-e),y=1-h;for(let x=0;x!==o;++x)r[x]=a[c+x]*y+a[l+x]*h;return r}let f=o*2,p=t-1;for(let h=0;h!==o;++h){let y=a[c+h],x=a[l+h],g=p*f+h*2,w=m[g],M=m[g+1],S=t*f+h*2,T=u[S],d=u[S+1],v=qv(n,e,w,T,s);r[h]=s0(v,y,M,d,x)}return r}};function s0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Yv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function qv(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=s0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Yv(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Bl(t.settings)&&(n.settings={inTangents:Or(t.settings.inTangents,Array),outTangents:Or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new mc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xa:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case Gl:e=this.InterpolantFactoryMethodSmooth;break;case Eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Gl;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Bl(this.settings)&&(up(this.settings.inTangents,t),up(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Bl(this.settings)&&(hp(this.settings.inTangents,t),hp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ce("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ce("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ce("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Og(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ce("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*n,f=m-n,p=m+n;for(let h=0;h!==n;++h){let y=e[m+h];if(y!==e[f+h]||y!==e[p+h]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[m+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Bl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function up(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function hp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=Jl;var ks=class extends Ti{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Xa;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}};gc.prototype.ValueTypeName="color";var vc=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}};vc.prototype.ValueTypeName="number";var xc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},go=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends Ti{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Xa;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}};yc.prototype.ValueTypeName="vector";var _c=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,m){return c.push(u,m),this},this.removeHandler=function(u){let m=c.indexOf(u);return m!==-1&&c.splice(m,2),this},this.getHandler=function(u){for(let m=0,f=c.length;m<f;m+=2){let p=c[m],h=c[m+1];if(p.global&&(p.lastIndex=0),p.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},r0=new _c,Mc=class{constructor(t){this.manager=t!==void 0?t:r0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},vo=class extends Qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ah=new Re,fp=new X,dp=new X,xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fp.setFromMatrixPosition(t.matrixWorld),e.position.copy(fp),dp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ah,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zl=new X,kl=new Rn,ts=new X,yo=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zl,kl,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,kl,ts.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(zl,kl,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,kl,ts.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new X,pp=new ee,mp=new ee,kn=class extends yo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Os.x,Os.y).multiplyScalar(-t/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-t/Os.z)}getViewSize(t,e){return this.getViewBounds(t,pp,mp),e.subVectors(mp,pp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Uh=class extends xo{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}},ta=class extends Qr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fr=class extends yo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fh=class extends xo{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ni=class extends dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Br=-90,zr=1,na=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(Br,zr,t,e);s.layers=this.layers,this.add(s);let r=new kn(Br,zr,t,e);r.layers=this.layers,this.add(r);let a=new kn(Br,zr,t,e);a.layers=this.layers,this.add(a);let o=new kn(Br,zr,t,e);o.layers=this.layers,this.add(o);let l=new kn(Br,zr,t,e);l.layers=this.layers,this.add(l);let c=new kn(Br,zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),h=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(m,f,p),t.xr.enabled=h,n.texture.needsPMREMUpdate=!0}},bc=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xf="\\[\\]\\.:\\/",Kv=new RegExp("["+xf+"]","g"),yf="[^"+xf+"]",Zv="[^"+xf.replace("\\.","")+"]",$v=/((?:WC+[\/:])*)/.source.replace("WC",yf),Jv=/(WCOD+)?/.source.replace("WCOD",Zv),jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),Qv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),tx=new RegExp("^"+$v+Jv+jv+Qv+"$"),ex=["material","materials","bones","map"],Oh=class{constructor(t,e,n){let s=n||_n.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_n=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kv,"")}static parseTrackName(t){let e=tx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=Oh;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fS=new Float32Array(1);var gp=new Re,_o=class{constructor(t,e,n=0,s=1/0){this.ray=new Bs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ce("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gp),this}intersectObject(t,e=!0,n=[]){return Bh(t,this,n,e),n.sort(vp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Bh(t[s],this,n,e);return n.sort(vp),n}};function vp(i,t){return i.distance-t.distance}function Bh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Bh(r[a],t,e,!0)}}var ia=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Be(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Tf=class Tf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Tf.prototype.isMatrix2=!0;var zh=Tf;var Mo=class extends qi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function _f(i,t,e,n){let s=nx(n);switch(e){case rf:return i*t;case Ic:return i*t/s.components*s.byteLength;case Lc:return i*t/s.components*s.byteLength;case Xs:return i*t*2/s.components*s.byteLength;case Dc:return i*t*2/s.components*s.byteLength;case af:return i*t*3/s.components*s.byteLength;case Zi:return i*t*4/s.components*s.byteLength;case Nc:return i*t*4/s.components*s.byteLength;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:case Bc:return Math.max(i,16)*Math.max(t,8)/4;case Uc:case Oc:return Math.max(i,8)*Math.max(t,8)/2;case zc:case kc:case Hc:case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gc:case Po:case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case eu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case iu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case su:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ru:case au:case ou:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lu:case cu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Io:case uu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nx(i){switch(i){case ii:case tf:return{byteLength:1,components:1};case oa:case ef:case Ai:return{byteLength:2,components:1};case Rc:case Pc:return{byteLength:2,components:4};case Ki:case Cc:case Fi:return{byteLength:4,components:1};case nf:case sf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function E0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sx(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,m=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){let u=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,u);else{m.sort((p,h)=>p.start-h.start);let f=0;for(let p=1;p<m.length;p++){let h=m[f],y=m[p];y.start<=h.start+h.count+1?h.count=Math.max(h.count,y.start+y.count-h.start):(++f,m[f]=y)}m.length=f+1;for(let p=0,h=m.length;p<h;p++){let y=m[p];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ax=`#ifdef USE_ALPHAHASH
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
#endif`,ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hx=`#ifdef USE_AOMAP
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
#endif`,fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dx=`#ifdef USE_BATCHING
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
#endif`,px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xx=`#ifdef USE_IRIDESCENCE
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
#endif`,yx=`#ifdef USE_BUMPMAP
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
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cx=`#define PI 3.141592653589793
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
} // validated`,Rx=`vec3 transformedNormal = objectNormal;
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
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xx=`#ifdef USE_GRADIENTMAP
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
}`,Yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$x=`#ifdef USE_ENVMAP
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ey=`PhysicalMaterial material;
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
#endif`,ny=`uniform sampler2D dfgLUT;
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
}`,iy=`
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
#endif`,sy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ry=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ay=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,py=`#if defined( USE_POINTS_UV )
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
#endif`,my=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xy=`#if defined( USE_MORPHCOLORS )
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
#endif`,yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_y=`#ifdef USE_MORPHTARGETS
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
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ey=`#ifdef USE_NORMALMAP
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
#endif`,Cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ry=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Py=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ny=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vy=`float getShadowMask() {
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
}`,Wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,Yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,Ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r1=`uniform sampler2D t2D;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform float backgroundBlurriness;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`#include <common>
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
}`,h1=`#if DEPTH_PACKING == 3200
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
}`,f1=`#define DISTANCE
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
}`,d1=`#define DISTANCE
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`uniform float scale;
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
}`,v1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,y1=`uniform vec3 diffuse;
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
}`,_1=`#define LAMBERT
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
}`,M1=`#define LAMBERT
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
}`,b1=`#define MATCAP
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
}`,S1=`#define MATCAP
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
}`,w1=`#define NORMAL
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
}`,T1=`#define NORMAL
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
}`,A1=`#define PHONG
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
}`,E1=`#define PHONG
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
}`,C1=`#define STANDARD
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
}`,R1=`#define STANDARD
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
}`,P1=`#define TOON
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
}`,I1=`#define TOON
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
}`,L1=`uniform float size;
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
}`,D1=`uniform vec3 diffuse;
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
}`,N1=`#include <common>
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
}`,U1=`uniform vec3 color;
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
}`,F1=`uniform float rotation;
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
}`,O1=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:rx,alphahash_pars_fragment:ax,alphamap_fragment:ox,alphamap_pars_fragment:lx,alphatest_fragment:cx,alphatest_pars_fragment:ux,aomap_fragment:hx,aomap_pars_fragment:fx,batching_pars_vertex:dx,batching_vertex:px,begin_vertex:mx,beginnormal_vertex:gx,bsdfs:vx,iridescence_fragment:xx,bumpmap_pars_fragment:yx,clipping_planes_fragment:_x,clipping_planes_pars_fragment:Mx,clipping_planes_pars_vertex:bx,clipping_planes_vertex:Sx,color_fragment:wx,color_pars_fragment:Tx,color_pars_vertex:Ax,color_vertex:Ex,common:Cx,defaultnormal_vertex:Rx,displacementmap_pars_vertex:Px,displacementmap_vertex:Ix,emissivemap_fragment:Lx,emissivemap_pars_fragment:Dx,colorspace_fragment:Nx,colorspace_pars_fragment:Ux,envmap_fragment:Fx,envmap_common_pars_fragment:Ox,envmap_pars_fragment:Bx,envmap_pars_vertex:zx,envmap_physical_pars_fragment:$x,envmap_vertex:kx,fog_vertex:Gx,fog_pars_vertex:Hx,fog_fragment:Vx,fog_pars_fragment:Wx,gradientmap_pars_fragment:Xx,lightmap_pars_fragment:Yx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Kx,lights_pars_begin:Zx,lights_toon_fragment:Jx,lights_toon_pars_fragment:jx,lights_phong_fragment:Qx,lights_phong_pars_fragment:ty,lights_physical_fragment:ey,lights_physical_pars_fragment:ny,lights_fragment_begin:iy,lights_fragment_maps:sy,lights_fragment_end:ry,lightprobes_pars_fragment:ay,logdepthbuf_fragment:oy,logdepthbuf_pars_fragment:ly,logdepthbuf_pars_vertex:cy,logdepthbuf_vertex:uy,map_fragment:hy,map_pars_fragment:fy,map_particle_fragment:dy,map_particle_pars_fragment:py,metalnessmap_fragment:my,metalnessmap_pars_fragment:gy,morphinstance_vertex:vy,morphcolor_vertex:xy,morphnormal_vertex:yy,morphtarget_pars_vertex:_y,morphtarget_vertex:My,normal_fragment_begin:by,normal_fragment_maps:Sy,normal_pars_fragment:wy,normal_pars_vertex:Ty,normal_vertex:Ay,normalmap_pars_fragment:Ey,clearcoat_normal_fragment_begin:Cy,clearcoat_normal_fragment_maps:Ry,clearcoat_pars_fragment:Py,iridescence_pars_fragment:Iy,opaque_fragment:Ly,packing:Dy,premultiplied_alpha_fragment:Ny,project_vertex:Uy,dithering_fragment:Fy,dithering_pars_fragment:Oy,roughnessmap_fragment:By,roughnessmap_pars_fragment:zy,shadowmap_pars_fragment:ky,shadowmap_pars_vertex:Gy,shadowmap_vertex:Hy,shadowmask_pars_fragment:Vy,skinbase_vertex:Wy,skinning_pars_vertex:Xy,skinning_vertex:Yy,skinnormal_vertex:qy,specularmap_fragment:Ky,specularmap_pars_fragment:Zy,tonemapping_fragment:$y,tonemapping_pars_fragment:Jy,transmission_fragment:jy,transmission_pars_fragment:Qy,uv_pars_fragment:t1,uv_pars_vertex:e1,uv_vertex:n1,worldpos_vertex:i1,background_vert:s1,background_frag:r1,backgroundCube_vert:a1,backgroundCube_frag:o1,cube_vert:l1,cube_frag:c1,depth_vert:u1,depth_frag:h1,distance_vert:f1,distance_frag:d1,equirect_vert:p1,equirect_frag:m1,linedashed_vert:g1,linedashed_frag:v1,meshbasic_vert:x1,meshbasic_frag:y1,meshlambert_vert:_1,meshlambert_frag:M1,meshmatcap_vert:b1,meshmatcap_frag:S1,meshnormal_vert:w1,meshnormal_frag:T1,meshphong_vert:A1,meshphong_frag:E1,meshphysical_vert:C1,meshphysical_frag:R1,meshtoon_vert:P1,meshtoon_frag:I1,points_vert:L1,points_frag:D1,shadow_vert:N1,shadow_frag:U1,sprite_vert:F1,sprite_frag:O1},de={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},ss={basic:{uniforms:si([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:si([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:si([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:si([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:si([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:si([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:si([de.points,de.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:si([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:si([de.common,de.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:si([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:si([de.sprite,de.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:si([de.common,de.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:si([de.lights,de.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};ss.physical={uniforms:si([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var fu={r:0,b:0,g:0},B1=new Re,C0=new Ie;C0.set(-1,0,0,0,1,0,0,0,1);function z1(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,u=null,m=0,f=null;function p(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let S=w.backgroundBlurriness>0;M=t.get(M,S)}return M}function h(w){let M=!1,S=p(w);S===null?x(a,o):S&&S.isColor&&(x(S,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,M){let S=p(M);S&&S.isCubeTexture?(c===void 0&&(c=new he(new ze(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:mr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,d,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(C0),c.material.toneMapped=qe.getTransfer(S.colorSpace)!==an,(u!==S||m!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,m=S.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new he(new Le(2,2),new Ae({name:"BackgroundMaterial",uniforms:mr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=qe.getTransfer(S.colorSpace)!==an,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||m!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,m=S.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function x(w,M){w.getRGB(fu,vf(i)),e.buffers.color.setClear(fu.r,fu.g,fu.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,x(a,o)},render:h,addToRenderList:y,dispose:g}}function k1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(U,I,k,P,B){let V=!1,K=m(U,P,k,I);r!==K&&(r=K,c(r.object)),V=p(U,P,k,B),V&&h(U,P,k,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(U,I,k,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function m(U,I,k,P){let B=P.wireframe===!0,V=n[I.id];V===void 0&&(V={},n[I.id]=V);let K=U.isInstancedMesh===!0?U.id:0,xt=V[K];xt===void 0&&(xt={},V[K]=xt);let et=xt[k.id];et===void 0&&(et={},xt[k.id]=et);let F=et[B];return F===void 0&&(F=f(l()),et[B]=F),F}function f(U){let I=[],k=[],P=[];for(let B=0;B<e;B++)I[B]=0,k[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:P,object:U,attributes:{},index:null}}function p(U,I,k,P){let B=r.attributes,V=I.attributes,K=0,xt=k.getAttributes();for(let et in xt)if(xt[et].location>=0){let L=B[et],wt=V[et];if(wt===void 0&&(et==="instanceMatrix"&&U.instanceMatrix&&(wt=U.instanceMatrix),et==="instanceColor"&&U.instanceColor&&(wt=U.instanceColor)),L===void 0||L.attribute!==wt||wt&&L.data!==wt.data)return!0;K++}return r.attributesNum!==K||r.index!==P}function h(U,I,k,P){let B={},V=I.attributes,K=0,xt=k.getAttributes();for(let et in xt)if(xt[et].location>=0){let L=V[et];L===void 0&&(et==="instanceMatrix"&&U.instanceMatrix&&(L=U.instanceMatrix),et==="instanceColor"&&U.instanceColor&&(L=U.instanceColor));let wt={};wt.attribute=L,L&&L.data&&(wt.data=L.data),B[et]=wt,K++}r.attributes=B,r.attributesNum=K,r.index=P}function y(){let U=r.newAttributes;for(let I=0,k=U.length;I<k;I++)U[I]=0}function x(U){g(U,0)}function g(U,I){let k=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;k[U]=1,P[U]===0&&(i.enableVertexAttribArray(U),P[U]=1),B[U]!==I&&(i.vertexAttribDivisor(U,I),B[U]=I)}function w(){let U=r.newAttributes,I=r.enabledAttributes;for(let k=0,P=I.length;k<P;k++)I[k]!==U[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function M(U,I,k,P,B,V,K){K===!0?i.vertexAttribIPointer(U,I,k,B,V):i.vertexAttribPointer(U,I,k,P,B,V)}function S(U,I,k,P){y();let B=P.attributes,V=k.getAttributes(),K=I.defaultAttributeValues;for(let xt in V){let et=V[xt];if(et.location>=0){let F=B[xt];if(F===void 0&&(xt==="instanceMatrix"&&U.instanceMatrix&&(F=U.instanceMatrix),xt==="instanceColor"&&U.instanceColor&&(F=U.instanceColor)),F!==void 0){let L=F.normalized,wt=F.itemSize,lt=t.get(F);if(lt===void 0)continue;let rt=lt.buffer,at=lt.type,ot=lt.bytesPerElement,Pt=at===i.INT||at===i.UNSIGNED_INT||F.gpuType===Cc;if(F.isInterleavedBufferAttribute){let J=F.data,Wt=J.isInterleavedBuffer===!0?J.stride:J.itemSize,re=F.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let Gt=0;Gt<et.locationSize;Gt++)g(et.location+Gt,J.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Gt=0;Gt<et.locationSize;Gt++)x(et.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Gt=0;Gt<et.locationSize;Gt++)M(et.location+Gt,wt/et.locationSize,at,L,Wt*ot,(re+wt/et.locationSize*Gt)*ot,Pt)}else{if(F.isInstancedBufferAttribute){for(let J=0;J<et.locationSize;J++)g(et.location+J,F.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let J=0;J<et.locationSize;J++)x(et.location+J);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let J=0;J<et.locationSize;J++)M(et.location+J,wt/et.locationSize,at,L,wt*ot,wt/et.locationSize*J*ot,Pt)}}else if(K!==void 0){let L=K[xt];if(L!==void 0)switch(L.length){case 2:i.vertexAttrib2fv(et.location,L);break;case 3:i.vertexAttrib3fv(et.location,L);break;case 4:i.vertexAttrib4fv(et.location,L);break;default:i.vertexAttrib1fv(et.location,L)}}}}w()}function T(){D();for(let U in n){let I=n[U];for(let k in I){let P=I[k];for(let B in P){let V=P[B];for(let K in V)u(V[K].object),delete V[K];delete P[B]}}delete n[U]}}function d(U){if(n[U.id]===void 0)return;let I=n[U.id];for(let k in I){let P=I[k];for(let B in P){let V=P[B];for(let K in V)u(V[K].object),delete V[K];delete P[B]}}delete n[U.id]}function v(U){for(let I in n){let k=n[I];for(let P in k){let B=k[P];if(B[U.id]===void 0)continue;let V=B[U.id];for(let K in V)u(V[K].object),delete V[K];delete B[U.id]}}}function _(U){for(let I in n){let k=n[I],P=U.isInstancedMesh===!0?U.id:0,B=k[P];if(B!==void 0){for(let V in B){let K=B[V];for(let xt in K)u(K[xt].object),delete K[xt];delete B[V]}delete k[P],Object.keys(k).length===0&&delete n[I]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:d,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:x,disableUnusedAttributes:w}}function G1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function H1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Zi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ii&&v!==Fi&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ee("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),d=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:h,maxTextureSize:y,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:S,maxSamples:T,samples:d}}function V1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Mi,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let p=m.length!==0||f||n!==0||s;return s=f,n=m.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=u(m,f,0)},this.setState=function(m,f,p){let h=m.clippingPlanes,y=m.clipIntersection,x=m.clipShadows,g=i.get(m);if(!s||h===null||h.length===0||r&&!x)r?u(null):c();else{let w=r?0:n,M=w*4,S=g.clippingState||null;l.value=S,S=u(h,f,M,p);for(let T=0;T!==M;++T)S[T]=e[T];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(m,f,p,h){let y=m!==null?m.length:0,x=null;if(y!==0){if(x=l.value,h!==!0||x===null){let g=p+y*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(x===null||x.length<g)&&(x=new Float32Array(g));for(let M=0,S=p;M!==y;++M,S+=4)a.copy(m[M]).applyMatrix4(w,o),a.normal.toArray(x,S),x[S+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var No=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new eo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:ys});r.uniforms.tEquirect.value=e;let a=new he(s,r),o=e.minFilter;return e.minFilter===_s&&(e.minFilter=Ln),new na(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},a0=256,W1=3,X1=20,R0=256,P0=16,Y1=3,q1=new X,K1=new Zt,pu=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new na(1,10,null),this._boxMesh=new he(new ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=q1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,h=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(K1));let x=new na(n,s,u);return x.position.copy(o),x.update(l,t),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=h,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=c0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(a0,df(t))}_fromTexture(t,e){t.mapping===dr||t.mapping===aa?this._setSize(t.image.length===0?a0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=o0(t,!1,!1),n=Math.log2(t)-W1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=o0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===dr||t.mapping===aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=c0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=l0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Z1(),this._integrationMaterial=$1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/P0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Y1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(R0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=J1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function o0(i,t,e){return new No(i,{minFilter:_s,generateMipmaps:t,type:Ai,colorSpace:Ya,depthBuffer:e})}function Uo(i,t,e){return new Ae({name:i,uniforms:t,vertexShader:ke.cube_vert,fragmentShader:e,side:$n,blending:ys,depthTest:!1,depthWrite:!1})}function Z1(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${R0}u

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
	`)}function $1(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:P0}},`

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
	`)}function J1(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${X1}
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
	`)}function l0(){return Uo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function c0(){return Uo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function j1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Tc||p===Ac)if(t.has(f)){let h=t.get(f).texture;return o(h,f.mapping)}else{let h=f.image;if(h&&h.height>0){let y=new No(h.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,h=p===Tc||p===Ac,y=p===dr||p===aa;if(h||y){let x=e.get(f),g=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new pu(i)),x=h?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let w=f.image;return h&&w&&w.height>0||y&&w&&l(w)?(n===null&&(n=new pu(i)),x=h?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",u),x.texture):null}}}return f}function o(f,p){return p===Tc?f.mapping=dr:p===Ac&&(f.mapping=aa),f}function l(f){let p=0,h=6;for(let y=0;y<h;y++)f[y]!==void 0&&p++;return p===h}function c(f){let p=f.target;p.removeEventListener("dispose",c);let h=t.get(p);h!==void 0&&(t.delete(p),h.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let h=e.get(p);h!==void 0&&(e.delete(p),h.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Q1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ka("WebGLRenderer: "+n+" extension not supported."),s}}}function t_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(h=>delete s[h]);function o(h){l(h.target)}function l(h){h.index!==null&&t.remove(h.index);for(let x in h.attributes)t.remove(h.attributes[x]);h.removeEventListener("dispose",o),delete s[h.id],a.unregister(h);let y=r.get(h);y&&(t.remove(y),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function c(h,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(h){let y=h.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function m(h){let y=h.index,x=h.attributes.position,g=0;if(x===void 0)return;let w=y!==null?y.array.length:x.array.length/3-1,M=x.count>=65535?Qa:ja,S=new M(Math.ceil(w/3)*6,1),T=S.array;if(y!==null){let v=y.array;g=y.version;for(let _=0,D=0;_<w;_+=3){let C=v[_+0],U=v[_+1],I=v[_+2];T[D++]=C,T[D++]=U,T[D++]=U,T[D++]=I,T[D++]=I,T[D++]=C}}else{g=x.version;for(let v=0,_=0;v<w;v+=3){let D=v+0,C=v+1,U=v+2;T[_++]=D,T[_++]=C,T[_++]=C,T[_++]=U,T[_++]=U,T[_++]=D}}S.version=g;let d=r.get(h);d&&t.remove(d),r.set(h,S)}function f(h){let y=r.get(h);if(y){let x=h.index;x!==null&&y.version<x.version&&m(h)}else m(h);return r.get(h)}function p(){for(let h in s){let y=s[h].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function e_(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,f){i.drawElements(n,f,r,m*a),e.update(f,n,1)}function c(m,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,m*a,p),e.update(f,n,p))}function u(m,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,p);let y=0;for(let x=0;x<p;x++)y+=f[x];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function n_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ce("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function i_(i,t,e){let n=new WeakMap,s=new en;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==m){let D=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,h=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],M=0;p===!0&&(M=1),h===!0&&(M=2),y===!0&&(M=3);let S=o.attributes.position.count*M,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let d=new Float32Array(S*T*4*m),v=new $a(d,S,T,m);v.type=Fi,v.needsUpdate=!0;let _=M*4;for(let C=0;C<m;C++){let U=x[C],I=g[C],k=w[C],P=S*T*4*C;for(let B=0;B<U.count;B++){let V=B*_;p===!0&&(s.fromBufferAttribute(U,B),d[P+V+0]=s.x,d[P+V+1]=s.y,d[P+V+2]=s.z,d[P+V+3]=0),h===!0&&(s.fromBufferAttribute(I,B),d[P+V+4]=s.x,d[P+V+5]=s.y,d[P+V+6]=s.z,d[P+V+7]=0),y===!0&&(s.fromBufferAttribute(k,B),d[P+V+8]=s.x,d[P+V+9]=s.y,d[P+V+10]=s.z,d[P+V+11]=k.itemSize===4?s.w:1)}}f={count:m,texture:v,size:new ee(S,T)},n.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let h=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",h),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function s_(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,m=c.geometry,f=t.get(c,m);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var r_={[qh]:"LINEAR_TONE_MAPPING",[Kh]:"REINHARD_TONE_MAPPING",[Zh]:"CINEON_TONE_MAPPING",[wo]:"ACES_FILMIC_TONE_MAPPING",[Jh]:"AGX_TONE_MAPPING",[jh]:"NEUTRAL_TONE_MAPPING",[$h]:"CUSTOM_TONE_MAPPING"};function a_(i,t,e,n,s,r){let a=new Zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new dn;u.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let m=new cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new he(u,m),p=new fr(-1,1,1,-1,0,1),h=null,y=null,x=!1,g,w=null,M=[],S=!1;this.setSize=function(T,d){a.setSize(T,d),o!==null&&o.setSize(T,d),l!==null&&l.setSize(T,d);for(let v=0;v<M.length;v++){let _=M[v];_.setSize&&_.setSize(T,d)}},this.setEffects=function(T){M=T,S=M.length>0&&M[0].isRenderPass===!0;let d=a.width,v=a.height;M.length>0&&o===null&&(o=new Zn(d,v,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(d,v,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&M.some(D=>D.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new xs(d,v),r===!0&&(c.format=Ms,c.type=pr)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let D=0;D<M.length;D++){let C=M[D];C.setSize&&C.setSize(d,v),_&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,d){if(x||T.toneMapping===Ui&&M.length===0)return!1;if(w=d,d!==null){let v=d.width,_=d.height;(a.width!==v||a.height!==_)&&this.setSize(v,_)}return S===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Ui,!0},this.hasRenderPass=function(){return S},this.end=function(T,d){T.toneMapping=g,x=!0;let v=a,_=o;for(let D=0;D<M.length;D++){let C=M[D];C.enabled!==!1&&(C.render(T,_,v,d),C.needsSwap!==!1&&(v=_,_=_===o?l:o))}if(h!==T.outputColorSpace||y!==T.toneMapping){h=T.outputColorSpace,y=T.toneMapping,m.defines={},qe.getTransfer(h)===an&&(m.defines.SRGB_TRANSFER="");let D=r_[y];D&&(m.defines[D]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(w),T.render(f,p),w=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),m.dispose()}}var I0=new Kn,L0=new xs(1,1),D0=new no(1),N0=new $a,U0=new tc,F0=new eo,u0=[],h0=[],f0=new Float32Array(16),d0=new Float32Array(9),p0=new Float32Array(4);function ua(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=u0[s];if(r===void 0&&(r=new Float32Array(s),u0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gu(i,t){let e=h0[t];e===void 0&&(e=new Int32Array(t),h0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function o_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2fv(this.addr,t),Vn(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Hn(e,t))return;i.uniform3fv(this.addr,t),Vn(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4fv(this.addr,t),Vn(e,t)}}function h_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Vn(e,t)}else{if(Hn(e,n))return;p0.set(n),i.uniformMatrix2fv(this.addr,!1,p0),Vn(e,n)}}function f_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Vn(e,t)}else{if(Hn(e,n))return;d0.set(n),i.uniformMatrix3fv(this.addr,!1,d0),Vn(e,n)}}function d_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Vn(e,t)}else{if(Hn(e,n))return;f0.set(n),i.uniformMatrix4fv(this.addr,!1,f0),Vn(e,n)}}function p_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2iv(this.addr,t),Vn(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;i.uniform3iv(this.addr,t),Vn(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4iv(this.addr,t),Vn(e,t)}}function x_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2uiv(this.addr,t),Vn(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;i.uniform3uiv(this.addr,t),Vn(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4uiv(this.addr,t),Vn(e,t)}}function vu(i){return i.version===0&&(i.compareFunction=cf,i.needsUpdate=!0),i}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vu(L0):r=I0,e.setTexture2D(t||r,s)}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||U0,s)}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vu(D0):r=F0,e.setTextureCube(t||r,s)}function T_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||N0,s)}function A_(i){switch(i){case 5126:return o_;case 35664:return l_;case 35665:return c_;case 35666:return u_;case 35674:return h_;case 35675:return f_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return v_;case 5125:return x_;case 36294:return y_;case 36295:return __;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}function E_(i,t){i.uniform1fv(this.addr,t)}function C_(i,t){let e=ua(t,this.size,2);i.uniform2fv(this.addr,e)}function R_(i,t){let e=ua(t,this.size,3);i.uniform3fv(this.addr,e)}function P_(i,t){let e=ua(t,this.size,4);i.uniform4fv(this.addr,e)}function I_(i,t){let e=ua(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function L_(i,t){let e=ua(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function D_(i,t){let e=ua(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N_(i,t){i.uniform1iv(this.addr,t)}function U_(i,t){i.uniform2iv(this.addr,t)}function F_(i,t){i.uniform3iv(this.addr,t)}function O_(i,t){i.uniform4iv(this.addr,t)}function B_(i,t){i.uniform1uiv(this.addr,t)}function z_(i,t){i.uniform2uiv(this.addr,t)}function k_(i,t){i.uniform3uiv(this.addr,t)}function G_(i,t){i.uniform4uiv(this.addr,t)}function H_(i,t,e){let n=this.cache,s=t.length,r=gu(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vu(L0):a=I0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function V_(i,t,e){let n=this.cache,s=t.length,r=gu(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||U0,r[a])}function W_(i,t,e){let n=this.cache,s=t.length,r=gu(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vu(D0):a=F0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function X_(i,t,e){let n=this.cache,s=t.length,r=gu(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||N0,r[a])}function Y_(i){switch(i){case 5126:return E_;case 35664:return C_;case 35665:return R_;case 35666:return P_;case 35674:return I_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return N_;case 35667:case 35671:return U_;case 35668:case 35672:return F_;case 35669:case 35673:return O_;case 5125:return B_;case 36294:return z_;case 36295:return k_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}var Cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A_(e.type)}},Rf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}},Pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Af=/(\w+)(\])?(\[|\.)?/g;function m0(i,t){i.seq.push(t),i.map[t.id]=t}function q_(i,t,e){let n=i.name,s=n.length;for(Af.lastIndex=0;;){let r=Af.exec(n),a=Af.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){m0(e,c===void 0?new Cf(o,i,t):new Rf(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new Pf(o),m0(e,m)),e=m}}}var ca=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);q_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function g0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var K_=37297,Z_=0;function $_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var v0=new Ie;function J_(i){qe._getMatrix(v0,qe.workingColorSpace,i);let t=`mat3( ${v0.elements.map(e=>e.toFixed(4))} )`;switch(qe.getTransfer(i)){case qa:return[t,"LinearTransferOETF"];case an:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function x0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$_(i.getShaderSource(t),o)}else return r}function j_(i,t){let e=J_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Q_={[qh]:"Linear",[Kh]:"Reinhard",[Zh]:"Cineon",[wo]:"ACESFilmic",[Jh]:"AgX",[jh]:"Neutral",[$h]:"Custom"};function tM(i,t){let e=Q_[t];return e===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var du=new X;function eM(){qe.getLuminanceCoefficients(du);let i=du.x.toFixed(4),t=du.y.toFixed(4),e=du.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function iM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Do(i){return i!==""}function y0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rM=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(i){return i.replace(rM,aM)}function aM(i,t){let e=ke[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return If(e)}var oM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function M0(i){return i.replace(oM,lM)}function lM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function b0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var cM={[bo]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function uM(i){return cM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hM={[aa]:"ENVMAP_MODE_REFRACTION"};function fM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dM={[wc]:"ENVMAP_BLENDING_MULTIPLY",[Fp]:"ENVMAP_BLENDING_MIX",[Op]:"ENVMAP_BLENDING_ADD"};function pM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dM[i.combine]||"ENVMAP_BLENDING_NONE"}function mM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=uM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=fM(e),m=pM(e),f=nM(e),p=iM(r),h=s.createProgram(),y,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Do).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Do).join(`
`),x.length>0&&(x+=`
`)):(y=[b0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),x=[b0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?ke.tonemapping_pars_fragment:"",e.toneMapping!==Ui?tM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,j_("linearToOutputTexel",e.outputColorSpace),eM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Do).join(`
`)),a=If(a),a=y0(a,e),a=_0(a,e),o=If(o),o=y0(o,e),o=_0(o,e),a=M0(a),o=M0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let w=g+y+a,M=g+x+o,S=g0(s,s.VERTEX_SHADER,w),T=g0(s,s.FRAGMENT_SHADER,M);s.attachShader(h,S),s.attachShader(h,T),e.index0AttributeName!==void 0?s.bindAttribLocation(h,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(h,0,"position"),s.linkProgram(h);function d(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(h)||"",I=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(T)||"",P=U.trim(),B=I.trim(),V=k.trim(),K=!0,xt=!0;if(s.getProgramParameter(h,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,h,S,T);else{let et=x0(s,S,"vertex"),F=x0(s,T,"fragment");Ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(h,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+et+`
`+F)}else P!==""?Ee("WebGLProgram: Program Info Log:",P):(B===""||V==="")&&(xt=!1);xt&&(C.diagnostics={runnable:K,programLog:P,vertexShader:{log:B,prefix:y},fragmentShader:{log:V,prefix:x}})}s.deleteShader(S),s.deleteShader(T),v=new ca(s,h),_=sM(s,h)}let v;this.getUniforms=function(){return v===void 0&&d(this),v};let _;this.getAttributes=function(){return _===void 0&&d(this),_};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(h,K_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(h),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z_++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=S,this.fragmentShader=T,this}var gM=0,Lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Df(t),e.set(t,n)),n}},Df=class{constructor(t){this.id=gM++,this.code=t,this.usedTimes=0}};function vM(i){return i===Xs||i===Po||i===Io}function xM(i,t,e,n,s,r){let a=new qr,o=new Lf,l=new Set,c=[],u=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function h(v,_,D,C,U,I){let k=C.fog,P=U.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,K=t.get(v.envMap||B,V),xt=f[v.type],et=n.precision;v.precision!==null&&(et=n.getMaxPrecision(v.precision),et!==v.precision&&Ee("WebGLProgram.getParameters:",v.precision,"not supported, using",et,"instead."));let F=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,L=F!==void 0?F.length:0,wt=0;P.morphAttributes.position!==void 0&&(wt=1),P.morphAttributes.normal!==void 0&&(wt=2),P.morphAttributes.color!==void 0&&(wt=3);let lt,rt,at,ot;if(xt){let mt=ss[xt];lt=mt.vertexShader,rt=mt.fragmentShader}else{lt=v.vertexShader,rt=v.fragmentShader;let mt=o.getVertexShaderStage(v),tt=o.getFragmentShaderStage(v);o.update(v,mt,tt),at=mt.id,ot=tt.id}let Pt=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),Wt=U.isInstancedMesh===!0,re=U.isBatchedMesh===!0,Gt=!!v.map,Ot=!!v.matcap,Ht=!!K,Dt=Ht&&K.isPMREMTexture===!0,jt=!!v.aoMap,ue=!!v.lightMap,ae=!!v.bumpMap&&v.wireframe===!1,Xt=!!v.normalMap,te=!!v.displacementMap,ne=!!v.emissiveMap,xe=!!v.metalnessMap,pe=!!v.roughnessMap,be=v.anisotropy>0,Z=v.clearcoat>0,_e=v.diffuseRoughness>0,me=v.dispersion>0,oe=v.retroreflectivity>0,zt=v.iridescence>0,It=v.sheen>0,Yt=v.transmission>0,Jt=be&&!!v.anisotropyMap,N=Z&&!!v.clearcoatMap,b=Z&&!!v.clearcoatNormalMap,G=Z&&!!v.clearcoatRoughnessMap,ut=_e&&!!v.diffuseRoughnessMap,Q=zt&&!!v.iridescenceMap,Rt=zt&&!!v.iridescenceThicknessMap,Bt=It&&!!v.sheenColorMap,_t=It&&!!v.sheenRoughnessMap,Ct=!!v.specularMap,Vt=!!v.specularColorMap,Y=!!v.specularIntensityMap,Lt=Yt&&!!v.transmissionMap,H=Yt&&!!v.thicknessMap,R=!!v.gradientMap,O=!!v.alphaMap,W=v.alphaTest>0,pt=!!v.alphaHash,$=!!v.extensions,it=Ui;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(it=i.toneMapping);let gt=Dt?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Nt={shaderID:xt,shaderType:v.type,shaderName:v.name,vertexShader:lt,fragmentShader:rt,defines:v.defines,customVertexShaderID:at,customFragmentShaderID:ot,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:et,batching:re,batchingColor:re&&U._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&U.instanceColor!==null,instancingMorph:Wt&&U.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Gt,matcap:Ot,envMap:Ht,envMapMode:Ht&&K.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?gt.length-1:null,envMapSize:Dt?gt[0].width:null,aoMap:jt,lightMap:ue,bumpMap:ae,normalMap:Xt,displacementMap:te,emissiveMap:ne,normalMapObjectSpace:Xt&&v.normalMapType===kp,normalMapTangentSpace:Xt&&v.normalMapType===la,packedNormalMap:Xt&&v.normalMapType===la&&vM(v.normalMap.format),metalnessMap:xe,roughnessMap:pe,anisotropy:be,anisotropyMap:Jt,clearcoat:Z,clearcoatMap:N,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:_e,diffuseRoughnessMap:ut,dispersion:me,retroreflection:oe,iridescence:zt,iridescenceMap:Q,iridescenceThicknessMap:Rt,sheen:It,sheenColorMap:Bt,sheenRoughnessMap:_t,specularMap:Ct,specularColorMap:Vt,specularIntensityMap:Y,transmission:Yt,transmissionMap:Lt,thicknessMap:H,gradientMap:R,opaque:v.transparent===!1&&v.blending===ra&&v.alphaToCoverage===!1,alphaMap:O,alphaTest:W,alphaHash:pt,combine:v.combine,mapUv:Gt&&p(v.map.channel),aoMapUv:jt&&p(v.aoMap.channel),lightMapUv:ue&&p(v.lightMap.channel),bumpMapUv:ae&&p(v.bumpMap.channel),normalMapUv:Xt&&p(v.normalMap.channel),displacementMapUv:te&&p(v.displacementMap.channel),emissiveMapUv:ne&&p(v.emissiveMap.channel),metalnessMapUv:xe&&p(v.metalnessMap.channel),roughnessMapUv:pe&&p(v.roughnessMap.channel),anisotropyMapUv:Jt&&p(v.anisotropyMap.channel),clearcoatMapUv:N&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:_t&&p(v.sheenRoughnessMap.channel),specularMapUv:Ct&&p(v.specularMap.channel),specularColorMapUv:Vt&&p(v.specularColorMap.channel),specularIntensityMapUv:Y&&p(v.specularIntensityMap.channel),transmissionMapUv:Lt&&p(v.transmissionMap.channel),thicknessMapUv:H&&p(v.thicknessMap.channel),alphaMapUv:O&&p(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Xt||be),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(Gt||O),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&Xt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:J,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:wt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:I.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Gt&&v.map.isVideoTexture===!0&&qe.getTransfer(v.map.colorSpace)===an,decodeVideoTextureEmissive:ne&&v.emissiveMap.isVideoTexture===!0&&qe.getTransfer(v.emissiveMap.colorSpace)===an,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ye,flipSided:v.side===$n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($&&v.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function y(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)_.push(D),_.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(x(_,v),g(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function x(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function g(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function w(v){let _=f[v.type],D;if(_){let C=ss[_];D=i0.clone(C.uniforms)}else D=v.uniforms;return D}function M(v,_){let D=u.get(_);return D!==void 0?++D.usedTimes:(D=new mM(i,_,v,s),c.push(D),u.set(_,D)),D}function S(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function d(){o.dispose()}return{getParameters:h,getProgramCacheKey:y,getUniforms:w,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:d}}function yM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _M(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function S0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function w0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,h,y,x,g){let w=i[t];return w===void 0?(w={id:f.id,object:f,geometry:p,material:h,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:x,group:g},i[t]=w):(w.id=f.id,w.object=f,w.geometry=p,w.material=h,w.materialVariant=a(f),w.groupOrder=y,w.renderOrder=f.renderOrder,w.z=x,w.group=g),t++,w}function l(f,p,h,y,x,g,w){w.reversedDepth===!0&&(x=-x);let M=o(f,p,h,y,x,g);h.transmission>0?n.push(M):h.transparent===!0?s.push(M):e.push(M)}function c(f,p,h,y,x,g){let w=o(f,p,h,y,x,g);h.transmission>0?n.unshift(w):h.transparent===!0?s.unshift(w):e.unshift(w)}function u(f,p){e.length>1&&e.sort(f||_M),n.length>1&&n.sort(p||S0),s.length>1&&s.sort(p||S0)}function m(){for(let f=t,p=i.length;f<p;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:u}}function MM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new w0,i.set(n,[a])):s>=r.length?(a=new w0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function bM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Zt};break;case"SpotLight":e={position:new X,direction:new X,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function SM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wM=0;function TM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function AM(i){let t=new bM,e=SM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new Re,a=new Re;function o(c){let u=0,m=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let p=0,h=0,y=0,x=0,g=0,w=0,M=0,S=0,T=0,d=0,v=0,_=0,D=0,C=0;c.sort(TM);for(let I=0,k=c.length;I<k;I++){let P=c[I],B=P.color,V=P.intensity,K=P.distance,xt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Xs?xt=P.shadow.map.texture:xt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=B.r*V,m+=B.g*V,f+=B.b*V;else if(P.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(P.sh.coefficients[et],V);C++}else if(P.isSunLight){let et=t.get(P);if(et.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let F=P.shadow,L=e.get(P);L.shadowIntensity=F.intensity,L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[h]=L,n.sunShadowMap[h]=xt;let wt=F.getViewportCount();for(let lt=0;lt<wt;lt++)n.sunShadowMatrix[y+lt]=F.getMatrix(lt),n.sunShadowCascade[y+lt]=F._cascadeData[lt];y+=wt,h++}n.sun[p]=et,p++}else if(P.isDirectionalLight){let et=t.get(P);if(et.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let F=P.shadow,L=e.get(P);L.shadowIntensity=F.intensity,L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,n.directionalShadow[x]=L,n.directionalShadowMap[x]=xt,n.directionalShadowMatrix[x]=P.shadow.matrix,T++}n.directional[x]=et,x++}else if(P.isSpotLight){let et=t.get(P);et.position.setFromMatrixPosition(P.matrixWorld),et.color.copy(B).multiplyScalar(V),et.distance=K,et.coneCos=Math.cos(P.angle),et.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),et.decay=P.decay,n.spot[w]=et;let F=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,F.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[w]=F.matrix,P.castShadow){let L=e.get(P);L.shadowIntensity=F.intensity,L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,n.spotShadow[w]=L,n.spotShadowMap[w]=xt,v++}w++}else if(P.isRectAreaLight){let et=t.get(P);et.color.copy(B).multiplyScalar(V),et.halfWidth.set(P.width*.5,0,0),et.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=et,M++}else if(P.isPointLight){let et=t.get(P);if(et.color.copy(P.color).multiplyScalar(P.intensity),et.distance=P.distance,et.decay=P.decay,P.castShadow){let F=P.shadow,L=e.get(P);L.shadowIntensity=F.intensity,L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,L.shadowCameraNear=F.camera.near,L.shadowCameraFar=F.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=xt,n.pointShadowMatrix[g]=P.shadow.matrix,d++}n.point[g]=et,g++}else if(P.isHemisphereLight){let et=t.get(P);et.skyColor.copy(P.color).multiplyScalar(V),et.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[S]=et,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=f;let U=n.hash;(U.sunLength!==p||U.directionalLength!==x||U.pointLength!==g||U.spotLength!==w||U.rectAreaLength!==M||U.hemiLength!==S||U.numSunShadows!==h||U.numDirectionalShadows!==T||U.numPointShadows!==d||U.numSpotShadows!==v||U.numSpotMaps!==_||U.numLightProbes!==C)&&(n.sun.length=p,n.directional.length=x,n.spot.length=w,n.rectArea.length=M,n.point.length=g,n.hemi.length=S,n.sunShadow.length=h,n.sunShadowMap.length=h,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=d,n.pointShadowMap.length=d,n.pointShadowMatrix.length=d,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-D,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,U.sunLength=p,U.directionalLength=x,U.pointLength=g,U.spotLength=w,U.rectAreaLength=M,U.hemiLength=S,U.numSunShadows=h,U.numDirectionalShadows=T,U.numPointShadows=d,U.numSpotShadows=v,U.numSpotMaps=_,U.numLightProbes=C,n.version=wM++)}function l(c,u){let m=0,f=0,p=0,h=0,y=0,x=0,g=u.matrixWorldInverse;for(let w=0,M=c.length;w<M;w++){let S=c[w];if(S.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),m++}else if(S.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(S.isSpotLight){let T=n.spot[h];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(S.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let T=n.hemi[x];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function T0(i){let t=new AM(i),e=[],n=[],s=[];function r(m){u.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function c(m){t.setupView(e,m)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function EM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new T0(i),t.set(s,[o])):r>=a.length?(o=new T0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var CM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RM=`uniform sampler2D shadow_pass;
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
}`,PM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],IM=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],A0=new Re,Lo=new X,Ef=new X;function LM(i,t,e){let n=new ns,s=new ee,r=new ee,a=new en,o=new uc,l=new hc,c={},u=e.maxTextureSize,m={[Gn]:$n,[$n]:Gn,[Ye]:Ye},f=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:CM,fragmentShader:RM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new dn;h.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new he(h,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let g=this.type;this.render=function(d,v,_){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||d.length===0)return;this.type===_p&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ys),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let k=g!==this.type;k&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=d.length;P<B;P++){let V=d[P],K=V.shadow;if(K===void 0){Ee("WebGLShadowMap:",V,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let xt=K.getFrameExtents();s.multiply(xt),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/xt.x),s.x=r.x*xt.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/xt.y),s.y=r.y*xt.y,K.mapSize.y=r.y));let et=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=et,K.map===null||k===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===sa){if(V.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Zn(s.x,s.y,{format:Xs,type:Ai,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),K.map.texture.name=V.name+".shadowMap",K.map.depthTexture=new xs(s.x,s.y,Fi),K.map.depthTexture.name=V.name+".shadowMapDepth",K.map.depthTexture.format=gs,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=qn,K.map.depthTexture.magFilter=qn}else V.isPointLight?(K.map=new No(s.x),K.map.depthTexture=new no(s.x,Ki)):(K.map=new Zn(s.x,s.y),K.map.depthTexture=new xs(s.x,s.y,Ki)),K.map.depthTexture.name=V.name+".shadowMap",K.map.depthTexture.format=gs,this.type===bo?(K.map.depthTexture.compareFunction=et?lf:of,K.map.depthTexture.minFilter=Ln,K.map.depthTexture.magFilter=Ln):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=qn,K.map.depthTexture.magFilter=qn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let F=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();V.isPointLight!==!0&&K.updateMatrices(V,_);let L=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:_.layers;for(let wt=0;wt<F;wt++){let lt=K.getCamera(wt);if(V.isPointLight){let rt=K.camera,at=K.matrix,ot=V.distance||rt.far;ot!==rt.far&&(rt.far=ot,rt.updateProjectionMatrix()),Lo.setFromMatrixPosition(V.matrixWorld),rt.position.copy(Lo),Ef.copy(rt.position),Ef.add(PM[wt]),rt.up.copy(IM[wt]),rt.lookAt(Ef),rt.updateMatrixWorld(),at.makeTranslation(-Lo.x,-Lo.y,-Lo.z),A0.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),K._frustum.setFromProjectionMatrix(A0,rt.coordinateSystem,rt.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(K.map),i.clear());let rt=K.getViewport(wt);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),I.viewport(a)}n=K.getFrustum(wt),S(v,_,lt,V,L,this.type)}K.isPointLightShadow!==!0&&this.type===sa&&w(K,_),K.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(D,C,U)};function w(d,v){let _=t.update(y);f.defines.VSM_SAMPLES!==d.blurSamples&&(f.defines.VSM_SAMPLES=d.blurSamples,p.defines.VSM_SAMPLES=d.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),d.mapPass===null?d.mapPass=new Zn(s.x,s.y,{format:Xs,type:Ai}):(d.mapPass.width!==d.map.width||d.mapPass.height!==d.map.height)&&d.mapPass.setSize(d.map.width,d.map.height),f.uniforms.shadow_pass.value=d.map.depthTexture,f.uniforms.resolution.value.set(d.map.width,d.map.height),f.uniforms.radius.value=d.radius,i.setRenderTarget(d.mapPass),i.clear(),i.renderBufferDirect(v,null,_,f,y,null),p.uniforms.shadow_pass.value=d.mapPass.texture,p.uniforms.resolution.value.set(d.map.width,d.map.height),p.uniforms.radius.value=d.radius,i.setRenderTarget(d.map),i.clear(),i.renderBufferDirect(v,null,_,p,y,null)}function M(d,v,_,D){let C=null,U=_.isPointLight===!0?d.customDistanceMaterial:d.customDepthMaterial;if(U!==void 0)C=U;else if(C=_.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=C.uuid,k=v.uuid,P=c[I];P===void 0&&(P={},c[I]=P);let B=P[k];B===void 0&&(B=C.clone(),P[k]=B,v.addEventListener("dispose",T)),C=B}if(C.visible=v.visible,C.wireframe=v.wireframe,D===sa?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:m[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let I=i.properties.get(C);I.light=_}return C}function S(d,v,_,D,C,U){if(d.visible===!1)return;if(d.layers.test(C)&&(d.isMesh||d.isLine||d.isPoints)&&(d.castShadow||d.receiveShadow&&U===sa)&&(!d.frustumCulled||d.intersectsFrustum(n))){d.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,d.matrixWorld);let P=t.update(d),B=d.material;if(Array.isArray(B)){let V=P.groups;for(let K=0,xt=V.length;K<xt;K++){let et=V[K],F=B[et.materialIndex];if(F&&F.visible){let L=M(d,F,D,U);d.onBeforeShadow(i,d,v,_,P,L,et),i.renderBufferDirect(_,null,P,L,d,et),d.onAfterShadow(i,d,v,_,P,L,et)}}}else if(B.visible){let V=M(d,B,D,U);d.onBeforeShadow(i,d,v,_,P,V,null),i.renderBufferDirect(_,null,P,V,d,null),d.onAfterShadow(i,d,v,_,P,V,null)}}let k=d.children;for(let P=0,B=k.length;P<B;P++)S(k[P],v,_,D,C,U)}function T(d){d.target.removeEventListener("dispose",T);for(let _ in c){let D=c[_],C=d.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function DM(i,t){function e(){let Y=!1,Lt=new en,H=null,R=new en(0,0,0,0);return{setMask:function(O){H!==O&&!Y&&(i.colorMask(O,O,O,O),H=O)},setLocked:function(O){Y=O},setClear:function(O,W,pt,$,it){it===!0&&(O*=$,W*=$,pt*=$),Lt.set(O,W,pt,$),R.equals(Lt)===!1&&(i.clearColor(O,W,pt,$),R.copy(Lt))},reset:function(){Y=!1,H=null,R.set(-1,0,0,0)}}}function n(){let Y=!1,Lt=!1,H=null,R=null,O=null;return{setReversed:function(W){if(Lt!==W){let pt=t.get("EXT_clip_control");W?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),Lt=W;let $=O;O=null,this.setClear($)}},getReversed:function(){return Lt},setTest:function(W){W?J(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(W){H!==W&&!Y&&(i.depthMask(W),H=W)},setFunc:function(W){if(Lt&&(W=$p[W]),R!==W){switch(W){case Vl:i.depthFunc(i.NEVER);break;case Wl:i.depthFunc(i.ALWAYS);break;case Xl:i.depthFunc(i.LESS);break;case Hr:i.depthFunc(i.LEQUAL);break;case Yl:i.depthFunc(i.EQUAL);break;case ql:i.depthFunc(i.GEQUAL);break;case Kl:i.depthFunc(i.GREATER);break;case Zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}R=W}},setLocked:function(W){Y=W},setClear:function(W){O!==W&&(O=W,Lt&&(W=1-W),i.clearDepth(W))},reset:function(){Y=!1,H=null,R=null,O=null,Lt=!1}}}function s(){let Y=!1,Lt=null,H=null,R=null,O=null,W=null,pt=null,$=null,it=null;return{setTest:function(gt){Y||(gt?J(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(gt){Lt!==gt&&!Y&&(i.stencilMask(gt),Lt=gt)},setFunc:function(gt,Nt,mt){(H!==gt||R!==Nt||O!==mt)&&(i.stencilFunc(gt,Nt,mt),H=gt,R=Nt,O=mt)},setOp:function(gt,Nt,mt){(W!==gt||pt!==Nt||$!==mt)&&(i.stencilOp(gt,Nt,mt),W=gt,pt=Nt,$=mt)},setLocked:function(gt){Y=gt},setClear:function(gt){it!==gt&&(i.clearStencil(gt),it=gt)},reset:function(){Y=!1,Lt=null,H=null,R=null,O=null,W=null,pt=null,$=null,it=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},m={},f={},p=new WeakMap,h=[],y=null,x=!1,g=null,w=null,M=null,S=null,T=null,d=null,v=null,_=new Zt(0,0,0),D=0,C=!1,U=null,I=null,k=null,P=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,xt=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(et)[1]),K=xt>=1):et.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),K=xt>=2);let F=null,L={},wt=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),rt=new en().fromArray(wt),at=new en().fromArray(lt);function ot(Y,Lt,H,R){let O=new Uint8Array(4),W=i.createTexture();i.bindTexture(Y,W),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<H;pt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,R,0,i.RGBA,i.UNSIGNED_BYTE,O):i.texImage2D(Lt+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,O);return W}let Pt={};Pt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Hr),ae(!1),Xt(kh),J(i.CULL_FACE),jt(ys);function J(Y){u[Y]!==!0&&(i.enable(Y),u[Y]=!0)}function Wt(Y){u[Y]!==!1&&(i.disable(Y),u[Y]=!1)}function re(Y,Lt){return f[Y]!==Lt?(i.bindFramebuffer(Y,Lt),f[Y]=Lt,Y===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Lt),Y===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Gt(Y,Lt){let H=h,R=!1;if(Y){H=p.get(Lt),H===void 0&&(H=[],p.set(Lt,H));let O=Y.textures;if(H.length!==O.length||H[0]!==i.COLOR_ATTACHMENT0){for(let W=0,pt=O.length;W<pt;W++)H[W]=i.COLOR_ATTACHMENT0+W;H.length=O.length,R=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,R=!0);R&&i.drawBuffers(H)}function Ot(Y){return y!==Y?(i.useProgram(Y),y=Y,!0):!1}let Ht={[Ws]:i.FUNC_ADD,[Mp]:i.FUNC_SUBTRACT,[bp]:i.FUNC_REVERSE_SUBTRACT};Ht[Sp]=i.MIN,Ht[wp]=i.MAX;let Dt={[Tp]:i.ZERO,[So]:i.ONE,[Ap]:i.SRC_COLOR,[Wh]:i.SRC_ALPHA,[Ip]:i.SRC_ALPHA_SATURATE,[Pp]:i.DST_COLOR,[Cp]:i.DST_ALPHA,[Ep]:i.ONE_MINUS_SRC_COLOR,[Xh]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[Rp]:i.ONE_MINUS_DST_ALPHA,[Lp]:i.CONSTANT_COLOR,[Dp]:i.ONE_MINUS_CONSTANT_COLOR,[Np]:i.CONSTANT_ALPHA,[Up]:i.ONE_MINUS_CONSTANT_ALPHA};function jt(Y,Lt,H,R,O,W,pt,$,it,gt){if(Y===ys){x===!0&&(Wt(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),Y!==Vh){if(Y!==g||gt!==C){if((w!==Ws||T!==Ws)&&(i.blendEquation(i.FUNC_ADD),w=Ws,T=Ws),gt)switch(Y){case ra:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gn:i.blendFunc(i.ONE,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ce("WebGLState: Invalid blending: ",Y);break}else switch(Y){case ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gh:Ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:Ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ce("WebGLState: Invalid blending: ",Y);break}M=null,S=null,d=null,v=null,_.set(0,0,0),D=0,g=Y,C=gt}return}O=O||Lt,W=W||H,pt=pt||R,(Lt!==w||O!==T)&&(i.blendEquationSeparate(Ht[Lt],Ht[O]),w=Lt,T=O),(H!==M||R!==S||W!==d||pt!==v)&&(i.blendFuncSeparate(Dt[H],Dt[R],Dt[W],Dt[pt]),M=H,S=R,d=W,v=pt),($.equals(_)===!1||it!==D)&&(i.blendColor($.r,$.g,$.b,it),_.copy($),D=it),g=Y,C=!1}function ue(Y,Lt){Y.side===Ye?Wt(i.CULL_FACE):J(i.CULL_FACE);let H=Y.side===$n;Lt&&(H=!H),ae(H),Y.blending===ra&&Y.transparent===!1?jt(ys):jt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let R=Y.stencilWrite;o.setTest(R),R&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ne(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(Y){U!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),U=Y)}function Xt(Y){Y!==xp?(J(i.CULL_FACE),Y!==I&&(Y===kh?i.cullFace(i.BACK):Y===yp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),I=Y}function te(Y){Y!==k&&(K&&i.lineWidth(Y),k=Y)}function ne(Y,Lt,H){Y?(J(i.POLYGON_OFFSET_FILL),(P!==Lt||B!==H)&&(P=Lt,B=H,a.getReversed()&&(Lt=-Lt,H=-H),i.polygonOffset(Lt,H))):Wt(i.POLYGON_OFFSET_FILL)}function xe(Y){Y?J(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function pe(Y){Y===void 0&&(Y=i.TEXTURE0+V-1),F!==Y&&(i.activeTexture(Y),F=Y)}function be(Y,Lt,H){H===void 0&&(F===null?H=i.TEXTURE0+V-1:H=F);let R=L[H];R===void 0&&(R={type:void 0,texture:void 0},L[H]=R),(R.type!==Y||R.texture!==Lt)&&(F!==H&&(i.activeTexture(H),F=H),i.bindTexture(Y,Lt||Pt[Y]),R.type=Y,R.texture=Lt)}function Z(){let Y=L[F];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(Y){Ce("WebGLState:",Y)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(Y){Ce("WebGLState:",Y)}}function oe(){try{i.texSubImage2D(...arguments)}catch(Y){Ce("WebGLState:",Y)}}function zt(){try{i.texSubImage3D(...arguments)}catch(Y){Ce("WebGLState:",Y)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){Ce("WebGLState:",Y)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){Ce("WebGLState:",Y)}}function Jt(){try{i.texStorage2D(...arguments)}catch(Y){Ce("WebGLState:",Y)}}function N(){try{i.texStorage3D(...arguments)}catch(Y){Ce("WebGLState:",Y)}}function b(){try{i.texImage2D(...arguments)}catch(Y){Ce("WebGLState:",Y)}}function G(){try{i.texImage3D(...arguments)}catch(Y){Ce("WebGLState:",Y)}}function ut(Y){return m[Y]!==void 0?m[Y]:i.getParameter(Y)}function Q(Y,Lt){m[Y]!==Lt&&(i.pixelStorei(Y,Lt),m[Y]=Lt)}function Rt(Y){rt.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),rt.copy(Y))}function Bt(Y){at.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),at.copy(Y))}function _t(Y,Lt){let H=c.get(Lt);H===void 0&&(H=new WeakMap,c.set(Lt,H));let R=H.get(Y);R===void 0&&(R=i.getUniformBlockIndex(Lt,Y.name),i.uniformBlockBinding(Lt,R,R),H.set(Y,R))}function Ct(Y,Lt,H){let O=c.get(Lt).get(Y);l[O]!==H&&(i.bindBufferBase(i.UNIFORM_BUFFER,O,H),l[O]=H)}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},F=null,L={},f={},l={},p=new WeakMap,h=[],y=null,x=!1,g=null,w=null,M=null,S=null,T=null,d=null,v=null,_=new Zt(0,0,0),D=0,C=!1,U=null,I=null,k=null,P=null,B=null,rt.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:Wt,bindFramebuffer:re,drawBuffers:Gt,useProgram:Ot,setBlending:jt,setMaterial:ue,setFlipSided:ae,setCullFace:Xt,setLineWidth:te,setPolygonOffset:ne,setScissorTest:xe,activeTexture:pe,bindTexture:be,unbindTexture:Z,compressedTexImage2D:_e,compressedTexImage3D:me,texImage2D:b,texImage3D:G,pixelStorei:Q,getParameter:ut,updateUBOMapping:_t,uniformBlockBinding:Ct,texStorage2D:Jt,texStorage3D:N,texSubImage2D:oe,texSubImage3D:zt,compressedTexSubImage2D:It,compressedTexSubImage3D:Yt,scissor:Rt,viewport:Bt,reset:Vt}}function NM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,u=new WeakMap,m=new Set,f,p=new WeakMap,h=new Set,y=new FinalizationRegistry(N=>h.delete(N)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,b){return x?new OffscreenCanvas(N,b):Ka("canvas")}function w(N,b,G){let ut=1,Q=Jt(N);if((Q.width>G||Q.height>G)&&(ut=G/Math.max(Q.width,Q.height)),ut<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Rt=Math.floor(ut*Q.width),Bt=Math.floor(ut*Q.height);f===void 0&&(f=g(Rt,Bt));let _t=b?g(Rt,Bt):f;return _t.width=Rt,_t.height=Bt,_t.getContext("2d").drawImage(N,0,0,Rt,Bt),Ee("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Rt+"x"+Bt+")."),_t}else return"data"in N&&Ee("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),N;return N}function M(N){return N.generateMipmaps}function S(N){i.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function d(N,b,G,ut,Q,Rt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Bt;ut&&(Bt=t.get("EXT_texture_norm16"),Bt||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=b;if(b===i.RED&&(G===i.FLOAT&&(_t=i.R32F),G===i.HALF_FLOAT&&(_t=i.R16F),G===i.UNSIGNED_BYTE&&(_t=i.R8),G===i.UNSIGNED_SHORT&&Bt&&(_t=Bt.R16_EXT),G===i.SHORT&&Bt&&(_t=Bt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.R8UI),G===i.UNSIGNED_SHORT&&(_t=i.R16UI),G===i.UNSIGNED_INT&&(_t=i.R32UI),G===i.BYTE&&(_t=i.R8I),G===i.SHORT&&(_t=i.R16I),G===i.INT&&(_t=i.R32I)),b===i.RG&&(G===i.FLOAT&&(_t=i.RG32F),G===i.HALF_FLOAT&&(_t=i.RG16F),G===i.UNSIGNED_BYTE&&(_t=i.RG8),G===i.UNSIGNED_SHORT&&Bt&&(_t=Bt.RG16_EXT),G===i.SHORT&&Bt&&(_t=Bt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.RG8UI),G===i.UNSIGNED_SHORT&&(_t=i.RG16UI),G===i.UNSIGNED_INT&&(_t=i.RG32UI),G===i.BYTE&&(_t=i.RG8I),G===i.SHORT&&(_t=i.RG16I),G===i.INT&&(_t=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.RGB8UI),G===i.UNSIGNED_SHORT&&(_t=i.RGB16UI),G===i.UNSIGNED_INT&&(_t=i.RGB32UI),G===i.BYTE&&(_t=i.RGB8I),G===i.SHORT&&(_t=i.RGB16I),G===i.INT&&(_t=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(_t=i.RGBA16UI),G===i.UNSIGNED_INT&&(_t=i.RGBA32UI),G===i.BYTE&&(_t=i.RGBA8I),G===i.SHORT&&(_t=i.RGBA16I),G===i.INT&&(_t=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&Bt&&(_t=Bt.RGB16_EXT),G===i.SHORT&&Bt&&(_t=Bt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(_t=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(_t=i.R11F_G11F_B10F)),b===i.RGBA){let Ct=Rt?qa:qe.getTransfer(Q);G===i.FLOAT&&(_t=i.RGBA32F),G===i.HALF_FLOAT&&(_t=i.RGBA16F),G===i.UNSIGNED_BYTE&&(_t=Ct===an?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Bt&&(_t=Bt.RGBA16_EXT),G===i.SHORT&&Bt&&(_t=Bt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(_t=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(_t=i.RGB5_A1)}return(_t===i.R16F||_t===i.R32F||_t===i.RG16F||_t===i.RG32F||_t===i.RGBA16F||_t===i.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function v(N,b){let G;return N?b===null||b===Ki||b===pr?G=i.DEPTH24_STENCIL8:b===Fi?G=i.DEPTH32F_STENCIL8:b===oa&&(G=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ki||b===pr?G=i.DEPTH_COMPONENT24:b===Fi?G=i.DEPTH_COMPONENT32F:b===oa&&(G=i.DEPTH_COMPONENT16),G}function _(N,b){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==qn&&N.minFilter!==Ln?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function D(N){let b=new WeakRef(N);n.get(N).__ref=b,h.add(b),y.register(N,b,b)}function C(N){let b=n.get(N).__ref;b!==void 0&&(h.delete(b),y.unregister(b))}function U(N){k(N.target)}function I(N){P(N.target)}function k(N){N.removeEventListener("dispose",U),C(N),V(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&m.delete(N)}function P(N){N.removeEventListener("dispose",I),C(N),xt(N)}function B(){for(let N of h){let b=N.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):k(b))}h.clear(),m.clear()}function V(N){let b=n.get(N);if(b.__webglInit===void 0)return;let G=N.source,ut=p.get(G);if(ut){let Q=ut[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&K(N),Object.keys(ut).length===0&&p.delete(G)}n.remove(N)}function K(N){let b=n.get(N);i.deleteTexture(b.__webglTexture);let G=N.source,ut=p.get(G);delete ut[b.__cacheKey],a.memory.textures--}function xt(N){let b=n.get(N);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=N.depthTexture;if(G&&G.renderTarget===N&&k(G),N.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let Rt=0;Rt<b.__webglFramebuffer[Q].length;Rt++)i.deleteFramebuffer(b.__webglFramebuffer[Q][Rt]);else i.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ut=N.textures;for(let Q=0,Rt=ut.length;Q<Rt;Q++){let Bt=n.get(ut[Q]);Bt.__webglTexture&&(i.deleteTexture(Bt.__webglTexture),a.memory.textures--),n.remove(ut[Q])}n.remove(N)}let et=0;function F(){et=0}function L(){return et}function wt(N){et=N}function lt(){let N=et;return N>=s.maxTextures&&Ee("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),et+=1,N}function rt(N){let b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.mipmapsAutoUpdate),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function at(N,b){let G=n.get(N);if(N.isVideoTexture&&It(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&G.__version!==N.version){let ut=N.image;if(ut===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(G,N,b);return}}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function ot(N,b){let G=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){ue(G,N,b);return}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function Pt(N,b){let G=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){ue(G,N,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function J(N,b){let G=n.get(N);if(N.version>0&&G.__version!==N.version){ae(G,N,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let Wt={[Pi]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[$l]:i.MIRRORED_REPEAT},re={[qn]:i.NEAREST,[Bp]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Ec]:i.LINEAR_MIPMAP_NEAREST,[_s]:i.LINEAR_MIPMAP_LINEAR},Gt={[Hp]:i.NEVER,[cf]:i.ALWAYS,[Vp]:i.LESS,[of]:i.LEQUAL,[Wp]:i.EQUAL,[lf]:i.GEQUAL,[Xp]:i.GREATER,[Yp]:i.NOTEQUAL};function Ot(N,b){if(b.type===Fi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ln||b.magFilter===Ec||b.magFilter===To||b.magFilter===_s||b.minFilter===Ln||b.minFilter===Ec||b.minFilter===To||b.minFilter===_s)&&Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Wt[b.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Wt[b.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Wt[b.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,re[b.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,re[b.minFilter]),b.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Gt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qn||b.minFilter!==To&&b.minFilter!==_s||b.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ht(N,b){let G=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",U),D(b));let ut=b.source,Q=p.get(ut);Q===void 0&&(Q={},p.set(ut,Q));let Rt=rt(b);if(Rt!==N.__cacheKey){Q[Rt]===void 0&&(Q[Rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[Rt].usedTimes++;let Bt=Q[N.__cacheKey];Bt!==void 0&&(Q[N.__cacheKey].usedTimes--,Bt.usedTimes===0&&K(b)),N.__cacheKey=Rt,N.__webglTexture=Q[Rt].texture}return G}function Dt(N,b,G){return Math.floor(Math.floor(N/G)/b)}function jt(N,b,G,ut){let Rt=N.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,ut,b.data);else{Rt.sort((Y,Lt)=>Y.start-Lt.start);let Bt=0;for(let Y=1;Y<Rt.length;Y++){let Lt=Rt[Bt],H=Rt[Y],R=Lt.start+Lt.count,O=Dt(H.start,b.width,4),W=Dt(Lt.start,b.width,4);H.start<=R+1&&O===W&&Dt(H.start+H.count-1,b.width,4)===O?Lt.count=Math.max(Lt.count,H.start+H.count-Lt.start):(++Bt,Rt[Bt]=H)}Rt.length=Bt+1;let _t=e.getParameter(i.UNPACK_ROW_LENGTH),Ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Y=0,Lt=Rt.length;Y<Lt;Y++){let H=Rt[Y],R=Math.floor(H.start/4),O=Math.ceil(H.count/4),W=R%b.width,pt=Math.floor(R/b.width),$=O,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,W,pt,$,it,G,ut,b.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,_t),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt)}}function ue(N,b,G){let ut=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ut=i.TEXTURE_3D);let Q=Ht(N,b),Rt=b.source;e.bindTexture(ut,N.__webglTexture,i.TEXTURE0+G);let Bt=n.get(Rt);if(Rt.version!==Bt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let it=qe.getPrimaries(qe.workingColorSpace),gt=b.colorSpace===bs?null:qe.getPrimaries(b.colorSpace),Nt=b.colorSpace===bs||it===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Ct=w(b.image,!1,s.maxTextureSize);Ct=Yt(b,Ct);let Vt=r.convert(b.format,b.colorSpace),Y=r.convert(b.type),Lt=d(b.internalFormat,Vt,Y,b.normalized,b.colorSpace,b.isVideoTexture);Ot(ut,b);let H,R=b.mipmaps,O=b.isVideoTexture!==!0,W=Bt.__version===void 0||Q===!0,pt=Rt.dataReady,$=_(b,Ct);if(b.isDepthTexture)Lt=v(b.format===Ms,b.type),W&&(O?e.texStorage2D(i.TEXTURE_2D,1,Lt,Ct.width,Ct.height):e.texImage2D(i.TEXTURE_2D,0,Lt,Ct.width,Ct.height,0,Vt,Y,null));else if(b.isDataTexture)if(R.length>0){O&&W&&e.texStorage2D(i.TEXTURE_2D,$,Lt,R[0].width,R[0].height);for(let it=0,gt=R.length;it<gt;it++)H=R[it],O?pt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,H.width,H.height,Vt,Y,H.data):e.texImage2D(i.TEXTURE_2D,it,Lt,H.width,H.height,0,Vt,Y,H.data);b.generateMipmaps=!1}else O?(W&&e.texStorage2D(i.TEXTURE_2D,$,Lt,Ct.width,Ct.height),pt&&jt(b,Ct,Vt,Y)):e.texImage2D(i.TEXTURE_2D,0,Lt,Ct.width,Ct.height,0,Vt,Y,Ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){O&&W&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$,Lt,R[0].width,R[0].height,Ct.depth);for(let it=0,gt=R.length;it<gt;it++)if(H=R[it],b.format!==Zi)if(Vt!==null)if(O){if(pt)if(b.layerUpdates.size>0){let Nt=_f(H.width,H.height,b.format,b.type);for(let mt of b.layerUpdates){let tt=H.data.subarray(mt*Nt/H.data.BYTES_PER_ELEMENT,(mt+1)*Nt/H.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,mt,H.width,H.height,1,Vt,tt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,H.width,H.height,Ct.depth,Vt,H.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Lt,H.width,H.height,Ct.depth,0,H.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,H.width,H.height,Ct.depth,Vt,Y,H.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Lt,H.width,H.height,Ct.depth,0,Vt,Y,H.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{O&&W&&e.texStorage2D(i.TEXTURE_2D,$,Lt,R[0].width,R[0].height);for(let it=0,gt=R.length;it<gt;it++)H=R[it],b.format!==Zi?Vt!==null?O?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,H.width,H.height,Vt,H.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Lt,H.width,H.height,0,H.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?pt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,H.width,H.height,Vt,Y,H.data):e.texImage2D(i.TEXTURE_2D,it,Lt,H.width,H.height,0,Vt,Y,H.data)}else if(b.isDataArrayTexture)if(O){if(W&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$,Lt,Ct.width,Ct.height,Ct.depth),pt)if(b.layerUpdates.size>0){let it=_f(Ct.width,Ct.height,b.format,b.type);for(let gt of b.layerUpdates){let Nt=Ct.data.subarray(gt*it/Ct.data.BYTES_PER_ELEMENT,(gt+1)*it/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,Ct.width,Ct.height,1,Vt,Y,Nt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Vt,Y,Ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,Ct.width,Ct.height,Ct.depth,0,Vt,Y,Ct.data);else if(b.isData3DTexture)O?(W&&e.texStorage3D(i.TEXTURE_3D,$,Lt,Ct.width,Ct.height,Ct.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Vt,Y,Ct.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,Ct.width,Ct.height,Ct.depth,0,Vt,Y,Ct.data);else if(b.isFramebufferTexture){if(W)if(O)e.texStorage2D(i.TEXTURE_2D,$,Lt,Ct.width,Ct.height);else{let it=Ct.width,gt=Ct.height;for(let Nt=0;Nt<$;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,Lt,it,gt,0,Vt,Y,null),it>>=1,gt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),Ct.parentNode!==it){it.appendChild(Ct),m.add(b),it.onpaint=gt=>{let Nt=gt.changedElements;for(let mt of m)Nt.includes(mt.image)&&(mt.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Ct);else{let Nt=i.RGBA,mt=i.RGBA,tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Nt,mt,tt,Ct)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(R.length>0){if(O&&W){let it=Jt(R[0]);e.texStorage2D(i.TEXTURE_2D,$,Lt,it.width,it.height)}for(let it=0,gt=R.length;it<gt;it++)H=R[it],O?pt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Vt,Y,H):e.texImage2D(i.TEXTURE_2D,it,Lt,Vt,Y,H);b.generateMipmaps=!1}else if(O){if(W){let it=Jt(Ct);e.texStorage2D(i.TEXTURE_2D,$,Lt,it.width,it.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,Y,Ct)}else e.texImage2D(i.TEXTURE_2D,0,Lt,Vt,Y,Ct);M(b)&&b.mipmapsAutoUpdate===!0&&S(ut),Bt.__version=Rt.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function ae(N,b,G){if(b.image.length!==6)return;let ut=Ht(N,b),Q=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+G);let Rt=n.get(Q);if(Q.version!==Rt.__version||ut===!0){e.activeTexture(i.TEXTURE0+G);let Bt=qe.getPrimaries(qe.workingColorSpace),_t=b.colorSpace===bs?null:qe.getPrimaries(b.colorSpace),Ct=b.colorSpace===bs||Bt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Vt=b.isCompressedTexture||b.image[0].isCompressedTexture,Y=b.image[0]&&b.image[0].isDataTexture,Lt=[];for(let mt=0;mt<6;mt++)!Vt&&!Y?Lt[mt]=w(b.image[mt],!0,s.maxCubemapSize):Lt[mt]=Y?b.image[mt].image:b.image[mt],Lt[mt]=Yt(b,Lt[mt]);let H=Lt[0],R=r.convert(b.format,b.colorSpace),O=r.convert(b.type),W=d(b.internalFormat,R,O,b.normalized,b.colorSpace),pt=b.isVideoTexture!==!0,$=Rt.__version===void 0||ut===!0,it=Q.dataReady,gt=_(b,H);Ot(i.TEXTURE_CUBE_MAP,b);let Nt;if(b.isDepthTexture){if(W=v(b.format===Ms,b.type),$)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,W,H.width,H.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,W,H.width,H.height,0,R,O,null)}else if(Vt){pt&&$&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,W,H.width,H.height);for(let mt=0;mt<6;mt++){Nt=Lt[mt].mipmaps;for(let tt=0;tt<Nt.length;tt++){let Mt=Nt[tt];b.format!==Zi?R!==null?pt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,tt,0,0,Mt.width,Mt.height,R,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,tt,W,Mt.width,Mt.height,0,Mt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,tt,0,0,Mt.width,Mt.height,R,O,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,tt,W,Mt.width,Mt.height,0,R,O,Mt.data)}}}else{if(Nt=b.mipmaps,pt&&$){Nt.length>0&&gt++;let mt=Jt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,W,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(Y){pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Lt[mt].width,Lt[mt].height,R,O,Lt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,W,Lt[mt].width,Lt[mt].height,0,R,O,Lt[mt].data);for(let tt=0;tt<Nt.length;tt++){let nt=Nt[tt].image[mt].image;pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,tt+1,0,0,nt.width,nt.height,R,O,nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,tt+1,W,nt.width,nt.height,0,R,O,nt.data)}}else{pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,R,O,Lt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,W,R,O,Lt[mt]);for(let tt=0;tt<Nt.length;tt++){let Mt=Nt[tt];pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,tt+1,0,0,R,O,Mt.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,tt+1,W,R,O,Mt.image[mt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Rt.__version=Q.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function Xt(N,b,G,ut,Q,Rt){let Bt=r.convert(G.format,G.colorSpace),_t=r.convert(G.type),Ct=d(G.internalFormat,Bt,_t,G.normalized,G.colorSpace),Vt=n.get(b),Y=n.get(G);if(Y.__renderTarget=b,!Vt.__hasExternalTextures){let Lt=Math.max(1,b.width>>Rt),H=Math.max(1,b.height>>Rt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Rt,Ct,Lt,H,b.depth,0,Bt,_t,null):e.texImage2D(Q,Rt,Ct,Lt,H,0,Bt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),zt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,Q,Y.__webglTexture,0,oe(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,Q,Y.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(N,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,N),b.depthBuffer){let ut=b.depthTexture,Q=ut&&ut.isDepthTexture?ut.type:null,Rt=v(b.stencilBuffer,Q),Bt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;zt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(b),Rt,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(b),Rt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,N)}else{let ut=b.textures;for(let Q=0;Q<ut.length;Q++){let Rt=ut[Q],Bt=r.convert(Rt.format,Rt.colorSpace),_t=r.convert(Rt.type),Ct=d(Rt.internalFormat,Bt,_t,Rt.normalized,Rt.colorSpace);zt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(b),Ct,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(b),Ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(N,b,G){let ut=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(b.depthTexture);Q.__renderTarget=b;let Rt=ut?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||Rt.width!==b.width||Rt.height!==b.height)&&(Rt.width=b.width,Rt.height=b.height,b.depthTexture.needsUpdate=!0),ut?J(b.depthTexture,0):at(b.depthTexture,0);let Bt=Q.__webglTexture,_t=oe(b),Ct=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Vt=b.depthTexture.format===Ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===gs)zt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,Ct,Bt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,Ct,Bt,0);else if(b.depthTexture.format===Ms)zt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,Ct,Bt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,Ct,Bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(N){let b=n.get(N),G=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){let ut=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ut){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ut.removeEventListener("dispose",Q)};ut.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=ut}if(N.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let ut=0;ut<6;ut++)ne(b.__webglFramebuffer[ut],N,ut);else N.texture.mipmaps.length>0?ne(b.__webglFramebuffer[0],N,0):ne(b.__webglFramebuffer,N,0);else if(G){b.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ut]),b.__webglDepthbuffer[ut]===void 0)b.__webglDepthbuffer[ut]=i.createRenderbuffer(),te(b.__webglDepthbuffer[ut],N,!1);else{let Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=b.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Rt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),te(b.__webglDepthbuffer,N,!1);else{let Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(N,b,G){let ut=n.get(N);b!==void 0&&Xt(ut.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&xe(N)}function be(N){let b=N.texture,G=n.get(N),ut=n.get(b);N.addEventListener("dispose",I),D(N);let Q=N.textures,Rt=N.isWebGLCubeRenderTarget===!0,Bt=Q.length>1;if(Bt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=b.version,a.memory.textures++),Rt){G.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(b.mipmaps.length>0){G.__webglFramebuffer[_t]=[];for(let Ct=0;Ct<b.mipmaps.length;Ct++)G.__webglFramebuffer[_t][Ct]=i.createFramebuffer()}else G.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let _t=0;_t<b.mipmaps.length;_t++)G.__webglFramebuffer[_t]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let _t=0,Ct=Q.length;_t<Ct;_t++){let Vt=n.get(Q[_t]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&zt(N)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let _t=0;_t<Q.length;_t++){let Ct=Q[_t];G.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[_t]);let Vt=r.convert(Ct.format,Ct.colorSpace),Y=r.convert(Ct.type),Lt=d(Ct.internalFormat,Vt,Y,Ct.normalized,Ct.colorSpace,N.isXRRenderTarget===!0),H=oe(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,Lt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,G.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),te(G.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,b);for(let _t=0;_t<6;_t++)if(b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)Xt(G.__webglFramebuffer[_t][Ct],N,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct);else Xt(G.__webglFramebuffer[_t],N,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);M(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Bt){for(let _t=0,Ct=Q.length;_t<Ct;_t++){let Vt=Q[_t],Y=n.get(Vt),Lt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Lt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,Y.__webglTexture),Ot(Lt,Vt),Xt(G.__webglFramebuffer,N,Vt,i.COLOR_ATTACHMENT0+_t,Lt,0),M(Vt)&&S(Lt)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(_t=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,ut.__webglTexture),Ot(_t,b),b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)Xt(G.__webglFramebuffer[Ct],N,b,i.COLOR_ATTACHMENT0,_t,Ct);else Xt(G.__webglFramebuffer,N,b,i.COLOR_ATTACHMENT0,_t,0);M(b)?S(_t):b.mipmaps.length>0&&i.texParameteri(_t,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&xe(N)}function Z(N){let b=N.textures;for(let G=0,ut=b.length;G<ut;G++){let Q=b[G];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let Rt=T(N),Bt=n.get(Q).__webglTexture;e.bindTexture(Rt,Bt),S(Rt),e.unbindTexture()}}}let _e=[];function me(N){if(N.samples>0){if(zt(N)===!1){let b=N.textures,G=N.width,ut=N.height,Q=i.COLOR_BUFFER_BIT,Rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(N),_t=b.length>1;if(_t)for(let Vt=0;Vt<b.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Vt=0;Vt<b.length;Vt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Vt]);let Y=n.get(b[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,G,ut,0,0,G,ut,Q,i.NEAREST),l===!0&&(_e.length=0,_e.push(i.COLOR_ATTACHMENT0+Vt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&_e.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Vt=0;Vt<b.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Vt]);let Y=n.get(b[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,Y,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let b=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function oe(N){return Math.min(s.maxSamples,N.samples)}function zt(N){let b=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function It(N){let b=a.render.frame;u.get(N)!==b&&(u.set(N,b),N.update())}function Yt(N,b){let G=N.colorSpace,ut=N.format,Q=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||G!==Ya&&G!==bs&&(qe.getTransfer(G)===an?(ut!==Zi||Q!==ii)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ce("WebGLTextures: Unsupported texture color space:",G)),b}function Jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=F,this.getTextureUnits=L,this.setTextureUnits=wt,this.setTexture2D=at,this.setTexture2DArray=ot,this.setTexture3D=Pt,this.setTextureCube=J,this.rebindTextures=pe,this.setupRenderTarget=be,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=zt,this.dispose=B}function UM(i,t){function e(n,s=bs){let r,a=qe.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tf)return i.BYTE;if(n===ef)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===Cc)return i.INT;if(n===Ki)return i.UNSIGNED_INT;if(n===Fi)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===rf)return i.ALPHA;if(n===af)return i.RGB;if(n===Zi)return i.RGBA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===Ao||n===Eo||n===Co||n===Ro)if(a===an)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uc||n===Fc||n===Oc||n===Bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===kc||n===Gc||n===Hc||n===Vc||n===Po||n===Wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===kc)return a===an?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hc)return r.COMPRESSED_R11_EAC;if(n===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return r.COMPRESSED_RG11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xc||n===Yc||n===qc||n===Kc||n===Zc||n===$c||n===Jc||n===jc||n===Qc||n===tu||n===eu||n===nu||n===iu||n===su)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xc)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$c)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jc)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qc)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tu)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eu)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nu)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===iu)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===su)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ru||n===au||n===ou)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ru)return a===an?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===au)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ou)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lu||n===cu||n===Io||n===uu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var FM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OM=`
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

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new io(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:FM,fragmentShader:OM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends qi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,m=null,f=null,p=null,h=null,y=typeof XRWebGLBinding<"u",x=new Nf,g={},w=e.getContextAttributes(),M=null,S=null,T=[],d=[],v=new ee,_=null,D=null,C=new kn;C.viewport=new en;let U=new kn;U.viewport=new en;let I=[C,U],k=new bc,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let at=T[rt];return at===void 0&&(at=new Kr,T[rt]=at),at.getTargetRaySpace()},this.getControllerGrip=function(rt){let at=T[rt];return at===void 0&&(at=new Kr,T[rt]=at),at.getGripSpace()},this.getHand=function(rt){let at=T[rt];return at===void 0&&(at=new Kr,T[rt]=at),at.getHandSpace()};function V(rt){let at=d.indexOf(rt.inputSource);if(at===-1)return;let ot=T[at];ot!==void 0&&(ot.update(rt.inputSource,rt.frame,c||a),ot.dispatchEvent({type:rt.type,data:rt.inputSource}))}function K(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",xt);for(let rt=0;rt<T.length;rt++){let at=d[rt];at!==null&&(d[rt]=null,T[rt].disconnect(at))}P=null,B=null,x.reset();for(let rt in g)delete g[rt];if(t.setRenderTarget(M),p=null,f=null,m=null,s=null,S=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(v.width,v.height,!1),D!==null){let rt=D.camera;rt.fov=D.fov,rt.zoom=D.zoom,rt.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){o=rt,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",K),s.addEventListener("inputsourceschange",xt),w.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Pt=null,J=null;w.depth&&(J=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=w.stencil?Ms:gs,Pt=w.stencil?pr:Ki);let Wt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Zn(f.textureWidth,f.textureHeight,{format:Zi,type:ii,depthTexture:new xs(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ot={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Zn(p.framebufferWidth,p.framebufferHeight,{format:Zi,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function xt(rt){for(let at=0;at<rt.removed.length;at++){let ot=rt.removed[at],Pt=d.indexOf(ot);Pt>=0&&(d[Pt]=null,T[Pt].disconnect(ot))}for(let at=0;at<rt.added.length;at++){let ot=rt.added[at],Pt=d.indexOf(ot);if(Pt===-1){for(let Wt=0;Wt<T.length;Wt++)if(Wt>=d.length){d.push(ot),Pt=Wt;break}else if(d[Wt]===null){d[Wt]=ot,Pt=Wt;break}if(Pt===-1)break}let J=T[Pt];J&&J.connect(ot)}}function et(rt,at){at===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(at.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let at=rt.near,ot=rt.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),k.near=U.near=C.near=at,k.far=U.far=C.far=ot,(P!==k.near||B!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),P=k.near,B=k.far),k.layers.mask=rt.layers.mask|6,C.layers.mask=k.layers.mask&-5,U.layers.mask=k.layers.mask&-3;let Pt=rt.parent,J=k.cameras;et(k,Pt);for(let Wt=0;Wt<J.length;Wt++)et(J[Wt],Pt);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&rt.isPerspectiveCamera&&(D={camera:rt,fov:rt.fov,zoom:rt.zoom}),F(rt,k,Pt)};function F(rt,at,ot){ot===null?rt.matrix.copy(at.matrixWorld):(rt.matrix.copy(ot.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(at.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(at.projectionMatrix),rt.projectionMatrixInverse.copy(at.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Xr*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(rt){l=rt,f!==null&&(f.fixedFoveation=rt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=rt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(k)},this.getCameraTexture=function(rt){return g[rt]};let L=null;function wt(rt,at){if(u=at.getViewerPose(c||a),h=at,u!==null){let ot=u.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Pt=!1;ot.length!==k.cameras.length&&(k.cameras.length=0,Pt=!0);for(let Gt=0;Gt<ot.length;Gt++){let Ot=ot[Gt],Ht=null;if(p!==null)Ht=p.getViewport(Ot);else{let jt=m.getViewSubImage(f,Ot);Ht=jt.viewport,Gt===0&&(t.setRenderTargetTextures(S,jt.colorTexture,jt.depthStencilTexture),t.setRenderTarget(S))}let Dt=I[Gt];Dt===void 0&&(Dt=new kn,Dt.layers.enable(Gt),Dt.viewport=new en,I[Gt]=Dt),Dt.matrix.fromArray(Ot.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Ot.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Gt===0&&(k.matrix.copy(Dt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Pt===!0&&k.cameras.push(Dt)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();let Gt=m.getDepthInformation(ot[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(Gt,s.renderState)}if(J&&J.includes("camera-access")&&y){t.state.unbindTexture(),m=n.getBinding();for(let Gt=0;Gt<ot.length;Gt++){let Ot=ot[Gt].camera;if(Ot){let Ht=g[Ot];Ht||(Ht=new io,g[Ot]=Ht);let Dt=m.getCameraImage(Ot);Ht.sourceTexture=Dt}}}}for(let ot=0;ot<T.length;ot++){let Pt=d[ot],J=T[ot];Pt!==null&&J!==void 0&&J.update(Pt,at,c||a)}L&&L(rt,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),h=null}let lt=new E0;lt.setAnimationLoop(wt),this.setAnimationLoop=function(rt){L=rt},this.dispose=function(){}}},BM=new Re,O0=new Ie;O0.set(-1,0,0,0,1,0,0,0,1);function zM(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,vf(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,w,M,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),m(x,g)):g.isMeshPhongMaterial?(r(x,g),u(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),f(x,g),g.isMeshPhysicalMaterial&&p(x,g,S)):g.isMeshMatcapMaterial?(r(x,g),h(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),y(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,w,M):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===$n&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===$n&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let w=t.get(g),M=w.envMap,S=w.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(BM.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(O0),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,w,M){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*w,x.scale.value=M*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function m(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function f(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function p(x,g,w){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$n&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function h(x,g){g.matcap&&(x.matcap.value=g.matcap)}function y(x,g){let w=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kM(i,t,e,n){let s={},r={};function a(w,M){let S=M.program;n.uniformBlockBinding(w,S,s[w.id])}function o(w,M){let S=s[w.id];S===void 0&&(h(w),S=l(w),s[w.id]=S,w.addEventListener("dispose",x));let T=M.program;n.updateUBOMapping(w,T);let d=t.render.frame;r[w.id]!==d&&(c(w),r[w.id]=d)}function l(w){let M=i.createBuffer(),S=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(w){let M=s[w.id],S=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let d=0,v=S.length;d<v;d++){let _=S[d];if(Array.isArray(_))for(let D=0,C=_.length;D<C;D++)u(_[D],d,D,T);else u(_,d,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,M,S,T){if(f(w,M,S,T)===!0){let d=w.__offset,v=w.value;if(Array.isArray(v)){let _=0;for(let D=0;D<v.length;D++){let C=v[D],U=y(C,!0);m(C,w.__data,_),_+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,d,w.__data)}}function m(w,M,S){typeof w=="number"||typeof w=="boolean"?M[S]=w:w.isMatrix3?(M[S]=w.elements[0],M[S+1]=w.elements[1],M[S+2]=w.elements[2],M[S+3]=0,M[S+4]=w.elements[3],M[S+5]=w.elements[4],M[S+6]=w.elements[5],M[S+7]=0,M[S+8]=w.elements[6],M[S+9]=w.elements[7],M[S+10]=w.elements[8],M[S+11]=0):ArrayBuffer.isView(w)?M.set(w.subarray(0,M.length-S),S):w.toArray(M,S)}function f(w,M,S,T){let d=w.value,v=M+"_"+S;if(Array.isArray(d)){T[v]===void 0&&(T[v]=[]);let _=T[v],D=!1;for(let C=0;C<d.length;C++)p(d[C],_,C)===!0&&(D=!0);return D}return p(d,T,v)}function p(w,M,S){if(M[S]===void 0)return typeof w=="number"||typeof w=="boolean"?M[S]=w:ArrayBuffer.isView(w)?M[S]=w.slice():M[S]=w.clone(),!0;{let T=M[S];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return M[S]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(T.equals(w)===!1)return T.copy(w),!0}}return!1}function h(w){let M=w.uniforms,S=0,T=16;for(let v=0,_=M.length;v<_;v++){let D=Array.isArray(M[v])?M[v]:[M[v]];for(let C=0,U=D.length;C<U;C++){let I=D[C],k=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(M[v])||Array.isArray(I.value),B=S;for(let K=0,xt=k.length;K<xt;K++){let et=k[K],F=y(et,P),L=S%T,wt=L%F.boundary,lt=L+wt;S+=wt,lt!==0&&T-lt<F.storage&&(S+=T-lt),K===0&&(B=S),S+=F.storage}let V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((S-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let d=S%T;return d>0&&(S+=T-d),w.__size=S,w.__cache={},this}function y(w,M){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=16,S.storage=48):w.isMatrix4?(S.boundary=16,S.storage=64):w.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(S.boundary=16,S.storage=w.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",w),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(w){let M=w.target;M.removeEventListener("dispose",x),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:g}}var GM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function HM(){return is===null&&(is=new lr(GM,16,16,Xs,Ai),is.name="DFG_LUT",is.minFilter=Ln,is.magFilter=Ln,is.wrapS=bi,is.wrapT=bi,is.generateMipmaps=!1,is.needsUpdate=!0),is}var mu=class{constructor(t={}){let{canvas:e=qp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ii}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let y=p,x=new Set([Nc,Dc,Lc]),g=new Set([ii,Ki,oa,pr,Rc,Pc]),w=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,d=null,v=[],_=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,I=null,k=null,P=null,B=null;this._outputColorSpace=Je;let V=0,K=0,xt=null,et=-1,F=null,L=new en,wt=new en,lt=null,rt=new Zt(0),at=0,ot=e.width,Pt=e.height,J=1,Wt=null,re=null,Gt=new en(0,0,ot,Pt),Ot=new en(0,0,ot,Pt),Ht=!1,Dt=new ns,jt=new nc,ue=!1,ae=!1,Xt=new Re,te=new X,ne=new en,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function be(){return xt===null?J:1}let Z=n;function _e(A,q){return e.getContext(A,q)}let me,oe,zt,It,Yt,Jt,N,b,G,ut,Q,Rt,Bt,_t,Ct,Vt,Y,Lt,H,R,O,W,pt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),Z===null){let q="webgl2";if(Z=_e(q,A),Z===null)throw _e(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$()}catch(A){throw e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Ce("WebGLRenderer: "+A.message),A}function $(){me=new Q1(Z),me.init(),O=new UM(Z,me),oe=new H1(Z,me,t,O),zt=new DM(Z,me),oe.reversedDepthBuffer&&f&&zt.buffers.depth.setReversed(!0),k=Z.createFramebuffer(),P=Z.createFramebuffer(),B=Z.createFramebuffer(),It=new n_(Z),Yt=new yM,Jt=new NM(Z,me,zt,Yt,oe,O,It),N=new j1(C),b=new sx(Z),W=new k1(Z,b),G=new t_(Z,b,It,W),ut=new s_(Z,G,b,W,It),Lt=new i_(Z,oe,Jt),Ct=new V1(Yt),Q=new xM(C,N,me,oe,W,Ct),Rt=new zM(C,Yt),Bt=new MM,_t=new EM(me),Y=new z1(C,N,zt,ut,h,l),Vt=new LM(C,ut,oe),pt=new kM(Z,It,oe,zt),H=new G1(Z,me,It),R=new e_(Z,me,It),It.programs=Q.programs,C.capabilities=oe,C.extensions=me,C.properties=Yt,C.renderLists=Bt,C.shadowMap=Vt,C.state=zt,C.info=It}y!==ii&&(D=new a_(y,e.width,e.height,o,s,r));let it=new Uf(C,Z);this.xr=it,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let A=me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(A){A!==void 0&&(J=A,this.setSize(ot,Pt,!1))},this.getSize=function(A){return A.set(ot,Pt)},this.setSize=function(A,q,At=!0){if(it.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=A,Pt=q,e.width=Math.floor(A*J),e.height=Math.floor(q*J),At===!0&&(e.style.width=A+"px",e.style.height=q+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(ot*J,Pt*J).floor()},this.setDrawingBufferSize=function(A,q,At){ot=A,Pt=q,J=At,e.width=Math.floor(A*At),e.height=Math.floor(q*At),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(y===ii){Ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(Gt)},this.setViewport=function(A,q,At,yt){A.isVector4?Gt.set(A.x,A.y,A.z,A.w):Gt.set(A,q,At,yt),zt.viewport(L.copy(Gt).multiplyScalar(be()).round())},this.getScissor=function(A){return A.copy(Ot)},this.setScissor=function(A,q,At,yt){A.isVector4?Ot.set(A.x,A.y,A.z,A.w):Ot.set(A,q,At,yt),zt.scissor(wt.copy(Ot).multiplyScalar(be()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(A){zt.setScissorTest(Ht=A)},this.setOpaqueSort=function(A){Wt=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,At=!0){let yt=0;if(A){let bt=!1;if(xt!==null){let ie=xt.texture.format;bt=x.has(ie)}if(bt){let ie=xt.texture.type,ge=g.has(ie),se=Y.getClearColor(),le=Y.getClearAlpha(),Me=se.r,Pe=se.g,Ge=se.b;ge?(w[0]=Me,w[1]=Pe,w[2]=Ge,w[3]=le,Z.clearBufferuiv(Z.COLOR,0,w)):(M[0]=Me,M[1]=Pe,M[2]=Ge,M[3]=le,Z.clearBufferiv(Z.COLOR,0,M))}else yt|=Z.COLOR_BUFFER_BIT}q&&(yt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),At&&(yt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),yt!==0&&Z.clear(yt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Y.dispose(),Bt.dispose(),_t.dispose(),Jt.dispose(),Yt.dispose(),N.dispose(),ut.dispose(),G.dispose(),W.dispose(),pt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",Tt),it.removeEventListener("sessionend",vt),j.stop()};function gt(A){A.preventDefault(),Za("WebGLRenderer: Context Lost."),U=!0}function Nt(){Za("WebGLRenderer: Context Restored."),U=!1;let A=It.autoReset,q=Vt.enabled,At=Vt.autoUpdate,yt=Vt.needsUpdate,bt=Vt.type;$(),It.autoReset=A,Vt.enabled=q,Vt.autoUpdate=At,Vt.needsUpdate=yt,Vt.type=bt}function mt(A){Ce("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){let q=A.target;q.removeEventListener("dispose",tt),Mt(q)}function Mt(A){nt(A),Yt.remove(A)}function nt(A){let q=Yt.get(A).programs;q!==void 0&&(q.forEach(function(At){Q.releaseProgram(At)}),A.isShaderMaterial&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,At,yt,bt,ie){q===null&&(q=xe);let ge=bt.isMesh&&bt.matrixWorld.determinantAffine()<0,se=tn(A,q,At,yt,bt);zt.setMaterial(yt,ge);let le=At.index,Me=1;if(yt.wireframe===!0){if(le=G.getWireframeAttribute(At),le===void 0)return;Me=2}let Pe=At.drawRange,Ge=At.attributes.position,ve=Pe.start*Me,He=(Pe.start+Pe.count)*Me;ie!==null&&(ve=Math.max(ve,ie.start*Me),He=Math.min(He,(ie.start+ie.count)*Me)),le!==null?(ve=Math.max(ve,0),He=Math.min(He,le.count)):Ge!=null&&(ve=Math.max(ve,0),He=Math.min(He,Ge.count));let wn=He-ve;if(wn<0||wn===1/0)return;W.setup(bt,yt,se,At,le);let De,on=H;if(le!==null&&(De=b.get(le),on=R,on.setIndex(De)),bt.isMesh)yt.wireframe===!0?(zt.setLineWidth(yt.wireframeLinewidth*be()),on.setMode(Z.LINES)):on.setMode(Z.TRIANGLES);else if(bt.isLine){let Tn=yt.linewidth;Tn===void 0&&(Tn=1),zt.setLineWidth(Tn*be()),bt.isLineSegments?on.setMode(Z.LINES):bt.isLineLoop?on.setMode(Z.LINE_LOOP):on.setMode(Z.LINE_STRIP)}else bt.isPoints?on.setMode(Z.POINTS):bt.isSprite&&on.setMode(Z.TRIANGLES);if(bt.isBatchedMesh)if(me.get("WEBGL_multi_draw"))on.renderMultiDraw(bt._multiDrawStarts,bt._multiDrawCounts,bt._multiDrawCount);else{let Tn=bt._multiDrawStarts,ye=bt._multiDrawCounts,Mn=bt._multiDrawCount,Ze=le?b.get(le).bytesPerElement:1,Ji=Yt.get(yt).currentProgram.getUniforms();for(let Nn=0;Nn<Mn;Nn++)Ji.setValue(Z,"_gl_DrawID",Nn),on.render(Tn[Nn]/Ze,ye[Nn])}else if(bt.isInstancedMesh)on.renderInstances(ve,wn,bt.count);else if(At.isInstancedBufferGeometry){let Tn=At._maxInstanceCount!==void 0?At._maxInstanceCount:1/0,ye=Math.min(At.instanceCount,Tn);on.renderInstances(ve,wn,ye)}else on.render(ve,wn)};function Ut(A,q,At,yt){I!==null&&A.isNodeMaterial&&I.setObject(yt,A),ue===!0&&Ct.setState(A,At,!1),A.transparent===!0&&A.side===Ye&&A.forceSinglePass===!1?(A.side=$n,A.needsUpdate=!0,fe(A,q,yt),A.side=Gn,A.needsUpdate=!0,fe(A,q,yt),A.side=Ye):fe(A,q,yt)}this.compile=function(A,q,At=null){At===null&&(At=A),I!==null&&I.renderStart(A,q,At),d=_t.get(At),d.init(q),_.push(d),At.traverseVisible(function(bt){bt.isLight&&bt.layers.test(q.layers)&&(d.pushLight(bt),bt.castShadow&&d.pushShadow(bt))}),A!==At&&A.traverseVisible(function(bt){bt.isLight&&bt.layers.test(q.layers)&&(d.pushLight(bt),bt.castShadow&&d.pushShadow(bt))}),d.setupLights(),I!==null&&I.updateLights(d.state.lightsArray),ae=this.localClippingEnabled,ue=Ct.init(this.clippingPlanes,ae),ue===!0&&Ct.setGlobalState(this.clippingPlanes,q),I!==null&&Vt.render(d.state.shadowsArray,At,q);let yt=new Set;return A.traverse(function(bt){if(!(bt.isMesh||bt.isPoints||bt.isLine||bt.isSprite))return;let ie=bt.material;if(ie)if(Array.isArray(ie))for(let ge=0;ge<ie.length;ge++){let se=ie[ge];Ut(se,At,q,bt),yt.add(se)}else Ut(ie,At,q,bt),yt.add(ie)}),d=_.pop(),I!==null&&I.renderEnd(),yt},this.compileAsync=function(A,q,At=null){let yt=this.compile(A,q,At);return new Promise(bt=>{function ie(){if(yt.forEach(function(ge){let le=Yt.get(ge).currentProgram;(le===void 0||le.isReady())&&yt.delete(ge)}),yt.size===0){bt(A);return}setTimeout(ie,10)}me.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let ft=null;function st(A){ft&&ft(A)}function Tt(){j.stop()}function vt(){j.start()}let j=new E0;j.setAnimationLoop(st),typeof self<"u"&&j.setContext(self),this.setAnimationLoop=function(A){ft=A,it.setAnimationLoop(A),A===null?j.stop():j.start()},it.addEventListener("sessionstart",Tt),it.addEventListener("sessionend",vt),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){Ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;I!==null&&I.renderStart(A,q);let At=it.enabled===!0&&it.isPresenting===!0,yt=D!==null&&(xt===null||At)&&D.begin(C,xt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(q),q=it.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,q,xt),d=_t.get(A,_.length),d.init(q),d.state.textureUnits=Jt.getTextureUnits(),_.push(d),Xt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?jt.setFromArrayCamera(q):Dt.setFromProjectionMatrix(Xt,Ri,q.reversedDepth),ae=this.localClippingEnabled,ue=Ct.init(this.clippingPlanes,ae),T=Bt.get(A,v.length),T.init(),v.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let ge=C.xr.getDepthSensingMesh();ge!==null&&ct(ge,q,-1/0,C.sortObjects)}ct(A,q,0,C.sortObjects),T.finish(),I!==null&&I.updateLights(d.state.lightsArray),C.sortObjects===!0&&T.sort(Wt,re),pe=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,pe&&Y.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Ct.beginShadows();let bt=d.state.shadowsArray;if(Vt.render(bt,A,q),ue===!0&&Ct.endShadows(),(yt&&D.hasRenderPass())===!1){let ge=T.opaque,se=T.transmissive;if(d.setupLights(),q.isArrayCamera){let le=q.cameras;if(se.length>0)for(let Me=0,Pe=le.length;Me<Pe;Me++){let Ge=le[Me];Kt(ge,se,A,Ge)}pe&&Y.render(A);for(let Me=0,Pe=le.length;Me<Pe;Me++){let Ge=le[Me];kt(T,A,Ge,Ge.viewport)}}else se.length>0&&Kt(ge,se,A,q),pe&&Y.render(A),kt(T,A,q)}xt!==null&&K===0&&(Jt.updateMultisampleRenderTarget(xt),Jt.updateRenderTargetMipmap(xt)),yt&&D.end(C),A.isScene===!0&&A.onAfterRender(C,A,q),W.resetDefaultState(),et=-1,F=null,_.pop(),_.length>0?(d=_[_.length-1],Jt.setTextureUnits(d.state.textureUnits),ue===!0&&Ct.setGlobalState(C.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,I!==null&&I.renderEnd()};function ct(A,q,At,yt){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)At=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){let ge=q.isArrayCamera?jt:Dt;if(!A.frustumCulled||A.intersectsFrustum(ge)){yt&&ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Xt);let se=ut.update(A),le=A.material;le.visible&&T.push(A,se,le,At,ne.z,null,q)}}else if(A.isMesh||A.isLine||A.isPoints){let ge=q.isArrayCamera?jt:Dt;if(!A.frustumCulled||A.intersectsFrustum(ge)){let se=ut.update(A),le=A.material;if(yt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ne.copy(A.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),ne.copy(se.boundingSphere.center)),ne.applyMatrix4(A.matrixWorld).applyMatrix4(Xt)),Array.isArray(le)){let Me=se.groups;for(let Pe=0,Ge=Me.length;Pe<Ge;Pe++){let ve=Me[Pe],He=le[ve.materialIndex];He&&He.visible&&T.push(A,se,He,At,ne.z,ve,q)}}else le.visible&&T.push(A,se,le,At,ne.z,null,q)}}}let ie=A.children;for(let ge=0,se=ie.length;ge<se;ge++)ct(ie[ge],q,At,yt)}function kt(A,q,At,yt){let{opaque:bt,transmissive:ie,transparent:ge}=A;d.setupLightsView(At),ue===!0&&Ct.setGlobalState(C.clippingPlanes,At),yt&&zt.viewport(L.copy(yt)),bt.length>0&&$t(bt,q,At),ie.length>0&&$t(ie,q,At),ge.length>0&&$t(ge,q,At),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function Kt(A,q,At,yt){if((At.isScene===!0?At.overrideMaterial:null)!==null)return;if(d.state.transmissionRenderTarget[yt.id]===void 0){let ve=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");d.state.transmissionRenderTarget[yt.id]=new Zn(1,1,{generateMipmaps:!0,type:ve?Ai:ii,minFilter:_s,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let ie=d.state.transmissionRenderTarget[yt.id],ge=yt.viewport||L;ie.setSize(ge.z*C.transmissionResolutionScale,ge.w*C.transmissionResolutionScale);let se=C.getRenderTarget(),le=C.getActiveCubeFace(),Me=C.getActiveMipmapLevel();C.setRenderTarget(ie),C.getClearColor(rt),at=C.getClearAlpha(),at<1&&C.setClearColor(16777215,.5),C.clear(),pe&&Y.render(At);let Pe=C.toneMapping;C.toneMapping=Ui;let Ge=yt.viewport;if(yt.viewport!==void 0&&(yt.viewport=void 0),d.setupLightsView(yt),ue===!0&&Ct.setGlobalState(C.clippingPlanes,yt),$t(A,At,yt),Jt.updateMultisampleRenderTarget(ie),Jt.updateRenderTargetMipmap(ie),me.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let He=0,wn=q.length;He<wn;He++){let De=q[He],{object:on,geometry:Tn,material:ye,group:Mn}=De;if(ye.side===Ye&&on.layers.test(yt.layers)){let Ze=ye.side;ye.side=$n,ye.needsUpdate=!0,qt(on,At,yt,Tn,ye,Mn),ye.side=Ze,ye.needsUpdate=!0,ve=!0}}ve===!0&&(Jt.updateMultisampleRenderTarget(ie),Jt.updateRenderTargetMipmap(ie))}C.setRenderTarget(se,le,Me),C.setClearColor(rt,at),Ge!==void 0&&(yt.viewport=Ge),C.toneMapping=Pe}function $t(A,q,At){let yt=q.isScene===!0?q.overrideMaterial:null;for(let bt=0,ie=A.length;bt<ie;bt++){let ge=A[bt],{object:se,geometry:le,group:Me}=ge,Pe=ge.material;Pe.allowOverride===!0&&yt!==null&&(Pe=yt),se.layers.test(At.layers)&&qt(se,q,At,le,Pe,Me)}}function qt(A,q,At,yt,bt,ie){I!==null&&bt.isNodeMaterial&&I.setObject(A,bt),A.onBeforeRender(C,q,At,yt,bt,ie),A.modelViewMatrix.multiplyMatrices(At.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),bt.onBeforeRender(C,q,At,yt,A,ie),bt.transparent===!0&&bt.side===Ye&&bt.forceSinglePass===!1?(bt.side=$n,bt.needsUpdate=!0,C.renderBufferDirect(At,q,yt,bt,A,ie),bt.side=Gn,bt.needsUpdate=!0,C.renderBufferDirect(At,q,yt,bt,A,ie),bt.side=Ye):C.renderBufferDirect(At,q,yt,bt,A,ie),A.onAfterRender(C,q,At,yt,bt,ie)}function Qt(A){let q=0;for(let At of A)At.texture!==null&&q++;return q}function fe(A,q,At){q.isScene!==!0&&(q=xe);let yt=Yt.get(A),bt=d.state.lights,ie=d.state.shadowsArray,ge=bt.state.version,se=Q.getParameters(A,bt.state,ie,q,At,d.state.lightProbeGridArray),le=Q.getProgramCacheKey(se),Me=yt.programs;yt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,yt.fog=q.fog;let Pe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;yt.envMap=N.get(A.envMap||yt.environment,Pe),yt.envMapRotation=yt.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Me===void 0&&(A.addEventListener("dispose",tt),Me=new Map,yt.programs=Me,yt.programVariants=new Map);let Ge=Me.get(le);if(Ge!==void 0){if(yt.currentProgram===Ge&&yt.lightsStateVersion===ge)return $e(A,se),Ge}else se.uniforms=Q.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,At,se),A.onBeforeCompile(se,C),Ge=Q.acquireProgram(se,le),Me.set(le,Ge),yt.uniforms=se.uniforms;let ve=yt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ve.clippingPlanes=Ct.uniform),$e(A,se),yt.needsLights=sn(A),yt.lightsStateVersion=ge,yt.needsLights&&(ve.ambientLightColor.value=bt.state.ambient,ve.lightProbe.value=bt.state.probe,ve.sunLights.value=bt.state.sun,ve.sunLightShadows.value=bt.state.sunShadow,ve.directionalLights.value=bt.state.directional,ve.directionalLightShadows.value=bt.state.directionalShadow,ve.spotLights.value=bt.state.spot,ve.spotLightShadows.value=bt.state.spotShadow,ve.rectAreaLights.value=bt.state.rectArea,ve.ltc_1.value=bt.state.rectAreaLTC1,ve.ltc_2.value=bt.state.rectAreaLTC2,ve.pointLights.value=bt.state.point,ve.pointLightShadows.value=bt.state.pointShadow,ve.hemisphereLights.value=bt.state.hemi,ve.sunShadowMatrix.value=bt.state.sunShadowMatrix,ve.sunShadowCascade.value=bt.state.sunShadowCascade,ve.directionalShadowMatrix.value=bt.state.directionalShadowMatrix,ve.spotLightMatrix.value=bt.state.spotLightMatrix,ve.spotLightMap.value=bt.state.spotLightMap,ve.pointShadowMatrix.value=bt.state.pointShadowMatrix),yt.numLightProbeGrids=Qt(d.state.lightProbeGridArray),yt.currentProgram=Ge,yt.uniformsList=null,Ge}function Se(A,q,At,yt,bt){let ie=Yt.get(A),ge=ie.currentProgram.id+","+yt+","+bt,se=ie.programVariants.get(ge);return se===void 0?(se=fe(A,q,At),ie.programVariants.set(ge,se)):(ie.currentProgram=se,ie.uniformsList=null,ie.outputColorSpace=yt,ie.toneMapping=bt),se}function we(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=ca.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function $e(A,q){let At=Yt.get(A);At.outputColorSpace=q.outputColorSpace,At.batching=q.batching,At.batchingColor=q.batchingColor,At.instancing=q.instancing,At.instancingColor=q.instancingColor,At.instancingMorph=q.instancingMorph,At.skinning=q.skinning,At.morphTargets=q.morphTargets,At.morphNormals=q.morphNormals,At.morphColors=q.morphColors,At.morphTargetsCount=q.morphTargetsCount,At.numClippingPlanes=q.numClippingPlanes,At.numIntersection=q.numClipIntersection,At.vertexAlphas=q.vertexAlphas,At.vertexTangents=q.vertexTangents,At.toneMapping=q.toneMapping}function tn(A,q,At,yt,bt){q.isScene!==!0&&(q=xe),Jt.resetTextureUnits();let ie=q.fog,ge=yt.isMeshStandardMaterial||yt.isMeshLambertMaterial||yt.isMeshPhongMaterial?q.environment:null,se=xt===null?C.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:qe.workingColorSpace,le=yt.isMeshStandardMaterial||yt.isMeshLambertMaterial&&!yt.envMap||yt.isMeshPhongMaterial&&!yt.envMap,Me=N.get(yt.envMap||ge,le),Pe=yt.vertexColors===!0&&!!At.attributes.color&&At.attributes.color.itemSize===4,Ge=!!At.attributes.tangent&&(!!yt.normalMap||yt.anisotropy>0),ve=!!At.morphAttributes.position,He=!!At.morphAttributes.normal,wn=!!At.morphAttributes.color,De=Ui;yt.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(De=C.toneMapping);let on=At.morphAttributes.position||At.morphAttributes.normal||At.morphAttributes.color,Tn=on!==void 0?on.length:0,ye=Yt.get(yt),Mn=d.state.lights;if(ue===!0&&(ae===!0||A!==F)){let ln=A===F&&yt.id===et;Ct.setState(yt,A,ln)}let Ze=!1,Ji=!1;yt.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==Mn.state.version||bt.isBatchedMesh&&ye.batching===!1||!bt.isBatchedMesh&&ye.batching===!0||bt.isBatchedMesh&&ye.batchingColor===!0&&bt._colorsTexture===null||bt.isBatchedMesh&&ye.batchingColor===!1&&bt._colorsTexture!==null||bt.isInstancedMesh&&ye.instancing===!1||!bt.isInstancedMesh&&ye.instancing===!0||bt.isSkinnedMesh&&ye.skinning===!1||!bt.isSkinnedMesh&&ye.skinning===!0||bt.isInstancedMesh&&ye.instancingColor===!0&&bt.instanceColor===null||bt.isInstancedMesh&&ye.instancingColor===!1&&bt.instanceColor!==null||bt.isInstancedMesh&&ye.instancingMorph===!0&&bt.morphTexture===null||bt.isInstancedMesh&&ye.instancingMorph===!1&&bt.morphTexture!==null||ye.envMap!==Me||yt.fog===!0&&ye.fog!==ie||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Ct.numPlanes||ye.numIntersection!==Ct.numIntersection)||ye.vertexAlphas!==Pe||ye.vertexTangents!==Ge||ye.morphTargets!==ve||ye.morphNormals!==He||ye.morphColors!==wn||ye.morphTargetsCount!==Tn||ye.numLightProbeGrids!==Qt(d.state.lightProbeGridArray)?Ze=!0:(ye.outputColorSpace!==se||ye.toneMapping!==De)&&(Ji=!0):(Ze=!0,ye.__version=yt.version);let Nn=ye.currentProgram;(Ze===!0||Ji===!0)&&(Nn=Ji===!0?Se(yt,q,bt,se,De):fe(yt,q,bt),I&&yt.isNodeMaterial&&I.onUpdateProgram(yt,Nn,ye));let jn=!1,Oi=!1,ji=!1,Fe=Nn.getUniforms(),Un=ye.uniforms;if(zt.useProgram(Nn.program)&&(jn=!0,Oi=!0,ji=!0),yt.id!==et&&(et=yt.id,Oi=!0),jn||F!==A){zt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Fe.setValue(Z,"projectionMatrix",A.projectionMatrix),Fe.setValue(Z,"viewMatrix",A.matrixWorldInverse);let Pn=Fe.map.cameraPosition;Pn!==void 0&&Pn.setValue(Z,te.setFromMatrixPosition(A.matrixWorld)),oe.logarithmicDepthBuffer&&Fe.setValue(Z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(yt.isMeshPhongMaterial||yt.isMeshToonMaterial||yt.isMeshLambertMaterial||yt.isMeshBasicMaterial||yt.isMeshStandardMaterial||yt.isShaderMaterial)&&Fe.setValue(Z,"isOrthographic",A.isOrthographicCamera===!0),F!==A&&(F=A,Oi=!0,ji=!0)}if(ye.needsLights&&(Mn.state.sunShadowMap.length>0&&Fe.setValue(Z,"sunShadowMap",Mn.state.sunShadowMap,Jt),Mn.state.directionalShadowMap.length>0&&Fe.setValue(Z,"directionalShadowMap",Mn.state.directionalShadowMap,Jt),Mn.state.spotShadowMap.length>0&&Fe.setValue(Z,"spotShadowMap",Mn.state.spotShadowMap,Jt),Mn.state.pointShadowMap.length>0&&Fe.setValue(Z,"pointShadowMap",Mn.state.pointShadowMap,Jt)),bt.isSkinnedMesh){Fe.setOptional(Z,bt,"bindMatrix"),Fe.setOptional(Z,bt,"bindMatrixInverse");let ln=bt.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Fe.setValue(Z,"boneTexture",ln.boneTexture,Jt))}bt.isBatchedMesh&&(Fe.setOptional(Z,bt,"batchingTexture"),Fe.setValue(Z,"batchingTexture",bt._matricesTexture,Jt),Fe.setOptional(Z,bt,"batchingIdTexture"),Fe.setValue(Z,"batchingIdTexture",bt._indirectTexture,Jt),Fe.setOptional(Z,bt,"batchingColorTexture"),bt._colorsTexture!==null&&Fe.setValue(Z,"batchingColorTexture",bt._colorsTexture,Jt));let ui=At.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&Lt.update(bt,At,Nn),(Oi||ye.receiveShadow!==bt.receiveShadow)&&(ye.receiveShadow=bt.receiveShadow,Fe.setValue(Z,"receiveShadow",bt.receiveShadow)),(yt.isMeshStandardMaterial||yt.isMeshLambertMaterial||yt.isMeshPhongMaterial)&&yt.envMap===null&&q.environment!==null&&(Un.envMapIntensity.value=q.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=HM()),Oi){if(Fe.setValue(Z,"toneMappingExposure",C.toneMappingExposure),ye.needsLights&&We(Un,ji),ie&&yt.fog===!0&&Rt.refreshFogUniforms(Un,ie),Rt.refreshMaterialUniforms(Un,yt,J,Pt,d.state.transmissionRenderTarget[A.id]),ye.needsLights&&ye.numLightProbeGrids>0){let ln=S,Pn=0;for(let ri of d.state.lightProbeGridArray)ri.texture!==null&&(ln.textures[Pn]=ri.texture,ln.min[Pn]=ri.boundingBox.min,ln.max[Pn]=ri.boundingBox.max,ln.resolution[Pn]=ri.resolution,Pn++);for(let ri in ln)ln[ri].length=Pn;Un.probesSH.value=ln.textures,Un.probesMin.value=ln.min,Un.probesMax.value=ln.max,Un.probesResolution.value=ln.resolution}ca.upload(Z,we(ye),Un,Jt)}if(yt.isShaderMaterial&&yt.uniformsNeedUpdate===!0&&(ca.upload(Z,we(ye),Un,Jt),yt.uniformsNeedUpdate=!1),yt.isSpriteMaterial&&Fe.setValue(Z,"center",bt.center),Fe.setValue(Z,"modelViewMatrix",bt.modelViewMatrix),Fe.setValue(Z,"normalMatrix",bt.normalMatrix),Fe.setValue(Z,"modelMatrix",bt.matrixWorld),yt.uniformsGroups!==void 0){let ln=yt.uniformsGroups;for(let Pn=0,ri=ln.length;Pn<ri;Pn++){let va=ln[Pn];pt.update(va,Nn),pt.bind(va,Nn)}}return Nn}function We(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.sunLights.needsUpdate=q,A.sunLightShadows.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function sn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return xt},this.setRenderTargetTextures=function(A,q,At){let yt=Yt.get(A);yt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,yt.__autoAllocateDepthBuffer===!1&&(yt.__useRenderToTexture=!1),Yt.get(A.texture).__webglTexture=q,Yt.get(A.depthTexture).__webglTexture=yt.__autoAllocateDepthBuffer?void 0:At,yt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){let At=Yt.get(A);At.__webglFramebuffer=q,At.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,At=0){xt=A,V=q,K=At;let yt=null,bt=!1,ie=!1;if(A){let se=Yt.get(A);if(se.__useDefaultFramebuffer!==void 0){zt.bindFramebuffer(Z.FRAMEBUFFER,se.__webglFramebuffer),L.copy(A.viewport),wt.copy(A.scissor),lt=A.scissorTest,zt.viewport(L),zt.scissor(wt),zt.setScissorTest(lt),et=-1;return}else if(se.__webglFramebuffer===void 0)Jt.setupRenderTarget(A);else if(se.__hasExternalTextures)Jt.rebindTextures(A,Yt.get(A.texture).__webglTexture,Yt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Pe=A.depthTexture;if(se.__boundDepthTexture!==Pe){if(Pe!==null&&Yt.has(Pe)&&(A.width!==Pe.image.width||A.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(A)}}let le=A.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(ie=!0);let Me=Yt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Me[q])?yt=Me[q][At]:yt=Me[q],bt=!0):A.samples>0&&Jt.useMultisampledRTT(A)===!1?yt=Yt.get(A).__webglMultisampledFramebuffer:Array.isArray(Me)?yt=Me[At]:yt=Me,L.copy(A.viewport),wt.copy(A.scissor),lt=A.scissorTest}else L.copy(Gt).multiplyScalar(J).floor(),wt.copy(Ot).multiplyScalar(J).floor(),lt=Ht;if(At!==0&&(yt=k),zt.bindFramebuffer(Z.FRAMEBUFFER,yt)&&zt.drawBuffers(A,yt),zt.viewport(L),zt.scissor(wt),zt.setScissorTest(lt),bt){let se=Yt.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+q,se.__webglTexture,At)}else if(ie){let se=q;for(let le=0;le<A.textures.length;le++){let Me=Yt.get(A.textures[le]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+le,Me.__webglTexture,At,se)}}else if(A!==null&&At!==0){let se=Yt.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,se.__webglTexture,At)}et=-1};function Xn(A){let q=Yt.get(A);return(q.__readFormat!==A.format||q.__readType!==A.type)&&(q.__readFormat=A.format,q.__readType=A.type,q.__formatReadable=oe.textureFormatReadable(A.format),q.__typeReadable=oe.textureTypeReadable(A.type)),q}this.readRenderTargetPixels=function(A,q,At,yt,bt,ie,ge,se=0){if(!(A&&A.isWebGLRenderTarget)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=Yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ge!==void 0&&(le=le[ge],Array.isArray(le)&&(le=le[0])),le){zt.bindFramebuffer(Z.FRAMEBUFFER,le);try{let Me=A.textures[se],Pe=Me.format,Ge=Me.type;A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+se);let ve=Xn(Me);if(ve.__formatReadable===!1){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-yt&&At>=0&&At<=A.height-bt&&Z.readPixels(q,At,yt,bt,O.convert(Pe),O.convert(Ge),ie)}finally{let Me=xt!==null?Yt.get(xt).__webglFramebuffer:null;zt.bindFramebuffer(Z.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(A,q,At,yt,bt,ie,ge,se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=Yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ge!==void 0&&(le=le[ge],Array.isArray(le)&&(le=le[0])),le)if(q>=0&&q<=A.width-yt&&At>=0&&At<=A.height-bt){zt.bindFramebuffer(Z.FRAMEBUFFER,le);let Me=A.textures[se],Pe=Me.format,Ge=Me.type;A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+se);let ve=Xn(Me);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,He),Z.bufferData(Z.PIXEL_PACK_BUFFER,ie.byteLength,Z.STREAM_READ),Z.readPixels(q,At,yt,bt,O.convert(Pe),O.convert(Ge),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let wn=xt!==null?Yt.get(xt).__webglFramebuffer:null;zt.bindFramebuffer(Z.FRAMEBUFFER,wn);let De=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Zp(Z,De,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,He),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,ie),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(He),Z.deleteSync(De),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,At=0){let yt=Math.pow(2,-At),bt=Math.floor(A.image.width*yt),ie=Math.floor(A.image.height*yt),ge=q!==null?q.x:0,se=q!==null?q.y:0;Jt.setTexture2D(A,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,At,0,0,ge,se,bt,ie),zt.unbindTexture()},this.copyTextureToTexture=function(A,q,At=null,yt=null,bt=0,ie=0){let ge,se,le,Me,Pe,Ge,ve,He,wn,De=A.isCompressedTexture?A.mipmaps[ie]:A.image;if(At!==null)ge=At.max.x-At.min.x,se=At.max.y-At.min.y,le=At.isBox3?At.max.z-At.min.z:1,Me=At.min.x,Pe=At.min.y,Ge=At.isBox3?At.min.z:0;else{let Fe=Math.pow(2,-bt);ge=Math.floor(De.width*Fe),se=Math.floor(De.height*Fe),A.isDataArrayTexture?le=De.depth:A.isData3DTexture?le=Math.floor(De.depth*Fe):le=1,Me=0,Pe=0,Ge=0}yt!==null?(ve=yt.x,He=yt.y,wn=yt.z):(ve=0,He=0,wn=0);let on=O.convert(q.format),Tn=O.convert(q.type),ye;q.isData3DTexture?(Jt.setTexture3D(q,0),ye=Z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Jt.setTexture2DArray(q,0),ye=Z.TEXTURE_2D_ARRAY):(Jt.setTexture2D(q,0),ye=Z.TEXTURE_2D),zt.activeTexture(Z.TEXTURE0),zt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,q.flipY),zt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),zt.pixelStorei(Z.UNPACK_ALIGNMENT,q.unpackAlignment);let Mn=zt.getParameter(Z.UNPACK_ROW_LENGTH),Ze=zt.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ji=zt.getParameter(Z.UNPACK_SKIP_PIXELS),Nn=zt.getParameter(Z.UNPACK_SKIP_ROWS),jn=zt.getParameter(Z.UNPACK_SKIP_IMAGES);zt.pixelStorei(Z.UNPACK_ROW_LENGTH,De.width),zt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,De.height),zt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Me),zt.pixelStorei(Z.UNPACK_SKIP_ROWS,Pe),zt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ge);let Oi=A.isDataArrayTexture||A.isData3DTexture,ji=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){let Fe=Yt.get(A),Un=Yt.get(q),ui=Yt.get(Fe.__renderTarget),ln=Yt.get(Un.__renderTarget);zt.bindFramebuffer(Z.READ_FRAMEBUFFER,ui.__webglFramebuffer),zt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,ln.__webglFramebuffer);for(let Pn=0;Pn<le;Pn++)Oi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Yt.get(A).__webglTexture,bt,Ge+Pn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Yt.get(q).__webglTexture,ie,wn+Pn)),Z.blitFramebuffer(Me,Pe,Me+ge,Pe+se,ve,He,ve+ge,He+se,Z.DEPTH_BUFFER_BIT,Z.NEAREST);zt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),zt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(bt!==0||A.isRenderTargetTexture||Yt.has(A)){let Fe=Yt.get(A),Un=Yt.get(q);zt.bindFramebuffer(Z.READ_FRAMEBUFFER,P),zt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,B);for(let ui=0;ui<le;ui++)Oi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Fe.__webglTexture,bt,Ge+ui):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Fe.__webglTexture,bt),ji?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Un.__webglTexture,ie,wn+ui):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Un.__webglTexture,ie),bt!==0?Z.blitFramebuffer(Me,Pe,Me+ge,Pe+se,ve,He,ve+ge,He+se,Z.COLOR_BUFFER_BIT,Z.NEAREST):ji?Z.copyTexSubImage3D(ye,ie,ve,He,wn+ui,Me,Pe,ge,se):Z.copyTexSubImage2D(ye,ie,ve,He,Me,Pe,ge,se);zt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),zt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else ji?A.isDataTexture||A.isData3DTexture?Z.texSubImage3D(ye,ie,ve,He,wn,ge,se,le,on,Tn,De.data):q.isCompressedArrayTexture?Z.compressedTexSubImage3D(ye,ie,ve,He,wn,ge,se,le,on,De.data):Z.texSubImage3D(ye,ie,ve,He,wn,ge,se,le,on,Tn,De):A.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ie,ve,He,ge,se,on,Tn,De.data):A.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,ie,ve,He,De.width,De.height,on,De.data):Z.texSubImage2D(Z.TEXTURE_2D,ie,ve,He,ge,se,on,Tn,De);zt.pixelStorei(Z.UNPACK_ROW_LENGTH,Mn),zt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ze),zt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ji),zt.pixelStorei(Z.UNPACK_SKIP_ROWS,Nn),zt.pixelStorei(Z.UNPACK_SKIP_IMAGES,jn),ie===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Z.generateMipmap(ye),zt.unbindTexture()},this.initRenderTarget=function(A){Yt.get(A).__webglFramebuffer===void 0&&Jt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Jt.setTextureCube(A,0):A.isData3DTexture?Jt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Jt.setTexture2DArray(A,0):Jt.setTexture2D(A,0),zt.unbindTexture()},this.resetState=function(){V=0,K=0,xt=null,zt.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(t),e.unpackColorSpace=qe._getUnpackColorSpace()}};var B0={type:"change"},Of={type:"start"},k0={type:"end"},xu=new Bs,z0=new Mi,VM=Math.cos(70*Sn.DEG2RAD),Wn=new X,pi=2*Math.PI,nn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ff=1e-6,yu=class extends Mo{constructor(t,e=null){super(t,e),this.state=nn.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hs.ROTATE,MIDDLE:Hs.DOLLY,RIGHT:Hs.PAN},this.touches={ONE:Vs.ROTATE,TWO:Vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new Rn,this._lastTargetPosition=new X,this._quat=new Rn().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ia,this._sphericalDelta=new ia,this._scale=1,this._panOffset=new X,this._rotateStart=new ee,this._rotateEnd=new ee,this._rotateDelta=new ee,this._panStart=new ee,this._panEnd=new ee,this._panDelta=new ee,this._dollyStart=new ee,this._dollyEnd=new ee,this._dollyDelta=new ee,this._dollyDirection=new X,this._mouse=new ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=XM.bind(this),this._onPointerDown=WM.bind(this),this._onPointerUp=YM.bind(this),this._onContextMenu=QM.bind(this),this._onMouseWheel=ZM.bind(this),this._onKeyDown=$M.bind(this),this._onTouchStart=JM.bind(this),this._onTouchMove=jM.bind(this),this._onMouseDown=qM.bind(this),this._onMouseMove=KM.bind(this),this._interceptControlDown=t2.bind(this),this._interceptControlUp=e2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=nn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(B0),this.update(),this.state=nn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Wn.copy(e).sub(this.target),Wn.applyQuaternion(this._quat),this._spherical.setFromVector3(Wn),this.autoRotate&&this.state===nn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=pi:n>Math.PI&&(n-=pi),s<-Math.PI?s+=pi:s>Math.PI&&(s-=pi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Wn.setFromSpherical(this._spherical),Wn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Wn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Wn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new X(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new X(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Wn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(xu.origin.copy(this.object.position),xu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xu.direction))<VM?this.object.lookAt(this.target):(z0.setFromNormalAndCoplanarPoint(this.object.up,this.target),xu.intersectPlane(z0,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ff||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ff||this._lastTargetPosition.distanceToSquared(this.target)>Ff?(this.dispatchEvent(B0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pi/60*this.autoRotateSpeed*t:pi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Wn.setFromMatrixColumn(e,0),Wn.multiplyScalar(-t),this._panOffset.add(Wn)}_panUp(t,e){this.screenSpacePanning===!0?Wn.setFromMatrixColumn(e,1):(Wn.setFromMatrixColumn(e,0),Wn.crossVectors(this.object.up,Wn)),Wn.multiplyScalar(t),this._panOffset.add(Wn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Wn.copy(s).sub(this.target);let r=Wn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ee,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function WM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function XM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function YM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(k0),this.state=nn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function qM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=nn.DOLLY;break;case Hs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=nn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=nn.ROTATE}break;case Hs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=nn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=nn.PAN}break;default:this.state=nn.NONE}this.state!==nn.NONE&&this.dispatchEvent(Of)}function KM(i){switch(this.state){case nn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case nn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case nn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ZM(i){this.enabled===!1||this.enableZoom===!1||this.state!==nn.NONE||(i.preventDefault(),this.dispatchEvent(Of),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(k0))}function $M(i){this.enabled!==!1&&this._handleKeyDown(i)}function JM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Vs.ROTATE:if(this.enableRotate===!1){this.state=nn.NONE;break}this._handleTouchStartRotate(i),this.state=nn.TOUCH_ROTATE;break;case Vs.PAN:if(this.enablePan===!1){this.state=nn.NONE;break}this._handleTouchStartPan(i),this.state=nn.TOUCH_PAN;break;default:this.state=nn.NONE}break;case 2:switch(this.touches.TWO){case Vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=nn.TOUCH_DOLLY_PAN;break;case Vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=nn.TOUCH_DOLLY_ROTATE;break;default:this.state=nn.NONE}break;default:this.state=nn.NONE}this.state!==nn.NONE&&this.dispatchEvent(Of)}function jM(i){switch(this._trackPointer(i),this.state){case nn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case nn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case nn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case nn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=nn.NONE}}function QM(i){this.enabled!==!1&&i.preventDefault()}function t2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function e2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Um=Id(H0(),1);var Jn=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;var mi={transparent:!0,depthWrite:!1,blending:gn,blendSrcAlpha:So,blendDstAlpha:So},Fo=`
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
`;function V0(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new Zt("#02b4f5")},uC2:{value:new Zt("#f8fafc")},uC3:{value:new Zt("#02b4f5")},uPal:{value:Array.from({length:8},()=>new Zt("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStageCol:{value:new Zt("#02b4f5")},uWarmHeat:{value:0},uBeamSweep:{value:0},uStrobeK:{value:0},uBlackout:{value:0},uHdr:{value:0},uStand:{value:1},uHouse:{value:0},uSkipA:{value:[1e9,1e9,1e9]},uSkipB:{value:[1e9,1e9,1e9]}}}function W0(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function X0(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function n2(){let i=new dn;return i.setAttribute("position",new Ve([-1,-1,0,3,-1,0,-1,3,0],3)),i.setAttribute("uv",new Ve([0,0,2,0,0,2],2)),i}var Oo=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,i2=`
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
`,s2=`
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
`,r2=`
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
`,a2=`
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
`,o2=`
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
`;function Y0(i,{mobile:t=!1}={}){let e=i.getContext(),n=!!i.capabilities.isWebGL2,s=!1;try{let I=e.getExtension("WEBGL_debug_renderer_info"),k=String(I?e.getParameter(I.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)||"");s=/swiftshader|llvmpipe|software|mesa offscreen/i.test(k)}catch{}let r=n&&!!(e.getExtension("EXT_color_buffer_half_float")||e.getExtension("EXT_color_buffer_float")),a=!s&&r,o=r?Ai:ii,l=new fr(-1,1,1,-1,0,1),c=new or,u=n2(),m=new Ae({uniforms:{tSrc:{value:null},uTexel:{value:new ee},uThreshold:{value:.88},uKnee:{value:.36}},vertexShader:Oo,fragmentShader:i2,depthTest:!1,depthWrite:!1}),f=new Ae({uniforms:{tSrc:{value:null},uTexel:{value:new ee}},vertexShader:Oo,fragmentShader:s2,depthTest:!1,depthWrite:!1}),p=new Ae({uniforms:{tSrc:{value:null},tPrev:{value:null},uTexel:{value:new ee},uWeight:{value:.85}},vertexShader:Oo,fragmentShader:r2,depthTest:!1,depthWrite:!1}),h=new Ae({uniforms:{tSrc:{value:null},uTexel:{value:new ee},uPass:{value:0}},vertexShader:Oo,fragmentShader:a2,depthTest:!1,depthWrite:!1}),y=new Ae({uniforms:{tScene:{value:null},tBloom:{value:null},tStreak:{value:null},uBloomStrength:{value:.58},uStreakStrength:{value:.32},uExposure:{value:1.12},uVignette:{value:.14},uShow:{value:1}},vertexShader:Oo,fragmentShader:o2,depthTest:!1,depthWrite:!1}),x=new he(u,y);x.frustumCulled=!1,c.add(x);let g=null,w=[],M=[],S=null,T=null,d=0,v=0;function _(I,k,P={}){return new Zn(Math.max(1,I),Math.max(1,k),{type:o,minFilter:Ln,magFilter:Ln,wrapS:bi,wrapT:bi,depthBuffer:!!P.depth,stencilBuffer:!1,samples:P.samples||0})}function D(I,k){if(!a||(I=Math.max(2,Math.floor(I)),k=Math.max(2,Math.floor(k)),I===d&&k===v&&g))return;C(),d=I,v=k,g=_(I,k,{depth:!0,samples:t?0:2}),w=[],M=[];let P=Math.max(2,I>>1),B=Math.max(2,k>>1);for(let xt=0;xt<4;xt++)w.push(_(P,B)),xt<3&&M.push(_(P,B)),P=Math.max(2,P>>1),B=Math.max(2,B>>1);let V=Math.max(2,I>>2),K=Math.max(2,k>>2);S=_(V,K),T=_(V,K)}function C(){g&&(g.dispose(),g=null),w.forEach(I=>I.dispose()),w=[],M.forEach(I=>I.dispose()),M=[],S&&(S.dispose(),S=null),T&&(T.dispose(),T=null)}function U(I,k,{tier:P=2,showK:B=1,energy:V=.5,thermal:K=0,strobe:xt=0}={}){if(!a||P<=0||B<.04)return i.render(I,k),!1;let et=i.getDrawingBufferSize(new ee);if(D(et.x,et.y),!g)return i.render(I,k),!1;let F=i.toneMapping,L=i.autoClear;i.toneMapping=Ui,i.autoClear=!0,i.setRenderTarget(g),i.render(I,k),x.material=m,m.uniforms.tSrc.value=g.texture,m.uniforms.uTexel.value.set(1/d,1/v),m.uniforms.uThreshold.value=.88-.08*Math.min(1,K+xt*.5),i.setRenderTarget(w[0]),i.render(c,l);let wt=P>=2?4:3;x.material=f;for(let ot=1;ot<wt;ot++){let Pt=w[ot-1];f.uniforms.tSrc.value=Pt.texture,f.uniforms.uTexel.value.set(1/Pt.width,1/Pt.height),i.setRenderTarget(w[ot]),i.render(c,l)}x.material=p;let lt=w[wt-1];for(let ot=wt-2;ot>=0;ot--)p.uniforms.tSrc.value=lt.texture,p.uniforms.tPrev.value=w[ot].texture,p.uniforms.uTexel.value.set(1/lt.width,1/lt.height),p.uniforms.uWeight.value=ot===0?.92:.82,i.setRenderTarget(M[ot]),i.render(c,l),lt=M[ot];let rt=M[0].texture,at=0;return P>=2&&(x.material=h,h.uniforms.tSrc.value=w[1].texture,h.uniforms.uTexel.value.set(1/w[1].width,1/w[1].height),h.uniforms.uPass.value=0,i.setRenderTarget(S),i.render(c,l),h.uniforms.tSrc.value=S.texture,h.uniforms.uTexel.value.set(1/S.width,1/S.height),h.uniforms.uPass.value=1,i.setRenderTarget(T),i.render(c,l),rt=T.texture,at=(.14+V*.09+K*.14+xt*.16)*B),x.material=y,y.uniforms.tScene.value=g.texture,y.uniforms.tBloom.value=M[0].texture,y.uniforms.tStreak.value=rt,y.uniforms.uBloomStrength.value=(.26+V*.12+K*.1+xt*.1)*B,y.uniforms.uStreakStrength.value=at,y.uniforms.uShow.value=B,i.setRenderTarget(null),i.render(c,l),i.toneMapping=F,i.autoClear=L,!0}return{supported:a,render:U,resize(I,k){d&&(I!==d||k!==v)&&D(I,k)},dispose(){C(),u.dispose(),m.dispose(),f.dispose(),p.dispose(),h.dispose(),y.dispose()}}}function q0(i){return new Ae({uniforms:{...i,uMono:{value:0},uBarMode:{value:0},uBarAccent:{value:new Zt("#eef6ff")},uBarHalfW:{value:18}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}function K0(i,t,e){return new Ae({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:gn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}var Ys=Id($0(),1),J0={flow:0,crowd:1,chart:2,lyric:3,vj:4},l2=["flow","crowd","chart","lyric","vj"],j0={cut:0,glitch:1,flash:2,wipe:3,fade:4},c2=[0,280,420,480,700],u2={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},bu=16,gr='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',h2=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Bo=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function tm({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:a}){let o=[],l=new lr(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new en(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:bu},()=>new en(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},u=Q0(.6,!0,l),m=Q0(5,!1,l),f=p2(tt=>{c.uPopTex.value=tt}),p=m2(tt=>{c.uYouTex.value=tt}),h=!1,y=!1;function x(){h||(h=!0,c.uIcons.value=g2())}function g(tt,Mt,nt){let Ut=nt.w/nt.h,ft=Ut<1?u:m,st=new Ae({uniforms:{...e,...c,uLyTex:ft.u.tex,uLyG:ft.u.g,uLyN:ft.u.n,uLyS:ft.u.s,uLyT:ft.u.t,uFrame:{value:new en(0,0,1,1)},uGAsp:{value:Ut},uAsp:{value:Ut},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:Mt==="side"||Mt==="wall"?1:0},uDots:{value:Mt==="side"?0:1},uSeed:{value:o.length*1.7}},vertexShader:x2,fragmentShader:y2});tt.material=st,tt.layers.set(2);let Tt={mesh:tt,mat:st,role:Mt,typo:ft,side:nt.side||(nt.x>.5?"R":"L"),w:nt.w,h:nt.h,x:nt.x,y:nt.y,group:nt.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return o.push(Tt),st}function w(){let tt=new Map;for(let nt of o)nt.group&&(tt.has(nt.group)||tt.set(nt.group,[]),tt.get(nt.group).push(nt));for(let nt of tt.values()){let Ut=Math.min(...nt.map(vt=>vt.x-vt.w/2)),ft=Math.max(...nt.map(vt=>vt.x+vt.w/2)),st=Math.min(...nt.map(vt=>vt.y-vt.h/2)),Tt=Math.max(...nt.map(vt=>vt.y+vt.h/2));for(let vt of nt)vt.mat.uniforms.uFrame.value.set((vt.x-vt.w/2-Ut)/(ft-Ut),(vt.y-vt.h/2-st)/(Tt-st),vt.w/(ft-Ut),vt.h/(Tt-st)),vt.mat.uniforms.uGAsp.value=(ft-Ut)/(Tt-st)}for(let nt of o)nt.mat.uniforms.uMirror.value=!nt.group&&nt.x>.5?1:0,nt.delay=nt.role==="side"?0:Math.min(260,Math.abs(nt.x)*5);let Mt=o.find(nt=>nt.role==="side");c.uCrowdAsp.value=at.aspect=Mt?Mt.w/Mt.h:.6,at.updateProjectionMatrix()}let M=null,S=[],T=null,d={},v="",_="";function D(tt){if(!tt||!tt.lines){M=null,S=[],T=null,ut=null;return}T={lines:tt.lines,beat:tt.beat||null,climax:tt.climax!=null?+tt.climax:null,ballad:!!tt.ballad},M=Ys.default.plan(T,{dur:tt.dur}),S=Ys.default.notes(T,M.dur);let Mt=T.beat?60/T.beat[0]:0;c.uSpan.value=Mt?Math.min(3.2,Math.max(1.6,4*Mt)):2.5,ut=null}function C(tt){tt=tt||{},tt.cues&&(d=tt.cues),tt.youTitle!=null&&(v=tt.youTitle,y=!0),tt.you!=null&&(_=tt.you,y=!0),c.uYouAsp.value=p.asp,xt=""}let U="",I=0,k=4,P="",B=null,V=!1,K=!1,xt="",et=!1,F="",L=-1e9;function wt(){if(!B||!V&&!K)return;let tt=!1,Mt=!1;for(let nt=0;nt<o.length;nt++){let Ut=o[nt];(Ut.cur.m==="lyric"||Ut.trDur&&Ut.from.m==="lyric")&&(Ut.typo===u?tt=!0:Mt=!0)}V&&tt&&(u.draw(B.text,B.sub,B.style),V=!1),K&&Mt&&(m.draw(B.text,B.sub,B.style),K=!1)}function lt(tt){if(tt&&tt.line){let Mt=(tt.idx!=null?tt.idx:"")+"|"+tt.line+"|"+(tt.sub||"");if(Mt!==U){U=Mt,P=tt.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let nt=T&&tt.idx!=null&&T.lines[tt.idx];I=nt?nt.t:0,k=nt?Math.max(.8,Ys.default.lineEnd(T,tt.idx,M?M.dur:1e9)-nt.t):4;let Ut=T&&(T.ballad||Ys.default.kindOf(nt)==="listen"),ft=n||Ut?3:Math.floor(Bo((tt.idx||0)*13+5)*3);B={text:P,sub:tt.sub||"",style:ft},V=!0,K=!0,wt()}}et=!!(tt&&tt.pop),et&&rt(tt.pop,tt.popLabel||"",1)}function rt(tt,Mt,nt){let Ut=tt+"|"+Mt+"|"+nt;Ut!==xt&&(xt=Ut,F=tt,f.draw(tt,Mt),c.uPopDim.value=nt,nt>=1&&(L=performance.now()))}let at=new kn(60,.6,.5,900);at.layers.set(0),at.layers.enable(3);let ot=null,Pt=0,J=0,Wt=0,re=-1e9,Gt=0,Ot=0,Ht=16.7,Dt="",jt=0,ue=8,ae=0,Xt=!1,te=!1,ne=new X,xe=new X,pe=new X,be=new X,Z=new X,_e=a&&a.cage?new X(a.cage.x,a.cage.y,a.cage.z):new X(0,5,(a?a.front:-20)-8),me=null,oe=null;function zt(){return oe||(oe=new Di(new Si({map:v2(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:gn})),oe.layers.set(3),oe.visible=!!me,oe.scale.set(2.2,2.2,1),me&&oe.position.copy(be),t.add(oe),oe)}function It(tt){me=tt||null,tt&&be.set(tt.x,tt.y+1.25,tt.z),oe&&(oe.visible=!!tt,tt&&oe.position.copy(be))}let Yt=r.length?Array.from({length:6},(tt,Mt)=>r[Math.floor(Bo(Mt*97+11)*r.length)]):[];function Jt(tt,Mt,nt){let Ut=a,ft=(Ut.front+Ut.back)/2,st=Ut.back-Ut.front,Tt=Ut.width,vt=ct=>h2(Math.min(1,Math.max(0,ct))),j=60;if(tt==="cageLow"){let ct=ae>.5?1:-1,kt=vt(Mt/Math.max(3.5,nt));ne.set(_e.x+ct*(3.2-kt*1.4),_e.y+(a.drum?.5:-.6)+kt*.4,_e.z+6.5-kt*1.2),xe.set(_e.x,_e.y+1.65,_e.z),j=40-6*kt}else if(tt==="cageOrbit"){let ct=ae>.5?1:-1,kt=ct*(.42+Mt*.09),Kt=7.4;ne.set(_e.x+Math.sin(kt)*Kt,_e.y+1.4+Math.sin(Mt*.25)*.35,_e.z+Math.cos(kt)*Kt),xe.set(_e.x,_e.y+1.55,_e.z),j=38}else if(tt==="bandLow"){let ct=ae>.5?1:-1,kt=vt(Mt/Math.max(4,nt));ne.set(ct*(8.5-kt*5),Ut.top+1.35,Ut.front-.6),xe.set(-ct*3.5,Ut.top+1.9,_e.z+2.5),j=44}else if(tt==="crane"){let ct=vt(Mt/3.5);ne.set(Math.sin(Mt*.12)*4,Ut.top+3+(Ut.truss+6-Ut.top-3)*ct,Ut.front-1-4*ct),xe.set(0,0,Ut.front+st*(.35+.15*ct)),j=72-8*ct}else if(tt==="low"){let ct=ae>.5?1:-1;ne.set(ct*(5+Mt*.4),1.25,Ut.front+1.2),xe.set(-ct*(2+Mt*.6),2.4,Ut.front+Math.min(28,st*.4)),j=74}else if(tt==="push"&&Yt.length){let ct=Yt[Math.floor(ae*Yt.length)],kt=vt(Mt/Math.max(4,nt));ne.set(ct.x*.15,Ut.top+2.6+kt*.5,Ut.front+.5+3*kt),xe.set(ct.x,ct.y+1.2,ct.z),j=46-18*kt}else{let ct=Math.sin(ae*6.28+Mt*.16);ne.set(0,Ut.top+2.4,Ut.front+.6),xe.set(ct*Tt*.32,2.5+st*.04,ft),j=58}if(tt==="you"&&me){Jt("pan",Mt,nt),Z.copy(xe);let ct=vt((Mt-.6)/1.1),kt=vt((Mt-1.2)/1.8),Kt=ne.distanceTo(be);return xe.lerpVectors(Z,be,ct),j=58+(2*Math.atan(3.5/Kt)*180/Math.PI-58)*kt,N=kt,j}return j}let N=0;function b(tt,Mt,nt){let Ut=Math.max(0,Mt-jt);N=0;let ft=Jt(Dt,n?4:Ut,ue);if(n||(ne.x+=Math.sin(tt*.0011)*.05,ne.y+=Math.sin(tt*.0017)*.04+nt*.04,xe.x+=Math.sin(tt*7e-4)*.15),at.position.copy(ne),at.fov=ft,at.updateProjectionMatrix(),at.lookAt(xe),Dt==="you"&&me&&N>.05){(y||!p.ready())&&(y=!1,p.draw(v,_)),pe.copy(be).project(at);let st=pe.z<1&&Math.abs(pe.x)<1.2&&Math.abs(pe.y)<1.2;c.uYou.value.set((pe.x+1)/2,(pe.y+1)/2,N,st?1:0)}else c.uYou.value.w=0}let G=["cageLow","cageOrbit","bandLow"],ut=null,Q=null,Rt=-1;function Bt(tt,Mt){let nt=tt.role==="side"?tt.side==="R"?Mt.R:Mt.L:Mt.looks&&Mt.looks[tt.role]||{m:"flow"};return!te&&nt.m==="chart"&&(tt.role==="side"?nt=tt.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:tt.role==="wall"?nt={m:"vj",vj:2}:tt.role==="riser"?nt={m:"vj",vj:0}:nt={m:"flow"}),nt}function _t(tt){if(!tt)return"";if(!te&&tt.type==="chart")return G[Math.floor(Bo(Math.round(tt.t0*10)+17)*G.length)];if(!te&&tt.cam&&tt.cam!=="you"&&tt.cam!=="crane"){let Mt=Bo(Math.round(tt.t0*10)+29);if(Mt<.55)return G[Math.floor(Mt/.55*G.length)]}return tt.cam||""}function Ct(tt,Mt,nt){Q=tt;let Ut=_t(tt);Ut&&(Dt!==Ut||jt!==tt.t0)&&(Dt=Ut,jt=tt.t0,ue=tt.t1-tt.t0,ae=Bo(Math.round(tt.t0*10)+3)),Ut||(Dt="");let ft=j0[tt.tr]||0;n&&ft&&(ft=j0.fade);for(let st of o){let Tt=Bt(st,tt);if(Tt.m===st.cur.m&&(Tt.vj||0)===(st.cur.vj||0))continue;st.from=st.cur,st.cur=Tt;let vt=st.mat.uniforms;vt.uModeA.value=J0[st.from.m],vt.uVjA.value=st.from.vj||0,vt.uModeB.value=J0[Tt.m],vt.uVjB.value=Tt.vj||0,vt.uTrType.value=ft,st.trAt=Mt,st.trDur=c2[ft],vt.uTr.value=st.trDur?0:1}}function Vt(tt){te=!!tt,te&&x(),ut=null}function Y(tt,Mt,nt,Ut){let ft=nt&&nt.t!=null?nt.t:tt/1e3,st,Tt;Ut?M&&nt?(Rt=Ys.default.at(M,ft),st=M.segs[Rt],Tt="b"+Rt):(st=Ys.default.idle(tt/1e3),Tt="i"+st.key,Rt=-1):(st=Ys.default.standby(),Tt="standby",Rt=-1),Tt!==ut&&(ut=Tt,Ct(st,tt,ft));for(let Kt of o){if(!Kt.trDur)continue;let $t=(tt-Kt.trAt-Kt.delay)/Kt.trDur;Kt.mat.uniforms.uTr.value=Math.min(1,Math.max(0,$t)),$t>=1&&(Kt.trDur=0)}Xt=o.some(Kt=>Kt.cur.m==="crowd"||Kt.trDur&&Kt.from.m==="crowd"),Xt?(zt(),b(tt,M&&nt?ft:tt/1e3,nt&&nt.hit||0)):c.uYou.value.w=0;let vt=T&&T.beat;c.uBeatX.value=vt?(ft-vt[1])/(60/vt[0]):-1,c.uBeatP.value=vt?60/vt[0]:.5;let j=0,ct=null;if(S.length&&M&&nt){let Kt=0,$t=S.length;for(;Kt<$t;){let qt=Kt+$t>>1;S[qt].t+S[qt].len<ft-.35?Kt=qt+1:$t=qt}for(let qt=Kt;qt<S.length&&j<bu;qt++){let Qt=S[qt];if(Qt.t>ft+c.uSpan.value*1.05)break;c.uNotes.value[j++].set(Qt.t-ft,u2[Qt.kind]||0,Qt.len,Qt.first?1:0),!ct&&Qt.t>ft&&(ct=Qt)}}c.uNoteN.value=j,!et&&ct&&d[ct.kind]&&rt(ct.kind==="call"&&ct.label?ct.label:d[ct.kind],"NEXT",.55);let kt=et?1:ct?.85:0;c.uPop.value+=(kt-c.uPop.value)*Math.min(1,Mt*(kt>c.uPop.value?12:5)),!n&&et&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(tt-L)/300))),wt(),u.u.t.value.x=m.u.t.value.x=M&&nt?ft-I:99,u.u.t.value.y=m.u.t.value.y=k}let Lt=new ns,H=new Re,R=new X,O=s?[160,240,360]:[160,240,360,480,640];function W(tt,Mt,nt,Ut){if(Ht+=((nt||16.7)-Ht)*.08,!Xt)return;H.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),Lt.setFromProjectionMatrix(H);let ft=0;for(let vt of o){if(vt.cur.m!=="crowd"&&!(vt.trDur&&vt.from.m==="crowd"))continue;vt.mesh.getWorldPosition(R),vt.mesh.geometry.boundingSphere||vt.mesh.geometry.computeBoundingSphere();let j=vt.mesh.geometry.boundingSphere.radius*Math.max(vt.mesh.scale.x,vt.mesh.scale.y);if(!Lt.intersectsSphere({center:R,radius:j}))continue;let ct=Math.max(1,tt.position.distanceTo(R));ft=Math.max(ft,vt.h/(2*ct*Math.tan(tt.fov*Math.PI/360))*Mt)}if(ft<24)return;let st=O.find(vt=>vt>=ft*1.1)||O[O.length-1];if(st!==J&&(J=st,Wt=Ut),!ot||st!==Pt&&Ut-Wt>1e3){Pt=st;let vt=Math.round(Pt*c.uCrowdAsp.value);ot?ot.setSize(vt,Pt):(ot=new Zn(vt,Pt,{minFilter:Ln,magFilter:Ln,depthBuffer:!0}),c.uCrowd.value=ot.texture)}if(Ot=Ht<18?s?20:30:Ht<24?s?15:24:Ht<33?12:8,ft<140&&(Ot=Math.min(Ot,15)),Ut-re<1e3/Ot-2)return;re=Ut;let Tt=i.getRenderTarget();i.setRenderTarget(ot),i.render(t,at),i.setRenderTarget(Tt),Gt++}let pt={type:"standby",tr:"fade",key:"standby",t0:0,next:null};function $(){return Q&&(pt.type=Q.type,pt.tr=Q.tr,pt.t0=Q.t0,pt.key=Rt>=0?ut:Q.key),pt.next=M&&Rt>=0&&M.segs[Rt+1]||null,pt}function it(tt){c.uLvl.value=tt}let gt=()=>c.uLvl.value;function Nt(){let tt=nt=>o.filter(Ut=>Ut.role===nt),Mt={};for(let nt of o)nt.role!=="side"&&!(nt.role in Mt)&&(Mt[nt.role]=nt.cur.m+(nt.cur.m==="vj"?nt.cur.vj:""));return{seg:Rt,type:Q?Q.type:"",cam:Dt,chartMode:te,side:tt("side").map(nt=>nt.cur.m+(nt.cur.m==="vj"?nt.cur.vj:"")),roles:Mt,count:o.length,tr:o.map(nt=>+nt.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:Gt,hz:Ot,res:ot?[ot.width,ot.height]:null},notes:c.uNoteN.value,pop:F,popLvl:+c.uPop.value.toFixed(2),lyric:P,segs:M?M.segs.length:0,board:M?M.segs.map(nt=>[+nt.t0.toFixed(2),nt.type,nt.cam]):null}}function mt(){ot&&(ot.dispose(),ot=null),u.dispose(),m.dispose(),f.dispose(),p.dispose(),h&&c.uIcons.value&&c.uIcons.value!==l&&(c.uIcons.value.dispose(),c.uIcons.value=l),l.dispose(),oe&&(oe.material.map&&oe.material.map.dispose(),oe.material.dispose(),t.remove(oe),oe=null);for(let tt of o)tt.mat.dispose()}return{add:g,finalize:w,setSong:D,setInfo:C,setLine:lt,setSeat:It,setLevel:it,level:gt,setChartMode:Vt,currentSeg:$,update:Y,render:W,state:Nt,dispose:mt,MODE_NAME:l2}}function zo(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var f2=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),d2=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function Q0(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,a=null,o=null,l={tex:{value:e},g:{value:new en(1,1,0,0)},n:{value:new en(0,0,0,0)},s:{value:new X(n,s,t?1:0)},t:{value:new en(99,4,0,0)}};function c(){o||([r,a]=zo(n,s),o=new mn(r),o.anisotropy=4,l.tex.value=o)}function u(p){let h=p.trim().split(/\s+/).filter(Boolean),y=Array.from(h.join("")),x=y.length;if(t){if(h.length>=2&&h.length<=4&&Math.max(...h.map(v=>Array.from(v).length))<=11)return h.map(v=>Array.from(v));let S=x<=7?1:x<=16?2:x<=27?3:4,T=Math.ceil(x/S),d=[];for(let v=0;v<x;v+=T)d.push(y.slice(v,v+T));return d}if(x<=12||h.length<2&&x<=16)return[y];let g=Math.ceil(x/2),w=0,M=1e9;for(let S=0;S<h.length-1;S++)w+=Array.from(h[S]).length,Math.abs(w-x/2)<M&&(M=Math.abs(w-x/2),g=w);return M>x*.25&&(g=Math.ceil(x/2)),[y.slice(0,g),y.slice(g)]}function m(p,h,y){c(),a.clearRect(0,0,n,s);let x=u(p).slice(0,4),g=x.reduce((d,v)=>d+v.length,0),w=Math.max(1,...x.map(d=>d.length)),M,S,T;if(t?(M=Math.min(s*.8/w,n*.9/(x.length*1.16),n*.42),S=M*1.16,T=s*.06):(M=Math.min(s*.66/x.length/1.1,n*.94/w),S=M*1.1,T=Math.max(s*.04,(s*.8-x.length*S)/2+(S-M)/2)),a.textAlign="center",a.textBaseline="middle",a.font=`800 ${Math.round(M*.86)}px ${gr}`,a.fillStyle="#fff",x.forEach((d,v)=>d.forEach((_,D)=>{let C,U;t?(C=n/2+(x.length-1)/2*S-v*S,U=T+(D+.5)*M):(C=(n-d.length*M)/2+(D+.5)*M,U=T+v*S+M/2),a.save(),a.translate(C,U),t&&f2.has(_)&&a.rotate(Math.PI/2),t&&d2.has(_)&&a.translate(M*.3,-M*.3),a.fillText(_,0,M*.04),a.restore()})),h){let d=Math.round(t?n*.06:s*.11);for(;a.font=`700 ${d}px ${gr}`,!(a.measureText(h).width<=n*.92||d<=14);)d-=2;a.fillStyle="rgba(226,232,240,.92)",a.fillText(h,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(M,S,T,x.length),l.n.value.set(x[0]?x[0].length:0,x[1]?x[1].length:0,x[2]?x[2].length:0,x[3]?x[3].length:0),l.t.value.z=y,l.t.value.w=g,o.needsUpdate=!0}function f(){o&&(o.dispose(),o=null)}return{u:l,draw:m,dispose:f}}function p2(i){let n=null,s=null,r=null;function a(l,c){r||([n,s]=zo(1024,256),r=new mn(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let u=150;for(;s.font=`900 ${u}px ${gr}`,!(s.measureText(l).width<=1024*.94||u<=40);)u-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=u*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(l,1024/2,256*.62),s.fillStyle="#fff",s.fillText(l,1024/2,256*.62),c&&(s.font=`800 46px ${gr}`,s.fillStyle="#ffe08a",s.fillText(c,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}function o(){r&&(r.dispose(),r=null)}return{tex:r,draw:a,dispose:o}}function m2(i){let n=null,s=null,r=null;function a(l,c){r||([n,s]=zo(640,200),r=new mn(n),r.colorSpace=Je,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let u=40;s.beginPath(),s.moveTo(u,8),s.arcTo(632,8,632,192,u),s.arcTo(632,192,8,192,u),s.arcTo(8,192,8,8,u),s.arcTo(8,8,632,8,u),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${gr}`,s.fillText(l||"YOU",640/2,c?200*.38:200/2,640*.9),c&&(s.font=`700 44px ${gr}`,s.fillText(c,640/2,200*.74,640*.9)),r.needsUpdate=!0}function o(){r&&(r.dispose(),r=null)}return{draw:a,ready:()=>!!r,asp:640/200,dispose:o}}function g2(){let[t,e]=zo(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,a,o=78)=>{e.font=`${o}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,a*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${gr}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new mn(t);return s.colorSpace=Je,s}function v2(){let[i,t]=zo(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new mn(i);return n.colorSpace=Je,n}var x2=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,y2=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  uniform vec3 uPal[8], uC1, uC2, uC3; uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK; uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${bu}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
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
  float inside(vec2 q) { return step(0.0, q.x) * step(q.x, 1.0) * step(0.0, q.y) * step(q.y, 1.0); }
  // \u8CBC\u5716\u7167\u6BD4\u4F8B\u653E\u9032\u9019\u584A\uFF08contain\uFF09\u3001\u586B\u6EFF\uFF08cover\uFF09\uFF1BunCover \u662F\u53CD\u904E\u4F86
  vec2 fitIn(vec2 uv, float a, float ta) { vec2 p = uv - .5; if (a > ta) p.x *= a / ta; else p.y *= ta / a; return p + .5; }
  vec2 fitCover(vec2 uv, float a, float ta) { vec2 p = uv - .5; if (a > ta) p.y *= ta / a; else p.x *= a / ta; return p + .5; }
  vec2 unCover(vec2 q, float a, float ta) { vec2 p = q - .5; if (a > ta) p.y /= ta / a; else p.x /= a / ta; return p + .5; }

  // \u5E73\u5E38\u7684 LED \u756B\u9762\uFF1AAdo \u62DB\u724C\u9AD8\u53CD\u5DEE\u51B7\u85CD\u6DF1\u9ED1\u57FA\u5E95\uFF0B\u7DE9\u6162\u6D41\u52D5\u7684\u821E\u53F0\u5149\u5E55\uFF08\u4E16\u754C\u5EA7\u6A19\uFF0C\u76F8\u9130\u677F\u5B50\u9023\u6210\u4E00\u6574\u9762\uFF09
  vec3 flow() {
    vec2 p = vW.xy - uCen;
    vec3 coldBlue = vec3(0.01, 0.48, 0.96);
    vec3 base1 = mix(uC1, coldBlue, 0.35);
    float n1 = noise(p * 0.14 + vec2(uTime * 0.14, -uTime * 0.08));
    float n2 = noise(p * 0.32 - vec2(uTime * 0.11, uTime * 0.18));
    float wave = smoothstep(0.28, 0.85, n1 * 0.6 + n2 * 0.4);
    float band = exp(-pow((p.y * 0.14 + sin(p.x * 0.12 - uTime * 0.55) * 0.7), 2.0) * 3.2);
    vec3 c = vec3(0.006, 0.012, 0.028) + base1 * (wave * 0.16 + band * 0.32);
    c += mix(uC2, vec3(0.85, 0.95, 1.0), 0.45) * pow(band, 4.0) * (0.28 + uHit * 0.45 + uRaise * 0.35);
    c = mix(c, vec3(1.0, 0.38, 0.1), uFireK * 0.62);
    return c * (0.65 + uHit * 0.42 + uRaise * 0.35 + uFireK * 0.45);
  }

  // \u73FE\u4EE3\u65E5\u7CFB\u5927\u578B\u6F14\u5531\u6703 LED \u8996\u89BA\uFF08Ado \u9AD8\u53CD\u5DEE\u51B7\u85CD\u7F8E\u5B78\uFF09\uFF1A
  //   0 \u9AD8\u53CD\u5DEE\u983B\u9583\u5149\u67F5\uFF08Strobe Columns\uFF09\u30011 \u6D41\u52D5\u6697\u9ED1\u51B7\u7159\uFF08Obsidian Mist\uFF09\u3001
  //   2 \u6383\u63CF\u5149\u5E55\uFF08Horizon Light Curtains\uFF09\u30013 \u9AD8\u6F6E\u7206\u88C2\u5149\u675F\uFF08Climax Nova\uFF09\u30014 \u6975\u7C21\u77E9\u9663\u8108\u52D5\uFF08Pulse Matrix\uFF09
  vec3 vj(float k, vec2 g) {
    vec2 p = (g - .5) * vec2(uGAsp, 1.0);
    float t = uTime * (uReduce > .5 ? .2 : 1.0), hit = uReduce > .5 ? 0.0 : uHit;
    vec3 adoBlue = vec3(0.01, 0.58, 1.0);
    vec3 c1 = mix(palAt(uColIdx), adoBlue, 0.38);
    vec3 c2 = mix(palAt(uColIdx + 1.0), vec3(0.88, 0.96, 1.0), 0.35);
    vec3 bg = vec3(0.005, 0.009, 0.022), c = bg;
    float r = length(p) + 1e-3, a = atan(p.y, p.x);
    if (k < .5) {
      // 0: Architectural Strobe Columns \u2014 \u9AD8\u53CD\u5DEE\u76F4\u689D\u983B\u9583\u5149\u67F1
      float cols = max(4.0, floor(7.0 * uGAsp + 2.0));
      float cx = floor(g.x * cols), fx = fract(g.x * cols);
      float bar = smoothstep(0.08, 0.22, fx) * smoothstep(0.92, 0.78, fx);
      float ph = sin(cx * 1.35 - t * 3.6 + uSeed);
      float pulse = smoothstep(0.25, 0.95, 0.5 + 0.5 * ph);
      float strobe = step(0.62, h11(cx * 3.7 + floor(uSwing * 2.0))) * hit;
      float vGrad = smoothstep(0.0, 0.35, g.y) * smoothstep(1.0, 0.15, g.y);
      c += c1 * bar * (0.12 + pulse * 0.58) * vGrad + c2 * bar * (pow(pulse, 5.0) * 0.65 + strobe * 1.15);
      c += c1 * exp(-abs(g.y - 0.5) * 14.0) * (0.2 + hit * 0.55);
    } else if (k < 1.5) {
      // 1: Liquid Obsidian Mist \u2014 \u6697\u9ED1\u6DF1\u85CD\u51B7\u7159\u8207\u51B7\u767D\u8F2A\u5ED3\u5149\uFF08\u6292\u60C5\uFF0F\u524D\u594F\u8CEA\u611F\uFF09
      vec2 q = p * 1.9;
      float w1 = noise(q + vec2(t * 0.16, -t * 0.11));
      float w2 = noise(q * 1.8 + vec2(w1 * 1.6 - t * 0.14, w1 * 1.2 + t * 0.09));
      float mist = smoothstep(0.32, 0.82, w2);
      float edge = smoothstep(0.54, 0.62, w2) * smoothstep(0.74, 0.64, w2);
      c += c1 * mist * 0.42 * (1.0 - smoothstep(0.2, 1.25, r) * 0.65);
      c += c2 * edge * (0.95 + hit * 0.85);
    } else if (k < 2.5) {
      // 2: Horizon Light Curtains \u2014 \u92B3\u5229\u659C\u5411\u821E\u53F0\u6383\u63CF\u5149\u5E55
      for (int i = 0; i < 4; i++) {
        float fi = float(i);
        float ang = sin(t * (0.38 + fi * 0.09) + fi * 1.9 + uSeed) * 0.65;
        vec2 o = vec2((fi / 3.0 - 0.5) * uGAsp * 0.72, -0.58);
        vec2 d = vec2(sin(ang), cos(ang)), rel = p - o;
        float along = dot(rel, d), dist = abs(rel.x * d.y - rel.y * d.x);
        float beam = exp(-dist * dist * 520.0) * step(0.0, along) * (1.0 - smoothstep(0.45, 1.65, along));
        c += mix(c1, c2, step(1.5, fi)) * beam * (1.15 + hit * 0.9);
      }
      float horizon = exp(-abs(g.y - 0.18) * 18.0);
      c += c1 * horizon * (0.25 + hit * 0.45);
    } else if (k < 3.5) {
      // 3: Climax Nova Flash \u2014 \u526F\u6B4C\u9AD8\u6F6E\u5F37\u70C8\u653E\u5C04\u5149\u675F\uFF0B\u71BE\u71B1\u706B\u5149\u9EDE\u7DB4
      float rays = pow(0.5 + 0.5 * cos(a * 12.0 - t * 1.8), 10.0) * exp(-r * 0.95);
      float sub = pow(0.5 + 0.5 * cos(a * 6.0 + t * 1.1), 16.0) * exp(-r * 0.6);
      float core = exp(-r * 5.2);
      c += c1 * rays * (0.9 + hit * 1.1) + c2 * (sub * 0.85 + core * (0.75 + hit * 1.3));
      c += vec3(1.0, 0.45, 0.16) * uFireK * (0.35 + rays * 0.85);
    } else {
      // 4: Minimalist Pulse Matrix \u2014 \u6975\u7C21\u9AD8\u53CD\u5DEE\u6A6B\u5411\u5149\u5E36\u8108\u52D5
      float rows = 14.0, ry = floor(g.y * rows), fy = fract(g.y * rows);
      float thin = smoothstep(0.18, 0.45, fy) * smoothstep(0.82, 0.55, fy);
      float wave = 0.5 + 0.5 * sin(ry * 0.75 - t * 3.2 + abs(g.x - 0.5) * 4.5);
      float mask = smoothstep(0.45, 0.96, wave) * (1.0 - abs(g.x - 0.5) * 1.1);
      c += mix(c1, c2, pow(wave, 3.0)) * thin * max(0.0, mask) * (0.8 + hit * 0.95 + uRaise * 0.35);
    }
    return c;
  }

  // \u821E\u53F0\uFF0F\u89C0\u773E\u5373\u6642\u8F49\u64AD\u93E1\u982D\uFF08IMAG\uFF09\uFF1AAdo \u9AD8\u53CD\u5DEE\u51B7\u85CD\u96FB\u5F71\u7D1A\u8ABF\u8272\uFF0B\u9AD8\u5149\u5FAE\u6CDB\u5149\uFF0B\u7D30\u7DFB\u6697\u89D2\uFF0B\u6975\u5FAE\u81A0\u7247\u9846\u7C92
  vec3 crowd(vec2 uv) {
    vec2 q = fitCover(uv, uAsp, uCrowdAsp);
    vec3 raw = texture2D(uCrowd, q).rgb;
    // \u5FAE\u5F31\u6A6B\u5411\u8B8A\u5F62\u93E1\u982D\u5149\u6688\uFF08Anamorphic highlight streak\uFF09\uFF1A\u9AD8\u5149\u8655\u62C9\u51FA\u4E00\u7D72\u51B7\u85CD\u5149\u7D72
    vec3 sL = texture2D(uCrowd, q - vec2(0.012, 0.0)).rgb;
    vec3 sR = texture2D(uCrowd, q + vec2(0.012, 0.0)).rgb;
    float hi = smoothstep(0.45, 1.0, max(raw.r, max(raw.g, raw.b)));
    vec3 streak = max(vec3(0.0), (sL + sR) * 0.5 - 0.35) * vec3(0.35, 0.78, 1.0) * 0.65;
    // \u96FB\u5F71\u7D1A S-curve \u9AD8\u53CD\u5DEE\uFF0B\u6DF1\u85CD\u6697\u90E8\u58D3\u6DF1\uFF0B\u51B7\u767D\u9AD8\u5149\u63D0\u4EAE
    vec3 c = raw * 1.28;
    c = smoothstep(vec3(0.025), vec3(0.96), c);
    vec3 coldTint = mix(vec3(0.012, 0.03, 0.068), vec3(0.94, 0.98, 1.0), c);
    c = mix(c, coldTint, 0.42) + streak + vec3(0.08, 0.22, 0.38) * hi * 0.22;
    // \u7D30\u7DFB\u96FB\u5F71\u6697\u89D2\u8207\u6975\u8F15\u5FAE\u6709\u6A5F\u566A\u9EDE\uFF08\u6E1B\u5C11\u52D5\u614B\u6642\u56FA\u5B9A\uFF09
    float vig = 1.0 - smoothstep(0.32, 0.84, length((uv - 0.5) * vec2(1.0, 1.12)));
    c *= 0.56 + 0.44 * vig;
    float grain = (h21(floor(uv * 320.0) + floor(uTime * (uReduce > 0.5 ? 0.0 : 18.0))) - 0.5) * 0.032;
    c += grain;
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
    for (int i = 0; i < ${bu}; i++) {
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

  // \u6B4C\u8A5E\uFF1A\u6BCF\u500B\u5B57\u4E00\u683C\uFF0C\u7167\u9019\u53E5\u904E\u4E86\u591A\u4E45\u4E00\u500B\u4E00\u500B\u51FA\u4F86\uFF08\u6A23\u5F0F\u898B lyricTypo\uFF09\uFF0C\u5531\u5230\u7684\u5B57\u4EAE\u8D77\u4F86\uFF0C\u53E5\u5C3E\u6563\u958B
  vec3 lyric(vec2 uv) {
    vec3 c1 = palAt(uColIdx), c2 = palAt(uColIdx + 1.0);
    vec3 bg = vec3(.012, .014, .03) + mix(c1, c2, uv.y) * .13 * (1.0 - uv.y);
    bg += c1 * .04 * step(.5, fract((uv.x * uAsp + uv.y) * 4.0 - uTime * .12));
    bg *= .85 + uHit * .3;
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
    bg += c1 * echo * .07;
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
    vec3 txt = mix(vec3(.62, .66, .74), vec3(1.0), fill);
    vec3 col = bg + mix(c1, c2, .3) * glow * a * (.35 + .9 * fill);
    return mix(col, txt, gA * a);
  }

  vec3 content(float m, float k, vec2 uv, vec2 g) {
    vec3 c;
    if (m < .5) return flow();
    if (m < 1.5) c = crowd(uv);
    else if (m < 2.5) c = chart(uv);
    else if (m < 3.5) c = lyric(uv);
    else c = vj(k, g);
    return c * (uScreen > .5 ? uLvl : .8);
  }

  void main() {
    vec2 g = uFrame.xy + vUv * uFrame.zw;
    if (uMirror > .5) g.x = 1.0 - g.x;
    vec3 c = content(uModeB, uVjB, vUv, g);
    if (uTr < 1.0) {
      float t = uTr;
      if (uTrType < 1.5) {
        // \u6545\u969C\uFF1A\u65B9\u584A\u932F\u4F4D\u3001\u8272\u5DEE\uFF0C\u65B9\u584A\u4E00\u584A\u584A\u63DB\u6210\u65B0\u756B\u9762
        vec2 blk = floor(vUv * vec2(10.0, 14.0));
        float rnd = h21(blk + floor(uTime * 30.0)), w = 1.0 - abs(t * 2.0 - 1.0);
        vec2 off = vec2((rnd - .5) * .2 * w, 0.0);
        vec3 a = content(uModeA, uVjA, vUv + off, g + off), b = content(uModeB, uVjB, vUv - off, g - off);
        c = h21(blk) < t ? b : a;
        c.r = mix(c.r, content(uModeB, uVjB, vUv + vec2(.012 * w, 0.0), g).r, w * .6);
      } else if (uTrType < 2.5) {
        vec3 a = content(uModeA, uVjA, vUv, g);
        c = mix(a, c, step(.45, t)) + vec3(1.0) * (1.0 - abs(t * 2.2 - 1.0)) * 1.3 * (uScreen > .5 ? uLvl : .6);
      } else if (uTrType < 3.5) {
        float e = vUv.x * .7 + vUv.y * .3, x = t * 1.25 - .1;
        vec3 a = content(uModeA, uVjA, vUv, g);
        c = e < x ? c : a;
        c += palAt(uColIdx) * exp(-pow((e - x) * 60.0, 2.0)) * (uScreen > .5 ? uLvl : .6);
      } else c = mix(content(uModeA, uVjA, vUv, g), c, t);
    }
    // \u5BE6\u9AD4 LED \u6A21\u7D44\u62FC\u63A5\u7E2B\uFF080.5m\xD70.5m \u7BB1\u9AD4\u7D30\u7E2B\uFF09\uFF0B LED \u71C8\u73E0\uFF0F\u6383\u63CF\u7DDA\uFF0B\u659C\u89D2\u8996\u89D2\u5FAE\u8870\u6E1B
    vec2 cab = abs(fract(vW.xy * 2.0) - 0.5);
    float seam = smoothstep(0.495, 0.465, max(cab.x, cab.y));
    c *= 0.84 + 0.16 * seam;
    if (uDots > .5) {
      float led = smoothstep(.48, .22, length(fract(vW.xy / .13) - .5));
      c *= .32 + .68 * led;
    } else c *= .94 + .06 * step(.5, fract(vUv.y * 180.0));
    float viewK = 0.72 + 0.28 * pow(abs(dot(normalize(vN), normalize(vV))), 0.45);
    c *= viewK;
    // \u5834\u71C8\u4EAE\u6642\u7684 LED \u9727\u9762\u9ED1\u73BB\u74B0\u5883\u53CD\u5149\uFF0C\u907F\u514D\u5F85\u6A5F\u87A2\u5E55\u50CF\u7D14\u9ED1\u7834\u6D1E\uFF1B\u958B\u6F14\u7184\u71C8\u5F8C\u6B78\u96F6
    c += vec3(0.055, 0.062, 0.075) * uHouse * (0.6 + 0.4 * seam) * (0.7 + 0.3 * (1.0 - viewK));
    float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    gl_FragColor = vec4(c * smoothstep(0.0, .012, edge), 1.0);
  }`;var _2=()=>{};function em(i,t){let e=typeof t=="number"?Array.from({length:t},()=>({x:0,y:0,z:0,sx:1,sy:1})):t,n=e.length,s=new Le(1,1);s.translate(0,.5,0);let r=new Float32Array(n);for(let f=0;f<n;f++)r[f]=f;s.setAttribute("aSeed",new Ke(r,1));let a=new Ae({uniforms:{...i},transparent:!0,depthWrite:!1,blending:gn,side:Ye,vertexShader:`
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
      }`}),o=new pn(s,a,Math.max(1,n));o.count=n;let l=new Re,c=new X,u=new Rn,m=new X;for(let f=0;f<n;f++){let p=e[f];l.compose(c.set(p.x,p.y,p.z),u,m.set(p.sx,p.sy,1)),o.setMatrixAt(f,l)}return o.instanceMatrix.needsUpdate=!0,o.renderOrder=3,o.frustumCulled=!1,o.raycast=_2,o}function nm(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var M2=["truss","pod","mh","up","back","boom","follow"],Bf={truss:28,pod:26,mh:34,up:26,back:30,boom:26,follow:44},zf={truss:.92,pod:1.05,mh:1.25,up:1.05,back:1.35,boom:.88,follow:.55},qs={truss:[.11,2],pod:[.09,1.65],mh:[.045,.52],up:[.045,.72],back:[.045,.48],boom:[.06,.88],follow:[.12,1.3]},b2={truss:.62,pod:.58,mh:.64,up:.44,back:.58,boom:.58},im={truss:[6,1],pod:[5,.9],mh:[3,.85],up:[4,.65],back:[3,.2],boom:[4,.8],follow:[3,0]},ko=32,S2=new Zt("#ffeed6"),Go=new Zt("#f2f6ff"),Su=()=>{},sm=(i,t,e)=>Math.min(e,Math.max(t,i));function rm(i,t,e,{scale:n=1,tier:s=2,reduce:r=!1}={}){let a=[],o=[];for(let b of M2){let G=e[b]||0;for(let ut=0;ut<G;ut++){let Q=a.length,Rt=b!=="follow"?o.length:-1;Rt>=0&&o.push(Q),a.push({position:new X,dir:new X(0,b==="truss"||b==="pod"?-1:1,0),userData:{kind:b,i:ut,n:G,x:G>1?ut/(G-1)*2-1:0,side:ut%2?1:-1,ph:ut*1.7,col:ut%3,idx:Q,lensIdx:Rt}})}}let l=a.length,c=o.length,u={uTier:{value:s},uSpread:{value:1},uGobo:{value:0},uSpin:{value:0},uPrism:{value:0},uFloorY:{value:0}},m=new un(1,1,1,24,1,!0);m.translate(0,-.5,0);let f=new Float32Array(l*4),p=new Float32Array(l*3),h=new Float32Array(l*2),y=new Float32Array(l*3);a.forEach(({userData:{kind:b,ph:G,side:ut}},Q)=>{f.set([qs[b][0],qs[b][1]*n,Bf[b]*n,zf[b]],Q*4),y.set([im[b][0],im[b][1],G*ut],Q*3),h[Q*2]=Bf[b]*n});let x=new Ke(p,3),g=new Ke(h,2);m.setAttribute("aGeom",new Ke(f,4)),m.setAttribute("aGobo",new Ke(y,3)),m.setAttribute("aCol",x),m.setAttribute("aDyn",g);let w=new Ae({uniforms:{...t,...u},...mi,side:Gn,vertexShader:`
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
      ${Jn}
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
      }`}),M=new pn(m,w,Math.max(1,l));M.count=l,M.frustumCulled=!1,M.raycast=Su,l>0&&i.add(M);let S=new un(.18,.24,.52,8);S.translate(0,.24,0);let T=new Dn({color:"#151923",metalness:.72,roughness:.36}),d=new pn(S,T,Math.max(1,c));d.count=c,d.frustumCulled=!1,d.raycast=Su,c>0&&i.add(d);let v=new Le(1,1),_=new Float32Array(Math.max(1,c)*3),D=new Float32Array(Math.max(1,c)*4),C=new Ke(_,3),U=new Ke(D,4);v.setAttribute("aCol",C),v.setAttribute("aDir",U);let I=new Ae({uniforms:{...t,...u},...mi,vertexShader:`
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
      ${Jn}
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
      }`}),k=new pn(v,I,Math.max(1,c));k.count=c,k.renderOrder=3,k.frustumCulled=!1,k.raycast=Su,c>0&&i.add(k);let P=new Le(2,2),B=new Float32Array(ko*4),V=new Float32Array(ko*3),K=new Ke(B,4),xt=new Ke(V,3);P.setAttribute("aCol",K),P.setAttribute("aGobo",xt);let et=new Ae({uniforms:{...t,...u},...mi,side:Ye,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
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
      ${Jn}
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
      }`}),F=new pn(P,et,ko);F.count=0,F.visible=!1,F.frustumCulled=!1,F.raycast=Su,i.add(F);let L=new X,wt=new X,lt=new Re,rt=new Rn,at=new Rn,ot=new X(1,1,1),Pt=new X(0,-1,0),J=new X,Wt=new X,re=new X,Gt=new X,Ot=new X(0,1,0);function Ht(){let b=Math.sqrt(n);o.forEach((G,ut)=>{let Q=a[G],Rt=b2[Q.userData.kind]*b;L.copy(Q.position),(Q.userData.kind==="truss"||Q.userData.kind==="pod")&&(L.y-=.26),k.setMatrixAt(ut,lt.compose(L,at,wt.set(Rt,Rt,Rt)))}),k.instanceMatrix.needsUpdate=!0}let Dt=new Zt("#02b4f5"),jt=new Zt("#ff2e7e"),ue=Dt.clone(),ae=jt.clone(),Xt=Go.clone(),te="",ne=!0,xe="",pe={};function be(b){let G=new Zt(b);return G.getHSL(pe),pe.s>.3&&pe.l<.93?G.setHSL(pe.h,Math.min(1,pe.s*1.25),sm(pe.l,.42,.54)):G}function Z(b){let G=(b&&b.length?b:["#02b4f5"]).map(be),ut=Rt=>Rt.getHSL(pe).s>.3&&pe.l>.12&&pe.l<.93;Dt=G.find(ut)||G[0];let Q=G.find(Rt=>ut(Rt)&&Math.abs(Rt.r-Dt.r)+Math.abs(Rt.g-Dt.g)+Math.abs(Rt.b-Dt.b)>.24);Q?jt=Q:(Dt.getHSL(pe),jt=new Zt().setHSL((pe.h+.09)%1,.95,.56)),xe||(ue.copy(Dt),ae.copy(jt),Xt.copy(Go),ne=!0)}function _e(b,G){let ut=b?`${b}|${G||""}`:"";ut!==xe&&(xe=ut,b?(ue.copy(be(b)),ae.copy(G?be(G):Go),Xt.copy(G?new Zt(G):Go)):(ue.copy(Dt),ae.copy(jt),Xt.copy(Go)),ne=!0)}function me(b){if(!(!ne&&b===te)){te=b,ne=!1;for(let G=0;G<l;G++){let{kind:ut,i:Q,x:Rt,lensIdx:Bt}=a[G].userData,_t=ue;ut==="follow"?_t=S2:ut==="back"?_t=Q%2&&b!=="primary"?Xt:ue:b==="whiteAccent"?_t=ut==="mh"||ut==="pod"&&Q%2===1||ut==="truss"&&Q%4===1?Xt:ue:b==="splitLR"?_t=Rt<0?ue:ae:b==="dual"&&(_t=ut==="mh"||ut==="boom"||ut==="pod"?ae:ue),p.set([_t.r,_t.g,_t.b],G*3),Bt>=0&&_.set([_t.r,_t.g,_t.b],Bt*3)}x.needsUpdate=C.needsUpdate=!0}}function oe(b,G,ut,Q,Rt,Bt){let{kind:_t,i:Ct,x:Vt,side:Y,ph:Lt}=G.userData,H=r?0:Math.sin(Rt.swing*Math.PI*.5+Lt)*.045;if(_t==="truss"||_t==="pod"){let $=_t==="pod",it=0,gt=$?.28:.16;if(ut==="apex"){b.set(-Vt*.35,-.78,.52).normalize();return}ut==="curtain"||ut==="standby"?(it=$?Vt*.12:0,gt=$?.24:.16):ut==="razor"?(it=Y*(Ct%3===0?.76:.34),gt=$?.42:Ct%2?.52:.24):ut==="lattice"?(it=Y*($?1.08:1.26)+Vt*.12,gt=($?.62:.56)+.08*Math.sin(Q*1.1+Lt)):ut==="xcross"?(it=Y*($?.92:1.18),gt=$?.56:.52):ut==="chase"?(it=Y*.55,gt=Ct%2?.66:.24):ut==="fanout"?(it=Vt*($?1.05:.88),gt=($?.88:.8)+.12*Math.sin(Q*1.3+Lt)):ut==="wave"?(it=.4*Math.sin(Q*.85+Vt*2.2),gt=.56+.38*Math.sin(Q+Vt*2.4+($?1.2:0))):(it=.85*Math.sin(Q*1.9+Lt),gt=.58+.42*Math.sin(Q*1.15+Lt*.85)),it+=H,b.set(Math.sin(it)*Math.sin(gt),-Math.cos(gt),Math.cos(it)*Math.sin(gt));return}if(_t==="boom"){let $=Math.floor(Ct/2),it=.04-$*.1,gt=.12;if(ut==="razor")it=$%2?.14:-.18,gt=.28;else if(ut==="lattice")it=-.22+$*.18,gt=.68+.22*Math.sin(Q*1.15+$);else if(ut==="xcross")it=$%2?.32:-.18;else if(ut==="chase")it=-.22+$*.24;else if(ut==="fanout")it=.18+$*.11,gt=.95;else if(ut==="wave")it=.16*Math.sin(Q+$*1.1);else if(ut==="apex"){b.subVectors(Bt,G.position).normalize();return}else ut==="ballyhoo"&&(it=.32*Math.sin(Q*1.7+Lt),gt=.38+.42*Math.sin(Q*1.2+$));b.set(-Y,it+H,gt).normalize();return}let R=_t==="back",O=_t==="up",W=0,pt=R?.48:O?.28:.26;if(ut==="apex"){let $=Wt.set(Bt.x,Bt.y+(_t==="mh"?9:6),Math.max(Bt.z+8,G.position.z+4));b.subVectors($,G.position).normalize();return}ut==="curtain"||ut==="standby"?W=R?Vt*.22:O?Vt*.08:Vt*.12:ut==="razor"?(W=(Ct%3===0?0:Y*(R?.34:.46))+Vt*.08,pt+=Ct%2?.14:.05):ut==="lattice"?(W=Y*(R?.52:.66)+Vt*.14,pt+=.18+.08*Math.sin(Q*1.2+Lt)):ut==="xcross"?(W=Y*(R?.38:.54),pt+=.1):ut==="chase"?(W=Y*(R?.22:.34)+Vt*.14,pt+=.14):ut==="fanout"?(W=Vt*(R?.68:.86),pt+=(R?.24:.44)+.08*Math.sin(Q*1.3+Lt)):ut==="wave"?(W=.3*Math.sin(Q+Vt*2.8),pt+=.16+.16*Math.sin(Q*.75+Vt)):(W=Y*(.24+.46*(.5+.5*Math.sin(Q*1.65+Math.floor(Ct/2)*.7)))+Vt*.2,pt+=.28+.32*Math.sin(Q*1.15+Lt)),W+=H,b.set(Math.sin(W),Math.cos(W)*Math.cos(pt),Math.sin(pt)).normalize()}let zt=0;function It(b,G,ut,Q){for(let Rt of Q){let Bt=(b.y-Rt.y)/-G.y,_t=b.x+G.x*Bt,Ct=b.z+G.z*Bt;if(Bt>0&&_t>Rt.x0&&_t<Rt.x1&&Ct>Rt.z0&&Ct<Rt.z1)return zt=Rt.y,Bt}return zt=ut,(b.y-ut)/-G.y}function Yt(b,G,ut,Q,Rt,Bt,_t,Ct,Vt,Y=!1){let Lt=Math.min(4.2,1/Math.max(.24,Math.abs(Rt.y)));re.set(Rt.x,0,Rt.z),re.lengthSq()<1e-4&&re.set(1,0,0),re.normalize(),Gt.crossVectors(Ot,re),lt.makeBasis(re.multiplyScalar(Bt*Lt),Gt.multiplyScalar(Bt),Ot),lt.setPosition(G,ut+(Y?-.18-b*.002:.035+b*.0012),Q),F.setMatrixAt(b,lt),B.set([p[_t],p[_t+1],p[_t+2],Ct],b*4),V.set([y[Vt],y[Vt+1],y[Vt+2]],b*3)}function Jt(b,{light:G,dt:ut=.016,floorY:Q=0,decks:Rt=[],apex:Bt,follow:_t,roofY:Ct=null,roofBounds:Vt=null}){u.uSpread.value=G.beamSpread,u.uGobo.value=G.goboDepth,u.uSpin.value=G.spinPhase,u.uPrism.value=G.prism||0,u.uFloorY.value=Q,_e(G.c1||null,G.c2||null),me(G.colorMode);let Y=G.preset==="ballyhoo"||G.preset==="razor"||G.preset==="lattice",Lt=r?1:1-Math.exp(-ut/(Y?.1:.26)),H=b.hit||0,R=Math.floor(b.swing*(G.preset==="ballyhoo"?2:1)),O=G.phaser||0,W=G.preset==="ballyhoo"?.85:.5,pt=G.sparse>0?.3:.44,$=s>=2?18:s>=1?8:0,it=Ct&&s>=1?s>=2?14:6:0,gt=0,Nt=0,mt=0;for(let tt=0;tt<l;tt++){let Mt=a[tt],{kind:nt,i:Ut,x:ft,lensIdx:st}=Mt.userData,Tt=Bf[nt]*n,vt=G[nt]!=null?G[nt]:G.truss,j=Tt,ct=vt*(nt==="follow"||nt==="back"?.88+H*.18:.78+H*.55);if(G.sparse>0&&(nt==="mh"||nt==="up"||nt==="truss"||nt==="pod")){let Kt=((R>>1)+Ut)%3,$t=Math.abs(ft),qt=((b.swing*W-$t*1.1)%1+1)%1,Qt=qt<pt?Math.sin(qt/pt*Math.PI):0,fe=Kt===0?1.15+.35*Qt*O:1-G.sparse*(.94-.38*Qt*O);ct*=fe}else if(O>.05&&(nt==="mh"||nt==="up"||nt==="truss"||nt==="pod"||nt==="boom")){let Kt=Math.abs(ft),$t=((b.swing*W-Kt*1.15)%1+1)%1,qt=$t<pt?Math.sin($t/pt*Math.PI):0,Qt=1-O*.56+O*.96*qt;if(G.chase){let fe=(R+(nt==="boom"?Ut>>1:Ut)&1)===0;Qt*=G.preset==="chase"?fe?1.2:.14:fe?1.1:.62}ct*=Qt}else if(G.chase&&(nt==="mh"||nt==="up"||nt==="truss"||nt==="pod"||nt==="boom")){let Kt=(R+(nt==="boom"?Ut>>1:Ut)&1)===0;ct*=G.preset==="chase"?Kt?1.25:.08:Kt?1.12:.52}nt==="follow"?(_t(Mt,b,Wt),Mt.dir.subVectors(Wt,Mt.position),j=Mt.dir.length()*1.12,Mt.dir.normalize()):(oe(J,Mt,G.preset,G.sweep,b,Bt),Mt.dir.lerp(J,Lt).normalize());let kt=Mt.dir;if(kt.y<-.08&&ct>.004){let Kt=It(Mt.position,kt,Q,Rt);if(nt!=="follow"&&(j=Math.min(Tt*1.55,Kt*1.24)),Nt<$&&gt<ko&&Kt<Tt*1.55&&!(Mt.userData.n>$&&Ut%2)){let $t=qs[nt][0]+(qs[nt][1]*n*G.beamSpread-qs[nt][0])*Kt/Tt,qt=ct*zf[nt]*1.35*(.38+.62*-kt.y)/(.55+.38*$t/2);Yt(gt,Mt.position.x+kt.x*Kt,zt,Mt.position.z+kt.z*Kt,kt,$t,tt*3,qt,tt*3,!1),gt++,Nt++}}else if(Ct&&kt.y>.18&&ct>.08&&(nt==="mh"||nt==="up"||nt==="back")){let Kt=Ct(Mt.position.x,Mt.position.z),$t=(Kt-Mt.position.y)/kt.y;if($t>4&&$t<Tt*2.4){let qt=Mt.position.x+kt.x*$t,Qt=Mt.position.z+kt.z*$t;if(Kt=Ct(qt,Qt),$t=(Kt-Mt.position.y)/kt.y,qt=Mt.position.x+kt.x*$t,Qt=Mt.position.z+kt.z*$t,(!Vt||Math.abs(qt)<Vt.x&&Math.abs(Qt)<Vt.z)&&$t>4&&$t<Tt*2.4&&(j=Math.min(j,$t*1.06),mt<it&&gt<ko&&(Ut%2===0||s>=2))){let Se=Math.min(6.5*n,Math.max(1.2,(qs[nt][0]+(qs[nt][1]*n*G.beamSpread-qs[nt][0])*$t/Tt)*1.35)),we=ct*zf[nt]*.68*(.3+.7*kt.y)*Math.max(.2,1-$t/(Tt*2.6));Yt(gt,qt,Kt,Qt,kt,Se,tt*3,we,tt*3,!0),gt++,mt++}}}rt.setFromUnitVectors(Pt,kt),M.setMatrixAt(tt,lt.compose(Mt.position,rt,ot)),h[tt*2]=j,h[tt*2+1]=ct,st>=0&&(D.set([kt.x,kt.y,kt.z,ct],st*4),d.setMatrixAt(st,lt.compose(Mt.position,rt,ot)))}M.instanceMatrix.needsUpdate=g.needsUpdate=U.needsUpdate=!0,c>0&&(d.instanceMatrix.needsUpdate=!0),F.count=gt,F.visible=gt>0,gt&&(F.instanceMatrix.needsUpdate=K.needsUpdate=xt.needsUpdate=!0)}function N(b){s=sm(b,0,2),u.uTier.value=s,s||(F.visible=!1)}return{beams:a,beamMesh:M,headMesh:d,lensMesh:k,poolMesh:F,placeLenses:Ht,setColors:Z,setTier:N,update:Jt,state:()=>({beams:l,pools:F.visible?F.count:0,tier:s})}}var wu=()=>{},w2=`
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
  }`,T2=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit, uHdr;
  ${Jn}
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
  }`,A2=`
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
  }`,E2=`
  varying float vT; varying float vD; varying float vAlt; varying float vCore;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix;
  ${Jn}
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
  }`,am=`
  attribute float aAlt;
  varying vec2 vUv; varying float vD; varying float vAlt;
  void main() {
    vUv = uv;
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,C2=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix;
  ${Jn}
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
  }`,R2=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uHdr, uLaserMix;
  ${Jn}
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
  }`;function P2({venue:i,seats:t=[],front:e,zBack:n}){let s=i&&i.floor&&i.floor.w?i.floor.w/2:48,r=i&&i.floor&&i.floor.d?i.floor.d/2:Math.abs(n||90),a=Math.max(0,r-s),o=1/0,l=0,c=!1;for(let S=0;S<t.length;S++){let T=t[S];if(T.kind!=="floor")continue;c=!0,T.z<o&&(o=T.z);let d=Math.max(-a,Math.min(a,T.z)),v=Math.hypot(T.x,T.z-d);v>l&&(l=v)}c||(l=s*.84,o=e+5);let u=Math.min(s-1.5,Math.max(l+1.5,(l+s)/2)),m=Math.min(o-2.2,(e+o)/2),f=Math.max(0,-a-m),p=Math.sqrt(Math.max(1,u*u-f*f)),h=Math.asin(Math.min(.95,f/u)),y=[],x=(S,T,d,v,_,D)=>{for(let C=0;C<D;C++){let U=v+(_-v)*(C/D);y.push([S+Math.cos(U)*d,T+Math.sin(U)*d])}};for(let S=0;S<24;S++)y.push([-p+2*p*S/24,m]);h>.01&&x(0,-a,u,-h,0,10);for(let S=0;S<24;S++)y.push([u,-a+2*a*S/24]);x(0,a,u,0,Math.PI,48);for(let S=0;S<24;S++)y.push([-u,a-2*a*S/24]);h>.01&&x(0,-a,u,Math.PI,Math.PI+h,10);let g=[0];for(let S=0;S<y.length;S++){let T=y[S],d=y[(S+1)%y.length];g.push(g[S]+Math.hypot(d[0]-T[0],d[1]-T[1]))}let w=g[y.length]||1;function M(S){let T=(S%1+1)%1*w,d=0,v=y.length;for(;v-d>1;){let I=d+v>>1;g[I]<=T?d=I:v=I}let _=y[d],D=y[(d+1)%y.length],C=g[d+1]-g[d]||1,U=(T-g[d])/C;return{x:_[0]+(D[0]-_[0])*U,z:_[1]+(D[1]-_[1])*U,yaw:Math.atan2(D[0]-_[0],D[1]-_[1])}}return{rx:u,zFront:m,total:w,at:M}}function I2({venue:i,front:t,zBack:e}){let n=Math.min(48,i.floor.w*.42),s=Math.min(54,(e-t)*.42),r=t+s+8;return{rx:n,rz:s,cz:r,at(a){let o=a*Math.PI*2;return{x:Math.sin(o)*n,y:22+Math.sin(o*2)*1.8,z:r-Math.cos(o)*s}}}}function om({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:a,trussY:o,zBack:l,venue:c,seats:u=[],fxCfg:m={},roofY:f=null,mobile:p=!1,reduce:h=!1,silhouetteTex:y,glowTex:x}){let g=m||{},w=new bn;i.add(w);let M=new fn,S=null,T=0;if(g.splitScreen&&s){let{sc:Ot,pos:Ht}=s,Dt=Ot.w/2+.15,jt=new Dn({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),ue=new je({color:"#5fd4ff",transparent:!0,opacity:.8,blending:gn}),ae=Xt=>{let te=new bn,ne=new he(new ze(Dt,Ot.h+.2,.14),jt);te.add(ne);let xe=new he(new Le(.18,Ot.h),ue);return xe.position.set(-Xt*(Dt/2-.09),0,.09),te.add(xe),te.position.set(Ht.x+Xt*(Dt/2),Ht.y,Ht.z+.12),t.add(te),{g:te,side:Xt,x0:Ht.x+Xt*(Dt/2),travel:Dt+1.4}};S={list:[ae(-1),ae(1)],seamMat:ue,doorMat:jt}}let d={uWater:{value:0}},v=null,_=!1,D=0,C=0;function U(){if(_||!g.water)return;_=!0;let Ot=new Ae({uniforms:{...e,...d},transparent:!0,depthWrite:!1,blending:gn,side:Ye,vertexShader:w2,fragmentShader:T2}),Ht=new Le(1,1);Ht.translate(0,.5,0);let Dt=p?4:6;v=new pn(Ht,Ot,Dt);for(let jt=0;jt<Dt;jt++){let ue=(jt+.5)/Dt-.5;M.position.set(ue*(n.w*.78),n.h,a-.45),M.rotation.set(0,0,0),M.scale.set(2.8,12.5,1),M.updateMatrix(),v.setMatrixAt(jt,M.matrix)}v.instanceMatrix.needsUpdate=!0,v.visible=!1,v.frustumCulled=!1,v.raycast=wu,w.add(v)}let I={uI:{value:0},uLaserCol:{value:new Zt("#dceeff")},uLaserMix:{value:0}},k=null,P=null,B=null,V=[],K=!1;function xt(){if(K||!g.lasers)return;K=!0;let Ot=p?16:24,Ht=new un(.04,.22,140,6,1,!0);Ht.translate(0,-70,0);let Dt=new Float32Array(Ot);for(let Xt=0;Xt<Ot;Xt++){let te=Xt/(Ot-1)*2-1;Dt[Xt]=Xt%2?1:0,V.push({k:te,x:te*(n.w*.48),y:o-.15,z:r.z+1.5})}Ht.setAttribute("aAlt",new Ke(Dt,1));let jt=new Ae({uniforms:{...e,...I},...mi,side:Ye,vertexShader:A2,fragmentShader:E2});k=new pn(Ht,jt,Ot),k.visible=!1,k.frustumCulled=!1,k.raycast=wu,w.add(k);let ue=new Le(110,125);ue.translate(0,62.5,0),ue.setAttribute("aAlt",new Ke(new Float32Array([0,.5,1]),1));let ae=new Ae({uniforms:{...e,...I},...mi,side:Ye,vertexShader:am,fragmentShader:C2});if(P=new pn(ue,ae,3),P.visible=!1,P.frustumCulled=!1,P.raycast=wu,w.add(P),f){let Xt=new Le(2.6,2.6);Xt.rotateX(Math.PI/2),Xt.setAttribute("aAlt",new Ke(Dt.slice(),1));let te=new Ae({uniforms:{...e,...I},...mi,side:Ye,vertexShader:am,fragmentShader:R2});B=new pn(Xt,te,Ot),B.visible=!1,B.frustumCulled=!1,B.raycast=wu,w.add(B)}}let et=null,F=!1,L=!1,wt=0,lt=null,rt=null,at=null,ot=null,Pt=g.roam||"";function J(){if(!(F||!Pt)){if(F=!0,Pt==="balloon"){et=new bn,rt=new Dn({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let Ot=new he(new mo(4.2,20,14),rt);Ot.position.y=6.2,et.add(Ot),lt=new Di(new Si({map:x,color:"#5fd4ff",transparent:!0,opacity:.5,blending:gn,depthWrite:!1})),lt.scale.set(14,14,1),lt.position.y=6.2,et.add(lt);let Ht=new je({color:"#cbd5e1"});for(let[ue,ae]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let Xt=new he(new un(.03,.03,3.2,4),Ht);Xt.position.set(ue,2.5,ae),et.add(Xt)}let Dt=new he(new ze(2.1,1.1,2.1),new Dn({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));Dt.position.y=.55,et.add(Dt);let jt=new Di(new Si({map:y,transparent:!0,depthWrite:!1}));jt.scale.set(1.25,2.1,1),jt.position.set(0,1.55,0),et.add(jt),et.visible=!1,i.add(et)}else if(Pt==="cart"){at=P2({venue:c,seats:u,front:a,zBack:l}),et=new bn,rt=new Dn({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let Ot=new he(new ze(2.2,1.4,3.4),rt);Ot.position.y=.7,et.add(Ot);let Ht=new he(new ze(2.35,.16,3.55),new je({color:"#7dd3fc"}));Ht.position.y=1.42,et.add(Ht),lt=new Di(new Si({map:x,color:"#5fd4ff",transparent:!0,opacity:.45,blending:gn,depthWrite:!1})),lt.scale.set(8,8,1),lt.position.y=2.4,et.add(lt);let Dt=new Di(new Si({map:y,transparent:!0,depthWrite:!1}));Dt.scale.set(1.25,2.1,1),Dt.position.set(0,2.45,0),et.add(Dt),et.visible=!1,i.add(et)}}}function Wt(Ot){if(et){if(Pt==="balloon"){ot=ot||I2({venue:c,front:a,zBack:l});let Ht=ot.at(Ot);et.position.set(Ht.x,Ht.y,Ht.z)}else if(Pt==="cart"&&at){let Ht=at.at(Ot);et.position.set(Ht.x,.05,Ht.z),et.rotation.y=Ht.yaw}}}function re(Ot){return Pt?(L=!!Ot,L&&(J(),Wt(wt)),L):!1}function Gt(Ot,Ht,Dt,jt,ue=1,ae=null){if(S){T+=((Ht?1:0)-T)*Math.min(1,Ot*(h?40:1.8));let ne=T<.5?2*T*T:1-Math.pow(-2*T+2,2)/2;S.list.forEach(xe=>{xe.g.position.x=xe.x0+xe.side*xe.travel*ne,xe.g.visible=T<.995}),S.seamMat.color.copy(e.uC1.value),S.seamMat.opacity=(1-ne)*(.45+.45*(1-jt))}let Xt=Ht||jt<.98;if(g.water&&(Xt||D>.02)){U(),Xt&&e.uFireK.value>.1&&(C=Math.max(C,2.4)),C>0&&(C=Math.max(0,C-Ot));let te=Xt&&Dt?Math.max(e.uFireK.value,C>0?Math.min(1,C*.8):0,Dt.raise>.65?(Dt.raise-.55)*1.6:0):0;D+=(te-D)*Math.min(1,Ot*(te>D?7:2.6)),d.uWater.value=D,v&&(v.visible=D>.02)}if(g.lasers&&(Xt||K)){Xt&&xt();let te=Xt&&Dt,ne=Dt&&Dt.t||0,xe=Dt&&Dt.hit||0,pe=Dt&&Dt.raise||0,be=e.uFireK.value,Z=te?Sn.clamp(.24+xe*.36+pe*.36+be*.45,0,1)*ue:0;if(k){let _e=Z>.04;if(k.visible=_e,P&&(P.visible=_e),B&&(B.visible=_e),I.uI.value=Z,ae&&ae.laserCol?(I.uLaserCol.value.set(ae.laserCol),I.uLaserMix.value=1):I.uLaserMix.value=0,_e){let me=!!(ae&&ae.preset==="lattice");M.scale.set(1,1,1);for(let oe=0;oe<V.length;oe++){let zt=V[oe],It=h?0:Math.sin(ne*(me?1.15:.95)+zt.k*2.2)*(me?.16:.32),Yt=oe%2?1:-1,Jt=me?-Math.PI*.61-oe%3*.085-Math.cos((h?0:ne*.7)+oe)*.06:-Math.PI*.68-Math.cos((h?0:ne*.58)+Math.abs(zt.k)*1.6)*.16,N=me?Yt*(.72+Math.abs(zt.k)*.34)+It:zt.k*.58+It,b=me?Yt*.52+zt.k*.18:zt.k*.4;if(M.position.set(zt.x,zt.y,zt.z),M.rotation.set(Jt,N,b),M.updateMatrix(),k.setMatrixAt(oe,M.matrix),B&&f){let G=-M.matrix.elements[4],ut=-M.matrix.elements[5],Q=-M.matrix.elements[6];if(ut>.08){let Rt=f(zt.x,zt.z+35),Bt=Math.min(130,Math.max(10,(Rt-zt.y)/ut)),_t=zt.x+G*Bt,Ct=zt.z+Q*Bt;Rt=f(_t,Ct),M.position.set(_t,Rt-.25,Ct),M.rotation.set(0,0,0),M.scale.setScalar(1+xe*.5),M.updateMatrix(),B.setMatrixAt(oe,M.matrix),M.scale.set(1,1,1)}}}if(k.instanceMatrix.needsUpdate=!0,B&&(B.instanceMatrix.needsUpdate=!0),P){let oe=h?0:ne;for(let zt=0;zt<3;zt++){let It=zt-1;M.position.set(It*(n.w*.22),o-.3,r.z+1.8),M.rotation.set(Math.PI*.41+Math.sin(oe*.52+zt*2.1)*.09,It*.24+Math.cos(oe*.38+zt)*.14,Math.sin(oe*.45+zt*1.7)*.18),M.scale.set(1,1,1),M.updateMatrix(),P.setMatrixAt(zt,M.matrix)}P.instanceMatrix.needsUpdate=!0}}}}if(Pt&&(L||F)){let te=L&&Xt;if(te&&J(),et&&(et.visible=te,te)){h||(wt=(wt+Ot/46)%1),Wt(wt);let ne=e.uC1.value;rt&&rt.emissive.copy(ne),lt&&lt.material.color.copy(ne)}}}return{update:Gt,setRoam:re,triggerWater(){g.water&&(U(),C=2.4)},isRoam:()=>L&&!!Pt,roamKind:()=>Pt,state:()=>({doors:S?+T.toFixed(2):null,water:g.water?+D.toFixed(2):null,lasers:k&&k.visible?V.length:0,roam:L&&Pt?Pt:null})}}var L2=`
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
  }`,D2=`
  uniform vec3 uStageCol; uniform float uFireK, uWarmHeat, uHdr;
  varying float vAlpha; varying float vD;
  ${Jn}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uStageCol, vec3(0.84, 0.95, 1.0), 0.45), vec3(1.0, 0.72, 0.35), uWarmHeat * 0.65);
    col = mix(col, vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    float gain = mix(1.0, 1.6, uHdr);
    gl_FragColor = vec4(col * gain, g * vAlpha * fogK(vD));
    #include <colorspace_fragment>
  }`,lm=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,N2=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer, uWarmHeat, uBlackout, uHdr;
  ${Jn}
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
  }`,U2=`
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
  }`,F2=`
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
  }`,O2=`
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
  }`,B2=`
  varying vec2 vP; varying float vMode; varying float vD; varying float vDir;
  uniform vec3 uStageCol; uniform float uHouse, uThermal, uStrobe, uHdr;
  ${Jn}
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
  }`,z2=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uFireK, uHouse, uBack, uWarmHeat, uHdr;
  ${Jn}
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
  }`;function cm({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:a,venue:o,towers:l=[],backHaze:c=null,mobile:u=!1,reduce:m=!1,glowTex:f}){let p=u?180:380,h=u?140:280,y=!1,x=null,g=null,w=null,M=[],S=null,T=null,d=null,v=null,_=null,D=null,C=null,U=null,I=null,k=null,P=u?1:2,B=99,V=0,K=-99,xt=new Zt,et=new Zt("#ffffff");function F(){y&&(x.visible=!m&&P>=1,g.setDrawRange(0,P>=2?p:Math.round(p*.55)),M[0].visible=P>=1,M[1].visible=P>=2,P<1&&D&&(D.visible=!1),S.instanceCount=P>=2?h:Math.round(h*.6))}function L(){if(y)return;y=!0;let at=new bn;i.add(at);let ot=o.floor.w,Pt=Math.min(95,Math.abs(a-s)+18),J=Math.max(16,r+4);g=new dn;let Wt=new Float32Array(p*3),re=new Float32Array(p*3),Gt=1337,Ot=()=>(Gt=Gt*16807%2147483647)/2147483647;for(let Q=0;Q<p;Q++)Wt[Q*3]=(Ot()-.5)*ot*1.15,Wt[Q*3+1]=Ot()*J,Wt[Q*3+2]=s-6+Ot()*Pt,re[Q*3]=Ot(),re[Q*3+1]=Ot(),re[Q*3+2]=Ot();g.setAttribute("position",new Bn(Wt,3)),g.setAttribute("aSeed",new Bn(re,3)),w={uPR:{value:1},uSpan:{value:[ot,J]}};let Ht=new Ae({uniforms:{...e,...w},transparent:!0,depthWrite:!1,blending:gn,vertexShader:L2,fragmentShader:D2});x=new cr(g,Ht),x.frustumCulled=!1,x.layers.set(2),at.add(x);let Dt=Math.min(ot*.95,n.w*1.85),jt=Math.min(36,Math.max(20,Pt*.42)),ue=new Le(Dt,jt);for(let Q=0;Q<2;Q++){let Rt=new Ae({uniforms:{...e,uLayer:{value:Q}},transparent:!0,depthWrite:!1,blending:gn,side:Ye,vertexShader:lm,fragmentShader:N2}),Bt=new he(ue,Rt);Bt.rotation.x=-Math.PI/2,Bt.position.set(0,n.h+.35+Q*1.75,s+jt*.32-4),Bt.layers.set(2),at.add(Bt),M.push(Bt)}let ae=new Le(1,1,1,6);S=new Ni,S.index=ae.index,S.attributes.position=ae.attributes.position;let Xt=new Float32Array(h*3),te=new Float32Array(h*3),ne=new Float32Array(h*4);for(let Q=0;Q<h;Q++){let Rt=Q%4-1.5;Xt[Q*3]=Rt*(n.w*.24)+(Ot()-.5)*1.4,Xt[Q*3+1]=n.h+.3,Xt[Q*3+2]=s-.3,te[Q*3]=Rt*3.8+(Ot()-.5)*14,te[Q*3+1]=14+Ot()*13,te[Q*3+2]=9+Ot()*24,ne[Q*4]=Ot()*Math.PI*2,ne[Q*4+1]=3.2+Ot()*5.5,ne[Q*4+2]=Ot(),ne[Q*4+3]=Ot()*.28}S.setAttribute("aOrigin",new Ke(Xt,3)),S.setAttribute("aVel",new Ke(te,3)),S.setAttribute("aMisc",new Ke(ne,4)),S.instanceCount=h,T={uAge:{value:99}};let xe=new Ae({uniforms:{...e,...T},transparent:!0,depthWrite:!1,side:Ye,vertexShader:U2,fragmentShader:F2});d=new he(S,xe),d.frustumCulled=!1,d.visible=!1,at.add(d);let pe=u?6:8,be=u?3:5,Z=pe+be+l.length,_e=new Le(2,2),me=new Ni;me.index=_e.index,me.attributes.position=_e.attributes.position,me.attributes.uv=_e.attributes.uv;let oe=new Float32Array(Z*3),zt=new Float32Array(Z);for(let Q=0;Q<pe;Q++)oe.set([((Q+.5)/pe-.5)*n.w*.88,r+.12,s+.2],Q*3);for(let Q=0;Q<be;Q++)oe.set([((Q+.5)/be-.5)*n.w*.7,r+.28,s-.15],(pe+Q)*3);l.forEach((Q,Rt)=>oe.set(Q,(pe+be+Rt)*3)),zt.fill(1,pe),me.setAttribute("aPos",new Ke(oe,3)),me.setAttribute("aMode",new Ke(zt,1)),me.instanceCount=Z,_={uSize:{value:Math.max(1.8,Math.min(3,n.w*.06))},uThermal:{value:0},uStrobe:{value:0}};let It=new Ae({uniforms:{...e,..._},...mi,vertexShader:O2,fragmentShader:B2});v=new he(me,It),v.frustumCulled=!1,v.renderOrder=4,v.layers.set(2),at.add(v),c&&(C={uBack:{value:0}},D=new he(new Le(c.w,c.h),new Ae({uniforms:{...e,...C},...mi,side:Ye,vertexShader:lm,fragmentShader:z2})),D.position.set(c.x,c.y+c.h/2,c.z),D.visible=!1,D.raycast=()=>{},at.add(D)),U=new bn,U.visible=!1,U.layers.set(2);let Yt=new he(new un(.0165,.0145,.13,14),new Dn({color:"#121622",roughness:.48,metalness:.4}));Yt.position.y=.065;let Jt=new he(new un(.0205,.0175,.022,14),new Dn({color:"#cbd5e1",roughness:.22,metalness:.88}));Jt.position.y=.134;let N={uStickCol:{value:new Zt("#02b4f5")},uBoost:{value:0},uHdr:e.uHdr};I=new Ae({uniforms:N,vertexShader:`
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
        }`}),I.userData={u:N};let b=new he(new un(.0185,.0175,.215,16),I);b.position.y=.252;let G=new he(new un(.013,.0185,.022,16),I);G.position.y=.37,k=new je({map:f,color:"#02b4f5",transparent:!0,opacity:.42,blending:gn,depthWrite:!1,side:Ye});let ut=new he(new Le(.28,.4),k);ut.position.set(0,.255,-.012),U.add(Yt,Jt,b,G,ut),U.traverse(Q=>{Q.layers.set(2),Q.renderOrder=8}),t.add(U),t.parent||i.add(t),F()}function wt(){m||(L(),B=0,T.uAge.value=0,d.visible=!0)}function lt(){V=Math.min(1,V+.85)}function rt(at,ot,Pt,{house:J,mode:Wt,cmp:re,pr:Gt,light:Ot}){let Ht=ot&&J<.92;if(!y){if(!Ht&&B>=11)return;L()}w.uPR.value=Gt||1,V=Math.max(0,V-at*3.4),B<11?(B+=at,T.uAge.value=B,d.visible=B<10.6):d.visible=!1,_.uThermal.value=Ht&&Ot?Ot.blinderThermal:0,_.uStrobe.value=Ht&&Ot&&!m?Ot.strobe:0,v.visible=_.uThermal.value>0||_.uStrobe.value>0,D&&(C.uBack.value=Ot?Ot.back:0,D.visible=Ht&&P>=1&&C.uBack.value>.02),P>=1&&(M[0].visible=Ht,M[1].visible=Ht&&P>=2),x.visible=Ht&&!m&&P>=1,Ht&&Pt&&(Pt.fire||Pt.raise>.88&&Pt.hit>.72)&&(Pt.t-K>15||B>10.5)&&(K=Pt.t,wt());let Dt=Ht&&Wt==="seat"&&!re;if(U.visible=Dt,Dt&&Pt){let jt=m?0:Math.sin(Pt.swing*Math.PI),ue=Pt.hit||0,ae=Pt.raise||0,Xt=V*.11+ae*.04;U.position.set(.24-jt*.018,-.34+Math.abs(jt)*.038+ue*.016+Xt,-.52),U.rotation.set(.18-jt*.34-V*.45-ae*.14,-.14,.24-jt*.18),xt.copy(e.uC1.value),I.userData.u.uStickCol.value.copy(xt),I.userData.u.uBoost.value=Math.min(1,ue*.45+V*.75),k.color.copy(xt),k.opacity=.34+ue*.2+ae*.14+V*.24}}return{update:rt,launchConfetti:wt,pump:lt,setTier(at){P=Math.max(0,Math.min(2,at)),F()},state(){return{tier:P,confetti:y?d.visible:!1,blinders:y?v.visible:!1,thermal:y?+_.uThermal.value.toFixed(2):0,penlight:y?U.visible:!1,haze:y?M.filter(at=>at.visible).length:0}}}}var kf=new Le(1,1);function Hf(i,t){let e=new Ni;return e.index=kf.index,e.setAttribute("position",kf.getAttribute("position")),e.setAttribute("uv",kf.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new Ke(new Float32Array(t*s),s))),e}var Gf=`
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
`,um=`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
  float bodySize() { return aMeta.y / 1.65; }                   // \u8207 headGeoC \u7684 aSeed.w \u4E00\u81F4\uFF0C\u78BA\u4FDD\u624B\u71C8\u8207\u624B\u81C2 1:1 \u9396\u5408
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`,k2=`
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
`;function hm(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=a=>`vec3(${a.map(o=>o.toFixed(3)).join(", ")})`,r=t?`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec2 o = localP * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec3 w = aBase + vec3(localP, 0.0) * aSeed.w;`;return new Ae({uniforms:i,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      varying vec2 vHand;
      ${Gf}
      ${t?um:""}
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
      ${Jn}
      ${Gf}
      ${k2}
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
      }`})}function fm(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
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
        vec3 w = grip + vec3(m.x * aSeed.w, 0.0, 0.0) + axis * (m.y * aSeed.w);`,s=t?" varying float vFar;":"";return new Ae({uniforms:i,transparent:!0,depthWrite:!1,blending:gn,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      const vec2 SIZE = vec2(.36, .36);
      ${Jn}
      ${Gf}
      ${t?um:""}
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
      }`})}function ha(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],a=e-s[1],o=r*r+a*a;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(o,c*c)))}}return n.y0+(n.k||0)*o}var Ho=(i,t)=>i*65536+t;function Tu(){let i=new Map;return{map:i,add(t,e,n){let s=Ho(Math.floor(t/4),Math.floor(e/4)),r=i.get(s);r?(r.list.push(n),n.y<r.minY&&(r.minY=n.y),n.y>r.maxY&&(r.maxY=n.y)):i.set(s,{list:[n],minY:n.y,maxY:n.y})},near(t,e,n,s){let r=Math.floor((t-n)/4),a=Math.floor((t+n)/4),o=Math.floor((e-n)/4),l=Math.floor((e+n)/4);for(let c=r;c<=a;c++)for(let u=o;u<=l;u++){let m=i.get(Ho(c,u));if(m){let f=m.list;for(let p=0;p<f.length;p++)if(s(f[p]))return!0}}return!1}}}var dm=i=>`${i.block}|${i.yaw.toFixed(2)}`;function Au(i){let t=Tu(),e=new Map;for(let d=0;d<i.length;d++){let v=i[d];if(t.add(v.x,v.z,v),v.kind==="floor")continue;let _=dm(v),D=e.get(_);D||e.set(_,D=new Map);let C=D.get(v.row);C||D.set(v.row,C={block:v.block,row:v.row,y:v.y,yaw:v.yaw,ax:Math.cos(v.yaw),az:-Math.sin(v.yaw),nx:Math.sin(v.yaw),nz:Math.cos(v.yaw),t0:1/0,t1:-1/0,v:0,n:0});let U=v.x*C.ax+v.z*C.az;U<C.t0&&(C.t0=U),U>C.t1&&(C.t1=U),C.v+=v.x*C.nx+v.z*C.nz,C.n++}let n=[],s=[];for(let[d,v]of e){let _=[...v.values()].sort((C,U)=>C.y-U.y),D={key:d,rows:_};_.forEach((C,U)=>{C.v/=C.n,C.i=U,C.part=D,C.link=[null,null],C.grounded=!1,s.push(C)}),n.push(D)}let r=new Map;for(let d of s){let v=`${d.yaw.toFixed(2)}|${d.y.toFixed(1)}`,_=r.get(v);_?_.push(d):r.set(v,[d])}for(let d of s)d.inside=r.get(`${d.yaw.toFixed(2)}|${d.y.toFixed(1)}`).some(v=>v.part!==d.part&&Math.abs(v.v-d.v)<.25&&v.t0<d.t0&&v.t1>d.t1);for(let d of n)d.inside=d.rows.every(v=>v.inside);let a=(d,v,_=0)=>[d.ax*v+d.nx*(d.v+_),d.az*v+d.nz*(d.v+_)];function o(d,v,_,D,C,U){let I=Math.cos(_),k=-Math.sin(_),P=Math.sin(_),B=Math.cos(_),V=Math.hypot(D,C)+.3,K=U-.4,xt=Math.floor((d-V)/4),et=Math.floor((d+V)/4),F=Math.floor((v-V)/4),L=Math.floor((v+V)/4),wt=t.map,lt=D+.25,rt=C+.25,at=-1/0;for(let ot=xt;ot<=et;ot++)for(let Pt=F;Pt<=L;Pt++){let J=wt.get(Ho(ot,Pt));if(!J||J.minY>K||J.maxY<=at)continue;let Wt=J.list;for(let re=0;re<Wt.length;re++){let Gt=Wt[re];if(Gt.y>K||Gt.y<=at)continue;let Ot=Gt.x-d,Ht=Gt.z-v;Math.abs(Ot*I+Ht*k)<lt&&Math.abs(Ot*P+Ht*B)<rt&&(at=Gt.y)}}return at}function l(d,v,_,D,C,U,I){let k=Math.cos(_),P=-Math.sin(_),B=Math.sin(_),V=Math.cos(_),K=Math.hypot(D,C)+.3,xt=Math.floor((d-K)/4),et=Math.floor((d+K)/4),F=Math.floor((v-K)/4),L=Math.floor((v+K)/4),wt=t.map,lt=D+.23,rt=C+.2;for(let at=xt;at<=et;at++)for(let ot=F;ot<=L;ot++){let Pt=wt.get(Ho(at,ot));if(!Pt||Pt.maxY+2.1<=U||Pt.minY>=I)continue;let J=Pt.list;for(let Wt=0;Wt<J.length;Wt++){let re=J[Wt];if(re.y+2.1<=U||re.y>=I)continue;let Gt=re.x-d,Ot=re.z-v;if(Math.abs(Gt*k+Ot*P)<lt&&Math.abs(Gt*B+Ot*V)<rt)return!0}}return!1}let c=Tu(),u=1/0;for(let d of s){d.y<u&&(u=d.y);let v=Math.max(1,Math.ceil((d.t1-d.t0)/2));for(let _=0;_<=v;_++){let[D,C]=a(d,d.t0+(d.t1-d.t0)*_/v);c.add(D,C,{x:D,z:C,y:d.y})}}function m(d,v,_,D,C){let U=C-.4;if(u>U)return!1;let I=Math.cos(_),k=-Math.sin(_),P=Math.sin(_),B=Math.cos(_),V=36,K=V/2,xt=d-P*K,et=v-B*K,F=Math.abs(I)*D+Math.abs(P)*K,L=Math.abs(k)*D+Math.abs(B)*K,wt=Math.floor((xt-F)/4),lt=Math.floor((xt+F)/4),rt=Math.floor((et-L)/4),at=Math.floor((et+L)/4),ot=c.map;for(let Pt=wt;Pt<=lt;Pt++)for(let J=rt;J<=at;J++){let Wt=ot.get(Ho(Pt,J));if(!Wt||Wt.minY>U)continue;let re=Wt.list;for(let Gt=0;Gt<re.length;Gt++){let Ot=re[Gt];if(Ot.y>U)continue;let Ht=Ot.x-d,Dt=Ot.z-v,jt=-(Ht*P+Dt*B);if(jt>.3&&jt<V&&Math.abs(Ht*I+Dt*k)<D)return!0}}return!1}let f=d=>d.part.rows[0].y>=9;function p(d,v,_,D,C,U,I,k,P=!0){if(P&&o(d,v,_,D,C,U)===-1/0&&!m(d,v,_,D+(k?2.5:0),U))return{grounded:!0,h:U+.05};let B=o(d-Math.sin(_)*3,v-Math.cos(_)*3,_,D,C+3,U);return{grounded:!1,h:Math.min(U+.05,B===-1/0?2.2:Math.max(.35,I+.08,Math.min(2.2,U-B-2.1)))}}let h=[Tu(),Tu()];for(let d of s)d.end=[a(d,d.t0),a(d,d.t1)],h[0].add(d.end[0][0],d.end[0][1],d),h[1].add(d.end[1][0],d.end[1][1],d);function y(d,v){let[_,D]=d.end[v],C=v?1:-1,U=null,I=1/0;return h[1-v].near(_,D,11,k=>{if(k.part===d.part||Math.abs(k.y-d.y)>.36||k.nx*d.nx+k.nz*d.nz<.45)return!1;let P=k.end[1-v][0]-_,B=k.end[1-v][1]-D,V=Math.hypot(P,B),K=C*(P*d.ax+B*d.az),xt=Math.abs(P*d.nx+B*d.nz);if(V>11||K<.25||xt>.5+K*.6||V>9&&k.nx*d.nx+k.nz*d.nz>.995)return!1;let et=V+Math.abs(k.y-d.y)*3;return et<I&&(I=et,U=k),!1}),U}let x=[],g=new Map;for(let d of s)g.set(d,y(d,0));for(let d of s){let v=y(d,1);if(!v||g.get(v)!==d)continue;let[_,D]=d.end[1],[C,U]=v.end[0],I=C-_,k=U-D,P=Math.hypot(I,k),B=Math.atan2(-k,I),V=Math.min(d.y,v.y),K={a:d,b:v,x:(_+C)/2,z:(D+U)/2,yaw:B,ax:Math.cos(B),az:-Math.sin(B),nx:Math.sin(B),nz:Math.cos(B),dist:P,y:V,grounded:!1,next:null,prev:null};P>.7&&l(K.x,K.z,B,P/2-.3,.2,V-.3,V-.01)||(d.link[1]=v.link[0]=K,x.push(K))}for(let d of x){let v=d.a.part.rows[d.a.i+1],_=d.b.part.rows[d.b.i+1],D=v&&v.link[1]||null;D&&D.b.part===d.b.part?(d.next=D,D.prev=d):_&&_.link[0]&&_.link[0].a.part===d.a.part&&(d.next=_.link[0],_.link[0].prev=d)}let w=(d,v)=>d.i===0&&d.y>v.y+.1;for(let d of s)d.open=[0,1].map(v=>{if(d.link[v])return!1;let[_,D]=d.end[v],C=v?1:-1;return!h.some(U=>U.near(_,D,2.2,I=>I.part!==d.part&&Math.abs(I.y-d.y)<=1.2&&!w(I,d)&&I.end.some(k=>{let P=k[0]-_,B=k[1]-D,V=C*(P*d.ax+B*d.az);return V>.3&&V<2.05&&Math.abs(P*d.nx+B*d.nz)<.65})))});function M(d,v){let[_,D]=d.end[v],C=v?1:-1,U=1/0;for(let B of h)B.near(_,D,2.6,V=>{if(V.part===d.part||Math.abs(V.y-d.y)>7||w(V,d))return!1;for(let K of V.end){let xt=K[0]-_,et=K[1]-D,F=C*(xt*d.ax+et*d.az);F>.2&&F<2.6&&Math.abs(xt*d.nx+et*d.nz)<.7&&F<U&&(U=F)}return!1});let I=U<2.6?Math.max(0,U/2+.12-.35):0;if(I<.05)return 0;let[k,P]=a(d,v?d.hi+I/2:d.lo-I/2);return l(k,P,d.yaw,I/2,.3,d.y-.35,d.y-.01)?0:I}let S=[],T=(d,v,_,D,C,U,I)=>{let k=.375+C,P=(.375-C)/2;S.push({x:v+d.nx*P,y:U-I.h/2,z:_+d.nz*P,yaw:d.yaw,w:D,h:I.h,d:k,grounded:I.grounded})};for(let d of s){let v=d.part.rows,_=v[d.i-1],D=v[d.i+1];d.lo=d.t0-.35,d.hi=d.t1+.35;let C=D?d.v-D.v:0,U=C>.575+.375-.03&&C<=1.35?C-.375+.03:.575;if(_&&_.v-d.v<1.35)for(let[V,K,xt]of[[0,d.t0,_.t0],[1,d.t1,_.t1]]){let et=V?xt-K:K-xt;if(et<.3||et>4)continue;let F=(K+xt)/2+(V?.4:-.4),[L,wt]=a(d,F);l(L,wt,d.yaw,Math.max(.05,et/2-.1),.4,d.y-.5,d.y-.01)||l(L,wt,d.yaw,et/2,.25,d.y-.01,d.y+.05)||(V?d.hi=xt+.35:d.lo=xt-.35)}d.link[0]||(d.lo-=M(d,0)),d.link[1]||(d.hi+=M(d,1));let I=d.hi-d.lo,[k,P]=a(d,(d.lo+d.hi)/2),B=p(k,P,d.yaw,I/2,.45,d.y,D?D.y-d.y:0,f(d));d.grounded=B.grounded,d.bottom=d.y-B.h,T(d,k,P,I,U,d.y,B)}for(let d of x){if(d.dist<.72){d.grounded=d.a.grounded&&d.b.grounded,d.bottom=Math.max(d.a.bottom,d.b.bottom);continue}let v=.575;d.next&&(v=Math.max(v,Math.min(9,-((d.next.x-d.x)*d.nx+(d.next.z-d.z)*d.nz)-.375+.06)));let _=d.dist-.2,D=(.375-v)/2,C=(.375+v)/2;for(;_>.3&&l(d.x+d.nx*D,d.z+d.nz*D,d.yaw,_/2,C-.2,d.y-.35,d.y-.01);)_-=.2;if(_<=.3)continue;let U=d.a.grounded&&d.b.grounded,I=p(d.x,d.z,d.yaw,_/2,.45,d.y,d.next?d.next.y-d.y:0,f(d.a),U);U||(I.h=Math.min(I.h,Math.max(.35,d.y-Math.max(d.a.bottom,d.b.bottom)))),d.grounded=I.grounded,d.bottom=d.y-I.h,T(d,d.x,d.z,_,v,d.y-.004,I)}return{rows:s,parts:n,links:x,treads:S,at:a,rowOf:new Map(s.map(d=>[`${d.part.key}|${d.row}`,d]))}}function pm(i){let t=new Map,e=[];for(let n of i){if(n.kind==="floor")continue;let s=`${dm(n)}|${n.row}`,r=t.get(s);r?r.push(n):t.set(s,[n])}for(let n of t.values()){let s=n[0].yaw,r=Math.cos(s),a=-Math.sin(s),o=1/0,l=-1/0,c=0,u=0;for(let h of n){let y=h.x*r+h.z*a;o=Math.min(o,y),l=Math.max(l,y),c+=h.x,u+=h.z}let m=c/n.length,f=u/n.length,p=(o+l)/2-(m*r+f*a);e.push({x:m+r*p-Math.sin(s)*.1,y:n[0].y-2.2/2,z:f+a*p-Math.cos(s)*.1,yaw:s,w:l-o+.7,h:2.2,d:.95})}return e}var da=[0,23.5],Eu=4,Vf=()=>{};function H2(i){let t=i.pts,e=t.length,n=i.step,s=[];for(let r=0;r<e;r++){let a=t[Math.max(0,r-1)],o=t[Math.min(e-1,r+1)],l=o[0]-a[0],c=o[1]-a[1],u=Math.hypot(l,c)||1;l/=u,c/=u;let m=-c,f=l;m*(da[0]-t[r][0])+f*(da[1]-t[r][1])<0&&(m=-m,f=-f),s.push([m,f])}return{len:i.len,pose(r,a){let o=Math.max(0,Math.min(i.len,r)),l=Math.min(e-1.000001,o/n),c=Math.floor(l),u=l-c,m=t[c],f=t[Math.min(e-1,c+1)],p=s[c],h=s[Math.min(e-1,c+1)],y=p[0]+(h[0]-p[0])*u,x=p[1]+(h[1]-p[1])*u,g=Math.hypot(y,x)||1;return y/=g,x/=g,{x:m[0]+(f[0]-m[0])*u+y*a,z:m[1]+(f[1]-m[1])*u+x*a,nx:y,nz:x,yaw:Math.atan2(y,x)}}}}var Cu=[4.89,4.89,6.62,10.29,13.45,16.55,19.62,22.09,23.96,26.15,27.17,28.21,30.1,30.58,31.83,32.7,32.55,32.55,32.55,32.64,32.45,32.35,32.35,32.33,32.4,32.3,32.34,32.38,32.41,32.45,32.45,32.52,32.58,31.9,31.32,30.8,30.41,29.9,29.1,29.4,29.45,29.4,29.22,30.05,30.47,30.88,31.39,32.04,32.57,32.46,32.45,32.44,32.39,32.33,32.28,32.3,32.38,32.38,32.35,32.35,32.42,32.48,32.55,32.55,32.55,32.68,31.72,30.53,29.99,28.07,27.12,26.03,23.8,22,19.38,16.33,13.23,10.03,6.33,4.88];function fa(i){let t=Math.max(0,Math.min(Cu.length-1.0001,i/4)),e=Math.floor(t),n=t-e;return Cu[e]+(Cu[e+1]-Cu[e])*n}var V2=[[5.3,3.34],[6.46,3.34],[9,5.78],[12.46,8.83],[18.5,10.12],[25.5,11.44],[32.5,12.15]],W2=[[287.22,12.15],[294.5,11.39],[301,10.12],[307.24,8.83],[310.5,5.96],[313.24,3.34],[314.4,3.34]];function mm(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let[n,s]=i[e],[r,a]=i[e+1];if(t<=r)return s+(t-n)/(r-n)*(a-s)}return i[i.length-1][1]}function X2(i){return i<32.5?mm(V2,i):i>287.22?mm(W2,i):12.05}var Y2=[[76.17,90.5,6],[90.5,104.4,10],[104.4,116.7,13],[116.7,129.4,15],[129.4,141.8,17],[141.8,178.1,18],[178.1,190.4,17],[190.4,203.1,15],[203.1,215.4,13],[215.4,229.3,10],[229.3,243.78,6]];function q2(i){let t=6;for(let[e,n,s]of Y2)if(i>=e&&i<=n){t=s;break}return-27.26+(18-t)*.87-.65}function K2(i){let t=Math.min(i-4.35,230.84-i);return t<12.8?5.8-t/12.8*3.8:t<22?2-(t-12.8)/9.2*2.2:-.25}function Z2(i){let t=Math.min(i-37.95,197.57-i);return t<8.2?-8.2-t/8.2*4.6:-12.85}var gm=[24.62,28.51,31.61,33.88,37,42.78,45.32,47.84,53.84,56.34,62.03,65.48,67.92,70.87,75.22,77.37,242.29,244.42,248.83,251.78,254.21,257.59,263.35,265.86,271.84,274.4,276.94,282.68,285.85,288.11,291.93],$2=[53.35,60.45,67.55,74.65,81.75,88.85,95.95,103.05,110.15,117.25,124.35,131.45,138.55,145.65,152.75,159.85,166.95,174.05,181.15],J2=[53.6,61,68.1,75.7,82.2,89.4,96.6,103.4,110.7,117.2,123.7,131,138.1,145.4,152.4,159.4,165.9,173.3,180.9];function j2(i){let t={};for(let[F,L]of Object.entries(i.frames||{}))t[F]=H2(L);if(!t.IN2||!t.IN||!t.OUT||!t.OUTB||!t.C201||!t.C225)return null;let e=new fn;e.rotation.order="YXZ";let n=(F,L,wt,lt,rt,at,ot,Pt,J=0)=>{e.position.set(L,wt,lt),e.rotation.set(J,rt,0),e.scale.set(at,ot,Pt),e.updateMatrix(),F.push(e.matrix.clone())},s=[],r=[],a=[],o=[],l=[],c=[],u=[],m=[],f=[],p=[],h=[],y=[],x=[],g=[],w=[],M=(F,L,wt,lt,rt)=>{let at=new Zt(rt),ot=x.length/3;for(let Pt of[F,L,wt,lt])x.push(Pt[0],Pt[1],Pt[2]),g.push(at.r,at.g,at.b);w.push(ot,ot+1,ot+2,ot,ot+2,ot+3)};function S({frame:F,u0:L,u1:wt,vFrontFn:lt,vBackFn:rt,yOfV:at,ground:ot,soffitThick:Pt=.85,rearTopY:J,step:Wt=2,topCol:re="#5a5e66",wallCol:Gt="#4a4e57",fasciaCol:Ot="#7d828c"}){let Ht=Math.max(2,Math.ceil((wt-L)/Wt)),Dt=[];for(let ae=0;ae<=Ht;ae++){let Xt=L+(wt-L)*ae/Ht,te=lt(Xt),ne=rt(Xt);if(te<=ne+.3){Dt.push(null);continue}let xe=F.pose(Xt,te),pe=F.pose(Xt,ne),be=at(te)-.16,Z=at(ne)-.16,_e=ot?0:be-Pt,me=ot?0:Z-Pt;Dt.push({u:Xt,vf:te,vb:ne,pf:xe,pb:pe,yf:be,yb:Z,yfBot:_e,ybBot:me,ft:[xe.x,be,xe.z],fb:[xe.x,_e,xe.z],bt:[pe.x,Z,pe.z],bb:[pe.x,me,pe.z],rt:[pe.x,Math.max(Z+1.2,J||Z+2.4),pe.z]})}for(let ae=0;ae<Dt.length-1;ae++){let Xt=Dt[ae],te=Dt[ae+1];!Xt||!te||(M(Xt.ft,te.ft,te.bt,Xt.bt,re),ot||M(Xt.bb,te.bb,te.fb,Xt.fb,"#4e535d"),M(Xt.fb,te.fb,te.ft,Xt.ft,ot?Gt:Ot),M(te.bb,Xt.bb,Xt.rt,te.rt,Gt),Math.abs(te.vb-Xt.vb)>.6&&M(Xt.bb,te.bb,te.rt,Xt.rt,Gt))}let jt=Dt.find(Boolean),ue=Dt.slice().reverse().find(Boolean);jt&&(M(jt.fb,jt.ft,jt.bt,jt.bb,Gt),M(jt.bb,jt.bt,jt.rt,[jt.pb.x,jt.ybBot,jt.pb.z],Gt)),ue&&M(ue.bt,ue.ft,ue.fb,ue.bb,Gt)}function T({frame:F,u0:L,u1:wt,vFrontFn:lt,yOfV:rt,ledgeH:at=.62,topH:ot=1.14,bars:Pt=4,step:J=2.6,withLedge:Wt=!0,wallDown:re=!1}){let Gt=Math.max(1,Math.ceil((wt-L)/J)),Ot=0;for(let Ht=0;Ht<Gt;Ht++){let Dt=L+(wt-L)*Ht/Gt,jt=L+(wt-L)*(Ht+1)/Gt,ue=lt(Dt),ae=lt(jt),Xt=F.pose(Dt,ue),te=F.pose(jt,ae),ne=rt(ue),xe=rt(ae),pe=te.x-Xt.x,be=te.z-Xt.z,Z=xe-ne,_e=Math.hypot(pe,be);if(_e<.05)continue;let me=(Xt.x+te.x)/2,oe=(Xt.z+te.z)/2,zt=(ne+xe)/2,It=-be/_e,Yt=pe/_e;It*Xt.nx+Yt*Xt.nz<0&&(It=-It,Yt=-Yt);let Jt=Math.atan2(It,Yt),N=_e+.06,b=Math.hypot(_e,Z)+.05;if(Wt)if(re){let G=zt+at;n(o,me,G/2,oe,Jt,N,G,.28),n(a,me,zt+at+.04,oe,Jt,N,.08,.32)}else n(r,me,zt+at/2-.06,oe,Jt,N,at+.12,.22),n(a,me,zt+at+.03,oe,Jt,N,.06,.25);if(Pt>0){let G=at+.11;for(let ut=0;ut<Pt;ut++){let Q=zt+G+ut*(ot-G)/Math.max(1,Pt-1),Rt=ut===Pt-1?.032:.016;n(u,me,Q,oe,Jt,b,Rt,Rt)}}else ot>at+.05&&n(u,me,zt+ot,oe,Jt,b,.034,.034);if(Ot+=_e,Ht===0||Ht===Gt-1||Ot>=1.8){Ot=0;let G=Math.max(.14,ot-at+.04);n(m,Xt.x,ne+at+G/2-.02,Xt.z,Jt,.038,G,.038)}}}let d=(F,L,wt,lt,rt,at,ot,Pt,J=4.5)=>{let Wt=Math.max(1,Math.ceil(Math.abs(lt-wt)/J));for(let re=0;re<Wt;re++){let Gt=wt+(lt-wt)*re/Wt,Ot=wt+(lt-wt)*(re+1)/Wt,Ht=L.pose(Gt,rt),Dt=L.pose(Ot,rt),jt=L.pose((Gt+Ot)/2,rt),ue=Math.hypot(Dt.x-Ht.x,Dt.z-Ht.z)+.08;n(F,jt.x,at,jt.z,jt.yaw,ue,ot,Pt)}},v=F=>.12+(Math.max(1,Math.min(38,38-(F-.35)/.855))-1)/37*(6.53-.12),_=F=>F>=79.8&&F<=128||F>=190.9&&F<=239.9?27.6:F>=128&&F<=140.6||F>=178.8&&F<=190.9?16.5:F>140.6&&F<178.8?28.4:fa(F);S({frame:t.IN2,u0:6.26,u1:79.8,vFrontFn:fa,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2.5}),S({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2.5}),S({frame:t.IN2,u0:239.9,u1:313.44,vFrontFn:fa,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2});let D=F=>{let L=[[0,1.3],[4.37,1.42],[11.06,1.59],[22.09,2.39],[29.7,2.91],[55.13,6.55]];if(F<=0)return L[0][1];for(let wt=0;wt<L.length-1;wt++)if(F<=L[wt+1][0])return L[wt][1]+(F-L[wt][0])/(L[wt+1][0]-L[wt][0])*(L[wt+1][1]-L[wt][1]);return L[L.length-1][1]};for(let F of[1,-1]){let L=[[F*38,29.09],[F*54.91,4.67],[F*72.9,-13.3]],wt=[0,29.7033,55.1308];for(let lt=0;lt<2;lt++){let rt=L[lt],at=L[lt+1],ot=wt[lt],Pt=wt[lt+1],J=10;for(let Wt=0;Wt<J;Wt++){let re=Wt/J,Gt=(Wt+1)/J,Ot=(re+Gt)/2,Ht=rt[0]+(at[0]-rt[0])*re,Dt=rt[1]+(at[1]-rt[1])*re,jt=rt[0]+(at[0]-rt[0])*Gt,ue=rt[1]+(at[1]-rt[1])*Gt,ae=ot+(Pt-ot)*Ot,Xt=D(ae),te=jt-Ht,ne=ue-Dt,xe=Math.hypot(te,ne)+.06,pe=-ne/xe,be=te/xe;pe*(da[0]-(Ht+jt)/2)+be*(da[1]-(Dt+ue)/2)<0&&(pe=-pe,be=-be);let Z=Math.atan2(pe,be),_e=(Ht+jt)/2,me=(Dt+ue)/2;n(o,_e,Xt/2,me,Z,xe,Xt,.34),n(a,_e,Xt+.04,me,Z,xe,.08,.38),ae>=20&&(n(u,_e,Xt+.24,me,Z,xe,.045,.045),Wt%2===0&&n(m,Ht,Xt+.14,Dt,Z,.036,.22,.036))}}}T({frame:t.IN2,u0:62.1,u1:79.8,vFrontFn:fa,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),T({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,yOfV:v,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),T({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,yOfV:v,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),T({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),T({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,yOfV:v,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),T({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,yOfV:v,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),T({frame:t.IN2,u0:239.9,u1:257.5,vFrontFn:fa,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0});let C=F=>11.32+(Math.max(1,Math.min(19,19-(F- -4.005)/.845))-1)/18*(18.35-11.32),U=F=>X2(F)+.3;S({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:U,vBackFn:()=>-4.65,yOfV:C,ground:!1,soffitThick:.88,rearTopY:20.6,step:2.2}),T({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:U,yOfV:C,ledgeH:.56,topH:1.08,bars:4,step:2.8});let I=F=>15.62+(Math.max(12,Math.min(15,15-F/.845))-12)/3*(16.79-15.62);S({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:I,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),T({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,yOfV:I,ledgeH:.56,topH:1.08,bars:4,step:2}),S({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:I,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),T({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,yOfV:I,ledgeH:.56,topH:1.08,bars:4,step:2});let k=F=>20.64+(Math.max(1,Math.min(8,8-(F- -4.01)/.87))-1)/7*(24.14-20.64);for(let[F,L]of[[61.8,113.4],[206.1,257.6]])S({frame:t.IN,u0:F,u1:L,vFrontFn:()=>3.12,vBackFn:()=>-4.65,yOfV:k,ground:!1,soffitThick:.6,rearTopY:26.8,step:2.5}),T({frame:t.IN,u0:F,u1:L,vFrontFn:()=>3.12,yOfV:k,ledgeH:.56,topH:1.08,bars:4,step:2.8});let P=F=>26.84+(Math.max(1,Math.min(7,7-(F- -9.74)/.87))-1)/6*(30.32-26.84);S({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,vBackFn:()=>-10.5,yOfV:P,ground:!1,soffitThick:.85,rearTopY:32.8,step:2.5}),T({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,yOfV:P,ledgeH:.56,topH:1.08,bars:4,step:2.8});let B=F=>33.11+(Math.max(1,Math.min(18,18-(F- -27.26)/.87))-1)/17*(42.49-33.11);S({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,vBackFn:q2,yOfV:B,ground:!1,soffitThick:.9,rearTopY:48,step:2.4}),T({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,yOfV:B,ledgeH:.56,topH:1.08,bars:4,step:2.8});let V=F=>2.83+(Math.max(1,Math.min(14,14-(F-.26)/.87))-1)/13*(6.73-2.83);S({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,vBackFn:K2,yOfV:V,ground:!0,rearTopY:9.6,step:2.5}),T({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,yOfV:V,ledgeH:.9,topH:1.14,bars:0,step:3,wallDown:!0});let K=F=>9.5+(Math.max(1,Math.min(19,19-(F- -12.33)/.87))-1)/18*(18.77-9.5);S({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,vBackFn:Z2,yOfV:K,ground:!1,soffitThick:.85,rearTopY:24.1,step:2.5}),T({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,yOfV:K,ledgeH:.5,topH:1.2,bars:4,step:3});let xt=[4.09,5.36,8.42,11.48,14.54,17.6,20.63];for(let F of[1,-1]){let L=F*72.39,wt=-19.12;n(s,L,10.325,wt,0,.32,20.65,.32);let lt=F>0?Math.PI*.25:-Math.PI*.25,rt=L-F*.28,at=wt-.28,ot=L-F*.54,Pt=wt-.54;n(s,ot,12.36,Pt,lt,.06,16.54,.06);for(let J of xt)n(s,rt,J,at,lt,.72,.08,.06);n(f,rt,12.36,at,lt,.68,16.4,.02)}let et=null;for(let F=0;F<gm.length;F++){let L=gm[F],wt=fa(L)+.12,lt=t.IN2.pose(L,wt);if(n(l,lt.x,3.02,lt.z,lt.yaw,.075,5.15,.075),F%2===0&&n(l,lt.x+lt.nx*.2,5.15,lt.z+lt.nz*.2,lt.yaw,.22,.58,.2),et&&Math.abs(L-et.u)<12){let rt=(lt.x+et.x)/2,at=(lt.z+et.z)/2,ot=Math.hypot(lt.x-et.x,lt.z-et.z),Pt=Math.atan2(lt.nx+et.nx,lt.nz+et.nz);n(l,rt,5.58,at,Pt,ot,.03,.03),n(y,rt,3.25,at,Pt,ot,4.6,.02)}et={u:L,x:lt.x,z:lt.z,nx:lt.nx,nz:lt.nz}}for(let[F,L]of[[79.8,128],[190.9,239.9]])d(o,t.IN2,F,L,32,.78,1.56,.34,4),d(a,t.IN2,F,L,32,1.58,.08,.38,4),d(l,t.IN2,F,L,29.8,.32,.64,4.2,5);for(let F of[128.05,140.55,178.85,190.85])for(let wt=0;wt<6;wt++){let lt=wt/6,rt=(wt+1)/6,at=32.2-(lt+rt)/2*15.6,ot=1.48+(lt+rt)/2*2.15,Pt=t.IN2.pose(F,at);n(o,Pt.x,ot/2,Pt.z,Pt.yaw,.3,ot,15.6/6+.08)}d(o,t.IN2,14,306,6.2,10.6,.28,12,5.5);for(let F=16;F<=304;F+=3.6){let L=t.IN2.pose(F,6.4);n(o,L.x,10.22,L.z,L.yaw,.46,.48,10.8)}for(let F=22;F<=298;F+=9.5){let L=t.IN2.pose(F,11.2);n(l,L.x,9.92,L.z,L.yaw,.5,.45,.95)}d(r,t.IN,113.4,206.1,-6.8,21.82,.34,7.1,5),d(r,t.IN,113.4,206.1,-6.8,26.42,.38,7.1,5),d(r,t.IN,113.4,206.1,-3.28,22.34,.68,.22,4.5),d(a,t.IN,113.4,206.1,-3.28,22.72,.08,.26,4.5),d(u,t.IN,113.4,206.1,-3.28,22.98,.05,.05,4.5),d(f,t.IN,113.4,206.1,-7.25,24.15,4.1,.08,4.5),d(l,t.IN,113.4,206.1,-10.3,24.15,4.3,.32,5.5),d(p,t.IN,115,204.5,-5.8,26.18,.12,.38,5);for(let F=0;F<=18;F++){let L=113.4+92.69999999999999*F/18,wt=t.IN.pose(L,-7.25);n(r,wt.x,24.15,wt.z,wt.yaw,.26,4.25,.42);let lt=t.IN.pose(L,-3.28);n(m,lt.x,22.84,lt.z,lt.yaw,.04,.28,.04)}d(r,t.OUT,22,212.5,-12.6,24.12,.72,9.6,6),d(l,t.OUT,38,197.5,-17.4,25.3,12.2,.45,7),d(f,t.OUT,38,197.5,-10,25.8,2.55,.08,6),d(r,t.OUT,37,191,-8.2,29.35,4.25,.65,6),d(a,t.OUT,37,191,-7.85,31.42,.24,.78,6);for(let F of $2){let L=t.OUT.pose(F,-15);n(r,L.x,21.75,L.z,L.yaw,.54,5.2,.54);let wt=t.OUT.pose(F,-12);n(p,wt.x,21.35,wt.z,wt.yaw,1.4,.14,.28)}for(let F of J2){let L=t.OUT.pose(F,-9.4);n(r,L.x,25.85,L.z,L.yaw,.42,2.85,.95)}for(let F of[1,-1]){let L=F*(50.2*Math.PI/180),wt=104.5,lt=da[0]+Math.sin(L)*wt,rt=da[1]-Math.cos(L)*wt,at=Math.atan2(-Math.sin(L),Math.cos(L));n(r,lt,18.6,rt,at,19.5,17.5,2.2),n(a,lt-Math.sin(L)*1.18,18.35,rt+Math.cos(L)*1.18,at,20,.48,.55),n(a,lt-Math.sin(L)*1.18,23.85,rt+Math.cos(L)*1.18,at,20,.48,.55),n(l,lt,31.1,rt,at,14.2,7.5,1.4);for(let ot of[-1,1]){let Pt=Math.cos(L)*(ot*8.4),J=Math.sin(L)*(ot*8.4);n(r,lt+Pt,31.1,rt+J,at,2.8,7.5,2.2)}}return n(l,-71.39,20.1,-46.25,Math.atan2(.917,.4),5.9,19.3,4.5),d(h,t.IN2,32.3,287,12.46,11.25,.96,.14,5),d(h,t.IN,62,110,3.22,20.68,.88,.14,5),d(h,t.IN,209.5,257.5,3.22,20.68,.88,.14,5),d(h,t.IN,116.3,203.4,-3.12,22.34,.58,.12,5),d(c,t.OUTB,6,230,12.15,1.61,3.22,.36,5),d(s,t.OUTB,6,230,12.15,3.31,.18,.4,5),d(l,t.OUTB,103,133,.1,8.9,4.4,.42,6),{bowl:{pos:x,col:g,idx:w},yellow:s,concrete:r,ledge:a,soffit:o,darkMetal:l,greenPad:c,rails:u,posts:m,glass:f,warmGlow:p,ribbon:h,netMesh:y}}function vm(i,t,e,n){let s=0;for(let l=0;l<e.length;l++)s+=e[l][1].length;if(!s)return null;let r=new pn(i,t,s),a=new Zt,o=0;for(let l=0;l<e.length;l++){a.set(e[l][0]);let c=e[l][1];for(let u=0;u<c.length;u++)r.setMatrixAt(o,c[u]),r.setColorAt(o,a),o++}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.raycast=Vf,r.frustumCulled=!1,n!=null&&r.layers.set(n),r}function Vo(i,t,e,n){if(!e.length)return null;let s=new pn(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=Vf,s.frustumCulled=!1,n!=null&&s.layers.set(n),s}function xm({scene:i,venue:t}){let e=j2(t);if(!e)return null;let n=new dn;n.setAttribute("position",new Ve(e.bowl.pos,3)),n.setAttribute("color",new Ve(e.bowl.col,3)),n.setIndex(e.bowl.idx),n.computeVertexNormals();let s=new he(n,new xn({vertexColors:!0,side:Ye}));s.raycast=Vf,s.frustumCulled=!1,i.add(s);let r=new ze(1,1,1),a=new ze(1,1,1),o=a.attributes.position,l=new Float32Array(o.count*3);for(let m=0;m<o.count;m++){let f=o.getY(m)>0?1.1:.5;l[m*3]=l[m*3+1]=l[m*3+2]=f}a.setAttribute("color",new Bn(l,3));let c=new xn({vertexColors:!0}),u=[vm(a,c,[["#d4cec0",e.concrete],["#ebe7de",e.ledge],["#6d7178",e.soffit],["#32363e",e.darkMetal],["#24362b",e.greenPad]]),vm(a,c,[["#a8adb8",e.rails],["#7e8490",e.posts]],Eu),Vo(r,new xn({color:"#f2c21a",emissive:"#523e04",emissiveIntensity:.28}),e.yellow),Vo(r,new je({color:"#5e1c26"}),e.ribbon),Vo(r,new je({color:"#ffe3b8",transparent:!0,opacity:.65}),e.warmGlow,Eu),Vo(r,new je({color:"#1c2a3d",transparent:!0,opacity:.52,depthWrite:!1,side:Ye}),e.glass,Eu),Vo(r,new je({color:"#14181e",transparent:!0,opacity:.08,depthWrite:!1,side:Ye}),e.netMesh,Eu)];for(let m of u)m&&i.add(m);return[s,...u]}var ym=()=>{};function Wo(i,t,e,n=0){if(!e.length)return null;let s=new pn(i,t,e.length);s.raycast=ym;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function Wf(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new pn(i,t,s);r.raycast=ym;let a=new Zt,o=0;for(let[l,c]of e){a.set(l);for(let u of c)r.setMatrixAt(o,u),r.setColorAt(o++,a)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function Q2(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var tb=[1.15,1.55],ws=1440;function eb({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(y,x,g,w,M,S)=>S;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),a=[],o=t.cage;o&&a.push([o.at[0],o.at[1]+1.5,n(o.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(y=>y.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];a.push([c[0],c[1],n(c[2])]);let u=r.size?e.filter(y=>!r.has(y.block)):e,m=u.length,f=Math.PI*2,p=y=>Math.min(ws-1,Math.floor((y+Math.PI)/f*ws)),h=a.map(([y,x,g])=>{let w=new Uint16Array(m),M=new Uint32Array(ws+1),S=new Uint32Array(m);for(let d=0;d<m;d++)M[(w[d]=p(Math.atan2(u[d].x-y,u[d].z-g)))+1]++;for(let d=0;d<ws;d++)M[d+1]+=M[d];let T=M.slice();for(let d=0;d<m;d++)S[T[w[d]]++]=d;return{x:y,y:x,z:g,start:M,order:S}});return(y,x,g,w,M,S,T,d=1.2)=>{let v=Math.cos(g),_=-Math.sin(g),D=Math.sin(g),C=Math.cos(g),U=T-d,I=w+.02,k=M+.02,P=S;for(let B of h){let V=(B.x-y)*v+(B.z-x)*_,K=(B.x-y)*D+(B.z-x)*C,xt=Math.atan2(y-B.x,x-B.z),et=0,F=0;for(let lt of[-I,I])for(let rt of[-k,k]){let at=Math.atan2(y+v*lt+D*rt-B.x,x+_*lt+C*rt-B.z)-xt;at>Math.PI?at-=f:at<-Math.PI&&(at+=f),at<et&&(et=at),at>F&&(F=at)}let L=Math.floor((xt+et+Math.PI)/f*ws),wt=Math.floor((xt+F+Math.PI)/f*ws);for(let lt=L;lt<=wt;lt++){let rt=(lt%ws+ws)%ws;for(let at=B.start[rt];at<B.start[rt+1];at++){let ot=u[B.order[at]],Pt=(ot.x-y)*v+(ot.z-x)*_-V,J=(ot.x-y)*D+(ot.z-x)*C-K,Wt=0,re=1;if(Math.abs(Pt)>1e-9){let Gt=(-I-V)/Pt,Ot=(I-V)/Pt;Wt=Math.max(Wt,Math.min(Gt,Ot)),re=Math.min(re,Math.max(Gt,Ot))}else if(Math.abs(V)>I)continue;if(Math.abs(J)>1e-9){let Gt=(-k-K)/J,Ot=(k-K)/J;Wt=Math.max(Wt,Math.min(Gt,Ot)),re=Math.min(re,Math.max(Gt,Ot))}else if(Math.abs(K)>k)continue;if(!(Wt>re))for(let Gt of tb){let Ot=ot.y+Gt-B.y,Ht=B.y+Ot*Wt,Dt=B.y+Ot*re;if(!(Math.min(Ht,Dt)>T)){for(;Math.max(Ht,Dt)>=P;)if(P+=.5,P>U)return null}}}}}return P}}function nb({venue:i,prod:t,seats:e,zStage:n,big:s,bowl:r=null}){let o=(R,O)=>R*65536+O,l=new Map,c=new Map,u=0,m=1/0,f=1/0,p=-1/0,h=!1,y=new Set,x=new Set;for(let R=0;R<e.length;R++){let O=e[R],W=o(Math.floor(O.x/2),Math.floor(O.z/2)),pt=l.get(W);if(pt||(pt=[],l.set(W,pt)),pt.push(O),O.kind==="floor"){h=!0,O.z<f&&(f=O.z),O.z>p&&(p=O.z),y.add(Math.round(O.x*10)/10),x.add(Math.round(O.z*10)/10);continue}O.y>u&&(u=O.y),O.y<m&&(m=O.y);let $=`${O.block}|${O.yaw.toFixed(2)}`,it=c.get($);it||(it=new Map,c.set($,it));let gt=it.get(O.row);if(!gt){let mt=O.yaw,tt=Math.cos(mt),Mt=-Math.sin(mt);gt={rowNum:O.row,y:O.y,yaw:mt,ax:tt,az:Mt,nx:Math.sin(mt),nz:Math.cos(mt),ts:[],sx:0,sz:0,n:0},it.set(O.row,gt)}let Nt=O.x*gt.ax+O.z*gt.az;gt.ts.push(Nt),gt.sx+=O.x,gt.sz+=O.z,gt.n++}function g(R,O,W,pt,$,it,gt){let Nt=Math.cos(W),mt=-Math.sin(W),tt=Math.sin(W),Mt=Math.cos(W),nt=Math.hypot(pt,$)+.35,Ut=Math.floor((R-nt)/2),ft=Math.floor((R+nt)/2),st=Math.floor((O-nt)/2),Tt=Math.floor((O+nt)/2);for(let vt=Ut;vt<=ft;vt++)for(let j=st;j<=Tt;j++){let ct=l.get(o(vt,j));if(ct)for(let kt=0;kt<ct.length;kt++){let Kt=ct[kt];if(Kt.y+2.1<=it||Kt.y>=gt)continue;let $t=Kt.x-R,qt=Kt.z-O,Qt=$t*Nt+qt*mt,fe=$t*tt+qt*Mt;if(Math.abs(Qt)<pt+.23&&Math.abs(fe)<$+.22)return!1}}return!0}let w=eb({venue:i,prod:t,seats:e,zStage:n});function M(R){let O=R.px+R.ax*(R.t1-R.mid+.23),W=R.pz+R.az*(R.t1-R.mid+.23),pt=O+R.ax*.6,$=W+R.az*.6,it=Math.floor((pt-1.6)/2),gt=Math.floor((pt+1.6)/2),Nt=Math.floor(($-1.6)/2),mt=Math.floor(($+1.6)/2),tt=.85;for(let Mt=it;Mt<=gt;Mt++)for(let nt=Nt;nt<=mt;nt++){let Ut=l.get(o(Mt,nt));if(Ut)for(let ft=0;ft<Ut.length;ft++){let st=Ut[ft];if(Math.abs(st.y-R.y)>.8)continue;let Tt=st.x-O,vt=st.z-W,j=Tt*R.ax+vt*R.az,ct=Tt*R.nx+vt*R.nz;if(j>.05&&Math.abs(ct)<.65){let kt=j-.23;kt<tt&&(tt=kt)}}}return{eX:O,eZ:W,gap:Math.max(0,tt)}}let S=[];for(let R of c.values()){let O=[];for(let W of R.values()){W.ts.sort((tt,Mt)=>tt-Mt);let pt=W.ts[0],$=W.ts[W.ts.length-1],it=W.sx/W.n,gt=W.sz/W.n,Nt=it*W.ax+gt*W.az,mt=(pt+$)/2;O.push({rowNum:W.rowNum,y:W.y,yaw:W.yaw,ax:W.ax,az:W.az,nx:W.nx,nz:W.nz,ts:W.ts,t0:pt,t1:$,tc:Nt,mid:mt,width:$-pt,px:it+W.ax*(mt-Nt),pz:gt+W.az*(mt-Nt)})}if(O.sort((W,pt)=>W.y-pt.y),O.length){let W=1/0,pt=-1/0;for(let $ of O)$.t0<W&&(W=$.t0),$.t1>pt&&(pt=$.t1);S.push({rows:O,partT0:W,partT1:pt,partMid:(W+pt)/2,partW:pt-W})}}let T=new fn;T.rotation.order="YXZ";let d=(R,O,W,pt,$,it,gt,Nt,mt=0)=>{T.position.set(O,W,pt),T.rotation.set(mt,$,0),T.scale.set(it,gt,Nt),T.updateMatrix(),R.push(T.matrix.clone())},v=[],_=[],D=[],C=[],U=[],I=[],k=[],P=[],B=[],V=[],K=[],xt=[],et=[],F=[],L=[],wt=[],lt=[],rt=[],at=[],ot=[],Pt=[],J=[],Wt=[],re=[],Gt=[],Ot=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},Ht=Ot.roof||{y0:25,k:0},Dt=(R,O)=>ha(i,R,O),jt=!!Ht.open,ue=Ht.y0?Ht.y0-3:u+14,ae=Math.min(ue,u+13),Xt=u<8?0:u*.65,te=0,ne=Ot.canopy||{depth:28,outerY:ae,innerY:ae},xe=2.2,pe=R=>{let O=R.rows[R.rows.length-1];return!S.some(W=>{let pt=W.rows[W.rows.length-1];if(pt.y<=O.y||pt.nx*O.nx+pt.nz*O.nz<.9)return!1;let $=pt.px-O.px,it=pt.pz-O.pz,gt=-($*O.nx+it*O.nz),Nt=Math.abs($*O.ax+it*O.az);return gt>1&&gt<40&&Nt<R.partW/2})},be=[],Z=i.railStyle==="bars4",_e=i.id==="taipei-dome"&&!!i.frames;!_e&&!r&&(r=Au(e));function me(R,O,W,pt,$,it,gt){if(Z){if(gt>=8){if(it<.4||!g(R,O,W,it/2-.02,.12,gt,gt+.72))return;d(_,R,gt+.085,O,W,it,.17,.2);for(let Mt=0;Mt<4;Mt++){let nt=gt+.25+Mt*.44/3;d(C,R,nt,O,W,it,Mt===3?.048:.026,Mt===3?.048:.026)}let tt=Math.max(2,Math.round(it/1.8)+1);for(let Mt=0;Mt<tt;Mt++){let nt=-it/2+.08+(it-.16)*Mt/Math.max(1,tt-1);d(U,R+pt*nt,gt+.43,O+$*nt,W,.04,.54,.04)}return}if(it<.4||!g(R,O,W,it/2-.02,.12,gt,gt+.65))return;d(v,R,gt+.225,O,W,it,.45,.24),d(C,R,gt+.58,O,W,it,.045,.045);let mt=Math.max(2,Math.round(it/2.2)+1);for(let tt=0;tt<mt;tt++){let Mt=-it/2+.08+(it-.16)*tt/Math.max(1,mt-1);d(U,R+pt*Mt,gt+.515,O+$*Mt,W,.036,.14,.036)}return}if(it<.4||!g(R,O,W,it/2-.02,.12,gt,gt+.55))return;d(D,R,gt+.23,O,W,it,.46,.03),d(C,R,gt+.47,O,W,it,.05,.05);let Nt=Math.max(2,Math.round(it/2.2)+1);for(let mt=0;mt<Nt;mt++){let tt=-it/2+.08+(it-.16)*mt/Math.max(1,Nt-1);d(U,R+pt*tt,gt+.235,O+$*tt,W,.045,.47,.045)}}function oe(R,O,W,pt,$,it,gt,Nt=!0){return _e?$<.34||!g(R,W,pt.yaw,$/2,.44,O-it-.1,O+.35)?!1:(d(K,R+pt.nx*.2,O-it*.55,W+pt.nz*.2,pt.yaw,$,.22,.44),d(K,R-pt.nx*.2,O-it*.12,W-pt.nz*.2,pt.yaw,$,.22,.44),gt&&(d(xt,R+pt.nx*.41,O-it*.44,W+pt.nz*.41,pt.yaw,$-.06,.03,.04),d(xt,R+pt.nx*.01,O-it*.01,W+pt.nz*.01,pt.yaw,$-.06,.03,.04)),!0):$<.34||!g(R,W,pt.yaw,$/2,.38,O-it-.1,O+.35)?!1:(Nt&&(Nt=g(R+pt.nx*.55,W+pt.nz*.55,pt.yaw,$/2,.18,O-it-.1,O)),d(K,R,O-.045,W,pt.yaw,$,.12,.77),Nt&&d(K,R+pt.nx*.55,O-it*.75-.03,W+pt.nz*.55,pt.yaw,$,it*.5+.06,.36),gt&&(d(xt,R+pt.nx*.37,O+.005,W+pt.nz*.37,pt.yaw,$-.06,.03,.04),Nt&&d(xt,R+pt.nx*.72,O-it*.5-.01,W+pt.nz*.72,pt.yaw,$-.06,.03,.04)),!0)}let zt=(R,O,W)=>({x:R.px+R.ax*(W-R.mid),z:R.pz+R.az*(W-R.mid)}),It=(R,O,W,pt,$,it)=>{let gt=[0];for(let Nt=.5;Nt<=it-1.2;Nt+=.5)gt.push(Nt);for(let Nt of gt)if(g(R,O,W,pt,$,Nt+.08,it))return Nt;return null},Yt=i.floor||{w:54,d:76},Jt=!_e&&!jt&&m>=5&&m<=7?Yt.w/2+Yt.d/2-(Yt.chamfer||0):null,N=[];for(let R=0;R<=4;R++)for(let O=0;O<=4;O++)N.push([R*.25,O*.25]);N.sort((R,O)=>R[0]+R[1]-O[0]-O[1]||Math.max(...R)-Math.max(...O));function b(R,O,W,pt,$){for(let[it,gt]of N){let Nt=pt-it-gt;if(Nt<.4)continue;let mt=(it-gt)/2,tt=O+R.ax*mt,Mt=W+R.az*mt;if($(tt,Mt,Nt))return{x:tt,z:Mt,w:Nt}}return null}function G(R,O,W,pt,$,it,gt=0,Nt=0,mt=0){let Mt=b(R,O,W,pt,(ct,kt,Kt)=>g(ct+R.nx*.5,kt+R.nz*.5,R.yaw,Kt/2-.02,.14,$-.2,$+1));if(!Mt)return null;let{x:nt,z:Ut,w:ft}=Mt,st=nt+R.nx*.5,Tt=Ut+R.nz*.5,vt=ft/2,j=null;if($<=6.5&&g(st,Tt,R.yaw,vt-.02,.2,.2,$-.1))d(v,st,($+.44)/2,Tt,R.yaw,ft,$+.44,.28),g(st,Tt,R.yaw,vt-.02,.18,$+.1,$+.55)&&d(_,st,$+.29,Tt,R.yaw,ft,.32,.34);else{let ct=st-R.nx*1.25,kt=Tt-R.nz*1.25,Kt=(qt,Qt)=>g(st,Tt,R.yaw,vt-.02,.14,Qt,$+1)&&g(ct,kt,R.yaw,vt-.02,1.35,Qt,$+.45)?qt:0,$t=$>6.5&&Kt(2.2,$-1.75)||$>4&&Kt(1.5,$-1.05)||.65;if(d(_,st,$+.45-$t/2,Tt,R.yaw,ft,$t,.24),$>=4&&Nt!==null&&mt!==null){let qt=it?.26:.14,Qt=nt+R.nx*qt,fe=Ut+R.nz*qt,Se=$-.35;j=It(Qt,fe,R.yaw,vt-.05+gt,.24,Se),j!==null&&(j=Math.max(j,Nt,mt)),j!==null&&(j=w(Qt,fe,R.yaw,vt,.22,j,Se)),j!==null&&Se-j>=1.2?d(I,Qt,j+(Se-j)/2,fe,R.yaw,ft,Se-j,.44):j=null}}return me(st,Tt,R.yaw,R.ax,R.az,ft,$+.45),be.push({x:st,z:Tt,nx:R.nx,nz:R.nz,hw:vt}),j}function ut(R,O,W,pt,$,it,gt,Nt){for(let mt=it;mt-$>=.2;mt-=Math.max(.3,(it-$)*.25)){let tt=($+mt)/2,Mt=(mt-$)/2,nt=gt-Nt,Ut=b(R,O-R.nx*tt,W-R.nz*tt,pt,(ft,st,Tt)=>g(ft,st,R.yaw,Tt/2-.06,Math.max(.05,Mt-.12),nt+.05,gt+.25));if(Ut)return w(Ut.x,Ut.z,R.yaw,Ut.w/2,Mt,nt,gt,0)!==nt?!1:(d(B,Ut.x,gt-Nt/2,Ut.z,R.yaw,Ut.w,Nt,Mt*2),!0)}return!1}function Q(R,O,W,pt,$){let it=1/0,gt=0,Nt=9,mt=Math.hypot(pt/2,Nt/2),tt=O-R.nx*Nt/2,Mt=W-R.nz*Nt/2;for(let nt=Math.floor((tt-mt)/2);nt<=Math.floor((tt+mt)/2);nt++)for(let Ut=Math.floor((Mt-mt)/2);Ut<=Math.floor((Mt+mt)/2);Ut++){let ft=l.get(o(nt,Ut));if(ft)for(let st=0;st<ft.length;st++){let Tt=ft[st];if(Tt.y<$-.6||Tt.y>$+7)continue;let vt=Tt.x-O,j=Tt.z-W,ct=-(vt*R.nx+j*R.nz);ct>.7&&ct<it&&Math.abs(vt*R.ax+j*R.az)<pt/2&&(it=ct,gt=Tt.y)}}return it<Nt?{g:it,y:gt}:null}function Rt(R,O,W,pt,$,it=0){let gt=Math.max(0,$+1.4-(jt?4.5:6)),Nt=.8,mt=Q(R,O,W,pt,$),tt=mt&&mt.y>$-.1?Math.max($+.15,mt.y+.44):1/0,Mt=(Ut,ft,st)=>{for(let Tt of[1.4,.9,.45,.15]){let vt=Math.min($+Tt,tt),j=gt;for(;j<vt-.6&&!(g(Ut,ft,R.yaw,st/2-.04,.25,j+.08,vt+.2)&&(!it||g(Ut,ft,R.yaw,st/2+it,.25,j+.08,$-1)));)j+=.5;if(!(j>=vt-.6)&&(j=w(Ut,ft,R.yaw,st/2,.23,j,vt,.6),j!==null))return d(V,Ut,(vt+j)/2,ft,R.yaw,st,vt-j,.46),!0}return!1},nt=!!b(R,O-R.nx*Nt,W-R.nz*Nt,pt,Mt);return mt?mt.g>1.1&&ut(R,O,W,pt,.55,mt.g-.38,$+.05,.8):$<u-1&&!ut(R,O,W,pt,.55,3.3,$+.05,$+.05)&&ut(R,O,W,pt,.55,3.3,$+.05,.8),nt}let Bt=(R,O,W,pt)=>{let $=Math.max(1,Math.round((W-O)/7.5)),it=(W-O)/$;for(let gt=0;gt<$;gt++){let[Nt,mt]=r.at(R,O+(gt+.5)*it);pt(Nt,mt,it,gt,$)}return $},_t=(R,O)=>R.open[O],Ct=(R,O)=>O>0&&Math.abs((R[O].px-R[O-1].px)*R[O].nx+(R[O].pz-R[O-1].pz)*R[O].nz)<=1.35;function Vt(R){let O=R[0],W=R[R.length-1],pt=ft=>R[ft-1].v-R[ft].v,$=(ft,st)=>st?ft.hi-.35:ft.lo+.35,it=(ft,st,Tt)=>Tt?ft-st:st-ft,gt=[O.t0,O.t1],Nt=[0,0];for(let ft of[0,1]){let st=!1;for(let Tt=1;Tt<=Math.min(3,R.length-1);Tt++){st=st||pt(Tt)>1.35;let vt=ft?R[Tt].t1:R[Tt].t0;if(!st||O.link[ft]||it(vt,gt[ft],ft)<2.5)continue;let j=Math.min(vt,gt[ft]),ct=Math.max(vt,gt[ft]),kt=O.v-R[Tt].v,Kt=!0;Bt(O,j,ct,($t,qt,Qt)=>{let fe=kt/2-.1;Kt=Kt&&g($t-O.nx*fe,qt-O.nz*fe,O.yaw,Qt/2-.3,kt/2-.3,O.y-1.5,O.y+.4)}),Kt&&(Bt(O,j,ct,($t,qt,Qt)=>ut(O,$t,qt,Qt+.04,-.4,kt-.35,O.y+.01,O.grounded?O.y:1.6)),gt[ft]=vt,Nt[ft]=Tt);break}}if(Jt)for(let ft of[0,1]){let st=ft?O.t1:O.t0,Tt=ft?-.25:.25,vt=qt=>{let[Qt,fe]=r.at(O,qt,.5);return Math.abs(Qt)+Math.abs(fe)>Jt+.1};if(Nt[ft]){for(;it(gt[ft],st,ft)>.3&&vt(gt[ft]-Tt);)gt[ft]+=Tt;continue}let j=st;for(;Math.abs(j-st)<1.6&&!vt(j);)j-=Tt;if(j===st||!vt(j))continue;let ct=Math.min(j,st)+(ft?.44:-.21),kt=Math.max(j,st)+(ft?.21:-.44),[Kt,$t]=r.at(O,(ct+kt)/2);kt-ct>.3&&ut(O,Kt,$t,kt-ct,-.4,3,O.y-.02,.8),gt[ft]=j}let mt=gt[0]-.21,tt=gt[1]+.21,Mt=[],nt=Bt(O,mt,tt,(ft,st,Tt)=>Mt.push(G(O,ft,st,Tt,O.y,O.grounded))),Ut=Mt.filter(ft=>ft!==null);O.part.wallBot=O.y<4||!Ut.length?null:Math.max(...Ut);for(let ft=0;ft<=nt;ft++){if(ft===nt&&O.link[1]&&O.link[1].dist<4)continue;let st=[Mt[ft-1],Mt[ft]].filter(kt=>kt!=null);if(!st.length)continue;let[Tt,vt]=r.at(O,mt+(tt-mt)*ft/nt,O.grounded?.32:.22),j=O.y-.35,ct=w(Tt,vt,O.yaw,.26,.25,Math.max(...st),j);ct!==null&&j-ct>=1.2&&g(Tt,vt,O.yaw,.28,.28,ct+.08,j)&&d(k,Tt,ct+(j-ct)/2,vt,O.yaw,.52,j-ct,.5)}for(let ft=1;ft<R.length;ft++){let st=R[ft],Tt=R[ft-1],vt=pt(ft);if(vt>1.35){let j=Math.min(Tt.lo,st.lo),ct=Math.max(Tt.hi,st.hi);Bt(Tt,j,ct,(kt,Kt,$t)=>ut(Tt,kt,Kt,$t+.04,.5,vt-.33,Tt.y+.01,Tt.grounded?Tt.y:1.6)),Bt(st,st.t0-.21,st.t1+.21,(kt,Kt,$t)=>{let qt=b(st,kt,Kt,$t,(we,$e,tn)=>g(we+st.nx*.5,$e+st.nz*.5,st.yaw,tn/2-.04,.14,st.y-.65,st.y+.95));if(!qt)return;let Qt=qt.x+st.nx*.5,fe=qt.z+st.nz*.5,Se=Math.min(st.y-.36,Tt.y);d(_,Qt,(st.y+.46+Se)/2,fe,st.yaw,qt.w,st.y+.46-Se,.22),me(Qt,fe,st.yaw,st.ax,st.az,qt.w,st.y+.45)})}for(let j of[0,1]){let ct=j?st.t1:st.t0,kt=$(Tt,j),Kt=it(ct,kt,j),$t=j?1:-1;if(Kt<=.35||Tt.link[j]||vt>1.35)continue;if(Kt<=1.3&&_t(st,j)&&_t(Tt,j)){let[Se,we]=r.at(Tt,kt+$t*.42,.42),[$e,tn]=r.at(st,ct+$t*.42,.42),We=Math.hypot($e-Se,tn-we),sn=$t*(we-tn)/We,Xn=$t*($e-Se)/We,A=Math.atan2(sn,Xn),q=(Se+$e)/2,At=(we+tn)/2,yt=st.y+.45,bt=It(q,At,A,We/2-.1,.1,yt),ie=bt===null?st.y-.65:Math.max(bt,Tt.bottom);if(g(q,At,A,We/2-.12,.08,ie+.08,yt+.5)){d(v,q,(yt+ie)/2,At,A,We+.12,yt-ie,.2),me(q,At,A,Math.cos(A),-Math.sin(A),We,yt);let[ge,se]=[q-sn*.28,At-Xn*.28],le=Math.max(.4,Tt.y-ie);g(ge,se,A,We/2-.25,.05,Tt.y-le,Tt.y)&&d(B,ge,Tt.y-.01-le/2,se,A,We,le,.44)}continue}let qt=j?kt+.21:ct-.21,Qt=j?ct+.21:kt-.21;if(Qt-qt<.4)continue;Bt(st,qt,Qt,(Se,we,$e)=>G(st,Se,we,$e,st.y,st.grounded));let fe=ft-1;for(;fe>=0&&it(ct,$(R[fe],j),j)>.6;)fe--;if(!(fe<0&&!Nt[j])&&fe>=0){let Se=R[fe],we=Se.v-st.v;we>1.35&&Bt(Se,qt,Qt,($e,tn,We)=>ut(Se,$e,tn,We,.5,we-.33,Se.y+.01,Se.grounded?Se.y:1.6))}}}for(let ft of[0,1]){let st=ft?1:-1,Tt=null;for(let vt=0;vt<R.length;vt++){let j=R[vt];if(!_t(j,ft)){Tt=null;continue}let ct=vt+1<R.length&&pt(vt+1)<=1.35?Math.max(.48,pt(vt+1)-.42):.56,kt=ft?j.hi+.09:j.lo-.09,Kt=(.46-ct)/2,$t=(.46+ct)/2,[qt,Qt]=r.at(j,kt,Kt),fe=It(qt,Qt,j.yaw,.17,$t-.02,j.y+.2),Se=fe===null?j.y-1:Math.max(fe,j.bottom),we=We=>w(qt,Qt,j.yaw,.17,$t,Se,j.y+We,0)===Se,$e=we(.25)?.25:we(.01)?.01:-9,tn=j.y+$e-Se;if(tn<.3||!g(qt,Qt,j.yaw,.17,$t-.02,Se+.08,j.y+.45)){Tt=null;continue}if(d(P,qt,Se+tn/2,Qt,j.yaw,.34,tn,$t*2),Tt&&Math.abs(Tt.t-kt)<.3&&Tt.i===vt-1&&pt(vt)<=1.35){let We=pt(vt),sn=j.y-Tt.r.y,[Xn,A]=r.at(j,kt,We/2);if(g(Xn,A,j.yaw,.03,We/2,j.y-sn+.7,j.y+.95)&&(d(C,Xn,j.y-sn/2+.88,A,j.yaw,.045,.045,Math.hypot(We,sn)+.05,Math.atan2(sn,We)),vt%2===0)){let[q,At]=r.at(j,kt);d(U,q,j.y+.56,At,j.yaw,.04,.64,.04)}}Tt={t:kt,i:vt,r:j}}for(let vt=1;vt<R.length;vt++){let j=R[vt-1];if(it($(j,ft),$(R[vt],ft),ft)<2||j.link[ft])continue;let kt=$(j,ft),Kt=$(R[vt],ft);Bt(j,Math.min(kt,Kt)+(ft?.4:-.35),Math.max(kt,Kt)+(ft?.35:-.4),($t,qt,Qt)=>Rt(j,$t,qt,Qt,j.y))}}Bt(W,W.lo-.15,W.hi+.15,(ft,st,Tt)=>Rt(W,ft,st,Tt,W.y))}for(let R=0;R<S.length;R++){let O=S[R],{rows:W,partT0:pt,partT1:$,partMid:it,partW:gt}=O,Nt=W[0],mt=W[W.length-1],tt=gt+.42,Mt=_e?null:r.parts[R].rows;if(!_e)r.parts[R].inside||Vt(Mt);else for(let ft=0;ft<W.length-1;ft++){let st=W[ft],Tt=W[ft+1],vt=-((Tt.px-st.px)*st.nx+(Tt.pz-st.pz)*st.nz);if(vt<=1.35)continue;let j=zt(st,it,it),ct=zt(Tt,it,it),kt=vt-.65;if(kt>.3){let qt=Math.max(1,Math.round((gt+.6)/7.5)),Qt=(gt+.6)/qt,fe=(j.x+ct.x)/2,Se=(j.z+ct.z)/2;for(let we=0;we<qt;we++){let $e=-(gt+.6)/2+(we+.5)*Qt,tn=fe+st.ax*$e,We=Se+st.az*$e;if(g(tn,We,st.yaw,Qt/2-.04,kt/2,st.y-1.55,st.y+.3)&&d(B,tn,st.y+.02-.8,We,st.yaw,Qt,1.6,kt),ft<=2){let sn=-((st.px-Nt.px)*st.nx+(st.pz-Nt.pz)*st.nz)+.8;if(sn>.7){let Xn=zt(Nt,it,Nt.t0-.21+(we+.5)*Qt),A=Xn.x-Nt.nx*(sn/2-.35),q=Xn.z-Nt.nz*(sn/2-.35);g(A,q,Nt.yaw,Qt/2-.08,sn/2,Nt.y-1.55,Nt.y+.4)&&d(B,A,Nt.y+.02-.8,q,Nt.yaw,Qt,1.6,sn)}}}}let Kt=Math.max(1,Math.round((Tt.width+.42)/7.5)),$t=(Tt.width+.42)/Kt;for(let qt=0;qt<Kt;qt++){let Qt=-(Tt.width+.42)/2+(qt+.5)*$t,fe=Tt.px+Tt.ax*Qt+Tt.nx*.5,Se=Tt.pz+Tt.az*Qt+Tt.nz*.5;g(fe,Se,Tt.yaw,$t/2-.04,.14,Tt.y-.65,Tt.y+.5)&&d(_,fe,Tt.y+.05,Se,Tt.yaw,$t,.82,.22),me(fe,Se,Tt.yaw,Tt.ax,Tt.az,$t,Tt.y+.45)}}let nt=[],Ut=[];for(let ft=0;ft<W.length;ft++){let st=W[ft],Tt=ft>0?Math.max(.28,Math.min(.65,st.y-W[ft-1].y)):.42,vt=[];for(let $t=0;$t<st.ts.length-1;$t++){let qt=st.ts[$t+1]-st.ts[$t],Qt=(st.ts[$t]+st.ts[$t+1])/2;if(qt>1.15&&qt<3.2){let fe=Math.min(.88,qt-.54),Se=st.px+st.ax*(Qt-st.mid),we=st.pz+st.az*(Qt-st.mid);oe(Se,st.y,we,st,fe,Tt,ft%2===0,Ct(W,ft))}else qt>=2.4&&qt<=12&&vt.push({ri:ft,tMid:Qt,gap:qt,y:st.y,r:st})}for(let $t of vt){let qt=null;for(let Qt of Ut)if(Math.abs($t.tMid-Qt.tMid)<1.2&&Math.abs($t.gap-Qt.gap)<1.8){qt=Qt;break}if(qt)qt.rows.push($t),qt.tMid=(qt.tMid*(qt.rows.length-1)+$t.tMid)/qt.rows.length;else{let Qt={tMid:$t.tMid,gap:$t.gap,rows:[$t]};nt.push(Qt),vt._groups=vt._groups||[]}$t._group=qt||nt[nt.length-1]}Ut=vt.map($t=>$t._group);let{eX:j,eZ:ct,gap:kt}=M(st),Kt=!_e&&_t(Mt[ft],1)?0:Math.min(.76,kt-.08);if(Kt>=.34){let $t=j+st.ax*(kt/2),qt=ct+st.az*(kt/2),Qt=Ct(W,ft)&&(_e||!Mt[ft].link[1]||!!Mt[ft].link[1].prev);if(oe($t,st.y,qt,st,Kt,Tt,ft%2===0,Qt)&&Z&&st.y>=26&&Kt>=.5&&(ft%2===0&&g($t,qt,st.yaw,.05,.05,st.y,st.y+.92)&&d(U,$t,st.y+.45,qt,st.yaw,.036,.9,.036),ft>0)){let Se=W[ft-1],we=Math.max(.7,Math.hypot((st.px-Se.px)*st.nx+(st.pz-Se.pz)*st.nz,.01)),$e=Math.hypot(we,Tt),tn=Math.atan2(Tt,we),We=$t+st.nx*(we/2),sn=qt+st.nz*(we/2);g(We,sn,st.yaw,.05,we/2-.05,st.y-Tt+.78,st.y+.95)&&d(C,We,st.y-Tt/2+.88,sn,st.yaw,.042,.042,$e+.06,tn)}}}for(let ft of nt){if(ft.rows.length<2)continue;let st=ft.rows[0],Tt=ft.rows[ft.rows.length-1],vt=st.r,j=Tt.r,ct=vt.px+vt.ax*(ft.tMid-vt.mid),kt=vt.pz+vt.az*(ft.tMid-vt.mid),Kt=j.px+j.ax*(ft.tMid-j.mid),$t=j.pz+j.az*(ft.tMid-j.mid);if(ft.gap<=5.8){let qt=Math.min(ft.gap-.85,2.8);if(qt>=1.2){let Qt=Kt-j.nx*.25,fe=$t-j.nz*.25;g(Qt,fe,j.yaw,qt/2+.25,.7,j.y-.1,j.y+2.5)&&(d(et,Qt,j.y+1,fe,j.yaw,qt,2,1),d(_,Qt,j.y+2.15,fe,j.yaw,qt+.5,.28,1.15),d(L,Qt+j.nx*.62,j.y+2.15,fe+j.nz*.62,j.yaw,.52,.15,.06));for(let Se of[-1,1])for(let we of ft.rows){let $e=we.r.px+we.r.ax*(ft.tMid+Se*(qt/2+.15)-we.r.mid),tn=we.r.pz+we.r.az*(ft.tMid+Se*(qt/2+.15)-we.r.mid);g($e,tn,we.r.yaw,.08,.42,we.y,we.y+.95)&&d(U,$e,we.y+.42,tn,we.r.yaw,.04,.84,.04)}}}else{let qt=Math.min(ft.gap-1,8.2),Qt=(ct+Kt)/2,fe=(kt+$t)/2,Se=Math.max(1.8,Math.hypot(Kt-ct,$t-kt)+.5),we=Math.max(2.2,j.y-vt.y+2);for(;qt>=3&&w(Qt,fe,j.yaw,qt/2+.15,Se/2+.125,vt.y,vt.y+we+.28)!==vt.y;)qt-=.5;qt>=3&&g(Qt,fe,j.yaw,qt/2,Se/2,vt.y-.1,vt.y+we+.4)&&(d(I,Qt,vt.y+we/2,fe,j.yaw,qt,we,Se),d(_,Qt,vt.y+we+.14,fe,j.yaw,qt+.3,.28,Se+.25),d(re,Qt+j.nx*(Se/2+.02),vt.y+we*.58,fe+j.nz*(Se/2+.02),j.yaw,qt*.72,.22,.05))}}if(Nt.y>5&&Nt.width>9){let ft=mt.px-mt.nx*1.35,st=mt.pz-mt.nz*1.35;g(ft,st,mt.yaw,1.5,.75,mt.y-.2,mt.y+2.6)&&(d(et,ft,mt.y+1.05,st,mt.yaw,2.4,2.1,1.1),d(F,ft,mt.y+2.22,st,mt.yaw,2.9,.32,1.3),d(L,mt.px-mt.nx*.66,mt.y+2.22,mt.pz-mt.nz*.66,mt.yaw,.52,.14,.06))}if(jt&&mt.y>=Xt&&pe(O)){let ft=zt(mt,it,it),[st,Tt]=Ot.plan&&Ot.plan.center||[0,0],vt=ne.openDeg||0,j=Math.abs(Math.atan2(ft.x-st,-(ft.z-Tt)))*180/Math.PI;if(vt>0&&j<vt)continue;let{depth:ct,outerY:kt,innerY:Kt}=ne,$t=Math.atan2(kt-Kt,ct),qt=Math.hypot(ct,kt-Kt),Qt=(kt+Kt)/2,fe=ct/2-xe,Se=ct-xe;if(tt>15||te%2===0){let $e=mt.px-mt.nx*xe,tn=mt.pz-mt.nz*xe;g($e,tn,mt.yaw,.7,.8,0,kt)&&(d(wt,$e,kt/2,tn,mt.yaw,1.15,kt,1.35),d(lt,mt.px+mt.nx*fe,Qt+.35,mt.pz+mt.nz*fe,mt.yaw,.55,.75,qt,$t))}let we=tt+2.6;d(rt,ft.x+mt.nx*fe,Qt,ft.z+mt.nz*fe,mt.yaw,we,1,qt,$t),d(at,ft.x+mt.nx*Se,Kt-.35,ft.z+mt.nz*Se,mt.yaw,we,.9,.45),te++}}let Y=R=>R.i>0?0:R.part.wallBot;if(!_e)for(let R of r.links)R.dist<.76||(R.prev||G(R,R.x,R.z,R.dist-.36,R.y,R.grounded,1.5,Y(R.a),Y(R.b)),R.next||Rt(R,R.x,R.z,R.dist-.5,R.y,1.5));if(!jt&&isFinite(m)&&m>=3&&m<=7){let R=Q2(i),O=t&&t.stage,W=O&&n?n(O.setback)-.6:1e9,pt=O&&n?n(O.setback+O.d)+.6:-1e9,$=O?O.w/2+.6:0,it=(gt,Nt,mt,tt)=>{for(let Mt=0;Mt<be.length;Mt++){let nt=be[Mt];if(nt.nx*mt+nt.nz*tt<.7)continue;let Ut=gt-nt.x,ft=Nt-nt.z,st=Math.abs(Ut*nt.nx+ft*nt.nz),Tt=Math.abs(Ut*-nt.nz+ft*nt.nx);if(st<1.25&&Tt<nt.hw+.3)return!0}return!1};for(let gt=0;gt<R.length;gt++){let Nt=R[gt],mt=R[(gt+1)%R.length],tt=mt[0]-Nt[0],Mt=mt[1]-Nt[1],nt=Math.hypot(tt,Mt);if(nt<.5)continue;let Ut=tt/nt,st=-(Mt/nt),Tt=Ut,vt=(Nt[0]+mt[0])/2,j=(Nt[1]+mt[1])/2;st*-vt+Tt*-j<0&&(st=-st,Tt=-Tt);let ct=Math.atan2(st,Tt),kt=Math.max(1,Math.round(nt/5)),Kt=nt/kt;for(let $t=0;$t<kt;$t++){let qt=($t+.5)/kt,Qt=Nt[0]+tt*qt-st*.32,fe=Nt[1]+Mt*qt-Tt*.32;if(Math.abs(Qt)<$&&fe>W&&fe<pt||it(Qt,fe,st,Tt)||!g(Qt,fe,ct,Kt/2-.04,.24,.1,m+1))continue;let Se=m+.44;if(d(v,Qt,Se/2,fe,ct,Kt+.25,Se,.28),d(_,Qt,m+.29,fe,ct,Kt+.25,.32,.34),me(Qt,fe,ct,Math.cos(ct),-Math.sin(ct),Kt+.2,m+.45),Math.abs(st)>.3&&Math.abs(Tt)>.3){let $e=Qt-st*1.4,tn=fe-Tt*1.4;g($e,tn,ct,Kt/2,1.1,m-.6,m+.4)&&d(B,$e,m-.35,tn,ct,Kt+1.2,.8,2.4)}}}}if(Jt){let R=Yt,O=Ot.walls,W=3,pt=R.chamfer||0,$=Math.floor((O.x-R.w/2+pt)/W),it=Math.floor((O.z-R.d/2+pt)/W),gt=m-.02;for(let Nt of[-1,1])for(let mt of[-1,1])for(let tt=0;tt<$;tt++)for(let Mt=0;Mt<it;Mt++){let nt=O.x-(tt+.5)*W,Ut=O.z-(Mt+.5)*W;nt-W/2+Ut-W/2<Jt+.6||g(Nt*nt,mt*Ut,0,W/2-.02,W/2-.02,gt-.7,gt+.2)&&d(B,Nt*nt,gt-.4,mt*Ut,0,W,.8,W)}}let Lt=!1;if(s>1.2&&u>12&&h){let R=[...y].sort((j,ct)=>j-ct),O=[...x].sort((j,ct)=>j-ct),W=[],pt=[];for(let j=1;j<R.length;j++)R[j]-R[j-1]>=1.4&&W.push((R[j]+R[j-1])/2);for(let j=1;j<O.length;j++)O[j]-O[j-1]>=2.2&&pt.push((O[j]+O[j-1])/2);let $=(j,ct)=>j.length?j.reduce((kt,Kt)=>Math.abs(kt-ct)<Math.abs(Kt-ct)?kt:Kt):ct,it=(i.floor&&i.floor.d||160)/2,gt=$(W,-20),Nt=$(W,20),mt=$(pt,f+(p-f)*.48),tt=Math.min(p+3,it-3.5),Mt=[[gt,mt],[Nt,mt],[gt,tt],[Nt,tt]];for(let[j,ct]of Mt)if(g(j,ct,0,.55,.55,-.5,5)){for(let kt of[-.36,.36])for(let Kt of[-.36,.36])d(ot,j+kt,7.25,ct+Kt,0,.12,14.5,.12);for(let kt of[4.5,9,13.8])d(ot,j,kt,ct,0,.92,.11,.92);for(let kt=0;kt<6;kt++)d(Pt,j,11.2+kt*.46,ct+.46,0,1,.38,.62,.18+kt*.03);d(J,j,14.75,ct,0,.18,.18,.18)}let nt=n&&t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh,Ut=nt?nt.at[0]:0,ft=nt?n(nt.at[1]):Math.min(p+4.5,it-3.5),st=nt?nt.w-.6:9,Tt=nt?nt.d-.4:5,vt=nt&&nt.h||3;g(Ut,ft,0,st/2+.2,Tt/2+.2,-.5,vt+1)&&(Lt=!!nt,d(Wt,Ut,vt/2,ft,0,st,vt,Tt),d(Wt,Ut,vt+.15,ft,0,st+.6,.24,Tt+.4),d(re,Ut,Math.min(1.35,vt*.55),ft-(nt?Tt/2-.1:1.6),0,Math.min(5.5,st*.72),.18,.35))}let H=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(H&&n&&!Lt){let[R,O]=[H.at[0],n(H.at[1])],{w:W,d:pt}=H;if(g(R,O,0,W/2,pt/2,-.5,1.4)){d(Wt,R,.08,O,0,W,.16,pt),d(Wt,R,.56,O-pt/2+.45,0,W*.86,.8,.7);for(let $ of[-1,1])d(Wt,R+$*W*.36,.7,O+pt/2-.35,0,W*.2,1.08,.55);for(let $ of[-.28,0,.28])d(Wt,R+$*W,1.12,O-pt/2+.4,0,.72,.34,.05),d(re,R+$*W,1.12,O-pt/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let R=t.stage,O=Array.isArray(t.screens)?t.screens:[],W=16;for(let Mt of O)Math.abs(Mt.at[0])-Mt.w/2<R.w/2+2&&(W=Math.max(W,Mt.at[1]+Mt.h/2+1));jt||(W=Math.min(W,Dt(0,n(R.setback+R.d))-2.2));let pt=n(R.setback+3),$=n(R.setback+R.d-1.5),it=(pt+$)/2,gt=Math.max(2,Math.abs($-pt));d(Gt,0,W+.3,$,0,R.w+2,.45,.45);for(let Mt of[-1,1]){let nt=Mt*(R.w*.38);if(d(Gt,nt,W+.3,it,0,.42,.42,gt),!jt){let Ut=Math.max(.5,Dt(nt,$)-(W+.5));d(Gt,nt,W+.5+Ut/2,$,0,.09,Ut,.09)}}let Nt=Math.min(R.w*.44,(i.floor&&i.floor.w||54)*.36),mt=$-.3,tt=Math.min(W-.5,14.5*Math.max(1,s*.85));for(let Mt of[-1,1]){let nt=Mt*Nt;if(!g(nt,mt,0,.85,.85,tt-5.2,tt+1))continue;d(Gt,nt,tt,mt,0,1.35,.22,.95);let Ut=Math.max(.3,W-tt);d(Gt,nt,tt+Ut/2,mt,0,.1,Ut,.1);for(let ft=0;ft<8;ft++)d(Pt,nt,tt-.45-ft*.42,mt+Math.pow(ft,1.4)*.03,0,1.25,.34,.72,.08+ft*.055)}}return{parapets:v,fascia:_,glassPanels:D,rails:C,posts:U,underWalls:I,pilasters:k,sideCaps:P,concourses:B,rearWalls:V,stairs:K,strips:xt,vomTunnels:et,vomHeaders:F,vomSigns:L,cols:wt,trusses:lt,canopies:rt,canopyLips:at,darkMetal:ot,spkBoxes:Pt,beacons:J,fohParts:Wt,fohGlow:re,stageRig:Gt}}var Ru=4;function _m({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:a=null,bowl:o=null}){let l=nb({venue:t,prod:e,seats:n,zStage:s,big:r,bowl:o}),c=new ze(1,1,1),u=new Le(1,1,2,2);u.rotateX(Math.PI/2);{let T=u.attributes.position,d=new Float32Array(T.count*3);for(let v=0;v<T.count;v++){let _=T.getZ(v)+.5,D=Math.abs(T.getX(v))>.25?.9:1,C=(.68+.42*_)*D;d[v*3]=d[v*3+1]=d[v*3+2]=C}u.setAttribute("color",new Bn(d,3))}let m=new ze(1,1,1),f=m.attributes.position,p=new Float32Array(f.count*3);for(let T=0;T<f.count;T++){let d=f.getY(T)>0?1.12:.42;p[T*3]=p[T*3+1]=p[T*3+2]=d}m.setAttribute("color",new Bn(p,3));let h=new xn({vertexColors:!0}),y=[Wf(m,h,[["#585d68",l.parapets],["#8c9099",l.fascia],["#2c303a",l.underWalls],["#707580",l.pilasters],["#4a4f5a",l.sideCaps],["#545964",l.concourses],["#42464f",l.rearWalls],["#606570",l.vomHeaders],["#4c515c",l.cols],["#282c34",l.darkMetal],["#181b22",l.spkBoxes],["#242832",l.fohParts],["#565c68",l.stageRig]]),Wf(m,h,[["#7c818c",l.stairs],["#a8adb8",l.rails],["#7e8490",l.posts]],Ru),Wf(c,new je({}),[["#0b0d12",l.vomTunnels],["#ef4444",l.beacons]]),Wo(c,new je({color:"#cfe0f2",transparent:!0,opacity:.2,depthWrite:!1}),l.glassPanels,Ru),Wo(c,new je({color:"#38bdf8",transparent:!0,opacity:.72}),l.fohGlow)];for(let T of y)T&&i.add(T);let x=new je({color:"#247a58",toneMapped:!1}),g=Wo(c,x,l.vomSigns);g&&i.add(g);let w=new je({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),M=Wo(c,w,l.strips,Ru);M&&i.add(M),a||(a=new bn,i.add(a));let S=[[c,new xn({color:"#5a606c"}),l.trusses],[u,new xn({color:"#505766",vertexColors:!0,side:Gn}),l.canopies],[c,new xn({color:"#3a3f4a"}),l.canopyLips]];for(let[T,d,v]of S){let _=Wo(T,d,v,Ru);_&&a.add(_)}return t.id==="taipei-dome"&&t.frames&&xm({scene:i,venue:t}),{ceilingGroup:a,stripsMat:M?w:null,exitMat:g?x:null}}var Yf=1024,qf=1024,ib={half:84.39/2,r:36.5,lane:1.22},sb={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},rb={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},ab={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},ob={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},Xo=27.43,Xf=1.4;function Mm({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,a=s.d/2,o=s.chamfer||0,l=s.shape||[[-r+o,-a],[r-o,-a],[r,-a+o],[r,a-o],[r-o,a],[-r+o,a],[-r,a-o],[-r,-a+o]],c=new Jr;l.forEach(([M,S],T)=>T?c.lineTo(M,-S):c.moveTo(M,-S));let u=new po(c),m=u.attributes.position,f=u.attributes.uv,p=-r,h=r,y=-a,x=a;for(let M=0;M<m.count;M++)p=Math.min(p,m.getX(M)),h=Math.max(h,m.getX(M)),y=Math.min(y,m.getY(M)),x=Math.max(x,m.getY(M));for(let M=0;M<m.count;M++)f.setXY(M,(m.getX(M)-p)/(h-p),(m.getY(M)-y)/(x-y));let g=new Dn({color:"#c4c8d0",map:lb({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:p,x1:h,y0:y,y1:x}),roughness:.88,metalness:.04}),w=new he(u,g);return w.rotation.x=-Math.PI/2,w.raycast=()=>{},{mesh:w}}function lb({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:a,y0:o,y1:l}){let c=document.createElement("canvas");c.width=Yf,c.height=qf;let u=c.getContext("2d"),m=Yf/(a-r),f=qf/(l-o),p=P=>(P-r)*m,h=P=>(P+l)*f,y=-o,x=(P,B,V,K,xt)=>{u.fillStyle=P,u.fillRect(p(B),h(V),(K-B)*m,(xt-V)*f)},g=(P,B,V,K,xt)=>{let et=Math.max(1,Math.round(xt*m));u.fillStyle=P,u.fillRect(Math.round(p(B)-et/2),h(V),et,(K-V)*f)},w=(P,B,V,K,xt)=>{let et=Math.max(1,Math.round(xt*f));u.fillStyle=P,u.fillRect(p(V),Math.round(h(B)-et/2),(K-V)*m,et)},M=P=>{u.save(),u.setTransform(m,0,0,f,p(0),h(0)),P(),u.restore()},S=(P,B)=>M(()=>{u.beginPath(),s.forEach(([V,K],xt)=>xt?u.lineTo(V,K):u.moveTo(V,K)),u.closePath(),u.lineJoin="round",u.strokeStyle=P,u.lineWidth=B*2,u.stroke()}),T={g:u,x0:r,x1:a,zMin:-l,zMax:y,rect:x,vLine:g,hLine:w,inMetres:M,strokePoly:S},d=i.floor.d/2,v=e&&e.stage,_=v&&n?n(v.setback+v.d):-d,D=v?v.w:24,C=(t||[]).filter(P=>P.kind==="floor"),U=null;if(C.length){U={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let P of C)U.x0=Math.min(U.x0,P.x),U.x1=Math.max(U.x1,P.x),U.z0=Math.min(U.z0,P.z),U.z1=Math.max(U.z1,P.z)}let I=cb(i);if(I==="hall"?fb(T):(I==="track"?db(T,{...rb,...sb[i.id]}):mb(T,ab[i.id]??d*.78,ob[i.id]),U&&bm(T,"#3e414a",U.x0-Xf,_,U.x1+Xf,Math.min(y,U.z1+Xf),!0)),hb(u),U){let P=Math.max(_+1.2,U.z0-.5);x("#262932",-D/2,_,D/2,P),w("#5a606e",P,-D/2,D/2,.12);let{x:B,w:V}=ub(C),K=_+1,xt=Math.min(y,U.z1+3);x("#282b33",B-V/2,K,B+V/2,xt);for(let et of[-1,1])g("#6e6a56",B+et*(V/2-.06),K,xt,.1)}let k=new mn(c);return k.colorSpace=Je,k.anisotropy=4,k}function cb(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function ub(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function Kf(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function hb(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor(Kf(t,1)*Yf),Math.floor(Kf(t,2)*qf),1+(t%3===0),1)}function bm({rect:i,vLine:t,hLine:e},n,s,r,a,o,l){let u="rgba(12,14,20,.34)",m="rgba(12,14,20,.55)";i(n,s,r,a,o);let f=Math.ceil((a-s)/2),p=Math.ceil((o-r)/2);for(let h=0;h<f;h++)for(let y=0;y<p;y++){let x=Kf(h+1,y+1)-.5,g=s+h*2,w=r+y*2;i(x>0?`rgba(255,255,255,${(x*.07).toFixed(3)})`:`rgba(0,0,0,${(-x*.2).toFixed(3)})`,g,w,Math.min(a,g+2),Math.min(o,w+2))}for(let h=1;h<f;h++)t(h%4?u:m,s+h*2,r,o,.05);for(let h=1;h<p;h++)e(h%4?u:m,r+h*2,s,a,.05);if(l){for(let h of[s,a])t("#2c2f37",h,r,o,.3);e("#2c2f37",o,s,a,.3)}}function fb(i){bm(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function db({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:a},{lanes:o,pitch:l,track:c,line:u,outer:m,turf:f}){let{half:p,r:h,lane:y}=ib,x=g=>{i.beginPath(),i.moveTo(-g,-p),i.arc(0,-p,g,Math.PI,Math.PI*2),i.lineTo(g,p),i.arc(0,p,g,0,Math.PI),i.closePath()};r(m,t,n,e,s),a(()=>{x(h+o*y),i.fillStyle=c,i.fill(),i.strokeStyle=u,i.lineWidth=.14;for(let M=0;M<=o;M++)x(h+M*y),i.stroke();x(h-.3),i.clip();let g=26,w=(p+h)*2/g;for(let M=0;M<g;M++)i.fillStyle=f[M%2?0:1],i.fillRect(-h,-p-h+M*w,h*2,w+.1);l&&(i.beginPath(),i.rect(-h,-p-h,h*2,(p+h)*2),pb(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function pb(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function mb({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:a,strokePoly:o},l,{turf:c="#293832",warn:u="#3c3834"}={}){r(c,t,n,e,s);let m=6;for(let f=n,p=0;f<s;f+=m,p++)p%2&&r("rgba(0,0,0,.13)",t,f,e,Math.min(s,f+m));a(()=>{let f=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(Xo*f,l-Xo*f),i.lineTo(0,l-Xo*f*2),i.lineTo(-Xo*f,l-Xo*f),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*f,l-130*f),i.lineTo(0,l),i.lineTo(130*f,l-130*f),i.stroke()}),o("#322f2c",4.7),o(u,4.5)}var Zf=192,pa=72,gb=.69,wm=6.5,Sm="system-ui, -apple-system, sans-serif";function vb(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),a=e.get(r);a?a.push(s):e.set(r,[s])}return function(r,a,o,l,c,u,m){let f=Math.cos(o),p=Math.sin(o),h=Math.hypot(l,c)+.35;for(let y=Math.floor((r-h)/2);y<=Math.floor((r+h)/2);y++)for(let x=Math.floor((a-h)/2);x<=Math.floor((a+h)/2);x++)for(let g of e.get(n(y,x))||[]){if(g.y+2.1<=u||g.y>=m)continue;let w=g.x-r,M=g.z-a;if(Math.abs(w*f-M*p)<l+.23&&Math.abs(w*p+M*f)<c+.22)return!1}return!0}}function xb(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let o=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-o,nx:o,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let a=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,a),r.t1=Math.max(r.t1,a),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((o,l)=>o.y-l.y),r=1/0,a=-1/0;for(let o of s){r=Math.min(r,o.t0),a=Math.max(a,o.t1),o.width=o.t1-o.t0,o.mid=(o.t0+o.t1)/2;let l=o.sx/o.n,c=o.sz/o.n,u=o.mid-(l*o.ax+c*o.az);o.px=l+o.ax*u,o.pz=c+o.az*u}return{n:e,t0:r,t1:a,r0:s[0],rb:s[s.length-1]}})}function yb({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,a=Math.max(1,Math.round(r/7.5)),o=r/a;for(let l=0;l<a;l++){let c=t-.21+(l+.5)*o-i.mid;if(Math.abs(c)>=(o+n)/2)continue;let u=i.px+i.ax*c+i.nx*.5,m=i.pz+i.az*c+i.nz*.5,f=o/2-.02;if(!(i.y<=wm&&s(u,m,i.yaw,f,.2,.2,i.y-.1))&&!s(u,m,i.yaw,f,.14,i.y-.2,i.y+1))return!1}return!0}function _b({seats:i,behind:t,big:e,openRoof:n}){let s=xb(i),r=vb(i),a=Math.sqrt(e),o=new Map;for(let l of s){let{n:c,r0:u}=l,{block:m,y:f,yaw:p,width:h}=u;if(t.has(m)||c<4||!(h>=2.2)||!(f>=.45))continue;let y=`${m}|${u.level}`,x=o.get(y);if(x&&x.width>=h)continue;let g=f<=wm,w=f+(g?.29:.12),M=Math.min(Math.max(1.15,h*.16),2.2*a),S=Math.min(g?.3:.62,.44*a);if(!yb(l,M,r))continue;let T=gb;for(let{rb:_,t0:D,t1:C}of s){let U=_.nx*u.nx+_.nz*u.nz;if(U<.96)continue;let I=(D+C)/2-_.mid,k=_.px+_.ax*I-_.nx*.675-u.px,P=_.pz+_.az*I-_.nz*.675-u.pz,B=(k*_.nx+P*_.nz)/U+Math.sqrt(Math.max(0,1-U*U))/U*M/2;if(B+.02<=T||B>1.2||Math.abs(k*_.ax+P*_.az)>(C-D+1.02+M)/2)continue;let V=_.y+1.4,K=n?Math.min(4.5,_.y+1.2):Math.min(6,_.y+2.4);if(V<=w-S/2||V-K>=w+S/2)continue;let xt=C-D+1.02,et=Math.max(1,Math.round(xt/7.5)),F=xt/et;for(let L=0;L<et;L++){let wt=(L+.5)*F-xt/2;if(Math.abs(wt+k*_.ax+P*_.az)>=(F+M)/2)continue;let lt=u.px+k+_.ax*wt-_.nx*.175,rt=u.pz+P+_.az*wt-_.nz*.175;if(r(lt,rt,_.yaw,F/2-.04,.25,V-K,V+.2)){T=B+.02;break}}}let d=u.px+u.nx*T,v=u.pz+u.nz*T;r(d,v,p,M/2,.02,w-S/2,w+S/2)&&o.set(y,{block:m,yaw:p,width:h,x:d,y:w,z:v,w:M,h:S})}return[...o.values()]}function Mb(i,t,e,n){let s=document.createElement("canvas");s.width=e*Zf,s.height=n*pa;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:o,w:l,h:c},u)=>{let m=pa*l/c;r.setTransform(Zf/m,0,0,1,u%e*Zf,Math.floor(u/e)*pa),r.fillStyle="#171b24",r.fillRect(0,0,m,pa),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,m-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,m-5,pa-5);let f=String(t&&t[o]||o),p=m-24,h=46;r.font=`700 ${h}px ${Sm}`;let y=r.measureText(f).width;y>p&&(h=Math.floor(h*p/y),r.font=`700 ${h}px ${Sm}`),r.fillStyle="#eef2f8",r.fillText(f,m/2,pa/2+3)});let a=new mn(s);return a.colorSpace=Je,a.anisotropy=4,a}function Tm({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let a=_b({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),o=a.length;if(!o)return{mesh:null};let l=Math.ceil(Math.sqrt(o)),c=Math.ceil(o/l),u=new Float32Array(o*3),m=new Float32Array(o),f=new Float32Array(o*2),p=new Float32Array(o*2);a.forEach((w,M)=>{u.set([w.x,w.y,w.z],M*3),m[M]=w.yaw,f.set([w.w,w.h],M*2),p.set([M%l,Math.floor(M/l)],M*2)});let h=new Le(1,1),y=new Ni;y.index=h.index,y.setAttribute("position",h.getAttribute("position")),y.setAttribute("uv",h.getAttribute("uv")),y.setAttribute("aPos",new Ke(u,3)),y.setAttribute("aYaw",new Ke(m,1)),y.setAttribute("aSize",new Ke(f,2)),y.setAttribute("aCell",new Ke(p,2)),y.instanceCount=o;let x=new Ae({uniforms:{uMap:{value:Mb(a,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:Gn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),g=new he(y,x);return g.layers.set(4),g.raycast=()=>{},g.frustumCulled=!1,i.add(g),{mesh:g}}var $f=()=>{},Em=4,ma=.25,bb=new X(0,1,0),Sb=new X(0,0,1);function Cm({scene:i,venue:t,roofY:e=(o,l)=>ha(t,o,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:a}){let o=t.shell||{},l=o.roof||{};if(l.open)return i.add(wb(n,s)),{lightsMat:null};let c=o.walls.x,u=o.walls.z,m=o.plan||{shape:"rect"},f=o.structure||{type:"none"},p=o.finish||{},h={wx:c,wz:u,roof:l,plan:m,struct:f,finish:p,big:n,center:m.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:f.depth||2.4,yAt:e},y=Tb(h,a());y.raycast=$f,i.add(y);let x=[],g=[];f.type==="trusses"?(h.profile==="flat"?Db:Lb)(h,x,g):f.type==="trigrid"?Nb(h,x,g):f.type==="crossed"?Ub(h,x,g):f.type==="rings"?Bb(h,x,g):(ga(h,g,12,m.r*.35),ga(h,g,18,m.r*.68));let w=g.length?new je({color:"#fff4e0",transparent:!0,opacity:.92}):null,M=[Eb(h),Am(Ib(),new xn({color:f.color||"#626873"}),x),Am(new un(.5,.5,1,12),w,g)];for(let S of M)S&&(S.raycast=$f,S.layers.set(Em),r.add(S));return{lightsMat:w}}function wb(i,t){let e=[],n=210*i;for(let a=0;a<(t?180:320);a++){let o=Math.sin(a*12.9898)*43758.5453,l=Math.sin(a*78.233)*43758.5453,c=(o-Math.floor(o))*Math.PI*2,u=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(u)*n,Math.sin(u)*n+20,Math.sin(c)*Math.cos(u)*n)}let s=new dn;s.setAttribute("position",new Ve(e,3));let r=new cr(s,new Zr({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=$f,r.layers.set(Em),r}function Tb({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[a,o],profile:l,depth:c,yAt:u},m){let f=e.shape==="circle",p=e.r,h;f?h=Math.max(u(a,o),u(a+p,o),u(a,o+p))+1.5:(h=Math.max(u(i,t),u(0,0),u(i,0),u(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(h=Math.max(h,r.y0+c+1.2))),m.repeat.set(f?Math.max(12,Math.round(2*Math.PI*p/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(h/8)));let y=new he(f?new un(p,p,h,64,1,!0):new ze(i*2,h,t*2),new Dn({color:f&&s.wall==="concrete"?"#56585e":"#4a4c52",map:m,roughness:.9,metalness:.05,side:$n}));return y.position.set(f?a:0,h/2-.05,f?o:0),y}var Ab={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function Eb({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:a,profile:o,depth:l,yAt:c}){if(o==="cap"){let y=Ab[s.roof]||"#646874",x=n.type==="rings",g=new xn({color:y,vertexColors:!0,side:x?Ye:Gn}),w=Cb(a,e.r+.5,c,x?(M,S,T)=>Ob({plan:e,center:a,yAt:c},M,S,T):null);if(s.roof==="membrane"){let{pitch:M,offset:S}=Rm(e,n),T=w.attributes.position,d=[];for(let v=0;v<T.count;v++){let _=T.getX(v)-a[0],D=T.getZ(v)-a[1];d.push((_+D)*Math.SQRT1_2/M-S,(D-_)*Math.SQRT1_2/M-S)}w.setAttribute("uv",new Ve(d,2)),g.map=Rb()}return new he(w,g)}let u=o==="flat",m=u?2:28,f=new Le(i*2,t*2,m,m);if(f.rotateX(Math.PI/2),u){let y=new he(f,new xn({color:"#42464e",side:Gn}));return y.position.y=r.y0+(n.side==="above"?l:0)+.15,y}let p=f.attributes.position;for(let y=0;y<p.count;y++)p.setY(y,c(p.getX(y),p.getZ(y))+ma);if(f.computeVertexNormals(),s.roof!=="timber-louver")return new he(f,new xn({color:"#42464e",side:Gn}));let h=Pb();return h.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new he(f,new xn({color:"#c4b4a0",map:h,side:Gn}))}function Cb([i,t],e,n,s){let o=[],l=[],c=[],u=(p,h,y)=>{o.push(p,n(p,h)+ma,h);let x=1.05-.33*(y/10);l.push(x,x,x)};u(i,t,0);for(let p=1;p<=10;p++)for(let h=0;h<48;h++){let y=h/48*Math.PI*2,x=e*p/10;u(i+Math.cos(y)*x,t+Math.sin(y)*x,p)}let m=(p,h)=>p?1+(p-1)*48+h%48:0;for(let p=0;p<10;p++)for(let h=0;h<48;h++){let y=m(p,h),x=m(p+1,h),g=m(p+1,h+1),w=m(p,h+1);c.push(y,x,g),p&&c.push(y,g,w)}s&&s(o,l,c);let f=new dn;return f.setAttribute("position",new Ve(o,3)),f.setAttribute("color",new Ve(l,3)),f.setIndex(c),f.computeVertexNormals(),f}function Rb(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=Math.min(a,127-a)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-o,4)-.17*Math.pow(1-l,4),u=Math.abs(a-128/2)<1||Math.abs(r-128/2)<1?.95:1,m=Math.round(255*c*u),f=(r*128+a)*4;n.data[f]=m,n.data[f+1]=m,n.data[f+2]=Math.round(m*.985),n.data[f+3]=255}e.putImageData(n,0,0);let s=new mn(t);return s.wrapS=s.wrapT=Pi,s.colorSpace=Je,s.anisotropy=4,s}function Pb(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let a=Math.sin((r+1)*12.9898)*43758.5453,o=a-Math.floor(a);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*o)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new mn(i);return s.wrapS=s.wrapT=Pi,s.colorSpace=Je,s.anisotropy=4,s}function Ib(){let i=new ze(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function Am(i,t,e){if(!e.length)return null;let n=new pn(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function gi(i,t,e,n,s){let r=new X(...t),a=new X(...e),o=a.clone().sub(r),l=o.length();l<1e-4||(o.divideScalar(l),o.z<0&&o.negate(),i.push(new Re().compose(r.add(a).multiplyScalar(.5),new Rn().setFromUnitVectors(Sb,o),new X(n,s,l))))}function Jf(i,t,e,n,s,r){let o=new X((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new Re().compose(new X(e,t(e,n)+s,n),new Rn().setFromUnitVectors(bb,o),new X(r,.08,r)))}function ga({center:[i,t],yAt:e,big:n},s,r,a){for(let o=0;o<r;o++){let l=(o+.5)/r*Math.PI*2;Jf(s,e,i+Math.cos(l)*a,t+Math.sin(l)*a,-.15,.9*n)}}function Lb({wx:i,wz:t,struct:e,big:n,yAt:s},r,a){let o=e.count||22,l=8,c=i-.6;for(let u=0;u<o;u++){let m=-t+3+(t*2-6)*u/(o-1),f=(p,h)=>{let y=-c+c*2*p/l;return[y,s(y,m)+h,m]};for(let p=0;p<=l&&(gi(r,f(p,-.25),f(p,.9),.2,.2),p!==l);p++)gi(r,f(p,-.25),f(p+1,-.25),.34,.16),gi(r,f(p,.9),f(p+1,.9),.3,.16);if(u%3===1)for(let p=-2;p<=2;p++)Jf(a,s,p/2*i*.74,m,-.32,.9*n)}}function Db({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:a},o,l){let c=n.count||16,u=8,m=i-.5,f=.24,p=e.y0+f/2,h=e.y0+s;for(let y=0;y<c;y++){let x=-t+6+(t*2-12)*y/(c-1),g=(w,M)=>[-m+m*2*w/u,M,x];for(let w=0;w<=u&&(gi(o,g(w,p),g(w,h),.14,.14),w!==u);w++){gi(o,g(w,p),g(w+1,p),f,f),gi(o,g(w,h),g(w+1,h),f,f);let M=w%2===0;gi(o,g(w,M?p:h),g(w+1,M?h:p),.16,.16)}if(y%2===0)for(let w=0;w<6;w++)Jf(l,a,i*(-.85+.34*w),x,-.04,1.1*r)}}function Nb({plan:i,struct:t,center:[e,n],yAt:s,big:r},a,o){let l=t.rings||5,c=t.segments||24,u=i.r-.4,m=.2,f=(p,h)=>{let y=h/c*Math.PI*2,x=u*p/l,g=e+Math.cos(y)*x,w=n+Math.sin(y)*x;return[g,s(g,w)-.35,w]};for(let p=1;p<=l;p++)for(let h=0;h<c;h++){if(gi(a,f(p,h),f(p,h+1),m,m),gi(a,f(p-1,h),f(p,h),m,m),p===1)continue;let y=(p+h)%2;gi(a,f(p-1,h+y),f(p,h+1-y),m*.8,m*.8)}ga({center:[e,n],yAt:s,big:r},o,8,u*1.5/l),ga({center:[e,n],yAt:s,big:r},o,24,u*(l-1.5)/l)}function Rm(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function Ub({plan:i,struct:t,center:[e,n],yAt:s,big:r},a,o){let{n:l,pitch:c}=Rm(i,t),u=i.r-.4,m=t.thick,f=Math.SQRT1_2;for(let p=0;p<l;p++){let h=(p-(l-1)/2)*c,y=Math.sqrt(u*u-h*h),x=[-y];for(let g=0;g<l;g++){let w=(g-(l-1)/2)*c;Math.abs(w)<y-.5&&x.push(w)}x.push(y);for(let g of[1,-1]){let w=M=>{let S=e+(g>0?h-M:M-h)*f,T=n+(h+M)*f;return[S,s(S,T)+ma-m/2,T]};for(let M=1;M<x.length;M++)gi(a,w(x[M-1]),w(x[M]),m,m)}}ga({center:[e,n],yAt:(p,h)=>s(p,h)-m,big:r},o,36,i.r*.94)}var Fb=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],Pm=.21,Yo=48;function Ob({plan:i,center:[t,e],yAt:n},s,r,a){let o=f=>n(t+f,e),l=(f,p,h,y,x,g)=>{let w=s.length/3;for(let M=0;M<Yo;M++){let S=M/Yo*Math.PI*2,T=Math.cos(S),d=Math.sin(S);s.push(t+T*f,p,e+d*f,t+T*h,y,e+d*h),r.push(x,x,x,g,g,g)}for(let M=0;M<Yo;M++){let S=w+M*2,T=S+1,d=(M+1)%Yo,v=w+d*2,_=v+1;a.push(S,T,_,S,_,v)}};for(let[f,p]of Fb){let h=f*i.r,y=p*i.r,x=o(y)-.45,g=x+(o(h)-o(y))*.45;l(h,g,y,x,2.9*.82,2.9),l(h,o(h)+ma,h,g,2.9*.3,2.9*.55),l(y,x,y,o(y)+ma,2.9*.6,2.9*.35)}let u=Pm*i.r,m=o(u)-.45;l(.02,m+1.1,u*.5,m+.8,2.9*.75,2.9*.85),l(u*.5,m+.8,u,m,2.9*.85,2.9),l(u,m,u,o(u)+ma,2.9*.6,2.9*.35)}function Bb({plan:i,center:[t,e],yAt:n,big:s},r,a){let o=Yo,l=(u,m,f)=>{let p=m/o*Math.PI*2,h=t+Math.cos(p)*u*i.r,y=e+Math.sin(p)*u*i.r;return[h,n(h,y)+f,y]};for(let[u,m]of[[Pm,.24],[.36,.405],[.525,.565]])for(let f=0;f<o;f++)gi(r,l(f%2?u:m,f,-.3),l(f%2?m:u,f+1,-.3),.22,.22);let c=[.7,.845,.99];for(let u=1;u<c.length;u++)for(let m=0;m<o;m++){let f=(u+m)%2;gi(r,l(c[u],m,-.45),l(c[u],m+1,-.45),.4,.4),gi(r,l(c[u-1],m+f,-.45),l(c[u],m+1-f,-.45),.36,.36)}ga({center:[t,e],yAt:(u,m)=>n(u,m)-.6,big:s},a,36,i.r*.712)}var Im=.45,zb=.3,kb=6,Gb=new Zt("#15171c"),Hb=new Zt("#101824"),Vb=new Zt("#263850");function Wb(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,a]=s.c||e;for(let o of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/kb)):1,c=s.w/s.r;for(let u=0;u<l;u++){let m=o*(s.a*Math.PI/180)+(s.curve?((u+.5)/l-.5)*c:0),f=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:f,h:s.h,pad:s.pad??zb,single:l===1,yaw:m+Math.PI,x:r+Math.sin(m)*s.r,y:s.y0+s.h/2,z:a+Math.cos(m)*s.r})}}}return n}function Xb(i){return new Re().compose(new X(i.x,i.y,i.z),new Rn().setFromEuler(new Ii(0,i.yaw,0)),new X(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,Im))}function Lm({venue:i,ceilingGroup:t}){let e=Wb(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],a=(f,p,h)=>{f.applyMatrix4(p);let y=f.attributes.position,x=n.length/3;for(let g=0;g<y.count;g++){let w=h(y.getY(g));n.push(y.getX(g),y.getY(g),y.getZ(g)),s.push(w.r,w.g,w.b)}for(let g of f.index.array)r.push(x+g)},o=new X,l=new Zt;for(let f of e){a(new ze(1,1,1),Xb(f),()=>Gb),o.set(Math.sin(f.yaw),0,Math.cos(f.yaw)).multiplyScalar(Im/2+.03);let p=new Re().makeRotationY(f.yaw).setPosition(f.x+o.x,f.y,f.z+o.z);a(new Le(f.w,f.h),p,h=>l.lerpColors(Hb,Vb,(h-f.y)/f.h+.5))}let c=new dn;c.setAttribute("position",new Ve(n,3)),c.setAttribute("color",new Ve(s,3)),c.setIndex(r);let u=new je({vertexColors:!0}),m=new he(c,u);return m.raycast=()=>{},m.layers.set(4),t.add(m),{boardsMat:u}}function Yb(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function Dm(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,a=new Map;for(let o of t){if(o.kind==="floor")continue;let l=r.get(o.block);l?(l[0]+=o.x,l[1]+=o.z,l[2]++):r.set(o.block,[o.x,o.z,1])}for(let[o,[l,c,u]]of r){let m=Math.abs(Math.atan2(l/u-n,c/u-s))*180/Math.PI;a.set(o,e.rules.find(f=>(!f.prefix||o.startsWith(f.prefix))&&(!f.a||m>=f.a[0]&&m<=f.a[1])))}return o=>{if(o.kind==="floor")return null;let l=a.get(o.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,u]=l.patch||[1,1];return l.colors[Math.floor(Yb(`${o.block}|${Math.floor(o.row/c)}|${Math.floor(o.num/u)}`)*l.colors.length)]}}var qb=["#5d9dfe","#5fd4ff","#f2efe8","#ff4a5a","#ff7ab8","#a374ff","#ffd84a","#4ee08a"],Kb={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},Nm=new Zt("#f59e0b"),Ks=60,Pu=28,Zb=new X(46,52,78),$b=new X(0,4,-6),Iu=()=>{},qo=new fn;function ci(i,t,e,n=1,s=1,r=1,a=0,o=0){return qo.position.set(i,t,e),qo.rotation.set(o,a,0),qo.scale.set(n,s,r),qo.updateMatrix(),qo.matrix.clone()}function Zs(i,t,e,n){if(!n.length)return;let s=new pn(t,e,n.length);n.forEach((r,a)=>s.setMatrixAt(a,r)),s.raycast=Iu,i.add(s)}function S3(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:a,area:o,screenText:l=null,reduce:c=!1,mobile:u=!1,arrive:m=!0,canvas:f=null,context:p=null,initialSeat:h=null,initialEye:y=1.55,initialStand:x=!0,initialCompare:g=null,onPick:w,onZoom:M,onContextLost:S=null,onContextRestored:T=null}={}){let d=e.venues&&e.venues[t.id]||{},v=new Set(d.behind||[]),_=o?o.z0:-t.floor.d/2,D=_>-t.floor.d/2+.5,C=E=>_+E,U=((e.venues||{})[t.id]||{}).partition,I=U!=null?C(U):null,k=o?o.z1:t.floor.d/2,P=k-_,B=I!=null||D,V=Math.max(1,t.shell.walls.x/57),K=!B||V>1,xt=K?Zb.clone().multiplyScalar(V>1?V*1.1:1):new X(t.shell.walls.x*.9,P*.42,k-P*.05),et=K?$b.clone().multiplyScalar(V):new X(0,0,_+P*.45),F=a||e.screens||[],L=(E,z=0)=>new X(E[0],E[1]+z,C(E[2])),wt={antialias:!u,alpha:!0,powerPreference:"high-performance"};f&&p&&(wt.canvas=f,wt.context=p);let lt=new mu(wt);lt.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let rt=Math.min(devicePixelRatio||1,u?1.5:2),at=rt;lt.setPixelRatio(at),lt.outputColorSpace=Je,lt.toneMapping=wo,lt.toneMappingExposure=1.12,lt.domElement.setAttribute("aria-hidden","true"),lt.domElement.tabIndex=-1,i.prepend(lt.domElement);let ot=new or,Pt=t.shell.roof.open?"#090f1d":"#15161a";ot.background=new Zt(Pt),ot.fog=new Ja(Pt,90*V,220*V);let J=new kn(50,1,h?.2:1.5,500*V);J.position.copy(xt),J.lookAt(et);let Wt=new vo("#fff3e2","#a89f92",1.6);ot.add(Wt);let re=new ea("#fff6ea",1.4);re.position.set(-30,60,40),ot.add(re);let Gt=new ea("#7cc8ff",1.2);Gt.position.set(0,20,-40),ot.add(Gt);let Ot=t.floor,{mesh:Ht}=Mm({venue:t,seats:n,prod:e,zStage:C});ot.add(Ht);let Dt=t.shell.plan||{},[jt,ue]=Dt.center||[0,0],ae=Math.max(t.shell.walls.x,(Dt.r||0)+Math.abs(jt))+4,Xt=Math.max(t.shell.walls.z,(Dt.r||0)+Math.abs(ue))+4,te=new he(new Le(ae*2,Xt*2),new xn({color:t.id==="taipei-dome"?"#1a1c22":"#34373e"}));te.rotation.x=-Math.PI/2,te.position.y=-.02,ot.add(te);let ne=t.shell.walls.x,xe=t.shell.walls.z,pe=t.shell.roof,be=(E,z)=>ha(t,E,z),Z=new bn;ot.add(Z);let _e=Cm({scene:ot,venue:t,roofY:be,big:V,mobile:u,ceilingGroup:Z,wallPanelTexture:aS}),{boardsMat:me}=Lm({venue:t,ceilingGroup:Z});{let E=new xn({color:"#121829"}),z=new xn({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),dt=t.shell.dropWalls;if(dt)for(let ht of dt.z){if(I!=null&&ht>=I-.5||D&&ht<=_+.5)continue;let Et=be(0,ht),St=new he(new ze(ne*2,Et-dt.y,.4),z);St.position.set(0,(Et+dt.y)/2,ht),ot.add(St)}if(D){let ht=pe.open||!!Ot.shape,Et=ht?Math.min(e.stage.header?e.stage.header.y:28,be(0,_)):be(0,_),St=new he(new Le(ht?Math.min(ne*2,e.stage.w):ne*2,Et),new xn({color:"#05070c"}));St.position.set(0,Et/2,_),ot.add(St)}if(I!=null){let ht=be(0,I),Et=new he(new Le(ne*2,ht),E);Et.rotation.y=Math.PI,Et.position.set(0,ht/2,I),ot.add(Et)}}let oe=new fn,zt=t.id==="taipei-dome"&&t.frames?null:Au(n);{let E=zt?zt.treads:pm(n),z=new ze(1,1,1);{let ht=z.attributes.position,Et=new Float32Array(ht.count*3);for(let St=0;St<ht.count;St++){let Ft=ht.getY(St)>0?ht.getZ(St)>0?1.15:.6:.25;Et[St*3]=Et[St*3+1]=Et[St*3+2]=Ft}z.setAttribute("color",new Ve(Et,3))}let dt=new pn(z,new xn({color:"#6b6e76",vertexColors:!0}),E.length);E.forEach((ht,Et)=>{oe.position.set(ht.x,ht.y,ht.z),oe.rotation.set(0,ht.yaw,0),oe.scale.set(ht.w,ht.h,ht.d),oe.updateMatrix(),dt.setMatrixAt(Et,oe.matrix)}),ot.add(dt)}let{stripsMat:It,exitMat:Yt}=_m({scene:ot,venue:t,prod:e,seats:n,zStage:C,big:V,ceilingGroup:Z,bowl:zt}),Jt=nS(),N=new xn({color:"#ffffff",vertexColors:!0}),b=[],G=new Array(n.length),ut=new Array(n.length),Q=new Map,Rt=ut,Bt="level",_t=Dm(t,n),Ct=null;{let E=new Map,z=(ht,Et)=>{let St=ht+(Et?"|b":""),Ft=E.get(St);return Ft||(Ft=new Zt(Kb[ht]||"#556"),Et&&Ft.multiplyScalar(.45),E.set(St,Ft)),Ft},dt=Array.from({length:9},()=>[]);for(let ht=0;ht<n.length;ht++){let Et=n[ht];dt[Et.kind==="floor"?0:1+(Math.floor((Math.atan2(Et.x,Et.z)+Math.PI)/(Math.PI*2)*8)&7)].push(ht)}for(let ht of dt){let Et=ht.length;if(!Et)continue;let St=new pn(Jt,N,Et),Ft=St.instanceMatrix.array,ce=new Uint32Array(Et);for(let Te=0;Te<Et;Te++){let Ne=ht[Te],Qe=n[Ne],Oe=Te*16,An=Math.cos(Qe.yaw),cn=Math.sin(Qe.yaw);Ft[Oe]=An,Ft[Oe+1]=0,Ft[Oe+2]=-cn,Ft[Oe+3]=0,Ft[Oe+4]=0,Ft[Oe+5]=1,Ft[Oe+6]=0,Ft[Oe+7]=0,Ft[Oe+8]=cn,Ft[Oe+9]=0,Ft[Oe+10]=An,Ft[Oe+11]=0,Ft[Oe+12]=Qe.x,Ft[Oe+13]=Qe.y,Ft[Oe+14]=Qe.z,Ft[Oe+15]=1;let yn=z(Qe.kind==="floor"?"1F":Qe.level,v.has(Qe.block));St.setColorAt(Te,yn),ce[Te]=Ne,G[Ne]={mesh:St,localIdx:Te},Q.set(Qe,Ne),ut[Ne]=yn}St.instanceMatrix.needsUpdate=!0,St.instanceColor&&(St.instanceColor.needsUpdate=!0),St.computeBoundingBox(),St.computeBoundingSphere(),St.frustumCulled=!0,St.layers.set(4),St.userData.globalIndices=ce,ot.add(St),b.push(St)}}let Vt=new bn;Vt.visible=!1,ot.add(Vt);let Y=!1;function Lt(){if(Y)return;Y=!0;let E=new Map;for(let z=0;z<n.length;z++){let dt=n[z],ht=E.get(dt.block);ht||(ht={n:0,x:0,y:0,z:0,floor:dt.kind==="floor"},E.set(dt.block,ht)),ht.n++,ht.x+=dt.x,dt.y>ht.y&&(ht.y=dt.y),ht.z+=dt.z}E.size&&Vt.add(Jb(E,t.names))}let H=e.stage,R=new bn;ot.add(R);let O=rS();O.repeat.set(Math.max(4,Math.round(H.w/4)),Math.max(2,Math.round(H.d/4)));let W=new Dn({color:"#1a2030",map:O,roughness:.16,metalness:.62}),pt=new he(new ze(H.w,H.h,H.d),W);pt.position.set(0,H.h/2,C(H.setback+H.d/2)),R.add(pt);let $=V0(),it={uVidCol:{value:new Zt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},gt=new Ae({uniforms:{...$,...it},...mi,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),Nt=new he(new Le(H.w*.98,H.d*.96),gt);Nt.rotation.x=-Math.PI/2,Nt.position.set(0,H.h+.016,C(H.setback+H.d/2)),Nt.raycast=Iu,R.add(Nt);let mt=new Le(1,1),tt={value:new Zt("#5fd4ff")};function Mt(E,z=1,dt=.65){let ht=new Ae({uniforms:{...$,uMap:{value:E},uRimCol:tt,uOp:{value:z},uRim:{value:dt},uStep:{value:[1/(E.image?E.image.width:160),1/(E.image?E.image.height:180)]}},transparent:!0,depthWrite:!1,side:Ye,vertexShader:`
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
        }`}),Et=new he(mt,ht);return Et.raycast=Iu,Et.frustumCulled=!1,Et}let nt={guitar:null,bass:null,list:[]};{let E=new Dn({color:"#10141f",roughness:.65,metalness:.25}),z=new ze(.95,.36,.55),dt=C(H.setback+H.d-.7),ht=H.w>45?8:6,Et=[];for(let Ne=0;Ne<ht;Ne++)Et.push(ci(((Ne+.5)/ht-.5)*(H.w*.72),H.h+.18,dt,1,1,1,0,.28));Zs(R,z,E,Et);let St=e.cage&&e.cage.baseH?e.cage:null,Ft=C(H.setback+Math.min(H.d-2,St?St.at[2]-H.setback+St.d/2+1.4:H.riser?(H.riser.z||0)+H.riser.d+2.2:H.d*.55)),ce=St?Math.max(St.w*.76,8.6):Math.min(H.w*.36,14),Te=[["guitar",-ce],["drums",-ce*.34],["bass",ce*.34],["keys",ce]];for(let[Ne,Qe]of Te){let Oe=Mt(oS(Ne),.9,.55);Oe.scale.set(Ne==="drums"?2.1:1.4,1.95,1),Oe.position.set(Qe,H.h+.98,Ft),R.add(Oe);let An={role:Ne,mesh:Oe,x:Qe,z:Ft,baseRim:.55};nt.list.push(An),(Ne==="guitar"||Ne==="bass")&&(nt[Ne]=An)}}let Ut=Tm({scene:ot,venue:t,seats:n,behind:v,big:V,U:$});$.uFog.value=.011,$.uCen.value=[0,7];let ft=q0($);ft.uniforms.uBarHalfW.value=H.w*.5;let st=new he(new ze(H.w,.14,.06),ft);st.position.set(0,H.h-.08,C(H.setback+H.d)+.03),R.add(st);let Tt={front:C(H.setback+H.d),top:H.h,truss:16,back:k,width:t.floor.w,cage:L(e.cage.at),drum:!!(e.cage.shape==="round"&&e.cage.baseH)},vt=tm({renderer:lt,scene:ot,U:$,reduce:c,mobile:u,seats:n,stage:Tt}),j=H.riser;if(j){let E=H.setback+(j.z||0),z=new he(new ze(j.w,j.h,j.d),W);z.position.set(0,H.h+j.h/2,C(E+j.d/2)),R.add(z);let dt=new he(new Le(j.w,j.h));vt.add(dt,"riser",{w:j.w,h:j.h,x:0,y:H.h+j.h/2}),dt.position.set(0,H.h+j.h/2,C(E+j.d)+.03),R.add(dt);for(let ht of j.boxes||[]){let Et=E+(ht.z==null?(j.d-ht.d)/2:ht.z)+ht.d/2,St=H.h+j.h,Ft=new he(new ze(ht.w,ht.h,ht.d),W);Ft.position.set(ht.x,St+ht.h/2,C(Et)),R.add(Ft);let ce=new he(new Le(ht.w,ht.h));vt.add(ce,"box",{w:ht.w,h:ht.h,x:ht.x,y:St+ht.h/2}),ce.position.set(ht.x,St+ht.h/2,C(Et+ht.d/2)+.03),R.add(ce)}}for(let[E,z,dt,ht]of H.hang||[]){let Et=new he(new ze(dt,ht,1.2),new xn({color:"#07090f"}));Et.position.set(E,z+ht/2,C(H.setback+1)),R.add(Et)}let ct=e.cage,kt=L(ct.at),Kt=new bn;Kt.position.copy(kt),R.add(Kt);let $t=new Dn({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),qt=new ta("#5fd4ff",16,95*V,1.35);qt.position.set(kt.x,kt.y+3.2,kt.z+5),ot.add(qt);let Qt=Math.min(34,Math.max(18,P*.42)),fe={uVidCol:{value:new Zt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},Se=new Ae({uniforms:{...$,...fe},transparent:!0,depthWrite:!1,blending:gn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),we=new he(new Le(H.w*1.45,Qt),Se);we.rotation.x=-Math.PI/2,we.position.set(0,.025,C(H.setback+H.d)+Qt/2-1),ot.add(we);{let E=2*(ct.w+ct.d),z=ct.bars,dt=new un(ct.bar,ct.bar,ct.h,6),ht=[];if(ct.shape==="round")for(let Et=0;Et<z;Et++){let St=Et/z*Math.PI*2;ht.push(ci(Math.cos(St)*ct.w/2,ct.h/2,Math.sin(St)*ct.d/2))}else for(let Et=0;Et<z;Et++){let St=Et/z*E,Ft,ce;St<ct.w?(Ft=-ct.w/2+St,ce=-ct.d/2):(St-=ct.w)<ct.d?(Ft=ct.w/2,ce=-ct.d/2+St):(St-=ct.d)<ct.w?(Ft=ct.w/2-St,ce=ct.d/2):(St-=ct.w,Ft=-ct.w/2,ce=ct.d/2-St),ht.push(ci(Ft,ct.h/2,ce))}if(Zs(Kt,dt,$t,ht),ct.shape==="round"){if(ct.baseH){let Ft=new Ae({uniforms:{...$},side:Ye,vertexShader:"varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
            }`}),ce=new he(new un(ct.w/2,ct.w/2,ct.baseH,48,1,!0),Ft);ce.position.y=-ct.baseH/2,Kt.add(ce);let Te=new he(new un(ct.w/2,ct.w/2,.08,48),W);Te.position.y=-.04,Kt.add(Te)}if(ct.ledMesh){let Ft=new Ae({uniforms:{...$},transparent:!0,depthWrite:!1,side:Ye,vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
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
            }`}),ce=new he(new un(ct.w/2-.03,ct.w/2-.03,ct.h,48,1,!0),Ft);ce.position.y=ct.h/2,ce.renderOrder=2,Kt.add(ce)}let Et=Math.max(2,Math.round(ct.h/2.2)+1),St=ct.ledMesh?Array.from({length:Et},(Ft,ce)=>ce===0?.04:ce===Et-1?ct.h:ce/(Et-1)*ct.h):[.04,ct.h];for(let Ft of St){let ce=new he(new un(ct.w/2,ct.w/2,Ft===ct.h||Ft<.1?.12:.04,40,1,!0),$t);ce.position.y=Ft,Kt.add(ce)}}else{let Et=[];for(let St of[.04,ct.h])for(let[Ft,ce,Te,Ne]of[[ct.w,.08,0,-ct.d/2],[ct.w,.08,0,ct.d/2],[.08,ct.d,-ct.w/2,0],[.08,ct.d,ct.w/2,0]])Et.push(ci(Te,St,Ne,Ft,.08,ce));Zs(Kt,new ze(1,1,1),$t,Et)}if(ct.roof==="flat"){let Et=new he(ct.shape==="round"?new un(ct.w/2,ct.w/2,.04,32).toNonIndexed():new Le(ct.w,ct.d),new je({color:"#101522",transparent:!0,opacity:.6,side:Ye}));ct.shape!=="round"&&(Et.rotation.x=-Math.PI/2),Et.position.y=ct.h,Kt.add(Et)}var $e=eS(),tn=tS(),We=new Di(new Si({map:$e,color:"#5fd4ff",transparent:!0,opacity:.55,blending:gn,depthWrite:!1,toneMapped:!1}));We.scale.set(2.8,3.2,1),We.position.set(0,1.25,-.05),Kt.add(We);var sn=Mt(tn,1,.85);sn.scale.set(1.25,2.1,1),sn.position.set(0,1.05,0),sn.renderOrder=1,Kt.add(sn);var Xn=new Ae({uniforms:{...$,uCol:{value:new Zt("#7cc8ff")},uI:{value:.22}},...mi,vertexShader:`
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
        }`}),A=new he(new so(ct.w*.75,12,24,1,!0),Xn);A.position.set(0,6,0),Kt.add(A)}let q=null,At=[],yt=iS(),bt=new Zt("#3a404c"),ie=new Zt("#9aa4b8"),ge=new Zt("#768096"),se=new hr({matcap:yt,color:bt}),le=new hr({matcap:yt,color:ie}),Me=new je({color:"#28324a"}),Pe=$e,Ge=[],ve=[],He=[];for(let E of F){let z=L(E.at),dt=(E.yaw||0)*Math.PI/180,ht=Math.sin(dt),Et=Math.cos(dt);Ge.push(ci(z.x-ht*.25,z.y,z.z-Et*.25,E.w+.5,E.h+.5,.42,dt));let St=new he(new Le(E.w,E.h),E.feed==="penlight"?new je({map:jb(E.w/E.h,l),toneMapped:!1}):void 0);E.feed!=="penlight"&&vt.add(St,E.role||(E.feed==="cam"?"side":E.w/E.h<.3?"strip":"wall"),{w:E.w,h:E.h,x:z.x,y:z.y}),St.position.copy(z),St.rotation.y=dt,ot.add(St),E.feed==="penlight"&&!q&&(q={sc:E,mesh:St,pos:z,art:St.material});let Ft=z.y+E.h/2+.38;ve.push(ci(z.x-ht*.22,Ft,z.z-Et*.22,E.w+.6,.32,.52,dt));let ce=Math.max(.55,E.w*.34);for(let Te of[-1,1]){let Ne=z.x+Et*(Te*ce)-ht*.24,Qe=z.z-ht*(Te*ce)-Et*.24;if(pe.open){let Oe=z.y+E.h/2;if(Oe>.4){let An=z.x+Et*(Te*ce)-ht*.56,cn=z.z-ht*(Te*ce)-Et*.56;ve.push(ci(An,Oe/2,cn,.36,Oe,.36,dt))}}else{let An=be(Ne,Qe)-Ft;An>.4&&He.push(ci(Ne,Ft+An/2,Qe,1,An,1))}}if(E.w>=3&&E.h>=2.5){let Te=new je({map:Pe,color:"#3898e8",transparent:!0,opacity:.06,blending:gn,depthWrite:!1,side:Ye,toneMapped:!1}),Ne=new he(new Le(E.w*1.48,E.h*1.42),Te);Ne.position.set(z.x-ht*.52,z.y,z.z-Et*.52),Ne.rotation.y=dt,Ne.layers.set(2),ot.add(Ne),At.push({mat:Te,isMain:E.feed==="penlight"})}}Zs(ot,new ze(1,1,1),se,Ge);let wn=(E,z,dt,ht,Et)=>n.some(St=>St.kind!=="floor"&&St.y<Et&&St.x>E-.4&&St.x<z+.4&&St.z>dt-.4&&St.z<ht+.4),De=C(H.setback+H.d),on=[2.5,5.5,8.5],Tn=De-1.2,ye=[-1,1].map(E=>{let z=E*(H.w/2+1.2);return wn(z-.5,z+.5,Tn-.5,Tn+.5,H.h+10)?E*(H.w/2-.8):z});for(let E of ye){let z=Math.abs(E)>H.w/2?0:H.h,dt=H.h+9.1;for(let ht of[-.28,.28])ve.push(ci(E,(z+dt)/2,Tn+ht,.07,dt-z,.07));for(let ht=z+.6;ht<dt;ht+=1.1)ve.push(ci(E,ht,Tn,.05,.05,.56))}Zs(ot,new ze(1,1,1),le,ve),Zs(ot,new un(.04,.04,1,5),Me,He);let Mn=new bn;Mn.visible=!1,ot.add(Mn);let Ze=H.w+4,Ji=sS(Ze),Nn=new hr({matcap:yt,color:ge,alphaMap:Ji,alphaTest:.45,side:Ye}),jn=Math.max(16,...F.filter(E=>Math.abs(E.at[0])-E.w/2<H.w/2+2).map(E=>E.at[1]+E.h/2+1));Tt.truss=jn;let Oi=new he(new ze(Ze,.65,.65),Nn);Oi.position.set(0,jn+.3,C(H.setback+3)),R.add(Oi);let ji=new he(new ze(Ze,.52,.52),Nn);ji.position.set(0,jn+.35,De-.3),R.add(ji);let Fe=H.w>=50?5:3,Un=jn+.45,ui=De+2.2,ln=Math.min(8.5,H.w*.16),Pn=[],ri=[],va=[];for(let E=0;E<Fe;E++){let z=Fe>1?E/(Fe-1)*2-1:0,dt=z*(H.w*.38),ht=Math.min(pe.open?Un+1.2:be(dt,ui)-1.2,Un+Math.abs(z)*.35),Et=ui+(1-Math.abs(z))*1.1,St=-z*.22;Pn.push({x:dt,y:ht,z:Et,yaw:St,w:ln}),ri.push(ci(dt,ht+.24,Et,ln,.34,.42,St));let Ft=new he(new ze(ln*.94,.1,.06),ft);if(Ft.position.set(dt,ht+.04,Et+.22),Ft.rotation.y=St,Ft.raycast=Iu,R.add(Ft),pe.open){let ce=Math.max(1.2,Et-(De-.3));ri.push(ci(dt,ht+.35,(Et+De-.3)/2,.22,.24,ce))}else for(let ce of[-1,1]){let Te=dt+Math.cos(St)*ce*(ln*.36),Ne=Et-Math.sin(St)*ce*(ln*.36),Qe=be(Te,Ne)-(ht+.4);Qe>.5&&va.push(ci(Te,ht+.4+Qe/2,Ne,1,Qe,1))}}if(pe.open){let E=jn+.35-H.h;for(let z of[-1,1])ri.push(ci(z*(H.w/2+.4),H.h+E/2,De-.3,.38,E,.38)),ri.push(ci(z*(H.w/2+.4),jn+.35,(C(H.setback+3)+De-.3)/2,.32,.34,Math.abs(De-.3-C(H.setback+3))))}if(Zs(R,new ze(1,1,1),le,ri),Zs(R,new un(.035,.035,1,5),Me,va),H.header){let E=C(H.setback+(H.header.z||1.8)),z=H.header.y||jn-.2,dt=new he(new ze(H.header.w,.36,.42),le);dt.position.set(0,z+.22,E),R.add(dt);let ht=new he(new ze(H.header.w,.16,.08),ft);ht.position.set(0,z,E+.24),R.add(ht)}let Fm=u?10:14,Lu=new he(new Le(1,1),K0($,Fm,[H.w-2,H.h*.8]));Lu.scale.set(H.w-2,H.h*.8,1),Lu.position.set(0,H.h/2,De+.04),Mn.add(Lu);let Ko=q?q.sc.w:20,Du=q?q.pos.y+q.sc.h/2:12.6,Om=q?q.pos.z:C(1);q&&($.uCen.value=[q.pos.x,q.pos.y]);let Bm=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]];for(let E of H.panels===!1?[]:[-1,1]){let z=Ko/2+.8;for(let[dt,ht,Et]of Bm){let St=E*(z+dt/2),Ft=Om-.4-Et;if(wn(St-dt/2,St+dt/2,Ft-.2,Ft+.2,Du+ht))break;let ce=pe.open?Du+ht:Math.min(Du+ht,be(St,Ft)-1),Te=new he(new Le(1,1));vt.add(Te,"panel",{w:dt,h:ce-H.h,x:St,y:(H.h+ce)/2,group:"panels"}),Te.scale.set(dt,ce-H.h,1),Te.position.set(St,(H.h+ce)/2,Ft),Mn.add(Te),z+=dt+.4}}vt.finalize();let xa=new ta("#5fd4ff",0,145*V,1.4);xa.position.set(0,Math.min(20,jn+2),De+Math.min(18,P*.2)),ot.add(xa);let zm=[[-(H.w/2-1.5),1],[H.w/2-1.5,1],[-(H.w/2-6),1],[H.w/2-6,1],[-(Ko/2+1),0],[Ko/2+1,0]],Nu=em($,zm.map(([E,z])=>({x:E,y:H.h+(!z&&j&&Math.abs(E)<j.w/2+.5?j.h:0),z:z?De-1:C(H.setback+1),sx:z?2.2:1.8,sy:z?10:8})));Nu.visible=!1,Mn.add(Nu);let Uu=u?Fe*2:Fe*3,Ts=rm(Mn,$,u?{truss:8,pod:Uu,mh:8,up:8,back:6,boom:4,follow:2}:{truss:14,pod:Uu,mh:14,up:14,back:10,boom:6,follow:2},{scale:1.65,tier:u?1:2,reduce:c}),km=ct.at[2]-ct.d/2,Gm=Math.min(1/0,...(j&&j.boxes||[]).map(E=>Math.abs(E.x)-E.w/2-.2)),Hm=C(Math.min(H.setback+1.2,km-.35)),cS=Math.min(ct.w/2+2.2,Gm,j?j.w/2-.4:1/0),Fu=[];if(j){let E=H.setback+(j.z||0);Fu.push({x0:-j.w/2,x1:j.w/2,z0:C(E),z1:C(E+j.d),y:H.h+j.h})}Fu.push({x0:-H.w/2,x1:H.w/2,z0:C(H.setback),z1:De,y:H.h});let Vm=new X(kt.x,kt.y+ct.h+1.2,kt.z),Zo=Math.max(1,Math.round(Uu/Fe));Ts.beams.forEach(E=>{let{kind:z,i:dt,n:ht}=E.userData,Et=(dt-(ht-1)/2)/Math.max(1,(ht-1)/2);if(z==="truss")E.position.set(Et*(H.w/2),jn,De-.3);else if(z==="pod"){let St=Math.min(Fe-1,Math.floor(dt/Zo)),Ft=Zo>1?dt%Zo/(Zo-1)*2-1:0,ce=Pn[St];E.position.set(ce.x+Math.cos(ce.yaw)*Ft*(ce.w*.38),ce.y,ce.z-Math.sin(ce.yaw)*Ft*(ce.w*.38))}else if(z==="mh")E.position.set(Et*(H.w/2-1.4),H.h+.14,De+.08);else if(z==="up")E.position.set(Et*(H.w/2-.8),.16,De+.55);else if(z==="back"){let St=Math.max(1,ht/2),Ft=dt>=St,ce=St>1?dt%St/(St-1):.5,Te=Math.min(H.w*.42,Math.max(Ko*.46,ct.w*.7)),Ne=H.w/2-.6,Qe=(Ft?1:-1)*(Te+ce*Math.max(1.5,Ne-Te));E.position.set(Qe,.16,De+.95)}else if(z==="boom")E.position.set(ye[dt%2],H.h+on[Math.floor(dt/2)],Tn);else{let St=Math.min(k-6,xe-4),Ft=(dt?1:-1)*Math.min(30,ne-8);E.position.set(Ft,Math.min(20,be(Ft,St)-2),St)}}),Ts.placeLenses();let vr=om({scene:ot,stage:R,U:$,st:H,mainScreen:q,cagePos:kt,front:De,trussY:jn,zBack:k,venue:t,seats:n,fxCfg:d.fx,roofY:pe.open?null:be,mobile:u,reduce:c,silhouetteTex:tn,glowTex:$e}),rs=cm({scene:ot,camera:J,U:$,st:H,front:De,trussY:jn,zBack:k,venue:t,towers:[...ye.flatMap(E=>[4,7].map(z=>[E,H.h+z,Tn+.3])),...Pn.map(E=>[E.x,E.y-.05,E.z+.25])],backHaze:{x:kt.x,y:kt.y,z:Hm+.12,w:Math.max(7,ct.w*1.45),h:Math.max(5.5,ct.h*1.15)},mobile:u,reduce:c,glowTex:$e}),$s=Y0(lt,{mobile:u}),hi=Um.default.createLighting({reduce:c}),Wm=new Zt("#ffb45e"),$o=new Zt,Xm=Math.min(H.w*.3,ct.w/2+7),Ym=C(H.setback+Math.min(H.d-2,ct.at[2]-H.setback+ct.d/2+1.4)),Jo=-99,xr=99,Ou=0,vn=1,jf=1,vi=!1,Bu=null,zu=-1,ku=u?1:2,as=0,Fn=ku,Js=null,ya=!1;function Qf(E){let z=W0($,E&&E.length?E:["#02b4f5","#f8fafc"]);ft.uniforms.uMono.value=new Set(z.map(dt=>dt.toLowerCase())).size<2?1:0,Ts.setColors(z)}Qf(["#02b4f5","#f8fafc"]);function qm(E){let z=c?0:E*2,dt=z-Math.floor(z);return{t:E,swing:z,amp:.42,hit:c?0:Math.exp(-dt*3.2),raise:.35,colIdx:Math.floor(z/2),bright:1,clap:0,clapPulse:0,jump:0}}let Km=new Zt("#fff3e2"),Zm=new Zt("#7f93d8"),$m=new Zt("#a89f92"),Jm=new Zt("#1d202b"),jm=new Zt(pe.open?"#090f1d":"#15161a"),Qm=new Zt("#020308"),tg=new Zt("#c8b078"),eg=new Zt("#f5c86b"),ng=new Zt("#247a58"),ig=new Zt("#34e09e"),sg=new Zt("#ff6b2b"),td=new Zt("#101c32"),fi=new Zt,ed=new Zt,rg=new Zt,Xe={active:!1,c1:new Zt("#02b4f5"),c2:new Zt("#5fd4ff"),hex1:null,hex2:null,luma:.6,vivid:!1},nd={};function ag(E,z,dt){if(!E){Xe.active=!1,Xe.vivid=!1,Xe.hex1=Xe.hex2=null,fe.uVidMix.value=0,it.uVidMix.value=0;return}Xe.active=!0,Xe.c1.setRGB(E[0],E[1],E[2]),z?Xe.c2.setRGB(z[0],z[1],z[2]):Xe.c2.copy(Xe.c1),Xe.luma=Sn.clamp(dt??.6,0,1),Xe.c1.getHSL(nd),Xe.vivid=nd.s>.34&&Xe.luma>.08,Xe.hex1="#"+Xe.c1.getHexString(),Xe.hex2="#"+Xe.c2.getHexString(),fe.uVidCol.value.copy(Xe.c1),fe.uVidMix.value=1,fe.uVidLuma.value=Xe.luma,it.uVidCol.value.copy(Xe.c1),it.uVidMix.value=1,it.uVidLuma.value=Xe.luma}function og(E,z){vn+=(jf-vn)*Math.min(1,z*(c?60:2.5)),Wt.intensity=.18+2.1*vn,Wt.color.copy(Zm).lerp(Km,vn),Wt.groundColor.copy(Jm).lerp($m,vn),_e&&_e.lightsMat&&(_e.lightsMat.opacity=.05+.87*vn),me&&me.color.setScalar(.1+.9*vn),It&&(It.color.copy(eg).lerp(tg,vn),It.opacity=.72-.47*vn),Yt&&Yt.color.copy(ig).lerp(ng,vn),$.uHouse.value=vn,re.intensity=1.4*vn,ot.background.copy(Qm).lerp(jm,vn),ot.fog.color.copy(ot.background);let dt=.32+.68*vn;if(se.color.copy(bt).multiplyScalar(dt),le.color.copy(ie).multiplyScalar(dt),Nn.color.copy(ge).multiplyScalar(dt),q){let Ue=zu<0?1:Math.min(1,(E-zu)/900),En=vi&&!c&&Ue<1?Ue<.35?Math.floor(Ue*26)%2?.85:.12:.35+.65*(Ue-.35)/.65:.22+.78*(1-vn),oi=vi&&Ue>=1?Math.max(En,1-vn*.78):En;q.art.color.setScalar(oi),vt.setLevel(oi)}if(Cs>=0&&Yu(z),Wu.visible=!(In==="over"&&Bt!=="level"&&!vi),Mn.visible=Sa.visible=vi||vn<.98,!Mn.visible){Gt.color.set("#7cc8ff"),Gt.intensity=.45,qt.color.set("#5fd4ff"),qt.intensity=14,xa.intensity=0,tt.value.set("#5fd4ff"),$t.emissive.copy(td),$t.emissiveIntensity=.24,Xn.uniforms.uCol.value.set("#7cc8ff"),Xn.uniforms.uI.value=.22,We.material.color.set("#5fd4ff"),We.material.opacity=.45,sn.position.set(0,1.05,0),sn.scale.set(1.25,2.1,1);let Ue=.055*(.4+.6*vt.level());for(let En of At)En.mat.color.set("#3898e8"),En.mat.opacity=Ue;vr.update(z,vi,null,vn),rs.update(z,!1,null,{house:vn,mode:In,cmp:hn,pr:at}),Js=null,as=0,hi.reset(),$.uWarmHeat.value=0,$.uStrobeK.value=0,$.uBlackout.value=0,$.uHdr.value=0,ya&&In==="seat"&&rn&&!zn&&!ai&&(ya=!1,Is()),In!=="ado"&&(sn.visible=!0,We.visible=!0),vt.update(E,z,null,!1);return}let ht=E/1e3,Et=Bu&&Bu(ht)||qm(ht);Js=Et,X0($,Et),vt.update(E,z,Et,vi),Et.fire?(Jo=Et.t,xr=.02,as=Math.max(as,.95)):Jo>Et.t+.5?(Jo=-99,xr=99):xr<3&&(xr+=z),as=Math.max(0,as-z*1.9),Ou=Et.t,Nu.visible=nm($,xr);let St=Xe.active?{active:!0,c1:Xe.hex1,c2:Xe.hex2,luma:Xe.luma,vivid:Xe.vivid}:null,Ft=hi.step(Et,vt.currentSeg(),$.uFireK.value,z,St);vr.update(z,vi,Et,vn,Ft.laserGain,Ft),rs.update(z,vi,Et,{house:vn,mode:In,cmp:hn,pr:at,light:Ft}),ft.uniforms.uBarMode.value=Ft.barMode||0,ft.uniforms.uBarAccent.value.set(Ft.c2||"#eef6ff");for(let Ue of nt.list){let En=Ft.solo<0&&Ue.role==="guitar"||Ft.solo>0&&Ue.role==="bass";Ue.mesh.material.uniforms.uRim.value=En?1.45:Ue.baseRim}if(In!=="ado"){let Ue=!vr.isRoam();sn.visible=Ue,We.visible=Ue}let ce=$.uFireK.value,Te=Et.hit||0,Ne=Et.raise||0,Qe=Xe.active?.45+Xe.luma*.95:1;fi.copy($.uC1.value),Ft.c1?(ed.set(Ft.c1),fi.copy(ed),Xe.active&&fi.lerp(Xe.c1,.25)):Xe.active&&fi.lerp(Xe.c1,.85),fi.lerp(sg,ce*.78),tt.value.copy(fi);let Oe=1-vn,An=Ft.blackout?.12:.42+Ft.energy,cn=Ft.blinderThermal;$.uStageCol.value.copy(fi),$.uWarmHeat.value=cn,$.uBeamSweep.value=Ft.sweep,$.uStrobeK.value=Ft.strobe,$.uBlackout.value=Ft.blackout,$.uHdr.value=$s.supported&&Fn>0&&!hn&&Oe>=.04?1:0,$o.copy(fi).lerp(Wm,Math.min(.82,cn*1.15)),Wt.groundColor.lerp($o,Oe*(.24+Te*.14+ce*.32)*Math.min(1,An)),Wt.color.lerp($o,Oe*(.16+Te*.1+ce*.22+cn*.2)*Math.min(1.2,An)),Wt.intensity+=Oe*((Te*.08+Ne*.05+ce*.14)*Qe*An+cn*.12),Gt.color.copy(fi),Gt.intensity=(.95+Te*.95+Ne*.55+ce*1.4)*Qe*An,qt.color.copy(fi),qt.intensity=(18+Te*18+Ne*10+ce*28)*Qe*An,xa.color.copy($o),xa.intensity=Oe*((11+Te*12+Ne*7+ce*22)*Qe*An+cn*34+Ft.strobe*14),$t.emissive.copy(td).lerp(fi,.55+Te*.35+ce*.4),$t.emissiveIntensity=(.42+Te*.45+Ne*.22+ce*.75)*Qe*An,Ft.c2||Ft.c1?Xn.uniforms.uCol.value.copy(rg.set(Ft.c2||Ft.c1)):Xn.uniforms.uCol.value.copy(Xe.active?Xe.c2:fi),Xn.uniforms.uI.value=Ft.cageCone*(.85+Te*.35+ce*.4)*Qe,We.material.color.copy(fi),We.material.opacity=(.12+Ft.back*.62+Te*.2+ce*.3)*Math.min(1.25,Qe)*(Ft.blackout?.2:1);let yn=vt.level();for(let Ue of At)Ue.mat.color.copy(Ue.isMain&&Xe.active?Xe.c1:fi),Ue.mat.opacity=((Ue.isMain?.24:.28)*yn+Te*.14+Ne*.07+ce*.12)*Qe;if(!c){let Ue=Math.sin(Et.swing*Math.PI*.5)*(.06+Ne*.05),En=Te*.055+(Et.jump||0)*Math.abs(Math.sin(Et.swing*Math.PI))*.14;sn.position.set(Ue,1.05+En,0),sn.scale.set(1.25*(1+Te*.025),2.1*(1+Te*.03),1),We.position.set(Ue,1.25+En,-.05)}Ts.update(Et,{light:Ft,dt:z,floorY:0,decks:Fu,apex:Vm,roofY:pe.open?null:be,roofBounds:{x:ne,z:xe},follow:(Ue,En,oi)=>Ft.solo<0&&nt.guitar?oi.set(nt.guitar.x+Math.sin(En.t*.4+Ue.userData.ph)*.5,H.h+1,nt.guitar.z):Ft.solo>0&&nt.bass?oi.set(nt.bass.x+Math.sin(En.t*.4+Ue.userData.ph)*.5,H.h+1,nt.bass.z):oi.set((Ue.userData.i?1:-1)*Xm+Math.sin(En.t*.21+Ue.userData.ph)*1.2,H.h+.9,Ym+Math.sin(En.t*.17+Ue.userData.ph)*.6)})}let Gu=1280,_a=new je({color:0,transparent:!1,opacity:0,blending:ys,fog:!1}),Ma="art",Qn=null,As=null,Hu=0,Es=null,id=new Re,sd=new Re,rd=new Re,lg=new Re,ad=new X;function cg(){Qn||(Qn=document.createElement("div"),Qn.className="venue-css3d",Qn.setAttribute("aria-hidden","true"),Object.assign(Qn.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(Qn,lt.domElement))}function ug(E,z={}){if(!q)return;let{sc:dt,mesh:ht}=q;if(As&&(As.remove(),As=null),Ma=E,E==="video"&&z.el){cg();let Et=z.el;Hu=Math.round(Gu*dt.h/dt.w),Object.assign(Et.style,{position:"absolute",left:"0",top:"0",width:Gu+"px",height:Hu+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),Qn.appendChild(Et),As=Et,ht.material=_a,Qn.hidden=!1}else Qn&&(Qn.hidden=!0),E==="lyrics"?(Es||(Es=Qb(dt.w/dt.h)),Es.draw(z),ht.material=Es.material):ht.material=q.art}function hg(){let{sc:E,mesh:z}=q,dt=i.clientWidth,ht=i.clientHeight;z.updateMatrixWorld(),J.updateMatrixWorld(),ad.setFromMatrixPosition(J.matrixWorld).applyMatrix4(lg.copy(z.matrixWorld).invert());let Et=ad.z>.05;if(z.material=Et?_a:q.art,!Et||!dt||!ht){As.style.visibility="hidden";return}id.set(E.w/Gu,0,0,-E.w/2,0,-E.h/Hu,0,E.h/2,0,0,1,0,0,0,0,1),rd.set(dt/2,0,0,dt/2,0,-ht/2,0,ht/2,0,0,1,0,0,0,0,1),sd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse).multiply(z.matrixWorld).multiply(id).premultiply(rd);let St=sd.elements;St[2]=0,St[6]=0,St[10]=1,St[14]=0,As.style.transform="matrix3d("+St.map(Ft=>+Ft.toPrecision(9)).join(",")+")",As.style.visibility="visible"}function fg(E){Ma==="lyrics"&&Es&&Es.draw(E)}let Bi=[];for(let E=0;E<n.length;E++)v.has(n[E].block)||Bi.push(E);let Vu=u?6e3:3e4,od=u?14:22,ld=od*od,dg=u?16:36,ba=Math.min(Vu,Bi.length),zi=Hf({aBase:3,aSeed:4,aMeta:2},ba),yr=Hf({aSeed:4},ba);yr.setAttribute("aBase",zi.attributes.aBase),yr.setAttribute("aMeta",zi.attributes.aMeta);let Wu=new he(zi,hm($,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),Sa=new he(yr,fm($,{billboard:!0,near:[.45,.95]}));Wu.frustumCulled=Sa.frustumCulled=!1,Sa.renderOrder=2,Sa.visible=!1,ot.add(Wu,Sa);let _r=E=>{let z=Math.imul(E^2654435769,2246822507);return z^=z>>>13,z=Math.imul(z,3266489909),z^=z>>>16,(z>>>0)/4294967296};Bi.sort((E,z)=>_r(E*7+5)-_r(z*7+5));let Xu=0,Cs=-1,cd=!1,wa=null,pg=7e3;function Yu(E=0){let z=Xu;if(Cs>=0&&!c&&!vi){Cs+=Math.max(0,E)*1e3;let dt=Math.min(1,Cs/pg);z=Math.round(Xu*(1-Math.pow(1-dt,2))),dt>=1&&(Cs=-1)}else Cs=-1;zi.instanceCount=yr.instanceCount=z}function mg(E,z){let dt=$.uSkipA.value,ht=$.uSkipB.value;E?(dt[0]=E.x,dt[1]=E.y,dt[2]=E.z):dt[0]=dt[1]=dt[2]=1e9,z?(ht[0]=z.x,ht[1]=z.y,ht[2]=z.z):ht[0]=ht[1]=ht[2]=1e9}function jo(E,z){mg(E,z);let dt=Bi.length>Vu;if(cd){if(!dt||!E&&!wa)return;if(E&&wa){let cn=E.x-wa[0],yn=E.z-wa[1];if(cn*cn+yn*yn<dg)return}}cd=!0,wa=E?[E.x,E.z]:null;let ht=zi.attributes.aBase.array,Et=zi.attributes.aSeed.array,St=zi.attributes.aMeta.array,Ft=yr.attributes.aSeed.array,Te=Math.max(.05,(Vu-(u?600:2800))/Math.max(1,Bi.length)),Ne=E?E.x:0,Qe=E?E.z:0,Oe=0,An=(cn,yn)=>{let Ue=r?r[cn]:1.65,En=Ue/1.65,oi=_r(cn*3+1),eh=_r(cn*3+2),Ed=yn.row+yn.num,Cd=Oe*2,nh=Oe*3,Ls=Oe*4;ht[nh]=yn.x,ht[nh+1]=yn.y,ht[nh+2]=yn.z,St[Cd]=yn.yaw,St[Cd+1]=Ue,Et[Ls]=oi,Et[Ls+1]=Ed,Et[Ls+2]=eh,Et[Ls+3]=En,Ft[Ls]=oi,Ft[Ls+1]=Ed,Ft[Ls+2]=eh,Ft[Ls+3]=.7+eh*.2,Oe++};if(dt&&E){for(let cn=0;cn<Bi.length&&Oe<ba;cn++){let yn=Bi[cn],Ue=n[yn],En=Ue.x-Ne,oi=Ue.z-Qe;En*En+oi*oi<ld&&An(yn,Ue)}for(let cn=0;cn<Bi.length&&Oe<ba;cn++){let yn=Bi[cn],Ue=n[yn],En=Ue.x-Ne,oi=Ue.z-Qe;En*En+oi*oi<ld||_r(yn)<Te&&An(yn,Ue)}}else for(let cn=0;cn<Bi.length&&Oe<ba;cn++){let yn=Bi[cn],Ue=n[yn];dt&&_r(yn)>=Te||An(yn,Ue)}Xu=Oe,Yu(0),zi.attributes.aBase.needsUpdate=!0,zi.attributes.aSeed.needsUpdate=!0,zi.attributes.aMeta.needsUpdate=!0,yr.attributes.aSeed.needsUpdate=!0}m&&(Cs=0);let ki=new bn,ud=new he(new un(.25,.25,30,12,1,!0),new je({color:"#f59e0b",transparent:!0,opacity:.35,blending:gn,depthWrite:!1,toneMapped:!1}));ud.position.y=15,ki.add(ud);let hd=new he(new un(.9,.9,.06,24),new je({color:"#f59e0b",toneMapped:!1}));hd.position.y=.05,ki.add(hd),ki.visible=!1,ot.add(ki);let hn=null,Qi=new kn(50,1,.2,500*V),js=ki.clone(!0);js.traverse(E=>{E.material&&(E.material=E.material.clone(),E.material.color.set("#5fd4ff"))}),js.traverse(E=>E.layers.set(1)),J.layers.enable(1),J.layers.enable(2),Qi.layers.enable(2),J.layers.enable(4),Qi.layers.enable(4),ot.add(js);let Ta=()=>i.clientHeight>i.clientWidth*1.05,ti=new yu(J,lt.domElement);ti.target.copy(et),ti.enableDamping=!0,ti.dampingFactor=.08,ti.minDistance=12,ti.maxDistance=170*V,ti.maxPolarAngle=Math.PI/2-.04,ti.update();let In="over",rn=null,Qs=-1,Mr=1.55,tr=0,Rs=0,xi=Ks,Qo=0,zn=null,os=new X(...s.cage),qu=kt.clone().add(new X(0,1.5,0)),fd=80,Ku=()=>In==="ado"?qu.clone():new X(rn.x,rn.y+Mr,rn.z),Ps=()=>In==="seat"||In==="ado",er=()=>In==="ado"?fd:Ks,tl=()=>Ps()?+(er()/xi).toFixed(2):1,ls=null,gg=()=>{let E=(hn&&!Ta()?i.clientWidth/2:i.clientWidth)*ls.mm;return Sn.clamp(Sn.radToDeg(2*Math.atan(E/2/ls.dist)),3,er())},Zu=()=>{ls&&(ls=null,el=null)},el=null;function Ei(){ls&&Ps()&&(xi=gg());let E=J.aspect||1,z=Ps()?xi:62;J.near=In==="over"?1.5:.2,J.fov=Math.min(80,Sn.radToDeg(2*Math.atan(Math.tan(Sn.degToRad(z)/2)/E))),J.updateProjectionMatrix();let dt=tl();M&&dt!==el&&(el=dt,M(dt,!!ls))}function vg(){return new X(Math.sin(tr)*Math.cos(Rs),Math.sin(Rs),Math.cos(tr)*Math.cos(Rs))}function nl(E){let z=E.clone().sub(J.position);tr=Math.atan2(z.x,z.z),Rs=Math.atan2(z.y,Math.hypot(z.x,z.z))}let xg=E=>Math.atan2(Math.sin(E),Math.cos(E));function il(){let E=xg(tr-Qo),z=Sn.degToRad(150);tr=Qo+Sn.clamp(E,-z,z),Rs=Sn.clamp(Rs,-Sn.degToRad(60),Sn.degToRad(60))}function Is(E=0,z=0,dt=0){let ht=Ku();E&&(ht.y+=E),J.position.copy(ht);let Et=tr+z,St=Rs+dt;J.lookAt(ht.x+Math.sin(Et)*Math.cos(St),ht.y+Math.sin(St),ht.z+Math.cos(Et)*Math.cos(St))}function $u(E,z,dt){let ht=J.position.clone(),Et=J.position.clone().add(J.getWorldDirection(new X).multiplyScalar(20));if(c){J.position.copy(E),J.lookAt(z),dt();return}let St=ht.clone().lerp(E,.5),Ft=new X(St.x*.5,Math.max(ht.y,E.y)+Math.min(30,ht.distanceTo(E)*.35),St.z*.5);zn={t0:performance.now(),dur:1200,fromPos:ht,toPos:E,fromLook:Et,toLook:z,ctrl:Ft,done:dt}}function yg(E){let z=Math.min(1,(E-zn.t0)/zn.dur),dt=z<.5?4*z*z*z:1-Math.pow(-2*z+2,3)/2,ht=zn.fromPos.clone().lerp(zn.ctrl,dt),Et=zn.ctrl.clone().lerp(zn.toPos,dt);if(J.position.copy(ht.lerp(Et,dt)),J.lookAt(zn.fromLook.clone().lerp(zn.toLook,dt)),z>=1){let St=zn.done;zn=null,St()}}function sl(E){sn.visible=E,We.visible=E,A.visible=E}function _g(E={}){ai=null,In="ado",Aa(!1),ti.enabled=!1,Vt.visible=!1,Z&&(Z.visible=!0),Ut&&Ut.mesh&&(Ut.mesh.visible=!0),ki.visible=!!rn,sl(!1),Qo=0,xi=fd;let z=rn?new X(rn.x,rn.y+1,rn.z):new X(0,6,k),dt=()=>{J.position.copy(qu),nl(z),il(),Is(),Ei()};E.fly?$u(qu,z,dt):dt()}let ai=null;function Mg(E,z,dt){let ht=E.map(Ft=>new X(Ft.at[0],Ft.at[1]+z,Ft.at[2])),Et=[0];for(let Ft=1;Ft<ht.length;Ft++)Et.push(Et[Ft-1]+ht[Ft].distanceTo(ht[Ft-1]));let St=Et[Et.length-1];In="walk",Aa(!1),zn=null,ti.enabled=!1,Vt.visible=!1,Z&&(Z.visible=!0),Ut&&Ut.mesh&&(Ut.mesh.visible=!0),ki.visible=!0,sl(!0),xi=Ks,Ei(),ai={P:ht,cum:Et,L:St,t0:performance.now(),speed:Math.max(3,St/14),done:dt,look:null},pd(ai.t0)}function dd(E){let{P:z,cum:dt}=ai,ht=1;for(;ht<z.length-1&&dt[ht]<E;)ht++;let Et=dt[ht]>dt[ht-1]?(E-dt[ht-1])/(dt[ht]-dt[ht-1]):1;return z[ht-1].clone().lerp(z[ht],Sn.clamp(Et,0,1))}function pd(E){let z=ai,dt;if(c){let ce=Math.min(z.P.length-1,Math.floor((E-z.t0)/1200));dt=z.cum[ce]}else dt=Math.min(z.L,(E-z.t0)/1e3*z.speed);let ht=dd(dt),Et=dd(Math.min(z.L,dt+5)).setY(ht.y),St=Sn.clamp(1-(z.L-dt)/6,0,1),Ft=Et.distanceTo(ht)<.3?os.clone():Et.lerp(os,St*St);z.look=z.look?z.look.lerp(Ft,c?1:.12):Ft,J.position.copy(ht),J.lookAt(z.look),dt>=z.L&&(!c||E-z.t0>=1200*z.P.length)&&md()}function md(){let E=ai&&ai.done;ai=null,rl({fly:!1}),E&&E()}function rl(E={}){ai=null,sl(!0),In="seat",Aa(!1),ti.enabled=!1,Vt.visible=!1,Z&&(Z.visible=!0),Ut&&Ut.mesh&&(Ut.mesh.visible=!0),ki.visible=!1,Qo=rn.yaw;let z=Ku(),dt=()=>{J.position.copy(z),nl(os),il(),Is(),Ei()};xi=Ks,E.fly?$u(z,os,dt):dt()}function bg(E={}){ai=null,sl(!0),In="over",Aa(!0),Lt(),Vt.visible=!0,Z&&(Z.visible=!1),Ut&&Ut.mesh&&(Ut.mesh.visible=!1),ki.visible=!!rn,Ei();let z=xt.clone(),dt=et.clone();if(rn){let Et=new X(rn.x,rn.y,rn.z),St=new X(rn.x-os.x,0,rn.z-os.z).normalize();z=Et.clone().add(St.multiplyScalar(22)).add(new X(0,24,0)),dt=Et.clone().lerp(os,.45)}let ht=()=>{J.position.copy(z),ti.target.copy(dt),ti.enabled=!0,ti.update()};E.fly?(ti.enabled=!1,$u(z,dt,ht)):ht()}let gd=new Zt("#ffffff");function vd(E){if(Qs>=0&&G[Qs]){let z=G[Qs];z.mesh.setColorAt(z.localIdx,Rt[Qs]||ut[Qs]),z.mesh.instanceColor.needsUpdate=!0}if(Qs=E,E>=0&&G[E]){let z=G[E];z.mesh.setColorAt(z.localIdx,Bt==="level"?Nm:gd),z.mesh.instanceColor.needsUpdate=!0}}function Aa(E){Bt==="level"&&xd(E||!_t?ut:Ct=Ct||Sg())}function Sg(){let E=new Map;return n.map((z,dt)=>{let ht=_t(z);if(!ht)return ut[dt];let Et=v.has(z.block),St=Et?ht+"|b":ht;return E.has(St)||E.set(St,new Zt(ht).multiplyScalar(Et?.45:1)),E.get(St)})}function xd(E){if(E!==Rt){Rt=E;for(let z=0;z<n.length;z++){let{mesh:dt,localIdx:ht}=G[z];dt.setColorAt(ht,z===Qs?Bt==="level"?Nm:gd:E[z])}for(let z of b)z.instanceColor.needsUpdate=!0}}function wg(E,z){Bt=z?E||"custom":"level",z?xd(z.map((dt,ht)=>dt?new Zt(dt):ut[ht])):Aa(In==="over")}let di=lt.domElement,Gi=new Map,Hi=null,al=0,yd=Ks,Ea=!1;di.addEventListener("pointerdown",E=>{if(ai){md();return}if(Gi.set(E.pointerId,{x:E.clientX,y:E.clientY}),Gi.size===1&&!Ea)Hi={x:E.clientX,y:E.clientY,t:performance.now(),moved:!1};else if(Gi.size>=2){Ea=!0,Hi&&(Hi.moved=!0);let[z,dt]=[...Gi.values()];al=Math.hypot(z.x-dt.x,z.y-dt.y),yd=xi}Ps()&&di.setPointerCapture(E.pointerId)}),di.addEventListener("pointermove",E=>{let z=Gi.get(E.pointerId);if(!z)return;let dt=E.clientX-z.x,ht=E.clientY-z.y;if(z.x=E.clientX,z.y=E.clientY,Hi&&Math.hypot(E.clientX-Hi.x,E.clientY-Hi.y)>6&&(Hi.moved=!0),!Ps()||zn)return;if(Gi.size===2){Ea=!0;let[St,Ft]=[...Gi.values()],ce=Math.hypot(St.x-Ft.x,St.y-Ft.y);al>0&&ce>0&&(Zu(),xi=Sn.clamp(yd*al/ce,Pu,er()),Ei());return}let Et=Sn.degToRad(J.fov)/(hn&&Ta()?di.clientHeight/2:di.clientHeight);tr+=dt*Et,Rs+=ht*Et,il(),Is()});let _d=E=>{Gi.delete(E.pointerId),Gi.size<2&&(al=0),!Ea&&Gi.size===0&&Hi&&!Hi.moved&&performance.now()-Hi.t<500&&E.type==="pointerup"&&Tg(E),Gi.size||(Hi=null,Ea=!1)};di.addEventListener("pointerup",_d),di.addEventListener("pointercancel",_d),di.addEventListener("wheel",E=>{Ps()&&(E.preventDefault(),Zu(),xi=Sn.clamp(xi*Math.exp(E.deltaY*.0015),Pu,er()),Ei())},{passive:!1});let Ju=new _o,Md=new ee;Ju.layers.enable(4);function Tg(E){let z=di.getBoundingClientRect(),dt=(E.clientX-z.left)/z.width,ht=(E.clientY-z.top)/z.height;if(hn)if(Ta()){if(ht>.5)return;ht*=2}else{if(dt>.5)return;dt*=2}Md.set(dt*2-1,-ht*2+1),Ju.setFromCamera(Md,J);let Et=Ju.intersectObjects(b,!1)[0],St=Et&&Et.instanceId!=null?Et.object.userData.globalIndices[Et.instanceId]:-1;St>=0&&w&&w(n[St])}function Ag(){let E=i.clientWidth,z=i.clientHeight;return Ta()?{a:[0,z/2,E,z/2],b:[0,0,E,z/2]}:{a:[0,0,E/2,z],b:[E/2,0,E/2,z]}}function Eg(){let{a:E,b:z}=Ag();lt.setScissorTest(!0),J.aspect=E[2]/E[3],Ei(),lt.setViewport(...E),lt.setScissor(...E),lt.render(ot,J),Qi.aspect=z[2]/z[3],Qi.fov=Math.min(80,Sn.radToDeg(2*Math.atan(Math.tan(Sn.degToRad(Ks)/2)/Qi.aspect))),Qi.updateProjectionMatrix(),lt.setViewport(...z),lt.setScissor(...z),lt.render(ot,Qi),lt.setScissorTest(!1),lt.setViewport(0,0,i.clientWidth,i.clientHeight)}function ol(){hn&&(Qi.position.set(hn.seat.x,hn.seat.y+Mr,hn.seat.z),Qi.lookAt(os))}function nr(){let E=i.clientWidth,z=i.clientHeight;!E||!z||(lt.setSize(E,z,!1),J.aspect=E/z,Ei())}let bd=new ResizeObserver(nr);bd.observe(i),nr();let ju=!1,ll=!1,cl=!1,ul=!0,Vi=0,Qu=0,th=0,hl=0,fl=90,Ca=performance.now(),Sd=new IntersectionObserver(E=>{ul=E[0].isIntersecting,ul&&!Vi&&Ra()});Sd.observe(i);function Ra(){if(Vi=0,!ju||ll||cl||!ul||document.hidden)return;let E=performance.now(),z=E-Ca;if(Ca=E,og(E,Math.min(.1,Math.max(0,z)/1e3)),zn)yg(E);else if(ai)pd(E);else if(In==="over")ti.update();else if(In==="seat"&&rn&&vi&&!c&&Js){let dt=E/1e3,ht=Js.hit||0,Et=Js.raise||0,St=Math.sin(dt*1.15)*.0022+Math.sin(dt*2.7)*9e-4,Ft=Math.sin(dt*1.75)*.014+ht*.012+(Js.jump||0)*Math.abs(Math.sin(Js.swing*Math.PI))*.045,ce=as>.01?as*as:0,Te=St+(ce?Math.sin(dt*48)*.009*ce:0),Ne=Math.cos(dt*.92)*.0016+ht*.0018*(.5+Et*.5)+(ce?Math.cos(dt*54)*.008*ce:0);Is(Ft,Te,Ne),ya=!0}else ya&&In==="seat"&&rn&&!zn&&!ai&&(ya=!1,Is());if(vt.render(J,i.clientHeight*at,Math.min(100,Math.max(0,z)),E),hn){let dt=Ma==="video"&&q;dt&&(q.mesh.material=q.art),Qn&&(Qn.style.visibility="hidden"),$.uHdr.value=0,Eg(),dt&&(q.mesh.material=_a)}else{Qn&&(Qn.style.visibility=""),As&&hg();let dt=1-vn,ht=$s.supported&&Fn>0&&dt>=.04;$.uHdr.value=ht?1:0,ht?$s.render(ot,J,{tier:Fn,showK:dt,energy:hi.state.energy,thermal:hi.state.blinderThermal,strobe:hi.state.strobe}):lt.render(ot,J)}if(fl>0)fl--;else if(z>0&&z<=250&&(th+=Math.min(100,z),++Qu===60)){let dt=th/Qu;dt>28?(hl=0,at>1.25?(at=Math.max(1,at-.25),lt.setPixelRatio(at),nr()):dt>34&&Fn>1?(Fn=1,rs.setTier(Fn),Ts.setTier(Fn)):dt>48&&Fn>0&&(Fn=0,rs.setTier(Fn),Ts.setTier(Fn))):dt<24&&(Fn<ku||at<rt)?++hl>=2&&(hl=0,Fn<ku?(Fn++,rs.setTier(Fn),Ts.setTier(Fn)):at<rt&&(at=Math.min(rt,at+.25),lt.setPixelRatio(at),nr())):hl=0,Qu=0,th=0}Vi=requestAnimationFrame(Ra)}let wd=()=>{!document.hidden&&!cl&&!Vi&&(Ca=performance.now(),Ra())};document.addEventListener("visibilitychange",wd);let Td=E=>{E.preventDefault(),cl=!0,Vi&&(cancelAnimationFrame(Vi),Vi=0),S&&S(E)},Ad=E=>{cl=!1,Ca=performance.now(),nr(),T&&T(E),ju&&!ll&&ul&&!document.hidden&&!Vi&&Ra()};if(di.addEventListener("webglcontextlost",Td,!1),di.addEventListener("webglcontextrestored",Ad,!1),g&&(hn={seat:g},js.visible=!0,js.position.set(g.x,g.y,g.z)),h){rn=h,Mr=y,$.uStand.value=x?1:0;let E=Q.has(h)?Q.get(h):n.indexOf(h);vd(E),jo(h,hn&&hn.seat),vt.setSeat(h),ki.position.set(h.x,h.y,h.z),hn&&ol(),rl({fly:!1})}else Mr=y,$.uStand.value=x?1:0,jo(null,hn&&hn.seat),hn&&ol(),Lt(),Vt.visible=!0,Z&&(Z.visible=!1),Ut&&Ut.mesh&&(Ut.mesh.visible=!1);function Cg(){return lt.getContext().isContextLost()||lt.info.programs.every(E=>E.isReady())}lt.compile(ot,J);let Rg=performance.now();return{ready:new Promise((E,z)=>{(function dt(){if(ll){E(!1);return}if(!Cg()&&performance.now()-Rg<15e3){setTimeout(dt,10);return}try{ju=!0,Ca=performance.now(),Vi||Ra(),E(!0)}catch(ht){z(ht)}})()}),setSeat(E,z,dt={}){rn=E,Mr=z,$.uStand.value=dt.stand??z>1.3?1:0,vd(Q.has(E)?Q.get(E):n.indexOf(E)),jo(E,hn&&hn.seat),vt.setSeat(E),ki.position.set(E.x,E.y,E.z),rl({fly:!!dt.fly})},setEye(E,z=E>1.3){if(Mr=E,ol(),$.uStand.value=z?1:0,In==="seat"&&rn&&!zn){let dt=vg();J.position.copy(Ku()),nl(J.position.clone().add(dt)),Is()}},setMode(E,z={}){E==="seat"&&rn?rl(z):E==="over"?bg(z):E==="ado"&&_g(z)},getState(){return{mode:In,flying:!!zn||!!ai,crowd:zi.instanceCount,compare:hn&&`${hn.seat.block}-${hn.seat.row}-${hn.seat.num}`,split:hn?Ta()?"v":"h":null,cam2:hn?Qi.position.toArray().map(E=>+E.toFixed(2)):null,seat:rn&&`${rn.block}-${rn.row}-${rn.num}`,camera:J.position.toArray().map(E=>+E.toFixed(2)),fov:+J.fov.toFixed(1),pixelRatio:at,show:vi,house:+vn.toFixed(2),fire:$.uFireK.value>0,screen:Ma,heat:Bt,venueFx:vr.state(),immersion:rs.state(),lighting:{cue:hi.state.cue,preset:hi.state.preset,thermal:+hi.state.blinderThermal.toFixed(2),laser:+hi.state.laserGain.toFixed(2),energy:+hi.state.energy.toFixed(2),blackout:hi.state.blackout,bloom:$s.supported&&Fn>0&&1-vn>=.04,...Ts.state()},draw:lt.info.render.calls,perf:{tier:Fn,pixelRatio:at},videoColor:Xe.active,led:vt.state(),sides:vt.state().side.map(()=>+vt.level().toFixed(2)),dir:J.getWorldDirection(new X).toArray().map(E=>+E.toFixed(2))}},setShow(E,z){E&&!vi&&(zu=performance.now(),Cs=-1,Yu(0),fl=Math.max(fl,45)),vi=!!E,jf=E?0:1,z!==void 0&&(Bu=z)},setCompare(E){hn=E?{seat:E}:null,js.visible=!!E,E&&(js.position.set(E.x,E.y,E.z),ol()),jo(rn,E),E||nr()},snapshot(E=1200){let z=Ma==="video"&&q;z&&(q.mesh.material=q.art),hn&&(J.aspect=i.clientWidth/i.clientHeight,Ei());let dt=1-vn;$s.supported&&Fn>0&&dt>=.04?($.uHdr.value=1,$s.render(ot,J,{tier:Fn,showK:dt,energy:hi.state.energy,thermal:hi.state.blinderThermal,strobe:hi.state.strobe})):($.uHdr.value=0,lt.render(ot,J));let ht=lt.domElement,Et=Math.min(1,E/ht.width),St=document.createElement("canvas");St.width=Math.round(ht.width*Et),St.height=Math.round(ht.height*Et);let Ft=St.getContext("2d");return Ft.fillStyle="#020308",Ft.fillRect(0,0,St.width,St.height),Ft.drawImage(ht,0,0,St.width,St.height),z&&(q.mesh.material=_a),St},zoom(E){return Zu(),Ps()?(xi=Sn.clamp(er()/Math.max(1,E),Pu,er()),Ei(),tl()):1},zoomMax:()=>+(Ks/Pu).toFixed(2),lifeSize(E){return ls=E&&E.mm>0&&E.dist>0?{mm:E.mm,dist:E.dist}:null,!ls&&Ps()&&(xi=er()),el=null,Ei(),tl()},isLife:()=>!!ls,getZoom:tl,walk(E,z,dt){rn&&E&&E.length>1&&Mg(E,z,dt)},look(E){In!=="seat"||!rn||zn||(nl(E==="screen"&&s.screen?new X(...s.screen):os),il(),xi=Ks,Is(),Ei())},setPen:Qf,setVideoColor:ag,setHeat:wg,setRoam:E=>vr.setRoam(E),setLedChart:E=>vt.setChartMode(E),setScreen:ug,setScreenText:fg,setSideText:E=>vt.setLine(E),setSideSong:E=>vt.setSong(E),setSideInfo:E=>vt.setInfo(E),fire(){Jo=Ou>0?Ou:performance.now()/1e3,xr=.02,as=1,vr.triggerWater(),rs.launchConfetti()},pump:()=>rs.pump(),confetti:()=>rs.launchConfetti(),resize:nr,dispose(){ll=!0,cancelAnimationFrame(Vi),Vi=0,document.removeEventListener("visibilitychange",wd),di.removeEventListener("webglcontextlost",Td),di.removeEventListener("webglcontextrestored",Ad),bd.disconnect(),Sd.disconnect(),ti.dispose(),vt.dispose(),$s.dispose();let E=new Set,z=new Set,dt=new Set,ht=St=>{St&&St instanceof Kn&&!dt.has(St)&&(dt.add(St),St.dispose())},Et=St=>{if(!(!St||z.has(St))){z.add(St);for(let Ft of["map","alphaMap","matcap","emissiveMap","normalMap","roughnessMap","metalnessMap","aoMap","envMap"])ht(St[Ft]);if(St.uniforms)for(let Ft of Object.values(St.uniforms))Ft&&Ft.value&&ht(Ft.value);St.dispose()}};ot.traverse(St=>{St.geometry&&!E.has(St.geometry)&&(E.add(St.geometry),St.geometry.dispose()),Array.isArray(St.material)?St.material.forEach(Et):Et(St.material)}),Et(_a),q&&Et(q.art),Es&&Et(Es.material),ht(yt),ht(Ji),ht(O),ht($e),ht(tn),lt.dispose(),di.remove(),Qn&&Qn.remove()}}}function $i(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Jb(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),a=Math.ceil(n/r),[o,l]=$i(r*s,a*s),c=s/2,u=s*(56/128),m=s*(104/128),f=new Float32Array(n*3),p=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let M=0;M<n;M++){let[S,T]=e[M],d=M%r,v=Math.floor(M/r),_=d*s+c,D=v*s+c,C=t&&t[S]||S;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(_,D,u,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let U=Math.round(s*(C.length>1?50:64)/128);l.font=`700 ${U}px system-ui, sans-serif`;let I=l.measureText(C).width;I>m&&(U=Math.floor(U*m/I),l.font=`700 ${U}px system-ui, sans-serif`),l.fillText(C,_,D+s*(4/128)),f[M*3]=T.x/T.n,f[M*3+1]=T.y+(T.floor?3:5),f[M*3+2]=T.z/T.n,p[M*3]=d,p[M*3+1]=v,p[M*3+2]=T.floor?2.6:4}let h=new mn(o),y=new Le(1,1),x=new Ni;x.index=y.index,x.setAttribute("position",y.getAttribute("position")),x.setAttribute("uv",y.getAttribute("uv")),x.setAttribute("aPos",new Ke(f,3)),x.setAttribute("aCell",new Ke(p,3)),x.instanceCount=n;let g=new Ae({uniforms:{uMap:{value:h},uGrid:{value:[r,a]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),w=new he(x,g);return w.frustumCulled=!1,w.renderOrder=10,w}function jb(i,t=null){let n=Math.round(1024/i),[s,r]=$i(1024,n),a=r.createLinearGradient(0,0,0,n);a.addColorStop(0,"#04060c"),a.addColorStop(1,"#0b1830"),r.fillStyle=a,r.fillRect(0,0,1024,n);let o=32,l=qb.map(h=>{let[y,x]=$i(o,o),g=x.createRadialGradient(o/2,o/2,0,o/2,o/2,o/2);return g.addColorStop(0,h),g.addColorStop(1,"transparent"),x.fillStyle=g,x.fillRect(0,0,o,o),y}),c=7,u=()=>(c=c*16807%2147483647)/2147483647;r.globalCompositeOperation="lighter";for(let h=0;h<200;h++){let y=u()*1024,x=n*(.45+u()*.6),g=4+u()*u()*26,w=l[Math.floor(u()*l.length)];r.globalAlpha=.35+u()*.5,r.drawImage(w,y-g,x-g,g*2,g*2)}r.globalAlpha=1;let m=r.createLinearGradient(0,n*.3,0,n*.5);m.addColorStop(0,"transparent"),m.addColorStop(.5,t?"rgba(244,114,182,.55)":"rgba(2,180,245,.55)"),m.addColorStop(1,"transparent"),r.fillStyle=m,r.fillRect(0,n*.3,1024,n*.2),r.globalCompositeOperation="source-over",r.fillStyle="#f8fafc",r.textAlign="center",r.textBaseline="middle",r.font=`800 ${Math.round(n*.14)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36);let f='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.06)}px ${f}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.48),r.font=`500 ${Math.round(n*.036)}px ${f}`,r.fillStyle="rgba(248,250,252,.72)",r.fillText(t.sub,1024/2,n*.56),r.strokeStyle="rgba(251,207,232,.55)",r.lineWidth=Math.max(3,n*.008);let h=n*.06,y=n*.12;for(let[x,g,w,M]of[[h,h,1,1],[1024-h,h,-1,1],[h,n-h,1,-1],[1024-h,n-h,-1,-1]])r.beginPath(),r.moveTo(x,g+M*y),r.lineTo(x,g),r.lineTo(x+w*y,g),r.stroke()}else r.font=`600 ${Math.round(n*.05)}px system-ui, sans-serif`,r.fillStyle="rgba(248,250,252,.8)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.47);let p=new mn(s);return p.colorSpace=Je,p.anisotropy=4,p}function Qb(i){let e=Math.round(1024/i),[n,s]=$i(1024,e),r=new mn(n);r.colorSpace=Je,r.anisotropy=4;let a=new je({map:r,toneMapped:!1,fog:!1});function o({line:l="",cue:c="",pen:u=[]}={}){let m=u&&u.length?u:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),m.slice(0,4).forEach((p,h,y)=>{let x=1024*(h+.5)/y.length,g=s.createRadialGradient(x,e*1.05,0,x,e*1.05,e*.9);g.addColorStop(0,p),g.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=g,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=m[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let f=Math.round(e*.11);for(s.font=`700 ${f}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;f>24&&s.measureText(l).width>1024*.9;)f-=4,s.font=`700 ${f}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:a,draw:o}}function tS(){let[i,t]=$i(256,432);lS(t,128,20,400,"#020308");let e=new mn(i);return e.colorSpace=Je,e}function eS(){let[i,t]=$i(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new mn(i);return n.colorSpace=Je,n}function nS(){let i=[],t=[],e=(a,o,l,c,u,m)=>{i.push(...a,...o,...l,...a,...l,...c);for(let f of[u,u,m,u,m,m])t.push(f,f,f)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new dn;return r.setAttribute("position",new Ve(i,3)),r.setAttribute("color",new Ve(t,3)),r.computeVertexNormals(),r}function iS(){let[t,e]=$i(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let a=0;a<128;a+=2){let o=Math.sin(a*12.9898)*43758.5453;e.fillStyle=o-Math.floor(o)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,a,128,1)}let r=new mn(t);return r.colorSpace=Je,r}function sS(i){let[t,e]=$i(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new mn(t);return n.wrapS=Pi,n.wrapT=Pi,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function rS(){let[i,t]=$i(256,256);t.fillStyle="#b2bdd4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle=n/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",t.fillRect(0,n,256,32);t.strokeStyle="rgba(6,8,16,.45)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new mn(i);return e.wrapS=e.wrapT=Pi,e.colorSpace=Je,e.anisotropy=4,e}function aS(){let[i,t]=$i(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new mn(i);return e.wrapS=e.wrapT=Pi,e.colorSpace=Je,e}function oS(i){let[t,e]=$i(160,180),n=e.createRadialGradient(80,110,8,80,110,74);if(n.addColorStop(0,"rgba(110,180,255,.28)"),n.addColorStop(1,"rgba(110,180,255,0)"),e.fillStyle=n,e.fillRect(0,0,160,180),e.fillStyle="#060912",e.strokeStyle="#060912",e.lineCap="round",i==="drums")e.beginPath(),e.arc(80,140,26,0,Math.PI*2),e.fill(),e.fillRect(42,118,22,44),e.fillRect(96,118,22,44),e.lineWidth=5,e.beginPath(),e.moveTo(32,92),e.lineTo(54,96),e.moveTo(106,94),e.lineTo(128,90),e.stroke(),e.beginPath(),e.arc(80,78,11,0,Math.PI*2),e.fill(),e.fillRect(66,92,28,30);else if(i==="keys")e.beginPath(),e.arc(80,56,11,0,Math.PI*2),e.fill(),e.fillRect(66,70,28,52),e.fillRect(36,106,88,12),e.lineWidth=6,e.beginPath(),e.moveTo(46,118),e.lineTo(66,168),e.moveTo(114,118),e.lineTo(94,168),e.stroke();else{e.beginPath(),e.arc(80,48,11,0,Math.PI*2),e.fill(),e.fillRect(67,62,26,54),e.lineWidth=9,e.beginPath(),e.moveTo(73,116),e.lineTo(66,168),e.moveTo(87,116),e.lineTo(96,168),e.stroke(),e.lineWidth=6;let r=i==="guitar"?1:-1;e.beginPath(),e.moveTo(80-r*18,98),e.lineTo(80+r*34,72),e.stroke()}let s=new mn(t);return s.colorSpace=Je,s}function lS(i,t,e,n,s){let r=n/100;i.fillStyle=s,i.beginPath(),i.ellipse(t,e+9*r,6.5*r,8*r,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(t-7*r,e+8*r),i.quadraticCurveTo(t-10*r,e+26*r,t-8*r,e+30*r),i.lineTo(t+8*r,e+30*r),i.quadraticCurveTo(t+10*r,e+26*r,t+7*r,e+8*r),i.fill(),i.beginPath(),i.moveTo(t-12*r,e+22*r),i.lineTo(t+12*r,e+22*r),i.lineTo(t+9*r,e+52*r),i.lineTo(t+19*r,e+98*r),i.lineTo(t-19*r,e+98*r),i.lineTo(t-9*r,e+52*r),i.closePath(),i.fill(),i.lineWidth=5*r,i.lineCap="round",i.strokeStyle=s,i.beginPath(),i.moveTo(t-11*r,e+24*r),i.lineTo(t-15*r,e+42*r),i.lineTo(t-13*r,e+58*r),i.stroke(),i.beginPath(),i.moveTo(t+11*r,e+24*r),i.lineTo(t+15*r,e+34*r),i.lineTo(t+7*r,e+15*r),i.stroke(),i.lineWidth=3*r,i.beginPath(),i.moveTo(t+7*r,e+15*r),i.lineTo(t+4*r,e+11*r),i.stroke()}export{S3 as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
