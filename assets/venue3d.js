var Bg=Object.create;var Nd=Object.defineProperty;var zg=Object.getOwnPropertyDescriptor;var kg=Object.getOwnPropertyNames;var Hg=Object.getPrototypeOf,Gg=Object.prototype.hasOwnProperty;var Ud=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Vg=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of kg(t))!Gg.call(i,s)&&s!==e&&Nd(i,s,{get:()=>t[s],enumerable:!(n=zg(t,s))||n.enumerable});return i};var Fd=(i,t,e)=>(e=i!=null?Bg(Hg(i)):{},Vg(t||!i||!i.__esModule?Nd(e,"default",{value:i,enumerable:!0}):e,i));var Y0=Ud((X0,Au)=>{(function(i,t){typeof Au=="object"&&Au.exports?Au.exports=t():i.ADO_LIGHTING=t()})(typeof globalThis<"u"?globalThis:X0,function(){"use strict";var i=["truss","mh","up","back","boom","follow","cageCone"],t={standby:{lv:[0,0,0,.1,0,0,.22],preset:"standby",spread:.9,gobo:0,spin:0,speed:.15,color:"primary",laser:0,blind:0,phaser:0,prism:0,bar:0},idle:{lv:[.34,.42,.2,.6,.2,.15,.42],preset:"xcross",spread:.85,gobo:.3,spin:.2,speed:.5,color:"whiteAccent",laser:.5,blind:0,phaser:.35,prism:.25,bar:2},intro:{lv:[.42,.56,.32,.86,.24,.12,.54],preset:"apex",spread:.66,gobo:.28,spin:.22,speed:.44,color:"whiteAccent",laser:.36,blind:0,phaser:.48,prism:.15,bar:2},calm:{lv:[.3,0,0,.55,.04,0,.44],preset:"wave",spread:1.3,gobo:.5,spin:.1,speed:.28,color:"primary",laser:0,blind:0,phaser:0,prism:0,bar:0},lyric:{lv:[.54,.22,.08,.78,.18,.14,.52],preset:"curtain",spread:.88,gobo:.24,spin:.2,speed:.42,color:"whiteAccent",laser:0,blind:0,phaser:.34,prism:0,bar:1},build:{lv:[.56,.54,.24,.88,.24,.1,.58],preset:"apex",spread:.58,gobo:.22,spin:.45,speed:.64,color:"primary",laser:.18,blind:0,phaser:.76,prism:.22,bar:2},chart:{lv:[.66,.82,.62,.74,.56,.22,.5],preset:"chase",spread:.62,gobo:.2,spin:.65,speed:.84,color:"splitLR",laser:.68,blind:0,phaser:.86,prism:.36,bar:1},gap:{lv:[.42,.8,.42,.72,.58,.24,.46],preset:"xcross",spread:.58,gobo:.35,spin:.72,speed:.74,color:"dual",laser:.78,blind:0,phaser:.65,prism:.78,bar:2},sing:{lv:[.82,.78,.56,.88,.58,.42,.6],preset:"fanout",spread:1,gobo:.32,spin:.4,speed:.58,color:"whiteAccent",laser:.55,blind:.52,phaser:.56,prism:.38,bar:2},climax:{lv:[1,1,.9,1,.95,.6,.75],preset:"ballyhoo",spread:.85,gobo:.35,spin:1.2,speed:1.25,color:"dual",laser:1,blind:.72,phaser:.88,prism:.86,bar:3},outro:{lv:[.42,.12,.05,.6,.1,.2,.42],preset:"wave",spread:1.35,gobo:.4,spin:.12,speed:.3,color:"whiteAccent",laser:0,blind:.4,phaser:.2,prism:.15,bar:0},balladLift:{lv:[.55,.1,0,.9,.1,.1,.62],preset:"wave",spread:1.35,gobo:.5,spin:.12,speed:.35,color:"whiteAccent",laser:0,blind:0,phaser:0,prism:0,bar:0}},e=[{lv:[.58,.72,.42,.88,.48,.25,.56],preset:"xcross",spread:.72,gobo:.36,spin:.45,speed:.62,color:"dual",laser:.72,blind:0,phaser:.65,prism:.35,bar:2},{lv:[.78,.72,.52,.92,.52,.4,.62],preset:"fanout",spread:1,gobo:.32,spin:.35,speed:.55,color:"whiteAccent",laser:.52,blind:.52,phaser:.45,prism:.2,bar:2},{lv:[.46,.38,.68,.95,.34,.2,.6],preset:"razor",spread:.44,gobo:.2,spin:.28,speed:.52,color:"primary",laser:.4,blind:0,phaser:.78,prism:.15,bar:1,sparse:.55},{lv:[.64,.82,.48,.84,.62,.32,.54],preset:"lattice",spread:.56,gobo:.32,spin:.78,speed:.76,color:"splitLR",laser:.86,blind:.24,phaser:.82,prism:.82,bar:3}],n={anobando:[{t0:0,cue:"intro",lv:[.68,.56,.48,.94,.22,.12,.58],preset:"apex",spread:.48,gobo:.12,spin:.2,speed:.45,color:"whiteAccent",c1:"#ff1624",c2:"#f0f7ff",laser:.45,laserCol:"#eef6ff",blind:.18,phaser:.5,prism:0,bar:2},{t0:9.5,cue:"blackout",lv:[0,0,0,.08,0,0,.12],preset:"standby",spread:.4,gobo:0,spin:0,speed:.1,color:"primary",c1:"#c8101c",c2:"#f0f7ff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:13.8,cue:"lyric",lv:[.22,.62,.46,.72,.14,.16,.42],preset:"razor",spread:.36,gobo:.08,spin:.18,speed:.58,color:"dual",c1:"#ff1624",c2:"#cbe8ff",laser:0,blind:0,sparse:.78,phaser:.72,prism:0,bar:1},{t0:35.2,cue:"build",lv:[.5,.58,.76,.92,.26,.14,.62],preset:"apex",spread:.46,gobo:.15,spin:.45,speed:.72,color:"dual",c1:"#ff1810",c2:"#ff8c2e",laser:0,blind:.28,phaser:.85,prism:.2,bar:2},{t0:41.5,cue:"blackout",lv:[0,0,0,.06,0,0,.08],preset:"standby",spread:.38,gobo:0,spin:0,speed:.1,color:"primary",c1:"#ff1420",c2:"#f0f7ff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:43.2,cue:"climax",lv:[.84,.92,.74,.98,.82,.32,.66],preset:"lattice",spread:.42,gobo:.18,spin:.65,speed:.92,color:"whiteAccent",c1:"#ff1224",c2:"#f2f8ff",laser:.96,laserCol:"#dceeff",blind:.36,flash:1,strobe:"bar",phaser:.82,prism:.45,bar:2},{t0:57.5,cue:"climax",lv:[.92,.96,.82,1,.88,.36,.72],preset:"lattice",spread:.46,gobo:.22,spin:.85,speed:1.05,color:"dual",c1:"#ff1428",c2:"#ff3ca6",laser:1,laserCol:"#e8f2ff",blind:.56,flash:1,strobe:"bar",phaser:.88,prism:.72,bar:3},{t0:64.8,cue:"gap",lv:[.68,.82,.64,.96,.58,.26,.64],preset:"xcross",spread:.56,gobo:.24,spin:.6,speed:.82,color:"dual",c1:"#ff2414",c2:"#ffbe6b",laser:.62,laserCol:"#ff3b2e",blind:.52,phaser:.65,prism:.55,bar:2},{t0:74.6,cue:"lyric",lv:[.46,.58,.38,.78,.28,.24,.48],preset:"razor",spread:.42,gobo:.14,spin:.28,speed:.62,color:"splitLR",c1:"#ff1428",c2:"#7ec8ff",laser:.18,laserCol:"#b8e2ff",blind:0,sparse:.62,phaser:.64,prism:0,bar:1},{t0:89.5,cue:"build",lv:[.62,.72,.58,.92,.42,.2,.6],preset:"apex",spread:.44,gobo:.15,spin:.5,speed:.78,color:"whiteAccent",c1:"#ff1630",c2:"#ffffff",laser:.35,laserCol:"#ffffff",blind:.32,phaser:.86,prism:.25,bar:2},{t0:94.1,cue:"climax",lv:[.88,.94,.78,.98,.8,.32,.68],preset:"lattice",spread:.44,gobo:.2,spin:.72,speed:.95,color:"whiteAccent",c1:"#1ee848",c2:"#ecfff2",laser:1,laserCol:"#2eff5c",blind:.24,flash:1,strobe:"bar",phaser:.84,prism:.62,bar:2},{t0:113.5,cue:"sing",lv:[.76,.8,.58,.92,.54,.3,.62],preset:"fanout",spread:.62,gobo:.25,spin:.42,speed:.68,color:"whiteAccent",c1:"#f59d2a",c2:"#fff0c8",laser:.58,laserCol:"#ffcf66",blind:.48,phaser:.45,prism:.35,bar:2},{t0:118.5,cue:"gap",lv:[.64,.72,.52,.86,.46,.28,.58],preset:"xcross",spread:.52,gobo:.22,spin:.48,speed:.62,color:"whiteAccent",c1:"#18d4e8",c2:"#cff8ff",laser:.52,laserCol:"#48f0ff",blind:.14,phaser:.52,prism:.4,bar:1},{t0:124.2,cue:"gap",lv:[.26,.64,.42,.7,.32,.72,.45],preset:"razor",spread:.38,gobo:.12,spin:.55,speed:.66,color:"dual",c1:"#d81228",c2:"#ff48a0",laser:.28,laserCol:"#ff5cb0",blind:0,sparse:.55,phaser:.68,prism:.92,bar:1,solo:-1},{t0:130.5,cue:"chart",lv:[.72,.86,.66,.94,.64,.66,.62],preset:"fanout",spread:.5,gobo:.2,spin:.82,speed:.88,color:"whiteAccent",c1:"#ff2e84",c2:"#fff2f8",laser:.68,laserCol:"#ff74b8",blind:.34,flash:1,phaser:.76,prism:.88,bar:2,solo:-1},{t0:136.5,cue:"calm",lv:[.46,.34,.22,.96,.16,.2,.66],preset:"curtain",spread:.66,gobo:.18,spin:.12,speed:.3,color:"whiteAccent",c1:"#7d9fe0",c2:"#eef4ff",laser:0,blind:0,flash:1,phaser:0,prism:0,bar:0},{t0:150.5,cue:"build",lv:[.14,.2,.16,.82,.06,.12,.52],preset:"apex",spread:.42,gobo:.08,spin:.1,speed:.22,color:"whiteAccent",c1:"#a8c0f0",c2:"#ffffff",laser:0,blind:0,phaser:.25,prism:0,bar:4},{t0:154.8,cue:"chart",lv:[.48,.68,.52,.94,.38,.22,.58],preset:"razor",spread:.4,gobo:.1,spin:.45,speed:.72,color:"whiteAccent",c1:"#c8dcff",c2:"#ffffff",laser:.32,laserCol:"#e6f2ff",blind:.2,flash:1,strobe:"beat",sparse:.45,phaser:.8,prism:.25,bar:3},{t0:160.2,cue:"build",lv:[.76,.84,.74,.96,.62,.28,.66],preset:"apex",spread:.46,gobo:.18,spin:.65,speed:.9,color:"whiteAccent",c1:"#ff1424",c2:"#ffffff",laser:.58,laserCol:"#ffd8e0",blind:.48,flash:1,phaser:.9,prism:.5,bar:2},{t0:164.7,cue:"climax",lv:[.96,1,.88,1,.94,.44,.76],preset:"lattice",spread:.44,gobo:.22,spin:.95,speed:1.15,color:"dual",c1:"#ff1224",c2:"#ff3098",laser:1,laserCol:"#dceeff",blind:.68,flash:1,strobe:"bar",phaser:.92,prism:.85,bar:2},{t0:178,cue:"climax",lv:[1,1,.96,1,1,.55,.84],preset:"ballyhoo",spread:.54,gobo:.28,spin:1.25,speed:1.32,color:"whiteAccent",c1:"#ff1c68",c2:"#ffffff",laser:1,laserCol:"#f2f8ff",blind:.92,flash:1,strobe:"half",phaser:1,prism:.95,bar:3},{t0:185.5,cue:"blackout",lv:[.1,.14,.12,.22,.08,0,.2],preset:"standby",spread:.4,gobo:0,spin:.1,speed:.2,color:"primary",c1:"#d0101c",c2:"#ff7040",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:187.2,cue:"outro",lv:[.84,.9,.82,.98,.74,.34,.68],preset:"xcross",spread:.48,gobo:.2,spin:.75,speed:.96,color:"dual",c1:"#ff1418",c2:"#ff8c38",laser:.72,laserCol:"#ff3828",blind:.62,flash:1,strobe:"bar",phaser:.78,prism:.45,bar:2},{t0:206.2,cue:"blackout",lv:[0,0,0,0,0,0,0],preset:"standby",spread:.4,gobo:0,spin:0,speed:0,color:"primary",c1:"#ff1418",c2:"#ffffff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:0}]};function s(d,m){for(var y=d[0],v=1;v<d.length&&m>=d[v].t0;v++)y=d[v];return y}var r=[{preset:"curtain",spread:.88,phaser:.26,sparse:0},{preset:"razor",spread:.52,phaser:.56,sparse:.5},{preset:"wave",spread:1.02,phaser:.32,sparse:0},{preset:"apex",spread:.68,phaser:.44,sparse:0}],a=.06,o=.55,l=.34,c=function(d,m,y){return d<m?m:d>y?y:d},u=function(d,m){return d<=0?1:1-Math.exp(-m/d)};function p(d,m){var y=m&&m.type||"idle";if(y==="standby")return"standby";if(d&&d.ballad)return y==="sing"||y==="climax"||d.climax?"balladLift":"calm";if(d&&d.climax)return"climax";if(y==="lyric"||y==="calm"||y==="gap"||y==="intro"){var v=m.next&&d?m.next.t0-d.t:1/0,g=d&&d.beatP?8*d.beatP:3;if(y!=="calm"&&v>0&&v<=g&&(m.next.type==="sing"||m.next.type==="climax"))return"build";if(y==="lyric"&&d&&d.cue==="listen")return"calm"}return t[y]?y:"idle"}function h(d){var m=!!(d&&d.reduce),y={cue:"standby",preset:"standby",colorMode:"primary",truss:0,mh:0,up:0,back:0,boom:0,follow:0,cageCone:0,pod:0,beamSpread:1,goboDepth:0,goboSpin:0,spinPhase:0,sweep:0,chase:0,sparse:0,phaser:0,prism:0,barMode:0,solo:0,blinderThermal:0,strobe:0,laserGain:0,blackout:0,energy:0,c1:null,c2:null,laserCol:null},v=i.map(function(){return 0}),g=0,w=0,S=null,M=-99,T=null,f=null,x=0,_=0,L=null,C=null;function D(){for(var B=0;B<v.length;B++)v[B]=0,y[i[B]]=0;y.cue="standby",y.preset="standby",y.colorMode="primary",y.pod=y.blinderThermal=y.strobe=y.laserGain=y.blackout=y.energy=y.chase=y.sparse=0,y.phaser=y.prism=y.barMode=y.solo=0,y.c1=y.c2=y.laserCol=null,S=null,M=-99,T=null,f=null,x=0,_=0,L=null,C=null}function H(B,R,z,V,K){B=B||{},R=R||{type:"idle"},z=z||0,V=c(V||0,0,.1);var vt=B.t||0,et=B.playing===!1,U=R.type!=="standby"&&B.songId&&n[B.songId]?n[B.songId]:null,P=U?s(U,vt):null,yt=P?P.cue:p(B,R),bt=!P&&yt==="idle"&&typeof R.key=="number"?(R.key%e.length+e.length)%e.length:-1,$=P||(bt>=0?e[bt]:t[yt]);T!=null&&(vt<T-.05||vt>T+1.5)&&(vt<T-.05&&(M=-99,L=null),S=null,C=null),T=vt;var lt=P?B.songId+"@"+P.t0:R.key!=null?R.key:R.type+"@"+(R.t0||0);lt!==f&&(f!=null&&!B.ballad&&(P&&P.flash?_=.42:!P&&R.tr==="flash"&&(_=.9)),f=lt,x=0),x+=V,_=Math.max(0,_-V);var ft=!P&&!B.ballad&&yt!=="standby"&&!!(K&&K.active),Gt=ft&&!et,Y=0,Vt=0;if(Gt&&K.luma!=null&&Number.isFinite(+K.luma)){var se=c(+K.luma,0,1);se<.024&&!B.climax&&yt!=="climax"&&(Y=1),C!=null&&se-C>.24&&!m&&vt-M>=l&&(Vt=1,_=Math.max(_,.36)),C=se}else C=null;if(P)y.blackout=!et&&P.blackout?1:0;else{var zt=R.next&&R.next.tr==="flash"?R.next.t0-vt:-1;zt>0&&B.toClimax>0&&(zt=Math.min(zt,B.toClimax));var le=!et&&!B.ballad&&!B.climax&&zt>0&&zt<=c(B.beatP||.35,.25,.6);y.blackout=le||Y?1:0}for(var Jt=0,Ot=yt==="climax"||_>0||P&&P.flash||Vt>0,Wt=0;Wt<i.length;Wt++){var ce=$.lv[Wt];v[Wt]+=(ce-v[Wt])*u(ce>v[Wt]?Ot?.05:.22:P?.26:.45,V),Math.abs(v[Wt]-ce)<.002&&(v[Wt]=ce),y[i[Wt]]=y.blackout?0:v[Wt],Jt+=y[i[Wt]]}y.energy=Jt/i.length,y.pod=y.blackout?0:c(y.truss*.55+y.mh*.6,0,1);var fe=!P&&yt==="lyric"&&typeof R.key=="number"?r[(R.key%r.length+r.length)%r.length]:null;y.cue=yt,y.colorMode=$.color,y.preset=fe?fe.preset:$.preset,P&&P.c1?(y.c1=P.c1,y.c2=P.c2||null,y.laserCol=P.laserCol||null):ft&&K.vivid&&K.luma!=null&&Number.isFinite(+K.luma)&&+K.luma>.24&&K.c1?(y.c1=K.c1,y.c2=K.c2||null,y.laserCol=$.laser>.2?K.c2||K.c1:null):y.c1=y.c2=y.laserCol=null,y.sparse=fe?fe.sparse:$.sparse?$.sparse:0,y.phaser=m||et||y.blackout?0:fe?fe.phaser:$.phaser||0;var te=m||y.blackout?0:$.prism||0;y.prism+=(te-y.prism)*u(.28,V),te===0&&y.prism<.01&&(y.prism=0),y.solo=P&&P.solo?P.solo:yt==="gap"&&!B.ballad?-1:0,y.barMode=y.blackout?P&&P.bar===0?0:4:$.bar!=null?$.bar:0,y.beamSpread+=((fe?fe.spread:$.spread)-y.beamSpread)*u(P?.18:.35,V),y.goboDepth+=($.gobo-y.goboDepth)*u(.4,V),y.goboSpin=m?0:$.spin,m||(w+=V*$.speed*(et?.4:1),g+=V*$.spin),y.sweep=w,y.spinPhase=g,y.chase=!m&&!et&&(y.preset==="chase"||y.preset==="ballyhoo"||y.preset==="razor")?1:0;var re=!B.ballad&&yt!=="calm"&&yt!=="standby"&&yt!=="blackout",kt=0;re&&(kt=$.blind,!P&&yt==="sing"?kt=c(.5+(B.hit||0)*.13,.45,.65):!P&&yt==="climax"?kt=x<1.2||B.down&&!m?1:$.blind:!P&&yt==="outro"&&(kt=$.blind*Math.exp(-x/5)),et&&(kt*=.4),kt=Math.max(kt,_>0?P||Vt?.72:1:0,c(z*1.2,0,1)),y.blackout&&(kt=0)),y.blinderThermal+=(kt-y.blinderThermal)*u(kt>y.blinderThermal?a:o,V),kt===0&&y.blinderThermal<.004&&(y.blinderThermal=0),y.strobe*=Math.exp(-V/.055),y.strobe<.02&&(y.strobe=0);var de=B.beatP>0,Kt=null;!m&&!et&&!y.blackout&&re&&((Vt||P&&P.flash&&lt!==L)&&vt-M>=l&&(y.strobe=1,M=vt),de&&(P&&P.strobe?P.strobe==="half"?Kt=Math.floor(B.swing*2):P.strobe==="beat"?Kt=Math.floor(B.swing):P.strobe==="bar"&&(Kt=Math.floor(B.swing/4)):P||(yt==="climax"?Kt=Math.floor(B.swing*2):yt==="chart"&&(Kt=B.cue==="jump"?Math.floor(B.swing):Math.floor(B.swing/4))))),L=lt,Kt!==null&&S!==null&&Kt!==S&&vt-M>=l&&(y.strobe=1,M=vt),S=Kt,(m||!re||y.blackout)&&(y.strobe=0);var Me=!re||y.blackout?0:$.laser;return y.laserGain+=(Me-y.laserGain)*u(Me>y.laserGain?.12:.25,V),Me===0&&(y.laserGain<.01||y.blackout)&&(y.laserGain=0),y}return{step:H,reset:D,state:y}}return{GROUPS:i,CUES:t,SONG_SCRIPTS:n,FLASH_GAP:l,cueName:p,createLighting:h}})});var tm=Ud((Q0,Eu)=>{(function(i,t){typeof Eu=="object"&&Eu.exports?Eu.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:Q0,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},a=function(T){return{m:"vj",vj:T}},o={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:a(4),box:e},intro:{wall:a(1),strip:e,panel:a(4),riser:a(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:a(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:a(4),panel:a(1),riser:r,box:e},chart:{wall:s,strip:a(4),panel:a(2),riser:s,box:a(3)},climax:{wall:n,strip:a(3),panel:a(3),riser:a(3),box:a(3)},gap:{wall:a(0),strip:a(4),panel:a(2),riser:a(4),box:e},outro:{wall:n,strip:e,panel:a(1),riser:a(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(T,f){return(T%f+f)%f},u=function(T){var f=Math.imul((T|0)^2654435769,2246822507);return f^=f>>>13,f=Math.imul(f,3266489909),(f^f>>>16)>>>0};function p(T){if(!T)return"";if(T.listen)return"listen";var f=T.acts&&T.acts.length?T.acts[0]:"";return f==="clap"&&T.call&&String(T.call).indexOf("\u53CD\u62CD")>=0?"offbeat":f}function h(T,f,x){var _=T.lines[f],L=T.lines[f+1];return _.dur!=null?_.t+_.dur:L?Math.min(L.t,_.t+10):Math.min(x,_.t+6)}function d(T){return T.beat?{P:60/T.beat[0],b0:+T.beat[1]||0,bars:!!T.beat[2]}:null}function m(T){return function(f){if(!T)return f;var x=Math.round((f-T.b0)/T.P),_=T.b0+x*T.P;if(T.bars){var L=Math.round((f-T.b0)/(4*T.P))*4,C=T.b0+L*T.P;Math.abs(C-f)<=.75*T.P&&(_=C)}return Math.max(0,_)}}function y(T,f){var x=d(T),_=[];return f=f||1e9,T.lines.forEach(function(L,C){var D=p(L);if(i[D]){var H=h(T,C,f),B=_.length;if(x&&(D==="clap"||D==="offbeat"||D==="jump"||D==="wave"))for(var R=Math.ceil((L.t-x.b0)/x.P-.3),z=Math.floor((H-.05-x.b0)/x.P),V=R;V<=z&&_.length-B<64;V++)D==="offbeat"&&c(V,2)!==1||D==="wave"&&c(V,2)!==0||_.push({t:x.b0+V*x.P,kind:D,len:0,label:"",line:C,first:_.length===B});_.length===B&&_.push({t:L.t,kind:D,len:Math.max(0,Math.min(H-L.t,6)),label:D==="call"?String(L.call||""):"",line:C,first:!0})}}),_.sort(function(L,C){return L.t-C.t})}function v(T,f){f=f||{};var x=T.lines||[],_=x.length,L=d(T),C=m(L),D=_?h(T,_-1,1/0):0,H=f.dur>0?f.dur:_?D+6:60,B=function(wt){return L?wt*L.P:wt*.5},R=L?Math.min(3,Math.max(1.5,B(4))):2,z=L?Math.max(3,B(8)):3.5,V=L?Math.max(6,B(16)):8,K=[];x.forEach(function(wt,Xt){var jt=p(wt),N=h(T,Xt,H);i[jt]?K.push({t0:Math.max(0,wt.t-R),t1:N+.3,type:"chart",pri:3,line:Xt}):K.push({t0:wt.t,t1:N,type:jt==="sing"?"sing":jt==="listen"||T.ballad?"calm":"lyric",pri:jt==="sing"?2:1,line:Xt})}),T.climax!=null&&T.climax<H&&K.push({t0:T.climax,t1:Math.min(H,T.climax+Math.max(4,B(8))),type:"climax",pri:4,line:-1});var vt=[0,H];K.forEach(function(wt){vt.push(Math.min(H,Math.max(0,wt.t0)),Math.min(H,Math.max(0,wt.t1)))}),vt.sort(function(wt,Xt){return wt-Xt});for(var et=_?x[0].t:H,U=[],P=0;P<vt.length-1;P++){var yt=vt[P],bt=vt[P+1];if(!(bt-yt<.001)){var $=(yt+bt)/2,lt=null;K.forEach(function(wt){$>=wt.t0&&$<wt.t1&&(!lt||wt.pri>lt.pri||wt.pri===lt.pri&&wt.t0>lt.t0)&&(lt=wt)});var ft=lt?lt.type:$<et?"intro":$>=D?"outro":"gap";U.push({t0:yt,t1:bt,type:ft,line:lt?lt.line:-1,starts:lt&&lt.type!=="chart"&&lt.type!=="climax"&&Math.abs(yt-x[lt.line].t)<.001?[yt]:[]})}}var Gt=Math.max(2.5,B(4)),Y=[];U.forEach(function(wt){var Xt=Y[Y.length-1];if(Xt&&Xt.type===wt.type){Xt.t1=wt.t1,Xt.starts=Xt.starts.concat(wt.starts);return}Y.push({t0:wt.t0,t1:wt.t1,type:wt.type,line:wt.line,starts:wt.starts.slice()})});var Vt=function(wt){return wt.type==="chart"||wt.type==="climax"};for(P=1;P<Y.length-1;P++)!Vt(Y[P])&&Y[P-1].type==="chart"&&Y[P+1].type==="chart"&&Y[P].t1-Y[P].t0<Gt&&(Y[P-1].t1=Y[P+1].t1,Y.splice(P,2),P--);var se=function(wt){return wt&&(wt.type==="lyric"||wt.type==="calm"||wt.type==="sing")};for(P=0;P<Y.length;P++){var zt=Y[P];zt.type!=="gap"||zt.t1-zt.t0>=z||(se(Y[P-1])?(Y[P-1].t1=zt.t1,Y.splice(P,1),P--):se(Y[P+1])&&(Y[P+1].t0=zt.t0,Y.splice(P,1),P--))}for(P=1;P<Y.length;P++)Y[P].type===Y[P-1].type&&Y[P].type!=="climax"&&(Y[P-1].t1=Y[P].t1,Y[P-1].starts=Y[P-1].starts.concat(Y[P].starts),Y.splice(P,1),P--);for(var le=0,Jt=!0;Jt&&le<200;le++){for(Jt=!1,P=0;P<Y.length;P++){var Ot=Y[P];if(!(Vt(Ot)||Ot.t1-Ot.t0>=z||Y.length===1)){var Wt=Y[P-1],ce=Y[P+1];Wt&&!Vt(Wt)?(Wt.t1=Ot.t1,Wt.starts=Wt.starts.concat(Ot.starts)):ce&&!Vt(ce)?(ce.t0=Ot.t0,ce.starts=Ot.starts.concat(ce.starts)):Wt?Wt.t1=Ot.t1:ce.t0=Ot.t0,Y.splice(P,1),Jt=!0;break}}for(P=1;P<Y.length;P++)Y[P].type===Y[P-1].type&&Y[P].type!=="climax"&&(Y[P-1].t1=Y[P].t1,Y[P-1].starts=Y[P-1].starts.concat(Y[P].starts),Y.splice(P,1),P--,Jt=!0)}for(P=1;P<Y.length;P++){var fe=C(Y[P].t0);fe>Y[P-1].t0+.2&&fe<Y[P].t1-.2?(Y[P-1].t1=fe,Y[P].t0=fe):Y[P].t0=Y[P-1].t1}var te=[];Y.forEach(function(wt){if(Vt(wt)||wt.t1-wt.t0<=V){te.push(re(wt,wt.t0,wt.t1,0));return}for(var Xt=wt.starts.map(C).filter(function(at){return at>wt.t0+z-.001&&at<wt.t1-z+.001}),jt=wt.t0,N=0;wt.t1-jt>V;){var b=Xt.filter(function(at){return at>=jt+z-.001&&at<=jt+V+.001}),k=b.length?b[b.length-1]:C(jt+V);if(k<=jt+.5||wt.t1-k<z*.75)break;te.push(re(wt,jt,k,N++)),jt=k}te.push(re(wt,jt,wt.t1,N))});function re(wt,Xt,jt,N){return{t0:Xt,t1:jt,type:wt.type,line:wt.line,part:N}}var kt=0,de="",Kt=["pan","push","low"],Me=[t.tunnel,t.lasers,t.eq,t.kaleido];te.forEach(function(wt,Xt){var jt,N,b="",k=(kt>>1)%2,at;if(wt.type==="chart")jt=N={m:"chart"};else if(wt.type==="climax"){var dt=K.some(function(xt){return xt.type==="chart"&&xt.t0<wt.t1&&xt.t1>wt.t0});jt={m:"crowd"},N=dt?{m:"chart"}:{m:"vj",vj:t.burst},b="crane"}else if(wt.type==="sing")at={m:"crowd"},b=wt.part%2?"pan":"crane",jt=k?at:{m:"lyric"},N=k?{m:"lyric"}:at,kt++;else if(wt.type==="lyric"||wt.type==="calm")at=kt%2?{m:"vj",vj:wt.type==="calm"?t.kaleido:Me[(kt>>1)%4]}:{m:"crowd"},jt=k?at:{m:"lyric"},N=k?{m:"lyric"}:at,kt++;else if(wt.type==="outro")jt={m:"crowd"},N={m:"vj",vj:t.eq},b="crane",wt.part%2&&(jt={m:"vj",vj:t.kaleido},N={m:"crowd"},b="pan");else{var It=wt.type==="intro"?wt.part%2?t.tunnel:t.kaleido:wt.part%2?t.lasers:t.eq;jt=wt.part%2?{m:"crowd"}:{m:"vj",vj:It},N=wt.part%2?{m:"vj",vj:It}:{m:"crowd"}}(jt.m==="crowd"||N.m==="crowd")&&!b&&(b=Kt[u(Xt*31+kt)%3],b===de&&(b=Kt[(Kt.indexOf(b)+1)%3])),b&&(de=b);var Nt=te[Xt-1];wt.tr=Nt?wt.type==="climax"?"flash":wt.type==="chart"?"glitch":Nt.type==="chart"||Nt.type==="climax"?"wipe":wt.type==="calm"||T.ballad?"fade":kt%4===3?"wipe":"cut":"cut",wt.L=jt,wt.R=N,wt.cam=b,wt.looks=o[wt.type==="lyric"&&(kt>>1)%2?"lyric2":wt.type]||o.idle});var J=[],_e=Math.min(20,H*.15),ye=function(wt){var Xt={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[wt.type]||0,jt=(wt.t0+wt.t1)/2/H;return Xt+(jt>.3&&jt<.75?1:0)+Math.min(1,(wt.t1-wt.t0)/V)*.5},ne=te.map(function(wt,Xt){return{s:wt,idx:Xt}}).filter(function(wt){var Xt=wt.s;return Xt.type!=="climax"&&(Xt.L.m==="crowd"||Xt.R.m==="crowd")&&Xt.t1-Xt.t0>=Math.min(z,4)&&Xt.t0>=_e}).sort(function(wt,Xt){return ye(Xt.s)-ye(wt.s)||wt.s.t0-Xt.s.t0});if(ne[0]&&J.push(ne[0].idx),H>150){var Bt=ne.filter(function(wt){return Math.abs(wt.s.t0-ne[0].s.t0)>=60})[0];Bt&&J.push(Bt.idx)}return J.forEach(function(wt){te[wt].cam="you"}),{dur:H,segs:te,you:J.sort(function(wt,Xt){return wt-Xt})}}function g(T,f){var x=T.segs,_=0,L=x.length-1;if(!x.length)return-1;if(f<x[0].t0)return 0;for(;_<L;){var C=_+L+1>>1;x[C].t0<=f?_=C:L=C-1}return _}var w=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function S(T){var f=Math.floor(T/8),x=w[c(f,w.length)];return{key:f,t0:f*8,t1:f*8+8,type:"idle",L:x.L,R:x.R,cam:x.cam,tr:x.tr,line:-1,looks:o.idle}}function M(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:a(1),R:a(1),cam:"",tr:"fade",line:-1,looks:o.standby}}return{POP:i,VJ:t,LOOK:o,ROLES:l,lineEnd:h,kindOf:p,notes:y,plan:v,at:g,idle:S,standby:M}})});var Xs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sp=0,Yh=1,wp=2;var bo=1,Tp=2,aa=3,Gn=0,jn=1,Qe=2,_s=0,oa=1,Sn=2,qh=3,Kh=4,Cc=5;var is=100,Ap=101,Ep=102,Cp=103,Rp=104,Rc=200,So=201,Pp=202,Ip=203,wo=204,Zh=205,Lp=206,Dp=207,Np=208,$h=209,Up=210,Fp=211,Op=212,Bp=213,zp=214,ql=0,Kl=1,Zl=2,Wr=3,$l=4,Jl=5,jl=6,Ql=7,Pc=0,kp=1,Hp=2,Bi=0,Jh=1,jh=2,Qh=3,To=4,tf=5,ef=6,nf=7;var sf=300,mr=301,la=302,Ic=303,Lc=304,Di=1e3,Si=1001,tc=1002,Kn=1003,Gp=1004;var Ao=1005;var Ln=1006,Dc=1007;var Ms=1008;var ri=1009,rf=1010,af=1011,ca=1012,Nc=1013,$i=1014,zi=1015,Ci=1016,Uc=1017,Fc=1018,gr=1020,of=35902,lf=35899,cf=1021,uf=1022,Ji=1023,vs=1026,bs=1027,Oc=1028,Bc=1029,qs=1030,zc=1031;var kc=1033,Eo=33776,Co=33777,Ro=33778,Po=33779,Hc=35840,Gc=35841,Vc=35842,Wc=35843,Xc=36196,Yc=37492,qc=37496,Kc=37488,Zc=37489,Io=37490,$c=37491,Jc=37808,jc=37809,Qc=37810,tu=37811,eu=37812,nu=37813,iu=37814,su=37815,ru=37816,au=37817,ou=37818,lu=37819,cu=37820,uu=37821,hu=36492,fu=36494,du=36495,pu=36283,mu=36284,Lo=36285,gu=36286;var Ya=2300,ec=2301,Xl=2302,Dh=2303,Nh=2400,Uh=2401,Fh=2402;var Vp=3200;var ua=0,Wp=1,Ss="",en="srgb",qa="srgb-linear",Ka="linear",cn="srgb";var Yl=7680;var Xp=519,Yp=512,qp=513,Kp=514,hf=515,Zp=516,$p=517,ff=518,df=519,pf=35044;var mf="300 es",Li=2e3,Xr=2001;function Wg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jp(){let i=Za("canvas");return i.style.display="block",i}var Od={},Yr=null;function $a(...i){let t="THREE."+i.shift();Yr?Yr("log",t,...i):console.log(t,...i)}function jp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=jp(i);let t="THREE."+i.shift();if(Yr)Yr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Re(...i){i=jp(i);let t="THREE."+i.shift();if(Yr)Yr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ha(...i){let t=i.join(" ");t in Od||(Od[t]=!0,Ce(...i))}function Qp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var t0={[ql]:ql,[Zl]:jl,[$l]:$l,[Wr]:Jl,[Kl]:Kl,[jl]:Zl,[Ql]:Ql,[Jl]:Wr},Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bd=1234567,Ga=Math.PI/180,qr=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[e&63|128]+ii[e>>8&255]+"-"+ii[e>>16&255]+ii[e>>24&255]+ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]).toLowerCase()}function Ge(i,t,e){return Math.max(t,Math.min(e,i))}function gf(i,t){return(i%t+t)%t}function Yg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function qg(i,t,e){return i!==t?(e-i)/(t-i):0}function Va(i,t,e){return(1-e)*i+e*t}function Kg(i,t,e,n){return Va(i,t,1-Math.exp(-e*n))}function Zg(i,t=1){return t-Math.abs(gf(i,t*2)-t)}function $g(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qg(i,t){return i+Math.random()*(t-i)}function tv(i){return i*(.5-Math.random())}function ev(i){i!==void 0&&(Bd=i);let t=Bd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nv(i){return i*Ga}function iv(i){return i*qr}function sv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function rv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function av(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),p=r((t-n)/2),h=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*p,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*p,o*c);break;case"ZXZ":i.set(l*p,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*u,o*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xf(i,t){if(t.constructor===Float32Array)return i;let e=vu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yf(i,t){if(t.constructor===Float32Array)return i;let e=vu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wn={DEG2RAD:Ga,RAD2DEG:qr,generateUUID:ws,clamp:Ge,euclideanModulo:gf,mapLinear:Yg,inverseLerp:qg,lerp:Va,damp:Kg,pingpong:Zg,smoothstep:$g,smootherstep:Jg,randInt:jg,randFloat:Qg,randFloatSpread:tv,seededRandom:ev,degToRad:nv,radToDeg:iv,isPowerOfTwo:sv,ceilPowerOfTwo:rv,floorPowerOfTwo:vf,setQuaternionFromProperEuler:av,normalize:yf,denormalize:xf},Tf=class Tf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tf.prototype.isVector2=!0;var ie=Tf,En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],h=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(p!==y||l!==h||c!==d||u!==m){let v=l*h+c*d+u*m+p*y;v<0&&(h=-h,d=-d,m=-m,y=-y,v=-v);let g=1-o;if(v<.9995){let w=Math.acos(v),S=Math.sin(w);g=Math.sin(g*w)/S,o=Math.sin(o*w)/S,l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,p=p*g+y*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,p=p*g+y*o;let w=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=w,c*=w,u*=w,p*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*p+l*d-c*h,t[e+1]=l*m+u*h+c*p-o*d,t[e+2]=c*m+u*d+o*h-l*p,t[e+3]=u*m-o*p-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),h=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*p+c*d*m,this._y=c*d*p-h*u*m,this._z=c*u*m+h*d*p,this._w=c*u*p-h*d*m;break;case"YXZ":this._x=h*u*p+c*d*m,this._y=c*d*p-h*u*m,this._z=c*u*m-h*d*p,this._w=c*u*p+h*d*m;break;case"ZXY":this._x=h*u*p-c*d*m,this._y=c*d*p+h*u*m,this._z=c*u*m+h*d*p,this._w=c*u*p-h*d*m;break;case"ZYX":this._x=h*u*p-c*d*m,this._y=c*d*p+h*u*m,this._z=c*u*m-h*d*p,this._w=c*u*p+h*d*m;break;case"YZX":this._x=h*u*p+c*d*m,this._y=c*d*p+h*u*m,this._z=c*u*m-h*d*p,this._w=c*u*p-h*d*m;break;case"XZY":this._x=h*u*p-c*d*m,this._y=c*d*p-h*u*m,this._z=c*u*m+h*d*p,this._w=c*u*p+h*d*m;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],p=e[10],h=n+o+p;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Af=class Af{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this.z=Ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this.z=Ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Af.prototype.isVector3=!0;var q=Af,ch=new q,zd=new En,Ef=class Ef{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],h=n[2],d=n[5],m=n[8],y=s[0],v=s[3],g=s[6],w=s[1],S=s[4],M=s[7],T=s[2],f=s[5],x=s[8];return r[0]=a*y+o*w+l*T,r[3]=a*v+o*S+l*f,r[6]=a*g+o*M+l*x,r[1]=c*y+u*w+p*T,r[4]=c*v+u*S+p*f,r[7]=c*g+u*M+p*x,r[2]=h*y+d*w+m*T,r[5]=h*v+d*S+m*f,r[8]=h*g+d*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=e*p+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=p*y,t[1]=(s*c-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ha("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(t,e)),this}rotate(t){return Ha("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-t)),this}translate(t,e){return Ha("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ef.prototype.isMatrix3=!0;var Ne=Ef,uh=new Ne,kd=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hd=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ov(){let i={enabled:!0,workingColorSpace:qa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===cn&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===cn&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qa]:{primaries:t,whitePoint:n,transfer:Ka,toXYZ:kd,fromXYZ:Hd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:cn,toXYZ:kd,fromXYZ:Hd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Ze=ov();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wr,nc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{wr===void 0&&(wr=Za("canvas")),wr.width=t.width,wr.height=t.height;let s=wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=wr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Za("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gs(e[n]/255)*255):e[n]=gs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lv=0,Kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hh(s[a].image)):r.push(hh(s[a]))}else r=hh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var cv=0,fh=new q,$n=class i extends Zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,s=Si,r=Ln,a=Ms,o=Ji,l=ri,c=i.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=ws(),this.name="",this.source=new Kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Di:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Di:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=sf;$n.DEFAULT_ANISOTROPY=1;var Cf=class Cf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],p=l[8],h=l[1],d=l[5],m=l[9],y=l[2],v=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-y)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+y)<.1&&Math.abs(m+v)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(d+1)/2,T=(g+1)/2,f=(u+h)/4,x=(p+y)/4,_=(m+v)/4;return S>M&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=f/n,r=x/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=f/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=_/r),this.set(n,s,r,e),this}let w=Math.sqrt((v-m)*(v-m)+(p-y)*(p-y)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(v-m)/w,this.y=(p-y)/w,this.z=(h-u)/w,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this.z=Ge(this.z,t.z,e.z),this.w=Ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this.z=Ge(this.z,t,e),this.w=Ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cf.prototype.isVector4=!0;var sn=Cf,ic=class extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends ic{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ja=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ec=class Ec{constructor(t,e,n,s,r,a,o,l,c,u,p,h,d,m,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,p,h,d,m,y,v)}set(t,e,n,s,r,a,o,l,c,u,p,h,d,m,y,v){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=p,g[14]=h,g[3]=d,g[7]=m,g[11]=y,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ec().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),a=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*p,m=o*u,y=o*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=d+m*c,e[5]=h-y*c,e[9]=-o*l,e[2]=y-h*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*p,m=c*u,y=c*p;e[0]=h+y*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*p,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=y+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*p,m=c*u,y=c*p;e[0]=h-y*o,e[4]=-a*p,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=y-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*p,m=o*u,y=o*p;e[0]=l*u,e[4]=m*c-d,e[8]=h*c+y,e[1]=l*p,e[5]=y*c+h,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=y-h*p,e[8]=m*p+d,e[1]=p,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*p+m,e[10]=h-y*p}else if(t.order==="XZY"){let h=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=h*p+y,e[5]=a*u,e[9]=d*p-m,e[2]=m*p-d,e[6]=o*u,e[10]=y*p+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uv,t,hv)}lookAt(t,e,n){let s=this.elements;return _i.subVectors(t,e),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),Fs.crossVectors(n,_i),Fs.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),Fs.crossVectors(n,_i)),Fs.normalize(),vl.crossVectors(_i,Fs),s[0]=Fs.x,s[4]=vl.x,s[8]=_i.x,s[1]=Fs.y,s[5]=vl.y,s[9]=_i.y,s[2]=Fs.z,s[6]=vl.z,s[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],h=n[9],d=n[13],m=n[2],y=n[6],v=n[10],g=n[14],w=n[3],S=n[7],M=n[11],T=n[15],f=s[0],x=s[4],_=s[8],L=s[12],C=s[1],D=s[5],H=s[9],B=s[13],R=s[2],z=s[6],V=s[10],K=s[14],vt=s[3],et=s[7],U=s[11],P=s[15];return r[0]=a*f+o*C+l*R+c*vt,r[4]=a*x+o*D+l*z+c*et,r[8]=a*_+o*H+l*V+c*U,r[12]=a*L+o*B+l*K+c*P,r[1]=u*f+p*C+h*R+d*vt,r[5]=u*x+p*D+h*z+d*et,r[9]=u*_+p*H+h*V+d*U,r[13]=u*L+p*B+h*K+d*P,r[2]=m*f+y*C+v*R+g*vt,r[6]=m*x+y*D+v*z+g*et,r[10]=m*_+y*H+v*V+g*U,r[14]=m*L+y*B+v*K+g*P,r[3]=w*f+S*C+M*R+T*vt,r[7]=w*x+S*D+M*z+T*et,r[11]=w*_+S*H+M*V+T*U,r[15]=w*L+S*B+M*K+T*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],p=t[6],h=t[10],d=t[14],m=t[3],y=t[7],v=t[11],g=t[15],w=l*d-c*h,S=o*d-c*p,M=o*h-l*p,T=a*d-c*u,f=a*h-l*u,x=a*p-o*u;return e*(y*w-v*S+g*M)-n*(m*w-v*T+g*f)+s*(m*S-y*T+g*x)-r*(m*M-y*f+v*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=t[9],h=t[10],d=t[11],m=t[12],y=t[13],v=t[14],g=t[15],w=e*o-n*a,S=e*l-s*a,M=e*c-r*a,T=n*l-s*o,f=n*c-r*o,x=s*c-r*l,_=u*y-p*m,L=u*v-h*m,C=u*g-d*m,D=p*v-h*y,H=p*g-d*y,B=h*g-d*v,R=w*B-S*H+M*D+T*C-f*L+x*_;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/R;return t[0]=(o*B-l*H+c*D)*z,t[1]=(s*H-n*B-r*D)*z,t[2]=(y*x-v*f+g*T)*z,t[3]=(h*f-p*x-d*T)*z,t[4]=(l*C-a*B-c*L)*z,t[5]=(e*B-s*C+r*L)*z,t[6]=(v*M-m*x-g*S)*z,t[7]=(u*x-h*M+d*S)*z,t[8]=(a*H-o*C+c*_)*z,t[9]=(n*C-e*H-r*_)*z,t[10]=(m*f-y*M+g*w)*z,t[11]=(p*M-u*f-d*w)*z,t[12]=(o*L-a*D-l*_)*z,t[13]=(e*D-n*L+s*_)*z,t[14]=(y*S-m*T-v*w)*z,t[15]=(u*T-p*S+h*w)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,p=o+o,h=r*c,d=r*u,m=r*p,y=a*u,v=a*p,g=o*p,w=l*c,S=l*u,M=l*p,T=n.x,f=n.y,x=n.z;return s[0]=(1-(y+g))*T,s[1]=(d+M)*T,s[2]=(m-S)*T,s[3]=0,s[4]=(d-M)*f,s[5]=(1-(h+g))*f,s[6]=(v+w)*f,s[7]=0,s[8]=(m+S)*x,s[9]=(v-w)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),l=Tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yi.copy(this);let c=1/a,u=1/o,p=1/l;return Yi.elements[0]*=c,Yi.elements[1]*=c,Yi.elements[2]*=c,Yi.elements[4]*=u,Yi.elements[5]*=u,Yi.elements[6]*=u,Yi.elements[8]*=p,Yi.elements[9]*=p,Yi.elements[10]*=p,e.setFromRotationMatrix(Yi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Li,l=!1){let c=this.elements,u=2*r/(e-t),p=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Li)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Xr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Li,l=!1){let c=this.elements,u=2/(e-t),p=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Li)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Xr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ec.prototype.isMatrix4=!0;var Pe=Ec,Tr=new q,Yi=new Pe,uv=new q(0,0,0),hv=new q(1,1,1),Fs=new q,vl=new q,_i=new q,Gd=new Pe,Vd=new En,Ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vd.setFromEuler(this),this.setFromQuaternion(Vd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fv=0,Wd=new q,Ar=new En,us=new Pe,xl=new q,Ia=new q,dv=new q,pv=new En,Xd=new q(1,0,0),Yd=new q(0,1,0),qd=new q(0,0,1),Kd={type:"added"},mv={type:"removed"},Er={type:"childadded",child:null},dh={type:"childremoved",child:null},dn=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new Ni,n=new En,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ne}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.premultiply(Ar),this}rotateX(t){return this.rotateOnAxis(Xd,t)}rotateY(t){return this.rotateOnAxis(Yd,t)}rotateZ(t){return this.rotateOnAxis(qd,t)}translateOnAxis(t,e){return Wd.copy(t).applyQuaternion(this.quaternion),this.position.add(Wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xd,t)}translateY(t){return this.translateOnAxis(Yd,t)}translateZ(t){return this.translateOnAxis(qd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xl.copy(t):xl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(Ia,xl,this.up):us.lookAt(xl,Ia,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(us),this.quaternion.premultiply(Ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kd),Er.child=t,this.dispatchEvent(Er),Er.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mv),dh.child=t,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kd),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,t,dv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,pv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),p=a(t.shapes),h=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new q(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gv={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let v=e.getJointPose(y,n),g=this._getHandJoint(c,y);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},e0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},yl={h:0,s:0,l:0};function ph(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ze.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ze.workingColorSpace){if(t=gf(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ph(a,r,t+1/3),this.g=ph(a,r,t),this.b=ph(a,r,t-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=e0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Ze.workingToColorSpace(si.copy(this),t),Math.round(Ge(si.r*255,0,255))*65536+Math.round(Ge(si.g*255,0,255))*256+Math.round(Ge(si.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ze.workingColorSpace){Ze.workingToColorSpace(si.copy(this),e);let n=si.r,s=si.g,r=si.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ze.workingColorSpace){return Ze.workingToColorSpace(si.copy(this),e),t.r=si.r,t.g=si.g,t.b=si.b,t}getStyle(t=en){Ze.workingToColorSpace(si.copy(this),t);let e=si.r,n=si.g,s=si.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Os),this.setHSL(Os.h+t,Os.s+e,Os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Os),t.getHSL(yl);let n=Va(Os.h,yl.h,e),s=Va(Os.s,yl.s,e),r=Va(Os.l,yl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new Zt;Zt.NAMES=e0;var ja=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cr=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qi=new q,hs=new q,mh=new q,fs=new q,Cr=new q,Rr=new q,Zd=new q,gh=new q,vh=new q,xh=new q,yh=new sn,_h=new sn,Mh=new sn,ms=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qi.subVectors(t,e),s.cross(qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qi.subVectors(s,e),hs.subVectors(n,e),mh.subVectors(t,e);let a=qi.dot(qi),o=qi.dot(hs),l=qi.dot(mh),c=hs.dot(hs),u=hs.dot(mh),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let h=1/p,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(a,fs.y),l.addScaledVector(o,fs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return yh.setScalar(0),_h.setScalar(0),Mh.setScalar(0),yh.fromBufferAttribute(t,e),_h.fromBufferAttribute(t,n),Mh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yh,r.x),a.addScaledVector(_h,r.y),a.addScaledVector(Mh,r.z),a}static isFrontFacing(t,e,n,s){return qi.subVectors(n,e),hs.subVectors(t,e),qi.cross(hs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),qi.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Cr.subVectors(s,n),Rr.subVectors(r,n),gh.subVectors(t,n);let l=Cr.dot(gh),c=Rr.dot(gh);if(l<=0&&c<=0)return e.copy(n);vh.subVectors(t,s);let u=Cr.dot(vh),p=Rr.dot(vh);if(u>=0&&p<=u)return e.copy(s);let h=l*p-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Cr,a);xh.subVectors(t,r);let d=Cr.dot(xh),m=Rr.dot(xh);if(m>=0&&d<=m)return e.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Rr,o);let v=u*m-d*p;if(v<=0&&p-u>=0&&d-m>=0)return Zd.subVectors(r,s),o=(p-u)/(p-u+(d-m)),e.copy(s).addScaledVector(Zd,o);let g=1/(v+y+h);return a=y*g,o=h*g,e.copy(n).addScaledVector(Cr,a).addScaledVector(Rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},es=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ki):Ki.fromBufferAttribute(r,a),Ki.applyMatrix4(t.matrixWorld),this.expandByPoint(Ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_l.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_l.copy(n.boundingBox)),_l.applyMatrix4(t.matrixWorld),this.union(_l)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(La),Ml.subVectors(this.max,La),Pr.subVectors(t.a,La),Ir.subVectors(t.b,La),Lr.subVectors(t.c,La),Bs.subVectors(Ir,Pr),zs.subVectors(Lr,Ir),rr.subVectors(Pr,Lr);let e=[0,-Bs.z,Bs.y,0,-zs.z,zs.y,0,-rr.z,rr.y,Bs.z,0,-Bs.x,zs.z,0,-zs.x,rr.z,0,-rr.x,-Bs.y,Bs.x,0,-zs.y,zs.x,0,-rr.y,rr.x,0];return!bh(e,Pr,Ir,Lr,Ml)||(e=[1,0,0,0,1,0,0,0,1],!bh(e,Pr,Ir,Lr,Ml))?!1:(bl.crossVectors(Bs,zs),e=[bl.x,bl.y,bl.z],bh(e,Pr,Ir,Lr,Ml))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ds=[new q,new q,new q,new q,new q,new q,new q,new q],Ki=new q,_l=new es,Pr=new q,Ir=new q,Lr=new q,Bs=new q,zs=new q,rr=new q,La=new q,Ml=new q,bl=new q,ar=new q;function bh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ar.fromArray(i,r);let o=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),l=t.dot(ar),c=e.dot(ar),u=n.dot(ar);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Nn=new q,Sl=new ie,vv=0,Un=class extends Zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pf,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=t!==void 0?vu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sl.fromBufferAttribute(this,e),Sl.applyMatrix3(t),this.setXY(e,Sl.x,Sl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix3(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.array)}};var Qa=class extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var to=class extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ke=class extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}},xv=new es,Da=new q,Sh=new q,xs=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Da.subVectors(t,this.center);let e=Da.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Da,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Da.copy(t.center).add(Sh)),this.expandByPoint(Da.copy(t.center).sub(Sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yv=0,Ii=new Pe,wh=new dn,Dr=new q,Mi=new es,Na=new es,qn=new q,hn=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wg(t)?to:Qa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ii.makeRotationFromQuaternion(t),this.applyMatrix4(Ii),this}rotateX(t){return Ii.makeRotationX(t),this.applyMatrix4(Ii),this}rotateY(t){return Ii.makeRotationY(t),this.applyMatrix4(Ii),this}rotateZ(t){return Ii.makeRotationZ(t),this.applyMatrix4(Ii),this}translate(t,e,n){return Ii.makeTranslation(t,e,n),this.applyMatrix4(Ii),this}scale(t,e,n){return Ii.makeScale(t,e,n),this.applyMatrix4(Ii),this}lookAt(t){return wh.lookAt(t),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?(qn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(qn),qn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(qn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Na.setFromBufferAttribute(o),this.morphTargetsRelative?(qn.addVectors(Mi.min,Na.min),Mi.expandByPoint(qn),qn.addVectors(Mi.max,Na.max),Mi.expandByPoint(qn)):(Mi.expandByPoint(Na.min),Mi.expandByPoint(Na.max))}Mi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)qn.fromBufferAttribute(o,c),l&&(Dr.fromBufferAttribute(t,c),qn.add(Dr)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Un(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new q,l[L]=new q;let u=new q,p=new q,h=new q,d=new ie,m=new ie,y=new ie,v=new q,g=new q;function w(L,C,D){c[L]=c[C]=c[D]=1,u.fromBufferAttribute(n,L),p.fromBufferAttribute(n,C),h.fromBufferAttribute(n,D),d.fromBufferAttribute(r,L),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,D),p.sub(u),h.sub(u),m.sub(d),y.sub(d);let H=1/(m.x*y.y-y.x*m.y);isFinite(H)&&(v.copy(p).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(H),g.copy(h).multiplyScalar(m.x).addScaledVector(p,-y.x).multiplyScalar(H),o[L].add(v),o[C].add(v),o[D].add(v),l[L].add(g),l[C].add(g),l[D].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,C=S.length;L<C;++L){let D=S[L],H=D.start,B=D.count;for(let R=H,z=H+B;R<z;R+=3)w(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let M=new q,T=new q,f=new q,x=new q;function _(L){f.fromBufferAttribute(s,L),x.copy(f);let C=o[L];M.copy(C),M.sub(f.multiplyScalar(f.dot(C))).normalize(),T.crossVectors(x,C);let H=T.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,H)}for(let L=0,C=n.count;L<C;++L)c[L]&&_(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,u=new q,p=new q;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),y=t.getX(h+1),v=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,v),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,v),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,p=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let y=0,v=l.length;y<v;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let g=0;g<u;g++)h[m++]=c[d++]}return new Un(h,u,p)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){let d=c[p];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let h=0,d=p.length;h<d;h++)u.push(p[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pf,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$d(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$d(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $d(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ws()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var li=new q,eo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?vu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyMatrix4(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyNormalMatrix(t),this.setXYZ(e,li.x,li.y,li.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.transformDirection(t),this.setXYZ(e,li.x,li.y,li.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){$a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.data.array)}},Th=new q,_v=new q,Mv=new Ne,bi=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Th.subVectors(n,e).cross(_v.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mv.getNormalMatrix(t),s=this.coplanarPoint(Th).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bv=0,Ui=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=oa,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wo,this.blendDst=Zh,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yl,this.stencilZFail=Yl,this.stencilZPass=Yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wi=class extends Ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nr,Ua=new q,Ur=new q,Fr=new q,Or=new ie,Fa=new ie,n0=new Pe,wl=new q,Oa=new q,Tl=new q,Jd=new ie,Ah=new ie,jd=new ie,Fi=class extends dn{constructor(t=new wi){if(super(),this.isSprite=!0,this.type="Sprite",Nr===void 0){Nr=new hn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rc(e,5);Nr.setIndex([0,1,2,0,2,3]),Nr.setAttribute("position",new eo(n,3,0,!1)),Nr.setAttribute("uv",new eo(n,2,3,!1))}this.geometry=Nr,this.material=t,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),n0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Al(wl.set(-.5,-.5,0),Fr,a,Ur,s,r),Al(Oa.set(.5,-.5,0),Fr,a,Ur,s,r),Al(Tl.set(.5,.5,0),Fr,a,Ur,s,r),Jd.set(0,0),Ah.set(1,0),jd.set(1,1);let o=t.ray.intersectTriangle(wl,Oa,Tl,!1,Ua);if(o===null&&(Al(Oa.set(-.5,.5,0),Fr,a,Ur,s,r),Ah.set(0,1),o=t.ray.intersectTriangle(wl,Tl,Oa,!1,Ua),o===null))return;let l=t.ray.origin.distanceTo(Ua);l<t.near||l>t.far||e.push({distance:l,point:Ua.clone(),uv:ms.getInterpolation(Ua,wl,Oa,Tl,Jd,Ah,jd,new ie),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Al(i,t,e,n,s,r){Or.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fa.x=r*Or.x-s*Or.y,Fa.y=s*Or.x+r*Or.y):Fa.copy(Or),i.copy(t),i.x+=Fa.x,i.y+=Fa.y,i.applyMatrix4(n0)}var ps=new q,Eh=new q,El=new q,Cl=new q,Hs=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Eh.copy(t).add(e).multiplyScalar(.5),El.copy(e).sub(t).normalize(),Cl.copy(this.origin).sub(Eh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(El),o=Cl.dot(this.direction),l=-Cl.dot(El),c=Cl.lengthSq(),u=Math.abs(1-a*a),p,h,d,m;if(u>0)if(p=a*l-o,h=a*o-l,m=r*u,p>=0)if(h>=-m)if(h<=m){let y=1/u;p*=y,h*=y,d=p*(p+a*h+2*o)+h*(a*p+h+2*l)+c}else h=r,p=Math.max(0,-(a*h+o)),d=-p*p+h*(h+2*l)+c;else h=-r,p=Math.max(0,-(a*h+o)),d=-p*p+h*(h+2*l)+c;else h<=-m?(p=Math.max(0,-(-a*r+o)),h=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+h*(h+2*l)+c):h<=m?(p=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(p=Math.max(0,-(a*r+o)),h=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+h*(h+2*l)+c);else h=a>0?-r:r,p=Math.max(0,-(a*h+o)),d=-p*p+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Eh).addScaledVector(El,h),d}intersectSphere(t,e){if(t.radius<0)return null;ps.subVectors(t.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-h.z)*p,l=(t.max.z-h.z)*p):(o=(t.max.z-h.z)*p,l=(t.min.z-h.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=t.x-a.x,h=t.y-a.y,d=t.z-a.z,m=e.x-a.x,y=e.y-a.y,v=e.z-a.z,g=n.x-a.x,w=n.y-a.y,S=n.z-a.z,M=Math.abs(l),T=Math.abs(c),f=Math.abs(u),x,_,L,C,D,H,B,R,z,V,K,vt;if(M>=T&&M>=f?(L=l,H=p,z=m,vt=g,l>=0?(x=c,_=u,C=h,D=d,B=y,R=v,V=w,K=S):(x=u,_=c,C=d,D=h,B=v,R=y,V=S,K=w)):T>=f?(L=c,H=h,z=y,vt=w,c>=0?(x=u,_=l,C=d,D=p,B=v,R=m,V=S,K=g):(x=l,_=u,C=p,D=d,B=m,R=v,V=g,K=S)):(L=u,H=d,z=v,vt=S,u>=0?(x=l,_=c,C=p,D=h,B=m,R=y,V=g,K=w):(x=c,_=l,C=h,D=p,B=y,R=m,V=w,K=g)),L===0)return null;let et=x/L,U=_/L,P=1/L,yt=C-et*H,bt=D-U*H,$=B-et*z,lt=R-U*z,ft=V-et*vt,Gt=K-U*vt,Y=ft*lt-Gt*$,Vt=yt*Gt-bt*ft,se=$*bt-lt*yt;if(s){if(Y<0||Vt<0||se<0)return null}else if((Y<0||Vt<0||se<0)&&(Y>0||Vt>0||se>0))return null;let zt=Y+Vt+se;if(zt===0)return null;let le=P*(Y*H+Vt*z+se*vt);return(zt>0?le<0:le>0)?null:this.at(le/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qd=new Pe,or=new Hs,Rl=new xs,tp=new q,Pl=new q,Il=new q,Ll=new q,Ch=new q,Dl=new q,ep=new q,Nl=new q,Qt=class extends dn{constructor(t=new hn,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Dl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],p=r[l];u!==0&&(Ch.fromBufferAttribute(p,t),a?Dl.addScaledVector(Ch,u):Dl.addScaledVector(Ch.sub(e),u))}e.add(Dl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(r),or.copy(t.ray).recast(t.near),!(Rl.containsPoint(or.origin)===!1&&(or.intersectSphere(Rl,tp)===null||or.origin.distanceToSquared(tp)>(t.far-t.near)**2))&&(Qd.copy(r).invert(),or.copy(t.ray).applyMatrix4(Qd),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,or)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let v=h[m],g=a[v.materialIndex],w=Math.max(v.start,d.start),S=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let M=w,T=S;M<T;M+=3){let f=o.getX(M),x=o.getX(M+1),_=o.getX(M+2);s=Ul(this,g,t,n,c,u,p,f,x,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let v=m,g=y;v<g;v+=3){let w=o.getX(v),S=o.getX(v+1),M=o.getX(v+2);s=Ul(this,a,t,n,c,u,p,w,S,M),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let v=h[m],g=a[v.materialIndex],w=Math.max(v.start,d.start),S=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let M=w,T=S;M<T;M+=3){let f=M,x=M+1,_=M+2;s=Ul(this,g,t,n,c,u,p,f,x,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let v=m,g=y;v<g;v+=3){let w=v,S=v+1,M=v+2;s=Ul(this,a,t,n,c,u,p,w,S,M),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function Sv(i,t,e,n,s,r,a,o){let l;if(t.side===jn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gn,o),l===null)return null;Nl.copy(o),Nl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nl);return c<e.near||c>e.far?null:{distance:c,point:Nl.clone(),object:i}}function Ul(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Pl),i.getVertexPosition(l,Il),i.getVertexPosition(c,Ll);let u=Sv(i,t,e,n,Pl,Il,Ll,ep);if(u){let p=new q;ms.getBarycoord(ep,Pl,Il,Ll,p),s&&(u.uv=ms.getInterpolatedAttribute(s,o,l,c,p,new ie)),r&&(u.uv1=ms.getInterpolatedAttribute(r,o,l,c,p,new ie)),a&&(u.normal=ms.getInterpolatedAttribute(a,o,l,c,p,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new q,materialIndex:0};ms.getNormal(Pl,Il,Ll,h.normal),u.face=h,u.barycoord=p}return u}var ur=class extends $n{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Kn,u=Kn,p,h){super(null,a,o,l,c,u,s,r,p,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class extends Un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Br=new Pe,np=new Pe,Fl=[],ip=new es,wv=new Pe,Ba=new Qt,za=new xs,pn=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Je(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Br),ip.copy(t.boundingBox).applyMatrix4(Br),this.boundingBox.union(ip)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Br),za.copy(t.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(n),t.ray.intersectsSphere(za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),np.multiplyMatrices(n,Br),Ba.matrixWorld=np,Ba.raycast(t,Fl);for(let a=0,o=Fl.length;a<o;a++){let l=Fl[a];l.instanceId=r,l.object=this,e.push(l)}Fl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Je(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(s*this.count),s,this.count,Oc,zi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lr=new xs,Tv=new ie(.5,.5),Ol=new q,ns=class{constructor(t=new bi,e=new bi,n=new bi,s=new bi,r=new bi,a=new bi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Li,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],h=r[6],d=r[7],m=r[8],y=r[9],v=r[10],g=r[11],w=r[12],S=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,d-u,g-m,T-w).normalize(),s[1].setComponents(c+a,d+u,g+m,T+w).normalize(),s[2].setComponents(c+o,d+p,g+y,T+S).normalize(),s[3].setComponents(c-o,d-p,g-y,T-S).normalize(),n)s[4].setComponents(l,h,v,M).normalize(),s[5].setComponents(c-l,d-h,g-v,T-M).normalize();else if(s[4].setComponents(c-l,d-h,g-v,T-M).normalize(),e===Li)s[5].setComponents(c+l,d+h,g+v,T+M).normalize();else if(e===Xr)s[5].setComponents(l,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(t){lr.center.set(0,0,0);let e=Tv.distanceTo(t.center);return lr.radius=.7071067811865476+e,lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ol.x=s.normal.x>0?t.max.x:t.min.x,Ol.y=s.normal.y>0?t.max.y:t.min.y,Ol.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ol)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sp=new Pe,ac=class i{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(sp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Jr=class extends Ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rp=new Pe,Oh=new Hs,Bl=new xs,zl=new q,hr=class extends dn{constructor(t=new hn,e=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(s),Bl.radius+=r,t.ray.intersectsSphere(Bl)===!1)return;rp.copy(s).invert(),Oh.copy(t.ray).applyMatrix4(rp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,y=d;m<y;m++){let v=c.getX(m);zl.fromBufferAttribute(p,v),ap(zl,v,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let m=h,y=d;m<y;m++)zl.fromBufferAttribute(p,m),ap(zl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ap(i,t,e,n,s,r,a){let o=Oh.distanceSqToPoint(i);if(o<e){let l=new q;Oh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var no=class extends $n{constructor(t=[],e=mr,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mn=class extends $n{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class extends $n{constructor(t,e,n=$i,s,r,a,o=Kn,l=Kn,c,u=vs,p=1){if(u!==vs&&u!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:p};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},io=class extends ys{constructor(t,e=$i,n=mr,s,r,a=Kn,o=Kn,l,c=vs){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},so=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Oe=class i extends hn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],h=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(p,2));function m(y,v,g,w,S,M,T,f,x,_,L){let C=M/x,D=T/_,H=M/2,B=T/2,R=f/2,z=x+1,V=_+1,K=0,vt=0,et=new q;for(let U=0;U<V;U++){let P=U*D-B;for(let yt=0;yt<z;yt++){let bt=yt*C-H;et[y]=bt*w,et[v]=P*S,et[g]=R,c.push(et.x,et.y,et.z),et[y]=0,et[v]=0,et[g]=f>0?1:-1,u.push(et.x,et.y,et.z),p.push(yt/x),p.push(1-U/_),K+=1}}for(let U=0;U<_;U++)for(let P=0;P<x;P++){let yt=h+P+z*U,bt=h+P+z*(U+1),$=h+(P+1)+z*(U+1),lt=h+(P+1)+z*U;l.push(yt,bt,lt),l.push(bt,$,lt),vt+=6}o.addGroup(d,vt,L),d+=vt,h+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var je=class i extends hn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],h=[],d=[],m=0,y=[],v=n/2,g=0;w(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2));function w(){let M=new q,T=new q,f=0,x=(e-t)/n;for(let _=0;_<=r;_++){let L=[],C=_/r,D=C*(e-t)+t;for(let H=0;H<=s;H++){let B=H/s,R=B*l+o,z=Math.sin(R),V=Math.cos(R);T.x=D*z,T.y=-C*n+v,T.z=D*V,p.push(T.x,T.y,T.z),M.set(z,x,V).normalize(),h.push(M.x,M.y,M.z),d.push(B,1-C),L.push(m++)}y.push(L)}for(let _=0;_<s;_++)for(let L=0;L<r;L++){let C=y[L][_],D=y[L+1][_],H=y[L+1][_+1],B=y[L][_+1];(t>0||L!==0)&&(u.push(C,D,B),f+=3),(e>0||L!==r-1)&&(u.push(D,H,B),f+=3)}c.addGroup(g,f,0),g+=f}function S(M){let T=m,f=new ie,x=new q,_=0,L=M===!0?t:e,C=M===!0?1:-1;for(let H=1;H<=s;H++)p.push(0,v*C,0),h.push(0,C,0),d.push(.5,.5),m++;let D=m;for(let H=0;H<=s;H++){let R=H/s*l+o,z=Math.cos(R),V=Math.sin(R);x.x=L*V,x.y=v*C,x.z=L*z,p.push(x.x,x.y,x.z),h.push(0,C,0),f.x=z*.5+.5,f.y=V*.5*C+.5,d.push(f.x,f.y),m++}for(let H=0;H<s;H++){let B=T+H,R=D+H;M===!0?u.push(R,R+1,B):u.push(R+1,R,B),_+=3}c.addGroup(g,_,M===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ro=class i extends je{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ie:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,s=[],r=[],a=[],o=new q,l=new Pe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ge(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ge(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},jr=class extends Ti{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ie){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*p+this.aX,c=h*p+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oc=class extends jr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _f(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,p){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+p)+(l-o)/p;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var op=new q,lp=new q,Rh=new _f,Ph=new _f,Ih=new _f,lc=class extends Ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(lp.subVectors(s[0],s[1]).add(s[0]),c=lp);let p=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(op.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=op),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(p),d),y=Math.pow(p.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d);y<1e-4&&(y=1),m<1e-4&&(m=y),v<1e-4&&(v=y),Rh.initNonuniformCatmullRom(c.x,p.x,h.x,u.x,m,y,v),Ph.initNonuniformCatmullRom(c.y,p.y,h.y,u.y,m,y,v),Ih.initNonuniformCatmullRom(c.z,p.z,h.z,u.z,m,y,v)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(c.x,p.x,h.x,u.x,this.tension),Ph.initCatmullRom(c.y,p.y,h.y,u.y,this.tension),Ih.initCatmullRom(c.z,p.z,h.z,u.z,this.tension));return n.set(Rh.calc(l),Ph.calc(l),Ih.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Av(i,t){let e=1-i;return e*e*t}function Ev(i,t){return 2*(1-i)*i*t}function Cv(i,t){return i*i*t}function Wa(i,t,e,n){return Av(i,t)+Ev(i,e)+Cv(i,n)}function Rv(i,t){let e=1-i;return e*e*e*t}function Pv(i,t){let e=1-i;return 3*e*e*i*t}function Iv(i,t){return 3*(1-i)*i*i*t}function Lv(i,t){return i*i*i*t}function Xa(i,t,e,n,s){return Rv(i,t)+Pv(i,e)+Iv(i,n)+Lv(i,s)}var ao=class extends Ti{constructor(t=new ie,e=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ie){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xa(t,s.x,r.x,a.x,o.x),Xa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cc=class extends Ti{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xa(t,s.x,r.x,a.x,o.x),Xa(t,s.y,r.y,a.y,o.y),Xa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends Ti{constructor(t=new ie,e=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ie){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ie){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uc=class extends Ti{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends Ti{constructor(t=new ie,e=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ie){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wa(t,s.x,r.x,a.x),Wa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hc=class extends Ti{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wa(t,s.x,r.x,a.x),Wa(t,s.y,r.y,a.y),Wa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ie){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(cp(o,l.x,c.x,u.x,p.x),cp(o,l.y,c.y,u.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ie().fromArray(s))}return this}},up=Object.freeze({__proto__:null,ArcCurve:oc,CatmullRomCurve3:lc,CubicBezierCurve:ao,CubicBezierCurve3:cc,EllipseCurve:jr,LineCurve:oo,LineCurve3:uc,QuadraticBezierCurve:lo,QuadraticBezierCurve3:hc,SplineCurve:co}),fc=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new up[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new up[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},uo=class extends fc{constructor(t){super(),this.type="Path",this.currentPoint=new ie,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new oo(this.currentPoint.clone(),new ie(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new lo(this.currentPoint.clone(),new ie(t,e),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ao(this.currentPoint.clone(),new ie(t,e),new ie(n,s),new ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new co(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new jr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qr=class extends uo{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new uo().fromJSON(s))}return this}};function Dv(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=i0(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Bv(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,p=l;for(let h=e;h<s;h+=e){let d=i[h],m=i[h+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>p&&(p=m)}c=Math.max(u-o,p-l),c=c!==0?32767/c:0}return ho(r,a,e,o,l,c,0),a}function i0(i,t,e,n,s){let r;if(s===Zv(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hp(a/n|0,i[a],i[a+1],r);return r&&ta(r,r.next)&&(po(r),r=r.next),r}function fr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ta(e,e.next)||An(e.prev,e,e.next)===0)){if(po(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ho(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Vv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Uv(i,n,s,r):Nv(i)){t.push(l.i,i.i,c.i),po(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Fv(fr(i),t),ho(i,t,e,n,s,r,2)):a===2&&Ov(i,t,e,n,s,r):ho(fr(i),t,e,n,s,r,1);break}}}function Nv(i){let t=i.prev,e=i,n=i.next;if(An(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),p=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=p&&m.y<=d&&ka(s,o,r,l,a,c,m.x,m.y)&&An(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Uv(i,t,e,n){let s=i.prev,r=i,a=i.next;if(An(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,p=r.y,h=a.y,d=Math.min(o,l,c),m=Math.min(u,p,h),y=Math.max(o,l,c),v=Math.max(u,p,h),g=Bh(d,m,t,e,n),w=Bh(y,v,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=g&&M&&M.z<=w;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=v&&S!==s&&S!==a&&ka(o,u,l,p,c,h,S.x,S.y)&&An(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=y&&M.y>=m&&M.y<=v&&M!==s&&M!==a&&ka(o,u,l,p,c,h,M.x,M.y)&&An(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=v&&S!==s&&S!==a&&ka(o,u,l,p,c,h,S.x,S.y)&&An(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=w;){if(M.x>=d&&M.x<=y&&M.y>=m&&M.y<=v&&M!==s&&M!==a&&ka(o,u,l,p,c,h,M.x,M.y)&&An(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Fv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ta(n,s)&&r0(n,e,e.next,s)&&fo(n,s)&&fo(s,n)&&(t.push(n.i,e.i,s.i),po(e),po(e.next),e=i=s),e=e.next}while(e!==i);return fr(e)}function Ov(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yv(a,o)){let l=a0(a,o);a=fr(a,a.next),l=fr(l,l.next),ho(a,t,e,n,s,r,0),ho(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Bv(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=i0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Xv(c))}s.sort(zv);for(let r=0;r<s.length;r++)e=kv(s[r],e);return e}function zv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function kv(i,t){let e=Hv(i,t);if(!e)return t;let n=a0(e,i);return fr(n,n.next),fr(e,e.next)}function Hv(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ta(i,e))return e;do{if(ta(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&s0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);fo(e,i)&&(p<u||p===u&&(e.x>a.x||e.x===a.x&&Gv(a,e)))&&(a=e,u=p)}e=e.next}while(e!==o);return a}function Gv(i,t){return An(i.prev,i,t.prev)<0&&An(t.next,i,i.next)<0}function Vv(i,t,e,n){let s=i;do s.z===0&&(s.z=Bh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wv(s)}function Wv(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Bh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function s0(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ka(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&s0(i,t,e,n,s,r,a,o)}function Yv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!qv(i,t)&&(fo(i,t)&&fo(t,i)&&Kv(i,t)&&(An(i.prev,i,t.prev)||An(i,t.prev,t))||ta(i,t)&&An(i.prev,i,i.next)>0&&An(t.prev,t,t.next)>0)}function An(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ta(i,t){return i.x===t.x&&i.y===t.y}function r0(i,t,e,n){let s=Hl(An(i,t,e)),r=Hl(An(i,t,n)),a=Hl(An(e,n,i)),o=Hl(An(e,n,t));return!!(s!==r&&a!==o||s===0&&kl(i,e,t)||r===0&&kl(i,n,t)||a===0&&kl(e,i,n)||o===0&&kl(e,t,n))}function kl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Hl(i){return i>0?1:i<0?-1:0}function qv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&r0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fo(i,t){return An(i.prev,i,i.next)<0?An(i,t,i.next)>=0&&An(i,i.prev,t)>=0:An(i,t,i.prev)<0||An(i,i.next,t)<0}function Kv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function a0(i,t){let e=zh(i.i,i.x,i.y),n=zh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hp(i,t,e,n){let s=zh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function po(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var kh=class{static triangulate(t,e,n=2){return Dv(t,e,n)}},Vr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];fp(t),dp(n,t);let a=t.length;e.forEach(fp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,dp(n,e[l]);let o=kh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function fp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ue=class i extends hn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=t/o,h=e/l,d=[],m=[],y=[],v=[];for(let g=0;g<u;g++){let w=g*h-a;for(let S=0;S<c;S++){let M=S*p-r;m.push(M,-w,0),y.push(0,0,1),v.push(S/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){let S=w+c*g,M=w+c*(g+1),T=w+1+c*(g+1),f=w+1+c*g;d.push(S,M,f),d.push(M,T,f)}this.setIndex(d),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(y,3)),this.setAttribute("uv",new ke(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var mo=class i extends hn{constructor(t=new Qr([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(r,3)),this.setAttribute("uv",new ke(a,2));function c(u){let p=s.length/3,h=u.extractPoints(e),d=h.shape,m=h.holes;Vr.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,g=m.length;v<g;v++){let w=m[v];Vr.isClockWise(w)===!0&&(m[v]=w.reverse())}let y=Vr.triangulateShape(d,m);for(let v=0,g=m.length;v<g;v++){let w=m[v];d=d.concat(w)}for(let v=0,g=d.length;v<g;v++){let w=d[v];s.push(w.x,w.y,0),r.push(0,0,1),a.push(w.x,w.y)}for(let v=0,g=y.length;v<g;v++){let w=y[v],S=w[0]+p,M=w[1]+p,T=w[2]+p;n.push(S,M,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return $v(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function $v(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ai=class i extends hn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],p=new q,h=new q,d=[],m=[],y=[],v=[];for(let g=0;g<=n;g++){let w=[],S=g/n,M=a+S*o,T=t*Math.cos(M),f=Math.sqrt(t*t-T*T),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let _=0;_<=e;_++){let L=_/e,C=s+L*r;p.x=-f*Math.cos(C),p.y=T,p.z=f*Math.sin(C),m.push(p.x,p.y,p.z),h.copy(p).normalize(),y.push(h.x,h.y,h.z),v.push(L+x,1-S),w.push(c++)}u.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){let S=u[g][w+1],M=u[g][w],T=u[g+1][w],f=u[g+1][w+1];(g!==0||a>0)&&d.push(S,M,f),(g!==n-1||l<Math.PI)&&d.push(M,T,f)}this.setIndex(d),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(y,3)),this.setAttribute("uv",new ke(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(pp(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(pp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ai(i){let t={};for(let e=0;e<i.length;e++){let n=vr(i[e]);for(let s in n)t[s]=n[s]}return t}function pp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ze.workingColorSpace}var o0={clone:vr,merge:ai},jv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jv,this.fragmentShader=Qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=Jv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dc=class extends Te{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},In=class extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var yn=class extends Ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pc=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mc=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},dr=class extends Ui{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Zt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function zr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Gl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gc=class extends Gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,o=2*e-n;break;case Fh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:a=t,l=2*n-e;break;case Fh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),y=m*m,v=y*m,g=-h*v+2*h*y-h*m,w=(1+h)*v+(-1.5-2*h)*y+(-.5+h)*m+1,S=(-1-d)*v+(1.5+d)*y+.5*m,M=d*v-d*y;for(let T=0;T!==o;++T)r[T]=g*a[u+T]+w*a[c+T]+S*a[l+T]+M*a[p+T];return r}},vc=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),p=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*p+a[l+h]*u;return r}},xc=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yc=class extends Gs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let m=(n-e)/(s-e),y=1-m;for(let v=0;v!==o;++v)r[v]=a[c+v]*y+a[l+v]*m;return r}let h=o*2,d=t-1;for(let m=0;m!==o;++m){let y=a[c+m],v=a[l+m],g=d*h+m*2,w=p[g],S=p[g+1],M=t*h+m*2,T=u[M],f=u[M+1],x=ex(n,e,w,T,s);r[m]=l0(x,y,S,f,v)}return r}};function l0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ex(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=l0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=tx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zr(e,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zr(t.times,Array),values:zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Gl(t.settings)&&(n.settings={inTangents:zr(t.settings.inTangents,Array),outTangents:zr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ya:e=this.InterpolantFactoryMethodDiscrete;break;case ec:e=this.InterpolantFactoryMethodLinear;break;case Xl:e=this.InterpolantFactoryMethodSmooth;break;case Dh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return Xl;case this.InterpolantFactoryMethodBezier:return Dh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Gl(this.settings)&&(mp(this.settings.inTangents,t),mp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Gl(this.settings)&&(gp(this.settings.inTangents,t),gp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Xg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,h=p-n,d=p+n;for(let m=0;m!==n;++m){let y=e[p+m];if(y!==e[h+m]||y!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Gl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function gp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=ec;var Vs=class extends Ei{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ya;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}};_c.prototype.ValueTypeName="color";var Mc=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}};Mc.prototype.ValueTypeName="number";var bc=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},go=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends Ei{constructor(t,e,n){super(t,e,n)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ya;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}};Sc.prototype.ValueTypeName="vector";var wc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=c.length;p<h;p+=2){let d=c[p],m=c[p+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},c0=new wc,Tc=class{constructor(t){this.manager=t!==void 0?t:c0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},vo=class extends ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lh=new Pe,vp=new q,xp=new q,xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vp.setFromMatrixPosition(t.matrixWorld),e.position.copy(vp),xp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Lh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vl=new q,Wl=new En,ts=new q,yo=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vl,Wl,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vl,Wl,ts.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Vl,Wl,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vl,Wl,ts.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ks=new q,yp=new ie,_p=new ie,Hn=class extends yo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,yp,_p),e.subVectors(_p,yp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hh=class extends xo{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}},na=class extends ea{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},pr=class extends yo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gh=class extends xo{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Oi=class extends hn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var kr=-90,Hr=1,sa=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(kr,Hr,t,e);s.layers=this.layers,this.add(s);let r=new Hn(kr,Hr,t,e);r.layers=this.layers,this.add(r);let a=new Hn(kr,Hr,t,e);a.layers=this.layers,this.add(a);let o=new Hn(kr,Hr,t,e);o.layers=this.layers,this.add(o);let l=new Hn(kr,Hr,t,e);l.layers=this.layers,this.add(l);let c=new Hn(kr,Hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,h,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ac=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bf="\\[\\]\\.:\\/",nx=new RegExp("["+bf+"]","g"),Sf="[^"+bf+"]",ix="[^"+bf.replace("\\.","")+"]",sx=/((?:WC+[\/:])*)/.source.replace("WC",Sf),rx=/(WCOD+)?/.source.replace("WCOD",ix),ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sf),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sf),lx=new RegExp("^"+sx+rx+ax+ox+"$"),cx=["material","materials","bones","map"],Vh=class{constructor(t,e,n){let s=n||Mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Mn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nx,"")}static parseTrackName(t){let e=lx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mn.Composite=Vh;Mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mn.prototype.GetterByBindingType=[Mn.prototype._getValue_direct,Mn.prototype._getValue_array,Mn.prototype._getValue_arrayElement,Mn.prototype._getValue_toArray];Mn.prototype.SetterByBindingTypeAndVersioning=[[Mn.prototype._setValue_direct,Mn.prototype._setValue_direct_setNeedsUpdate,Mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_array,Mn.prototype._setValue_array_setNeedsUpdate,Mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_arrayElement,Mn.prototype._setValue_arrayElement_setNeedsUpdate,Mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_fromArray,Mn.prototype._setValue_fromArray_setNeedsUpdate,Mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MS=new Float32Array(1);var Mp=new Pe,_o=class{constructor(t,e,n=0,s=1/0){this.ray=new Hs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Mp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mp),this}intersectObject(t,e=!0,n=[]){return Wh(t,this,n,e),n.sort(bp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wh(t[s],this,n,e);return n.sort(bp),n}};function bp(i,t){return i.distance-t.distance}function Wh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Wh(r[a],t,e,!0)}}var ra=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Rf=class Rf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Rf.prototype.isMatrix2=!0;var Xh=Rf;var Mo=class extends Zi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function wf(i,t,e,n){let s=ux(n);switch(e){case cf:return i*t;case Oc:return i*t/s.components*s.byteLength;case Bc:return i*t/s.components*s.byteLength;case qs:return i*t*2/s.components*s.byteLength;case zc:return i*t*2/s.components*s.byteLength;case uf:return i*t*3/s.components*s.byteLength;case Ji:return i*t*4/s.components*s.byteLength;case kc:return i*t*4/s.components*s.byteLength;case Eo:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Wc:return Math.max(i,16)*Math.max(t,8)/4;case Hc:case Vc:return Math.max(i,8)*Math.max(t,8)/2;case Xc:case Yc:case Kc:case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qc:case Io:case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case eu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case iu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case su:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ru:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case au:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ou:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case lu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case uu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hu:case fu:case du:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pu:case mu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lo:case gu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ux(i){switch(i){case ri:case rf:return{byteLength:1,components:1};case ca:case af:case Ci:return{byteLength:2,components:1};case Uc:case Fc:return{byteLength:2,components:4};case $i:case Nc:case zi:return{byteLength:4,components:1};case of:case lf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function I0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fx(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,p=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let u=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,u);else{p.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<p.length;d++){let m=p[h],y=p[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++h,p[h]=y)}p.length=h+1;for(let d=0,m=p.length;d<m;d++){let y=p[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,px=`#ifdef USE_ALPHAHASH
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
#endif`,mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,_x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,Ex=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fx=`#define PI 3.141592653589793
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
} // validated`,Ox=`vec3 transformedNormal = objectNormal;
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
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qx=`#ifdef USE_GRADIENTMAP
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
}`,t1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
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
#endif`,u1=`uniform sampler2D dfgLUT;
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
}`,h1=`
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b1=`#if defined( USE_POINTS_UV )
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
#endif`,S1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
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
#endif`,E1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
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
#endif`,R1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U1=`#ifdef USE_NORMALMAP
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
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J1=`float getShadowMask() {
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
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ay=`#ifdef USE_TRANSMISSION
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
#endif`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dy=`uniform sampler2D t2D;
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`uniform float backgroundBlurriness;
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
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
}`,yy=`#if DEPTH_PACKING == 3200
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
}`,_y=`#define DISTANCE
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
}`,My=`#define DISTANCE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`uniform float scale;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Cy=`#define LAMBERT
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
}`,Ry=`#define LAMBERT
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
}`,Py=`#define MATCAP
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
}`,Iy=`#define MATCAP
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
}`,Ly=`#define NORMAL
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
}`,Dy=`#define NORMAL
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
}`,Ny=`#define PHONG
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
}`,Uy=`#define PHONG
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
}`,Fy=`#define STANDARD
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
}`,Oy=`#define STANDARD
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
}`,By=`#define TOON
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
}`,zy=`#define TOON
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
}`,ky=`uniform float size;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Gy=`#include <common>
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
}`,Vy=`uniform vec3 color;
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
}`,Wy=`uniform float rotation;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:dx,alphahash_pars_fragment:px,alphamap_fragment:mx,alphamap_pars_fragment:gx,alphatest_fragment:vx,alphatest_pars_fragment:xx,aomap_fragment:yx,aomap_pars_fragment:_x,batching_pars_vertex:Mx,batching_vertex:bx,begin_vertex:Sx,beginnormal_vertex:wx,bsdfs:Tx,iridescence_fragment:Ax,bumpmap_pars_fragment:Ex,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Rx,clipping_planes_pars_vertex:Px,clipping_planes_vertex:Ix,color_fragment:Lx,color_pars_fragment:Dx,color_pars_vertex:Nx,color_vertex:Ux,common:Fx,defaultnormal_vertex:Ox,displacementmap_pars_vertex:Bx,displacementmap_vertex:zx,emissivemap_fragment:kx,emissivemap_pars_fragment:Hx,colorspace_fragment:Gx,colorspace_pars_fragment:Vx,envmap_fragment:Wx,envmap_common_pars_fragment:Xx,envmap_pars_fragment:Yx,envmap_pars_vertex:qx,envmap_physical_pars_fragment:s1,envmap_vertex:Kx,fog_vertex:Zx,fog_pars_vertex:$x,fog_fragment:Jx,fog_pars_fragment:jx,gradientmap_pars_fragment:Qx,lightmap_pars_fragment:t1,lights_lambert_fragment:e1,lights_lambert_pars_fragment:n1,lights_pars_begin:i1,lights_toon_fragment:r1,lights_toon_pars_fragment:a1,lights_phong_fragment:o1,lights_phong_pars_fragment:l1,lights_physical_fragment:c1,lights_physical_pars_fragment:u1,lights_fragment_begin:h1,lights_fragment_maps:f1,lights_fragment_end:d1,lightprobes_pars_fragment:p1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:g1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:x1,map_fragment:y1,map_pars_fragment:_1,map_particle_fragment:M1,map_particle_pars_fragment:b1,metalnessmap_fragment:S1,metalnessmap_pars_fragment:w1,morphinstance_vertex:T1,morphcolor_vertex:A1,morphnormal_vertex:E1,morphtarget_pars_vertex:C1,morphtarget_vertex:R1,normal_fragment_begin:P1,normal_fragment_maps:I1,normal_pars_fragment:L1,normal_pars_vertex:D1,normal_vertex:N1,normalmap_pars_fragment:U1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:O1,clearcoat_pars_fragment:B1,iridescence_pars_fragment:z1,opaque_fragment:k1,packing:H1,premultiplied_alpha_fragment:G1,project_vertex:V1,dithering_fragment:W1,dithering_pars_fragment:X1,roughnessmap_fragment:Y1,roughnessmap_pars_fragment:q1,shadowmap_pars_fragment:K1,shadowmap_pars_vertex:Z1,shadowmap_vertex:$1,shadowmask_pars_fragment:J1,skinbase_vertex:j1,skinning_pars_vertex:Q1,skinning_vertex:ty,skinnormal_vertex:ey,specularmap_fragment:ny,specularmap_pars_fragment:iy,tonemapping_fragment:sy,tonemapping_pars_fragment:ry,transmission_fragment:ay,transmission_pars_fragment:oy,uv_pars_fragment:ly,uv_pars_vertex:cy,uv_vertex:uy,worldpos_vertex:hy,background_vert:fy,background_frag:dy,backgroundCube_vert:py,backgroundCube_frag:my,cube_vert:gy,cube_frag:vy,depth_vert:xy,depth_frag:yy,distance_vert:_y,distance_frag:My,equirect_vert:by,equirect_frag:Sy,linedashed_vert:wy,linedashed_frag:Ty,meshbasic_vert:Ay,meshbasic_frag:Ey,meshlambert_vert:Cy,meshlambert_frag:Ry,meshmatcap_vert:Py,meshmatcap_frag:Iy,meshnormal_vert:Ly,meshnormal_frag:Dy,meshphong_vert:Ny,meshphong_frag:Uy,meshphysical_vert:Fy,meshphysical_frag:Oy,meshtoon_vert:By,meshtoon_frag:zy,points_vert:ky,points_frag:Hy,shadow_vert:Gy,shadow_frag:Vy,sprite_vert:Wy,sprite_frag:Xy},me={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},rs={basic:{uniforms:ai([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:ai([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:ai([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:ai([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:ai([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:ai([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:ai([me.points,me.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:ai([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:ai([me.common,me.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:ai([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:ai([me.sprite,me.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:ai([me.common,me.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:ai([me.lights,me.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};rs.physical={uniforms:ai([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var xu={r:0,b:0,g:0},Yy=new Pe,L0=new Ne;L0.set(-1,0,0,0,1,0,0,0,1);function qy(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,u=null,p=0,h=null;function d(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let M=w.backgroundBlurriness>0;S=t.get(S,M)}return S}function m(w){let S=!1,M=d(w);M===null?v(a,o):M&&M.isColor&&(v(M,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,S){let M=d(S);M&&M.isCubeTexture?(c===void 0&&(c=new Qt(new Oe(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:vr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,f,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yy.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(L0),c.material.toneMapped=Ze.getTransfer(M.colorSpace)!==cn,(u!==M||p!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,p=M.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Qt(new Ue(2,2),new Te({name:"BackgroundMaterial",uniforms:vr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(M.colorSpace)!==cn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||p!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,p=M.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function v(w,S){w.getRGB(xu,Mf(i)),e.buffers.color.setClear(xu.r,xu.g,xu.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(a,o)},render:m,addToRenderList:y,dispose:g}}function Ky(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(D,H,B,R,z){let V=!1,K=p(D,R,B,H);r!==K&&(r=K,c(r.object)),V=d(D,R,B,z),V&&m(D,R,B,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(D,H,B,R),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function p(D,H,B,R){let z=R.wireframe===!0,V=n[H.id];V===void 0&&(V={},n[H.id]=V);let K=D.isInstancedMesh===!0?D.id:0,vt=V[K];vt===void 0&&(vt={},V[K]=vt);let et=vt[B.id];et===void 0&&(et={},vt[B.id]=et);let U=et[z];return U===void 0&&(U=h(l()),et[z]=U),U}function h(D){let H=[],B=[],R=[];for(let z=0;z<e;z++)H[z]=0,B[z]=0,R[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:B,attributeDivisors:R,object:D,attributes:{},index:null}}function d(D,H,B,R){let z=r.attributes,V=H.attributes,K=0,vt=B.getAttributes();for(let et in vt)if(vt[et].location>=0){let P=z[et],yt=V[et];if(yt===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor)),P===void 0||P.attribute!==yt||yt&&P.data!==yt.data)return!0;K++}return r.attributesNum!==K||r.index!==R}function m(D,H,B,R){let z={},V=H.attributes,K=0,vt=B.getAttributes();for(let et in vt)if(vt[et].location>=0){let P=V[et];P===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(P=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(P=D.instanceColor));let yt={};yt.attribute=P,P&&P.data&&(yt.data=P.data),z[et]=yt,K++}r.attributes=z,r.attributesNum=K,r.index=R}function y(){let D=r.newAttributes;for(let H=0,B=D.length;H<B;H++)D[H]=0}function v(D){g(D,0)}function g(D,H){let B=r.newAttributes,R=r.enabledAttributes,z=r.attributeDivisors;B[D]=1,R[D]===0&&(i.enableVertexAttribArray(D),R[D]=1),z[D]!==H&&(i.vertexAttribDivisor(D,H),z[D]=H)}function w(){let D=r.newAttributes,H=r.enabledAttributes;for(let B=0,R=H.length;B<R;B++)H[B]!==D[B]&&(i.disableVertexAttribArray(B),H[B]=0)}function S(D,H,B,R,z,V,K){K===!0?i.vertexAttribIPointer(D,H,B,z,V):i.vertexAttribPointer(D,H,B,R,z,V)}function M(D,H,B,R){y();let z=R.attributes,V=B.getAttributes(),K=H.defaultAttributeValues;for(let vt in V){let et=V[vt];if(et.location>=0){let U=z[vt];if(U===void 0&&(vt==="instanceMatrix"&&D.instanceMatrix&&(U=D.instanceMatrix),vt==="instanceColor"&&D.instanceColor&&(U=D.instanceColor)),U!==void 0){let P=U.normalized,yt=U.itemSize,bt=t.get(U);if(bt===void 0)continue;let $=bt.buffer,lt=bt.type,ft=bt.bytesPerElement,Gt=lt===i.INT||lt===i.UNSIGNED_INT||U.gpuType===Nc;if(U.isInterleavedBufferAttribute){let Y=U.data,Vt=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,se=U.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let zt=0;zt<et.locationSize;zt++)g(et.location+zt,Y.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let zt=0;zt<et.locationSize;zt++)v(et.location+zt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let zt=0;zt<et.locationSize;zt++)S(et.location+zt,yt/et.locationSize,lt,P,Vt*ft,(se+yt/et.locationSize*zt)*ft,Gt)}else{if(U.isInstancedBufferAttribute){for(let Y=0;Y<et.locationSize;Y++)g(et.location+Y,U.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let Y=0;Y<et.locationSize;Y++)v(et.location+Y);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Y=0;Y<et.locationSize;Y++)S(et.location+Y,yt/et.locationSize,lt,P,yt*ft,yt/et.locationSize*Y*ft,Gt)}}else if(K!==void 0){let P=K[vt];if(P!==void 0)switch(P.length){case 2:i.vertexAttrib2fv(et.location,P);break;case 3:i.vertexAttrib3fv(et.location,P);break;case 4:i.vertexAttrib4fv(et.location,P);break;default:i.vertexAttrib1fv(et.location,P)}}}}w()}function T(){L();for(let D in n){let H=n[D];for(let B in H){let R=H[B];for(let z in R){let V=R[z];for(let K in V)u(V[K].object),delete V[K];delete R[z]}}delete n[D]}}function f(D){if(n[D.id]===void 0)return;let H=n[D.id];for(let B in H){let R=H[B];for(let z in R){let V=R[z];for(let K in V)u(V[K].object),delete V[K];delete R[z]}}delete n[D.id]}function x(D){for(let H in n){let B=n[H];for(let R in B){let z=B[R];if(z[D.id]===void 0)continue;let V=z[D.id];for(let K in V)u(V[K].object),delete V[K];delete z[D.id]}}}function _(D){for(let H in n){let B=n[H],R=D.isInstancedMesh===!0?D.id:0,z=B[R];if(z!==void 0){for(let V in z){let K=z[V];for(let vt in K)u(K[vt].object),delete K[vt];delete z[V]}delete B[R],Object.keys(B).length===0&&delete n[H]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:f,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:v,disableUnusedAttributes:w}}function Zy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $y(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ji&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let _=x===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ri&&x!==zi&&!_&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ce("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),f=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:f}}function Jy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new bi,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let d=p.length!==0||h||n!==0||s;return s=h,n=p.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){e=u(p,h,0)},this.setState=function(p,h,d){let m=p.clippingPlanes,y=p.clipIntersection,v=p.clipShadows,g=i.get(p);if(!s||m===null||m.length===0||r&&!v)r?u(null):c();else{let w=r?0:n,S=w*4,M=g.clippingState||null;l.value=M,M=u(m,h,S,d);for(let T=0;T!==S;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,h,d,m){let y=p!==null?p.length:0,v=null;if(y!==0){if(v=l.value,m!==!0||v===null){let g=d+y*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(v===null||v.length<g)&&(v=new Float32Array(g));for(let S=0,M=d;S!==y;++S,M+=4)a.copy(p[S]).applyMatrix4(w,o),a.normal.toArray(v,M),v[M+3]=a.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,v}}var Uo=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new no(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oe(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:_s});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===Ms&&(e.minFilter=Ln),new sa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},u0=256,jy=3,Qy=20,D0=256,N0=16,t_=3,e_=new q,n_=new Zt,_u=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sa(1,10,null),this._boxMesh=new Qt(new Oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=e_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(n_));let v=new sa(n,s,u);return v.position.copy(o),v.update(l,t),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(u0,vf(t))}_fromTexture(t,e){t.mapping===mr||t.mapping===la?this._setSize(t.image.length===0?u0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=h0(t,!1,!1),n=Math.log2(t)-jy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=h0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===mr||t.mapping===la?(this._cubemapMaterial===null&&(this._cubemapMaterial=d0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=f0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=i_(),this._integrationMaterial=s_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/N0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-t_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(D0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=r_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function h0(i,t,e){return new Uo(i,{minFilter:Ms,generateMipmaps:t,type:Ci,colorSpace:qa,depthBuffer:e})}function Fo(i,t,e){return new Te({name:i,uniforms:t,vertexShader:Ve.cube_vert,fragmentShader:e,side:jn,blending:_s,depthTest:!1,depthWrite:!1})}function i_(){return Fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${D0}u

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
	`)}function s_(){return Fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:N0}},`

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
	`)}function r_(){return Fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qy}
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
	`)}function f0(){return Fo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function d0(){return Fo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function a_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ic||d===Lc)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let y=new Uo(m.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===Ic||d===Lc,y=d===mr||d===la;if(m||y){let v=e.get(h),g=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new _u(i)),v=m?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),v.texture;if(v!==void 0)return v.texture;{let w=h.image;return m&&w&&w.height>0||y&&w&&l(w)?(n===null&&(n=new _u(i)),v=m?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function o(h,d){return d===Ic?h.mapping=mr:d===Lc&&(h.mapping=la),h}function l(h){let d=0,m=6;for(let y=0;y<m;y++)h[y]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function o_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ha("WebGLRenderer: "+n+" extension not supported."),s}}}function l_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let v in m.attributes)t.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(m){let y=m.attributes;for(let v in y)t.update(y[v],i.ARRAY_BUFFER)}function p(m){let y=m.index,v=m.attributes.position,g=0;if(v===void 0)return;let w=y!==null?y.array.length:v.array.length/3-1,S=v.count>=65535?to:Qa,M=new S(Math.ceil(w/3)*6,1),T=M.array;if(y!==null){let x=y.array;g=y.version;for(let _=0,L=0;_<w;_+=3){let C=x[_+0],D=x[_+1],H=x[_+2];T[L++]=C,T[L++]=D,T[L++]=D,T[L++]=H,T[L++]=H,T[L++]=C}}else{g=v.version;for(let x=0,_=0;x<w;x+=3){let L=x+0,C=x+1,D=x+2;T[_++]=L,T[_++]=C,T[_++]=C,T[_++]=D,T[_++]=D,T[_++]=L}}M.version=g;let f=r.get(m);f&&t.remove(f),r.set(m,M)}function h(m){let y=r.get(m);if(y){let v=m.index;v!==null&&y.version<v.version&&p(m)}else p(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function c_(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){i.drawElements(n,h,r,p*a),e.update(h,n,1)}function c(p,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,p*a,d),e.update(h,n,d))}function u(p,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,d);let y=0;for(let v=0;v<d;v++)y+=h[v];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function u_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h_(i,t,e){let n=new WeakMap,s=new sn;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==p){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let M=o.attributes.position.count*S,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let f=new Float32Array(M*T*4*p),x=new Ja(f,M,T,p);x.type=zi,x.needsUpdate=!0;let _=S*4;for(let C=0;C<p;C++){let D=v[C],H=g[C],B=w[C],R=M*T*4*C;for(let z=0;z<D.count;z++){let V=z*_;d===!0&&(s.fromBufferAttribute(D,z),f[R+V+0]=s.x,f[R+V+1]=s.y,f[R+V+2]=s.z,f[R+V+3]=0),m===!0&&(s.fromBufferAttribute(H,z),f[R+V+4]=s.x,f[R+V+5]=s.y,f[R+V+6]=s.z,f[R+V+7]=0),y===!0&&(s.fromBufferAttribute(B,z),f[R+V+8]=s.x,f[R+V+9]=s.y,f[R+V+10]=s.z,f[R+V+11]=B.itemSize===4?s.w:1)}}h={count:p,texture:x,size:new ie(M,T)},n.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function f_(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,h=t.get(c,p);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var d_={[Jh]:"LINEAR_TONE_MAPPING",[jh]:"REINHARD_TONE_MAPPING",[Qh]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[ef]:"AGX_TONE_MAPPING",[nf]:"NEUTRAL_TONE_MAPPING",[tf]:"CUSTOM_TONE_MAPPING"};function p_(i,t,e,n,s,r){let a=new Jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new hn;u.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ke([0,2,0,0,2,0],2));let p=new dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Qt(u,p),d=new pr(-1,1,1,-1,0,1),m=null,y=null,v=!1,g,w=null,S=[],M=!1;this.setSize=function(T,f){a.setSize(T,f),o!==null&&o.setSize(T,f),l!==null&&l.setSize(T,f);for(let x=0;x<S.length;x++){let _=S[x];_.setSize&&_.setSize(T,f)}},this.setEffects=function(T){S=T,M=S.length>0&&S[0].isRenderPass===!0;let f=a.width,x=a.height;S.length>0&&o===null&&(o=new Jn(f,x,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(f,x,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&S.some(L=>L.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new ys(f,x),r===!0&&(c.format=bs,c.type=gr)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let L=0;L<S.length;L++){let C=S[L];C.setSize&&C.setSize(f,x),_&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,f){if(v||T.toneMapping===Bi&&S.length===0)return!1;if(w=f,f!==null){let x=f.width,_=f.height;(a.width!==x||a.height!==_)&&this.setSize(x,_)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Bi,!0},this.hasRenderPass=function(){return M},this.end=function(T,f){T.toneMapping=g,v=!0;let x=a,_=o;for(let L=0;L<S.length;L++){let C=S[L];C.enabled!==!1&&(C.render(T,_,x,f),C.needsSwap!==!1&&(x=_,_=_===o?l:o))}if(m!==T.outputColorSpace||y!==T.toneMapping){m=T.outputColorSpace,y=T.toneMapping,p.defines={},Ze.getTransfer(m)===cn&&(p.defines.SRGB_TRANSFER="");let L=d_[y];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(w),T.render(h,d),w=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var U0=new $n,F0=new ys(1,1),O0=new io(1),B0=new Ja,z0=new sc,k0=new no,p0=[],m0=[],g0=new Float32Array(16),v0=new Float32Array(9),x0=new Float32Array(4);function fa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=p0[s];if(r===void 0&&(r=new Float32Array(s),p0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bu(i,t){let e=m0[t];e===void 0&&(e=new Int32Array(t),m0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function m_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2fv(this.addr,t),Wn(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Vn(e,t))return;i.uniform3fv(this.addr,t),Wn(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4fv(this.addr,t),Wn(e,t)}}function y_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;x0.set(n),i.uniformMatrix2fv(this.addr,!1,x0),Wn(e,n)}}function __(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;v0.set(n),i.uniformMatrix3fv(this.addr,!1,v0),Wn(e,n)}}function M_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;g0.set(n),i.uniformMatrix4fv(this.addr,!1,g0),Wn(e,n)}}function b_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2iv(this.addr,t),Wn(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3iv(this.addr,t),Wn(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4iv(this.addr,t),Wn(e,t)}}function A_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2uiv(this.addr,t),Wn(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3uiv(this.addr,t),Wn(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4uiv(this.addr,t),Wn(e,t)}}function Su(i){return i.version===0&&(i.compareFunction=df,i.needsUpdate=!0),i}function P_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Su(F0):r=U0,e.setTexture2D(t||r,s)}function I_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||z0,s)}function L_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Su(O0):r=k0,e.setTextureCube(t||r,s)}function D_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||B0,s)}function N_(i){switch(i){case 5126:return m_;case 35664:return g_;case 35665:return v_;case 35666:return x_;case 35674:return y_;case 35675:return __;case 35676:return M_;case 5124:case 35670:return b_;case 35667:case 35671:return S_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return E_;case 36295:return C_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}function U_(i,t){i.uniform1fv(this.addr,t)}function F_(i,t){let e=fa(t,this.size,2);i.uniform2fv(this.addr,e)}function O_(i,t){let e=fa(t,this.size,3);i.uniform3fv(this.addr,e)}function B_(i,t){let e=fa(t,this.size,4);i.uniform4fv(this.addr,e)}function z_(i,t){let e=fa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function k_(i,t){let e=fa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function H_(i,t){let e=fa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function G_(i,t){i.uniform1iv(this.addr,t)}function V_(i,t){i.uniform2iv(this.addr,t)}function W_(i,t){i.uniform3iv(this.addr,t)}function X_(i,t){i.uniform4iv(this.addr,t)}function Y_(i,t){i.uniform1uiv(this.addr,t)}function q_(i,t){i.uniform2uiv(this.addr,t)}function K_(i,t){i.uniform3uiv(this.addr,t)}function Z_(i,t){i.uniform4uiv(this.addr,t)}function $_(i,t,e){let n=this.cache,s=t.length,r=bu(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Su(F0):a=U0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function J_(i,t,e){let n=this.cache,s=t.length,r=bu(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||z0,r[a])}function j_(i,t,e){let n=this.cache,s=t.length,r=bu(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Su(O0):a=k0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Q_(i,t,e){let n=this.cache,s=t.length,r=bu(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||B0,r[a])}function tM(i){switch(i){case 5126:return U_;case 35664:return F_;case 35665:return O_;case 35666:return B_;case 35674:return z_;case 35675:return k_;case 35676:return H_;case 5124:case 35670:return G_;case 35667:case 35671:return V_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return Y_;case 36294:return q_;case 36295:return K_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return Q_}}var Lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=N_(e.type)}},Df=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tM(e.type)}},Nf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Pf=/(\w+)(\])?(\[|\.)?/g;function y0(i,t){i.seq.push(t),i.map[t.id]=t}function eM(i,t,e){let n=i.name,s=n.length;for(Pf.lastIndex=0;;){let r=Pf.exec(n),a=Pf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){y0(e,c===void 0?new Lf(o,i,t):new Df(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Nf(o),y0(e,p)),e=p}}}var ha=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);eM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var nM=37297,iM=0;function sM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var M0=new Ne;function rM(i){Ze._getMatrix(M0,Ze.workingColorSpace,i);let t=`mat3( ${M0.elements.map(e=>e.toFixed(4))} )`;switch(Ze.getTransfer(i)){case Ka:return[t,"LinearTransferOETF"];case cn:return[t,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function b0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sM(i.getShaderSource(t),o)}else return r}function aM(i,t){let e=rM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var oM={[Jh]:"Linear",[jh]:"Reinhard",[Qh]:"Cineon",[To]:"ACESFilmic",[ef]:"AgX",[nf]:"Neutral",[tf]:"Custom"};function lM(i,t){let e=oM[t];return e===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yu=new q;function cM(){Ze.getLuminanceCoefficients(yu);let i=yu.x.toFixed(4),t=yu.y.toFixed(4),e=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function hM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function No(i){return i!==""}function S0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function w0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uf(i){return i.replace(dM,pM)}function pM(i,t){let e=Ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uf(e)}var mM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(i){return i.replace(mM,gM)}function gM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function A0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var vM={[bo]:"SHADOWMAP_TYPE_PCF",[aa]:"SHADOWMAP_TYPE_VSM"};function xM(i){return vM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yM={[la]:"ENVMAP_MODE_REFRACTION"};function _M(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var MM={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[kp]:"ENVMAP_BLENDING_MIX",[Hp]:"ENVMAP_BLENDING_ADD"};function bM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":MM[i.combine]||"ENVMAP_BLENDING_NONE"}function SM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=xM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=_M(e),p=bM(e),h=uM(e),d=hM(r),m=s.createProgram(),y,v,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(No).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(No).join(`
`),v.length>0&&(v+=`
`)):(y=[A0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),v=[A0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Ve.tonemapping_pars_fragment:"",e.toneMapping!==Bi?lM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,aM("linearToOutputTexel",e.outputColorSpace),cM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(No).join(`
`)),a=Uf(a),a=S0(a,e),a=w0(a,e),o=Uf(o),o=S0(o,e),o=w0(o,e),a=T0(a),o=T0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",e.glslVersion===mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let w=g+y+a,S=g+v+o,M=_0(s,s.VERTEX_SHADER,w),T=_0(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function f(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",H=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(T)||"",R=D.trim(),z=H.trim(),V=B.trim(),K=!0,vt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let et=b0(s,M,"vertex"),U=b0(s,T,"fragment");Re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+et+`
`+U)}else R!==""?Ce("WebGLProgram: Program Info Log:",R):(z===""||V==="")&&(vt=!1);vt&&(C.diagnostics={runnable:K,programLog:R,vertexShader:{log:z,prefix:y},fragmentShader:{log:V,prefix:v}})}s.deleteShader(M),s.deleteShader(T),x=new ha(s,m),_=fM(s,m)}let x;this.getUniforms=function(){return x===void 0&&f(this),x};let _;this.getAttributes=function(){return _===void 0&&f(this),_};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,nM)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var wM=0,Ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Of(t),e.set(t,n)),n}},Of=class{constructor(t){this.id=wM++,this.code=t,this.usedTimes=0}};function TM(i){return i===qs||i===Io||i===Lo}function AM(i,t,e,n,s,r){let a=new Zr,o=new Ff,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,_,L,C,D,H){let B=C.fog,R=D.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=t.get(x.envMap||z,V),vt=h[x.type],et=n.precision;x.precision!==null&&(et=n.getMaxPrecision(x.precision),et!==x.precision&&Ce("WebGLProgram.getParameters:",x.precision,"not supported, using",et,"instead."));let U=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,P=U!==void 0?U.length:0,yt=0;R.morphAttributes.position!==void 0&&(yt=1),R.morphAttributes.normal!==void 0&&(yt=2),R.morphAttributes.color!==void 0&&(yt=3);let bt,$,lt,ft;if(vt){let j=rs[vt];bt=j.vertexShader,$=j.fragmentShader}else{bt=x.vertexShader,$=x.fragmentShader;let j=o.getVertexShaderStage(x),Q=o.getFragmentShaderStage(x);o.update(x,j,Q),lt=j.id,ft=Q.id}let Gt=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),Vt=D.isInstancedMesh===!0,se=D.isBatchedMesh===!0,zt=!!x.map,le=!!x.matcap,Jt=!!K,Ot=Jt&&K.isPMREMTexture===!0,Wt=!!x.aoMap,ce=!!x.lightMap,fe=!!x.bumpMap&&x.wireframe===!1,te=!!x.normalMap,re=!!x.displacementMap,kt=!!x.emissiveMap,de=!!x.metalnessMap,Kt=!!x.roughnessMap,Me=x.anisotropy>0,J=x.clearcoat>0,_e=x.diffuseRoughness>0,ye=x.dispersion>0,ne=x.retroreflectivity>0,Bt=x.iridescence>0,wt=x.sheen>0,Xt=x.transmission>0,jt=Me&&!!x.anisotropyMap,N=J&&!!x.clearcoatMap,b=J&&!!x.clearcoatNormalMap,k=J&&!!x.clearcoatRoughnessMap,at=_e&&!!x.diffuseRoughnessMap,dt=Bt&&!!x.iridescenceMap,It=Bt&&!!x.iridescenceThicknessMap,Nt=wt&&!!x.sheenColorMap,xt=wt&&!!x.sheenRoughnessMap,Et=!!x.specularMap,Lt=!!x.specularColorMap,G=!!x.specularIntensityMap,Ct=Xt&&!!x.transmissionMap,W=Xt&&!!x.thicknessMap,I=!!x.gradientMap,F=!!x.alphaMap,X=x.alphaTest>0,pt=!!x.alphaHash,Z=!!x.extensions,nt=Bi;x.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let gt=Ot?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Dt={shaderID:vt,shaderType:x.type,shaderName:x.name,vertexShader:bt,fragmentShader:$,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:ft,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:et,batching:se,batchingColor:se&&D._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&D.instanceColor!==null,instancingMorph:Vt&&D.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:le,envMap:Jt,envMapMode:Jt&&K.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?gt.length-1:null,envMapSize:Ot?gt[0].width:null,aoMap:Wt,lightMap:ce,bumpMap:fe,normalMap:te,displacementMap:re,emissiveMap:kt,normalMapObjectSpace:te&&x.normalMapType===Wp,normalMapTangentSpace:te&&x.normalMapType===ua,packedNormalMap:te&&x.normalMapType===ua&&TM(x.normalMap.format),metalnessMap:de,roughnessMap:Kt,anisotropy:Me,anisotropyMap:jt,clearcoat:J,clearcoatMap:N,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:_e,diffuseRoughnessMap:at,dispersion:ye,retroreflection:ne,iridescence:Bt,iridescenceMap:dt,iridescenceThicknessMap:It,sheen:wt,sheenColorMap:Nt,sheenRoughnessMap:xt,specularMap:Et,specularColorMap:Lt,specularIntensityMap:G,transmission:Xt,transmissionMap:Ct,thicknessMap:W,gradientMap:I,opaque:x.transparent===!1&&x.blending===oa&&x.alphaToCoverage===!1,alphaMap:F,alphaTest:X,alphaHash:pt,combine:x.combine,mapUv:zt&&d(x.map.channel),aoMapUv:Wt&&d(x.aoMap.channel),lightMapUv:ce&&d(x.lightMap.channel),bumpMapUv:fe&&d(x.bumpMap.channel),normalMapUv:te&&d(x.normalMap.channel),displacementMapUv:re&&d(x.displacementMap.channel),emissiveMapUv:kt&&d(x.emissiveMap.channel),metalnessMapUv:de&&d(x.metalnessMap.channel),roughnessMapUv:Kt&&d(x.roughnessMap.channel),anisotropyMapUv:jt&&d(x.anisotropyMap.channel),clearcoatMapUv:N&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:It&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:xt&&d(x.sheenRoughnessMap.channel),specularMapUv:Et&&d(x.specularMap.channel),specularColorMapUv:Lt&&d(x.specularColorMap.channel),specularIntensityMapUv:G&&d(x.specularIntensityMap.channel),transmissionMapUv:Ct&&d(x.transmissionMap.channel),thicknessMapUv:W&&d(x.thicknessMap.channel),alphaMapUv:F&&d(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(te||Me),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!R.attributes.uv&&(zt||F),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Y,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:yt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:H.filter(j=>j.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&Ze.getTransfer(x.map.colorSpace)===cn,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(x.emissiveMap.colorSpace)===cn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qe,flipSided:x.side===jn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Z&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Z&&x.extensions.multiDraw===!0||se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function y(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)_.push(L),_.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(v(_,x),g(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function v(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function g(x,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function w(x){let _=h[x.type],L;if(_){let C=rs[_];L=o0.clone(C.uniforms)}else L=x.uniforms;return L}function S(x,_){let L=u.get(_);return L!==void 0?++L.usedTimes:(L=new SM(i,_,x,s),c.push(L),u.set(_,L)),L}function M(x){if(--x.usedTimes===0){let _=c.indexOf(x);c[_]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function f(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:w,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:f}}function EM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function CM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function E0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function C0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,y,v,g){let w=i[t];return w===void 0?(w={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:v,group:g},i[t]=w):(w.id=h.id,w.object=h,w.geometry=d,w.material=m,w.materialVariant=a(h),w.groupOrder=y,w.renderOrder=h.renderOrder,w.z=v,w.group=g),t++,w}function l(h,d,m,y,v,g,w){w.reversedDepth===!0&&(v=-v);let S=o(h,d,m,y,v,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(h,d,m,y,v,g){let w=o(h,d,m,y,v,g);m.transmission>0?n.unshift(w):m.transparent===!0?s.unshift(w):e.unshift(w)}function u(h,d){e.length>1&&e.sort(h||CM),n.length>1&&n.sort(d||E0),s.length>1&&s.sort(d||E0)}function p(){for(let h=t,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function RM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new C0,i.set(n,[a])):s>=r.length?(a=new C0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function PM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Zt};break;case"SpotLight":e={position:new q,direction:new q,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function IM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var LM=0;function DM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function NM(i){let t=new PM,e=IM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);let s=new q,r=new Pe,a=new Pe;function o(c){let u=0,p=0,h=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let d=0,m=0,y=0,v=0,g=0,w=0,S=0,M=0,T=0,f=0,x=0,_=0,L=0,C=0;c.sort(DM);for(let H=0,B=c.length;H<B;H++){let R=c[H],z=R.color,V=R.intensity,K=R.distance,vt=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===qs?vt=R.shadow.map.texture:vt=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=z.r*V,p+=z.g*V,h+=z.b*V;else if(R.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(R.sh.coefficients[et],V);C++}else if(R.isSunLight){let et=t.get(R);if(et.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,P=e.get(R);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[m]=P,n.sunShadowMap[m]=vt;let yt=U.getViewportCount();for(let bt=0;bt<yt;bt++)n.sunShadowMatrix[y+bt]=U.getMatrix(bt),n.sunShadowCascade[y+bt]=U._cascadeData[bt];y+=yt,m++}n.sun[d]=et,d++}else if(R.isDirectionalLight){let et=t.get(R);if(et.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,P=e.get(R);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,n.directionalShadow[v]=P,n.directionalShadowMap[v]=vt,n.directionalShadowMatrix[v]=R.shadow.matrix,T++}n.directional[v]=et,v++}else if(R.isSpotLight){let et=t.get(R);et.position.setFromMatrixPosition(R.matrixWorld),et.color.copy(z).multiplyScalar(V),et.distance=K,et.coneCos=Math.cos(R.angle),et.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),et.decay=R.decay,n.spot[w]=et;let U=R.shadow;if(R.map&&(n.spotLightMap[_]=R.map,_++,U.updateMatrices(R),R.castShadow&&L++),n.spotLightMatrix[w]=U.matrix,R.castShadow){let P=e.get(R);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,n.spotShadow[w]=P,n.spotShadowMap[w]=vt,x++}w++}else if(R.isRectAreaLight){let et=t.get(R);et.color.copy(z).multiplyScalar(V),et.halfWidth.set(R.width*.5,0,0),et.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=et,S++}else if(R.isPointLight){let et=t.get(R);if(et.color.copy(R.color).multiplyScalar(R.intensity),et.distance=R.distance,et.decay=R.decay,R.castShadow){let U=R.shadow,P=e.get(R);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,P.shadowCameraNear=U.camera.near,P.shadowCameraFar=U.camera.far,n.pointShadow[g]=P,n.pointShadowMap[g]=vt,n.pointShadowMatrix[g]=R.shadow.matrix,f++}n.point[g]=et,g++}else if(R.isHemisphereLight){let et=t.get(R);et.skyColor.copy(R.color).multiplyScalar(V),et.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[M]=et,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=h;let D=n.hash;(D.sunLength!==d||D.directionalLength!==v||D.pointLength!==g||D.spotLength!==w||D.rectAreaLength!==S||D.hemiLength!==M||D.numSunShadows!==m||D.numDirectionalShadows!==T||D.numPointShadows!==f||D.numSpotShadows!==x||D.numSpotMaps!==_||D.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=v,n.spot.length=w,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=f,n.pointShadowMap.length=f,n.pointShadowMatrix.length=f,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+_-L,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=C,D.sunLength=d,D.directionalLength=v,D.pointLength=g,D.spotLength=w,D.rectAreaLength=S,D.hemiLength=M,D.numSunShadows=m,D.numDirectionalShadows=T,D.numPointShadows=f,D.numSpotShadows=x,D.numSpotMaps=_,D.numLightProbes=C,n.version=LM++)}function l(c,u){let p=0,h=0,d=0,m=0,y=0,v=0,g=u.matrixWorldInverse;for(let w=0,S=c.length;w<S;w++){let M=c[w];if(M.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),p++}else if(M.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let T=n.hemi[v];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function R0(i){let t=new NM(i),e=[],n=[],s=[];function r(p){u.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function UM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new R0(i),t.set(s,[o])):r>=a.length?(o=new R0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var FM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OM=`uniform sampler2D shadow_pass;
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
}`,BM=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],zM=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],P0=new Pe,Do=new q,If=new q;function kM(i,t,e){let n=new ns,s=new ie,r=new ie,a=new sn,o=new pc,l=new mc,c={},u=e.maxTextureSize,p={[Gn]:jn,[jn]:Gn,[Qe]:Qe},h=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:FM,fragmentShader:OM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new hn;m.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Qt(m,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let g=this.type;this.render=function(f,x,_){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||f.length===0)return;this.type===Tp&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),H=i.state;H.setBlending(_s),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let B=g!==this.type;B&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(z=>z.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,z=f.length;R<z;R++){let V=f[R],K=V.shadow;if(K===void 0){Ce("WebGLShadowMap:",V,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let vt=K.getFrameExtents();s.multiply(vt),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/vt.x),s.x=r.x*vt.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/vt.y),s.y=r.y*vt.y,K.mapSize.y=r.y));let et=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=et,K.map===null||B===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===aa){if(V.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Jn(s.x,s.y,{format:qs,type:Ci,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),K.map.texture.name=V.name+".shadowMap",K.map.depthTexture=new ys(s.x,s.y,zi),K.map.depthTexture.name=V.name+".shadowMapDepth",K.map.depthTexture.format=vs,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Kn,K.map.depthTexture.magFilter=Kn}else V.isPointLight?(K.map=new Uo(s.x),K.map.depthTexture=new io(s.x,$i)):(K.map=new Jn(s.x,s.y),K.map.depthTexture=new ys(s.x,s.y,$i)),K.map.depthTexture.name=V.name+".shadowMap",K.map.depthTexture.format=vs,this.type===bo?(K.map.depthTexture.compareFunction=et?ff:hf,K.map.depthTexture.minFilter=Ln,K.map.depthTexture.magFilter=Ln):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Kn,K.map.depthTexture.magFilter=Kn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let U=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();V.isPointLight!==!0&&K.updateMatrices(V,_);let P=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:_.layers;for(let yt=0;yt<U;yt++){let bt=K.getCamera(yt);if(V.isPointLight){let $=K.camera,lt=K.matrix,ft=V.distance||$.far;ft!==$.far&&($.far=ft,$.updateProjectionMatrix()),Do.setFromMatrixPosition(V.matrixWorld),$.position.copy(Do),If.copy($.position),If.add(BM[yt]),$.up.copy(zM[yt]),$.lookAt(If),$.updateMatrixWorld(),lt.makeTranslation(-Do.x,-Do.y,-Do.z),P0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),K._frustum.setFromProjectionMatrix(P0,$.coordinateSystem,$.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(K.map),i.clear());let $=K.getViewport(yt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),H.viewport(a)}n=K.getFrustum(yt),M(x,_,bt,V,P,this.type)}K.isPointLightShadow!==!0&&this.type===aa&&w(K,_),K.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(L,C,D)};function w(f,x){let _=t.update(y);h.defines.VSM_SAMPLES!==f.blurSamples&&(h.defines.VSM_SAMPLES=f.blurSamples,d.defines.VSM_SAMPLES=f.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),f.mapPass===null?f.mapPass=new Jn(s.x,s.y,{format:qs,type:Ci}):(f.mapPass.width!==f.map.width||f.mapPass.height!==f.map.height)&&f.mapPass.setSize(f.map.width,f.map.height),h.uniforms.shadow_pass.value=f.map.depthTexture,h.uniforms.resolution.value.set(f.map.width,f.map.height),h.uniforms.radius.value=f.radius,i.setRenderTarget(f.mapPass),i.clear(),i.renderBufferDirect(x,null,_,h,y,null),d.uniforms.shadow_pass.value=f.mapPass.texture,d.uniforms.resolution.value.set(f.map.width,f.map.height),d.uniforms.radius.value=f.radius,i.setRenderTarget(f.map),i.clear(),i.renderBufferDirect(x,null,_,d,y,null)}function S(f,x,_,L){let C=null,D=_.isPointLight===!0?f.customDistanceMaterial:f.customDepthMaterial;if(D!==void 0)C=D;else if(C=_.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=C.uuid,B=x.uuid,R=c[H];R===void 0&&(R={},c[H]=R);let z=R[B];z===void 0&&(z=C.clone(),R[B]=z,x.addEventListener("dispose",T)),C=z}if(C.visible=x.visible,C.wireframe=x.wireframe,L===aa?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:p[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=i.properties.get(C);H.light=_}return C}function M(f,x,_,L,C,D){if(f.visible===!1)return;if(f.layers.test(C)&&(f.isMesh||f.isLine||f.isPoints)&&(f.castShadow||f.receiveShadow&&D===aa)&&(!f.frustumCulled||f.intersectsFrustum(n))){f.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,f.matrixWorld);let R=t.update(f),z=f.material;if(Array.isArray(z)){let V=R.groups;for(let K=0,vt=V.length;K<vt;K++){let et=V[K],U=z[et.materialIndex];if(U&&U.visible){let P=S(f,U,L,D);f.onBeforeShadow(i,f,x,_,R,P,et),i.renderBufferDirect(_,null,R,P,f,et),f.onAfterShadow(i,f,x,_,R,P,et)}}}else if(z.visible){let V=S(f,z,L,D);f.onBeforeShadow(i,f,x,_,R,V,null),i.renderBufferDirect(_,null,R,V,f,null),f.onAfterShadow(i,f,x,_,R,V,null)}}let B=f.children;for(let R=0,z=B.length;R<z;R++)M(B[R],x,_,L,C,D)}function T(f){f.target.removeEventListener("dispose",T);for(let _ in c){let L=c[_],C=f.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function HM(i,t){function e(){let G=!1,Ct=new sn,W=null,I=new sn(0,0,0,0);return{setMask:function(F){W!==F&&!G&&(i.colorMask(F,F,F,F),W=F)},setLocked:function(F){G=F},setClear:function(F,X,pt,Z,nt){nt===!0&&(F*=Z,X*=Z,pt*=Z),Ct.set(F,X,pt,Z),I.equals(Ct)===!1&&(i.clearColor(F,X,pt,Z),I.copy(Ct))},reset:function(){G=!1,W=null,I.set(-1,0,0,0)}}}function n(){let G=!1,Ct=!1,W=null,I=null,F=null;return{setReversed:function(X){if(Ct!==X){let pt=t.get("EXT_clip_control");X?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),Ct=X;let Z=F;F=null,this.setClear(Z)}},getReversed:function(){return Ct},setTest:function(X){X?Y(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(X){W!==X&&!G&&(i.depthMask(X),W=X)},setFunc:function(X){if(Ct&&(X=t0[X]),I!==X){switch(X){case ql:i.depthFunc(i.NEVER);break;case Kl:i.depthFunc(i.ALWAYS);break;case Zl:i.depthFunc(i.LESS);break;case Wr:i.depthFunc(i.LEQUAL);break;case $l:i.depthFunc(i.EQUAL);break;case Jl:i.depthFunc(i.GEQUAL);break;case jl:i.depthFunc(i.GREATER);break;case Ql:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}I=X}},setLocked:function(X){G=X},setClear:function(X){F!==X&&(F=X,Ct&&(X=1-X),i.clearDepth(X))},reset:function(){G=!1,W=null,I=null,F=null,Ct=!1}}}function s(){let G=!1,Ct=null,W=null,I=null,F=null,X=null,pt=null,Z=null,nt=null;return{setTest:function(gt){G||(gt?Y(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(gt){Ct!==gt&&!G&&(i.stencilMask(gt),Ct=gt)},setFunc:function(gt,Dt,j){(W!==gt||I!==Dt||F!==j)&&(i.stencilFunc(gt,Dt,j),W=gt,I=Dt,F=j)},setOp:function(gt,Dt,j){(X!==gt||pt!==Dt||Z!==j)&&(i.stencilOp(gt,Dt,j),X=gt,pt=Dt,Z=j)},setLocked:function(gt){G=gt},setClear:function(gt){nt!==gt&&(i.clearStencil(gt),nt=gt)},reset:function(){G=!1,Ct=null,W=null,I=null,F=null,X=null,pt=null,Z=null,nt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},p={},h={},d=new WeakMap,m=[],y=null,v=!1,g=null,w=null,S=null,M=null,T=null,f=null,x=null,_=new Zt(0,0,0),L=0,C=!1,D=null,H=null,B=null,R=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,vt=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(vt=parseFloat(/^WebGL (\d)/.exec(et)[1]),K=vt>=1):et.indexOf("OpenGL ES")!==-1&&(vt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),K=vt>=2);let U=null,P={},yt=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),$=new sn().fromArray(yt),lt=new sn().fromArray(bt);function ft(G,Ct,W,I){let F=new Uint8Array(4),X=i.createTexture();i.bindTexture(G,X),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<W;pt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,I,0,i.RGBA,i.UNSIGNED_BYTE,F):i.texImage2D(Ct+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,F);return X}let Gt={};Gt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(i.DEPTH_TEST),a.setFunc(Wr),fe(!1),te(Yh),Y(i.CULL_FACE),Wt(_s);function Y(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function Vt(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function se(G,Ct){return h[G]!==Ct?(i.bindFramebuffer(G,Ct),h[G]=Ct,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ct),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function zt(G,Ct){let W=m,I=!1;if(G){W=d.get(Ct),W===void 0&&(W=[],d.set(Ct,W));let F=G.textures;if(W.length!==F.length||W[0]!==i.COLOR_ATTACHMENT0){for(let X=0,pt=F.length;X<pt;X++)W[X]=i.COLOR_ATTACHMENT0+X;W.length=F.length,I=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,I=!0);I&&i.drawBuffers(W)}function le(G){return y!==G?(i.useProgram(G),y=G,!0):!1}let Jt={[is]:i.FUNC_ADD,[Ap]:i.FUNC_SUBTRACT,[Ep]:i.FUNC_REVERSE_SUBTRACT};Jt[Cp]=i.MIN,Jt[Rp]=i.MAX;let Ot={[Rc]:i.ZERO,[So]:i.ONE,[Pp]:i.SRC_COLOR,[wo]:i.SRC_ALPHA,[Up]:i.SRC_ALPHA_SATURATE,[Np]:i.DST_COLOR,[Lp]:i.DST_ALPHA,[Ip]:i.ONE_MINUS_SRC_COLOR,[Zh]:i.ONE_MINUS_SRC_ALPHA,[$h]:i.ONE_MINUS_DST_COLOR,[Dp]:i.ONE_MINUS_DST_ALPHA,[Fp]:i.CONSTANT_COLOR,[Op]:i.ONE_MINUS_CONSTANT_COLOR,[Bp]:i.CONSTANT_ALPHA,[zp]:i.ONE_MINUS_CONSTANT_ALPHA};function Wt(G,Ct,W,I,F,X,pt,Z,nt,gt){if(G===_s){v===!0&&(Vt(i.BLEND),v=!1);return}if(v===!1&&(Y(i.BLEND),v=!0),G!==Cc){if(G!==g||gt!==C){if((w!==is||T!==is)&&(i.blendEquation(i.FUNC_ADD),w=is,T=is),gt)switch(G){case oa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFunc(i.ONE,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Re("WebGLState: Invalid blending: ",G);break}else switch(G){case oa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qh:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",G);break}S=null,M=null,f=null,x=null,_.set(0,0,0),L=0,g=G,C=gt}return}F=F||Ct,X=X||W,pt=pt||I,(Ct!==w||F!==T)&&(i.blendEquationSeparate(Jt[Ct],Jt[F]),w=Ct,T=F),(W!==S||I!==M||X!==f||pt!==x)&&(i.blendFuncSeparate(Ot[W],Ot[I],Ot[X],Ot[pt]),S=W,M=I,f=X,x=pt),(Z.equals(_)===!1||nt!==L)&&(i.blendColor(Z.r,Z.g,Z.b,nt),_.copy(Z),L=nt),g=G,C=!1}function ce(G,Ct){G.side===Qe?Vt(i.CULL_FACE):Y(i.CULL_FACE);let W=G.side===jn;Ct&&(W=!W),fe(W),G.blending===oa&&G.transparent===!1?Wt(_s):Wt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let I=G.stencilWrite;o.setTest(I),I&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),kt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(G){D!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),D=G)}function te(G){G!==Sp?(Y(i.CULL_FACE),G!==H&&(G===Yh?i.cullFace(i.BACK):G===wp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),H=G}function re(G){G!==B&&(K&&i.lineWidth(G),B=G)}function kt(G,Ct,W){G?(Y(i.POLYGON_OFFSET_FILL),(R!==Ct||z!==W)&&(R=Ct,z=W,a.getReversed()&&(Ct=-Ct,W=-W),i.polygonOffset(Ct,W))):Vt(i.POLYGON_OFFSET_FILL)}function de(G){G?Y(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function Kt(G){G===void 0&&(G=i.TEXTURE0+V-1),U!==G&&(i.activeTexture(G),U=G)}function Me(G,Ct,W){W===void 0&&(U===null?W=i.TEXTURE0+V-1:W=U);let I=P[W];I===void 0&&(I={type:void 0,texture:void 0},P[W]=I),(I.type!==G||I.texture!==Ct)&&(U!==W&&(i.activeTexture(W),U=W),i.bindTexture(G,Ct||Gt[G]),I.type=G,I.texture=Ct)}function J(){let G=P[U];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(G){Re("WebGLState:",G)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(G){Re("WebGLState:",G)}}function ne(){try{i.texSubImage2D(...arguments)}catch(G){Re("WebGLState:",G)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(G){Re("WebGLState:",G)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Re("WebGLState:",G)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Re("WebGLState:",G)}}function jt(){try{i.texStorage2D(...arguments)}catch(G){Re("WebGLState:",G)}}function N(){try{i.texStorage3D(...arguments)}catch(G){Re("WebGLState:",G)}}function b(){try{i.texImage2D(...arguments)}catch(G){Re("WebGLState:",G)}}function k(){try{i.texImage3D(...arguments)}catch(G){Re("WebGLState:",G)}}function at(G){return p[G]!==void 0?p[G]:i.getParameter(G)}function dt(G,Ct){p[G]!==Ct&&(i.pixelStorei(G,Ct),p[G]=Ct)}function It(G){$.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),$.copy(G))}function Nt(G){lt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),lt.copy(G))}function xt(G,Ct){let W=c.get(Ct);W===void 0&&(W=new WeakMap,c.set(Ct,W));let I=W.get(G);I===void 0&&(I=i.getUniformBlockIndex(Ct,G.name),i.uniformBlockBinding(Ct,I,I),W.set(G,I))}function Et(G,Ct,W){let F=c.get(Ct).get(G);l[F]!==W&&(i.bindBufferBase(i.UNIFORM_BUFFER,F,W),l[F]=W)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},U=null,P={},h={},l={},d=new WeakMap,m=[],y=null,v=!1,g=null,w=null,S=null,M=null,T=null,f=null,x=null,_=new Zt(0,0,0),L=0,C=!1,D=null,H=null,B=null,R=null,z=null,$.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:Vt,bindFramebuffer:se,drawBuffers:zt,useProgram:le,setBlending:Wt,setMaterial:ce,setFlipSided:fe,setCullFace:te,setLineWidth:re,setPolygonOffset:kt,setScissorTest:de,activeTexture:Kt,bindTexture:Me,unbindTexture:J,compressedTexImage2D:_e,compressedTexImage3D:ye,texImage2D:b,texImage3D:k,pixelStorei:dt,getParameter:at,updateUBOMapping:xt,uniformBlockBinding:Et,texStorage2D:jt,texStorage3D:N,texSubImage2D:ne,texSubImage3D:Bt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Xt,scissor:It,viewport:Nt,reset:Lt}}function GM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap,p=new Set,h,d=new WeakMap,m=new Set,y=new FinalizationRegistry(N=>m.delete(N)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,b){return v?new OffscreenCanvas(N,b):Za("canvas")}function w(N,b,k){let at=1,dt=jt(N);if((dt.width>k||dt.height>k)&&(at=k/Math.max(dt.width,dt.height)),at<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let It=Math.floor(at*dt.width),Nt=Math.floor(at*dt.height);h===void 0&&(h=g(It,Nt));let xt=b?g(It,Nt):h;return xt.width=It,xt.height=Nt,xt.getContext("2d").drawImage(N,0,0,It,Nt),Ce("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+It+"x"+Nt+")."),xt}else return"data"in N&&Ce("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),N;return N}function S(N){return N.generateMipmaps}function M(N){i.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function f(N,b,k,at,dt,It=!1){if(N!==null){if(i[N]!==void 0)return i[N];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Nt;at&&(Nt=t.get("EXT_texture_norm16"),Nt||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xt=b;if(b===i.RED&&(k===i.FLOAT&&(xt=i.R32F),k===i.HALF_FLOAT&&(xt=i.R16F),k===i.UNSIGNED_BYTE&&(xt=i.R8),k===i.UNSIGNED_SHORT&&Nt&&(xt=Nt.R16_EXT),k===i.SHORT&&Nt&&(xt=Nt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(xt=i.R8UI),k===i.UNSIGNED_SHORT&&(xt=i.R16UI),k===i.UNSIGNED_INT&&(xt=i.R32UI),k===i.BYTE&&(xt=i.R8I),k===i.SHORT&&(xt=i.R16I),k===i.INT&&(xt=i.R32I)),b===i.RG&&(k===i.FLOAT&&(xt=i.RG32F),k===i.HALF_FLOAT&&(xt=i.RG16F),k===i.UNSIGNED_BYTE&&(xt=i.RG8),k===i.UNSIGNED_SHORT&&Nt&&(xt=Nt.RG16_EXT),k===i.SHORT&&Nt&&(xt=Nt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(xt=i.RG8UI),k===i.UNSIGNED_SHORT&&(xt=i.RG16UI),k===i.UNSIGNED_INT&&(xt=i.RG32UI),k===i.BYTE&&(xt=i.RG8I),k===i.SHORT&&(xt=i.RG16I),k===i.INT&&(xt=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(xt=i.RGB8UI),k===i.UNSIGNED_SHORT&&(xt=i.RGB16UI),k===i.UNSIGNED_INT&&(xt=i.RGB32UI),k===i.BYTE&&(xt=i.RGB8I),k===i.SHORT&&(xt=i.RGB16I),k===i.INT&&(xt=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(xt=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(xt=i.RGBA16UI),k===i.UNSIGNED_INT&&(xt=i.RGBA32UI),k===i.BYTE&&(xt=i.RGBA8I),k===i.SHORT&&(xt=i.RGBA16I),k===i.INT&&(xt=i.RGBA32I)),b===i.RGB&&(k===i.UNSIGNED_SHORT&&Nt&&(xt=Nt.RGB16_EXT),k===i.SHORT&&Nt&&(xt=Nt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(xt=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(xt=i.R11F_G11F_B10F)),b===i.RGBA){let Et=It?Ka:Ze.getTransfer(dt);k===i.FLOAT&&(xt=i.RGBA32F),k===i.HALF_FLOAT&&(xt=i.RGBA16F),k===i.UNSIGNED_BYTE&&(xt=Et===cn?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&Nt&&(xt=Nt.RGBA16_EXT),k===i.SHORT&&Nt&&(xt=Nt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(xt=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(xt=i.RGB5_A1)}return(xt===i.R16F||xt===i.R32F||xt===i.RG16F||xt===i.RG32F||xt===i.RGBA16F||xt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function x(N,b){let k;return N?b===null||b===$i||b===gr?k=i.DEPTH24_STENCIL8:b===zi?k=i.DEPTH32F_STENCIL8:b===ca&&(k=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$i||b===gr?k=i.DEPTH_COMPONENT24:b===zi?k=i.DEPTH_COMPONENT32F:b===ca&&(k=i.DEPTH_COMPONENT16),k}function _(N,b){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Kn&&N.minFilter!==Ln?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function L(N){let b=new WeakRef(N);n.get(N).__ref=b,m.add(b),y.register(N,b,b)}function C(N){let b=n.get(N).__ref;b!==void 0&&(m.delete(b),y.unregister(b))}function D(N){B(N.target)}function H(N){R(N.target)}function B(N){N.removeEventListener("dispose",D),C(N),V(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&p.delete(N)}function R(N){N.removeEventListener("dispose",H),C(N),vt(N)}function z(){for(let N of m){let b=N.deref();b!==void 0&&(b.isRenderTarget===!0?R(b):B(b))}m.clear(),p.clear()}function V(N){let b=n.get(N);if(b.__webglInit===void 0)return;let k=N.source,at=d.get(k);if(at){let dt=at[b.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&K(N),Object.keys(at).length===0&&d.delete(k)}n.remove(N)}function K(N){let b=n.get(N);i.deleteTexture(b.__webglTexture);let k=N.source,at=d.get(k);delete at[b.__cacheKey],a.memory.textures--}function vt(N){let b=n.get(N);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=N.depthTexture;if(k&&k.renderTarget===N&&B(k),N.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(b.__webglFramebuffer[dt]))for(let It=0;It<b.__webglFramebuffer[dt].length;It++)i.deleteFramebuffer(b.__webglFramebuffer[dt][It]);else i.deleteFramebuffer(b.__webglFramebuffer[dt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[dt])}else{if(Array.isArray(b.__webglFramebuffer))for(let dt=0;dt<b.__webglFramebuffer.length;dt++)i.deleteFramebuffer(b.__webglFramebuffer[dt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let dt=0;dt<b.__webglColorRenderbuffer.length;dt++)b.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[dt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let at=N.textures;for(let dt=0,It=at.length;dt<It;dt++){let Nt=n.get(at[dt]);Nt.__webglTexture&&(i.deleteTexture(Nt.__webglTexture),a.memory.textures--),n.remove(at[dt])}n.remove(N)}let et=0;function U(){et=0}function P(){return et}function yt(N){et=N}function bt(){let N=et;return N>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),et+=1,N}function $(N){let b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.mipmapsAutoUpdate),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function lt(N,b){let k=n.get(N);if(N.isVideoTexture&&wt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&k.__version!==N.version){let at=N.image;if(at===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(k,N,b);return}}else N.isExternalTexture&&(k.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function ft(N,b){let k=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&k.__version!==N.version){ce(k,N,b);return}else N.isExternalTexture&&(k.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function Gt(N,b){let k=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&k.__version!==N.version){ce(k,N,b);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function Y(N,b){let k=n.get(N);if(N.version>0&&k.__version!==N.version){fe(k,N,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let Vt={[Di]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[tc]:i.MIRRORED_REPEAT},se={[Kn]:i.NEAREST,[Gp]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Dc]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},zt={[Yp]:i.NEVER,[df]:i.ALWAYS,[qp]:i.LESS,[hf]:i.LEQUAL,[Kp]:i.EQUAL,[ff]:i.GEQUAL,[Zp]:i.GREATER,[$p]:i.NOTEQUAL};function le(N,b){if(b.type===zi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ln||b.magFilter===Dc||b.magFilter===Ao||b.magFilter===Ms||b.minFilter===Ln||b.minFilter===Dc||b.minFilter===Ao||b.minFilter===Ms)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Vt[b.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Vt[b.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Vt[b.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,se[b.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,se[b.minFilter]),b.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,zt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Kn||b.minFilter!==Ao&&b.minFilter!==Ms||b.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Jt(N,b){let k=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",D),L(b));let at=b.source,dt=d.get(at);dt===void 0&&(dt={},d.set(at,dt));let It=$(b);if(It!==N.__cacheKey){dt[It]===void 0&&(dt[It]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),dt[It].usedTimes++;let Nt=dt[N.__cacheKey];Nt!==void 0&&(dt[N.__cacheKey].usedTimes--,Nt.usedTimes===0&&K(b)),N.__cacheKey=It,N.__webglTexture=dt[It].texture}return k}function Ot(N,b,k){return Math.floor(Math.floor(N/k)/b)}function Wt(N,b,k,at){let It=N.updateRanges;if(It.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,k,at,b.data);else{It.sort((G,Ct)=>G.start-Ct.start);let Nt=0;for(let G=1;G<It.length;G++){let Ct=It[Nt],W=It[G],I=Ct.start+Ct.count,F=Ot(W.start,b.width,4),X=Ot(Ct.start,b.width,4);W.start<=I+1&&F===X&&Ot(W.start+W.count-1,b.width,4)===F?Ct.count=Math.max(Ct.count,W.start+W.count-Ct.start):(++Nt,It[Nt]=W)}It.length=Nt+1;let xt=e.getParameter(i.UNPACK_ROW_LENGTH),Et=e.getParameter(i.UNPACK_SKIP_PIXELS),Lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let G=0,Ct=It.length;G<Ct;G++){let W=It[G],I=Math.floor(W.start/4),F=Math.ceil(W.count/4),X=I%b.width,pt=Math.floor(I/b.width),Z=F,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,X),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,X,pt,Z,nt,k,at,b.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,xt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function ce(N,b,k){let at=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(at=i.TEXTURE_3D);let dt=Jt(N,b),It=b.source;e.bindTexture(at,N.__webglTexture,i.TEXTURE0+k);let Nt=n.get(It);if(It.version!==Nt.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let nt=Ze.getPrimaries(Ze.workingColorSpace),gt=b.colorSpace===Ss?null:Ze.getPrimaries(b.colorSpace),Dt=b.colorSpace===Ss||nt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Et=w(b.image,!1,s.maxTextureSize);Et=Xt(b,Et);let Lt=r.convert(b.format,b.colorSpace),G=r.convert(b.type),Ct=f(b.internalFormat,Lt,G,b.normalized,b.colorSpace,b.isVideoTexture);le(at,b);let W,I=b.mipmaps,F=b.isVideoTexture!==!0,X=Nt.__version===void 0||dt===!0,pt=It.dataReady,Z=_(b,Et);if(b.isDepthTexture)Ct=x(b.format===bs,b.type),X&&(F?e.texStorage2D(i.TEXTURE_2D,1,Ct,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,Ct,Et.width,Et.height,0,Lt,G,null));else if(b.isDataTexture)if(I.length>0){F&&X&&e.texStorage2D(i.TEXTURE_2D,Z,Ct,I[0].width,I[0].height);for(let nt=0,gt=I.length;nt<gt;nt++)W=I[nt],F?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,Lt,G,W.data):e.texImage2D(i.TEXTURE_2D,nt,Ct,W.width,W.height,0,Lt,G,W.data);b.generateMipmaps=!1}else F?(X&&e.texStorage2D(i.TEXTURE_2D,Z,Ct,Et.width,Et.height),pt&&Wt(b,Et,Lt,G)):e.texImage2D(i.TEXTURE_2D,0,Ct,Et.width,Et.height,0,Lt,G,Et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&X&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Z,Ct,I[0].width,I[0].height,Et.depth);for(let nt=0,gt=I.length;nt<gt;nt++)if(W=I[nt],b.format!==Ji)if(Lt!==null)if(F){if(pt)if(b.layerUpdates.size>0){let Dt=wf(W.width,W.height,b.format,b.type);for(let j of b.layerUpdates){let Q=W.data.subarray(j*Dt/W.data.BYTES_PER_ELEMENT,(j+1)*Dt/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,j,W.width,W.height,1,Lt,Q)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Et.depth,Lt,W.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Ct,W.width,W.height,Et.depth,0,W.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Et.depth,Lt,G,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Ct,W.width,W.height,Et.depth,0,Lt,G,W.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{F&&X&&e.texStorage2D(i.TEXTURE_2D,Z,Ct,I[0].width,I[0].height);for(let nt=0,gt=I.length;nt<gt;nt++)W=I[nt],b.format!==Ji?Lt!==null?F?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,Lt,W.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Ct,W.width,W.height,0,W.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,Lt,G,W.data):e.texImage2D(i.TEXTURE_2D,nt,Ct,W.width,W.height,0,Lt,G,W.data)}else if(b.isDataArrayTexture)if(F){if(X&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Z,Ct,Et.width,Et.height,Et.depth),pt)if(b.layerUpdates.size>0){let nt=wf(Et.width,Et.height,b.format,b.type);for(let gt of b.layerUpdates){let Dt=Et.data.subarray(gt*nt/Et.data.BYTES_PER_ELEMENT,(gt+1)*nt/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,Et.width,Et.height,1,Lt,G,Dt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Lt,G,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,Et.width,Et.height,Et.depth,0,Lt,G,Et.data);else if(b.isData3DTexture)F?(X&&e.texStorage3D(i.TEXTURE_3D,Z,Ct,Et.width,Et.height,Et.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Lt,G,Et.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,Et.width,Et.height,Et.depth,0,Lt,G,Et.data);else if(b.isFramebufferTexture){if(X)if(F)e.texStorage2D(i.TEXTURE_2D,Z,Ct,Et.width,Et.height);else{let nt=Et.width,gt=Et.height;for(let Dt=0;Dt<Z;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Ct,nt,gt,0,Lt,G,null),nt>>=1,gt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let nt=i.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),Et.parentNode!==nt){nt.appendChild(Et),p.add(b),nt.onpaint=gt=>{let Dt=gt.changedElements;for(let j of p)Dt.includes(j.image)&&(j.needsUpdate=!0)},nt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Et);else{let Dt=i.RGBA,j=i.RGBA,Q=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Dt,j,Q,Et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(I.length>0){if(F&&X){let nt=jt(I[0]);e.texStorage2D(i.TEXTURE_2D,Z,Ct,nt.width,nt.height)}for(let nt=0,gt=I.length;nt<gt;nt++)W=I[nt],F?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Lt,G,W):e.texImage2D(i.TEXTURE_2D,nt,Ct,Lt,G,W);b.generateMipmaps=!1}else if(F){if(X){let nt=jt(Et);e.texStorage2D(i.TEXTURE_2D,Z,Ct,nt.width,nt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,G,Et)}else e.texImage2D(i.TEXTURE_2D,0,Ct,Lt,G,Et);S(b)&&b.mipmapsAutoUpdate===!0&&M(at),Nt.__version=It.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function fe(N,b,k){if(b.image.length!==6)return;let at=Jt(N,b),dt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+k);let It=n.get(dt);if(dt.version!==It.__version||at===!0){e.activeTexture(i.TEXTURE0+k);let Nt=Ze.getPrimaries(Ze.workingColorSpace),xt=b.colorSpace===Ss?null:Ze.getPrimaries(b.colorSpace),Et=b.colorSpace===Ss||Nt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Lt=b.isCompressedTexture||b.image[0].isCompressedTexture,G=b.image[0]&&b.image[0].isDataTexture,Ct=[];for(let j=0;j<6;j++)!Lt&&!G?Ct[j]=w(b.image[j],!0,s.maxCubemapSize):Ct[j]=G?b.image[j].image:b.image[j],Ct[j]=Xt(b,Ct[j]);let W=Ct[0],I=r.convert(b.format,b.colorSpace),F=r.convert(b.type),X=f(b.internalFormat,I,F,b.normalized,b.colorSpace),pt=b.isVideoTexture!==!0,Z=It.__version===void 0||at===!0,nt=dt.dataReady,gt=_(b,W);le(i.TEXTURE_CUBE_MAP,b);let Dt;if(b.isDepthTexture){if(X=x(b.format===bs,b.type),Z)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,X,W.width,W.height);else for(let j=0;j<6;j++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,X,W.width,W.height,0,I,F,null)}else if(Lt){pt&&Z&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,X,W.width,W.height);for(let j=0;j<6;j++){Dt=Ct[j].mipmaps;for(let Q=0;Q<Dt.length;Q++){let _t=Dt[Q];b.format!==Ji?I!==null?pt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q,0,0,_t.width,_t.height,I,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q,X,_t.width,_t.height,0,_t.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q,0,0,_t.width,_t.height,I,F,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q,X,_t.width,_t.height,0,I,F,_t.data)}}}else{if(Dt=b.mipmaps,pt&&Z){Dt.length>0&&gt++;let j=jt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,X,j.width,j.height)}for(let j=0;j<6;j++)if(G){pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ct[j].width,Ct[j].height,I,F,Ct[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,X,Ct[j].width,Ct[j].height,0,I,F,Ct[j].data);for(let Q=0;Q<Dt.length;Q++){let it=Dt[Q].image[j].image;pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q+1,0,0,it.width,it.height,I,F,it.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q+1,X,it.width,it.height,0,I,F,it.data)}}else{pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,I,F,Ct[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,X,I,F,Ct[j]);for(let Q=0;Q<Dt.length;Q++){let _t=Dt[Q];pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q+1,0,0,I,F,_t.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q+1,X,I,F,_t.image[j])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),It.__version=dt.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function te(N,b,k,at,dt,It){let Nt=r.convert(k.format,k.colorSpace),xt=r.convert(k.type),Et=f(k.internalFormat,Nt,xt,k.normalized,k.colorSpace),Lt=n.get(b),G=n.get(k);if(G.__renderTarget=b,!Lt.__hasExternalTextures){let Ct=Math.max(1,b.width>>It),W=Math.max(1,b.height>>It);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,It,Et,Ct,W,b.depth,0,Nt,xt,null):e.texImage2D(dt,It,Et,Ct,W,0,Nt,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,dt,G.__webglTexture,0,ne(b)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,dt,G.__webglTexture,It),e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(N,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,N),b.depthBuffer){let at=b.depthTexture,dt=at&&at.isDepthTexture?at.type:null,It=x(b.stencilBuffer,dt),Nt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(b),It,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(b),It,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,It,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,N)}else{let at=b.textures;for(let dt=0;dt<at.length;dt++){let It=at[dt],Nt=r.convert(It.format,It.colorSpace),xt=r.convert(It.type),Et=f(It.internalFormat,Nt,xt,It.normalized,It.colorSpace);Bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(b),Et,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(b),Et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Et,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(N,b,k){let at=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(b.depthTexture);dt.__renderTarget=b;let It=at?b.depthTexture.image[0]:b.depthTexture.image;(!dt.__webglTexture||It.width!==b.width||It.height!==b.height)&&(It.width=b.width,It.height=b.height,b.depthTexture.needsUpdate=!0),at?Y(b.depthTexture,0):lt(b.depthTexture,0);let Nt=dt.__webglTexture,xt=ne(b),Et=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,Lt=b.depthTexture.format===bs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===vs)Bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,Et,Nt,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,Et,Nt,0);else if(b.depthTexture.format===bs)Bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,Et,Nt,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,Et,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(N){let b=n.get(N),k=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){let at=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),at){let dt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,at.removeEventListener("dispose",dt)};at.addEventListener("dispose",dt),b.__depthDisposeCallback=dt}b.__boundDepthTexture=at}if(N.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let at=0;at<6;at++)kt(b.__webglFramebuffer[at],N,at);else N.texture.mipmaps.length>0?kt(b.__webglFramebuffer[0],N,0):kt(b.__webglFramebuffer,N,0);else if(k){b.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[at]),b.__webglDepthbuffer[at]===void 0)b.__webglDepthbuffer[at]=i.createRenderbuffer(),re(b.__webglDepthbuffer[at],N,!1);else{let dt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=b.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,It)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),re(b.__webglDepthbuffer,N,!1);else{let dt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,It)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(N,b,k){let at=n.get(N);b!==void 0&&te(at.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&de(N)}function Me(N){let b=N.texture,k=n.get(N),at=n.get(b);N.addEventListener("dispose",H),L(N);let dt=N.textures,It=N.isWebGLCubeRenderTarget===!0,Nt=dt.length>1;if(Nt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=b.version,a.memory.textures++),It){k.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(b.mipmaps.length>0){k.__webglFramebuffer[xt]=[];for(let Et=0;Et<b.mipmaps.length;Et++)k.__webglFramebuffer[xt][Et]=i.createFramebuffer()}else k.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let xt=0;xt<b.mipmaps.length;xt++)k.__webglFramebuffer[xt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let xt=0,Et=dt.length;xt<Et;xt++){let Lt=n.get(dt[xt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Bt(N)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let xt=0;xt<dt.length;xt++){let Et=dt[xt];k.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[xt]);let Lt=r.convert(Et.format,Et.colorSpace),G=r.convert(Et.type),Ct=f(Et.internalFormat,Lt,G,Et.normalized,Et.colorSpace,N.isXRRenderTarget===!0),W=ne(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,Ct,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,k.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),re(k.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(It){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),le(i.TEXTURE_CUBE_MAP,b);for(let xt=0;xt<6;xt++)if(b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)te(k.__webglFramebuffer[xt][Et],N,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else te(k.__webglFramebuffer[xt],N,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);S(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let xt=0,Et=dt.length;xt<Et;xt++){let Lt=dt[xt],G=n.get(Lt),Ct=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ct=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,G.__webglTexture),le(Ct,Lt),te(k.__webglFramebuffer,N,Lt,i.COLOR_ATTACHMENT0+xt,Ct,0),S(Lt)&&M(Ct)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(xt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,at.__webglTexture),le(xt,b),b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)te(k.__webglFramebuffer[Et],N,b,i.COLOR_ATTACHMENT0,xt,Et);else te(k.__webglFramebuffer,N,b,i.COLOR_ATTACHMENT0,xt,0);S(b)?M(xt):b.mipmaps.length>0&&i.texParameteri(xt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&de(N)}function J(N){let b=N.textures;for(let k=0,at=b.length;k<at;k++){let dt=b[k];if(S(dt)&&dt.mipmapsAutoUpdate===!0){let It=T(N),Nt=n.get(dt).__webglTexture;e.bindTexture(It,Nt),M(It),e.unbindTexture()}}}let _e=[];function ye(N){if(N.samples>0){if(Bt(N)===!1){let b=N.textures,k=N.width,at=N.height,dt=i.COLOR_BUFFER_BIT,It=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(N),xt=b.length>1;if(xt)for(let Lt=0;Lt<b.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Lt=0;Lt<b.length;Lt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Lt]);let G=n.get(b[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,k,at,0,0,k,at,dt,i.NEAREST),l===!0&&(_e.length=0,_e.push(i.COLOR_ATTACHMENT0+Lt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&_e.push(It),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Lt=0;Lt<b.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Lt]);let G=n.get(b[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let b=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ne(N){return Math.min(s.maxSamples,N.samples)}function Bt(N){let b=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(N){let b=a.render.frame;u.get(N)!==b&&(u.set(N,b),N.update())}function Xt(N,b){let k=N.colorSpace,at=N.format,dt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||k!==qa&&k!==Ss&&(Ze.getTransfer(k)===cn?(at!==Ji||dt!==ri)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",k)),b}function jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=U,this.getTextureUnits=P,this.setTextureUnits=yt,this.setTexture2D=lt,this.setTexture2DArray=ft,this.setTexture3D=Gt,this.setTextureCube=Y,this.rebindTextures=Kt,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Bt,this.dispose=z}function VM(i,t){function e(n,s=Ss){let r,a=Ze.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rf)return i.BYTE;if(n===af)return i.SHORT;if(n===ca)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===zi)return i.FLOAT;if(n===Ci)return i.HALF_FLOAT;if(n===cf)return i.ALPHA;if(n===uf)return i.RGB;if(n===Ji)return i.RGBA;if(n===vs)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===Oc)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===qs)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===Eo||n===Co||n===Ro||n===Po)if(a===cn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===Yc||n===qc||n===Kc||n===Zc||n===Io||n===$c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===Yc)return a===cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qc)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kc)return r.COMPRESSED_R11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Io)return r.COMPRESSED_RG11_EAC;if(n===$c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jc||n===jc||n===Qc||n===tu||n===eu||n===nu||n===iu||n===su||n===ru||n===au||n===ou||n===lu||n===cu||n===uu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jc)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tu)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eu)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nu)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===iu)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===su)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ru)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===au)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ou)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lu)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cu)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uu)return a===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hu||n===fu||n===du)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hu)return a===cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===du)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pu||n===mu||n===Lo||n===gu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var WM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XM=`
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

}`,Bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new so(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Te({vertexShader:WM,fragmentShader:XM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zf=class extends Zi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,h=null,d=null,m=null,y=typeof XRWebGLBinding<"u",v=new Bf,g={},w=e.getContextAttributes(),S=null,M=null,T=[],f=[],x=new ie,_=null,L=null,C=new Hn;C.viewport=new sn;let D=new Hn;D.viewport=new sn;let H=[C,D],B=new Ac,R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let lt=T[$];return lt===void 0&&(lt=new $r,T[$]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function($){let lt=T[$];return lt===void 0&&(lt=new $r,T[$]=lt),lt.getGripSpace()},this.getHand=function($){let lt=T[$];return lt===void 0&&(lt=new $r,T[$]=lt),lt.getHandSpace()};function V($){let lt=f.indexOf($.inputSource);if(lt===-1)return;let ft=T[lt];ft!==void 0&&(ft.update($.inputSource,$.frame,c||a),ft.dispatchEvent({type:$.type,data:$.inputSource}))}function K(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",vt);for(let $=0;$<T.length;$++){let lt=f[$];lt!==null&&(f[$]=null,T[$].disconnect(lt))}R=null,z=null,v.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(S),d=null,h=null,p=null,s=null,M=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(x.width,x.height,!1),L!==null){let $=L.camera;$.fov=L.fov,$.zoom=L.zoom,$.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",K),s.addEventListener("inputsourceschange",vt),w.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Gt=null,Y=null;w.depth&&(Y=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=w.stencil?bs:vs,Gt=w.stencil?gr:$i);let Vt={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(Vt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Jn(h.textureWidth,h.textureHeight,{format:Ji,type:ri,depthTexture:new ys(h.textureWidth,h.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ft={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Jn(d.framebufferWidth,d.framebufferHeight,{format:Ji,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function vt($){for(let lt=0;lt<$.removed.length;lt++){let ft=$.removed[lt],Gt=f.indexOf(ft);Gt>=0&&(f[Gt]=null,T[Gt].disconnect(ft))}for(let lt=0;lt<$.added.length;lt++){let ft=$.added[lt],Gt=f.indexOf(ft);if(Gt===-1){for(let Vt=0;Vt<T.length;Vt++)if(Vt>=f.length){f.push(ft),Gt=Vt;break}else if(f[Vt]===null){f[Vt]=ft,Gt=Vt;break}if(Gt===-1)break}let Y=T[Gt];Y&&Y.connect(ft)}}function et($,lt){lt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(lt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let lt=$.near,ft=$.far;v.texture!==null&&(v.depthNear>0&&(lt=v.depthNear),v.depthFar>0&&(ft=v.depthFar)),B.near=D.near=C.near=lt,B.far=D.far=C.far=ft,(R!==B.near||z!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),R=B.near,z=B.far),B.layers.mask=$.layers.mask|6,C.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;let Gt=$.parent,Y=B.cameras;et(B,Gt);for(let Vt=0;Vt<Y.length;Vt++)et(Y[Vt],Gt);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&$.isPerspectiveCamera&&(L={camera:$,fov:$.fov,zoom:$.zoom}),U($,B,Gt)};function U($,lt,ft){ft===null?$.matrix.copy(lt.matrixWorld):($.matrix.copy(ft.matrixWorld),$.matrix.invert(),$.matrix.multiply(lt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(lt.projectionMatrix),$.projectionMatrixInverse.copy(lt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=qr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(B)},this.getCameraTexture=function($){return g[$]};let P=null;function yt($,lt){if(u=lt.getViewerPose(c||a),m=lt,u!==null){let ft=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Gt=!1;ft.length!==B.cameras.length&&(B.cameras.length=0,Gt=!0);for(let zt=0;zt<ft.length;zt++){let le=ft[zt],Jt=null;if(d!==null)Jt=d.getViewport(le);else{let Wt=p.getViewSubImage(h,le);Jt=Wt.viewport,zt===0&&(t.setRenderTargetTextures(M,Wt.colorTexture,Wt.depthStencilTexture),t.setRenderTarget(M))}let Ot=H[zt];Ot===void 0&&(Ot=new Hn,Ot.layers.enable(zt),Ot.viewport=new sn,H[zt]=Ot),Ot.matrix.fromArray(le.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(le.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),zt===0&&(B.matrix.copy(Ot.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Gt===!0&&B.cameras.push(Ot)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let zt=p.getDepthInformation(ft[0]);zt&&zt.isValid&&zt.texture&&v.init(zt,s.renderState)}if(Y&&Y.includes("camera-access")&&y){t.state.unbindTexture(),p=n.getBinding();for(let zt=0;zt<ft.length;zt++){let le=ft[zt].camera;if(le){let Jt=g[le];Jt||(Jt=new so,g[le]=Jt);let Ot=p.getCameraImage(le);Jt.sourceTexture=Ot}}}}for(let ft=0;ft<T.length;ft++){let Gt=f[ft],Y=T[ft];Gt!==null&&Y!==void 0&&Y.update(Gt,lt,c||a)}P&&P($,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),m=null}let bt=new I0;bt.setAnimationLoop(yt),this.setAnimationLoop=function($){P=$},this.dispose=function(){}}},YM=new Pe,H0=new Ne;H0.set(-1,0,0,0,1,0,0,0,1);function qM(i,t){function e(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,Mf(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,w,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(v,g):g.isMeshLambertMaterial?(r(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(v,g),p(v,g)):g.isMeshPhongMaterial?(r(v,g),u(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(v,g),h(v,g),g.isMeshPhysicalMaterial&&d(v,g,M)):g.isMeshMatcapMaterial?(r(v,g),m(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),y(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,w,S):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,e(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===jn&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,e(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===jn&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,e(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,e(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let w=t.get(g),S=w.envMap,M=w.envMapRotation;S&&(v.envMap.value=S,v.envMapRotation.value.setFromMatrix4(YM.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(H0),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,w,S){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*w,v.scale.value=S*.5,g.map&&(v.map.value=g.map,e(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function p(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function h(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function d(v,g,w){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jn&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=w.texture,v.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function y(v,g){let w=t.get(g).light;v.referencePosition.value.setFromMatrixPosition(w.matrixWorld),v.nearDistance.value=w.shadow.camera.near,v.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function KM(i,t,e,n){let s={},r={};function a(w,S){let M=S.program;n.uniformBlockBinding(w,M,s[w.id])}function o(w,S){let M=s[w.id];M===void 0&&(m(w),M=l(w),s[w.id]=M,w.addEventListener("dispose",v));let T=S.program;n.updateUBOMapping(w,T);let f=t.render.frame;r[w.id]!==f&&(c(w),r[w.id]=f)}function l(w){let S=i.createBuffer(),M=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(w){let S=s[w.id],M=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let f=0,x=M.length;f<x;f++){let _=M[f];if(Array.isArray(_))for(let L=0,C=_.length;L<C;L++)u(_[L],f,L,T);else u(_,f,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,S,M,T){if(h(w,S,M,T)===!0){let f=w.__offset,x=w.value;if(Array.isArray(x)){let _=0;for(let L=0;L<x.length;L++){let C=x[L],D=y(C,!0);p(C,w.__data,_),_+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,f,w.__data)}}function p(w,S,M){typeof w=="number"||typeof w=="boolean"?S[M]=w:w.isMatrix3?(S[M]=w.elements[0],S[M+1]=w.elements[1],S[M+2]=w.elements[2],S[M+3]=0,S[M+4]=w.elements[3],S[M+5]=w.elements[4],S[M+6]=w.elements[5],S[M+7]=0,S[M+8]=w.elements[6],S[M+9]=w.elements[7],S[M+10]=w.elements[8],S[M+11]=0):ArrayBuffer.isView(w)?S.set(w.subarray(0,S.length-M),M):w.toArray(S,M)}function h(w,S,M,T){let f=w.value,x=S+"_"+M;if(Array.isArray(f)){T[x]===void 0&&(T[x]=[]);let _=T[x],L=!1;for(let C=0;C<f.length;C++)d(f[C],_,C)===!0&&(L=!0);return L}return d(f,T,x)}function d(w,S,M){if(S[M]===void 0)return typeof w=="number"||typeof w=="boolean"?S[M]=w:ArrayBuffer.isView(w)?S[M]=w.slice():S[M]=w.clone(),!0;{let T=S[M];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return S[M]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(T.equals(w)===!1)return T.copy(w),!0}}return!1}function m(w){let S=w.uniforms,M=0,T=16;for(let x=0,_=S.length;x<_;x++){let L=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,D=L.length;C<D;C++){let H=L[C],B=Array.isArray(H.value)?H.value:[H.value],R=Array.isArray(S[x])||Array.isArray(H.value),z=M;for(let K=0,vt=B.length;K<vt;K++){let et=B[K],U=y(et,R),P=M%T,yt=P%U.boundary,bt=P+yt;M+=yt,bt!==0&&T-bt<U.storage&&(M+=T-bt),K===0&&(z=M),M+=U.storage}let V=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new V((M-z)/Float32Array.BYTES_PER_ELEMENT),H.__offset=z}}let f=M%T;return f>0&&(M+=T-f),w.__size=M,w.__cache={},this}function y(w,S){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=16,M.storage=48):w.isMatrix4?(M.boundary=16,M.storage=64):w.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(M.boundary=16,M.storage=w.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",w),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(w){let S=w.target;S.removeEventListener("dispose",v),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:g}}var ZM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function $M(){return ss===null&&(ss=new ur(ZM,16,16,qs,Ci),ss.name="DFG_LUT",ss.minFilter=Ln,ss.magFilter=Ln,ss.wrapS=Si,ss.wrapT=Si,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var Mu=class{constructor(t={}){let{canvas:e=Jp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ri}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=d,v=new Set([kc,zc,Bc]),g=new Set([ri,$i,ca,gr,Uc,Fc]),w=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,f=null,x=[],_=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,H=null,B=null,R=null,z=null;this._outputColorSpace=en;let V=0,K=0,vt=null,et=-1,U=null,P=new sn,yt=new sn,bt=null,$=new Zt(0),lt=0,ft=e.width,Gt=e.height,Y=1,Vt=null,se=null,zt=new sn(0,0,ft,Gt),le=new sn(0,0,ft,Gt),Jt=!1,Ot=new ns,Wt=new ac,ce=!1,fe=!1,te=new Pe,re=new q,kt=new sn,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function Me(){return vt===null?Y:1}let J=n;function _e(E,st){return e.getContext(E,st)}let ye,ne,Bt,wt,Xt,jt,N,b,k,at,dt,It,Nt,xt,Et,Lt,G,Ct,W,I,F,X,pt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",j,!1),J===null){let st="webgl2";if(J=_e(st,E),J===null)throw _e(st)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Z()}catch(E){throw e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",j,!1),Re("WebGLRenderer: "+E.message),E}function Z(){ye=new o_(J),ye.init(),F=new VM(J,ye),ne=new $y(J,ye,t,F),Bt=new HM(J,ye),ne.reversedDepthBuffer&&h&&Bt.buffers.depth.setReversed(!0),B=J.createFramebuffer(),R=J.createFramebuffer(),z=J.createFramebuffer(),wt=new u_(J),Xt=new EM,jt=new GM(J,ye,Bt,Xt,ne,F,wt),N=new a_(C),b=new fx(J),X=new Ky(J,b),k=new l_(J,b,wt,X),at=new f_(J,k,b,X,wt),Ct=new h_(J,ne,jt),Et=new Jy(Xt),dt=new AM(C,N,ye,ne,X,Et),It=new qM(C,Xt),Nt=new RM,xt=new UM(ye),G=new qy(C,N,Bt,at,m,l),Lt=new kM(C,at,ne),pt=new KM(J,wt,ne,Bt),W=new Zy(J,ye,wt),I=new c_(J,ye,wt),wt.programs=dt.programs,C.capabilities=ne,C.extensions=ye,C.properties=Xt,C.renderLists=Nt,C.shadowMap=Lt,C.state=Bt,C.info=wt}y!==ri&&(L=new p_(y,e.width,e.height,o,s,r));let nt=new zf(C,J);this.xr=nt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let E=ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E!==void 0&&(Y=E,this.setSize(ft,Gt,!1))},this.getSize=function(E){return E.set(ft,Gt)},this.setSize=function(E,st,mt=!0){if(nt.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=E,Gt=st,e.width=Math.floor(E*Y),e.height=Math.floor(st*Y),mt===!0&&(e.style.width=E+"px",e.style.height=st+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,st)},this.getDrawingBufferSize=function(E){return E.set(ft*Y,Gt*Y).floor()},this.setDrawingBufferSize=function(E,st,mt){ft=E,Gt=st,Y=mt,e.width=Math.floor(E*mt),e.height=Math.floor(st*mt),this.setViewport(0,0,E,st)},this.setEffects=function(E){if(y===ri){Re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let st=0;st<E.length;st++)if(E[st].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(zt)},this.setViewport=function(E,st,mt,St){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,st,mt,St),Bt.viewport(P.copy(zt).multiplyScalar(Me()).round())},this.getScissor=function(E){return E.copy(le)},this.setScissor=function(E,st,mt,St){E.isVector4?le.set(E.x,E.y,E.z,E.w):le.set(E,st,mt,St),Bt.scissor(yt.copy(le).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(E){Bt.setScissorTest(Jt=E)},this.setOpaqueSort=function(E){Vt=E},this.setTransparentSort=function(E){se=E},this.getClearColor=function(E){return E.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(E=!0,st=!0,mt=!0){let St=0;if(E){let Tt=!1;if(vt!==null){let ae=vt.texture.format;Tt=v.has(ae)}if(Tt){let ae=vt.texture.type,ge=g.has(ae),oe=G.getClearColor(),he=G.getClearAlpha(),be=oe.r,Ie=oe.g,Ye=oe.b;ge?(w[0]=be,w[1]=Ie,w[2]=Ye,w[3]=he,J.clearBufferuiv(J.COLOR,0,w)):(S[0]=be,S[1]=Ie,S[2]=Ye,S[3]=he,J.clearBufferiv(J.COLOR,0,S))}else St|=J.COLOR_BUFFER_BIT}st&&(St|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(St|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),St!==0&&J.clear(St)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),H=E},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",j,!1),G.dispose(),Nt.dispose(),xt.dispose(),jt.dispose(),Xt.dispose(),N.dispose(),at.dispose(),k.dispose(),X.dispose(),pt.dispose(),dt.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Pt),nt.removeEventListener("sessionend",Mt),tt.stop()};function gt(E){E.preventDefault(),$a("WebGLRenderer: Context Lost."),D=!0}function Dt(){$a("WebGLRenderer: Context Restored."),D=!1;let E=wt.autoReset,st=Lt.enabled,mt=Lt.autoUpdate,St=Lt.needsUpdate,Tt=Lt.type;Z(),wt.autoReset=E,Lt.enabled=st,Lt.autoUpdate=mt,Lt.needsUpdate=St,Lt.type=Tt}function j(E){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){let st=E.target;st.removeEventListener("dispose",Q),_t(st)}function _t(E){it(E),Xt.remove(E)}function it(E){let st=Xt.get(E).programs;st!==void 0&&(st.forEach(function(mt){dt.releaseProgram(mt)}),E.isShaderMaterial&&dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,st,mt,St,Tt,ae){st===null&&(st=de);let ge=Tt.isMesh&&Tt.matrixWorld.determinantAffine()<0,oe=on(E,st,mt,St,Tt);Bt.setMaterial(St,ge);let he=mt.index,be=1;if(St.wireframe===!0){if(he=k.getWireframeAttribute(mt),he===void 0)return;be=2}let Ie=mt.drawRange,Ye=mt.attributes.position,xe=Ie.start*be,Fe=(Ie.start+Ie.count)*be;ae!==null&&(xe=Math.max(xe,ae.start*be),Fe=Math.min(Fe,(ae.start+ae.count)*be)),he!==null?(xe=Math.max(xe,0),Fe=Math.min(Fe,he.count)):Ye!=null&&(xe=Math.max(xe,0),Fe=Math.min(Fe,Ye.count));let Tn=Fe-xe;if(Tn<0||Tn===1/0)return;X.setup(Tt,St,oe,mt,he);let un,Le=W;if(he!==null&&(un=b.get(he),Le=I,Le.setIndex(un)),Tt.isMesh)St.wireframe===!0?(Bt.setLineWidth(St.wireframeLinewidth*Me()),Le.setMode(J.LINES)):Le.setMode(J.TRIANGLES);else if(Tt.isLine){let Yn=St.linewidth;Yn===void 0&&(Yn=1),Bt.setLineWidth(Yn*Me()),Tt.isLineSegments?Le.setMode(J.LINES):Tt.isLineLoop?Le.setMode(J.LINE_LOOP):Le.setMode(J.LINE_STRIP)}else Tt.isPoints?Le.setMode(J.POINTS):Tt.isSprite&&Le.setMode(J.TRIANGLES);if(Tt.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Le.renderMultiDraw(Tt._multiDrawStarts,Tt._multiDrawCounts,Tt._multiDrawCount);else{let Yn=Tt._multiDrawStarts,ve=Tt._multiDrawCounts,On=Tt._multiDrawCount,He=he?b.get(he).bytesPerElement:1,ki=Xt.get(St).currentProgram.getUniforms();for(let Bn=0;Bn<On;Bn++)ki.setValue(J,"_gl_DrawID",Bn),Le.render(Yn[Bn]/He,ve[Bn])}else if(Tt.isInstancedMesh)Le.renderInstances(xe,Tn,Tt.count);else if(mt.isInstancedBufferGeometry){let Yn=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,ve=Math.min(mt.instanceCount,Yn);Le.renderInstances(xe,Tn,ve)}else Le.render(xe,Tn)};function Ut(E,st,mt,St){H!==null&&E.isNodeMaterial&&H.setObject(St,E),ce===!0&&Et.setState(E,mt,!1),E.transparent===!0&&E.side===Qe&&E.forceSinglePass===!1?(E.side=jn,E.needsUpdate=!0,pe(E,st,St),E.side=Gn,E.needsUpdate=!0,pe(E,st,St),E.side=Qe):pe(E,st,St)}this.compile=function(E,st,mt=null){mt===null&&(mt=E),H!==null&&H.renderStart(E,st,mt),f=xt.get(mt),f.init(st),_.push(f),mt.traverseVisible(function(Tt){Tt.isLight&&Tt.layers.test(st.layers)&&(f.pushLight(Tt),Tt.castShadow&&f.pushShadow(Tt))}),E!==mt&&E.traverseVisible(function(Tt){Tt.isLight&&Tt.layers.test(st.layers)&&(f.pushLight(Tt),Tt.castShadow&&f.pushShadow(Tt))}),f.setupLights(),H!==null&&H.updateLights(f.state.lightsArray),fe=this.localClippingEnabled,ce=Et.init(this.clippingPlanes,fe),ce===!0&&Et.setGlobalState(this.clippingPlanes,st),H!==null&&Lt.render(f.state.shadowsArray,mt,st);let St=new Set;return E.traverse(function(Tt){if(!(Tt.isMesh||Tt.isPoints||Tt.isLine||Tt.isSprite))return;let ae=Tt.material;if(ae)if(Array.isArray(ae))for(let ge=0;ge<ae.length;ge++){let oe=ae[ge];Ut(oe,mt,st,Tt),St.add(oe)}else Ut(ae,mt,st,Tt),St.add(ae)}),f=_.pop(),H!==null&&H.renderEnd(),St},this.compileAsync=function(E,st,mt=null){let St=this.compile(E,st,mt);return new Promise(Tt=>{function ae(){if(St.forEach(function(ge){let he=Xt.get(ge).currentProgram;(he===void 0||he.isReady())&&St.delete(ge)}),St.size===0){Tt(E);return}setTimeout(ae,10)}ye.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let ut=null;function ot(E){ut&&ut(E)}function Pt(){tt.stop()}function Mt(){tt.start()}let tt=new I0;tt.setAnimationLoop(ot),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(E){ut=E,nt.setAnimationLoop(E),E===null?tt.stop():tt.start()},nt.addEventListener("sessionstart",Pt),nt.addEventListener("sessionend",Mt),this.render=function(E,st){if(st!==void 0&&st.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;H!==null&&H.renderStart(E,st);let mt=nt.enabled===!0&&nt.isPresenting===!0,St=L!==null&&(vt===null||mt)&&L.begin(C,vt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(st),st=nt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,st,vt),f=xt.get(E,_.length),f.init(st),f.state.textureUnits=jt.getTextureUnits(),_.push(f),te.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),st.isArrayCamera?Wt.setFromArrayCamera(st):Ot.setFromProjectionMatrix(te,Li,st.reversedDepth),fe=this.localClippingEnabled,ce=Et.init(this.clippingPlanes,fe),T=Nt.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let ge=C.xr.getDepthSensingMesh();ge!==null&&ct(ge,st,-1/0,C.sortObjects)}ct(E,st,0,C.sortObjects),T.finish(),H!==null&&H.updateLights(f.state.lightsArray),C.sortObjects===!0&&T.sort(Vt,se),Kt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Kt&&G.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),ce===!0&&Et.beginShadows();let Tt=f.state.shadowsArray;if(Lt.render(Tt,E,st),ce===!0&&Et.endShadows(),(St&&L.hasRenderPass())===!1){let ge=T.opaque,oe=T.transmissive;if(f.setupLights(),st.isArrayCamera){let he=st.cameras;if(oe.length>0)for(let be=0,Ie=he.length;be<Ie;be++){let Ye=he[be];qt(ge,oe,E,Ye)}Kt&&G.render(E);for(let be=0,Ie=he.length;be<Ie;be++){let Ye=he[be];Ht(T,E,Ye,Ye.viewport)}}else oe.length>0&&qt(ge,oe,E,st),Kt&&G.render(E),Ht(T,E,st)}vt!==null&&K===0&&(jt.updateMultisampleRenderTarget(vt),jt.updateRenderTargetMipmap(vt)),St&&L.end(C),E.isScene===!0&&E.onAfterRender(C,E,st),X.resetDefaultState(),et=-1,U=null,_.pop(),_.length>0?(f=_[_.length-1],jt.setTextureUnits(f.state.textureUnits),ce===!0&&Et.setGlobalState(C.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,H!==null&&H.renderEnd()};function ct(E,st,mt,St){if(E.visible===!1)return;if(E.layers.test(st.layers)){if(E.isGroup)mt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(st);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){let ge=st.isArrayCamera?Wt:Ot;if(!E.frustumCulled||E.intersectsFrustum(ge)){St&&kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(te);let oe=at.update(E),he=E.material;he.visible&&T.push(E,oe,he,mt,kt.z,null,st)}}else if(E.isMesh||E.isLine||E.isPoints){let ge=st.isArrayCamera?Wt:Ot;if(!E.frustumCulled||E.intersectsFrustum(ge)){let oe=at.update(E),he=E.material;if(St&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),kt.copy(E.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),kt.copy(oe.boundingSphere.center)),kt.applyMatrix4(E.matrixWorld).applyMatrix4(te)),Array.isArray(he)){let be=oe.groups;for(let Ie=0,Ye=be.length;Ie<Ye;Ie++){let xe=be[Ie],Fe=he[xe.materialIndex];Fe&&Fe.visible&&T.push(E,oe,Fe,mt,kt.z,xe,st)}}else he.visible&&T.push(E,oe,he,mt,kt.z,null,st)}}}let ae=E.children;for(let ge=0,oe=ae.length;ge<oe;ge++)ct(ae[ge],st,mt,St)}function Ht(E,st,mt,St){let{opaque:Tt,transmissive:ae,transparent:ge}=E;f.setupLightsView(mt),ce===!0&&Et.setGlobalState(C.clippingPlanes,mt),St&&Bt.viewport(P.copy(St)),Tt.length>0&&$t(Tt,st,mt),ae.length>0&&$t(ae,st,mt),ge.length>0&&$t(ge,st,mt),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function qt(E,st,mt,St){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[St.id]===void 0){let xe=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");f.state.transmissionRenderTarget[St.id]=new Jn(1,1,{generateMipmaps:!0,type:xe?Ci:ri,minFilter:Ms,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let ae=f.state.transmissionRenderTarget[St.id],ge=St.viewport||P;ae.setSize(ge.z*C.transmissionResolutionScale,ge.w*C.transmissionResolutionScale);let oe=C.getRenderTarget(),he=C.getActiveCubeFace(),be=C.getActiveMipmapLevel();C.setRenderTarget(ae),C.getClearColor($),lt=C.getClearAlpha(),lt<1&&C.setClearColor(16777215,.5),C.clear(),Kt&&G.render(mt);let Ie=C.toneMapping;C.toneMapping=Bi;let Ye=St.viewport;if(St.viewport!==void 0&&(St.viewport=void 0),f.setupLightsView(St),ce===!0&&Et.setGlobalState(C.clippingPlanes,St),$t(E,mt,St),jt.updateMultisampleRenderTarget(ae),jt.updateRenderTargetMipmap(ae),ye.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Fe=0,Tn=st.length;Fe<Tn;Fe++){let un=st[Fe],{object:Le,geometry:Yn,material:ve,group:On}=un;if(ve.side===Qe&&Le.layers.test(St.layers)){let He=ve.side;ve.side=jn,ve.needsUpdate=!0,Yt(Le,mt,St,Yn,ve,On),ve.side=He,ve.needsUpdate=!0,xe=!0}}xe===!0&&(jt.updateMultisampleRenderTarget(ae),jt.updateRenderTargetMipmap(ae))}C.setRenderTarget(oe,he,be),C.setClearColor($,lt),Ye!==void 0&&(St.viewport=Ye),C.toneMapping=Ie}function $t(E,st,mt){let St=st.isScene===!0?st.overrideMaterial:null;for(let Tt=0,ae=E.length;Tt<ae;Tt++){let ge=E[Tt],{object:oe,geometry:he,group:be}=ge,Ie=ge.material;Ie.allowOverride===!0&&St!==null&&(Ie=St),oe.layers.test(mt.layers)&&Yt(oe,st,mt,he,Ie,be)}}function Yt(E,st,mt,St,Tt,ae){H!==null&&Tt.isNodeMaterial&&H.setObject(E,Tt),E.onBeforeRender(C,st,mt,St,Tt,ae),E.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Tt.onBeforeRender(C,st,mt,St,E,ae),Tt.transparent===!0&&Tt.side===Qe&&Tt.forceSinglePass===!1?(Tt.side=jn,Tt.needsUpdate=!0,C.renderBufferDirect(mt,st,St,Tt,E,ae),Tt.side=Gn,Tt.needsUpdate=!0,C.renderBufferDirect(mt,st,St,Tt,E,ae),Tt.side=Qe):C.renderBufferDirect(mt,st,St,Tt,E,ae),E.onAfterRender(C,st,mt,St,Tt,ae)}function ee(E){let st=0;for(let mt of E)mt.texture!==null&&st++;return st}function pe(E,st,mt){st.isScene!==!0&&(st=de);let St=Xt.get(E),Tt=f.state.lights,ae=f.state.shadowsArray,ge=Tt.state.version,oe=dt.getParameters(E,Tt.state,ae,st,mt,f.state.lightProbeGridArray),he=dt.getProgramCacheKey(oe),be=St.programs;St.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?st.environment:null,St.fog=st.fog;let Ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;St.envMap=N.get(E.envMap||St.environment,Ie),St.envMapRotation=St.environment!==null&&E.envMap===null?st.environmentRotation:E.envMapRotation,be===void 0&&(E.addEventListener("dispose",Q),be=new Map,St.programs=be,St.programVariants=new Map);let Ye=be.get(he);if(Ye!==void 0){if(St.currentProgram===Ye&&St.lightsStateVersion===ge)return tn(E,oe),Ye}else oe.uniforms=dt.getUniforms(E),H!==null&&E.isNodeMaterial&&H.build(E,mt,oe),E.onBeforeCompile(oe,C),Ye=dt.acquireProgram(oe,he),be.set(he,Ye),St.uniforms=oe.uniforms;let xe=St.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(xe.clippingPlanes=Et.uniform),tn(E,oe),St.needsLights=Cn(E),St.lightsStateVersion=ge,St.needsLights&&(xe.ambientLightColor.value=Tt.state.ambient,xe.lightProbe.value=Tt.state.probe,xe.sunLights.value=Tt.state.sun,xe.sunLightShadows.value=Tt.state.sunShadow,xe.directionalLights.value=Tt.state.directional,xe.directionalLightShadows.value=Tt.state.directionalShadow,xe.spotLights.value=Tt.state.spot,xe.spotLightShadows.value=Tt.state.spotShadow,xe.rectAreaLights.value=Tt.state.rectArea,xe.ltc_1.value=Tt.state.rectAreaLTC1,xe.ltc_2.value=Tt.state.rectAreaLTC2,xe.pointLights.value=Tt.state.point,xe.pointLightShadows.value=Tt.state.pointShadow,xe.hemisphereLights.value=Tt.state.hemi,xe.sunShadowMatrix.value=Tt.state.sunShadowMatrix,xe.sunShadowCascade.value=Tt.state.sunShadowCascade,xe.directionalShadowMatrix.value=Tt.state.directionalShadowMatrix,xe.spotLightMatrix.value=Tt.state.spotLightMatrix,xe.spotLightMap.value=Tt.state.spotLightMap,xe.pointShadowMatrix.value=Tt.state.pointShadowMatrix),St.numLightProbeGrids=ee(f.state.lightProbeGridArray),St.currentProgram=Ye,St.uniformsList=null,Ye}function Se(E,st,mt,St,Tt){let ae=Xt.get(E),ge=ae.currentProgram.id+","+St+","+Tt,oe=ae.programVariants.get(ge);return oe===void 0?(oe=pe(E,st,mt),ae.programVariants.set(ge,oe)):(ae.currentProgram=oe,ae.uniformsList=null,ae.outputColorSpace=St,ae.toneMapping=Tt),oe}function we(E){if(E.uniformsList===null){let st=E.currentProgram.getUniforms();E.uniformsList=ha.seqWithValue(st.seq,E.uniforms)}return E.uniformsList}function tn(E,st){let mt=Xt.get(E);mt.outputColorSpace=st.outputColorSpace,mt.batching=st.batching,mt.batchingColor=st.batchingColor,mt.instancing=st.instancing,mt.instancingColor=st.instancingColor,mt.instancingMorph=st.instancingMorph,mt.skinning=st.skinning,mt.morphTargets=st.morphTargets,mt.morphNormals=st.morphNormals,mt.morphColors=st.morphColors,mt.morphTargetsCount=st.morphTargetsCount,mt.numClippingPlanes=st.numClippingPlanes,mt.numIntersection=st.numClipIntersection,mt.vertexAlphas=st.vertexAlphas,mt.vertexTangents=st.vertexTangents,mt.toneMapping=st.toneMapping}function on(E,st,mt,St,Tt){st.isScene!==!0&&(st=de),jt.resetTextureUnits();let ae=st.fog,ge=St.isMeshStandardMaterial||St.isMeshLambertMaterial||St.isMeshPhongMaterial?st.environment:null,oe=vt===null?C.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Ze.workingColorSpace,he=St.isMeshStandardMaterial||St.isMeshLambertMaterial&&!St.envMap||St.isMeshPhongMaterial&&!St.envMap,be=N.get(St.envMap||ge,he),Ie=St.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,Ye=!!mt.attributes.tangent&&(!!St.normalMap||St.anisotropy>0),xe=!!mt.morphAttributes.position,Fe=!!mt.morphAttributes.normal,Tn=!!mt.morphAttributes.color,un=Bi;St.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(un=C.toneMapping);let Le=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Yn=Le!==void 0?Le.length:0,ve=Xt.get(St),On=f.state.lights;if(ce===!0&&(fe===!0||E!==U)){let gn=E===U&&St.id===et;Et.setState(St,E,gn)}let He=!1,ki=!1;St.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==On.state.version||Tt.isBatchedMesh&&ve.batching===!1||!Tt.isBatchedMesh&&ve.batching===!0||Tt.isBatchedMesh&&ve.batchingColor===!0&&Tt._colorsTexture===null||Tt.isBatchedMesh&&ve.batchingColor===!1&&Tt._colorsTexture!==null||Tt.isInstancedMesh&&ve.instancing===!1||!Tt.isInstancedMesh&&ve.instancing===!0||Tt.isSkinnedMesh&&ve.skinning===!1||!Tt.isSkinnedMesh&&ve.skinning===!0||Tt.isInstancedMesh&&ve.instancingColor===!0&&Tt.instanceColor===null||Tt.isInstancedMesh&&ve.instancingColor===!1&&Tt.instanceColor!==null||Tt.isInstancedMesh&&ve.instancingMorph===!0&&Tt.morphTexture===null||Tt.isInstancedMesh&&ve.instancingMorph===!1&&Tt.morphTexture!==null||ve.envMap!==be||St.fog===!0&&ve.fog!==ae||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==Et.numPlanes||ve.numIntersection!==Et.numIntersection)||ve.vertexAlphas!==Ie||ve.vertexTangents!==Ye||ve.morphTargets!==xe||ve.morphNormals!==Fe||ve.morphColors!==Tn||ve.morphTargetsCount!==Yn||ve.numLightProbeGrids!==ee(f.state.lightProbeGridArray)?He=!0:(ve.outputColorSpace!==oe||ve.toneMapping!==un)&&(ki=!0):(He=!0,ve.__version=St.version);let Bn=ve.currentProgram;(He===!0||ki===!0)&&(Bn=ki===!0?Se(St,st,Tt,oe,un):pe(St,st,Tt),H&&St.isNodeMaterial&&H.onUpdateProgram(St,Bn,ve));let As=!1,Dn=!1,ji=!1,qe=Bn.getUniforms(),_n=ve.uniforms;if(Bt.useProgram(Bn.program)&&(As=!0,Dn=!0,ji=!0),St.id!==et&&(et=St.id,Dn=!0),As||U!==E){Bt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),qe.setValue(J,"projectionMatrix",E.projectionMatrix),qe.setValue(J,"viewMatrix",E.matrixWorldInverse);let bn=qe.map.cameraPosition;bn!==void 0&&bn.setValue(J,re.setFromMatrixPosition(E.matrixWorld)),ne.logarithmicDepthBuffer&&qe.setValue(J,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(St.isMeshPhongMaterial||St.isMeshToonMaterial||St.isMeshLambertMaterial||St.isMeshBasicMaterial||St.isMeshStandardMaterial||St.isShaderMaterial)&&qe.setValue(J,"isOrthographic",E.isOrthographicCamera===!0),U!==E&&(U=E,Dn=!0,ji=!0)}if(ve.needsLights&&(On.state.sunShadowMap.length>0&&qe.setValue(J,"sunShadowMap",On.state.sunShadowMap,jt),On.state.directionalShadowMap.length>0&&qe.setValue(J,"directionalShadowMap",On.state.directionalShadowMap,jt),On.state.spotShadowMap.length>0&&qe.setValue(J,"spotShadowMap",On.state.spotShadowMap,jt),On.state.pointShadowMap.length>0&&qe.setValue(J,"pointShadowMap",On.state.pointShadowMap,jt)),Tt.isSkinnedMesh){qe.setOptional(J,Tt,"bindMatrix"),qe.setOptional(J,Tt,"bindMatrixInverse");let gn=Tt.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),qe.setValue(J,"boneTexture",gn.boneTexture,jt))}Tt.isBatchedMesh&&(qe.setOptional(J,Tt,"batchingTexture"),qe.setValue(J,"batchingTexture",Tt._matricesTexture,jt),qe.setOptional(J,Tt,"batchingIdTexture"),qe.setValue(J,"batchingIdTexture",Tt._indirectTexture,jt),qe.setOptional(J,Tt,"batchingColorTexture"),Tt._colorsTexture!==null&&qe.setValue(J,"batchingColorTexture",Tt._colorsTexture,jt));let ci=mt.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&Ct.update(Tt,mt,Bn),(Dn||ve.receiveShadow!==Tt.receiveShadow)&&(ve.receiveShadow=Tt.receiveShadow,qe.setValue(J,"receiveShadow",Tt.receiveShadow)),(St.isMeshStandardMaterial||St.isMeshLambertMaterial||St.isMeshPhongMaterial)&&St.envMap===null&&st.environment!==null&&(_n.envMapIntensity.value=st.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=$M()),Dn){if(qe.setValue(J,"toneMappingExposure",C.toneMappingExposure),ve.needsLights&&Xe(_n,ji),ae&&St.fog===!0&&It.refreshFogUniforms(_n,ae),It.refreshMaterialUniforms(_n,St,Y,Gt,f.state.transmissionRenderTarget[E.id]),ve.needsLights&&ve.numLightProbeGrids>0){let gn=M,bn=0;for(let vi of f.state.lightProbeGridArray)vi.texture!==null&&(gn.textures[bn]=vi.texture,gn.min[bn]=vi.boundingBox.min,gn.max[bn]=vi.boundingBox.max,gn.resolution[bn]=vi.resolution,bn++);for(let vi in gn)gn[vi].length=bn;_n.probesSH.value=gn.textures,_n.probesMin.value=gn.min,_n.probesMax.value=gn.max,_n.probesResolution.value=gn.resolution}ha.upload(J,we(ve),_n,jt)}if(St.isShaderMaterial&&St.uniformsNeedUpdate===!0&&(ha.upload(J,we(ve),_n,jt),St.uniformsNeedUpdate=!1),St.isSpriteMaterial&&qe.setValue(J,"center",Tt.center),qe.setValue(J,"modelViewMatrix",Tt.modelViewMatrix),qe.setValue(J,"normalMatrix",Tt.normalMatrix),qe.setValue(J,"modelMatrix",Tt.matrixWorld),St.uniformsGroups!==void 0){let gn=St.uniformsGroups;for(let bn=0,vi=gn.length;bn<vi;bn++){let Es=gn[bn];pt.update(Es,Bn),pt.bind(Es,Bn)}}return Bn}function Xe(E,st){E.ambientLightColor.needsUpdate=st,E.lightProbe.needsUpdate=st,E.sunLights.needsUpdate=st,E.sunLightShadows.needsUpdate=st,E.directionalLights.needsUpdate=st,E.directionalLightShadows.needsUpdate=st,E.pointLights.needsUpdate=st,E.pointLightShadows.needsUpdate=st,E.spotLights.needsUpdate=st,E.spotLightShadows.needsUpdate=st,E.rectAreaLights.needsUpdate=st,E.hemisphereLights.needsUpdate=st}function Cn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return vt},this.setRenderTargetTextures=function(E,st,mt){let St=Xt.get(E);St.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,St.__autoAllocateDepthBuffer===!1&&(St.__useRenderToTexture=!1),Xt.get(E.texture).__webglTexture=st,Xt.get(E.depthTexture).__webglTexture=St.__autoAllocateDepthBuffer?void 0:mt,St.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,st){let mt=Xt.get(E);mt.__webglFramebuffer=st,mt.__useDefaultFramebuffer=st===void 0},this.setRenderTarget=function(E,st=0,mt=0){vt=E,V=st,K=mt;let St=null,Tt=!1,ae=!1;if(E){let oe=Xt.get(E);if(oe.__useDefaultFramebuffer!==void 0){Bt.bindFramebuffer(J.FRAMEBUFFER,oe.__webglFramebuffer),P.copy(E.viewport),yt.copy(E.scissor),bt=E.scissorTest,Bt.viewport(P),Bt.scissor(yt),Bt.setScissorTest(bt),et=-1;return}else if(oe.__webglFramebuffer===void 0)jt.setupRenderTarget(E);else if(oe.__hasExternalTextures)jt.rebindTextures(E,Xt.get(E.texture).__webglTexture,Xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ie=E.depthTexture;if(oe.__boundDepthTexture!==Ie){if(Ie!==null&&Xt.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(E)}}let he=E.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(ae=!0);let be=Xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(be[st])?St=be[st][mt]:St=be[st],Tt=!0):E.samples>0&&jt.useMultisampledRTT(E)===!1?St=Xt.get(E).__webglMultisampledFramebuffer:Array.isArray(be)?St=be[mt]:St=be,P.copy(E.viewport),yt.copy(E.scissor),bt=E.scissorTest}else P.copy(zt).multiplyScalar(Y).floor(),yt.copy(le).multiplyScalar(Y).floor(),bt=Jt;if(mt!==0&&(St=B),Bt.bindFramebuffer(J.FRAMEBUFFER,St)&&Bt.drawBuffers(E,St),Bt.viewport(P),Bt.scissor(yt),Bt.setScissorTest(bt),Tt){let oe=Xt.get(E.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+st,oe.__webglTexture,mt)}else if(ae){let oe=st;for(let he=0;he<E.textures.length;he++){let be=Xt.get(E.textures[he]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+he,be.__webglTexture,mt,oe)}}else if(E!==null&&mt!==0){let oe=Xt.get(E.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,oe.__webglTexture,mt)}et=-1};function Zn(E){let st=Xt.get(E);return(st.__readFormat!==E.format||st.__readType!==E.type)&&(st.__readFormat=E.format,st.__readType=E.type,st.__formatReadable=ne.textureFormatReadable(E.format),st.__typeReadable=ne.textureTypeReadable(E.type)),st}this.readRenderTargetPixels=function(E,st,mt,St,Tt,ae,ge,oe=0){if(!(E&&E.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(he=he[ge],Array.isArray(he)&&(he=he[0])),he){Bt.bindFramebuffer(J.FRAMEBUFFER,he);try{let be=E.textures[oe],Ie=be.format,Ye=be.type;E.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+oe);let xe=Zn(be);if(xe.__formatReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=E.width-St&&mt>=0&&mt<=E.height-Tt&&J.readPixels(st,mt,St,Tt,F.convert(Ie),F.convert(Ye),ae)}finally{let be=vt!==null?Xt.get(vt).__webglFramebuffer:null;Bt.bindFramebuffer(J.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(E,st,mt,St,Tt,ae,ge,oe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(he=he[ge],Array.isArray(he)&&(he=he[0])),he)if(st>=0&&st<=E.width-St&&mt>=0&&mt<=E.height-Tt){Bt.bindFramebuffer(J.FRAMEBUFFER,he);let be=E.textures[oe],Ie=be.format,Ye=be.type;E.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+oe);let xe=Zn(be);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Fe),J.bufferData(J.PIXEL_PACK_BUFFER,ae.byteLength,J.STREAM_READ),J.readPixels(st,mt,St,Tt,F.convert(Ie),F.convert(Ye),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let Tn=vt!==null?Xt.get(vt).__webglFramebuffer:null;Bt.bindFramebuffer(J.FRAMEBUFFER,Tn);let un=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Qp(J,un,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Fe),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,ae),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Fe),J.deleteSync(un),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,st=null,mt=0){let St=Math.pow(2,-mt),Tt=Math.floor(E.image.width*St),ae=Math.floor(E.image.height*St),ge=st!==null?st.x:0,oe=st!==null?st.y:0;jt.setTexture2D(E,0),J.copyTexSubImage2D(J.TEXTURE_2D,mt,0,0,ge,oe,Tt,ae),Bt.unbindTexture()},this.copyTextureToTexture=function(E,st,mt=null,St=null,Tt=0,ae=0){let ge,oe,he,be,Ie,Ye,xe,Fe,Tn,un=E.isCompressedTexture?E.mipmaps[ae]:E.image;if(mt!==null)ge=mt.max.x-mt.min.x,oe=mt.max.y-mt.min.y,he=mt.isBox3?mt.max.z-mt.min.z:1,be=mt.min.x,Ie=mt.min.y,Ye=mt.isBox3?mt.min.z:0;else{let qe=Math.pow(2,-Tt);ge=Math.floor(un.width*qe),oe=Math.floor(un.height*qe),E.isDataArrayTexture?he=un.depth:E.isData3DTexture?he=Math.floor(un.depth*qe):he=1,be=0,Ie=0,Ye=0}St!==null?(xe=St.x,Fe=St.y,Tn=St.z):(xe=0,Fe=0,Tn=0);let Le=F.convert(st.format),Yn=F.convert(st.type),ve;st.isData3DTexture?(jt.setTexture3D(st,0),ve=J.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(jt.setTexture2DArray(st,0),ve=J.TEXTURE_2D_ARRAY):(jt.setTexture2D(st,0),ve=J.TEXTURE_2D),Bt.activeTexture(J.TEXTURE0),Bt.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,st.flipY),Bt.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),Bt.pixelStorei(J.UNPACK_ALIGNMENT,st.unpackAlignment);let On=Bt.getParameter(J.UNPACK_ROW_LENGTH),He=Bt.getParameter(J.UNPACK_IMAGE_HEIGHT),ki=Bt.getParameter(J.UNPACK_SKIP_PIXELS),Bn=Bt.getParameter(J.UNPACK_SKIP_ROWS),As=Bt.getParameter(J.UNPACK_SKIP_IMAGES);Bt.pixelStorei(J.UNPACK_ROW_LENGTH,un.width),Bt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,un.height),Bt.pixelStorei(J.UNPACK_SKIP_PIXELS,be),Bt.pixelStorei(J.UNPACK_SKIP_ROWS,Ie),Bt.pixelStorei(J.UNPACK_SKIP_IMAGES,Ye);let Dn=E.isDataArrayTexture||E.isData3DTexture,ji=st.isDataArrayTexture||st.isData3DTexture;if(E.isDepthTexture){let qe=Xt.get(E),_n=Xt.get(st),ci=Xt.get(qe.__renderTarget),gn=Xt.get(_n.__renderTarget);Bt.bindFramebuffer(J.READ_FRAMEBUFFER,ci.__webglFramebuffer),Bt.bindFramebuffer(J.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let bn=0;bn<he;bn++)Dn&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Xt.get(E).__webglTexture,Tt,Ye+bn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Xt.get(st).__webglTexture,ae,Tn+bn)),J.blitFramebuffer(be,Ie,be+ge,Ie+oe,xe,Fe,xe+ge,Fe+oe,J.DEPTH_BUFFER_BIT,J.NEAREST);Bt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(Tt!==0||E.isRenderTargetTexture||Xt.has(E)){let qe=Xt.get(E),_n=Xt.get(st);Bt.bindFramebuffer(J.READ_FRAMEBUFFER,R),Bt.bindFramebuffer(J.DRAW_FRAMEBUFFER,z);for(let ci=0;ci<he;ci++)Dn?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,qe.__webglTexture,Tt,Ye+ci):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,qe.__webglTexture,Tt),ji?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,_n.__webglTexture,ae,Tn+ci):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,_n.__webglTexture,ae),Tt!==0?J.blitFramebuffer(be,Ie,be+ge,Ie+oe,xe,Fe,xe+ge,Fe+oe,J.COLOR_BUFFER_BIT,J.NEAREST):ji?J.copyTexSubImage3D(ve,ae,xe,Fe,Tn+ci,be,Ie,ge,oe):J.copyTexSubImage2D(ve,ae,xe,Fe,be,Ie,ge,oe);Bt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else ji?E.isDataTexture||E.isData3DTexture?J.texSubImage3D(ve,ae,xe,Fe,Tn,ge,oe,he,Le,Yn,un.data):st.isCompressedArrayTexture?J.compressedTexSubImage3D(ve,ae,xe,Fe,Tn,ge,oe,he,Le,un.data):J.texSubImage3D(ve,ae,xe,Fe,Tn,ge,oe,he,Le,Yn,un):E.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,ae,xe,Fe,ge,oe,Le,Yn,un.data):E.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,ae,xe,Fe,un.width,un.height,Le,un.data):J.texSubImage2D(J.TEXTURE_2D,ae,xe,Fe,ge,oe,Le,Yn,un);Bt.pixelStorei(J.UNPACK_ROW_LENGTH,On),Bt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,He),Bt.pixelStorei(J.UNPACK_SKIP_PIXELS,ki),Bt.pixelStorei(J.UNPACK_SKIP_ROWS,Bn),Bt.pixelStorei(J.UNPACK_SKIP_IMAGES,As),ae===0&&st.generateMipmaps===!0&&st.mipmapsAutoUpdate===!0&&J.generateMipmap(ve),Bt.unbindTexture()},this.initRenderTarget=function(E){Xt.get(E).__webglFramebuffer===void 0&&jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?jt.setTextureCube(E,0):E.isData3DTexture?jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?jt.setTexture2DArray(E,0):jt.setTexture2D(E,0),Bt.unbindTexture()},this.resetState=function(){V=0,K=0,vt=null,Bt.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ze._getUnpackColorSpace()}};var G0={type:"change"},Hf={type:"start"},W0={type:"end"},wu=new Hs,V0=new bi,JM=Math.cos(70*wn.DEG2RAD),Xn=new q,pi=2*Math.PI,an={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kf=1e-6,Tu=class extends Mo{constructor(t,e=null){super(t,e),this.state=an.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xs.ROTATE,MIDDLE:Xs.DOLLY,RIGHT:Xs.PAN},this.touches={ONE:Ys.ROTATE,TWO:Ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new En,this._lastTargetPosition=new q,this._quat=new En().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ra,this._sphericalDelta=new ra,this._scale=1,this._panOffset=new q,this._rotateStart=new ie,this._rotateEnd=new ie,this._rotateDelta=new ie,this._panStart=new ie,this._panEnd=new ie,this._panDelta=new ie,this._dollyStart=new ie,this._dollyEnd=new ie,this._dollyDelta=new ie,this._dollyDirection=new q,this._mouse=new ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=QM.bind(this),this._onPointerDown=jM.bind(this),this._onPointerUp=t2.bind(this),this._onContextMenu=o2.bind(this),this._onMouseWheel=i2.bind(this),this._onKeyDown=s2.bind(this),this._onTouchStart=r2.bind(this),this._onTouchMove=a2.bind(this),this._onMouseDown=e2.bind(this),this._onMouseMove=n2.bind(this),this._interceptControlDown=l2.bind(this),this._interceptControlUp=c2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=an.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(G0),this.update(),this.state=an.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Xn.copy(e).sub(this.target),Xn.applyQuaternion(this._quat),this._spherical.setFromVector3(Xn),this.autoRotate&&this.state===an.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=pi:n>Math.PI&&(n-=pi),s<-Math.PI?s+=pi:s>Math.PI&&(s-=pi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Xn.setFromSpherical(this._spherical),Xn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Xn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(wu.origin.copy(this.object.position),wu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wu.direction))<JM?this.object.lookAt(this.target):(V0.setFromNormalAndCoplanarPoint(this.object.up,this.target),wu.intersectPlane(V0,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>kf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kf||this._lastTargetPosition.distanceToSquared(this.target)>kf?(this.dispatchEvent(G0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pi/60*this.autoRotateSpeed*t:pi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xn.setFromMatrixColumn(e,0),Xn.multiplyScalar(-t),this._panOffset.add(Xn)}_panUp(t,e){this.screenSpacePanning===!0?Xn.setFromMatrixColumn(e,1):(Xn.setFromMatrixColumn(e,0),Xn.crossVectors(this.object.up,Xn)),Xn.multiplyScalar(t),this._panOffset.add(Xn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xn.copy(s).sub(this.target);let r=Xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ie,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function jM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function QM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function t2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(W0),this.state=an.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function e2(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=an.DOLLY;break;case Xs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=an.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=an.ROTATE}break;case Xs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=an.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=an.PAN}break;default:this.state=an.NONE}this.state!==an.NONE&&this.dispatchEvent(Hf)}function n2(i){switch(this.state){case an.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case an.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case an.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function i2(i){this.enabled===!1||this.enableZoom===!1||this.state!==an.NONE||(i.preventDefault(),this.dispatchEvent(Hf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(W0))}function s2(i){this.enabled!==!1&&this._handleKeyDown(i)}function r2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ys.ROTATE:if(this.enableRotate===!1){this.state=an.NONE;break}this._handleTouchStartRotate(i),this.state=an.TOUCH_ROTATE;break;case Ys.PAN:if(this.enablePan===!1){this.state=an.NONE;break}this._handleTouchStartPan(i),this.state=an.TOUCH_PAN;break;default:this.state=an.NONE}break;case 2:switch(this.touches.TWO){case Ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=an.TOUCH_DOLLY_PAN;break;case Ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=an.TOUCH_DOLLY_ROTATE;break;default:this.state=an.NONE}break;default:this.state=an.NONE}this.state!==an.NONE&&this.dispatchEvent(Hf)}function a2(i){switch(this._trackPointer(i),this.state){case an.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case an.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case an.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case an.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=an.NONE}}function o2(i){this.enabled!==!1&&i.preventDefault()}function l2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function c2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Vm=Fd(Y0(),1);var Qn=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;var mi={transparent:!0,depthWrite:!1,blending:Cc,blendEquation:is,blendSrc:wo,blendDst:So,blendEquationAlpha:is,blendSrcAlpha:Rc,blendDstAlpha:So},Oo=`
  // \u8584\u9727\u7684 Mie \u524D\u5411\u6563\u5C04\uFF08Henyey-Greenstein\uFF0Cg = 0.64\uFF09\uFF1Ac \u662F\u5149\u8D70\u7684\u65B9\u5411\u548C\u300C\u5F80\u93E1\u982D\u300D\u65B9\u5411\u7684\u593E\u89D2\u9918\u5F26\uFF0C\u5149\u671D\u4F60\u4F86\u6700\u4EAE\u3001\u80CC\u8457\u4F60\u6700\u6697
  float hazePhase(float c) { return clamp(0.46 + 0.44 * 0.5904 / pow(max(0.08, 1.4096 - 1.28 * c), 1.5), 0.55, 2.95); }
  // \u76F4\u8996\u5149\u675F\u7684\u8EF8\u6642\u5713\u9310\u5074\u9762\u6703\u584C\u6210\u7A7A\u5FC3\u74B0\uFF1A\u6DE1\u6389\uFF0C\u4EA4\u7D66\u71C8\u53E3\u7729\u5149
  float axialFade(float c) { return 1.0 - smoothstep(0.84, 0.988, abs(c)); }
  // \u96D9\u5C64\u96FB\u5149\u8272\u5F69\uFF1A\u5916\u5C64\u7DAD\u6301\u6975\u9AD8\u98FD\u548C\u96FB\u5149\u7D14\u8272\uFF0C\u53EA\u6709\u6700\u7A84\u6838\u5FC3\u63A8\u5411\u71BE\u4EAE\uFF0C\u907F\u514D\u591A\u675F\u4EA4\u932F\u767C\u767D\u6D17\u6DE1
  vec3 beamColor(vec3 col, float core, float hdrGain) {
    float hot = pow(max(clamp(core, 0.0, 1.0), 1e-4), 4.5);
    vec3 vivid = pow(max(col, vec3(1e-5)), vec3(1.12)) * 1.32;
    vec3 c = mix(vivid, mix(col * 1.55, vec3(1.08), 0.38), hot * 0.58);
    return mix(c / (1.0 + 0.32 * max(c.r, max(c.g, c.b))) * 1.38, c * 1.24, hdrGain);
  }
`;function q0(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new Zt("#02b4f5")},uC2:{value:new Zt("#f8fafc")},uC3:{value:new Zt("#02b4f5")},uPal:{value:Array.from({length:8},()=>new Zt("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStageCol:{value:new Zt("#02b4f5")},uWarmHeat:{value:0},uBeamSweep:{value:0},uStrobeK:{value:0},uBlackout:{value:0},uHdr:{value:0},uReduce:{value:0},uStand:{value:1},uHouse:{value:0},uSkipA:{value:[1e9,1e9,1e9]},uSkipB:{value:[1e9,1e9,1e9]}}}function K0(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function Z0(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function u2(){let i=new hn;return i.setAttribute("position",new ke([-1,-1,0,3,-1,0,-1,3,0],3)),i.setAttribute("uv",new ke([0,0,2,0,0,2],2)),i}var Bo=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,h2=`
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
`,f2=`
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
`,d2=`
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
`,p2=`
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
`,m2=`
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
      // YouTube \u6316\u6D1E\u5340\uFF1A\u4FDD\u7559 alpha = 0 \u8B93\u5E95\u5C64\u5F71\u7247\u5B8C\u6574\u986F\u793A\uFF0C\u540C\u6642\u628A\u524D\u666F\u5149\u675F\uFF0F\u8584\u9727\u8207\u6CDB\u5149\u4EE5 premultiplied additive \u758A\u5728\u5F71\u7247\u4E0A
      vec3 spill = filmic(sc.rgb + glow * 0.42);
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
`;function $0(i,{mobile:t=!1}={}){let e=i.getContext(),n=!!i.capabilities.isWebGL2,s=!1;try{let R=e.getExtension("WEBGL_debug_renderer_info"),z=String(R?e.getParameter(R.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)||"");s=/swiftshader|llvmpipe|software|mesa offscreen/i.test(z)}catch{}let r=n&&!!(e.getExtension("EXT_color_buffer_half_float")||e.getExtension("EXT_color_buffer_float")),a=!s&&r,o=r?Ci:ri,l=0;if(a&&!t&&typeof e.getInternalformatParameter=="function"&&e.RGBA16F)try{let R=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES);R&&R.length&&R[0]>=2&&(l=2)}catch{}let c=new ie,u=new pr(-1,1,1,-1,0,1),p=new cr,h=u2(),d=new Te({uniforms:{tSrc:{value:null},uTexel:{value:new ie},uThreshold:{value:.88},uKnee:{value:.36}},vertexShader:Bo,fragmentShader:h2,depthTest:!1,depthWrite:!1}),m=new Te({uniforms:{tSrc:{value:null},uTexel:{value:new ie}},vertexShader:Bo,fragmentShader:f2,depthTest:!1,depthWrite:!1}),y=new Te({uniforms:{tSrc:{value:null},tPrev:{value:null},uTexel:{value:new ie},uWeight:{value:.85}},vertexShader:Bo,fragmentShader:d2,depthTest:!1,depthWrite:!1}),v=new Te({uniforms:{tSrc:{value:null},uTexel:{value:new ie},uPass:{value:0}},vertexShader:Bo,fragmentShader:p2,depthTest:!1,depthWrite:!1}),g=new Te({uniforms:{tScene:{value:null},tBloom:{value:null},tStreak:{value:null},uBloomStrength:{value:.58},uStreakStrength:{value:.32},uExposure:{value:1.12},uVignette:{value:.14},uShow:{value:1}},vertexShader:Bo,fragmentShader:m2,depthTest:!1,depthWrite:!1}),w=new Qt(h,g);w.frustumCulled=!1,p.add(w);let S=null,M=[],T=[],f=null,x=null,_=0,L=0;function C(R,z,V={}){return new Jn(Math.max(1,R),Math.max(1,z),{type:o,minFilter:Ln,magFilter:Ln,wrapS:Si,wrapT:Si,depthBuffer:!!V.depth,stencilBuffer:!1,samples:V.samples||0})}function D(R,z){if(!a||(R=Math.max(2,Math.floor(R)),z=Math.max(2,Math.floor(z)),R===_&&z===L&&S))return;H(),_=R,L=z,S=C(R,z,{depth:!0,samples:l}),M=[],T=[];let V=Math.max(2,R>>1),K=Math.max(2,z>>1);for(let U=0;U<4;U++)M.push(C(V,K)),U<3&&T.push(C(V,K)),V=Math.max(2,V>>1),K=Math.max(2,K>>1);let vt=Math.max(2,R>>2),et=Math.max(2,z>>2);f=C(vt,et),x=C(vt,et)}function H(){S&&(S.dispose(),S=null),M.forEach(R=>R.dispose()),M=[],T.forEach(R=>R.dispose()),T=[],f&&(f.dispose(),f=null),x&&(x.dispose(),x=null)}function B(R,z,{tier:V=2,showK:K=1,energy:vt=.5,thermal:et=0,strobe:U=0}={}){if(!a||V<=0||K<.04)return i.render(R,z),!1;let P=i.getDrawingBufferSize(c);if(D(P.x,P.y),!S)return i.render(R,z),!1;let yt=i.toneMapping,bt=i.autoClear;try{i.toneMapping=Bi,i.autoClear=!0,i.setRenderTarget(S),i.render(R,z),w.material=d,d.uniforms.tSrc.value=S.texture,d.uniforms.uTexel.value.set(1/_,1/L),d.uniforms.uThreshold.value=.88-.08*Math.min(1,et+U*.5),i.setRenderTarget(M[0]),i.render(p,u);let $=V>=2?4:3;w.material=m;for(let Y=1;Y<$;Y++){let Vt=M[Y-1];m.uniforms.tSrc.value=Vt.texture,m.uniforms.uTexel.value.set(1/Vt.width,1/Vt.height),i.setRenderTarget(M[Y]),i.render(p,u)}w.material=y;let lt=M[$-1];for(let Y=$-2;Y>=0;Y--)y.uniforms.tSrc.value=lt.texture,y.uniforms.tPrev.value=M[Y].texture,y.uniforms.uTexel.value.set(1/lt.width,1/lt.height),y.uniforms.uWeight.value=Y===0?.92:.82,i.setRenderTarget(T[Y]),i.render(p,u),lt=T[Y];let ft=T[0].texture,Gt=0;V>=2&&(w.material=v,v.uniforms.tSrc.value=M[1].texture,v.uniforms.uTexel.value.set(1/M[1].width,1/M[1].height),v.uniforms.uPass.value=0,i.setRenderTarget(f),i.render(p,u),v.uniforms.tSrc.value=f.texture,v.uniforms.uTexel.value.set(1/f.width,1/f.height),v.uniforms.uPass.value=1,i.setRenderTarget(x),i.render(p,u),ft=x.texture,Gt=(.14+vt*.09+et*.14+U*.16)*K),w.material=g,g.uniforms.tScene.value=S.texture,g.uniforms.tBloom.value=T[0].texture,g.uniforms.tStreak.value=ft,g.uniforms.uBloomStrength.value=(.26+vt*.12+et*.1+U*.1)*K,g.uniforms.uStreakStrength.value=Gt,g.uniforms.uShow.value=K,i.setRenderTarget(null),i.render(p,u)}finally{i.setRenderTarget(null),i.toneMapping=yt,i.autoClear=bt}return!0}return{supported:a,render:B,resize(R,z){_&&(R!==_||z!==L)&&D(R,z)},dispose(){H(),h.dispose(),d.dispose(),m.dispose(),y.dispose(),v.dispose(),g.dispose()}}}function J0(i){return new Te({uniforms:{...i,uMono:{value:0},uBarMode:{value:0},uBarAccent:{value:new Zt("#eef6ff")},uBarHalfW:{value:18}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}function j0(i,t,e){return new Te({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:Sn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}var Ks=Fd(tm(),1),em={flow:0,crowd:1,chart:2,lyric:3,vj:4},g2=["flow","crowd","chart","lyric","vj"],nm={cut:0,glitch:1,flash:2,wipe:3,fade:4},v2=[0,280,420,480,700],x2={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},Cu=16,xr='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',y2=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,zo=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function sm({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:a}){let o=[],l=new ur(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new sn(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:Cu},()=>new sn(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},u=im(.6,!0,l),p=im(5,!1,l),h=b2(Q=>{c.uPopTex.value=Q}),d=S2(Q=>{c.uYouTex.value=Q}),m=!1,y=!1;function v(){m||(m=!0,c.uIcons.value=w2())}function g(Q,_t,it){let Ut=it.w/it.h,ut=Ut<1?u:p,ot=new Te({uniforms:{...e,...c,uLyTex:ut.u.tex,uLyG:ut.u.g,uLyN:ut.u.n,uLyS:ut.u.s,uLyT:ut.u.t,uFrame:{value:new sn(0,0,1,1)},uGAsp:{value:Ut},uAsp:{value:Ut},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:_t==="side"||_t==="wall"?1:0},uDots:{value:_t==="side"?0:1},uSeed:{value:o.length*1.7}},vertexShader:A2,fragmentShader:E2});Q.material=ot,Q.layers.set(2);let Pt={mesh:Q,mat:ot,role:_t,typo:ut,side:it.side||(it.x>.5?"R":"L"),w:it.w,h:it.h,x:it.x,y:it.y,group:it.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return o.push(Pt),ot}function w(){let Q=new Map;for(let it of o)it.group&&(Q.has(it.group)||Q.set(it.group,[]),Q.get(it.group).push(it));for(let it of Q.values()){let Ut=Math.min(...it.map(Mt=>Mt.x-Mt.w/2)),ut=Math.max(...it.map(Mt=>Mt.x+Mt.w/2)),ot=Math.min(...it.map(Mt=>Mt.y-Mt.h/2)),Pt=Math.max(...it.map(Mt=>Mt.y+Mt.h/2));for(let Mt of it)Mt.mat.uniforms.uFrame.value.set((Mt.x-Mt.w/2-Ut)/(ut-Ut),(Mt.y-Mt.h/2-ot)/(Pt-ot),Mt.w/(ut-Ut),Mt.h/(Pt-ot)),Mt.mat.uniforms.uGAsp.value=(ut-Ut)/(Pt-ot)}for(let it of o)it.mat.uniforms.uMirror.value=!it.group&&it.x>.5?1:0,it.delay=it.role==="side"?0:Math.min(260,Math.abs(it.x)*5);let _t=o.find(it=>it.role==="side");c.uCrowdAsp.value=lt.aspect=_t?_t.w/_t.h:.6,lt.updateProjectionMatrix()}let S=null,M=[],T=null,f={},x="",_="";function L(Q){if(!Q||!Q.lines){S=null,M=[],T=null,at=null;return}T={lines:Q.lines,beat:Q.beat||null,climax:Q.climax!=null?+Q.climax:null,ballad:!!Q.ballad},S=Ks.default.plan(T,{dur:Q.dur}),M=Ks.default.notes(T,S.dur);let _t=T.beat?60/T.beat[0]:0;c.uSpan.value=_t?Math.min(3.2,Math.max(1.6,4*_t)):2.5,at=null}function C(Q){Q=Q||{},Q.cues&&(f=Q.cues),Q.youTitle!=null&&(x=Q.youTitle,y=!0),Q.you!=null&&(_=Q.you,y=!0),c.uYouAsp.value=d.asp,vt=""}let D="",H=0,B=4,R="",z=null,V=!1,K=!1,vt="",et=!1,U="",P=-1e9;function yt(){if(!z||!V&&!K)return;let Q=!1,_t=!1;for(let it=0;it<o.length;it++){let Ut=o[it];(Ut.cur.m==="lyric"||Ut.trDur&&Ut.from.m==="lyric")&&(Ut.typo===u?Q=!0:_t=!0)}V&&Q&&(u.draw(z.text,z.sub,z.style),V=!1),K&&_t&&(p.draw(z.text,z.sub,z.style),K=!1)}function bt(Q){if(Q&&Q.line){let _t=(Q.idx!=null?Q.idx:"")+"|"+Q.line+"|"+(Q.sub||"");if(_t!==D){D=_t,R=Q.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let it=T&&Q.idx!=null&&T.lines[Q.idx];H=it?it.t:0,B=it?Math.max(.8,Ks.default.lineEnd(T,Q.idx,S?S.dur:1e9)-it.t):4;let Ut=T&&(T.ballad||Ks.default.kindOf(it)==="listen"),ut=n||Ut?3:Math.floor(zo((Q.idx||0)*13+5)*3);z={text:R,sub:Q.sub||"",style:ut},V=!0,K=!0,yt()}}et=!!(Q&&Q.pop),et&&$(Q.pop,Q.popLabel||"",1)}function $(Q,_t,it){let Ut=Q+"|"+_t+"|"+it;Ut!==vt&&(vt=Ut,U=Q,h.draw(Q,_t),c.uPopDim.value=it,it>=1&&(P=performance.now()))}let lt=new Hn(60,.6,.5,900);lt.layers.set(0),lt.layers.enable(3);let ft=null,Gt=0,Y=0,Vt=0,se=-1e9,zt=0,le=0,Jt=16.7,Ot="",Wt=0,ce=8,fe=0,te=!1,re=!1,kt=new q,de=new q,Kt=new q,Me=new q,J=new q,_e=a&&a.cage?new q(a.cage.x,a.cage.y,a.cage.z):new q(0,5,(a?a.front:-20)-8),ye=null,ne=null;function Bt(){return ne||(ne=new Fi(new wi({map:T2(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:Sn})),ne.layers.set(3),ne.visible=!!ye,ne.scale.set(2.2,2.2,1),ye&&ne.position.copy(Me),t.add(ne),ne)}function wt(Q){ye=Q||null,Q&&Me.set(Q.x,Q.y+1.25,Q.z),ne&&(ne.visible=!!Q,Q&&ne.position.copy(Me))}let Xt=r.length?Array.from({length:6},(Q,_t)=>r[Math.floor(zo(_t*97+11)*r.length)]):[];function jt(Q,_t,it){let Ut=a,ut=(Ut.front+Ut.back)/2,ot=Ut.back-Ut.front,Pt=Ut.width,Mt=ct=>y2(Math.min(1,Math.max(0,ct))),tt=60;if(Q==="cageLow"){let ct=fe>.5?1:-1,Ht=Mt(_t/Math.max(3.5,it));kt.set(_e.x+ct*(3.2-Ht*1.4),_e.y+(a.drum?.5:-.6)+Ht*.4,_e.z+6.5-Ht*1.2),de.set(_e.x,_e.y+1.15,_e.z),tt=38-6*Ht}else if(Q==="cageOrbit"){let ct=fe>.5?1:-1,Ht=ct*(.42+_t*.09),qt=7.4;kt.set(_e.x+Math.sin(Ht)*qt,_e.y+1.2+Math.sin(_t*.25)*.3,_e.z+Math.cos(Ht)*qt),de.set(_e.x,_e.y+1.12,_e.z),tt=36}else if(Q==="bandLow"){let ct=fe>.5?1:-1,Ht=Mt(_t/Math.max(4,it));kt.set(ct*(8.5-Ht*5),Ut.top+1.35,Ut.front-.6),de.set(-ct*3.5,Ut.top+1.9,_e.z+2.5),tt=44}else if(Q==="crane"){let ct=Mt(_t/3.5);kt.set(Math.sin(_t*.12)*4,Ut.top+3+(Ut.truss+6-Ut.top-3)*ct,Ut.front-1-4*ct),de.set(0,0,Ut.front+ot*(.35+.15*ct)),tt=72-8*ct}else if(Q==="low"){let ct=fe>.5?1:-1;kt.set(ct*(5+_t*.4),1.25,Ut.front+1.2),de.set(-ct*(2+_t*.6),2.4,Ut.front+Math.min(28,ot*.4)),tt=74}else if(Q==="push"&&Xt.length){let ct=Xt[Math.floor(fe*Xt.length)],Ht=Mt(_t/Math.max(4,it));kt.set(ct.x*.15,Ut.top+2.6+Ht*.5,Ut.front+.5+3*Ht),de.set(ct.x,ct.y+1.2,ct.z),tt=46-18*Ht}else{let ct=Math.sin(fe*6.28+_t*.16);kt.set(0,Ut.top+2.4,Ut.front+.6),de.set(ct*Pt*.32,2.5+ot*.04,ut),tt=58}if(Q==="you"&&ye){jt("pan",_t,it),J.copy(de);let ct=Mt((_t-.6)/1.1),Ht=Mt((_t-1.2)/1.8),qt=kt.distanceTo(Me);return de.lerpVectors(J,Me,ct),tt=58+(2*Math.atan(3.5/qt)*180/Math.PI-58)*Ht,N=Ht,tt}return tt}let N=0;function b(Q,_t,it){let Ut=Math.max(0,_t-Wt);N=0;let ut=jt(Ot,n?4:Ut,ce);if(n||(kt.x+=Math.sin(Q*.0011)*.05,kt.y+=Math.sin(Q*.0017)*.04+it*.04,de.x+=Math.sin(Q*7e-4)*.15),lt.position.copy(kt),lt.fov=ut,lt.updateProjectionMatrix(),lt.lookAt(de),Ot==="you"&&ye&&N>.05){(y||!d.ready())&&(y=!1,d.draw(x,_)),Kt.copy(Me).project(lt);let ot=Kt.z<1&&Math.abs(Kt.x)<1.2&&Math.abs(Kt.y)<1.2;c.uYou.value.set((Kt.x+1)/2,(Kt.y+1)/2,N,ot?1:0)}else c.uYou.value.w=0}let k=["cageLow","cageOrbit","bandLow"],at=null,dt=null,It=-1;function Nt(Q,_t){let it=Q.role==="side"?Q.side==="R"?_t.R:_t.L:_t.looks&&_t.looks[Q.role]||{m:"flow"};return!re&&it.m==="chart"&&(Q.role==="side"?it=Q.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:Q.role==="wall"?it={m:"vj",vj:2}:Q.role==="riser"?it={m:"vj",vj:0}:it={m:"flow"}),it}function xt(Q){if(!Q)return"";if(!re&&Q.type==="chart")return k[Math.floor(zo(Math.round(Q.t0*10)+17)*k.length)];if(!re&&Q.cam&&Q.cam!=="you"&&Q.cam!=="crane"){let _t=zo(Math.round(Q.t0*10)+29);if(_t<.55)return k[Math.floor(_t/.55*k.length)]}return Q.cam||""}function Et(Q,_t,it){dt=Q;let Ut=xt(Q);Ut&&(Ot!==Ut||Wt!==Q.t0)&&(Ot=Ut,Wt=Q.t0,ce=Q.t1-Q.t0,fe=zo(Math.round(Q.t0*10)+3)),Ut||(Ot="");let ut=nm[Q.tr]||0;n&&ut&&(ut=nm.fade);for(let ot of o){let Pt=Nt(ot,Q);if(Pt.m===ot.cur.m&&(Pt.vj||0)===(ot.cur.vj||0))continue;ot.from=ot.cur,ot.cur=Pt;let Mt=ot.mat.uniforms;Mt.uModeA.value=em[ot.from.m],Mt.uVjA.value=ot.from.vj||0,Mt.uModeB.value=em[Pt.m],Mt.uVjB.value=Pt.vj||0,Mt.uTrType.value=ut,ot.trAt=_t,ot.trDur=v2[ut],Mt.uTr.value=ot.trDur?0:1}}function Lt(Q){re=!!Q,re&&v(),at=null}function G(Q,_t,it,Ut){let ut=it&&it.t!=null?it.t:Q/1e3,ot,Pt;Ut?S&&it?(It=Ks.default.at(S,ut),ot=S.segs[It],Pt="b"+It):(ot=Ks.default.idle(Q/1e3),Pt="i"+ot.key,It=-1):(ot=Ks.default.standby(),Pt="standby",It=-1),Pt!==at&&(at=Pt,Et(ot,Q,ut));for(let qt of o){if(!qt.trDur)continue;let $t=(Q-qt.trAt-qt.delay)/qt.trDur;qt.mat.uniforms.uTr.value=Math.min(1,Math.max(0,$t)),$t>=1&&(qt.trDur=0)}te=o.some(qt=>qt.cur.m==="crowd"||qt.trDur&&qt.from.m==="crowd"),te?(Bt(),b(Q,S&&it?ut:Q/1e3,it&&it.hit||0)):c.uYou.value.w=0;let Mt=T&&T.beat;c.uBeatX.value=Mt?(ut-Mt[1])/(60/Mt[0]):-1,c.uBeatP.value=Mt?60/Mt[0]:.5;let tt=0,ct=null;if(M.length&&S&&it){let qt=0,$t=M.length;for(;qt<$t;){let Yt=qt+$t>>1;M[Yt].t+M[Yt].len<ut-.35?qt=Yt+1:$t=Yt}for(let Yt=qt;Yt<M.length&&tt<Cu;Yt++){let ee=M[Yt];if(ee.t>ut+c.uSpan.value*1.05)break;c.uNotes.value[tt++].set(ee.t-ut,x2[ee.kind]||0,ee.len,ee.first?1:0),!ct&&ee.t>ut&&(ct=ee)}}c.uNoteN.value=tt,!et&&ct&&f[ct.kind]&&$(ct.kind==="call"&&ct.label?ct.label:f[ct.kind],"NEXT",.55);let Ht=et?1:ct?.85:0;c.uPop.value+=(Ht-c.uPop.value)*Math.min(1,_t*(Ht>c.uPop.value?12:5)),!n&&et&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(Q-P)/300))),yt(),u.u.t.value.x=p.u.t.value.x=S&&it?ut-H:99,u.u.t.value.y=p.u.t.value.y=B}let Ct=new ns,W=new Pe,I=new q,F=s?[160,240,360]:[160,240,360,480,640];function X(Q,_t,it,Ut){if(Jt+=((it||16.7)-Jt)*.08,!te)return;W.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Ct.setFromProjectionMatrix(W);let ut=0;for(let Mt of o){if(Mt.cur.m!=="crowd"&&!(Mt.trDur&&Mt.from.m==="crowd"))continue;Mt.mesh.getWorldPosition(I),Mt.mesh.geometry.boundingSphere||Mt.mesh.geometry.computeBoundingSphere();let tt=Mt.mesh.geometry.boundingSphere.radius*Math.max(Mt.mesh.scale.x,Mt.mesh.scale.y);if(!Ct.intersectsSphere({center:I,radius:tt}))continue;let ct=Math.max(1,Q.position.distanceTo(I));ut=Math.max(ut,Mt.h/(2*ct*Math.tan(Q.fov*Math.PI/360))*_t)}if(ut<24)return;let ot=F.find(Mt=>Mt>=ut*1.1)||F[F.length-1];if(ot!==Y&&(Y=ot,Vt=Ut),!ft||ot!==Gt&&Ut-Vt>1e3){Gt=ot;let Mt=Math.round(Gt*c.uCrowdAsp.value);ft?ft.setSize(Mt,Gt):(ft=new Jn(Mt,Gt,{minFilter:Ln,magFilter:Ln,depthBuffer:!0}),c.uCrowd.value=ft.texture)}if(le=Jt<18?s?20:30:Jt<24?s?15:24:Jt<33?12:8,ut<140&&(le=Math.min(le,15)),Ut-se<1e3/le-2)return;se=Ut;let Pt=i.getRenderTarget();i.setRenderTarget(ft),i.render(t,lt),i.setRenderTarget(Pt),zt++}let pt={type:"standby",tr:"fade",key:"standby",t0:0,next:null};function Z(){return dt&&(pt.type=dt.type,pt.tr=dt.tr,pt.t0=dt.t0,pt.key=It>=0?at:dt.key),pt.next=S&&It>=0&&S.segs[It+1]||null,pt}function nt(Q){c.uLvl.value=Q}let gt=()=>c.uLvl.value;function Dt(){let Q=it=>o.filter(Ut=>Ut.role===it),_t={};for(let it of o)it.role!=="side"&&!(it.role in _t)&&(_t[it.role]=it.cur.m+(it.cur.m==="vj"?it.cur.vj:""));return{seg:It,type:dt?dt.type:"",cam:Ot,chartMode:re,side:Q("side").map(it=>it.cur.m+(it.cur.m==="vj"?it.cur.vj:"")),roles:_t,count:o.length,tr:o.map(it=>+it.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:zt,hz:le,res:ft?[ft.width,ft.height]:null},notes:c.uNoteN.value,pop:U,popLvl:+c.uPop.value.toFixed(2),lyric:R,segs:S?S.segs.length:0,board:S?S.segs.map(it=>[+it.t0.toFixed(2),it.type,it.cam]):null}}function j(){ft&&(ft.dispose(),ft=null),u.dispose(),p.dispose(),h.dispose(),d.dispose(),m&&c.uIcons.value&&c.uIcons.value!==l&&(c.uIcons.value.dispose(),c.uIcons.value=l),l.dispose(),ne&&(ne.material.map&&ne.material.map.dispose(),ne.material.dispose(),t.remove(ne),ne=null);for(let Q of o)Q.mat.dispose()}return{add:g,finalize:w,setSong:L,setInfo:C,setLine:bt,setSeat:wt,setLevel:nt,level:gt,setChartMode:Lt,currentSeg:Z,update:G,render:X,state:Dt,dispose:j,MODE_NAME:g2}}function ko(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var _2=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),M2=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function im(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,a=null,o=null,l={tex:{value:e},g:{value:new sn(1,1,0,0)},n:{value:new sn(0,0,0,0)},s:{value:new q(n,s,t?1:0)},t:{value:new sn(99,4,0,0)}};function c(){o||([r,a]=ko(n,s),o=new mn(r),o.anisotropy=4,l.tex.value=o)}function u(d){let m=d.trim().split(/\s+/).filter(Boolean),y=Array.from(m.join("")),v=y.length;if(t){if(m.length>=2&&m.length<=4&&Math.max(...m.map(x=>Array.from(x).length))<=11)return m.map(x=>Array.from(x));let M=v<=7?1:v<=16?2:v<=27?3:4,T=Math.ceil(v/M),f=[];for(let x=0;x<v;x+=T)f.push(y.slice(x,x+T));return f}if(v<=12||m.length<2&&v<=16)return[y];let g=Math.ceil(v/2),w=0,S=1e9;for(let M=0;M<m.length-1;M++)w+=Array.from(m[M]).length,Math.abs(w-v/2)<S&&(S=Math.abs(w-v/2),g=w);return S>v*.25&&(g=Math.ceil(v/2)),[y.slice(0,g),y.slice(g)]}function p(d,m,y){c(),a.clearRect(0,0,n,s);let v=u(d).slice(0,4),g=v.reduce((f,x)=>f+x.length,0),w=Math.max(1,...v.map(f=>f.length)),S,M,T;if(t?(S=Math.min(s*.8/w,n*.9/(v.length*1.16),n*.42),M=S*1.16,T=s*.06):(S=Math.min(s*.66/v.length/1.1,n*.94/w),M=S*1.1,T=Math.max(s*.04,(s*.8-v.length*M)/2+(M-S)/2)),a.textAlign="center",a.textBaseline="middle",a.font=`800 ${Math.round(S*.86)}px ${xr}`,a.fillStyle="#fff",v.forEach((f,x)=>f.forEach((_,L)=>{let C,D;t?(C=n/2+(v.length-1)/2*M-x*M,D=T+(L+.5)*S):(C=(n-f.length*S)/2+(L+.5)*S,D=T+x*M+S/2),a.save(),a.translate(C,D),t&&_2.has(_)&&a.rotate(Math.PI/2),t&&M2.has(_)&&a.translate(S*.3,-S*.3),a.fillText(_,0,S*.04),a.restore()})),m){let f=Math.round(t?n*.06:s*.11);for(;a.font=`700 ${f}px ${xr}`,!(a.measureText(m).width<=n*.92||f<=14);)f-=2;a.fillStyle="rgba(226,232,240,.92)",a.fillText(m,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(S,M,T,v.length),l.n.value.set(v[0]?v[0].length:0,v[1]?v[1].length:0,v[2]?v[2].length:0,v[3]?v[3].length:0),l.t.value.z=y,l.t.value.w=g,o.needsUpdate=!0}function h(){o&&(o.dispose(),o=null)}return{u:l,draw:p,dispose:h}}function b2(i){let n=null,s=null,r=null;function a(l,c){r||([n,s]=ko(1024,256),r=new mn(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let u=150;for(;s.font=`900 ${u}px ${xr}`,!(s.measureText(l).width<=1024*.94||u<=40);)u-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=u*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(l,1024/2,256*.62),s.fillStyle="#fff",s.fillText(l,1024/2,256*.62),c&&(s.font=`800 46px ${xr}`,s.fillStyle="#ffe08a",s.fillText(c,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}function o(){r&&(r.dispose(),r=null)}return{tex:r,draw:a,dispose:o}}function S2(i){let n=null,s=null,r=null;function a(l,c){r||([n,s]=ko(640,200),r=new mn(n),r.colorSpace=en,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let u=40;s.beginPath(),s.moveTo(u,8),s.arcTo(632,8,632,192,u),s.arcTo(632,192,8,192,u),s.arcTo(8,192,8,8,u),s.arcTo(8,8,632,8,u),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${xr}`,s.fillText(l||"YOU",640/2,c?200*.38:200/2,640*.9),c&&(s.font=`700 44px ${xr}`,s.fillText(c,640/2,200*.74,640*.9)),r.needsUpdate=!0}function o(){r&&(r.dispose(),r=null)}return{draw:a,ready:()=>!!r,asp:640/200,dispose:o}}function w2(){let[t,e]=ko(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,a,o=78)=>{e.font=`${o}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,a*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${xr}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new mn(t);return s.colorSpace=en,s}function T2(){let[i,t]=ko(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new mn(i);return n.colorSpace=en,n}var A2=`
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
  }`,E2=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
  uniform vec3 uPal[8], uC1, uC2, uC3, uStageCol;
  uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uBlackout, uHdr;
  uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${Cu}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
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
    for (int i = 0; i < ${Cu}; i++) {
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
  }`;var C2=()=>{};function rm(i,t){let e=typeof t=="number"?Array.from({length:t},()=>({x:0,y:0,z:0,sx:1,sy:1})):t,n=e.length,s=new Ue(1,1);s.translate(0,.5,0);let r=new Float32Array(n);for(let h=0;h<n;h++)r[h]=h;s.setAttribute("aSeed",new Je(r,1));let a=new Te({uniforms:{...i},transparent:!0,depthWrite:!1,blending:Sn,side:Qe,vertexShader:`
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
      }`}),o=new pn(s,a,Math.max(1,n));o.count=n;let l=new Pe,c=new q,u=new En,p=new q;for(let h=0;h<n;h++){let d=e[h];l.compose(c.set(d.x,d.y,d.z),u,p.set(d.sx,d.sy,1)),o.setMatrixAt(h,l)}return o.instanceMatrix.needsUpdate=!0,o.renderOrder=3,o.frustumCulled=!1,o.raycast=C2,o}function am(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var R2=["truss","pod","mh","up","back","boom","follow"],Gf={truss:28,pod:26,mh:34,up:26,back:30,boom:26,follow:44},Vf={truss:.92,pod:1.05,mh:1.25,up:1.05,back:1.35,boom:.88,follow:.55},Zs={truss:[.11,2],pod:[.09,1.65],mh:[.045,.52],up:[.045,.72],back:[.045,.48],boom:[.06,.88],follow:[.12,1.3]},P2={truss:.62,pod:.58,mh:.64,up:.44,back:.58,boom:.58},om={truss:[6,1],pod:[5,.9],mh:[3,.85],up:[4,.65],back:[3,.2],boom:[4,.8],follow:[3,0]},Ho=32,I2=new Zt("#ffeed6"),Go=new Zt("#f2f6ff"),Ru=()=>{},lm=(i,t,e)=>Math.min(e,Math.max(t,i));function cm(i,t,e,{scale:n=1,tier:s=2,reduce:r=!1}={}){let a=[],o=[];for(let b of R2){let k=e[b]||0;for(let at=0;at<k;at++){let dt=a.length,It=b!=="follow"?o.length:-1;It>=0&&o.push(dt),a.push({position:new q,dir:new q(0,b==="truss"||b==="pod"?-1:1,0),userData:{kind:b,i:at,n:k,x:k>1?at/(k-1)*2-1:0,side:at%2?1:-1,ph:at*1.7,col:at%3,idx:dt,lensIdx:It}})}}let l=a.length,c=o.length,u={uTier:{value:s},uSpread:{value:1},uGobo:{value:0},uSpin:{value:0},uPrism:{value:0},uFloorY:{value:0}},p=new je(1,1,1,24,1,!0);p.translate(0,-.5,0);let h=new Float32Array(l*4),d=new Float32Array(l*3),m=new Float32Array(l*2),y=new Float32Array(l*3);a.forEach(({userData:{kind:b,ph:k,side:at}},dt)=>{h.set([Zs[b][0],Zs[b][1]*n,Gf[b]*n,Vf[b]],dt*4),y.set([om[b][0],om[b][1],k*at],dt*3),m[dt*2]=Gf[b]*n});let v=new Je(d,3),g=new Je(m,2);p.setAttribute("aGeom",new Je(h,4)),p.setAttribute("aGobo",new Je(y,3)),p.setAttribute("aCol",v),p.setAttribute("aDyn",g);let w=new Te({uniforms:{...t,...u},...mi,side:Gn,vertexShader:`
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
      ${Qn}
      ${Oo}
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
      }`}),S=new pn(p,w,Math.max(1,l));S.count=l,S.frustumCulled=!1,S.raycast=Ru,l>0&&i.add(S);let M=new je(.18,.24,.52,8);M.translate(0,.24,0);let T=new In({color:"#151923",metalness:.72,roughness:.36}),f=new pn(M,T,Math.max(1,c));f.count=c,f.frustumCulled=!1,f.raycast=Ru,c>0&&i.add(f);let x=new Ue(1,1),_=new Float32Array(Math.max(1,c)*3),L=new Float32Array(Math.max(1,c)*4),C=new Je(_,3),D=new Je(L,4);x.setAttribute("aCol",C),x.setAttribute("aDir",D);let H=new Te({uniforms:{...t,...u},...mi,vertexShader:`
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
      ${Qn}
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
      }`}),B=new pn(x,H,Math.max(1,c));B.count=c,B.renderOrder=3,B.frustumCulled=!1,B.raycast=Ru,c>0&&i.add(B);let R=new Ue(2,2),z=new Float32Array(Ho*4),V=new Float32Array(Ho*3),K=new Je(z,4),vt=new Je(V,3);R.setAttribute("aCol",K),R.setAttribute("aGobo",vt);let et=new Te({uniforms:{...t,...u},...mi,side:Qe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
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
      ${Qn}
      ${Oo}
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
      }`}),U=new pn(R,et,Ho);U.count=0,U.visible=!1,U.frustumCulled=!1,U.raycast=Ru,i.add(U);let P=new q,yt=new q,bt=new Pe,$=new En,lt=new En,ft=new q(1,1,1),Gt=new q(0,-1,0),Y=new q,Vt=new q,se=new q,zt=new q,le=new q(0,1,0);function Jt(){let b=Math.sqrt(n);o.forEach((k,at)=>{let dt=a[k],It=P2[dt.userData.kind]*b;P.copy(dt.position),(dt.userData.kind==="truss"||dt.userData.kind==="pod")&&(P.y-=.26),B.setMatrixAt(at,bt.compose(P,lt,yt.set(It,It,It)))}),B.instanceMatrix.needsUpdate=!0}let Ot=new Zt("#02b4f5"),Wt=new Zt("#ff2e7e"),ce=Ot.clone(),fe=Wt.clone(),te=Go.clone(),re="",kt=!0,de="",Kt={};function Me(b){let k=new Zt(b);return k.getHSL(Kt),Kt.s>.3&&Kt.l<.93?k.setHSL(Kt.h,Math.min(1,Kt.s*1.25),lm(Kt.l,.42,.54)):k}function J(b){let k=(b&&b.length?b:["#02b4f5"]).map(Me),at=It=>It.getHSL(Kt).s>.3&&Kt.l>.12&&Kt.l<.93;Ot=k.find(at)||k[0];let dt=k.find(It=>at(It)&&Math.abs(It.r-Ot.r)+Math.abs(It.g-Ot.g)+Math.abs(It.b-Ot.b)>.24);dt?Wt=dt:(Ot.getHSL(Kt),Wt=new Zt().setHSL((Kt.h+.09)%1,.95,.56)),de||(ce.copy(Ot),fe.copy(Wt),te.copy(Go),kt=!0)}function _e(b,k){let at=b?`${b}|${k||""}`:"";at!==de&&(de=at,b?(ce.copy(Me(b)),fe.copy(k?Me(k):Go),te.copy(k?new Zt(k):Go)):(ce.copy(Ot),fe.copy(Wt),te.copy(Go)),kt=!0)}function ye(b){if(!(!kt&&b===re)){re=b,kt=!1;for(let k=0;k<l;k++){let{kind:at,i:dt,x:It,lensIdx:Nt}=a[k].userData,xt=ce;at==="follow"?xt=I2:at==="back"?xt=dt%2&&b!=="primary"?te:ce:b==="whiteAccent"?xt=at==="mh"||at==="pod"&&dt%2===1||at==="truss"&&dt%4===1?te:ce:b==="splitLR"?xt=It<0?ce:fe:b==="dual"&&(xt=at==="mh"||at==="boom"||at==="pod"?fe:ce),d.set([xt.r,xt.g,xt.b],k*3),Nt>=0&&_.set([xt.r,xt.g,xt.b],Nt*3)}v.needsUpdate=C.needsUpdate=!0}}function ne(b,k,at,dt,It,Nt){let{kind:xt,i:Et,x:Lt,side:G,ph:Ct}=k.userData,W=r?0:Math.sin(It.swing*Math.PI*.5+Ct)*.045;if(xt==="truss"||xt==="pod"){let Z=xt==="pod",nt=0,gt=Z?.28:.16;if(at==="apex"){b.set(-Lt*.35,-.78,.52).normalize();return}at==="curtain"||at==="standby"?(nt=Z?Lt*.12:0,gt=Z?.24:.16):at==="razor"?(nt=G*(Et%3===0?.76:.34),gt=Z?.42:Et%2?.52:.24):at==="lattice"?(nt=G*(Z?1.08:1.26)+Lt*.12,gt=(Z?.62:.56)+.08*Math.sin(dt*1.1+Ct)):at==="xcross"?(nt=G*(Z?.92:1.18),gt=Z?.56:.52):at==="chase"?(nt=G*.55,gt=Et%2?.66:.24):at==="fanout"?(nt=Lt*(Z?1.05:.88),gt=(Z?.88:.8)+.12*Math.sin(dt*1.3+Ct)):at==="wave"?(nt=.4*Math.sin(dt*.85+Lt*2.2),gt=.56+.38*Math.sin(dt+Lt*2.4+(Z?1.2:0))):(nt=.85*Math.sin(dt*1.9+Ct),gt=.58+.42*Math.sin(dt*1.15+Ct*.85)),nt+=W,b.set(Math.sin(nt)*Math.sin(gt),-Math.cos(gt),Math.cos(nt)*Math.sin(gt));return}if(xt==="boom"){let Z=Math.floor(Et/2),nt=.04-Z*.1,gt=.12;if(at==="razor")nt=Z%2?.14:-.18,gt=.28;else if(at==="lattice")nt=-.22+Z*.18,gt=.68+.22*Math.sin(dt*1.15+Z);else if(at==="xcross")nt=Z%2?.32:-.18;else if(at==="chase")nt=-.22+Z*.24;else if(at==="fanout")nt=.18+Z*.11,gt=.95;else if(at==="wave")nt=.16*Math.sin(dt+Z*1.1);else if(at==="apex"){b.subVectors(Nt,k.position).normalize();return}else at==="ballyhoo"&&(nt=.32*Math.sin(dt*1.7+Ct),gt=.38+.42*Math.sin(dt*1.2+Z));b.set(-G,nt+W,gt).normalize();return}let I=xt==="back",F=xt==="up",X=0,pt=I?.48:F?.28:.26;if(at==="apex"){let Z=Vt.set(Nt.x,Nt.y+(xt==="mh"?9:6),Math.max(Nt.z+8,k.position.z+4));b.subVectors(Z,k.position).normalize();return}at==="curtain"||at==="standby"?X=I?Lt*.22:F?Lt*.08:Lt*.12:at==="razor"?(X=(Et%3===0?0:G*(I?.34:.46))+Lt*.08,pt+=Et%2?.14:.05):at==="lattice"?(X=G*(I?.52:.66)+Lt*.14,pt+=.18+.08*Math.sin(dt*1.2+Ct)):at==="xcross"?(X=G*(I?.38:.54),pt+=.1):at==="chase"?(X=G*(I?.22:.34)+Lt*.14,pt+=.14):at==="fanout"?(X=Lt*(I?.68:.86),pt+=(I?.24:.44)+.08*Math.sin(dt*1.3+Ct)):at==="wave"?(X=.3*Math.sin(dt+Lt*2.8),pt+=.16+.16*Math.sin(dt*.75+Lt)):(X=G*(.24+.46*(.5+.5*Math.sin(dt*1.65+Math.floor(Et/2)*.7)))+Lt*.2,pt+=.28+.32*Math.sin(dt*1.15+Ct)),X+=W,b.set(Math.sin(X),Math.cos(X)*Math.cos(pt),Math.sin(pt)).normalize()}let Bt=0;function wt(b,k,at,dt){for(let It of dt){let Nt=(b.y-It.y)/-k.y,xt=b.x+k.x*Nt,Et=b.z+k.z*Nt;if(Nt>0&&xt>It.x0&&xt<It.x1&&Et>It.z0&&Et<It.z1)return Bt=It.y,Nt}return Bt=at,(b.y-at)/-k.y}function Xt(b,k,at,dt,It,Nt,xt,Et,Lt,G=!1){let Ct=Math.min(4.2,1/Math.max(.24,Math.abs(It.y)));se.set(It.x,0,It.z),se.lengthSq()<1e-4&&se.set(1,0,0),se.normalize(),zt.crossVectors(le,se),bt.makeBasis(se.multiplyScalar(Nt*Ct),zt.multiplyScalar(Nt),le),bt.setPosition(k,at+(G?-.18-b*.002:.035+b*.0012),dt),U.setMatrixAt(b,bt),z.set([d[xt],d[xt+1],d[xt+2],Et],b*4),V.set([y[Lt],y[Lt+1],y[Lt+2]],b*3)}function jt(b,{light:k,dt:at=.016,floorY:dt=0,decks:It=[],apex:Nt,follow:xt,roofY:Et=null,roofBounds:Lt=null}){u.uSpread.value=k.beamSpread,u.uGobo.value=k.goboDepth,u.uSpin.value=k.spinPhase,u.uPrism.value=k.prism||0,u.uFloorY.value=dt,_e(k.c1||null,k.c2||null),ye(k.colorMode);let G=k.preset==="ballyhoo"||k.preset==="razor"||k.preset==="lattice",Ct=r?1:1-Math.exp(-at/(G?.1:.26)),W=b.hit||0,I=Math.floor(b.swing*(k.preset==="ballyhoo"?2:1)),F=k.phaser||0,X=k.preset==="ballyhoo"?.85:.5,pt=k.sparse>0?.3:.44,Z=s>=2?18:s>=1?8:0,nt=Et&&s>=1?s>=2?14:6:0,gt=0,Dt=0,j=0;for(let Q=0;Q<l;Q++){let _t=a[Q],{kind:it,i:Ut,x:ut,lensIdx:ot}=_t.userData,Pt=Gf[it]*n,Mt=k[it]!=null?k[it]:k.truss,tt=Pt,ct=Mt*(it==="follow"||it==="back"?.88+W*.18:.78+W*.55);if(k.sparse>0&&(it==="mh"||it==="up"||it==="truss"||it==="pod")){let qt=((I>>1)+Ut)%3,$t=Math.abs(ut),Yt=((b.swing*X-$t*1.1)%1+1)%1,ee=Yt<pt?Math.sin(Yt/pt*Math.PI):0,pe=qt===0?1.15+.35*ee*F:1-k.sparse*(.94-.38*ee*F);ct*=pe}else if(F>.05&&(it==="mh"||it==="up"||it==="truss"||it==="pod"||it==="boom")){let qt=Math.abs(ut),$t=((b.swing*X-qt*1.15)%1+1)%1,Yt=$t<pt?Math.sin($t/pt*Math.PI):0,ee=1-F*.56+F*.96*Yt;if(k.chase){let pe=(I+(it==="boom"?Ut>>1:Ut)&1)===0;ee*=k.preset==="chase"?pe?1.2:.14:pe?1.1:.62}ct*=ee}else if(k.chase&&(it==="mh"||it==="up"||it==="truss"||it==="pod"||it==="boom")){let qt=(I+(it==="boom"?Ut>>1:Ut)&1)===0;ct*=k.preset==="chase"?qt?1.25:.08:qt?1.12:.52}it==="follow"?(xt(_t,b,Vt),_t.dir.subVectors(Vt,_t.position),tt=_t.dir.length()*1.12,_t.dir.normalize()):(ne(Y,_t,k.preset,k.sweep,b,Nt),_t.dir.lerp(Y,Ct),_t.dir.lengthSq()<1e-6&&_t.dir.copy(Y),_t.dir.normalize());let Ht=_t.dir;if(Ht.y<-.08&&ct>.004){let qt=wt(_t.position,Ht,dt,It);if(it!=="follow"&&(tt=Math.min(Pt*1.55,qt*1.24)),Dt<Z&&gt<Ho&&qt<Pt*1.55&&!(_t.userData.n>Z&&Ut%2)){let $t=Zs[it][0]+(Zs[it][1]*n*k.beamSpread-Zs[it][0])*qt/Pt,Yt=ct*Vf[it]*1.35*(.38+.62*-Ht.y)/(.55+.38*$t/2);Xt(gt,_t.position.x+Ht.x*qt,Bt,_t.position.z+Ht.z*qt,Ht,$t,Q*3,Yt,Q*3,!1),gt++,Dt++}}else if(Et&&Ht.y>.18&&ct>.08&&(it==="mh"||it==="up"||it==="back")){let qt=Et(_t.position.x,_t.position.z),$t=(qt-_t.position.y)/Ht.y;if($t>4&&$t<Pt*2.4){let Yt=_t.position.x+Ht.x*$t,ee=_t.position.z+Ht.z*$t;if(qt=Et(Yt,ee),$t=(qt-_t.position.y)/Ht.y,Yt=_t.position.x+Ht.x*$t,ee=_t.position.z+Ht.z*$t,(!Lt||(Lt.r?Math.hypot(Yt-(Lt.cx||0),ee-(Lt.cz||0))<Lt.r:Math.abs(Yt)<Lt.x&&Math.abs(ee)<Lt.z))&&$t>4&&$t<Pt*2.4&&(tt=Math.min(tt,$t*1.06),j<nt&&gt<Ho&&(Ut%2===0||s>=2))){let Se=Math.min(6.5*n,Math.max(1.2,(Zs[it][0]+(Zs[it][1]*n*k.beamSpread-Zs[it][0])*$t/Pt)*1.35)),we=ct*Vf[it]*.68*(.3+.7*Ht.y)*Math.max(.2,1-$t/(Pt*2.6));Xt(gt,Yt,qt,ee,Ht,Se,Q*3,we,Q*3,!0),gt++,j++}}}$.setFromUnitVectors(Gt,Ht),S.setMatrixAt(Q,bt.compose(_t.position,$,ft)),m[Q*2]=tt,m[Q*2+1]=ct,ot>=0&&(L.set([Ht.x,Ht.y,Ht.z,ct],ot*4),f.setMatrixAt(ot,bt.compose(_t.position,$,ft)))}S.instanceMatrix.needsUpdate=g.needsUpdate=D.needsUpdate=!0,c>0&&(f.instanceMatrix.needsUpdate=!0),U.count=gt,U.visible=gt>0,gt&&(U.instanceMatrix.needsUpdate=K.needsUpdate=vt.needsUpdate=!0)}function N(b){s=lm(b,0,2),u.uTier.value=s,s||(U.visible=!1)}return{beams:a,beamMesh:S,headMesh:f,lensMesh:B,poolMesh:U,placeLenses:Jt,setColors:J,setTier:N,update:jt,state:()=>({beams:l,pools:U.visible?U.count:0,tier:s})}}var Pu=()=>{},L2=`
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
  }`,D2=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit, uHdr, uReduce;
  ${Qn}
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
  }`,N2=`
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
  }`,U2=`
  varying float vT; varying float vD; varying float vAlt; varying float vCore;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix, uReduce;
  ${Qn}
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
  }`,um=`
  attribute float aAlt;
  varying vec2 vUv; varying float vD; varying float vAlt;
  void main() {
    vUv = uv;
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,F2=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix, uReduce;
  ${Qn}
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
  }`,O2=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uHdr, uLaserMix;
  ${Qn}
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
  }`;function B2({venue:i,seats:t=[],front:e,zBack:n}){let s=i&&i.floor&&i.floor.w?i.floor.w/2:48,r=i&&i.floor&&i.floor.d?i.floor.d/2:Math.abs(n||90),a=Math.max(0,r-s),o=1/0,l=0,c=!1;for(let M=0;M<t.length;M++){let T=t[M];if(T.kind!=="floor")continue;c=!0,T.z<o&&(o=T.z);let f=Math.max(-a,Math.min(a,T.z)),x=Math.hypot(T.x,T.z-f);x>l&&(l=x)}c||(l=s*.84,o=e+5);let u=Math.min(s-1.5,Math.max(l+1.5,(l+s)/2)),p=Math.min(o-2.2,(e+o)/2),h=Math.max(0,-a-p),d=Math.sqrt(Math.max(1,u*u-h*h)),m=Math.asin(Math.min(.95,h/u)),y=[],v=(M,T,f,x,_,L)=>{for(let C=0;C<L;C++){let D=x+(_-x)*(C/L);y.push([M+Math.cos(D)*f,T+Math.sin(D)*f])}};for(let M=0;M<24;M++)y.push([-d+2*d*M/24,p]);m>.01&&v(0,-a,u,-m,0,10);for(let M=0;M<24;M++)y.push([u,-a+2*a*M/24]);v(0,a,u,0,Math.PI,48);for(let M=0;M<24;M++)y.push([-u,a-2*a*M/24]);m>.01&&v(0,-a,u,Math.PI,Math.PI+m,10);let g=[0];for(let M=0;M<y.length;M++){let T=y[M],f=y[(M+1)%y.length];g.push(g[M]+Math.hypot(f[0]-T[0],f[1]-T[1]))}let w=g[y.length]||1;function S(M){let T=(M%1+1)%1*w,f=0,x=y.length;for(;x-f>1;){let H=f+x>>1;g[H]<=T?f=H:x=H}let _=y[f],L=y[(f+1)%y.length],C=g[f+1]-g[f]||1,D=(T-g[f])/C;return{x:_[0]+(L[0]-_[0])*D,z:_[1]+(L[1]-_[1])*D,yaw:Math.atan2(L[0]-_[0],L[1]-_[1])}}return{rx:u,zFront:p,total:w,at:S}}function z2({venue:i,front:t,zBack:e}){let n=Math.min(48,i.floor.w*.42),s=Math.min(54,(e-t)*.42),r=t+s+8;return{rx:n,rz:s,cz:r,at(a){let o=a*Math.PI*2;return{x:Math.sin(o)*n,y:22+Math.sin(o*2)*1.8,z:r-Math.cos(o)*s}}}}function hm({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:a,trussY:o,zBack:l,venue:c,seats:u=[],fxCfg:p={},roofY:h=null,roofBounds:d=null,mobile:m=!1,reduce:y=!1,silhouetteTex:v,glowTex:g}){let w=p||{},S=new $e;i.add(S);let M=new dn,T=null,f=0;if(w.splitScreen&&s){let{sc:Jt,pos:Ot}=s,Wt=Jt.w/2+.15,ce=new In({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),fe=new rn({color:"#5fd4ff",transparent:!0,opacity:.8,blending:Sn}),te=re=>{let kt=new $e,de=new Qt(new Oe(Wt,Jt.h+.2,.14),ce);kt.add(de);let Kt=new Qt(new Ue(.18,Jt.h),fe);return Kt.position.set(-re*(Wt/2-.09),0,.09),kt.add(Kt),kt.position.set(Ot.x+re*(Wt/2),Ot.y,Ot.z+.12),t.add(kt),{g:kt,side:re,x0:Ot.x+re*(Wt/2),travel:Wt+1.4}};T={list:[te(-1),te(1)],seamMat:fe,doorMat:ce}}let x={uWater:{value:0}},_=null,L=!1,C=0,D=0;function H(){if(L||!w.water)return;L=!0;let Jt=new Te({uniforms:{...e,...x},transparent:!0,depthWrite:!1,blending:Sn,side:Qe,vertexShader:L2,fragmentShader:D2}),Ot=new Ue(1,1);Ot.translate(0,.5,0);let Wt=m?4:6;_=new pn(Ot,Jt,Wt);for(let ce=0;ce<Wt;ce++){let fe=(ce+.5)/Wt-.5;M.position.set(fe*(n.w*.78),n.h,a-.45),M.rotation.set(0,0,0),M.scale.set(2.8,12.5,1),M.updateMatrix(),_.setMatrixAt(ce,M.matrix)}_.instanceMatrix.needsUpdate=!0,_.visible=!1,_.frustumCulled=!1,_.raycast=Pu,S.add(_)}let B={uI:{value:0},uLaserCol:{value:new Zt("#dceeff")},uLaserMix:{value:0}},R=null,z=null,V=null,K=[],vt=!1;function et(){if(vt||!w.lasers)return;vt=!0;let Jt=m?16:24,Ot=new je(.04,.22,140,6,1,!0);Ot.translate(0,-70,0);let Wt=new Float32Array(Jt);for(let re=0;re<Jt;re++){let kt=re/(Jt-1)*2-1;Wt[re]=re%2?1:0,K.push({k:kt,x:kt*(n.w*.48),y:o-.15,z:r.z+1.5})}Ot.setAttribute("aAlt",new Je(Wt,1));let ce=new Te({uniforms:{...e,...B},...mi,side:Qe,vertexShader:N2,fragmentShader:U2});R=new pn(Ot,ce,Jt),R.visible=!1,R.frustumCulled=!1,R.raycast=Pu,S.add(R);let fe=new Ue(110,125);fe.translate(0,62.5,0),fe.setAttribute("aAlt",new Je(new Float32Array([0,.5,1]),1));let te=new Te({uniforms:{...e,...B},...mi,side:Qe,vertexShader:um,fragmentShader:F2});if(z=new pn(fe,te,3),z.visible=!1,z.frustumCulled=!1,z.raycast=Pu,S.add(z),h){let re=new Ue(2.6,2.6);re.rotateX(Math.PI/2),re.setAttribute("aAlt",new Je(Wt.slice(),1));let kt=new Te({uniforms:{...e,...B},...mi,side:Qe,vertexShader:um,fragmentShader:O2});V=new pn(re,kt,Jt),V.visible=!1,V.frustumCulled=!1,V.raycast=Pu,S.add(V)}}let U=null,P=!1,yt=!1,bt=0,$=null,lt=null,ft=null,Gt=null,Y=w.roam||"";function Vt(){if(!(P||!Y)){if(P=!0,Y==="balloon"){U=new $e,lt=new In({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let Jt=new Qt(new Ai(4.2,20,14),lt);Jt.position.y=6.2,U.add(Jt),$=new Fi(new wi({map:g,color:"#5fd4ff",transparent:!0,opacity:.5,blending:Sn,depthWrite:!1})),$.scale.set(14,14,1),$.position.y=6.2,U.add($);let Ot=new rn({color:"#cbd5e1"});for(let[fe,te]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let re=new Qt(new je(.03,.03,3.2,4),Ot);re.position.set(fe,2.5,te),U.add(re)}let Wt=new Qt(new Oe(2.1,1.1,2.1),new In({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));Wt.position.y=.55,U.add(Wt);let ce=new Fi(new wi({map:v,transparent:!0,depthWrite:!1}));ce.scale.set(1.12,1.68,1),ce.position.set(0,1.48,0),U.add(ce),U.visible=!1,i.add(U)}else if(Y==="cart"){ft=B2({venue:c,seats:u,front:a,zBack:l}),U=new $e,lt=new In({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let Jt=new Qt(new Oe(2.2,1.4,3.4),lt);Jt.position.y=.7,U.add(Jt);let Ot=new Qt(new Oe(2.35,.16,3.55),new rn({color:"#7dd3fc"}));Ot.position.y=1.42,U.add(Ot),$=new Fi(new wi({map:g,color:"#5fd4ff",transparent:!0,opacity:.45,blending:Sn,depthWrite:!1})),$.scale.set(8,8,1),$.position.y=2.4,U.add($);let Wt=new Fi(new wi({map:v,transparent:!0,depthWrite:!1}));Wt.scale.set(1.12,1.68,1),Wt.position.set(0,2.25,0),U.add(Wt),U.visible=!1,i.add(U)}}}function se(Jt){if(U){if(Y==="balloon"){Gt=Gt||z2({venue:c,front:a,zBack:l});let Ot=Gt.at(Jt);U.position.set(Ot.x,Ot.y,Ot.z)}else if(Y==="cart"&&ft){let Ot=ft.at(Jt);U.position.set(Ot.x,.05,Ot.z),U.rotation.y=Ot.yaw}}}function zt(Jt){return Y?(yt=!!Jt,yt&&(Vt(),se(bt)),yt):!1}function le(Jt,Ot,Wt,ce,fe=1,te=null){if(T){f+=((Ot?1:0)-f)*Math.min(1,Jt*(y?40:1.8));let de=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;T.list.forEach(Kt=>{Kt.g.position.x=Kt.x0+Kt.side*Kt.travel*de,Kt.g.visible=f<.995}),T.seamMat.color.copy(e.uC1.value),T.seamMat.opacity=(1-de)*(.45+.45*(1-ce))}let re=Ot||ce<.98;if(w.water&&(re||C>.02)){H(),re&&e.uFireK.value>.1&&(D=Math.max(D,2.4)),D>0&&(D=Math.max(0,D-Jt));let kt=re&&Wt?Math.max(e.uFireK.value,D>0?Math.min(1,D*.8):0,Wt.raise>.65?(Wt.raise-.55)*1.6:0):0;C+=(kt-C)*Math.min(1,Jt*(kt>C?7:2.6)),x.uWater.value=C,_&&(_.visible=C>.02)}if(w.lasers&&(re||vt)){re&&et();let kt=re&&Wt,de=Wt&&Wt.t||0,Kt=Wt&&Wt.hit||0,Me=Wt&&Wt.raise||0,J=e.uFireK.value,_e=kt?wn.clamp(.24+Kt*.36+Me*.36+J*.45,0,1)*fe:0;if(R){let ye=_e>.04;if(R.visible=ye,z&&(z.visible=ye),V&&(V.visible=ye),B.uI.value=_e,te&&te.laserCol?(B.uLaserCol.value.set(te.laserCol),B.uLaserMix.value=1):B.uLaserMix.value=0,ye){let ne=!!(te&&te.preset==="lattice");M.scale.set(1,1,1);for(let Bt=0;Bt<K.length;Bt++){let wt=K[Bt],Xt=y?0:Math.sin(de*(ne?1.15:.95)+wt.k*2.2)*(ne?.16:.32),jt=Bt%2?1:-1,N=ne?-Math.PI*.61-Bt%3*.085-Math.cos((y?0:de*.7)+Bt)*.06:-Math.PI*.68-Math.cos((y?0:de*.58)+Math.abs(wt.k)*1.6)*.16,b=ne?jt*(.72+Math.abs(wt.k)*.34)+Xt:wt.k*.58+Xt,k=ne?jt*.52+wt.k*.18:wt.k*.4;if(M.position.set(wt.x,wt.y,wt.z),M.rotation.set(N,b,k),M.updateMatrix(),R.setMatrixAt(Bt,M.matrix),V&&h){let at=-M.matrix.elements[4],dt=-M.matrix.elements[5],It=-M.matrix.elements[6],Nt=!1;if(dt>.08){let xt=h(wt.x,wt.z+35),Et=Math.min(130,Math.max(10,(xt-wt.y)/dt)),Lt=wt.x+at*Et,G=wt.z+It*Et;xt=h(Lt,G),Et=Math.min(130,Math.max(10,(xt-wt.y)/dt)),Lt=wt.x+at*Et,G=wt.z+It*Et,(!d||(d.r?Math.hypot(Lt-(d.cx||0),G-(d.cz||0))<d.r:Math.abs(Lt)<d.x&&Math.abs(G)<d.z))&&(M.position.set(Lt,h(Lt,G)-.25,G),M.rotation.set(0,0,0),M.scale.setScalar(1+Kt*.5),M.updateMatrix(),V.setMatrixAt(Bt,M.matrix),Nt=!0)}Nt||(M.position.set(0,-999,0),M.scale.setScalar(0),M.updateMatrix(),V.setMatrixAt(Bt,M.matrix)),M.scale.set(1,1,1)}}if(R.instanceMatrix.needsUpdate=!0,V&&(V.instanceMatrix.needsUpdate=!0),z){let Bt=y?0:de;for(let wt=0;wt<3;wt++){let Xt=wt-1;M.position.set(Xt*(n.w*.22),o-.3,r.z+1.8),M.rotation.set(Math.PI*.41+Math.sin(Bt*.52+wt*2.1)*.09,Xt*.24+Math.cos(Bt*.38+wt)*.14,Math.sin(Bt*.45+wt*1.7)*.18),M.scale.set(1,1,1),M.updateMatrix(),z.setMatrixAt(wt,M.matrix)}z.instanceMatrix.needsUpdate=!0}}}}if(Y&&(yt||P)){let kt=yt&&re;if(kt&&Vt(),U&&(U.visible=kt,kt)){y||(bt=(bt+Jt/46)%1),se(bt);let de=e.uC1.value;lt&&lt.emissive.copy(de),$&&$.material.color.copy(de)}}}return{update:le,setRoam:zt,triggerWater(){w.water&&(H(),D=2.4)},isRoam:()=>yt&&!!Y,roamKind:()=>Y,state:()=>({doors:T?+f.toFixed(2):null,water:w.water?+C.toFixed(2):null,lasers:R&&R.visible?K.length:0,roam:yt&&Y?Y:null})}}var k2=`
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
  }`,H2=`
  uniform vec3 uStageCol; uniform float uFireK, uWarmHeat, uHdr;
  varying float vAlpha; varying float vD;
  ${Qn}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uStageCol, vec3(0.84, 0.95, 1.0), 0.45), vec3(1.0, 0.72, 0.35), uWarmHeat * 0.65);
    col = mix(col, vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    float gain = mix(1.0, 1.6, uHdr);
    gl_FragColor = vec4(col * gain, g * vAlpha * fogK(vD));
    #include <colorspace_fragment>
  }`,fm=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,G2=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer, uWarmHeat, uBlackout, uHdr;
  ${Qn}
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
  }`,V2=`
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
  }`,W2=`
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
  }`,X2=`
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
  }`,Y2=`
  varying vec2 vP; varying float vMode; varying float vD; varying float vDir;
  uniform vec3 uStageCol; uniform float uHouse, uThermal, uStrobe, uHdr;
  ${Qn}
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
  }`,q2=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uFireK, uHouse, uBack, uWarmHeat, uHdr;
  ${Qn}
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
  }`;function dm({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:a,venue:o,towers:l=[],backHaze:c=null,mobile:u=!1,reduce:p=!1,glowTex:h}){let d=u?180:380,m=u?140:280,y=!1,v=null,g=null,w=null,S=[],M=null,T=null,f=null,x=null,_=null,L=null,C=null,D=null,H=null,B=null,R=u?1:2,z=99,V=0,K="wave",vt=0,et=9,U=0,P=9,yt=9,bt=.34,$=0,lt=0,ft=9,Gt=0,Y=0,Vt=0,se={dy:0,dYaw:0,dPitch:0},zt=-99,le=new Zt,Jt=new Zt("#ffffff");function Ot(){y&&(v.visible=!p&&R>=1,g.setDrawRange(0,R>=2?d:Math.round(d*.55)),S[0].visible=R>=1,S[1].visible=R>=2,R<1&&L&&(L.visible=!1),M.instanceCount=R>=2?m:Math.round(m*.6))}function Wt(){if(y)return;y=!0;let kt=new $e;i.add(kt);let de=o.floor.w,Kt=Math.min(95,Math.abs(a-s)+18),Me=Math.max(16,r+4);g=new hn;let J=new Float32Array(d*3),_e=new Float32Array(d*3),ye=1337,ne=()=>(ye=ye*16807%2147483647)/2147483647;for(let j=0;j<d;j++)J[j*3]=(ne()-.5)*de*1.15,J[j*3+1]=ne()*Me,J[j*3+2]=s-6+ne()*Kt,_e[j*3]=ne(),_e[j*3+1]=ne(),_e[j*3+2]=ne();g.setAttribute("position",new Un(J,3)),g.setAttribute("aSeed",new Un(_e,3)),w={uPR:{value:1},uSpan:{value:[de,Me]}};let Bt=new Te({uniforms:{...e,...w},transparent:!0,depthWrite:!1,blending:Sn,vertexShader:k2,fragmentShader:H2});v=new hr(g,Bt),v.frustumCulled=!1,v.layers.set(2),kt.add(v);let wt=Math.min(de*.95,n.w*1.85),Xt=Math.min(36,Math.max(20,Kt*.42)),jt=new Ue(wt,Xt);for(let j=0;j<2;j++){let Q=new Te({uniforms:{...e,uLayer:{value:j}},transparent:!0,depthWrite:!1,blending:Sn,side:Qe,vertexShader:fm,fragmentShader:G2}),_t=new Qt(jt,Q);_t.rotation.x=-Math.PI/2,_t.position.set(0,n.h+.35+j*1.75,s+Xt*.32-4),_t.layers.set(2),kt.add(_t),S.push(_t)}let N=new Ue(1,1,1,6);M=new Oi,M.index=N.index,M.attributes.position=N.attributes.position;let b=new Float32Array(m*3),k=new Float32Array(m*3),at=new Float32Array(m*4);for(let j=0;j<m;j++){let Q=j%4-1.5;b[j*3]=Q*(n.w*.24)+(ne()-.5)*1.4,b[j*3+1]=n.h+.3,b[j*3+2]=s-.3,k[j*3]=Q*3.8+(ne()-.5)*14,k[j*3+1]=14+ne()*13,k[j*3+2]=9+ne()*24,at[j*4]=ne()*Math.PI*2,at[j*4+1]=3.2+ne()*5.5,at[j*4+2]=ne(),at[j*4+3]=ne()*.28}M.setAttribute("aOrigin",new Je(b,3)),M.setAttribute("aVel",new Je(k,3)),M.setAttribute("aMisc",new Je(at,4)),M.instanceCount=m,T={uAge:{value:99}};let dt=new Te({uniforms:{...e,...T},transparent:!0,depthWrite:!1,side:Qe,vertexShader:V2,fragmentShader:W2});f=new Qt(M,dt),f.frustumCulled=!1,f.visible=!1,kt.add(f);let It=u?6:8,Nt=u?3:5,xt=It+Nt+l.length,Et=new Ue(2,2),Lt=new Oi;Lt.index=Et.index,Lt.attributes.position=Et.attributes.position,Lt.attributes.uv=Et.attributes.uv;let G=new Float32Array(xt*3),Ct=new Float32Array(xt);for(let j=0;j<It;j++)G.set([((j+.5)/It-.5)*n.w*.88,r+.12,s+.2],j*3);for(let j=0;j<Nt;j++)G.set([((j+.5)/Nt-.5)*n.w*.7,r+.28,s-.15],(It+j)*3);l.forEach((j,Q)=>G.set(j,(It+Nt+Q)*3)),Ct.fill(1,It),Lt.setAttribute("aPos",new Je(G,3)),Lt.setAttribute("aMode",new Je(Ct,1)),Lt.instanceCount=xt,_={uSize:{value:Math.max(1.8,Math.min(3,n.w*.06))},uThermal:{value:0},uStrobe:{value:0}};let W=new Te({uniforms:{...e,..._},...mi,vertexShader:X2,fragmentShader:Y2});x=new Qt(Lt,W),x.frustumCulled=!1,x.renderOrder=4,x.layers.set(2),kt.add(x),c&&(C={uBack:{value:0}},L=new Qt(new Ue(c.w,c.h),new Te({uniforms:{...e,...C},...mi,side:Qe,vertexShader:fm,fragmentShader:q2})),L.position.set(c.x,c.y+c.h/2,c.z),L.visible=!1,L.raycast=()=>{},kt.add(L)),D=new $e,D.visible=!1,D.layers.set(2);let I=new Qt(new je(.0165,.0145,.13,14),new In({color:"#121622",roughness:.48,metalness:.4}));I.position.y=.065;let F=new Qt(new je(.0205,.0175,.022,14),new In({color:"#cbd5e1",roughness:.22,metalness:.88}));F.position.y=.134;let X={uStickCol:{value:new Zt("#02b4f5")},uBoost:{value:0},uHdr:e.uHdr};H=new Te({uniforms:X,vertexShader:`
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
          float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 1e-4, 0.9999);
          // \u4E2D\u5FC3\u9AD8\u4EAE LED \u5C0E\u5149\u82AF\uFF0B\u5916\u5C64\u78E8\u7802\u58D3\u514B\u529B\u98FD\u548C\u8272\uFF0B\u83F2\u6D85\u723E\u73BB\u7483\u53CD\u5149\u908A
          float core = pow(ndv, 2.8);
          float rim = pow(1.0 - ndv, 2.6);
          float grad = mix(1.15, 0.82, smoothstep(0.0, 1.0, vUv.y));
          vec3 col = mix(uStickCol * 1.15, vec3(1.0), core * (0.42 + uBoost * 0.28)) * grad + mix(uStickCol, vec3(1.0), 0.5) * rim * 0.35;
          float gain = mix(1.0, 1.38 + uBoost * 0.45, uHdr);
          gl_FragColor = vec4(col * gain, 1.0);
          #include <colorspace_fragment>
        }`}),H.userData={u:X};let pt=new Qt(new je(.0185,.0175,.215,16),H);pt.position.y=.252;let Z=new Qt(new je(.013,.0185,.022,16),H);Z.position.y=.37,D.add(I,F,pt,Z),D.traverse(j=>{j.layers.set(2),j.renderOrder=8}),t.add(D),B=new $e,B.visible=!1;let nt=new In({color:"#151a28",roughness:.72,metalness:.12}),gt=new Qt(new je(.036,.032,.11,12),nt);gt.scale.set(1,1,.45),gt.position.y=.055;let Dt=new Qt(new je(.026,.03,.14,10),nt);Dt.position.y=-.06,B.add(gt,Dt),B.traverse(j=>{j.layers.set(2),j.renderOrder=8}),t.add(B),t.parent||i.add(t),Ot()}function ce(){p||(Wt(),z=0,T.uAge.value=0,f.visible=!0)}function fe(kt="wave",de={}){let Kt=kt||"wave";K=Kt,vt=1,V=Math.min(1,V+(Kt==="sway"?.35:.78)),Kt==="clap"?P=0:Kt==="jump"?(bt=de.stand===!1?.11:.34,yt>.24&&(yt=0),$=Math.min(1,$+.85)):Kt==="raise"?$=1:Kt==="call"?(ft=0,$=Math.min(1,$+.65)):Kt==="sway"?Y=1:et=0}function te(){fe("wave")}function re(kt,de,Kt,{house:Me,mode:J,cmp:_e,pr:ye,light:ne}){let Bt=de&&Me<.92;if(se.dy=se.dYaw=se.dPitch=0,!y){if(!Bt&&z>=11)return;Wt()}w.uPR.value=ye||1,V=Math.max(0,V-kt*3),vt=Math.max(0,vt-kt*1.9),$=Math.max(0,$-kt*1.4),Y=Math.max(0,Y-kt*.85),et<2&&(et+=kt),P<2&&(P+=kt),yt<2&&(yt+=kt),ft<2&&(ft+=kt);let wt=et<.44?et<.13?Math.sin(et/.13*(Math.PI/2)):Math.cos((et-.13)/.31*(Math.PI/2)):0;U+=(wt-U)*Math.min(1,kt*22),lt+=($-lt)*Math.min(1,kt*8),Vt+=(Y-Vt)*Math.min(1,kt*6),z<11?(z+=kt,T.uAge.value=z,f.visible=z<10.6):f.visible=!1,_.uThermal.value=Bt&&ne?ne.blinderThermal:0,_.uStrobe.value=Bt&&ne&&!p?ne.strobe:0,x.visible=_.uThermal.value>0||_.uStrobe.value>0,L&&(C.uBack.value=ne?ne.back:0,L.visible=Bt&&R>=1&&C.uBack.value>.02),R>=1&&(S[0].visible=Bt,S[1].visible=Bt&&R>=2),v.visible=Bt&&!p&&R>=1,Kt&&Kt.t<zt-1&&(zt=-99),Bt&&Kt&&(Kt.fire||Kt.raise>.88&&Kt.hit>.72)&&Kt.t-zt>15&&z>10.5&&(zt=Kt.t,ce());let Xt=Bt&&J==="seat"&&!_e;if(D.visible=Xt,Xt&&Kt){let jt=p?0:Math.sin(Kt.swing*Math.PI),N=Kt.hit||0,b=Kt.raise||0,k=.23,at=-.34+jt*.016+b*.022,dt=-.52-jt*.008,It=-.1-jt*.11-b*.06,Nt=-.08,xt=.12-jt*.025;if(p)B.visible=!1;else{U>.002&&(k-=U*.014,at+=U*.085,dt-=U*.055,It-=U*.38,xt+=U*.035);let Et=yt<.48?yt<.39?Math.pow(Math.max(0,Math.sin(yt/.39*Math.PI)),.88):-Math.sin((yt-.39)/.09*Math.PI)*.12:0,Lt=lt*.13+Math.max(0,Et)*.11;if(Lt>.002&&(at+=Lt,k-=Lt*.14,dt-=Lt*.12,It-=Lt*.95),yt<.48&&(se.dy+=Et*bt,se.dPitch+=Et*.022),ft<.4){let Ct=Math.sin(ft/.4*Math.PI);k-=Ct*.018,at+=Ct*.105,dt-=Ct*.09,It-=Ct*.48,se.dy+=Ct*.015}if(Vt>.004){Gt+=kt*2.8;let Ct=Math.sin(Gt)*Vt;k+=Ct*.075,at+=Math.abs(Ct)*.02,xt-=Ct*.24}let G=P<.38?Math.sin(Math.min(1,P/.065)*(Math.PI/2))*(1-Math.max(0,(P-.1)/.28)):0;if(G>.01){if(k+=(.055-k)*G,at+=(-.255-at)*G,dt+=(-.46-dt)*G,It+=(.26-It)*G,Nt+=(.26-Nt)*G,xt+=(.68-xt)*G,B.visible=!0,B.position.set(-.32+.275*G,-.34+.105*G,-.49+.03*G),B.rotation.set(.24,-.24,-.3-.4*G),P<.22){let Ct=Math.exp(-P*20)*Math.sin(P*36);se.dPitch-=Ct*.006,se.dy-=Ct*.012}}else B.visible=!1}D.position.set(k,at,dt),D.rotation.set(It,Nt,xt),le.copy(e.uC1.value),H.userData.u.uStickCol.value.copy(le),H.userData.u.uBoost.value=Math.min(1,N*.35+U*.45+V*.45+lt*.25)}else B&&(B.visible=!1)}return{update:re,launchConfetti:ce,cheer:fe,pump:te,getCamOffset:()=>se,cheerEnergy:()=>vt,setTier(kt){R=Math.max(0,Math.min(2,kt)),Ot()},state(){return{tier:R,confetti:y?f.visible:!1,blinders:y?x.visible:!1,thermal:y?+_.uThermal.value.toFixed(2):0,penlight:y?D.visible:!1,haze:y?S.filter(kt=>kt.visible).length:0,cheer:{action:K,energy:+vt.toFixed(2),jumping:yt<.48,clapping:P<.38}}}}}var Wf=new Ue(1,1);function Yf(i,t){let e=new Oi;return e.index=Wf.index,e.setAttribute("position",Wf.getAttribute("position")),e.setAttribute("uv",Wf.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new Je(new Float32Array(t*s),s))),e}var Xf=`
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
`,pm=`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
  float bodySize() { return aMeta.y / 1.65; }                   // \u8207 headGeoC \u7684 aSeed.w \u4E00\u81F4\uFF0C\u78BA\u4FDD\u624B\u71C8\u8207\u624B\u81C2 1:1 \u9396\u5408
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`,K2=`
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
`,Z2=`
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
`;function mm(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=a=>`vec3(${a.map(o=>o.toFixed(3)).join(", ")})`,r=t?`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec2 o = localP * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec3 w = aBase + vec3(localP, 0.0) * aSeed.w;`;return new Te({uniforms:i,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      varying vec2 vHand;
      ${Xf}
      ${t?pm:""}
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
      ${Qn}
      ${Xf}
      ${K2}
      ${n?Z2:""}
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
        float wv = 0.5 + 0.5 * sin(vW.x * 0.085 + vW.z * 0.04 - uBeamSweep * 1.6);
        float wave = wv * wv * wv * wv;
        float stageFade = exp(-max(0.0, vW.z + 40.0) * 0.0085);
        float armRim = smoothstep(-.014, 0.0, arm) * step(arm, body + .01) * .32 * (0.35 + 0.65 * closeGuard);
        vec3 stageWash = uStageCol * (topEdge + armRim) * (0.12 + 0.32 * wave + uHit * 0.12) * stageFade;
        vec3 warmWash = vec3(1.0, 0.64, 0.24) * ((topEdge + armRim * .45) * 0.38 + rim * 0.14) * uWarmHeat * (0.45 + 0.55 * stageFade) * (0.28 + 0.72 * closeGuard);
        vec3 strobeRim = vec3(0.92, 0.96, 1.0) * (topEdge + armRim) * uStrobeK * 0.52;
        vec3 col = ${s(e)} + glow + (stageWash + warmWash + strobeRim) * live;
        ${n?`if (uHouse > 0.0) { vec3 dr = body < arm ? dressed(vP, kind, hair, skin, torso, vSeed, vLit, vD, ${s(n)}) : vec3(.10, .11, .14); col = mix(col, dr, uHouse); }`:""}
        if (uHdr > 0.5) col = pow(max(col, vec3(1e-5)), vec3(2.2));
        gl_FragColor = vec4(col, 1.0);
      }`})}function gm(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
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
        vec3 w = grip + vec3(m.x * aSeed.w, 0.0, 0.0) + axis * (m.y * aSeed.w);`,s=t?" varying float vFar;":"";return new Te({uniforms:i,transparent:!0,depthWrite:!1,blending:Sn,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      const vec2 SIZE = vec2(.36, .36);
      ${Qn}
      ${Xf}
      ${t?pm:""}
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
      }`})}function da(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],a=e-s[1],o=r*r+a*a;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(o,c*c)))}}return n.y0+(n.k||0)*o}var Vo=(i,t)=>i*65536+t;function Iu(){let i=new Map;return{map:i,add(t,e,n){let s=Vo(Math.floor(t/4),Math.floor(e/4)),r=i.get(s);r?(r.list.push(n),n.y<r.minY&&(r.minY=n.y),n.y>r.maxY&&(r.maxY=n.y)):i.set(s,{list:[n],minY:n.y,maxY:n.y})},near(t,e,n,s){let r=Math.floor((t-n)/4),a=Math.floor((t+n)/4),o=Math.floor((e-n)/4),l=Math.floor((e+n)/4);for(let c=r;c<=a;c++)for(let u=o;u<=l;u++){let p=i.get(Vo(c,u));if(p){let h=p.list;for(let d=0;d<h.length;d++)if(s(h[d]))return!0}}return!1}}}var vm=i=>`${i.block}|${i.yaw.toFixed(2)}`;function Lu(i){let t=Iu(),e=new Map;for(let f=0;f<i.length;f++){let x=i[f];if(t.add(x.x,x.z,x),x.kind==="floor")continue;let _=vm(x),L=e.get(_);L||e.set(_,L=new Map);let C=L.get(x.row);C||L.set(x.row,C={block:x.block,row:x.row,y:x.y,yaw:x.yaw,ax:Math.cos(x.yaw),az:-Math.sin(x.yaw),nx:Math.sin(x.yaw),nz:Math.cos(x.yaw),t0:1/0,t1:-1/0,v:0,n:0});let D=x.x*C.ax+x.z*C.az;D<C.t0&&(C.t0=D),D>C.t1&&(C.t1=D),C.v+=x.x*C.nx+x.z*C.nz,C.n++}let n=[],s=[];for(let[f,x]of e){let _=[...x.values()].sort((C,D)=>C.y-D.y),L={key:f,rows:_};_.forEach((C,D)=>{C.v/=C.n,C.i=D,C.part=L,C.link=[null,null],C.grounded=!1,s.push(C)}),n.push(L)}let r=new Map;for(let f of s){let x=`${f.yaw.toFixed(2)}|${f.y.toFixed(1)}`,_=r.get(x);_?_.push(f):r.set(x,[f])}for(let f of s)f.inside=r.get(`${f.yaw.toFixed(2)}|${f.y.toFixed(1)}`).some(x=>x.part!==f.part&&Math.abs(x.v-f.v)<.25&&x.t0<f.t0&&x.t1>f.t1);for(let f of n)f.inside=f.rows.every(x=>x.inside);let a=(f,x,_=0)=>[f.ax*x+f.nx*(f.v+_),f.az*x+f.nz*(f.v+_)];function o(f,x,_,L,C,D){let H=Math.cos(_),B=-Math.sin(_),R=Math.sin(_),z=Math.cos(_),V=Math.hypot(L,C)+.3,K=D-.4,vt=Math.floor((f-V)/4),et=Math.floor((f+V)/4),U=Math.floor((x-V)/4),P=Math.floor((x+V)/4),yt=t.map,bt=L+.25,$=C+.25,lt=-1/0;for(let ft=vt;ft<=et;ft++)for(let Gt=U;Gt<=P;Gt++){let Y=yt.get(Vo(ft,Gt));if(!Y||Y.minY>K||Y.maxY<=lt)continue;let Vt=Y.list;for(let se=0;se<Vt.length;se++){let zt=Vt[se];if(zt.y>K||zt.y<=lt)continue;let le=zt.x-f,Jt=zt.z-x;Math.abs(le*H+Jt*B)<bt&&Math.abs(le*R+Jt*z)<$&&(lt=zt.y)}}return lt}function l(f,x,_,L,C,D,H){let B=Math.cos(_),R=-Math.sin(_),z=Math.sin(_),V=Math.cos(_),K=Math.hypot(L,C)+.3,vt=Math.floor((f-K)/4),et=Math.floor((f+K)/4),U=Math.floor((x-K)/4),P=Math.floor((x+K)/4),yt=t.map,bt=L+.23,$=C+.2;for(let lt=vt;lt<=et;lt++)for(let ft=U;ft<=P;ft++){let Gt=yt.get(Vo(lt,ft));if(!Gt||Gt.maxY+2.1<=D||Gt.minY>=H)continue;let Y=Gt.list;for(let Vt=0;Vt<Y.length;Vt++){let se=Y[Vt];if(se.y+2.1<=D||se.y>=H)continue;let zt=se.x-f,le=se.z-x;if(Math.abs(zt*B+le*R)<bt&&Math.abs(zt*z+le*V)<$)return!0}}return!1}let c=Iu(),u=1/0;for(let f of s){f.y<u&&(u=f.y);let x=Math.max(1,Math.ceil((f.t1-f.t0)/2));for(let _=0;_<=x;_++){let[L,C]=a(f,f.t0+(f.t1-f.t0)*_/x);c.add(L,C,{x:L,z:C,y:f.y})}}function p(f,x,_,L,C){let D=C-.4;if(u>D)return!1;let H=Math.cos(_),B=-Math.sin(_),R=Math.sin(_),z=Math.cos(_),V=36,K=V/2,vt=f-R*K,et=x-z*K,U=Math.abs(H)*L+Math.abs(R)*K,P=Math.abs(B)*L+Math.abs(z)*K,yt=Math.floor((vt-U)/4),bt=Math.floor((vt+U)/4),$=Math.floor((et-P)/4),lt=Math.floor((et+P)/4),ft=c.map;for(let Gt=yt;Gt<=bt;Gt++)for(let Y=$;Y<=lt;Y++){let Vt=ft.get(Vo(Gt,Y));if(!Vt||Vt.minY>D)continue;let se=Vt.list;for(let zt=0;zt<se.length;zt++){let le=se[zt];if(le.y>D)continue;let Jt=le.x-f,Ot=le.z-x,Wt=-(Jt*R+Ot*z);if(Wt>.3&&Wt<V&&Math.abs(Jt*H+Ot*B)<L)return!0}}return!1}let h=f=>f.part.rows[0].y>=9;function d(f,x,_,L,C,D,H,B,R=!0){if(R&&o(f,x,_,L,C,D)===-1/0&&!p(f,x,_,L+(B?2.5:0),D))return{grounded:!0,h:D+.05};let z=o(f-Math.sin(_)*3,x-Math.cos(_)*3,_,L,C+3,D);return{grounded:!1,h:Math.min(D+.05,z===-1/0?2.2:Math.max(.35,H+.08,Math.min(2.2,D-z-2.1)))}}let m=[Iu(),Iu()];for(let f of s)f.end=[a(f,f.t0),a(f,f.t1)],m[0].add(f.end[0][0],f.end[0][1],f),m[1].add(f.end[1][0],f.end[1][1],f);function y(f,x){let[_,L]=f.end[x],C=x?1:-1,D=null,H=1/0;return m[1-x].near(_,L,11,B=>{if(B.part===f.part||Math.abs(B.y-f.y)>.36||B.nx*f.nx+B.nz*f.nz<.45)return!1;let R=B.end[1-x][0]-_,z=B.end[1-x][1]-L,V=Math.hypot(R,z),K=C*(R*f.ax+z*f.az),vt=Math.abs(R*f.nx+z*f.nz);if(V>11||K<.25||vt>.5+K*.6||V>9&&B.nx*f.nx+B.nz*f.nz>.995)return!1;let et=V+Math.abs(B.y-f.y)*3;return et<H&&(H=et,D=B),!1}),D}let v=[],g=new Map;for(let f of s)g.set(f,y(f,0));for(let f of s){let x=y(f,1);if(!x||g.get(x)!==f)continue;let[_,L]=f.end[1],[C,D]=x.end[0],H=C-_,B=D-L,R=Math.hypot(H,B),z=Math.atan2(-B,H),V=Math.min(f.y,x.y),K={a:f,b:x,x:(_+C)/2,z:(L+D)/2,yaw:z,ax:Math.cos(z),az:-Math.sin(z),nx:Math.sin(z),nz:Math.cos(z),dist:R,y:V,grounded:!1,next:null,prev:null};R>.7&&l(K.x,K.z,z,R/2-.3,.2,V-.3,V-.01)||(f.link[1]=x.link[0]=K,v.push(K))}for(let f of v){let x=f.a.part.rows[f.a.i+1],_=f.b.part.rows[f.b.i+1],L=x&&x.link[1]||null;L&&L.b.part===f.b.part?(f.next=L,L.prev=f):_&&_.link[0]&&_.link[0].a.part===f.a.part&&(f.next=_.link[0],_.link[0].prev=f)}let w=(f,x)=>f.i===0&&f.y>x.y+.1;for(let f of s)f.open=[0,1].map(x=>{if(f.link[x])return!1;let[_,L]=f.end[x],C=x?1:-1;return!m.some(D=>D.near(_,L,2.2,H=>H.part!==f.part&&Math.abs(H.y-f.y)<=1.2&&!w(H,f)&&H.end.some(B=>{let R=B[0]-_,z=B[1]-L,V=C*(R*f.ax+z*f.az);return V>.3&&V<2.05&&Math.abs(R*f.nx+z*f.nz)<.65})))});function S(f,x){let[_,L]=f.end[x],C=x?1:-1,D=1/0;for(let z of m)z.near(_,L,2.6,V=>{if(V.part===f.part||Math.abs(V.y-f.y)>7||w(V,f))return!1;for(let K of V.end){let vt=K[0]-_,et=K[1]-L,U=C*(vt*f.ax+et*f.az);U>.2&&U<2.6&&Math.abs(vt*f.nx+et*f.nz)<.7&&U<D&&(D=U)}return!1});let H=D<2.6?Math.max(0,D/2+.12-.35):0;if(H<.05)return 0;let[B,R]=a(f,x?f.hi+H/2:f.lo-H/2);return l(B,R,f.yaw,H/2,.3,f.y-.35,f.y-.01)?0:H}let M=[],T=(f,x,_,L,C,D,H)=>{let B=.375+C,R=(.375-C)/2;M.push({x:x+f.nx*R,y:D-H.h/2,z:_+f.nz*R,yaw:f.yaw,w:L,h:H.h,d:B,grounded:H.grounded})};for(let f of s){let x=f.part.rows,_=x[f.i-1],L=x[f.i+1];f.lo=f.t0-.35,f.hi=f.t1+.35;let C=L?f.v-L.v:0,D=C>.575+.375-.03&&C<=1.35?C-.375+.03:.575;if(_&&_.v-f.v<1.35)for(let[V,K,vt]of[[0,f.t0,_.t0],[1,f.t1,_.t1]]){let et=V?vt-K:K-vt;if(et<.3||et>4)continue;let U=(K+vt)/2+(V?.4:-.4),[P,yt]=a(f,U);l(P,yt,f.yaw,Math.max(.05,et/2-.1),.4,f.y-.5,f.y-.01)||l(P,yt,f.yaw,et/2,.25,f.y-.01,f.y+.05)||(V?f.hi=vt+.35:f.lo=vt-.35)}f.link[0]||(f.lo-=S(f,0)),f.link[1]||(f.hi+=S(f,1));let H=f.hi-f.lo,[B,R]=a(f,(f.lo+f.hi)/2),z=d(B,R,f.yaw,H/2,.45,f.y,L?L.y-f.y:0,h(f));f.grounded=z.grounded,f.bottom=f.y-z.h,T(f,B,R,H,D,f.y,z)}for(let f of v){if(f.dist<.72){f.grounded=f.a.grounded&&f.b.grounded,f.bottom=Math.max(f.a.bottom,f.b.bottom);continue}let x=.575;f.next&&(x=Math.max(x,Math.min(9,-((f.next.x-f.x)*f.nx+(f.next.z-f.z)*f.nz)-.375+.06)));let _=f.dist-.2,L=(.375-x)/2,C=(.375+x)/2;for(;_>.3&&l(f.x+f.nx*L,f.z+f.nz*L,f.yaw,_/2,C-.2,f.y-.35,f.y-.01);)_-=.2;if(_<=.3)continue;let D=f.a.grounded&&f.b.grounded,H=d(f.x,f.z,f.yaw,_/2,.45,f.y,f.next?f.next.y-f.y:0,h(f.a),D);D||(H.h=Math.min(H.h,Math.max(.35,f.y-Math.max(f.a.bottom,f.b.bottom)))),f.grounded=H.grounded,f.bottom=f.y-H.h,T(f,f.x,f.z,_,x,f.y-.004,H)}return{rows:s,parts:n,links:v,treads:M,at:a,rowOf:new Map(s.map(f=>[`${f.part.key}|${f.row}`,f]))}}function xm(i){let t=new Map,e=[];for(let n of i){if(n.kind==="floor")continue;let s=`${vm(n)}|${n.row}`,r=t.get(s);r?r.push(n):t.set(s,[n])}for(let n of t.values()){let s=n[0].yaw,r=Math.cos(s),a=-Math.sin(s),o=1/0,l=-1/0,c=0,u=0;for(let m of n){let y=m.x*r+m.z*a;o=Math.min(o,y),l=Math.max(l,y),c+=m.x,u+=m.z}let p=c/n.length,h=u/n.length,d=(o+l)/2-(p*r+h*a);e.push({x:p+r*d-Math.sin(s)*.1,y:n[0].y-2.2/2,z:h+a*d-Math.cos(s)*.1,yaw:s,w:l-o+.7,h:2.2,d:.95})}return e}var ma=[0,23.5],Du=4,qf=()=>{};function $2(i){let t=i.pts,e=t.length,n=i.step,s=[];for(let r=0;r<e;r++){let a=t[Math.max(0,r-1)],o=t[Math.min(e-1,r+1)],l=o[0]-a[0],c=o[1]-a[1],u=Math.hypot(l,c)||1;l/=u,c/=u;let p=-c,h=l;p*(ma[0]-t[r][0])+h*(ma[1]-t[r][1])<0&&(p=-p,h=-h),s.push([p,h])}return{len:i.len,pose(r,a){let o=Math.max(0,Math.min(i.len,r)),l=Math.min(e-1.000001,o/n),c=Math.floor(l),u=l-c,p=t[c],h=t[Math.min(e-1,c+1)],d=s[c],m=s[Math.min(e-1,c+1)],y=d[0]+(m[0]-d[0])*u,v=d[1]+(m[1]-d[1])*u,g=Math.hypot(y,v)||1;return y/=g,v/=g,{x:p[0]+(h[0]-p[0])*u+y*a,z:p[1]+(h[1]-p[1])*u+v*a,nx:y,nz:v,yaw:Math.atan2(y,v)}}}}var Nu=[4.89,4.89,6.62,10.29,13.45,16.55,19.62,22.09,23.96,26.15,27.17,28.21,30.1,30.58,31.83,32.7,32.55,32.55,32.55,32.64,32.45,32.35,32.35,32.33,32.4,32.3,32.34,32.38,32.41,32.45,32.45,32.52,32.58,31.9,31.32,30.8,30.41,29.9,29.1,29.4,29.45,29.4,29.22,30.05,30.47,30.88,31.39,32.04,32.57,32.46,32.45,32.44,32.39,32.33,32.28,32.3,32.38,32.38,32.35,32.35,32.42,32.48,32.55,32.55,32.55,32.68,31.72,30.53,29.99,28.07,27.12,26.03,23.8,22,19.38,16.33,13.23,10.03,6.33,4.88];function pa(i){let t=Math.max(0,Math.min(Nu.length-1.0001,i/4)),e=Math.floor(t),n=t-e;return Nu[e]+(Nu[e+1]-Nu[e])*n}var J2=[[5.3,3.34],[6.46,3.34],[9,5.78],[12.46,8.83],[18.5,10.12],[25.5,11.44],[32.5,12.15]],j2=[[287.22,12.15],[294.5,11.39],[301,10.12],[307.24,8.83],[310.5,5.96],[313.24,3.34],[314.4,3.34]];function ym(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let[n,s]=i[e],[r,a]=i[e+1];if(t<=r)return s+(t-n)/(r-n)*(a-s)}return i[i.length-1][1]}function Q2(i){return i<32.5?ym(J2,i):i>287.22?ym(j2,i):12.05}var tb=[[76.17,90.5,6],[90.5,104.4,10],[104.4,116.7,13],[116.7,129.4,15],[129.4,141.8,17],[141.8,178.1,18],[178.1,190.4,17],[190.4,203.1,15],[203.1,215.4,13],[215.4,229.3,10],[229.3,243.78,6]];function eb(i){let t=6;for(let[e,n,s]of tb)if(i>=e&&i<=n){t=s;break}return-27.26+(18-t)*.87-.65}function nb(i){let t=Math.min(i-4.35,230.84-i);return t<12.8?5.8-t/12.8*3.8:t<22?2-(t-12.8)/9.2*2.2:-.25}function ib(i){let t=Math.min(i-37.95,197.57-i);return t<8.2?-8.2-t/8.2*4.6:-12.85}var _m=[24.62,28.51,31.61,33.88,37,42.78,45.32,47.84,53.84,56.34,62.03,65.48,67.92,70.87,75.22,77.37,242.29,244.42,248.83,251.78,254.21,257.59,263.35,265.86,271.84,274.4,276.94,282.68,285.85,288.11,291.93],sb=[53.35,60.45,67.55,74.65,81.75,88.85,95.95,103.05,110.15,117.25,124.35,131.45,138.55,145.65,152.75,159.85,166.95,174.05,181.15],rb=[53.6,61,68.1,75.7,82.2,89.4,96.6,103.4,110.7,117.2,123.7,131,138.1,145.4,152.4,159.4,165.9,173.3,180.9];function ab(i){let t={};for(let[U,P]of Object.entries(i.frames||{}))t[U]=$2(P);if(!t.IN2||!t.IN||!t.OUT||!t.OUTB||!t.C201||!t.C225)return null;let e=new dn;e.rotation.order="YXZ";let n=(U,P,yt,bt,$,lt,ft,Gt,Y=0)=>{e.position.set(P,yt,bt),e.rotation.set(Y,$,0),e.scale.set(lt,ft,Gt),e.updateMatrix(),U.push(e.matrix.clone())},s=[],r=[],a=[],o=[],l=[],c=[],u=[],p=[],h=[],d=[],m=[],y=[],v=[],g=[],w=[],S=(U,P,yt,bt,$)=>{let lt=new Zt($),ft=v.length/3;for(let Gt of[U,P,yt,bt])v.push(Gt[0],Gt[1],Gt[2]),g.push(lt.r,lt.g,lt.b);w.push(ft,ft+1,ft+2,ft,ft+2,ft+3)};function M({frame:U,u0:P,u1:yt,vFrontFn:bt,vBackFn:$,yOfV:lt,ground:ft,soffitThick:Gt=.85,rearTopY:Y,step:Vt=2,topCol:se="#5a5e66",wallCol:zt="#4a4e57",fasciaCol:le="#7d828c"}){let Jt=Math.max(2,Math.ceil((yt-P)/Vt)),Ot=[];for(let fe=0;fe<=Jt;fe++){let te=P+(yt-P)*fe/Jt,re=bt(te),kt=$(te);if(re<=kt+.3){Ot.push(null);continue}let de=U.pose(te,re),Kt=U.pose(te,kt),Me=lt(re)-.16,J=lt(kt)-.16,_e=ft?0:Me-Gt,ye=ft?0:J-Gt;Ot.push({u:te,vf:re,vb:kt,pf:de,pb:Kt,yf:Me,yb:J,yfBot:_e,ybBot:ye,ft:[de.x,Me,de.z],fb:[de.x,_e,de.z],bt:[Kt.x,J,Kt.z],bb:[Kt.x,ye,Kt.z],rt:[Kt.x,Math.max(J+1.2,Y||J+2.4),Kt.z]})}for(let fe=0;fe<Ot.length-1;fe++){let te=Ot[fe],re=Ot[fe+1];!te||!re||(S(te.ft,re.ft,re.bt,te.bt,se),ft||S(te.bb,re.bb,re.fb,te.fb,"#4e535d"),S(te.fb,re.fb,re.ft,te.ft,ft?zt:le),S(re.bb,te.bb,te.rt,re.rt,zt),Math.abs(re.vb-te.vb)>.6&&S(te.bb,re.bb,re.rt,te.rt,zt))}let Wt=Ot.find(Boolean),ce=Ot.slice().reverse().find(Boolean);Wt&&(S(Wt.fb,Wt.ft,Wt.bt,Wt.bb,zt),S(Wt.bb,Wt.bt,Wt.rt,[Wt.pb.x,Wt.ybBot,Wt.pb.z],zt)),ce&&S(ce.bt,ce.ft,ce.fb,ce.bb,zt)}function T({frame:U,u0:P,u1:yt,vFrontFn:bt,yOfV:$,ledgeH:lt=.62,topH:ft=1.14,bars:Gt=4,step:Y=2.6,withLedge:Vt=!0,wallDown:se=!1}){let zt=Math.max(1,Math.ceil((yt-P)/Y)),le=0;for(let Jt=0;Jt<zt;Jt++){let Ot=P+(yt-P)*Jt/zt,Wt=P+(yt-P)*(Jt+1)/zt,ce=bt(Ot),fe=bt(Wt),te=U.pose(Ot,ce),re=U.pose(Wt,fe),kt=$(ce),de=$(fe),Kt=re.x-te.x,Me=re.z-te.z,J=de-kt,_e=Math.hypot(Kt,Me);if(_e<.05)continue;let ye=(te.x+re.x)/2,ne=(te.z+re.z)/2,Bt=(kt+de)/2,wt=-Me/_e,Xt=Kt/_e;wt*te.nx+Xt*te.nz<0&&(wt=-wt,Xt=-Xt);let jt=Math.atan2(wt,Xt),N=_e+.06,b=Math.hypot(_e,J)+.05;if(Vt)if(se){let k=Bt+lt;n(o,ye,k/2,ne,jt,N,k,.28),n(a,ye,Bt+lt+.04,ne,jt,N,.08,.32)}else n(r,ye,Bt+lt/2-.06,ne,jt,N,lt+.12,.22),n(a,ye,Bt+lt+.03,ne,jt,N,.06,.25);if(Gt>0){let k=lt+.11;for(let at=0;at<Gt;at++){let dt=Bt+k+at*(ft-k)/Math.max(1,Gt-1),It=at===Gt-1?.032:.016;n(u,ye,dt,ne,jt,b,It,It)}}else ft>lt+.05&&n(u,ye,Bt+ft,ne,jt,b,.034,.034);if(le+=_e,Jt===0||Jt===zt-1||le>=1.8){le=0;let k=Math.max(.14,ft-lt+.04);n(p,te.x,kt+lt+k/2-.02,te.z,jt,.038,k,.038)}}}let f=(U,P,yt,bt,$,lt,ft,Gt,Y=4.5)=>{let Vt=Math.max(1,Math.ceil(Math.abs(bt-yt)/Y));for(let se=0;se<Vt;se++){let zt=yt+(bt-yt)*se/Vt,le=yt+(bt-yt)*(se+1)/Vt,Jt=P.pose(zt,$),Ot=P.pose(le,$),Wt=P.pose((zt+le)/2,$),ce=Math.hypot(Ot.x-Jt.x,Ot.z-Jt.z)+.08;n(U,Wt.x,lt,Wt.z,Wt.yaw,ce,ft,Gt)}},x=U=>.12+(Math.max(1,Math.min(38,38-(U-.35)/.855))-1)/37*(6.53-.12),_=U=>U>=79.8&&U<=128||U>=190.9&&U<=239.9?27.6:U>=128&&U<=140.6||U>=178.8&&U<=190.9?16.5:U>140.6&&U<178.8?28.4:pa(U);M({frame:t.IN2,u0:6.26,u1:79.8,vFrontFn:pa,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2.5}),M({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2.5}),M({frame:t.IN2,u0:239.9,u1:313.44,vFrontFn:pa,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2});let L=U=>{let P=[[0,1.3],[4.37,1.42],[11.06,1.59],[22.09,2.39],[29.7,2.91],[55.13,6.55]];if(U<=0)return P[0][1];for(let yt=0;yt<P.length-1;yt++)if(U<=P[yt+1][0])return P[yt][1]+(U-P[yt][0])/(P[yt+1][0]-P[yt][0])*(P[yt+1][1]-P[yt][1]);return P[P.length-1][1]};for(let U of[1,-1]){let P=[[U*38,29.09],[U*54.91,4.67],[U*72.9,-13.3]],yt=[0,29.7033,55.1308];for(let bt=0;bt<2;bt++){let $=P[bt],lt=P[bt+1],ft=yt[bt],Gt=yt[bt+1],Y=10;for(let Vt=0;Vt<Y;Vt++){let se=Vt/Y,zt=(Vt+1)/Y,le=(se+zt)/2,Jt=$[0]+(lt[0]-$[0])*se,Ot=$[1]+(lt[1]-$[1])*se,Wt=$[0]+(lt[0]-$[0])*zt,ce=$[1]+(lt[1]-$[1])*zt,fe=ft+(Gt-ft)*le,te=L(fe),re=Wt-Jt,kt=ce-Ot,de=Math.hypot(re,kt)+.06,Kt=-kt/de,Me=re/de;Kt*(ma[0]-(Jt+Wt)/2)+Me*(ma[1]-(Ot+ce)/2)<0&&(Kt=-Kt,Me=-Me);let J=Math.atan2(Kt,Me),_e=(Jt+Wt)/2,ye=(Ot+ce)/2;n(o,_e,te/2,ye,J,de,te,.34),n(a,_e,te+.04,ye,J,de,.08,.38),fe>=20&&(n(u,_e,te+.24,ye,J,de,.045,.045),Vt%2===0&&n(p,Jt,te+.14,Ot,J,.036,.22,.036))}}}T({frame:t.IN2,u0:62.1,u1:79.8,vFrontFn:pa,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),T({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,yOfV:x,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),T({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,yOfV:x,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),T({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),T({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,yOfV:x,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),T({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,yOfV:x,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),T({frame:t.IN2,u0:239.9,u1:257.5,vFrontFn:pa,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0});let C=U=>11.32+(Math.max(1,Math.min(19,19-(U- -4.005)/.845))-1)/18*(18.35-11.32),D=U=>Q2(U)+.3;M({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:D,vBackFn:()=>-4.65,yOfV:C,ground:!1,soffitThick:.88,rearTopY:20.6,step:2.2}),T({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:D,yOfV:C,ledgeH:.56,topH:1.08,bars:4,step:2.8});let H=U=>15.62+(Math.max(12,Math.min(15,15-U/.845))-12)/3*(16.79-15.62);M({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:H,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),T({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,yOfV:H,ledgeH:.56,topH:1.08,bars:4,step:2}),M({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:H,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),T({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,yOfV:H,ledgeH:.56,topH:1.08,bars:4,step:2});let B=U=>20.64+(Math.max(1,Math.min(8,8-(U- -4.01)/.87))-1)/7*(24.14-20.64);for(let[U,P]of[[61.8,113.4],[206.1,257.6]])M({frame:t.IN,u0:U,u1:P,vFrontFn:()=>3.12,vBackFn:()=>-4.65,yOfV:B,ground:!1,soffitThick:.6,rearTopY:26.8,step:2.5}),T({frame:t.IN,u0:U,u1:P,vFrontFn:()=>3.12,yOfV:B,ledgeH:.56,topH:1.08,bars:4,step:2.8});let R=U=>26.84+(Math.max(1,Math.min(7,7-(U- -9.74)/.87))-1)/6*(30.32-26.84);M({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,vBackFn:()=>-10.5,yOfV:R,ground:!1,soffitThick:.85,rearTopY:32.8,step:2.5}),T({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,yOfV:R,ledgeH:.56,topH:1.08,bars:4,step:2.8});let z=U=>33.11+(Math.max(1,Math.min(18,18-(U- -27.26)/.87))-1)/17*(42.49-33.11);M({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,vBackFn:eb,yOfV:z,ground:!1,soffitThick:.9,rearTopY:48,step:2.4}),T({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,yOfV:z,ledgeH:.56,topH:1.08,bars:4,step:2.8});let V=U=>2.83+(Math.max(1,Math.min(14,14-(U-.26)/.87))-1)/13*(6.73-2.83);M({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,vBackFn:nb,yOfV:V,ground:!0,rearTopY:9.6,step:2.5}),T({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,yOfV:V,ledgeH:.9,topH:1.14,bars:0,step:3,wallDown:!0});let K=U=>9.5+(Math.max(1,Math.min(19,19-(U- -12.33)/.87))-1)/18*(18.77-9.5);M({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,vBackFn:ib,yOfV:K,ground:!1,soffitThick:.85,rearTopY:24.1,step:2.5}),T({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,yOfV:K,ledgeH:.5,topH:1.2,bars:4,step:3});let vt=[4.09,5.36,8.42,11.48,14.54,17.6,20.63];for(let U of[1,-1]){let P=U*72.39,yt=-19.12;n(s,P,10.325,yt,0,.32,20.65,.32);let bt=U>0?Math.PI*.25:-Math.PI*.25,$=P-U*.28,lt=yt-.28,ft=P-U*.54,Gt=yt-.54;n(s,ft,12.36,Gt,bt,.06,16.54,.06);for(let Y of vt)n(s,$,Y,lt,bt,.72,.08,.06);n(h,$,12.36,lt,bt,.68,16.4,.02)}let et=null;for(let U=0;U<_m.length;U++){let P=_m[U],yt=pa(P)+.12,bt=t.IN2.pose(P,yt);if(n(l,bt.x,3.02,bt.z,bt.yaw,.075,5.15,.075),U%2===0&&n(l,bt.x+bt.nx*.2,5.15,bt.z+bt.nz*.2,bt.yaw,.22,.58,.2),et&&Math.abs(P-et.u)<12){let $=(bt.x+et.x)/2,lt=(bt.z+et.z)/2,ft=Math.hypot(bt.x-et.x,bt.z-et.z),Gt=Math.atan2(bt.nx+et.nx,bt.nz+et.nz);n(l,$,5.58,lt,Gt,ft,.03,.03),n(y,$,3.25,lt,Gt,ft,4.6,.02)}et={u:P,x:bt.x,z:bt.z,nx:bt.nx,nz:bt.nz}}for(let[U,P]of[[79.8,128],[190.9,239.9]])f(o,t.IN2,U,P,32,.78,1.56,.34,4),f(a,t.IN2,U,P,32,1.58,.08,.38,4),f(l,t.IN2,U,P,29.8,.32,.64,4.2,5);for(let U of[128.05,140.55,178.85,190.85])for(let yt=0;yt<6;yt++){let bt=yt/6,$=(yt+1)/6,lt=32.2-(bt+$)/2*15.6,ft=1.48+(bt+$)/2*2.15,Gt=t.IN2.pose(U,lt);n(o,Gt.x,ft/2,Gt.z,Gt.yaw,.3,ft,15.6/6+.08)}f(o,t.IN2,14,306,6.2,10.6,.28,12,5.5);for(let U=16;U<=304;U+=3.6){let P=t.IN2.pose(U,6.4);n(o,P.x,10.22,P.z,P.yaw,.46,.48,10.8)}for(let U=22;U<=298;U+=9.5){let P=t.IN2.pose(U,11.2);n(l,P.x,9.92,P.z,P.yaw,.5,.45,.95)}f(r,t.IN,113.4,206.1,-6.8,21.82,.34,7.1,5),f(r,t.IN,113.4,206.1,-6.8,26.42,.38,7.1,5),f(r,t.IN,113.4,206.1,-3.28,22.34,.68,.22,4.5),f(a,t.IN,113.4,206.1,-3.28,22.72,.08,.26,4.5),f(u,t.IN,113.4,206.1,-3.28,22.98,.05,.05,4.5),f(h,t.IN,113.4,206.1,-7.25,24.15,4.1,.08,4.5),f(l,t.IN,113.4,206.1,-10.3,24.15,4.3,.32,5.5),f(d,t.IN,115,204.5,-5.8,26.18,.12,.38,5);for(let U=0;U<=18;U++){let P=113.4+92.69999999999999*U/18,yt=t.IN.pose(P,-7.25);n(r,yt.x,24.15,yt.z,yt.yaw,.26,4.25,.42);let bt=t.IN.pose(P,-3.28);n(p,bt.x,22.84,bt.z,bt.yaw,.04,.28,.04)}f(r,t.OUT,22,212.5,-12.6,24.12,.72,9.6,6),f(l,t.OUT,38,197.5,-17.4,25.3,12.2,.45,7),f(h,t.OUT,38,197.5,-10,25.8,2.55,.08,6),f(r,t.OUT,37,191,-8.2,29.35,4.25,.65,6),f(a,t.OUT,37,191,-7.85,31.42,.24,.78,6);for(let U of sb){let P=t.OUT.pose(U,-15);n(r,P.x,21.75,P.z,P.yaw,.54,5.2,.54);let yt=t.OUT.pose(U,-12);n(d,yt.x,21.35,yt.z,yt.yaw,1.4,.14,.28)}for(let U of rb){let P=t.OUT.pose(U,-9.4);n(r,P.x,25.85,P.z,P.yaw,.42,2.85,.95)}for(let U of[1,-1]){let P=U*(50.2*Math.PI/180),yt=104.5,bt=ma[0]+Math.sin(P)*yt,$=ma[1]-Math.cos(P)*yt,lt=Math.atan2(-Math.sin(P),Math.cos(P));n(r,bt,18.6,$,lt,19.5,17.5,2.2),n(a,bt-Math.sin(P)*1.18,18.35,$+Math.cos(P)*1.18,lt,20,.48,.55),n(a,bt-Math.sin(P)*1.18,23.85,$+Math.cos(P)*1.18,lt,20,.48,.55),n(l,bt,31.1,$,lt,14.2,7.5,1.4);for(let ft of[-1,1]){let Gt=Math.cos(P)*(ft*8.4),Y=Math.sin(P)*(ft*8.4);n(r,bt+Gt,31.1,$+Y,lt,2.8,7.5,2.2)}}return n(l,-71.39,20.1,-46.25,Math.atan2(.917,.4),5.9,19.3,4.5),f(m,t.IN2,32.3,287,12.46,11.25,.96,.14,5),f(m,t.IN,62,110,3.22,20.68,.88,.14,5),f(m,t.IN,209.5,257.5,3.22,20.68,.88,.14,5),f(m,t.IN,116.3,203.4,-3.12,22.34,.58,.12,5),f(c,t.OUTB,6,230,12.15,1.61,3.22,.36,5),f(s,t.OUTB,6,230,12.15,3.31,.18,.4,5),f(l,t.OUTB,103,133,.1,8.9,4.4,.42,6),{bowl:{pos:v,col:g,idx:w},yellow:s,concrete:r,ledge:a,soffit:o,darkMetal:l,greenPad:c,rails:u,posts:p,glass:h,warmGlow:d,ribbon:m,netMesh:y}}function Mm(i,t,e,n){let s=0;for(let l=0;l<e.length;l++)s+=e[l][1].length;if(!s)return null;let r=new pn(i,t,s),a=new Zt,o=0;for(let l=0;l<e.length;l++){a.set(e[l][0]);let c=e[l][1];for(let u=0;u<c.length;u++)r.setMatrixAt(o,c[u]),r.setColorAt(o,a),o++}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.raycast=qf,r.frustumCulled=!1,n!=null&&r.layers.set(n),r}function Wo(i,t,e,n){if(!e.length)return null;let s=new pn(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=qf,s.frustumCulled=!1,n!=null&&s.layers.set(n),s}function bm({scene:i,venue:t}){let e=ab(t);if(!e)return null;let n=new hn;n.setAttribute("position",new ke(e.bowl.pos,3)),n.setAttribute("color",new ke(e.bowl.col,3)),n.setIndex(e.bowl.idx),n.computeVertexNormals();let s=new Qt(n,new yn({vertexColors:!0,side:Qe}));s.raycast=qf,s.frustumCulled=!1,i.add(s);let r=new Oe(1,1,1),a=new Oe(1,1,1),o=a.attributes.position,l=new Float32Array(o.count*3);for(let p=0;p<o.count;p++){let h=o.getY(p)>0?1.1:.5;l[p*3]=l[p*3+1]=l[p*3+2]=h}a.setAttribute("color",new Un(l,3));let c=new yn({vertexColors:!0}),u=[Mm(a,c,[["#d4cec0",e.concrete],["#ebe7de",e.ledge],["#6d7178",e.soffit],["#32363e",e.darkMetal],["#24362b",e.greenPad]]),Mm(a,c,[["#a8adb8",e.rails],["#7e8490",e.posts]],Du),Wo(r,new yn({color:"#f2c21a",emissive:"#523e04",emissiveIntensity:.28}),e.yellow),Wo(r,new rn({color:"#5e1c26"}),e.ribbon),Wo(r,new rn({color:"#ffe3b8",transparent:!0,opacity:.65}),e.warmGlow,Du),Wo(r,new rn({color:"#1c2a3d",transparent:!0,opacity:.52,depthWrite:!1,side:Qe}),e.glass,Du),Wo(r,new rn({color:"#14181e",transparent:!0,opacity:.08,depthWrite:!1,side:Qe}),e.netMesh,Du)];for(let p of u)p&&i.add(p);return[s,...u]}var Sm=()=>{};function Xo(i,t,e,n=0){if(!e.length)return null;let s=new pn(i,t,e.length);s.raycast=Sm;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function Kf(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new pn(i,t,s);r.raycast=Sm;let a=new Zt,o=0;for(let[l,c]of e){a.set(l);for(let u of c)r.setMatrixAt(o,u),r.setColorAt(o++,a)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function ob(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var lb=[1.15,1.55],Ts=1440;function cb({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(y,v,g,w,S,M)=>M;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),a=[],o=t.cage;o&&a.push([o.at[0],o.at[1]+1.5,n(o.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(y=>y.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];a.push([c[0],c[1],n(c[2])]);let u=r.size?e.filter(y=>!r.has(y.block)):e,p=u.length,h=Math.PI*2,d=y=>Math.min(Ts-1,Math.floor((y+Math.PI)/h*Ts)),m=a.map(([y,v,g])=>{let w=new Uint16Array(p),S=new Uint32Array(Ts+1),M=new Uint32Array(p);for(let f=0;f<p;f++)S[(w[f]=d(Math.atan2(u[f].x-y,u[f].z-g)))+1]++;for(let f=0;f<Ts;f++)S[f+1]+=S[f];let T=S.slice();for(let f=0;f<p;f++)M[T[w[f]]++]=f;return{x:y,y:v,z:g,start:S,order:M}});return(y,v,g,w,S,M,T,f=1.2)=>{let x=Math.cos(g),_=-Math.sin(g),L=Math.sin(g),C=Math.cos(g),D=T-f,H=w+.02,B=S+.02,R=M;for(let z of m){let V=(z.x-y)*x+(z.z-v)*_,K=(z.x-y)*L+(z.z-v)*C,vt=Math.atan2(y-z.x,v-z.z),et=0,U=0;for(let bt of[-H,H])for(let $ of[-B,B]){let lt=Math.atan2(y+x*bt+L*$-z.x,v+_*bt+C*$-z.z)-vt;lt>Math.PI?lt-=h:lt<-Math.PI&&(lt+=h),lt<et&&(et=lt),lt>U&&(U=lt)}let P=Math.floor((vt+et+Math.PI)/h*Ts),yt=Math.floor((vt+U+Math.PI)/h*Ts);for(let bt=P;bt<=yt;bt++){let $=(bt%Ts+Ts)%Ts;for(let lt=z.start[$];lt<z.start[$+1];lt++){let ft=u[z.order[lt]],Gt=(ft.x-y)*x+(ft.z-v)*_-V,Y=(ft.x-y)*L+(ft.z-v)*C-K,Vt=0,se=1;if(Math.abs(Gt)>1e-9){let zt=(-H-V)/Gt,le=(H-V)/Gt;Vt=Math.max(Vt,Math.min(zt,le)),se=Math.min(se,Math.max(zt,le))}else if(Math.abs(V)>H)continue;if(Math.abs(Y)>1e-9){let zt=(-B-K)/Y,le=(B-K)/Y;Vt=Math.max(Vt,Math.min(zt,le)),se=Math.min(se,Math.max(zt,le))}else if(Math.abs(K)>B)continue;if(!(Vt>se))for(let zt of lb){let le=ft.y+zt-z.y,Jt=z.y+le*Vt,Ot=z.y+le*se;if(!(Math.min(Jt,Ot)>T)){for(;Math.max(Jt,Ot)>=R;)if(R+=.5,R>D)return null}}}}}return R}}function ub({venue:i,prod:t,seats:e,zStage:n,big:s,bowl:r=null}){let o=(I,F)=>I*65536+F,l=new Map,c=new Map,u=0,p=1/0,h=1/0,d=-1/0,m=!1,y=new Set,v=new Set;for(let I=0;I<e.length;I++){let F=e[I],X=o(Math.floor(F.x/2),Math.floor(F.z/2)),pt=l.get(X);if(pt||(pt=[],l.set(X,pt)),pt.push(F),F.kind==="floor"){m=!0,F.z<h&&(h=F.z),F.z>d&&(d=F.z),y.add(Math.round(F.x*10)/10),v.add(Math.round(F.z*10)/10);continue}F.y>u&&(u=F.y),F.y<p&&(p=F.y);let Z=`${F.block}|${F.yaw.toFixed(2)}`,nt=c.get(Z);nt||(nt=new Map,c.set(Z,nt));let gt=nt.get(F.row);if(!gt){let j=F.yaw,Q=Math.cos(j),_t=-Math.sin(j);gt={rowNum:F.row,y:F.y,yaw:j,ax:Q,az:_t,nx:Math.sin(j),nz:Math.cos(j),ts:[],sx:0,sz:0,n:0},nt.set(F.row,gt)}let Dt=F.x*gt.ax+F.z*gt.az;gt.ts.push(Dt),gt.sx+=F.x,gt.sz+=F.z,gt.n++}function g(I,F,X,pt,Z,nt,gt){let Dt=Math.cos(X),j=-Math.sin(X),Q=Math.sin(X),_t=Math.cos(X),it=Math.hypot(pt,Z)+.35,Ut=Math.floor((I-it)/2),ut=Math.floor((I+it)/2),ot=Math.floor((F-it)/2),Pt=Math.floor((F+it)/2);for(let Mt=Ut;Mt<=ut;Mt++)for(let tt=ot;tt<=Pt;tt++){let ct=l.get(o(Mt,tt));if(ct)for(let Ht=0;Ht<ct.length;Ht++){let qt=ct[Ht];if(qt.y+2.1<=nt||qt.y>=gt)continue;let $t=qt.x-I,Yt=qt.z-F,ee=$t*Dt+Yt*j,pe=$t*Q+Yt*_t;if(Math.abs(ee)<pt+.23&&Math.abs(pe)<Z+.22)return!1}}return!0}let w=cb({venue:i,prod:t,seats:e,zStage:n});function S(I){let F=I.px+I.ax*(I.t1-I.mid+.23),X=I.pz+I.az*(I.t1-I.mid+.23),pt=F+I.ax*.6,Z=X+I.az*.6,nt=Math.floor((pt-1.6)/2),gt=Math.floor((pt+1.6)/2),Dt=Math.floor((Z-1.6)/2),j=Math.floor((Z+1.6)/2),Q=.85;for(let _t=nt;_t<=gt;_t++)for(let it=Dt;it<=j;it++){let Ut=l.get(o(_t,it));if(Ut)for(let ut=0;ut<Ut.length;ut++){let ot=Ut[ut];if(Math.abs(ot.y-I.y)>.8)continue;let Pt=ot.x-F,Mt=ot.z-X,tt=Pt*I.ax+Mt*I.az,ct=Pt*I.nx+Mt*I.nz;if(tt>.05&&Math.abs(ct)<.65){let Ht=tt-.23;Ht<Q&&(Q=Ht)}}}return{eX:F,eZ:X,gap:Math.max(0,Q)}}let M=[];for(let I of c.values()){let F=[];for(let X of I.values()){X.ts.sort((Q,_t)=>Q-_t);let pt=X.ts[0],Z=X.ts[X.ts.length-1],nt=X.sx/X.n,gt=X.sz/X.n,Dt=nt*X.ax+gt*X.az,j=(pt+Z)/2;F.push({rowNum:X.rowNum,y:X.y,yaw:X.yaw,ax:X.ax,az:X.az,nx:X.nx,nz:X.nz,ts:X.ts,t0:pt,t1:Z,tc:Dt,mid:j,width:Z-pt,px:nt+X.ax*(j-Dt),pz:gt+X.az*(j-Dt)})}if(F.sort((X,pt)=>X.y-pt.y),F.length){let X=1/0,pt=-1/0;for(let Z of F)Z.t0<X&&(X=Z.t0),Z.t1>pt&&(pt=Z.t1);M.push({rows:F,partT0:X,partT1:pt,partMid:(X+pt)/2,partW:pt-X})}}let T=new dn;T.rotation.order="YXZ";let f=(I,F,X,pt,Z,nt,gt,Dt,j=0)=>{T.position.set(F,X,pt),T.rotation.set(j,Z,0),T.scale.set(nt,gt,Dt),T.updateMatrix(),I.push(T.matrix.clone())},x=[],_=[],L=[],C=[],D=[],H=[],B=[],R=[],z=[],V=[],K=[],vt=[],et=[],U=[],P=[],yt=[],bt=[],$=[],lt=[],ft=[],Gt=[],Y=[],Vt=[],se=[],zt=[],le=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},Jt=le.roof||{y0:25,k:0},Ot=(I,F)=>da(i,I,F),Wt=!!Jt.open,ce=Jt.y0?Jt.y0-3:u+14,fe=Math.min(ce,u+13),te=u<8?0:u*.65,re=0,kt=le.canopy||{depth:28,outerY:fe,innerY:fe},de=2.2,Kt=I=>{let F=I.rows[I.rows.length-1];return!M.some(X=>{let pt=X.rows[X.rows.length-1];if(pt.y<=F.y||pt.nx*F.nx+pt.nz*F.nz<.9)return!1;let Z=pt.px-F.px,nt=pt.pz-F.pz,gt=-(Z*F.nx+nt*F.nz),Dt=Math.abs(Z*F.ax+nt*F.az);return gt>1&&gt<40&&Dt<I.partW/2})},Me=[],J=i.railStyle==="bars4",_e=i.id==="taipei-dome"&&!!i.frames;!_e&&!r&&(r=Lu(e));function ye(I,F,X,pt,Z,nt,gt){if(J){if(gt>=8){if(nt<.4||!g(I,F,X,nt/2-.02,.12,gt,gt+.72))return;f(_,I,gt+.085,F,X,nt,.17,.2);for(let _t=0;_t<4;_t++){let it=gt+.25+_t*.44/3;f(C,I,it,F,X,nt,_t===3?.048:.026,_t===3?.048:.026)}let Q=Math.max(2,Math.round(nt/1.8)+1);for(let _t=0;_t<Q;_t++){let it=-nt/2+.08+(nt-.16)*_t/Math.max(1,Q-1);f(D,I+pt*it,gt+.43,F+Z*it,X,.04,.54,.04)}return}if(nt<.4||!g(I,F,X,nt/2-.02,.12,gt,gt+.65))return;f(x,I,gt+.225,F,X,nt,.45,.24),f(C,I,gt+.58,F,X,nt,.045,.045);let j=Math.max(2,Math.round(nt/2.2)+1);for(let Q=0;Q<j;Q++){let _t=-nt/2+.08+(nt-.16)*Q/Math.max(1,j-1);f(D,I+pt*_t,gt+.515,F+Z*_t,X,.036,.14,.036)}return}if(nt<.4||!g(I,F,X,nt/2-.02,.12,gt,gt+.55))return;f(L,I,gt+.23,F,X,nt,.46,.03),f(C,I,gt+.47,F,X,nt,.05,.05);let Dt=Math.max(2,Math.round(nt/2.2)+1);for(let j=0;j<Dt;j++){let Q=-nt/2+.08+(nt-.16)*j/Math.max(1,Dt-1);f(D,I+pt*Q,gt+.235,F+Z*Q,X,.045,.47,.045)}}function ne(I,F,X,pt,Z,nt,gt,Dt=!0){return _e?Z<.34||!g(I,X,pt.yaw,Z/2,.44,F-nt-.1,F+.35)?!1:(f(K,I+pt.nx*.2,F-nt*.55,X+pt.nz*.2,pt.yaw,Z,.22,.44),f(K,I-pt.nx*.2,F-nt*.12,X-pt.nz*.2,pt.yaw,Z,.22,.44),gt&&(f(vt,I+pt.nx*.41,F-nt*.44,X+pt.nz*.41,pt.yaw,Z-.06,.03,.04),f(vt,I+pt.nx*.01,F-nt*.01,X+pt.nz*.01,pt.yaw,Z-.06,.03,.04)),!0):Z<.34||!g(I,X,pt.yaw,Z/2,.38,F-nt-.1,F+.35)?!1:(Dt&&(Dt=g(I+pt.nx*.55,X+pt.nz*.55,pt.yaw,Z/2,.18,F-nt-.1,F)),f(K,I,F-.045,X,pt.yaw,Z,.12,.77),Dt&&f(K,I+pt.nx*.55,F-nt*.75-.03,X+pt.nz*.55,pt.yaw,Z,nt*.5+.06,.36),gt&&(f(vt,I+pt.nx*.37,F+.005,X+pt.nz*.37,pt.yaw,Z-.06,.03,.04),Dt&&f(vt,I+pt.nx*.72,F-nt*.5-.01,X+pt.nz*.72,pt.yaw,Z-.06,.03,.04)),!0)}let Bt=(I,F,X)=>({x:I.px+I.ax*(X-I.mid),z:I.pz+I.az*(X-I.mid)}),wt=(I,F,X,pt,Z,nt)=>{let gt=[0];for(let Dt=.5;Dt<=nt-1.2;Dt+=.5)gt.push(Dt);for(let Dt of gt)if(g(I,F,X,pt,Z,Dt+.08,nt))return Dt;return null},Xt=i.floor||{w:54,d:76},jt=!_e&&!Wt&&p>=5&&p<=7?Xt.w/2+Xt.d/2-(Xt.chamfer||0):null,N=[];for(let I=0;I<=4;I++)for(let F=0;F<=4;F++)N.push([I*.25,F*.25]);N.sort((I,F)=>I[0]+I[1]-F[0]-F[1]||Math.max(...I)-Math.max(...F));function b(I,F,X,pt,Z){for(let[nt,gt]of N){let Dt=pt-nt-gt;if(Dt<.4)continue;let j=(nt-gt)/2,Q=F+I.ax*j,_t=X+I.az*j;if(Z(Q,_t,Dt))return{x:Q,z:_t,w:Dt}}return null}function k(I,F,X,pt,Z,nt,gt=0,Dt=0,j=0){let _t=b(I,F,X,pt,(ct,Ht,qt)=>g(ct+I.nx*.5,Ht+I.nz*.5,I.yaw,qt/2-.02,.14,Z-.2,Z+1));if(!_t)return null;let{x:it,z:Ut,w:ut}=_t,ot=it+I.nx*.5,Pt=Ut+I.nz*.5,Mt=ut/2,tt=null;if(Z<=6.5&&g(ot,Pt,I.yaw,Mt-.02,.2,.2,Z-.1))f(x,ot,(Z+.44)/2,Pt,I.yaw,ut,Z+.44,.28),g(ot,Pt,I.yaw,Mt-.02,.18,Z+.1,Z+.55)&&f(_,ot,Z+.29,Pt,I.yaw,ut,.32,.34);else{let ct=ot-I.nx*1.25,Ht=Pt-I.nz*1.25,qt=(Yt,ee)=>g(ot,Pt,I.yaw,Mt-.02,.14,ee,Z+1)&&g(ct,Ht,I.yaw,Mt-.02,1.35,ee,Z+.45)?Yt:0,$t=Z>6.5&&qt(2.2,Z-1.75)||Z>4&&qt(1.5,Z-1.05)||.65;if(f(_,ot,Z+.45-$t/2,Pt,I.yaw,ut,$t,.24),Z>=4&&Dt!==null&&j!==null){let Yt=nt?.26:.14,ee=it+I.nx*Yt,pe=Ut+I.nz*Yt,Se=Z-.35;tt=wt(ee,pe,I.yaw,Mt-.05+gt,.24,Se),tt!==null&&(tt=Math.max(tt,Dt,j)),tt!==null&&(tt=w(ee,pe,I.yaw,Mt,.22,tt,Se)),tt!==null&&Se-tt>=1.2?f(H,ee,tt+(Se-tt)/2,pe,I.yaw,ut,Se-tt,.44):tt=null}}return ye(ot,Pt,I.yaw,I.ax,I.az,ut,Z+.45),Me.push({x:ot,z:Pt,nx:I.nx,nz:I.nz,hw:Mt}),tt}function at(I,F,X,pt,Z,nt,gt,Dt){for(let j=nt;j-Z>=.2;j-=Math.max(.3,(nt-Z)*.25)){let Q=(Z+j)/2,_t=(j-Z)/2,it=gt-Dt,Ut=b(I,F-I.nx*Q,X-I.nz*Q,pt,(ut,ot,Pt)=>g(ut,ot,I.yaw,Pt/2-.06,Math.max(.05,_t-.12),it+.05,gt+.25));if(Ut)return w(Ut.x,Ut.z,I.yaw,Ut.w/2,_t,it,gt,0)!==it?!1:(f(z,Ut.x,gt-Dt/2,Ut.z,I.yaw,Ut.w,Dt,_t*2),!0)}return!1}function dt(I,F,X,pt,Z){let nt=1/0,gt=0,Dt=9,j=Math.hypot(pt/2,Dt/2),Q=F-I.nx*Dt/2,_t=X-I.nz*Dt/2;for(let it=Math.floor((Q-j)/2);it<=Math.floor((Q+j)/2);it++)for(let Ut=Math.floor((_t-j)/2);Ut<=Math.floor((_t+j)/2);Ut++){let ut=l.get(o(it,Ut));if(ut)for(let ot=0;ot<ut.length;ot++){let Pt=ut[ot];if(Pt.y<Z-.6||Pt.y>Z+7)continue;let Mt=Pt.x-F,tt=Pt.z-X,ct=-(Mt*I.nx+tt*I.nz);ct>.7&&ct<nt&&Math.abs(Mt*I.ax+tt*I.az)<pt/2&&(nt=ct,gt=Pt.y)}}return nt<Dt?{g:nt,y:gt}:null}function It(I,F,X,pt,Z,nt=0){let gt=Math.max(0,Z+1.4-(Wt?4.5:6)),Dt=.8,j=dt(I,F,X,pt,Z),Q=j&&j.y>Z-.1?Math.max(Z+.15,j.y+.44):1/0,_t=(Ut,ut,ot)=>{for(let Pt of[1.4,.9,.45,.15]){let Mt=Math.min(Z+Pt,Q),tt=gt;for(;tt<Mt-.6&&!(g(Ut,ut,I.yaw,ot/2-.04,.25,tt+.08,Mt+.2)&&(!nt||g(Ut,ut,I.yaw,ot/2+nt,.25,tt+.08,Z-1)));)tt+=.5;if(!(tt>=Mt-.6)&&(tt=w(Ut,ut,I.yaw,ot/2,.23,tt,Mt,.6),tt!==null))return f(V,Ut,(Mt+tt)/2,ut,I.yaw,ot,Mt-tt,.46),!0}return!1},it=!!b(I,F-I.nx*Dt,X-I.nz*Dt,pt,_t);return j?j.g>1.1&&at(I,F,X,pt,.55,j.g-.38,Z+.05,.8):Z<u-1&&!at(I,F,X,pt,.55,3.3,Z+.05,Z+.05)&&at(I,F,X,pt,.55,3.3,Z+.05,.8),it}let Nt=(I,F,X,pt)=>{let Z=Math.max(1,Math.round((X-F)/7.5)),nt=(X-F)/Z;for(let gt=0;gt<Z;gt++){let[Dt,j]=r.at(I,F+(gt+.5)*nt);pt(Dt,j,nt,gt,Z)}return Z},xt=(I,F)=>I.open[F],Et=(I,F)=>F>0&&Math.abs((I[F].px-I[F-1].px)*I[F].nx+(I[F].pz-I[F-1].pz)*I[F].nz)<=1.35;function Lt(I){let F=I[0],X=I[I.length-1],pt=ut=>I[ut-1].v-I[ut].v,Z=(ut,ot)=>ot?ut.hi-.35:ut.lo+.35,nt=(ut,ot,Pt)=>Pt?ut-ot:ot-ut,gt=[F.t0,F.t1],Dt=[0,0];for(let ut of[0,1]){let ot=!1;for(let Pt=1;Pt<=Math.min(3,I.length-1);Pt++){ot=ot||pt(Pt)>1.35;let Mt=ut?I[Pt].t1:I[Pt].t0;if(!ot||F.link[ut]||nt(Mt,gt[ut],ut)<2.5)continue;let tt=Math.min(Mt,gt[ut]),ct=Math.max(Mt,gt[ut]),Ht=F.v-I[Pt].v,qt=!0;Nt(F,tt,ct,($t,Yt,ee)=>{let pe=Ht/2-.1;qt=qt&&g($t-F.nx*pe,Yt-F.nz*pe,F.yaw,ee/2-.3,Ht/2-.3,F.y-1.5,F.y+.4)}),qt&&(Nt(F,tt,ct,($t,Yt,ee)=>at(F,$t,Yt,ee+.04,-.4,Ht-.35,F.y+.01,F.grounded?F.y:1.6)),gt[ut]=Mt,Dt[ut]=Pt);break}}if(jt)for(let ut of[0,1]){let ot=ut?F.t1:F.t0,Pt=ut?-.25:.25,Mt=Yt=>{let[ee,pe]=r.at(F,Yt,.5);return Math.abs(ee)+Math.abs(pe)>jt+.1};if(Dt[ut]){for(;nt(gt[ut],ot,ut)>.3&&Mt(gt[ut]-Pt);)gt[ut]+=Pt;continue}let tt=ot;for(;Math.abs(tt-ot)<1.6&&!Mt(tt);)tt-=Pt;if(tt===ot||!Mt(tt))continue;let ct=Math.min(tt,ot)+(ut?.44:-.21),Ht=Math.max(tt,ot)+(ut?.21:-.44),[qt,$t]=r.at(F,(ct+Ht)/2);Ht-ct>.3&&at(F,qt,$t,Ht-ct,-.4,3,F.y-.02,.8),gt[ut]=tt}let j=gt[0]-.21,Q=gt[1]+.21,_t=[],it=Nt(F,j,Q,(ut,ot,Pt)=>_t.push(k(F,ut,ot,Pt,F.y,F.grounded))),Ut=_t.filter(ut=>ut!==null);F.part.wallBot=F.y<4||!Ut.length?null:Math.max(...Ut);for(let ut=0;ut<=it;ut++){if(ut===it&&F.link[1]&&F.link[1].dist<4)continue;let ot=[_t[ut-1],_t[ut]].filter(Ht=>Ht!=null);if(!ot.length)continue;let[Pt,Mt]=r.at(F,j+(Q-j)*ut/it,F.grounded?.32:.22),tt=F.y-.35,ct=w(Pt,Mt,F.yaw,.26,.25,Math.max(...ot),tt);ct!==null&&tt-ct>=1.2&&g(Pt,Mt,F.yaw,.28,.28,ct+.08,tt)&&f(B,Pt,ct+(tt-ct)/2,Mt,F.yaw,.52,tt-ct,.5)}for(let ut=1;ut<I.length;ut++){let ot=I[ut],Pt=I[ut-1],Mt=pt(ut);if(Mt>1.35){let tt=Math.min(Pt.lo,ot.lo),ct=Math.max(Pt.hi,ot.hi);Nt(Pt,tt,ct,(Ht,qt,$t)=>at(Pt,Ht,qt,$t+.04,.5,Mt-.33,Pt.y+.01,Pt.grounded?Pt.y:1.6)),Nt(ot,ot.t0-.21,ot.t1+.21,(Ht,qt,$t)=>{let Yt=b(ot,Ht,qt,$t,(we,tn,on)=>g(we+ot.nx*.5,tn+ot.nz*.5,ot.yaw,on/2-.04,.14,ot.y-.65,ot.y+.95));if(!Yt)return;let ee=Yt.x+ot.nx*.5,pe=Yt.z+ot.nz*.5,Se=Math.min(ot.y-.36,Pt.y);f(_,ee,(ot.y+.46+Se)/2,pe,ot.yaw,Yt.w,ot.y+.46-Se,.22),ye(ee,pe,ot.yaw,ot.ax,ot.az,Yt.w,ot.y+.45)})}for(let tt of[0,1]){let ct=tt?ot.t1:ot.t0,Ht=Z(Pt,tt),qt=nt(ct,Ht,tt),$t=tt?1:-1;if(qt<=.35||Pt.link[tt]||Mt>1.35)continue;if(qt<=1.3&&xt(ot,tt)&&xt(Pt,tt)){let[Se,we]=r.at(Pt,Ht+$t*.42,.42),[tn,on]=r.at(ot,ct+$t*.42,.42),Xe=Math.hypot(tn-Se,on-we),Cn=$t*(we-on)/Xe,Zn=$t*(tn-Se)/Xe,E=Math.atan2(Cn,Zn),st=(Se+tn)/2,mt=(we+on)/2,St=ot.y+.45,Tt=wt(st,mt,E,Xe/2-.1,.1,St),ae=Tt===null?ot.y-.65:Math.max(Tt,Pt.bottom);if(g(st,mt,E,Xe/2-.12,.08,ae+.08,St+.5)){f(x,st,(St+ae)/2,mt,E,Xe+.12,St-ae,.2),ye(st,mt,E,Math.cos(E),-Math.sin(E),Xe,St);let[ge,oe]=[st-Cn*.28,mt-Zn*.28],he=Math.max(.4,Pt.y-ae);g(ge,oe,E,Xe/2-.25,.05,Pt.y-he,Pt.y)&&f(z,ge,Pt.y-.01-he/2,oe,E,Xe,he,.44)}continue}let Yt=tt?Ht+.21:ct-.21,ee=tt?ct+.21:Ht-.21;if(ee-Yt<.4)continue;Nt(ot,Yt,ee,(Se,we,tn)=>k(ot,Se,we,tn,ot.y,ot.grounded));let pe=ut-1;for(;pe>=0&&nt(ct,Z(I[pe],tt),tt)>.6;)pe--;if(!(pe<0&&!Dt[tt])&&pe>=0){let Se=I[pe],we=Se.v-ot.v;we>1.35&&Nt(Se,Yt,ee,(tn,on,Xe)=>at(Se,tn,on,Xe,.5,we-.33,Se.y+.01,Se.grounded?Se.y:1.6))}}}for(let ut of[0,1]){let ot=ut?1:-1,Pt=null;for(let Mt=0;Mt<I.length;Mt++){let tt=I[Mt];if(!xt(tt,ut)){Pt=null;continue}let ct=Mt+1<I.length&&pt(Mt+1)<=1.35?Math.max(.48,pt(Mt+1)-.42):.56,Ht=ut?tt.hi+.09:tt.lo-.09,qt=(.46-ct)/2,$t=(.46+ct)/2,[Yt,ee]=r.at(tt,Ht,qt),pe=wt(Yt,ee,tt.yaw,.17,$t-.02,tt.y+.2),Se=pe===null?tt.y-1:Math.max(pe,tt.bottom),we=Xe=>w(Yt,ee,tt.yaw,.17,$t,Se,tt.y+Xe,0)===Se,tn=we(.25)?.25:we(.01)?.01:-9,on=tt.y+tn-Se;if(on<.3||!g(Yt,ee,tt.yaw,.17,$t-.02,Se+.08,tt.y+.45)){Pt=null;continue}if(f(R,Yt,Se+on/2,ee,tt.yaw,.34,on,$t*2),Pt&&Math.abs(Pt.t-Ht)<.3&&Pt.i===Mt-1&&pt(Mt)<=1.35){let Xe=pt(Mt),Cn=tt.y-Pt.r.y,[Zn,E]=r.at(tt,Ht,Xe/2);if(g(Zn,E,tt.yaw,.03,Xe/2,tt.y-Cn+.7,tt.y+.95)&&(f(C,Zn,tt.y-Cn/2+.88,E,tt.yaw,.045,.045,Math.hypot(Xe,Cn)+.05,Math.atan2(Cn,Xe)),Mt%2===0)){let[st,mt]=r.at(tt,Ht);f(D,st,tt.y+.56,mt,tt.yaw,.04,.64,.04)}}Pt={t:Ht,i:Mt,r:tt}}for(let Mt=1;Mt<I.length;Mt++){let tt=I[Mt-1];if(nt(Z(tt,ut),Z(I[Mt],ut),ut)<2||tt.link[ut])continue;let Ht=Z(tt,ut),qt=Z(I[Mt],ut);Nt(tt,Math.min(Ht,qt)+(ut?.4:-.35),Math.max(Ht,qt)+(ut?.35:-.4),($t,Yt,ee)=>It(tt,$t,Yt,ee,tt.y))}}Nt(X,X.lo-.15,X.hi+.15,(ut,ot,Pt)=>It(X,ut,ot,Pt,X.y))}for(let I=0;I<M.length;I++){let F=M[I],{rows:X,partT0:pt,partT1:Z,partMid:nt,partW:gt}=F,Dt=X[0],j=X[X.length-1],Q=gt+.42,_t=_e?null:r.parts[I].rows;if(!_e)r.parts[I].inside||Lt(_t);else for(let ut=0;ut<X.length-1;ut++){let ot=X[ut],Pt=X[ut+1],Mt=-((Pt.px-ot.px)*ot.nx+(Pt.pz-ot.pz)*ot.nz);if(Mt<=1.35)continue;let tt=Bt(ot,nt,nt),ct=Bt(Pt,nt,nt),Ht=Mt-.65;if(Ht>.3){let Yt=Math.max(1,Math.round((gt+.6)/7.5)),ee=(gt+.6)/Yt,pe=(tt.x+ct.x)/2,Se=(tt.z+ct.z)/2;for(let we=0;we<Yt;we++){let tn=-(gt+.6)/2+(we+.5)*ee,on=pe+ot.ax*tn,Xe=Se+ot.az*tn;if(g(on,Xe,ot.yaw,ee/2-.04,Ht/2,ot.y-1.55,ot.y+.3)&&f(z,on,ot.y+.02-.8,Xe,ot.yaw,ee,1.6,Ht),ut<=2){let Cn=-((ot.px-Dt.px)*ot.nx+(ot.pz-Dt.pz)*ot.nz)+.8;if(Cn>.7){let Zn=Bt(Dt,nt,Dt.t0-.21+(we+.5)*ee),E=Zn.x-Dt.nx*(Cn/2-.35),st=Zn.z-Dt.nz*(Cn/2-.35);g(E,st,Dt.yaw,ee/2-.08,Cn/2,Dt.y-1.55,Dt.y+.4)&&f(z,E,Dt.y+.02-.8,st,Dt.yaw,ee,1.6,Cn)}}}}let qt=Math.max(1,Math.round((Pt.width+.42)/7.5)),$t=(Pt.width+.42)/qt;for(let Yt=0;Yt<qt;Yt++){let ee=-(Pt.width+.42)/2+(Yt+.5)*$t,pe=Pt.px+Pt.ax*ee+Pt.nx*.5,Se=Pt.pz+Pt.az*ee+Pt.nz*.5;g(pe,Se,Pt.yaw,$t/2-.04,.14,Pt.y-.65,Pt.y+.5)&&f(_,pe,Pt.y+.05,Se,Pt.yaw,$t,.82,.22),ye(pe,Se,Pt.yaw,Pt.ax,Pt.az,$t,Pt.y+.45)}}let it=[],Ut=[];for(let ut=0;ut<X.length;ut++){let ot=X[ut],Pt=ut>0?Math.max(.28,Math.min(.65,ot.y-X[ut-1].y)):.42,Mt=[];for(let $t=0;$t<ot.ts.length-1;$t++){let Yt=ot.ts[$t+1]-ot.ts[$t],ee=(ot.ts[$t]+ot.ts[$t+1])/2;if(Yt>1.15&&Yt<3.2){let pe=Math.min(.88,Yt-.54),Se=ot.px+ot.ax*(ee-ot.mid),we=ot.pz+ot.az*(ee-ot.mid);ne(Se,ot.y,we,ot,pe,Pt,ut%2===0,Et(X,ut))}else Yt>=2.4&&Yt<=12&&Mt.push({ri:ut,tMid:ee,gap:Yt,y:ot.y,r:ot})}for(let $t of Mt){let Yt=null;for(let ee of Ut)if(Math.abs($t.tMid-ee.tMid)<1.2&&Math.abs($t.gap-ee.gap)<1.8){Yt=ee;break}if(Yt)Yt.rows.push($t),Yt.tMid=(Yt.tMid*(Yt.rows.length-1)+$t.tMid)/Yt.rows.length;else{let ee={tMid:$t.tMid,gap:$t.gap,rows:[$t]};it.push(ee),Mt._groups=Mt._groups||[]}$t._group=Yt||it[it.length-1]}Ut=Mt.map($t=>$t._group);let{eX:tt,eZ:ct,gap:Ht}=S(ot),qt=!_e&&xt(_t[ut],1)?0:Math.min(.76,Ht-.08);if(qt>=.34){let $t=tt+ot.ax*(Ht/2),Yt=ct+ot.az*(Ht/2),ee=Et(X,ut)&&(_e||!_t[ut].link[1]||!!_t[ut].link[1].prev);if(ne($t,ot.y,Yt,ot,qt,Pt,ut%2===0,ee)&&J&&ot.y>=26&&qt>=.5&&(ut%2===0&&g($t,Yt,ot.yaw,.05,.05,ot.y,ot.y+.92)&&f(D,$t,ot.y+.45,Yt,ot.yaw,.036,.9,.036),ut>0)){let Se=X[ut-1],we=Math.max(.7,Math.hypot((ot.px-Se.px)*ot.nx+(ot.pz-Se.pz)*ot.nz,.01)),tn=Math.hypot(we,Pt),on=Math.atan2(Pt,we),Xe=$t+ot.nx*(we/2),Cn=Yt+ot.nz*(we/2);g(Xe,Cn,ot.yaw,.05,we/2-.05,ot.y-Pt+.78,ot.y+.95)&&f(C,Xe,ot.y-Pt/2+.88,Cn,ot.yaw,.042,.042,tn+.06,on)}}}for(let ut of it){if(ut.rows.length<2)continue;let ot=ut.rows[0],Pt=ut.rows[ut.rows.length-1],Mt=ot.r,tt=Pt.r,ct=Mt.px+Mt.ax*(ut.tMid-Mt.mid),Ht=Mt.pz+Mt.az*(ut.tMid-Mt.mid),qt=tt.px+tt.ax*(ut.tMid-tt.mid),$t=tt.pz+tt.az*(ut.tMid-tt.mid);if(ut.gap<=5.8){let Yt=Math.min(ut.gap-.85,2.8);if(Yt>=1.2){let ee=qt-tt.nx*.25,pe=$t-tt.nz*.25;g(ee,pe,tt.yaw,Yt/2+.25,.7,tt.y-.1,tt.y+2.5)&&(f(et,ee,tt.y+1,pe,tt.yaw,Yt,2,1),f(_,ee,tt.y+2.15,pe,tt.yaw,Yt+.5,.28,1.15),f(P,ee+tt.nx*.62,tt.y+2.15,pe+tt.nz*.62,tt.yaw,.52,.15,.06));for(let Se of[-1,1])for(let we of ut.rows){let tn=we.r.px+we.r.ax*(ut.tMid+Se*(Yt/2+.15)-we.r.mid),on=we.r.pz+we.r.az*(ut.tMid+Se*(Yt/2+.15)-we.r.mid);g(tn,on,we.r.yaw,.08,.42,we.y,we.y+.95)&&f(D,tn,we.y+.42,on,we.r.yaw,.04,.84,.04)}}}else{let Yt=Math.min(ut.gap-1,8.2),ee=(ct+qt)/2,pe=(Ht+$t)/2,Se=Math.max(1.8,Math.hypot(qt-ct,$t-Ht)+.5),we=Math.max(2.2,tt.y-Mt.y+2);for(;Yt>=3&&w(ee,pe,tt.yaw,Yt/2+.15,Se/2+.125,Mt.y,Mt.y+we+.28)!==Mt.y;)Yt-=.5;Yt>=3&&g(ee,pe,tt.yaw,Yt/2,Se/2,Mt.y-.1,Mt.y+we+.4)&&(f(H,ee,Mt.y+we/2,pe,tt.yaw,Yt,we,Se),f(_,ee,Mt.y+we+.14,pe,tt.yaw,Yt+.3,.28,Se+.25),f(se,ee+tt.nx*(Se/2+.02),Mt.y+we*.58,pe+tt.nz*(Se/2+.02),tt.yaw,Yt*.72,.22,.05))}}if(Dt.y>5&&Dt.width>9){let ut=j.px-j.nx*1.35,ot=j.pz-j.nz*1.35;g(ut,ot,j.yaw,1.5,.75,j.y-.2,j.y+2.6)&&(f(et,ut,j.y+1.05,ot,j.yaw,2.4,2.1,1.1),f(U,ut,j.y+2.22,ot,j.yaw,2.9,.32,1.3),f(P,j.px-j.nx*.66,j.y+2.22,j.pz-j.nz*.66,j.yaw,.52,.14,.06))}if(Wt&&j.y>=te&&Kt(F)){let ut=Bt(j,nt,nt),[ot,Pt]=le.plan&&le.plan.center||[0,0],Mt=kt.openDeg||0,tt=Math.abs(Math.atan2(ut.x-ot,-(ut.z-Pt)))*180/Math.PI;if(Mt>0&&tt<Mt)continue;let{depth:ct,outerY:Ht,innerY:qt}=kt,$t=Math.atan2(Ht-qt,ct),Yt=Math.hypot(ct,Ht-qt),ee=(Ht+qt)/2,pe=ct/2-de,Se=ct-de;if(Q>15||re%2===0){let tn=j.px-j.nx*de,on=j.pz-j.nz*de;g(tn,on,j.yaw,.7,.8,0,Ht)&&(f(yt,tn,Ht/2,on,j.yaw,1.15,Ht,1.35),f(bt,j.px+j.nx*pe,ee+.35,j.pz+j.nz*pe,j.yaw,.55,.75,Yt,$t))}let we=Q+2.6;f($,ut.x+j.nx*pe,ee,ut.z+j.nz*pe,j.yaw,we,1,Yt,$t),f(lt,ut.x+j.nx*Se,qt-.35,ut.z+j.nz*Se,j.yaw,we,.9,.45),re++}}let G=I=>I.i>0?0:I.part.wallBot;if(!_e)for(let I of r.links)I.dist<.76||(I.prev||k(I,I.x,I.z,I.dist-.36,I.y,I.grounded,1.5,G(I.a),G(I.b)),I.next||It(I,I.x,I.z,I.dist-.5,I.y,1.5));if(!Wt&&isFinite(p)&&p>=3&&p<=7){let I=ob(i),F=t&&t.stage,X=F&&n?n(F.setback)-.6:1e9,pt=F&&n?n(F.setback+F.d)+.6:-1e9,Z=F?F.w/2+.6:0,nt=(gt,Dt,j,Q)=>{for(let _t=0;_t<Me.length;_t++){let it=Me[_t];if(it.nx*j+it.nz*Q<.7)continue;let Ut=gt-it.x,ut=Dt-it.z,ot=Math.abs(Ut*it.nx+ut*it.nz),Pt=Math.abs(Ut*-it.nz+ut*it.nx);if(ot<1.25&&Pt<it.hw+.3)return!0}return!1};for(let gt=0;gt<I.length;gt++){let Dt=I[gt],j=I[(gt+1)%I.length],Q=j[0]-Dt[0],_t=j[1]-Dt[1],it=Math.hypot(Q,_t);if(it<.5)continue;let Ut=Q/it,ot=-(_t/it),Pt=Ut,Mt=(Dt[0]+j[0])/2,tt=(Dt[1]+j[1])/2;ot*-Mt+Pt*-tt<0&&(ot=-ot,Pt=-Pt);let ct=Math.atan2(ot,Pt),Ht=Math.max(1,Math.round(it/5)),qt=it/Ht;for(let $t=0;$t<Ht;$t++){let Yt=($t+.5)/Ht,ee=Dt[0]+Q*Yt-ot*.32,pe=Dt[1]+_t*Yt-Pt*.32;if(Math.abs(ee)<Z&&pe>X&&pe<pt||nt(ee,pe,ot,Pt)||!g(ee,pe,ct,qt/2-.04,.24,.1,p+1))continue;let Se=p+.44;if(f(x,ee,Se/2,pe,ct,qt+.25,Se,.28),f(_,ee,p+.29,pe,ct,qt+.25,.32,.34),ye(ee,pe,ct,Math.cos(ct),-Math.sin(ct),qt+.2,p+.45),Math.abs(ot)>.3&&Math.abs(Pt)>.3){let tn=ee-ot*1.4,on=pe-Pt*1.4;g(tn,on,ct,qt/2,1.1,p-.6,p+.4)&&f(z,tn,p-.35,on,ct,qt+1.2,.8,2.4)}}}}if(jt){let I=Xt,F=le.walls,X=3,pt=I.chamfer||0,Z=Math.floor((F.x-I.w/2+pt)/X),nt=Math.floor((F.z-I.d/2+pt)/X),gt=p-.02;for(let Dt of[-1,1])for(let j of[-1,1])for(let Q=0;Q<Z;Q++)for(let _t=0;_t<nt;_t++){let it=F.x-(Q+.5)*X,Ut=F.z-(_t+.5)*X;it-X/2+Ut-X/2<jt+.6||g(Dt*it,j*Ut,0,X/2-.02,X/2-.02,gt-.7,gt+.2)&&f(z,Dt*it,gt-.4,j*Ut,0,X,.8,X)}}let Ct=!1;if(s>1.2&&u>12&&m){let I=[...y].sort((tt,ct)=>tt-ct),F=[...v].sort((tt,ct)=>tt-ct),X=[],pt=[];for(let tt=1;tt<I.length;tt++)I[tt]-I[tt-1]>=1.4&&X.push((I[tt]+I[tt-1])/2);for(let tt=1;tt<F.length;tt++)F[tt]-F[tt-1]>=2.2&&pt.push((F[tt]+F[tt-1])/2);let Z=(tt,ct)=>tt.length?tt.reduce((Ht,qt)=>Math.abs(Ht-ct)<Math.abs(qt-ct)?Ht:qt):ct,nt=(i.floor&&i.floor.d||160)/2,gt=Z(X,-20),Dt=Z(X,20),j=Z(pt,h+(d-h)*.48),Q=Math.min(d+3,nt-3.5),_t=[[gt,j],[Dt,j],[gt,Q],[Dt,Q]];for(let[tt,ct]of _t)if(g(tt,ct,0,.55,.55,-.5,5)){for(let Ht of[-.36,.36])for(let qt of[-.36,.36])f(ft,tt+Ht,7.25,ct+qt,0,.12,14.5,.12);for(let Ht of[4.5,9,13.8])f(ft,tt,Ht,ct,0,.92,.11,.92);for(let Ht=0;Ht<6;Ht++)f(Gt,tt,11.2+Ht*.46,ct+.46,0,1,.38,.62,.18+Ht*.03);f(Y,tt,14.75,ct,0,.18,.18,.18)}let it=n&&t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh,Ut=it?it.at[0]:0,ut=it?n(it.at[1]):Math.min(d+4.5,nt-3.5),ot=it?it.w-.6:9,Pt=it?it.d-.4:5,Mt=it&&it.h||3;g(Ut,ut,0,ot/2+.2,Pt/2+.2,-.5,Mt+1)&&(Ct=!!it,f(Vt,Ut,Mt/2,ut,0,ot,Mt,Pt),f(Vt,Ut,Mt+.15,ut,0,ot+.6,.24,Pt+.4),f(se,Ut,Math.min(1.35,Mt*.55),ut-(it?Pt/2-.1:1.6),0,Math.min(5.5,ot*.72),.18,.35))}let W=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(W&&n&&!Ct){let[I,F]=[W.at[0],n(W.at[1])],{w:X,d:pt}=W;if(g(I,F,0,X/2,pt/2,-.5,1.4)){f(Vt,I,.08,F,0,X,.16,pt),f(Vt,I,.56,F-pt/2+.45,0,X*.86,.8,.7);for(let Z of[-1,1])f(Vt,I+Z*X*.36,.7,F+pt/2-.35,0,X*.2,1.08,.55);for(let Z of[-.28,0,.28])f(Vt,I+Z*X,1.12,F-pt/2+.4,0,.72,.34,.05),f(se,I+Z*X,1.12,F-pt/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let I=t.stage,F=Array.isArray(t.screens)?t.screens:[],X=16;for(let _t of F)Math.abs(_t.at[0])-_t.w/2<I.w/2+2&&(X=Math.max(X,_t.at[1]+_t.h/2+1));Wt||(X=Math.min(X,Ot(0,n(I.setback+I.d))-2.2));let pt=n(I.setback+3),Z=n(I.setback+I.d-1.5),nt=(pt+Z)/2,gt=Math.max(2,Math.abs(Z-pt));f(zt,0,X+.3,Z,0,I.w+2,.45,.45);for(let _t of[-1,1]){let it=_t*(I.w*.38);if(f(zt,it,X+.3,nt,0,.42,.42,gt),!Wt){let Ut=Math.max(.5,Ot(it,Z)-(X+.5));f(zt,it,X+.5+Ut/2,Z,0,.09,Ut,.09)}}let Dt=Math.min(I.w*.44,(i.floor&&i.floor.w||54)*.36),j=Z-.3,Q=Math.min(X-.5,14.5*Math.max(1,s*.85));for(let _t of[-1,1]){let it=_t*Dt;if(!g(it,j,0,.85,.85,Q-5.2,Q+1))continue;f(zt,it,Q,j,0,1.35,.22,.95);let Ut=Math.max(.3,X-Q);f(zt,it,Q+Ut/2,j,0,.1,Ut,.1);for(let ut=0;ut<8;ut++)f(Gt,it,Q-.45-ut*.42,j+Math.pow(ut,1.4)*.03,0,1.25,.34,.72,.08+ut*.055)}}return{parapets:x,fascia:_,glassPanels:L,rails:C,posts:D,underWalls:H,pilasters:B,sideCaps:R,concourses:z,rearWalls:V,stairs:K,strips:vt,vomTunnels:et,vomHeaders:U,vomSigns:P,cols:yt,trusses:bt,canopies:$,canopyLips:lt,darkMetal:ft,spkBoxes:Gt,beacons:Y,fohParts:Vt,fohGlow:se,stageRig:zt}}var Uu=4;function wm({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:a=null,bowl:o=null}){let l=ub({venue:t,prod:e,seats:n,zStage:s,big:r,bowl:o}),c=new Oe(1,1,1),u=new Ue(1,1,2,2);u.rotateX(Math.PI/2);{let T=u.attributes.position,f=new Float32Array(T.count*3);for(let x=0;x<T.count;x++){let _=T.getZ(x)+.5,L=Math.abs(T.getX(x))>.25?.9:1,C=(.68+.42*_)*L;f[x*3]=f[x*3+1]=f[x*3+2]=C}u.setAttribute("color",new Un(f,3))}let p=new Oe(1,1,1),h=p.attributes.position,d=new Float32Array(h.count*3);for(let T=0;T<h.count;T++){let f=h.getY(T)>0?1.12:.42;d[T*3]=d[T*3+1]=d[T*3+2]=f}p.setAttribute("color",new Un(d,3));let m=new yn({vertexColors:!0}),y=[Kf(p,m,[["#585d68",l.parapets],["#8c9099",l.fascia],["#2c303a",l.underWalls],["#707580",l.pilasters],["#4a4f5a",l.sideCaps],["#545964",l.concourses],["#42464f",l.rearWalls],["#606570",l.vomHeaders],["#4c515c",l.cols],["#282c34",l.darkMetal],["#181b22",l.spkBoxes],["#242832",l.fohParts],["#565c68",l.stageRig]]),Kf(p,m,[["#7c818c",l.stairs],["#a8adb8",l.rails],["#7e8490",l.posts]],Uu),Kf(c,new rn({}),[["#0b0d12",l.vomTunnels],["#ef4444",l.beacons]]),Xo(c,new rn({color:"#cfe0f2",transparent:!0,opacity:.2,depthWrite:!1}),l.glassPanels,Uu),Xo(c,new rn({color:"#38bdf8",transparent:!0,opacity:.72}),l.fohGlow)];for(let T of y)T&&i.add(T);let v=new rn({color:"#247a58",toneMapped:!1}),g=Xo(c,v,l.vomSigns);g&&i.add(g);let w=new rn({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),S=Xo(c,w,l.strips,Uu);S&&i.add(S),a||(a=new $e,i.add(a));let M=[[c,new yn({color:"#5a606c"}),l.trusses],[u,new yn({color:"#505766",vertexColors:!0,side:Gn}),l.canopies],[c,new yn({color:"#3a3f4a"}),l.canopyLips]];for(let[T,f,x]of M){let _=Xo(T,f,x,Uu);_&&a.add(_)}return t.id==="taipei-dome"&&t.frames&&bm({scene:i,venue:t}),{ceilingGroup:a,stripsMat:S?w:null,exitMat:g?v:null}}var $f=1024,Jf=1024,hb={half:84.39/2,r:36.5,lane:1.22},fb={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},db={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},pb={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},mb={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},Yo=27.43,Zf=1.4;function Tm({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,a=s.d/2,o=s.chamfer||0,l=s.shape||[[-r+o,-a],[r-o,-a],[r,-a+o],[r,a-o],[r-o,a],[-r+o,a],[-r,a-o],[-r,-a+o]],c=new Qr;l.forEach(([S,M],T)=>T?c.lineTo(S,-M):c.moveTo(S,-M));let u=new mo(c),p=u.attributes.position,h=u.attributes.uv,d=-r,m=r,y=-a,v=a;for(let S=0;S<p.count;S++)d=Math.min(d,p.getX(S)),m=Math.max(m,p.getX(S)),y=Math.min(y,p.getY(S)),v=Math.max(v,p.getY(S));for(let S=0;S<p.count;S++)h.setXY(S,(p.getX(S)-d)/(m-d),(p.getY(S)-y)/(v-y));let g=new In({color:"#c4c8d0",map:gb({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:d,x1:m,y0:y,y1:v}),roughness:.88,metalness:.04}),w=new Qt(u,g);return w.rotation.x=-Math.PI/2,w.raycast=()=>{},{mesh:w}}function gb({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:a,y0:o,y1:l}){let c=document.createElement("canvas");c.width=$f,c.height=Jf;let u=c.getContext("2d"),p=$f/(a-r),h=Jf/(l-o),d=R=>(R-r)*p,m=R=>(R+l)*h,y=-o,v=(R,z,V,K,vt)=>{u.fillStyle=R,u.fillRect(d(z),m(V),(K-z)*p,(vt-V)*h)},g=(R,z,V,K,vt)=>{let et=Math.max(1,Math.round(vt*p));u.fillStyle=R,u.fillRect(Math.round(d(z)-et/2),m(V),et,(K-V)*h)},w=(R,z,V,K,vt)=>{let et=Math.max(1,Math.round(vt*h));u.fillStyle=R,u.fillRect(d(V),Math.round(m(z)-et/2),(K-V)*p,et)},S=R=>{u.save(),u.setTransform(p,0,0,h,d(0),m(0)),R(),u.restore()},M=(R,z)=>S(()=>{u.beginPath(),s.forEach(([V,K],vt)=>vt?u.lineTo(V,K):u.moveTo(V,K)),u.closePath(),u.lineJoin="round",u.strokeStyle=R,u.lineWidth=z*2,u.stroke()}),T={g:u,x0:r,x1:a,zMin:-l,zMax:y,rect:v,vLine:g,hLine:w,inMetres:S,strokePoly:M},f=i.floor.d/2,x=e&&e.stage,_=x&&n?n(x.setback+x.d):-f,L=x?x.w:24,C=(t||[]).filter(R=>R.kind==="floor"),D=null;if(C.length){D={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let R of C)D.x0=Math.min(D.x0,R.x),D.x1=Math.max(D.x1,R.x),D.z0=Math.min(D.z0,R.z),D.z1=Math.max(D.z1,R.z)}let H=vb(i);if(H==="hall"?_b(T):(H==="track"?Mb(T,{...db,...fb[i.id]}):Sb(T,pb[i.id]??f*.78,mb[i.id]),D&&Am(T,"#3e414a",D.x0-Zf,_,D.x1+Zf,Math.min(y,D.z1+Zf),!0)),yb(u),D){let R=Math.max(_+1.2,D.z0-.5);v("#262932",-L/2,_,L/2,R),w("#5a606e",R,-L/2,L/2,.12);let{x:z,w:V}=xb(C),K=_+1,vt=Math.min(y,D.z1+3);v("#282b33",z-V/2,K,z+V/2,vt);for(let et of[-1,1])g("#6e6a56",z+et*(V/2-.06),K,vt,.1)}let B=new mn(c);return B.colorSpace=en,B.anisotropy=4,B}function vb(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function xb(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function jf(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function yb(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor(jf(t,1)*$f),Math.floor(jf(t,2)*Jf),1+(t%3===0),1)}function Am({rect:i,vLine:t,hLine:e},n,s,r,a,o,l){let u="rgba(12,14,20,.34)",p="rgba(12,14,20,.55)";i(n,s,r,a,o);let h=Math.ceil((a-s)/2),d=Math.ceil((o-r)/2);for(let m=0;m<h;m++)for(let y=0;y<d;y++){let v=jf(m+1,y+1)-.5,g=s+m*2,w=r+y*2;i(v>0?`rgba(255,255,255,${(v*.07).toFixed(3)})`:`rgba(0,0,0,${(-v*.2).toFixed(3)})`,g,w,Math.min(a,g+2),Math.min(o,w+2))}for(let m=1;m<h;m++)t(m%4?u:p,s+m*2,r,o,.05);for(let m=1;m<d;m++)e(m%4?u:p,r+m*2,s,a,.05);if(l){for(let m of[s,a])t("#2c2f37",m,r,o,.3);e("#2c2f37",o,s,a,.3)}}function _b(i){Am(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function Mb({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:a},{lanes:o,pitch:l,track:c,line:u,outer:p,turf:h}){let{half:d,r:m,lane:y}=hb,v=g=>{i.beginPath(),i.moveTo(-g,-d),i.arc(0,-d,g,Math.PI,Math.PI*2),i.lineTo(g,d),i.arc(0,d,g,0,Math.PI),i.closePath()};r(p,t,n,e,s),a(()=>{v(m+o*y),i.fillStyle=c,i.fill(),i.strokeStyle=u,i.lineWidth=.14;for(let S=0;S<=o;S++)v(m+S*y),i.stroke();v(m-.3),i.clip();let g=26,w=(d+m)*2/g;for(let S=0;S<g;S++)i.fillStyle=h[S%2?0:1],i.fillRect(-m,-d-m+S*w,m*2,w+.1);l&&(i.beginPath(),i.rect(-m,-d-m,m*2,(d+m)*2),bb(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function bb(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function Sb({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:a,strokePoly:o},l,{turf:c="#293832",warn:u="#3c3834"}={}){r(c,t,n,e,s);let p=6;for(let h=n,d=0;h<s;h+=p,d++)d%2&&r("rgba(0,0,0,.13)",t,h,e,Math.min(s,h+p));a(()=>{let h=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(Yo*h,l-Yo*h),i.lineTo(0,l-Yo*h*2),i.lineTo(-Yo*h,l-Yo*h),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*h,l-130*h),i.lineTo(0,l),i.lineTo(130*h,l-130*h),i.stroke()}),o("#322f2c",4.7),o(u,4.5)}var Qf=192,ga=72,wb=.69,Cm=6.5,Em="system-ui, -apple-system, sans-serif";function Tb(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),a=e.get(r);a?a.push(s):e.set(r,[s])}return function(r,a,o,l,c,u,p){let h=Math.cos(o),d=Math.sin(o),m=Math.hypot(l,c)+.35;for(let y=Math.floor((r-m)/2);y<=Math.floor((r+m)/2);y++)for(let v=Math.floor((a-m)/2);v<=Math.floor((a+m)/2);v++)for(let g of e.get(n(y,v))||[]){if(g.y+2.1<=u||g.y>=p)continue;let w=g.x-r,S=g.z-a;if(Math.abs(w*h-S*d)<l+.23&&Math.abs(w*d+S*h)<c+.22)return!1}return!0}}function Ab(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let o=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-o,nx:o,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let a=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,a),r.t1=Math.max(r.t1,a),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((o,l)=>o.y-l.y),r=1/0,a=-1/0;for(let o of s){r=Math.min(r,o.t0),a=Math.max(a,o.t1),o.width=o.t1-o.t0,o.mid=(o.t0+o.t1)/2;let l=o.sx/o.n,c=o.sz/o.n,u=o.mid-(l*o.ax+c*o.az);o.px=l+o.ax*u,o.pz=c+o.az*u}return{n:e,t0:r,t1:a,r0:s[0],rb:s[s.length-1]}})}function Eb({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,a=Math.max(1,Math.round(r/7.5)),o=r/a;for(let l=0;l<a;l++){let c=t-.21+(l+.5)*o-i.mid;if(Math.abs(c)>=(o+n)/2)continue;let u=i.px+i.ax*c+i.nx*.5,p=i.pz+i.az*c+i.nz*.5,h=o/2-.02;if(!(i.y<=Cm&&s(u,p,i.yaw,h,.2,.2,i.y-.1))&&!s(u,p,i.yaw,h,.14,i.y-.2,i.y+1))return!1}return!0}function Cb({seats:i,behind:t,big:e,openRoof:n}){let s=Ab(i),r=Tb(i),a=Math.sqrt(e),o=new Map;for(let l of s){let{n:c,r0:u}=l,{block:p,y:h,yaw:d,width:m}=u;if(t.has(p)||c<4||!(m>=2.2)||!(h>=.45))continue;let y=`${p}|${u.level}`,v=o.get(y);if(v&&v.width>=m)continue;let g=h<=Cm,w=h+(g?.29:.12),S=Math.min(Math.max(1.15,m*.16),2.2*a),M=Math.min(g?.3:.62,.44*a);if(!Eb(l,S,r))continue;let T=wb;for(let{rb:_,t0:L,t1:C}of s){let D=_.nx*u.nx+_.nz*u.nz;if(D<.96)continue;let H=(L+C)/2-_.mid,B=_.px+_.ax*H-_.nx*.675-u.px,R=_.pz+_.az*H-_.nz*.675-u.pz,z=(B*_.nx+R*_.nz)/D+Math.sqrt(Math.max(0,1-D*D))/D*S/2;if(z+.02<=T||z>1.2||Math.abs(B*_.ax+R*_.az)>(C-L+1.02+S)/2)continue;let V=_.y+1.4,K=n?Math.min(4.5,_.y+1.2):Math.min(6,_.y+2.4);if(V<=w-M/2||V-K>=w+M/2)continue;let vt=C-L+1.02,et=Math.max(1,Math.round(vt/7.5)),U=vt/et;for(let P=0;P<et;P++){let yt=(P+.5)*U-vt/2;if(Math.abs(yt+B*_.ax+R*_.az)>=(U+S)/2)continue;let bt=u.px+B+_.ax*yt-_.nx*.175,$=u.pz+R+_.az*yt-_.nz*.175;if(r(bt,$,_.yaw,U/2-.04,.25,V-K,V+.2)){T=z+.02;break}}}let f=u.px+u.nx*T,x=u.pz+u.nz*T;r(f,x,d,S/2,.02,w-M/2,w+M/2)&&o.set(y,{block:p,yaw:d,width:m,x:f,y:w,z:x,w:S,h:M})}return[...o.values()]}function Rb(i,t,e,n){let s=document.createElement("canvas");s.width=e*Qf,s.height=n*ga;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:o,w:l,h:c},u)=>{let p=ga*l/c;r.setTransform(Qf/p,0,0,1,u%e*Qf,Math.floor(u/e)*ga),r.fillStyle="#171b24",r.fillRect(0,0,p,ga),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,p-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,p-5,ga-5);let h=String(t&&t[o]||o),d=p-24,m=46;r.font=`700 ${m}px ${Em}`;let y=r.measureText(h).width;y>d&&(m=Math.floor(m*d/y),r.font=`700 ${m}px ${Em}`),r.fillStyle="#eef2f8",r.fillText(h,p/2,ga/2+3)});let a=new mn(s);return a.colorSpace=en,a.anisotropy=4,a}function Rm({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let a=Cb({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),o=a.length;if(!o)return{mesh:null};let l=Math.ceil(Math.sqrt(o)),c=Math.ceil(o/l),u=new Float32Array(o*3),p=new Float32Array(o),h=new Float32Array(o*2),d=new Float32Array(o*2);a.forEach((w,S)=>{u.set([w.x,w.y,w.z],S*3),p[S]=w.yaw,h.set([w.w,w.h],S*2),d.set([S%l,Math.floor(S/l)],S*2)});let m=new Ue(1,1),y=new Oi;y.index=m.index,y.setAttribute("position",m.getAttribute("position")),y.setAttribute("uv",m.getAttribute("uv")),y.setAttribute("aPos",new Je(u,3)),y.setAttribute("aYaw",new Je(p,1)),y.setAttribute("aSize",new Je(h,2)),y.setAttribute("aCell",new Je(d,2)),y.instanceCount=o;let v=new Te({uniforms:{uMap:{value:Rb(a,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:Gn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),g=new Qt(y,v);return g.layers.set(4),g.raycast=()=>{},g.frustumCulled=!1,i.add(g),{mesh:g}}var td=()=>{},Im=4,va=.25,Pb=new q(0,1,0),Ib=new q(0,0,1);function Lm({scene:i,venue:t,roofY:e=(o,l)=>da(t,o,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:a}){let o=t.shell||{},l=o.roof||{};if(l.open)return i.add(Lb(n,s)),{lightsMat:null};let c=o.walls.x,u=o.walls.z,p=o.plan||{shape:"rect"},h=o.structure||{type:"none"},d=o.finish||{},m={wx:c,wz:u,roof:l,plan:p,struct:h,finish:d,big:n,center:p.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:h.depth||2.4,yAt:e},y=Db(m,a());y.raycast=td,i.add(y);let v=[],g=[];h.type==="trusses"?(m.profile==="flat"?Hb:kb)(m,v,g):h.type==="trigrid"?Gb(m,v,g):h.type==="crossed"?Vb(m,v,g):h.type==="rings"?Yb(m,v,g):(xa(m,g,12,p.r*.35),xa(m,g,18,p.r*.68));let w=g.length?new rn({color:"#fff4e0",transparent:!0,opacity:.92}):null,S=[Ub(m),Pm(zb(),new yn({color:h.color||"#626873"}),v),Pm(new je(.5,.5,1,12),w,g)];for(let M of S)M&&(M.raycast=td,M.layers.set(Im),r.add(M));return{lightsMat:w}}function Lb(i,t){let e=[],n=210*i;for(let a=0;a<(t?180:320);a++){let o=Math.sin(a*12.9898)*43758.5453,l=Math.sin(a*78.233)*43758.5453,c=(o-Math.floor(o))*Math.PI*2,u=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(u)*n,Math.sin(u)*n+20,Math.sin(c)*Math.cos(u)*n)}let s=new hn;s.setAttribute("position",new ke(e,3));let r=new hr(s,new Jr({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=td,r.layers.set(Im),r}function Db({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[a,o],profile:l,depth:c,yAt:u},p){let h=e.shape==="circle",d=e.r,m;h?m=Math.max(u(a,o),u(a+d,o),u(a,o+d))+1.5:(m=Math.max(u(i,t),u(0,0),u(i,0),u(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(m=Math.max(m,r.y0+c+1.2))),p.repeat.set(h?Math.max(12,Math.round(2*Math.PI*d/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(m/8)));let y=new Qt(h?new je(d,d,m,64,1,!0):new Oe(i*2,m,t*2),new In({color:h&&s.wall==="concrete"?"#56585e":"#4a4c52",map:p,roughness:.9,metalness:.05,side:jn}));return y.position.set(h?a:0,m/2-.05,h?o:0),y}var Nb={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function Ub({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:a,profile:o,depth:l,yAt:c}){if(o==="cap"){let y=Nb[s.roof]||"#646874",v=n.type==="rings",g=new yn({color:y,vertexColors:!0,side:v?Qe:Gn}),w=Fb(a,e.r+.5,c,v?(S,M,T)=>Xb({plan:e,center:a,yAt:c},S,M,T):null);if(s.roof==="membrane"){let{pitch:S,offset:M}=Dm(e,n),T=w.attributes.position,f=[];for(let x=0;x<T.count;x++){let _=T.getX(x)-a[0],L=T.getZ(x)-a[1];f.push((_+L)*Math.SQRT1_2/S-M,(L-_)*Math.SQRT1_2/S-M)}w.setAttribute("uv",new ke(f,2)),g.map=Ob()}return new Qt(w,g)}let u=o==="flat",p=u?2:28,h=new Ue(i*2,t*2,p,p);if(h.rotateX(Math.PI/2),u){let y=new Qt(h,new yn({color:"#42464e",side:Gn}));return y.position.y=r.y0+(n.side==="above"?l:0)+.15,y}let d=h.attributes.position;for(let y=0;y<d.count;y++)d.setY(y,c(d.getX(y),d.getZ(y))+va);if(h.computeVertexNormals(),s.roof!=="timber-louver")return new Qt(h,new yn({color:"#42464e",side:Gn}));let m=Bb();return m.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new Qt(h,new yn({color:"#c4b4a0",map:m,side:Gn}))}function Fb([i,t],e,n,s){let o=[],l=[],c=[],u=(d,m,y)=>{o.push(d,n(d,m)+va,m);let v=1.05-.33*(y/10);l.push(v,v,v)};u(i,t,0);for(let d=1;d<=10;d++)for(let m=0;m<48;m++){let y=m/48*Math.PI*2,v=e*d/10;u(i+Math.cos(y)*v,t+Math.sin(y)*v,d)}let p=(d,m)=>d?1+(d-1)*48+m%48:0;for(let d=0;d<10;d++)for(let m=0;m<48;m++){let y=p(d,m),v=p(d+1,m),g=p(d+1,m+1),w=p(d,m+1);c.push(y,v,g),d&&c.push(y,g,w)}s&&s(o,l,c);let h=new hn;return h.setAttribute("position",new ke(o,3)),h.setAttribute("color",new ke(l,3)),h.setIndex(c),h.computeVertexNormals(),h}function Ob(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=Math.min(a,127-a)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-o,4)-.17*Math.pow(1-l,4),u=Math.abs(a-128/2)<1||Math.abs(r-128/2)<1?.95:1,p=Math.round(255*c*u),h=(r*128+a)*4;n.data[h]=p,n.data[h+1]=p,n.data[h+2]=Math.round(p*.985),n.data[h+3]=255}e.putImageData(n,0,0);let s=new mn(t);return s.wrapS=s.wrapT=Di,s.colorSpace=en,s.anisotropy=4,s}function Bb(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let a=Math.sin((r+1)*12.9898)*43758.5453,o=a-Math.floor(a);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*o)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new mn(i);return s.wrapS=s.wrapT=Di,s.colorSpace=en,s.anisotropy=4,s}function zb(){let i=new Oe(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function Pm(i,t,e){if(!e.length)return null;let n=new pn(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function gi(i,t,e,n,s){let r=new q(...t),a=new q(...e),o=a.clone().sub(r),l=o.length();l<1e-4||(o.divideScalar(l),o.z<0&&o.negate(),i.push(new Pe().compose(r.add(a).multiplyScalar(.5),new En().setFromUnitVectors(Ib,o),new q(n,s,l))))}function ed(i,t,e,n,s,r){let o=new q((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new Pe().compose(new q(e,t(e,n)+s,n),new En().setFromUnitVectors(Pb,o),new q(r,.08,r)))}function xa({center:[i,t],yAt:e,big:n},s,r,a){for(let o=0;o<r;o++){let l=(o+.5)/r*Math.PI*2;ed(s,e,i+Math.cos(l)*a,t+Math.sin(l)*a,-.15,.9*n)}}function kb({wx:i,wz:t,struct:e,big:n,yAt:s},r,a){let o=e.count||22,l=8,c=i-.6;for(let u=0;u<o;u++){let p=-t+3+(t*2-6)*u/(o-1),h=(d,m)=>{let y=-c+c*2*d/l;return[y,s(y,p)+m,p]};for(let d=0;d<=l&&(gi(r,h(d,-.25),h(d,.9),.2,.2),d!==l);d++)gi(r,h(d,-.25),h(d+1,-.25),.34,.16),gi(r,h(d,.9),h(d+1,.9),.3,.16);if(u%3===1)for(let d=-2;d<=2;d++)ed(a,s,d/2*i*.74,p,-.32,.9*n)}}function Hb({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:a},o,l){let c=n.count||16,u=8,p=i-.5,h=.24,d=e.y0+h/2,m=e.y0+s;for(let y=0;y<c;y++){let v=-t+6+(t*2-12)*y/(c-1),g=(w,S)=>[-p+p*2*w/u,S,v];for(let w=0;w<=u&&(gi(o,g(w,d),g(w,m),.14,.14),w!==u);w++){gi(o,g(w,d),g(w+1,d),h,h),gi(o,g(w,m),g(w+1,m),h,h);let S=w%2===0;gi(o,g(w,S?d:m),g(w+1,S?m:d),.16,.16)}if(y%2===0)for(let w=0;w<6;w++)ed(l,a,i*(-.85+.34*w),v,-.04,1.1*r)}}function Gb({plan:i,struct:t,center:[e,n],yAt:s,big:r},a,o){let l=t.rings||5,c=t.segments||24,u=i.r-.4,p=.2,h=(d,m)=>{let y=m/c*Math.PI*2,v=u*d/l,g=e+Math.cos(y)*v,w=n+Math.sin(y)*v;return[g,s(g,w)-.35,w]};for(let d=1;d<=l;d++)for(let m=0;m<c;m++){if(gi(a,h(d,m),h(d,m+1),p,p),gi(a,h(d-1,m),h(d,m),p,p),d===1)continue;let y=(d+m)%2;gi(a,h(d-1,m+y),h(d,m+1-y),p*.8,p*.8)}xa({center:[e,n],yAt:s,big:r},o,8,u*1.5/l),xa({center:[e,n],yAt:s,big:r},o,24,u*(l-1.5)/l)}function Dm(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function Vb({plan:i,struct:t,center:[e,n],yAt:s,big:r},a,o){let{n:l,pitch:c}=Dm(i,t),u=i.r-.4,p=t.thick,h=Math.SQRT1_2;for(let d=0;d<l;d++){let m=(d-(l-1)/2)*c,y=Math.sqrt(u*u-m*m),v=[-y];for(let g=0;g<l;g++){let w=(g-(l-1)/2)*c;Math.abs(w)<y-.5&&v.push(w)}v.push(y);for(let g of[1,-1]){let w=S=>{let M=e+(g>0?m-S:S-m)*h,T=n+(m+S)*h;return[M,s(M,T)+va-p/2,T]};for(let S=1;S<v.length;S++)gi(a,w(v[S-1]),w(v[S]),p,p)}}xa({center:[e,n],yAt:(d,m)=>s(d,m)-p,big:r},o,36,i.r*.94)}var Wb=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],Nm=.21,qo=48;function Xb({plan:i,center:[t,e],yAt:n},s,r,a){let o=h=>n(t+h,e),l=(h,d,m,y,v,g)=>{let w=s.length/3;for(let S=0;S<qo;S++){let M=S/qo*Math.PI*2,T=Math.cos(M),f=Math.sin(M);s.push(t+T*h,d,e+f*h,t+T*m,y,e+f*m),r.push(v,v,v,g,g,g)}for(let S=0;S<qo;S++){let M=w+S*2,T=M+1,f=(S+1)%qo,x=w+f*2,_=x+1;a.push(M,T,_,M,_,x)}};for(let[h,d]of Wb){let m=h*i.r,y=d*i.r,v=o(y)-.45,g=v+(o(m)-o(y))*.45;l(m,g,y,v,2.9*.82,2.9),l(m,o(m)+va,m,g,2.9*.3,2.9*.55),l(y,v,y,o(y)+va,2.9*.6,2.9*.35)}let u=Nm*i.r,p=o(u)-.45;l(.02,p+1.1,u*.5,p+.8,2.9*.75,2.9*.85),l(u*.5,p+.8,u,p,2.9*.85,2.9),l(u,p,u,o(u)+va,2.9*.6,2.9*.35)}function Yb({plan:i,center:[t,e],yAt:n,big:s},r,a){let o=qo,l=(u,p,h)=>{let d=p/o*Math.PI*2,m=t+Math.cos(d)*u*i.r,y=e+Math.sin(d)*u*i.r;return[m,n(m,y)+h,y]};for(let[u,p]of[[Nm,.24],[.36,.405],[.525,.565]])for(let h=0;h<o;h++)gi(r,l(h%2?u:p,h,-.3),l(h%2?p:u,h+1,-.3),.22,.22);let c=[.7,.845,.99];for(let u=1;u<c.length;u++)for(let p=0;p<o;p++){let h=(u+p)%2;gi(r,l(c[u],p,-.45),l(c[u],p+1,-.45),.4,.4),gi(r,l(c[u-1],p+h,-.45),l(c[u],p+1-h,-.45),.36,.36)}xa({center:[t,e],yAt:(u,p)=>n(u,p)-.6,big:s},a,36,i.r*.712)}var Um=.45,qb=.3,Kb=6,Zb=new Zt("#15171c"),$b=new Zt("#101824"),Jb=new Zt("#263850");function jb(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,a]=s.c||e;for(let o of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/Kb)):1,c=s.w/s.r;for(let u=0;u<l;u++){let p=o*(s.a*Math.PI/180)+(s.curve?((u+.5)/l-.5)*c:0),h=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:h,h:s.h,pad:s.pad??qb,single:l===1,yaw:p+Math.PI,x:r+Math.sin(p)*s.r,y:s.y0+s.h/2,z:a+Math.cos(p)*s.r})}}}return n}function Qb(i){return new Pe().compose(new q(i.x,i.y,i.z),new En().setFromEuler(new Ni(0,i.yaw,0)),new q(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,Um))}function Fm({venue:i,ceilingGroup:t}){let e=jb(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],a=(h,d,m)=>{h.applyMatrix4(d);let y=h.attributes.position,v=n.length/3;for(let g=0;g<y.count;g++){let w=m(y.getY(g));n.push(y.getX(g),y.getY(g),y.getZ(g)),s.push(w.r,w.g,w.b)}for(let g of h.index.array)r.push(v+g)},o=new q,l=new Zt;for(let h of e){a(new Oe(1,1,1),Qb(h),()=>Zb),o.set(Math.sin(h.yaw),0,Math.cos(h.yaw)).multiplyScalar(Um/2+.03);let d=new Pe().makeRotationY(h.yaw).setPosition(h.x+o.x,h.y,h.z+o.z);a(new Ue(h.w,h.h),d,m=>l.lerpColors($b,Jb,(m-h.y)/h.h+.5))}let c=new hn;c.setAttribute("position",new ke(n,3)),c.setAttribute("color",new ke(s,3)),c.setIndex(r);let u=new rn({vertexColors:!0}),p=new Qt(c,u);return p.raycast=()=>{},p.layers.set(4),t.add(p),{boardsMat:u}}function tS(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function Om(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,a=new Map;for(let o of t){if(o.kind==="floor")continue;let l=r.get(o.block);l?(l[0]+=o.x,l[1]+=o.z,l[2]++):r.set(o.block,[o.x,o.z,1])}for(let[o,[l,c,u]]of r){let p=Math.abs(Math.atan2(l/u-n,c/u-s))*180/Math.PI;a.set(o,e.rules.find(h=>(!h.prefix||o.startsWith(h.prefix))&&(!h.a||p>=h.a[0]&&p<=h.a[1])))}return o=>{if(o.kind==="floor")return null;let l=a.get(o.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,u]=l.patch||[1,1];return l.colors[Math.floor(tS(`${o.block}|${Math.floor(o.row/c)}|${Math.floor(o.num/u)}`)*l.colors.length)]}}var km=1.51;function Ko(i,t=18,e=!0,n=!1){let s=[],r=[],a=i.length;for(let c=0;c<a;c++){let[u,p,h,d=0,m=0,y=0]=i[c];for(let v=0;v<=t;v++){let g=v/t*Math.PI*2,w=y?1+y*Math.sin(g*5+.6):1;s.push(d+Math.cos(g)*p*w,u,m+Math.sin(g)*h*w)}}let o=t+1;for(let c=0;c<a-1;c++)for(let u=0;u<t;u++){let p=c*o+u,h=p+1,d=p+o,m=d+1;r.push(p,d,h,h,d,m)}if(e){let c=i[a-1],u=s.length/3;s.push(c[3]||0,c[0],c[4]||0);let p=(a-1)*o;for(let h=0;h<t;h++)r.push(u,p+h+1,p+h)}if(n){let c=i[0],u=s.length/3;s.push(c[3]||0,c[0],c[4]||0);for(let p=0;p<t;p++)r.push(u,p,p+1)}let l=new hn;return l.setAttribute("position",new ke(s,3)),l.setIndex(r),l.computeVertexNormals(),l}function eS(i,t){return new Te({uniforms:{...i,uRimCol:t,uRimStr:{value:.42}},vertexShader:`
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
      }`})}function Bm(i,t){let e=new $e,n=new Qt(Ko([[.075,.068,.074,0,.008,.03],[.18,.056,.062,0,.004,.02],[.34,.052,.058,0,0],[.52,.064,.068,0,0],[.64,.074,.078,0,0]],14,!1,!0),i);e.add(n);let s=new Qt(new je(.038,.044,.09,12),i);s.position.set(0,.085,.005),e.add(s);let r=new Qt(new Oe(.076,.048,.145),i);r.position.set(0,.036,.055),r.rotation.x=.12,e.add(r);let a=new Qt(new Ai(.038,10,8),i);a.scale.set(1,.62,1.35),a.position.set(0,.024,.118),e.add(a);let o=new Qt(new Oe(.056,.052,.048),i);o.position.set(0,.026,-.026),e.add(o);let l=new Qt(new Oe(.078,.022,.115),i);return l.position.set(0,.011,.068),e.add(l),e.rotation.y=t*.16,e}function zm(i,t=!1){let e=new $e,n=new Qt(new Ai(.056,12,10),i);n.scale.set(1,1.05,.96),e.add(n);let s=new Qt(Ko([[-.27,.042,.044],[-.14,.049,.05],[-.02,.055,.055],[.015,.046,.046]],12,!0,!0),i);e.add(s);let r=new $e;r.position.set(0,-.265,0),e.add(r);let a=new Qt(new Ai(.042,10,8),i);r.add(a);let o=new Qt(Ko([[-.235,.044,.044],[-.18,.036,.038],[-.06,.04,.041],[.01,.039,.04]],12,!0,!0),i);r.add(o);let l=new $e;l.position.set(0,-.25,.01),r.add(l);let c=new Qt(new Ai(.031,10,8),i);if(c.scale.set(.75,1.35,.62),c.position.set(0,-.028,0),l.add(c),t){let u=new $e;u.position.set(0,-.02,.01),u.rotation.set(-.72,0,-.45);let p=new Qt(new je(.013,.011,.165,10),i);p.position.y=-.015;let h=new Qt(new Ai(.027,12,10),i);h.position.y=-.112,u.add(p,h),l.add(u)}else for(let u=-1;u<=1;u++){let p=new Qt(new je(.006,.008,.065,6),i);p.position.set(u*.014,-.072,u===0?.006:0),p.rotation.z=u*.16,l.add(p)}return{shoulder:e,elbow:r,hand:l}}function Hm({U:i,rimColU:t,reduce:e=!1}){let n=eS(i,t),s=new $e,r=new $e;s.add(r);let a=Bm(n,-1);a.position.set(-.095,0,.04);let o=Bm(n,1);o.position.set(.105,0,-.035),r.add(a,o);let l=new $e;l.position.set(0,.92,0),r.add(l);let c=new Qt(Ko([[-.48,.255,.155,0,-.012,.045],[-.3,.215,.135,0,-.008,.03],[-.12,.172,.112,0,-.004,.015],[.06,.128,.092,0,0,0],[.22,.148,.102,0,.005,0],[.37,.186,.092,0,0,0],[.405,.145,.075,0,0,0],[.43,.068,.062,0,0,0]],22,!0,!1),n);l.add(c);let u=new $e;u.position.set(0,.41,.005),l.add(u);let p=new Qt(new je(.043,.05,.11,12),n);p.position.set(0,.045,0),u.add(p);let h=new Qt(new Ai(.098,20,16),n);h.scale.set(.92,1.08,1.02),h.position.set(0,.182,.002),u.add(h);let d=new Qt(new Ai(.064,14,10),n);d.scale.set(.84,1.04,.96),d.position.set(0,.116,.022),u.add(d);let m=new $e;m.position.set(0,.19,-.015),u.add(m);let y=new Qt(Ko([[-.41,.132,.036,0,-.068,.06],[-.26,.12,.048,0,-.052,.04],[-.12,.106,.066,0,-.028,.02],[-.02,.092,.086,0,-.004,0],[.055,.07,.076,0,.006,0],[.09,.025,.03,0,.01,0]],20,!0,!1),n);m.add(y);let v=zm(n,!1);v.shoulder.position.set(-.166,.348,0),l.add(v.shoulder);let g=zm(n,!0);g.shoulder.position.set(.166,.348,0),l.add(g.shoulder);let w=.25,S=0;function M(T,f,x){let _=x&&!e,L=_&&f&&f.hit||0,C=_&&f&&f.raise||0,D=_&&f&&f.jump||0,H=_&&f&&f.swing||0,B=_&&f&&f.cue||"",R=!!(_&&f&&f.playing&&B!=="listen"),z=_&&f&&f.playing&&(C>.62||f.climax||B==="sing"||B==="call"||B==="jump")?1:0,V=_?Math.min(1,.25+C*.45+L*.35+(f&&f.climax?.3:0)):.12;w+=(V-w)*.08,S+=(z-S)*.06;let K=_?Math.sin(H*Math.PI*.5)*(.045+C*.04):0,vt=_?Math.max(0,L*.026+D*Math.abs(Math.sin(H*Math.PI))*.14):0;r.position.set(K,vt,0),r.rotation.y=_?Math.sin(T*.45)*.16-.12:-.14,l.rotation.x=_?.04+w*.07+L*.03:.03,l.rotation.z=_?Math.sin(H*Math.PI*.5)*.045:0,u.rotation.x=_?-.05-S*.12+L*.06:-.03,u.rotation.y=_?Math.sin(T*.72)*.12:.08,m.rotation.x=_?.06+w*.12+L*.07:.04,m.rotation.z=_?-Math.sin(H*Math.PI*.5)*(.06+w*.07):0;let et=x?R?1:.9:.94;g.shoulder.rotation.set(-1.08*et-L*.04,-.12,.32+(1-et)*.06),g.elbow.rotation.set(-2.08*et-L*.04,0,-.42*et);let U=S,P=_?Math.sin(H*Math.PI*.5+.8)*.1:0;v.shoulder.rotation.set(-.08*(1-U)+(-.55+P)*U,0,-.42*(1-U)+(-2.12-L*.12)*U),v.elbow.rotation.set(-.32*(1-U)+-.18*U,0,.86*(1-U)+-.12*U)}return M(0,null,!1),{group:s,material:n,update:M,reset(){M(0,null,!1)}}}var nS={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},Gm=new Zt("#f59e0b"),$s=60,Fu=28,iS=new q(46,52,78),sS=new q(0,4,-6),Ou=()=>{},Zo=new dn;function Fn(i,t,e,n=1,s=1,r=1,a=0,o=0){return Zo.position.set(i,t,e),Zo.rotation.set(o,a,0),Zo.scale.set(n,s,r),Zo.updateMatrix(),Zo.matrix.clone()}function Js(i,t,e,n){if(!n.length)return;let s=new pn(t,e,n.length);n.forEach((r,a)=>s.setMatrixAt(a,r)),s.raycast=Ou,i.add(s)}function UA(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:a,area:o,screenText:l=null,reduce:c=!1,mobile:u=!1,arrive:p=!0,canvas:h=null,context:d=null,initialSeat:m=null,initialEye:y=1.55,initialStand:v=!0,initialCompare:g=null,onPick:w,onZoom:S,onContextLost:M=null,onContextRestored:T=null}={}){let f=e.venues&&e.venues[t.id]||{},x=new Set(f.behind||[]),_=o?o.z0:-t.floor.d/2,L=_>-t.floor.d/2+.5,C=A=>_+A,D=((e.venues||{})[t.id]||{}).partition,H=D!=null?C(D):null,B=o?o.z1:t.floor.d/2,R=B-_,z=H!=null||L,V=Math.max(1,t.shell.walls.x/57),K=!z||V>1,vt=K?iS.clone().multiplyScalar(V>1?V*1.1:1):new q(t.shell.walls.x*.9,R*.42,B-R*.05),et=K?sS.clone().multiplyScalar(V):new q(0,0,_+R*.45),U=a||e.screens||[],P=(A,O=0)=>new q(A[0],A[1]+O,C(A[2])),yt={antialias:!u,alpha:!0,powerPreference:"high-performance"};h&&d&&(yt.canvas=h,yt.context=d);let bt=new Mu(yt);bt.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let $=Math.min(devicePixelRatio||1,u?1.5:2),lt=$;bt.setPixelRatio(lt),bt.outputColorSpace=en,bt.toneMapping=To,bt.toneMappingExposure=1.12,bt.domElement.setAttribute("aria-hidden","true"),bt.domElement.tabIndex=-1,i.prepend(bt.domElement);let ft=new cr,Gt=t.shell.roof.open?"#090f1d":"#15161a";ft.background=new Zt(Gt),ft.fog=new ja(Gt,90*V,220*V);let Y=new Hn(50,1,m?.2:1.5,500*V);Y.position.copy(vt),Y.lookAt(et);let Vt=new vo("#fff3e2","#a89f92",1.6);ft.add(Vt);let se=new ia("#fff6ea",1.4);se.position.set(-30,60,40),ft.add(se);let zt=new ia("#7cc8ff",1.2);zt.position.set(0,20,-40),ft.add(zt);let le=t.floor,{mesh:Jt}=Tm({venue:t,seats:n,prod:e,zStage:C});ft.add(Jt);let Ot=t.shell.plan||{},[Wt,ce]=Ot.center||[0,0],fe=Math.max(t.shell.walls.x,(Ot.r||0)+Math.abs(Wt))+4,te=Math.max(t.shell.walls.z,(Ot.r||0)+Math.abs(ce))+4,re=new Qt(new Ue(fe*2,te*2),new yn({color:t.id==="taipei-dome"?"#1a1c22":"#34373e"}));re.rotation.x=-Math.PI/2,re.position.y=-.02,ft.add(re);let kt=t.shell.walls.x,de=t.shell.walls.z,Kt=t.shell.roof,Me=(A,O)=>da(t,A,O),J=new $e;ft.add(J);let _e=Lm({scene:ft,venue:t,roofY:Me,big:V,mobile:u,ceilingGroup:J,wallPanelTexture:mS}),{boardsMat:ye}=Fm({venue:t,ceilingGroup:J});{let A=new yn({color:"#121829"}),O=new yn({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),ht=t.shell.dropWalls;if(ht)for(let rt of ht.z){if(H!=null&&rt>=H-.5||L&&rt<=_+.5)continue;let At=Me(0,rt),Rt=new Qt(new Oe(kt*2,At-ht.y,.4),O);Rt.position.set(0,(At+ht.y)/2,rt),ft.add(Rt)}if(L){let rt=Kt.open||!!le.shape,At=rt?Math.min(e.stage.header?e.stage.header.y:28,Me(0,_)):Me(0,_),Rt=new Qt(new Ue(rt?Math.min(kt*2,e.stage.w):kt*2,At),new yn({color:"#05070c"}));Rt.position.set(0,At/2,_),ft.add(Rt)}if(H!=null){let rt=Me(0,H),At=new Qt(new Ue(kt*2,rt),A);At.rotation.y=Math.PI,At.position.set(0,rt/2,H),ft.add(At)}}let ne=new dn,Bt=t.id==="taipei-dome"&&t.frames?null:Lu(n);{let A=Bt?Bt.treads:xm(n),O=new Oe(1,1,1);{let rt=O.attributes.position,At=new Float32Array(rt.count*3);for(let Rt=0;Rt<rt.count;Rt++){let Ft=rt.getY(Rt)>0?rt.getZ(Rt)>0?1.15:.6:.25;At[Rt*3]=At[Rt*3+1]=At[Rt*3+2]=Ft}O.setAttribute("color",new ke(At,3))}let ht=new pn(O,new yn({color:"#6b6e76",vertexColors:!0}),A.length);A.forEach((rt,At)=>{ne.position.set(rt.x,rt.y,rt.z),ne.rotation.set(0,rt.yaw,0),ne.scale.set(rt.w,rt.h,rt.d),ne.updateMatrix(),ht.setMatrixAt(At,ne.matrix)}),ft.add(ht)}let{stripsMat:wt,exitMat:Xt}=wm({scene:ft,venue:t,prod:e,seats:n,zStage:C,big:V,ceilingGroup:J,bowl:Bt}),jt=hS(),N=new yn({color:"#ffffff",vertexColors:!0}),b=[],k=new Array(n.length),at=new Array(n.length),dt=new Map,It=at,Nt="level",xt=Om(t,n),Et=null;{let A=new Map,O=(rt,At)=>{let Rt=rt+(At?"|b":""),Ft=A.get(Rt);return Ft||(Ft=new Zt(nS[rt]||"#556"),At&&Ft.multiplyScalar(.45),A.set(Rt,Ft)),Ft},ht=Array.from({length:9},()=>[]);for(let rt=0;rt<n.length;rt++){let At=n[rt];ht[At.kind==="floor"?0:1+(Math.floor((Math.atan2(At.x,At.z)+Math.PI)/(Math.PI*2)*8)&7)].push(rt)}for(let rt of ht){let At=rt.length;if(!At)continue;let Rt=new pn(jt,N,At),Ft=Rt.instanceMatrix.array,ue=new Uint32Array(At);for(let Ae=0;Ae<At;Ae++){let ze=rt[Ae],De=n[ze],Ee=Ae*16,xn=Math.cos(De.yaw),Ke=Math.sin(De.yaw);Ft[Ee]=xn,Ft[Ee+1]=0,Ft[Ee+2]=-Ke,Ft[Ee+3]=0,Ft[Ee+4]=0,Ft[Ee+5]=1,Ft[Ee+6]=0,Ft[Ee+7]=0,Ft[Ee+8]=Ke,Ft[Ee+9]=0,Ft[Ee+10]=xn,Ft[Ee+11]=0,Ft[Ee+12]=De.x,Ft[Ee+13]=De.y,Ft[Ee+14]=De.z,Ft[Ee+15]=1;let nn=O(De.kind==="floor"?"1F":De.level,x.has(De.block));Rt.setColorAt(Ae,nn),ue[Ae]=ze,k[ze]={mesh:Rt,localIdx:Ae},dt.set(De,ze),at[ze]=nn}Rt.instanceMatrix.needsUpdate=!0,Rt.instanceColor&&(Rt.instanceColor.needsUpdate=!0),Rt.computeBoundingBox(),Rt.computeBoundingSphere(),Rt.frustumCulled=!0,Rt.layers.set(4),Rt.userData.globalIndices=ue,ft.add(Rt),b.push(Rt)}}let Lt=new $e;Lt.visible=!1,ft.add(Lt);let G=!1;function Ct(){if(G)return;G=!0;let A=new Map;for(let O=0;O<n.length;O++){let ht=n[O],rt=A.get(ht.block);rt||(rt={n:0,x:0,y:0,z:0,floor:ht.kind==="floor"},A.set(ht.block,rt)),rt.n++,rt.x+=ht.x,ht.y>rt.y&&(rt.y=ht.y),rt.z+=ht.z}A.size&&Lt.add(rS(A,t.names))}let W=e.stage,I=new $e;ft.add(I);let F=pS();F.repeat.set(Math.max(4,Math.round(W.w/4)),Math.max(2,Math.round(W.d/4)));let X=new In({color:"#1a2030",map:F,roughness:.16,metalness:.62}),pt=new Qt(new Oe(W.w,W.h,W.d),X);pt.position.set(0,W.h/2,C(W.setback+W.d/2)),I.add(pt);let Z=q0(),nt={uVidCol:{value:new Zt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},gt=new Te({uniforms:{...Z,...nt},...mi,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec2 vUv;
      uniform vec3 uStageCol, uC2, uVidCol; uniform float uTime, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uHouse, uBlackout, uHdr, uVidMix, uVidLuma;
      void main() {
        float x = (vUv.x - 0.5) * 2.0, z = vUv.y;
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
        float a = (screenRect * screenPow + center * 0.46 + wings * 0.32) * micro * (0.36 + uHit * 0.24 + uRaise * 0.18 + uWarmHeat * 0.28 + uFireK * 0.45 + uStrobeK * 0.35) * (1.0 - uHouse) * (1.0 - uBlackout * 0.92);
        float gain = mix(min(0.65, a), min(1.38, a * 1.18), uHdr);
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`}),Dt=new Qt(new Ue(W.w*.98,W.d*.96),gt);Dt.rotation.x=-Math.PI/2,Dt.position.set(0,W.h+.016,C(W.setback+W.d/2)),Dt.raycast=Ou,I.add(Dt);let j=new Ue(1,1),Q={value:new Zt("#5fd4ff")};function _t(A,O=1,ht=.65){let rt=new Te({uniforms:{...Z,uMap:{value:A},uRimCol:Q,uOp:{value:O},uRim:{value:ht},uStep:{value:[1/(A.image?A.image.width:160),1/(A.image?A.image.height:180)]}},transparent:!0,depthWrite:!1,side:Qe,vertexShader:`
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
        }`}),At=new Qt(j,rt);return At.raycast=Ou,At.frustumCulled=!1,At}let it={guitar:null,bass:null,list:[]};{let A=new In({color:"#10141f",roughness:.65,metalness:.25}),O=new Oe(.95,.36,.55),ht=C(W.setback+W.d-.7),rt=W.w>45?8:6,At=[];for(let ze=0;ze<rt;ze++)At.push(Fn(((ze+.5)/rt-.5)*(W.w*.72),W.h+.18,ht,1,1,1,0,.28));Js(I,O,A,At);let Rt=e.cage&&e.cage.baseH?e.cage:null,Ft=C(W.setback+Math.min(W.d-2,Rt?Rt.at[2]-W.setback+Rt.d/2+1.4:W.riser?(W.riser.z||0)+W.riser.d+2.2:W.d*.55)),ue=Rt?Math.max(Rt.w*.76,8.6):Math.min(W.w*.36,14),Ae=[["guitar",-ue],["drums",-ue*.34],["bass",ue*.34],["keys",ue]];for(let[ze,De]of Ae){let Ee=_t(gS(ze),.9,.55);Ee.scale.set(ze==="drums"?2.1:1.4,1.95,1),Ee.position.set(De,W.h+.98,Ft),I.add(Ee);let xn={role:ze,mesh:Ee,x:De,z:Ft,baseRim:.55};it.list.push(xn),(ze==="guitar"||ze==="bass")&&(it[ze]=xn)}}let Ut=Rm({scene:ft,venue:t,seats:n,behind:x,big:V,U:Z});Z.uFog.value=.011,Z.uCen.value=[0,7],Z.uReduce.value=c?1:0;let ut=J0(Z);ut.uniforms.uBarHalfW.value=W.w*.5;let ot=new Qt(new Oe(W.w,.14,.06),ut);ot.position.set(0,W.h-.08,C(W.setback+W.d)+.03),I.add(ot);let Pt={front:C(W.setback+W.d),top:W.h,truss:16,back:B,width:t.floor.w,cage:P(e.cage.at),drum:!!(e.cage.shape==="round"&&e.cage.baseH)},Mt=sm({renderer:bt,scene:ft,U:Z,reduce:c,mobile:u,seats:n,stage:Pt}),tt=W.riser;if(tt){let A=W.setback+(tt.z||0),O=new Qt(new Oe(tt.w,tt.h,tt.d),X);O.position.set(0,W.h+tt.h/2,C(A+tt.d/2)),I.add(O);let ht=new Qt(new Ue(tt.w,tt.h));Mt.add(ht,"riser",{w:tt.w,h:tt.h,x:0,y:W.h+tt.h/2}),ht.position.set(0,W.h+tt.h/2,C(A+tt.d)+.03),I.add(ht);for(let rt of tt.boxes||[]){let At=A+(rt.z==null?(tt.d-rt.d)/2:rt.z)+rt.d/2,Rt=W.h+tt.h,Ft=new Qt(new Oe(rt.w,rt.h,rt.d),X);Ft.position.set(rt.x,Rt+rt.h/2,C(At)),I.add(Ft);let ue=new Qt(new Ue(rt.w,rt.h));Mt.add(ue,"box",{w:rt.w,h:rt.h,x:rt.x,y:Rt+rt.h/2}),ue.position.set(rt.x,Rt+rt.h/2,C(At+rt.d/2)+.03),I.add(ue)}}for(let[A,O,ht,rt]of W.hang||[]){let At=new Qt(new Oe(ht,rt,1.2),new yn({color:"#07090f"}));At.position.set(A,O+rt/2,C(W.setback+1)),I.add(At)}let ct=e.cage,Ht=P(ct.at),qt=new $e;qt.position.copy(Ht),I.add(qt);let $t=new In({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),Yt=new na("#5fd4ff",16,95*V,1.35);Yt.position.set(Ht.x,Ht.y+3.2,Ht.z+5),ft.add(Yt);let ee=Math.min(34,Math.max(18,R*.42)),pe={uVidCol:{value:new Zt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},Se=new Te({uniforms:{...Z,...pe},transparent:!0,depthWrite:!1,blending:Sn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),we=new Qt(new Ue(W.w*1.45,ee),Se);we.rotation.x=-Math.PI/2,we.position.set(0,.025,C(W.setback+W.d)+ee/2-1),ft.add(we);{let A=2*(ct.w+ct.d),O=ct.bars,ht=new je(ct.bar,ct.bar,ct.h,6),rt=[];if(ct.shape==="round")for(let At=0;At<O;At++){let Rt=At/O*Math.PI*2;rt.push(Fn(Math.cos(Rt)*ct.w/2,ct.h/2,Math.sin(Rt)*ct.d/2))}else for(let At=0;At<O;At++){let Rt=At/O*A,Ft,ue;Rt<ct.w?(Ft=-ct.w/2+Rt,ue=-ct.d/2):(Rt-=ct.w)<ct.d?(Ft=ct.w/2,ue=-ct.d/2+Rt):(Rt-=ct.d)<ct.w?(Ft=ct.w/2-Rt,ue=ct.d/2):(Rt-=ct.w,Ft=-ct.w/2,ue=ct.d/2-Rt),rt.push(Fn(Ft,ct.h/2,ue))}if(Js(qt,ht,$t,rt),ct.shape==="round"){if(ct.baseH){let Ft=new Te({uniforms:{...Z},side:Qe,vertexShader:"varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
            }`}),ue=new Qt(new je(ct.w/2,ct.w/2,ct.baseH,48,1,!0),Ft);ue.position.y=-ct.baseH/2,qt.add(ue);let Ae=new Qt(new je(ct.w/2,ct.w/2,.08,48),X);Ae.position.y=-.04,qt.add(Ae)}if(ct.ledMesh){let Ft=new Te({uniforms:{...Z},transparent:!0,depthWrite:!1,side:Qe,vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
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
            }`}),ue=new Qt(new je(ct.w/2-.03,ct.w/2-.03,ct.h,48,1,!0),Ft);ue.position.y=ct.h/2,ue.renderOrder=2,qt.add(ue)}let At=Math.max(2,Math.round(ct.h/2.2)+1),Rt=ct.ledMesh?Array.from({length:At},(Ft,ue)=>ue===0?.04:ue===At-1?ct.h:ue/(At-1)*ct.h):[.04,ct.h];for(let Ft of Rt){let ue=new Qt(new je(ct.w/2,ct.w/2,Ft===ct.h||Ft<.1?.12:.04,40,1,!0),$t);ue.position.y=Ft,qt.add(ue)}}else{let At=[];for(let Rt of[.04,ct.h])for(let[Ft,ue,Ae,ze]of[[ct.w,.08,0,-ct.d/2],[ct.w,.08,0,ct.d/2],[.08,ct.d,-ct.w/2,0],[.08,ct.d,ct.w/2,0]])At.push(Fn(Ae,Rt,ze,Ft,.08,ue));Js(qt,new Oe(1,1,1),$t,At)}if(ct.roof==="flat"){let At=new Qt(ct.shape==="round"?new je(ct.w/2,ct.w/2,.04,32).toNonIndexed():new Ue(ct.w,ct.d),new rn({color:"#101522",transparent:!0,opacity:.6,side:Qe}));ct.shape!=="round"&&(At.rotation.x=-Math.PI/2),At.position.y=ct.h,qt.add(At)}var tn=uS(),on=cS(),Xe=new Fi(new wi({map:tn,color:"#5fd4ff",transparent:!0,opacity:.55,blending:Sn,depthWrite:!1,toneMapped:!1}));Xe.scale.set(2.3,2.5,1),Xe.position.set(0,.95,-.18),qt.add(Xe);var Cn=Hm({U:Z,rimColU:Q,reduce:c}),Zn=Cn.group;Zn.position.set(0,0,0),qt.add(Zn);var E=new Te({uniforms:{...Z,uCol:{value:new Zt("#7cc8ff")},uI:{value:.22}},...mi,vertexShader:`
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
        ${Oo}
        void main() {
          vec3 V = normalize(vV);
          float c = dot(normalize(vAxis), V), ndv = max(dot(normalize(vN), V), 1e-4);
          float profile = pow(ndv, 1.5) * 0.6 + pow(ndv, 4.4) * 0.9;
          float fall = (1.0 - smoothstep(0.74, 1.0, vT)) * smoothstep(0.0, 0.06, vT) / (1.0 + vT * vT * 2.2);
          float a = uI * 1.35 * profile * fall * hazePhase(c) * axialFade(c);
          float gain = mix(min(0.8, a), min(1.85, a * 1.15), uHdr);
          gl_FragColor = vec4(beamColor(uCol, ndv, uHdr) * gain, min(1.0, gain));
          #include <colorspace_fragment>
        }`}),st=new Qt(new ro(ct.w*.75,12,24,1,!0),E);st.position.set(0,6,0),qt.add(st)}let mt=null,St=[],Tt=fS(),ae=new Zt("#1d222c"),ge=new Zt("#8892a6"),oe=new Zt("#6e788e"),he=new dr({matcap:Tt,color:ae}),be=new dr({matcap:Tt,color:ge}),Ie=new rn({color:"#28324a"}),Ye=tn,xe=[],Fe=[],Tn=[];for(let A of U){let O=P(A.at),ht=(A.yaw||0)*Math.PI/180,rt=Math.sin(ht),At=Math.cos(ht);if(xe.push(Fn(O.x-rt*.24,O.y,O.z-At*.24,A.w+.28,A.h+.28,.36,ht)),A.w>=4.5){let De=Math.min(9,Math.max(2,Math.round(A.w/2.6)));for(let Ee=0;Ee<De;Ee++){let xn=((Ee+.5)/De-.5)*(A.w*.92),Ke=O.x+At*xn-rt*.48,nn=O.z-rt*xn-At*.48;xe.push(Fn(Ke,O.y,nn,.14,A.h+.16,.24,ht))}for(let Ee of[-A.h*.32,A.h*.32])xe.push(Fn(O.x-rt*.52,O.y+Ee,O.z-At*.52,A.w*.96,.16,.18,ht))}for(let De of[-1,1])for(let Ee of[-1,1]){let xn=O.x+At*(De*(A.w/2+.12))-rt*.18,Ke=O.z-rt*(De*(A.w/2+.12))-At*.18;Fe.push(Fn(xn,O.y+Ee*(A.h/2+.12),Ke,.28,.28,.44,ht))}let Rt=A.feed==="penlight",Ft=Rt?oS(Z,aS(A.w/A.h,l),A.w/A.h,c):void 0,ue=new Qt(new Ue(A.w,A.h),Ft);Rt||Mt.add(ue,A.role||(A.feed==="cam"?"side":A.w/A.h<.3?"strip":"wall"),{w:A.w,h:A.h,x:O.x,y:O.y}),ue.position.copy(O),ue.rotation.y=ht,ft.add(ue),Rt&&!mt&&(mt={sc:A,mesh:ue,pos:O,art:ue.material});let Ae=O.y+A.h/2+.34;Fe.push(Fn(O.x-rt*.22,Ae,O.z-At*.22,A.w+.48,.24,.46,ht)),Fe.push(Fn(O.x-rt*.22,Ae+.24,O.z-At*.22,A.w+.32,.14,.34,ht));let ze=Math.max(.55,A.w*.34);for(let De of[-1,1]){let Ee=O.x+At*(De*ze)-rt*.24,xn=O.z-rt*(De*ze)-At*.24;if(Kt.open){let Ke=O.y+A.h/2;if(Ke>.4){let nn=O.x+At*(De*ze)-rt*.58,Be=O.z-rt*(De*ze)-At*.58;Fe.push(Fn(nn,Ke/2,Be,.38,Ke,.38,ht))}}else{xe.push(Fn(Ee,Ae+.54,xn,.46,.52,.42,ht));let nn=Me(Ee,xn)-(Ae+.78);nn>.4&&Tn.push(Fn(Ee,Ae+.78+nn/2,xn,1,nn,1))}}if(A.w>=3&&A.h>=2.5){let De=new rn({map:Ye,color:"#3898e8",transparent:!0,opacity:.06,blending:Sn,depthWrite:!1,side:Qe,toneMapped:!1}),Ee=new Qt(new Ue(A.w*1.48,A.h*1.42),De);Ee.position.set(O.x-rt*.52,O.y,O.z-At*.52),Ee.rotation.y=ht,Ee.layers.set(2),ft.add(Ee),St.push({mat:De,isMain:A.feed==="penlight"})}}Js(ft,new Oe(1,1,1),he,xe);let un=(A,O,ht,rt,At)=>n.some(Rt=>Rt.kind!=="floor"&&Rt.y<At&&Rt.x>A-.4&&Rt.x<O+.4&&Rt.z>ht-.4&&Rt.z<rt+.4),Le=C(W.setback+W.d),Yn=[2.5,5.5,8.5],ve=Le-1.2,On=[-1,1].map(A=>{let O=A*(W.w/2+1.2);return un(O-.5,O+.5,ve-.5,ve+.5,W.h+10)?A*(W.w/2-.8):O});for(let A of On){let O=Math.abs(A)>W.w/2?0:W.h,ht=W.h+9.1;for(let rt of[-.28,.28])Fe.push(Fn(A,(O+ht)/2,ve+rt,.07,ht-O,.07));for(let rt=O+.6;rt<ht;rt+=1.1)Fe.push(Fn(A,rt,ve,.05,.05,.56))}Js(ft,new Oe(1,1,1),be,Fe),Js(ft,new je(.04,.04,1,5),Ie,Tn);let He=new $e;He.visible=!1,ft.add(He);let ki=W.w+4,Bn=dS(ki),As=new dr({matcap:Tt,color:oe,alphaMap:Bn,alphaTest:.45,side:Qe}),Dn=Math.max(16,...U.filter(A=>Math.abs(A.at[0])-A.w/2<W.w/2+2).map(A=>A.at[1]+A.h/2+1));Pt.truss=Dn;let ji=new Qt(new Oe(ki,.65,.65),As);ji.position.set(0,Dn+.3,C(W.setback+3)),I.add(ji);let qe=new Qt(new Oe(ki,.52,.52),As);qe.position.set(0,Dn+.35,Le-.3),I.add(qe);let _n=W.w>=50?5:3,ci=Dn+.45,gn=Le+2.2,bn=Math.min(8.5,W.w*.16),vi=[],Es=[],nd=[];for(let A=0;A<_n;A++){let O=_n>1?A/(_n-1)*2-1:0,ht=O*(W.w*.38),rt=Math.min(Kt.open?ci+1.2:Me(ht,gn)-1.2,ci+Math.abs(O)*.35),At=gn+(1-Math.abs(O))*1.1,Rt=-O*.22;vi.push({x:ht,y:rt,z:At,yaw:Rt,w:bn}),Es.push(Fn(ht,rt+.24,At,bn,.34,.42,Rt));let Ft=new Qt(new Oe(bn*.94,.1,.06),ut);if(Ft.position.set(ht,rt+.04,At+.22),Ft.rotation.y=Rt,Ft.raycast=Ou,I.add(Ft),Kt.open){let ue=Math.max(1.2,At-(Le-.3));Es.push(Fn(ht,rt+.35,(At+Le-.3)/2,.22,.24,ue))}else for(let ue of[-1,1]){let Ae=ht+Math.cos(Rt)*ue*(bn*.36),ze=At-Math.sin(Rt)*ue*(bn*.36),De=Me(Ae,ze)-(rt+.4);De>.5&&nd.push(Fn(Ae,rt+.4+De/2,ze,1,De,1))}}if(Kt.open){let A=Dn+.35;for(let O of[-1,1])Es.push(Fn(O*(W.w/2+.4),A/2,Le-.3,.38,A,.38)),Es.push(Fn(O*(W.w/2+.4),Dn+.35,(C(W.setback+3)+Le-.3)/2,.32,.34,Math.abs(Le-.3-C(W.setback+3))))}if(Js(I,new Oe(1,1,1),be,Es),Js(I,new je(.035,.035,1,5),Ie,nd),W.header){let A=C(W.setback+(W.header.z||1.8)),O=W.header.y||Dn-.2,ht=new Qt(new Oe(W.header.w,.36,.42),be);ht.position.set(0,O+.22,A),I.add(ht);let rt=new Qt(new Oe(W.header.w,.16,.08),ut);rt.position.set(0,O,A+.24),I.add(rt)}let Wm=u?10:14,Bu=new Qt(new Ue(1,1),j0(Z,Wm,[W.w-2,W.h*.8]));Bu.scale.set(W.w-2,W.h*.8,1),Bu.position.set(0,W.h/2,Le+.04),He.add(Bu);let $o=mt?mt.sc.w:20,zu=mt?mt.pos.y+mt.sc.h/2:12.6,Xm=mt?mt.pos.z:C(1);mt&&(Z.uCen.value=[mt.pos.x,mt.pos.y]);let Ym=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]];for(let A of W.panels===!1?[]:[-1,1]){let O=$o/2+.8;for(let[ht,rt,At]of Ym){let Rt=A*(O+ht/2),Ft=Xm-.4-At;if(un(Rt-ht/2,Rt+ht/2,Ft-.2,Ft+.2,zu+rt))break;let ue=Kt.open?zu+rt:Math.min(zu+rt,Me(Rt,Ft)-1),Ae=new Qt(new Ue(1,1));Mt.add(Ae,"panel",{w:ht,h:ue-W.h,x:Rt,y:(W.h+ue)/2,group:"panels"}),Ae.scale.set(ht,ue-W.h,1),Ae.position.set(Rt,(W.h+ue)/2,Ft),He.add(Ae),O+=ht+.4}}Mt.finalize();let ya=new na("#5fd4ff",0,145*V,1.4);ya.position.set(0,Math.min(20,Dn+2),Le+Math.min(18,R*.2)),ft.add(ya);let qm=[[-(W.w/2-1.5),1],[W.w/2-1.5,1],[-(W.w/2-6),1],[W.w/2-6,1],[-($o/2+1),0],[$o/2+1,0]],ku=rm(Z,qm.map(([A,O])=>({x:A,y:W.h+(!O&&tt&&Math.abs(A)<tt.w/2+.5?tt.h:0),z:O?Le-1:C(W.setback+1),sx:O?2.2:1.8,sy:O?10:8})));ku.visible=!1,He.add(ku);let Hu=u?_n*2:_n*3,Cs=cm(He,Z,u?{truss:8,pod:Hu,mh:8,up:8,back:6,boom:4,follow:2}:{truss:14,pod:Hu,mh:14,up:14,back:10,boom:6,follow:2},{scale:1.65,tier:u?1:2,reduce:c}),Km=ct.at[2]-ct.d/2,Zm=Math.min(1/0,...(tt&&tt.boxes||[]).map(A=>Math.abs(A.x)-A.w/2-.2)),$m=C(Math.min(W.setback+1.2,Km-.35)),xS=Math.min(ct.w/2+2.2,Zm,tt?tt.w/2-.4:1/0),Gu=[];if(tt){let A=W.setback+(tt.z||0);Gu.push({x0:-tt.w/2,x1:tt.w/2,z0:C(A),z1:C(A+tt.d),y:W.h+tt.h})}Gu.push({x0:-W.w/2,x1:W.w/2,z0:C(W.setback),z1:Le,y:W.h});let Jm=new q(Ht.x,Ht.y+ct.h+1.2,Ht.z),Jo=Math.max(1,Math.round(Hu/_n));Cs.beams.forEach(A=>{let{kind:O,i:ht,n:rt}=A.userData,At=(ht-(rt-1)/2)/Math.max(1,(rt-1)/2);if(O==="truss")A.position.set(At*(W.w/2),Dn,Le-.3);else if(O==="pod"){let Rt=Math.min(_n-1,Math.floor(ht/Jo)),Ft=Jo>1?ht%Jo/(Jo-1)*2-1:0,ue=vi[Rt];A.position.set(ue.x+Math.cos(ue.yaw)*Ft*(ue.w*.38),ue.y,ue.z-Math.sin(ue.yaw)*Ft*(ue.w*.38))}else if(O==="mh")A.position.set(At*(W.w/2-1.4),W.h+.14,Le+.08);else if(O==="up")A.position.set(At*(W.w/2-.8),.16,Le+.55);else if(O==="back"){let Rt=Math.max(1,rt/2),Ft=ht>=Rt,ue=Rt>1?ht%Rt/(Rt-1):.5,Ae=Math.min(W.w*.42,Math.max($o*.46,ct.w*.7)),ze=W.w/2-.6,De=(Ft?1:-1)*(Ae+ue*Math.max(1.5,ze-Ae));A.position.set(De,.16,Le+.95)}else if(O==="boom")A.position.set(On[ht%2],W.h+Yn[Math.floor(ht/2)],ve);else{let Rt=Math.min(B-6,de-4),Ft=(ht?1:-1)*Math.min(30,kt-8);A.position.set(Ft,Math.min(20,Me(Ft,Rt)-2),Rt)}}),Cs.placeLenses();let id=Ot.shape==="circle"&&Ot.r?{x:kt,z:de,r:Ot.r-2,cx:Wt,cz:ce}:{x:kt,z:de},yr=hm({scene:ft,stage:I,U:Z,st:W,mainScreen:mt,cagePos:Ht,front:Le,trussY:Dn,zBack:B,venue:t,seats:n,fxCfg:f.fx,roofY:Kt.open?null:Me,roofBounds:id,mobile:u,reduce:c,silhouetteTex:on,glowTex:tn}),Ri=dm({scene:ft,camera:Y,U:Z,st:W,front:Le,trussY:Dn,zBack:B,venue:t,towers:[...On.flatMap(A=>[4,7].map(O=>[A,W.h+O,ve+.3])),...vi.map(A=>[A.x,A.y-.05,A.z+.25])],backHaze:{x:Ht.x,y:Ht.y,z:$m+.12,w:Math.max(7,ct.w*1.45),h:Math.max(5.5,ct.h*1.15)},mobile:u,reduce:c,glowTex:tn}),js=$0(bt,{mobile:u}),ui=Vm.default.createLighting({reduce:c}),jm=new Zt("#ffb45e"),jo=new Zt,Qm=Math.min(W.w*.3,ct.w/2+7),tg=C(W.setback+Math.min(W.d-2,ct.at[2]-W.setback+ct.d/2+1.4)),Qo=-99,_r=99,Vu=0,vn=1,sd=1,hi=!1,Wu=null,Xu=-1,Yu=u?1:2,os=0,zn=Yu,Qs=null,_a=!1;function rd(A){let O=K0(Z,A&&A.length?A:["#02b4f5","#f8fafc"]);ut.uniforms.uMono.value=new Set(O.map(ht=>ht.toLowerCase())).size<2?1:0,Cs.setColors(O)}rd(["#02b4f5","#f8fafc"]);function eg(A){let O=c?0:A*2,ht=O-Math.floor(O);return{t:A,swing:O,amp:.42,hit:c?0:Math.exp(-ht*3.2),raise:.35,colIdx:Math.floor(O/2),bright:1,clap:0,clapPulse:0,jump:0}}let ng=new Zt("#fff3e2"),ig=new Zt("#7f93d8"),sg=new Zt("#a89f92"),rg=new Zt("#1d202b"),ag=new Zt(Kt.open?"#090f1d":"#15161a"),og=new Zt("#020308"),lg=new Zt("#c8b078"),cg=new Zt("#f5c86b"),ug=new Zt("#247a58"),hg=new Zt("#34e09e"),fg=new Zt("#ff6b2b"),ad=new Zt("#101c32"),fi=new Zt,od=new Zt,dg=new Zt,We={active:!1,c1:new Zt("#02b4f5"),c2:new Zt("#5fd4ff"),hex1:null,hex2:null,luma:.6,vivid:!1},tl={},el={};function pg(A,O,ht){if(!A){We.active=!1,We.vivid=!1,We.hex1=We.hex2=null,pe.uVidMix.value=0,nt.uVidMix.value=0;return}We.active=!0,We.c1.setRGB(A[0],A[1],A[2]),O?We.c2.setRGB(O[0],O[1],O[2]):We.c2.copy(We.c1),We.luma=wn.clamp(ht??.6,0,1),We.c1.getHSL(tl),We.c2.getHSL(el);let rt=el.l>tl.l?We.c2:We.c1,At=el.l>tl.l?el:tl;We.vivid=At.s>.52&&At.l>.24&&We.luma>.24,We.hex1="#"+rt.getHexString(),We.hex2="#"+(rt===We.c2?We.c1:We.c2).getHexString(),pe.uVidCol.value.copy(rt),pe.uVidMix.value=1,pe.uVidLuma.value=We.luma,nt.uVidCol.value.copy(rt),nt.uVidMix.value=1,nt.uVidLuma.value=We.luma}function mg(A,O){vn+=(sd-vn)*Math.min(1,O*(c?60:2.5)),Vt.intensity=.18+2.1*vn,Vt.color.copy(ig).lerp(ng,vn),Vt.groundColor.copy(rg).lerp(sg,vn),_e&&_e.lightsMat&&(_e.lightsMat.opacity=.05+.87*vn),ye&&ye.color.setScalar(.1+.9*vn),wt&&(wt.color.copy(cg).lerp(lg,vn),wt.opacity=.72-.47*vn),Xt&&Xt.color.copy(hg).lerp(ug,vn),Z.uHouse.value=vn,se.intensity=1.4*vn,ft.background.copy(og).lerp(ag,vn),ft.fog.color.copy(ft.background);let ht=.32+.68*vn;if(he.color.copy(ae).multiplyScalar(ht),be.color.copy(ge).multiplyScalar(ht),As.color.copy(oe).multiplyScalar(ht),mt){let Be=Xu<0?1:Math.min(1,(A-Xu)/900),Pn=hi&&!c&&Be<1?Be<.35?Math.floor(Be*26)%2?.85:.12:.35+.65*(Be-.35)/.65:.22+.78*(1-vn),ni=hi&&Be>=1?Math.max(Pn,1-vn*.78):Pn;mt.art.uniforms&&mt.art.uniforms.uLvl?mt.art.uniforms.uLvl.value=ni:mt.art.color&&mt.art.color.setScalar(ni),Mt.setLevel(ni)}if(Is>=0&&ju(O),$u.visible=!(Rn==="over"&&Nt!=="level"&&!hi),He.visible=wa.visible=hi||vn<.98,!He.visible){zt.color.set("#7cc8ff"),zt.intensity=.45,Yt.color.set("#5fd4ff"),Yt.intensity=14,ya.intensity=0,Q.value.set("#5fd4ff"),$t.emissive.copy(ad),$t.emissiveIntensity=.24,E.uniforms.uCol.value.set("#7cc8ff"),E.uniforms.uI.value=.22,Xe.material.color.set("#5fd4ff"),Xe.material.opacity=.45,Xe.position.set(0,.95,-.18),Cn.reset();let Be=.055*(.4+.6*Mt.level());for(let Pn of St)Pn.mat.color.set("#3898e8"),Pn.mat.opacity=Be;yr.update(O,hi,null,vn),Ri.update(O,!1,null,{house:vn,mode:Rn,cmp:fn,pr:lt}),Qs=null,os=0,ui.reset(),Z.uWarmHeat.value=0,Z.uStrobeK.value=0,Z.uBlackout.value=0,Z.uHdr.value=0,_a&&Rn==="seat"&&ln&&!kn&&!oi&&(_a=!1,Ns()),Rn!=="ado"&&(Zn.visible=!0,Xe.visible=!0),Mt.update(A,O,null,!1);return}let rt=A/1e3,At=Wu&&Wu(rt)||eg(rt);Qs=At,Z0(Z,At),Mt.update(A,O,At,hi),At.fire?(Qo=At.t,_r=.02,os=Math.max(os,.95)):Qo>At.t+.5?(Qo=-99,_r=99):_r<3&&(_r+=O),os=Math.max(0,os-O*1.9),Vu=At.t,ku.visible=am(Z,_r);let Rt=We.active?{active:!0,c1:We.hex1,c2:We.hex2,luma:We.luma,vivid:We.vivid}:null,Ft=ui.step(At,Mt.currentSeg(),Z.uFireK.value,O,Rt);yr.update(O,hi,At,vn,Ft.laserGain,Ft),Ri.update(O,hi,At,{house:vn,mode:Rn,cmp:fn,pr:lt,light:Ft}),ut.uniforms.uBarMode.value=Ft.barMode||0,ut.uniforms.uBarAccent.value.set(Ft.c2||"#eef6ff");for(let Be of it.list){let Pn=Ft.solo<0&&Be.role==="guitar"||Ft.solo>0&&Be.role==="bass";Be.mesh.material.uniforms.uRim.value=Pn?1.45:Be.baseRim}if(Rn!=="ado"){let Be=!yr.isRoam();Zn.visible=Be,Xe.visible=Be}let ue=Z.uFireK.value,Ae=At.hit||0,ze=At.raise||0,De=We.active?.8+Math.min(.38,We.luma*.68):1;fi.copy(Z.uC1.value),Ft.c1?(od.set(Ft.c1),fi.copy(od),We.active&&fi.lerp(We.c2,.2)):We.active&&fi.lerp(We.c2,.45),fi.lerp(fg,ue*.78),Q.value.copy(fi);let Ee=1-vn,xn=Ft.blackout?.12:.42+Ft.energy,Ke=Ft.blinderThermal;Z.uStageCol.value.copy(fi),Z.uWarmHeat.value=Ke,Z.uBeamSweep.value=Ft.sweep,Z.uStrobeK.value=Ft.strobe,Z.uBlackout.value=Ft.blackout,jo.copy(fi).lerp(jm,Math.min(.82,Ke*1.15)),Vt.groundColor.lerp(jo,Ee*(.24+Ae*.14+ue*.32)*Math.min(1,xn)),Vt.color.lerp(jo,Ee*(.16+Ae*.1+ue*.22+Ke*.2)*Math.min(1.2,xn)),Vt.intensity+=Ee*((Ae*.08+ze*.05+ue*.14)*De*xn+Ke*.12),zt.color.copy(fi),zt.intensity=(.95+Ae*.95+ze*.55+ue*1.4)*De*xn,Yt.color.copy(fi),Yt.intensity=(18+Ae*18+ze*10+ue*28)*De*xn,ya.color.copy(jo),ya.intensity=Ee*((11+Ae*12+ze*7+ue*22)*De*xn+Ke*34+Ft.strobe*14),$t.emissive.copy(ad).lerp(fi,.55+Ae*.35+ue*.4),$t.emissiveIntensity=(.42+Ae*.45+ze*.22+ue*.75)*De*xn,Ft.c2||Ft.c1?E.uniforms.uCol.value.copy(dg.set(Ft.c2||Ft.c1)):E.uniforms.uCol.value.copy(We.active?We.c2:fi),E.uniforms.uI.value=Ft.cageCone*(.85+Ae*.35+ue*.4)*De,Xe.material.color.copy(fi),Xe.material.opacity=(.12+Ft.back*.62+Ae*.2+ue*.3)*Math.min(1.25,De)*(Ft.blackout?.2:1);let nn=Mt.level();for(let Be of St)Be.mat.color.copy(Be.isMain&&We.active?We.c1:fi),Be.mat.opacity=((Be.isMain?.24:.28)*nn+Ae*.14+ze*.07+ue*.12)*De;if(Cn.update(rt,At,hi),!c){let Be=Math.sin(At.swing*Math.PI*.5)*(.045+ze*.04),Pn=Ae*.026+(At.jump||0)*Math.abs(Math.sin(At.swing*Math.PI))*.14;Xe.position.set(Be,.95+Pn,-.18)}Cs.update(At,{light:Ft,dt:O,floorY:0,decks:Gu,apex:Jm,roofY:Kt.open?null:Me,roofBounds:id,follow:(Be,Pn,ni)=>Ft.solo<0&&it.guitar?ni.set(it.guitar.x+Math.sin(Pn.t*.4+Be.userData.ph)*.5,W.h+1,it.guitar.z):Ft.solo>0&&it.bass?ni.set(it.bass.x+Math.sin(Pn.t*.4+Be.userData.ph)*.5,W.h+1,it.bass.z):ni.set((Be.userData.i?1:-1)*Qm+Math.sin(Pn.t*.21+Be.userData.ph)*1.2,W.h+.9,tg+Math.sin(Pn.t*.17+Be.userData.ph)*.6)})}let qu=1280,Ma=new rn({color:0,transparent:!1,opacity:0,blending:_s,fog:!1}),ba="art",ti=null,Rs=null,Ku=0,Ps=null,ld=new Pe,cd=new Pe,ud=new Pe,gg=new Pe,hd=new q;function vg(){ti||(ti=document.createElement("div"),ti.className="venue-css3d",ti.setAttribute("aria-hidden","true"),Object.assign(ti.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(ti,bt.domElement))}function xg(A,O={}){if(!mt)return;let{sc:ht,mesh:rt}=mt;if(Rs&&(Rs.remove(),Rs=null),ba=A,A==="video"&&O.el){vg();let At=O.el;Ku=Math.round(qu*ht.h/ht.w),Object.assign(At.style,{position:"absolute",left:"0",top:"0",width:qu+"px",height:Ku+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),ti.appendChild(At),Rs=At,rt.material=Ma,ti.hidden=!1}else ti&&(ti.hidden=!0),A==="lyrics"?(Ps||(Ps=lS(ht.w/ht.h)),Ps.draw(O),rt.material=Ps.material):rt.material=mt.art}function yg(){let{sc:A,mesh:O}=mt,ht=i.clientWidth,rt=i.clientHeight;O.updateMatrixWorld(),Y.updateMatrixWorld(),hd.setFromMatrixPosition(Y.matrixWorld).applyMatrix4(gg.copy(O.matrixWorld).invert());let At=hd.z>.05;if(O.material=At?Ma:mt.art,!At||!ht||!rt){Rs.style.visibility="hidden";return}ld.set(A.w/qu,0,0,-A.w/2,0,-A.h/Ku,0,A.h/2,0,0,1,0,0,0,0,1),ud.set(ht/2,0,0,ht/2,0,-rt/2,0,rt/2,0,0,1,0,0,0,0,1),cd.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse).multiply(O.matrixWorld).multiply(ld).premultiply(ud);let Rt=cd.elements;Rt[2]=0,Rt[6]=0,Rt[10]=1,Rt[14]=0,Rs.style.transform="matrix3d("+Rt.map(Ft=>+Ft.toPrecision(9)).join(",")+")",Rs.style.visibility="visible"}function _g(A){ba==="lyrics"&&Ps&&Ps.draw(A)}let Hi=[];for(let A=0;A<n.length;A++)x.has(n[A].block)||Hi.push(A);let Zu=u?6e3:3e4,fd=u?14:22,dd=fd*fd,Mg=u?16:36,Sa=Math.min(Zu,Hi.length),Gi=Yf({aBase:3,aSeed:4,aMeta:2},Sa),Mr=Yf({aSeed:4},Sa);Mr.setAttribute("aBase",Gi.attributes.aBase),Mr.setAttribute("aMeta",Gi.attributes.aMeta);let $u=new Qt(Gi,mm(Z,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),wa=new Qt(Mr,gm(Z,{billboard:!0,near:[.45,.95]}));$u.frustumCulled=wa.frustumCulled=!1,wa.renderOrder=2,wa.visible=!1,ft.add($u,wa);let br=A=>{let O=Math.imul(A^2654435769,2246822507);return O^=O>>>13,O=Math.imul(O,3266489909),O^=O>>>16,(O>>>0)/4294967296};Hi.sort((A,O)=>br(A*7+5)-br(O*7+5));let Ju=0,Is=-1,pd=!1,Ta=null,bg=7e3;function ju(A=0){let O=Ju;if(Is>=0&&!c&&!hi){Is+=Math.max(0,A)*1e3;let ht=Math.min(1,Is/bg);O=Math.round(Ju*(1-Math.pow(1-ht,2))),ht>=1&&(Is=-1)}else Is=-1;Gi.instanceCount=Mr.instanceCount=O}function Sg(A,O){let ht=Z.uSkipA.value,rt=Z.uSkipB.value;A?(ht[0]=A.x,ht[1]=A.y,ht[2]=A.z):ht[0]=ht[1]=ht[2]=1e9,O?(rt[0]=O.x,rt[1]=O.y,rt[2]=O.z):rt[0]=rt[1]=rt[2]=1e9}function nl(A,O){Sg(A,O);let ht=Hi.length>Zu;if(pd){if(!ht||!A&&!Ta)return;if(A&&Ta){let Ke=A.x-Ta[0],nn=A.z-Ta[1];if(Ke*Ke+nn*nn<Mg)return}}pd=!0,Ta=A?[A.x,A.z]:null;let rt=Gi.attributes.aBase.array,At=Gi.attributes.aSeed.array,Rt=Gi.attributes.aMeta.array,Ft=Mr.attributes.aSeed.array,Ae=Math.max(.05,(Zu-(u?600:2800))/Math.max(1,Hi.length)),ze=A?A.x:0,De=A?A.z:0,Ee=0,xn=(Ke,nn)=>{let Be=r?r[Ke]:1.65,Pn=Be/1.65,ni=br(Ke*3+1),oh=br(Ke*3+2),Ld=nn.row+nn.num,Dd=Ee*2,lh=Ee*3,Us=Ee*4;rt[lh]=nn.x,rt[lh+1]=nn.y,rt[lh+2]=nn.z,Rt[Dd]=nn.yaw,Rt[Dd+1]=Be,At[Us]=ni,At[Us+1]=Ld,At[Us+2]=oh,At[Us+3]=Pn,Ft[Us]=ni,Ft[Us+1]=Ld,Ft[Us+2]=oh,Ft[Us+3]=.7+oh*.2,Ee++};if(ht&&A){for(let Ke=0;Ke<Hi.length&&Ee<Sa;Ke++){let nn=Hi[Ke],Be=n[nn],Pn=Be.x-ze,ni=Be.z-De;Pn*Pn+ni*ni<dd&&xn(nn,Be)}for(let Ke=0;Ke<Hi.length&&Ee<Sa;Ke++){let nn=Hi[Ke],Be=n[nn],Pn=Be.x-ze,ni=Be.z-De;Pn*Pn+ni*ni<dd||br(nn)<Ae&&xn(nn,Be)}}else for(let Ke=0;Ke<Hi.length&&Ee<Sa;Ke++){let nn=Hi[Ke],Be=n[nn];ht&&br(nn)>=Ae||xn(nn,Be)}Ju=Ee,ju(0),Gi.attributes.aBase.needsUpdate=!0,Gi.attributes.aSeed.needsUpdate=!0,Gi.attributes.aMeta.needsUpdate=!0,Mr.attributes.aSeed.needsUpdate=!0}p&&(Is=0);let xi=new $e,md=new Qt(new je(.25,.25,30,12,1,!0),new rn({color:"#f59e0b",transparent:!0,opacity:.35,blending:Sn,depthWrite:!1,toneMapped:!1}));md.position.y=15,xi.add(md);let gd=new Qt(new je(.9,.9,.06,24),new rn({color:"#f59e0b",toneMapped:!1}));gd.position.y=.05,xi.add(gd),xi.visible=!1,ft.add(xi);let fn=null,Qi=new Hn(50,1,.2,500*V),tr=xi.clone(!0);tr.traverse(A=>{A.material&&(A.material=A.material.clone(),A.material.color.set("#5fd4ff"))}),tr.traverse(A=>A.layers.set(1)),Y.layers.enable(1),Y.layers.enable(2),Qi.layers.enable(2),Y.layers.enable(4),Qi.layers.enable(4),ft.add(tr);let Aa=()=>i.clientHeight>i.clientWidth*1.05,ei=new Tu(Y,bt.domElement);ei.target.copy(et),ei.enableDamping=!0,ei.dampingFactor=.08,ei.minDistance=12,ei.maxDistance=170*V,ei.maxPolarAngle=Math.PI/2-.04,ei.update();let Rn="over",ln=null,er=-1,Sr=1.55,nr=0,Ls=0,yi=$s,il=0,kn=null,ls=new q(...s.cage),Qu=Ht.clone().add(new q(0,km,0)),vd=80,th=()=>Rn==="ado"?Qu.clone():new q(ln.x,ln.y+Sr,ln.z),Ds=()=>Rn==="seat"||Rn==="ado",ir=()=>Rn==="ado"?vd:$s,sl=()=>Ds()?+(ir()/yi).toFixed(2):1,cs=null,wg=()=>{let A=(fn&&!Aa()?i.clientWidth/2:i.clientWidth)*cs.mm;return wn.clamp(wn.radToDeg(2*Math.atan(A/2/cs.dist)),3,ir())},eh=()=>{cs&&(cs=null,rl=null)},rl=null;function Pi(){cs&&Ds()&&(yi=wg());let A=Y.aspect||1,O=Ds()?yi:62;Y.near=Rn==="over"?1.5:.2,Y.fov=Math.min(80,wn.radToDeg(2*Math.atan(Math.tan(wn.degToRad(O)/2)/A))),Y.updateProjectionMatrix();let ht=sl();S&&ht!==rl&&(rl=ht,S(ht,!!cs))}function Tg(){return new q(Math.sin(nr)*Math.cos(Ls),Math.sin(Ls),Math.cos(nr)*Math.cos(Ls))}function al(A){let O=A.clone().sub(Y.position);nr=Math.atan2(O.x,O.z),Ls=Math.atan2(O.y,Math.hypot(O.x,O.z))}let Ag=A=>Math.atan2(Math.sin(A),Math.cos(A));function ol(){let A=Ag(nr-il),O=wn.degToRad(150);nr=il+wn.clamp(A,-O,O),Ls=wn.clamp(Ls,-wn.degToRad(60),wn.degToRad(60))}function Ns(A=0,O=0,ht=0){let rt=th();A&&(rt.y+=A),Y.position.copy(rt);let At=nr+O,Rt=Ls+ht;Y.lookAt(rt.x+Math.sin(At)*Math.cos(Rt),rt.y+Math.sin(Rt),rt.z+Math.cos(At)*Math.cos(Rt))}function nh(A,O,ht){let rt=Y.position.clone(),At=Y.position.clone().add(Y.getWorldDirection(new q).multiplyScalar(20));if(c){Y.position.copy(A),Y.lookAt(O),ht();return}let Rt=rt.clone().lerp(A,.5),Ft=new q(Rt.x*.5,Math.max(rt.y,A.y)+Math.min(30,rt.distanceTo(A)*.35),Rt.z*.5);kn={t0:performance.now(),dur:1200,fromPos:rt,toPos:A,fromLook:At,toLook:O,ctrl:Ft,done:ht}}function Eg(A){let O=Math.min(1,(A-kn.t0)/kn.dur),ht=O<.5?4*O*O*O:1-Math.pow(-2*O+2,3)/2,rt=kn.fromPos.clone().lerp(kn.ctrl,ht),At=kn.ctrl.clone().lerp(kn.toPos,ht);if(Y.position.copy(rt.lerp(At,ht)),Y.lookAt(kn.fromLook.clone().lerp(kn.toLook,ht)),O>=1){let Rt=kn.done;kn=null,Rt()}}function ll(A){Zn.visible=A,Xe.visible=A,st.visible=A}function Cg(A={}){oi=null,Rn="ado",Ea(!1),ei.enabled=!1,Lt.visible=!1,J&&(J.visible=!0),Ut&&Ut.mesh&&(Ut.mesh.visible=!0),xi.visible=!!ln,ll(!1),il=0,yi=vd;let O=ln?new q(ln.x,ln.y+1,ln.z):new q(0,6,B),ht=()=>{Y.position.copy(Qu),al(O),ol(),Ns(),Pi()};A.fly?nh(Qu,O,ht):ht()}let oi=null;function Rg(A,O,ht){let rt=A.map(Ft=>new q(Ft.at[0],Ft.at[1]+O,Ft.at[2])),At=[0];for(let Ft=1;Ft<rt.length;Ft++)At.push(At[Ft-1]+rt[Ft].distanceTo(rt[Ft-1]));let Rt=At[At.length-1];Rn="walk",Ea(!1),kn=null,ei.enabled=!1,Lt.visible=!1,J&&(J.visible=!0),Ut&&Ut.mesh&&(Ut.mesh.visible=!0),xi.visible=!0,ll(!0),yi=$s,Pi(),oi={P:rt,cum:At,L:Rt,t0:performance.now(),speed:Math.max(3,Rt/14),done:ht,look:null},yd(oi.t0)}function xd(A){let{P:O,cum:ht}=oi,rt=1;for(;rt<O.length-1&&ht[rt]<A;)rt++;let At=ht[rt]>ht[rt-1]?(A-ht[rt-1])/(ht[rt]-ht[rt-1]):1;return O[rt-1].clone().lerp(O[rt],wn.clamp(At,0,1))}function yd(A){let O=oi,ht;if(c){let ue=Math.min(O.P.length-1,Math.floor((A-O.t0)/1200));ht=O.cum[ue]}else ht=Math.min(O.L,(A-O.t0)/1e3*O.speed);let rt=xd(ht),At=xd(Math.min(O.L,ht+5)).setY(rt.y),Rt=wn.clamp(1-(O.L-ht)/6,0,1),Ft=At.distanceTo(rt)<.3?ls.clone():At.lerp(ls,Rt*Rt);O.look=O.look?O.look.lerp(Ft,c?1:.12):Ft,Y.position.copy(rt),Y.lookAt(O.look),ht>=O.L&&(!c||A-O.t0>=1200*O.P.length)&&_d()}function _d(){let A=oi&&oi.done;oi=null,cl({fly:!1}),A&&A()}function cl(A={}){oi=null,ll(!0),Rn="seat",Ea(!1),ei.enabled=!1,Lt.visible=!1,J&&(J.visible=!0),Ut&&Ut.mesh&&(Ut.mesh.visible=!0),xi.visible=!1,il=ln.yaw;let O=th(),ht=()=>{Y.position.copy(O),al(ls),ol(),Ns(),Pi()};yi=$s,A.fly?nh(O,ls,ht):ht()}function Pg(A={}){oi=null,ll(!0),Rn="over",Ea(!0),Ct(),Lt.visible=!0,J&&(J.visible=!1),Ut&&Ut.mesh&&(Ut.mesh.visible=!1),xi.visible=!!ln,Pi();let O=vt.clone(),ht=et.clone();if(ln){let At=new q(ln.x,ln.y,ln.z),Rt=new q(ln.x-ls.x,0,ln.z-ls.z).normalize();O=At.clone().add(Rt.multiplyScalar(22)).add(new q(0,24,0)),ht=At.clone().lerp(ls,.45)}let rt=()=>{Y.position.copy(O),ei.target.copy(ht),ei.enabled=!0,ei.update()};A.fly?(ei.enabled=!1,nh(O,ht,rt)):rt()}let Md=new Zt("#ffffff");function bd(A){if(er>=0&&k[er]){let O=k[er];O.mesh.setColorAt(O.localIdx,It[er]||at[er]),O.mesh.instanceColor.needsUpdate=!0}if(er=A,A>=0&&k[A]){let O=k[A];O.mesh.setColorAt(O.localIdx,Nt==="level"?Gm:Md),O.mesh.instanceColor.needsUpdate=!0}}function Ea(A){Nt==="level"&&Sd(A||!xt?at:Et=Et||Ig())}function Ig(){let A=new Map;return n.map((O,ht)=>{let rt=xt(O);if(!rt)return at[ht];let At=x.has(O.block),Rt=At?rt+"|b":rt;return A.has(Rt)||A.set(Rt,new Zt(rt).multiplyScalar(At?.45:1)),A.get(Rt)})}function Sd(A){if(A!==It){It=A;for(let O=0;O<n.length;O++){let{mesh:ht,localIdx:rt}=k[O];ht.setColorAt(rt,O===er?Nt==="level"?Gm:Md:A[O])}for(let O of b)O.instanceColor.needsUpdate=!0}}function Lg(A,O){Nt=O?A||"custom":"level",O?Sd(O.map((ht,rt)=>ht?new Zt(ht):at[rt])):Ea(Rn==="over")}let di=bt.domElement,Vi=new Map,Wi=null,ul=0,wd=$s,Ca=!1;di.addEventListener("pointerdown",A=>{if(oi){_d();return}if(Vi.set(A.pointerId,{x:A.clientX,y:A.clientY}),Vi.size===1&&!Ca)Wi={x:A.clientX,y:A.clientY,t:performance.now(),moved:!1};else if(Vi.size>=2){Ca=!0,Wi&&(Wi.moved=!0);let[O,ht]=[...Vi.values()];ul=Math.hypot(O.x-ht.x,O.y-ht.y),wd=yi}Ds()&&di.setPointerCapture(A.pointerId)}),di.addEventListener("pointermove",A=>{let O=Vi.get(A.pointerId);if(!O)return;let ht=A.clientX-O.x,rt=A.clientY-O.y;if(O.x=A.clientX,O.y=A.clientY,Wi&&Math.hypot(A.clientX-Wi.x,A.clientY-Wi.y)>6&&(Wi.moved=!0),!Ds()||kn)return;if(Vi.size===2){Ca=!0;let[Rt,Ft]=[...Vi.values()],ue=Math.hypot(Rt.x-Ft.x,Rt.y-Ft.y);ul>0&&ue>0&&(eh(),yi=wn.clamp(wd*ul/ue,Fu,ir()),Pi());return}let At=wn.degToRad(Y.fov)/(fn&&Aa()?di.clientHeight/2:di.clientHeight);nr+=ht*At,Ls+=rt*At,ol(),Ns()});let Td=A=>{Vi.delete(A.pointerId),Vi.size<2&&(ul=0),!Ca&&Vi.size===0&&Wi&&!Wi.moved&&performance.now()-Wi.t<500&&A.type==="pointerup"&&Dg(A),Vi.size||(Wi=null,Ca=!1)};di.addEventListener("pointerup",Td),di.addEventListener("pointercancel",Td),di.addEventListener("wheel",A=>{Ds()&&(A.preventDefault(),eh(),yi=wn.clamp(yi*Math.exp(A.deltaY*.0015),Fu,ir()),Pi())},{passive:!1});let ih=new _o,Ad=new ie;ih.layers.enable(4);function Dg(A){let O=di.getBoundingClientRect(),ht=(A.clientX-O.left)/O.width,rt=(A.clientY-O.top)/O.height;if(fn)if(Aa()){if(rt>.5)return;rt*=2}else{if(ht>.5)return;ht*=2}Ad.set(ht*2-1,-rt*2+1),ih.setFromCamera(Ad,Y);let At=ih.intersectObjects(b,!1)[0],Rt=At&&At.instanceId!=null?At.object.userData.globalIndices[At.instanceId]:-1;Rt>=0&&w&&w(n[Rt])}function Ng(){let A=i.clientWidth,O=i.clientHeight;return Aa()?{a:[0,O/2,A,O/2],b:[0,0,A,O/2]}:{a:[0,0,A/2,O],b:[A/2,0,A/2,O]}}function Ug(){let{a:A,b:O}=Ng();bt.setScissorTest(!0),Y.aspect=A[2]/A[3],Pi(),bt.setViewport(...A),bt.setScissor(...A),bt.render(ft,Y),Qi.aspect=O[2]/O[3],Qi.fov=Math.min(80,wn.radToDeg(2*Math.atan(Math.tan(wn.degToRad($s)/2)/Qi.aspect))),Qi.updateProjectionMatrix(),bt.setViewport(...O),bt.setScissor(...O),bt.render(ft,Qi),bt.setScissorTest(!1),bt.setViewport(0,0,i.clientWidth,i.clientHeight)}function hl(){fn&&(Qi.position.set(fn.seat.x,fn.seat.y+Sr,fn.seat.z),Qi.lookAt(ls))}function sr(){let A=i.clientWidth,O=i.clientHeight;!A||!O||(bt.setSize(A,O,!1),js.resize(Math.round(A*lt),Math.round(O*lt)),Y.aspect=A/O,Pi())}let Ed=new ResizeObserver(sr);Ed.observe(i),sr();let sh=!1,fl=!1,dl=!1,pl=!0,Xi=0,rh=0,ah=0,ml=0,gl=90,Ra=performance.now(),Cd=new IntersectionObserver(A=>{pl=A[0].isIntersecting,pl&&!Xi&&Pa()});Cd.observe(i);function Pa(){if(Xi=0,!sh||fl||dl||!pl||document.hidden)return;let A=performance.now(),O=A-Ra;if(Ra=A,mg(A,Math.min(.1,Math.max(0,O)/1e3)),kn)Eg(A);else if(oi)yd(A);else if(Rn==="over")ei.update();else if(Rn==="seat"&&ln&&hi&&!c&&Qs){let ht=A/1e3,rt=Qs.hit||0,At=Qs.raise||0,Rt=Ri.getCamOffset(),Ft=Math.sin(ht*1.15)*.0022+Math.sin(ht*2.7)*9e-4,ue=Math.sin(ht*1.75)*.014+rt*.012+(Qs.jump||0)*Math.abs(Math.sin(Qs.swing*Math.PI))*.045+Rt.dy,Ae=os>.01?os*os:0,ze=Ft+(Ae?Math.sin(ht*48)*.009*Ae:0)+Rt.dYaw,De=Math.cos(ht*.92)*.0016+rt*.0018*(.5+At*.5)+(Ae?Math.cos(ht*54)*.008*Ae:0)+Rt.dPitch;Ns(ue,ze,De),_a=!0}else _a&&Rn==="seat"&&ln&&!kn&&!oi&&(_a=!1,Ns());if(xi.visible){let ht=Ri.cheerEnergy(),rt=1+ht*.45;xi.scale.set(rt,1+ht*.25,rt)}if(Z.uHdr.value=0,Mt.render(Y,i.clientHeight*lt,Math.min(100,Math.max(0,O)),A),fn){let ht=ba==="video"&&mt;ht&&(mt.mesh.material=mt.art),ti&&(ti.style.visibility="hidden"),Z.uHdr.value=0,Ug(),ht&&(mt.mesh.material=Ma)}else{ti&&(ti.style.visibility=""),Rs&&yg();let ht=1-vn,rt=js.supported&&zn>0&&ht>=.04;Z.uHdr.value=rt?1:0,rt?js.render(ft,Y,{tier:zn,showK:ht,energy:ui.state.energy,thermal:ui.state.blinderThermal,strobe:ui.state.strobe}):bt.render(ft,Y)}if(gl>0)gl--;else if(O>0&&O<=250&&(ah+=Math.min(100,O),++rh===60)){let ht=ah/rh;ht>28?(ml=0,lt>1.25?(lt=Math.max(1,lt-.25),bt.setPixelRatio(lt),sr()):ht>34&&zn>1?(zn=1,Ri.setTier(zn),Cs.setTier(zn)):ht>48&&zn>0&&(zn=0,Ri.setTier(zn),Cs.setTier(zn))):ht<24&&(zn<Yu||lt<$)?++ml>=2&&(ml=0,zn<Yu?(zn++,Ri.setTier(zn),Cs.setTier(zn)):lt<$&&(lt=Math.min($,lt+.25),bt.setPixelRatio(lt),sr())):ml=0,rh=0,ah=0}Xi=requestAnimationFrame(Pa)}let Rd=()=>{!document.hidden&&!dl&&!Xi&&(Ra=performance.now(),Pa())};document.addEventListener("visibilitychange",Rd);let Pd=A=>{A.preventDefault(),dl=!0,Xi&&(cancelAnimationFrame(Xi),Xi=0),M&&M(A)},Id=A=>{dl=!1,Ra=performance.now(),sr(),T&&T(A),sh&&!fl&&pl&&!document.hidden&&!Xi&&Pa()};if(di.addEventListener("webglcontextlost",Pd,!1),di.addEventListener("webglcontextrestored",Id,!1),g&&(fn={seat:g},tr.visible=!0,tr.position.set(g.x,g.y,g.z)),m){ln=m,Sr=y,Z.uStand.value=v?1:0;let A=dt.has(m)?dt.get(m):n.indexOf(m);bd(A),nl(m,fn&&fn.seat),Mt.setSeat(m),xi.position.set(m.x,m.y,m.z),fn&&hl(),cl({fly:!1})}else Sr=y,Z.uStand.value=v?1:0,nl(null,fn&&fn.seat),fn&&hl(),Ct(),Lt.visible=!0,J&&(J.visible=!1),Ut&&Ut.mesh&&(Ut.mesh.visible=!1);function Fg(){return bt.getContext().isContextLost()||bt.info.programs.every(A=>A.isReady())}bt.compile(ft,Y);let Og=performance.now();return{ready:new Promise((A,O)=>{(function ht(){if(fl){A(!1);return}if(!Fg()&&performance.now()-Og<15e3){setTimeout(ht,10);return}try{sh=!0,Ra=performance.now(),Xi||Pa(),A(!0)}catch(rt){O(rt)}})()}),setSeat(A,O,ht={}){ln=A,Sr=O,Z.uStand.value=ht.stand??O>1.3?1:0,bd(dt.has(A)?dt.get(A):n.indexOf(A)),nl(A,fn&&fn.seat),Mt.setSeat(A),xi.position.set(A.x,A.y,A.z),cl({fly:!!ht.fly})},setEye(A,O=A>1.3){if(Sr=A,hl(),Z.uStand.value=O?1:0,Rn==="seat"&&ln&&!kn){let ht=Tg();Y.position.copy(th()),al(Y.position.clone().add(ht)),Ns()}},setMode(A,O={}){A==="seat"&&ln?cl(O):A==="over"?Pg(O):A==="ado"&&Cg(O)},getState(){return{mode:Rn,flying:!!kn||!!oi,crowd:Gi.instanceCount,compare:fn&&`${fn.seat.block}-${fn.seat.row}-${fn.seat.num}`,split:fn?Aa()?"v":"h":null,cam2:fn?Qi.position.toArray().map(A=>+A.toFixed(2)):null,seat:ln&&`${ln.block}-${ln.row}-${ln.num}`,camera:Y.position.toArray().map(A=>+A.toFixed(2)),fov:+Y.fov.toFixed(1),pixelRatio:lt,show:hi,house:+vn.toFixed(2),fire:Z.uFireK.value>0,screen:ba,heat:Nt,venueFx:yr.state(),immersion:Ri.state(),lighting:{cue:ui.state.cue,preset:ui.state.preset,thermal:+ui.state.blinderThermal.toFixed(2),laser:+ui.state.laserGain.toFixed(2),energy:+ui.state.energy.toFixed(2),blackout:ui.state.blackout,bloom:js.supported&&zn>0&&1-vn>=.04,...Cs.state()},draw:bt.info.render.calls,perf:{tier:zn,pixelRatio:lt},videoColor:We.active,led:Mt.state(),sides:Mt.state().side.map(()=>+Mt.level().toFixed(2)),dir:Y.getWorldDirection(new q).toArray().map(A=>+A.toFixed(2))}},setShow(A,O){A&&!hi&&(Xu=performance.now(),Is=-1,ju(0),gl=Math.max(gl,45)),hi=!!A,sd=A?0:1,O!==void 0&&(Wu=O)},setCompare(A){fn=A?{seat:A}:null,tr.visible=!!A,A&&(tr.position.set(A.x,A.y,A.z),hl()),nl(ln,A),A||sr()},snapshot(A=1200){let O=bt.domElement;if(!O.width||!O.height)return null;let ht=ba==="video"&&mt;ht&&(mt.mesh.material=mt.art);try{fn&&(Y.aspect=i.clientWidth/i.clientHeight,Pi());let rt=1-vn;js.supported&&zn>0&&rt>=.04?(Z.uHdr.value=1,js.render(ft,Y,{tier:zn,showK:rt,energy:ui.state.energy,thermal:ui.state.blinderThermal,strobe:ui.state.strobe})):(Z.uHdr.value=0,bt.render(ft,Y));let At=Math.min(1,A/O.width),Rt=document.createElement("canvas");Rt.width=Math.round(O.width*At),Rt.height=Math.round(O.height*At);let Ft=Rt.getContext("2d");return Ft.fillStyle="#020308",Ft.fillRect(0,0,Rt.width,Rt.height),Ft.drawImage(O,0,0,Rt.width,Rt.height),Rt}finally{ht&&(mt.mesh.material=Ma)}},zoom(A){return eh(),Ds()?(yi=wn.clamp(ir()/Math.max(1,A),Fu,ir()),Pi(),sl()):1},zoomMax:()=>+($s/Fu).toFixed(2),lifeSize(A){return cs=A&&A.mm>0&&A.dist>0?{mm:A.mm,dist:A.dist}:null,!cs&&Ds()&&(yi=ir()),rl=null,Pi(),sl()},isLife:()=>!!cs,getZoom:sl,walk(A,O,ht){ln&&A&&A.length>1&&Rg(A,O,ht)},look(A){Rn!=="seat"||!ln||kn||(al(A==="screen"&&s.screen?new q(...s.screen):ls),ol(),yi=$s,Ns(),Pi())},setPen:rd,setVideoColor:pg,setHeat:Lg,setRoam:A=>yr.setRoam(A),setLedChart:A=>Mt.setChartMode(A),setScreen:xg,setScreenText:_g,setSideText:A=>Mt.setLine(A),setSideSong:A=>Mt.setSong(A),setSideInfo:A=>Mt.setInfo(A),fire(){Qo=Vu>0?Vu:performance.now()/1e3,_r=.02,os=1,yr.triggerWater(),Ri.launchConfetti()},cheer:(A,O)=>Ri.cheer(A,O),pump:()=>Ri.pump(),confetti:()=>Ri.launchConfetti(),resize:sr,dispose(){fl=!0,cancelAnimationFrame(Xi),Xi=0,document.removeEventListener("visibilitychange",Rd),di.removeEventListener("webglcontextlost",Pd),di.removeEventListener("webglcontextrestored",Id),Ed.disconnect(),Cd.disconnect(),ei.dispose(),Mt.dispose(),js.dispose();let A=new Set,O=new Set,ht=new Set,rt=Rt=>{Rt&&Rt instanceof $n&&!ht.has(Rt)&&(ht.add(Rt),Rt.dispose())},At=Rt=>{if(!(!Rt||O.has(Rt))){O.add(Rt);for(let Ft of["map","alphaMap","matcap","emissiveMap","normalMap","roughnessMap","metalnessMap","aoMap","envMap"])rt(Rt[Ft]);if(Rt.uniforms)for(let Ft of Object.values(Rt.uniforms))Ft&&Ft.value&&rt(Ft.value);Rt.dispose()}};ft.traverse(Rt=>{Rt.geometry&&!A.has(Rt.geometry)&&(A.add(Rt.geometry),Rt.geometry.dispose()),Array.isArray(Rt.material)?Rt.material.forEach(At):At(Rt.material)}),At(Ma),mt&&At(mt.art),Ps&&At(Ps.material),rt(Tt),rt(Bn),rt(F),rt(tn),rt(on),bt.dispose(),di.remove(),ti&&ti.remove()}}}function as(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function rS(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),a=Math.ceil(n/r),[o,l]=as(r*s,a*s),c=s/2,u=s*(56/128),p=s*(104/128),h=new Float32Array(n*3),d=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let S=0;S<n;S++){let[M,T]=e[S],f=S%r,x=Math.floor(S/r),_=f*s+c,L=x*s+c,C=t&&t[M]||M;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(_,L,u,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let D=Math.round(s*(C.length>1?50:64)/128);l.font=`700 ${D}px system-ui, sans-serif`;let H=l.measureText(C).width;H>p&&(D=Math.floor(D*p/H),l.font=`700 ${D}px system-ui, sans-serif`),l.fillText(C,_,L+s*(4/128)),h[S*3]=T.x/T.n,h[S*3+1]=T.y+(T.floor?3:5),h[S*3+2]=T.z/T.n,d[S*3]=f,d[S*3+1]=x,d[S*3+2]=T.floor?2.6:4}let m=new mn(o),y=new Ue(1,1),v=new Oi;v.index=y.index,v.setAttribute("position",y.getAttribute("position")),v.setAttribute("uv",y.getAttribute("uv")),v.setAttribute("aPos",new Je(h,3)),v.setAttribute("aCell",new Je(d,3)),v.instanceCount=n;let g=new Te({uniforms:{uMap:{value:m},uGrid:{value:[r,a]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),w=new Qt(v,g);return w.frustumCulled=!1,w.renderOrder=10,w}function aS(i,t=null){let n=Math.round(1024/i),[s,r]=as(1024,n);r.clearRect(0,0,1024,n),r.textAlign="center",r.textBaseline="middle",r.shadowColor="rgba(2,180,245,0.65)",r.shadowBlur=Math.round(n*.045),r.fillStyle="#f8fafc",r.font=`900 ${Math.round(n*.165)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36),r.shadowBlur=0;let a='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.056)}px ${a}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.5),r.font=`500 ${Math.round(n*.034)}px ${a}`,r.fillStyle="rgba(248,250,252,.78)",r.fillText(t.sub,1024/2,n*.58),r.strokeStyle="rgba(251,207,232,.52)",r.lineWidth=Math.max(2,n*.005);let l=n*.06,c=n*.11;for(let[u,p,h,d]of[[l,l,1,1],[1024-l,l,-1,1],[l,n-l,1,-1],[1024-l,n-l,-1,-1]])r.beginPath(),r.moveTo(u,p+d*c),r.lineTo(u,p),r.lineTo(u+h*c,p),r.stroke()}else r.font=`700 ${Math.round(n*.044)}px system-ui, sans-serif`,r.fillStyle="rgba(224,242,254,.88)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.49),r.strokeStyle="rgba(125,211,252,.45)",r.lineWidth=Math.max(2,n*.0035),r.beginPath(),r.moveTo(1024*.32,n*.55),r.lineTo(1024*.68,n*.55),r.stroke();let o=new mn(s);return o.colorSpace=en,o.anisotropy=4,o}function oS(i,t,e,n){return new Te({uniforms:{...i,uLabel:{value:t},uAsp:{value:e},uLvl:{value:.22},uReduce:{value:n?1:0}},vertexShader:`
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
      }`})}function lS(i){let e=Math.round(1024/i),[n,s]=as(1024,e),r=new mn(n);r.colorSpace=en,r.anisotropy=4;let a=new rn({map:r,toneMapped:!1,fog:!1});function o({line:l="",cue:c="",pen:u=[]}={}){let p=u&&u.length?u:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),p.slice(0,4).forEach((d,m,y)=>{let v=1024*(m+.5)/y.length,g=s.createRadialGradient(v,e*1.05,0,v,e*1.05,e*.9);g.addColorStop(0,d),g.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=g,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=p[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let h=Math.round(e*.11);for(s.font=`700 ${h}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;h>24&&s.measureText(l).width>1024*.9;)h-=4,s.font=`700 ${h}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:a,draw:o}}function cS(){let[i,t]=as(512,768);vS(t,256,36,704,"#020308");let e=new mn(i);return e.colorSpace=en,e}function uS(){let[i,t]=as(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new mn(i);return n.colorSpace=en,n}function hS(){let i=[],t=[],e=(a,o,l,c,u,p)=>{i.push(...a,...o,...l,...a,...l,...c);for(let h of[u,u,p,u,p,p])t.push(h,h,h)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new hn;return r.setAttribute("position",new ke(i,3)),r.setAttribute("color",new ke(t,3)),r.computeVertexNormals(),r}function fS(){let[t,e]=as(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let a=0;a<128;a+=2){let o=Math.sin(a*12.9898)*43758.5453;e.fillStyle=o-Math.floor(o)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,a,128,1)}let r=new mn(t);return r.colorSpace=en,r}function dS(i){let[t,e]=as(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new mn(t);return n.wrapS=Di,n.wrapT=Di,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function pS(){let[i,t]=as(256,256);t.fillStyle="#b2bdd4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle=n/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",t.fillRect(0,n,256,32);t.strokeStyle="rgba(6,8,16,.45)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new mn(i);return e.wrapS=e.wrapT=Di,e.colorSpace=en,e.anisotropy=4,e}function mS(){let[i,t]=as(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new mn(i);return e.wrapS=e.wrapT=Di,e.colorSpace=en,e}function gS(i){let[t,e]=as(160,180),n=e.createRadialGradient(80,110,8,80,110,74);if(n.addColorStop(0,"rgba(110,180,255,.28)"),n.addColorStop(1,"rgba(110,180,255,0)"),e.fillStyle=n,e.fillRect(0,0,160,180),e.fillStyle="#060912",e.strokeStyle="#060912",e.lineCap="round",i==="drums")e.beginPath(),e.arc(80,140,26,0,Math.PI*2),e.fill(),e.fillRect(42,118,22,44),e.fillRect(96,118,22,44),e.lineWidth=5,e.beginPath(),e.moveTo(32,92),e.lineTo(54,96),e.moveTo(106,94),e.lineTo(128,90),e.stroke(),e.beginPath(),e.arc(80,78,11,0,Math.PI*2),e.fill(),e.fillRect(66,92,28,30);else if(i==="keys")e.beginPath(),e.arc(80,56,11,0,Math.PI*2),e.fill(),e.fillRect(66,70,28,52),e.fillRect(36,106,88,12),e.lineWidth=6,e.beginPath(),e.moveTo(46,118),e.lineTo(66,168),e.moveTo(114,118),e.lineTo(94,168),e.stroke();else{e.beginPath(),e.arc(80,48,11,0,Math.PI*2),e.fill(),e.fillRect(67,62,26,54),e.lineWidth=9,e.beginPath(),e.moveTo(73,116),e.lineTo(66,168),e.moveTo(87,116),e.lineTo(96,168),e.stroke(),e.lineWidth=6;let r=i==="guitar"?1:-1;e.beginPath(),e.moveTo(80-r*18,98),e.lineTo(80+r*34,72),e.stroke()}let s=new mn(t);return s.colorSpace=en,s}function vS(i,t,e,n,s){let r=n/100,a=l=>t+l*r,o=l=>e+l*r;i.fillStyle=s,i.strokeStyle=s,i.lineJoin="round",i.lineCap="round",i.beginPath(),i.ellipse(a(1),o(6.8),5*r,6.4*r,.08,0,Math.PI*2),i.fill(),i.fillRect(a(-2.4),o(11.8),5*r,5.2*r),i.beginPath(),i.moveTo(a(-4.2),o(3.6)),i.bezierCurveTo(a(-8.8),o(8.5),a(-10.5),o(18.5),a(-11.8),o(24.5)),i.lineTo(a(-4.5),o(24.5)),i.lineTo(a(4.2),o(19.5)),i.bezierCurveTo(a(6.2),o(13),a(6.8),o(6.5),a(4.2),o(2.4)),i.bezierCurveTo(a(1.2),o(-.4),a(-2.2),o(.4),a(-4.2),o(3.6)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(a(-9.8),o(17.4)),i.lineTo(a(-3.5),o(15.6)),i.lineTo(a(3.8),o(15.6)),i.lineTo(a(9.4),o(17.6)),i.lineTo(a(8.6),o(35)),i.quadraticCurveTo(a(12.2),o(53),a(15.4),o(72)),i.quadraticCurveTo(a(0),o(73.6),a(-15.6),o(72.2)),i.quadraticCurveTo(a(-11.8),o(53),a(-8.8),o(35)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(a(-10.5),o(70.5)),i.lineTo(a(-2.4),o(70.5)),i.lineTo(a(-4),o(94)),i.lineTo(a(-12.6),o(94.2)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(a(2.2),o(70.5)),i.lineTo(a(10),o(70.5)),i.lineTo(a(12.4),o(93.5)),i.lineTo(a(4.4),o(93.5)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(a(-12.2),o(93.5)),i.lineTo(a(-4.6),o(93.5)),i.lineTo(a(-3.2),o(98.2)),i.lineTo(a(-5.4),o(99.6)),i.lineTo(a(-13.2),o(99.4)),i.lineTo(a(-13),o(97)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(a(4.6),o(93)),i.lineTo(a(11.8),o(93)),i.lineTo(a(15.6),o(98)),i.lineTo(a(14.8),o(99.6)),i.lineTo(a(9.4),o(99.5)),i.lineTo(a(8.2),o(97.4)),i.lineTo(a(6.8),o(97.4)),i.lineTo(a(6.4),o(99.6)),i.lineTo(a(4.2),o(99.6)),i.closePath(),i.fill(),i.lineWidth=4.2*r,i.beginPath(),i.moveTo(a(-9.2),o(19)),i.lineTo(a(-13.8),o(33.5)),i.lineTo(a(-8.8),o(43.5)),i.stroke(),i.beginPath(),i.moveTo(a(8.8),o(19)),i.lineTo(a(14.2),o(30.5)),i.lineTo(a(17.8),o(17.8)),i.stroke(),i.lineWidth=1.9*r,i.beginPath(),i.moveTo(a(20.6),o(15)),i.lineTo(a(10.6),o(14.4)),i.stroke(),i.beginPath(),i.arc(a(9.8),o(14.3),1.9*r,0,Math.PI*2),i.fill()}export{UA as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
