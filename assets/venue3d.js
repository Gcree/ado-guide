var Eg=Object.create;var Ed=Object.defineProperty;var Cg=Object.getOwnPropertyDescriptor;var Rg=Object.getOwnPropertyNames;var Pg=Object.getPrototypeOf,Ig=Object.prototype.hasOwnProperty;var Cd=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Lg=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Rg(t))!Ig.call(i,s)&&s!==e&&Ed(i,s,{get:()=>t[s],enumerable:!(n=Cg(t,s))||n.enumerable});return i};var Rd=(i,t,e)=>(e=i!=null?Eg(Pg(i)):{},Lg(t||!i||!i.__esModule?Ed(e,"default",{value:i,enumerable:!0}):e,i));var k0=Cd((z0,_h)=>{(function(i,t){typeof _h=="object"&&_h.exports?_h.exports=t():i.ADO_LIGHTING=t()})(typeof globalThis<"u"?globalThis:z0,function(){"use strict";var i=["truss","mh","up","back","boom","follow","cageCone"],t={standby:{lv:[0,0,0,.1,0,0,.22],preset:"standby",spread:.9,gobo:0,spin:0,speed:.15,color:"primary",laser:0,blind:0},idle:{lv:[.34,.42,.2,.6,.2,.15,.42],preset:"xcross",spread:.85,gobo:.3,spin:.2,speed:.5,color:"whiteAccent",laser:.5,blind:0},intro:{lv:[.12,.3,.08,.75,.06,0,.4],preset:"apex",spread:.7,gobo:.25,spin:.15,speed:.3,color:"primary",laser:.25,blind:0},calm:{lv:[.26,0,0,.5,.04,0,.42],preset:"wave",spread:1.3,gobo:.5,spin:.1,speed:.28,color:"primary",laser:0,blind:0},lyric:{lv:[.4,.06,0,.62,.08,.1,.42],preset:"curtain",spread:.95,gobo:.2,spin:.1,speed:.35,color:"whiteAccent",laser:0,blind:0},build:{lv:[.45,.42,.12,.85,.12,0,.55],preset:"apex",spread:.6,gobo:.2,spin:.4,speed:.6,color:"primary",laser:0,blind:0},chart:{lv:[.4,.68,.5,.55,.4,.15,.4],preset:"chase",spread:.65,gobo:.15,spin:.6,speed:.8,color:"splitLR",laser:.55,blind:0},gap:{lv:[.22,.72,.3,.6,.5,.15,.36],preset:"xcross",spread:.6,gobo:.35,spin:.7,speed:.7,color:"dual",laser:.75,blind:0},sing:{lv:[.72,.68,.46,.8,.45,.4,.52],preset:"fanout",spread:1.05,gobo:.3,spin:.35,speed:.55,color:"whiteAccent",laser:.35,blind:.5},climax:{lv:[1,1,.9,1,.95,.6,.75],preset:"ballyhoo",spread:.85,gobo:.35,spin:1.2,speed:1.25,color:"dual",laser:1,blind:.72},outro:{lv:[.42,.12,.05,.6,.1,.2,.42],preset:"wave",spread:1.35,gobo:.4,spin:.12,speed:.3,color:"whiteAccent",laser:0,blind:.4},balladLift:{lv:[.55,.1,0,.9,.1,.1,.62],preset:"wave",spread:1.35,gobo:.5,spin:.12,speed:.35,color:"whiteAccent",laser:0,blind:0}},e=[{lv:[.58,.72,.42,.88,.48,.25,.56],preset:"xcross",spread:.72,gobo:.36,spin:.45,speed:.62,color:"dual",laser:.72,blind:0},{lv:[.78,.72,.52,.92,.52,.4,.62],preset:"fanout",spread:1,gobo:.32,spin:.35,speed:.55,color:"whiteAccent",laser:.52,blind:.52},{lv:[.46,.38,.68,.95,.34,.2,.6],preset:"curtain",spread:.64,gobo:.45,spin:.28,speed:.42,color:"primary",laser:.4,blind:0},{lv:[.64,.82,.48,.84,.62,.32,.54],preset:"wave",spread:.92,gobo:.52,spin:.62,speed:.68,color:"splitLR",laser:.86,blind:.24}],n={anobando:[{t0:0,cue:"intro",lv:[.68,.56,.48,.94,.22,.12,.58],preset:"apex",spread:.48,gobo:.12,spin:.2,speed:.45,color:"whiteAccent",c1:"#ff1624",c2:"#f0f7ff",laser:.45,laserCol:"#eef6ff",blind:.18},{t0:9.5,cue:"blackout",lv:[0,0,0,.08,0,0,.12],preset:"standby",spread:.4,gobo:0,spin:0,speed:.1,color:"primary",c1:"#c8101c",c2:"#f0f7ff",laser:0,blind:0,blackout:1},{t0:13.8,cue:"lyric",lv:[.22,.62,.46,.72,.14,.16,.42],preset:"razor",spread:.36,gobo:.08,spin:.18,speed:.58,color:"dual",c1:"#ff1624",c2:"#cbe8ff",laser:0,blind:0,sparse:.78},{t0:35.2,cue:"build",lv:[.5,.58,.76,.92,.26,.14,.62],preset:"apex",spread:.46,gobo:.15,spin:.45,speed:.72,color:"dual",c1:"#ff1810",c2:"#ff8c2e",laser:0,blind:.28},{t0:41.5,cue:"blackout",lv:[0,0,0,.06,0,0,.08],preset:"standby",spread:.38,gobo:0,spin:0,speed:.1,color:"primary",c1:"#ff1420",c2:"#f0f7ff",laser:0,blind:0,blackout:1},{t0:43.2,cue:"climax",lv:[.84,.92,.74,.98,.82,.32,.66],preset:"lattice",spread:.42,gobo:.18,spin:.65,speed:.92,color:"whiteAccent",c1:"#ff1224",c2:"#f2f8ff",laser:.96,laserCol:"#dceeff",blind:.36,flash:1,strobe:"bar"},{t0:57.5,cue:"climax",lv:[.92,.96,.82,1,.88,.36,.72],preset:"lattice",spread:.46,gobo:.22,spin:.85,speed:1.05,color:"dual",c1:"#ff1428",c2:"#ff3ca6",laser:1,laserCol:"#e8f2ff",blind:.56,flash:1,strobe:"bar"},{t0:64.8,cue:"gap",lv:[.68,.82,.64,.96,.58,.26,.64],preset:"xcross",spread:.56,gobo:.24,spin:.6,speed:.82,color:"dual",c1:"#ff2414",c2:"#ffbe6b",laser:.62,laserCol:"#ff3b2e",blind:.52},{t0:74.6,cue:"lyric",lv:[.46,.58,.38,.78,.28,.24,.48],preset:"razor",spread:.42,gobo:.14,spin:.28,speed:.62,color:"splitLR",c1:"#ff1428",c2:"#7ec8ff",laser:.18,laserCol:"#b8e2ff",blind:0,sparse:.62},{t0:89.5,cue:"build",lv:[.62,.72,.58,.92,.42,.2,.6],preset:"apex",spread:.44,gobo:.15,spin:.5,speed:.78,color:"whiteAccent",c1:"#ff1630",c2:"#ffffff",laser:.35,laserCol:"#ffffff",blind:.32},{t0:94.1,cue:"climax",lv:[.88,.94,.78,.98,.8,.32,.68],preset:"lattice",spread:.44,gobo:.2,spin:.72,speed:.95,color:"whiteAccent",c1:"#1ee848",c2:"#ecfff2",laser:1,laserCol:"#2eff5c",blind:.24,flash:1,strobe:"bar"},{t0:113.5,cue:"sing",lv:[.76,.8,.58,.92,.54,.3,.62],preset:"fanout",spread:.62,gobo:.25,spin:.42,speed:.68,color:"whiteAccent",c1:"#f59d2a",c2:"#fff0c8",laser:.58,laserCol:"#ffcf66",blind:.48},{t0:118.5,cue:"gap",lv:[.64,.72,.52,.86,.46,.28,.58],preset:"xcross",spread:.52,gobo:.22,spin:.48,speed:.62,color:"whiteAccent",c1:"#18d4e8",c2:"#cff8ff",laser:.52,laserCol:"#48f0ff",blind:.14},{t0:124.2,cue:"gap",lv:[.26,.64,.42,.7,.32,.62,.45],preset:"razor",spread:.38,gobo:.12,spin:.35,speed:.66,color:"dual",c1:"#d81228",c2:"#ff48a0",laser:.28,laserCol:"#ff5cb0",blind:0,sparse:.55},{t0:130.5,cue:"chart",lv:[.72,.86,.66,.94,.64,.56,.62],preset:"fanout",spread:.5,gobo:.2,spin:.68,speed:.88,color:"whiteAccent",c1:"#ff2e84",c2:"#fff2f8",laser:.68,laserCol:"#ff74b8",blind:.34,flash:1},{t0:136.5,cue:"calm",lv:[.46,.34,.22,.96,.16,.2,.66],preset:"curtain",spread:.66,gobo:.18,spin:.12,speed:.3,color:"whiteAccent",c1:"#7d9fe0",c2:"#eef4ff",laser:0,blind:0,flash:1},{t0:150.5,cue:"build",lv:[.14,.2,.16,.82,.06,.12,.52],preset:"apex",spread:.42,gobo:.08,spin:.1,speed:.22,color:"whiteAccent",c1:"#a8c0f0",c2:"#ffffff",laser:0,blind:0},{t0:154.8,cue:"chart",lv:[.48,.68,.52,.94,.38,.22,.58],preset:"razor",spread:.4,gobo:.1,spin:.45,speed:.72,color:"whiteAccent",c1:"#c8dcff",c2:"#ffffff",laser:.32,laserCol:"#e6f2ff",blind:.2,flash:1,strobe:"beat",sparse:.45},{t0:160.2,cue:"build",lv:[.76,.84,.74,.96,.62,.28,.66],preset:"apex",spread:.46,gobo:.18,spin:.65,speed:.9,color:"whiteAccent",c1:"#ff1424",c2:"#ffffff",laser:.58,laserCol:"#ffd8e0",blind:.48,flash:1},{t0:164.7,cue:"climax",lv:[.96,1,.88,1,.94,.44,.76],preset:"lattice",spread:.44,gobo:.22,spin:.95,speed:1.15,color:"dual",c1:"#ff1224",c2:"#ff3098",laser:1,laserCol:"#dceeff",blind:.68,flash:1,strobe:"bar"},{t0:178,cue:"climax",lv:[1,1,.96,1,1,.55,.84],preset:"ballyhoo",spread:.54,gobo:.28,spin:1.25,speed:1.32,color:"whiteAccent",c1:"#ff1c68",c2:"#ffffff",laser:1,laserCol:"#f2f8ff",blind:.92,flash:1,strobe:"half"},{t0:185.5,cue:"blackout",lv:[.1,.14,.12,.22,.08,0,.2],preset:"standby",spread:.4,gobo:0,spin:.1,speed:.2,color:"primary",c1:"#d0101c",c2:"#ff7040",laser:0,blind:0,blackout:1},{t0:187.2,cue:"outro",lv:[.84,.9,.82,.98,.74,.34,.68],preset:"xcross",spread:.48,gobo:.2,spin:.75,speed:.96,color:"dual",c1:"#ff1418",c2:"#ff8c38",laser:.72,laserCol:"#ff3828",blind:.62,flash:1,strobe:"bar"},{t0:206.2,cue:"blackout",lv:[0,0,0,0,0,0,0],preset:"standby",spread:.4,gobo:0,spin:0,speed:0,color:"primary",c1:"#ff1418",c2:"#ffffff",laser:0,blind:0,blackout:1}]};function s(u,p){for(var f=u[0],y=1;y<u.length&&p>=u[y].t0;y++)f=u[y];return f}var r=.06,o=.55,a=.34,l=function(u,p,f){return u<p?p:u>f?f:u},c=function(u,p){return u<=0?1:1-Math.exp(-p/u)};function h(u,p){var f=p&&p.type||"idle";if(f==="standby")return"standby";if(u&&u.ballad)return f==="sing"||f==="climax"||u.climax?"balladLift":"calm";if(u&&u.climax)return"climax";if(f==="lyric"||f==="calm"||f==="gap"||f==="intro"){var y=p.next&&u?p.next.t0-u.t:1/0,x=u&&u.beatP?8*u.beatP:3;if(f!=="calm"&&y>0&&y<=x&&(p.next.type==="sing"||p.next.type==="climax"))return"build";if(f==="lyric"&&u&&u.cue==="listen")return"calm"}return t[f]?f:"idle"}function m(u){var p=!!(u&&u.reduce),f={cue:"standby",preset:"standby",colorMode:"primary",truss:0,mh:0,up:0,back:0,boom:0,follow:0,cageCone:0,pod:0,beamSpread:1,goboDepth:0,goboSpin:0,spinPhase:0,sweep:0,chase:0,sparse:0,blinderThermal:0,strobe:0,laserGain:0,blackout:0,energy:0,c1:null,c2:null,laserCol:null},y=i.map(function(){return 0}),x=0,g=0,w=null,M=-99,S=null,T=null,d=0,v=0,_=null;function N(){for(var P=0;P<y.length;P++)y[P]=0,f[i[P]]=0;f.cue="standby",f.preset="standby",f.colorMode="primary",f.pod=f.blinderThermal=f.strobe=f.laserGain=f.blackout=f.energy=f.chase=f.sparse=0,f.c1=f.c2=f.laserCol=null,w=null,M=-99,S=null,T=null,d=0,v=0,_=null}function C(P,U,G,R){P=P||{},U=U||{type:"idle"},G=G||0,R=l(R||0,0,.1);var B=P.t||0,W=P.playing===!1,j=U.type!=="standby"&&P.songId&&n[P.songId]?n[P.songId]:null,at=j?s(j,B):null,J=at?at.cue:h(P,U),k=!at&&J==="idle"&&typeof U.key=="number"?(U.key%e.length+e.length)%e.length:-1,D=at||(k>=0?e[k]:t[J]);S!=null&&B<S-.05&&(M=-99,w=null,_=null),S=B;var wt=at?P.songId+"@"+at.t0:U.key!=null?U.key:U.type+"@"+(U.t0||0);if(wt!==T&&(T!=null&&!P.ballad&&(at&&at.flash?v=.42:!at&&U.tr==="flash"&&(v=.9)),T=wt,d=0),d+=R,v=Math.max(0,v-R),at)f.blackout=!W&&at.blackout?1:0;else{var vt=U.next&&U.next.tr==="flash"?U.next.t0-B:-1;vt>0&&P.toClimax>0&&(vt=Math.min(vt,P.toClimax)),f.blackout=!W&&!P.ballad&&!P.climax&&vt>0&&vt<=l(P.beatP||.35,.25,.6)?1:0}for(var lt=0,ct=J==="climax"||v>0||at&&at.flash,ot=0;ot<i.length;ot++){var Pt=D.lv[ot];y[ot]+=(Pt-y[ot])*c(Pt>y[ot]?ct?.05:.22:at?.26:.45,R),Math.abs(y[ot]-Pt)<.002&&(y[ot]=Pt),f[i[ot]]=f.blackout?0:y[ot],lt+=f[i[ot]]}f.energy=lt/i.length,f.pod=f.blackout?0:l(f.truss*.55+f.mh*.6,0,1),f.cue=J,f.colorMode=D.color,f.preset=D.preset,f.c1=at&&at.c1?at.c1:null,f.c2=at&&at.c2?at.c2:null,f.laserCol=at&&at.laserCol?at.laserCol:null,f.sparse=at&&at.sparse?at.sparse:0,f.beamSpread+=(D.spread-f.beamSpread)*c(at?.18:.35,R),f.goboDepth+=(D.gobo-f.goboDepth)*c(.4,R),f.goboSpin=p?0:D.spin,p||(g+=R*D.speed*(W?.4:1),x+=R*D.spin),f.sweep=g,f.spinPhase=x,f.chase=!p&&!W&&(f.preset==="chase"||f.preset==="ballyhoo"||f.preset==="razor")?1:0;var Q=!P.ballad&&J!=="calm"&&J!=="standby"&&J!=="blackout",zt=0;Q&&(zt=D.blind,!at&&J==="sing"?zt=l(.5+(P.hit||0)*.13,.45,.65):!at&&J==="climax"?zt=d<1.2||P.down&&!p?1:D.blind:!at&&J==="outro"&&(zt=D.blind*Math.exp(-d/5)),W&&(zt*=.4),zt=Math.max(zt,v>0?at?.72:1:0,l(G*1.2,0,1)),f.blackout&&(zt=0)),f.blinderThermal+=(zt-f.blinderThermal)*c(zt>f.blinderThermal?r:o,R),zt===0&&f.blinderThermal<.004&&(f.blinderThermal=0),f.strobe*=Math.exp(-R/.055),f.strobe<.02&&(f.strobe=0);var ee=P.beatP>0,Ut=null;!p&&!W&&!f.blackout&&Q&&(at&&at.flash&&wt!==_&&B-M>=a&&(f.strobe=1,M=B),ee&&(at&&at.strobe?at.strobe==="half"?Ut=Math.floor(P.swing*2):at.strobe==="beat"?Ut=Math.floor(P.swing):at.strobe==="bar"&&(Ut=Math.floor(P.swing/4)):at||(J==="climax"?Ut=Math.floor(P.swing*2):J==="chart"&&(Ut=P.cue==="jump"?Math.floor(P.swing):Math.floor(P.swing/4))))),_=wt,Ut!==null&&w!==null&&Ut!==w&&B-M>=a&&(f.strobe=1,M=B),w=Ut,(p||!Q||f.blackout)&&(f.strobe=0);var Nt=!Q||f.blackout?0:D.laser;return f.laserGain+=(Nt-f.laserGain)*c(Nt>f.laserGain?.12:.25,R),Nt===0&&(f.laserGain<.01||f.blackout)&&(f.laserGain=0),f}return{step:C,reset:N,state:f}}return{GROUPS:i,CUES:t,SONG_SCRIPTS:n,FLASH_GAP:a,cueName:h,createLighting:m}})});var K0=Cd((q0,Mh)=>{(function(i,t){typeof Mh=="object"&&Mh.exports?Mh.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:q0,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},o=function(T){return{m:"vj",vj:T}},a={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:o(4),box:e},intro:{wall:o(1),strip:e,panel:o(4),riser:o(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:o(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:o(4),panel:o(1),riser:r,box:e},chart:{wall:s,strip:o(4),panel:o(2),riser:s,box:o(3)},climax:{wall:n,strip:o(3),panel:o(3),riser:o(3),box:o(3)},gap:{wall:o(0),strip:o(4),panel:o(2),riser:o(4),box:e},outro:{wall:n,strip:e,panel:o(1),riser:o(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(T,d){return(T%d+d)%d},h=function(T){var d=Math.imul((T|0)^2654435769,2246822507);return d^=d>>>13,d=Math.imul(d,3266489909),(d^d>>>16)>>>0};function m(T){if(!T)return"";if(T.listen)return"listen";var d=T.acts&&T.acts.length?T.acts[0]:"";return d==="clap"&&T.call&&String(T.call).indexOf("\u53CD\u62CD")>=0?"offbeat":d}function u(T,d,v){var _=T.lines[d],N=T.lines[d+1];return _.dur!=null?_.t+_.dur:N?Math.min(N.t,_.t+10):Math.min(v,_.t+6)}function p(T){return T.beat?{P:60/T.beat[0],b0:+T.beat[1]||0,bars:!!T.beat[2]}:null}function f(T){return function(d){if(!T)return d;var v=Math.round((d-T.b0)/T.P),_=T.b0+v*T.P;if(T.bars){var N=Math.round((d-T.b0)/(4*T.P))*4,C=T.b0+N*T.P;Math.abs(C-d)<=.75*T.P&&(_=C)}return Math.max(0,_)}}function y(T,d){var v=p(T),_=[];return d=d||1e9,T.lines.forEach(function(N,C){var P=m(N);if(i[P]){var U=u(T,C,d),G=_.length;if(v&&(P==="clap"||P==="offbeat"||P==="jump"||P==="wave"))for(var R=Math.ceil((N.t-v.b0)/v.P-.3),B=Math.floor((U-.05-v.b0)/v.P),W=R;W<=B&&_.length-G<64;W++)P==="offbeat"&&c(W,2)!==1||P==="wave"&&c(W,2)!==0||_.push({t:v.b0+W*v.P,kind:P,len:0,label:"",line:C,first:_.length===G});_.length===G&&_.push({t:N.t,kind:P,len:Math.max(0,Math.min(U-N.t,6)),label:P==="call"?String(N.call||""):"",line:C,first:!0})}}),_.sort(function(N,C){return N.t-C.t})}function x(T,d){d=d||{};var v=T.lines||[],_=v.length,N=p(T),C=f(N),P=_?u(T,_-1,1/0):0,U=d.dur>0?d.dur:_?P+6:60,G=function(It){return N?It*N.P:It*.5},R=N?Math.min(3,Math.max(1.5,G(4))):2,B=N?Math.max(3,G(8)):3.5,W=N?Math.max(6,G(16)):8,j=[];v.forEach(function(It,Xt){var Zt=m(It),L=u(T,Xt,U);i[Zt]?j.push({t0:Math.max(0,It.t-R),t1:L+.3,type:"chart",pri:3,line:Xt}):j.push({t0:It.t,t1:L,type:Zt==="sing"?"sing":Zt==="listen"||T.ballad?"calm":"lyric",pri:Zt==="sing"?2:1,line:Xt})}),T.climax!=null&&T.climax<U&&j.push({t0:T.climax,t1:Math.min(U,T.climax+Math.max(4,G(8))),type:"climax",pri:4,line:-1});var at=[0,U];j.forEach(function(It){at.push(Math.min(U,Math.max(0,It.t0)),Math.min(U,Math.max(0,It.t1)))}),at.sort(function(It,Xt){return It-Xt});for(var J=_?v[0].t:U,k=[],D=0;D<at.length-1;D++){var wt=at[D],vt=at[D+1];if(!(vt-wt<.001)){var lt=(wt+vt)/2,ct=null;j.forEach(function(It){lt>=It.t0&&lt<It.t1&&(!ct||It.pri>ct.pri||It.pri===ct.pri&&It.t0>ct.t0)&&(ct=It)});var ot=ct?ct.type:lt<J?"intro":lt>=P?"outro":"gap";k.push({t0:wt,t1:vt,type:ot,line:ct?ct.line:-1,starts:ct&&ct.type!=="chart"&&ct.type!=="climax"&&Math.abs(wt-v[ct.line].t)<.001?[wt]:[]})}}var Pt=Math.max(2.5,G(4)),Q=[];k.forEach(function(It){var Xt=Q[Q.length-1];if(Xt&&Xt.type===It.type){Xt.t1=It.t1,Xt.starts=Xt.starts.concat(It.starts);return}Q.push({t0:It.t0,t1:It.t1,type:It.type,line:It.line,starts:It.starts.slice()})});var zt=function(It){return It.type==="chart"||It.type==="climax"};for(D=1;D<Q.length-1;D++)!zt(Q[D])&&Q[D-1].type==="chart"&&Q[D+1].type==="chart"&&Q[D].t1-Q[D].t0<Pt&&(Q[D-1].t1=Q[D+1].t1,Q.splice(D,2),D--);var ee=function(It){return It&&(It.type==="lyric"||It.type==="calm"||It.type==="sing")};for(D=0;D<Q.length;D++){var Ut=Q[D];Ut.type!=="gap"||Ut.t1-Ut.t0>=B||(ee(Q[D-1])?(Q[D-1].t1=Ut.t1,Q.splice(D,1),D--):ee(Q[D+1])&&(Q[D+1].t0=Ut.t0,Q.splice(D,1),D--))}for(D=1;D<Q.length;D++)Q[D].type===Q[D-1].type&&Q[D].type!=="climax"&&(Q[D-1].t1=Q[D].t1,Q[D-1].starts=Q[D-1].starts.concat(Q[D].starts),Q.splice(D,1),D--);for(var Nt=0,Vt=!0;Vt&&Nt<200;Nt++){for(Vt=!1,D=0;D<Q.length;D++){var Ft=Q[D];if(!(zt(Ft)||Ft.t1-Ft.t0>=B||Q.length===1)){var $t=Q[D-1],he=Q[D+1];$t&&!zt($t)?($t.t1=Ft.t1,$t.starts=$t.starts.concat(Ft.starts)):he&&!zt(he)?(he.t0=Ft.t0,he.starts=Ft.starts.concat(he.starts)):$t?$t.t1=Ft.t1:he.t0=Ft.t0,Q.splice(D,1),Vt=!0;break}}for(D=1;D<Q.length;D++)Q[D].type===Q[D-1].type&&Q[D].type!=="climax"&&(Q[D-1].t1=Q[D].t1,Q[D-1].starts=Q[D-1].starts.concat(Q[D].starts),Q.splice(D,1),D--,Vt=!0)}for(D=1;D<Q.length;D++){var fe=C(Q[D].t0);fe>Q[D-1].t0+.2&&fe<Q[D].t1-.2?(Q[D-1].t1=fe,Q[D].t0=fe):Q[D].t0=Q[D-1].t1}var Wt=[];Q.forEach(function(It){if(zt(It)||It.t1-It.t0<=W){Wt.push(oe(It,It.t0,It.t1,0));return}for(var Xt=It.starts.map(C).filter(function(ht){return ht>It.t0+B-.001&&ht<It.t1-B+.001}),Zt=It.t0,L=0;It.t1-Zt>W;){var b=Xt.filter(function(ht){return ht>=Zt+B-.001&&ht<=Zt+W+.001}),z=b.length?b[b.length-1]:C(Zt+W);if(z<=Zt+.5||It.t1-z<B*.75)break;Wt.push(oe(It,Zt,z,L++)),Zt=z}Wt.push(oe(It,Zt,It.t1,L))});function oe(It,Xt,Zt,L){return{t0:Xt,t1:Zt,type:It.type,line:It.line,part:L}}var ne=0,ge="",de=["pan","push","low"],Se=[t.tunnel,t.lasers,t.eq,t.kaleido];Wt.forEach(function(It,Xt){var Zt,L,b="",z=(ne>>1)%2,ht;if(It.type==="chart")Zt=L={m:"chart"};else if(It.type==="climax"){var tt=j.some(function(_t){return _t.type==="chart"&&_t.t0<It.t1&&_t.t1>It.t0});Zt={m:"crowd"},L=tt?{m:"chart"}:{m:"vj",vj:t.burst},b="crane"}else if(It.type==="sing")ht={m:"crowd"},b=It.part%2?"pan":"crane",Zt=z?ht:{m:"lyric"},L=z?{m:"lyric"}:ht,ne++;else if(It.type==="lyric"||It.type==="calm")ht=ne%2?{m:"vj",vj:It.type==="calm"?t.kaleido:Se[(ne>>1)%4]}:{m:"crowd"},Zt=z?ht:{m:"lyric"},L=z?{m:"lyric"}:ht,ne++;else if(It.type==="outro")Zt={m:"crowd"},L={m:"vj",vj:t.eq},b="crane",It.part%2&&(Zt={m:"vj",vj:t.kaleido},L={m:"crowd"},b="pan");else{var Rt=It.type==="intro"?It.part%2?t.tunnel:t.kaleido:It.part%2?t.lasers:t.eq;Zt=It.part%2?{m:"crowd"}:{m:"vj",vj:Rt},L=It.part%2?{m:"vj",vj:Rt}:{m:"crowd"}}(Zt.m==="crowd"||L.m==="crowd")&&!b&&(b=de[h(Xt*31+ne)%3],b===ge&&(b=de[(de.indexOf(b)+1)%3])),b&&(ge=b);var Ot=Wt[Xt-1];It.tr=Ot?It.type==="climax"?"flash":It.type==="chart"?"glitch":Ot.type==="chart"||Ot.type==="climax"?"wipe":It.type==="calm"||T.ballad?"fade":ne%4===3?"wipe":"cut":"cut",It.L=Zt,It.R=L,It.cam=b,It.looks=a[It.type==="lyric"&&(ne>>1)%2?"lyric2":It.type]||a.idle});var Z=[],ye=Math.min(20,U*.15),pe=function(It){var Xt={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[It.type]||0,Zt=(It.t0+It.t1)/2/U;return Xt+(Zt>.3&&Zt<.75?1:0)+Math.min(1,(It.t1-It.t0)/W)*.5},se=Wt.map(function(It,Xt){return{s:It,idx:Xt}}).filter(function(It){var Xt=It.s;return Xt.type!=="climax"&&(Xt.L.m==="crowd"||Xt.R.m==="crowd")&&Xt.t1-Xt.t0>=Math.min(B,4)&&Xt.t0>=ye}).sort(function(It,Xt){return pe(Xt.s)-pe(It.s)||It.s.t0-Xt.s.t0});if(se[0]&&Z.push(se[0].idx),U>150){var Bt=se.filter(function(It){return Math.abs(It.s.t0-se[0].s.t0)>=60})[0];Bt&&Z.push(Bt.idx)}return Z.forEach(function(It){Wt[It].cam="you"}),{dur:U,segs:Wt,you:Z.sort(function(It,Xt){return It-Xt})}}function g(T,d){var v=T.segs,_=0,N=v.length-1;if(!v.length)return-1;if(d<v[0].t0)return 0;for(;_<N;){var C=_+N+1>>1;v[C].t0<=d?_=C:N=C-1}return _}var w=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function M(T){var d=Math.floor(T/8),v=w[c(d,w.length)];return{key:d,t0:d*8,t1:d*8+8,type:"idle",L:v.L,R:v.R,cam:v.cam,tr:v.tr,line:-1,looks:a.idle}}function S(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:o(1),R:o(1),cam:"",tr:"fade",line:-1,looks:a.standby}}return{POP:i,VJ:t,LOOK:a,ROLES:l,lineEnd:u,kindOf:m,notes:y,plan:x,at:g,idle:M,standby:S}})});var Gs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gp=0,zu=1,vp=2;var ba=1,xp=2,ro=3,kn=0,$n=1,Xe=2,vs=0,oo=1,pn=2,ku=3,Gu=4,Hu=5;var Vs=100,yp=101,_p=102,Mp=103,bp=104,Sp=200,Sa=201,wp=202,Tp=203,Vu=204,Wu=205,Ap=206,Ep=207,Cp=208,Xu=209,Rp=210,Pp=211,Ip=212,Lp=213,Dp=214,Vl=0,Wl=1,Xl=2,Vr=3,Yl=4,ql=5,Kl=6,Zl=7,wc=0,Np=1,Up=2,Ni=0,Yu=1,qu=2,Ku=3,wa=4,Zu=5,$u=6,Ju=7;var ju=300,dr=301,ao=302,Tc=303,Ac=304,Ri=1e3,_i=1001,$l=1002,qn=1003,Fp=1004;var Ta=1005;var Pn=1006,Ec=1007;var xs=1008;var ii=1009,Qu=1010,tf=1011,lo=1012,Cc=1013,qi=1014,Ui=1015,wi=1016,Rc=1017,Pc=1018,pr=1020,ef=35902,nf=35899,sf=1021,rf=1022,Ki=1023,ps=1026,ys=1027,Ic=1028,Lc=1029,Ws=1030,Dc=1031;var Nc=1033,Aa=33776,Ea=33777,Ca=33778,Ra=33779,Uc=35840,Fc=35841,Oc=35842,Bc=35843,zc=36196,kc=37492,Gc=37496,Hc=37488,Vc=37489,Pa=37490,Wc=37491,Xc=37808,Yc=37809,qc=37810,Kc=37811,Zc=37812,$c=37813,Jc=37814,jc=37815,Qc=37816,th=37817,eh=37818,nh=37819,ih=37820,sh=37821,rh=36492,oh=36494,ah=36495,lh=36283,ch=36284,Ia=36285,hh=36286;var Yo=2300,Jl=2301,Gl=2302,Au=2303,Eu=2400,Cu=2401,Ru=2402;var Op=3200;var co=0,Bp=1,_s="",$e="srgb",qo="srgb-linear",Ko="linear",rn="srgb";var Hl=7680;var zp=519,kp=512,Gp=513,Hp=514,of=515,Vp=516,Wp=517,af=518,lf=519,cf=35044;var hf="300 es",Ci=2e3,Wr=2001;function Dg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ng(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xp(){let i=Zo("canvas");return i.style.display="block",i}var Pd={},Xr=null;function $o(...i){let t="THREE."+i.shift();Xr?Xr("log",t,...i):console.log(t,...i)}function Yp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=Yp(i);let t="THREE."+i.shift();if(Xr)Xr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Re(...i){i=Yp(i);let t="THREE."+i.shift();if(Xr)Xr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Go(...i){let t=i.join(" ");t in Pd||(Pd[t]=!0,Ee(...i))}function qp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Kp={[Vl]:Vl,[Xl]:Kl,[Yl]:Yl,[Vr]:ql,[Wl]:Wl,[Kl]:Xl,[Zl]:Zl,[ql]:Vr},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Id=1234567,Ho=Math.PI/180,Yr=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[e&63|128]+ei[e>>8&255]+"-"+ei[e>>16&255]+ei[e>>24&255]+ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]).toLowerCase()}function ze(i,t,e){return Math.max(t,Math.min(e,i))}function uf(i,t){return(i%t+t)%t}function Ug(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fg(i,t,e){return i!==t?(e-i)/(t-i):0}function Vo(i,t,e){return(1-e)*i+e*t}function Og(i,t,e,n){return Vo(i,t,1-Math.exp(-e*n))}function Bg(i,t=1){return t-Math.abs(uf(i,t*2)-t)}function zg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function kg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hg(i,t){return i+Math.random()*(t-i)}function Vg(i){return i*(.5-Math.random())}function Wg(i){i!==void 0&&(Id=i);let t=Id+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xg(i){return i*Ho}function Yg(i){return i*Yr}function qg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ff(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),m=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),f=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*m,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*m,a*c);break;case"ZXZ":i.set(l*m,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*f,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*f,a*c);break;case"ZYZ":i.set(l*f,l*p,a*h,a*c);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function df(i,t){if(t.constructor===Float32Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pf(i,t){if(t.constructor===Float32Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var bn={DEG2RAD:Ho,RAD2DEG:Yr,generateUUID:Ms,clamp:ze,euclideanModulo:uf,mapLinear:Ug,inverseLerp:Fg,lerp:Vo,damp:Og,pingpong:Bg,smoothstep:zg,smootherstep:kg,randInt:Gg,randFloat:Hg,randFloatSpread:Vg,seededRandom:Wg,degToRad:Xg,radToDeg:Yg,isPowerOfTwo:qg,ceilPowerOfTwo:Kg,floorPowerOfTwo:ff,setQuaternionFromProperEuler:Zg,normalize:pf,denormalize:df},_f=class _f{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_f.prototype.isVector2=!0;var Jt=_f,Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],u=r[o+0],p=r[o+1],f=r[o+2],y=r[o+3];if(m!==y||l!==u||c!==p||h!==f){let x=l*u+c*p+h*f+m*y;x<0&&(u=-u,p=-p,f=-f,y=-y,x=-x);let g=1-a;if(x<.9995){let w=Math.acos(x),M=Math.sin(w);g=Math.sin(g*w)/M,a=Math.sin(a*w)/M,l=l*g+u*a,c=c*g+p*a,h=h*g+f*a,m=m*g+y*a}else{l=l*g+u*a,c=c*g+p*a,h=h*g+f*a,m=m*g+y*a;let w=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=w,c*=w,h*=w,m*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[o],u=r[o+1],p=r[o+2],f=r[o+3];return t[e]=a*f+h*m+l*p-c*u,t[e+1]=l*f+h*u+c*m-a*p,t[e+2]=c*f+h*p+a*u-l*m,t[e+3]=h*f-a*m-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),m=a(r/2),u=l(n/2),p=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=u*h*m+c*p*f,this._y=c*p*m-u*h*f,this._z=c*h*f+u*p*m,this._w=c*h*m-u*p*f;break;case"YXZ":this._x=u*h*m+c*p*f,this._y=c*p*m-u*h*f,this._z=c*h*f-u*p*m,this._w=c*h*m+u*p*f;break;case"ZXY":this._x=u*h*m-c*p*f,this._y=c*p*m+u*h*f,this._z=c*h*f+u*p*m,this._w=c*h*m-u*p*f;break;case"ZYX":this._x=u*h*m-c*p*f,this._y=c*p*m+u*h*f,this._z=c*h*f-u*p*m,this._w=c*h*m+u*p*f;break;case"YZX":this._x=u*h*m+c*p*f,this._y=c*p*m+u*h*f,this._z=c*h*f-u*p*m,this._w=c*h*m-u*p*f;break;case"XZY":this._x=u*h*m-c*p*f,this._y=c*p*m-u*h*f,this._z=c*h*f+u*p*m,this._w=c*h*m+u*p*f;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],m=e[10],u=n+a+m;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>m){let p=2*Math.sqrt(1+n-a-m);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>m){let p=2*Math.sqrt(1+a-n-m);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+m-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mf=class Mf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ld.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ld.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+l*c+o*m-a*h,this.y=n+l*h+a*c-r*m,this.z=s+l*m+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this.z=ze(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this.z=ze(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nu.copy(this).projectOnVector(t),this.sub(nu)}reflect(t){return this.sub(nu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mf.prototype.isVector3=!0;var X=Mf,nu=new X,Ld=new Tn,bf=class bf{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],m=n[7],u=n[2],p=n[5],f=n[8],y=s[0],x=s[3],g=s[6],w=s[1],M=s[4],S=s[7],T=s[2],d=s[5],v=s[8];return r[0]=o*y+a*w+l*T,r[3]=o*x+a*M+l*d,r[6]=o*g+a*S+l*v,r[1]=c*y+h*w+m*T,r[4]=c*x+h*M+m*d,r[7]=c*g+h*S+m*v,r[2]=u*y+p*w+f*T,r[5]=u*x+p*M+f*d,r[8]=u*g+p*S+f*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],m=h*o-a*c,u=a*l-h*r,p=c*r-o*l,f=e*m+n*u+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return t[0]=m*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Go("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(iu.makeScale(t,e)),this}rotate(t){return Go("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(iu.makeRotation(-t)),this}translate(t,e){return Go("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(iu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bf.prototype.isMatrix3=!0;var De=bf,iu=new De,Dd=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nd=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $g(){let i={enabled:!0,workingColorSpace:qo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rn&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rn&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qo]:{primaries:t,whitePoint:n,transfer:Ko,toXYZ:Dd,fromXYZ:Nd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:rn,toXYZ:Dd,fromXYZ:Nd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}var qe=$g();function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,jl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Sr===void 0&&(Sr=Zo("canvas")),Sr.width=t.width,Sr.height=t.height;let s=Sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ds(e[n]/255)*255):e[n]=ds(e[n]);return{data:e,width:t.width,height:t.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jg=0,qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(su(s[o].image)):r.push(su(s[o]))}else r=su(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function su(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var jg=0,ru=new X,Kn=class i extends Yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,s=_i,r=Pn,o=xs,a=Ki,l=ii,c=i.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Ms(),this.name="",this.source=new qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ri:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case $l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ri:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case $l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=ju;Kn.DEFAULT_ANISOTROPY=1;var Sf=class Sf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],u=l[1],p=l[5],f=l[9],y=l[2],x=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-y)<.01&&Math.abs(f-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+y)<.1&&Math.abs(f+x)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,S=(p+1)/2,T=(g+1)/2,d=(h+u)/4,v=(m+y)/4,_=(f+x)/4;return M>S&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=d/n,r=v/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=d/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=_/r),this.set(n,s,r,e),this}let w=Math.sqrt((x-f)*(x-f)+(m-y)*(m-y)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(x-f)/w,this.y=(m-y)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this.z=ze(this.z,t.z,e.z),this.w=ze(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this.z=ze(this.z,t,e),this.w=ze(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sf.prototype.isVector4=!0;var en=Sf,Ql=class extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Ql{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jo=class extends Kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends Kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Sc=class Sc{constructor(t,e,n,s,r,o,a,l,c,h,m,u,p,f,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,m,u,p,f,y,x)}set(t,e,n,s,r,o,a,l,c,h,m,u,p,f,y,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=m,g[14]=u,g[3]=p,g[7]=f,g[11]=y,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),r=1/wr.setFromMatrixColumn(t,1).length(),o=1/wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*m,f=a*h,y=a*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=p+f*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=f+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*m,f=c*h,y=c*m;e[0]=u+y*a,e[4]=f*a-p,e[8]=o*c,e[1]=o*m,e[5]=o*h,e[9]=-a,e[2]=p*a-f,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*m,f=c*h,y=c*m;e[0]=u-y*a,e[4]=-o*m,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*m,f=a*h,y=a*m;e[0]=l*h,e[4]=f*c-p,e[8]=u*c+y,e[1]=l*m,e[5]=y*c+u,e[9]=p*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,f=a*l,y=a*c;e[0]=l*h,e[4]=y-u*m,e[8]=f*m+p,e[1]=m,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*m+f,e[10]=u-y*m}else if(t.order==="XZY"){let u=o*l,p=o*c,f=a*l,y=a*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=u*m+y,e[5]=o*h,e[9]=p*m-f,e[2]=f*m-p,e[6]=a*h,e[10]=y*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qg,t,tv)}lookAt(t,e,n){let s=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Ls.crossVectors(n,vi),Ls.lengthSq()===0&&(Math.abs(n.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Ls.crossVectors(n,vi)),Ls.normalize(),dl.crossVectors(vi,Ls),s[0]=Ls.x,s[4]=dl.x,s[8]=vi.x,s[1]=Ls.y,s[5]=dl.y,s[9]=vi.y,s[2]=Ls.z,s[6]=dl.z,s[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],m=n[5],u=n[9],p=n[13],f=n[2],y=n[6],x=n[10],g=n[14],w=n[3],M=n[7],S=n[11],T=n[15],d=s[0],v=s[4],_=s[8],N=s[12],C=s[1],P=s[5],U=s[9],G=s[13],R=s[2],B=s[6],W=s[10],j=s[14],at=s[3],J=s[7],k=s[11],D=s[15];return r[0]=o*d+a*C+l*R+c*at,r[4]=o*v+a*P+l*B+c*J,r[8]=o*_+a*U+l*W+c*k,r[12]=o*N+a*G+l*j+c*D,r[1]=h*d+m*C+u*R+p*at,r[5]=h*v+m*P+u*B+p*J,r[9]=h*_+m*U+u*W+p*k,r[13]=h*N+m*G+u*j+p*D,r[2]=f*d+y*C+x*R+g*at,r[6]=f*v+y*P+x*B+g*J,r[10]=f*_+y*U+x*W+g*k,r[14]=f*N+y*G+x*j+g*D,r[3]=w*d+M*C+S*R+T*at,r[7]=w*v+M*P+S*B+T*J,r[11]=w*_+M*U+S*W+T*k,r[15]=w*N+M*G+S*j+T*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],m=t[6],u=t[10],p=t[14],f=t[3],y=t[7],x=t[11],g=t[15],w=l*p-c*u,M=a*p-c*m,S=a*u-l*m,T=o*p-c*h,d=o*u-l*h,v=o*m-a*h;return e*(y*w-x*M+g*S)-n*(f*w-x*T+g*d)+s*(f*M-y*T+g*v)-r*(f*S-y*d+x*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],m=t[9],u=t[10],p=t[11],f=t[12],y=t[13],x=t[14],g=t[15],w=e*a-n*o,M=e*l-s*o,S=e*c-r*o,T=n*l-s*a,d=n*c-r*a,v=s*c-r*l,_=h*y-m*f,N=h*x-u*f,C=h*g-p*f,P=m*x-u*y,U=m*g-p*y,G=u*g-p*x,R=w*G-M*U+S*P+T*C-d*N+v*_;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/R;return t[0]=(a*G-l*U+c*P)*B,t[1]=(s*U-n*G-r*P)*B,t[2]=(y*v-x*d+g*T)*B,t[3]=(u*d-m*v-p*T)*B,t[4]=(l*C-o*G-c*N)*B,t[5]=(e*G-s*C+r*N)*B,t[6]=(x*S-f*v-g*M)*B,t[7]=(h*v-u*S+p*M)*B,t[8]=(o*U-a*C+c*_)*B,t[9]=(n*C-e*U-r*_)*B,t[10]=(f*d-y*S+g*w)*B,t[11]=(m*S-h*d-p*w)*B,t[12]=(a*N-o*P-l*_)*B,t[13]=(e*P-n*N+s*_)*B,t[14]=(y*M-f*T-x*w)*B,t[15]=(h*T-m*M+u*w)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,m=a+a,u=r*c,p=r*h,f=r*m,y=o*h,x=o*m,g=a*m,w=l*c,M=l*h,S=l*m,T=n.x,d=n.y,v=n.z;return s[0]=(1-(y+g))*T,s[1]=(p+S)*T,s[2]=(f-M)*T,s[3]=0,s[4]=(p-S)*d,s[5]=(1-(u+g))*d,s[6]=(x+w)*d,s[7]=0,s[8]=(f+M)*v,s[9]=(x-w)*v,s[10]=(1-(u+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=wr.set(s[0],s[1],s[2]).length(),a=wr.set(s[4],s[5],s[6]).length(),l=wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Vi.copy(this);let c=1/o,h=1/a,m=1/l;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=m,Vi.elements[9]*=m,Vi.elements[10]*=m,e.setFromRotationMatrix(Vi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Ci,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),f,y;if(l)f=r/(o-r),y=o*r/(o-r);else if(a===Ci)f=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Wr)f=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ci,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),f,y;if(l)f=1/(o-r),y=o/(o-r);else if(a===Ci)f=-2/(o-r),y=-(o+r)/(o-r);else if(a===Wr)f=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Sc.prototype.isMatrix4=!0;var Pe=Sc,wr=new X,Vi=new Pe,Qg=new X(0,0,0),tv=new X(1,1,1),Ls=new X,dl=new X,vi=new X,Ud=new Pe,Fd=new Tn,Pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],m=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ud.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ud,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ev=0,Od=new X,Tr=new Tn,as=new Pe,pl=new X,Io=new X,nv=new X,iv=new Tn,Bd=new X(1,0,0),zd=new X(0,1,0),kd=new X(0,0,1),Gd={type:"added"},sv={type:"removed"},Ar={type:"childadded",child:null},ou={type:"childremoved",child:null},hn=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Pi,n=new Tn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new De}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(Bd,t)}rotateY(t){return this.rotateOnAxis(zd,t)}rotateZ(t){return this.rotateOnAxis(kd,t)}translateOnAxis(t,e){return Od.copy(t).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bd,t)}translateY(t){return this.translateOnAxis(zd,t)}translateZ(t){return this.translateOnAxis(kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pl.copy(t):pl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Io,pl,this.up):as.lookAt(pl,Io,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(as),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gd),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sv),ou.child=t,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gd),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,t,nv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,iv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),m=o(t.shapes),u=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new X(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},rv={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),g=this._getHandJoint(c,y);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},ml={h:0,s:0,l:0};function au(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qe.workingColorSpace){return this.r=t,this.g=e,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qe.workingColorSpace){if(t=uf(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=au(o,r,t+1/3),this.g=au(o,r,t),this.b=au(o,r,t-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&Ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=Zp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return qe.workingToColorSpace(ni.copy(this),t),Math.round(ze(ni.r*255,0,255))*65536+Math.round(ze(ni.g*255,0,255))*256+Math.round(ze(ni.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qe.workingColorSpace){qe.workingToColorSpace(ni.copy(this),e);let n=ni.r,s=ni.g,r=ni.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=h<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qe.workingColorSpace){return qe.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=$e){qe.workingToColorSpace(ni.copy(this),t);let e=ni.r,n=ni.g,s=ni.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ds),this.setHSL(Ds.h+t,Ds.s+e,Ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ds),t.getHSL(ml);let n=Vo(Ds.h,ml.h,e),s=Vo(Ds.s,ml.s,e),r=Vo(Ds.l,ml.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new qt;qt.NAMES=Zp;var jo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ar=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wi=new X,ls=new X,lu=new X,cs=new X,Er=new X,Cr=new X,Hd=new X,cu=new X,hu=new X,uu=new X,fu=new en,du=new en,pu=new en,fs=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wi.subVectors(t,e),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wi.subVectors(s,e),ls.subVectors(n,e),lu.subVectors(t,e);let o=Wi.dot(Wi),a=Wi.dot(ls),l=Wi.dot(lu),c=ls.dot(ls),h=ls.dot(lu),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let u=1/m,p=(c*l-a*h)*u,f=(o*h-a*l)*u;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(o,cs.y),l.addScaledVector(a,cs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return fu.setScalar(0),du.setScalar(0),pu.setScalar(0),fu.fromBufferAttribute(t,e),du.fromBufferAttribute(t,n),pu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fu,r.x),o.addScaledVector(du,r.y),o.addScaledVector(pu,r.z),o}static isFrontFacing(t,e,n,s){return Wi.subVectors(n,e),ls.subVectors(t,e),Wi.cross(ls).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Wi.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,n),Cr.subVectors(r,n),cu.subVectors(t,n);let l=Er.dot(cu),c=Cr.dot(cu);if(l<=0&&c<=0)return e.copy(n);hu.subVectors(t,s);let h=Er.dot(hu),m=Cr.dot(hu);if(h>=0&&m<=h)return e.copy(s);let u=l*m-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Er,o);uu.subVectors(t,r);let p=Er.dot(uu),f=Cr.dot(uu);if(f>=0&&p<=f)return e.copy(r);let y=p*c-l*f;if(y<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(Cr,a);let x=h*f-p*m;if(x<=0&&m-h>=0&&p-f>=0)return Hd.subVectors(r,s),a=(m-h)/(m-h+(p-f)),e.copy(s).addScaledVector(Hd,a);let g=1/(x+y+u);return o=y*g,a=u*g,e.copy(n).addScaledVector(Er,o).addScaledVector(Cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xi):Xi.fromBufferAttribute(r,o),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gl.copy(n.boundingBox)),gl.applyMatrix4(t.matrixWorld),this.union(gl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lo),vl.subVectors(this.max,Lo),Rr.subVectors(t.a,Lo),Pr.subVectors(t.b,Lo),Ir.subVectors(t.c,Lo),Ns.subVectors(Pr,Rr),Us.subVectors(Ir,Pr),ir.subVectors(Rr,Ir);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-ir.z,ir.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,ir.z,0,-ir.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-ir.y,ir.x,0];return!mu(e,Rr,Pr,Ir,vl)||(e=[1,0,0,0,1,0,0,0,1],!mu(e,Rr,Pr,Ir,vl))?!1:(xl.crossVectors(Ns,Us),e=[xl.x,xl.y,xl.z],mu(e,Rr,Pr,Ir,vl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new X,new X,new X,new X,new X,new X,new X,new X],Xi=new X,gl=new Qi,Rr=new X,Pr=new X,Ir=new X,Ns=new X,Us=new X,ir=new X,Lo=new X,vl=new X,xl=new X,sr=new X;function mu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){sr.fromArray(i,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Nn=new X,yl=new Jt,ov=0,Un=class extends Yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ov++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cf,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=t!==void 0?uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yl.fromBufferAttribute(this,e),yl.applyMatrix3(t),this.setXY(e,yl.x,yl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix3(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):df(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pf(t,this.array)}};var Qo=class extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ta=class extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var We=class extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}},av=new Qi,Do=new X,gu=new X,ms=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):av.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Do.subVectors(t,this.center);let e=Do.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Do,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Do.copy(t.center).add(gu)),this.expandByPoint(Do.copy(t.center).sub(gu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lv=0,Ei=new Pe,vu=new hn,Lr=new X,xi=new Qi,No=new Qi,Yn=new X,un=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dg(t)?ta:Qo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new De().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,n){return Ei.makeTranslation(t,e,n),this.applyMatrix4(Ei),this}scale(t,e,n){return Ei.makeScale(t,e,n),this.applyMatrix4(Ei),this}lookAt(t){return vu.lookAt(t),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(Yn.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Yn),Yn.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Yn)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];No.setFromBufferAttribute(a),this.morphTargetsRelative?(Yn.addVectors(xi.min,No.min),xi.expandByPoint(Yn),Yn.addVectors(xi.max,No.max),xi.expandByPoint(Yn)):(xi.expandByPoint(No.min),xi.expandByPoint(No.max))}xi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yn.fromBufferAttribute(a,c),l&&(Lr.fromBufferAttribute(t,c),Yn.add(Lr)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new X,l[N]=new X;let h=new X,m=new X,u=new X,p=new Jt,f=new Jt,y=new Jt,x=new X,g=new X;function w(N,C,P){c[N]=c[C]=c[P]=1,h.fromBufferAttribute(n,N),m.fromBufferAttribute(n,C),u.fromBufferAttribute(n,P),p.fromBufferAttribute(r,N),f.fromBufferAttribute(r,C),y.fromBufferAttribute(r,P),m.sub(h),u.sub(h),f.sub(p),y.sub(p);let U=1/(f.x*y.y-y.x*f.y);isFinite(U)&&(x.copy(m).multiplyScalar(y.y).addScaledVector(u,-f.y).multiplyScalar(U),g.copy(u).multiplyScalar(f.x).addScaledVector(m,-y.x).multiplyScalar(U),a[N].add(x),a[C].add(x),a[P].add(x),l[N].add(g),l[C].add(g),l[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let N=0,C=M.length;N<C;++N){let P=M[N],U=P.start,G=P.count;for(let R=U,B=U+G;R<B;R+=3)w(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let S=new X,T=new X,d=new X,v=new X;function _(N){d.fromBufferAttribute(s,N),v.copy(d);let C=a[N];S.copy(C),S.sub(d.multiplyScalar(d.dot(C))).normalize(),T.crossVectors(v,C);let U=T.dot(l[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,U)}for(let N=0,C=n.count;N<C;++N)c[N]&&_(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,m=new X;if(t)for(let u=0,p=t.count;u<p;u+=3){let f=t.getX(u+0),y=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,x),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,m=a.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let y=0,x=l.length;y<x;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let g=0;g<h;g++)u[f++]=c[p++]}return new Un(u,h,m)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,m=c.length;h<m;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){let p=c[m];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let u=0,p=m.length;u<p;u++)h.push(m[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ec=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cf,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Vd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ms()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ai=new X,ea=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?uh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyMatrix4(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyNormalMatrix(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.transformDirection(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){$o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):df(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pf(t,this.data.array)}},xu=new X,cv=new X,hv=new De,yi=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xu.subVectors(n,e).cross(cv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(xu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hv.getNormalMatrix(t),s=this.coplanarPoint(xu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},uv=0,Ii=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=oo,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vu,this.blendDst=Wu,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hl,this.stencilZFail=Hl,this.stencilZPass=Hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Mi=class extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dr,Uo=new X,Nr=new X,Ur=new X,Fr=new Jt,Fo=new Jt,$p=new Pe,_l=new X,Oo=new X,Ml=new X,Wd=new Jt,yu=new Jt,Xd=new Jt,Li=class extends hn{constructor(t=new Mi){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ec(e,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new ea(n,3,0,!1)),Dr.setAttribute("uv",new ea(n,2,3,!1))}this.geometry=Dr,this.material=t,this.center=new Jt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),$p.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Ur.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;bl(_l.set(-.5,-.5,0),Ur,o,Nr,s,r),bl(Oo.set(.5,-.5,0),Ur,o,Nr,s,r),bl(Ml.set(.5,.5,0),Ur,o,Nr,s,r),Wd.set(0,0),yu.set(1,0),Xd.set(1,1);let a=t.ray.intersectTriangle(_l,Oo,Ml,!1,Uo);if(a===null&&(bl(Oo.set(-.5,.5,0),Ur,o,Nr,s,r),yu.set(0,1),a=t.ray.intersectTriangle(_l,Ml,Oo,!1,Uo),a===null))return;let l=t.ray.origin.distanceTo(Uo);l<t.near||l>t.far||e.push({distance:l,point:Uo.clone(),uv:fs.getInterpolation(Uo,_l,Oo,Ml,Wd,yu,Xd,new Jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function bl(i,t,e,n,s,r){Fr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fo.x=r*Fr.x-s*Fr.y,Fo.y=s*Fr.x+r*Fr.y):Fo.copy(Fr),i.copy(t),i.x+=Fo.x,i.y+=Fo.y,i.applyMatrix4($p)}var us=new X,_u=new X,Sl=new X,wl=new X,Os=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_u.copy(t).add(e).multiplyScalar(.5),Sl.copy(e).sub(t).normalize(),wl.copy(this.origin).sub(_u);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sl),a=wl.dot(this.direction),l=-wl.dot(Sl),c=wl.lengthSq(),h=Math.abs(1-o*o),m,u,p,f;if(h>0)if(m=o*l-a,u=o*a-l,f=r*h,m>=0)if(u>=-f)if(u<=f){let y=1/h;m*=y,u*=y,p=m*(m+o*u+2*a)+u*(o*m+u+2*l)+c}else u=r,m=Math.max(0,-(o*u+a)),p=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(o*u+a)),p=-m*m+u*(u+2*l)+c;else u<=-f?(m=Math.max(0,-(-o*r+a)),u=m>0?-r:Math.min(Math.max(-r,-l),r),p=-m*m+u*(u+2*l)+c):u<=f?(m=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(m=Math.max(0,-(o*r+a)),u=m>0?r:Math.min(Math.max(-r,-l),r),p=-m*m+u*(u+2*l)+c);else u=o>0?-r:r,m=Math.max(0,-(o*u+a)),p=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(_u).addScaledVector(Sl,u),p}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(a=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,m=t.x-o.x,u=t.y-o.y,p=t.z-o.z,f=e.x-o.x,y=e.y-o.y,x=e.z-o.z,g=n.x-o.x,w=n.y-o.y,M=n.z-o.z,S=Math.abs(l),T=Math.abs(c),d=Math.abs(h),v,_,N,C,P,U,G,R,B,W,j,at;if(S>=T&&S>=d?(N=l,U=m,B=f,at=g,l>=0?(v=c,_=h,C=u,P=p,G=y,R=x,W=w,j=M):(v=h,_=c,C=p,P=u,G=x,R=y,W=M,j=w)):T>=d?(N=c,U=u,B=y,at=w,c>=0?(v=h,_=l,C=p,P=m,G=x,R=f,W=M,j=g):(v=l,_=h,C=m,P=p,G=f,R=x,W=g,j=M)):(N=h,U=p,B=x,at=M,h>=0?(v=l,_=c,C=m,P=u,G=f,R=y,W=g,j=w):(v=c,_=l,C=u,P=m,G=y,R=f,W=w,j=g)),N===0)return null;let J=v/N,k=_/N,D=1/N,wt=C-J*U,vt=P-k*U,lt=G-J*B,ct=R-k*B,ot=W-J*at,Pt=j-k*at,Q=ot*ct-Pt*lt,zt=wt*Pt-vt*ot,ee=lt*vt-ct*wt;if(s){if(Q<0||zt<0||ee<0)return null}else if((Q<0||zt<0||ee<0)&&(Q>0||zt>0||ee>0))return null;let Ut=Q+zt+ee;if(Ut===0)return null;let Nt=D*(Q*U+zt*B+ee*at);return(Ut>0?Nt<0:Nt>0)?null:this.at(Nt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yd=new Pe,rr=new Os,Tl=new ms,qd=new X,Al=new X,El=new X,Cl=new X,Mu=new X,Rl=new X,Kd=new X,Pl=new X,le=class extends hn{constructor(t=new un,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],m=r[l];h!==0&&(Mu.fromBufferAttribute(m,t),o?Rl.addScaledVector(Mu,h):Rl.addScaledVector(Mu.sub(e),h))}e.add(Rl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(Tl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Tl,qd)===null||rr.origin.distanceToSquared(qd)>(t.far-t.near)**2))&&(Yd.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Yd),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,y=u.length;f<y;f++){let x=u[f],g=o[x.materialIndex],w=Math.max(x.start,p.start),M=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let S=w,T=M;S<T;S+=3){let d=a.getX(S),v=a.getX(S+1),_=a.getX(S+2);s=Il(this,g,t,n,c,h,m,d,v,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let x=f,g=y;x<g;x+=3){let w=a.getX(x),M=a.getX(x+1),S=a.getX(x+2);s=Il(this,o,t,n,c,h,m,w,M,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,y=u.length;f<y;f++){let x=u[f],g=o[x.materialIndex],w=Math.max(x.start,p.start),M=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let S=w,T=M;S<T;S+=3){let d=S,v=S+1,_=S+2;s=Il(this,g,t,n,c,h,m,d,v,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let x=f,g=y;x<g;x+=3){let w=x,M=x+1,S=x+2;s=Il(this,o,t,n,c,h,m,w,M,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function fv(i,t,e,n,s,r,o,a){let l;if(t.side===$n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===kn,a),l===null)return null;Pl.copy(a),Pl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pl);return c<e.near||c>e.far?null:{distance:c,point:Pl.clone(),object:i}}function Il(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Al),i.getVertexPosition(l,El),i.getVertexPosition(c,Cl);let h=fv(i,t,e,n,Al,El,Cl,Kd);if(h){let m=new X;fs.getBarycoord(Kd,Al,El,Cl,m),s&&(h.uv=fs.getInterpolatedAttribute(s,a,l,c,m,new Jt)),r&&(h.uv1=fs.getInterpolatedAttribute(r,a,l,c,m,new Jt)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,l,c,m,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new X,materialIndex:0};fs.getNormal(Al,El,Cl,u.normal),h.face=u,h.barycoord=m}return h}var lr=class extends Kn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=qn,h=qn,m,u){super(null,o,a,l,c,h,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ke=class extends Un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Or=new Pe,Zd=new Pe,Ll=[],$d=new Qi,dv=new Pe,Bo=new le,zo=new ms,fn=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ke(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),$d.copy(t.boundingBox).applyMatrix4(Or),this.boundingBox.union($d)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),zo.copy(t.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(n),t.ray.intersectsSphere(zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),Zd.multiplyMatrices(n,Or),Bo.matrixWorld=Zd,Bo.raycast(t,Ll);for(let o=0,a=Ll.length;o<a;o++){let l=Ll[o];l.instanceId=r,l.object=this,e.push(l)}Ll.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ke(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,Ic,Ui));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},or=new ms,pv=new Jt(.5,.5),Dl=new X,ts=class{constructor(t=new yi,e=new yi,n=new yi,s=new yi,r=new yi,o=new yi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ci,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],m=r[5],u=r[6],p=r[7],f=r[8],y=r[9],x=r[10],g=r[11],w=r[12],M=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,g-f,T-w).normalize(),s[1].setComponents(c+o,p+h,g+f,T+w).normalize(),s[2].setComponents(c+a,p+m,g+y,T+M).normalize(),s[3].setComponents(c-a,p-m,g-y,T-M).normalize(),n)s[4].setComponents(l,u,x,S).normalize(),s[5].setComponents(c-l,p-u,g-x,T-S).normalize();else if(s[4].setComponents(c-l,p-u,g-x,T-S).normalize(),e===Ci)s[5].setComponents(c+l,p+u,g+x,T+S).normalize();else if(e===Wr)s[5].setComponents(l,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){or.center.set(0,0,0);let e=pv.distanceTo(t.center);return or.radius=.7071067811865476+e,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dl.x=s.normal.x>0?t.max.x:t.min.x,Dl.y=s.normal.y>0?t.max.y:t.min.y,Dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jd=new Pe,nc=class i{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Jd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(Jd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $r=class extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jd=new Pe,Pu=new Os,Nl=new ms,Ul=new X,cr=class extends hn{constructor(t=new un,e=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,t.ray.intersectsSphere(Nl)===!1)return;jd.copy(s).invert(),Pu.copy(t.ray).applyMatrix4(jd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,m=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let f=u,y=p;f<y;f++){let x=c.getX(f);Ul.fromBufferAttribute(m,x),Qd(Ul,x,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(m.count,o.start+o.count);for(let f=u,y=p;f<y;f++)Ul.fromBufferAttribute(m,f),Qd(Ul,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qd(i,t,e,n,s,r,o){let a=Pu.distanceSqToPoint(i);if(a<e){let l=new X;Pu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var na=class extends Kn{constructor(t=[],e=dr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dn=class extends Kn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends Kn{constructor(t,e,n=qi,s,r,o,a=qn,l=qn,c,h=ps,m=1){if(h!==ps&&h!==ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ia=class extends gs{constructor(t,e=qi,n=dr,s,r,o=qn,a=qn,l,c=ps){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sa=class extends Kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ke=class i extends un{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],m=[],u=0,p=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(m,2));function f(y,x,g,w,M,S,T,d,v,_,N){let C=S/v,P=T/_,U=S/2,G=T/2,R=d/2,B=v+1,W=_+1,j=0,at=0,J=new X;for(let k=0;k<W;k++){let D=k*P-G;for(let wt=0;wt<B;wt++){let vt=wt*C-U;J[y]=vt*w,J[x]=D*M,J[g]=R,c.push(J.x,J.y,J.z),J[y]=0,J[x]=0,J[g]=d>0?1:-1,h.push(J.x,J.y,J.z),m.push(wt/v),m.push(1-k/_),j+=1}}for(let k=0;k<_;k++)for(let D=0;D<v;D++){let wt=u+D+B*k,vt=u+D+B*(k+1),lt=u+(D+1)+B*(k+1),ct=u+(D+1)+B*k;l.push(wt,vt,ct),l.push(vt,lt,ct),at+=6}a.addGroup(p,at,N),p+=at,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ln=class i extends un{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],u=[],p=[],f=0,y=[],x=n/2,g=0;w(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(p,2));function w(){let S=new X,T=new X,d=0,v=(e-t)/n;for(let _=0;_<=r;_++){let N=[],C=_/r,P=C*(e-t)+t;for(let U=0;U<=s;U++){let G=U/s,R=G*l+a,B=Math.sin(R),W=Math.cos(R);T.x=P*B,T.y=-C*n+x,T.z=P*W,m.push(T.x,T.y,T.z),S.set(B,v,W).normalize(),u.push(S.x,S.y,S.z),p.push(G,1-C),N.push(f++)}y.push(N)}for(let _=0;_<s;_++)for(let N=0;N<r;N++){let C=y[N][_],P=y[N+1][_],U=y[N+1][_+1],G=y[N][_+1];(t>0||N!==0)&&(h.push(C,P,G),d+=3),(e>0||N!==r-1)&&(h.push(P,U,G),d+=3)}c.addGroup(g,d,0),g+=d}function M(S){let T=f,d=new Jt,v=new X,_=0,N=S===!0?t:e,C=S===!0?1:-1;for(let U=1;U<=s;U++)m.push(0,x*C,0),u.push(0,C,0),p.push(.5,.5),f++;let P=f;for(let U=0;U<=s;U++){let R=U/s*l+a,B=Math.cos(R),W=Math.sin(R);v.x=N*W,v.y=x*C,v.z=N*B,m.push(v.x,v.y,v.z),u.push(0,C,0),d.x=B*.5+.5,d.y=W*.5*C+.5,p.push(d.x,d.y),f++}for(let U=0;U<s;U++){let G=T+U,R=P+U;S===!0?h.push(R,R+1,G):h.push(R+1,R,G),_+=3}c.addGroup(g,_,S===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class i extends ln{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Jt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],o=[],a=new X,l=new Pe;for(let p=0;p<=t;p++){let f=p/t;s[p]=this.getTangentAt(f,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(ze(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ze(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Jr=class extends bi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Jt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*m+this.aX,c=u*m+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ic=class extends Jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mf(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,m){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+m)+(l-a)/m;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var tp=new X,ep=new X,bu=new mf,Su=new mf,wu=new mf,sc=class extends bi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ep.subVectors(s[0],s[1]).add(s[0]),c=ep);let m=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(tp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=tp),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(m),p),y=Math.pow(m.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),f<1e-4&&(f=y),x<1e-4&&(x=y),bu.initNonuniformCatmullRom(c.x,m.x,u.x,h.x,f,y,x),Su.initNonuniformCatmullRom(c.y,m.y,u.y,h.y,f,y,x),wu.initNonuniformCatmullRom(c.z,m.z,u.z,h.z,f,y,x)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(c.x,m.x,u.x,h.x,this.tension),Su.initCatmullRom(c.y,m.y,u.y,h.y,this.tension),wu.initCatmullRom(c.z,m.z,u.z,h.z,this.tension));return n.set(bu.calc(l),Su.calc(l),wu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function np(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function mv(i,t){let e=1-i;return e*e*t}function gv(i,t){return 2*(1-i)*i*t}function vv(i,t){return i*i*t}function Wo(i,t,e,n){return mv(i,t)+gv(i,e)+vv(i,n)}function xv(i,t){let e=1-i;return e*e*e*t}function yv(i,t){let e=1-i;return 3*e*e*i*t}function _v(i,t){return 3*(1-i)*i*i*t}function Mv(i,t){return i*i*i*t}function Xo(i,t,e,n,s){return xv(i,t)+yv(i,e)+_v(i,n)+Mv(i,s)}var oa=class extends bi{constructor(t=new Jt,e=new Jt,n=new Jt,s=new Jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Jt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xo(t,s.x,r.x,o.x,a.x),Xo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rc=class extends bi{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xo(t,s.x,r.x,o.x,a.x),Xo(t,s.y,r.y,o.y,a.y),Xo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},aa=class extends bi{constructor(t=new Jt,e=new Jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Jt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends bi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends bi{constructor(t=new Jt,e=new Jt,n=new Jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Jt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wo(t,s.x,r.x,o.x),Wo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ac=class extends bi{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wo(t,s.x,r.x,o.x),Wo(t,s.y,r.y,o.y),Wo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Jt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return n.set(np(a,l.x,c.x,h.x,m.x),np(a,l.y,c.y,h.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Jt().fromArray(s))}return this}},ip=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:sc,CubicBezierCurve:oa,CubicBezierCurve3:rc,EllipseCurve:Jr,LineCurve:aa,LineCurve3:oc,QuadraticBezierCurve:la,QuadraticBezierCurve3:ac,SplineCurve:ca}),lc=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ip[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ip[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ha=class extends lc{constructor(t){super(),this.type="Path",this.currentPoint=new Jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new aa(this.currentPoint.clone(),new Jt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new la(this.currentPoint.clone(),new Jt(t,e),new Jt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new oa(this.currentPoint.clone(),new Jt(t,e),new Jt(n,s),new Jt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ca(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Jr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},jr=class extends ha{constructor(t){super(t),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ha().fromJSON(s))}return this}};function bv(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ev(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,m=l;for(let u=e;u<s;u+=e){let p=i[u],f=i[u+1];p<a&&(a=p),f<l&&(l=f),p>h&&(h=p),f>m&&(m=f)}c=Math.max(h-a,m-l),c=c!==0?32767/c:0}return ua(r,o,e,a,l,c,0),o}function Jp(i,t,e,n,s){let r;if(s===Bv(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=sp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=sp(o/n|0,i[o],i[o+1],r);return r&&Qr(r,r.next)&&(da(r),r=r.next),r}function hr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qr(e,e.next)||wn(e.prev,e,e.next)===0)){if(da(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ua(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Lv(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?wv(i,n,s,r):Sv(i)){t.push(l.i,i.i,c.i),da(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Tv(hr(i),t),ua(i,t,e,n,s,r,2)):o===2&&Av(i,t,e,n,s,r):ua(hr(i),t,e,n,s,r,1);break}}}function Sv(i){let t=i.prev,e=i,n=i.next;if(wn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),m=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=u&&f.y>=m&&f.y<=p&&ko(s,a,r,l,o,c,f.x,f.y)&&wn(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function wv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(wn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,m=r.y,u=o.y,p=Math.min(a,l,c),f=Math.min(h,m,u),y=Math.max(a,l,c),x=Math.max(h,m,u),g=Iu(p,f,t,e,n),w=Iu(y,x,t,e,n),M=i.prevZ,S=i.nextZ;for(;M&&M.z>=g&&S&&S.z<=w;){if(M.x>=p&&M.x<=y&&M.y>=f&&M.y<=x&&M!==s&&M!==o&&ko(a,h,l,m,c,u,M.x,M.y)&&wn(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=p&&S.x<=y&&S.y>=f&&S.y<=x&&S!==s&&S!==o&&ko(a,h,l,m,c,u,S.x,S.y)&&wn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=y&&M.y>=f&&M.y<=x&&M!==s&&M!==o&&ko(a,h,l,m,c,u,M.x,M.y)&&wn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=w;){if(S.x>=p&&S.x<=y&&S.y>=f&&S.y<=x&&S!==s&&S!==o&&ko(a,h,l,m,c,u,S.x,S.y)&&wn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Tv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Qr(n,s)&&Qp(n,e,e.next,s)&&fa(n,s)&&fa(s,n)&&(t.push(n.i,e.i,s.i),da(e),da(e.next),e=i=s),e=e.next}while(e!==i);return hr(e)}function Av(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Uv(o,a)){let l=t0(o,a);o=hr(o,o.next),l=hr(l,l.next),ua(o,t,e,n,s,r,0),ua(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ev(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Jp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Nv(c))}s.sort(Cv);for(let r=0;r<s.length;r++)e=Rv(s[r],e);return e}function Cv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Rv(i,t){let e=Pv(i,t);if(!e)return t;let n=t0(e,i);return hr(n,n.next),hr(e,e.next)}function Pv(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Qr(i,e))return e;do{if(Qr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&jp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);fa(e,i)&&(m<h||m===h&&(e.x>o.x||e.x===o.x&&Iv(o,e)))&&(o=e,h=m)}e=e.next}while(e!==a);return o}function Iv(i,t){return wn(i.prev,i,t.prev)<0&&wn(t.next,i,i.next)<0}function Lv(i,t,e,n){let s=i;do s.z===0&&(s.z=Iu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dv(s)}function Dv(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Iu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Nv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ko(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&jp(i,t,e,n,s,r,o,a)}function Uv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Fv(i,t)&&(fa(i,t)&&fa(t,i)&&Ov(i,t)&&(wn(i.prev,i,t.prev)||wn(i,t.prev,t))||Qr(i,t)&&wn(i.prev,i,i.next)>0&&wn(t.prev,t,t.next)>0)}function wn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qr(i,t){return i.x===t.x&&i.y===t.y}function Qp(i,t,e,n){let s=Ol(wn(i,t,e)),r=Ol(wn(i,t,n)),o=Ol(wn(e,n,i)),a=Ol(wn(e,n,t));return!!(s!==r&&o!==a||s===0&&Fl(i,e,t)||r===0&&Fl(i,n,t)||o===0&&Fl(e,i,n)||a===0&&Fl(e,t,n))}function Fl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ol(i){return i>0?1:i<0?-1:0}function Fv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fa(i,t){return wn(i.prev,i,i.next)<0?wn(i,t,i.next)>=0&&wn(i,i.prev,t)>=0:wn(i,t,i.prev)<0||wn(i,i.next,t)<0}function Ov(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function t0(i,t){let e=Lu(i.i,i.x,i.y),n=Lu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function sp(i,t,e,n){let s=Lu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Du=class{static triangulate(t,e,n=2){return bv(t,e,n)}},Hr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];rp(t),op(n,t);let o=t.length;e.forEach(rp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,op(n,e[l]);let a=Du.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function rp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function op(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ne=class i extends un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,m=t/a,u=e/l,p=[],f=[],y=[],x=[];for(let g=0;g<h;g++){let w=g*u-o;for(let M=0;M<c;M++){let S=M*m-r;f.push(S,-w,0),y.push(0,0,1),x.push(M/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<a;w++){let M=w+c*g,S=w+c*(g+1),T=w+1+c*(g+1),d=w+1+c*g;p.push(M,S,d),p.push(S,T,d)}this.setIndex(p),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var pa=class i extends un{constructor(t=new jr([new Jt(0,.5),new Jt(-.5,-.5),new Jt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(o,2));function c(h){let m=s.length/3,u=h.extractPoints(e),p=u.shape,f=u.holes;Hr.isClockWise(p)===!1&&(p=p.reverse());for(let x=0,g=f.length;x<g;x++){let w=f[x];Hr.isClockWise(w)===!0&&(f[x]=w.reverse())}let y=Hr.triangulateShape(p,f);for(let x=0,g=f.length;x<g;x++){let w=f[x];p=p.concat(w)}for(let x=0,g=p.length;x<g;x++){let w=p[x];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let x=0,g=y.length;x<g;x++){let w=y[x],M=w[0]+m,S=w[1]+m,T=w[2]+m;n.push(M,S,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return zv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function zv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ma=class i extends un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],m=new X,u=new X,p=[],f=[],y=[],x=[];for(let g=0;g<=n;g++){let w=[],M=g/n,S=o+M*a,T=t*Math.cos(S),d=Math.sqrt(t*t-T*T),v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let _=0;_<=e;_++){let N=_/e,C=s+N*r;m.x=-d*Math.cos(C),m.y=T,m.z=d*Math.sin(C),f.push(m.x,m.y,m.z),u.copy(m).normalize(),y.push(u.x,u.y,u.z),x.push(N+v,1-M),w.push(c++)}h.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){let M=h[g][w+1],S=h[g][w],T=h[g+1][w],d=h[g+1][w+1];(g!==0||o>0)&&p.push(M,S,d),(g!==n-1||l<Math.PI)&&p.push(S,T,d)}this.setIndex(p),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ap(s))s.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ap(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function si(i){let t={};for(let e=0;e<i.length;e++){let n=mr(i[e]);for(let s in n)t[s]=n[s]}return t}function ap(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}var e0={clone:mr,merge:si},Gv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gv,this.fragmentShader=Hv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=kv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new De().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cc=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},In=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var gn=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=wc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},hc=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uc=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ur=class extends Ii{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new qt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:r=t,a=2*e-n;break;case Ru:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:o=t,l=2*n-e;break;case Ru:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),y=f*f,x=y*f,g=-u*x+2*u*y-u*f,w=(1+u)*x+(-1.5-2*u)*y+(-.5+u)*f+1,M=(-1-p)*x+(1.5+p)*y+.5*f,S=p*x-p*y;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+w*o[c+T]+M*o[l+T]+S*o[m+T];return r}},dc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),m=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*m+o[l+u]*h;return r}},pc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mc=class extends Bs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,m=this.outTangents;if(!h||!m){let f=(n-e)/(s-e),y=1-f;for(let x=0;x!==a;++x)r[x]=o[c+x]*y+o[l+x]*f;return r}let u=a*2,p=t-1;for(let f=0;f!==a;++f){let y=o[c+f],x=o[l+f],g=p*u+f*2,w=m[g],M=m[g+1],S=t*u+f*2,T=h[S],d=h[S+1],v=Wv(n,e,w,T,s);r[f]=n0(v,y,M,d,x)}return r}};function n0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wv(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=n0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Vv(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Bl(t.settings)&&(n.settings={inTangents:Br(t.settings.inTangents,Array),outTangents:Br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new mc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case Gl:e=this.InterpolantFactoryMethodSmooth;break;case Au:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Gl;case this.InterpolantFactoryMethodBezier:return Au}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Bl(this.settings)&&(lp(this.settings.inTangents,t),lp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Bl(this.settings)&&(cp(this.settings.inTangents,t),cp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ng(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let m=a*n,u=m-n,p=m+n;for(let f=0;f!==n;++f){let y=e[m+f];if(y!==e[u+f]||y!==e[p+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[m+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Bl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function cp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Si.prototype.ValueTypeName="";Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=Jl;var zs=class extends Si{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Yo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}};gc.prototype.ValueTypeName="color";var vc=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}};vc.prototype.ValueTypeName="number";var xc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Tn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ga=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Si{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Yo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}};yc.prototype.ValueTypeName="vector";var _c=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=c.length;m<u;m+=2){let p=c[m],f=c[m+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},i0=new _c,Mc=class{constructor(t){this.manager=t!==void 0?t:i0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},va=class extends to{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tu=new Pe,hp=new X,up=new X,xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hp.setFromMatrixPosition(t.matrixWorld),e.position.copy(hp),up.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(up),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Wr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zl=new X,kl=new Tn,ji=new X,ya=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zl,kl,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,kl,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(zl,kl,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,kl,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fs=new X,fp=new Jt,dp=new Jt,zn=class extends ya{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,fp,dp),e.subVectors(dp,fp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nu=class extends xa{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0}},eo=class extends to{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fr=class extends ya{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uu=class extends xa{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Uu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Di=class extends un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var zr=-90,kr=1,io=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn(zr,kr,t,e);s.layers=this.layers,this.add(s);let r=new zn(zr,kr,t,e);r.layers=this.layers,this.add(r);let o=new zn(zr,kr,t,e);o.layers=this.layers,this.add(o);let a=new zn(zr,kr,t,e);a.layers=this.layers,this.add(a);let l=new zn(zr,kr,t,e);l.layers=this.layers,this.add(l);let c=new zn(zr,kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,u,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},bc=class extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vf="\\[\\]\\.:\\/",Xv=new RegExp("["+vf+"]","g"),xf="[^"+vf+"]",Yv="[^"+vf.replace("\\.","")+"]",qv=/((?:WC+[\/:])*)/.source.replace("WC",xf),Kv=/(WCOD+)?/.source.replace("WCOD",Yv),Zv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xf),$v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xf),Jv=new RegExp("^"+qv+Kv+Zv+$v+"$"),jv=["material","materials","bones","map"],Fu=class{constructor(t,e,n){let s=n||yn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},yn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xv,"")}static parseTrackName(t){let e=Jv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yn.Composite=Fu;yn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yn.prototype.GetterByBindingType=[yn.prototype._getValue_direct,yn.prototype._getValue_array,yn.prototype._getValue_arrayElement,yn.prototype._getValue_toArray];yn.prototype.SetterByBindingTypeAndVersioning=[[yn.prototype._setValue_direct,yn.prototype._setValue_direct_setNeedsUpdate,yn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_array,yn.prototype._setValue_array_setNeedsUpdate,yn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_arrayElement,yn.prototype._setValue_arrayElement_setNeedsUpdate,yn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_fromArray,yn.prototype._setValue_fromArray_setNeedsUpdate,yn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cS=new Float32Array(1);var pp=new Pe,_a=class{constructor(t,e,n=0,s=1/0){this.ray=new Os(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pp),this}intersectObject(t,e=!0,n=[]){return Ou(t,this,n,e),n.sort(mp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ou(t[s],this,n,e);return n.sort(mp),n}};function mp(i,t){return i.distance-t.distance}function Ou(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ou(r[o],t,e,!0)}}var so=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ze(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wf=class wf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};wf.prototype.isMatrix2=!0;var Bu=wf;var Ma=class extends Yi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function yf(i,t,e,n){let s=Qv(n);switch(e){case sf:return i*t;case Ic:return i*t/s.components*s.byteLength;case Lc:return i*t/s.components*s.byteLength;case Ws:return i*t*2/s.components*s.byteLength;case Dc:return i*t*2/s.components*s.byteLength;case rf:return i*t*3/s.components*s.byteLength;case Ki:return i*t*4/s.components*s.byteLength;case Nc:return i*t*4/s.components*s.byteLength;case Aa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:case Bc:return Math.max(i,16)*Math.max(t,8)/4;case Uc:case Oc:return Math.max(i,8)*Math.max(t,8)/2;case zc:case kc:case Hc:case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gc:case Pa:case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rh:case oh:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lh:case ch:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ia:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qv(i){switch(i){case ii:case Qu:return{byteLength:1,components:1};case lo:case tf:case wi:return{byteLength:2,components:1};case Rc:case Pc:return{byteLength:2,components:4};case qi:case Cc:case Ui:return{byteLength:4,components:1};case ef:case nf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function T0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ex(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,m=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,l,c){let h=l.array,m=l.updateRanges;if(i.bindBuffer(c,a),m.length===0)i.bufferSubData(c,0,h);else{m.sort((p,f)=>p.start-f.start);let u=0;for(let p=1;p<m.length;p++){let f=m[u],y=m[p];y.start<=f.start+f.count+1?f.count=Math.max(f.count,y.start+y.count-f.start):(++u,m[u]=y)}m.length=u+1;for(let p=0,f=m.length;p<f;p++){let y=m[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ix=`#ifdef USE_ALPHAHASH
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
#endif`,sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lx=`#ifdef USE_AOMAP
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
#endif`,cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hx=`#ifdef USE_BATCHING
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
#endif`,ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mx=`#ifdef USE_IRIDESCENCE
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
#endif`,gx=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tx=`#define PI 3.141592653589793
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
} // validated`,Ax=`vec3 transformedNormal = objectNormal;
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
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hx=`#ifdef USE_GRADIENTMAP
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
}`,Vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jx=`PhysicalMaterial material;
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
#endif`,Qx=`uniform sampler2D dfgLUT;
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
}`,ty=`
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uy=`#if defined( USE_POINTS_UV )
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
#endif`,fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,my=`#if defined( USE_MORPHCOLORS )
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
#endif`,gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`#ifdef USE_MORPHTARGETS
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
#endif`,xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_y=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wy=`#ifdef USE_NORMALMAP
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
#endif`,Ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ey=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ky=`float getShadowMask() {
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
}`,Gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hy=`#ifdef USE_SKINNING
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
#endif`,Vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,Xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n1=`uniform sampler2D t2D;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform float backgroundBlurriness;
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
}`,v1=`#define LAMBERT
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
}`,x1=`#define LAMBERT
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
}`,y1=`#define MATCAP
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
}`,_1=`#define MATCAP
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
}`,M1=`#define NORMAL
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
}`,b1=`#define NORMAL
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
}`,S1=`#define PHONG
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
}`,w1=`#define PHONG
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
}`,T1=`#define STANDARD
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
}`,A1=`#define STANDARD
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
}`,E1=`#define TOON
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
}`,C1=`#define TOON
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
}`,R1=`uniform float size;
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,L1=`uniform vec3 color;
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
}`,D1=`uniform float rotation;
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
}`,N1=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:nx,alphahash_pars_fragment:ix,alphamap_fragment:sx,alphamap_pars_fragment:rx,alphatest_fragment:ox,alphatest_pars_fragment:ax,aomap_fragment:lx,aomap_pars_fragment:cx,batching_pars_vertex:hx,batching_vertex:ux,begin_vertex:fx,beginnormal_vertex:dx,bsdfs:px,iridescence_fragment:mx,bumpmap_pars_fragment:gx,clipping_planes_fragment:vx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:yx,clipping_planes_vertex:_x,color_fragment:Mx,color_pars_fragment:bx,color_pars_vertex:Sx,color_vertex:wx,common:Tx,defaultnormal_vertex:Ax,displacementmap_pars_vertex:Ex,displacementmap_vertex:Cx,emissivemap_fragment:Rx,emissivemap_pars_fragment:Px,colorspace_fragment:Ix,colorspace_pars_fragment:Lx,envmap_fragment:Dx,envmap_common_pars_fragment:Nx,envmap_pars_fragment:Ux,envmap_pars_vertex:Fx,envmap_physical_pars_fragment:qx,envmap_vertex:Ox,fog_vertex:Bx,fog_pars_vertex:zx,fog_fragment:kx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Hx,lightmap_pars_fragment:Vx,lights_lambert_fragment:Wx,lights_lambert_pars_fragment:Xx,lights_pars_begin:Yx,lights_toon_fragment:Kx,lights_toon_pars_fragment:Zx,lights_phong_fragment:$x,lights_phong_pars_fragment:Jx,lights_physical_fragment:jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:ty,lights_fragment_maps:ey,lights_fragment_end:ny,lightprobes_pars_fragment:iy,logdepthbuf_fragment:sy,logdepthbuf_pars_fragment:ry,logdepthbuf_pars_vertex:oy,logdepthbuf_vertex:ay,map_fragment:ly,map_pars_fragment:cy,map_particle_fragment:hy,map_particle_pars_fragment:uy,metalnessmap_fragment:fy,metalnessmap_pars_fragment:dy,morphinstance_vertex:py,morphcolor_vertex:my,morphnormal_vertex:gy,morphtarget_pars_vertex:vy,morphtarget_vertex:xy,normal_fragment_begin:yy,normal_fragment_maps:_y,normal_pars_fragment:My,normal_pars_vertex:by,normal_vertex:Sy,normalmap_pars_fragment:wy,clearcoat_normal_fragment_begin:Ty,clearcoat_normal_fragment_maps:Ay,clearcoat_pars_fragment:Ey,iridescence_pars_fragment:Cy,opaque_fragment:Ry,packing:Py,premultiplied_alpha_fragment:Iy,project_vertex:Ly,dithering_fragment:Dy,dithering_pars_fragment:Ny,roughnessmap_fragment:Uy,roughnessmap_pars_fragment:Fy,shadowmap_pars_fragment:Oy,shadowmap_pars_vertex:By,shadowmap_vertex:zy,shadowmask_pars_fragment:ky,skinbase_vertex:Gy,skinning_pars_vertex:Hy,skinning_vertex:Vy,skinnormal_vertex:Wy,specularmap_fragment:Xy,specularmap_pars_fragment:Yy,tonemapping_fragment:qy,tonemapping_pars_fragment:Ky,transmission_fragment:Zy,transmission_pars_fragment:$y,uv_pars_fragment:Jy,uv_pars_vertex:jy,uv_vertex:Qy,worldpos_vertex:t1,background_vert:e1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:s1,cube_vert:r1,cube_frag:o1,depth_vert:a1,depth_frag:l1,distance_vert:c1,distance_frag:h1,equirect_vert:u1,equirect_frag:f1,linedashed_vert:d1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:v1,meshlambert_frag:x1,meshmatcap_vert:y1,meshmatcap_frag:_1,meshnormal_vert:M1,meshnormal_frag:b1,meshphong_vert:S1,meshphong_frag:w1,meshphysical_vert:T1,meshphysical_frag:A1,meshtoon_vert:E1,meshtoon_frag:C1,points_vert:R1,points_frag:P1,shadow_vert:I1,shadow_frag:L1,sprite_vert:D1,sprite_frag:N1},ue={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},ns={basic:{uniforms:si([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:si([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:si([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:si([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:si([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new qt(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:si([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:si([ue.points,ue.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:si([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:si([ue.common,ue.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:si([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:si([ue.sprite,ue.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:si([ue.common,ue.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:si([ue.lights,ue.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};ns.physical={uniforms:si([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var fh={r:0,b:0,g:0},U1=new Pe,A0=new De;A0.set(-1,0,0,0,1,0,0,0,1);function F1(i,t,e,n,s,r){let o=new qt(0),a=s===!0?0:1,l,c,h=null,m=0,u=null;function p(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let S=w.backgroundBlurriness>0;M=t.get(M,S)}return M}function f(w){let M=!1,S=p(w);S===null?x(o,a):S&&S.isColor&&(x(S,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,M){let S=p(M);S&&S.isCubeTexture?(c===void 0&&(c=new le(new ke(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:mr(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,d,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U1.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(A0),c.material.toneMapped=qe.getTransfer(S.colorSpace)!==rn,(h!==S||m!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,m=S.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new le(new Ne(2,2),new Ae({name:"BackgroundMaterial",uniforms:mr(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=qe.getTransfer(S.colorSpace)!==rn,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||m!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,m=S.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function x(w,M){w.getRGB(fh,gf(i)),e.buffers.color.setClear(fh.r,fh.g,fh.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),a=M,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,x(o,a)},render:f,addToRenderList:y,dispose:g}}function O1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(P,U,G,R,B){let W=!1,j=m(P,R,G,U);r!==j&&(r=j,c(r.object)),W=p(P,R,G,B),W&&f(P,R,G,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(P,U,G,R),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function m(P,U,G,R){let B=R.wireframe===!0,W=n[U.id];W===void 0&&(W={},n[U.id]=W);let j=P.isInstancedMesh===!0?P.id:0,at=W[j];at===void 0&&(at={},W[j]=at);let J=at[G.id];J===void 0&&(J={},at[G.id]=J);let k=J[B];return k===void 0&&(k=u(l()),J[B]=k),k}function u(P){let U=[],G=[],R=[];for(let B=0;B<e;B++)U[B]=0,G[B]=0,R[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:R,object:P,attributes:{},index:null}}function p(P,U,G,R){let B=r.attributes,W=U.attributes,j=0,at=G.getAttributes();for(let J in at)if(at[J].location>=0){let D=B[J],wt=W[J];if(wt===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(wt=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(wt=P.instanceColor)),D===void 0||D.attribute!==wt||wt&&D.data!==wt.data)return!0;j++}return r.attributesNum!==j||r.index!==R}function f(P,U,G,R){let B={},W=U.attributes,j=0,at=G.getAttributes();for(let J in at)if(at[J].location>=0){let D=W[J];D===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(D=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(D=P.instanceColor));let wt={};wt.attribute=D,D&&D.data&&(wt.data=D.data),B[J]=wt,j++}r.attributes=B,r.attributesNum=j,r.index=R}function y(){let P=r.newAttributes;for(let U=0,G=P.length;U<G;U++)P[U]=0}function x(P){g(P,0)}function g(P,U){let G=r.newAttributes,R=r.enabledAttributes,B=r.attributeDivisors;G[P]=1,R[P]===0&&(i.enableVertexAttribArray(P),R[P]=1),B[P]!==U&&(i.vertexAttribDivisor(P,U),B[P]=U)}function w(){let P=r.newAttributes,U=r.enabledAttributes;for(let G=0,R=U.length;G<R;G++)U[G]!==P[G]&&(i.disableVertexAttribArray(G),U[G]=0)}function M(P,U,G,R,B,W,j){j===!0?i.vertexAttribIPointer(P,U,G,B,W):i.vertexAttribPointer(P,U,G,R,B,W)}function S(P,U,G,R){y();let B=R.attributes,W=G.getAttributes(),j=U.defaultAttributeValues;for(let at in W){let J=W[at];if(J.location>=0){let k=B[at];if(k===void 0&&(at==="instanceMatrix"&&P.instanceMatrix&&(k=P.instanceMatrix),at==="instanceColor"&&P.instanceColor&&(k=P.instanceColor)),k!==void 0){let D=k.normalized,wt=k.itemSize,vt=t.get(k);if(vt===void 0)continue;let lt=vt.buffer,ct=vt.type,ot=vt.bytesPerElement,Pt=ct===i.INT||ct===i.UNSIGNED_INT||k.gpuType===Cc;if(k.isInterleavedBufferAttribute){let Q=k.data,zt=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,ee=k.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let Ut=0;Ut<J.locationSize;Ut++)g(J.location+Ut,Q.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ut=0;Ut<J.locationSize;Ut++)x(J.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Ut=0;Ut<J.locationSize;Ut++)M(J.location+Ut,wt/J.locationSize,ct,D,zt*ot,(ee+wt/J.locationSize*Ut)*ot,Pt)}else{if(k.isInstancedBufferAttribute){for(let Q=0;Q<J.locationSize;Q++)g(J.location+Q,k.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Q=0;Q<J.locationSize;Q++)x(J.location+Q);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Q=0;Q<J.locationSize;Q++)M(J.location+Q,wt/J.locationSize,ct,D,wt*ot,wt/J.locationSize*Q*ot,Pt)}}else if(j!==void 0){let D=j[at];if(D!==void 0)switch(D.length){case 2:i.vertexAttrib2fv(J.location,D);break;case 3:i.vertexAttrib3fv(J.location,D);break;case 4:i.vertexAttrib4fv(J.location,D);break;default:i.vertexAttrib1fv(J.location,D)}}}}w()}function T(){N();for(let P in n){let U=n[P];for(let G in U){let R=U[G];for(let B in R){let W=R[B];for(let j in W)h(W[j].object),delete W[j];delete R[B]}}delete n[P]}}function d(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let G in U){let R=U[G];for(let B in R){let W=R[B];for(let j in W)h(W[j].object),delete W[j];delete R[B]}}delete n[P.id]}function v(P){for(let U in n){let G=n[U];for(let R in G){let B=G[R];if(B[P.id]===void 0)continue;let W=B[P.id];for(let j in W)h(W[j].object),delete W[j];delete B[P.id]}}}function _(P){for(let U in n){let G=n[U],R=P.isInstancedMesh===!0?P.id:0,B=G[R];if(B!==void 0){for(let W in B){let j=B[W];for(let at in j)h(j[at].object),delete j[at];delete B[W]}delete G[R],Object.keys(G).length===0&&delete n[U]}}}function N(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:d,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:x,disableUnusedAttributes:w}}function B1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function z1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ki&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let _=v===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ii&&v!==Ui&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),d=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:S,maxSamples:T,samples:d}}function k1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new yi,a=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let p=m.length!==0||u||n!==0||s;return s=u,n=m.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=h(m,u,0)},this.setState=function(m,u,p){let f=m.clippingPlanes,y=m.clipIntersection,x=m.clipShadows,g=i.get(m);if(!s||f===null||f.length===0||r&&!x)r?h(null):c();else{let w=r?0:n,M=w*4,S=g.clippingState||null;l.value=S,S=h(f,u,M,p);for(let T=0;T!==M;++T)S[T]=e[T];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,u,p,f){let y=m!==null?m.length:0,x=null;if(y!==0){if(x=l.value,f!==!0||x===null){let g=p+y*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(x===null||x.length<g)&&(x=new Float32Array(g));for(let M=0,S=p;M!==y;++M,S+=4)o.copy(m[M]).applyMatrix4(w,a),o.normal.toArray(x,S),x[S+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var Na=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:vs});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===xs&&(e.minFilter=Pn),new io(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},s0=256,G1=3,H1=20,E0=256,C0=16,V1=3,W1=new X,X1=new qt,ph=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new io(1,10,null),this._boxMesh=new le(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=W1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(X1));let x=new io(n,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=f,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(s0,ff(t))}_fromTexture(t,e){t.mapping===dr||t.mapping===ao?this._setSize(t.image.length===0?s0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=r0(t,!1,!1),n=Math.log2(t)-G1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=r0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===dr||t.mapping===ao?(this._cubemapMaterial===null&&(this._cubemapMaterial=a0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Y1(),this._integrationMaterial=q1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/C0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-V1)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(E0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=K1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function r0(i,t,e){return new Na(i,{minFilter:xs,generateMipmaps:t,type:wi,colorSpace:qo,depthBuffer:e})}function Ua(i,t,e){return new Ae({name:i,uniforms:t,vertexShader:Ge.cube_vert,fragmentShader:e,side:$n,blending:vs,depthTest:!1,depthWrite:!1})}function Y1(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${E0}u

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
	`)}function q1(){return Ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:C0}},`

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
	`)}function K1(){return Ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H1}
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
	`)}function o0(){return Ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function a0(){return Ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Z1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Tc||p===Ac)if(t.has(u)){let f=t.get(u).texture;return a(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let y=new Na(f.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,f=p===Tc||p===Ac,y=p===dr||p===ao;if(f||y){let x=e.get(u),g=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new ph(i)),x=f?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let w=u.image;return f&&w&&w.height>0||y&&w&&l(w)?(n===null&&(n=new ph(i)),x=f?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function a(u,p){return p===Tc?u.mapping=dr:p===Ac&&(u.mapping=ao),u}function l(u){let p=0,f=6;for(let y=0;y<f;y++)u[y]!==void 0&&p++;return p===f}function c(u){let p=u.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function $1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Go("WebGLRenderer: "+n+" extension not supported."),s}}}function J1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let y=r.get(f);y&&(t.remove(y),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(f){let y=f.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function m(f){let y=f.index,x=f.attributes.position,g=0;if(x===void 0)return;let w=y!==null?y.array.length:x.array.length/3-1,M=x.count>=65535?ta:Qo,S=new M(Math.ceil(w/3)*6,1),T=S.array;if(y!==null){let v=y.array;g=y.version;for(let _=0,N=0;_<w;_+=3){let C=v[_+0],P=v[_+1],U=v[_+2];T[N++]=C,T[N++]=P,T[N++]=P,T[N++]=U,T[N++]=U,T[N++]=C}}else{g=x.version;for(let v=0,_=0;v<w;v+=3){let N=v+0,C=v+1,P=v+2;T[_++]=N,T[_++]=C,T[_++]=C,T[_++]=P,T[_++]=P,T[_++]=N}}S.version=g;let d=r.get(f);d&&t.remove(d),r.set(f,S)}function u(f){let y=r.get(f);if(y){let x=f.index;x!==null&&y.version<x.version&&m(f)}else m(f);return r.get(f)}function p(){for(let f in s){let y=s[f].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function j1(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*o),e.update(u,n,1)}function c(m,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,m*o,p),e.update(u,n,p))}function h(m,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,p);let y=0;for(let x=0;x<p;x++)y+=u[x];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Q1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t_(i,t,e){let n=new WeakMap,s=new en;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==m){let N=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;p===!0&&(M=1),f===!0&&(M=2),y===!0&&(M=3);let S=a.attributes.position.count*M,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let d=new Float32Array(S*T*4*m),v=new Jo(d,S,T,m);v.type=Ui,v.needsUpdate=!0;let _=M*4;for(let C=0;C<m;C++){let P=x[C],U=g[C],G=w[C],R=S*T*4*C;for(let B=0;B<P.count;B++){let W=B*_;p===!0&&(s.fromBufferAttribute(P,B),d[R+W+0]=s.x,d[R+W+1]=s.y,d[R+W+2]=s.z,d[R+W+3]=0),f===!0&&(s.fromBufferAttribute(U,B),d[R+W+4]=s.x,d[R+W+5]=s.y,d[R+W+6]=s.z,d[R+W+7]=0),y===!0&&(s.fromBufferAttribute(G,B),d[R+W+8]=s.x,d[R+W+9]=s.y,d[R+W+10]=s.z,d[R+W+11]=G.itemSize===4?s.w:1)}}u={count:m,texture:v,size:new Jt(S,T)},n.set(a,u),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function e_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,m=c.geometry,u=t.get(c,m);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var n_={[Yu]:"LINEAR_TONE_MAPPING",[qu]:"REINHARD_TONE_MAPPING",[Ku]:"CINEON_TONE_MAPPING",[wa]:"ACES_FILMIC_TONE_MAPPING",[$u]:"AGX_TONE_MAPPING",[Ju]:"NEUTRAL_TONE_MAPPING",[Zu]:"CUSTOM_TONE_MAPPING"};function i_(i,t,e,n,s,r){let o=new Zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new un;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let m=new cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new le(h,m),p=new fr(-1,1,1,-1,0,1),f=null,y=null,x=!1,g,w=null,M=[],S=!1;this.setSize=function(T,d){o.setSize(T,d),a!==null&&a.setSize(T,d),l!==null&&l.setSize(T,d);for(let v=0;v<M.length;v++){let _=M[v];_.setSize&&_.setSize(T,d)}},this.setEffects=function(T){M=T,S=M.length>0&&M[0].isRenderPass===!0;let d=o.width,v=o.height;M.length>0&&a===null&&(a=new Zn(d,v,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(d,v,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&M.some(N=>N.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&c===null&&(c=new gs(d,v),r===!0&&(c.format=ys,c.type=pr)),o.dispose(),o.depthTexture=_?c:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let N=0;N<M.length;N++){let C=M[N];C.setSize&&C.setSize(d,v),_&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,d){if(x||T.toneMapping===Ni&&M.length===0)return!1;if(w=d,d!==null){let v=d.width,_=d.height;(o.width!==v||o.height!==_)&&this.setSize(v,_)}return S===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Ni,!0},this.hasRenderPass=function(){return S},this.end=function(T,d){T.toneMapping=g,x=!0;let v=o,_=a;for(let N=0;N<M.length;N++){let C=M[N];C.enabled!==!1&&(C.render(T,_,v,d),C.needsSwap!==!1&&(v=_,_=_===a?l:a))}if(f!==T.outputColorSpace||y!==T.toneMapping){f=T.outputColorSpace,y=T.toneMapping,m.defines={},qe.getTransfer(f)===rn&&(m.defines.SRGB_TRANSFER="");let N=n_[y];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(w),T.render(u,p),w=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),m.dispose()}}var R0=new Kn,P0=new gs(1,1),I0=new ia(1),L0=new Jo,D0=new tc,N0=new na,l0=[],c0=[],h0=new Float32Array(16),u0=new Float32Array(9),f0=new Float32Array(4);function uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=l0[s];if(r===void 0&&(r=new Float32Array(s),l0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gh(i,t){let e=c0[t];e===void 0&&(e=new Int32Array(t),c0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2fv(this.addr,t),Hn(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Gn(e,t))return;i.uniform3fv(this.addr,t),Hn(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4fv(this.addr,t),Hn(e,t)}}function l_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Hn(e,t)}else{if(Gn(e,n))return;f0.set(n),i.uniformMatrix2fv(this.addr,!1,f0),Hn(e,n)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Hn(e,t)}else{if(Gn(e,n))return;u0.set(n),i.uniformMatrix3fv(this.addr,!1,u0),Hn(e,n)}}function h_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Hn(e,t)}else{if(Gn(e,n))return;h0.set(n),i.uniformMatrix4fv(this.addr,!1,h0),Hn(e,n)}}function u_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2iv(this.addr,t),Hn(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;i.uniform3iv(this.addr,t),Hn(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4iv(this.addr,t),Hn(e,t)}}function m_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2uiv(this.addr,t),Hn(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;i.uniform3uiv(this.addr,t),Hn(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4uiv(this.addr,t),Hn(e,t)}}function vh(i){return i.version===0&&(i.compareFunction=lf,i.needsUpdate=!0),i}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vh(P0):r=R0,e.setTexture2D(t||r,s)}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||D0,s)}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vh(I0):r=N0,e.setTextureCube(t||r,s)}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||L0,s)}function S_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return v_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}function w_(i,t){i.uniform1fv(this.addr,t)}function T_(i,t){let e=uo(t,this.size,2);i.uniform2fv(this.addr,e)}function A_(i,t){let e=uo(t,this.size,3);i.uniform3fv(this.addr,e)}function E_(i,t){let e=uo(t,this.size,4);i.uniform4fv(this.addr,e)}function C_(i,t){let e=uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function R_(i,t){let e=uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function P_(i,t){let e=uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function I_(i,t){i.uniform1iv(this.addr,t)}function L_(i,t){i.uniform2iv(this.addr,t)}function D_(i,t){i.uniform3iv(this.addr,t)}function N_(i,t){i.uniform4iv(this.addr,t)}function U_(i,t){i.uniform1uiv(this.addr,t)}function F_(i,t){i.uniform2uiv(this.addr,t)}function O_(i,t){i.uniform3uiv(this.addr,t)}function B_(i,t){i.uniform4uiv(this.addr,t)}function z_(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=vh(P0):o=R0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function k_(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||D0,r[o])}function G_(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vh(I0):o=N0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function H_(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||L0,r[o])}function V_(i){switch(i){case 5126:return w_;case 35664:return T_;case 35665:return A_;case 35666:return E_;case 35674:return C_;case 35675:return R_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return U_;case 36294:return F_;case 36295:return O_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return H_}}var Ef=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S_(e.type)}},Cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V_(e.type)}},Rf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Tf=/(\w+)(\])?(\[|\.)?/g;function d0(i,t){i.seq.push(t),i.map[t.id]=t}function W_(i,t,e){let n=i.name,s=n.length;for(Tf.lastIndex=0;;){let r=Tf.exec(n),o=Tf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){d0(e,c===void 0?new Ef(a,i,t):new Cf(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Rf(a),d0(e,m)),e=m}}}var ho=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);W_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function p0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var X_=37297,Y_=0;function q_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var m0=new De;function K_(i){qe._getMatrix(m0,qe.workingColorSpace,i);let t=`mat3( ${m0.elements.map(e=>e.toFixed(4))} )`;switch(qe.getTransfer(i)){case Ko:return[t,"LinearTransferOETF"];case rn:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function g0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+q_(i.getShaderSource(t),a)}else return r}function Z_(i,t){let e=K_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $_={[Yu]:"Linear",[qu]:"Reinhard",[Ku]:"Cineon",[wa]:"ACESFilmic",[$u]:"AgX",[Ju]:"Neutral",[Zu]:"Custom"};function J_(i,t){let e=$_[t];return e===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dh=new X;function j_(){qe.getLuminanceCoefficients(dh);let i=dh.x.toFixed(4),t=dh.y.toFixed(4),e=dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function tM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function eM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Da(i){return i!==""}function v0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function x0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pf(i){return i.replace(nM,iM)}function iM(i,t){let e=Ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Pf(e)}var sM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y0(i){return i.replace(sM,rM)}function rM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var oM={[ba]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};function aM(i){return oM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lM={[ao]:"ENVMAP_MODE_REFRACTION"};function cM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hM={[wc]:"ENVMAP_BLENDING_MULTIPLY",[Np]:"ENVMAP_BLENDING_MIX",[Up]:"ENVMAP_BLENDING_ADD"};function uM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hM[i.combine]||"ENVMAP_BLENDING_NONE"}function fM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=aM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cM(e),m=uM(e),u=Q_(e),p=tM(r),f=s.createProgram(),y,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Da).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Da).join(`
`),x.length>0&&(x+=`
`)):(y=[_0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),x=[_0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Ge.tonemapping_pars_fragment:"",e.toneMapping!==Ni?J_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Z_("linearToOutputTexel",e.outputColorSpace),j_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),o=Pf(o),o=v0(o,e),o=x0(o,e),a=Pf(a),a=v0(a,e),a=x0(a,e),o=y0(o),a=y0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let w=g+y+o,M=g+x+a,S=p0(s,s.VERTEX_SHADER,w),T=p0(s,s.FRAGMENT_SHADER,M);s.attachShader(f,S),s.attachShader(f,T),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function d(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(f)||"",U=s.getShaderInfoLog(S)||"",G=s.getShaderInfoLog(T)||"",R=P.trim(),B=U.trim(),W=G.trim(),j=!0,at=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,S,T);else{let J=g0(s,S,"vertex"),k=g0(s,T,"fragment");Re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+J+`
`+k)}else R!==""?Ee("WebGLProgram: Program Info Log:",R):(B===""||W==="")&&(at=!1);at&&(C.diagnostics={runnable:j,programLog:R,vertexShader:{log:B,prefix:y},fragmentShader:{log:W,prefix:x}})}s.deleteShader(S),s.deleteShader(T),v=new ho(s,f),_=eM(s,f)}let v;this.getUniforms=function(){return v===void 0&&d(this),v};let _;this.getAttributes=function(){return _===void 0&&d(this),_};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(f,X_)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y_++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=T,this}var dM=0,If=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lf(t),e.set(t,n)),n}},Lf=class{constructor(t){this.id=dM++,this.code=t,this.usedTimes=0}};function pM(i){return i===Ws||i===Pa||i===Ia}function mM(i,t,e,n,s,r){let o=new Kr,a=new If,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,_,N,C,P,U){let G=C.fog,R=P.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,j=t.get(v.envMap||B,W),at=u[v.type],J=n.precision;v.precision!==null&&(J=n.getMaxPrecision(v.precision),J!==v.precision&&Ee("WebGLProgram.getParameters:",v.precision,"not supported, using",J,"instead."));let k=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,D=k!==void 0?k.length:0,wt=0;R.morphAttributes.position!==void 0&&(wt=1),R.morphAttributes.normal!==void 0&&(wt=2),R.morphAttributes.color!==void 0&&(wt=3);let vt,lt,ct,ot;if(at){let st=ns[at];vt=st.vertexShader,lt=st.fragmentShader}else{vt=v.vertexShader,lt=v.fragmentShader;let st=a.getVertexShaderStage(v),nt=a.getFragmentShaderStage(v);a.update(v,st,nt),ct=st.id,ot=nt.id}let Pt=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),zt=P.isInstancedMesh===!0,ee=P.isBatchedMesh===!0,Ut=!!v.map,Nt=!!v.matcap,Vt=!!j,Ft=Vt&&j.isPMREMTexture===!0,$t=!!v.aoMap,he=!!v.lightMap,fe=!!v.bumpMap&&v.wireframe===!1,Wt=!!v.normalMap,oe=!!v.displacementMap,ne=!!v.emissiveMap,ge=!!v.metalnessMap,de=!!v.roughnessMap,Se=v.anisotropy>0,Z=v.clearcoat>0,ye=v.diffuseRoughness>0,pe=v.dispersion>0,se=v.retroreflectivity>0,Bt=v.iridescence>0,It=v.sheen>0,Xt=v.transmission>0,Zt=Se&&!!v.anisotropyMap,L=Z&&!!v.clearcoatMap,b=Z&&!!v.clearcoatNormalMap,z=Z&&!!v.clearcoatRoughnessMap,ht=ye&&!!v.diffuseRoughnessMap,tt=Bt&&!!v.iridescenceMap,Rt=Bt&&!!v.iridescenceThicknessMap,Ot=It&&!!v.sheenColorMap,_t=It&&!!v.sheenRoughnessMap,Ct=!!v.specularMap,kt=!!v.specularColorMap,Y=!!v.specularIntensityMap,Lt=Xt&&!!v.transmissionMap,H=Xt&&!!v.thicknessMap,I=!!v.gradientMap,F=!!v.alphaMap,V=v.alphaTest>0,pt=!!v.alphaHash,$=!!v.extensions,rt=Ni;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let xt=Ft?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Et={shaderID:at,shaderType:v.type,shaderName:v.name,vertexShader:vt,fragmentShader:lt,defines:v.defines,customVertexShaderID:ct,customFragmentShaderID:ot,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:J,batching:ee,batchingColor:ee&&P._colorsTexture!==null,instancing:zt,instancingColor:zt&&P.instanceColor!==null,instancingMorph:zt&&P.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ut,matcap:Nt,envMap:Vt,envMapMode:Vt&&j.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?xt.length-1:null,envMapSize:Ft?xt[0].width:null,aoMap:$t,lightMap:he,bumpMap:fe,normalMap:Wt,displacementMap:oe,emissiveMap:ne,normalMapObjectSpace:Wt&&v.normalMapType===Bp,normalMapTangentSpace:Wt&&v.normalMapType===co,packedNormalMap:Wt&&v.normalMapType===co&&pM(v.normalMap.format),metalnessMap:ge,roughnessMap:de,anisotropy:Se,anisotropyMap:Zt,clearcoat:Z,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:ye,diffuseRoughnessMap:ht,dispersion:pe,retroreflection:se,iridescence:Bt,iridescenceMap:tt,iridescenceThicknessMap:Rt,sheen:It,sheenColorMap:Ot,sheenRoughnessMap:_t,specularMap:Ct,specularColorMap:kt,specularIntensityMap:Y,transmission:Xt,transmissionMap:Lt,thicknessMap:H,gradientMap:I,opaque:v.transparent===!1&&v.blending===oo&&v.alphaToCoverage===!1,alphaMap:F,alphaTest:V,alphaHash:pt,combine:v.combine,mapUv:Ut&&p(v.map.channel),aoMapUv:$t&&p(v.aoMap.channel),lightMapUv:he&&p(v.lightMap.channel),bumpMapUv:fe&&p(v.bumpMap.channel),normalMapUv:Wt&&p(v.normalMap.channel),displacementMapUv:oe&&p(v.displacementMap.channel),emissiveMapUv:ne&&p(v.emissiveMap.channel),metalnessMapUv:ge&&p(v.metalnessMap.channel),roughnessMapUv:de&&p(v.roughnessMap.channel),anisotropyMapUv:Zt&&p(v.anisotropyMap.channel),clearcoatMapUv:L&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:_t&&p(v.sheenRoughnessMap.channel),specularMapUv:Ct&&p(v.specularMap.channel),specularColorMapUv:kt&&p(v.specularColorMap.channel),specularIntensityMapUv:Y&&p(v.specularIntensityMap.channel),transmissionMapUv:Lt&&p(v.transmissionMap.channel),thicknessMapUv:H&&p(v.thicknessMap.channel),alphaMapUv:F&&p(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Wt||Se),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(Ut||F),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&Wt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Q,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:wt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:U.filter(st=>st.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ut&&v.map.isVideoTexture===!0&&qe.getTransfer(v.map.colorSpace)===rn,decodeVideoTextureEmissive:ne&&v.emissiveMap.isVideoTexture===!0&&qe.getTransfer(v.emissiveMap.colorSpace)===rn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Xe,flipSided:v.side===$n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($&&v.extensions.multiDraw===!0||ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function y(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)_.push(N),_.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(x(_,v),g(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function x(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function g(v,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function w(v){let _=u[v.type],N;if(_){let C=ns[_];N=e0.clone(C.uniforms)}else N=v.uniforms;return N}function M(v,_){let N=h.get(_);return N!==void 0?++N.usedTimes:(N=new fM(i,_,v,s),c.push(N),h.set(_,N)),N}function S(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function d(){a.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:w,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:d}}function gM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function vM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function M0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function b0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,f,y,x,g){let w=i[t];return w===void 0?(w={id:u.id,object:u,geometry:p,material:f,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:x,group:g},i[t]=w):(w.id=u.id,w.object=u,w.geometry=p,w.material=f,w.materialVariant=o(u),w.groupOrder=y,w.renderOrder=u.renderOrder,w.z=x,w.group=g),t++,w}function l(u,p,f,y,x,g,w){w.reversedDepth===!0&&(x=-x);let M=a(u,p,f,y,x,g);f.transmission>0?n.push(M):f.transparent===!0?s.push(M):e.push(M)}function c(u,p,f,y,x,g){let w=a(u,p,f,y,x,g);f.transmission>0?n.unshift(w):f.transparent===!0?s.unshift(w):e.unshift(w)}function h(u,p){e.length>1&&e.sort(u||vM),n.length>1&&n.sort(p||M0),s.length>1&&s.sort(p||M0)}function m(){for(let u=t,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function xM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new b0,i.set(n,[o])):s>=r.length?(o=new b0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function yM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new qt};break;case"SpotLight":e={position:new X,direction:new X,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function _M(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var MM=0;function bM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function SM(i){let t=new yM,e=_M(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new Pe,o=new Pe;function a(c){let h=0,m=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,f=0,y=0,x=0,g=0,w=0,M=0,S=0,T=0,d=0,v=0,_=0,N=0,C=0;c.sort(bM);for(let U=0,G=c.length;U<G;U++){let R=c[U],B=R.color,W=R.intensity,j=R.distance,at=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ws?at=R.shadow.map.texture:at=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=B.r*W,m+=B.g*W,u+=B.b*W;else if(R.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(R.sh.coefficients[J],W);C++}else if(R.isSunLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,D=e.get(R);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[f]=D,n.sunShadowMap[f]=at;let wt=k.getViewportCount();for(let vt=0;vt<wt;vt++)n.sunShadowMatrix[y+vt]=k.getMatrix(vt),n.sunShadowCascade[y+vt]=k._cascadeData[vt];y+=wt,f++}n.sun[p]=J,p++}else if(R.isDirectionalLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,D=e.get(R);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,n.directionalShadow[x]=D,n.directionalShadowMap[x]=at,n.directionalShadowMatrix[x]=R.shadow.matrix,T++}n.directional[x]=J,x++}else if(R.isSpotLight){let J=t.get(R);J.position.setFromMatrixPosition(R.matrixWorld),J.color.copy(B).multiplyScalar(W),J.distance=j,J.coneCos=Math.cos(R.angle),J.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),J.decay=R.decay,n.spot[w]=J;let k=R.shadow;if(R.map&&(n.spotLightMap[_]=R.map,_++,k.updateMatrices(R),R.castShadow&&N++),n.spotLightMatrix[w]=k.matrix,R.castShadow){let D=e.get(R);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,n.spotShadow[w]=D,n.spotShadowMap[w]=at,v++}w++}else if(R.isRectAreaLight){let J=t.get(R);J.color.copy(B).multiplyScalar(W),J.halfWidth.set(R.width*.5,0,0),J.halfHeight.set(0,R.height*.5,0),n.rectArea[M]=J,M++}else if(R.isPointLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),J.distance=R.distance,J.decay=R.decay,R.castShadow){let k=R.shadow,D=e.get(R);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,D.shadowCameraNear=k.camera.near,D.shadowCameraFar=k.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=at,n.pointShadowMatrix[g]=R.shadow.matrix,d++}n.point[g]=J,g++}else if(R.isHemisphereLight){let J=t.get(R);J.skyColor.copy(R.color).multiplyScalar(W),J.groundColor.copy(R.groundColor).multiplyScalar(W),n.hemi[S]=J,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=u;let P=n.hash;(P.sunLength!==p||P.directionalLength!==x||P.pointLength!==g||P.spotLength!==w||P.rectAreaLength!==M||P.hemiLength!==S||P.numSunShadows!==f||P.numDirectionalShadows!==T||P.numPointShadows!==d||P.numSpotShadows!==v||P.numSpotMaps!==_||P.numLightProbes!==C)&&(n.sun.length=p,n.directional.length=x,n.spot.length=w,n.rectArea.length=M,n.point.length=g,n.hemi.length=S,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=d,n.pointShadowMap.length=d,n.pointShadowMatrix.length=d,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-N,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=C,P.sunLength=p,P.directionalLength=x,P.pointLength=g,P.spotLength=w,P.rectAreaLength=M,P.hemiLength=S,P.numSunShadows=f,P.numDirectionalShadows=T,P.numPointShadows=d,P.numSpotShadows=v,P.numSpotMaps=_,P.numLightProbes=C,n.version=MM++)}function l(c,h){let m=0,u=0,p=0,f=0,y=0,x=0,g=h.matrixWorldInverse;for(let w=0,M=c.length;w<M;w++){let S=c[w];if(S.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),m++}else if(S.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(S.isSpotLight){let T=n.spot[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(S.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let T=n.hemi[x];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function S0(i){let t=new SM(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function l(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function wM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new S0(i),t.set(s,[a])):r>=o.length?(a=new S0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var TM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AM=`uniform sampler2D shadow_pass;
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
}`,EM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],CM=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],w0=new Pe,La=new X,Af=new X;function RM(i,t,e){let n=new ts,s=new Jt,r=new Jt,o=new en,a=new hc,l=new uc,c={},h=e.maxTextureSize,m={[kn]:$n,[$n]:kn,[Xe]:Xe},u=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:TM,fragmentShader:AM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new un;f.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new le(f,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ba;let g=this.type;this.render=function(d,v,_){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||d.length===0)return;this.type===xp&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ba);let N=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(vs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let G=g!==this.type;G&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(B=>B.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,B=d.length;R<B;R++){let W=d[R],j=W.shadow;if(j===void 0){Ee("WebGLShadowMap:",W,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let at=j.getFrameExtents();s.multiply(at),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,j.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=J,j.map===null||G===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===ro){if(W.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Zn(s.x,s.y,{format:Ws,type:wi,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),j.map.texture.name=W.name+".shadowMap",j.map.depthTexture=new gs(s.x,s.y,Ui),j.map.depthTexture.name=W.name+".shadowMapDepth",j.map.depthTexture.format=ps,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=qn,j.map.depthTexture.magFilter=qn}else W.isPointLight?(j.map=new Na(s.x),j.map.depthTexture=new ia(s.x,qi)):(j.map=new Zn(s.x,s.y),j.map.depthTexture=new gs(s.x,s.y,qi)),j.map.depthTexture.name=W.name+".shadowMap",j.map.depthTexture.format=ps,this.type===ba?(j.map.depthTexture.compareFunction=J?af:of,j.map.depthTexture.minFilter=Pn,j.map.depthTexture.magFilter=Pn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=qn,j.map.depthTexture.magFilter=qn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let k=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();W.isPointLight!==!0&&j.updateMatrices(W,_);let D=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:_.layers;for(let wt=0;wt<k;wt++){let vt=j.getCamera(wt);if(W.isPointLight){let lt=j.camera,ct=j.matrix,ot=W.distance||lt.far;ot!==lt.far&&(lt.far=ot,lt.updateProjectionMatrix()),La.setFromMatrixPosition(W.matrixWorld),lt.position.copy(La),Af.copy(lt.position),Af.add(EM[wt]),lt.up.copy(CM[wt]),lt.lookAt(Af),lt.updateMatrixWorld(),ct.makeTranslation(-La.x,-La.y,-La.z),w0.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),j._frustum.setFromProjectionMatrix(w0,lt.coordinateSystem,lt.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(j.map),i.clear());let lt=j.getViewport(wt);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),U.viewport(o)}n=j.getFrustum(wt),S(v,_,vt,W,D,this.type)}j.isPointLightShadow!==!0&&this.type===ro&&w(j,_),j.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(N,C,P)};function w(d,v){let _=t.update(y);u.defines.VSM_SAMPLES!==d.blurSamples&&(u.defines.VSM_SAMPLES=d.blurSamples,p.defines.VSM_SAMPLES=d.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),d.mapPass===null?d.mapPass=new Zn(s.x,s.y,{format:Ws,type:wi}):(d.mapPass.width!==d.map.width||d.mapPass.height!==d.map.height)&&d.mapPass.setSize(d.map.width,d.map.height),u.uniforms.shadow_pass.value=d.map.depthTexture,u.uniforms.resolution.value.set(d.map.width,d.map.height),u.uniforms.radius.value=d.radius,i.setRenderTarget(d.mapPass),i.clear(),i.renderBufferDirect(v,null,_,u,y,null),p.uniforms.shadow_pass.value=d.mapPass.texture,p.uniforms.resolution.value.set(d.map.width,d.map.height),p.uniforms.radius.value=d.radius,i.setRenderTarget(d.map),i.clear(),i.renderBufferDirect(v,null,_,p,y,null)}function M(d,v,_,N){let C=null,P=_.isPointLight===!0?d.customDistanceMaterial:d.customDepthMaterial;if(P!==void 0)C=P;else if(C=_.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=C.uuid,G=v.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let B=R[G];B===void 0&&(B=C.clone(),R[G]=B,v.addEventListener("dispose",T)),C=B}if(C.visible=v.visible,C.wireframe=v.wireframe,N===ro?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:m[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=_}return C}function S(d,v,_,N,C,P){if(d.visible===!1)return;if(d.layers.test(C)&&(d.isMesh||d.isLine||d.isPoints)&&(d.castShadow||d.receiveShadow&&P===ro)&&(!d.frustumCulled||d.intersectsFrustum(n))){d.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,d.matrixWorld);let R=t.update(d),B=d.material;if(Array.isArray(B)){let W=R.groups;for(let j=0,at=W.length;j<at;j++){let J=W[j],k=B[J.materialIndex];if(k&&k.visible){let D=M(d,k,N,P);d.onBeforeShadow(i,d,v,_,R,D,J),i.renderBufferDirect(_,null,R,D,d,J),d.onAfterShadow(i,d,v,_,R,D,J)}}}else if(B.visible){let W=M(d,B,N,P);d.onBeforeShadow(i,d,v,_,R,W,null),i.renderBufferDirect(_,null,R,W,d,null),d.onAfterShadow(i,d,v,_,R,W,null)}}let G=d.children;for(let R=0,B=G.length;R<B;R++)S(G[R],v,_,N,C,P)}function T(d){d.target.removeEventListener("dispose",T);for(let _ in c){let N=c[_],C=d.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function PM(i,t){function e(){let Y=!1,Lt=new en,H=null,I=new en(0,0,0,0);return{setMask:function(F){H!==F&&!Y&&(i.colorMask(F,F,F,F),H=F)},setLocked:function(F){Y=F},setClear:function(F,V,pt,$,rt){rt===!0&&(F*=$,V*=$,pt*=$),Lt.set(F,V,pt,$),I.equals(Lt)===!1&&(i.clearColor(F,V,pt,$),I.copy(Lt))},reset:function(){Y=!1,H=null,I.set(-1,0,0,0)}}}function n(){let Y=!1,Lt=!1,H=null,I=null,F=null;return{setReversed:function(V){if(Lt!==V){let pt=t.get("EXT_clip_control");V?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),Lt=V;let $=F;F=null,this.setClear($)}},getReversed:function(){return Lt},setTest:function(V){V?Q(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(V){H!==V&&!Y&&(i.depthMask(V),H=V)},setFunc:function(V){if(Lt&&(V=Kp[V]),I!==V){switch(V){case Vl:i.depthFunc(i.NEVER);break;case Wl:i.depthFunc(i.ALWAYS);break;case Xl:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case Yl:i.depthFunc(i.EQUAL);break;case ql:i.depthFunc(i.GEQUAL);break;case Kl:i.depthFunc(i.GREATER);break;case Zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}I=V}},setLocked:function(V){Y=V},setClear:function(V){F!==V&&(F=V,Lt&&(V=1-V),i.clearDepth(V))},reset:function(){Y=!1,H=null,I=null,F=null,Lt=!1}}}function s(){let Y=!1,Lt=null,H=null,I=null,F=null,V=null,pt=null,$=null,rt=null;return{setTest:function(xt){Y||(xt?Q(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(xt){Lt!==xt&&!Y&&(i.stencilMask(xt),Lt=xt)},setFunc:function(xt,Et,st){(H!==xt||I!==Et||F!==st)&&(i.stencilFunc(xt,Et,st),H=xt,I=Et,F=st)},setOp:function(xt,Et,st){(V!==xt||pt!==Et||$!==st)&&(i.stencilOp(xt,Et,st),V=xt,pt=Et,$=st)},setLocked:function(xt){Y=xt},setClear:function(xt){rt!==xt&&(i.clearStencil(xt),rt=xt)},reset:function(){Y=!1,Lt=null,H=null,I=null,F=null,V=null,pt=null,$=null,rt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},m={},u={},p=new WeakMap,f=[],y=null,x=!1,g=null,w=null,M=null,S=null,T=null,d=null,v=null,_=new qt(0,0,0),N=0,C=!1,P=null,U=null,G=null,R=null,B=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,at=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(J)[1]),j=at>=1):J.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),j=at>=2);let k=null,D={},wt=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),lt=new en().fromArray(wt),ct=new en().fromArray(vt);function ot(Y,Lt,H,I){let F=new Uint8Array(4),V=i.createTexture();i.bindTexture(Y,V),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<H;pt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,I,0,i.RGBA,i.UNSIGNED_BYTE,F):i.texImage2D(Lt+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,F);return V}let Pt={};Pt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Vr),fe(!1),Wt(zu),Q(i.CULL_FACE),$t(vs);function Q(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function zt(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function ee(Y,Lt){return u[Y]!==Lt?(i.bindFramebuffer(Y,Lt),u[Y]=Lt,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Lt),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Ut(Y,Lt){let H=f,I=!1;if(Y){H=p.get(Lt),H===void 0&&(H=[],p.set(Lt,H));let F=Y.textures;if(H.length!==F.length||H[0]!==i.COLOR_ATTACHMENT0){for(let V=0,pt=F.length;V<pt;V++)H[V]=i.COLOR_ATTACHMENT0+V;H.length=F.length,I=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,I=!0);I&&i.drawBuffers(H)}function Nt(Y){return y!==Y?(i.useProgram(Y),y=Y,!0):!1}let Vt={[Vs]:i.FUNC_ADD,[yp]:i.FUNC_SUBTRACT,[_p]:i.FUNC_REVERSE_SUBTRACT};Vt[Mp]=i.MIN,Vt[bp]=i.MAX;let Ft={[Sp]:i.ZERO,[Sa]:i.ONE,[wp]:i.SRC_COLOR,[Vu]:i.SRC_ALPHA,[Rp]:i.SRC_ALPHA_SATURATE,[Cp]:i.DST_COLOR,[Ap]:i.DST_ALPHA,[Tp]:i.ONE_MINUS_SRC_COLOR,[Wu]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Ep]:i.ONE_MINUS_DST_ALPHA,[Pp]:i.CONSTANT_COLOR,[Ip]:i.ONE_MINUS_CONSTANT_COLOR,[Lp]:i.CONSTANT_ALPHA,[Dp]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(Y,Lt,H,I,F,V,pt,$,rt,xt){if(Y===vs){x===!0&&(zt(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),Y!==Hu){if(Y!==g||xt!==C){if((w!==Vs||T!==Vs)&&(i.blendEquation(i.FUNC_ADD),w=Vs,T=Vs),xt)switch(Y){case oo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pn:i.blendFunc(i.ONE,i.ONE);break;case ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Re("WebGLState: Invalid blending: ",Y);break}else switch(Y){case oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ku:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",Y);break}M=null,S=null,d=null,v=null,_.set(0,0,0),N=0,g=Y,C=xt}return}F=F||Lt,V=V||H,pt=pt||I,(Lt!==w||F!==T)&&(i.blendEquationSeparate(Vt[Lt],Vt[F]),w=Lt,T=F),(H!==M||I!==S||V!==d||pt!==v)&&(i.blendFuncSeparate(Ft[H],Ft[I],Ft[V],Ft[pt]),M=H,S=I,d=V,v=pt),($.equals(_)===!1||rt!==N)&&(i.blendColor($.r,$.g,$.b,rt),_.copy($),N=rt),g=Y,C=!1}function he(Y,Lt){Y.side===Xe?zt(i.CULL_FACE):Q(i.CULL_FACE);let H=Y.side===$n;Lt&&(H=!H),fe(H),Y.blending===oo&&Y.transparent===!1?$t(vs):$t(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let I=Y.stencilWrite;a.setTest(I),I&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ne(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(Y){P!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),P=Y)}function Wt(Y){Y!==gp?(Q(i.CULL_FACE),Y!==U&&(Y===zu?i.cullFace(i.BACK):Y===vp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),U=Y}function oe(Y){Y!==G&&(j&&i.lineWidth(Y),G=Y)}function ne(Y,Lt,H){Y?(Q(i.POLYGON_OFFSET_FILL),(R!==Lt||B!==H)&&(R=Lt,B=H,o.getReversed()&&(Lt=-Lt,H=-H),i.polygonOffset(Lt,H))):zt(i.POLYGON_OFFSET_FILL)}function ge(Y){Y?Q(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function de(Y){Y===void 0&&(Y=i.TEXTURE0+W-1),k!==Y&&(i.activeTexture(Y),k=Y)}function Se(Y,Lt,H){H===void 0&&(k===null?H=i.TEXTURE0+W-1:H=k);let I=D[H];I===void 0&&(I={type:void 0,texture:void 0},D[H]=I),(I.type!==Y||I.texture!==Lt)&&(k!==H&&(i.activeTexture(H),k=H),i.bindTexture(Y,Lt||Pt[Y]),I.type=Y,I.texture=Lt)}function Z(){let Y=D[k];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function se(){try{i.texSubImage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function Zt(){try{i.texStorage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function L(){try{i.texStorage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function b(){try{i.texImage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function z(){try{i.texImage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function ht(Y){return m[Y]!==void 0?m[Y]:i.getParameter(Y)}function tt(Y,Lt){m[Y]!==Lt&&(i.pixelStorei(Y,Lt),m[Y]=Lt)}function Rt(Y){lt.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),lt.copy(Y))}function Ot(Y){ct.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),ct.copy(Y))}function _t(Y,Lt){let H=c.get(Lt);H===void 0&&(H=new WeakMap,c.set(Lt,H));let I=H.get(Y);I===void 0&&(I=i.getUniformBlockIndex(Lt,Y.name),i.uniformBlockBinding(Lt,I,I),H.set(Y,I))}function Ct(Y,Lt,H){let F=c.get(Lt).get(Y);l[F]!==H&&(i.bindBufferBase(i.UNIFORM_BUFFER,F,H),l[F]=H)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},k=null,D={},u={},l={},p=new WeakMap,f=[],y=null,x=!1,g=null,w=null,M=null,S=null,T=null,d=null,v=null,_=new qt(0,0,0),N=0,C=!1,P=null,U=null,G=null,R=null,B=null,lt.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:zt,bindFramebuffer:ee,drawBuffers:Ut,useProgram:Nt,setBlending:$t,setMaterial:he,setFlipSided:fe,setCullFace:Wt,setLineWidth:oe,setPolygonOffset:ne,setScissorTest:ge,activeTexture:de,bindTexture:Se,unbindTexture:Z,compressedTexImage2D:ye,compressedTexImage3D:pe,texImage2D:b,texImage3D:z,pixelStorei:tt,getParameter:ht,updateUBOMapping:_t,uniformBlockBinding:Ct,texStorage2D:Zt,texStorage3D:L,texSubImage2D:se,texSubImage3D:Bt,compressedTexSubImage2D:It,compressedTexSubImage3D:Xt,scissor:Rt,viewport:Ot,reset:kt}}function IM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,m=new Set,u,p=new WeakMap,f=new Set,y=new FinalizationRegistry(L=>f.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return x?new OffscreenCanvas(L,b):Zo("canvas")}function w(L,b,z){let ht=1,tt=Zt(L);if((tt.width>z||tt.height>z)&&(ht=z/Math.max(tt.width,tt.height)),ht<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Rt=Math.floor(ht*tt.width),Ot=Math.floor(ht*tt.height);u===void 0&&(u=g(Rt,Ot));let _t=b?g(Rt,Ot):u;return _t.width=Rt,_t.height=Ot,_t.getContext("2d").drawImage(L,0,0,Rt,Ot),Ee("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Rt+"x"+Ot+")."),_t}else return"data"in L&&Ee("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),L;return L}function M(L){return L.generateMipmaps}function S(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function d(L,b,z,ht,tt,Rt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ot;ht&&(Ot=t.get("EXT_texture_norm16"),Ot||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=b;if(b===i.RED&&(z===i.FLOAT&&(_t=i.R32F),z===i.HALF_FLOAT&&(_t=i.R16F),z===i.UNSIGNED_BYTE&&(_t=i.R8),z===i.UNSIGNED_SHORT&&Ot&&(_t=Ot.R16_EXT),z===i.SHORT&&Ot&&(_t=Ot.R16_SNORM_EXT)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(_t=i.R8UI),z===i.UNSIGNED_SHORT&&(_t=i.R16UI),z===i.UNSIGNED_INT&&(_t=i.R32UI),z===i.BYTE&&(_t=i.R8I),z===i.SHORT&&(_t=i.R16I),z===i.INT&&(_t=i.R32I)),b===i.RG&&(z===i.FLOAT&&(_t=i.RG32F),z===i.HALF_FLOAT&&(_t=i.RG16F),z===i.UNSIGNED_BYTE&&(_t=i.RG8),z===i.UNSIGNED_SHORT&&Ot&&(_t=Ot.RG16_EXT),z===i.SHORT&&Ot&&(_t=Ot.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(_t=i.RG8UI),z===i.UNSIGNED_SHORT&&(_t=i.RG16UI),z===i.UNSIGNED_INT&&(_t=i.RG32UI),z===i.BYTE&&(_t=i.RG8I),z===i.SHORT&&(_t=i.RG16I),z===i.INT&&(_t=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(_t=i.RGB8UI),z===i.UNSIGNED_SHORT&&(_t=i.RGB16UI),z===i.UNSIGNED_INT&&(_t=i.RGB32UI),z===i.BYTE&&(_t=i.RGB8I),z===i.SHORT&&(_t=i.RGB16I),z===i.INT&&(_t=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(_t=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(_t=i.RGBA16UI),z===i.UNSIGNED_INT&&(_t=i.RGBA32UI),z===i.BYTE&&(_t=i.RGBA8I),z===i.SHORT&&(_t=i.RGBA16I),z===i.INT&&(_t=i.RGBA32I)),b===i.RGB&&(z===i.UNSIGNED_SHORT&&Ot&&(_t=Ot.RGB16_EXT),z===i.SHORT&&Ot&&(_t=Ot.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(_t=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(_t=i.R11F_G11F_B10F)),b===i.RGBA){let Ct=Rt?Ko:qe.getTransfer(tt);z===i.FLOAT&&(_t=i.RGBA32F),z===i.HALF_FLOAT&&(_t=i.RGBA16F),z===i.UNSIGNED_BYTE&&(_t=Ct===rn?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&Ot&&(_t=Ot.RGBA16_EXT),z===i.SHORT&&Ot&&(_t=Ot.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(_t=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(_t=i.RGB5_A1)}return(_t===i.R16F||_t===i.R32F||_t===i.RG16F||_t===i.RG32F||_t===i.RGBA16F||_t===i.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function v(L,b){let z;return L?b===null||b===qi||b===pr?z=i.DEPTH24_STENCIL8:b===Ui?z=i.DEPTH32F_STENCIL8:b===lo&&(z=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qi||b===pr?z=i.DEPTH_COMPONENT24:b===Ui?z=i.DEPTH_COMPONENT32F:b===lo&&(z=i.DEPTH_COMPONENT16),z}function _(L,b){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==qn&&L.minFilter!==Pn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function N(L){let b=new WeakRef(L);n.get(L).__ref=b,f.add(b),y.register(L,b,b)}function C(L){let b=n.get(L).__ref;b!==void 0&&(f.delete(b),y.unregister(b))}function P(L){G(L.target)}function U(L){R(L.target)}function G(L){L.removeEventListener("dispose",P),C(L),W(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&m.delete(L)}function R(L){L.removeEventListener("dispose",U),C(L),at(L)}function B(){for(let L of f){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?R(b):G(b))}f.clear(),m.clear()}function W(L){let b=n.get(L);if(b.__webglInit===void 0)return;let z=L.source,ht=p.get(z);if(ht){let tt=ht[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&j(L),Object.keys(ht).length===0&&p.delete(z)}n.remove(L)}function j(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let z=L.source,ht=p.get(z);delete ht[b.__cacheKey],o.memory.textures--}function at(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let z=L.depthTexture;if(z&&z.renderTarget===L&&G(z),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let Rt=0;Rt<b.__webglFramebuffer[tt].length;Rt++)i.deleteFramebuffer(b.__webglFramebuffer[tt][Rt]);else i.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[tt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ht=L.textures;for(let tt=0,Rt=ht.length;tt<Rt;tt++){let Ot=n.get(ht[tt]);Ot.__webglTexture&&(i.deleteTexture(Ot.__webglTexture),o.memory.textures--),n.remove(ht[tt])}n.remove(L)}let J=0;function k(){J=0}function D(){return J}function wt(L){J=L}function vt(){let L=J;return L>=s.maxTextures&&Ee("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,L}function lt(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function ct(L,b){let z=n.get(L);if(L.isVideoTexture&&It(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&z.__version!==L.version){let ht=L.image;if(ht===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{he(z,L,b);return}}else L.isExternalTexture&&(z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function ot(L,b){let z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&z.__version!==L.version){he(z,L,b);return}else L.isExternalTexture&&(z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function Pt(L,b){let z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&z.__version!==L.version){he(z,L,b);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function Q(L,b){let z=n.get(L);if(L.version>0&&z.__version!==L.version){fe(z,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}let zt={[Ri]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[$l]:i.MIRRORED_REPEAT},ee={[qn]:i.NEAREST,[Fp]:i.NEAREST_MIPMAP_NEAREST,[Ta]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[Ec]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},Ut={[kp]:i.NEVER,[lf]:i.ALWAYS,[Gp]:i.LESS,[of]:i.LEQUAL,[Hp]:i.EQUAL,[af]:i.GEQUAL,[Vp]:i.GREATER,[Wp]:i.NOTEQUAL};function Nt(L,b){if(b.type===Ui&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Pn||b.magFilter===Ec||b.magFilter===Ta||b.magFilter===xs||b.minFilter===Pn||b.minFilter===Ec||b.minFilter===Ta||b.minFilter===xs)&&Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,zt[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,zt[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,zt[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ee[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ee[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qn||b.minFilter!==Ta&&b.minFilter!==xs||b.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Vt(L,b){let z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",P),N(b));let ht=b.source,tt=p.get(ht);tt===void 0&&(tt={},p.set(ht,tt));let Rt=lt(b);if(Rt!==L.__cacheKey){tt[Rt]===void 0&&(tt[Rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),tt[Rt].usedTimes++;let Ot=tt[L.__cacheKey];Ot!==void 0&&(tt[L.__cacheKey].usedTimes--,Ot.usedTimes===0&&j(b)),L.__cacheKey=Rt,L.__webglTexture=tt[Rt].texture}return z}function Ft(L,b,z){return Math.floor(Math.floor(L/z)/b)}function $t(L,b,z,ht){let Rt=L.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,z,ht,b.data);else{Rt.sort((Y,Lt)=>Y.start-Lt.start);let Ot=0;for(let Y=1;Y<Rt.length;Y++){let Lt=Rt[Ot],H=Rt[Y],I=Lt.start+Lt.count,F=Ft(H.start,b.width,4),V=Ft(Lt.start,b.width,4);H.start<=I+1&&F===V&&Ft(H.start+H.count-1,b.width,4)===F?Lt.count=Math.max(Lt.count,H.start+H.count-Lt.start):(++Ot,Rt[Ot]=H)}Rt.length=Ot+1;let _t=e.getParameter(i.UNPACK_ROW_LENGTH),Ct=e.getParameter(i.UNPACK_SKIP_PIXELS),kt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Y=0,Lt=Rt.length;Y<Lt;Y++){let H=Rt[Y],I=Math.floor(H.start/4),F=Math.ceil(H.count/4),V=I%b.width,pt=Math.floor(I/b.width),$=F,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,V),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,V,pt,$,rt,z,ht,b.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,_t),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function he(L,b,z){let ht=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ht=i.TEXTURE_3D);let tt=Vt(L,b),Rt=b.source;e.bindTexture(ht,L.__webglTexture,i.TEXTURE0+z);let Ot=n.get(Rt);if(Rt.version!==Ot.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let rt=qe.getPrimaries(qe.workingColorSpace),xt=b.colorSpace===_s?null:qe.getPrimaries(b.colorSpace),Et=b.colorSpace===_s||rt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Ct=w(b.image,!1,s.maxTextureSize);Ct=Xt(b,Ct);let kt=r.convert(b.format,b.colorSpace),Y=r.convert(b.type),Lt=d(b.internalFormat,kt,Y,b.normalized,b.colorSpace,b.isVideoTexture);Nt(ht,b);let H,I=b.mipmaps,F=b.isVideoTexture!==!0,V=Ot.__version===void 0||tt===!0,pt=Rt.dataReady,$=_(b,Ct);if(b.isDepthTexture)Lt=v(b.format===ys,b.type),V&&(F?e.texStorage2D(i.TEXTURE_2D,1,Lt,Ct.width,Ct.height):e.texImage2D(i.TEXTURE_2D,0,Lt,Ct.width,Ct.height,0,kt,Y,null));else if(b.isDataTexture)if(I.length>0){F&&V&&e.texStorage2D(i.TEXTURE_2D,$,Lt,I[0].width,I[0].height);for(let rt=0,xt=I.length;rt<xt;rt++)H=I[rt],F?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,H.width,H.height,kt,Y,H.data):e.texImage2D(i.TEXTURE_2D,rt,Lt,H.width,H.height,0,kt,Y,H.data);b.generateMipmaps=!1}else F?(V&&e.texStorage2D(i.TEXTURE_2D,$,Lt,Ct.width,Ct.height),pt&&$t(b,Ct,kt,Y)):e.texImage2D(i.TEXTURE_2D,0,Lt,Ct.width,Ct.height,0,kt,Y,Ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&V&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$,Lt,I[0].width,I[0].height,Ct.depth);for(let rt=0,xt=I.length;rt<xt;rt++)if(H=I[rt],b.format!==Ki)if(kt!==null)if(F){if(pt)if(b.layerUpdates.size>0){let Et=yf(H.width,H.height,b.format,b.type);for(let st of b.layerUpdates){let nt=H.data.subarray(st*Et/H.data.BYTES_PER_ELEMENT,(st+1)*Et/H.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,st,H.width,H.height,1,kt,nt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,H.width,H.height,Ct.depth,kt,H.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Lt,H.width,H.height,Ct.depth,0,H.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,H.width,H.height,Ct.depth,kt,Y,H.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Lt,H.width,H.height,Ct.depth,0,kt,Y,H.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{F&&V&&e.texStorage2D(i.TEXTURE_2D,$,Lt,I[0].width,I[0].height);for(let rt=0,xt=I.length;rt<xt;rt++)H=I[rt],b.format!==Ki?kt!==null?F?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,H.width,H.height,kt,H.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Lt,H.width,H.height,0,H.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,H.width,H.height,kt,Y,H.data):e.texImage2D(i.TEXTURE_2D,rt,Lt,H.width,H.height,0,kt,Y,H.data)}else if(b.isDataArrayTexture)if(F){if(V&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$,Lt,Ct.width,Ct.height,Ct.depth),pt)if(b.layerUpdates.size>0){let rt=yf(Ct.width,Ct.height,b.format,b.type);for(let xt of b.layerUpdates){let Et=Ct.data.subarray(xt*rt/Ct.data.BYTES_PER_ELEMENT,(xt+1)*rt/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,Ct.width,Ct.height,1,kt,Y,Et)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,kt,Y,Ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,Ct.width,Ct.height,Ct.depth,0,kt,Y,Ct.data);else if(b.isData3DTexture)F?(V&&e.texStorage3D(i.TEXTURE_3D,$,Lt,Ct.width,Ct.height,Ct.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,kt,Y,Ct.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,Ct.width,Ct.height,Ct.depth,0,kt,Y,Ct.data);else if(b.isFramebufferTexture){if(V)if(F)e.texStorage2D(i.TEXTURE_2D,$,Lt,Ct.width,Ct.height);else{let rt=Ct.width,xt=Ct.height;for(let Et=0;Et<$;Et++)e.texImage2D(i.TEXTURE_2D,Et,Lt,rt,xt,0,kt,Y,null),rt>>=1,xt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let rt=i.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),Ct.parentNode!==rt){rt.appendChild(Ct),m.add(b),rt.onpaint=xt=>{let Et=xt.changedElements;for(let st of m)Et.includes(st.image)&&(st.needsUpdate=!0)},rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Ct);else{let Et=i.RGBA,st=i.RGBA,nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Et,st,nt,Ct)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(I.length>0){if(F&&V){let rt=Zt(I[0]);e.texStorage2D(i.TEXTURE_2D,$,Lt,rt.width,rt.height)}for(let rt=0,xt=I.length;rt<xt;rt++)H=I[rt],F?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,kt,Y,H):e.texImage2D(i.TEXTURE_2D,rt,Lt,kt,Y,H);b.generateMipmaps=!1}else if(F){if(V){let rt=Zt(Ct);e.texStorage2D(i.TEXTURE_2D,$,Lt,rt.width,rt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,Y,Ct)}else e.texImage2D(i.TEXTURE_2D,0,Lt,kt,Y,Ct);M(b)&&b.mipmapsAutoUpdate===!0&&S(ht),Ot.__version=Rt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function fe(L,b,z){if(b.image.length!==6)return;let ht=Vt(L,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+z);let Rt=n.get(tt);if(tt.version!==Rt.__version||ht===!0){e.activeTexture(i.TEXTURE0+z);let Ot=qe.getPrimaries(qe.workingColorSpace),_t=b.colorSpace===_s?null:qe.getPrimaries(b.colorSpace),Ct=b.colorSpace===_s||Ot===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let kt=b.isCompressedTexture||b.image[0].isCompressedTexture,Y=b.image[0]&&b.image[0].isDataTexture,Lt=[];for(let st=0;st<6;st++)!kt&&!Y?Lt[st]=w(b.image[st],!0,s.maxCubemapSize):Lt[st]=Y?b.image[st].image:b.image[st],Lt[st]=Xt(b,Lt[st]);let H=Lt[0],I=r.convert(b.format,b.colorSpace),F=r.convert(b.type),V=d(b.internalFormat,I,F,b.normalized,b.colorSpace),pt=b.isVideoTexture!==!0,$=Rt.__version===void 0||ht===!0,rt=tt.dataReady,xt=_(b,H);Nt(i.TEXTURE_CUBE_MAP,b);let Et;if(b.isDepthTexture){if(V=v(b.format===ys,b.type),$)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,V,H.width,H.height);else for(let st=0;st<6;st++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,V,H.width,H.height,0,I,F,null)}else if(kt){pt&&$&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,V,H.width,H.height);for(let st=0;st<6;st++){Et=Lt[st].mipmaps;for(let nt=0;nt<Et.length;nt++){let bt=Et[nt];b.format!==Ki?I!==null?pt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,nt,0,0,bt.width,bt.height,I,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,nt,V,bt.width,bt.height,0,bt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,nt,0,0,bt.width,bt.height,I,F,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,nt,V,bt.width,bt.height,0,I,F,bt.data)}}}else{if(Et=b.mipmaps,pt&&$){Et.length>0&&xt++;let st=Zt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,V,st.width,st.height)}for(let st=0;st<6;st++)if(Y){pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Lt[st].width,Lt[st].height,I,F,Lt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,V,Lt[st].width,Lt[st].height,0,I,F,Lt[st].data);for(let nt=0;nt<Et.length;nt++){let gt=Et[nt].image[st].image;pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,nt+1,0,0,gt.width,gt.height,I,F,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,nt+1,V,gt.width,gt.height,0,I,F,gt.data)}}else{pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,I,F,Lt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,V,I,F,Lt[st]);for(let nt=0;nt<Et.length;nt++){let bt=Et[nt];pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,nt+1,0,0,I,F,bt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,nt+1,V,I,F,bt.image[st])}}}M(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Rt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Wt(L,b,z,ht,tt,Rt){let Ot=r.convert(z.format,z.colorSpace),_t=r.convert(z.type),Ct=d(z.internalFormat,Ot,_t,z.normalized,z.colorSpace),kt=n.get(b),Y=n.get(z);if(Y.__renderTarget=b,!kt.__hasExternalTextures){let Lt=Math.max(1,b.width>>Rt),H=Math.max(1,b.height>>Rt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Rt,Ct,Lt,H,b.depth,0,Ot,_t,null):e.texImage2D(tt,Rt,Ct,Lt,H,0,Ot,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Bt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,tt,Y.__webglTexture,0,se(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,tt,Y.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(L,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let ht=b.depthTexture,tt=ht&&ht.isDepthTexture?ht.type:null,Rt=v(b.stencilBuffer,tt),Ot=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Bt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(b),Rt,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(b),Rt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,L)}else{let ht=b.textures;for(let tt=0;tt<ht.length;tt++){let Rt=ht[tt],Ot=r.convert(Rt.format,Rt.colorSpace),_t=r.convert(Rt.type),Ct=d(Rt.internalFormat,Ot,_t,Rt.normalized,Rt.colorSpace);Bt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(b),Ct,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(b),Ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(L,b,z){let ht=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(b.depthTexture);tt.__renderTarget=b;let Rt=ht?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||Rt.width!==b.width||Rt.height!==b.height)&&(Rt.width=b.width,Rt.height=b.height,b.depthTexture.needsUpdate=!0),ht?Q(b.depthTexture,0):ct(b.depthTexture,0);let Ot=tt.__webglTexture,_t=se(b),Ct=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,kt=b.depthTexture.format===ys?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ps)Bt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,Ct,Ot,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,kt,Ct,Ot,0);else if(b.depthTexture.format===ys)Bt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,Ct,Ot,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,kt,Ct,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(L){let b=n.get(L),z=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let ht=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ht){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ht.removeEventListener("dispose",tt)};ht.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=ht}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let ht=0;ht<6;ht++)ne(b.__webglFramebuffer[ht],L,ht);else L.texture.mipmaps.length>0?ne(b.__webglFramebuffer[0],L,0):ne(b.__webglFramebuffer,L,0);else if(z){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]===void 0)b.__webglDepthbuffer[ht]=i.createRenderbuffer(),oe(b.__webglDepthbuffer[ht],L,!1);else{let tt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=b.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Rt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),oe(b.__webglDepthbuffer,L,!1);else{let tt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(L,b,z){let ht=n.get(L);b!==void 0&&Wt(ht.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ge(L)}function Se(L){let b=L.texture,z=n.get(L),ht=n.get(b);L.addEventListener("dispose",U),N(L);let tt=L.textures,Rt=L.isWebGLCubeRenderTarget===!0,Ot=tt.length>1;if(Ot||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=b.version,o.memory.textures++),Rt){z.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(b.mipmaps.length>0){z.__webglFramebuffer[_t]=[];for(let Ct=0;Ct<b.mipmaps.length;Ct++)z.__webglFramebuffer[_t][Ct]=i.createFramebuffer()}else z.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let _t=0;_t<b.mipmaps.length;_t++)z.__webglFramebuffer[_t]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let _t=0,Ct=tt.length;_t<Ct;_t++){let kt=n.get(tt[_t]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Bt(L)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let _t=0;_t<tt.length;_t++){let Ct=tt[_t];z.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[_t]);let kt=r.convert(Ct.format,Ct.colorSpace),Y=r.convert(Ct.type),Lt=d(Ct.internalFormat,kt,Y,Ct.normalized,Ct.colorSpace,L.isXRRenderTarget===!0),H=se(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,Lt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,z.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,b);for(let _t=0;_t<6;_t++)if(b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)Wt(z.__webglFramebuffer[_t][Ct],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct);else Wt(z.__webglFramebuffer[_t],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);M(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Ot){for(let _t=0,Ct=tt.length;_t<Ct;_t++){let kt=tt[_t],Y=n.get(kt),Lt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Lt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,Y.__webglTexture),Nt(Lt,kt),Wt(z.__webglFramebuffer,L,kt,i.COLOR_ATTACHMENT0+_t,Lt,0),M(kt)&&S(Lt)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(_t=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,ht.__webglTexture),Nt(_t,b),b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)Wt(z.__webglFramebuffer[Ct],L,b,i.COLOR_ATTACHMENT0,_t,Ct);else Wt(z.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,_t,0);M(b)?S(_t):b.mipmaps.length>0&&i.texParameteri(_t,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&ge(L)}function Z(L){let b=L.textures;for(let z=0,ht=b.length;z<ht;z++){let tt=b[z];if(M(tt)&&tt.mipmapsAutoUpdate===!0){let Rt=T(L),Ot=n.get(tt).__webglTexture;e.bindTexture(Rt,Ot),S(Rt),e.unbindTexture()}}}let ye=[];function pe(L){if(L.samples>0){if(Bt(L)===!1){let b=L.textures,z=L.width,ht=L.height,tt=i.COLOR_BUFFER_BIT,Rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(L),_t=b.length>1;if(_t)for(let kt=0;kt<b.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let kt=0;kt<b.length;kt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[kt]);let Y=n.get(b[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,z,ht,0,0,z,ht,tt,i.NEAREST),l===!0&&(ye.length=0,ye.push(i.COLOR_ATTACHMENT0+kt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ye.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let kt=0;kt<b.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[kt]);let Y=n.get(b[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,Y,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function se(L){return Math.min(s.maxSamples,L.samples)}function Bt(L){let b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function It(L){let b=o.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Xt(L,b){let z=L.colorSpace,ht=L.format,tt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||z!==qo&&z!==_s&&(qe.getTransfer(z)===rn?(ht!==Ki||tt!==ii)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",z)),b}function Zt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=vt,this.resetTextureUnits=k,this.getTextureUnits=D,this.setTextureUnits=wt,this.setTexture2D=ct,this.setTexture2DArray=ot,this.setTexture3D=Pt,this.setTextureCube=Q,this.rebindTextures=de,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=Bt,this.dispose=B}function LM(i,t){function e(n,s=_s){let r,o=qe.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ef)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qu)return i.BYTE;if(n===tf)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===Cc)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Ui)return i.FLOAT;if(n===wi)return i.HALF_FLOAT;if(n===sf)return i.ALPHA;if(n===rf)return i.RGB;if(n===Ki)return i.RGBA;if(n===ps)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===Ws)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===Aa||n===Ea||n===Ca||n===Ra)if(o===rn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uc||n===Fc||n===Oc||n===Bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===kc||n===Gc||n===Hc||n===Vc||n===Pa||n===Wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===kc)return o===rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hc)return r.COMPRESSED_R11_EAC;if(n===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xc||n===Yc||n===qc||n===Kc||n===Zc||n===$c||n===Jc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$c)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rh||n===oh||n===ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rh)return o===rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===ch||n===Ia||n===hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var DM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NM=`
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

}`,Df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:DM,fragmentShader:NM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nf=class extends Yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,m=null,u=null,p=null,f=null,y=typeof XRWebGLBinding<"u",x=new Df,g={},w=e.getContextAttributes(),M=null,S=null,T=[],d=[],v=new Jt,_=null,N=null,C=new zn;C.viewport=new en;let P=new zn;P.viewport=new en;let U=[C,P],G=new bc,R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let ct=T[lt];return ct===void 0&&(ct=new Zr,T[lt]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(lt){let ct=T[lt];return ct===void 0&&(ct=new Zr,T[lt]=ct),ct.getGripSpace()},this.getHand=function(lt){let ct=T[lt];return ct===void 0&&(ct=new Zr,T[lt]=ct),ct.getHandSpace()};function W(lt){let ct=d.indexOf(lt.inputSource);if(ct===-1)return;let ot=T[ct];ot!==void 0&&(ot.update(lt.inputSource,lt.frame,c||o),ot.dispatchEvent({type:lt.type,data:lt.inputSource}))}function j(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",at);for(let lt=0;lt<T.length;lt++){let ct=d[lt];ct!==null&&(d[lt]=null,T[lt].disconnect(ct))}R=null,B=null,x.reset();for(let lt in g)delete g[lt];if(t.setRenderTarget(M),p=null,u=null,m=null,s=null,S=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(v.width,v.height,!1),N!==null){let lt=N.camera;lt.fov=N.fov,lt.zoom=N.zoom,lt.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",j),s.addEventListener("inputsourceschange",at),w.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Pt=null,Q=null;w.depth&&(Q=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=w.stencil?ys:ps,Pt=w.stencil?pr:qi);let zt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Zn(u.textureWidth,u.textureHeight,{format:Ki,type:ii,depthTexture:new gs(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Zn(p.framebufferWidth,p.framebufferHeight,{format:Ki,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function at(lt){for(let ct=0;ct<lt.removed.length;ct++){let ot=lt.removed[ct],Pt=d.indexOf(ot);Pt>=0&&(d[Pt]=null,T[Pt].disconnect(ot))}for(let ct=0;ct<lt.added.length;ct++){let ot=lt.added[ct],Pt=d.indexOf(ot);if(Pt===-1){for(let zt=0;zt<T.length;zt++)if(zt>=d.length){d.push(ot),Pt=zt;break}else if(d[zt]===null){d[zt]=ot,Pt=zt;break}if(Pt===-1)break}let Q=T[Pt];Q&&Q.connect(ot)}}function J(lt,ct){ct===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(ct.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let ct=lt.near,ot=lt.far;x.texture!==null&&(x.depthNear>0&&(ct=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),G.near=P.near=C.near=ct,G.far=P.far=C.far=ot,(R!==G.near||B!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),R=G.near,B=G.far),G.layers.mask=lt.layers.mask|6,C.layers.mask=G.layers.mask&-5,P.layers.mask=G.layers.mask&-3;let Pt=lt.parent,Q=G.cameras;J(G,Pt);for(let zt=0;zt<Q.length;zt++)J(Q[zt],Pt);G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&lt.isPerspectiveCamera&&(N={camera:lt,fov:lt.fov,zoom:lt.zoom}),k(lt,G,Pt)};function k(lt,ct,ot){ot===null?lt.matrix.copy(ct.matrixWorld):(lt.matrix.copy(ot.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(ct.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(ct.projectionMatrix),lt.projectionMatrixInverse.copy(ct.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Yr*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(lt){l=lt,u!==null&&(u.fixedFoveation=lt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=lt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(G)},this.getCameraTexture=function(lt){return g[lt]};let D=null;function wt(lt,ct){if(h=ct.getViewerPose(c||o),f=ct,h!==null){let ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Pt=!1;ot.length!==G.cameras.length&&(G.cameras.length=0,Pt=!0);for(let Ut=0;Ut<ot.length;Ut++){let Nt=ot[Ut],Vt=null;if(p!==null)Vt=p.getViewport(Nt);else{let $t=m.getViewSubImage(u,Nt);Vt=$t.viewport,Ut===0&&(t.setRenderTargetTextures(S,$t.colorTexture,$t.depthStencilTexture),t.setRenderTarget(S))}let Ft=U[Ut];Ft===void 0&&(Ft=new zn,Ft.layers.enable(Ut),Ft.viewport=new en,U[Ut]=Ft),Ft.matrix.fromArray(Nt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Nt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Ut===0&&(G.matrix.copy(Ft.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Pt===!0&&G.cameras.push(Ft)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();let Ut=m.getDepthInformation(ot[0]);Ut&&Ut.isValid&&Ut.texture&&x.init(Ut,s.renderState)}if(Q&&Q.includes("camera-access")&&y){t.state.unbindTexture(),m=n.getBinding();for(let Ut=0;Ut<ot.length;Ut++){let Nt=ot[Ut].camera;if(Nt){let Vt=g[Nt];Vt||(Vt=new sa,g[Nt]=Vt);let Ft=m.getCameraImage(Nt);Vt.sourceTexture=Ft}}}}for(let ot=0;ot<T.length;ot++){let Pt=d[ot],Q=T[ot];Pt!==null&&Q!==void 0&&Q.update(Pt,ct,c||o)}D&&D(lt,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),f=null}let vt=new T0;vt.setAnimationLoop(wt),this.setAnimationLoop=function(lt){D=lt},this.dispose=function(){}}},UM=new Pe,U0=new De;U0.set(-1,0,0,0,1,0,0,0,1);function FM(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,gf(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,w,M,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),m(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),u(x,g),g.isMeshPhysicalMaterial&&p(x,g,S)):g.isMeshMatcapMaterial?(r(x,g),f(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),y(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,w,M):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===$n&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===$n&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let w=t.get(g),M=w.envMap,S=w.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(UM.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(U0),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,w,M){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*w,x.scale.value=M*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function m(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function u(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function p(x,g,w){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$n&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function f(x,g){g.matcap&&(x.matcap.value=g.matcap)}function y(x,g){let w=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function OM(i,t,e,n){let s={},r={};function o(w,M){let S=M.program;n.uniformBlockBinding(w,S,s[w.id])}function a(w,M){let S=s[w.id];S===void 0&&(f(w),S=l(w),s[w.id]=S,w.addEventListener("dispose",x));let T=M.program;n.updateUBOMapping(w,T);let d=t.render.frame;r[w.id]!==d&&(c(w),r[w.id]=d)}function l(w){let M=i.createBuffer(),S=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(w){let M=s[w.id],S=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let d=0,v=S.length;d<v;d++){let _=S[d];if(Array.isArray(_))for(let N=0,C=_.length;N<C;N++)h(_[N],d,N,T);else h(_,d,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,M,S,T){if(u(w,M,S,T)===!0){let d=w.__offset,v=w.value;if(Array.isArray(v)){let _=0;for(let N=0;N<v.length;N++){let C=v[N],P=y(C,!0);m(C,w.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,d,w.__data)}}function m(w,M,S){typeof w=="number"||typeof w=="boolean"?M[S]=w:w.isMatrix3?(M[S]=w.elements[0],M[S+1]=w.elements[1],M[S+2]=w.elements[2],M[S+3]=0,M[S+4]=w.elements[3],M[S+5]=w.elements[4],M[S+6]=w.elements[5],M[S+7]=0,M[S+8]=w.elements[6],M[S+9]=w.elements[7],M[S+10]=w.elements[8],M[S+11]=0):ArrayBuffer.isView(w)?M.set(w.subarray(0,M.length-S),S):w.toArray(M,S)}function u(w,M,S,T){let d=w.value,v=M+"_"+S;if(Array.isArray(d)){T[v]===void 0&&(T[v]=[]);let _=T[v],N=!1;for(let C=0;C<d.length;C++)p(d[C],_,C)===!0&&(N=!0);return N}return p(d,T,v)}function p(w,M,S){if(M[S]===void 0)return typeof w=="number"||typeof w=="boolean"?M[S]=w:ArrayBuffer.isView(w)?M[S]=w.slice():M[S]=w.clone(),!0;{let T=M[S];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return M[S]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(T.equals(w)===!1)return T.copy(w),!0}}return!1}function f(w){let M=w.uniforms,S=0,T=16;for(let v=0,_=M.length;v<_;v++){let N=Array.isArray(M[v])?M[v]:[M[v]];for(let C=0,P=N.length;C<P;C++){let U=N[C],G=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(M[v])||Array.isArray(U.value),B=S;for(let j=0,at=G.length;j<at;j++){let J=G[j],k=y(J,R),D=S%T,wt=D%k.boundary,vt=D+wt;S+=wt,vt!==0&&T-vt<k.storage&&(S+=T-vt),j===0&&(B=S),S+=k.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((S-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let d=S%T;return d>0&&(S+=T-d),w.__size=S,w.__cache={},this}function y(w,M){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=16,S.storage=48):w.isMatrix4?(S.boundary=16,S.storage=64):w.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(S.boundary=16,S.storage=w.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",w),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(w){let M=w.target;M.removeEventListener("dispose",x),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:g}}var BM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function zM(){return es===null&&(es=new lr(BM,16,16,Ws,wi),es.name="DFG_LUT",es.minFilter=Pn,es.magFilter=Pn,es.wrapS=_i,es.wrapT=_i,es.generateMipmaps=!1,es.needsUpdate=!0),es}var mh=class{constructor(t={}){let{canvas:e=Xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ii}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let y=p,x=new Set([Nc,Dc,Lc]),g=new Set([ii,qi,lo,pr,Rc,Pc]),w=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,d=null,v=[],_=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,U=null,G=null,R=null,B=null;this._outputColorSpace=$e;let W=0,j=0,at=null,J=-1,k=null,D=new en,wt=new en,vt=null,lt=new qt(0),ct=0,ot=e.width,Pt=e.height,Q=1,zt=null,ee=null,Ut=new en(0,0,ot,Pt),Nt=new en(0,0,ot,Pt),Vt=!1,Ft=new ts,$t=new nc,he=!1,fe=!1,Wt=new Pe,oe=new X,ne=new en,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function Se(){return at===null?Q:1}let Z=n;function ye(A,et){return e.getContext(A,et)}let pe,se,Bt,It,Xt,Zt,L,b,z,ht,tt,Rt,Ot,_t,Ct,kt,Y,Lt,H,I,F,V,pt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",st,!1),Z===null){let et="webgl2";if(Z=ye(et,A),Z===null)throw ye(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$()}catch(A){throw e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Re("WebGLRenderer: "+A.message),A}function $(){pe=new $1(Z),pe.init(),F=new LM(Z,pe),se=new z1(Z,pe,t,F),Bt=new PM(Z,pe),se.reversedDepthBuffer&&u&&Bt.buffers.depth.setReversed(!0),G=Z.createFramebuffer(),R=Z.createFramebuffer(),B=Z.createFramebuffer(),It=new Q1(Z),Xt=new gM,Zt=new IM(Z,pe,Bt,Xt,se,F,It),L=new Z1(C),b=new ex(Z),V=new O1(Z,b),z=new J1(Z,b,It,V),ht=new e_(Z,z,b,V,It),Lt=new t_(Z,se,Zt),Ct=new k1(Xt),tt=new mM(C,L,pe,se,V,Ct),Rt=new FM(C,Xt),Ot=new xM,_t=new wM(pe),Y=new F1(C,L,Bt,ht,f,l),kt=new RM(C,ht,se),pt=new OM(Z,It,se,Bt),H=new B1(Z,pe,It),I=new j1(Z,pe,It),It.programs=tt.programs,C.capabilities=se,C.extensions=pe,C.properties=Xt,C.renderLists=Ot,C.shadowMap=kt,C.state=Bt,C.info=It}y!==ii&&(N=new i_(y,e.width,e.height,a,s,r));let rt=new Nf(C,Z);this.xr=rt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let A=pe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A!==void 0&&(Q=A,this.setSize(ot,Pt,!1))},this.getSize=function(A){return A.set(ot,Pt)},this.setSize=function(A,et,Tt=!0){if(rt.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=A,Pt=et,e.width=Math.floor(A*Q),e.height=Math.floor(et*Q),Tt===!0&&(e.style.width=A+"px",e.style.height=et+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,A,et)},this.getDrawingBufferSize=function(A){return A.set(ot*Q,Pt*Q).floor()},this.setDrawingBufferSize=function(A,et,Tt){ot=A,Pt=et,Q=Tt,e.width=Math.floor(A*Tt),e.height=Math.floor(et*Tt),this.setViewport(0,0,A,et)},this.setEffects=function(A){if(y===ii){Re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let et=0;et<A.length;et++)if(A[et].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(Ut)},this.setViewport=function(A,et,Tt,Mt){A.isVector4?Ut.set(A.x,A.y,A.z,A.w):Ut.set(A,et,Tt,Mt),Bt.viewport(D.copy(Ut).multiplyScalar(Se()).round())},this.getScissor=function(A){return A.copy(Nt)},this.setScissor=function(A,et,Tt,Mt){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,et,Tt,Mt),Bt.scissor(wt.copy(Nt).multiplyScalar(Se()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(A){Bt.setScissorTest(Vt=A)},this.setOpaqueSort=function(A){zt=A},this.setTransparentSort=function(A){ee=A},this.getClearColor=function(A){return A.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(A=!0,et=!0,Tt=!0){let Mt=0;if(A){let St=!1;if(at!==null){let jt=at.texture.format;St=x.has(jt)}if(St){let jt=at.texture.type,me=g.has(jt),Qt=Y.getClearColor(),ce=Y.getClearAlpha(),Me=Qt.r,Ce=Qt.g,Ve=Qt.b;me?(w[0]=Me,w[1]=Ce,w[2]=Ve,w[3]=ce,Z.clearBufferuiv(Z.COLOR,0,w)):(M[0]=Me,M[1]=Ce,M[2]=Ve,M[3]=ce,Z.clearBufferiv(Z.COLOR,0,M))}else Mt|=Z.COLOR_BUFFER_BIT}et&&(Mt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Tt&&(Mt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Mt!==0&&Z.clear(Mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Y.dispose(),Ot.dispose(),_t.dispose(),Zt.dispose(),Xt.dispose(),L.dispose(),ht.dispose(),z.dispose(),V.dispose(),pt.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",dt),rt.removeEventListener("sessionend",q),it.stop()};function xt(A){A.preventDefault(),$o("WebGLRenderer: Context Lost."),P=!0}function Et(){$o("WebGLRenderer: Context Restored."),P=!1;let A=It.autoReset,et=kt.enabled,Tt=kt.autoUpdate,Mt=kt.needsUpdate,St=kt.type;$(),It.autoReset=A,kt.enabled=et,kt.autoUpdate=Tt,kt.needsUpdate=Mt,kt.type=St}function st(A){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function nt(A){let et=A.target;et.removeEventListener("dispose",nt),bt(et)}function bt(A){gt(A),Xt.remove(A)}function gt(A){let et=Xt.get(A).programs;et!==void 0&&(et.forEach(function(Tt){tt.releaseProgram(Tt)}),A.isShaderMaterial&&tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,et,Tt,Mt,St,jt){et===null&&(et=ge);let me=St.isMesh&&St.matrixWorld.determinantAffine()<0,Qt=He(A,et,Tt,Mt,St);Bt.setMaterial(Mt,me);let ce=Tt.index,Me=1;if(Mt.wireframe===!0){if(ce=z.getWireframeAttribute(Tt),ce===void 0)return;Me=2}let Ce=Tt.drawRange,Ve=Tt.attributes.position,_e=Ce.start*Me,Te=(Ce.start+Ce.count)*Me;jt!==null&&(_e=Math.max(_e,jt.start*Me),Te=Math.min(Te,(jt.start+jt.count)*Me)),ce!==null?(_e=Math.max(_e,0),Te=Math.min(Te,ce.count)):Ve!=null&&(_e=Math.max(_e,0),Te=Math.min(Te,Ve.count));let En=Te-_e;if(En<0||En===1/0)return;V.setup(St,Mt,Qt,Tt,ce);let je,tn=H;if(ce!==null&&(je=b.get(ce),tn=I,tn.setIndex(je)),St.isMesh)Mt.wireframe===!0?(Bt.setLineWidth(Mt.wireframeLinewidth*Se()),tn.setMode(Z.LINES)):tn.setMode(Z.TRIANGLES);else if(St.isLine){let vn=Mt.linewidth;vn===void 0&&(vn=1),Bt.setLineWidth(vn*Se()),St.isLineSegments?tn.setMode(Z.LINES):St.isLineLoop?tn.setMode(Z.LINE_LOOP):tn.setMode(Z.LINE_STRIP)}else St.isPoints?tn.setMode(Z.POINTS):St.isSprite&&tn.setMode(Z.TRIANGLES);if(St.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))tn.renderMultiDraw(St._multiDrawStarts,St._multiDrawCounts,St._multiDrawCount);else{let vn=St._multiDrawStarts,xe=St._multiDrawCounts,Wn=St._multiDrawCount,Ze=ce?b.get(ce).bytesPerElement:1,Fn=Xt.get(Mt).currentProgram.getUniforms();for(let On=0;On<Wn;On++)Fn.setValue(Z,"_gl_DrawID",On),tn.render(vn[On]/Ze,xe[On])}else if(St.isInstancedMesh)tn.renderInstances(_e,En,St.count);else if(Tt.isInstancedBufferGeometry){let vn=Tt._maxInstanceCount!==void 0?Tt._maxInstanceCount:1/0,xe=Math.min(Tt.instanceCount,vn);tn.renderInstances(_e,En,xe)}else tn.render(_e,En)};function Ht(A,et,Tt,Mt){U!==null&&A.isNodeMaterial&&U.setObject(Mt,A),he===!0&&Ct.setState(A,Tt,!1),A.transparent===!0&&A.side===Xe&&A.forceSinglePass===!1?(A.side=$n,A.needsUpdate=!0,ve(A,et,Mt),A.side=kn,A.needsUpdate=!0,ve(A,et,Mt),A.side=Xe):ve(A,et,Mt)}this.compile=function(A,et,Tt=null){Tt===null&&(Tt=A),U!==null&&U.renderStart(A,et,Tt),d=_t.get(Tt),d.init(et),_.push(d),Tt.traverseVisible(function(St){St.isLight&&St.layers.test(et.layers)&&(d.pushLight(St),St.castShadow&&d.pushShadow(St))}),A!==Tt&&A.traverseVisible(function(St){St.isLight&&St.layers.test(et.layers)&&(d.pushLight(St),St.castShadow&&d.pushShadow(St))}),d.setupLights(),U!==null&&U.updateLights(d.state.lightsArray),fe=this.localClippingEnabled,he=Ct.init(this.clippingPlanes,fe),he===!0&&Ct.setGlobalState(this.clippingPlanes,et),U!==null&&kt.render(d.state.shadowsArray,Tt,et);let Mt=new Set;return A.traverse(function(St){if(!(St.isMesh||St.isPoints||St.isLine||St.isSprite))return;let jt=St.material;if(jt)if(Array.isArray(jt))for(let me=0;me<jt.length;me++){let Qt=jt[me];Ht(Qt,Tt,et,St),Mt.add(Qt)}else Ht(jt,Tt,et,St),Mt.add(jt)}),d=_.pop(),U!==null&&U.renderEnd(),Mt},this.compileAsync=function(A,et,Tt=null){let Mt=this.compile(A,et,Tt);return new Promise(St=>{function jt(){if(Mt.forEach(function(me){let ce=Xt.get(me).currentProgram;(ce===void 0||ce.isReady())&&Mt.delete(me)}),Mt.size===0){St(A);return}setTimeout(jt,10)}pe.get("KHR_parallel_shader_compile")!==null?jt():setTimeout(jt,10)})};let ft=null;function K(A){ft&&ft(A)}function dt(){it.stop()}function q(){it.start()}let it=new T0;it.setAnimationLoop(K),typeof self<"u"&&it.setContext(self),this.setAnimationLoop=function(A){ft=A,rt.setAnimationLoop(A),A===null?it.stop():it.start()},rt.addEventListener("sessionstart",dt),rt.addEventListener("sessionend",q),this.render=function(A,et){if(et!==void 0&&et.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(A,et);let Tt=rt.enabled===!0&&rt.isPresenting===!0,Mt=N!==null&&(at===null||Tt)&&N.begin(C,at);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(et),et=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,et,at),d=_t.get(A,_.length),d.init(et),d.state.textureUnits=Zt.getTextureUnits(),_.push(d),Wt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?$t.setFromArrayCamera(et):Ft.setFromProjectionMatrix(Wt,Ci,et.reversedDepth),fe=this.localClippingEnabled,he=Ct.init(this.clippingPlanes,fe),T=Ot.get(A,v.length),T.init(),v.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let me=C.xr.getDepthSensingMesh();me!==null&&Dt(me,et,-1/0,C.sortObjects)}Dt(A,et,0,C.sortObjects),T.finish(),U!==null&&U.updateLights(d.state.lightsArray),C.sortObjects===!0&&T.sort(zt,ee),de=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,de&&Y.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),he===!0&&Ct.beginShadows();let St=d.state.shadowsArray;if(kt.render(St,A,et),he===!0&&Ct.endShadows(),(Mt&&N.hasRenderPass())===!1){let me=T.opaque,Qt=T.transmissive;if(d.setupLights(),et.isArrayCamera){let ce=et.cameras;if(Qt.length>0)for(let Me=0,Ce=ce.length;Me<Ce;Me++){let Ve=ce[Me];te(me,Qt,A,Ve)}de&&Y.render(A);for(let Me=0,Ce=ce.length;Me<Ce;Me++){let Ve=ce[Me];Yt(T,A,Ve,Ve.viewport)}}else Qt.length>0&&te(me,Qt,A,et),de&&Y.render(A),Yt(T,A,et)}at!==null&&j===0&&(Zt.updateMultisampleRenderTarget(at),Zt.updateRenderTargetMipmap(at)),Mt&&N.end(C),A.isScene===!0&&A.onAfterRender(C,A,et),V.resetDefaultState(),J=-1,k=null,_.pop(),_.length>0?(d=_[_.length-1],Zt.setTextureUnits(d.state.textureUnits),he===!0&&Ct.setGlobalState(C.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,U!==null&&U.renderEnd()};function Dt(A,et,Tt,Mt){if(A.visible===!1)return;if(A.layers.test(et.layers)){if(A.isGroup)Tt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(et);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){let me=et.isArrayCamera?$t:Ft;if(!A.frustumCulled||A.intersectsFrustum(me)){Mt&&ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Wt);let Qt=ht.update(A),ce=A.material;ce.visible&&T.push(A,Qt,ce,Tt,ne.z,null,et)}}else if(A.isMesh||A.isLine||A.isPoints){let me=et.isArrayCamera?$t:Ft;if(!A.frustumCulled||A.intersectsFrustum(me)){let Qt=ht.update(A),ce=A.material;if(Mt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ne.copy(A.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),ne.copy(Qt.boundingSphere.center)),ne.applyMatrix4(A.matrixWorld).applyMatrix4(Wt)),Array.isArray(ce)){let Me=Qt.groups;for(let Ce=0,Ve=Me.length;Ce<Ve;Ce++){let _e=Me[Ce],Te=ce[_e.materialIndex];Te&&Te.visible&&T.push(A,Qt,Te,Tt,ne.z,_e,et)}}else ce.visible&&T.push(A,Qt,ce,Tt,ne.z,null,et)}}}let jt=A.children;for(let me=0,Qt=jt.length;me<Qt;me++)Dt(jt[me],et,Tt,Mt)}function Yt(A,et,Tt,Mt){let{opaque:St,transmissive:jt,transparent:me}=A;d.setupLightsView(Tt),he===!0&&Ct.setGlobalState(C.clippingPlanes,Tt),Mt&&Bt.viewport(D.copy(Mt)),St.length>0&&ae(St,et,Tt),jt.length>0&&ae(jt,et,Tt),me.length>0&&ae(me,et,Tt),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function te(A,et,Tt,Mt){if((Tt.isScene===!0?Tt.overrideMaterial:null)!==null)return;if(d.state.transmissionRenderTarget[Mt.id]===void 0){let _e=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");d.state.transmissionRenderTarget[Mt.id]=new Zn(1,1,{generateMipmaps:!0,type:_e?wi:ii,minFilter:xs,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let jt=d.state.transmissionRenderTarget[Mt.id],me=Mt.viewport||D;jt.setSize(me.z*C.transmissionResolutionScale,me.w*C.transmissionResolutionScale);let Qt=C.getRenderTarget(),ce=C.getActiveCubeFace(),Me=C.getActiveMipmapLevel();C.setRenderTarget(jt),C.getClearColor(lt),ct=C.getClearAlpha(),ct<1&&C.setClearColor(16777215,.5),C.clear(),de&&Y.render(Tt);let Ce=C.toneMapping;C.toneMapping=Ni;let Ve=Mt.viewport;if(Mt.viewport!==void 0&&(Mt.viewport=void 0),d.setupLightsView(Mt),he===!0&&Ct.setGlobalState(C.clippingPlanes,Mt),ae(A,Tt,Mt),Zt.updateMultisampleRenderTarget(jt),Zt.updateRenderTargetMipmap(jt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let Te=0,En=et.length;Te<En;Te++){let je=et[Te],{object:tn,geometry:vn,material:xe,group:Wn}=je;if(xe.side===Xe&&tn.layers.test(Mt.layers)){let Ze=xe.side;xe.side=$n,xe.needsUpdate=!0,Kt(tn,Tt,Mt,vn,xe,Wn),xe.side=Ze,xe.needsUpdate=!0,_e=!0}}_e===!0&&(Zt.updateMultisampleRenderTarget(jt),Zt.updateRenderTargetMipmap(jt))}C.setRenderTarget(Qt,ce,Me),C.setClearColor(lt,ct),Ve!==void 0&&(Mt.viewport=Ve),C.toneMapping=Ce}function ae(A,et,Tt){let Mt=et.isScene===!0?et.overrideMaterial:null;for(let St=0,jt=A.length;St<jt;St++){let me=A[St],{object:Qt,geometry:ce,group:Me}=me,Ce=me.material;Ce.allowOverride===!0&&Mt!==null&&(Ce=Mt),Qt.layers.test(Tt.layers)&&Kt(Qt,et,Tt,ce,Ce,Me)}}function Kt(A,et,Tt,Mt,St,jt){U!==null&&St.isNodeMaterial&&U.setObject(A,St),A.onBeforeRender(C,et,Tt,Mt,St,jt),A.modelViewMatrix.multiplyMatrices(Tt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),St.onBeforeRender(C,et,Tt,Mt,A,jt),St.transparent===!0&&St.side===Xe&&St.forceSinglePass===!1?(St.side=$n,St.needsUpdate=!0,C.renderBufferDirect(Tt,et,Mt,St,A,jt),St.side=kn,St.needsUpdate=!0,C.renderBufferDirect(Tt,et,Mt,St,A,jt),St.side=Xe):C.renderBufferDirect(Tt,et,Mt,St,A,jt),A.onAfterRender(C,et,Tt,Mt,St,jt)}function ie(A){let et=0;for(let Tt of A)Tt.texture!==null&&et++;return et}function ve(A,et,Tt){et.isScene!==!0&&(et=ge);let Mt=Xt.get(A),St=d.state.lights,jt=d.state.shadowsArray,me=St.state.version,Qt=tt.getParameters(A,St.state,jt,et,Tt,d.state.lightProbeGridArray),ce=tt.getProgramCacheKey(Qt),Me=Mt.programs;Mt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?et.environment:null,Mt.fog=et.fog;let Ce=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Mt.envMap=L.get(A.envMap||Mt.environment,Ce),Mt.envMapRotation=Mt.environment!==null&&A.envMap===null?et.environmentRotation:A.envMapRotation,Me===void 0&&(A.addEventListener("dispose",nt),Me=new Map,Mt.programs=Me,Mt.programVariants=new Map);let Ve=Me.get(ce);if(Ve!==void 0){if(Mt.currentProgram===Ve&&Mt.lightsStateVersion===me)return Be(A,Qt),Ve}else Qt.uniforms=tt.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,Tt,Qt),A.onBeforeCompile(Qt,C),Ve=tt.acquireProgram(Qt,ce),Me.set(ce,Ve),Mt.uniforms=Qt.uniforms;let _e=Mt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(_e.clippingPlanes=Ct.uniform),Be(A,Qt),Mt.needsLights=An(A),Mt.lightsStateVersion=me,Mt.needsLights&&(_e.ambientLightColor.value=St.state.ambient,_e.lightProbe.value=St.state.probe,_e.sunLights.value=St.state.sun,_e.sunLightShadows.value=St.state.sunShadow,_e.directionalLights.value=St.state.directional,_e.directionalLightShadows.value=St.state.directionalShadow,_e.spotLights.value=St.state.spot,_e.spotLightShadows.value=St.state.spotShadow,_e.rectAreaLights.value=St.state.rectArea,_e.ltc_1.value=St.state.rectAreaLTC1,_e.ltc_2.value=St.state.rectAreaLTC2,_e.pointLights.value=St.state.point,_e.pointLightShadows.value=St.state.pointShadow,_e.hemisphereLights.value=St.state.hemi,_e.sunShadowMatrix.value=St.state.sunShadowMatrix,_e.sunShadowCascade.value=St.state.sunShadowCascade,_e.directionalShadowMatrix.value=St.state.directionalShadowMatrix,_e.spotLightMatrix.value=St.state.spotLightMatrix,_e.spotLightMap.value=St.state.spotLightMap,_e.pointShadowMatrix.value=St.state.pointShadowMatrix),Mt.numLightProbeGrids=ie(d.state.lightProbeGridArray),Mt.currentProgram=Ve,Mt.uniformsList=null,Ve}function be(A,et,Tt,Mt,St){let jt=Xt.get(A),me=jt.currentProgram.id+","+Mt+","+St,Qt=jt.programVariants.get(me);return Qt===void 0?(Qt=ve(A,et,Tt),jt.programVariants.set(me,Qt)):(jt.currentProgram=Qt,jt.uniformsList=null,jt.outputColorSpace=Mt,jt.toneMapping=St),Qt}function we(A){if(A.uniformsList===null){let et=A.currentProgram.getUniforms();A.uniformsList=ho.seqWithValue(et.seq,A.uniforms)}return A.uniformsList}function Be(A,et){let Tt=Xt.get(A);Tt.outputColorSpace=et.outputColorSpace,Tt.batching=et.batching,Tt.batchingColor=et.batchingColor,Tt.instancing=et.instancing,Tt.instancingColor=et.instancingColor,Tt.instancingMorph=et.instancingMorph,Tt.skinning=et.skinning,Tt.morphTargets=et.morphTargets,Tt.morphNormals=et.morphNormals,Tt.morphColors=et.morphColors,Tt.morphTargetsCount=et.morphTargetsCount,Tt.numClippingPlanes=et.numClippingPlanes,Tt.numIntersection=et.numClipIntersection,Tt.vertexAlphas=et.vertexAlphas,Tt.vertexTangents=et.vertexTangents,Tt.toneMapping=et.toneMapping}function He(A,et,Tt,Mt,St){et.isScene!==!0&&(et=ge),Zt.resetTextureUnits();let jt=et.fog,me=Mt.isMeshStandardMaterial||Mt.isMeshLambertMaterial||Mt.isMeshPhongMaterial?et.environment:null,Qt=at===null?C.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:qe.workingColorSpace,ce=Mt.isMeshStandardMaterial||Mt.isMeshLambertMaterial&&!Mt.envMap||Mt.isMeshPhongMaterial&&!Mt.envMap,Me=L.get(Mt.envMap||me,ce),Ce=Mt.vertexColors===!0&&!!Tt.attributes.color&&Tt.attributes.color.itemSize===4,Ve=!!Tt.attributes.tangent&&(!!Mt.normalMap||Mt.anisotropy>0),_e=!!Tt.morphAttributes.position,Te=!!Tt.morphAttributes.normal,En=!!Tt.morphAttributes.color,je=Ni;Mt.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(je=C.toneMapping);let tn=Tt.morphAttributes.position||Tt.morphAttributes.normal||Tt.morphAttributes.color,vn=tn!==void 0?tn.length:0,xe=Xt.get(Mt),Wn=d.state.lights;if(he===!0&&(fe===!0||A!==k)){let on=A===k&&Mt.id===J;Ct.setState(Mt,A,on)}let Ze=!1,Fn=!1;Mt.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==Wn.state.version||St.isBatchedMesh&&xe.batching===!1||!St.isBatchedMesh&&xe.batching===!0||St.isBatchedMesh&&xe.batchingColor===!0&&St._colorsTexture===null||St.isBatchedMesh&&xe.batchingColor===!1&&St._colorsTexture!==null||St.isInstancedMesh&&xe.instancing===!1||!St.isInstancedMesh&&xe.instancing===!0||St.isSkinnedMesh&&xe.skinning===!1||!St.isSkinnedMesh&&xe.skinning===!0||St.isInstancedMesh&&xe.instancingColor===!0&&St.instanceColor===null||St.isInstancedMesh&&xe.instancingColor===!1&&St.instanceColor!==null||St.isInstancedMesh&&xe.instancingMorph===!0&&St.morphTexture===null||St.isInstancedMesh&&xe.instancingMorph===!1&&St.morphTexture!==null||xe.envMap!==Me||Mt.fog===!0&&xe.fog!==jt||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==Ct.numPlanes||xe.numIntersection!==Ct.numIntersection)||xe.vertexAlphas!==Ce||xe.vertexTangents!==Ve||xe.morphTargets!==_e||xe.morphNormals!==Te||xe.morphColors!==En||xe.morphTargetsCount!==vn||xe.numLightProbeGrids!==ie(d.state.lightProbeGridArray)?Ze=!0:(xe.outputColorSpace!==Qt||xe.toneMapping!==je)&&(Fn=!0):(Ze=!0,xe.__version=Mt.version);let On=xe.currentProgram;(Ze===!0||Fn===!0)&&(On=Fn===!0?be(Mt,et,St,Qt,je):ve(Mt,et,St),U&&Mt.isNodeMaterial&&U.onUpdateProgram(Mt,On,xe));let Zs=!1,jn=!1,$i=!1,Ye=On.getUniforms(),Sn=xe.uniforms;if(Bt.useProgram(On.program)&&(Zs=!0,jn=!0,$i=!0),Mt.id!==J&&(J=Mt.id,jn=!0),Zs||k!==A){Bt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ye.setValue(Z,"projectionMatrix",A.projectionMatrix),Ye.setValue(Z,"viewMatrix",A.matrixWorldInverse);let Rn=Ye.map.cameraPosition;Rn!==void 0&&Rn.setValue(Z,oe.setFromMatrixPosition(A.matrixWorld)),se.logarithmicDepthBuffer&&Ye.setValue(Z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Mt.isMeshPhongMaterial||Mt.isMeshToonMaterial||Mt.isMeshLambertMaterial||Mt.isMeshBasicMaterial||Mt.isMeshStandardMaterial||Mt.isShaderMaterial)&&Ye.setValue(Z,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,jn=!0,$i=!0)}if(xe.needsLights&&(Wn.state.sunShadowMap.length>0&&Ye.setValue(Z,"sunShadowMap",Wn.state.sunShadowMap,Zt),Wn.state.directionalShadowMap.length>0&&Ye.setValue(Z,"directionalShadowMap",Wn.state.directionalShadowMap,Zt),Wn.state.spotShadowMap.length>0&&Ye.setValue(Z,"spotShadowMap",Wn.state.spotShadowMap,Zt),Wn.state.pointShadowMap.length>0&&Ye.setValue(Z,"pointShadowMap",Wn.state.pointShadowMap,Zt)),St.isSkinnedMesh){Ye.setOptional(Z,St,"bindMatrix"),Ye.setOptional(Z,St,"bindMatrixInverse");let on=St.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Ye.setValue(Z,"boneTexture",on.boneTexture,Zt))}St.isBatchedMesh&&(Ye.setOptional(Z,St,"batchingTexture"),Ye.setValue(Z,"batchingTexture",St._matricesTexture,Zt),Ye.setOptional(Z,St,"batchingIdTexture"),Ye.setValue(Z,"batchingIdTexture",St._indirectTexture,Zt),Ye.setOptional(Z,St,"batchingColorTexture"),St._colorsTexture!==null&&Ye.setValue(Z,"batchingColorTexture",St._colorsTexture,Zt));let ri=Tt.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&Lt.update(St,Tt,On),(jn||xe.receiveShadow!==St.receiveShadow)&&(xe.receiveShadow=St.receiveShadow,Ye.setValue(Z,"receiveShadow",St.receiveShadow)),(Mt.isMeshStandardMaterial||Mt.isMeshLambertMaterial||Mt.isMeshPhongMaterial)&&Mt.envMap===null&&et.environment!==null&&(Sn.envMapIntensity.value=et.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=zM()),jn){if(Ye.setValue(Z,"toneMappingExposure",C.toneMappingExposure),xe.needsLights&&Qe(Sn,$i),jt&&Mt.fog===!0&&Rt.refreshFogUniforms(Sn,jt),Rt.refreshMaterialUniforms(Sn,Mt,Q,Pt,d.state.transmissionRenderTarget[A.id]),xe.needsLights&&xe.numLightProbeGrids>0){let on=S,Rn=0;for(let Fi of d.state.lightProbeGridArray)Fi.texture!==null&&(on.textures[Rn]=Fi.texture,on.min[Rn]=Fi.boundingBox.min,on.max[Rn]=Fi.boundingBox.max,on.resolution[Rn]=Fi.resolution,Rn++);for(let Fi in on)on[Fi].length=Rn;Sn.probesSH.value=on.textures,Sn.probesMin.value=on.min,Sn.probesMax.value=on.max,Sn.probesResolution.value=on.resolution}ho.upload(Z,we(xe),Sn,Zt)}if(Mt.isShaderMaterial&&Mt.uniformsNeedUpdate===!0&&(ho.upload(Z,we(xe),Sn,Zt),Mt.uniformsNeedUpdate=!1),Mt.isSpriteMaterial&&Ye.setValue(Z,"center",St.center),Ye.setValue(Z,"modelViewMatrix",St.modelViewMatrix),Ye.setValue(Z,"normalMatrix",St.normalMatrix),Ye.setValue(Z,"modelMatrix",St.matrixWorld),Mt.uniformsGroups!==void 0){let on=Mt.uniformsGroups;for(let Rn=0,Fi=on.length;Rn<Fi;Rn++){let vr=on[Rn];pt.update(vr,On),pt.bind(vr,On)}}return On}function Qe(A,et){A.ambientLightColor.needsUpdate=et,A.lightProbe.needsUpdate=et,A.sunLights.needsUpdate=et,A.sunLightShadows.needsUpdate=et,A.directionalLights.needsUpdate=et,A.directionalLightShadows.needsUpdate=et,A.pointLights.needsUpdate=et,A.pointLightShadows.needsUpdate=et,A.spotLights.needsUpdate=et,A.spotLightShadows.needsUpdate=et,A.rectAreaLights.needsUpdate=et,A.hemisphereLights.needsUpdate=et}function An(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(A,et,Tt){let Mt=Xt.get(A);Mt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Mt.__autoAllocateDepthBuffer===!1&&(Mt.__useRenderToTexture=!1),Xt.get(A.texture).__webglTexture=et,Xt.get(A.depthTexture).__webglTexture=Mt.__autoAllocateDepthBuffer?void 0:Tt,Mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,et){let Tt=Xt.get(A);Tt.__webglFramebuffer=et,Tt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(A,et=0,Tt=0){at=A,W=et,j=Tt;let Mt=null,St=!1,jt=!1;if(A){let Qt=Xt.get(A);if(Qt.__useDefaultFramebuffer!==void 0){Bt.bindFramebuffer(Z.FRAMEBUFFER,Qt.__webglFramebuffer),D.copy(A.viewport),wt.copy(A.scissor),vt=A.scissorTest,Bt.viewport(D),Bt.scissor(wt),Bt.setScissorTest(vt),J=-1;return}else if(Qt.__webglFramebuffer===void 0)Zt.setupRenderTarget(A);else if(Qt.__hasExternalTextures)Zt.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ce=A.depthTexture;if(Qt.__boundDepthTexture!==Ce){if(Ce!==null&&Xt.has(Ce)&&(A.width!==Ce.image.width||A.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(A)}}let ce=A.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(jt=!0);let Me=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Me[et])?Mt=Me[et][Tt]:Mt=Me[et],St=!0):A.samples>0&&Zt.useMultisampledRTT(A)===!1?Mt=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Me)?Mt=Me[Tt]:Mt=Me,D.copy(A.viewport),wt.copy(A.scissor),vt=A.scissorTest}else D.copy(Ut).multiplyScalar(Q).floor(),wt.copy(Nt).multiplyScalar(Q).floor(),vt=Vt;if(Tt!==0&&(Mt=G),Bt.bindFramebuffer(Z.FRAMEBUFFER,Mt)&&Bt.drawBuffers(A,Mt),Bt.viewport(D),Bt.scissor(wt),Bt.setScissorTest(vt),St){let Qt=Xt.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+et,Qt.__webglTexture,Tt)}else if(jt){let Qt=et;for(let ce=0;ce<A.textures.length;ce++){let Me=Xt.get(A.textures[ce]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+ce,Me.__webglTexture,Tt,Qt)}}else if(A!==null&&Tt!==0){let Qt=Xt.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Qt.__webglTexture,Tt)}J=-1};function Ue(A){let et=Xt.get(A);return(et.__readFormat!==A.format||et.__readType!==A.type)&&(et.__readFormat=A.format,et.__readType=A.type,et.__formatReadable=se.textureFormatReadable(A.format),et.__typeReadable=se.textureTypeReadable(A.type)),et}this.readRenderTargetPixels=function(A,et,Tt,Mt,St,jt,me,Qt=0){if(!(A&&A.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ce=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&me!==void 0&&(ce=ce[me],Array.isArray(ce)&&(ce=ce[0])),ce){Bt.bindFramebuffer(Z.FRAMEBUFFER,ce);try{let Me=A.textures[Qt],Ce=Me.format,Ve=Me.type;A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Qt);let _e=Ue(Me);if(_e.__formatReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=A.width-Mt&&Tt>=0&&Tt<=A.height-St&&Z.readPixels(et,Tt,Mt,St,F.convert(Ce),F.convert(Ve),jt)}finally{let Me=at!==null?Xt.get(at).__webglFramebuffer:null;Bt.bindFramebuffer(Z.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(A,et,Tt,Mt,St,jt,me,Qt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ce=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&me!==void 0&&(ce=ce[me],Array.isArray(ce)&&(ce=ce[0])),ce)if(et>=0&&et<=A.width-Mt&&Tt>=0&&Tt<=A.height-St){Bt.bindFramebuffer(Z.FRAMEBUFFER,ce);let Me=A.textures[Qt],Ce=Me.format,Ve=Me.type;A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Qt);let _e=Ue(Me);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Te),Z.bufferData(Z.PIXEL_PACK_BUFFER,jt.byteLength,Z.STREAM_READ),Z.readPixels(et,Tt,Mt,St,F.convert(Ce),F.convert(Ve),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let En=at!==null?Xt.get(at).__webglFramebuffer:null;Bt.bindFramebuffer(Z.FRAMEBUFFER,En);let je=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await qp(Z,je,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Te),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,jt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Te),Z.deleteSync(je),jt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,et=null,Tt=0){let Mt=Math.pow(2,-Tt),St=Math.floor(A.image.width*Mt),jt=Math.floor(A.image.height*Mt),me=et!==null?et.x:0,Qt=et!==null?et.y:0;Zt.setTexture2D(A,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,Tt,0,0,me,Qt,St,jt),Bt.unbindTexture()},this.copyTextureToTexture=function(A,et,Tt=null,Mt=null,St=0,jt=0){let me,Qt,ce,Me,Ce,Ve,_e,Te,En,je=A.isCompressedTexture?A.mipmaps[jt]:A.image;if(Tt!==null)me=Tt.max.x-Tt.min.x,Qt=Tt.max.y-Tt.min.y,ce=Tt.isBox3?Tt.max.z-Tt.min.z:1,Me=Tt.min.x,Ce=Tt.min.y,Ve=Tt.isBox3?Tt.min.z:0;else{let Ye=Math.pow(2,-St);me=Math.floor(je.width*Ye),Qt=Math.floor(je.height*Ye),A.isDataArrayTexture?ce=je.depth:A.isData3DTexture?ce=Math.floor(je.depth*Ye):ce=1,Me=0,Ce=0,Ve=0}Mt!==null?(_e=Mt.x,Te=Mt.y,En=Mt.z):(_e=0,Te=0,En=0);let tn=F.convert(et.format),vn=F.convert(et.type),xe;et.isData3DTexture?(Zt.setTexture3D(et,0),xe=Z.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(Zt.setTexture2DArray(et,0),xe=Z.TEXTURE_2D_ARRAY):(Zt.setTexture2D(et,0),xe=Z.TEXTURE_2D),Bt.activeTexture(Z.TEXTURE0),Bt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,et.flipY),Bt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Bt.pixelStorei(Z.UNPACK_ALIGNMENT,et.unpackAlignment);let Wn=Bt.getParameter(Z.UNPACK_ROW_LENGTH),Ze=Bt.getParameter(Z.UNPACK_IMAGE_HEIGHT),Fn=Bt.getParameter(Z.UNPACK_SKIP_PIXELS),On=Bt.getParameter(Z.UNPACK_SKIP_ROWS),Zs=Bt.getParameter(Z.UNPACK_SKIP_IMAGES);Bt.pixelStorei(Z.UNPACK_ROW_LENGTH,je.width),Bt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,je.height),Bt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Me),Bt.pixelStorei(Z.UNPACK_SKIP_ROWS,Ce),Bt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ve);let jn=A.isDataArrayTexture||A.isData3DTexture,$i=et.isDataArrayTexture||et.isData3DTexture;if(A.isDepthTexture){let Ye=Xt.get(A),Sn=Xt.get(et),ri=Xt.get(Ye.__renderTarget),on=Xt.get(Sn.__renderTarget);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,ri.__webglFramebuffer),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let Rn=0;Rn<ce;Rn++)jn&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Xt.get(A).__webglTexture,St,Ve+Rn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Xt.get(et).__webglTexture,jt,En+Rn)),Z.blitFramebuffer(Me,Ce,Me+me,Ce+Qt,_e,Te,_e+me,Te+Qt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(St!==0||A.isRenderTargetTexture||Xt.has(A)){let Ye=Xt.get(A),Sn=Xt.get(et);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,R),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,B);for(let ri=0;ri<ce;ri++)jn?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ye.__webglTexture,St,Ve+ri):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ye.__webglTexture,St),$i?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Sn.__webglTexture,jt,En+ri):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Sn.__webglTexture,jt),St!==0?Z.blitFramebuffer(Me,Ce,Me+me,Ce+Qt,_e,Te,_e+me,Te+Qt,Z.COLOR_BUFFER_BIT,Z.NEAREST):$i?Z.copyTexSubImage3D(xe,jt,_e,Te,En+ri,Me,Ce,me,Qt):Z.copyTexSubImage2D(xe,jt,_e,Te,Me,Ce,me,Qt);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else $i?A.isDataTexture||A.isData3DTexture?Z.texSubImage3D(xe,jt,_e,Te,En,me,Qt,ce,tn,vn,je.data):et.isCompressedArrayTexture?Z.compressedTexSubImage3D(xe,jt,_e,Te,En,me,Qt,ce,tn,je.data):Z.texSubImage3D(xe,jt,_e,Te,En,me,Qt,ce,tn,vn,je):A.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,jt,_e,Te,me,Qt,tn,vn,je.data):A.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,jt,_e,Te,je.width,je.height,tn,je.data):Z.texSubImage2D(Z.TEXTURE_2D,jt,_e,Te,me,Qt,tn,vn,je);Bt.pixelStorei(Z.UNPACK_ROW_LENGTH,Wn),Bt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ze),Bt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Fn),Bt.pixelStorei(Z.UNPACK_SKIP_ROWS,On),Bt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Zs),jt===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&Z.generateMipmap(xe),Bt.unbindTexture()},this.initRenderTarget=function(A){Xt.get(A).__webglFramebuffer===void 0&&Zt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Zt.setTextureCube(A,0):A.isData3DTexture?Zt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Zt.setTexture2DArray(A,0):Zt.setTexture2D(A,0),Bt.unbindTexture()},this.resetState=function(){W=0,j=0,at=null,Bt.reset(),V.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(t),e.unpackColorSpace=qe._getUnpackColorSpace()}};var F0={type:"change"},Ff={type:"start"},B0={type:"end"},xh=new Os,O0=new yi,kM=Math.cos(70*bn.DEG2RAD),Vn=new X,fi=2*Math.PI,nn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Uf=1e-6,yh=class extends Ma{constructor(t,e=null){super(t,e),this.state=nn.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gs.ROTATE,MIDDLE:Gs.DOLLY,RIGHT:Gs.PAN},this.touches={ONE:Hs.ROTATE,TWO:Hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new Tn,this._lastTargetPosition=new X,this._quat=new Tn().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new so,this._sphericalDelta=new so,this._scale=1,this._panOffset=new X,this._rotateStart=new Jt,this._rotateEnd=new Jt,this._rotateDelta=new Jt,this._panStart=new Jt,this._panEnd=new Jt,this._panDelta=new Jt,this._dollyStart=new Jt,this._dollyEnd=new Jt,this._dollyDelta=new Jt,this._dollyDirection=new X,this._mouse=new Jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=HM.bind(this),this._onPointerDown=GM.bind(this),this._onPointerUp=VM.bind(this),this._onContextMenu=$M.bind(this),this._onMouseWheel=YM.bind(this),this._onKeyDown=qM.bind(this),this._onTouchStart=KM.bind(this),this._onTouchMove=ZM.bind(this),this._onMouseDown=WM.bind(this),this._onMouseMove=XM.bind(this),this._interceptControlDown=JM.bind(this),this._interceptControlUp=jM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=nn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(F0),this.update(),this.state=nn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Vn.copy(e).sub(this.target),Vn.applyQuaternion(this._quat),this._spherical.setFromVector3(Vn),this.autoRotate&&this.state===nn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=fi:n>Math.PI&&(n-=fi),s<-Math.PI?s+=fi:s>Math.PI&&(s-=fi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Vn.setFromSpherical(this._spherical),Vn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Vn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new X(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new X(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(xh.origin.copy(this.object.position),xh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xh.direction))<kM?this.object.lookAt(this.target):(O0.setFromNormalAndCoplanarPoint(this.object.up,this.target),xh.intersectPlane(O0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Uf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Uf||this._lastTargetPosition.distanceToSquared(this.target)>Uf?(this.dispatchEvent(F0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?fi/60*this.autoRotateSpeed*t:fi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Vn.setFromMatrixColumn(e,0),Vn.multiplyScalar(-t),this._panOffset.add(Vn)}_panUp(t,e){this.screenSpacePanning===!0?Vn.setFromMatrixColumn(e,1):(Vn.setFromMatrixColumn(e,0),Vn.crossVectors(this.object.up,Vn)),Vn.multiplyScalar(t),this._panOffset.add(Vn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Vn.copy(s).sub(this.target);let r=Vn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(fi*this._rotateDelta.x/e.clientHeight),this._rotateUp(fi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(fi*this._rotateDelta.x/e.clientHeight),this._rotateUp(fi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function GM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function HM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function VM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(B0),this.state=nn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function WM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=nn.DOLLY;break;case Gs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=nn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=nn.ROTATE}break;case Gs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=nn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=nn.PAN}break;default:this.state=nn.NONE}this.state!==nn.NONE&&this.dispatchEvent(Ff)}function XM(i){switch(this.state){case nn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case nn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case nn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function YM(i){this.enabled===!1||this.enableZoom===!1||this.state!==nn.NONE||(i.preventDefault(),this.dispatchEvent(Ff),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(B0))}function qM(i){this.enabled!==!1&&this._handleKeyDown(i)}function KM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Hs.ROTATE:if(this.enableRotate===!1){this.state=nn.NONE;break}this._handleTouchStartRotate(i),this.state=nn.TOUCH_ROTATE;break;case Hs.PAN:if(this.enablePan===!1){this.state=nn.NONE;break}this._handleTouchStartPan(i),this.state=nn.TOUCH_PAN;break;default:this.state=nn.NONE}break;case 2:switch(this.touches.TWO){case Hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=nn.TOUCH_DOLLY_PAN;break;case Hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=nn.TOUCH_DOLLY_ROTATE;break;default:this.state=nn.NONE}break;default:this.state=nn.NONE}this.state!==nn.NONE&&this.dispatchEvent(Ff)}function ZM(i){switch(this._trackPointer(i),this.state){case nn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case nn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case nn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case nn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=nn.NONE}}function $M(i){this.enabled!==!1&&i.preventDefault()}function JM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function jM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Dm=Rd(k0(),1);var Jn=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;var di={transparent:!0,depthWrite:!1,blending:pn,blendSrcAlpha:Sa,blendDstAlpha:Sa},Fa=`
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
`;function G0(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new qt("#02b4f5")},uC2:{value:new qt("#f8fafc")},uC3:{value:new qt("#02b4f5")},uPal:{value:Array.from({length:8},()=>new qt("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStageCol:{value:new qt("#02b4f5")},uWarmHeat:{value:0},uBeamSweep:{value:0},uStrobeK:{value:0},uBlackout:{value:0},uHdr:{value:0},uStand:{value:1},uHouse:{value:0},uSkipA:{value:[1e9,1e9,1e9]},uSkipB:{value:[1e9,1e9,1e9]}}}function H0(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function V0(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function QM(){let i=new un;return i.setAttribute("position",new We([-1,-1,0,3,-1,0,-1,3,0],3)),i.setAttribute("uv",new We([0,0,2,0,0,2],2)),i}var Oa=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,t2=`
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
`,e2=`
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
`,n2=`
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
`,i2=`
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
`,s2=`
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
`;function W0(i,{mobile:t=!1}={}){let e=i.getContext(),n=!!i.capabilities.isWebGL2,s=!1;try{let U=e.getExtension("WEBGL_debug_renderer_info"),G=String(U?e.getParameter(U.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)||"");s=/swiftshader|llvmpipe|software|mesa offscreen/i.test(G)}catch{}let r=n&&!!(e.getExtension("EXT_color_buffer_half_float")||e.getExtension("EXT_color_buffer_float")),o=!s&&r,a=r?wi:ii,l=new fr(-1,1,1,-1,0,1),c=new ar,h=QM(),m=new Ae({uniforms:{tSrc:{value:null},uTexel:{value:new Jt},uThreshold:{value:.88},uKnee:{value:.36}},vertexShader:Oa,fragmentShader:t2,depthTest:!1,depthWrite:!1}),u=new Ae({uniforms:{tSrc:{value:null},uTexel:{value:new Jt}},vertexShader:Oa,fragmentShader:e2,depthTest:!1,depthWrite:!1}),p=new Ae({uniforms:{tSrc:{value:null},tPrev:{value:null},uTexel:{value:new Jt},uWeight:{value:.85}},vertexShader:Oa,fragmentShader:n2,depthTest:!1,depthWrite:!1}),f=new Ae({uniforms:{tSrc:{value:null},uTexel:{value:new Jt},uPass:{value:0}},vertexShader:Oa,fragmentShader:i2,depthTest:!1,depthWrite:!1}),y=new Ae({uniforms:{tScene:{value:null},tBloom:{value:null},tStreak:{value:null},uBloomStrength:{value:.58},uStreakStrength:{value:.32},uExposure:{value:1.12},uVignette:{value:.14},uShow:{value:1}},vertexShader:Oa,fragmentShader:s2,depthTest:!1,depthWrite:!1}),x=new le(h,y);x.frustumCulled=!1,c.add(x);let g=null,w=[],M=[],S=null,T=null,d=0,v=0;function _(U,G,R={}){return new Zn(Math.max(1,U),Math.max(1,G),{type:a,minFilter:Pn,magFilter:Pn,wrapS:_i,wrapT:_i,depthBuffer:!!R.depth,stencilBuffer:!1,samples:R.samples||0})}function N(U,G){if(!o||(U=Math.max(2,Math.floor(U)),G=Math.max(2,Math.floor(G)),U===d&&G===v&&g))return;C(),d=U,v=G,g=_(U,G,{depth:!0,samples:t?0:2}),w=[],M=[];let R=Math.max(2,U>>1),B=Math.max(2,G>>1);for(let at=0;at<4;at++)w.push(_(R,B)),at<3&&M.push(_(R,B)),R=Math.max(2,R>>1),B=Math.max(2,B>>1);let W=Math.max(2,U>>2),j=Math.max(2,G>>2);S=_(W,j),T=_(W,j)}function C(){g&&(g.dispose(),g=null),w.forEach(U=>U.dispose()),w=[],M.forEach(U=>U.dispose()),M=[],S&&(S.dispose(),S=null),T&&(T.dispose(),T=null)}function P(U,G,{tier:R=2,showK:B=1,energy:W=.5,thermal:j=0,strobe:at=0}={}){if(!o||R<=0||B<.04)return i.render(U,G),!1;let J=i.getDrawingBufferSize(new Jt);if(N(J.x,J.y),!g)return i.render(U,G),!1;let k=i.toneMapping,D=i.autoClear;i.toneMapping=Ni,i.autoClear=!0,i.setRenderTarget(g),i.render(U,G),x.material=m,m.uniforms.tSrc.value=g.texture,m.uniforms.uTexel.value.set(1/d,1/v),m.uniforms.uThreshold.value=.88-.08*Math.min(1,j+at*.5),i.setRenderTarget(w[0]),i.render(c,l);let wt=R>=2?4:3;x.material=u;for(let ot=1;ot<wt;ot++){let Pt=w[ot-1];u.uniforms.tSrc.value=Pt.texture,u.uniforms.uTexel.value.set(1/Pt.width,1/Pt.height),i.setRenderTarget(w[ot]),i.render(c,l)}x.material=p;let vt=w[wt-1];for(let ot=wt-2;ot>=0;ot--)p.uniforms.tSrc.value=vt.texture,p.uniforms.tPrev.value=w[ot].texture,p.uniforms.uTexel.value.set(1/vt.width,1/vt.height),p.uniforms.uWeight.value=ot===0?.92:.82,i.setRenderTarget(M[ot]),i.render(c,l),vt=M[ot];let lt=M[0].texture,ct=0;return R>=2&&(x.material=f,f.uniforms.tSrc.value=w[1].texture,f.uniforms.uTexel.value.set(1/w[1].width,1/w[1].height),f.uniforms.uPass.value=0,i.setRenderTarget(S),i.render(c,l),f.uniforms.tSrc.value=S.texture,f.uniforms.uTexel.value.set(1/S.width,1/S.height),f.uniforms.uPass.value=1,i.setRenderTarget(T),i.render(c,l),lt=T.texture,ct=(.14+W*.09+j*.14+at*.16)*B),x.material=y,y.uniforms.tScene.value=g.texture,y.uniforms.tBloom.value=M[0].texture,y.uniforms.tStreak.value=lt,y.uniforms.uBloomStrength.value=(.26+W*.12+j*.1+at*.1)*B,y.uniforms.uStreakStrength.value=ct,y.uniforms.uShow.value=B,i.setRenderTarget(null),i.render(c,l),i.toneMapping=k,i.autoClear=D,!0}return{supported:o,render:P,resize(U,G){d&&(U!==d||G!==v)&&N(U,G)},dispose(){C(),h.dispose(),m.dispose(),u.dispose(),p.dispose(),f.dispose(),y.dispose()}}}function X0(i){return new Ae({uniforms:{...i,uMono:{value:0}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying float vX; uniform vec3 uC1, uC2, uC3; uniform float uTime, uHit, uRaise, uMono;
      vec3 hue(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
      void main() {
        float seg = floor(vX / .5), f = fract(vX / .5);
        float ph = fract(seg * .035 - uTime * .22);
        vec3 pen = ph < .3333 ? mix(uC1, uC2, ph * 3.0) : ph < .6667 ? mix(uC2, uC3, ph * 3.0 - 1.0) : mix(uC3, uC1, ph * 3.0 - 2.0);
        vec3 c = mix(pen, hue(fract(seg * .025 - uTime * .1)), uMono);
        float gap = smoothstep(.0, .08, f) * smoothstep(1.0, .92, f);
        float chase = .55 + .45 * pow(.5 + .5 * sin(seg * .55 - uTime * 3.2), 6.0);
        gl_FragColor = vec4(c * gap * chase * (.45 + uHit * .55 + uRaise * .3), 1.0);
      }`})}function Y0(i,t,e){return new Ae({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:pn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}var Xs=Rd(K0(),1),Z0={flow:0,crowd:1,chart:2,lyric:3,vj:4},r2=["flow","crowd","chart","lyric","vj"],$0={cut:0,glitch:1,flash:2,wipe:3,fade:4},o2=[0,280,420,480,700],a2={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},bh=16,gr='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',l2=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Ba=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function j0({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:o}){let a=[],l=new lr(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new en(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:bh},()=>new en(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},h=J0(.6,!0,l),m=J0(5,!1,l),u=u2(nt=>{c.uPopTex.value=nt}),p=f2(nt=>{c.uYouTex.value=nt}),f=!1,y=!1;function x(){f||(f=!0,c.uIcons.value=d2())}function g(nt,bt,gt){let Ht=gt.w/gt.h,ft=Ht<1?h:m,K=new Ae({uniforms:{...e,...c,uLyTex:ft.u.tex,uLyG:ft.u.g,uLyN:ft.u.n,uLyS:ft.u.s,uLyT:ft.u.t,uFrame:{value:new en(0,0,1,1)},uGAsp:{value:Ht},uAsp:{value:Ht},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:bt==="side"||bt==="wall"?1:0},uDots:{value:bt==="side"?0:1},uSeed:{value:a.length*1.7}},vertexShader:m2,fragmentShader:g2});nt.material=K,nt.layers.set(2);let dt={mesh:nt,mat:K,role:bt,typo:ft,side:gt.side||(gt.x>.5?"R":"L"),w:gt.w,h:gt.h,x:gt.x,y:gt.y,group:gt.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return a.push(dt),K}function w(){let nt=new Map;for(let gt of a)gt.group&&(nt.has(gt.group)||nt.set(gt.group,[]),nt.get(gt.group).push(gt));for(let gt of nt.values()){let Ht=Math.min(...gt.map(q=>q.x-q.w/2)),ft=Math.max(...gt.map(q=>q.x+q.w/2)),K=Math.min(...gt.map(q=>q.y-q.h/2)),dt=Math.max(...gt.map(q=>q.y+q.h/2));for(let q of gt)q.mat.uniforms.uFrame.value.set((q.x-q.w/2-Ht)/(ft-Ht),(q.y-q.h/2-K)/(dt-K),q.w/(ft-Ht),q.h/(dt-K)),q.mat.uniforms.uGAsp.value=(ft-Ht)/(dt-K)}for(let gt of a)gt.mat.uniforms.uMirror.value=!gt.group&&gt.x>.5?1:0,gt.delay=gt.role==="side"?0:Math.min(260,Math.abs(gt.x)*5);let bt=a.find(gt=>gt.role==="side");c.uCrowdAsp.value=ct.aspect=bt?bt.w/bt.h:.6,ct.updateProjectionMatrix()}let M=null,S=[],T=null,d={},v="",_="";function N(nt){if(!nt||!nt.lines){M=null,S=[],T=null,ht=null;return}T={lines:nt.lines,beat:nt.beat||null,climax:nt.climax!=null?+nt.climax:null,ballad:!!nt.ballad},M=Xs.default.plan(T,{dur:nt.dur}),S=Xs.default.notes(T,M.dur);let bt=T.beat?60/T.beat[0]:0;c.uSpan.value=bt?Math.min(3.2,Math.max(1.6,4*bt)):2.5,ht=null}function C(nt){nt=nt||{},nt.cues&&(d=nt.cues),nt.youTitle!=null&&(v=nt.youTitle,y=!0),nt.you!=null&&(_=nt.you,y=!0),c.uYouAsp.value=p.asp,at=""}let P="",U=0,G=4,R="",B=null,W=!1,j=!1,at="",J=!1,k="",D=-1e9;function wt(){if(!B||!W&&!j)return;let nt=!1,bt=!1;for(let gt=0;gt<a.length;gt++){let Ht=a[gt];(Ht.cur.m==="lyric"||Ht.trDur&&Ht.from.m==="lyric")&&(Ht.typo===h?nt=!0:bt=!0)}W&&nt&&(h.draw(B.text,B.sub,B.style),W=!1),j&&bt&&(m.draw(B.text,B.sub,B.style),j=!1)}function vt(nt){if(nt&&nt.line){let bt=(nt.idx!=null?nt.idx:"")+"|"+nt.line+"|"+(nt.sub||"");if(bt!==P){P=bt,R=nt.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let gt=T&&nt.idx!=null&&T.lines[nt.idx];U=gt?gt.t:0,G=gt?Math.max(.8,Xs.default.lineEnd(T,nt.idx,M?M.dur:1e9)-gt.t):4;let Ht=T&&(T.ballad||Xs.default.kindOf(gt)==="listen"),ft=n||Ht?3:Math.floor(Ba((nt.idx||0)*13+5)*3);B={text:R,sub:nt.sub||"",style:ft},W=!0,j=!0,wt()}}J=!!(nt&&nt.pop),J&&lt(nt.pop,nt.popLabel||"",1)}function lt(nt,bt,gt){let Ht=nt+"|"+bt+"|"+gt;Ht!==at&&(at=Ht,k=nt,u.draw(nt,bt),c.uPopDim.value=gt,gt>=1&&(D=performance.now()))}let ct=new zn(60,.6,.5,900);ct.layers.set(0),ct.layers.enable(3);let ot=null,Pt=0,Q=0,zt=0,ee=-1e9,Ut=0,Nt=0,Vt=16.7,Ft="",$t=0,he=8,fe=0,Wt=!1,oe=!1,ne=new X,ge=new X,de=new X,Se=new X,Z=new X,ye=o&&o.cage?new X(o.cage.x,o.cage.y,o.cage.z):new X(0,5,(o?o.front:-20)-8),pe=null,se=null;function Bt(){return se||(se=new Li(new Mi({map:p2(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:pn})),se.layers.set(3),se.visible=!!pe,se.scale.set(2.2,2.2,1),pe&&se.position.copy(Se),t.add(se),se)}function It(nt){pe=nt||null,nt&&Se.set(nt.x,nt.y+1.25,nt.z),se&&(se.visible=!!nt,nt&&se.position.copy(Se))}let Xt=r.length?Array.from({length:6},(nt,bt)=>r[Math.floor(Ba(bt*97+11)*r.length)]):[];function Zt(nt,bt,gt){let Ht=o,ft=(Ht.front+Ht.back)/2,K=Ht.back-Ht.front,dt=Ht.width,q=Dt=>l2(Math.min(1,Math.max(0,Dt))),it=60;if(nt==="cageLow"){let Dt=fe>.5?1:-1,Yt=q(bt/Math.max(3.5,gt));ne.set(ye.x+Dt*(3.2-Yt*1.4),ye.y+(o.drum?.5:-.6)+Yt*.4,ye.z+6.5-Yt*1.2),ge.set(ye.x,ye.y+1.65,ye.z),it=40-6*Yt}else if(nt==="cageOrbit"){let Dt=fe>.5?1:-1,Yt=Dt*(.42+bt*.09),te=7.4;ne.set(ye.x+Math.sin(Yt)*te,ye.y+1.4+Math.sin(bt*.25)*.35,ye.z+Math.cos(Yt)*te),ge.set(ye.x,ye.y+1.55,ye.z),it=38}else if(nt==="bandLow"){let Dt=fe>.5?1:-1,Yt=q(bt/Math.max(4,gt));ne.set(Dt*(8.5-Yt*5),Ht.top+1.35,Ht.front-.6),ge.set(-Dt*3.5,Ht.top+1.9,ye.z+2.5),it=44}else if(nt==="crane"){let Dt=q(bt/3.5);ne.set(Math.sin(bt*.12)*4,Ht.top+3+(Ht.truss+6-Ht.top-3)*Dt,Ht.front-1-4*Dt),ge.set(0,0,Ht.front+K*(.35+.15*Dt)),it=72-8*Dt}else if(nt==="low"){let Dt=fe>.5?1:-1;ne.set(Dt*(5+bt*.4),1.25,Ht.front+1.2),ge.set(-Dt*(2+bt*.6),2.4,Ht.front+Math.min(28,K*.4)),it=74}else if(nt==="push"&&Xt.length){let Dt=Xt[Math.floor(fe*Xt.length)],Yt=q(bt/Math.max(4,gt));ne.set(Dt.x*.15,Ht.top+2.6+Yt*.5,Ht.front+.5+3*Yt),ge.set(Dt.x,Dt.y+1.2,Dt.z),it=46-18*Yt}else{let Dt=Math.sin(fe*6.28+bt*.16);ne.set(0,Ht.top+2.4,Ht.front+.6),ge.set(Dt*dt*.32,2.5+K*.04,ft),it=58}if(nt==="you"&&pe){Zt("pan",bt,gt),Z.copy(ge);let Dt=q((bt-.6)/1.1),Yt=q((bt-1.2)/1.8),te=ne.distanceTo(Se);return ge.lerpVectors(Z,Se,Dt),it=58+(2*Math.atan(3.5/te)*180/Math.PI-58)*Yt,L=Yt,it}return it}let L=0;function b(nt,bt,gt){let Ht=Math.max(0,bt-$t);L=0;let ft=Zt(Ft,n?4:Ht,he);if(n||(ne.x+=Math.sin(nt*.0011)*.05,ne.y+=Math.sin(nt*.0017)*.04+gt*.04,ge.x+=Math.sin(nt*7e-4)*.15),ct.position.copy(ne),ct.fov=ft,ct.updateProjectionMatrix(),ct.lookAt(ge),Ft==="you"&&pe&&L>.05){(y||!p.ready())&&(y=!1,p.draw(v,_)),de.copy(Se).project(ct);let K=de.z<1&&Math.abs(de.x)<1.2&&Math.abs(de.y)<1.2;c.uYou.value.set((de.x+1)/2,(de.y+1)/2,L,K?1:0)}else c.uYou.value.w=0}let z=["cageLow","cageOrbit","bandLow"],ht=null,tt=null,Rt=-1;function Ot(nt,bt){let gt=nt.role==="side"?nt.side==="R"?bt.R:bt.L:bt.looks&&bt.looks[nt.role]||{m:"flow"};return!oe&&gt.m==="chart"&&(nt.role==="side"?gt=nt.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:nt.role==="wall"?gt={m:"vj",vj:2}:nt.role==="riser"?gt={m:"vj",vj:0}:gt={m:"flow"}),gt}function _t(nt){if(!nt)return"";if(!oe&&nt.type==="chart")return z[Math.floor(Ba(Math.round(nt.t0*10)+17)*z.length)];if(!oe&&nt.cam&&nt.cam!=="you"&&nt.cam!=="crane"){let bt=Ba(Math.round(nt.t0*10)+29);if(bt<.55)return z[Math.floor(bt/.55*z.length)]}return nt.cam||""}function Ct(nt,bt,gt){tt=nt;let Ht=_t(nt);Ht&&(Ft!==Ht||$t!==nt.t0)&&(Ft=Ht,$t=nt.t0,he=nt.t1-nt.t0,fe=Ba(Math.round(nt.t0*10)+3)),Ht||(Ft="");let ft=$0[nt.tr]||0;n&&ft&&(ft=$0.fade);for(let K of a){let dt=Ot(K,nt);if(dt.m===K.cur.m&&(dt.vj||0)===(K.cur.vj||0))continue;K.from=K.cur,K.cur=dt;let q=K.mat.uniforms;q.uModeA.value=Z0[K.from.m],q.uVjA.value=K.from.vj||0,q.uModeB.value=Z0[dt.m],q.uVjB.value=dt.vj||0,q.uTrType.value=ft,K.trAt=bt,K.trDur=o2[ft],q.uTr.value=K.trDur?0:1}}function kt(nt){oe=!!nt,oe&&x(),ht=null}function Y(nt,bt,gt,Ht){let ft=gt&&gt.t!=null?gt.t:nt/1e3,K,dt;Ht?M&&gt?(Rt=Xs.default.at(M,ft),K=M.segs[Rt],dt="b"+Rt):(K=Xs.default.idle(nt/1e3),dt="i"+K.key,Rt=-1):(K=Xs.default.standby(),dt="standby",Rt=-1),dt!==ht&&(ht=dt,Ct(K,nt,ft));for(let te of a){if(!te.trDur)continue;let ae=(nt-te.trAt-te.delay)/te.trDur;te.mat.uniforms.uTr.value=Math.min(1,Math.max(0,ae)),ae>=1&&(te.trDur=0)}Wt=a.some(te=>te.cur.m==="crowd"||te.trDur&&te.from.m==="crowd"),Wt?(Bt(),b(nt,M&&gt?ft:nt/1e3,gt&&gt.hit||0)):c.uYou.value.w=0;let q=T&&T.beat;c.uBeatX.value=q?(ft-q[1])/(60/q[0]):-1,c.uBeatP.value=q?60/q[0]:.5;let it=0,Dt=null;if(S.length&&M&&gt){let te=0,ae=S.length;for(;te<ae;){let Kt=te+ae>>1;S[Kt].t+S[Kt].len<ft-.35?te=Kt+1:ae=Kt}for(let Kt=te;Kt<S.length&&it<bh;Kt++){let ie=S[Kt];if(ie.t>ft+c.uSpan.value*1.05)break;c.uNotes.value[it++].set(ie.t-ft,a2[ie.kind]||0,ie.len,ie.first?1:0),!Dt&&ie.t>ft&&(Dt=ie)}}c.uNoteN.value=it,!J&&Dt&&d[Dt.kind]&&lt(Dt.kind==="call"&&Dt.label?Dt.label:d[Dt.kind],"NEXT",.55);let Yt=J?1:Dt?.85:0;c.uPop.value+=(Yt-c.uPop.value)*Math.min(1,bt*(Yt>c.uPop.value?12:5)),!n&&J&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(nt-D)/300))),wt(),h.u.t.value.x=m.u.t.value.x=M&&gt?ft-U:99,h.u.t.value.y=m.u.t.value.y=G}let Lt=new ts,H=new Pe,I=new X,F=s?[160,240,360]:[160,240,360,480,640];function V(nt,bt,gt,Ht){if(Vt+=((gt||16.7)-Vt)*.08,!Wt)return;H.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),Lt.setFromProjectionMatrix(H);let ft=0;for(let q of a){if(q.cur.m!=="crowd"&&!(q.trDur&&q.from.m==="crowd"))continue;q.mesh.getWorldPosition(I),q.mesh.geometry.boundingSphere||q.mesh.geometry.computeBoundingSphere();let it=q.mesh.geometry.boundingSphere.radius*Math.max(q.mesh.scale.x,q.mesh.scale.y);if(!Lt.intersectsSphere({center:I,radius:it}))continue;let Dt=Math.max(1,nt.position.distanceTo(I));ft=Math.max(ft,q.h/(2*Dt*Math.tan(nt.fov*Math.PI/360))*bt)}if(ft<24)return;let K=F.find(q=>q>=ft*1.1)||F[F.length-1];if(K!==Q&&(Q=K,zt=Ht),!ot||K!==Pt&&Ht-zt>1e3){Pt=K;let q=Math.round(Pt*c.uCrowdAsp.value);ot?ot.setSize(q,Pt):(ot=new Zn(q,Pt,{minFilter:Pn,magFilter:Pn,depthBuffer:!0}),c.uCrowd.value=ot.texture)}if(Nt=Vt<18?s?20:30:Vt<24?s?15:24:Vt<33?12:8,ft<140&&(Nt=Math.min(Nt,15)),Ht-ee<1e3/Nt-2)return;ee=Ht;let dt=i.getRenderTarget();i.setRenderTarget(ot),i.render(t,ct),i.setRenderTarget(dt),Ut++}let pt={type:"standby",tr:"fade",key:"standby",t0:0,next:null};function $(){return tt&&(pt.type=tt.type,pt.tr=tt.tr,pt.t0=tt.t0,pt.key=Rt>=0?ht:tt.key),pt.next=M&&Rt>=0&&M.segs[Rt+1]||null,pt}function rt(nt){c.uLvl.value=nt}let xt=()=>c.uLvl.value;function Et(){let nt=gt=>a.filter(Ht=>Ht.role===gt),bt={};for(let gt of a)gt.role!=="side"&&!(gt.role in bt)&&(bt[gt.role]=gt.cur.m+(gt.cur.m==="vj"?gt.cur.vj:""));return{seg:Rt,type:tt?tt.type:"",cam:Ft,chartMode:oe,side:nt("side").map(gt=>gt.cur.m+(gt.cur.m==="vj"?gt.cur.vj:"")),roles:bt,count:a.length,tr:a.map(gt=>+gt.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:Ut,hz:Nt,res:ot?[ot.width,ot.height]:null},notes:c.uNoteN.value,pop:k,popLvl:+c.uPop.value.toFixed(2),lyric:R,segs:M?M.segs.length:0,board:M?M.segs.map(gt=>[+gt.t0.toFixed(2),gt.type,gt.cam]):null}}function st(){ot&&(ot.dispose(),ot=null),h.dispose(),m.dispose(),u.dispose(),p.dispose(),f&&c.uIcons.value&&c.uIcons.value!==l&&(c.uIcons.value.dispose(),c.uIcons.value=l),l.dispose(),se&&(se.material.map&&se.material.map.dispose(),se.material.dispose(),t.remove(se),se=null);for(let nt of a)nt.mat.dispose()}return{add:g,finalize:w,setSong:N,setInfo:C,setLine:vt,setSeat:It,setLevel:rt,level:xt,setChartMode:kt,currentSeg:$,update:Y,render:V,state:Et,dispose:st,MODE_NAME:r2}}function za(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var c2=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),h2=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function J0(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,o=null,a=null,l={tex:{value:e},g:{value:new en(1,1,0,0)},n:{value:new en(0,0,0,0)},s:{value:new X(n,s,t?1:0)},t:{value:new en(99,4,0,0)}};function c(){a||([r,o]=za(n,s),a=new dn(r),a.anisotropy=4,l.tex.value=a)}function h(p){let f=p.trim().split(/\s+/).filter(Boolean),y=Array.from(f.join("")),x=y.length;if(t){if(f.length>=2&&f.length<=4&&Math.max(...f.map(v=>Array.from(v).length))<=11)return f.map(v=>Array.from(v));let S=x<=7?1:x<=16?2:x<=27?3:4,T=Math.ceil(x/S),d=[];for(let v=0;v<x;v+=T)d.push(y.slice(v,v+T));return d}if(x<=12||f.length<2&&x<=16)return[y];let g=Math.ceil(x/2),w=0,M=1e9;for(let S=0;S<f.length-1;S++)w+=Array.from(f[S]).length,Math.abs(w-x/2)<M&&(M=Math.abs(w-x/2),g=w);return M>x*.25&&(g=Math.ceil(x/2)),[y.slice(0,g),y.slice(g)]}function m(p,f,y){c(),o.clearRect(0,0,n,s);let x=h(p).slice(0,4),g=x.reduce((d,v)=>d+v.length,0),w=Math.max(1,...x.map(d=>d.length)),M,S,T;if(t?(M=Math.min(s*.8/w,n*.9/(x.length*1.16),n*.42),S=M*1.16,T=s*.06):(M=Math.min(s*.66/x.length/1.1,n*.94/w),S=M*1.1,T=Math.max(s*.04,(s*.8-x.length*S)/2+(S-M)/2)),o.textAlign="center",o.textBaseline="middle",o.font=`800 ${Math.round(M*.86)}px ${gr}`,o.fillStyle="#fff",x.forEach((d,v)=>d.forEach((_,N)=>{let C,P;t?(C=n/2+(x.length-1)/2*S-v*S,P=T+(N+.5)*M):(C=(n-d.length*M)/2+(N+.5)*M,P=T+v*S+M/2),o.save(),o.translate(C,P),t&&c2.has(_)&&o.rotate(Math.PI/2),t&&h2.has(_)&&o.translate(M*.3,-M*.3),o.fillText(_,0,M*.04),o.restore()})),f){let d=Math.round(t?n*.06:s*.11);for(;o.font=`700 ${d}px ${gr}`,!(o.measureText(f).width<=n*.92||d<=14);)d-=2;o.fillStyle="rgba(226,232,240,.92)",o.fillText(f,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(M,S,T,x.length),l.n.value.set(x[0]?x[0].length:0,x[1]?x[1].length:0,x[2]?x[2].length:0,x[3]?x[3].length:0),l.t.value.z=y,l.t.value.w=g,a.needsUpdate=!0}function u(){a&&(a.dispose(),a=null)}return{u:l,draw:m,dispose:u}}function u2(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=za(1024,256),r=new dn(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let h=150;for(;s.font=`900 ${h}px ${gr}`,!(s.measureText(l).width<=1024*.94||h<=40);)h-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=h*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(l,1024/2,256*.62),s.fillStyle="#fff",s.fillText(l,1024/2,256*.62),c&&(s.font=`800 46px ${gr}`,s.fillStyle="#ffe08a",s.fillText(c,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{tex:r,draw:o,dispose:a}}function f2(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=za(640,200),r=new dn(n),r.colorSpace=$e,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let h=40;s.beginPath(),s.moveTo(h,8),s.arcTo(632,8,632,192,h),s.arcTo(632,192,8,192,h),s.arcTo(8,192,8,8,h),s.arcTo(8,8,632,8,h),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${gr}`,s.fillText(l||"YOU",640/2,c?200*.38:200/2,640*.9),c&&(s.font=`700 44px ${gr}`,s.fillText(c,640/2,200*.74,640*.9)),r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{draw:o,ready:()=>!!r,asp:640/200,dispose:a}}function d2(){let[t,e]=za(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,o,a=78)=>{e.font=`${a}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,o*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${gr}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new dn(t);return s.colorSpace=$e,s}function p2(){let[i,t]=za(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new dn(i);return n.colorSpace=$e,n}var m2=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,g2=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  uniform vec3 uPal[8], uC1, uC2, uC3; uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK; uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${bh}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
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
    for (int i = 0; i < ${bh}; i++) {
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
  }`;var v2=()=>{};function Q0(i,t){let e=typeof t=="number"?Array.from({length:t},()=>({x:0,y:0,z:0,sx:1,sy:1})):t,n=e.length,s=new Ne(1,1);s.translate(0,.5,0);let r=new Float32Array(n);for(let u=0;u<n;u++)r[u]=u;s.setAttribute("aSeed",new Ke(r,1));let o=new Ae({uniforms:{...i},transparent:!0,depthWrite:!1,blending:pn,side:Xe,vertexShader:`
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
      }`}),a=new fn(s,o,Math.max(1,n));a.count=n;let l=new Pe,c=new X,h=new Tn,m=new X;for(let u=0;u<n;u++){let p=e[u];l.compose(c.set(p.x,p.y,p.z),h,m.set(p.sx,p.sy,1)),a.setMatrixAt(u,l)}return a.instanceMatrix.needsUpdate=!0,a.renderOrder=3,a.frustumCulled=!1,a.raycast=v2,a}function tm(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var x2=["truss","pod","mh","up","back","boom","follow"],Of={truss:28,pod:26,mh:34,up:26,back:30,boom:26,follow:44},Bf={truss:.92,pod:1.05,mh:1.25,up:1.05,back:1.35,boom:.88,follow:.55},Ys={truss:[.11,2],pod:[.09,1.65],mh:[.045,.52],up:[.045,.72],back:[.045,.48],boom:[.06,.88],follow:[.12,1.3]},y2={truss:.62,pod:.58,mh:.64,up:.44,back:.58,boom:.58},em={truss:[6,1],pod:[5,.9],mh:[3,.85],up:[4,.65],back:[3,.2],boom:[4,.8],follow:[3,0]},ka=32,_2=new qt("#ffeed6"),Ga=new qt("#f2f6ff"),Sh=()=>{},nm=(i,t,e)=>Math.min(e,Math.max(t,i));function im(i,t,e,{scale:n=1,tier:s=2,reduce:r=!1}={}){let o=[],a=[];for(let b of x2){let z=e[b]||0;for(let ht=0;ht<z;ht++){let tt=o.length,Rt=b!=="follow"?a.length:-1;Rt>=0&&a.push(tt),o.push({position:new X,dir:new X(0,b==="truss"||b==="pod"?-1:1,0),userData:{kind:b,i:ht,n:z,x:z>1?ht/(z-1)*2-1:0,side:ht%2?1:-1,ph:ht*1.7,col:ht%3,idx:tt,lensIdx:Rt}})}}let l=o.length,c=a.length,h={uTier:{value:s},uSpread:{value:1},uGobo:{value:0},uSpin:{value:0},uFloorY:{value:0}},m=new ln(1,1,1,24,1,!0);m.translate(0,-.5,0);let u=new Float32Array(l*4),p=new Float32Array(l*3),f=new Float32Array(l*2),y=new Float32Array(l*3);o.forEach(({userData:{kind:b,ph:z,side:ht}},tt)=>{u.set([Ys[b][0],Ys[b][1]*n,Of[b]*n,Bf[b]],tt*4),y.set([em[b][0],em[b][1],z*ht],tt*3),f[tt*2]=Of[b]*n});let x=new Ke(p,3),g=new Ke(f,2);m.setAttribute("aGeom",new Ke(u,4)),m.setAttribute("aGobo",new Ke(y,3)),m.setAttribute("aCol",x),m.setAttribute("aDyn",g);let w=new Ae({uniforms:{...t,...h},...di,side:kn,vertexShader:`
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
      uniform float uTime, uTier, uSpread, uGobo, uSpin, uFloorY, uHdr;
      ${Jn}
      ${Fa}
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
      }`}),M=new fn(m,w,Math.max(1,l));M.count=l,M.frustumCulled=!1,M.raycast=Sh,l>0&&i.add(M);let S=new ln(.18,.24,.52,8);S.translate(0,.24,0);let T=new In({color:"#151923",metalness:.72,roughness:.36}),d=new fn(S,T,Math.max(1,c));d.count=c,d.frustumCulled=!1,d.raycast=Sh,c>0&&i.add(d);let v=new Ne(1,1),_=new Float32Array(Math.max(1,c)*3),N=new Float32Array(Math.max(1,c)*4),C=new Ke(_,3),P=new Ke(N,4);v.setAttribute("aCol",C),v.setAttribute("aDir",P);let U=new Ae({uniforms:{...t,...h},...di,vertexShader:`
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
      }`}),G=new fn(v,U,Math.max(1,c));G.count=c,G.renderOrder=3,G.frustumCulled=!1,G.raycast=Sh,c>0&&i.add(G);let R=new Ne(2,2),B=new Float32Array(ka*4),W=new Float32Array(ka*3),j=new Ke(B,4),at=new Ke(W,3);R.setAttribute("aCol",j),R.setAttribute("aGobo",at);let J=new Ae({uniforms:{...t,...h},...di,side:Xe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
      attribute vec4 aCol; attribute vec3 aGobo;
      varying vec2 vP; varying vec4 vCol; varying vec3 vGobo; varying float vD;
      void main() {
        vP = uv * 2.0 - 1.0; vCol = aCol; vGobo = aGobo;
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vP; varying vec4 vCol; varying vec3 vGobo; varying float vD;
      uniform float uTier, uGobo, uSpin, uHdr;
      ${Jn}
      ${Fa}
      void main() {
        float r = length(vP);
        if (r > 1.0) discard;
        float body = 1.0 - smoothstep(0.45, 1.0, r), core = exp(-r * r * 3.8);
        float a = vCol.a * (body * 0.72 + core * 0.65);
        if (uTier > 1.5) {
          float dir = vGobo.z < 0.0 ? -1.0 : 1.0;
          float bars = smoothstep(0.16, 0.82, 0.5 + 0.5 * cos(atan(vP.y, vP.x) * vGobo.x + vGobo.z + uSpin * dir));
          a *= mix(1.0, 0.22 + 1.12 * bars, uGobo * vGobo.y * smoothstep(0.06, 0.32, r));
        }
        a *= mix(0.45, 1.0, fogK(vD));
        float gain = mix(min(0.85, a), min(1.8, a * 1.15), uHdr);
        vec3 col = beamColor(vCol.rgb, core, uHdr);
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`}),k=new fn(R,J,ka);k.count=0,k.visible=!1,k.frustumCulled=!1,k.raycast=Sh,i.add(k);let D=new X,wt=new X,vt=new Pe,lt=new Tn,ct=new Tn,ot=new X(1,1,1),Pt=new X(0,-1,0),Q=new X,zt=new X,ee=new X,Ut=new X,Nt=new X(0,1,0);function Vt(){let b=Math.sqrt(n);a.forEach((z,ht)=>{let tt=o[z],Rt=y2[tt.userData.kind]*b;D.copy(tt.position),(tt.userData.kind==="truss"||tt.userData.kind==="pod")&&(D.y-=.26),G.setMatrixAt(ht,vt.compose(D,ct,wt.set(Rt,Rt,Rt)))}),G.instanceMatrix.needsUpdate=!0}let Ft=new qt("#02b4f5"),$t=new qt("#ff2e7e"),he=Ft.clone(),fe=$t.clone(),Wt=Ga.clone(),oe="",ne=!0,ge="",de={};function Se(b){let z=new qt(b);return z.getHSL(de),de.s>.3&&de.l<.93?z.setHSL(de.h,Math.min(1,de.s*1.25),nm(de.l,.42,.54)):z}function Z(b){let z=(b&&b.length?b:["#02b4f5"]).map(Se),ht=Rt=>Rt.getHSL(de).s>.3&&de.l>.12&&de.l<.93;Ft=z.find(ht)||z[0];let tt=z.find(Rt=>ht(Rt)&&Math.abs(Rt.r-Ft.r)+Math.abs(Rt.g-Ft.g)+Math.abs(Rt.b-Ft.b)>.24);tt?$t=tt:(Ft.getHSL(de),$t=new qt().setHSL((de.h+.09)%1,.95,.56)),ge||(he.copy(Ft),fe.copy($t),Wt.copy(Ga),ne=!0)}function ye(b,z){let ht=b?`${b}|${z||""}`:"";ht!==ge&&(ge=ht,b?(he.copy(Se(b)),fe.copy(z?Se(z):Ga),Wt.copy(z?new qt(z):Ga)):(he.copy(Ft),fe.copy($t),Wt.copy(Ga)),ne=!0)}function pe(b){if(!(!ne&&b===oe)){oe=b,ne=!1;for(let z=0;z<l;z++){let{kind:ht,i:tt,x:Rt,lensIdx:Ot}=o[z].userData,_t=he;ht==="follow"?_t=_2:ht==="back"?_t=tt%2&&b!=="primary"?Wt:he:b==="whiteAccent"?_t=ht==="mh"||ht==="pod"&&tt%2===1||ht==="truss"&&tt%4===1?Wt:he:b==="splitLR"?_t=Rt<0?he:fe:b==="dual"&&(_t=ht==="mh"||ht==="boom"||ht==="pod"?fe:he),p.set([_t.r,_t.g,_t.b],z*3),Ot>=0&&_.set([_t.r,_t.g,_t.b],Ot*3)}x.needsUpdate=C.needsUpdate=!0}}function se(b,z,ht,tt,Rt,Ot){let{kind:_t,i:Ct,x:kt,side:Y,ph:Lt}=z.userData,H=r?0:Math.sin(Rt.swing*Math.PI*.5+Lt)*.045;if(_t==="truss"||_t==="pod"){let $=_t==="pod",rt=0,xt=$?.28:.16;if(ht==="apex"){b.set(-kt*.35,-.78,.52).normalize();return}ht==="curtain"||ht==="standby"?(rt=$?kt*.12:0,xt=$?.24:.16):ht==="razor"?(rt=Y*(Ct%3===0?.76:.34),xt=$?.42:Ct%2?.52:.24):ht==="lattice"?(rt=Y*($?1.08:1.26)+kt*.12,xt=($?.62:.56)+.08*Math.sin(tt*1.1+Lt)):ht==="xcross"?(rt=Y*($?.92:1.18),xt=$?.56:.52):ht==="chase"?(rt=Y*.55,xt=Ct%2?.66:.24):ht==="fanout"?(rt=kt*($?1.05:.88),xt=($?.88:.8)+.12*Math.sin(tt*1.3+Lt)):ht==="wave"?(rt=.4*Math.sin(tt*.85+kt*2.2),xt=.56+.38*Math.sin(tt+kt*2.4+($?1.2:0))):(rt=.85*Math.sin(tt*1.9+Lt),xt=.58+.42*Math.sin(tt*1.15+Lt*.85)),rt+=H,b.set(Math.sin(rt)*Math.sin(xt),-Math.cos(xt),Math.cos(rt)*Math.sin(xt));return}if(_t==="boom"){let $=Math.floor(Ct/2),rt=.04-$*.1,xt=.12;if(ht==="razor")rt=$%2?.14:-.18,xt=.28;else if(ht==="lattice")rt=-.22+$*.18,xt=.68+.22*Math.sin(tt*1.15+$);else if(ht==="xcross")rt=$%2?.32:-.18;else if(ht==="chase")rt=-.22+$*.24;else if(ht==="fanout")rt=.18+$*.11,xt=.95;else if(ht==="wave")rt=.16*Math.sin(tt+$*1.1);else if(ht==="apex"){b.subVectors(Ot,z.position).normalize();return}else ht==="ballyhoo"&&(rt=.32*Math.sin(tt*1.7+Lt),xt=.38+.42*Math.sin(tt*1.2+$));b.set(-Y,rt+H,xt).normalize();return}let I=_t==="back",F=_t==="up",V=0,pt=I?.48:F?.28:.26;if(ht==="apex"){let $=zt.set(Ot.x,Ot.y+(_t==="mh"?9:6),Math.max(Ot.z+8,z.position.z+4));b.subVectors($,z.position).normalize();return}ht==="curtain"||ht==="standby"?V=I?kt*.22:F?kt*.08:kt*.12:ht==="razor"?(V=(Ct%3===0?0:Y*(I?.34:.46))+kt*.08,pt+=Ct%2?.14:.05):ht==="lattice"?(V=Y*(I?.52:.66)+kt*.14,pt+=.18+.08*Math.sin(tt*1.2+Lt)):ht==="xcross"?(V=Y*(I?.38:.54),pt+=.1):ht==="chase"?(V=Y*(I?.22:.34)+kt*.14,pt+=.14):ht==="fanout"?(V=kt*(I?.68:.86),pt+=(I?.24:.44)+.08*Math.sin(tt*1.3+Lt)):ht==="wave"?(V=.3*Math.sin(tt+kt*2.8),pt+=.16+.16*Math.sin(tt*.75+kt)):(V=Y*(.24+.46*(.5+.5*Math.sin(tt*1.65+Math.floor(Ct/2)*.7)))+kt*.2,pt+=.28+.32*Math.sin(tt*1.15+Lt)),V+=H,b.set(Math.sin(V),Math.cos(V)*Math.cos(pt),Math.sin(pt)).normalize()}let Bt=0;function It(b,z,ht,tt){for(let Rt of tt){let Ot=(b.y-Rt.y)/-z.y,_t=b.x+z.x*Ot,Ct=b.z+z.z*Ot;if(Ot>0&&_t>Rt.x0&&_t<Rt.x1&&Ct>Rt.z0&&Ct<Rt.z1)return Bt=Rt.y,Ot}return Bt=ht,(b.y-ht)/-z.y}function Xt(b,z,ht,tt,Rt,Ot,_t,Ct,kt,Y=!1){let Lt=Math.min(4.2,1/Math.max(.24,Math.abs(Rt.y)));ee.set(Rt.x,0,Rt.z),ee.lengthSq()<1e-4&&ee.set(1,0,0),ee.normalize(),Ut.crossVectors(Nt,ee),vt.makeBasis(ee.multiplyScalar(Ot*Lt),Ut.multiplyScalar(Ot),Nt),vt.setPosition(z,ht+(Y?-.18-b*.002:.035+b*.0012),tt),k.setMatrixAt(b,vt),B.set([p[_t],p[_t+1],p[_t+2],Ct],b*4),W.set([y[kt],y[kt+1],y[kt+2]],b*3)}function Zt(b,{light:z,dt:ht=.016,floorY:tt=0,decks:Rt=[],apex:Ot,follow:_t,roofY:Ct=null,roofBounds:kt=null}){h.uSpread.value=z.beamSpread,h.uGobo.value=z.goboDepth,h.uSpin.value=z.spinPhase,h.uFloorY.value=tt,ye(z.c1||null,z.c2||null),pe(z.colorMode);let Y=z.preset==="ballyhoo"||z.preset==="razor"||z.preset==="lattice",Lt=r?1:1-Math.exp(-ht/(Y?.1:.26)),H=b.hit||0,I=Math.floor(b.swing*(z.preset==="ballyhoo"?2:1)),F=s>=2?18:s>=1?8:0,V=Ct&&s>=1?s>=2?14:6:0,pt=0,$=0,rt=0;for(let xt=0;xt<l;xt++){let Et=o[xt],{kind:st,i:nt,lensIdx:bt}=Et.userData,gt=Of[st]*n,Ht=z[st]!=null?z[st]:z.truss,ft=gt,K=Ht*(st==="follow"||st==="back"?.88+H*.18:.78+H*.55);if(z.sparse>0&&(st==="mh"||st==="up"||st==="truss"||st==="pod")){let q=((I>>1)+nt)%3;K*=q===0?1.38:1-z.sparse*.94}else if(z.chase&&(st==="mh"||st==="up"||st==="truss"||st==="pod"||st==="boom")){let q=(I+(st==="boom"?nt>>1:nt)&1)===0;K*=z.preset==="chase"?q?1.25:.08:q?1.12:.52}st==="follow"?(_t(Et,b,zt),Et.dir.subVectors(zt,Et.position),ft=Et.dir.length()*1.12,Et.dir.normalize()):(se(Q,Et,z.preset,z.sweep,b,Ot),Et.dir.lerp(Q,Lt).normalize());let dt=Et.dir;if(dt.y<-.08&&K>.004){let q=It(Et.position,dt,tt,Rt);if(st!=="follow"&&(ft=Math.min(gt*1.55,q*1.24)),$<F&&pt<ka&&q<gt*1.55&&!(Et.userData.n>F&&nt%2)){let it=Ys[st][0]+(Ys[st][1]*n*z.beamSpread-Ys[st][0])*q/gt,Dt=K*Bf[st]*1.35*(.38+.62*-dt.y)/(.55+.38*it/2);Xt(pt,Et.position.x+dt.x*q,Bt,Et.position.z+dt.z*q,dt,it,xt*3,Dt,xt*3,!1),pt++,$++}}else if(Ct&&dt.y>.18&&K>.08&&(st==="mh"||st==="up"||st==="back")){let q=Ct(Et.position.x,Et.position.z),it=(q-Et.position.y)/dt.y;if(it>4&&it<gt*2.4){let Dt=Et.position.x+dt.x*it,Yt=Et.position.z+dt.z*it;if(q=Ct(Dt,Yt),it=(q-Et.position.y)/dt.y,Dt=Et.position.x+dt.x*it,Yt=Et.position.z+dt.z*it,(!kt||Math.abs(Dt)<kt.x&&Math.abs(Yt)<kt.z)&&it>4&&it<gt*2.4&&(ft=Math.min(ft,it*1.06),rt<V&&pt<ka&&(nt%2===0||s>=2))){let ae=Math.min(6.5*n,Math.max(1.2,(Ys[st][0]+(Ys[st][1]*n*z.beamSpread-Ys[st][0])*it/gt)*1.35)),Kt=K*Bf[st]*.68*(.3+.7*dt.y)*Math.max(.2,1-it/(gt*2.6));Xt(pt,Dt,q,Yt,dt,ae,xt*3,Kt,xt*3,!0),pt++,rt++}}}lt.setFromUnitVectors(Pt,dt),M.setMatrixAt(xt,vt.compose(Et.position,lt,ot)),f[xt*2]=ft,f[xt*2+1]=K,bt>=0&&(N.set([dt.x,dt.y,dt.z,K],bt*4),d.setMatrixAt(bt,vt.compose(Et.position,lt,ot)))}M.instanceMatrix.needsUpdate=g.needsUpdate=P.needsUpdate=!0,c>0&&(d.instanceMatrix.needsUpdate=!0),k.count=pt,k.visible=pt>0,pt&&(k.instanceMatrix.needsUpdate=j.needsUpdate=at.needsUpdate=!0)}function L(b){s=nm(b,0,2),h.uTier.value=s,s||(k.visible=!1)}return{beams:o,beamMesh:M,headMesh:d,lensMesh:G,poolMesh:k,placeLenses:Vt,setColors:Z,setTier:L,update:Zt,state:()=>({beams:l,pools:k.visible?k.count:0,tier:s})}}var wh=()=>{},M2=`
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
  }`,b2=`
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
  }`,S2=`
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
  }`,w2=`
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
  }`,sm=`
  attribute float aAlt;
  varying vec2 vUv; varying float vD; varying float vAlt;
  void main() {
    vUv = uv;
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,T2=`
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
  }`,A2=`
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
  }`;function E2({venue:i,seats:t=[],front:e,zBack:n}){let s=i&&i.floor&&i.floor.w?i.floor.w/2:48,r=i&&i.floor&&i.floor.d?i.floor.d/2:Math.abs(n||90),o=Math.max(0,r-s),a=1/0,l=0,c=!1;for(let S=0;S<t.length;S++){let T=t[S];if(T.kind!=="floor")continue;c=!0,T.z<a&&(a=T.z);let d=Math.max(-o,Math.min(o,T.z)),v=Math.hypot(T.x,T.z-d);v>l&&(l=v)}c||(l=s*.84,a=e+5);let h=Math.min(s-1.5,Math.max(l+1.5,(l+s)/2)),m=Math.min(a-2.2,(e+a)/2),u=Math.max(0,-o-m),p=Math.sqrt(Math.max(1,h*h-u*u)),f=Math.asin(Math.min(.95,u/h)),y=[],x=(S,T,d,v,_,N)=>{for(let C=0;C<N;C++){let P=v+(_-v)*(C/N);y.push([S+Math.cos(P)*d,T+Math.sin(P)*d])}};for(let S=0;S<24;S++)y.push([-p+2*p*S/24,m]);f>.01&&x(0,-o,h,-f,0,10);for(let S=0;S<24;S++)y.push([h,-o+2*o*S/24]);x(0,o,h,0,Math.PI,48);for(let S=0;S<24;S++)y.push([-h,o-2*o*S/24]);f>.01&&x(0,-o,h,Math.PI,Math.PI+f,10);let g=[0];for(let S=0;S<y.length;S++){let T=y[S],d=y[(S+1)%y.length];g.push(g[S]+Math.hypot(d[0]-T[0],d[1]-T[1]))}let w=g[y.length]||1;function M(S){let T=(S%1+1)%1*w,d=0,v=y.length;for(;v-d>1;){let U=d+v>>1;g[U]<=T?d=U:v=U}let _=y[d],N=y[(d+1)%y.length],C=g[d+1]-g[d]||1,P=(T-g[d])/C;return{x:_[0]+(N[0]-_[0])*P,z:_[1]+(N[1]-_[1])*P,yaw:Math.atan2(N[0]-_[0],N[1]-_[1])}}return{rx:h,zFront:m,total:w,at:M}}function C2({venue:i,front:t,zBack:e}){let n=Math.min(48,i.floor.w*.42),s=Math.min(54,(e-t)*.42),r=t+s+8;return{rx:n,rz:s,cz:r,at(o){let a=o*Math.PI*2;return{x:Math.sin(a)*n,y:22+Math.sin(a*2)*1.8,z:r-Math.cos(a)*s}}}}function rm({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:o,trussY:a,zBack:l,venue:c,seats:h=[],fxCfg:m={},roofY:u=null,mobile:p=!1,reduce:f=!1,silhouetteTex:y,glowTex:x}){let g=m||{},w=new Mn;i.add(w);let M=new hn,S=null,T=0;if(g.splitScreen&&s){let{sc:Nt,pos:Vt}=s,Ft=Nt.w/2+.15,$t=new In({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),he=new Je({color:"#5fd4ff",transparent:!0,opacity:.8,blending:pn}),fe=Wt=>{let oe=new Mn,ne=new le(new ke(Ft,Nt.h+.2,.14),$t);oe.add(ne);let ge=new le(new Ne(.18,Nt.h),he);return ge.position.set(-Wt*(Ft/2-.09),0,.09),oe.add(ge),oe.position.set(Vt.x+Wt*(Ft/2),Vt.y,Vt.z+.12),t.add(oe),{g:oe,side:Wt,x0:Vt.x+Wt*(Ft/2),travel:Ft+1.4}};S={list:[fe(-1),fe(1)],seamMat:he,doorMat:$t}}let d={uWater:{value:0}},v=null,_=!1,N=0,C=0;function P(){if(_||!g.water)return;_=!0;let Nt=new Ae({uniforms:{...e,...d},transparent:!0,depthWrite:!1,blending:pn,side:Xe,vertexShader:M2,fragmentShader:b2}),Vt=new Ne(1,1);Vt.translate(0,.5,0);let Ft=p?4:6;v=new fn(Vt,Nt,Ft);for(let $t=0;$t<Ft;$t++){let he=($t+.5)/Ft-.5;M.position.set(he*(n.w*.78),n.h,o-.45),M.rotation.set(0,0,0),M.scale.set(2.8,12.5,1),M.updateMatrix(),v.setMatrixAt($t,M.matrix)}v.instanceMatrix.needsUpdate=!0,v.visible=!1,v.frustumCulled=!1,v.raycast=wh,w.add(v)}let U={uI:{value:0},uLaserCol:{value:new qt("#dceeff")},uLaserMix:{value:0}},G=null,R=null,B=null,W=[],j=!1;function at(){if(j||!g.lasers)return;j=!0;let Nt=p?16:24,Vt=new ln(.04,.22,140,6,1,!0);Vt.translate(0,-70,0);let Ft=new Float32Array(Nt);for(let Wt=0;Wt<Nt;Wt++){let oe=Wt/(Nt-1)*2-1;Ft[Wt]=Wt%2?1:0,W.push({k:oe,x:oe*(n.w*.48),y:a-.15,z:r.z+1.5})}Vt.setAttribute("aAlt",new Ke(Ft,1));let $t=new Ae({uniforms:{...e,...U},...di,side:Xe,vertexShader:S2,fragmentShader:w2});G=new fn(Vt,$t,Nt),G.visible=!1,G.frustumCulled=!1,G.raycast=wh,w.add(G);let he=new Ne(110,125);he.translate(0,62.5,0),he.setAttribute("aAlt",new Ke(new Float32Array([0,.5,1]),1));let fe=new Ae({uniforms:{...e,...U},...di,side:Xe,vertexShader:sm,fragmentShader:T2});if(R=new fn(he,fe,3),R.visible=!1,R.frustumCulled=!1,R.raycast=wh,w.add(R),u){let Wt=new Ne(2.6,2.6);Wt.rotateX(Math.PI/2),Wt.setAttribute("aAlt",new Ke(Ft.slice(),1));let oe=new Ae({uniforms:{...e,...U},...di,side:Xe,vertexShader:sm,fragmentShader:A2});B=new fn(Wt,oe,Nt),B.visible=!1,B.frustumCulled=!1,B.raycast=wh,w.add(B)}}let J=null,k=!1,D=!1,wt=0,vt=null,lt=null,ct=null,ot=null,Pt=g.roam||"";function Q(){if(!(k||!Pt)){if(k=!0,Pt==="balloon"){J=new Mn,lt=new In({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let Nt=new le(new ma(4.2,20,14),lt);Nt.position.y=6.2,J.add(Nt),vt=new Li(new Mi({map:x,color:"#5fd4ff",transparent:!0,opacity:.5,blending:pn,depthWrite:!1})),vt.scale.set(14,14,1),vt.position.y=6.2,J.add(vt);let Vt=new Je({color:"#cbd5e1"});for(let[he,fe]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let Wt=new le(new ln(.03,.03,3.2,4),Vt);Wt.position.set(he,2.5,fe),J.add(Wt)}let Ft=new le(new ke(2.1,1.1,2.1),new In({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));Ft.position.y=.55,J.add(Ft);let $t=new Li(new Mi({map:y,transparent:!0,depthWrite:!1}));$t.scale.set(1.25,2.1,1),$t.position.set(0,1.55,0),J.add($t),J.visible=!1,i.add(J)}else if(Pt==="cart"){ct=E2({venue:c,seats:h,front:o,zBack:l}),J=new Mn,lt=new In({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let Nt=new le(new ke(2.2,1.4,3.4),lt);Nt.position.y=.7,J.add(Nt);let Vt=new le(new ke(2.35,.16,3.55),new Je({color:"#7dd3fc"}));Vt.position.y=1.42,J.add(Vt),vt=new Li(new Mi({map:x,color:"#5fd4ff",transparent:!0,opacity:.45,blending:pn,depthWrite:!1})),vt.scale.set(8,8,1),vt.position.y=2.4,J.add(vt);let Ft=new Li(new Mi({map:y,transparent:!0,depthWrite:!1}));Ft.scale.set(1.25,2.1,1),Ft.position.set(0,2.45,0),J.add(Ft),J.visible=!1,i.add(J)}}}function zt(Nt){if(J){if(Pt==="balloon"){ot=ot||C2({venue:c,front:o,zBack:l});let Vt=ot.at(Nt);J.position.set(Vt.x,Vt.y,Vt.z)}else if(Pt==="cart"&&ct){let Vt=ct.at(Nt);J.position.set(Vt.x,.05,Vt.z),J.rotation.y=Vt.yaw}}}function ee(Nt){return Pt?(D=!!Nt,D&&(Q(),zt(wt)),D):!1}function Ut(Nt,Vt,Ft,$t,he=1,fe=null){if(S){T+=((Vt?1:0)-T)*Math.min(1,Nt*(f?40:1.8));let ne=T<.5?2*T*T:1-Math.pow(-2*T+2,2)/2;S.list.forEach(ge=>{ge.g.position.x=ge.x0+ge.side*ge.travel*ne,ge.g.visible=T<.995}),S.seamMat.color.copy(e.uC1.value),S.seamMat.opacity=(1-ne)*(.45+.45*(1-$t))}let Wt=Vt||$t<.98;if(g.water&&(Wt||N>.02)){P(),Wt&&e.uFireK.value>.1&&(C=Math.max(C,2.4)),C>0&&(C=Math.max(0,C-Nt));let oe=Wt&&Ft?Math.max(e.uFireK.value,C>0?Math.min(1,C*.8):0,Ft.raise>.65?(Ft.raise-.55)*1.6:0):0;N+=(oe-N)*Math.min(1,Nt*(oe>N?7:2.6)),d.uWater.value=N,v&&(v.visible=N>.02)}if(g.lasers&&(Wt||j)){Wt&&at();let oe=Wt&&Ft,ne=Ft&&Ft.t||0,ge=Ft&&Ft.hit||0,de=Ft&&Ft.raise||0,Se=e.uFireK.value,Z=oe?bn.clamp(.24+ge*.36+de*.36+Se*.45,0,1)*he:0;if(G){let ye=Z>.04;if(G.visible=ye,R&&(R.visible=ye),B&&(B.visible=ye),U.uI.value=Z,fe&&fe.laserCol?(U.uLaserCol.value.set(fe.laserCol),U.uLaserMix.value=1):U.uLaserMix.value=0,ye){let pe=!!(fe&&fe.preset==="lattice");M.scale.set(1,1,1);for(let se=0;se<W.length;se++){let Bt=W[se],It=f?0:Math.sin(ne*(pe?1.15:.95)+Bt.k*2.2)*(pe?.16:.32),Xt=se%2?1:-1,Zt=pe?-Math.PI*.61-se%3*.085-Math.cos((f?0:ne*.7)+se)*.06:-Math.PI*.68-Math.cos((f?0:ne*.58)+Math.abs(Bt.k)*1.6)*.16,L=pe?Xt*(.72+Math.abs(Bt.k)*.34)+It:Bt.k*.58+It,b=pe?Xt*.52+Bt.k*.18:Bt.k*.4;if(M.position.set(Bt.x,Bt.y,Bt.z),M.rotation.set(Zt,L,b),M.updateMatrix(),G.setMatrixAt(se,M.matrix),B&&u){let z=-M.matrix.elements[4],ht=-M.matrix.elements[5],tt=-M.matrix.elements[6];if(ht>.08){let Rt=u(Bt.x,Bt.z+35),Ot=Math.min(130,Math.max(10,(Rt-Bt.y)/ht)),_t=Bt.x+z*Ot,Ct=Bt.z+tt*Ot;Rt=u(_t,Ct),M.position.set(_t,Rt-.25,Ct),M.rotation.set(0,0,0),M.scale.setScalar(1+ge*.5),M.updateMatrix(),B.setMatrixAt(se,M.matrix),M.scale.set(1,1,1)}}}if(G.instanceMatrix.needsUpdate=!0,B&&(B.instanceMatrix.needsUpdate=!0),R){let se=f?0:ne;for(let Bt=0;Bt<3;Bt++){let It=Bt-1;M.position.set(It*(n.w*.22),a-.3,r.z+1.8),M.rotation.set(Math.PI*.41+Math.sin(se*.52+Bt*2.1)*.09,It*.24+Math.cos(se*.38+Bt)*.14,Math.sin(se*.45+Bt*1.7)*.18),M.scale.set(1,1,1),M.updateMatrix(),R.setMatrixAt(Bt,M.matrix)}R.instanceMatrix.needsUpdate=!0}}}}if(Pt&&(D||k)){let oe=D&&Wt;if(oe&&Q(),J&&(J.visible=oe,oe)){f||(wt=(wt+Nt/46)%1),zt(wt);let ne=e.uC1.value;lt&&lt.emissive.copy(ne),vt&&vt.material.color.copy(ne)}}}return{update:Ut,setRoam:ee,triggerWater(){g.water&&(P(),C=2.4)},isRoam:()=>D&&!!Pt,roamKind:()=>Pt,state:()=>({doors:S?+T.toFixed(2):null,water:g.water?+N.toFixed(2):null,lasers:G&&G.visible?W.length:0,roam:D&&Pt?Pt:null})}}var R2=`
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
  }`,P2=`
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
  }`,om=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,I2=`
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
  }`,L2=`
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
  }`,D2=`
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
  }`,N2=`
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
  }`,U2=`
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
  }`,F2=`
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
  }`;function am({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:o,venue:a,towers:l=[],backHaze:c=null,mobile:h=!1,reduce:m=!1,glowTex:u}){let p=h?180:380,f=h?140:280,y=!1,x=null,g=null,w=null,M=[],S=null,T=null,d=null,v=null,_=null,N=null,C=null,P=null,U=null,G=null,R=h?1:2,B=99,W=0,j=-99,at=new qt,J=new qt("#ffffff");function k(){y&&(x.visible=!m&&R>=1,g.setDrawRange(0,R>=2?p:Math.round(p*.55)),M[0].visible=R>=1,M[1].visible=R>=2,R<1&&N&&(N.visible=!1),S.instanceCount=R>=2?f:Math.round(f*.6))}function D(){if(y)return;y=!0;let ct=new Mn;i.add(ct);let ot=a.floor.w,Pt=Math.min(95,Math.abs(o-s)+18),Q=Math.max(16,r+4);g=new un;let zt=new Float32Array(p*3),ee=new Float32Array(p*3),Ut=1337,Nt=()=>(Ut=Ut*16807%2147483647)/2147483647;for(let tt=0;tt<p;tt++)zt[tt*3]=(Nt()-.5)*ot*1.15,zt[tt*3+1]=Nt()*Q,zt[tt*3+2]=s-6+Nt()*Pt,ee[tt*3]=Nt(),ee[tt*3+1]=Nt(),ee[tt*3+2]=Nt();g.setAttribute("position",new Un(zt,3)),g.setAttribute("aSeed",new Un(ee,3)),w={uPR:{value:1},uSpan:{value:[ot,Q]}};let Vt=new Ae({uniforms:{...e,...w},transparent:!0,depthWrite:!1,blending:pn,vertexShader:R2,fragmentShader:P2});x=new cr(g,Vt),x.frustumCulled=!1,x.layers.set(2),ct.add(x);let Ft=Math.min(ot*.95,n.w*1.85),$t=Math.min(36,Math.max(20,Pt*.42)),he=new Ne(Ft,$t);for(let tt=0;tt<2;tt++){let Rt=new Ae({uniforms:{...e,uLayer:{value:tt}},transparent:!0,depthWrite:!1,blending:pn,side:Xe,vertexShader:om,fragmentShader:I2}),Ot=new le(he,Rt);Ot.rotation.x=-Math.PI/2,Ot.position.set(0,n.h+.35+tt*1.75,s+$t*.32-4),Ot.layers.set(2),ct.add(Ot),M.push(Ot)}let fe=new Ne(1,1,1,6);S=new Di,S.index=fe.index,S.attributes.position=fe.attributes.position;let Wt=new Float32Array(f*3),oe=new Float32Array(f*3),ne=new Float32Array(f*4);for(let tt=0;tt<f;tt++){let Rt=tt%4-1.5;Wt[tt*3]=Rt*(n.w*.24)+(Nt()-.5)*1.4,Wt[tt*3+1]=n.h+.3,Wt[tt*3+2]=s-.3,oe[tt*3]=Rt*3.8+(Nt()-.5)*14,oe[tt*3+1]=14+Nt()*13,oe[tt*3+2]=9+Nt()*24,ne[tt*4]=Nt()*Math.PI*2,ne[tt*4+1]=3.2+Nt()*5.5,ne[tt*4+2]=Nt(),ne[tt*4+3]=Nt()*.28}S.setAttribute("aOrigin",new Ke(Wt,3)),S.setAttribute("aVel",new Ke(oe,3)),S.setAttribute("aMisc",new Ke(ne,4)),S.instanceCount=f,T={uAge:{value:99}};let ge=new Ae({uniforms:{...e,...T},transparent:!0,depthWrite:!1,side:Xe,vertexShader:L2,fragmentShader:D2});d=new le(S,ge),d.frustumCulled=!1,d.visible=!1,ct.add(d);let de=h?6:8,Se=h?3:5,Z=de+Se+l.length,ye=new Ne(2,2),pe=new Di;pe.index=ye.index,pe.attributes.position=ye.attributes.position,pe.attributes.uv=ye.attributes.uv;let se=new Float32Array(Z*3),Bt=new Float32Array(Z);for(let tt=0;tt<de;tt++)se.set([((tt+.5)/de-.5)*n.w*.88,r+.12,s+.2],tt*3);for(let tt=0;tt<Se;tt++)se.set([((tt+.5)/Se-.5)*n.w*.7,r+.28,s-.15],(de+tt)*3);l.forEach((tt,Rt)=>se.set(tt,(de+Se+Rt)*3)),Bt.fill(1,de),pe.setAttribute("aPos",new Ke(se,3)),pe.setAttribute("aMode",new Ke(Bt,1)),pe.instanceCount=Z,_={uSize:{value:Math.max(1.8,Math.min(3,n.w*.06))},uThermal:{value:0},uStrobe:{value:0}};let It=new Ae({uniforms:{...e,..._},...di,vertexShader:N2,fragmentShader:U2});v=new le(pe,It),v.frustumCulled=!1,v.renderOrder=4,v.layers.set(2),ct.add(v),c&&(C={uBack:{value:0}},N=new le(new Ne(c.w,c.h),new Ae({uniforms:{...e,...C},...di,side:Xe,vertexShader:om,fragmentShader:F2})),N.position.set(c.x,c.y+c.h/2,c.z),N.visible=!1,N.raycast=()=>{},ct.add(N)),P=new Mn,P.visible=!1,P.layers.set(2);let Xt=new le(new ln(.0165,.0145,.13,14),new In({color:"#121622",roughness:.48,metalness:.4}));Xt.position.y=.065;let Zt=new le(new ln(.0205,.0175,.022,14),new In({color:"#cbd5e1",roughness:.22,metalness:.88}));Zt.position.y=.134;let L={uStickCol:{value:new qt("#02b4f5")},uBoost:{value:0},uHdr:e.uHdr};U=new Ae({uniforms:L,vertexShader:`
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
        }`}),U.userData={u:L};let b=new le(new ln(.0185,.0175,.215,16),U);b.position.y=.252;let z=new le(new ln(.013,.0185,.022,16),U);z.position.y=.37,G=new Je({map:u,color:"#02b4f5",transparent:!0,opacity:.42,blending:pn,depthWrite:!1,side:Xe});let ht=new le(new Ne(.28,.4),G);ht.position.set(0,.255,-.012),P.add(Xt,Zt,b,z,ht),P.traverse(tt=>{tt.layers.set(2),tt.renderOrder=8}),t.add(P),t.parent||i.add(t),k()}function wt(){m||(D(),B=0,T.uAge.value=0,d.visible=!0)}function vt(){W=Math.min(1,W+.85)}function lt(ct,ot,Pt,{house:Q,mode:zt,cmp:ee,pr:Ut,light:Nt}){let Vt=ot&&Q<.92;if(!y){if(!Vt&&B>=11)return;D()}w.uPR.value=Ut||1,W=Math.max(0,W-ct*3.4),B<11?(B+=ct,T.uAge.value=B,d.visible=B<10.6):d.visible=!1,_.uThermal.value=Vt&&Nt?Nt.blinderThermal:0,_.uStrobe.value=Vt&&Nt&&!m?Nt.strobe:0,v.visible=_.uThermal.value>0||_.uStrobe.value>0,N&&(C.uBack.value=Nt?Nt.back:0,N.visible=Vt&&R>=1&&C.uBack.value>.02),R>=1&&(M[0].visible=Vt,M[1].visible=Vt&&R>=2),x.visible=Vt&&!m&&R>=1,Vt&&Pt&&(Pt.fire||Pt.raise>.88&&Pt.hit>.72)&&(Pt.t-j>15||B>10.5)&&(j=Pt.t,wt());let Ft=Vt&&zt==="seat"&&!ee;if(P.visible=Ft,Ft&&Pt){let $t=m?0:Math.sin(Pt.swing*Math.PI),he=Pt.hit||0,fe=Pt.raise||0,Wt=W*.11+fe*.04;P.position.set(.24-$t*.018,-.34+Math.abs($t)*.038+he*.016+Wt,-.52),P.rotation.set(.18-$t*.34-W*.45-fe*.14,-.14,.24-$t*.18),at.copy(e.uC1.value),U.userData.u.uStickCol.value.copy(at),U.userData.u.uBoost.value=Math.min(1,he*.45+W*.75),G.color.copy(at),G.opacity=.34+he*.2+fe*.14+W*.24}}return{update:lt,launchConfetti:wt,pump:vt,setTier(ct){R=Math.max(0,Math.min(2,ct)),k()},state(){return{tier:R,confetti:y?d.visible:!1,blinders:y?v.visible:!1,thermal:y?+_.uThermal.value.toFixed(2):0,penlight:y?P.visible:!1,haze:y?M.filter(ct=>ct.visible).length:0}}}}var zf=new Ne(1,1);function Gf(i,t){let e=new Di;return e.index=zf.index,e.setAttribute("position",zf.getAttribute("position")),e.setAttribute("uv",zf.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new Ke(new Float32Array(t*s),s))),e}var kf=`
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
`,lm=`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
  float bodySize() { return aMeta.y / 1.65; }                   // \u8207 headGeoC \u7684 aSeed.w \u4E00\u81F4\uFF0C\u78BA\u4FDD\u624B\u71C8\u8207\u624B\u81C2 1:1 \u9396\u5408
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`,O2=`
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
`,B2=`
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
`;function cm(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=o=>`vec3(${o.map(a=>a.toFixed(3)).join(", ")})`,r=t?`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec2 o = localP * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec3 w = aBase + vec3(localP, 0.0) * aSeed.w;`;return new Ae({uniforms:i,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      varying vec2 vHand;
      ${kf}
      ${t?lm:""}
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
      ${kf}
      ${O2}
      ${n?B2:""}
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
      }`})}function hm(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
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
        vec3 w = grip + vec3(m.x * aSeed.w, 0.0, 0.0) + axis * (m.y * aSeed.w);`,s=t?" varying float vFar;":"";return new Ae({uniforms:i,transparent:!0,depthWrite:!1,blending:pn,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      const vec2 SIZE = vec2(.36, .36);
      ${Jn}
      ${kf}
      ${t?lm:""}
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
      }`})}function fo(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],o=e-s[1],a=r*r+o*o;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(a,c*c)))}}return n.y0+(n.k||0)*a}var Ha=(i,t)=>i*65536+t;function Th(){let i=new Map;return{map:i,add(t,e,n){let s=Ha(Math.floor(t/4),Math.floor(e/4)),r=i.get(s);r?(r.list.push(n),n.y<r.minY&&(r.minY=n.y),n.y>r.maxY&&(r.maxY=n.y)):i.set(s,{list:[n],minY:n.y,maxY:n.y})},near(t,e,n,s){let r=Math.floor((t-n)/4),o=Math.floor((t+n)/4),a=Math.floor((e-n)/4),l=Math.floor((e+n)/4);for(let c=r;c<=o;c++)for(let h=a;h<=l;h++){let m=i.get(Ha(c,h));if(m){let u=m.list;for(let p=0;p<u.length;p++)if(s(u[p]))return!0}}return!1}}}var um=i=>`${i.block}|${i.yaw.toFixed(2)}`;function Ah(i){let t=Th(),e=new Map;for(let d=0;d<i.length;d++){let v=i[d];if(t.add(v.x,v.z,v),v.kind==="floor")continue;let _=um(v),N=e.get(_);N||e.set(_,N=new Map);let C=N.get(v.row);C||N.set(v.row,C={block:v.block,row:v.row,y:v.y,yaw:v.yaw,ax:Math.cos(v.yaw),az:-Math.sin(v.yaw),nx:Math.sin(v.yaw),nz:Math.cos(v.yaw),t0:1/0,t1:-1/0,v:0,n:0});let P=v.x*C.ax+v.z*C.az;P<C.t0&&(C.t0=P),P>C.t1&&(C.t1=P),C.v+=v.x*C.nx+v.z*C.nz,C.n++}let n=[],s=[];for(let[d,v]of e){let _=[...v.values()].sort((C,P)=>C.y-P.y),N={key:d,rows:_};_.forEach((C,P)=>{C.v/=C.n,C.i=P,C.part=N,C.link=[null,null],C.grounded=!1,s.push(C)}),n.push(N)}let r=new Map;for(let d of s){let v=`${d.yaw.toFixed(2)}|${d.y.toFixed(1)}`,_=r.get(v);_?_.push(d):r.set(v,[d])}for(let d of s)d.inside=r.get(`${d.yaw.toFixed(2)}|${d.y.toFixed(1)}`).some(v=>v.part!==d.part&&Math.abs(v.v-d.v)<.25&&v.t0<d.t0&&v.t1>d.t1);for(let d of n)d.inside=d.rows.every(v=>v.inside);let o=(d,v,_=0)=>[d.ax*v+d.nx*(d.v+_),d.az*v+d.nz*(d.v+_)];function a(d,v,_,N,C,P){let U=Math.cos(_),G=-Math.sin(_),R=Math.sin(_),B=Math.cos(_),W=Math.hypot(N,C)+.3,j=P-.4,at=Math.floor((d-W)/4),J=Math.floor((d+W)/4),k=Math.floor((v-W)/4),D=Math.floor((v+W)/4),wt=t.map,vt=N+.25,lt=C+.25,ct=-1/0;for(let ot=at;ot<=J;ot++)for(let Pt=k;Pt<=D;Pt++){let Q=wt.get(Ha(ot,Pt));if(!Q||Q.minY>j||Q.maxY<=ct)continue;let zt=Q.list;for(let ee=0;ee<zt.length;ee++){let Ut=zt[ee];if(Ut.y>j||Ut.y<=ct)continue;let Nt=Ut.x-d,Vt=Ut.z-v;Math.abs(Nt*U+Vt*G)<vt&&Math.abs(Nt*R+Vt*B)<lt&&(ct=Ut.y)}}return ct}function l(d,v,_,N,C,P,U){let G=Math.cos(_),R=-Math.sin(_),B=Math.sin(_),W=Math.cos(_),j=Math.hypot(N,C)+.3,at=Math.floor((d-j)/4),J=Math.floor((d+j)/4),k=Math.floor((v-j)/4),D=Math.floor((v+j)/4),wt=t.map,vt=N+.23,lt=C+.2;for(let ct=at;ct<=J;ct++)for(let ot=k;ot<=D;ot++){let Pt=wt.get(Ha(ct,ot));if(!Pt||Pt.maxY+2.1<=P||Pt.minY>=U)continue;let Q=Pt.list;for(let zt=0;zt<Q.length;zt++){let ee=Q[zt];if(ee.y+2.1<=P||ee.y>=U)continue;let Ut=ee.x-d,Nt=ee.z-v;if(Math.abs(Ut*G+Nt*R)<vt&&Math.abs(Ut*B+Nt*W)<lt)return!0}}return!1}let c=Th(),h=1/0;for(let d of s){d.y<h&&(h=d.y);let v=Math.max(1,Math.ceil((d.t1-d.t0)/2));for(let _=0;_<=v;_++){let[N,C]=o(d,d.t0+(d.t1-d.t0)*_/v);c.add(N,C,{x:N,z:C,y:d.y})}}function m(d,v,_,N,C){let P=C-.4;if(h>P)return!1;let U=Math.cos(_),G=-Math.sin(_),R=Math.sin(_),B=Math.cos(_),W=36,j=W/2,at=d-R*j,J=v-B*j,k=Math.abs(U)*N+Math.abs(R)*j,D=Math.abs(G)*N+Math.abs(B)*j,wt=Math.floor((at-k)/4),vt=Math.floor((at+k)/4),lt=Math.floor((J-D)/4),ct=Math.floor((J+D)/4),ot=c.map;for(let Pt=wt;Pt<=vt;Pt++)for(let Q=lt;Q<=ct;Q++){let zt=ot.get(Ha(Pt,Q));if(!zt||zt.minY>P)continue;let ee=zt.list;for(let Ut=0;Ut<ee.length;Ut++){let Nt=ee[Ut];if(Nt.y>P)continue;let Vt=Nt.x-d,Ft=Nt.z-v,$t=-(Vt*R+Ft*B);if($t>.3&&$t<W&&Math.abs(Vt*U+Ft*G)<N)return!0}}return!1}let u=d=>d.part.rows[0].y>=9;function p(d,v,_,N,C,P,U,G,R=!0){if(R&&a(d,v,_,N,C,P)===-1/0&&!m(d,v,_,N+(G?2.5:0),P))return{grounded:!0,h:P+.05};let B=a(d-Math.sin(_)*3,v-Math.cos(_)*3,_,N,C+3,P);return{grounded:!1,h:Math.min(P+.05,B===-1/0?2.2:Math.max(.35,U+.08,Math.min(2.2,P-B-2.1)))}}let f=[Th(),Th()];for(let d of s)d.end=[o(d,d.t0),o(d,d.t1)],f[0].add(d.end[0][0],d.end[0][1],d),f[1].add(d.end[1][0],d.end[1][1],d);function y(d,v){let[_,N]=d.end[v],C=v?1:-1,P=null,U=1/0;return f[1-v].near(_,N,11,G=>{if(G.part===d.part||Math.abs(G.y-d.y)>.36||G.nx*d.nx+G.nz*d.nz<.45)return!1;let R=G.end[1-v][0]-_,B=G.end[1-v][1]-N,W=Math.hypot(R,B),j=C*(R*d.ax+B*d.az),at=Math.abs(R*d.nx+B*d.nz);if(W>11||j<.25||at>.5+j*.6||W>9&&G.nx*d.nx+G.nz*d.nz>.995)return!1;let J=W+Math.abs(G.y-d.y)*3;return J<U&&(U=J,P=G),!1}),P}let x=[],g=new Map;for(let d of s)g.set(d,y(d,0));for(let d of s){let v=y(d,1);if(!v||g.get(v)!==d)continue;let[_,N]=d.end[1],[C,P]=v.end[0],U=C-_,G=P-N,R=Math.hypot(U,G),B=Math.atan2(-G,U),W=Math.min(d.y,v.y),j={a:d,b:v,x:(_+C)/2,z:(N+P)/2,yaw:B,ax:Math.cos(B),az:-Math.sin(B),nx:Math.sin(B),nz:Math.cos(B),dist:R,y:W,grounded:!1,next:null,prev:null};R>.7&&l(j.x,j.z,B,R/2-.3,.2,W-.3,W-.01)||(d.link[1]=v.link[0]=j,x.push(j))}for(let d of x){let v=d.a.part.rows[d.a.i+1],_=d.b.part.rows[d.b.i+1],N=v&&v.link[1]||null;N&&N.b.part===d.b.part?(d.next=N,N.prev=d):_&&_.link[0]&&_.link[0].a.part===d.a.part&&(d.next=_.link[0],_.link[0].prev=d)}let w=(d,v)=>d.i===0&&d.y>v.y+.1;for(let d of s)d.open=[0,1].map(v=>{if(d.link[v])return!1;let[_,N]=d.end[v],C=v?1:-1;return!f.some(P=>P.near(_,N,2.2,U=>U.part!==d.part&&Math.abs(U.y-d.y)<=1.2&&!w(U,d)&&U.end.some(G=>{let R=G[0]-_,B=G[1]-N,W=C*(R*d.ax+B*d.az);return W>.3&&W<2.05&&Math.abs(R*d.nx+B*d.nz)<.65})))});function M(d,v){let[_,N]=d.end[v],C=v?1:-1,P=1/0;for(let B of f)B.near(_,N,2.6,W=>{if(W.part===d.part||Math.abs(W.y-d.y)>7||w(W,d))return!1;for(let j of W.end){let at=j[0]-_,J=j[1]-N,k=C*(at*d.ax+J*d.az);k>.2&&k<2.6&&Math.abs(at*d.nx+J*d.nz)<.7&&k<P&&(P=k)}return!1});let U=P<2.6?Math.max(0,P/2+.12-.35):0;if(U<.05)return 0;let[G,R]=o(d,v?d.hi+U/2:d.lo-U/2);return l(G,R,d.yaw,U/2,.3,d.y-.35,d.y-.01)?0:U}let S=[],T=(d,v,_,N,C,P,U)=>{let G=.375+C,R=(.375-C)/2;S.push({x:v+d.nx*R,y:P-U.h/2,z:_+d.nz*R,yaw:d.yaw,w:N,h:U.h,d:G,grounded:U.grounded})};for(let d of s){let v=d.part.rows,_=v[d.i-1],N=v[d.i+1];d.lo=d.t0-.35,d.hi=d.t1+.35;let C=N?d.v-N.v:0,P=C>.575+.375-.03&&C<=1.35?C-.375+.03:.575;if(_&&_.v-d.v<1.35)for(let[W,j,at]of[[0,d.t0,_.t0],[1,d.t1,_.t1]]){let J=W?at-j:j-at;if(J<.3||J>4)continue;let k=(j+at)/2+(W?.4:-.4),[D,wt]=o(d,k);l(D,wt,d.yaw,Math.max(.05,J/2-.1),.4,d.y-.5,d.y-.01)||l(D,wt,d.yaw,J/2,.25,d.y-.01,d.y+.05)||(W?d.hi=at+.35:d.lo=at-.35)}d.link[0]||(d.lo-=M(d,0)),d.link[1]||(d.hi+=M(d,1));let U=d.hi-d.lo,[G,R]=o(d,(d.lo+d.hi)/2),B=p(G,R,d.yaw,U/2,.45,d.y,N?N.y-d.y:0,u(d));d.grounded=B.grounded,d.bottom=d.y-B.h,T(d,G,R,U,P,d.y,B)}for(let d of x){if(d.dist<.72){d.grounded=d.a.grounded&&d.b.grounded,d.bottom=Math.max(d.a.bottom,d.b.bottom);continue}let v=.575;d.next&&(v=Math.max(v,Math.min(9,-((d.next.x-d.x)*d.nx+(d.next.z-d.z)*d.nz)-.375+.06)));let _=d.dist-.2,N=(.375-v)/2,C=(.375+v)/2;for(;_>.3&&l(d.x+d.nx*N,d.z+d.nz*N,d.yaw,_/2,C-.2,d.y-.35,d.y-.01);)_-=.2;if(_<=.3)continue;let P=d.a.grounded&&d.b.grounded,U=p(d.x,d.z,d.yaw,_/2,.45,d.y,d.next?d.next.y-d.y:0,u(d.a),P);P||(U.h=Math.min(U.h,Math.max(.35,d.y-Math.max(d.a.bottom,d.b.bottom)))),d.grounded=U.grounded,d.bottom=d.y-U.h,T(d,d.x,d.z,_,v,d.y-.004,U)}return{rows:s,parts:n,links:x,treads:S,at:o,rowOf:new Map(s.map(d=>[`${d.part.key}|${d.row}`,d]))}}function fm(i){let t=new Map,e=[];for(let n of i){if(n.kind==="floor")continue;let s=`${um(n)}|${n.row}`,r=t.get(s);r?r.push(n):t.set(s,[n])}for(let n of t.values()){let s=n[0].yaw,r=Math.cos(s),o=-Math.sin(s),a=1/0,l=-1/0,c=0,h=0;for(let f of n){let y=f.x*r+f.z*o;a=Math.min(a,y),l=Math.max(l,y),c+=f.x,h+=f.z}let m=c/n.length,u=h/n.length,p=(a+l)/2-(m*r+u*o);e.push({x:m+r*p-Math.sin(s)*.1,y:n[0].y-2.2/2,z:u+o*p-Math.cos(s)*.1,yaw:s,w:l-a+.7,h:2.2,d:.95})}return e}var mo=[0,23.5],Eh=4,Hf=()=>{};function z2(i){let t=i.pts,e=t.length,n=i.step,s=[];for(let r=0;r<e;r++){let o=t[Math.max(0,r-1)],a=t[Math.min(e-1,r+1)],l=a[0]-o[0],c=a[1]-o[1],h=Math.hypot(l,c)||1;l/=h,c/=h;let m=-c,u=l;m*(mo[0]-t[r][0])+u*(mo[1]-t[r][1])<0&&(m=-m,u=-u),s.push([m,u])}return{len:i.len,pose(r,o){let a=Math.max(0,Math.min(i.len,r)),l=Math.min(e-1.000001,a/n),c=Math.floor(l),h=l-c,m=t[c],u=t[Math.min(e-1,c+1)],p=s[c],f=s[Math.min(e-1,c+1)],y=p[0]+(f[0]-p[0])*h,x=p[1]+(f[1]-p[1])*h,g=Math.hypot(y,x)||1;return y/=g,x/=g,{x:m[0]+(u[0]-m[0])*h+y*o,z:m[1]+(u[1]-m[1])*h+x*o,nx:y,nz:x,yaw:Math.atan2(y,x)}}}}var Ch=[4.89,4.89,6.62,10.29,13.45,16.55,19.62,22.09,23.96,26.15,27.17,28.21,30.1,30.58,31.83,32.7,32.55,32.55,32.55,32.64,32.45,32.35,32.35,32.33,32.4,32.3,32.34,32.38,32.41,32.45,32.45,32.52,32.58,31.9,31.32,30.8,30.41,29.9,29.1,29.4,29.45,29.4,29.22,30.05,30.47,30.88,31.39,32.04,32.57,32.46,32.45,32.44,32.39,32.33,32.28,32.3,32.38,32.38,32.35,32.35,32.42,32.48,32.55,32.55,32.55,32.68,31.72,30.53,29.99,28.07,27.12,26.03,23.8,22,19.38,16.33,13.23,10.03,6.33,4.88];function po(i){let t=Math.max(0,Math.min(Ch.length-1.0001,i/4)),e=Math.floor(t),n=t-e;return Ch[e]+(Ch[e+1]-Ch[e])*n}var k2=[[5.3,3.34],[6.46,3.34],[9,5.78],[12.46,8.83],[18.5,10.12],[25.5,11.44],[32.5,12.15]],G2=[[287.22,12.15],[294.5,11.39],[301,10.12],[307.24,8.83],[310.5,5.96],[313.24,3.34],[314.4,3.34]];function dm(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let[n,s]=i[e],[r,o]=i[e+1];if(t<=r)return s+(t-n)/(r-n)*(o-s)}return i[i.length-1][1]}function H2(i){return i<32.5?dm(k2,i):i>287.22?dm(G2,i):12.05}var V2=[[76.17,90.5,6],[90.5,104.4,10],[104.4,116.7,13],[116.7,129.4,15],[129.4,141.8,17],[141.8,178.1,18],[178.1,190.4,17],[190.4,203.1,15],[203.1,215.4,13],[215.4,229.3,10],[229.3,243.78,6]];function W2(i){let t=6;for(let[e,n,s]of V2)if(i>=e&&i<=n){t=s;break}return-27.26+(18-t)*.87-.65}function X2(i){let t=Math.min(i-4.35,230.84-i);return t<12.8?5.8-t/12.8*3.8:t<22?2-(t-12.8)/9.2*2.2:-.25}function Y2(i){let t=Math.min(i-37.95,197.57-i);return t<8.2?-8.2-t/8.2*4.6:-12.85}var pm=[24.62,28.51,31.61,33.88,37,42.78,45.32,47.84,53.84,56.34,62.03,65.48,67.92,70.87,75.22,77.37,242.29,244.42,248.83,251.78,254.21,257.59,263.35,265.86,271.84,274.4,276.94,282.68,285.85,288.11,291.93],q2=[53.35,60.45,67.55,74.65,81.75,88.85,95.95,103.05,110.15,117.25,124.35,131.45,138.55,145.65,152.75,159.85,166.95,174.05,181.15],K2=[53.6,61,68.1,75.7,82.2,89.4,96.6,103.4,110.7,117.2,123.7,131,138.1,145.4,152.4,159.4,165.9,173.3,180.9];function Z2(i){let t={};for(let[k,D]of Object.entries(i.frames||{}))t[k]=z2(D);if(!t.IN2||!t.IN||!t.OUT||!t.OUTB||!t.C201||!t.C225)return null;let e=new hn;e.rotation.order="YXZ";let n=(k,D,wt,vt,lt,ct,ot,Pt,Q=0)=>{e.position.set(D,wt,vt),e.rotation.set(Q,lt,0),e.scale.set(ct,ot,Pt),e.updateMatrix(),k.push(e.matrix.clone())},s=[],r=[],o=[],a=[],l=[],c=[],h=[],m=[],u=[],p=[],f=[],y=[],x=[],g=[],w=[],M=(k,D,wt,vt,lt)=>{let ct=new qt(lt),ot=x.length/3;for(let Pt of[k,D,wt,vt])x.push(Pt[0],Pt[1],Pt[2]),g.push(ct.r,ct.g,ct.b);w.push(ot,ot+1,ot+2,ot,ot+2,ot+3)};function S({frame:k,u0:D,u1:wt,vFrontFn:vt,vBackFn:lt,yOfV:ct,ground:ot,soffitThick:Pt=.85,rearTopY:Q,step:zt=2,topCol:ee="#5a5e66",wallCol:Ut="#4a4e57",fasciaCol:Nt="#7d828c"}){let Vt=Math.max(2,Math.ceil((wt-D)/zt)),Ft=[];for(let fe=0;fe<=Vt;fe++){let Wt=D+(wt-D)*fe/Vt,oe=vt(Wt),ne=lt(Wt);if(oe<=ne+.3){Ft.push(null);continue}let ge=k.pose(Wt,oe),de=k.pose(Wt,ne),Se=ct(oe)-.16,Z=ct(ne)-.16,ye=ot?0:Se-Pt,pe=ot?0:Z-Pt;Ft.push({u:Wt,vf:oe,vb:ne,pf:ge,pb:de,yf:Se,yb:Z,yfBot:ye,ybBot:pe,ft:[ge.x,Se,ge.z],fb:[ge.x,ye,ge.z],bt:[de.x,Z,de.z],bb:[de.x,pe,de.z],rt:[de.x,Math.max(Z+1.2,Q||Z+2.4),de.z]})}for(let fe=0;fe<Ft.length-1;fe++){let Wt=Ft[fe],oe=Ft[fe+1];!Wt||!oe||(M(Wt.ft,oe.ft,oe.bt,Wt.bt,ee),ot||M(Wt.bb,oe.bb,oe.fb,Wt.fb,"#4e535d"),M(Wt.fb,oe.fb,oe.ft,Wt.ft,ot?Ut:Nt),M(oe.bb,Wt.bb,Wt.rt,oe.rt,Ut),Math.abs(oe.vb-Wt.vb)>.6&&M(Wt.bb,oe.bb,oe.rt,Wt.rt,Ut))}let $t=Ft.find(Boolean),he=Ft.slice().reverse().find(Boolean);$t&&(M($t.fb,$t.ft,$t.bt,$t.bb,Ut),M($t.bb,$t.bt,$t.rt,[$t.pb.x,$t.ybBot,$t.pb.z],Ut)),he&&M(he.bt,he.ft,he.fb,he.bb,Ut)}function T({frame:k,u0:D,u1:wt,vFrontFn:vt,yOfV:lt,ledgeH:ct=.62,topH:ot=1.14,bars:Pt=4,step:Q=2.6,withLedge:zt=!0,wallDown:ee=!1}){let Ut=Math.max(1,Math.ceil((wt-D)/Q)),Nt=0;for(let Vt=0;Vt<Ut;Vt++){let Ft=D+(wt-D)*Vt/Ut,$t=D+(wt-D)*(Vt+1)/Ut,he=vt(Ft),fe=vt($t),Wt=k.pose(Ft,he),oe=k.pose($t,fe),ne=lt(he),ge=lt(fe),de=oe.x-Wt.x,Se=oe.z-Wt.z,Z=ge-ne,ye=Math.hypot(de,Se);if(ye<.05)continue;let pe=(Wt.x+oe.x)/2,se=(Wt.z+oe.z)/2,Bt=(ne+ge)/2,It=-Se/ye,Xt=de/ye;It*Wt.nx+Xt*Wt.nz<0&&(It=-It,Xt=-Xt);let Zt=Math.atan2(It,Xt),L=ye+.06,b=Math.hypot(ye,Z)+.05;if(zt)if(ee){let z=Bt+ct;n(a,pe,z/2,se,Zt,L,z,.28),n(o,pe,Bt+ct+.04,se,Zt,L,.08,.32)}else n(r,pe,Bt+ct/2-.06,se,Zt,L,ct+.12,.22),n(o,pe,Bt+ct+.03,se,Zt,L,.06,.25);if(Pt>0){let z=ct+.11;for(let ht=0;ht<Pt;ht++){let tt=Bt+z+ht*(ot-z)/Math.max(1,Pt-1),Rt=ht===Pt-1?.032:.016;n(h,pe,tt,se,Zt,b,Rt,Rt)}}else ot>ct+.05&&n(h,pe,Bt+ot,se,Zt,b,.034,.034);if(Nt+=ye,Vt===0||Vt===Ut-1||Nt>=1.8){Nt=0;let z=Math.max(.14,ot-ct+.04);n(m,Wt.x,ne+ct+z/2-.02,Wt.z,Zt,.038,z,.038)}}}let d=(k,D,wt,vt,lt,ct,ot,Pt,Q=4.5)=>{let zt=Math.max(1,Math.ceil(Math.abs(vt-wt)/Q));for(let ee=0;ee<zt;ee++){let Ut=wt+(vt-wt)*ee/zt,Nt=wt+(vt-wt)*(ee+1)/zt,Vt=D.pose(Ut,lt),Ft=D.pose(Nt,lt),$t=D.pose((Ut+Nt)/2,lt),he=Math.hypot(Ft.x-Vt.x,Ft.z-Vt.z)+.08;n(k,$t.x,ct,$t.z,$t.yaw,he,ot,Pt)}},v=k=>.12+(Math.max(1,Math.min(38,38-(k-.35)/.855))-1)/37*(6.53-.12),_=k=>k>=79.8&&k<=128||k>=190.9&&k<=239.9?27.6:k>=128&&k<=140.6||k>=178.8&&k<=190.9?16.5:k>140.6&&k<178.8?28.4:po(k);S({frame:t.IN2,u0:6.26,u1:79.8,vFrontFn:po,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2.5}),S({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),S({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2.5}),S({frame:t.IN2,u0:239.9,u1:313.44,vFrontFn:po,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2});let N=k=>{let D=[[0,1.3],[4.37,1.42],[11.06,1.59],[22.09,2.39],[29.7,2.91],[55.13,6.55]];if(k<=0)return D[0][1];for(let wt=0;wt<D.length-1;wt++)if(k<=D[wt+1][0])return D[wt][1]+(k-D[wt][0])/(D[wt+1][0]-D[wt][0])*(D[wt+1][1]-D[wt][1]);return D[D.length-1][1]};for(let k of[1,-1]){let D=[[k*38,29.09],[k*54.91,4.67],[k*72.9,-13.3]],wt=[0,29.7033,55.1308];for(let vt=0;vt<2;vt++){let lt=D[vt],ct=D[vt+1],ot=wt[vt],Pt=wt[vt+1],Q=10;for(let zt=0;zt<Q;zt++){let ee=zt/Q,Ut=(zt+1)/Q,Nt=(ee+Ut)/2,Vt=lt[0]+(ct[0]-lt[0])*ee,Ft=lt[1]+(ct[1]-lt[1])*ee,$t=lt[0]+(ct[0]-lt[0])*Ut,he=lt[1]+(ct[1]-lt[1])*Ut,fe=ot+(Pt-ot)*Nt,Wt=N(fe),oe=$t-Vt,ne=he-Ft,ge=Math.hypot(oe,ne)+.06,de=-ne/ge,Se=oe/ge;de*(mo[0]-(Vt+$t)/2)+Se*(mo[1]-(Ft+he)/2)<0&&(de=-de,Se=-Se);let Z=Math.atan2(de,Se),ye=(Vt+$t)/2,pe=(Ft+he)/2;n(a,ye,Wt/2,pe,Z,ge,Wt,.34),n(o,ye,Wt+.04,pe,Z,ge,.08,.38),fe>=20&&(n(h,ye,Wt+.24,pe,Z,ge,.045,.045),zt%2===0&&n(m,Vt,Wt+.14,Ft,Z,.036,.22,.036))}}}T({frame:t.IN2,u0:62.1,u1:79.8,vFrontFn:po,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),T({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,yOfV:v,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),T({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,yOfV:v,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),T({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),T({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,yOfV:v,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),T({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,yOfV:v,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),T({frame:t.IN2,u0:239.9,u1:257.5,vFrontFn:po,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0});let C=k=>11.32+(Math.max(1,Math.min(19,19-(k- -4.005)/.845))-1)/18*(18.35-11.32),P=k=>H2(k)+.3;S({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:P,vBackFn:()=>-4.65,yOfV:C,ground:!1,soffitThick:.88,rearTopY:20.6,step:2.2}),T({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:P,yOfV:C,ledgeH:.56,topH:1.08,bars:4,step:2.8});let U=k=>15.62+(Math.max(12,Math.min(15,15-k/.845))-12)/3*(16.79-15.62);S({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:U,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),T({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,yOfV:U,ledgeH:.56,topH:1.08,bars:4,step:2}),S({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:U,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),T({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,yOfV:U,ledgeH:.56,topH:1.08,bars:4,step:2});let G=k=>20.64+(Math.max(1,Math.min(8,8-(k- -4.01)/.87))-1)/7*(24.14-20.64);for(let[k,D]of[[61.8,113.4],[206.1,257.6]])S({frame:t.IN,u0:k,u1:D,vFrontFn:()=>3.12,vBackFn:()=>-4.65,yOfV:G,ground:!1,soffitThick:.6,rearTopY:26.8,step:2.5}),T({frame:t.IN,u0:k,u1:D,vFrontFn:()=>3.12,yOfV:G,ledgeH:.56,topH:1.08,bars:4,step:2.8});let R=k=>26.84+(Math.max(1,Math.min(7,7-(k- -9.74)/.87))-1)/6*(30.32-26.84);S({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,vBackFn:()=>-10.5,yOfV:R,ground:!1,soffitThick:.85,rearTopY:32.8,step:2.5}),T({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,yOfV:R,ledgeH:.56,topH:1.08,bars:4,step:2.8});let B=k=>33.11+(Math.max(1,Math.min(18,18-(k- -27.26)/.87))-1)/17*(42.49-33.11);S({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,vBackFn:W2,yOfV:B,ground:!1,soffitThick:.9,rearTopY:48,step:2.4}),T({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,yOfV:B,ledgeH:.56,topH:1.08,bars:4,step:2.8});let W=k=>2.83+(Math.max(1,Math.min(14,14-(k-.26)/.87))-1)/13*(6.73-2.83);S({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,vBackFn:X2,yOfV:W,ground:!0,rearTopY:9.6,step:2.5}),T({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,yOfV:W,ledgeH:.9,topH:1.14,bars:0,step:3,wallDown:!0});let j=k=>9.5+(Math.max(1,Math.min(19,19-(k- -12.33)/.87))-1)/18*(18.77-9.5);S({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,vBackFn:Y2,yOfV:j,ground:!1,soffitThick:.85,rearTopY:24.1,step:2.5}),T({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,yOfV:j,ledgeH:.5,topH:1.2,bars:4,step:3});let at=[4.09,5.36,8.42,11.48,14.54,17.6,20.63];for(let k of[1,-1]){let D=k*72.39,wt=-19.12;n(s,D,10.325,wt,0,.32,20.65,.32);let vt=k>0?Math.PI*.25:-Math.PI*.25,lt=D-k*.28,ct=wt-.28,ot=D-k*.54,Pt=wt-.54;n(s,ot,12.36,Pt,vt,.06,16.54,.06);for(let Q of at)n(s,lt,Q,ct,vt,.72,.08,.06);n(u,lt,12.36,ct,vt,.68,16.4,.02)}let J=null;for(let k=0;k<pm.length;k++){let D=pm[k],wt=po(D)+.12,vt=t.IN2.pose(D,wt);if(n(l,vt.x,3.02,vt.z,vt.yaw,.075,5.15,.075),k%2===0&&n(l,vt.x+vt.nx*.2,5.15,vt.z+vt.nz*.2,vt.yaw,.22,.58,.2),J&&Math.abs(D-J.u)<12){let lt=(vt.x+J.x)/2,ct=(vt.z+J.z)/2,ot=Math.hypot(vt.x-J.x,vt.z-J.z),Pt=Math.atan2(vt.nx+J.nx,vt.nz+J.nz);n(l,lt,5.58,ct,Pt,ot,.03,.03),n(y,lt,3.25,ct,Pt,ot,4.6,.02)}J={u:D,x:vt.x,z:vt.z,nx:vt.nx,nz:vt.nz}}for(let[k,D]of[[79.8,128],[190.9,239.9]])d(a,t.IN2,k,D,32,.78,1.56,.34,4),d(o,t.IN2,k,D,32,1.58,.08,.38,4),d(l,t.IN2,k,D,29.8,.32,.64,4.2,5);for(let k of[128.05,140.55,178.85,190.85])for(let wt=0;wt<6;wt++){let vt=wt/6,lt=(wt+1)/6,ct=32.2-(vt+lt)/2*15.6,ot=1.48+(vt+lt)/2*2.15,Pt=t.IN2.pose(k,ct);n(a,Pt.x,ot/2,Pt.z,Pt.yaw,.3,ot,15.6/6+.08)}d(a,t.IN2,14,306,6.2,10.6,.28,12,5.5);for(let k=16;k<=304;k+=3.6){let D=t.IN2.pose(k,6.4);n(a,D.x,10.22,D.z,D.yaw,.46,.48,10.8)}for(let k=22;k<=298;k+=9.5){let D=t.IN2.pose(k,11.2);n(l,D.x,9.92,D.z,D.yaw,.5,.45,.95)}d(r,t.IN,113.4,206.1,-6.8,21.82,.34,7.1,5),d(r,t.IN,113.4,206.1,-6.8,26.42,.38,7.1,5),d(r,t.IN,113.4,206.1,-3.28,22.34,.68,.22,4.5),d(o,t.IN,113.4,206.1,-3.28,22.72,.08,.26,4.5),d(h,t.IN,113.4,206.1,-3.28,22.98,.05,.05,4.5),d(u,t.IN,113.4,206.1,-7.25,24.15,4.1,.08,4.5),d(l,t.IN,113.4,206.1,-10.3,24.15,4.3,.32,5.5),d(p,t.IN,115,204.5,-5.8,26.18,.12,.38,5);for(let k=0;k<=18;k++){let D=113.4+92.69999999999999*k/18,wt=t.IN.pose(D,-7.25);n(r,wt.x,24.15,wt.z,wt.yaw,.26,4.25,.42);let vt=t.IN.pose(D,-3.28);n(m,vt.x,22.84,vt.z,vt.yaw,.04,.28,.04)}d(r,t.OUT,22,212.5,-12.6,24.12,.72,9.6,6),d(l,t.OUT,38,197.5,-17.4,25.3,12.2,.45,7),d(u,t.OUT,38,197.5,-10,25.8,2.55,.08,6),d(r,t.OUT,37,191,-8.2,29.35,4.25,.65,6),d(o,t.OUT,37,191,-7.85,31.42,.24,.78,6);for(let k of q2){let D=t.OUT.pose(k,-15);n(r,D.x,21.75,D.z,D.yaw,.54,5.2,.54);let wt=t.OUT.pose(k,-12);n(p,wt.x,21.35,wt.z,wt.yaw,1.4,.14,.28)}for(let k of K2){let D=t.OUT.pose(k,-9.4);n(r,D.x,25.85,D.z,D.yaw,.42,2.85,.95)}for(let k of[1,-1]){let D=k*(50.2*Math.PI/180),wt=104.5,vt=mo[0]+Math.sin(D)*wt,lt=mo[1]-Math.cos(D)*wt,ct=Math.atan2(-Math.sin(D),Math.cos(D));n(r,vt,18.6,lt,ct,19.5,17.5,2.2),n(o,vt-Math.sin(D)*1.18,18.35,lt+Math.cos(D)*1.18,ct,20,.48,.55),n(o,vt-Math.sin(D)*1.18,23.85,lt+Math.cos(D)*1.18,ct,20,.48,.55),n(l,vt,31.1,lt,ct,14.2,7.5,1.4);for(let ot of[-1,1]){let Pt=Math.cos(D)*(ot*8.4),Q=Math.sin(D)*(ot*8.4);n(r,vt+Pt,31.1,lt+Q,ct,2.8,7.5,2.2)}}return n(l,-71.39,20.1,-46.25,Math.atan2(.917,.4),5.9,19.3,4.5),d(f,t.IN2,32.3,287,12.46,11.25,.96,.14,5),d(f,t.IN,62,110,3.22,20.68,.88,.14,5),d(f,t.IN,209.5,257.5,3.22,20.68,.88,.14,5),d(f,t.IN,116.3,203.4,-3.12,22.34,.58,.12,5),d(c,t.OUTB,6,230,12.15,1.61,3.22,.36,5),d(s,t.OUTB,6,230,12.15,3.31,.18,.4,5),d(l,t.OUTB,103,133,.1,8.9,4.4,.42,6),{bowl:{pos:x,col:g,idx:w},yellow:s,concrete:r,ledge:o,soffit:a,darkMetal:l,greenPad:c,rails:h,posts:m,glass:u,warmGlow:p,ribbon:f,netMesh:y}}function mm(i,t,e,n){let s=0;for(let l=0;l<e.length;l++)s+=e[l][1].length;if(!s)return null;let r=new fn(i,t,s),o=new qt,a=0;for(let l=0;l<e.length;l++){o.set(e[l][0]);let c=e[l][1];for(let h=0;h<c.length;h++)r.setMatrixAt(a,c[h]),r.setColorAt(a,o),a++}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.raycast=Hf,r.frustumCulled=!1,n!=null&&r.layers.set(n),r}function Va(i,t,e,n){if(!e.length)return null;let s=new fn(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=Hf,s.frustumCulled=!1,n!=null&&s.layers.set(n),s}function gm({scene:i,venue:t}){let e=Z2(t);if(!e)return null;let n=new un;n.setAttribute("position",new We(e.bowl.pos,3)),n.setAttribute("color",new We(e.bowl.col,3)),n.setIndex(e.bowl.idx),n.computeVertexNormals();let s=new le(n,new gn({vertexColors:!0,side:Xe}));s.raycast=Hf,s.frustumCulled=!1,i.add(s);let r=new ke(1,1,1),o=new ke(1,1,1),a=o.attributes.position,l=new Float32Array(a.count*3);for(let m=0;m<a.count;m++){let u=a.getY(m)>0?1.1:.5;l[m*3]=l[m*3+1]=l[m*3+2]=u}o.setAttribute("color",new Un(l,3));let c=new gn({vertexColors:!0}),h=[mm(o,c,[["#d4cec0",e.concrete],["#ebe7de",e.ledge],["#6d7178",e.soffit],["#32363e",e.darkMetal],["#24362b",e.greenPad]]),mm(o,c,[["#a8adb8",e.rails],["#7e8490",e.posts]],Eh),Va(r,new gn({color:"#f2c21a",emissive:"#523e04",emissiveIntensity:.28}),e.yellow),Va(r,new Je({color:"#5e1c26"}),e.ribbon),Va(r,new Je({color:"#ffe3b8",transparent:!0,opacity:.65}),e.warmGlow,Eh),Va(r,new Je({color:"#1c2a3d",transparent:!0,opacity:.52,depthWrite:!1,side:Xe}),e.glass,Eh),Va(r,new Je({color:"#14181e",transparent:!0,opacity:.08,depthWrite:!1,side:Xe}),e.netMesh,Eh)];for(let m of h)m&&i.add(m);return[s,...h]}var vm=()=>{};function Wa(i,t,e,n=0){if(!e.length)return null;let s=new fn(i,t,e.length);s.raycast=vm;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function Vf(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new fn(i,t,s);r.raycast=vm;let o=new qt,a=0;for(let[l,c]of e){o.set(l);for(let h of c)r.setMatrixAt(a,h),r.setColorAt(a++,o)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function $2(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var J2=[1.15,1.55],bs=1440;function j2({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(y,x,g,w,M,S)=>S;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),o=[],a=t.cage;a&&o.push([a.at[0],a.at[1]+1.5,n(a.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(y=>y.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];o.push([c[0],c[1],n(c[2])]);let h=r.size?e.filter(y=>!r.has(y.block)):e,m=h.length,u=Math.PI*2,p=y=>Math.min(bs-1,Math.floor((y+Math.PI)/u*bs)),f=o.map(([y,x,g])=>{let w=new Uint16Array(m),M=new Uint32Array(bs+1),S=new Uint32Array(m);for(let d=0;d<m;d++)M[(w[d]=p(Math.atan2(h[d].x-y,h[d].z-g)))+1]++;for(let d=0;d<bs;d++)M[d+1]+=M[d];let T=M.slice();for(let d=0;d<m;d++)S[T[w[d]]++]=d;return{x:y,y:x,z:g,start:M,order:S}});return(y,x,g,w,M,S,T,d=1.2)=>{let v=Math.cos(g),_=-Math.sin(g),N=Math.sin(g),C=Math.cos(g),P=T-d,U=w+.02,G=M+.02,R=S;for(let B of f){let W=(B.x-y)*v+(B.z-x)*_,j=(B.x-y)*N+(B.z-x)*C,at=Math.atan2(y-B.x,x-B.z),J=0,k=0;for(let vt of[-U,U])for(let lt of[-G,G]){let ct=Math.atan2(y+v*vt+N*lt-B.x,x+_*vt+C*lt-B.z)-at;ct>Math.PI?ct-=u:ct<-Math.PI&&(ct+=u),ct<J&&(J=ct),ct>k&&(k=ct)}let D=Math.floor((at+J+Math.PI)/u*bs),wt=Math.floor((at+k+Math.PI)/u*bs);for(let vt=D;vt<=wt;vt++){let lt=(vt%bs+bs)%bs;for(let ct=B.start[lt];ct<B.start[lt+1];ct++){let ot=h[B.order[ct]],Pt=(ot.x-y)*v+(ot.z-x)*_-W,Q=(ot.x-y)*N+(ot.z-x)*C-j,zt=0,ee=1;if(Math.abs(Pt)>1e-9){let Ut=(-U-W)/Pt,Nt=(U-W)/Pt;zt=Math.max(zt,Math.min(Ut,Nt)),ee=Math.min(ee,Math.max(Ut,Nt))}else if(Math.abs(W)>U)continue;if(Math.abs(Q)>1e-9){let Ut=(-G-j)/Q,Nt=(G-j)/Q;zt=Math.max(zt,Math.min(Ut,Nt)),ee=Math.min(ee,Math.max(Ut,Nt))}else if(Math.abs(j)>G)continue;if(!(zt>ee))for(let Ut of J2){let Nt=ot.y+Ut-B.y,Vt=B.y+Nt*zt,Ft=B.y+Nt*ee;if(!(Math.min(Vt,Ft)>T)){for(;Math.max(Vt,Ft)>=R;)if(R+=.5,R>P)return null}}}}}return R}}function Q2({venue:i,prod:t,seats:e,zStage:n,big:s,bowl:r=null}){let a=(I,F)=>I*65536+F,l=new Map,c=new Map,h=0,m=1/0,u=1/0,p=-1/0,f=!1,y=new Set,x=new Set;for(let I=0;I<e.length;I++){let F=e[I],V=a(Math.floor(F.x/2),Math.floor(F.z/2)),pt=l.get(V);if(pt||(pt=[],l.set(V,pt)),pt.push(F),F.kind==="floor"){f=!0,F.z<u&&(u=F.z),F.z>p&&(p=F.z),y.add(Math.round(F.x*10)/10),x.add(Math.round(F.z*10)/10);continue}F.y>h&&(h=F.y),F.y<m&&(m=F.y);let $=`${F.block}|${F.yaw.toFixed(2)}`,rt=c.get($);rt||(rt=new Map,c.set($,rt));let xt=rt.get(F.row);if(!xt){let st=F.yaw,nt=Math.cos(st),bt=-Math.sin(st);xt={rowNum:F.row,y:F.y,yaw:st,ax:nt,az:bt,nx:Math.sin(st),nz:Math.cos(st),ts:[],sx:0,sz:0,n:0},rt.set(F.row,xt)}let Et=F.x*xt.ax+F.z*xt.az;xt.ts.push(Et),xt.sx+=F.x,xt.sz+=F.z,xt.n++}function g(I,F,V,pt,$,rt,xt){let Et=Math.cos(V),st=-Math.sin(V),nt=Math.sin(V),bt=Math.cos(V),gt=Math.hypot(pt,$)+.35,Ht=Math.floor((I-gt)/2),ft=Math.floor((I+gt)/2),K=Math.floor((F-gt)/2),dt=Math.floor((F+gt)/2);for(let q=Ht;q<=ft;q++)for(let it=K;it<=dt;it++){let Dt=l.get(a(q,it));if(Dt)for(let Yt=0;Yt<Dt.length;Yt++){let te=Dt[Yt];if(te.y+2.1<=rt||te.y>=xt)continue;let ae=te.x-I,Kt=te.z-F,ie=ae*Et+Kt*st,ve=ae*nt+Kt*bt;if(Math.abs(ie)<pt+.23&&Math.abs(ve)<$+.22)return!1}}return!0}let w=j2({venue:i,prod:t,seats:e,zStage:n});function M(I){let F=I.px+I.ax*(I.t1-I.mid+.23),V=I.pz+I.az*(I.t1-I.mid+.23),pt=F+I.ax*.6,$=V+I.az*.6,rt=Math.floor((pt-1.6)/2),xt=Math.floor((pt+1.6)/2),Et=Math.floor(($-1.6)/2),st=Math.floor(($+1.6)/2),nt=.85;for(let bt=rt;bt<=xt;bt++)for(let gt=Et;gt<=st;gt++){let Ht=l.get(a(bt,gt));if(Ht)for(let ft=0;ft<Ht.length;ft++){let K=Ht[ft];if(Math.abs(K.y-I.y)>.8)continue;let dt=K.x-F,q=K.z-V,it=dt*I.ax+q*I.az,Dt=dt*I.nx+q*I.nz;if(it>.05&&Math.abs(Dt)<.65){let Yt=it-.23;Yt<nt&&(nt=Yt)}}}return{eX:F,eZ:V,gap:Math.max(0,nt)}}let S=[];for(let I of c.values()){let F=[];for(let V of I.values()){V.ts.sort((nt,bt)=>nt-bt);let pt=V.ts[0],$=V.ts[V.ts.length-1],rt=V.sx/V.n,xt=V.sz/V.n,Et=rt*V.ax+xt*V.az,st=(pt+$)/2;F.push({rowNum:V.rowNum,y:V.y,yaw:V.yaw,ax:V.ax,az:V.az,nx:V.nx,nz:V.nz,ts:V.ts,t0:pt,t1:$,tc:Et,mid:st,width:$-pt,px:rt+V.ax*(st-Et),pz:xt+V.az*(st-Et)})}if(F.sort((V,pt)=>V.y-pt.y),F.length){let V=1/0,pt=-1/0;for(let $ of F)$.t0<V&&(V=$.t0),$.t1>pt&&(pt=$.t1);S.push({rows:F,partT0:V,partT1:pt,partMid:(V+pt)/2,partW:pt-V})}}let T=new hn;T.rotation.order="YXZ";let d=(I,F,V,pt,$,rt,xt,Et,st=0)=>{T.position.set(F,V,pt),T.rotation.set(st,$,0),T.scale.set(rt,xt,Et),T.updateMatrix(),I.push(T.matrix.clone())},v=[],_=[],N=[],C=[],P=[],U=[],G=[],R=[],B=[],W=[],j=[],at=[],J=[],k=[],D=[],wt=[],vt=[],lt=[],ct=[],ot=[],Pt=[],Q=[],zt=[],ee=[],Ut=[],Nt=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},Vt=Nt.roof||{y0:25,k:0},Ft=(I,F)=>fo(i,I,F),$t=!!Vt.open,he=Vt.y0?Vt.y0-3:h+14,fe=Math.min(he,h+13),Wt=h<8?0:h*.65,oe=0,ne=Nt.canopy||{depth:28,outerY:fe,innerY:fe},ge=2.2,de=I=>{let F=I.rows[I.rows.length-1];return!S.some(V=>{let pt=V.rows[V.rows.length-1];if(pt.y<=F.y||pt.nx*F.nx+pt.nz*F.nz<.9)return!1;let $=pt.px-F.px,rt=pt.pz-F.pz,xt=-($*F.nx+rt*F.nz),Et=Math.abs($*F.ax+rt*F.az);return xt>1&&xt<40&&Et<I.partW/2})},Se=[],Z=i.railStyle==="bars4",ye=i.id==="taipei-dome"&&!!i.frames;!ye&&!r&&(r=Ah(e));function pe(I,F,V,pt,$,rt,xt){if(Z){if(xt>=8){if(rt<.4||!g(I,F,V,rt/2-.02,.12,xt,xt+.72))return;d(_,I,xt+.085,F,V,rt,.17,.2);for(let bt=0;bt<4;bt++){let gt=xt+.25+bt*.44/3;d(C,I,gt,F,V,rt,bt===3?.048:.026,bt===3?.048:.026)}let nt=Math.max(2,Math.round(rt/1.8)+1);for(let bt=0;bt<nt;bt++){let gt=-rt/2+.08+(rt-.16)*bt/Math.max(1,nt-1);d(P,I+pt*gt,xt+.43,F+$*gt,V,.04,.54,.04)}return}if(rt<.4||!g(I,F,V,rt/2-.02,.12,xt,xt+.65))return;d(v,I,xt+.225,F,V,rt,.45,.24),d(C,I,xt+.58,F,V,rt,.045,.045);let st=Math.max(2,Math.round(rt/2.2)+1);for(let nt=0;nt<st;nt++){let bt=-rt/2+.08+(rt-.16)*nt/Math.max(1,st-1);d(P,I+pt*bt,xt+.515,F+$*bt,V,.036,.14,.036)}return}if(rt<.4||!g(I,F,V,rt/2-.02,.12,xt,xt+.55))return;d(N,I,xt+.23,F,V,rt,.46,.03),d(C,I,xt+.47,F,V,rt,.05,.05);let Et=Math.max(2,Math.round(rt/2.2)+1);for(let st=0;st<Et;st++){let nt=-rt/2+.08+(rt-.16)*st/Math.max(1,Et-1);d(P,I+pt*nt,xt+.235,F+$*nt,V,.045,.47,.045)}}function se(I,F,V,pt,$,rt,xt,Et=!0){return ye?$<.34||!g(I,V,pt.yaw,$/2,.44,F-rt-.1,F+.35)?!1:(d(j,I+pt.nx*.2,F-rt*.55,V+pt.nz*.2,pt.yaw,$,.22,.44),d(j,I-pt.nx*.2,F-rt*.12,V-pt.nz*.2,pt.yaw,$,.22,.44),xt&&(d(at,I+pt.nx*.41,F-rt*.44,V+pt.nz*.41,pt.yaw,$-.06,.03,.04),d(at,I+pt.nx*.01,F-rt*.01,V+pt.nz*.01,pt.yaw,$-.06,.03,.04)),!0):$<.34||!g(I,V,pt.yaw,$/2,.38,F-rt-.1,F+.35)?!1:(Et&&(Et=g(I+pt.nx*.55,V+pt.nz*.55,pt.yaw,$/2,.18,F-rt-.1,F)),d(j,I,F-.045,V,pt.yaw,$,.12,.77),Et&&d(j,I+pt.nx*.55,F-rt*.75-.03,V+pt.nz*.55,pt.yaw,$,rt*.5+.06,.36),xt&&(d(at,I+pt.nx*.37,F+.005,V+pt.nz*.37,pt.yaw,$-.06,.03,.04),Et&&d(at,I+pt.nx*.72,F-rt*.5-.01,V+pt.nz*.72,pt.yaw,$-.06,.03,.04)),!0)}let Bt=(I,F,V)=>({x:I.px+I.ax*(V-I.mid),z:I.pz+I.az*(V-I.mid)}),It=(I,F,V,pt,$,rt)=>{let xt=[0];for(let Et=.5;Et<=rt-1.2;Et+=.5)xt.push(Et);for(let Et of xt)if(g(I,F,V,pt,$,Et+.08,rt))return Et;return null},Xt=i.floor||{w:54,d:76},Zt=!ye&&!$t&&m>=5&&m<=7?Xt.w/2+Xt.d/2-(Xt.chamfer||0):null,L=[];for(let I=0;I<=4;I++)for(let F=0;F<=4;F++)L.push([I*.25,F*.25]);L.sort((I,F)=>I[0]+I[1]-F[0]-F[1]||Math.max(...I)-Math.max(...F));function b(I,F,V,pt,$){for(let[rt,xt]of L){let Et=pt-rt-xt;if(Et<.4)continue;let st=(rt-xt)/2,nt=F+I.ax*st,bt=V+I.az*st;if($(nt,bt,Et))return{x:nt,z:bt,w:Et}}return null}function z(I,F,V,pt,$,rt,xt=0,Et=0,st=0){let bt=b(I,F,V,pt,(Dt,Yt,te)=>g(Dt+I.nx*.5,Yt+I.nz*.5,I.yaw,te/2-.02,.14,$-.2,$+1));if(!bt)return null;let{x:gt,z:Ht,w:ft}=bt,K=gt+I.nx*.5,dt=Ht+I.nz*.5,q=ft/2,it=null;if($<=6.5&&g(K,dt,I.yaw,q-.02,.2,.2,$-.1))d(v,K,($+.44)/2,dt,I.yaw,ft,$+.44,.28),g(K,dt,I.yaw,q-.02,.18,$+.1,$+.55)&&d(_,K,$+.29,dt,I.yaw,ft,.32,.34);else{let Dt=K-I.nx*1.25,Yt=dt-I.nz*1.25,te=(Kt,ie)=>g(K,dt,I.yaw,q-.02,.14,ie,$+1)&&g(Dt,Yt,I.yaw,q-.02,1.35,ie,$+.45)?Kt:0,ae=$>6.5&&te(2.2,$-1.75)||$>4&&te(1.5,$-1.05)||.65;if(d(_,K,$+.45-ae/2,dt,I.yaw,ft,ae,.24),$>=4&&Et!==null&&st!==null){let Kt=rt?.26:.14,ie=gt+I.nx*Kt,ve=Ht+I.nz*Kt,be=$-.35;it=It(ie,ve,I.yaw,q-.05+xt,.24,be),it!==null&&(it=Math.max(it,Et,st)),it!==null&&(it=w(ie,ve,I.yaw,q,.22,it,be)),it!==null&&be-it>=1.2?d(U,ie,it+(be-it)/2,ve,I.yaw,ft,be-it,.44):it=null}}return pe(K,dt,I.yaw,I.ax,I.az,ft,$+.45),Se.push({x:K,z:dt,nx:I.nx,nz:I.nz,hw:q}),it}function ht(I,F,V,pt,$,rt,xt,Et){for(let st=rt;st-$>=.2;st-=Math.max(.3,(rt-$)*.25)){let nt=($+st)/2,bt=(st-$)/2,gt=xt-Et,Ht=b(I,F-I.nx*nt,V-I.nz*nt,pt,(ft,K,dt)=>g(ft,K,I.yaw,dt/2-.06,Math.max(.05,bt-.12),gt+.05,xt+.25));if(Ht)return w(Ht.x,Ht.z,I.yaw,Ht.w/2,bt,gt,xt,0)!==gt?!1:(d(B,Ht.x,xt-Et/2,Ht.z,I.yaw,Ht.w,Et,bt*2),!0)}return!1}function tt(I,F,V,pt,$){let rt=1/0,xt=0,Et=9,st=Math.hypot(pt/2,Et/2),nt=F-I.nx*Et/2,bt=V-I.nz*Et/2;for(let gt=Math.floor((nt-st)/2);gt<=Math.floor((nt+st)/2);gt++)for(let Ht=Math.floor((bt-st)/2);Ht<=Math.floor((bt+st)/2);Ht++){let ft=l.get(a(gt,Ht));if(ft)for(let K=0;K<ft.length;K++){let dt=ft[K];if(dt.y<$-.6||dt.y>$+7)continue;let q=dt.x-F,it=dt.z-V,Dt=-(q*I.nx+it*I.nz);Dt>.7&&Dt<rt&&Math.abs(q*I.ax+it*I.az)<pt/2&&(rt=Dt,xt=dt.y)}}return rt<Et?{g:rt,y:xt}:null}function Rt(I,F,V,pt,$,rt=0){let xt=Math.max(0,$+1.4-($t?4.5:6)),Et=.8,st=tt(I,F,V,pt,$),nt=st&&st.y>$-.1?Math.max($+.15,st.y+.44):1/0,bt=(Ht,ft,K)=>{for(let dt of[1.4,.9,.45,.15]){let q=Math.min($+dt,nt),it=xt;for(;it<q-.6&&!(g(Ht,ft,I.yaw,K/2-.04,.25,it+.08,q+.2)&&(!rt||g(Ht,ft,I.yaw,K/2+rt,.25,it+.08,$-1)));)it+=.5;if(!(it>=q-.6)&&(it=w(Ht,ft,I.yaw,K/2,.23,it,q,.6),it!==null))return d(W,Ht,(q+it)/2,ft,I.yaw,K,q-it,.46),!0}return!1},gt=!!b(I,F-I.nx*Et,V-I.nz*Et,pt,bt);return st?st.g>1.1&&ht(I,F,V,pt,.55,st.g-.38,$+.05,.8):$<h-1&&!ht(I,F,V,pt,.55,3.3,$+.05,$+.05)&&ht(I,F,V,pt,.55,3.3,$+.05,.8),gt}let Ot=(I,F,V,pt)=>{let $=Math.max(1,Math.round((V-F)/7.5)),rt=(V-F)/$;for(let xt=0;xt<$;xt++){let[Et,st]=r.at(I,F+(xt+.5)*rt);pt(Et,st,rt,xt,$)}return $},_t=(I,F)=>I.open[F],Ct=(I,F)=>F>0&&Math.abs((I[F].px-I[F-1].px)*I[F].nx+(I[F].pz-I[F-1].pz)*I[F].nz)<=1.35;function kt(I){let F=I[0],V=I[I.length-1],pt=ft=>I[ft-1].v-I[ft].v,$=(ft,K)=>K?ft.hi-.35:ft.lo+.35,rt=(ft,K,dt)=>dt?ft-K:K-ft,xt=[F.t0,F.t1],Et=[0,0];for(let ft of[0,1]){let K=!1;for(let dt=1;dt<=Math.min(3,I.length-1);dt++){K=K||pt(dt)>1.35;let q=ft?I[dt].t1:I[dt].t0;if(!K||F.link[ft]||rt(q,xt[ft],ft)<2.5)continue;let it=Math.min(q,xt[ft]),Dt=Math.max(q,xt[ft]),Yt=F.v-I[dt].v,te=!0;Ot(F,it,Dt,(ae,Kt,ie)=>{let ve=Yt/2-.1;te=te&&g(ae-F.nx*ve,Kt-F.nz*ve,F.yaw,ie/2-.3,Yt/2-.3,F.y-1.5,F.y+.4)}),te&&(Ot(F,it,Dt,(ae,Kt,ie)=>ht(F,ae,Kt,ie+.04,-.4,Yt-.35,F.y+.01,F.grounded?F.y:1.6)),xt[ft]=q,Et[ft]=dt);break}}if(Zt)for(let ft of[0,1]){let K=ft?F.t1:F.t0,dt=ft?-.25:.25,q=Kt=>{let[ie,ve]=r.at(F,Kt,.5);return Math.abs(ie)+Math.abs(ve)>Zt+.1};if(Et[ft]){for(;rt(xt[ft],K,ft)>.3&&q(xt[ft]-dt);)xt[ft]+=dt;continue}let it=K;for(;Math.abs(it-K)<1.6&&!q(it);)it-=dt;if(it===K||!q(it))continue;let Dt=Math.min(it,K)+(ft?.44:-.21),Yt=Math.max(it,K)+(ft?.21:-.44),[te,ae]=r.at(F,(Dt+Yt)/2);Yt-Dt>.3&&ht(F,te,ae,Yt-Dt,-.4,3,F.y-.02,.8),xt[ft]=it}let st=xt[0]-.21,nt=xt[1]+.21,bt=[],gt=Ot(F,st,nt,(ft,K,dt)=>bt.push(z(F,ft,K,dt,F.y,F.grounded))),Ht=bt.filter(ft=>ft!==null);F.part.wallBot=F.y<4||!Ht.length?null:Math.max(...Ht);for(let ft=0;ft<=gt;ft++){if(ft===gt&&F.link[1]&&F.link[1].dist<4)continue;let K=[bt[ft-1],bt[ft]].filter(Yt=>Yt!=null);if(!K.length)continue;let[dt,q]=r.at(F,st+(nt-st)*ft/gt,F.grounded?.32:.22),it=F.y-.35,Dt=w(dt,q,F.yaw,.26,.25,Math.max(...K),it);Dt!==null&&it-Dt>=1.2&&g(dt,q,F.yaw,.28,.28,Dt+.08,it)&&d(G,dt,Dt+(it-Dt)/2,q,F.yaw,.52,it-Dt,.5)}for(let ft=1;ft<I.length;ft++){let K=I[ft],dt=I[ft-1],q=pt(ft);if(q>1.35){let it=Math.min(dt.lo,K.lo),Dt=Math.max(dt.hi,K.hi);Ot(dt,it,Dt,(Yt,te,ae)=>ht(dt,Yt,te,ae+.04,.5,q-.33,dt.y+.01,dt.grounded?dt.y:1.6)),Ot(K,K.t0-.21,K.t1+.21,(Yt,te,ae)=>{let Kt=b(K,Yt,te,ae,(we,Be,He)=>g(we+K.nx*.5,Be+K.nz*.5,K.yaw,He/2-.04,.14,K.y-.65,K.y+.95));if(!Kt)return;let ie=Kt.x+K.nx*.5,ve=Kt.z+K.nz*.5,be=Math.min(K.y-.36,dt.y);d(_,ie,(K.y+.46+be)/2,ve,K.yaw,Kt.w,K.y+.46-be,.22),pe(ie,ve,K.yaw,K.ax,K.az,Kt.w,K.y+.45)})}for(let it of[0,1]){let Dt=it?K.t1:K.t0,Yt=$(dt,it),te=rt(Dt,Yt,it),ae=it?1:-1;if(te<=.35||dt.link[it]||q>1.35)continue;if(te<=1.3&&_t(K,it)&&_t(dt,it)){let[be,we]=r.at(dt,Yt+ae*.42,.42),[Be,He]=r.at(K,Dt+ae*.42,.42),Qe=Math.hypot(Be-be,He-we),An=ae*(we-He)/Qe,Ue=ae*(Be-be)/Qe,A=Math.atan2(An,Ue),et=(be+Be)/2,Tt=(we+He)/2,Mt=K.y+.45,St=It(et,Tt,A,Qe/2-.1,.1,Mt),jt=St===null?K.y-.65:Math.max(St,dt.bottom);if(g(et,Tt,A,Qe/2-.12,.08,jt+.08,Mt+.5)){d(v,et,(Mt+jt)/2,Tt,A,Qe+.12,Mt-jt,.2),pe(et,Tt,A,Math.cos(A),-Math.sin(A),Qe,Mt);let[me,Qt]=[et-An*.28,Tt-Ue*.28],ce=Math.max(.4,dt.y-jt);g(me,Qt,A,Qe/2-.25,.05,dt.y-ce,dt.y)&&d(B,me,dt.y-.01-ce/2,Qt,A,Qe,ce,.44)}continue}let Kt=it?Yt+.21:Dt-.21,ie=it?Dt+.21:Yt-.21;if(ie-Kt<.4)continue;Ot(K,Kt,ie,(be,we,Be)=>z(K,be,we,Be,K.y,K.grounded));let ve=ft-1;for(;ve>=0&&rt(Dt,$(I[ve],it),it)>.6;)ve--;if(!(ve<0&&!Et[it])&&ve>=0){let be=I[ve],we=be.v-K.v;we>1.35&&Ot(be,Kt,ie,(Be,He,Qe)=>ht(be,Be,He,Qe,.5,we-.33,be.y+.01,be.grounded?be.y:1.6))}}}for(let ft of[0,1]){let K=ft?1:-1,dt=null;for(let q=0;q<I.length;q++){let it=I[q];if(!_t(it,ft)){dt=null;continue}let Dt=q+1<I.length&&pt(q+1)<=1.35?Math.max(.48,pt(q+1)-.42):.56,Yt=ft?it.hi+.09:it.lo-.09,te=(.46-Dt)/2,ae=(.46+Dt)/2,[Kt,ie]=r.at(it,Yt,te),ve=It(Kt,ie,it.yaw,.17,ae-.02,it.y+.2),be=ve===null?it.y-1:Math.max(ve,it.bottom),we=Qe=>w(Kt,ie,it.yaw,.17,ae,be,it.y+Qe,0)===be,Be=we(.25)?.25:we(.01)?.01:-9,He=it.y+Be-be;if(He<.3||!g(Kt,ie,it.yaw,.17,ae-.02,be+.08,it.y+.45)){dt=null;continue}if(d(R,Kt,be+He/2,ie,it.yaw,.34,He,ae*2),dt&&Math.abs(dt.t-Yt)<.3&&dt.i===q-1&&pt(q)<=1.35){let Qe=pt(q),An=it.y-dt.r.y,[Ue,A]=r.at(it,Yt,Qe/2);if(g(Ue,A,it.yaw,.03,Qe/2,it.y-An+.7,it.y+.95)&&(d(C,Ue,it.y-An/2+.88,A,it.yaw,.045,.045,Math.hypot(Qe,An)+.05,Math.atan2(An,Qe)),q%2===0)){let[et,Tt]=r.at(it,Yt);d(P,et,it.y+.56,Tt,it.yaw,.04,.64,.04)}}dt={t:Yt,i:q,r:it}}for(let q=1;q<I.length;q++){let it=I[q-1];if(rt($(it,ft),$(I[q],ft),ft)<2||it.link[ft])continue;let Yt=$(it,ft),te=$(I[q],ft);Ot(it,Math.min(Yt,te)+(ft?.4:-.35),Math.max(Yt,te)+(ft?.35:-.4),(ae,Kt,ie)=>Rt(it,ae,Kt,ie,it.y))}}Ot(V,V.lo-.15,V.hi+.15,(ft,K,dt)=>Rt(V,ft,K,dt,V.y))}for(let I=0;I<S.length;I++){let F=S[I],{rows:V,partT0:pt,partT1:$,partMid:rt,partW:xt}=F,Et=V[0],st=V[V.length-1],nt=xt+.42,bt=ye?null:r.parts[I].rows;if(!ye)r.parts[I].inside||kt(bt);else for(let ft=0;ft<V.length-1;ft++){let K=V[ft],dt=V[ft+1],q=-((dt.px-K.px)*K.nx+(dt.pz-K.pz)*K.nz);if(q<=1.35)continue;let it=Bt(K,rt,rt),Dt=Bt(dt,rt,rt),Yt=q-.65;if(Yt>.3){let Kt=Math.max(1,Math.round((xt+.6)/7.5)),ie=(xt+.6)/Kt,ve=(it.x+Dt.x)/2,be=(it.z+Dt.z)/2;for(let we=0;we<Kt;we++){let Be=-(xt+.6)/2+(we+.5)*ie,He=ve+K.ax*Be,Qe=be+K.az*Be;if(g(He,Qe,K.yaw,ie/2-.04,Yt/2,K.y-1.55,K.y+.3)&&d(B,He,K.y+.02-.8,Qe,K.yaw,ie,1.6,Yt),ft<=2){let An=-((K.px-Et.px)*K.nx+(K.pz-Et.pz)*K.nz)+.8;if(An>.7){let Ue=Bt(Et,rt,Et.t0-.21+(we+.5)*ie),A=Ue.x-Et.nx*(An/2-.35),et=Ue.z-Et.nz*(An/2-.35);g(A,et,Et.yaw,ie/2-.08,An/2,Et.y-1.55,Et.y+.4)&&d(B,A,Et.y+.02-.8,et,Et.yaw,ie,1.6,An)}}}}let te=Math.max(1,Math.round((dt.width+.42)/7.5)),ae=(dt.width+.42)/te;for(let Kt=0;Kt<te;Kt++){let ie=-(dt.width+.42)/2+(Kt+.5)*ae,ve=dt.px+dt.ax*ie+dt.nx*.5,be=dt.pz+dt.az*ie+dt.nz*.5;g(ve,be,dt.yaw,ae/2-.04,.14,dt.y-.65,dt.y+.5)&&d(_,ve,dt.y+.05,be,dt.yaw,ae,.82,.22),pe(ve,be,dt.yaw,dt.ax,dt.az,ae,dt.y+.45)}}let gt=[],Ht=[];for(let ft=0;ft<V.length;ft++){let K=V[ft],dt=ft>0?Math.max(.28,Math.min(.65,K.y-V[ft-1].y)):.42,q=[];for(let ae=0;ae<K.ts.length-1;ae++){let Kt=K.ts[ae+1]-K.ts[ae],ie=(K.ts[ae]+K.ts[ae+1])/2;if(Kt>1.15&&Kt<3.2){let ve=Math.min(.88,Kt-.54),be=K.px+K.ax*(ie-K.mid),we=K.pz+K.az*(ie-K.mid);se(be,K.y,we,K,ve,dt,ft%2===0,Ct(V,ft))}else Kt>=2.4&&Kt<=12&&q.push({ri:ft,tMid:ie,gap:Kt,y:K.y,r:K})}for(let ae of q){let Kt=null;for(let ie of Ht)if(Math.abs(ae.tMid-ie.tMid)<1.2&&Math.abs(ae.gap-ie.gap)<1.8){Kt=ie;break}if(Kt)Kt.rows.push(ae),Kt.tMid=(Kt.tMid*(Kt.rows.length-1)+ae.tMid)/Kt.rows.length;else{let ie={tMid:ae.tMid,gap:ae.gap,rows:[ae]};gt.push(ie),q._groups=q._groups||[]}ae._group=Kt||gt[gt.length-1]}Ht=q.map(ae=>ae._group);let{eX:it,eZ:Dt,gap:Yt}=M(K),te=!ye&&_t(bt[ft],1)?0:Math.min(.76,Yt-.08);if(te>=.34){let ae=it+K.ax*(Yt/2),Kt=Dt+K.az*(Yt/2),ie=Ct(V,ft)&&(ye||!bt[ft].link[1]||!!bt[ft].link[1].prev);if(se(ae,K.y,Kt,K,te,dt,ft%2===0,ie)&&Z&&K.y>=26&&te>=.5&&(ft%2===0&&g(ae,Kt,K.yaw,.05,.05,K.y,K.y+.92)&&d(P,ae,K.y+.45,Kt,K.yaw,.036,.9,.036),ft>0)){let be=V[ft-1],we=Math.max(.7,Math.hypot((K.px-be.px)*K.nx+(K.pz-be.pz)*K.nz,.01)),Be=Math.hypot(we,dt),He=Math.atan2(dt,we),Qe=ae+K.nx*(we/2),An=Kt+K.nz*(we/2);g(Qe,An,K.yaw,.05,we/2-.05,K.y-dt+.78,K.y+.95)&&d(C,Qe,K.y-dt/2+.88,An,K.yaw,.042,.042,Be+.06,He)}}}for(let ft of gt){if(ft.rows.length<2)continue;let K=ft.rows[0],dt=ft.rows[ft.rows.length-1],q=K.r,it=dt.r,Dt=q.px+q.ax*(ft.tMid-q.mid),Yt=q.pz+q.az*(ft.tMid-q.mid),te=it.px+it.ax*(ft.tMid-it.mid),ae=it.pz+it.az*(ft.tMid-it.mid);if(ft.gap<=5.8){let Kt=Math.min(ft.gap-.85,2.8);if(Kt>=1.2){let ie=te-it.nx*.25,ve=ae-it.nz*.25;g(ie,ve,it.yaw,Kt/2+.25,.7,it.y-.1,it.y+2.5)&&(d(J,ie,it.y+1,ve,it.yaw,Kt,2,1),d(_,ie,it.y+2.15,ve,it.yaw,Kt+.5,.28,1.15),d(D,ie+it.nx*.62,it.y+2.15,ve+it.nz*.62,it.yaw,.52,.15,.06));for(let be of[-1,1])for(let we of ft.rows){let Be=we.r.px+we.r.ax*(ft.tMid+be*(Kt/2+.15)-we.r.mid),He=we.r.pz+we.r.az*(ft.tMid+be*(Kt/2+.15)-we.r.mid);g(Be,He,we.r.yaw,.08,.42,we.y,we.y+.95)&&d(P,Be,we.y+.42,He,we.r.yaw,.04,.84,.04)}}}else{let Kt=Math.min(ft.gap-1,8.2),ie=(Dt+te)/2,ve=(Yt+ae)/2,be=Math.max(1.8,Math.hypot(te-Dt,ae-Yt)+.5),we=Math.max(2.2,it.y-q.y+2);for(;Kt>=3&&w(ie,ve,it.yaw,Kt/2+.15,be/2+.125,q.y,q.y+we+.28)!==q.y;)Kt-=.5;Kt>=3&&g(ie,ve,it.yaw,Kt/2,be/2,q.y-.1,q.y+we+.4)&&(d(U,ie,q.y+we/2,ve,it.yaw,Kt,we,be),d(_,ie,q.y+we+.14,ve,it.yaw,Kt+.3,.28,be+.25),d(ee,ie+it.nx*(be/2+.02),q.y+we*.58,ve+it.nz*(be/2+.02),it.yaw,Kt*.72,.22,.05))}}if(Et.y>5&&Et.width>9){let ft=st.px-st.nx*1.35,K=st.pz-st.nz*1.35;g(ft,K,st.yaw,1.5,.75,st.y-.2,st.y+2.6)&&(d(J,ft,st.y+1.05,K,st.yaw,2.4,2.1,1.1),d(k,ft,st.y+2.22,K,st.yaw,2.9,.32,1.3),d(D,st.px-st.nx*.66,st.y+2.22,st.pz-st.nz*.66,st.yaw,.52,.14,.06))}if($t&&st.y>=Wt&&de(F)){let ft=Bt(st,rt,rt),[K,dt]=Nt.plan&&Nt.plan.center||[0,0],q=ne.openDeg||0,it=Math.abs(Math.atan2(ft.x-K,-(ft.z-dt)))*180/Math.PI;if(q>0&&it<q)continue;let{depth:Dt,outerY:Yt,innerY:te}=ne,ae=Math.atan2(Yt-te,Dt),Kt=Math.hypot(Dt,Yt-te),ie=(Yt+te)/2,ve=Dt/2-ge,be=Dt-ge;if(nt>15||oe%2===0){let Be=st.px-st.nx*ge,He=st.pz-st.nz*ge;g(Be,He,st.yaw,.7,.8,0,Yt)&&(d(wt,Be,Yt/2,He,st.yaw,1.15,Yt,1.35),d(vt,st.px+st.nx*ve,ie+.35,st.pz+st.nz*ve,st.yaw,.55,.75,Kt,ae))}let we=nt+2.6;d(lt,ft.x+st.nx*ve,ie,ft.z+st.nz*ve,st.yaw,we,1,Kt,ae),d(ct,ft.x+st.nx*be,te-.35,ft.z+st.nz*be,st.yaw,we,.9,.45),oe++}}let Y=I=>I.i>0?0:I.part.wallBot;if(!ye)for(let I of r.links)I.dist<.76||(I.prev||z(I,I.x,I.z,I.dist-.36,I.y,I.grounded,1.5,Y(I.a),Y(I.b)),I.next||Rt(I,I.x,I.z,I.dist-.5,I.y,1.5));if(!$t&&isFinite(m)&&m>=3&&m<=7){let I=$2(i),F=t&&t.stage,V=F&&n?n(F.setback)-.6:1e9,pt=F&&n?n(F.setback+F.d)+.6:-1e9,$=F?F.w/2+.6:0,rt=(xt,Et,st,nt)=>{for(let bt=0;bt<Se.length;bt++){let gt=Se[bt];if(gt.nx*st+gt.nz*nt<.7)continue;let Ht=xt-gt.x,ft=Et-gt.z,K=Math.abs(Ht*gt.nx+ft*gt.nz),dt=Math.abs(Ht*-gt.nz+ft*gt.nx);if(K<1.25&&dt<gt.hw+.3)return!0}return!1};for(let xt=0;xt<I.length;xt++){let Et=I[xt],st=I[(xt+1)%I.length],nt=st[0]-Et[0],bt=st[1]-Et[1],gt=Math.hypot(nt,bt);if(gt<.5)continue;let Ht=nt/gt,K=-(bt/gt),dt=Ht,q=(Et[0]+st[0])/2,it=(Et[1]+st[1])/2;K*-q+dt*-it<0&&(K=-K,dt=-dt);let Dt=Math.atan2(K,dt),Yt=Math.max(1,Math.round(gt/5)),te=gt/Yt;for(let ae=0;ae<Yt;ae++){let Kt=(ae+.5)/Yt,ie=Et[0]+nt*Kt-K*.32,ve=Et[1]+bt*Kt-dt*.32;if(Math.abs(ie)<$&&ve>V&&ve<pt||rt(ie,ve,K,dt)||!g(ie,ve,Dt,te/2-.04,.24,.1,m+1))continue;let be=m+.44;if(d(v,ie,be/2,ve,Dt,te+.25,be,.28),d(_,ie,m+.29,ve,Dt,te+.25,.32,.34),pe(ie,ve,Dt,Math.cos(Dt),-Math.sin(Dt),te+.2,m+.45),Math.abs(K)>.3&&Math.abs(dt)>.3){let Be=ie-K*1.4,He=ve-dt*1.4;g(Be,He,Dt,te/2,1.1,m-.6,m+.4)&&d(B,Be,m-.35,He,Dt,te+1.2,.8,2.4)}}}}if(Zt){let I=Xt,F=Nt.walls,V=3,pt=I.chamfer||0,$=Math.floor((F.x-I.w/2+pt)/V),rt=Math.floor((F.z-I.d/2+pt)/V),xt=m-.02;for(let Et of[-1,1])for(let st of[-1,1])for(let nt=0;nt<$;nt++)for(let bt=0;bt<rt;bt++){let gt=F.x-(nt+.5)*V,Ht=F.z-(bt+.5)*V;gt-V/2+Ht-V/2<Zt+.6||g(Et*gt,st*Ht,0,V/2-.02,V/2-.02,xt-.7,xt+.2)&&d(B,Et*gt,xt-.4,st*Ht,0,V,.8,V)}}let Lt=!1;if(s>1.2&&h>12&&f){let I=[...y].sort((it,Dt)=>it-Dt),F=[...x].sort((it,Dt)=>it-Dt),V=[],pt=[];for(let it=1;it<I.length;it++)I[it]-I[it-1]>=1.4&&V.push((I[it]+I[it-1])/2);for(let it=1;it<F.length;it++)F[it]-F[it-1]>=2.2&&pt.push((F[it]+F[it-1])/2);let $=(it,Dt)=>it.length?it.reduce((Yt,te)=>Math.abs(Yt-Dt)<Math.abs(te-Dt)?Yt:te):Dt,rt=(i.floor&&i.floor.d||160)/2,xt=$(V,-20),Et=$(V,20),st=$(pt,u+(p-u)*.48),nt=Math.min(p+3,rt-3.5),bt=[[xt,st],[Et,st],[xt,nt],[Et,nt]];for(let[it,Dt]of bt)if(g(it,Dt,0,.55,.55,-.5,5)){for(let Yt of[-.36,.36])for(let te of[-.36,.36])d(ot,it+Yt,7.25,Dt+te,0,.12,14.5,.12);for(let Yt of[4.5,9,13.8])d(ot,it,Yt,Dt,0,.92,.11,.92);for(let Yt=0;Yt<6;Yt++)d(Pt,it,11.2+Yt*.46,Dt+.46,0,1,.38,.62,.18+Yt*.03);d(Q,it,14.75,Dt,0,.18,.18,.18)}let gt=n&&t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh,Ht=gt?gt.at[0]:0,ft=gt?n(gt.at[1]):Math.min(p+4.5,rt-3.5),K=gt?gt.w-.6:9,dt=gt?gt.d-.4:5,q=gt&&gt.h||3;g(Ht,ft,0,K/2+.2,dt/2+.2,-.5,q+1)&&(Lt=!!gt,d(zt,Ht,q/2,ft,0,K,q,dt),d(zt,Ht,q+.15,ft,0,K+.6,.24,dt+.4),d(ee,Ht,Math.min(1.35,q*.55),ft-(gt?dt/2-.1:1.6),0,Math.min(5.5,K*.72),.18,.35))}let H=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(H&&n&&!Lt){let[I,F]=[H.at[0],n(H.at[1])],{w:V,d:pt}=H;if(g(I,F,0,V/2,pt/2,-.5,1.4)){d(zt,I,.08,F,0,V,.16,pt),d(zt,I,.56,F-pt/2+.45,0,V*.86,.8,.7);for(let $ of[-1,1])d(zt,I+$*V*.36,.7,F+pt/2-.35,0,V*.2,1.08,.55);for(let $ of[-.28,0,.28])d(zt,I+$*V,1.12,F-pt/2+.4,0,.72,.34,.05),d(ee,I+$*V,1.12,F-pt/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let I=t.stage,F=Array.isArray(t.screens)?t.screens:[],V=16;for(let bt of F)Math.abs(bt.at[0])-bt.w/2<I.w/2+2&&(V=Math.max(V,bt.at[1]+bt.h/2+1));$t||(V=Math.min(V,Ft(0,n(I.setback+I.d))-2.2));let pt=n(I.setback+3),$=n(I.setback+I.d-1.5),rt=(pt+$)/2,xt=Math.max(2,Math.abs($-pt));d(Ut,0,V+.3,$,0,I.w+2,.45,.45);for(let bt of[-1,1]){let gt=bt*(I.w*.38);if(d(Ut,gt,V+.3,rt,0,.42,.42,xt),!$t){let Ht=Math.max(.5,Ft(gt,$)-(V+.5));d(Ut,gt,V+.5+Ht/2,$,0,.09,Ht,.09)}}let Et=Math.min(I.w*.44,(i.floor&&i.floor.w||54)*.36),st=$-.3,nt=Math.min(V-.5,14.5*Math.max(1,s*.85));for(let bt of[-1,1]){let gt=bt*Et;if(!g(gt,st,0,.85,.85,nt-5.2,nt+1))continue;d(Ut,gt,nt,st,0,1.35,.22,.95);let Ht=Math.max(.3,V-nt);d(Ut,gt,nt+Ht/2,st,0,.1,Ht,.1);for(let ft=0;ft<8;ft++)d(Pt,gt,nt-.45-ft*.42,st+Math.pow(ft,1.4)*.03,0,1.25,.34,.72,.08+ft*.055)}}return{parapets:v,fascia:_,glassPanels:N,rails:C,posts:P,underWalls:U,pilasters:G,sideCaps:R,concourses:B,rearWalls:W,stairs:j,strips:at,vomTunnels:J,vomHeaders:k,vomSigns:D,cols:wt,trusses:vt,canopies:lt,canopyLips:ct,darkMetal:ot,spkBoxes:Pt,beacons:Q,fohParts:zt,fohGlow:ee,stageRig:Ut}}var Rh=4;function xm({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:o=null,bowl:a=null}){let l=Q2({venue:t,prod:e,seats:n,zStage:s,big:r,bowl:a}),c=new ke(1,1,1),h=new Ne(1,1,2,2);h.rotateX(Math.PI/2);{let T=h.attributes.position,d=new Float32Array(T.count*3);for(let v=0;v<T.count;v++){let _=T.getZ(v)+.5,N=Math.abs(T.getX(v))>.25?.9:1,C=(.68+.42*_)*N;d[v*3]=d[v*3+1]=d[v*3+2]=C}h.setAttribute("color",new Un(d,3))}let m=new ke(1,1,1),u=m.attributes.position,p=new Float32Array(u.count*3);for(let T=0;T<u.count;T++){let d=u.getY(T)>0?1.12:.42;p[T*3]=p[T*3+1]=p[T*3+2]=d}m.setAttribute("color",new Un(p,3));let f=new gn({vertexColors:!0}),y=[Vf(m,f,[["#585d68",l.parapets],["#8c9099",l.fascia],["#2c303a",l.underWalls],["#707580",l.pilasters],["#4a4f5a",l.sideCaps],["#545964",l.concourses],["#42464f",l.rearWalls],["#606570",l.vomHeaders],["#4c515c",l.cols],["#282c34",l.darkMetal],["#181b22",l.spkBoxes],["#242832",l.fohParts],["#565c68",l.stageRig]]),Vf(m,f,[["#7c818c",l.stairs],["#a8adb8",l.rails],["#7e8490",l.posts]],Rh),Vf(c,new Je({}),[["#0b0d12",l.vomTunnels],["#ef4444",l.beacons]]),Wa(c,new Je({color:"#cfe0f2",transparent:!0,opacity:.2,depthWrite:!1}),l.glassPanels,Rh),Wa(c,new Je({color:"#38bdf8",transparent:!0,opacity:.72}),l.fohGlow)];for(let T of y)T&&i.add(T);let x=new Je({color:"#247a58",toneMapped:!1}),g=Wa(c,x,l.vomSigns);g&&i.add(g);let w=new Je({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),M=Wa(c,w,l.strips,Rh);M&&i.add(M),o||(o=new Mn,i.add(o));let S=[[c,new gn({color:"#5a606c"}),l.trusses],[h,new gn({color:"#505766",vertexColors:!0,side:kn}),l.canopies],[c,new gn({color:"#3a3f4a"}),l.canopyLips]];for(let[T,d,v]of S){let _=Wa(T,d,v,Rh);_&&o.add(_)}return t.id==="taipei-dome"&&t.frames&&gm({scene:i,venue:t}),{ceilingGroup:o,stripsMat:M?w:null,exitMat:g?x:null}}var Xf=1024,Yf=1024,tb={half:84.39/2,r:36.5,lane:1.22},eb={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},nb={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},ib={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},sb={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},Xa=27.43,Wf=1.4;function ym({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,o=s.d/2,a=s.chamfer||0,l=s.shape||[[-r+a,-o],[r-a,-o],[r,-o+a],[r,o-a],[r-a,o],[-r+a,o],[-r,o-a],[-r,-o+a]],c=new jr;l.forEach(([M,S],T)=>T?c.lineTo(M,-S):c.moveTo(M,-S));let h=new pa(c),m=h.attributes.position,u=h.attributes.uv,p=-r,f=r,y=-o,x=o;for(let M=0;M<m.count;M++)p=Math.min(p,m.getX(M)),f=Math.max(f,m.getX(M)),y=Math.min(y,m.getY(M)),x=Math.max(x,m.getY(M));for(let M=0;M<m.count;M++)u.setXY(M,(m.getX(M)-p)/(f-p),(m.getY(M)-y)/(x-y));let g=new In({color:"#c4c8d0",map:rb({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:p,x1:f,y0:y,y1:x}),roughness:.88,metalness:.04}),w=new le(h,g);return w.rotation.x=-Math.PI/2,w.raycast=()=>{},{mesh:w}}function rb({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:o,y0:a,y1:l}){let c=document.createElement("canvas");c.width=Xf,c.height=Yf;let h=c.getContext("2d"),m=Xf/(o-r),u=Yf/(l-a),p=R=>(R-r)*m,f=R=>(R+l)*u,y=-a,x=(R,B,W,j,at)=>{h.fillStyle=R,h.fillRect(p(B),f(W),(j-B)*m,(at-W)*u)},g=(R,B,W,j,at)=>{let J=Math.max(1,Math.round(at*m));h.fillStyle=R,h.fillRect(Math.round(p(B)-J/2),f(W),J,(j-W)*u)},w=(R,B,W,j,at)=>{let J=Math.max(1,Math.round(at*u));h.fillStyle=R,h.fillRect(p(W),Math.round(f(B)-J/2),(j-W)*m,J)},M=R=>{h.save(),h.setTransform(m,0,0,u,p(0),f(0)),R(),h.restore()},S=(R,B)=>M(()=>{h.beginPath(),s.forEach(([W,j],at)=>at?h.lineTo(W,j):h.moveTo(W,j)),h.closePath(),h.lineJoin="round",h.strokeStyle=R,h.lineWidth=B*2,h.stroke()}),T={g:h,x0:r,x1:o,zMin:-l,zMax:y,rect:x,vLine:g,hLine:w,inMetres:M,strokePoly:S},d=i.floor.d/2,v=e&&e.stage,_=v&&n?n(v.setback+v.d):-d,N=v?v.w:24,C=(t||[]).filter(R=>R.kind==="floor"),P=null;if(C.length){P={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let R of C)P.x0=Math.min(P.x0,R.x),P.x1=Math.max(P.x1,R.x),P.z0=Math.min(P.z0,R.z),P.z1=Math.max(P.z1,R.z)}let U=ob(i);if(U==="hall"?cb(T):(U==="track"?hb(T,{...nb,...eb[i.id]}):fb(T,ib[i.id]??d*.78,sb[i.id]),P&&_m(T,"#3e414a",P.x0-Wf,_,P.x1+Wf,Math.min(y,P.z1+Wf),!0)),lb(h),P){let R=Math.max(_+1.2,P.z0-.5);x("#262932",-N/2,_,N/2,R),w("#5a606e",R,-N/2,N/2,.12);let{x:B,w:W}=ab(C),j=_+1,at=Math.min(y,P.z1+3);x("#282b33",B-W/2,j,B+W/2,at);for(let J of[-1,1])g("#6e6a56",B+J*(W/2-.06),j,at,.1)}let G=new dn(c);return G.colorSpace=$e,G.anisotropy=4,G}function ob(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function ab(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function qf(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function lb(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor(qf(t,1)*Xf),Math.floor(qf(t,2)*Yf),1+(t%3===0),1)}function _m({rect:i,vLine:t,hLine:e},n,s,r,o,a,l){let h="rgba(12,14,20,.34)",m="rgba(12,14,20,.55)";i(n,s,r,o,a);let u=Math.ceil((o-s)/2),p=Math.ceil((a-r)/2);for(let f=0;f<u;f++)for(let y=0;y<p;y++){let x=qf(f+1,y+1)-.5,g=s+f*2,w=r+y*2;i(x>0?`rgba(255,255,255,${(x*.07).toFixed(3)})`:`rgba(0,0,0,${(-x*.2).toFixed(3)})`,g,w,Math.min(o,g+2),Math.min(a,w+2))}for(let f=1;f<u;f++)t(f%4?h:m,s+f*2,r,a,.05);for(let f=1;f<p;f++)e(f%4?h:m,r+f*2,s,o,.05);if(l){for(let f of[s,o])t("#2c2f37",f,r,a,.3);e("#2c2f37",a,s,o,.3)}}function cb(i){_m(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function hb({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o},{lanes:a,pitch:l,track:c,line:h,outer:m,turf:u}){let{half:p,r:f,lane:y}=tb,x=g=>{i.beginPath(),i.moveTo(-g,-p),i.arc(0,-p,g,Math.PI,Math.PI*2),i.lineTo(g,p),i.arc(0,p,g,0,Math.PI),i.closePath()};r(m,t,n,e,s),o(()=>{x(f+a*y),i.fillStyle=c,i.fill(),i.strokeStyle=h,i.lineWidth=.14;for(let M=0;M<=a;M++)x(f+M*y),i.stroke();x(f-.3),i.clip();let g=26,w=(p+f)*2/g;for(let M=0;M<g;M++)i.fillStyle=u[M%2?0:1],i.fillRect(-f,-p-f+M*w,f*2,w+.1);l&&(i.beginPath(),i.rect(-f,-p-f,f*2,(p+f)*2),ub(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function ub(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function fb({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o,strokePoly:a},l,{turf:c="#293832",warn:h="#3c3834"}={}){r(c,t,n,e,s);let m=6;for(let u=n,p=0;u<s;u+=m,p++)p%2&&r("rgba(0,0,0,.13)",t,u,e,Math.min(s,u+m));o(()=>{let u=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(Xa*u,l-Xa*u),i.lineTo(0,l-Xa*u*2),i.lineTo(-Xa*u,l-Xa*u),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*u,l-130*u),i.lineTo(0,l),i.lineTo(130*u,l-130*u),i.stroke()}),a("#322f2c",4.7),a(h,4.5)}var Kf=192,go=72,db=.69,bm=6.5,Mm="system-ui, -apple-system, sans-serif";function pb(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),o=e.get(r);o?o.push(s):e.set(r,[s])}return function(r,o,a,l,c,h,m){let u=Math.cos(a),p=Math.sin(a),f=Math.hypot(l,c)+.35;for(let y=Math.floor((r-f)/2);y<=Math.floor((r+f)/2);y++)for(let x=Math.floor((o-f)/2);x<=Math.floor((o+f)/2);x++)for(let g of e.get(n(y,x))||[]){if(g.y+2.1<=h||g.y>=m)continue;let w=g.x-r,M=g.z-o;if(Math.abs(w*u-M*p)<l+.23&&Math.abs(w*p+M*u)<c+.22)return!1}return!0}}function mb(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let a=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-a,nx:a,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let o=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,o),r.t1=Math.max(r.t1,o),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((a,l)=>a.y-l.y),r=1/0,o=-1/0;for(let a of s){r=Math.min(r,a.t0),o=Math.max(o,a.t1),a.width=a.t1-a.t0,a.mid=(a.t0+a.t1)/2;let l=a.sx/a.n,c=a.sz/a.n,h=a.mid-(l*a.ax+c*a.az);a.px=l+a.ax*h,a.pz=c+a.az*h}return{n:e,t0:r,t1:o,r0:s[0],rb:s[s.length-1]}})}function gb({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,o=Math.max(1,Math.round(r/7.5)),a=r/o;for(let l=0;l<o;l++){let c=t-.21+(l+.5)*a-i.mid;if(Math.abs(c)>=(a+n)/2)continue;let h=i.px+i.ax*c+i.nx*.5,m=i.pz+i.az*c+i.nz*.5,u=a/2-.02;if(!(i.y<=bm&&s(h,m,i.yaw,u,.2,.2,i.y-.1))&&!s(h,m,i.yaw,u,.14,i.y-.2,i.y+1))return!1}return!0}function vb({seats:i,behind:t,big:e,openRoof:n}){let s=mb(i),r=pb(i),o=Math.sqrt(e),a=new Map;for(let l of s){let{n:c,r0:h}=l,{block:m,y:u,yaw:p,width:f}=h;if(t.has(m)||c<4||!(f>=2.2)||!(u>=.45))continue;let y=`${m}|${h.level}`,x=a.get(y);if(x&&x.width>=f)continue;let g=u<=bm,w=u+(g?.29:.12),M=Math.min(Math.max(1.15,f*.16),2.2*o),S=Math.min(g?.3:.62,.44*o);if(!gb(l,M,r))continue;let T=db;for(let{rb:_,t0:N,t1:C}of s){let P=_.nx*h.nx+_.nz*h.nz;if(P<.96)continue;let U=(N+C)/2-_.mid,G=_.px+_.ax*U-_.nx*.675-h.px,R=_.pz+_.az*U-_.nz*.675-h.pz,B=(G*_.nx+R*_.nz)/P+Math.sqrt(Math.max(0,1-P*P))/P*M/2;if(B+.02<=T||B>1.2||Math.abs(G*_.ax+R*_.az)>(C-N+1.02+M)/2)continue;let W=_.y+1.4,j=n?Math.min(4.5,_.y+1.2):Math.min(6,_.y+2.4);if(W<=w-S/2||W-j>=w+S/2)continue;let at=C-N+1.02,J=Math.max(1,Math.round(at/7.5)),k=at/J;for(let D=0;D<J;D++){let wt=(D+.5)*k-at/2;if(Math.abs(wt+G*_.ax+R*_.az)>=(k+M)/2)continue;let vt=h.px+G+_.ax*wt-_.nx*.175,lt=h.pz+R+_.az*wt-_.nz*.175;if(r(vt,lt,_.yaw,k/2-.04,.25,W-j,W+.2)){T=B+.02;break}}}let d=h.px+h.nx*T,v=h.pz+h.nz*T;r(d,v,p,M/2,.02,w-S/2,w+S/2)&&a.set(y,{block:m,yaw:p,width:f,x:d,y:w,z:v,w:M,h:S})}return[...a.values()]}function xb(i,t,e,n){let s=document.createElement("canvas");s.width=e*Kf,s.height=n*go;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:a,w:l,h:c},h)=>{let m=go*l/c;r.setTransform(Kf/m,0,0,1,h%e*Kf,Math.floor(h/e)*go),r.fillStyle="#171b24",r.fillRect(0,0,m,go),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,m-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,m-5,go-5);let u=String(t&&t[a]||a),p=m-24,f=46;r.font=`700 ${f}px ${Mm}`;let y=r.measureText(u).width;y>p&&(f=Math.floor(f*p/y),r.font=`700 ${f}px ${Mm}`),r.fillStyle="#eef2f8",r.fillText(u,m/2,go/2+3)});let o=new dn(s);return o.colorSpace=$e,o.anisotropy=4,o}function Sm({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let o=vb({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),a=o.length;if(!a)return{mesh:null};let l=Math.ceil(Math.sqrt(a)),c=Math.ceil(a/l),h=new Float32Array(a*3),m=new Float32Array(a),u=new Float32Array(a*2),p=new Float32Array(a*2);o.forEach((w,M)=>{h.set([w.x,w.y,w.z],M*3),m[M]=w.yaw,u.set([w.w,w.h],M*2),p.set([M%l,Math.floor(M/l)],M*2)});let f=new Ne(1,1),y=new Di;y.index=f.index,y.setAttribute("position",f.getAttribute("position")),y.setAttribute("uv",f.getAttribute("uv")),y.setAttribute("aPos",new Ke(h,3)),y.setAttribute("aYaw",new Ke(m,1)),y.setAttribute("aSize",new Ke(u,2)),y.setAttribute("aCell",new Ke(p,2)),y.instanceCount=a;let x=new Ae({uniforms:{uMap:{value:xb(o,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:kn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),g=new le(y,x);return g.layers.set(4),g.raycast=()=>{},g.frustumCulled=!1,i.add(g),{mesh:g}}var Zf=()=>{},Tm=4,vo=.25,yb=new X(0,1,0),_b=new X(0,0,1);function Am({scene:i,venue:t,roofY:e=(a,l)=>fo(t,a,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:o}){let a=t.shell||{},l=a.roof||{};if(l.open)return i.add(Mb(n,s)),{lightsMat:null};let c=a.walls.x,h=a.walls.z,m=a.plan||{shape:"rect"},u=a.structure||{type:"none"},p=a.finish||{},f={wx:c,wz:h,roof:l,plan:m,struct:u,finish:p,big:n,center:m.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:u.depth||2.4,yAt:e},y=bb(f,o());y.raycast=Zf,i.add(y);let x=[],g=[];u.type==="trusses"?(f.profile==="flat"?Pb:Rb)(f,x,g):u.type==="trigrid"?Ib(f,x,g):u.type==="crossed"?Lb(f,x,g):u.type==="rings"?Ub(f,x,g):(xo(f,g,12,m.r*.35),xo(f,g,18,m.r*.68));let w=g.length?new Je({color:"#fff4e0",transparent:!0,opacity:.92}):null,M=[wb(f),wm(Cb(),new gn({color:u.color||"#626873"}),x),wm(new ln(.5,.5,1,12),w,g)];for(let S of M)S&&(S.raycast=Zf,S.layers.set(Tm),r.add(S));return{lightsMat:w}}function Mb(i,t){let e=[],n=210*i;for(let o=0;o<(t?180:320);o++){let a=Math.sin(o*12.9898)*43758.5453,l=Math.sin(o*78.233)*43758.5453,c=(a-Math.floor(a))*Math.PI*2,h=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(h)*n,Math.sin(h)*n+20,Math.sin(c)*Math.cos(h)*n)}let s=new un;s.setAttribute("position",new We(e,3));let r=new cr(s,new $r({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=Zf,r.layers.set(Tm),r}function bb({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[o,a],profile:l,depth:c,yAt:h},m){let u=e.shape==="circle",p=e.r,f;u?f=Math.max(h(o,a),h(o+p,a),h(o,a+p))+1.5:(f=Math.max(h(i,t),h(0,0),h(i,0),h(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(f=Math.max(f,r.y0+c+1.2))),m.repeat.set(u?Math.max(12,Math.round(2*Math.PI*p/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(f/8)));let y=new le(u?new ln(p,p,f,64,1,!0):new ke(i*2,f,t*2),new In({color:u&&s.wall==="concrete"?"#56585e":"#4a4c52",map:m,roughness:.9,metalness:.05,side:$n}));return y.position.set(u?o:0,f/2-.05,u?a:0),y}var Sb={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function wb({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:o,profile:a,depth:l,yAt:c}){if(a==="cap"){let y=Sb[s.roof]||"#646874",x=n.type==="rings",g=new gn({color:y,vertexColors:!0,side:x?Xe:kn}),w=Tb(o,e.r+.5,c,x?(M,S,T)=>Nb({plan:e,center:o,yAt:c},M,S,T):null);if(s.roof==="membrane"){let{pitch:M,offset:S}=Em(e,n),T=w.attributes.position,d=[];for(let v=0;v<T.count;v++){let _=T.getX(v)-o[0],N=T.getZ(v)-o[1];d.push((_+N)*Math.SQRT1_2/M-S,(N-_)*Math.SQRT1_2/M-S)}w.setAttribute("uv",new We(d,2)),g.map=Ab()}return new le(w,g)}let h=a==="flat",m=h?2:28,u=new Ne(i*2,t*2,m,m);if(u.rotateX(Math.PI/2),h){let y=new le(u,new gn({color:"#42464e",side:kn}));return y.position.y=r.y0+(n.side==="above"?l:0)+.15,y}let p=u.attributes.position;for(let y=0;y<p.count;y++)p.setY(y,c(p.getX(y),p.getZ(y))+vo);if(u.computeVertexNormals(),s.roof!=="timber-louver")return new le(u,new gn({color:"#42464e",side:kn}));let f=Eb();return f.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new le(u,new gn({color:"#c4b4a0",map:f,side:kn}))}function Tb([i,t],e,n,s){let a=[],l=[],c=[],h=(p,f,y)=>{a.push(p,n(p,f)+vo,f);let x=1.05-.33*(y/10);l.push(x,x,x)};h(i,t,0);for(let p=1;p<=10;p++)for(let f=0;f<48;f++){let y=f/48*Math.PI*2,x=e*p/10;h(i+Math.cos(y)*x,t+Math.sin(y)*x,p)}let m=(p,f)=>p?1+(p-1)*48+f%48:0;for(let p=0;p<10;p++)for(let f=0;f<48;f++){let y=m(p,f),x=m(p+1,f),g=m(p+1,f+1),w=m(p,f+1);c.push(y,x,g),p&&c.push(y,g,w)}s&&s(a,l,c);let u=new un;return u.setAttribute("position",new We(a,3)),u.setAttribute("color",new We(l,3)),u.setIndex(c),u.computeVertexNormals(),u}function Ab(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=Math.min(o,127-o)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-a,4)-.17*Math.pow(1-l,4),h=Math.abs(o-128/2)<1||Math.abs(r-128/2)<1?.95:1,m=Math.round(255*c*h),u=(r*128+o)*4;n.data[u]=m,n.data[u+1]=m,n.data[u+2]=Math.round(m*.985),n.data[u+3]=255}e.putImageData(n,0,0);let s=new dn(t);return s.wrapS=s.wrapT=Ri,s.colorSpace=$e,s.anisotropy=4,s}function Eb(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let o=Math.sin((r+1)*12.9898)*43758.5453,a=o-Math.floor(o);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*a)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new dn(i);return s.wrapS=s.wrapT=Ri,s.colorSpace=$e,s.anisotropy=4,s}function Cb(){let i=new ke(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function wm(i,t,e){if(!e.length)return null;let n=new fn(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function pi(i,t,e,n,s){let r=new X(...t),o=new X(...e),a=o.clone().sub(r),l=a.length();l<1e-4||(a.divideScalar(l),a.z<0&&a.negate(),i.push(new Pe().compose(r.add(o).multiplyScalar(.5),new Tn().setFromUnitVectors(_b,a),new X(n,s,l))))}function $f(i,t,e,n,s,r){let a=new X((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new Pe().compose(new X(e,t(e,n)+s,n),new Tn().setFromUnitVectors(yb,a),new X(r,.08,r)))}function xo({center:[i,t],yAt:e,big:n},s,r,o){for(let a=0;a<r;a++){let l=(a+.5)/r*Math.PI*2;$f(s,e,i+Math.cos(l)*o,t+Math.sin(l)*o,-.15,.9*n)}}function Rb({wx:i,wz:t,struct:e,big:n,yAt:s},r,o){let a=e.count||22,l=8,c=i-.6;for(let h=0;h<a;h++){let m=-t+3+(t*2-6)*h/(a-1),u=(p,f)=>{let y=-c+c*2*p/l;return[y,s(y,m)+f,m]};for(let p=0;p<=l&&(pi(r,u(p,-.25),u(p,.9),.2,.2),p!==l);p++)pi(r,u(p,-.25),u(p+1,-.25),.34,.16),pi(r,u(p,.9),u(p+1,.9),.3,.16);if(h%3===1)for(let p=-2;p<=2;p++)$f(o,s,p/2*i*.74,m,-.32,.9*n)}}function Pb({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:o},a,l){let c=n.count||16,h=8,m=i-.5,u=.24,p=e.y0+u/2,f=e.y0+s;for(let y=0;y<c;y++){let x=-t+6+(t*2-12)*y/(c-1),g=(w,M)=>[-m+m*2*w/h,M,x];for(let w=0;w<=h&&(pi(a,g(w,p),g(w,f),.14,.14),w!==h);w++){pi(a,g(w,p),g(w+1,p),u,u),pi(a,g(w,f),g(w+1,f),u,u);let M=w%2===0;pi(a,g(w,M?p:f),g(w+1,M?f:p),.16,.16)}if(y%2===0)for(let w=0;w<6;w++)$f(l,o,i*(-.85+.34*w),x,-.04,1.1*r)}}function Ib({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let l=t.rings||5,c=t.segments||24,h=i.r-.4,m=.2,u=(p,f)=>{let y=f/c*Math.PI*2,x=h*p/l,g=e+Math.cos(y)*x,w=n+Math.sin(y)*x;return[g,s(g,w)-.35,w]};for(let p=1;p<=l;p++)for(let f=0;f<c;f++){if(pi(o,u(p,f),u(p,f+1),m,m),pi(o,u(p-1,f),u(p,f),m,m),p===1)continue;let y=(p+f)%2;pi(o,u(p-1,f+y),u(p,f+1-y),m*.8,m*.8)}xo({center:[e,n],yAt:s,big:r},a,8,h*1.5/l),xo({center:[e,n],yAt:s,big:r},a,24,h*(l-1.5)/l)}function Em(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function Lb({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let{n:l,pitch:c}=Em(i,t),h=i.r-.4,m=t.thick,u=Math.SQRT1_2;for(let p=0;p<l;p++){let f=(p-(l-1)/2)*c,y=Math.sqrt(h*h-f*f),x=[-y];for(let g=0;g<l;g++){let w=(g-(l-1)/2)*c;Math.abs(w)<y-.5&&x.push(w)}x.push(y);for(let g of[1,-1]){let w=M=>{let S=e+(g>0?f-M:M-f)*u,T=n+(f+M)*u;return[S,s(S,T)+vo-m/2,T]};for(let M=1;M<x.length;M++)pi(o,w(x[M-1]),w(x[M]),m,m)}}xo({center:[e,n],yAt:(p,f)=>s(p,f)-m,big:r},a,36,i.r*.94)}var Db=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],Cm=.21,Ya=48;function Nb({plan:i,center:[t,e],yAt:n},s,r,o){let a=u=>n(t+u,e),l=(u,p,f,y,x,g)=>{let w=s.length/3;for(let M=0;M<Ya;M++){let S=M/Ya*Math.PI*2,T=Math.cos(S),d=Math.sin(S);s.push(t+T*u,p,e+d*u,t+T*f,y,e+d*f),r.push(x,x,x,g,g,g)}for(let M=0;M<Ya;M++){let S=w+M*2,T=S+1,d=(M+1)%Ya,v=w+d*2,_=v+1;o.push(S,T,_,S,_,v)}};for(let[u,p]of Db){let f=u*i.r,y=p*i.r,x=a(y)-.45,g=x+(a(f)-a(y))*.45;l(f,g,y,x,2.9*.82,2.9),l(f,a(f)+vo,f,g,2.9*.3,2.9*.55),l(y,x,y,a(y)+vo,2.9*.6,2.9*.35)}let h=Cm*i.r,m=a(h)-.45;l(.02,m+1.1,h*.5,m+.8,2.9*.75,2.9*.85),l(h*.5,m+.8,h,m,2.9*.85,2.9),l(h,m,h,a(h)+vo,2.9*.6,2.9*.35)}function Ub({plan:i,center:[t,e],yAt:n,big:s},r,o){let a=Ya,l=(h,m,u)=>{let p=m/a*Math.PI*2,f=t+Math.cos(p)*h*i.r,y=e+Math.sin(p)*h*i.r;return[f,n(f,y)+u,y]};for(let[h,m]of[[Cm,.24],[.36,.405],[.525,.565]])for(let u=0;u<a;u++)pi(r,l(u%2?h:m,u,-.3),l(u%2?m:h,u+1,-.3),.22,.22);let c=[.7,.845,.99];for(let h=1;h<c.length;h++)for(let m=0;m<a;m++){let u=(h+m)%2;pi(r,l(c[h],m,-.45),l(c[h],m+1,-.45),.4,.4),pi(r,l(c[h-1],m+u,-.45),l(c[h],m+1-u,-.45),.36,.36)}xo({center:[t,e],yAt:(h,m)=>n(h,m)-.6,big:s},o,36,i.r*.712)}var Rm=.45,Fb=.3,Ob=6,Bb=new qt("#15171c"),zb=new qt("#101824"),kb=new qt("#263850");function Gb(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,o]=s.c||e;for(let a of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/Ob)):1,c=s.w/s.r;for(let h=0;h<l;h++){let m=a*(s.a*Math.PI/180)+(s.curve?((h+.5)/l-.5)*c:0),u=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:u,h:s.h,pad:s.pad??Fb,single:l===1,yaw:m+Math.PI,x:r+Math.sin(m)*s.r,y:s.y0+s.h/2,z:o+Math.cos(m)*s.r})}}}return n}function Hb(i){return new Pe().compose(new X(i.x,i.y,i.z),new Tn().setFromEuler(new Pi(0,i.yaw,0)),new X(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,Rm))}function Pm({venue:i,ceilingGroup:t}){let e=Gb(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],o=(u,p,f)=>{u.applyMatrix4(p);let y=u.attributes.position,x=n.length/3;for(let g=0;g<y.count;g++){let w=f(y.getY(g));n.push(y.getX(g),y.getY(g),y.getZ(g)),s.push(w.r,w.g,w.b)}for(let g of u.index.array)r.push(x+g)},a=new X,l=new qt;for(let u of e){o(new ke(1,1,1),Hb(u),()=>Bb),a.set(Math.sin(u.yaw),0,Math.cos(u.yaw)).multiplyScalar(Rm/2+.03);let p=new Pe().makeRotationY(u.yaw).setPosition(u.x+a.x,u.y,u.z+a.z);o(new Ne(u.w,u.h),p,f=>l.lerpColors(zb,kb,(f-u.y)/u.h+.5))}let c=new un;c.setAttribute("position",new We(n,3)),c.setAttribute("color",new We(s,3)),c.setIndex(r);let h=new Je({vertexColors:!0}),m=new le(c,h);return m.raycast=()=>{},m.layers.set(4),t.add(m),{boardsMat:h}}function Vb(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function Im(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,o=new Map;for(let a of t){if(a.kind==="floor")continue;let l=r.get(a.block);l?(l[0]+=a.x,l[1]+=a.z,l[2]++):r.set(a.block,[a.x,a.z,1])}for(let[a,[l,c,h]]of r){let m=Math.abs(Math.atan2(l/h-n,c/h-s))*180/Math.PI;o.set(a,e.rules.find(u=>(!u.prefix||a.startsWith(u.prefix))&&(!u.a||m>=u.a[0]&&m<=u.a[1])))}return a=>{if(a.kind==="floor")return null;let l=o.get(a.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,h]=l.patch||[1,1];return l.colors[Math.floor(Vb(`${a.block}|${Math.floor(a.row/c)}|${Math.floor(a.num/h)}`)*l.colors.length)]}}var Wb=["#5d9dfe","#5fd4ff","#f2efe8","#ff4a5a","#ff7ab8","#a374ff","#ffd84a","#4ee08a"],Xb={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},Lm=new qt("#f59e0b"),qs=60,Ph=28,Yb=new X(46,52,78),qb=new X(0,4,-6),Ih=()=>{},qa=new hn;function li(i,t,e,n=1,s=1,r=1,o=0,a=0){return qa.position.set(i,t,e),qa.rotation.set(a,o,0),qa.scale.set(n,s,r),qa.updateMatrix(),qa.matrix.clone()}function Ks(i,t,e,n){if(!n.length)return;let s=new fn(t,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.raycast=Ih,i.add(s)}function _3(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:o,area:a,screenText:l=null,reduce:c=!1,mobile:h=!1,arrive:m=!0,canvas:u=null,context:p=null,initialSeat:f=null,initialEye:y=1.55,initialStand:x=!0,initialCompare:g=null,onPick:w,onZoom:M,onContextLost:S=null,onContextRestored:T=null}={}){let d=e.venues&&e.venues[t.id]||{},v=new Set(d.behind||[]),_=a?a.z0:-t.floor.d/2,N=_>-t.floor.d/2+.5,C=E=>_+E,P=((e.venues||{})[t.id]||{}).partition,U=P!=null?C(P):null,G=a?a.z1:t.floor.d/2,R=G-_,B=U!=null||N,W=Math.max(1,t.shell.walls.x/57),j=!B||W>1,at=j?Yb.clone().multiplyScalar(W>1?W*1.1:1):new X(t.shell.walls.x*.9,R*.42,G-R*.05),J=j?qb.clone().multiplyScalar(W):new X(0,0,_+R*.45),k=o||e.screens||[],D=(E,O=0)=>new X(E[0],E[1]+O,C(E[2])),wt={antialias:!h,alpha:!0,powerPreference:"high-performance"};u&&p&&(wt.canvas=u,wt.context=p);let vt=new mh(wt);vt.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let lt=Math.min(devicePixelRatio||1,h?1.5:2),ct=lt;vt.setPixelRatio(ct),vt.outputColorSpace=$e,vt.toneMapping=wa,vt.toneMappingExposure=1.12,vt.domElement.setAttribute("aria-hidden","true"),vt.domElement.tabIndex=-1,i.prepend(vt.domElement);let ot=new ar,Pt=t.shell.roof.open?"#090f1d":"#15161a";ot.background=new qt(Pt),ot.fog=new jo(Pt,90*W,220*W);let Q=new zn(50,1,f?.2:1.5,500*W);Q.position.copy(at),Q.lookAt(J);let zt=new va("#fff3e2","#a89f92",1.6);ot.add(zt);let ee=new no("#fff6ea",1.4);ee.position.set(-30,60,40),ot.add(ee);let Ut=new no("#7cc8ff",1.2);Ut.position.set(0,20,-40),ot.add(Ut);let Nt=t.floor,{mesh:Vt}=ym({venue:t,seats:n,prod:e,zStage:C});ot.add(Vt);let Ft=t.shell.plan||{},[$t,he]=Ft.center||[0,0],fe=Math.max(t.shell.walls.x,(Ft.r||0)+Math.abs($t))+4,Wt=Math.max(t.shell.walls.z,(Ft.r||0)+Math.abs(he))+4,oe=new le(new Ne(fe*2,Wt*2),new gn({color:t.id==="taipei-dome"?"#1a1c22":"#34373e"}));oe.rotation.x=-Math.PI/2,oe.position.y=-.02,ot.add(oe);let ne=t.shell.walls.x,ge=t.shell.walls.z,de=t.shell.roof,Se=(E,O)=>fo(t,E,O),Z=new Mn;ot.add(Z);let ye=Am({scene:ot,venue:t,roofY:Se,big:W,mobile:h,ceilingGroup:Z,wallPanelTexture:iS}),{boardsMat:pe}=Pm({venue:t,ceilingGroup:Z});{let E=new gn({color:"#121829"}),O=new gn({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),mt=t.shell.dropWalls;if(mt)for(let ut of mt.z){if(U!=null&&ut>=U-.5||N&&ut<=_+.5)continue;let At=Se(0,ut),yt=new le(new ke(ne*2,At-mt.y,.4),O);yt.position.set(0,(At+mt.y)/2,ut),ot.add(yt)}if(N){let ut=de.open||!!Nt.shape,At=ut?Math.min(e.stage.header?e.stage.header.y:28,Se(0,_)):Se(0,_),yt=new le(new Ne(ut?Math.min(ne*2,e.stage.w):ne*2,At),new gn({color:"#05070c"}));yt.position.set(0,At/2,_),ot.add(yt)}if(U!=null){let ut=Se(0,U),At=new le(new Ne(ne*2,ut),E);At.rotation.y=Math.PI,At.position.set(0,ut/2,U),ot.add(At)}}let se=new hn,Bt=t.id==="taipei-dome"&&t.frames?null:Ah(n);{let E=Bt?Bt.treads:fm(n),O=new ke(1,1,1);{let ut=O.attributes.position,At=new Float32Array(ut.count*3);for(let yt=0;yt<ut.count;yt++){let Gt=ut.getY(yt)>0?ut.getZ(yt)>0?1.15:.6:.25;At[yt*3]=At[yt*3+1]=At[yt*3+2]=Gt}O.setAttribute("color",new We(At,3))}let mt=new fn(O,new gn({color:"#6b6e76",vertexColors:!0}),E.length);E.forEach((ut,At)=>{se.position.set(ut.x,ut.y,ut.z),se.rotation.set(0,ut.yaw,0),se.scale.set(ut.w,ut.h,ut.d),se.updateMatrix(),mt.setMatrixAt(At,se.matrix)}),ot.add(mt)}let{stripsMat:It,exitMat:Xt}=xm({scene:ot,venue:t,prod:e,seats:n,zStage:C,big:W,ceilingGroup:Z,bowl:Bt}),Zt=Qb(),L=new gn({color:"#ffffff",vertexColors:!0}),b=[],z=new Array(n.length),ht=new Array(n.length),tt=new Map,Rt=ht,Ot="level",_t=Im(t,n),Ct=null;{let E=new Map,O=(ut,At)=>{let yt=ut+(At?"|b":""),Gt=E.get(yt);return Gt||(Gt=new qt(Xb[ut]||"#556"),At&&Gt.multiplyScalar(.45),E.set(yt,Gt)),Gt},mt=Array.from({length:9},()=>[]);for(let ut=0;ut<n.length;ut++){let At=n[ut];mt[At.kind==="floor"?0:1+(Math.floor((Math.atan2(At.x,At.z)+Math.PI)/(Math.PI*2)*8)&7)].push(ut)}for(let ut of mt){let At=ut.length;if(!At)continue;let yt=new fn(Zt,L,At),Gt=yt.instanceMatrix.array,re=new Uint32Array(At);for(let Ie=0;Ie<At;Ie++){let Oe=ut[Ie],an=n[Oe],Fe=Ie*16,Xn=Math.cos(an.yaw),xn=Math.sin(an.yaw);Gt[Fe]=Xn,Gt[Fe+1]=0,Gt[Fe+2]=-xn,Gt[Fe+3]=0,Gt[Fe+4]=0,Gt[Fe+5]=1,Gt[Fe+6]=0,Gt[Fe+7]=0,Gt[Fe+8]=xn,Gt[Fe+9]=0,Gt[Fe+10]=Xn,Gt[Fe+11]=0,Gt[Fe+12]=an.x,Gt[Fe+13]=an.y,Gt[Fe+14]=an.z,Gt[Fe+15]=1;let Le=O(an.kind==="floor"?"1F":an.level,v.has(an.block));yt.setColorAt(Ie,Le),re[Ie]=Oe,z[Oe]={mesh:yt,localIdx:Ie},tt.set(an,Oe),ht[Oe]=Le}yt.instanceMatrix.needsUpdate=!0,yt.instanceColor&&(yt.instanceColor.needsUpdate=!0),yt.computeBoundingBox(),yt.computeBoundingSphere(),yt.frustumCulled=!0,yt.layers.set(4),yt.userData.globalIndices=re,ot.add(yt),b.push(yt)}}let kt=new Mn;kt.visible=!1,ot.add(kt);let Y=!1;function Lt(){if(Y)return;Y=!0;let E=new Map;for(let O=0;O<n.length;O++){let mt=n[O],ut=E.get(mt.block);ut||(ut={n:0,x:0,y:0,z:0,floor:mt.kind==="floor"},E.set(mt.block,ut)),ut.n++,ut.x+=mt.x,mt.y>ut.y&&(ut.y=mt.y),ut.z+=mt.z}E.size&&kt.add(Kb(E,t.names))}let H=e.stage,I=new Mn;ot.add(I);let F=nS();F.repeat.set(Math.max(4,Math.round(H.w/4)),Math.max(2,Math.round(H.d/4)));let V=new In({color:"#1a2030",map:F,roughness:.16,metalness:.62}),pt=new le(new ke(H.w,H.h,H.d),V);pt.position.set(0,H.h/2,C(H.setback+H.d/2)),I.add(pt);let $=G0(),rt=new Ae({uniforms:$,...di,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec2 vUv;
      uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uRaise, uFireK, uWarmHeat, uHouse, uBlackout, uHdr;
      void main() {
        float x = (vUv.x - 0.5) * 2.0, z = vUv.y;
        // \u4E2D\u592E\u7C60\u5B50\u8207\u4E3B\u87A2\u5E55\u7684\u62C9\u9577\u93E1\u9762\u53CD\u5C04\u5E36\uFF0B\u5169\u5074\u526F\u87A2\u5E55\u5149\u5E36\uFF0B\u7D30\u5FAE\u821E\u53F0\u63A5\u7E2B\u7D0B\u7406
        float center = exp(-x * x * 5.2) * smoothstep(0.0, 0.15, z) * (1.0 - smoothstep(0.55, 1.0, z));
        float wings = (exp(-pow((abs(x) - 0.62) * 3.4, 2.0)) * 0.55) * smoothstep(0.05, 0.25, z) * (1.0 - smoothstep(0.65, 1.0, z));
        float micro = 0.82 + 0.18 * sin(vUv.x * 160.0) * sin(vUv.y * 55.0 + uTime * 0.2);
        vec3 col = mix(uStageCol * 1.2, uC2, wings * 0.5);
        col = mix(col, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.55);
        col = mix(col, vec3(1.0, 0.48, 0.16), uFireK * 0.78);
        float a = (center * 0.52 + wings * 0.34) * micro * (0.35 + uHit * 0.25 + uRaise * 0.18 + uWarmHeat * 0.28 + uFireK * 0.45) * (1.0 - uHouse) * (1.0 - uBlackout * 0.9);
        float gain = mix(min(0.6, a), min(1.25, a * 1.15), uHdr);
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`}),xt=new le(new Ne(H.w*.98,H.d*.96),rt);xt.rotation.x=-Math.PI/2,xt.position.set(0,H.h+.016,C(H.setback+H.d/2)),xt.raycast=Ih,I.add(xt);let Et=new Ne(1,1),st={value:new qt("#5fd4ff")};function nt(E,O=1,mt=.65){let ut=new Ae({uniforms:{...$,uMap:{value:E},uRimCol:st,uOp:{value:O},uRim:{value:mt},uStep:{value:[1/(E.image?E.image.width:160),1/(E.image?E.image.height:180)]}},transparent:!0,depthWrite:!1,side:Xe,vertexShader:`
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
        }`}),At=new le(Et,ut);return At.raycast=Ih,At.frustumCulled=!1,At}{let E=new In({color:"#10141f",roughness:.65,metalness:.25}),O=new ke(.95,.36,.55),mt=C(H.setback+H.d-.7),ut=H.w>45?8:6,At=[];for(let Oe=0;Oe<ut;Oe++)At.push(li(((Oe+.5)/ut-.5)*(H.w*.72),H.h+.18,mt,1,1,1,0,.28));Ks(I,O,E,At);let yt=e.cage&&e.cage.baseH?e.cage:null,Gt=C(H.setback+Math.min(H.d-2,yt?yt.at[2]-H.setback+yt.d/2+1.4:H.riser?(H.riser.z||0)+H.riser.d+2.2:H.d*.55)),re=yt?Math.max(yt.w*.76,8.6):Math.min(H.w*.36,14),Ie=[["guitar",-re],["drums",-re*.34],["bass",re*.34],["keys",re]];for(let[Oe,an]of Ie){let Fe=nt(sS(Oe),.9,.55);Fe.scale.set(Oe==="drums"?2.1:1.4,1.95,1),Fe.position.set(an,H.h+.98,Gt),I.add(Fe)}}let bt=Sm({scene:ot,venue:t,seats:n,behind:v,big:W,U:$});$.uFog.value=.011,$.uCen.value=[0,7];let gt=X0($),Ht=new le(new ke(H.w,.12,.05),gt);Ht.position.set(0,H.h-.08,C(H.setback+H.d)+.03),I.add(Ht);let ft={front:C(H.setback+H.d),top:H.h,truss:16,back:G,width:t.floor.w,cage:D(e.cage.at),drum:!!(e.cage.shape==="round"&&e.cage.baseH)},K=j0({renderer:vt,scene:ot,U:$,reduce:c,mobile:h,seats:n,stage:ft}),dt=H.riser;if(dt){let E=H.setback+(dt.z||0),O=new le(new ke(dt.w,dt.h,dt.d),V);O.position.set(0,H.h+dt.h/2,C(E+dt.d/2)),I.add(O);let mt=new le(new Ne(dt.w,dt.h));K.add(mt,"riser",{w:dt.w,h:dt.h,x:0,y:H.h+dt.h/2}),mt.position.set(0,H.h+dt.h/2,C(E+dt.d)+.03),I.add(mt);for(let ut of dt.boxes||[]){let At=E+(ut.z==null?(dt.d-ut.d)/2:ut.z)+ut.d/2,yt=H.h+dt.h,Gt=new le(new ke(ut.w,ut.h,ut.d),V);Gt.position.set(ut.x,yt+ut.h/2,C(At)),I.add(Gt);let re=new le(new Ne(ut.w,ut.h));K.add(re,"box",{w:ut.w,h:ut.h,x:ut.x,y:yt+ut.h/2}),re.position.set(ut.x,yt+ut.h/2,C(At+ut.d/2)+.03),I.add(re)}}for(let[E,O,mt,ut]of H.hang||[]){let At=new le(new ke(mt,ut,1.2),new gn({color:"#07090f"}));At.position.set(E,O+ut/2,C(H.setback+1)),I.add(At)}let q=e.cage,it=D(q.at),Dt=new Mn;Dt.position.copy(it),I.add(Dt);let Yt=new In({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),te=new eo("#5fd4ff",16,95*W,1.35);te.position.set(it.x,it.y+3.2,it.z+5),ot.add(te);let ae=Math.min(34,Math.max(18,R*.42)),Kt={uVidCol:{value:new qt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},ie=new Ae({uniforms:{...$,...Kt},transparent:!0,depthWrite:!1,blending:pn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),ve=new le(new Ne(H.w*1.45,ae),ie);ve.rotation.x=-Math.PI/2,ve.position.set(0,.025,C(H.setback+H.d)+ae/2-1),ot.add(ve);{let E=2*(q.w+q.d),O=q.bars,mt=new ln(q.bar,q.bar,q.h,6),ut=[];if(q.shape==="round")for(let At=0;At<O;At++){let yt=At/O*Math.PI*2;ut.push(li(Math.cos(yt)*q.w/2,q.h/2,Math.sin(yt)*q.d/2))}else for(let At=0;At<O;At++){let yt=At/O*E,Gt,re;yt<q.w?(Gt=-q.w/2+yt,re=-q.d/2):(yt-=q.w)<q.d?(Gt=q.w/2,re=-q.d/2+yt):(yt-=q.d)<q.w?(Gt=q.w/2-yt,re=q.d/2):(yt-=q.w,Gt=-q.w/2,re=q.d/2-yt),ut.push(li(Gt,q.h/2,re))}if(Ks(Dt,mt,Yt,ut),q.shape==="round"){if(q.baseH){let Gt=new Ae({uniforms:{...$},side:Xe,vertexShader:"varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
            }`}),re=new le(new ln(q.w/2,q.w/2,q.baseH,48,1,!0),Gt);re.position.y=-q.baseH/2,Dt.add(re);let Ie=new le(new ln(q.w/2,q.w/2,.08,48),V);Ie.position.y=-.04,Dt.add(Ie)}if(q.ledMesh){let Gt=new Ae({uniforms:{...$},transparent:!0,depthWrite:!1,side:Xe,vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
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
            }`}),re=new le(new ln(q.w/2-.03,q.w/2-.03,q.h,48,1,!0),Gt);re.position.y=q.h/2,re.renderOrder=2,Dt.add(re)}let At=Math.max(2,Math.round(q.h/2.2)+1),yt=q.ledMesh?Array.from({length:At},(Gt,re)=>re===0?.04:re===At-1?q.h:re/(At-1)*q.h):[.04,q.h];for(let Gt of yt){let re=new le(new ln(q.w/2,q.w/2,Gt===q.h||Gt<.1?.12:.04,40,1,!0),Yt);re.position.y=Gt,Dt.add(re)}}else{let At=[];for(let yt of[.04,q.h])for(let[Gt,re,Ie,Oe]of[[q.w,.08,0,-q.d/2],[q.w,.08,0,q.d/2],[.08,q.d,-q.w/2,0],[.08,q.d,q.w/2,0]])At.push(li(Ie,yt,Oe,Gt,.08,re));Ks(Dt,new ke(1,1,1),Yt,At)}if(q.roof==="flat"){let At=new le(q.shape==="round"?new ln(q.w/2,q.w/2,.04,32).toNonIndexed():new Ne(q.w,q.d),new Je({color:"#101522",transparent:!0,opacity:.6,side:Xe}));q.shape!=="round"&&(At.rotation.x=-Math.PI/2),At.position.y=q.h,Dt.add(At)}var be=jb(),we=Jb(),Be=new Li(new Mi({map:be,color:"#5fd4ff",transparent:!0,opacity:.55,blending:pn,depthWrite:!1,toneMapped:!1}));Be.scale.set(2.8,3.2,1),Be.position.set(0,1.25,-.05),Dt.add(Be);var He=nt(we,1,.85);He.scale.set(1.25,2.1,1),He.position.set(0,1.05,0),He.renderOrder=1,Dt.add(He);var Qe=new Ae({uniforms:{...$,uCol:{value:new qt("#7cc8ff")},uI:{value:.22}},...di,vertexShader:`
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
        ${Fa}
        void main() {
          vec3 V = normalize(vV);
          float c = dot(normalize(vAxis), V), ndv = max(dot(normalize(vN), V), 0.0);
          float profile = pow(ndv, 1.5) * 0.6 + pow(ndv, 4.4) * 0.9;
          float fall = (1.0 - smoothstep(0.74, 1.0, vT)) * smoothstep(0.0, 0.06, vT) / (1.0 + vT * vT * 2.2);
          float a = uI * 1.35 * profile * fall * hazePhase(c) * axialFade(c);
          float gain = mix(min(0.8, a), min(1.85, a * 1.15), uHdr);
          gl_FragColor = vec4(beamColor(uCol, ndv, uHdr) * gain, min(1.0, gain));
          #include <colorspace_fragment>
        }`}),An=new le(new ra(q.w*.75,12,24,1,!0),Qe);An.position.set(0,6,0),Dt.add(An)}let Ue=null,A=[],et=tS(),Tt=new qt("#3a404c"),Mt=new qt("#9aa4b8"),St=new qt("#768096"),jt=new ur({matcap:et,color:Tt}),me=new ur({matcap:et,color:Mt}),Qt=new Je({color:"#28324a"}),ce=be,Me=[],Ce=[],Ve=[];for(let E of k){let O=D(E.at),mt=(E.yaw||0)*Math.PI/180,ut=Math.sin(mt),At=Math.cos(mt);Me.push(li(O.x-ut*.25,O.y,O.z-At*.25,E.w+.5,E.h+.5,.42,mt));let yt=new le(new Ne(E.w,E.h),E.feed==="penlight"?new Je({map:Zb(E.w/E.h,l),toneMapped:!1}):void 0);E.feed!=="penlight"&&K.add(yt,E.role||(E.feed==="cam"?"side":E.w/E.h<.3?"strip":"wall"),{w:E.w,h:E.h,x:O.x,y:O.y}),yt.position.copy(O),yt.rotation.y=mt,ot.add(yt),E.feed==="penlight"&&!Ue&&(Ue={sc:E,mesh:yt,pos:O,art:yt.material});let Gt=O.y+E.h/2+.38;Ce.push(li(O.x-ut*.22,Gt,O.z-At*.22,E.w+.6,.32,.52,mt));let re=Math.max(.55,E.w*.34);for(let Ie of[-1,1]){let Oe=O.x+At*(Ie*re)-ut*.24,an=O.z-ut*(Ie*re)-At*.24;if(de.open){let Fe=O.y+E.h/2;if(Fe>.4){let Xn=O.x+At*(Ie*re)-ut*.56,xn=O.z-ut*(Ie*re)-At*.56;Ce.push(li(Xn,Fe/2,xn,.36,Fe,.36,mt))}}else{let Xn=Se(Oe,an)-Gt;Xn>.4&&Ve.push(li(Oe,Gt+Xn/2,an,1,Xn,1))}}if(E.w>=3&&E.h>=2.5){let Ie=new Je({map:ce,color:"#3898e8",transparent:!0,opacity:.06,blending:pn,depthWrite:!1,side:Xe,toneMapped:!1}),Oe=new le(new Ne(E.w*1.48,E.h*1.42),Ie);Oe.position.set(O.x-ut*.52,O.y,O.z-At*.52),Oe.rotation.y=mt,Oe.layers.set(2),ot.add(Oe),A.push({mat:Ie,isMain:E.feed==="penlight"})}}Ks(ot,new ke(1,1,1),jt,Me);let _e=(E,O,mt,ut,At)=>n.some(yt=>yt.kind!=="floor"&&yt.y<At&&yt.x>E-.4&&yt.x<O+.4&&yt.z>mt-.4&&yt.z<ut+.4),Te=C(H.setback+H.d),En=[2.5,5.5,8.5],je=Te-1.2,tn=[-1,1].map(E=>{let O=E*(H.w/2+1.2);return _e(O-.5,O+.5,je-.5,je+.5,H.h+10)?E*(H.w/2-.8):O});for(let E of tn){let O=Math.abs(E)>H.w/2?0:H.h,mt=H.h+9.1;for(let ut of[-.28,.28])Ce.push(li(E,(O+mt)/2,je+ut,.07,mt-O,.07));for(let ut=O+.6;ut<mt;ut+=1.1)Ce.push(li(E,ut,je,.05,.05,.56))}Ks(ot,new ke(1,1,1),me,Ce),Ks(ot,new ln(.04,.04,1,5),Qt,Ve);let vn=new Mn;vn.visible=!1,ot.add(vn);let xe=H.w+4,Wn=eS(xe),Ze=new ur({matcap:et,color:St,alphaMap:Wn,alphaTest:.45,side:Xe}),Fn=Math.max(16,...k.filter(E=>Math.abs(E.at[0])-E.w/2<H.w/2+2).map(E=>E.at[1]+E.h/2+1));ft.truss=Fn;let On=new le(new ke(xe,.65,.65),Ze);On.position.set(0,Fn+.3,C(H.setback+3)),I.add(On);let Zs=new le(new ke(xe,.52,.52),Ze);Zs.position.set(0,Fn+.35,Te-.3),I.add(Zs);let jn=H.w>=50?5:3,$i=Fn+.45,Ye=Te+2.2,Sn=Math.min(8.5,H.w*.16),ri=[],on=[],Rn=[];for(let E=0;E<jn;E++){let O=jn>1?E/(jn-1)*2-1:0,mt=O*(H.w*.38),ut=Math.min(de.open?$i+1.2:Se(mt,Ye)-1.2,$i+Math.abs(O)*.35),At=Ye+(1-Math.abs(O))*1.1,yt=-O*.22;ri.push({x:mt,y:ut,z:At,yaw:yt,w:Sn}),on.push(li(mt,ut+.24,At,Sn,.34,.42,yt));let Gt=new le(new ke(Sn*.94,.1,.06),gt);if(Gt.position.set(mt,ut+.04,At+.22),Gt.rotation.y=yt,Gt.raycast=Ih,I.add(Gt),de.open){let re=Math.max(1.2,At-(Te-.3));on.push(li(mt,ut+.35,(At+Te-.3)/2,.22,.24,re))}else for(let re of[-1,1]){let Ie=mt+Math.cos(yt)*re*(Sn*.36),Oe=At-Math.sin(yt)*re*(Sn*.36),an=Se(Ie,Oe)-(ut+.4);an>.5&&Rn.push(li(Ie,ut+.4+an/2,Oe,1,an,1))}}if(de.open){let E=Fn+.35-H.h;for(let O of[-1,1])on.push(li(O*(H.w/2+.4),H.h+E/2,Te-.3,.38,E,.38)),on.push(li(O*(H.w/2+.4),Fn+.35,(C(H.setback+3)+Te-.3)/2,.32,.34,Math.abs(Te-.3-C(H.setback+3))))}if(Ks(I,new ke(1,1,1),me,on),Ks(I,new ln(.035,.035,1,5),Qt,Rn),H.header){let E=C(H.setback+(H.header.z||1.8)),O=H.header.y||Fn-.2,mt=new le(new ke(H.header.w,.36,.42),me);mt.position.set(0,O+.22,E),I.add(mt);let ut=new le(new ke(H.header.w,.16,.08),gt);ut.position.set(0,O,E+.24),I.add(ut)}let Fi=h?10:14,vr=new le(new Ne(1,1),Y0($,Fi,[H.w-2,H.h*.8]));vr.scale.set(H.w-2,H.h*.8,1),vr.position.set(0,H.h/2,Te+.04),vn.add(vr);let Ka=Ue?Ue.sc.w:20,Lh=Ue?Ue.pos.y+Ue.sc.h/2:12.6,Nm=Ue?Ue.pos.z:C(1);Ue&&($.uCen.value=[Ue.pos.x,Ue.pos.y]);let Um=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]];for(let E of H.panels===!1?[]:[-1,1]){let O=Ka/2+.8;for(let[mt,ut,At]of Um){let yt=E*(O+mt/2),Gt=Nm-.4-At;if(_e(yt-mt/2,yt+mt/2,Gt-.2,Gt+.2,Lh+ut))break;let re=de.open?Lh+ut:Math.min(Lh+ut,Se(yt,Gt)-1),Ie=new le(new Ne(1,1));K.add(Ie,"panel",{w:mt,h:re-H.h,x:yt,y:(H.h+re)/2,group:"panels"}),Ie.scale.set(mt,re-H.h,1),Ie.position.set(yt,(H.h+re)/2,Gt),vn.add(Ie),O+=mt+.4}}K.finalize();let yo=new eo("#5fd4ff",0,145*W,1.4);yo.position.set(0,Math.min(20,Fn+2),Te+Math.min(18,R*.2)),ot.add(yo);let Fm=[[-(H.w/2-1.5),1],[H.w/2-1.5,1],[-(H.w/2-6),1],[H.w/2-6,1],[-(Ka/2+1),0],[Ka/2+1,0]],Dh=Q0($,Fm.map(([E,O])=>({x:E,y:H.h+(!O&&dt&&Math.abs(E)<dt.w/2+.5?dt.h:0),z:O?Te-1:C(H.setback+1),sx:O?2.2:1.8,sy:O?10:8})));Dh.visible=!1,vn.add(Dh);let Nh=h?jn*2:jn*3,Ss=im(vn,$,h?{truss:8,pod:Nh,mh:8,up:8,back:6,boom:4,follow:2}:{truss:14,pod:Nh,mh:14,up:14,back:10,boom:6,follow:2},{scale:1.65,tier:h?1:2,reduce:c}),Om=q.at[2]-q.d/2,Bm=Math.min(1/0,...(dt&&dt.boxes||[]).map(E=>Math.abs(E.x)-E.w/2-.2)),zm=C(Math.min(H.setback+1.2,Om-.35)),oS=Math.min(q.w/2+2.2,Bm,dt?dt.w/2-.4:1/0),Uh=[];if(dt){let E=H.setback+(dt.z||0);Uh.push({x0:-dt.w/2,x1:dt.w/2,z0:C(E),z1:C(E+dt.d),y:H.h+dt.h})}Uh.push({x0:-H.w/2,x1:H.w/2,z0:C(H.setback),z1:Te,y:H.h});let km=new X(it.x,it.y+q.h+1.2,it.z),Za=Math.max(1,Math.round(Nh/jn));Ss.beams.forEach(E=>{let{kind:O,i:mt,n:ut}=E.userData,At=(mt-(ut-1)/2)/Math.max(1,(ut-1)/2);if(O==="truss")E.position.set(At*(H.w/2),Fn,Te-.3);else if(O==="pod"){let yt=Math.min(jn-1,Math.floor(mt/Za)),Gt=Za>1?mt%Za/(Za-1)*2-1:0,re=ri[yt];E.position.set(re.x+Math.cos(re.yaw)*Gt*(re.w*.38),re.y,re.z-Math.sin(re.yaw)*Gt*(re.w*.38))}else if(O==="mh")E.position.set(At*(H.w/2-1.4),H.h+.14,Te+.08);else if(O==="up")E.position.set(At*(H.w/2-.8),.16,Te+.55);else if(O==="back"){let yt=Math.max(1,ut/2),Gt=mt>=yt,re=yt>1?mt%yt/(yt-1):.5,Ie=Math.min(H.w*.42,Math.max(Ka*.46,q.w*.7)),Oe=H.w/2-.6,an=(Gt?1:-1)*(Ie+re*Math.max(1.5,Oe-Ie));E.position.set(an,.16,Te+.95)}else if(O==="boom")E.position.set(tn[mt%2],H.h+En[Math.floor(mt/2)],je);else{let yt=Math.min(G-6,ge-4),Gt=(mt?1:-1)*Math.min(30,ne-8);E.position.set(Gt,Math.min(20,Se(Gt,yt)-2),yt)}}),Ss.placeLenses();let xr=rm({scene:ot,stage:I,U:$,st:H,mainScreen:Ue,cagePos:it,front:Te,trussY:Fn,zBack:G,venue:t,seats:n,fxCfg:d.fx,roofY:de.open?null:Se,mobile:h,reduce:c,silhouetteTex:we,glowTex:be}),is=am({scene:ot,camera:Q,U:$,st:H,front:Te,trussY:Fn,zBack:G,venue:t,towers:[...tn.flatMap(E=>[4,7].map(O=>[E,H.h+O,je+.3])),...ri.map(E=>[E.x,E.y-.05,E.z+.25])],backHaze:{x:it.x,y:it.y,z:zm+.12,w:Math.max(7,q.w*1.45),h:Math.max(5.5,q.h*1.15)},mobile:h,reduce:c,glowTex:be}),$s=W0(vt,{mobile:h}),ci=Dm.default.createLighting({reduce:c}),Gm=new qt("#ffb45e"),$a=new qt,Hm=Math.min(H.w*.3,q.w/2+7),Vm=C(H.setback+Math.min(H.d-2,q.at[2]-H.setback+q.d/2+1.4)),Ja=-99,yr=99,Fh=0,mn=1,Jf=1,mi=!1,Oh=null,Bh=-1,zh=h?1:2,ss=0,Ln=zh,Js=null,_o=!1;function jf(E){let O=H0($,E&&E.length?E:["#02b4f5","#f8fafc"]);gt.uniforms.uMono.value=new Set(O.map(mt=>mt.toLowerCase())).size<2?1:0,Ss.setColors(O)}jf(["#02b4f5","#f8fafc"]);function Wm(E){let O=c?0:E*2,mt=O-Math.floor(O);return{t:E,swing:O,amp:.42,hit:c?0:Math.exp(-mt*3.2),raise:.35,colIdx:Math.floor(O/2),bright:1,clap:0,clapPulse:0,jump:0}}let Xm=new qt("#fff3e2"),Ym=new qt("#7f93d8"),qm=new qt("#a89f92"),Km=new qt("#1d202b"),Zm=new qt(de.open?"#090f1d":"#15161a"),$m=new qt("#020308"),Jm=new qt("#c8b078"),jm=new qt("#f5c86b"),Qm=new qt("#247a58"),tg=new qt("#34e09e"),eg=new qt("#ff6b2b"),Qf=new qt("#101c32"),hi=new qt,td=new qt,ng=new qt,Dn={active:!1,c1:new qt("#02b4f5"),c2:new qt("#5fd4ff"),luma:.6};function ig(E,O,mt){if(!E){Dn.active=!1,Kt.uVidMix.value=0;return}Dn.active=!0,Dn.c1.setRGB(E[0],E[1],E[2]),O?Dn.c2.setRGB(O[0],O[1],O[2]):Dn.c2.copy(Dn.c1),Dn.luma=bn.clamp(mt??.6,0,1),Kt.uVidCol.value.copy(Dn.c1),Kt.uVidMix.value=1,Kt.uVidLuma.value=Dn.luma}function sg(E,O){mn+=(Jf-mn)*Math.min(1,O*(c?60:2.5)),zt.intensity=.18+2.1*mn,zt.color.copy(Ym).lerp(Xm,mn),zt.groundColor.copy(Km).lerp(qm,mn),ye&&ye.lightsMat&&(ye.lightsMat.opacity=.05+.87*mn),pe&&pe.color.setScalar(.1+.9*mn),It&&(It.color.copy(jm).lerp(Jm,mn),It.opacity=.72-.47*mn),Xt&&Xt.color.copy(tg).lerp(Qm,mn),$.uHouse.value=mn,ee.intensity=1.4*mn,ot.background.copy($m).lerp(Zm,mn),ot.fog.color.copy(ot.background);let mt=.32+.68*mn;if(jt.color.copy(Tt).multiplyScalar(mt),me.color.copy(Mt).multiplyScalar(mt),Ze.color.copy(St).multiplyScalar(mt),Ue){let Le=Bh<0?1:Math.min(1,(E-Bh)/900),_n=mi&&!c&&Le<1?Le<.35?Math.floor(Le*26)%2?.85:.12:.35+.65*(Le-.35)/.65:.22+.78*(1-mn),Ai=mi&&Le>=1?Math.max(_n,1-mn*.78):_n;Ue.art.color.setScalar(Ai),K.setLevel(Ai)}if(As>=0&&Xh(O),Vh.visible=!(Cn==="over"&&Ot!=="level"&&!mi),vn.visible=wo.visible=mi||mn<.98,!vn.visible){Ut.color.set("#7cc8ff"),Ut.intensity=.45,te.color.set("#5fd4ff"),te.intensity=14,yo.intensity=0,st.value.set("#5fd4ff"),Yt.emissive.copy(Qf),Yt.emissiveIntensity=.24,Qe.uniforms.uCol.value.set("#7cc8ff"),Qe.uniforms.uI.value=.22,Be.material.color.set("#5fd4ff"),Be.material.opacity=.45,He.position.set(0,1.05,0),He.scale.set(1.25,2.1,1);let Le=.055*(.4+.6*K.level());for(let _n of A)_n.mat.color.set("#3898e8"),_n.mat.opacity=Le;xr.update(O,mi,null,mn),is.update(O,!1,null,{house:mn,mode:Cn,cmp:cn,pr:ct}),Js=null,ss=0,ci.reset(),$.uWarmHeat.value=0,$.uStrobeK.value=0,$.uBlackout.value=0,$.uHdr.value=0,_o&&Cn==="seat"&&sn&&!Bn&&!oi&&(_o=!1,Rs()),Cn!=="ado"&&(He.visible=!0,Be.visible=!0),K.update(E,O,null,!1);return}let ut=E/1e3,At=Oh&&Oh(ut)||Wm(ut);Js=At,V0($,At),K.update(E,O,At,mi),At.fire?(Ja=At.t,yr=.02,ss=Math.max(ss,.95)):Ja>At.t+.5?(Ja=-99,yr=99):yr<3&&(yr+=O),ss=Math.max(0,ss-O*1.9),Fh=At.t,Dh.visible=tm($,yr);let yt=ci.step(At,K.currentSeg(),$.uFireK.value,O);if(xr.update(O,mi,At,mn,yt.laserGain,yt),is.update(O,mi,At,{house:mn,mode:Cn,cmp:cn,pr:ct,light:yt}),Cn!=="ado"){let Le=!xr.isRoam();He.visible=Le,Be.visible=Le}let Gt=$.uFireK.value,re=At.hit||0,Ie=At.raise||0,Oe=Dn.active?.45+Dn.luma*.95:1;hi.copy($.uC1.value),yt.c1?(td.set(yt.c1),hi.copy(td),Dn.active&&hi.lerp(Dn.c1,.25)):Dn.active&&hi.lerp(Dn.c1,.85),hi.lerp(eg,Gt*.78),st.value.copy(hi);let an=1-mn,Fe=yt.blackout?.12:.42+yt.energy,Xn=yt.blinderThermal;$.uStageCol.value.copy(hi),$.uWarmHeat.value=Xn,$.uBeamSweep.value=yt.sweep,$.uStrobeK.value=yt.strobe,$.uBlackout.value=yt.blackout,$.uHdr.value=$s.supported&&Ln>0&&!cn&&an>=.04?1:0,$a.copy(hi).lerp(Gm,Math.min(.82,Xn*1.15)),zt.groundColor.lerp($a,an*(.24+re*.14+Gt*.32)*Math.min(1,Fe)),zt.color.lerp($a,an*(.16+re*.1+Gt*.22+Xn*.2)*Math.min(1.2,Fe)),zt.intensity+=an*((re*.08+Ie*.05+Gt*.14)*Oe*Fe+Xn*.12),Ut.color.copy(hi),Ut.intensity=(.95+re*.95+Ie*.55+Gt*1.4)*Oe*Fe,te.color.copy(hi),te.intensity=(18+re*18+Ie*10+Gt*28)*Oe*Fe,yo.color.copy($a),yo.intensity=an*((11+re*12+Ie*7+Gt*22)*Oe*Fe+Xn*34+yt.strobe*14),Yt.emissive.copy(Qf).lerp(hi,.55+re*.35+Gt*.4),Yt.emissiveIntensity=(.42+re*.45+Ie*.22+Gt*.75)*Oe*Fe,yt.c2||yt.c1?Qe.uniforms.uCol.value.copy(ng.set(yt.c2||yt.c1)):Qe.uniforms.uCol.value.copy(Dn.active?Dn.c2:hi),Qe.uniforms.uI.value=yt.cageCone*(.85+re*.35+Gt*.4)*Oe,Be.material.color.copy(hi),Be.material.opacity=(.12+yt.back*.62+re*.2+Gt*.3)*Math.min(1.25,Oe)*(yt.blackout?.2:1);let xn=K.level();for(let Le of A)Le.mat.color.copy(Le.isMain&&Dn.active?Dn.c1:hi),Le.mat.opacity=((Le.isMain?.24:.28)*xn+re*.14+Ie*.07+Gt*.12)*Oe;if(!c){let Le=Math.sin(At.swing*Math.PI*.5)*(.06+Ie*.05),_n=re*.055+(At.jump||0)*Math.abs(Math.sin(At.swing*Math.PI))*.14;He.position.set(Le,1.05+_n,0),He.scale.set(1.25*(1+re*.025),2.1*(1+re*.03),1),Be.position.set(Le,1.25+_n,-.05)}Ss.update(At,{light:yt,dt:O,floorY:0,decks:Uh,apex:km,roofY:de.open?null:Se,roofBounds:{x:ne,z:ge},follow:(Le,_n,Ai)=>Ai.set((Le.userData.i?1:-1)*Hm+Math.sin(_n.t*.21+Le.userData.ph)*1.2,H.h+.9,Vm+Math.sin(_n.t*.17+Le.userData.ph)*.6)})}let kh=1280,Mo=new Je({color:0,transparent:!1,opacity:0,blending:vs,fog:!1}),bo="art",Qn=null,ws=null,Gh=0,Ts=null,ed=new Pe,nd=new Pe,id=new Pe,rg=new Pe,sd=new X;function og(){Qn||(Qn=document.createElement("div"),Qn.className="venue-css3d",Qn.setAttribute("aria-hidden","true"),Object.assign(Qn.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(Qn,vt.domElement))}function ag(E,O={}){if(!Ue)return;let{sc:mt,mesh:ut}=Ue;if(ws&&(ws.remove(),ws=null),bo=E,E==="video"&&O.el){og();let At=O.el;Gh=Math.round(kh*mt.h/mt.w),Object.assign(At.style,{position:"absolute",left:"0",top:"0",width:kh+"px",height:Gh+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),Qn.appendChild(At),ws=At,ut.material=Mo,Qn.hidden=!1}else Qn&&(Qn.hidden=!0),E==="lyrics"?(Ts||(Ts=$b(mt.w/mt.h)),Ts.draw(O),ut.material=Ts.material):ut.material=Ue.art}function lg(){let{sc:E,mesh:O}=Ue,mt=i.clientWidth,ut=i.clientHeight;O.updateMatrixWorld(),Q.updateMatrixWorld(),sd.setFromMatrixPosition(Q.matrixWorld).applyMatrix4(rg.copy(O.matrixWorld).invert());let At=sd.z>.05;if(O.material=At?Mo:Ue.art,!At||!mt||!ut){ws.style.visibility="hidden";return}ed.set(E.w/kh,0,0,-E.w/2,0,-E.h/Gh,0,E.h/2,0,0,1,0,0,0,0,1),id.set(mt/2,0,0,mt/2,0,-ut/2,0,ut/2,0,0,1,0,0,0,0,1),nd.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse).multiply(O.matrixWorld).multiply(ed).premultiply(id);let yt=nd.elements;yt[2]=0,yt[6]=0,yt[10]=1,yt[14]=0,ws.style.transform="matrix3d("+yt.map(Gt=>+Gt.toPrecision(9)).join(",")+")",ws.style.visibility="visible"}function cg(E){bo==="lyrics"&&Ts&&Ts.draw(E)}let Oi=[];for(let E=0;E<n.length;E++)v.has(n[E].block)||Oi.push(E);let Hh=h?6e3:3e4,rd=h?14:22,od=rd*rd,hg=h?16:36,So=Math.min(Hh,Oi.length),Bi=Gf({aBase:3,aSeed:4,aMeta:2},So),_r=Gf({aSeed:4},So);_r.setAttribute("aBase",Bi.attributes.aBase),_r.setAttribute("aMeta",Bi.attributes.aMeta);let Vh=new le(Bi,cm($,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),wo=new le(_r,hm($,{billboard:!0,near:[.45,.95]}));Vh.frustumCulled=wo.frustumCulled=!1,wo.renderOrder=2,wo.visible=!1,ot.add(Vh,wo);let Mr=E=>{let O=Math.imul(E^2654435769,2246822507);return O^=O>>>13,O=Math.imul(O,3266489909),O^=O>>>16,(O>>>0)/4294967296};Oi.sort((E,O)=>Mr(E*7+5)-Mr(O*7+5));let Wh=0,As=-1,ad=!1,To=null,ug=7e3;function Xh(E=0){let O=Wh;if(As>=0&&!c&&!mi){As+=Math.max(0,E)*1e3;let mt=Math.min(1,As/ug);O=Math.round(Wh*(1-Math.pow(1-mt,2))),mt>=1&&(As=-1)}else As=-1;Bi.instanceCount=_r.instanceCount=O}function fg(E,O){let mt=$.uSkipA.value,ut=$.uSkipB.value;E?(mt[0]=E.x,mt[1]=E.y,mt[2]=E.z):mt[0]=mt[1]=mt[2]=1e9,O?(ut[0]=O.x,ut[1]=O.y,ut[2]=O.z):ut[0]=ut[1]=ut[2]=1e9}function ja(E,O){fg(E,O);let mt=Oi.length>Hh;if(ad){if(!mt||!E&&!To)return;if(E&&To){let xn=E.x-To[0],Le=E.z-To[1];if(xn*xn+Le*Le<hg)return}}ad=!0,To=E?[E.x,E.z]:null;let ut=Bi.attributes.aBase.array,At=Bi.attributes.aSeed.array,yt=Bi.attributes.aMeta.array,Gt=_r.attributes.aSeed.array,Ie=Math.max(.05,(Hh-(h?600:2800))/Math.max(1,Oi.length)),Oe=E?E.x:0,an=E?E.z:0,Fe=0,Xn=(xn,Le)=>{let _n=r?r[xn]:1.65,Ai=_n/1.65,Ps=Mr(xn*3+1),tu=Mr(xn*3+2),Td=Le.row+Le.num,Ad=Fe*2,eu=Fe*3,Is=Fe*4;ut[eu]=Le.x,ut[eu+1]=Le.y,ut[eu+2]=Le.z,yt[Ad]=Le.yaw,yt[Ad+1]=_n,At[Is]=Ps,At[Is+1]=Td,At[Is+2]=tu,At[Is+3]=Ai,Gt[Is]=Ps,Gt[Is+1]=Td,Gt[Is+2]=tu,Gt[Is+3]=.7+tu*.2,Fe++};if(mt&&E){for(let xn=0;xn<Oi.length&&Fe<So;xn++){let Le=Oi[xn],_n=n[Le],Ai=_n.x-Oe,Ps=_n.z-an;Ai*Ai+Ps*Ps<od&&Xn(Le,_n)}for(let xn=0;xn<Oi.length&&Fe<So;xn++){let Le=Oi[xn],_n=n[Le],Ai=_n.x-Oe,Ps=_n.z-an;Ai*Ai+Ps*Ps<od||Mr(Le)<Ie&&Xn(Le,_n)}}else for(let xn=0;xn<Oi.length&&Fe<So;xn++){let Le=Oi[xn],_n=n[Le];mt&&Mr(Le)>=Ie||Xn(Le,_n)}Wh=Fe,Xh(0),Bi.attributes.aBase.needsUpdate=!0,Bi.attributes.aSeed.needsUpdate=!0,Bi.attributes.aMeta.needsUpdate=!0,_r.attributes.aSeed.needsUpdate=!0}m&&(As=0);let zi=new Mn,ld=new le(new ln(.25,.25,30,12,1,!0),new Je({color:"#f59e0b",transparent:!0,opacity:.35,blending:pn,depthWrite:!1,toneMapped:!1}));ld.position.y=15,zi.add(ld);let cd=new le(new ln(.9,.9,.06,24),new Je({color:"#f59e0b",toneMapped:!1}));cd.position.y=.05,zi.add(cd),zi.visible=!1,ot.add(zi);let cn=null,Ji=new zn(50,1,.2,500*W),js=zi.clone(!0);js.traverse(E=>{E.material&&(E.material=E.material.clone(),E.material.color.set("#5fd4ff"))}),js.traverse(E=>E.layers.set(1)),Q.layers.enable(1),Q.layers.enable(2),Ji.layers.enable(2),Q.layers.enable(4),Ji.layers.enable(4),ot.add(js);let Ao=()=>i.clientHeight>i.clientWidth*1.05,ti=new yh(Q,vt.domElement);ti.target.copy(J),ti.enableDamping=!0,ti.dampingFactor=.08,ti.minDistance=12,ti.maxDistance=170*W,ti.maxPolarAngle=Math.PI/2-.04,ti.update();let Cn="over",sn=null,Qs=-1,br=1.55,tr=0,Es=0,gi=qs,Qa=0,Bn=null,rs=new X(...s.cage),Yh=it.clone().add(new X(0,1.5,0)),hd=80,qh=()=>Cn==="ado"?Yh.clone():new X(sn.x,sn.y+br,sn.z),Cs=()=>Cn==="seat"||Cn==="ado",er=()=>Cn==="ado"?hd:qs,tl=()=>Cs()?+(er()/gi).toFixed(2):1,os=null,dg=()=>{let E=(cn&&!Ao()?i.clientWidth/2:i.clientWidth)*os.mm;return bn.clamp(bn.radToDeg(2*Math.atan(E/2/os.dist)),3,er())},Kh=()=>{os&&(os=null,el=null)},el=null;function Ti(){os&&Cs()&&(gi=dg());let E=Q.aspect||1,O=Cs()?gi:62;Q.near=Cn==="over"?1.5:.2,Q.fov=Math.min(80,bn.radToDeg(2*Math.atan(Math.tan(bn.degToRad(O)/2)/E))),Q.updateProjectionMatrix();let mt=tl();M&&mt!==el&&(el=mt,M(mt,!!os))}function pg(){return new X(Math.sin(tr)*Math.cos(Es),Math.sin(Es),Math.cos(tr)*Math.cos(Es))}function nl(E){let O=E.clone().sub(Q.position);tr=Math.atan2(O.x,O.z),Es=Math.atan2(O.y,Math.hypot(O.x,O.z))}let mg=E=>Math.atan2(Math.sin(E),Math.cos(E));function il(){let E=mg(tr-Qa),O=bn.degToRad(150);tr=Qa+bn.clamp(E,-O,O),Es=bn.clamp(Es,-bn.degToRad(60),bn.degToRad(60))}function Rs(E=0,O=0,mt=0){let ut=qh();E&&(ut.y+=E),Q.position.copy(ut);let At=tr+O,yt=Es+mt;Q.lookAt(ut.x+Math.sin(At)*Math.cos(yt),ut.y+Math.sin(yt),ut.z+Math.cos(At)*Math.cos(yt))}function Zh(E,O,mt){let ut=Q.position.clone(),At=Q.position.clone().add(Q.getWorldDirection(new X).multiplyScalar(20));if(c){Q.position.copy(E),Q.lookAt(O),mt();return}let yt=ut.clone().lerp(E,.5),Gt=new X(yt.x*.5,Math.max(ut.y,E.y)+Math.min(30,ut.distanceTo(E)*.35),yt.z*.5);Bn={t0:performance.now(),dur:1200,fromPos:ut,toPos:E,fromLook:At,toLook:O,ctrl:Gt,done:mt}}function gg(E){let O=Math.min(1,(E-Bn.t0)/Bn.dur),mt=O<.5?4*O*O*O:1-Math.pow(-2*O+2,3)/2,ut=Bn.fromPos.clone().lerp(Bn.ctrl,mt),At=Bn.ctrl.clone().lerp(Bn.toPos,mt);if(Q.position.copy(ut.lerp(At,mt)),Q.lookAt(Bn.fromLook.clone().lerp(Bn.toLook,mt)),O>=1){let yt=Bn.done;Bn=null,yt()}}function sl(E){He.visible=E,Be.visible=E,An.visible=E}function vg(E={}){oi=null,Cn="ado",Eo(!1),ti.enabled=!1,kt.visible=!1,Z&&(Z.visible=!0),bt&&bt.mesh&&(bt.mesh.visible=!0),zi.visible=!!sn,sl(!1),Qa=0,gi=hd;let O=sn?new X(sn.x,sn.y+1,sn.z):new X(0,6,G),mt=()=>{Q.position.copy(Yh),nl(O),il(),Rs(),Ti()};E.fly?Zh(Yh,O,mt):mt()}let oi=null;function xg(E,O,mt){let ut=E.map(Gt=>new X(Gt.at[0],Gt.at[1]+O,Gt.at[2])),At=[0];for(let Gt=1;Gt<ut.length;Gt++)At.push(At[Gt-1]+ut[Gt].distanceTo(ut[Gt-1]));let yt=At[At.length-1];Cn="walk",Eo(!1),Bn=null,ti.enabled=!1,kt.visible=!1,Z&&(Z.visible=!0),bt&&bt.mesh&&(bt.mesh.visible=!0),zi.visible=!0,sl(!0),gi=qs,Ti(),oi={P:ut,cum:At,L:yt,t0:performance.now(),speed:Math.max(3,yt/14),done:mt,look:null},fd(oi.t0)}function ud(E){let{P:O,cum:mt}=oi,ut=1;for(;ut<O.length-1&&mt[ut]<E;)ut++;let At=mt[ut]>mt[ut-1]?(E-mt[ut-1])/(mt[ut]-mt[ut-1]):1;return O[ut-1].clone().lerp(O[ut],bn.clamp(At,0,1))}function fd(E){let O=oi,mt;if(c){let re=Math.min(O.P.length-1,Math.floor((E-O.t0)/1200));mt=O.cum[re]}else mt=Math.min(O.L,(E-O.t0)/1e3*O.speed);let ut=ud(mt),At=ud(Math.min(O.L,mt+5)).setY(ut.y),yt=bn.clamp(1-(O.L-mt)/6,0,1),Gt=At.distanceTo(ut)<.3?rs.clone():At.lerp(rs,yt*yt);O.look=O.look?O.look.lerp(Gt,c?1:.12):Gt,Q.position.copy(ut),Q.lookAt(O.look),mt>=O.L&&(!c||E-O.t0>=1200*O.P.length)&&dd()}function dd(){let E=oi&&oi.done;oi=null,rl({fly:!1}),E&&E()}function rl(E={}){oi=null,sl(!0),Cn="seat",Eo(!1),ti.enabled=!1,kt.visible=!1,Z&&(Z.visible=!0),bt&&bt.mesh&&(bt.mesh.visible=!0),zi.visible=!1,Qa=sn.yaw;let O=qh(),mt=()=>{Q.position.copy(O),nl(rs),il(),Rs(),Ti()};gi=qs,E.fly?Zh(O,rs,mt):mt()}function yg(E={}){oi=null,sl(!0),Cn="over",Eo(!0),Lt(),kt.visible=!0,Z&&(Z.visible=!1),bt&&bt.mesh&&(bt.mesh.visible=!1),zi.visible=!!sn,Ti();let O=at.clone(),mt=J.clone();if(sn){let At=new X(sn.x,sn.y,sn.z),yt=new X(sn.x-rs.x,0,sn.z-rs.z).normalize();O=At.clone().add(yt.multiplyScalar(22)).add(new X(0,24,0)),mt=At.clone().lerp(rs,.45)}let ut=()=>{Q.position.copy(O),ti.target.copy(mt),ti.enabled=!0,ti.update()};E.fly?(ti.enabled=!1,Zh(O,mt,ut)):ut()}let pd=new qt("#ffffff");function md(E){if(Qs>=0&&z[Qs]){let O=z[Qs];O.mesh.setColorAt(O.localIdx,Rt[Qs]||ht[Qs]),O.mesh.instanceColor.needsUpdate=!0}if(Qs=E,E>=0&&z[E]){let O=z[E];O.mesh.setColorAt(O.localIdx,Ot==="level"?Lm:pd),O.mesh.instanceColor.needsUpdate=!0}}function Eo(E){Ot==="level"&&gd(E||!_t?ht:Ct=Ct||_g())}function _g(){let E=new Map;return n.map((O,mt)=>{let ut=_t(O);if(!ut)return ht[mt];let At=v.has(O.block),yt=At?ut+"|b":ut;return E.has(yt)||E.set(yt,new qt(ut).multiplyScalar(At?.45:1)),E.get(yt)})}function gd(E){if(E!==Rt){Rt=E;for(let O=0;O<n.length;O++){let{mesh:mt,localIdx:ut}=z[O];mt.setColorAt(ut,O===Qs?Ot==="level"?Lm:pd:E[O])}for(let O of b)O.instanceColor.needsUpdate=!0}}function Mg(E,O){Ot=O?E||"custom":"level",O?gd(O.map((mt,ut)=>mt?new qt(mt):ht[ut])):Eo(Cn==="over")}let ui=vt.domElement,ki=new Map,Gi=null,ol=0,vd=qs,Co=!1;ui.addEventListener("pointerdown",E=>{if(oi){dd();return}if(ki.set(E.pointerId,{x:E.clientX,y:E.clientY}),ki.size===1&&!Co)Gi={x:E.clientX,y:E.clientY,t:performance.now(),moved:!1};else if(ki.size>=2){Co=!0,Gi&&(Gi.moved=!0);let[O,mt]=[...ki.values()];ol=Math.hypot(O.x-mt.x,O.y-mt.y),vd=gi}Cs()&&ui.setPointerCapture(E.pointerId)}),ui.addEventListener("pointermove",E=>{let O=ki.get(E.pointerId);if(!O)return;let mt=E.clientX-O.x,ut=E.clientY-O.y;if(O.x=E.clientX,O.y=E.clientY,Gi&&Math.hypot(E.clientX-Gi.x,E.clientY-Gi.y)>6&&(Gi.moved=!0),!Cs()||Bn)return;if(ki.size===2){Co=!0;let[yt,Gt]=[...ki.values()],re=Math.hypot(yt.x-Gt.x,yt.y-Gt.y);ol>0&&re>0&&(Kh(),gi=bn.clamp(vd*ol/re,Ph,er()),Ti());return}let At=bn.degToRad(Q.fov)/(cn&&Ao()?ui.clientHeight/2:ui.clientHeight);tr+=mt*At,Es+=ut*At,il(),Rs()});let xd=E=>{ki.delete(E.pointerId),ki.size<2&&(ol=0),!Co&&ki.size===0&&Gi&&!Gi.moved&&performance.now()-Gi.t<500&&E.type==="pointerup"&&bg(E),ki.size||(Gi=null,Co=!1)};ui.addEventListener("pointerup",xd),ui.addEventListener("pointercancel",xd),ui.addEventListener("wheel",E=>{Cs()&&(E.preventDefault(),Kh(),gi=bn.clamp(gi*Math.exp(E.deltaY*.0015),Ph,er()),Ti())},{passive:!1});let $h=new _a,yd=new Jt;$h.layers.enable(4);function bg(E){let O=ui.getBoundingClientRect(),mt=(E.clientX-O.left)/O.width,ut=(E.clientY-O.top)/O.height;if(cn)if(Ao()){if(ut>.5)return;ut*=2}else{if(mt>.5)return;mt*=2}yd.set(mt*2-1,-ut*2+1),$h.setFromCamera(yd,Q);let At=$h.intersectObjects(b,!1)[0],yt=At&&At.instanceId!=null?At.object.userData.globalIndices[At.instanceId]:-1;yt>=0&&w&&w(n[yt])}function Sg(){let E=i.clientWidth,O=i.clientHeight;return Ao()?{a:[0,O/2,E,O/2],b:[0,0,E,O/2]}:{a:[0,0,E/2,O],b:[E/2,0,E/2,O]}}function wg(){let{a:E,b:O}=Sg();vt.setScissorTest(!0),Q.aspect=E[2]/E[3],Ti(),vt.setViewport(...E),vt.setScissor(...E),vt.render(ot,Q),Ji.aspect=O[2]/O[3],Ji.fov=Math.min(80,bn.radToDeg(2*Math.atan(Math.tan(bn.degToRad(qs)/2)/Ji.aspect))),Ji.updateProjectionMatrix(),vt.setViewport(...O),vt.setScissor(...O),vt.render(ot,Ji),vt.setScissorTest(!1),vt.setViewport(0,0,i.clientWidth,i.clientHeight)}function al(){cn&&(Ji.position.set(cn.seat.x,cn.seat.y+br,cn.seat.z),Ji.lookAt(rs))}function nr(){let E=i.clientWidth,O=i.clientHeight;!E||!O||(vt.setSize(E,O,!1),Q.aspect=E/O,Ti())}let _d=new ResizeObserver(nr);_d.observe(i),nr();let Jh=!1,ll=!1,cl=!1,hl=!0,Hi=0,jh=0,Qh=0,ul=0,fl=90,Ro=performance.now(),Md=new IntersectionObserver(E=>{hl=E[0].isIntersecting,hl&&!Hi&&Po()});Md.observe(i);function Po(){if(Hi=0,!Jh||ll||cl||!hl||document.hidden)return;let E=performance.now(),O=E-Ro;if(Ro=E,sg(E,Math.min(.1,Math.max(0,O)/1e3)),Bn)gg(E);else if(oi)fd(E);else if(Cn==="over")ti.update();else if(Cn==="seat"&&sn&&mi&&!c&&Js){let mt=E/1e3,ut=Js.hit||0,At=Js.raise||0,yt=Math.sin(mt*1.15)*.0022+Math.sin(mt*2.7)*9e-4,Gt=Math.sin(mt*1.75)*.014+ut*.012+(Js.jump||0)*Math.abs(Math.sin(Js.swing*Math.PI))*.045,re=ss>.01?ss*ss:0,Ie=yt+(re?Math.sin(mt*48)*.009*re:0),Oe=Math.cos(mt*.92)*.0016+ut*.0018*(.5+At*.5)+(re?Math.cos(mt*54)*.008*re:0);Rs(Gt,Ie,Oe),_o=!0}else _o&&Cn==="seat"&&sn&&!Bn&&!oi&&(_o=!1,Rs());if(K.render(Q,i.clientHeight*ct,Math.min(100,Math.max(0,O)),E),cn){let mt=bo==="video"&&Ue;mt&&(Ue.mesh.material=Ue.art),Qn&&(Qn.style.visibility="hidden"),$.uHdr.value=0,wg(),mt&&(Ue.mesh.material=Mo)}else{Qn&&(Qn.style.visibility=""),ws&&lg();let mt=1-mn,ut=$s.supported&&Ln>0&&mt>=.04;$.uHdr.value=ut?1:0,ut?$s.render(ot,Q,{tier:Ln,showK:mt,energy:ci.state.energy,thermal:ci.state.blinderThermal,strobe:ci.state.strobe}):vt.render(ot,Q)}if(fl>0)fl--;else if(O>0&&O<=250&&(Qh+=Math.min(100,O),++jh===60)){let mt=Qh/jh;mt>28?(ul=0,ct>1.25?(ct=Math.max(1,ct-.25),vt.setPixelRatio(ct),nr()):mt>34&&Ln>1?(Ln=1,is.setTier(Ln),Ss.setTier(Ln)):mt>48&&Ln>0&&(Ln=0,is.setTier(Ln),Ss.setTier(Ln))):mt<24&&(Ln<zh||ct<lt)?++ul>=2&&(ul=0,Ln<zh?(Ln++,is.setTier(Ln),Ss.setTier(Ln)):ct<lt&&(ct=Math.min(lt,ct+.25),vt.setPixelRatio(ct),nr())):ul=0,jh=0,Qh=0}Hi=requestAnimationFrame(Po)}let bd=()=>{!document.hidden&&!cl&&!Hi&&(Ro=performance.now(),Po())};document.addEventListener("visibilitychange",bd);let Sd=E=>{E.preventDefault(),cl=!0,Hi&&(cancelAnimationFrame(Hi),Hi=0),S&&S(E)},wd=E=>{cl=!1,Ro=performance.now(),nr(),T&&T(E),Jh&&!ll&&hl&&!document.hidden&&!Hi&&Po()};if(ui.addEventListener("webglcontextlost",Sd,!1),ui.addEventListener("webglcontextrestored",wd,!1),g&&(cn={seat:g},js.visible=!0,js.position.set(g.x,g.y,g.z)),f){sn=f,br=y,$.uStand.value=x?1:0;let E=tt.has(f)?tt.get(f):n.indexOf(f);md(E),ja(f,cn&&cn.seat),K.setSeat(f),zi.position.set(f.x,f.y,f.z),cn&&al(),rl({fly:!1})}else br=y,$.uStand.value=x?1:0,ja(null,cn&&cn.seat),cn&&al(),Lt(),kt.visible=!0,Z&&(Z.visible=!1),bt&&bt.mesh&&(bt.mesh.visible=!1);function Tg(){return vt.getContext().isContextLost()||vt.info.programs.every(E=>E.isReady())}vt.compile(ot,Q);let Ag=performance.now();return{ready:new Promise((E,O)=>{(function mt(){if(ll){E(!1);return}if(!Tg()&&performance.now()-Ag<15e3){setTimeout(mt,10);return}try{Jh=!0,Ro=performance.now(),Hi||Po(),E(!0)}catch(ut){O(ut)}})()}),setSeat(E,O,mt={}){sn=E,br=O,$.uStand.value=mt.stand??O>1.3?1:0,md(tt.has(E)?tt.get(E):n.indexOf(E)),ja(E,cn&&cn.seat),K.setSeat(E),zi.position.set(E.x,E.y,E.z),rl({fly:!!mt.fly})},setEye(E,O=E>1.3){if(br=E,al(),$.uStand.value=O?1:0,Cn==="seat"&&sn&&!Bn){let mt=pg();Q.position.copy(qh()),nl(Q.position.clone().add(mt)),Rs()}},setMode(E,O={}){E==="seat"&&sn?rl(O):E==="over"?yg(O):E==="ado"&&vg(O)},getState(){return{mode:Cn,flying:!!Bn||!!oi,crowd:Bi.instanceCount,compare:cn&&`${cn.seat.block}-${cn.seat.row}-${cn.seat.num}`,split:cn?Ao()?"v":"h":null,cam2:cn?Ji.position.toArray().map(E=>+E.toFixed(2)):null,seat:sn&&`${sn.block}-${sn.row}-${sn.num}`,camera:Q.position.toArray().map(E=>+E.toFixed(2)),fov:+Q.fov.toFixed(1),pixelRatio:ct,show:mi,house:+mn.toFixed(2),fire:$.uFireK.value>0,screen:bo,heat:Ot,venueFx:xr.state(),immersion:is.state(),lighting:{cue:ci.state.cue,preset:ci.state.preset,thermal:+ci.state.blinderThermal.toFixed(2),laser:+ci.state.laserGain.toFixed(2),energy:+ci.state.energy.toFixed(2),blackout:ci.state.blackout,bloom:$s.supported&&Ln>0&&1-mn>=.04,...Ss.state()},draw:vt.info.render.calls,perf:{tier:Ln,pixelRatio:ct},videoColor:Dn.active,led:K.state(),sides:K.state().side.map(()=>+K.level().toFixed(2)),dir:Q.getWorldDirection(new X).toArray().map(E=>+E.toFixed(2))}},setShow(E,O){E&&!mi&&(Bh=performance.now(),As=-1,Xh(0),fl=Math.max(fl,45)),mi=!!E,Jf=E?0:1,O!==void 0&&(Oh=O)},setCompare(E){cn=E?{seat:E}:null,js.visible=!!E,E&&(js.position.set(E.x,E.y,E.z),al()),ja(sn,E),E||nr()},snapshot(E=1200){let O=bo==="video"&&Ue;O&&(Ue.mesh.material=Ue.art),cn&&(Q.aspect=i.clientWidth/i.clientHeight,Ti());let mt=1-mn;$s.supported&&Ln>0&&mt>=.04?($.uHdr.value=1,$s.render(ot,Q,{tier:Ln,showK:mt,energy:ci.state.energy,thermal:ci.state.blinderThermal,strobe:ci.state.strobe})):($.uHdr.value=0,vt.render(ot,Q));let ut=vt.domElement,At=Math.min(1,E/ut.width),yt=document.createElement("canvas");yt.width=Math.round(ut.width*At),yt.height=Math.round(ut.height*At);let Gt=yt.getContext("2d");return Gt.fillStyle="#020308",Gt.fillRect(0,0,yt.width,yt.height),Gt.drawImage(ut,0,0,yt.width,yt.height),O&&(Ue.mesh.material=Mo),yt},zoom(E){return Kh(),Cs()?(gi=bn.clamp(er()/Math.max(1,E),Ph,er()),Ti(),tl()):1},zoomMax:()=>+(qs/Ph).toFixed(2),lifeSize(E){return os=E&&E.mm>0&&E.dist>0?{mm:E.mm,dist:E.dist}:null,!os&&Cs()&&(gi=er()),el=null,Ti(),tl()},isLife:()=>!!os,getZoom:tl,walk(E,O,mt){sn&&E&&E.length>1&&xg(E,O,mt)},look(E){Cn!=="seat"||!sn||Bn||(nl(E==="screen"&&s.screen?new X(...s.screen):rs),il(),gi=qs,Rs(),Ti())},setPen:jf,setVideoColor:ig,setHeat:Mg,setRoam:E=>xr.setRoam(E),setLedChart:E=>K.setChartMode(E),setScreen:ag,setScreenText:cg,setSideText:E=>K.setLine(E),setSideSong:E=>K.setSong(E),setSideInfo:E=>K.setInfo(E),fire(){Ja=Fh>0?Fh:performance.now()/1e3,yr=.02,ss=1,xr.triggerWater(),is.launchConfetti()},pump:()=>is.pump(),confetti:()=>is.launchConfetti(),resize:nr,dispose(){ll=!0,cancelAnimationFrame(Hi),Hi=0,document.removeEventListener("visibilitychange",bd),ui.removeEventListener("webglcontextlost",Sd),ui.removeEventListener("webglcontextrestored",wd),_d.disconnect(),Md.disconnect(),ti.dispose(),K.dispose(),$s.dispose();let E=new Set,O=new Set,mt=new Set,ut=yt=>{yt&&yt instanceof Kn&&!mt.has(yt)&&(mt.add(yt),yt.dispose())},At=yt=>{if(!(!yt||O.has(yt))){O.add(yt);for(let Gt of["map","alphaMap","matcap","emissiveMap","normalMap","roughnessMap","metalnessMap","aoMap","envMap"])ut(yt[Gt]);if(yt.uniforms)for(let Gt of Object.values(yt.uniforms))Gt&&Gt.value&&ut(Gt.value);yt.dispose()}};ot.traverse(yt=>{yt.geometry&&!E.has(yt.geometry)&&(E.add(yt.geometry),yt.geometry.dispose()),Array.isArray(yt.material)?yt.material.forEach(At):At(yt.material)}),At(Mo),Ue&&At(Ue.art),Ts&&At(Ts.material),ut(et),ut(Wn),ut(F),ut(be),ut(we),vt.dispose(),ui.remove(),Qn&&Qn.remove()}}}function Zi(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Kb(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),o=Math.ceil(n/r),[a,l]=Zi(r*s,o*s),c=s/2,h=s*(56/128),m=s*(104/128),u=new Float32Array(n*3),p=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let M=0;M<n;M++){let[S,T]=e[M],d=M%r,v=Math.floor(M/r),_=d*s+c,N=v*s+c,C=t&&t[S]||S;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(_,N,h,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let P=Math.round(s*(C.length>1?50:64)/128);l.font=`700 ${P}px system-ui, sans-serif`;let U=l.measureText(C).width;U>m&&(P=Math.floor(P*m/U),l.font=`700 ${P}px system-ui, sans-serif`),l.fillText(C,_,N+s*(4/128)),u[M*3]=T.x/T.n,u[M*3+1]=T.y+(T.floor?3:5),u[M*3+2]=T.z/T.n,p[M*3]=d,p[M*3+1]=v,p[M*3+2]=T.floor?2.6:4}let f=new dn(a),y=new Ne(1,1),x=new Di;x.index=y.index,x.setAttribute("position",y.getAttribute("position")),x.setAttribute("uv",y.getAttribute("uv")),x.setAttribute("aPos",new Ke(u,3)),x.setAttribute("aCell",new Ke(p,3)),x.instanceCount=n;let g=new Ae({uniforms:{uMap:{value:f},uGrid:{value:[r,o]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),w=new le(x,g);return w.frustumCulled=!1,w.renderOrder=10,w}function Zb(i,t=null){let n=Math.round(1024/i),[s,r]=Zi(1024,n),o=r.createLinearGradient(0,0,0,n);o.addColorStop(0,"#04060c"),o.addColorStop(1,"#0b1830"),r.fillStyle=o,r.fillRect(0,0,1024,n);let a=32,l=Wb.map(f=>{let[y,x]=Zi(a,a),g=x.createRadialGradient(a/2,a/2,0,a/2,a/2,a/2);return g.addColorStop(0,f),g.addColorStop(1,"transparent"),x.fillStyle=g,x.fillRect(0,0,a,a),y}),c=7,h=()=>(c=c*16807%2147483647)/2147483647;r.globalCompositeOperation="lighter";for(let f=0;f<200;f++){let y=h()*1024,x=n*(.45+h()*.6),g=4+h()*h()*26,w=l[Math.floor(h()*l.length)];r.globalAlpha=.35+h()*.5,r.drawImage(w,y-g,x-g,g*2,g*2)}r.globalAlpha=1;let m=r.createLinearGradient(0,n*.3,0,n*.5);m.addColorStop(0,"transparent"),m.addColorStop(.5,t?"rgba(244,114,182,.55)":"rgba(2,180,245,.55)"),m.addColorStop(1,"transparent"),r.fillStyle=m,r.fillRect(0,n*.3,1024,n*.2),r.globalCompositeOperation="source-over",r.fillStyle="#f8fafc",r.textAlign="center",r.textBaseline="middle",r.font=`800 ${Math.round(n*.14)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36);let u='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.06)}px ${u}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.48),r.font=`500 ${Math.round(n*.036)}px ${u}`,r.fillStyle="rgba(248,250,252,.72)",r.fillText(t.sub,1024/2,n*.56),r.strokeStyle="rgba(251,207,232,.55)",r.lineWidth=Math.max(3,n*.008);let f=n*.06,y=n*.12;for(let[x,g,w,M]of[[f,f,1,1],[1024-f,f,-1,1],[f,n-f,1,-1],[1024-f,n-f,-1,-1]])r.beginPath(),r.moveTo(x,g+M*y),r.lineTo(x,g),r.lineTo(x+w*y,g),r.stroke()}else r.font=`600 ${Math.round(n*.05)}px system-ui, sans-serif`,r.fillStyle="rgba(248,250,252,.8)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.47);let p=new dn(s);return p.colorSpace=$e,p.anisotropy=4,p}function $b(i){let e=Math.round(1024/i),[n,s]=Zi(1024,e),r=new dn(n);r.colorSpace=$e,r.anisotropy=4;let o=new Je({map:r,toneMapped:!1,fog:!1});function a({line:l="",cue:c="",pen:h=[]}={}){let m=h&&h.length?h:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),m.slice(0,4).forEach((p,f,y)=>{let x=1024*(f+.5)/y.length,g=s.createRadialGradient(x,e*1.05,0,x,e*1.05,e*.9);g.addColorStop(0,p),g.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=g,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=m[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let u=Math.round(e*.11);for(s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;u>24&&s.measureText(l).width>1024*.9;)u-=4,s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:o,draw:a}}function Jb(){let[i,t]=Zi(256,432);rS(t,128,20,400,"#020308");let e=new dn(i);return e.colorSpace=$e,e}function jb(){let[i,t]=Zi(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new dn(i);return n.colorSpace=$e,n}function Qb(){let i=[],t=[],e=(o,a,l,c,h,m)=>{i.push(...o,...a,...l,...o,...l,...c);for(let u of[h,h,m,h,m,m])t.push(u,u,u)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new un;return r.setAttribute("position",new We(i,3)),r.setAttribute("color",new We(t,3)),r.computeVertexNormals(),r}function tS(){let[t,e]=Zi(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let o=0;o<128;o+=2){let a=Math.sin(o*12.9898)*43758.5453;e.fillStyle=a-Math.floor(a)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,o,128,1)}let r=new dn(t);return r.colorSpace=$e,r}function eS(i){let[t,e]=Zi(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new dn(t);return n.wrapS=Ri,n.wrapT=Ri,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function nS(){let[i,t]=Zi(256,256);t.fillStyle="#b2bdd4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle=n/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",t.fillRect(0,n,256,32);t.strokeStyle="rgba(6,8,16,.45)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new dn(i);return e.wrapS=e.wrapT=Ri,e.colorSpace=$e,e.anisotropy=4,e}function iS(){let[i,t]=Zi(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new dn(i);return e.wrapS=e.wrapT=Ri,e.colorSpace=$e,e}function sS(i){let[t,e]=Zi(160,180),n=e.createRadialGradient(80,110,8,80,110,74);if(n.addColorStop(0,"rgba(110,180,255,.28)"),n.addColorStop(1,"rgba(110,180,255,0)"),e.fillStyle=n,e.fillRect(0,0,160,180),e.fillStyle="#060912",e.strokeStyle="#060912",e.lineCap="round",i==="drums")e.beginPath(),e.arc(80,140,26,0,Math.PI*2),e.fill(),e.fillRect(42,118,22,44),e.fillRect(96,118,22,44),e.lineWidth=5,e.beginPath(),e.moveTo(32,92),e.lineTo(54,96),e.moveTo(106,94),e.lineTo(128,90),e.stroke(),e.beginPath(),e.arc(80,78,11,0,Math.PI*2),e.fill(),e.fillRect(66,92,28,30);else if(i==="keys")e.beginPath(),e.arc(80,56,11,0,Math.PI*2),e.fill(),e.fillRect(66,70,28,52),e.fillRect(36,106,88,12),e.lineWidth=6,e.beginPath(),e.moveTo(46,118),e.lineTo(66,168),e.moveTo(114,118),e.lineTo(94,168),e.stroke();else{e.beginPath(),e.arc(80,48,11,0,Math.PI*2),e.fill(),e.fillRect(67,62,26,54),e.lineWidth=9,e.beginPath(),e.moveTo(73,116),e.lineTo(66,168),e.moveTo(87,116),e.lineTo(96,168),e.stroke(),e.lineWidth=6;let r=i==="guitar"?1:-1;e.beginPath(),e.moveTo(80-r*18,98),e.lineTo(80+r*34,72),e.stroke()}let s=new dn(t);return s.colorSpace=$e,s}function rS(i,t,e,n,s){let r=n/100;i.fillStyle=s,i.beginPath(),i.ellipse(t,e+9*r,6.5*r,8*r,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(t-7*r,e+8*r),i.quadraticCurveTo(t-10*r,e+26*r,t-8*r,e+30*r),i.lineTo(t+8*r,e+30*r),i.quadraticCurveTo(t+10*r,e+26*r,t+7*r,e+8*r),i.fill(),i.beginPath(),i.moveTo(t-12*r,e+22*r),i.lineTo(t+12*r,e+22*r),i.lineTo(t+9*r,e+52*r),i.lineTo(t+19*r,e+98*r),i.lineTo(t-19*r,e+98*r),i.lineTo(t-9*r,e+52*r),i.closePath(),i.fill(),i.lineWidth=5*r,i.lineCap="round",i.strokeStyle=s,i.beginPath(),i.moveTo(t-11*r,e+24*r),i.lineTo(t-15*r,e+42*r),i.lineTo(t-13*r,e+58*r),i.stroke(),i.beginPath(),i.moveTo(t+11*r,e+24*r),i.lineTo(t+15*r,e+34*r),i.lineTo(t+7*r,e+15*r),i.stroke(),i.lineWidth=3*r,i.beginPath(),i.moveTo(t+7*r,e+15*r),i.lineTo(t+4*r,e+11*r),i.stroke()}export{_3 as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
